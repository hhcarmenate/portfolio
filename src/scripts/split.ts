/** The draggable line that divides the interface layer from the code layer. */

const MIN = 3;
const MAX = 97;
const REST = 50;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

const root = document.documentElement;
const knob = document.getElementById('knob') as HTMLElement;
// split.css starts at 100% when the entrance sweep should play, and at 50% otherwise
let pos = parseFloat(getComputedStyle(root).getPropertyValue('--x'));
let raf = 0;
let sweeping = false;

// One position for the whole page: only a CSS variable changes
function setPos(value: number) {
  pos = Math.min(MAX, Math.max(MIN, value));
  root.style.setProperty('--x', `${pos}%`);
  root.classList.toggle('edge', pos < 9 || pos > 91);
  const rounded = Math.round(pos);
  knob.setAttribute('aria-valuenow', String(rounded));
  knob.setAttribute('aria-valuetext', `${rounded} % interface`);
}

const easeInOutCubic = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2);
const easeOutQuart = (p: number) => 1 - (1 - p) ** 4;

function stop() {
  cancelAnimationFrame(raf);
  sweeping = false;
}

function slide(to: number, ms = 900, ease = easeInOutCubic) {
  stop();
  if (calm.matches) return setPos(to);
  const from = pos;
  let start: number | undefined;
  const tick = (now: number) => {
    start ??= now;
    const p = Math.min(1, (now - start) / ms);
    setPos(from + (to - from) * ease(p));
    if (p < 1) raf = requestAnimationFrame(tick);
    else sweeping = false;
  };
  raf = requestAnimationFrame(tick);
}

// Pointer Events cover mouse, touch and pen
let grab: number | null = null;
knob.addEventListener('pointerdown', (e) => {
  if (e.button) return;
  stop();
  knob.setPointerCapture(e.pointerId);
  grab = e.clientX - (pos / 100) * root.clientWidth;
});
knob.addEventListener('pointermove', (e) => {
  if (grab !== null) setPos(((e.clientX - grab) / root.clientWidth) * 100);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  knob.addEventListener(type, () => {
    grab = null;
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
    End: MAX,
  };
  const to = targets[e.key];
  if (to === undefined) return;
  e.preventDefault();
  stop();
  setPos(to);
});

document.querySelector('.la')?.addEventListener('click', () => slide(MAX));
document.querySelector('.lb')?.addEventListener('click', () => slide(MIN));

// If keyboard focus lands on something covered by the code layer, move the line out of the way
document.addEventListener('focusin', (e) => {
  const el = e.target as HTMLElement;
  // During the sweep, compare with where the line is going to end
  const line = sweeping ? REST : pos;
  if (
    el.closest('.out') &&
    el.matches(':focus-visible') &&
    el.getBoundingClientRect().right > (line / 100) * root.clientWidth
  ) {
    slide(MAX, 500);
  }
});

// Entrance: once per load, from the right edge to the middle
if (pos > REST) {
  slide(REST, 1100, easeOutQuart);
  sweeping = true;
}

export {};
