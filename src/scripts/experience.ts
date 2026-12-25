/** Expands and collapses a role, in the interface and in the code behind it at the same time. */

document.querySelectorAll<HTMLButtonElement>('.toggle').forEach((button) => {
  const id = button.closest<HTMLElement>('[data-job]')!.dataset.job;
  const layers = document.querySelectorAll(`[data-job="${id}"]`);

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    layers.forEach((layer) => layer.classList.toggle('open', open));
    // Collapsing pulls the button up: keep it on screen
    if (!open) button.scrollIntoView({ block: 'nearest' });
  });
});
