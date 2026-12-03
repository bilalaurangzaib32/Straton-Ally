import { SLIDES, meta, WORK_COUNT } from './data.js';
import { initReveal } from './common.js';

const stage = document.querySelector('[data-stage]');
const textsRoot = document.querySelector('[data-texts]');
const galleryRoot = document.querySelector('[data-gallery]');
const orbitRoot = document.querySelector('[data-orbit]');
const cursor = document.querySelector('[data-cursor]');
const stepperEl = document.querySelector('[data-stepper]');
const stepCurrent = stepperEl.querySelector('[data-stepper-current]');
const stepSteps = stepperEl.querySelector('[data-stepper-steps]');
const stepCount = stepperEl.querySelector('[data-stepper-count]');
const loadRoot = document.querySelector('[data-load]');
const loadNo = document.querySelector('[data-load-no]');
const viewButtons = [...document.querySelectorAll('[data-view]')];

const COUNT = SLIDES.length;
const mod = (n) => ((n % COUNT) + COUNT) % COUNT;
const pad3 = (n) => String(n).padStart(3, '0');
const workHref = (slide) => `work.html?w=${slide.id}`;
const isMobile = () => window.matchMedia('(max-width: 600px)').matches;

const state = { index: 0, mode: 'slider', locked: false };
const frames = [];
const slides = [];

/* ---------------------------------------------------------------- media */

function buildStage() {
  SLIDES.forEach((slide, i) => {
    const frame = document.createElement('div');
    frame.className = 'frame';
    let media;
    if (slide.media.type === 'video') {
      media = document.createElement('video');
      media.muted = true;
      media.loop = true;
      media.playsInline = true;
      media.preload = i === 0 ? 'auto' : 'metadata';
      media.setAttribute('muted', '');
      media.setAttribute('playsinline', '');
      media.src = slide.media.src;
      frame.appendChild(media);
      media.addEventListener('loadeddata', () => frame.classList.add('is-ready'), { once: true });
    } else {
      media = document.createElement('img');
      media.decoding = 'async';
      media.alt = `${slide.title.join(' ')} — ${meta(slide)}`;
      media.src = slide.media.src;
      frame.appendChild(media);
    }
    stage.appendChild(frame);
    frames.push({ frame, media, video: slide.media.type === 'video' });
  });
}

function playFrame(i) {
  const item = frames[mod(i)];
  if (!item || !item.video) return;
  const promise = item.media.play();
  if (promise && promise.catch) promise.catch(() => {});
}

function pauseFrame(i) {
  const item = frames[mod(i)];
  if (!item || !item.video) return;
  item.media.pause();
}

function setFrame(i) {
  frames.forEach(({ frame }, n) => frame.classList.toggle('is-active', n === mod(i)));
  frames.forEach((_, n) => {
    if (n !== mod(i)) pauseFrame(n);
  });
  playFrame(i);
}

/* ---------------------------------------------------------------- texts */

function buildTexts() {
  SLIDES.forEach((slide) => {
    const wrap = document.createElement('div');
    wrap.className = 'slide is-off';

    const title = document.createElement('h2');
    title.className = 'blend slide-title';
    title.style.setProperty('--y', -85);
    slide.title.forEach((value) => {
      const outer = document.createElement('span');
      outer.className = 'line title-line';
      const inner = document.createElement('span');
      inner.className = 'line-inner';
      inner.textContent = value;
      outer.appendChild(inner);
      title.appendChild(outer);
    });

    const metaEl = document.createElement('p');
    metaEl.className = 'blend slide-meta';
    metaEl.style.setProperty('--y', 133);
    const metaLine = document.createElement('span');
    metaLine.className = 'line';
    const metaInner = document.createElement('span');
    metaInner.className = 'line-inner';
    metaInner.textContent = meta(slide);
    metaLine.appendChild(metaInner);
    metaEl.appendChild(metaLine);

    wrap.append(title, metaEl);
    textsRoot.appendChild(wrap);
    slides.push(wrap);
  });
}

function setText(i) {
  slides.forEach((el, n) => {
    el.classList.toggle('is-on', n === mod(i));
    el.classList.toggle('is-off', n !== mod(i));
  });
}

/* --------------------------------------------------------------- stepper */

function buildStepper() {
  for (let i = 0; i < COUNT; i += 1) {
    const line = document.createElement('span');
    line.className = 'stepper-line';
    line.style.setProperty('--x', i * 8);
    stepSteps.appendChild(line);
  }
  const square = document.createElement('span');
  square.className = 'stepper-square';
  square.style.setProperty('--width', 12);
  stepSteps.appendChild(square);
  stepSteps.square = square;
  stepCount.textContent = pad3(COUNT);
}

function setStepper(i) {
  const index = mod(i);
  stepCurrent.textContent = pad3(index + 1);
  if (stepSteps.square) stepSteps.square.style.setProperty('--left', index * 8 - 6);
}

/* --------------------------------------------------------------- gallery */

let galleryTrack = null;
const drag = { active: false, startX: 0, startOffset: 0, offset: 0, moved: false };

function galleryCards() {
  const items = [];
  SLIDES.forEach((slide) => {
    items.push({ slide, src: slide.work.cover.src });
    slide.work.media.slice(0, 2).forEach((m) => items.push({ slide, src: m.src }));
  });
  return items;
}

function buildGallery() {
  galleryTrack = document.createElement('div');
  galleryTrack.className = 'g-track';
  galleryCards().forEach(({ slide, src }) => {
    const item = document.createElement('a');
    item.className = 'g-item';
    item.href = workHref(slide);

    const label = document.createElement('span');
    label.className = 'g-label';
    const title = document.createElement('span');
    title.className = 'h3';
    title.textContent = slide.title.join(' ');
    const metaEl = document.createElement('span');
    metaEl.className = 'mono';
    metaEl.textContent = meta(slide);
    label.append(title, metaEl);

    const img = document.createElement('img');
    img.decoding = 'async';
    img.loading = 'lazy';
    img.alt = '';
    img.src = src;

    item.append(label, img);
    galleryTrack.appendChild(item);
  });
  galleryRoot.appendChild(galleryTrack);

  const cardWidth = () => (galleryTrack.firstElementChild ? galleryTrack.firstElementChild.getBoundingClientRect().width : 0);
  const gap = () => parseFloat(getComputedStyle(galleryTrack).columnGap) || 16;
  const clamp = () => {
    if (!cardWidth()) return;
    const count = galleryTrack.children.length;
    const max = -cardWidth() / 2;
    const min = -((count - 1) * (cardWidth() + gap()) + cardWidth() / 2);
    drag.offset = Math.min(max, Math.max(min, drag.offset));
  };
  const apply = () => {
    clamp();
    galleryTrack.style.transform = `translate3d(${drag.offset}px, -50%, 0)`;
  };

  galleryRoot.addEventListener('pointerdown', (e) => {
    drag.active = true;
    drag.moved = false;
    drag.startX = e.clientX;
    drag.startOffset = drag.offset;
    galleryRoot.classList.add('is-drag');
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag.active) return;
    const delta = e.clientX - drag.startX;
    if (Math.abs(delta) > 4) drag.moved = true;
    drag.offset = drag.startOffset + delta;
    apply();
  });
  window.addEventListener('pointerup', () => {
    drag.active = false;
    galleryRoot.classList.remove('is-drag');
  });
  galleryRoot.addEventListener(
    'wheel',
    (e) => {
      if (state.mode !== 'gallery') return;
      e.preventDefault();
      drag.offset -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.2;
      apply();
    },
    { passive: false },
  );
  galleryTrack.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (drag.moved) e.preventDefault();
    }),
  );
  window.addEventListener('resize', apply);
  galleryRoot.showTrack = () => {
    if (!drag.offset) drag.offset = -cardWidth() / 2;
    apply();
  };
  apply();
}

/* ----------------------------------------------------------------- orbit */

let ring = null;
const spin = { angle: 0, velocity: 0.12, dragging: false, startX: 0, startAngle: 0, moved: false };

function buildOrbit() {
  ring = document.createElement('div');
  ring.className = 'o-ring';
  const cards = [];
  SLIDES.forEach((slide) => {
    const srcs = [slide.work.cover.src, ...slide.work.media.slice(0, 1).map((m) => m.src)];
    srcs.forEach((src) => cards.push({ slide, src }));
  });
  const radius = 760;
  const step = 360 / cards.length;

  cards.forEach(({ slide, src }, i) => {
    const a = document.createElement('a');
    a.className = 'o-card';
    a.href = workHref(slide);
    a.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
    const img = document.createElement('img');
    img.decoding = 'async';
    img.loading = 'lazy';
    img.alt = '';
    img.src = src;
    a.appendChild(img);
    a.addEventListener('click', (e) => {
      if (spin.moved) e.preventDefault();
    });
    ring.appendChild(a);
  });
  orbitRoot.appendChild(ring);

  orbitRoot.addEventListener('pointerdown', (e) => {
    spin.dragging = true;
    spin.moved = false;
    spin.startX = e.clientX;
    spin.startAngle = spin.angle;
    orbitRoot.classList.add('is-drag');
  });
  window.addEventListener('pointermove', (e) => {
    if (!spin.dragging) return;
    const delta = e.clientX - spin.startX;
    if (Math.abs(delta) > 4) spin.moved = true;
    spin.angle = spin.startAngle + delta * 0.28;
  });
  window.addEventListener('pointerup', () => {
    spin.dragging = false;
    orbitRoot.classList.remove('is-drag');
  });

  const tick = () => {
    if (state.mode === 'orbit' && !spin.dragging && !isMobile()) spin.angle += spin.velocity;
    if (ring) ring.style.transform = `rotateY(${spin.angle}deg)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ----------------------------------------------------------------- views */

function setMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;
  viewButtons.forEach((b) => {
    const on = b.dataset.view === mode;
    b.classList.toggle('is-active', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  stage.style.opacity = mode === 'slider' ? '1' : '0';
  stage.style.pointerEvents = mode === 'slider' ? 'auto' : 'none';
  textsRoot.style.opacity = mode === 'slider' ? '1' : '0';
  galleryRoot.classList.toggle('is-on', mode === 'gallery');
  if (mode === 'gallery' && galleryRoot.showTrack) galleryRoot.showTrack();
  orbitRoot.classList.toggle('is-on', mode === 'orbit');
  stepperEl.style.opacity = mode === 'orbit' ? '0' : '1';
  cursor.style.opacity = mode === 'slider' ? '1' : '0';
  if (mode === 'slider') playFrame(state.index);
  else frames.forEach((_, i) => pauseFrame(i));
}

function goTo(i) {
  if (state.locked) return;
  const next = mod(i);
  if (next === state.index) return;
  state.locked = true;
  state.index = next;
  setFrame(next);
  setText(next);
  setStepper(next);
  setTimeout(() => (state.locked = false), 550);
}

/* ----------------------------------------------------------------- input */

function initInput() {
  let acc = 0;
  let wheelTimer = null;
  window.addEventListener(
    'wheel',
    (e) => {
      if (state.mode !== 'slider') return;
      e.preventDefault();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => (acc = 0), 220);
      acc += e.deltaY;
      if (Math.abs(acc) < 45) return;
      goTo(state.index + (acc > 0 ? 1 : -1));
      acc = 0;
    },
    { passive: false },
  );

  let touchY = null;
  window.addEventListener(
    'touchstart',
    (e) => {
      touchY = e.touches[0].clientY;
    },
    { passive: true },
  );
  window.addEventListener(
    'touchend',
    (e) => {
      if (touchY === null) return;
      const dy = touchY - e.changedTouches[0].clientY;
      touchY = null;
      if (state.mode !== 'slider' || Math.abs(dy) < 40) return;
      goTo(state.index + (dy > 0 ? 1 : -1));
    },
    { passive: true },
  );

  window.addEventListener('keydown', (e) => {
    if (state.mode !== 'slider') return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goTo(state.index + 1);
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') goTo(state.index - 1);
    if (e.key === 'Enter') window.location.href = workHref(SLIDES[mod(state.index)]);
  });

  document.addEventListener('click', (e) => {
    if (state.mode !== 'slider') return;
    if (e.target.closest('[data-ui], a, [data-cursor]')) return;
    window.location.href = workHref(SLIDES[mod(state.index)]);
  });

  viewButtons.forEach((button) =>
    button.addEventListener('click', (e) => {
      e.preventDefault();
      setMode(button.dataset.view);
    }),
  );

  if (cursor) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursor.classList.toggle('cursor--pill', Boolean(e.target.closest('.o-card')));
      cursor.style.opacity = e.target.closest('[data-ui], .o-card') ? '0' : '1';
    });
    document.documentElement.addEventListener('mouseleave', () => (cursor.style.opacity = '0'));
  }
}

/* -------------------------------------------------------------- preloader */

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function preload() {
  const start = performance.now();
  const duration = 2000;

  const finished = Promise.all([
    wait(60),
    Promise.all(
      SLIDES.filter((s) => s.media.type === 'image').map(
        (s) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = img.onerror = resolve;
            img.src = s.media.src;
          }),
      ),
    ),
  ]);

  let done = false;
  finished.then(() => (done = true));

  await new Promise((resolve) => {
    const timer = setInterval(() => {
      const elapsed = performance.now() - start;
      const eased = Math.min(1, elapsed / duration);
      const value = done && eased > 0.7 ? 1 : eased * 0.97;
      loadNo.textContent = `${Math.round(Math.min(value, 1) * 100)}%`;
      if (value >= 1) {
        clearInterval(timer);
        loadNo.textContent = '100%';
        setTimeout(resolve, 180);
      }
    }, 32);
  });
}

/* ------------------------------------------------------------------ boot */

async function boot() {
  buildStage();
  buildTexts();
  buildStepper();
  buildGallery();
  buildOrbit();
  initInput();

  setFrame(0);
  setText(0);
  setStepper(0);

  const finish = () => {
    if (!loadRoot.isConnected || loadRoot.dataset.done) return;
    loadRoot.dataset.done = '1';
    loadRoot.classList.add('is-done');
    setTimeout(() => loadRoot.remove(), 1000);
    initReveal();
  };

  await preload();
  finish();
  setTimeout(finish, 4000);
}

boot();
