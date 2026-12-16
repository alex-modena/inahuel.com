/* Título animado de pestaña, sin dependencias. */
(() => {
  const title = 'NAHUEL | Ingeniería que deja huella';
  const chars = Array.from(title + '   •   ');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer, startTimer, offset = 0;
  function stop() {
    clearInterval(timer); clearTimeout(startTimer);
    document.title = title; offset = 0;
  }
  function start() {
    stop();
    if (reduced.matches) return;
    startTimer = setTimeout(() => {
      timer = setInterval(() => {
        offset = (offset + 1) % chars.length;
        document.title = chars.slice(offset).concat(chars.slice(0, offset)).join('');
      }, 650);
    }, 1600);
  }
  if (reduced.addEventListener) reduced.addEventListener('change', start);
  else if (reduced.addListener) reduced.addListener(start);
  start();
})();
