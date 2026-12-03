import { WORK_COUNT } from './data.js';

export const SITE = {
  name: 'Straton Ally',
  city: 'LOS ANGELES, US_',
  timeZone: 'America/Los_Angeles',
  phone: '+1 (213) 993-0155',
  phoneHref: 'tel:+12139930155',
  email: 'info@stratonally.com',
  emailHref: 'mailto:info@stratonally.com',
  site: 'https://stratonally.com/',
};

const pad = (n) => String(n).padStart(2, '0');

export function startClock() {
  const nodes = document.querySelectorAll('[data-clock]');
  if (!nodes.length) return;
  const tick = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: SITE.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).format(new Date());
    nodes.forEach((node) => (node.textContent = SITE.city + parts));
  };
  tick();
  setInterval(tick, 1000);
}

export function fillCounts() {
  document.querySelectorAll('[data-work-count]').forEach((el) => (el.textContent = `(${WORK_COUNT})`));
}

export function initReveal() {
  document.documentElement.classList.add('is-live');
  const items = document.querySelectorAll('[data-reveal]');
  items.forEach((el, i) => {
    const delay = Number(el.dataset.reveal || 0) * 0.08 + 0.15;
    el.style.transitionDelay = `${delay}s`;
  });
  requestAnimationFrame(() => items.forEach((el) => el.classList.add('is-in')));
}

export function initPrefetch() {
  const urls = [...document.querySelectorAll('a[href$=".html"]')]
    .map((a) => a.getAttribute('href'))
    .filter((href) => href && !href.startsWith('http'));
  urls.forEach((href) => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = href;
    document.head.appendChild(link);
  });
}

startClock();
fillCounts();
initPrefetch();
