/* Botó «Pantalla completa» per projectar els simuladors a la pissarra digital,
   i botó «Inici» per tornar al portal de simuladors (a baix a l'esquerra).
   Funciona dins d'un iframe (Google Sites): si el navegador no deixa posar
   l'iframe a pantalla completa, obre el simulador en una pestanya nova. */
(function () {
  if (window.__pantallaCompleta) return;
  window.__pantallaCompleta = true;

  var doc = document, el = doc.documentElement;
  /* El portal és la carpeta de sobre de simuladors/ (on hi ha aquest script) */
  var scriptSrc = (doc.currentScript && doc.currentScript.src) || '';
  var portal = scriptSrc ? new URL('../', scriptSrc).href : '../../';
  var dinsIframe = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  function esPantallaCompleta() {
    return !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  }
  function potPantallaCompleta() {
    return !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled) &&
      !!(el.requestFullscreen || el.webkitRequestFullscreen);
  }
  function obrePestanya() {
    var url = location.href.split('#')[0] + (location.hash || '');
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (e) {} }
  }
  function entra() {
    if (!potPantallaCompleta()) { obrePestanya(); return; }
    try {
      var p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' }) : el.webkitRequestFullscreen();
      if (p && p.catch) p.catch(function () { if (dinsIframe) obrePestanya(); });
    } catch (e) { if (dinsIframe) obrePestanya(); }
  }
  function surt() {
    if (doc.exitFullscreen) doc.exitFullscreen(); else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
  }

  var css = doc.createElement('style');
  css.textContent =
    '#pc-boto{position:fixed;right:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:8px;' +
    'padding:9px 14px;border:2px solid #000;border-radius:999px;background:rgba(255,255,255,.94);color:#000;' +
    'font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer;' +
    'box-shadow:0 3px 10px rgba(0,0,0,.25);opacity:.85;transition:opacity .2s,transform .2s}' +
    '#pc-boto:hover,#pc-boto:focus-visible{opacity:1;transform:translateY(-1px)}' +
    '#pc-boto svg{width:18px;height:18px;flex:none}' +
    '#pc-inici{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:8px;' +
    'padding:9px 14px;border:2px solid #000;border-radius:999px;background:rgba(255,255,255,.94);color:#000;text-decoration:none;' +
    'font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
    'box-shadow:0 3px 10px rgba(0,0,0,.25);opacity:.85;transition:opacity .2s,transform .2s}' +
    '#pc-inici:hover,#pc-inici:focus-visible{opacity:1;transform:translateY(-1px)}' +
    '#pc-inici svg{width:18px;height:18px;flex:none}' +
    '@media print{#pc-inici{display:none}}' +
    ':fullscreen{background:#fff;overflow:auto}' +
    '@media print{#pc-boto{display:none}}';
  doc.head.appendChild(css);

  var ICO_ENTRA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var ICO_SURT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';

  var b = doc.createElement('button');
  b.id = 'pc-boto';
  b.type = 'button';
  function actualitza() {
    var dins = esPantallaCompleta();
    b.innerHTML = (dins ? ICO_SURT : ICO_ENTRA) + '<span>' + (dins ? 'Surt de pantalla completa' : 'Pantalla completa') + '</span>';
    b.title = dins ? 'Surt de pantalla completa (Esc)' : 'Projecta el simulador a pantalla completa';
  }
  b.addEventListener('click', function () { esPantallaCompleta() ? surt() : entra(); });
  doc.addEventListener('fullscreenchange', actualitza);
  doc.addEventListener('webkitfullscreenchange', actualitza);
  actualitza();

  var inici = doc.createElement('a');
  inici.id = 'pc-inici';
  inici.href = portal;
  inici.title = 'Torna a la pàgina inicial dels simuladors';
  inici.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg><span>Inici</span>';
  inici.addEventListener('click', function () { if (esPantallaCompleta()) surt(); });

  function posa() { doc.body.appendChild(inici); doc.body.appendChild(b); }
  if (doc.body) posa(); else doc.addEventListener('DOMContentLoaded', posa);
})();
