import { registerReveal } from './scroll.js';

function revealContact() {
  gsap.set('.ch-copy > *', { autoAlpha: 0, y: 24 });
  gsap.set('.ch-media', { clipPath: 'inset(0% 0% 0% 100%)' });
  gsap.set('.ch-media img', { scale: 1.06 });
  const intro = gsap.timeline({ scrollTrigger: { trigger: '.ch', start: 'top 72%', once: true } })
    .to('.ch-copy > *', { autoAlpha: 1, y: 0, duration: .95, stagger: .09, ease: 'power3.out' }, .15)
    .to('.ch-media', { clipPath: 'inset(0%)', duration: 1.35, ease: 'power2.inOut' }, .3)
    .to('.ch-media img', { scale: 1, duration: 1.7, ease: 'power3.out' }, .3);
  registerReveal('.ch', intro);
  gsap.set(['.ci-info > *', '.ci-form', '.ci-quote > *', '.cl-center > *', '.cl-map'], { autoAlpha: 0, y: 20 });
  gsap.set('.cl-photo', { clipPath: 'inset(0% 100% 0% 0%)' });
  const info = gsap.timeline({ scrollTrigger: { trigger: '.ci', start: 'top 74%', once: true } })
    .to(['.ci-info > *', '.ci-form', '.ci-quote > *'], { autoAlpha: 1, y: 0, duration: .85, stagger: .09, ease: 'power3.out' });
  registerReveal('.ci', info);
  const location = gsap.timeline({ scrollTrigger: { trigger: '.cl', start: 'top 78%', once: true } })
    .to('.cl-photo', { clipPath: 'inset(0%)', duration: 1.2, ease: 'power2.inOut' }, 0)
    .to(['.cl-center > *', '.cl-map'], { autoAlpha: 1, y: 0, duration: .85, stagger: .08, ease: 'power3.out' }, .3);
  registerReveal('.cl', location);
}

export function initContactSection(reducedMotion) {
  const form = document.getElementById('ctForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const status = form.querySelector('[role="status"]');
    try {
      const messages = JSON.parse(localStorage.getItem('mahendra-demo-messages') || '[]');
      messages.push({ ...Object.fromEntries(new FormData(form)), date: new Date().toISOString() });
      localStorage.setItem('mahendra-demo-messages', JSON.stringify(messages));
      status.textContent = 'Message saved in this browser for the demo.';
      form.reset();
    } catch {
      status.textContent = 'Unable to save the message in this browser.';
    }
  });
  if (!reducedMotion) revealContact();
}
