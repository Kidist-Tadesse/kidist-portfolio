// Tilts a card towards the mouse and moves its light. Touch screens keep it flat.
export function tilt(e) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = e.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  card.style.setProperty('--x', `${x * 100}%`);
  card.style.setProperty('--y', `${y * 100}%`);
  card.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
  card.style.setProperty('--rx', `${(0.5 - y) * 9}deg`);
}

export function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
}
