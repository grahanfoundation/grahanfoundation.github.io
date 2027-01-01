(() => {
  const sky = document.querySelector('[data-sky]');
  const top = document.querySelector('[data-top]');
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // Scrolling through the first screen moves the moon off the sun.
  let queued = false;
  function draw() {
    queued = false;
    const travel = sky.offsetHeight - innerHeight;
    const p = still.matches || travel <= 0 ? 0 : Math.min(1, Math.max(0, scrollY / (travel * 0.8)));
    sky.style.setProperty('--p', p.toFixed(4));
    sky.classList.toggle('is-day', p > 0.5);
    top.classList.toggle('on-day', p > 0.5);
    top.classList.toggle('solid', scrollY > sky.offsetHeight - 80);
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  still.addEventListener('change', queue);
  draw();

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });
})();
