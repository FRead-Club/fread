import { buildReels } from './reels.js';
import { initBook } from './book.js';
import { initMap } from './map.js';
import { renderChapters, renderLeaders, renderPartners, wireLinks, initSpines, initNav, renderOfficers } from './render.js';

renderChapters();
renderLeaders();
renderOfficers();
renderPartners();
wireLinks();
initSpines();
initNav();
buildReels(document.querySelector('[data-tally]') ?? document);
initBook();
initMap();
