/* ══════════════════════════════════════════════════════════
   Aviso de demostración — mide el banner fijo y ajusta la página
   para que el header de cada sitio quede debajo.
   ══════════════════════════════════════════════════════════ */
(function () {
  var notice = document.getElementById('demoNotice');
  if (!notice) return;

  var root = document.documentElement;

  function sync() {
    if (!notice.isConnected) return;
    root.style.setProperty('--md-notice-h', notice.offsetHeight + 'px');
  }

  sync();
  window.addEventListener('resize', sync, { passive: true });

  var close = notice.querySelector('.demo-notice-close');
  if (close) {
    close.addEventListener('click', function () {
      notice.remove();
      root.style.setProperty('--md-notice-h', '0px');
    });
  }
})();
