/* Peu amb la llicència, igual a totes les webs. Per canviar de llicència o de text,
   n'hi ha prou de tocar NOM, URL_LLICENCIA, AUTOR o EXCLOS (i els fitxers LICENSE i LLICENCIA.md).
   El carrega pantalla-completa.js a totes les unitats i simuladors; les portades, la PAU i el
   panell el carreguen directament. Opció a l'etiqueta <script>: data-dins="selector", per posar
   el text dins d'un peu que ja existeix; si no, va al final de la pàgina. */
(function () {
  const AUTOR = 'Juan Míguez';
  const NOM = 'Reconeixement-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0)';
  const URL_LLICENCIA = 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca';
  const EXCLOS = 'En queden fora les imatges i els materials d\'altres autors, els logotips, les bases dels concursos i els exàmens oficials, que conserven els seus drets o la seva llicència.';

  if (window.__llicencia) return;
  window.__llicencia = true;
  const dins = document.currentScript && document.currentScript.dataset.dins;
  /* Un simulador obert dins d'una altra pàgina d'aquesta web no repeteix el peu */
  try { if (window.self !== window.top && window.parent.location.origin === location.origin) return; } catch (e) {}

  function posa() {
    const css = document.createElement('style');
    css.textContent =
      '.llic{flex:1 1 100%;margin:8px 0 0;font:400 13px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:0;text-align:left;color:inherit}' +
      '.llic a{color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:2px}' +
      '.llic a:focus-visible{outline:3px solid currentColor;outline-offset:2px}' +
      '.llic-peu{box-sizing:border-box;width:100%;max-width:1180px;margin:0 auto;padding:22px clamp(18px,3vw,40px) 26px;color:#595959}' +
      '.llic-peu .llic{border-top:2px solid #000;margin:0;padding-top:12px}' +
      '@media print{.llic-peu{display:none!important}}';
    document.head.append(css);

    const enllac = document.createElement('link');
    enllac.rel = 'license';
    enllac.href = URL_LLICENCIA;
    document.head.append(enllac);

    const p = document.createElement('p');
    p.className = 'llic';
    p.lang = 'ca';
    p.innerHTML = `© ${AUTOR}. Contingut amb llicència <a href="${URL_LLICENCIA}" target="_blank" rel="license noopener">${NOM}</a>. ${EXCLOS}`;

    const lloc = dins && document.querySelector(dins);
    if (lloc) { lloc.append(p); return; }
    const peu = document.createElement('div');
    peu.className = 'llic-peu';
    peu.setAttribute('role', 'contentinfo');
    peu.append(p);
    document.body.append(peu);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', posa); else posa();
})();
