// Scroll-driven hardcover. The hero section is tall; its stage is sticky.
// Scroll progress through the hero sets --open (0 closed, 1 open) on the book.

import { spinReels, settleReels } from './reels.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initBook() {
  const hero = document.querySelector('[data-hero]');
  const book = document.querySelector('[data-book]');
  const cover = document.querySelector('[data-cover]');
  const tally = document.querySelector('[data-tally]');
  if (!hero || !book) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let spun = false;
  let ticking = false;

  function fireReels() {
    if (spun) return;
    spun = true;
    spinReels(tally);
  }

  function update() {
    ticking = false;
    if (reduce.matches) {
      book.style.setProperty('--open', '1');
      hero.classList.add('is-open');
      if (!spun) {
        spun = true;
        settleReels(tally);
      }
      return;
    }
    const rect = hero.getBoundingClientRect();
    const travel = rect.height - window.innerHeight;
    const p = travel > 0 ? clamp(-rect.top / travel) : 1;
    const open = ease(clamp((p - 0.04) / 0.62));
    book.style.setProperty('--open', open.toFixed(4));
    hero.classList.toggle('is-started', open > 0.02);
    hero.classList.toggle('is-open', open > 0.96);
    if (open > 0.9) fireReels();
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  reduce.addEventListener?.('change', onScroll);
  update();

  // Clicking the closed cover scrolls to the point where the book is fully open.
  cover?.addEventListener('click', () => {
    const top = hero.getBoundingClientRect().top + window.scrollY;
    const travel = hero.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * 0.7, behavior: reduce.matches ? 'auto' : 'smooth' });
  });
}
