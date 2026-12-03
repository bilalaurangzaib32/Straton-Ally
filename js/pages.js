import { initReveal } from './common.js';

const progress = document.querySelector('[data-progress]');

function updateProgress() {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  progress.textContent = String(Math.round(ratio * 999)).padStart(3, '0');
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const officeTabs = [...document.querySelectorAll('[data-office-tab]')];
const officePanels = [...document.querySelectorAll('[data-office-panel]')];

officeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.officeTab;
    officeTabs.forEach((btn) => {
      const active = btn.dataset.officeTab === target;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    officePanels.forEach((panel) => {
      panel.hidden = panel.dataset.officePanel !== target;
    });
  });
});

initReveal();
