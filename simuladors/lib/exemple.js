/* Aspecte comú de tots els exemples de les unitats: una carpeta de projecte amb la pestanya «Exemple»,
   una capçalera amb foto i, si n'hi ha, una foto instantània enganxada amb un clip.
     <div class="exb" data-ex="Els materials" data-foto="ruta.jpg"> ...contingut... </div>
   Opcional: data-interactiu (s'hi poden tocar coses) i data-sense-dibuix.
   El dibuix de la instantània surt d'un <template id="exDibuix" data-peu="Suport per al mòbil"> de la pàgina.
   S'ha de carregar al final del body, abans de mobil.js i del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.exb{position:relative;margin:58px 6px 30px 0;padding:14px;background:#e0b568;box-shadow:6px 6px 0 #b98d42}
.exb>.exp{position:absolute;left:0;top:-34px;height:35px;padding:0 40px 0 14px;display:flex;align-items:center;gap:8px;background:#e0b568;clip-path:polygon(0 0,calc(100% - 24px) 0,100% 100%,0 100%);font-size:19px;font-weight:700;color:#000}
.exb>.exp svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}
.exb>.exc{position:relative;height:112px;background:#b45309;color:#fff;overflow:hidden}
.exc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 80%}.exc::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#b45309 20%,rgba(180,83,9,.8) 48%,rgba(180,83,9,.12))}
.exc div{position:absolute;z-index:1;left:18px;right:190px;bottom:13px;display:grid;line-height:1.15;text-shadow:0 1px 4px rgba(90,40,0,.5)}.exc b{font-size:26px;font-weight:700}
.exc .xin{position:absolute;z-index:1;left:18px;top:12px;padding:3px 9px;background:#fff;color:#92400e;font-size:13px;font-weight:700}
.exb>.exf{position:absolute;z-index:2;right:26px;top:-26px;width:138px;box-sizing:border-box;padding:8px 8px 7px;background:#fff;transform:rotate(4deg);box-shadow:2px 4px 9px rgba(0,0,0,.4);transition:transform .35s cubic-bezier(.22,.9,.3,1)}.exb:hover>.exf{transform:rotate(-1deg) scale(1.06)}
.exf>svg{display:block;width:100%;background:#f3f3f3}.exf p{margin:5px 0 0;font-size:13px;line-height:1.15;text-align:center;color:#000}.exf .clp{position:absolute;top:-17px;left:18px;width:19px;height:44px;background:none}
.exb>.exd{background:#fff;padding:18px 16px 16px}.exd>:first-child{margin-top:0}.exd>:last-child{margin-bottom:0}
.exn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.exn>div{border:1px solid #e6cfa3;border-top:6px solid #b45309;padding:10px 12px 12px}.exn h5{margin:0 0 3px;font-size:18px;font-weight:700}.exn dl{margin:0}.exn dl>div{display:grid;grid-template-columns:82px minmax(0,1fr);gap:6px;padding-top:6px;font-size:15px}.exn dt{font-weight:700;color:#92400e}.exn dd{margin:0}.exn .rs dd{font-weight:700}
@media(max-width:900px){.exn{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){.exb{padding:9px;margin-right:5px}.exb>.exc{height:98px}.exc div{left:12px;right:108px;bottom:10px}.exc b{font-size:20px}.exb>.exf{right:14px;top:-22px;width:98px;padding:6px}.exf p{font-size:12px}.exb>.exd{padding:14px 11px 12px}.exc .xin{left:12px;top:8px}}
@media(prefers-reduced-motion:reduce){.exf{transition:none!important}}
@media print{.exb{box-shadow:none;break-inside:avoid}}`;
  document.head.append(st);
  const dib = document.getElementById('exDibuix');
  document.querySelectorAll('.exb').forEach(x => {
    const cos = document.createElement('div'); cos.className = 'exd'; cos.append(...x.childNodes);
    const f = dib && !('senseDibuix' in x.dataset);
    x.innerHTML = `<div class="exp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h6l2 2.500h10V19H3z"/></svg>Exemple</div><div class="exc">${x.dataset.foto ? `<img loading="lazy" decoding="async" src="${x.dataset.foto}" alt="">` : ''}${'interactiu' in x.dataset ? '<span class="xin">Interactiu</span>' : ''}<div><b></b></div></div>` + (f ? `<div class="exf" aria-hidden="true"><svg class="clp" viewBox="0 0 20 46"><path d="M5 12V34a5 5 0 0 0 10 0V8a4 4 0 0 0-8 0V32a2 2 0 0 0 4 0V13" fill="none" stroke="#555" stroke-width="2"/></svg>${dib.innerHTML}<p></p></div>` : '');
    x.querySelector('.exc b').textContent = x.dataset.ex; if (f) x.querySelector('.exf p').textContent = dib.dataset.peu;
    x.append(cos);
  });
})();
