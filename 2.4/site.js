'use strict';
(function () {
  const languageMenu = document.querySelector('.locale');
  if (languageMenu) {
    document.addEventListener('click', e => { if (!languageMenu.contains(e.target)) languageMenu.open = false; });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && languageMenu.open) {
        languageMenu.open = false;
        languageMenu.querySelector('summary').focus();
      }
    });
  }
  const movie = document.querySelector('#film');
  const chooser = document.querySelector('#edition');
  if (!movie || !chooser) return;
  const direct = document.querySelector('#direct');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let clip = movie.getAttribute('src');
  function playAt(t, move) {
    if (move) movie.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'center'});
    movie.currentTime = t;
    const result = movie.play();
    if (result) result.catch(() => { movie.controls = true; });
  }
  function sync() {
    const selected = chooser.selectedOptions[0];
    const fixed = selected.value.endsWith('-scroll.mp4');
    document.querySelectorAll('[data-voice]').forEach(el => { el.hidden = fixed; });
    document.querySelectorAll('[data-fixed]').forEach(el => { el.hidden = !fixed; });
    movie.setAttribute('aria-label', selected.textContent);
    direct.href = selected.value;
    if (selected.value === clip) return;
    clip = selected.value;
    movie.src = clip;
    movie.load();
    playAt(0, false);
  }
  chooser.addEventListener('change',sync);
  for (const key of document.querySelectorAll('button[data-time]')) {
    key.addEventListener('click', () => playAt(Number(key.dataset.time), true));
  }
  sync();
  if (!reduced && !document.hidden) {
    movie.muted = true;
    playAt(0, false);
  }
})();
