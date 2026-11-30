// Room behaviour: the lamp (day / night) and the mobile "Tap the room" hint.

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
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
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
    lamp.setAttribute('aria-pressed', String(night));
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

// ---------- "Tap the room" hint (mobile) ----------
// Shown once; fades after the first tap.
const hint = document.querySelector('.tap-hint');
const HINT_KEY = 'room-hint-seen';

function hintSeen() {
  try { return localStorage.getItem(HINT_KEY) === '1'; } catch { return false; }
}

if (hint) {
  if (hintSeen()) {
    hint.classList.add('is-hidden');
  } else {
    scene.addEventListener('pointerdown', () => {
      hint.classList.add('is-hidden');
      try { localStorage.setItem(HINT_KEY, '1'); } catch { /* storage blocked: ignore */ }
    }, { once: true });
  }
}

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
