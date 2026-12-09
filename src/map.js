import L from 'leaflet';
import { locations, chapters } from './data.js';

// Group shelves that share a building into one place on the map.
function groupPlaces() {
  const places = [];
  const byKey = new Map();
  for (const loc of locations) {
    const key = loc.building ?? loc.id;
    if (!byKey.has(key)) {
      const place = { key, name: loc.name, address: loc.address, coords: loc.coords, region: loc.region, shelves: [] };
      byKey.set(key, place);
      places.push(place);
    }
    byKey.get(key).shelves.push(loc);
  }
  return places;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function shelfIcon(n, active = false) {
  return L.divIcon({
    className: '',
    html: `<span class="pin${active ? ' is-active' : ''}"><span>${n}</span></span>`,
    iconSize: [36, 44],
    iconAnchor: [18, 42],
    popupAnchor: [0, -38],
  });
}

const schoolIcon = L.divIcon({
  className: '',
  html: '<span class="pin-school" aria-hidden="true"></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
  popupAnchor: [0, -10],
});

function popupHtml(place) {
  const shelves = place.shelves
    .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.detail || s.name)}</a></li>`)
    .join('');
  return `<strong>${esc(place.name)}</strong><span class="popup-addr">${esc(place.address)}</span><ul>${shelves}</ul>`;
}

export function initMap() {
  const el = document.getElementById('fread-map');
  const list = document.querySelector('[data-place-list]');
  if (!el || !list) return;

  const places = groupPlaces();

  // Render the list first so the content exists even if the map tiles fail.
  list.innerHTML = places
    .map((p, i) => {
      const shelves = p.shelves
        .map(
          (s) => `<li>
            <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.detail || s.name)}<span class="sr-only"> (opens in a new tab)</span></a>
          </li>`,
        )
        .join('');
      const count = p.shelves.length > 1 ? `<span class="place-count">${p.shelves.length} shelves</span>` : '';
      return `<li class="place" data-place="${i}">
        <button type="button" class="place-btn" aria-label="${i + 1}: show ${esc(p.name)} on the map">
          <span class="place-num" aria-hidden="true">${i + 1}</span>
        </button>
        <div class="place-body">
          <h3>${esc(p.name)} ${count}</h3>
          <p class="place-addr">${esc(p.address)}</p>
          <ul class="place-shelves">${shelves}</ul>
        </div>
      </li>`;
    })
    .join('');

  const map = L.map(el, {
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true,
  });

  // Esri's light gray canvas: free, keyless, and quiet enough for the green pins to stand out.
  const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas';
  L.tileLayer(`${esri}/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
    maxZoom: 16,
    className: 'map-base',
    attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>, HERE, Garmin, &copy; OpenStreetMap contributors',
  }).addTo(map);
  L.tileLayer(`${esri}/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}`, {
    maxZoom: 16,
    pane: 'overlayPane',
  }).addTo(map);

  const markers = places.map((p, i) =>
    L.marker(p.coords, { icon: shelfIcon(i + 1), title: p.name, riseOnHover: true })
      .addTo(map)
      .bindPopup(popupHtml(p)),
  );

  for (const c of chapters) {
    L.marker(c.coords, { icon: schoolIcon, title: `${c.school} chapter` })
      .addTo(map)
      .bindPopup(`<strong>${esc(c.school)}</strong><span class="popup-addr">FRead chapter, ${esc(c.town)}</span>`);
  }

  const all = L.featureGroup(markers);
  const fit = () => map.fitBounds(all.getBounds().pad(0.12));
  fit();

  let active = -1;
  function select(i, fly = true) {
    if (active >= 0) markers[active].setIcon(shelfIcon(active + 1));
    active = i;
    markers[i].setIcon(shelfIcon(i + 1, true));
    list.querySelectorAll('.place').forEach((li) => li.classList.toggle('is-active', Number(li.dataset.place) === i));
    if (fly) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      map.flyTo(places[i].coords, 15, { duration: reduce ? 0 : 0.8 });
      map.once('moveend', () => markers[i].openPopup());
    }
  }

  markers.forEach((m, i) => m.on('click', () => select(i, false)));
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.place-btn');
    if (!btn) return;
    select(Number(btn.closest('.place').dataset.place));
    if (window.matchMedia('(max-width: 860px)').matches) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Leaflet needs a size recalculation when the map first scrolls into view.
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) {
      map.invalidateSize();
      fit();
      obs.disconnect();
    }
  }).observe(el);

  // Show a "zoom out" control to return to the overview.
  const Reset = L.Control.extend({
    onAdd() {
      const b = L.DomUtil.create('button', 'map-reset');
      b.type = 'button';
      b.textContent = 'Show all shelves';
      L.DomEvent.on(b, 'click', (ev) => {
        L.DomEvent.stop(ev);
        map.closePopup();
        fit();
      });
      return b;
    },
  });
  new Reset({ position: 'topright' }).addTo(map);
}
