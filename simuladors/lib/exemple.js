/* Aspecte comú de tots els exemples de les unitats: vora fina, l'etiqueta «Exemple», el dibuix de l'objecte
   i un sol color a dins (es canvia a les variables de .exb).
     <div class="exb" data-ex="Els materials"> ...contingut... </div>
   Opcional: data-interactiu (s'hi poden tocar coses) i data-sense-dibuix.
   El dibuix de l'objecte surt d'un <template id="exDibuix" data-peu="Suport per al mòbil"> de la pàgina.
   S'ha de carregar al final del body, abans de mobil.js i del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.exb{--s:#b45309;--c:#8a3f06;--t:#fbe3c0;--t2:#fdf1de;--deep:#6b3004;--yel:#fbe3c0;--m:#d98a3d;position:relative;margin:26px 0 28px;border:2px solid var(--s);background:#fff}
.exb>.exc{display:flex;align-items:center;gap:14px;min-height:62px;background:var(--t2);border-bottom:2px solid var(--s)}
.exc .exp{align-self:stretch;display:flex;align-items:center;padding:0 16px;background:var(--s);color:#fff;font-size:18px;font-weight:700}
.exc svg{flex:none;width:58px;height:54px;padding:3px 0}.exc b{flex:1;min-width:0;font-size:21px;line-height:1.15;font-weight:700;color:var(--c)}.exc b small{display:block;font-size:14px;font-weight:300;color:#000}
.exc .xin{flex:none;margin-right:14px;padding:4px 10px;background:#fff;color:var(--c);border:1.500px solid var(--s);font-size:13px;font-weight:700}
.exb>.exd{padding:16px}.exd>:first-child{margin-top:0}.exd>:last-child{margin-bottom:0}
.exd .tria3>div,.exd .targ .cos{background:var(--t2)}.exd .tria3 .bt,.exd .q5 i:not(.p){background:#fff}.exd .q5.r i.p{background:var(--deep)}
.exn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.exn>div{background:var(--t2);padding:11px 13px 13px}.exn h5{margin:0 0 3px;font-size:18px;font-weight:700}.exn dl{margin:0}.exn dl>div{display:grid;grid-template-columns:82px minmax(0,1fr);gap:6px;padding-top:6px;font-size:15px}.exn dt{font-weight:300}.exn dd{margin:0}.exn .rs dd{font-weight:700;color:var(--c)}
@media(max-width:900px){.exn{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){.exb>.exc{gap:9px;flex-wrap:wrap}.exc .exp{flex:1 0 100%;padding:5px 11px;font-size:16px}.exc svg{width:46px;height:46px;margin:0 0 5px 8px}.exc b{font-size:18px}.exb>.exd{padding:12px 10px}}
@media print{.exb{break-inside:avoid}}`;
  document.head.append(st);
  const dib = document.getElementById('exDibuix');
  document.querySelectorAll('.exb').forEach(x => {
    const cos = document.createElement('div'); cos.className = 'exd'; cos.append(...x.childNodes);
    const f = dib && !('senseDibuix' in x.dataset);
    x.innerHTML = `<div class="exc"><span class="exp">Exemple</span>${f ? dib.innerHTML : ''}<b>${f ? '<small></small>' : ''}<span></span></b>${'interactiu' in x.dataset ? '<span class="xin">Interactiu</span>' : ''}</div>`;
    x.querySelector('.exc b span').textContent = x.dataset.ex; if (f) x.querySelector('.exc small').textContent = dib.dataset.peu;
    /* Dins l'exemple, els dibuixos també agafen el color de l'exemple */
    cos.querySelectorAll('svg').forEach(v => { v.innerHTML = v.innerHTML.replace(/#990000/gi, '#8a3f06').replace(/#cc0000/gi, '#b45309').replace(/#f4cccc/gi, '#fbe3c0'); });
    x.append(cos);
  });
})();
