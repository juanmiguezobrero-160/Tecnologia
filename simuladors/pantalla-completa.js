/* Barra de botons «Inici» i «Pantalla completa» dins de cada simulador.
   Es col·loca a la fila del logo del curs (a la dreta), amb els colors del curs.
   «Inici» torna al portal de simuladors. «Pantalla completa» serveix per
   projectar a la pissarra digital: dins d'un iframe (Google Sites), si el
   navegador no deixa posar-lo a pantalla completa, obre el simulador en una
   pestanya nova.
   Opcions a l'etiqueta <script>: data-portal="ruta" (on torna «Inici», p. ex. la
   web d'unitats) i data-nomes-inici (sense el botó «Pantalla completa»). */
(function () {
  if (window.__pantallaCompleta) return;
  window.__pantallaCompleta = true;

  var doc = document, el = doc.documentElement;
  /* El portal és la carpeta de sobre de simuladors/ (on hi ha aquest script) */
  var scriptSrc = (doc.currentScript && doc.currentScript.src) || '';
  var opcions = (doc.currentScript && doc.currentScript.dataset) || {};
  var portal = opcions.portal ? new URL(opcions.portal, location.href).href
    : scriptSrc ? new URL('../', scriptSrc).href : '../../';
  var nomesInici = 'nomesInici' in opcions;
  /* Bloqueig des del panell de control */
  if (scriptSrc) {
    var bq = doc.createElement('script');
    bq.src = new URL('lib/bloqueig.js', scriptSrc).href;
    bq.dataset.inici = portal;
    doc.head.appendChild(bq);
    /* Peu amb la llicència */
    var ll = doc.createElement('script');
    ll.src = new URL('lib/llicencia.js', scriptSrc).href;
    doc.head.appendChild(ll);
    /* Logo de Juan Míguez */
    var mr = doc.createElement('script');
    mr.src = new URL('lib/marca.js', scriptSrc).href;
    doc.head.appendChild(mr);
  }
  var dinsIframe = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  /* Colors per defecte de cada curs (fosc, clar); si la pàgina té la capçalera
     «Simulador interactiu», s'agafen els colors d'aquesta capçalera. */
  var PALETA = {
    s2: ['#b45f06', '#fce5cd'], s3: ['#0b5394', '#c9daf8'],
    s4: ['#990000', '#f4cccc'], b2: ['#134f5c', '#d0e0e3']
  };
  var curs = (location.pathname.match(/\/(s2|s3|s4|b2)\//) || [])[1] || 's4';

  function esPantallaCompleta() { return !!(doc.fullscreenElement || doc.webkitFullscreenElement); }
  function potPantallaCompleta() {
    return !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled) &&
      !!(el.requestFullscreen || el.webkitRequestFullscreen);
  }
  function obrePestanya() {
    var w = window.open(location.href, '_blank');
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
    '.pc-fila{display:flex;align-items:center;justify-content:space-between;gap:12px 16px;flex-wrap:wrap}' +
    '.pc-fila>img.logo,.pc-fila>.rotol{margin-top:0!important;margin-bottom:0!important}' +
    '.pc-barra{display:flex;gap:10px;flex-wrap:wrap;margin-left:auto}' +
    '.pc-sola{display:flex;justify-content:flex-end;margin:0 0 14px}' +
    '.pc-btn{display:inline-flex;align-items:center;gap:8px;box-sizing:border-box;min-height:38px;' +
    'padding:6px 14px 6px 8px;border:2px solid #000;border-radius:0;background:var(--pc-t);color:var(--pc-c);' +
    'font:700 15px/1.1 "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:0;text-decoration:none;' +
    'cursor:pointer;box-shadow:3px 3px 0 #000;transition:transform .12s,box-shadow .12s,background .12s,color .12s;white-space:nowrap}' +
    '.pc-btn .pc-emo{display:inline-grid;place-items:center;width:26px;height:26px;border:2px solid #000;background:#fff;' +
    'font-size:15px;line-height:1;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}' +
    '.pc-btn:hover{background:var(--pc-c);color:#fff;transform:translate(-1px,-1px);box-shadow:4px 4px 0 #000}' +
    '.pc-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #000}' +
    '.pc-btn:focus-visible{outline:3px solid var(--pc-c);outline-offset:3px}' +
    '.pc-casa{display:inline-flex;align-items:center;gap:9px;min-height:44px;box-sizing:border-box;padding:0 15px 0 11px;border:2px solid #000;background:#fff;color:#1f1f1f;text-decoration:none;white-space:nowrap;font:300 17px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;transition:color .15s,background .15s,border-color .15s}' +
    '.pc-casa b{font-weight:700}.pc-casa svg{display:block;flex:none;width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.pc-casa:hover,.pc-casa:focus-visible{color:var(--pc-c);background:var(--pc-t);border-color:var(--pc-c)}.pc-casa:focus-visible{outline:3px solid var(--pc-c);outline-offset:2px}' +
    /* La teulada fa un botet i la porta s'obre */
    '.pc-casa svg{overflow:visible}.pc-casa .teu{transition:transform .35s cubic-bezier(.3,1.7,.5,1)}.pc-casa .porta{transform-origin:9.500px 17.500px;transition:transform .4s cubic-bezier(.4,0,.2,1)}' +
    '.pc-casa:hover .teu,.pc-casa:focus-visible .teu{transform:translateY(-2.500px)}.pc-casa:hover .porta,.pc-casa:focus-visible .porta{transform:scaleX(0)}' +
    '@media (prefers-reduced-motion:reduce){.pc-casa .teu,.pc-casa .porta{transition:none}}' +
    '@media (max-width:560px){.pc-casa{font-size:15px;gap:7px;min-height:40px;padding:0 10px 0 8px}.pc-btn{font-size:13px;min-height:34px;padding:4px 10px 4px 6px}.pc-btn .pc-emo{width:22px;height:22px;font-size:13px}}' +
    '@media print{.pc-barra,.pc-sola{display:none!important}}' +
    ':fullscreen{background:#fff;overflow:auto}';
  doc.head.appendChild(css);

  function boto(tag, emo, text) {
    var b = doc.createElement(tag);
    b.className = 'pc-btn';
    b.innerHTML = '<span class="pc-emo" aria-hidden="true">' + emo + '</span><span class="pc-txt">' + text + '</span>';
    return b;
  }

  function posa() {
    /* Colors del curs */
    var c = PALETA[curs][0], t = PALETA[curs][1];
    var lbl = doc.querySelector('td.lbl');
    var bg = function (n) { var v = n && getComputedStyle(n).backgroundColor; return v && v !== 'rgba(0, 0, 0, 0)' && v !== 'transparent' ? v : null; };
    if (lbl && bg(lbl)) { c = getComputedStyle(lbl).color; t = bg(lbl); }

    var barra = doc.createElement('div');
    barra.className = 'pc-barra';
    barra.style.setProperty('--pc-c', c);
    barra.style.setProperty('--pc-t', t);

    var inici = boto('a', '🏠', 'Inici');
    if (nomesInici) { /* A les unitats, icona de línia com les de la portada */
      inici.className = 'pc-casa';
      inici.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="teu" d="M2.500 11.500 12 3l9.500 8.500"/><path d="M5 9.500V21h14V9.500"/><path d="M9.500 21v-7h5v7"/><g class="porta"><path d="M9.500 14h5v7h-5z" fill="currentColor"/></g></svg><span>Totes les <b>unitats</b></span>';
    }
    inici.href = portal;
    inici.title = opcions.portal ? 'Torna a totes les unitats' : 'Torna a la pàgina inicial dels simuladors';
    inici.addEventListener('click', function () { if (esPantallaCompleta()) surt(); });

    var pc = boto('button', '🖥️', 'Pantalla completa');
    pc.type = 'button';
    function actualitza() {
      var dins = esPantallaCompleta();
      pc.querySelector('.pc-emo').textContent = dins ? '↩️' : '🖥️';
      pc.querySelector('.pc-txt').textContent = dins ? 'Surt de pantalla completa' : 'Pantalla completa';
      pc.title = dins ? 'Surt de pantalla completa (Esc)' : 'Projecta el simulador a pantalla completa';
    }
    pc.addEventListener('click', function () { esPantallaCompleta() ? surt() : entra(); });
    doc.addEventListener('fullscreenchange', actualitza);
    doc.addEventListener('webkitfullscreenchange', actualitza);
    actualitza();
    barra.appendChild(inici);
    if (!nomesInici) barra.appendChild(pc);

    /* 1) A la dreta del logo del curs (o del ròtol de les activitats) */
    var logo = doc.querySelector('img.logo') || doc.querySelector('.rotol');
    if (logo && logo.parentNode) {
      var cs = getComputedStyle(logo);
      var fila = doc.createElement('div');
      fila.className = 'pc-fila';
      fila.style.marginTop = cs.marginTop;
      fila.style.marginBottom = cs.marginBottom;
      logo.parentNode.insertBefore(fila, logo);
      fila.appendChild(logo);
      fila.appendChild(barra);
      return;
    }
    /* 2) Si no n'hi ha, una fila pròpia just damunt de la capçalera */
    var cap = doc.querySelector('.head .doc, header.cap, table.pt-head');
    var sola = doc.createElement('div');
    sola.className = 'pc-sola';
    sola.appendChild(barra);
    if (cap && cap.parentNode) cap.parentNode.insertBefore(sola, cap);
    else doc.body.insertBefore(sola, doc.body.firstChild);
  }
  if (doc.body) posa(); else doc.addEventListener('DOMContentLoaded', posa);
})();
