import { getLang } from './i18n.js';

const slides = [...document.querySelectorAll('.hero-slide')];
const labels = [
  { en: 'Heritage Sarees', te: 'సంప్రదాయ చీరలు', type: 'sarees' },
  { en: 'Everyday Kurtis', te: 'రోజువారీ కుర్తీలు', type: 'kurtis' },
  { en: 'Festive Sarees', te: 'పండుగ చీరలు', type: 'sarees' },
];
const label = document.getElementById('heroFeatureLabel');
const count = document.getElementById('heroFeatureCount');
const pause = document.getElementById('heroPause');
const controls = document.querySelector('.hero-feature');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let paused = reduced.matches;
let timer;

// If a mobile crop fails to load, retry the original photograph.
slides.forEach((slide) => {
  const img = slide.querySelector('img');
  const useOriginal = () => {
    const source = slide.querySelector('source');
    if (!source) return;
    source.remove();
    img.src = img.getAttribute('src');
  };
  img.addEventListener('error', useOriginal);
  if (img.complete && img.naturalWidth === 0) useOriginal();
});

function updateLabel() {
  label.textContent = labels[index][getLang()];
  label.href = `collections.html?type=${labels[index].type}`;
  count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}

function show(next, announce = false) {
  index = (next + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle('is-active', i === index);
    slide.setAttribute('aria-hidden', String(i !== index));
  });
  updateLabel();
  if (announce) document.getElementById('heroAnnouncement').textContent = label.textContent;
}

function schedule() {
  clearTimeout(timer);
  if (paused || document.hidden || controls.matches(':focus-within, :hover')) return;
  timer = setTimeout(() => { show(index + 1); schedule(); }, 7000);
}

function updatePause() {
  pause.textContent = paused ? '▶' : 'Ⅱ';
  pause.setAttribute('aria-label', paused ? 'Play hero slideshow' : 'Pause hero slideshow');
  pause.setAttribute('aria-pressed', String(paused));
}

document.getElementById('heroPrev').addEventListener('click', () => { show(index - 1, true); schedule(); });
document.getElementById('heroNext').addEventListener('click', () => { show(index + 1, true); schedule(); });
pause.addEventListener('click', () => { paused = !paused; updatePause(); schedule(); });
controls.addEventListener('pointerenter', () => clearTimeout(timer));
controls.addEventListener('pointerleave', schedule);
controls.addEventListener('focusin', () => clearTimeout(timer));
controls.addEventListener('focusout', () => setTimeout(schedule, 0));
document.addEventListener('visibilitychange', schedule);
document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => setTimeout(updateLabel, 0)));
reduced.addEventListener('change', () => { paused = reduced.matches; updatePause(); schedule(); });
show(0);
updatePause();
// Start after the opening animation has docked the logo.
const introCheck = setInterval(() => {
  if (window.__introState?.() === 'done') { clearInterval(introCheck); schedule(); }
}, 250);
