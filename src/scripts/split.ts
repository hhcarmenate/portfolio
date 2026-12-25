/**
 * The draggable line that divides the interface layer from the code layer.
 *
 * It rests in the middle over the hero on wide screens and at the right edge (full interface)
 * everywhere else, moving by itself between the two until the visitor takes control.
 */

const MIN = 3;
const FULL = 100;
const MIDDLE = 50;
/** The knob never gets closer than this to the sides of the screen, as in split.css */
const KNOB_INSET = 32;
/** Room a label needs beside the knob */
const LABEL_ROOM = 130;

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const wide = window.matchMedia('(min-width: 1001px)');

const root = document.documentElement;
const hero = document.querySelector('.hero') as HTMLElement;
const knob = document.getElementById('knob') as HTMLElement;
const grip = knob.parentElement as HTMLElement;

// split.css sets the first position, so nothing jumps when this script starts
let pos = parseFloat(getComputedStyle(root).getPropertyValue('--x'));
/** Where the line is, or where it is heading while it slides */
let goal = pos;
let raf = 0;
/** Until the visitor moves the line */
let auto = true;
let pastHero = false;
/** Keyboard focus is on something that the middle position would cover */
let reading = false;

// One position for the whole page: only a CSS variable changes
function setPos(value: number) {
  pos = Math.min(FULL, Math.max(MIN, value));
  root.style.setProperty('--x', `${pos}%`);
  const line = (pos / 100) * root.clientWidth;
  root.classList.toggle('full', pos === FULL);
  root.classList.toggle('edge-l', line < LABEL_ROOM);
  root.classList.toggle('edge-r', line > root.clientWidth - LABEL_ROOM);
  const rounded = Math.round(pos);
  knob.setAttribute('aria-valuenow', String(rounded));
  knob.setAttribute('aria-valuetext', pos === FULL ? 'Full interface' : `${rounded} % interface`);
}

const easeInOutCubic = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2);
const easeOutQuart = (p: number) => 1 - (1 - p) ** 4;

function slide(to: number, ms = 900, ease = easeInOutCubic) {
  cancelAnimationFrame(raf);
  goal = to;
  if (calm.matches) return setPos(to);
  const from = pos;
  let start: number | undefined;
  const tick = (now: number) => {
    start ??= now;
    const p = Math.min(1, (now - start) / ms);
    setPos(from + (to - from) * ease(p));
    if (p < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}

/** The visitor moves the line: from here on it stays where they leave it */
function take(value: number) {
  auto = false;
  cancelAnimationFrame(raf);
  setPos(value);
  goal = pos;
}

const rest = () => (wide.matches && !pastHero && !reading ? MIDDLE : FULL);

function settle(ms = 700) {
  if (auto && rest() !== goal) slide(rest(), ms, easeOutQuart);
}

function track() {
  pastHero = window.scrollY > hero.offsetHeight * 0.35;
  root.classList.toggle('past-hero', pastHero);
}

// Pointer Events cover mouse, touch and pen
let grab: { x: number; offset: number; moved: boolean } | null = null;
knob.addEventListener('pointerdown', (e) => {
  if (e.button) return;
  cancelAnimationFrame(raf);
  knob.setPointerCapture(e.pointerId);
  grab = { x: e.clientX, offset: 0, moved: false };
});
knob.addEventListener('pointermove', (e) => {
  if (!grab) return;
  if (!grab.moved) {
    // A tap is not a drag
    if (Math.abs(e.clientX - grab.x) < 3) return;
    grab = { x: e.clientX, offset: e.clientX - (pos / 100) * root.clientWidth, moved: true };
    grip.classList.add('drag');
  }
  // The line starts exactly where it was, then closes the gap to the pointer as it moves.
  // At the edges that gap includes the inset that keeps the knob on screen.
  const gap = grab.offset * Math.max(0, 1 - Math.abs(e.clientX - grab.x) / 80);
  take(((e.clientX - gap) / root.clientWidth) * 100);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  knob.addEventListener(type, () => {
    if (!grab) return;
    const { moved } = grab;
    grab = null;
    grip.classList.remove('drag');
    if (!moved) {
      // The tap may have paused a slide
      if (pos !== goal) slide(goal, 300, easeOutQuart);
    } else if ((pos / 100) * root.clientWidth > root.clientWidth - KNOB_INSET - 8) {
      // The knob already touches the edge: finish on the full interface
      slide(FULL, 200, easeOutQuart);
    }
  });
}

knob.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 10 : 2;
  const targets: Record<string, number> = {
    ArrowLeft: pos - step,
    ArrowDown: pos - step,
    ArrowRight: pos + step,
    ArrowUp: pos + step,
    PageDown: pos - 10,
    PageUp: pos + 10,
    Home: MIN,
    End: FULL,
  };
  const to = targets[e.key];
  if (to === undefined) return;
  e.preventDefault();
  take(to);
});

for (const [label, to] of [['.la', FULL], ['.lb', MIN]] as const) {
  document.querySelector(label)?.addEventListener('click', () => {
    auto = false;
    slide(to);
  });
}

// If keyboard focus lands on something covered by the code layer, move the line out of the way
document.addEventListener('focusin', (e) => {
  const el = e.target as HTMLElement;
  const onInterface = !!el.closest('.out') && el.matches(':focus-visible');
  const covered = (at: number) =>
    onInterface && el.getBoundingClientRect().right > (at / 100) * root.clientWidth;

  reading = covered(MIDDLE) || (reading && onInterface);
  if (auto) settle(500);
  else if (covered(goal)) slide(FULL, 500);
});
document.addEventListener('focusout', (e) => {
  if (e.relatedTarget || !document.hasFocus()) return;
  reading = false;
  settle();
});

window.addEventListener(
  'scroll',
  () => {
    track();
    settle();
  },
  { passive: true }
);
wide.addEventListener('change', () => {
  track();
  settle();
});

// Entrance: once per load and only where the line rests in the middle, from the right edge
track();
if (rest() === MIDDLE) slide(MIDDLE, 1100, easeOutQuart);
else {
  goal = FULL;
  setPos(FULL);
}

export {};
