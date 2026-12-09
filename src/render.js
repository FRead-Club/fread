import { chapters, leaders, partners, publishers, contactEmail, donationFormUrl, officers } from './data.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function renderChapters(root = document) {
  const el = root.querySelector('[data-chapters]');
  if (!el) return;
  el.innerHTML = chapters
    .map(
      (c, i) => `<article class="chapter${i === 0 ? ' chapter-main' : ''}">
        <p class="chapter-town">${esc(c.town)}</p>
        <h3>${esc(c.school)}</h3>
        <p>${esc(c.note)}</p>
        <a class="text-link" href="${esc(c.href)}">${esc(c.linkText)}</a>
      </article>`,
    )
    .join('');
}

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export function renderLeaders(root = document) {
  root.querySelectorAll('[data-leaders]').forEach((ul) => {
    const group = leaders[ul.dataset.leaders] ?? [];
    ul.innerHTML = group
      .map(
        (p) => `<li class="leader">
          <div class="leader-photo${p.photo ? '' : ' is-placeholder'}">
            ${
              p.photo
                ? `<img src="${esc(p.photo)}" alt="" loading="lazy" />`
                : p.name && p.name !== 'Leader name'
                  ? `<span class="leader-initials" aria-hidden="true">${esc(initials(p.name))}</span>`
                  : `<svg viewBox="0 0 80 100" aria-hidden="true"><circle cx="40" cy="38" r="16"/><path d="M12 100c0-18 12.5-30 28-30s28 12 28 30z"/></svg>`
            }
          </div>
          <p class="leader-name">${esc(p.name)}</p>
          <p class="leader-role">${esc(p.role)}</p>
          ${p.year ? `<p class="leader-year">${esc(p.year)}</p>` : ''}
        </li>`,
      )
      .join('');
  });
}

export function renderPartners(root = document) {
  const row = root.querySelector('[data-partners]');
  if (row) {
    row.innerHTML = partners
      .map(
        (p) => `<li><a class="partner" href="${esc(p.url)}" target="_blank" rel="noopener">
          <img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy" />
        </a></li>`,
      )
      .join('');
  }
  const pubs = root.querySelector('[data-publishers]');
  if (pubs) {
    pubs.innerHTML =
      `<li class="publisher-label">Publishers who donate books</li>` +
      publishers
        .map((p) =>
          p.url
            ? `<li><a class="publisher" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)}</a></li>`
            : `<li><span class="publisher">${esc(p.name)}</span></li>`,
        )
        .join('');
  }
}

export function wireLinks(root = document) {
  root.querySelectorAll('[data-mailto]').forEach((a) => {
    const subject = a.dataset.mailto;
    a.href = `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  });
  root.querySelectorAll('[data-form-link]').forEach((a) => (a.href = donationFormUrl));
  const frame = root.querySelector('[data-src-form]');
  if (frame) frame.src = `${donationFormUrl}?embedded=true`;
  root.querySelectorAll('[data-year]').forEach((s) => (s.textContent = new Date().getFullYear()));
}

export function initSpines(root = document) {
  // Deterministic pseudo-random so the shelves look the same on every visit.
  let seed = 7;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const tones = ['s1', 's2', 's3', 's4', 's5', 's6'];
  root.querySelectorAll('[data-spines]').forEach((el) => {
    const n = Math.round(Number(el.dataset.spines) / 5);
    let html = '';
    for (let i = 0; i < n; i++) {
      const h = 62 + Math.round(rand() * 38);
      const w = 8 + Math.round(rand() * 5);
      const tone = tones[Math.floor(rand() * tones.length)];
      const tilt = rand() > 0.94 ? ' tilt' : '';
      html += `<span class="spine ${tone}${tilt}" style="--h:${h}%;--w:${w}px"></span>`;
    }
    el.innerHTML = html;
  });
}

export function initNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const links = document.querySelector('[data-nav-links]');
  const header = document.querySelector('[data-header]');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      header.classList.toggle('nav-open', open);
    });
    links.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        header.classList.remove('nav-open');
      }
    });
  }
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  if (header && links) initScrollSpy(header, links);
}

/*
 * Scroll-spy: marks the nav link for the section in view (aria-current), slides
 * a foil marker under it, and on small screens names the section next to the logo.
 * Sections without a nav link can set data-nav-label to still get a header label.
 */
function initScrollSpy(header, list) {
  const items = [...document.querySelectorAll('main section[id]')]
    .map((section) => {
      const link = list.querySelector(`a[href="#${section.id}"], a[href="/#${section.id}"]`);
      const label = section.dataset.navLabel || link?.textContent.trim();
      return label ? { section, link, label } : null;
    })
    .filter(Boolean);
  if (!items.length) return;

  const marker = document.createElement('span');
  marker.className = 'nav-marker';
  marker.setAttribute('aria-hidden', 'true');
  list.append(marker);

  const current = document.createElement('span');
  current.className = 'nav-current';
  current.setAttribute('aria-hidden', 'true');
  header.querySelector('.brand')?.after(current);

  let active = null;

  const placeMarker = () => {
    const link = active?.link;
    if (!link || link.classList.contains('nav-cta') || link.offsetParent === null) {
      marker.classList.remove('is-visible');
      return;
    }
    const pad = parseFloat(getComputedStyle(link).paddingLeft) || 0;
    marker.style.setProperty('--x', `${link.offsetLeft + pad}px`);
    marker.style.setProperty('--w', `${link.offsetWidth - pad * 2}px`);
    // First appearance: jump into place, then glide between links afterwards.
    if (!marker.classList.contains('is-visible')) {
      marker.classList.add('no-glide');
      marker.getBoundingClientRect();
      marker.classList.remove('no-glide');
    }
    marker.classList.add('is-visible');
  };

  const update = () => {
    const line = header.offsetHeight + window.innerHeight * 0.3;
    let next = null;
    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= line) next = item;
    }
    // At the very bottom the last section may be too short to reach the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      next = items[items.length - 1];
    }
    if (next === active) return;
    active?.link?.removeAttribute('aria-current');
    active = next;
    active?.link?.setAttribute('aria-current', 'location');
    current.textContent = active ? active.label : '';
    header.classList.toggle('has-current', Boolean(active));
    placeMarker();
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    placeMarker();
    onScroll();
  });
  document.fonts?.ready.then(placeMarker);
  update();
}

export function renderOfficers(root = document) {
  const list = root.querySelector('[data-officers]');
  if (!list) return;
  list.innerHTML = officers
    .map(
      (o) => `<div class="officer">
        <dt>${esc(o.role)}</dt>
        <dd${o.name ? '' : ' class="is-pending"'}>${o.name ? esc(o.name) : 'Name to be added'}</dd>
      </div>`,
    )
    .join('');
}
