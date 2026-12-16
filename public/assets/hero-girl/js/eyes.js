// Make the irises follow the cursor and tilt the head toward it.
// Distances are in stage units (--u), so they scale with the room.
const eyes = document.querySelectorAll('.eye');
const eyesBox = document.querySelector('.eyes');
const girl = document.querySelector('.girl');
const face = document.querySelector('.face');
const MAX_MOVE = 0.7; // how far the iris can travel, in --u
const HEAD_MOVE = 0.4; // how far the head can shift, in --u
const HEAD_TILT = 4; // how far the head can tilt, in degrees

const u = (n) => `calc(${n} * var(--u))`;

// While the home page's entrance plays (.sg-entrance on the site's <html>,
// src/components/HeroEntrance.jsx), the cursor is ignored, so the face
// doesn't jump while the illustration rises in.
const entrancePlaying = () => {
  try {
    return window.parent !== window && window.parent.document.documentElement.classList.contains('sg-entrance');
  } catch {
    return false;
  }
};

// Look toward a point given in this page's own coordinates (as clientX/Y).
function look(clientX, clientY) {
  if (entrancePlaying()) return;
  // One shared look direction, measured from the point between the eyes,
  // so both eyes always move together
  const eyesRect = eyesBox.getBoundingClientRect();
  const ex = clientX - (eyesRect.left + eyesRect.width / 2);
  const ey = clientY - (eyesRect.top + eyesRect.height / 2);

  // Close to the face the eyes stay near the middle; further away they reach the full distance
  const strength = Math.min(Math.hypot(ex, ey) / 150, 1);
  const angle = Math.atan2(ey, ex);
  const x = Math.cos(angle) * MAX_MOVE * strength;
  const y = Math.sin(angle) * MAX_MOVE * strength;

  eyes.forEach((eye) => {
    // The second eye is mirrored with scaleX(-1), so flip its horizontal movement
    const flip = eye.classList.contains('e2') ? -1 : 1;
    eye.style.setProperty('--x', u(x * flip));
    eye.style.setProperty('--y', u(y));
  });

  // Move the head (and hair) slightly toward the cursor
  const faceRect = face.getBoundingClientRect();
  const dx = clientX - (faceRect.left + faceRect.width / 2);
  const dy = clientY - (faceRect.top + faceRect.height / 2);

  // -1 … 1 depending on how far the cursor is from the face
  const nx = Math.max(-1, Math.min(1, dx / (window.innerWidth / 2)));
  const ny = Math.max(-1, Math.min(1, dy / (window.innerHeight / 2)));

  // Mostly a gentle tilt toward the cursor, with just a hint of shift
  girl.style.setProperty('--tilt', `${nx * HEAD_TILT}deg`);
  girl.style.setProperty('--hx', u(nx * HEAD_MOVE));
  girl.style.setProperty('--hy', u(ny * HEAD_MOVE * 0.5));
}

// The cursor over the illustration itself
document.addEventListener('mousemove', (event) => look(event.clientX, event.clientY));

// The cursor anywhere else on the home page: src/components/HomeHero.jsx
// sends its position, already converted to this page's coordinates
window.addEventListener('message', (event) => {
  if (event.origin !== window.location.origin) return;
  if (event.data?.type !== 'sg-pointer') return;
  look(event.data.x, event.data.y);
});
