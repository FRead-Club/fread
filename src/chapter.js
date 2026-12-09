import { buildReels, spinReels } from './reels.js';
import { renderLeaders, wireLinks, initNav } from './render.js';

renderLeaders();
wireLinks();
initNav();

const tally = document.querySelector('[data-tally]');
if (tally) {
  buildReels(tally);
  new IntersectionObserver(
    (entries, obs) => {
      if (entries[0].isIntersecting) {
        spinReels(tally);
        obs.disconnect();
      }
    },
    { threshold: 0.6 },
  ).observe(tally);
}
