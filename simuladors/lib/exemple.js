/* Aspecte comú dels exemples de les unitats. N'hi ha de dues classes:
   1. Exemple d'una cosa que s'acaba d'explicar: gris, amb una lupa.
        <div class="exb" data-ex="Els materials"> ...contingut... </div>
   2. Exercici resolt pas a pas: turquesa, amb una fitxa i una marca.
        <div class="exb" data-resolt data-ex="Càlcul de l'escala"> ...contingut... </div>
   Surt plegat, amb la mateixa forma que els simuladors, i s'obre en clicar-lo. Amb data-obert surt obert.
   Si l'exemple es pot tocar, amb data-interactiu surt una etiqueta taronja a la capçalera.
   El menú, els enllaços i el cercador l'obren tots sols; en imprimir surt sempre sencer.
   S'ha de carregar al final del body, abans de mobil.js i del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.exb{--s:#434343;--c:#262626;--t:#dedede;--t2:#f1f1f1;--deep:#111;--yel:#dedede;--m:#777;position:relative;margin:26px 0 28px;border:2px solid var(--s);background:#fff}
.exb.resolt{--s:#0f766e;--c:#0b514b;--t:#c5e6e2;--t2:#e6f5f3;--deep:#083b37;--yel:#c5e6e2;--m:#4aa39b}
.exb>.exc{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:14px;min-height:64px;padding:0 14px 0 0;background:var(--t);color:#000;line-height:1.15;transition:background .2s}
.exb>.exc:hover{background:var(--t2)}.exb>.exc:focus-visible{outline:3px solid #000;outline-offset:3px}.exb.obert>.exc{border-bottom:2px solid var(--s)}
.exc .exp{align-self:stretch;flex:none;width:84px;display:grid;place-items:center;background:var(--s)}.exc .exp svg{display:block;width:76px;height:60px}
.exc .ext{flex:1;min-width:0;display:grid;gap:1px;font-size:19px;font-weight:700}.exc .ext small{font-size:14px;font-weight:300}
.exc .exo{flex:none;display:flex;align-items:center;gap:9px;padding:6px 11px;background:#fff;font-size:14px;font-weight:700}.exc .exo::after{content:"";width:8px;height:8px;margin-top:-4px;border:solid var(--s);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .3s,margin .3s}.obert>.exc .exo::after{transform:rotate(225deg);margin-top:4px}
.exc .exp svg *{transform-box:view-box}
.exc .lup{animation:exl 3.6s ease-in-out infinite}@keyframes exl{0%,100%{transform:translate(-9px,-3px)}50%{transform:translate(11px,5px)}}
.exc .vis{stroke-dasharray:60;animation:exv 3.2s ease-out infinite}@keyframes exv{0%{stroke-dashoffset:60}45%,100%{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.exc .lup,.exc .vis{animation:none}}
.exc svg{flex:none;width:58px;height:54px;padding:3px 0}.exc b{flex:1;min-width:0;font-size:21px;line-height:1.15;font-weight:700;color:var(--c)}.exc b small{display:block;font-size:14px;font-weight:300;color:#000}
.exb>.exd{padding:16px}.exb>.exd[hidden]{display:none}.exd>:first-child{margin-top:0}.exd>:last-child{margin-bottom:0}
.exd .tria3>div,.exd .targ .cos{background:var(--t2)}.exd .tria3 .bt,.exd .q5 i:not(.p){background:#fff}.exd .q5.r i.p{background:var(--deep)}
.exn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.exn>div{background:var(--t2);padding:11px 13px 13px}.exn h5{margin:0 0 3px;font-size:18px;font-weight:700}.exn dl{margin:0}.exn dl>div{display:grid;grid-template-columns:82px minmax(0,1fr);gap:6px;padding-top:6px;font-size:15px}.exn dt{font-weight:300}.exn dd{margin:0}.exn .rs dd{font-weight:700;color:var(--c)}
@media(max-width:900px){.exn{grid-template-columns:minmax(0,1fr)}}
.exc .exi{flex:none;display:flex;align-items:center;gap:7px;padding:6px 11px;background:#c25706;color:#fff;font-size:14px;font-weight:700}.exc .exi svg{width:18px;height:18px;padding:0;fill:none;stroke:currentColor;stroke-width:2.200;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:600px){.exc .exi{padding:7px}.exc .exi span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.exb>.exc{gap:10px;padding-right:9px}.exc .exp{width:62px}.exc .exp svg{width:58px;height:46px}.exc .ext{font-size:17px;padding:7px 0}.exc .exo{padding:9px}.exc .exo span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.exb>.exd{padding:12px 10px}}
@media print{.exb>.exd[hidden]{display:block!important}.exc .exo{display:none!important}}`;
  document.head.append(st);
  const IC = {
    lupa: '<rect x="20" y="9" width="42" height="52" fill="#fff" stroke="#000" stroke-width="2.500"/><path d="M27 20h28M27 29h28M27 38h28M27 47h18" stroke="#999" stroke-width="3"/><g class="lup"><path d="M53 45l15 15" stroke="#000" stroke-width="9" stroke-linecap="round"/><path d="M53 45l15 15" stroke="#f1c232" stroke-width="5" stroke-linecap="round"/><circle cx="43" cy="34" r="14" fill="#d5eefa" fill-opacity=".85" stroke="#000" stroke-width="7"/><circle cx="43" cy="34" r="14" fill="none" stroke="#f1c232" stroke-width="3.500"/></g>',
    fitxa: '<path d="M22 8h34l12 12v44H22z" fill="#fff" stroke="#000" stroke-width="2.500"/><path d="M56 8v12h12" fill="#ddd" stroke="#000" stroke-width="2.500"/><path d="M30 26h20M30 34h14" stroke="#999" stroke-width="3"/><path class="vis" d="M33 46l9 10 20-23" fill="none" stroke="#38a169" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'};
  const quiet = matchMedia('(prefers-reduced-motion:reduce)');
  document.querySelectorAll('.exb').forEach((x, n) => {
    const cos = document.createElement('div'); cos.className = 'exd'; cos.id = 'exd' + n; cos.append(...x.childNodes);
    const res = 'resolt' in x.dataset, b = document.createElement('button'); x.classList.toggle('resolt', res);
    b.type = 'button'; b.className = 'exc'; b.setAttribute('aria-controls', cos.id);
    b.innerHTML = `<span class="exp"><svg viewBox="0 0 88 70" aria-hidden="true">${IC[res ? 'fitxa' : 'lupa']}</svg></span><span class="ext"><small>${res ? 'Exemple resolt' : 'Exemple'}</small><span></span></span>${'interactiu' in x.dataset ? '<span class="exi"><svg class="ma" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.500V4.700a1.700 1.700 0 0 1 3.400 0V10l5.300 1.100a2 2 0 0 1 1.600 2.200l-.6 4.300A4 4 0 0 1 14.700 21h-2.500a4 4 0 0 1-3-1.300l-4.400-5a1.600 1.600 0 0 1 2.300-2.200z"/></svg><span>Interactiu</span></span>' : ''}<span class="exo"><span></span></span>`;
    b.querySelector('.ext span').textContent = x.dataset.ex;
    const posa = (si, mou) => {
      if (mou && !si && cos.animate && !quiet.matches) { const a = cos.animate([{height: cos.offsetHeight + 'px', overflow: 'hidden', opacity: 1}, {height: 0, overflow: 'hidden', opacity: 0, paddingTop: 0, paddingBottom: 0}], {duration: 260, easing: 'ease-in'}); a.onfinish = () => { if (!x.classList.contains('obert')) cos.hidden = true; }; } else cos.hidden = !si;
      x.classList.toggle('obert', si); b.setAttribute('aria-expanded', si); b.querySelector('.exo span').textContent = si ? 'Amaga' : 'Mostra';
      if (mou && si && cos.animate && !quiet.matches) cos.animate([{height: 0, overflow: 'hidden', opacity: 0, paddingTop: 0, paddingBottom: 0}, {height: cos.offsetHeight + 'px', overflow: 'hidden', opacity: 1}], {duration: 420, easing: 'cubic-bezier(.22,.9,.3,1)'});
    };
    b.addEventListener('click', () => posa(!x.classList.contains('obert'), true)); x.obreEx = () => posa(true);
    const [K, S, T] = res ? ['#0b514b', '#0f766e', '#c5e6e2'] : ['#262626', '#434343', '#dedede']; cos.querySelectorAll('svg').forEach(v => { v.innerHTML = v.innerHTML.replace(/#990000/gi, K).replace(/#cc0000/gi, S).replace(/#f4cccc/gi, T); });
    x.append(b, cos); posa('obert' in x.dataset);
  });
})();
