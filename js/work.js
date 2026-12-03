import { SLIDES, meta } from './data.js';
import { initReveal, SITE } from './common.js';

const ARROW_PATH =
  '<svg class="work-row-arrow" viewBox="0 0 10 10" aria-hidden="true"><path transform="translate(1 1.29)" d="M6.3876 6.3876L6.2739 2.96641L1.24031 8L0 6.75969L5.03359 1.7261L1.6124 1.6124L1.59173 0L7.76227 0.237726L8 6.40827L6.3876 6.3876Z" /></svg>';

const root = document.querySelector('[data-work]');
const slug = new URLSearchParams(location.search).get('w');
const slide = SLIDES.find((s) => s.id === slug) || SLIDES[0];

function el(tag, className, parent, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
}

function maskedLine(parent, text, className = 'line') {
  const outer = el('span', className, parent);
  const inner = el('span', 'line-inner', outer, text);
  return { outer, inner };
}

function image(parent, className, media) {
  const item = el('div', className, parent);
  item.style.setProperty('--ar', `${media.width} / ${media.height}`);
  const frame = el('div', 'work-frame', item);
  const img = el('img', '', frame);
  img.alt = '';
  img.decoding = 'async';
  img.loading = 'lazy';
  img.src = media.src;
  return img;
}

function rule(parent, className = '') {
  const outer = el('div', `work-rule ${className}`.trim(), parent);
  el('div', 'work-rule-in', outer);
}

function build() {
  const { work } = slide;
  root.textContent = '';

  const page = el('div', 'work-page', root);
  const content = el('div', 'work-content', page);

  const title = el('h2', 'work-title', content);
  slide.title.forEach((part) => maskedLine(title, part, 'line title-line'));

  const layout = el('div', 'work-layout', content);
  const column = el('div', 'work-media', layout);
  image(column, 'work-item work-item--cover', work.cover);
  work.media.forEach((m) => image(column, 'work-item', m));

  const side = el('div', 'work-side', layout);
  const about = el('div', 'work-about', side);
  rule(about);
  el('p', 'mono work-about-label', about, 'Overview');
  el('p', 'work-overview', about, work.overview);

  const info = el('div', 'work-info', side);
  work.info.forEach((row) => {
    const wraps = row.value.length > 24;
    const r = el('div', `work-row${wraps ? ' work-row--top' : ''}`, info);
    rule(r);
    const mask = el('div', 'work-row-mask', r);
    const line = el('div', 'work-row-in', mask);
    const key = el('div', 'work-row-key', line);
    el('p', 'mono', key, row.key);
    el('p', 'work-row-label', key, row.label);
    const valueClass = `work-row-value${wraps ? ' work-row-value--wrap' : ''}`;
    if (row.arrow) {
      const cell = el('a', 'work-row-cell', line);
      cell.href = row.href || '#';
      if (row.href && row.href.startsWith('http')) {
        cell.target = '_blank';
        cell.rel = 'noopener noreferrer';
      }
      el('p', valueClass, cell, row.value);
      cell.insertAdjacentHTML('beforeend', ARROW_PATH);
    } else {
      el('p', valueClass, line, row.value);
    }
  });
  rule(info, 'work-rule--bottom');

  const progress = el('div', 'work-progress', page);
  const label = el('p', 'h3 work-progress-label', progress);
  const value = el('span', 'line-inner', label, '0%');
  const track = el('div', 'work-progress-track', progress);
  const line = el('div', 'work-progress-line', track);
  const fill = el('div', 'work-progress-fill', line);

  const close = el('a', 'blend h3 work-close', document.body);
  close.href = 'index.html';
  maskedLine(close, '(X)');
  maskedLine(close, 'Close');

  document.title = `${slide.title.join(' ')} — ${meta(slide)} — ${SITE.name}`;

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
    value.textContent = `${Math.round(ratio * 100)}%`;
    fill.style.transform = `scaleX(${ratio})`;
    close.style.opacity = window.scrollY > 40 ? '0.35' : '1';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();

  if (location.hash === '#close') window.scrollTo(0, 0);
}

build();
initReveal();
