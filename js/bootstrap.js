/* Loads config.js fresh every time (no browser cache) then starts the site */
(function () {
  var base = window.HOTEL_JS_BASE;
  if (!base) {
    var scripts = document.getElementsByTagName('script');
    var tag = scripts[scripts.length - 1];
    if (tag && tag.src && tag.src.indexOf('bootstrap.js') !== -1) {
      base = tag.src.replace(/bootstrap\.js.*$/, '');
    } else {
      base = /\/pages\//i.test((location.href || '').replace(/\\/g, '/')) ? '../js/' : 'js/';
    }
  }
  if (base.charAt(base.length - 1) !== '/') base += '/';

  function loadScript(file, next) {
    var s = document.createElement('script');
    s.src = file + '?_=' + Date.now();
    s.onload = next;
    s.onerror = function () {
      var msg = 'Cannot load: ' + file + '\n\nOpen index.html by double-clicking it inside the "hotel template" folder.';
      document.body.innerHTML =
        '<div style="padding:40px;font-family:sans-serif;background:#111;color:#f5efe6;min-height:100vh">' +
        '<h2 style="color:#d4af64">Config not loaded</h2><p>' + msg + '</p></div>';
      console.error(msg);
    };
    (document.head || document.documentElement).appendChild(s);
  }

  function run() {
    loadScript(base + 'config.js', function () {
      if (!window.CONFIG) {
        alert('config.js loaded but CONFIG is empty. Open browser Console (F12) and check for red errors in config.js');
        return;
      }
      loadScript(base + 'main.js', function () {
        if (typeof window.startHotelSite === 'function') {
          window.startHotelSite();
        } else {
          alert('main.js failed to start. Press F12 → Console tab → check errors.');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
