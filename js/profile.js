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

initReveal();
