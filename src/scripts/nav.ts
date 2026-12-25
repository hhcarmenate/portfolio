/** Marks the nav link of the last section whose top has crossed the line below the sticky header. */

const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-section]')];
const sections = [...new Set(links.map((l) => l.dataset.section!))]
  .map((id) => document.getElementById(id))
  .filter((el) => el !== null);
const header = document.querySelector('header')!;

function update() {
  const line = header.getBoundingClientRect().height + 8;
  // Above the first section (hero and summary) nothing is active
  const active = sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1)?.id;
  links.forEach((l) => {
    if (l.dataset.section === active) l.setAttribute('aria-current', 'true');
    else l.removeAttribute('aria-current');
  });
}

let ticking = false;
function schedule() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    update();
    ticking = false;
  });
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('pageshow', schedule);
// Sections also move without any scrolling: rotation, late fonts, roles that expand or collapse.
// The observer reports once on start, which covers the first paint.
new ResizeObserver(schedule).observe(document.body);
