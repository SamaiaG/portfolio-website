// Room behaviour: the lamp (day / night) and the first-visit intro.

// ---------- Lamp: day / night ----------
// Same localStorage key as the site (src/theme.js), so the choice is shared
// across pages, and the room and the site's nav button stay in sync.
const THEME_KEY = 'room-theme';
const html = document.documentElement;
const scene = document.querySelector('.scene');
const lamp = document.querySelector('.lamp');
const lampLabel = lamp && lamp.querySelector('.obj__label');
let fadeTimer;

function savedTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'day' || t === 'night') return t;
  } catch { /* storage blocked: ignore */ }
  return 'day'; // first visit: day, whatever the system setting
}

function applyTheme(theme, animate) {
  const night = theme === 'night';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (animate && !reduceMotion) {
    html.classList.add('theme-fading');
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => html.classList.remove('theme-fading'), 600);
  }
  html.classList.toggle('dark', night);
  scene.dataset.theme = night ? 'night' : 'day';
  if (lamp) {
    lampLabel.textContent = night
      ? 'Switch the lamp off (light mode)'
      : 'Switch the lamp on (dark mode)';
  }
}

applyTheme(savedTheme(), false);

if (lamp) {
  lamp.addEventListener('click', () => {
    const next = html.classList.contains('dark') ? 'day' : 'night';
    try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: ignore */ }
    applyTheme(next, true);
  });
}

// The site's nav lamp (parent page) writes the same key: follow it.
window.addEventListener('storage', (e) => {
  if (e.key === THEME_KEY && (e.newValue === 'day' || e.newValue === 'night')) {
    applyTheme(e.newValue, true);
  }
});

// ---------- First-visit intro ----------
// On the first visit, each clickable object shows its hover effect in turn
// (the .is-hinting class reuses the :hover styles): wall objects first,
// top to bottom and left to right, then the desk, left to right.
// Skipped on phones (the phone layout, css/mobile.css), on later visits,
// under reduced motion, and stopped at once
// when the visitor moves, clicks, taps, presses a key or scrolls.
const INTRO_KEY = 'roomIntroSeen';
const INTRO_DELAY = 800;  // ms after load
const INTRO_STEP = 300;   // ms between objects
const INTRO_SHOW = 1100;  // ms with the class on (~0.2s fade in + 0.9s hold; ~0.2s fade out after)

function introSeen() {
  try { return localStorage.getItem(INTRO_KEY) === '1'; } catch { return false; }
}
function markIntroSeen() {
  try { localStorage.setItem(INTRO_KEY, '1'); } catch { /* storage blocked: ignore */ }
}

// Wall first, group by group (gallery, window, shelf, board: each group's
// place on the wall, top to bottom), inside a group row by row, left to right.
// Then the desk, left to right. Objects hidden on this layout are skipped.
function introOrder() {
  const box = (el) => el.getBoundingClientRect();
  const visible = [...scene.querySelectorAll('.obj:not(.is-off)')].filter((el) => box(el).width > 0 && box(el).height > 0);
  const onDesk = (el) => el.closest('.canvas') !== null;
  const byLeft = (a, b) => box(a).left - box(b).left;

  // row by row: an object joins the current row if it overlaps every object in it vertically
  const inRows = (els) => {
    const rows = [];
    [...els].sort((a, b) => box(a).top - box(b).top).forEach((el) => {
      const row = rows[rows.length - 1];
      const fits = row && row.every((o) => box(el).top < box(o).bottom && box(o).top < box(el).bottom);
      if (fits) row.push(el);
      else rows.push([el]);
    });
    return rows.flatMap((row) => row.sort(byLeft));
  };

  // a wall group: the object's ancestor directly inside .room (or the object itself)
  const room = scene.querySelector('.room');
  const groupOf = (el) => { let g = el; while (g.parentElement && g.parentElement !== room) g = g.parentElement; return g; };
  const groups = new Map();
  visible.filter((el) => !onDesk(el)).forEach((el) => {
    const g = groupOf(el);
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(el);
  });
  const wall = [...groups.entries()]
    .sort(([a], [b]) => box(a).top - box(b).top || box(a).left - box(b).left)
    .flatMap(([, els]) => inRows(els));

  return [...wall, ...visible.filter(onDesk).sort(byLeft)];
}

function runIntro() {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
  if (phone || reduceMotion || introSeen()) return;

  const timers = [];
  let stopped = false;
  const targets = [window, document];
  // the home page around the room (same site): scrolling or keys there stop it too
  try { if (window.parent !== window && window.parent.document) targets.push(window.parent); } catch { /* other origin */ }
  const events = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];

  function stop() {
    if (stopped) return;
    stopped = true;
    timers.forEach(clearTimeout);
    scene.querySelectorAll('.obj.is-hinting').forEach((el) => el.classList.remove('is-hinting'));
    targets.forEach((t) => events.forEach((e) => t.removeEventListener(e, stop, true)));
    markIntroSeen();
  }
  targets.forEach((t) => events.forEach((e) => t.addEventListener(e, stop, { capture: true, passive: true })));

  timers.push(setTimeout(() => {
    if (stopped) return;
    markIntroSeen();
    const order = introOrder();
    order.forEach((el, i) => {
      timers.push(setTimeout(() => el.classList.add('is-hinting'), i * INTRO_STEP));
      timers.push(setTimeout(() => el.classList.remove('is-hinting'), i * INTRO_STEP + INTRO_SHOW));
    });
    // done: stop listening
    timers.push(setTimeout(stop, (order.length - 1) * INTRO_STEP + INTRO_SHOW));
  }, INTRO_DELAY));
}

if (document.readyState === 'complete') runIntro();
else window.addEventListener('load', runIntro, { once: true });

// Project frames: show the project's picture when data-frame-img is set.
// The drawing stays until the image has loaded (or if the file is missing).
document.querySelectorAll('.frame[data-frame-img]').forEach((frame) => {
  const src = frame.dataset.frameImg;
  if (!src) return;
  const img = new Image();
  img.className = 'frame-img';
  img.alt = '';
  img.decoding = 'async';
  img.onload = () => {
    frame.querySelector('.frame-art').replaceChildren(img);
    frame.classList.add('has-img');
  };
  img.src = src;
});

// ---------- Laptop: "My work" (phones only) ----------
// On phones a tap shows the "My work" tag and scrolls the home page around
// the room down to "Selected work" (#work, its heading just under the nav), without reloading it; focus moves
// there too. The scroll is smooth unless reduced motion is on (the page's
// scroll-behavior, src/index.css). Without the home page around it, the link
// opens /#work. On desktop the laptop is decoration only (.is-off: out of
// the tab order and hidden from screen readers; css/mobile.css: no pointer).
(function laptopLink() {
  const laptop = document.querySelector('.laptop');
  if (!laptop) return;
  const phone = window.matchMedia('(max-width: 700px)');
  const TAG_BEAT = 350; // ms: the tag shows before the page starts moving
  const sync = () => {
    const off = !phone.matches;
    laptop.classList.toggle('is-off', off);
    if (off) {
      laptop.setAttribute('tabindex', '-1');
      laptop.setAttribute('aria-hidden', 'true');
    } else {
      laptop.removeAttribute('tabindex');
      laptop.removeAttribute('aria-hidden');
    }
  };
  sync();
  phone.addEventListener('change', sync);

  let timer;
  laptop.addEventListener('click', (e) => {
    let target = null;
    try { target = window.parent !== window && window.parent.document.getElementById('work'); } catch { /* other origin */ }
    if (!target) return; // follow the link
    e.preventDefault();
    laptop.classList.add('is-hinting');
    clearTimeout(timer);
    timer = setTimeout(() => {
      laptop.classList.remove('is-hinting');
      laptop.blur();
      // "Selected work" lands just under the site's fixed nav. offsetTop
      // ignores the section's fade-in shift, which is still running.
      const doc = target.ownerDocument;
      const heading = target.querySelector('h2') || target;
      let top = 0;
      for (let el = heading; el; el = el.offsetParent) top += el.offsetTop;
      const nav = doc.querySelector('header');
      const navBottom = nav ? nav.getBoundingClientRect().bottom : 64;
      doc.defaultView.scrollTo({ top: Math.max(0, top - navBottom - 24) });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }, TAG_BEAT);
  });
})();

// ---------- Phones: the "Tap around the room" hint ----------
// Shown for the first 3 seconds, then hidden; each tap anywhere shows it
// again for 3 seconds (css/mobile.css, .is-shown). Desktop: always shown.
(function roomHint() {
  const hint = document.querySelector('.room-hint');
  if (!hint) return;
  const HINT_SHOW = 3000;
  let timer;
  const show = () => {
    hint.classList.add('is-shown');
    clearTimeout(timer);
    timer = setTimeout(() => hint.classList.remove('is-shown'), HINT_SHOW);
  };
  show();
  document.addEventListener('pointerdown', show, { passive: true });
})();

// ---------- Phones: greeting's height ----------
// The room fills the first screen above the greeting (css/mobile.css,
// --text-h). The greeting's height depends on how its lines wrap, so it is
// measured here and kept up to date.
(function greetingHeight() {
  const wrap = document.querySelector('.scene-wrap');
  const text = document.querySelector('.hero-intro__text');
  if (!wrap || !text) return;
  const set = () => {
    const h = text.offsetHeight;
    if (h) wrap.style.setProperty('--text-h', `${h}px`);
    else wrap.style.removeProperty('--text-h'); // hidden (desktop)
  };
  set();
  if ('ResizeObserver' in window) new ResizeObserver(set).observe(text);
  else window.addEventListener('resize', set);
  if (document.fonts) document.fonts.ready.then(set);
})();

// ---------- Room shell: ceiling, floor (and side walls) in perspective ----------
// The back wall (.room-view) is placed by CSS. It starts under the ceiling
// line C (0 on shorter screens: no ceiling). This reads its corners and draws
// the surfaces around it into svg.room-shell, as seen from the front:
//   ceiling (0,0) (W,0) (R,C) (L,C)
//   left (0,0) (L,C) (L,B) (0,H)      right (W,0) (R,C) (R,B) (W,H)
//   floor (L,B) (R,B) (W,H) (0,H)
// Normally L = 0 and R = W, so the side walls have no width and the floor is
// a rectangle. The vanishing point is in the middle of the drawn wall (rows
// --wall-top to the floor line), 45% down. Floor planks start on the back
// edge every 14.4 grid units and run towards it. The rug is a rectangle on
// the floor: its back edge is behind the desk, its sides run along the same
// lines as the planks; its front end comes into view on screens under 800px.
// Redrawn only when a size changes.
(function roomShell() {
  const backdrop = document.querySelector('.scene-backdrop');
  const wall = document.querySelector('.room-view');
  const svg = backdrop && backdrop.querySelector('.room-shell');
  if (!svg || !wall) return;
  const $ = (sel) => svg.querySelector(sel);
  const pts = (list) => list.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
  const NS = 'http://www.w3.org/2000/svg';

  // Floor depth in grid rows (from the floor line to the bottom edge) that a
  // desktop hero of width W and height H gets. Same maths as css/scene.css
  // (--bh, --ru, --bt); used to size the rug.
  function floorRowsAt(W, H) {
    const css = getComputedStyle(wall);
    const num = (name, fallback) => parseFloat(css.getPropertyValue(name)) || fallback;
    const cols = 225, rows = num('--wall-rows', 97), cap = num('--cap', 0.88), ceilMin = 88;
    const bh = Math.min(W / (cols / rows), H * cap);
    const ru = bh / rows;
    const f = H - bh;
    const bt = Math.min(Math.max(0.5 * f, ceilMin), f - 6 * ru - 0.05 * H);
    return (H - (bt + bh)) / ru;
  }

  function draw() {
    const box = backdrop.getBoundingClientRect();
    const w = wall.getBoundingClientRect();
    const st = scene.getBoundingClientRect();
    const W = box.width, H = box.height;
    if (!W || !H || !w.width) return;
    const u = st.width / 225;                 // one grid unit of the drawing
    const wallTop = parseFloat(getComputedStyle(wall).getPropertyValue('--wall-top')) || 0;
    const L = w.left - box.left, R = L + w.width;
    const B = w.bottom - box.top;             // floor line
    const T = st.top - box.top + wallTop * u; // top of the drawn wall
    const vx = L + w.width / 2, vy = T + 0.45 * (B - T);

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const C = w.top - box.top;                // ceiling line (0 when there is no ceiling)
    const ceiling = pts([[0, 0], [W, 0], [R, C], [L, C]]);
    $('.shell-ceiling').setAttribute('points', ceiling);
    $('.shell-ceiling-clip').setAttribute('points', ceiling);
    $('.shell-side--left').setAttribute('points', pts([[0, 0], [L, C], [L, B], [0, H]]));
    $('.shell-side--right').setAttribute('points', pts([[W, 0], [R, C], [R, B], [W, H]]));
    const floor = pts([[L, B], [R, B], [W, H], [0, H]]);
    $('.shell-floor').setAttribute('points', floor);
    $('.shell-floor-clip').setAttribute('points', floor);

    // skirting board just below the wall's bottom edge
    const base = $('.shell-base');
    base.setAttribute('x', L); base.setAttribute('width', w.width);
    base.setAttribute('y', B); base.setAttribute('height', 1.2 * u);

    // planks: thin wedges, 0.4 units wide at the back, wider towards the front
    const g = $('.shell-planks');
    g.replaceChildren();
    const k = (H - B) / (B - vy);             // x1 = x0 + (x0 - vx) * k
    const pitch = 14.4 * u;
    const first = st.left - box.left + 14.2 * u; // aligned with the drawing's grid
    const start = first - Math.ceil((first - L) / pitch) * pitch;
    for (let x0 = start; x0 <= R; x0 += pitch) {
      if (x0 < L) continue;
      const x1 = x0 + (x0 - vx) * k;
      const h0 = 0.2 * u, h1 = h0 * (1 + k);
      const p = document.createElementNS(NS, 'polygon');
      p.setAttribute('class', 'shell-plank');
      p.setAttribute('points', pts([[x0 - h0, B], [x0 + h0, B], [x1 + h1, H], [x1 - h1, H]]));
      g.appendChild(p);
    }

    // ceiling lines: like the planks (every 14.4 units along the back edge),
    // running up from the ceiling line to the top edge along rays from V
    const beams = $('.shell-beams');
    beams.replaceChildren();
    if (C > 1) {
      const up = (x) => vx + (x - vx) * ((0 - vy) / (C - vy)); // where the ray meets y = 0
      for (let x0 = start; x0 <= R; x0 += pitch) {
        const h = 0.2 * u;
        const p = document.createElementNS(NS, 'polygon');
        p.setAttribute('class', 'shell-beam');
        p.setAttribute('points', pts([[x0 - h, C], [x0 + h, C], [up(x0 + h), 0], [up(x0 - h), 0]]));
        beams.appendChild(p);
      }
    }

    // rug: a rectangle on the floor. Back edge 3 rows in front of the wall and
    // as wide as the desk, so it's hidden under the desk and doesn't reach the
    // wall line. Sides follow rays from the vanishing point. Its length is the
    // floor depth an 800px-wide hero of this height would have: wider screens
    // have less floor, so the front end is past the bottom edge; from 800px
    // down it comes into view. A lighter line runs just inside the edge.
    const ry = B + 3 * u;
    const rugFront = B + floorRowsAt(800, H) * u;
    const across = (x, y, toY) => [vx + (x - vx) * ((toY - vy) / (y - vy)), toY];
    const rug = (half, back, front) => [[vx - half, back], [vx + half, back], across(vx + half, back, front), across(vx - half, back, front)];
    $('.shell-rug').setAttribute('points', pts(rug(50 * u, ry, rugFront)));
    const e = rug(48.4 * u, ry + 0.8 * u, rugFront - 0.8 * u);
    const edge = $('.shell-rug-edge');
    edge.setAttribute('d', `M${pts(e).replace(/ /g, ' L')}Z`);
    edge.setAttribute('stroke-width', (0.5 * u).toFixed(2));
  }

  draw();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(draw);
    ro.observe(backdrop);
    ro.observe(wall);
  } else {
    window.addEventListener('resize', draw);
  }
})();

// GoatCounter click events. The site's bind_events() only sees the parent page,
// not this iframe, so the room's [data-goatcounter-click] links (CV, LinkedIn)
// send their event through the parent's goatcounter (same names as on the site).
(() => {
  const gc = () => { try { return window.parent !== window ? window.parent.goatcounter : null; } catch { return null; } };
  document.querySelectorAll('[data-goatcounter-click]').forEach((el) => {
    const send = () => gc()?.count?.({ event: true, path: el.dataset.goatcounterClick, title: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 200) });
    el.addEventListener('click', send);
    el.addEventListener('auxclick', send);  // middle click
  });
})();
