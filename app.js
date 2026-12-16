// Envoltorio instalable de IS+GPS: muestra la web app de Apps Script a pantalla completa.
(function () {
  var page = document.documentElement.getAttribute('data-pagina') || '';
  var root = document.documentElement.getAttribute('data-raiz') || './';
  var frame = document.getElementById('app');
  var loading = document.getElementById('cargando');
  var offline = document.getElementById('sin-conexion');

  function open() {
    if (!navigator.onLine) { offline.hidden = false; loading.hidden = true; return; }
    offline.hidden = true;
    loading.hidden = false;
    var saved = '';
    try { saved = page ? '' : localStorage.getItem(KEY) || ''; } catch (e) {}
    frame.src = window.IS_GPS_URL + (page ? '?p=' + page : saved ? '?d=' + encodeURIComponent(saved) : '');
  }

  // La app del chofer avisa con qué vehículo quedó asociado este celular; se guarda aquí (almacenamiento
  // de la app instalable, que no se borra al cerrar) y se le devuelve al abrir.
  var KEY = 'isgpsCelular';
  window.addEventListener('message', function (e) {
    if (page || !/\.googleusercontent\.com$/.test(new URL(e.origin).hostname)) return;
    var d = e.data || {};
    if (d.isgps !== 'celular') return;
    try { d.token ? localStorage.setItem(KEY, String(d.token)) : localStorage.removeItem(KEY); } catch (err) {}
  });
  frame.addEventListener('load', function () { if (frame.src) loading.hidden = true; });
  document.getElementById('reintentar').onclick = open;
  window.addEventListener('online', function () { if (!offline.hidden) open(); });
  window.addEventListener('offline', function () { offline.hidden = false; });
  open();

  if ('serviceWorker' in navigator) navigator.serviceWorker.register(root + 'sw.js').catch(function () {});
})();
