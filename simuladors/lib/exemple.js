/* Aspecte comú dels exemples de les unitats. N'hi ha de dues classes:
   1. Exemple d'una cosa que s'acaba d'explicar: gris, amb una lupa.
        <div class="exb" data-ex="Els materials"> ...contingut... </div>
   2. Exercici resolt pas a pas: turquesa, amb una fitxa i una marca.
        <div class="exb" data-resolt data-ex="Càlcul de l'escala"> ...contingut... </div>
   Opcional: data-interactiu (s'hi poden tocar coses) i data-sense-dibuix.
   El dibuix de l'objecte surt d'un <template id="exDibuix" data-peu="Suport per al mòbil"> de la pàgina.
   S'ha de carregar al final del body, abans de mobil.js i del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.exb{--s:#434343;--c:#262626;--t:#dedede;--t2:#f1f1f1;--deep:#111;--yel:#dedede;--m:#777;position:relative;margin:26px 0 28px;border:2px solid var(--s);background:#fff}
.exb.resolt{--s:#0f766e;--c:#0b514b;--t:#c5e6e2;--t2:#e6f5f3;--deep:#083b37;--yel:#c5e6e2;--m:#4aa39b}
.exb>.exc{display:flex;align-items:center;gap:14px;min-height:62px;background:var(--t2);border-bottom:2px solid var(--s)}
.exc .exp{align-self:stretch;display:flex;align-items:center;gap:6px;padding:0 16px 0 5px;background:var(--s);color:#fff;font-size:18px;line-height:1.1;font-weight:700}
.exc .exp svg{width:76px;height:60px;padding:0}.exc .exp svg *{transform-box:view-box}
.exc .lup{animation:exl 3.6s ease-in-out infinite}@keyframes exl{0%,100%{transform:translate(-9px,-3px)}50%{transform:translate(11px,5px)}}
.exc .vis{stroke-dasharray:60;animation:exv 3.2s ease-out infinite}@keyframes exv{0%{stroke-dashoffset:60}45%,100%{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.exc .lup,.exc .vis{animation:none}}
.exc svg{flex:none;width:58px;height:54px;padding:3px 0}.exc b{flex:1;min-width:0;font-size:21px;line-height:1.15;font-weight:700;color:var(--c)}.exc b small{display:block;font-size:14px;font-weight:300;color:#000}
.exc .xin{flex:none;margin-right:14px;padding:4px 10px;background:#fff;color:var(--c);border:1.500px solid var(--s);font-size:13px;font-weight:700}
.exb>.exd{padding:16px}.exd>:first-child{margin-top:0}.exd>:last-child{margin-bottom:0}
.exd .tria3>div,.exd .targ .cos{background:var(--t2)}.exd .tria3 .bt,.exd .q5 i:not(.p){background:#fff}.exd .q5.r i.p{background:var(--deep)}
.exn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.exn>div{background:var(--t2);padding:11px 13px 13px}.exn h5{margin:0 0 3px;font-size:18px;font-weight:700}.exn dl{margin:0}.exn dl>div{display:grid;grid-template-columns:82px minmax(0,1fr);gap:6px;padding-top:6px;font-size:15px}.exn dt{font-weight:300}.exn dd{margin:0}.exn .rs dd{font-weight:700;color:var(--c)}
@media(max-width:900px){.exn{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){.exb>.exc{gap:9px;flex-wrap:wrap}.exc .exp{flex:1 0 100%;padding:0 11px 0 3px;font-size:16px}.exc .exp svg{width:52px;height:41px;margin:0}.exc svg{width:46px;height:46px;margin:0 0 5px 8px}.exc b{font-size:18px}.resolt .exc b{padding:4px 11px 8px}.exb>.exd{padding:12px 10px}}
@media print{.exb{break-inside:avoid}}`;
  document.head.append(st);
  const dib = document.getElementById('exDibuix'), IC = {
    lupa: '<rect x="20" y="9" width="42" height="52" fill="#fff" stroke="#000" stroke-width="2.500"/><path d="M27 20h28M27 29h28M27 38h28M27 47h18" stroke="#999" stroke-width="3"/><g class="lup"><path d="M53 45l15 15" stroke="#000" stroke-width="9" stroke-linecap="round"/><path d="M53 45l15 15" stroke="#f1c232" stroke-width="5" stroke-linecap="round"/><circle cx="43" cy="34" r="14" fill="#d5eefa" fill-opacity=".85" stroke="#000" stroke-width="7"/><circle cx="43" cy="34" r="14" fill="none" stroke="#f1c232" stroke-width="3.500"/></g>',
    fitxa: '<path d="M22 8h34l12 12v44H22z" fill="#fff" stroke="#000" stroke-width="2.500"/><path d="M56 8v12h12" fill="#ddd" stroke="#000" stroke-width="2.500"/><path d="M30 26h20M30 34h14" stroke="#999" stroke-width="3"/><path class="vis" d="M33 46l9 10 20-23" fill="none" stroke="#38a169" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'};
  document.querySelectorAll('.exb').forEach(x => {
    const cos = document.createElement('div'); cos.className = 'exd'; cos.append(...x.childNodes);
    const res = 'resolt' in x.dataset, f = dib && !res && !('senseDibuix' in x.dataset); x.classList.toggle('resolt', res);
    x.innerHTML = `<div class="exc"><span class="exp"><svg viewBox="0 0 88 70" aria-hidden="true">${IC[res ? 'fitxa' : 'lupa']}</svg>${res ? 'Exemple resolt' : 'Exemple'}</span>${f ? dib.innerHTML : ''}<b>${f ? '<small></small>' : ''}<span></span></b>${'interactiu' in x.dataset ? '<span class="xin">Interactiu</span>' : ''}</div>`;
    x.querySelector('.exc b span').textContent = x.dataset.ex; if (f) x.querySelector('.exc small').textContent = dib.dataset.peu;
    /* Dins l'exemple, els dibuixos també agafen el color de l'exemple */
const [K, S, T] = res ? ['#0b514b', '#0f766e', '#c5e6e2'] : ['#262626', '#434343', '#dedede']; cos.querySelectorAll('svg').forEach(v => { v.innerHTML = v.innerHTML.replace(/#990000/gi, K).replace(/#cc0000/gi, S).replace(/#f4cccc/gi, T); });
    x.append(cos);
  });
})();
