// Slot-machine style number reels. Each digit is a vertical strip of 0-9 repeated,
// which spins down and lands on the target digit. Reels stop left to right.

const CYCLES = 3;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function buildReels(root = document) {
  const reels = [...root.querySelectorAll('[data-reel]')];
  for (const el of reels) {
    const value = Number(el.dataset.reel);
    const prefix = el.dataset.prefix ?? '';
    const suffix = el.dataset.suffix ?? '';
    const text = value.toLocaleString('en-US');
    const label = `${prefix}${text}${suffix}`;

    el.setAttribute('aria-label', label);
    el.classList.add('reel');
    const visual = document.createElement('span');
    visual.className = 'reel-visual';
    visual.setAttribute('aria-hidden', 'true');

    if (prefix) visual.append(staticChar(prefix, 'reel-affix'));
    let digitIndex = 0;
    for (const ch of text) {
      if (/\d/.test(ch)) {
        visual.append(digitWindow(Number(ch), digitIndex++));
      } else {
        visual.append(staticChar(ch, 'reel-sep'));
      }
    }
    if (suffix) visual.append(staticChar(suffix, 'reel-affix'));

    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = label;
    el.replaceChildren(visual, sr);
  }
  return reels;
}

function staticChar(ch, cls) {
  const s = document.createElement('span');
  s.className = cls;
  s.textContent = ch;
  return s;
}

function digitWindow(target, index) {
  const win = document.createElement('span');
  win.className = 'reel-window';
  const strip = document.createElement('span');
  strip.className = 'reel-strip';
  for (let c = 0; c < CYCLES; c++) {
    for (let d = 0; d < 10; d++) strip.append(staticChar(String(d), 'reel-digit'));
  }
  strip.append(staticChar(String(target), 'reel-digit'));
  strip.dataset.stop = String(CYCLES * 10);
  strip.style.setProperty('--i', index);
  win.append(strip);
  return win;
}

export function spinReels(root = document) {
  const strips = root.querySelectorAll('.reel-strip');
  if (reduceMotion()) {
    strips.forEach((s) => {
      s.style.transition = 'none';
      s.style.transform = `translateY(calc(var(--digit-h) * -${s.dataset.stop}))`;
    });
    return;
  }
  // Start each strip at a random digit so the reels look already in motion.
  strips.forEach((s) => {
    s.style.transition = 'none';
    s.style.transform = `translateY(calc(var(--digit-h) * -${Math.floor(Math.random() * 10)}))`;
  });
  // Force a reflow so the transition below starts from that position.
  void root.offsetHeight;
  requestAnimationFrame(() => {
    strips.forEach((s) => {
      s.style.transition = '';
      s.style.transform = `translateY(calc(var(--digit-h) * -${s.dataset.stop}))`;
    });
  });
}

export function settleReels(root = document) {
  root.querySelectorAll('.reel-strip').forEach((s) => {
    s.style.transition = 'none';
    s.style.transform = `translateY(calc(var(--digit-h) * -${s.dataset.stop}))`;
  });
}
