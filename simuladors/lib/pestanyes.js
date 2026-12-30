/* Conceptes en pestanyes amb foto: només se'n veu un cada vegada. En imprimir surten tots.
   <div class="pst"><section class="ppn" data-foto="ruta.jpg"><h4 id="...">Títol</h4> ... </section> ... </div>
   S'ha de carregar al final del body, abans de mobil.js i del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.pst{margin:6px 0 26px}.ptl{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}
.ptl button{position:relative;height:104px;padding:0 16px 12px;border:0;overflow:hidden;display:flex;align-items:flex-end;background:#ae3232;color:#fff;font:300 20px/1.15 var(--font);text-align:left;cursor:pointer}
.ptl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.22,.9,.3,1)}
.ptl button::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(174,50,50,.5),rgba(138,30,30,.93));transition:opacity .3s}
.ptl span{position:relative;z-index:2;text-shadow:0 1px 5px rgba(80,0,0,.6)}
.ptl button:hover img{transform:scale(1.07)}.ptl button:hover{font-weight:700}
.ptl [aria-selected=true]{font-weight:700;border-bottom:8px solid var(--s,#cc0000);padding-bottom:8px}.ptl [aria-selected=true]::before{background:linear-gradient(rgba(138,30,30,0) 25%,rgba(110,15,15,.92))}
.ptl button:focus-visible{outline:3px solid #000;outline-offset:2px}
.ppn{padding:20px 0 0}.ppn[hidden]{display:none}.ppn:not([hidden]){animation:ppe .35s ease-out}@keyframes ppe{from{opacity:0;transform:translateY(12px)}}
.ppn>h4:first-child{position:relative;z-index:-1;height:1px;margin:0 0 -1px;overflow:hidden;opacity:0;scroll-margin-top:200px}
.ppn>.psg{display:flex;margin:18px 0 0 auto;align-items:center;gap:10px;min-height:44px;padding:0 16px;border:0;background:#fbe4e4;color:#900;font:300 16px var(--font);cursor:pointer}.psg b{font-weight:700}.psg:hover{background:#ae3232;color:#fff}.psg svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.200;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:700px){.ptl{grid-auto-flow:row;gap:5px}.ptl button{height:58px;font-size:18px}.ptl [aria-selected=true]{height:78px}}
@media(prefers-reduced-motion:reduce){.ppn,.ptl img{animation:none!important;transition:none!important}}
@media print{.ptl,.psg{display:none!important}.ppn,.ppn[hidden]{display:block!important}.ppn>h4:first-child{height:auto;opacity:1;margin:14px 0 8px;font-size:20px}}`;
  document.head.append(st);
  document.querySelectorAll('.pst').forEach((P, n) => {
    const S = [...P.querySelectorAll(':scope>.ppn')], T = document.createElement('div'); T.className = 'ptl'; T.setAttribute('role', 'tablist');
    const nom = s => s.firstElementChild.textContent.trim();
    const mostra = (k, focus) => { S.forEach((s, i) => { s.hidden = i !== k; const b = T.children[i]; b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; }); if (focus) T.children[k].focus({preventScroll: true}); };
    S.forEach((s, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.id = `pt${n}-${i}`; b.setAttribute('role', 'tab'); s.id = s.id || `pp${n}-${i}`; b.setAttribute('aria-controls', s.id); s.setAttribute('role', 'tabpanel'); s.setAttribute('aria-labelledby', b.id);
      b.innerHTML = `<img src="${s.dataset.foto}" alt="" decoding="async"><span></span>`; b.lastChild.textContent = nom(s); b.addEventListener('click', () => mostra(i)); T.append(b);
      s.obre = () => mostra(i);
      if (S[i + 1]) { const g = document.createElement('button'); g.type = 'button'; g.className = 'psg'; g.innerHTML = '<span>Concepte següent: <b></b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>'; g.querySelector('b').textContent = nom(S[i + 1]); g.addEventListener('click', () => { mostra(i + 1, true); T.scrollIntoView({block: 'start'}); scrollBy(0, -90); }); s.append(g); }
    });
    T.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); mostra(([...T.children].indexOf(document.activeElement) + d + S.length) % S.length, true); } });
    P.prepend(T); mostra(0);
  });
})();
