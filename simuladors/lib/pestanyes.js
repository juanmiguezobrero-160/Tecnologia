/* Conceptes en pestanyes amb foto: només se'n veu un cada vegada. En imprimir surten tots.
   <div class="pst"><section class="ppn" data-foto="ruta.jpg"><h4 id="...">Títol</h4> ... </section> ... </div>
   S'ha de carregar al final del body, abans de mobil.js i del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.pst{margin:8px 0 26px;--ob:cubic-bezier(.22,.9,.3,1)}
.ptl{display:flex;align-items:flex-end;gap:7px;height:172px;border-bottom:8px solid var(--s,#cc0000)}
.ptl button{position:relative;flex:1 1 0;min-width:0;height:92px;padding:0 14px 12px;border:0;overflow:hidden;display:flex;align-items:flex-end;background:#ae3232;color:#fff;font:300 18px/1.15 var(--font);text-align:left;cursor:pointer;transition:flex-grow .55s var(--ob),height .55s var(--ob),font-size .45s var(--ob),padding .45s var(--ob)}
.ptl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .9s var(--ob)}
.ptl button::before,.ptl button::after{content:"";position:absolute;inset:0;z-index:1;transition:opacity .5s}.ptl button::before{background:linear-gradient(rgba(174,50,50,.55),rgba(138,30,30,.93))}.ptl button::after{opacity:0;background:linear-gradient(rgba(110,15,15,0) 35%,rgba(110,15,15,.9))}
.ptl span{position:relative;z-index:2;text-shadow:0 1px 5px rgba(80,0,0,.6)}
.ptl small{position:absolute;z-index:2;left:22px;right:22px;bottom:15px;font-size:15px;font-weight:300;line-height:1.2;white-space:nowrap;opacity:0;transform:translateY(8px);transition:opacity .2s,transform .3s;text-shadow:0 1px 4px rgba(60,0,0,.8)}.ptl [aria-selected=true] small{opacity:1;transform:none;transition:opacity .4s .3s,transform .4s .3s}
.ptl button:hover:not([aria-selected=true]){height:106px;font-weight:700}.ptl button:hover img{transform:scale(1.06)}
.ptl [aria-selected=true]{flex-grow:2.7;height:164px;padding:0 22px 38px;font-size:30px;font-weight:700;cursor:default}.ptl [aria-selected=true]::before{opacity:0}.ptl [aria-selected=true]::after{opacity:1}
.ptl button:focus-visible{outline:3px solid #000;outline-offset:-3px}
.ppn{padding:20px 0 0}.ppn[hidden]{display:none}
.ppn>h4:first-child{position:relative;z-index:-1;height:1px;margin:0 0 -1px;overflow:hidden;opacity:0;scroll-margin-top:270px}
.ppn>.psg{display:flex;margin:18px 0 0 auto;align-items:center;gap:10px;min-height:44px;padding:0 16px;border:0;background:#fbe4e4;color:#900;font:300 16px var(--font);text-align:left;cursor:pointer}.psg b{font-weight:700}.psg:hover{background:#ae3232;color:#fff}.psg svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.200;stroke-linecap:round;stroke-linejoin:round}
@media screen and (min-width:701px) and (max-width:1200px){.ptl button{font-size:16px;padding:0 10px 11px}.ptl [aria-selected=true]{flex-grow:4;font-size:26px;padding:0 18px 36px}.ptl small{left:18px;right:10px;font-size:13.500px}}
/* Al mòbil, cada concepte s'obre just davall de la seva foto */
@media screen and (max-width:700px){.pst{display:flex;flex-direction:column;gap:6px}.ptl{display:contents}.ptl button{flex:none;width:100%;height:62px;order:var(--o)}.ptl small{left:16px;right:8px;bottom:12px;font-size:13px}.ptl [aria-selected=true]{padding:0 16px 32px}.ptl [aria-selected=true]{height:150px;font-size:25px;border-bottom:7px solid var(--s,#cc0000)}.ptl button:hover:not([aria-selected=true]){height:62px}.ppn{order:var(--o);padding:12px 0 18px}.ppn>h4:first-child{scroll-margin-top:230px}}
@media(prefers-reduced-motion:reduce){.ptl *,.ptl button{transition:none!important}}
@media print{.ptl,.psg{display:none!important}.ppn,.ppn[hidden]{display:block!important}.ppn>h4:first-child{height:auto;opacity:1;margin:14px 0 8px;font-size:20px}}`;
  document.head.append(st);
  document.querySelectorAll('.pst').forEach((P, n) => {
    const S = [...P.querySelectorAll(':scope>.ppn')], T = document.createElement('div'); T.className = 'ptl'; T.setAttribute('role', 'tablist');
    const nom = s => s.firstElementChild.textContent.trim();
    const quiet = matchMedia('(prefers-reduced-motion:reduce)'); let obert = -1;
    const mostra = (k, focus) => {
      if (k === obert) return; const abans = S[obert], h0 = abans?.offsetHeight || 0, B = T.children[k], y = B.getBoundingClientRect().top; obert = k;
      S.forEach((s, i) => { s.hidden = i !== k; T.children[i].setAttribute('aria-selected', i === k); T.children[i].tabIndex = i === k ? 0 : -1; });
      /* El que s'ha clicat no es mou de lloc encara que el d'abans es tanqui */
      const y2 = B.getBoundingClientRect().top; if (abans && B.offsetParent && y > 0 && y < innerHeight && Math.abs(y2 - y) > 1) scrollBy({top: y2 - y, behavior: 'instant'});
      if (abans && S[k].offsetParent && !quiet.matches && S[k].animate) { const mobil = matchMedia('(max-width:700px)').matches; S[k].animate([{height: (mobil ? 0 : h0) + 'px', overflow: 'hidden', opacity: 0, transform: 'translateY(-14px)'}, {height: S[k].offsetHeight + 'px', overflow: 'hidden', opacity: 1, transform: 'none'}], {duration: 550, easing: 'cubic-bezier(.22,.9,.3,1)'}); }
      if (focus) B.focus({preventScroll: true});
    };
    S.forEach((s, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.id = `pt${n}-${i}`; b.setAttribute('role', 'tab'); s.id = s.id || `pp${n}-${i}`; b.setAttribute('aria-controls', s.id); s.setAttribute('role', 'tabpanel'); b.style.setProperty('--o', i * 2); s.style.setProperty('--o', i * 2 + 1); s.setAttribute('aria-labelledby', b.id);
      /* Si dins el concepte hi ha la mateixa foto, no es repeteix: el seu peu passa a la foto gran */
      const im = [...s.querySelectorAll('figure img')].find(x => x.getAttribute('src') === s.dataset.foto), fg = im?.closest('figure'), peu = s.dataset.peu || fg?.querySelector('figcaption')?.textContent || '';
      if (fg) { const d = fg.closest('.dosimg'); fg.remove(); if (d && d.children.length === 1) d.style.gridTemplateColumns = 'minmax(0,1fr)'; }
      b.innerHTML = `<img src="${s.dataset.foto}" alt="" decoding="async"><span></span><small></small>`; b.children[1].textContent = nom(s); b.lastChild.textContent = peu; b.addEventListener('click', () => mostra(i)); T.append(b);
      s.obre = () => mostra(i);
      if (S[i + 1]) { const g = document.createElement('button'); g.type = 'button'; g.className = 'psg'; g.innerHTML = '<span>Concepte següent: <b></b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>'; g.querySelector('b').textContent = nom(S[i + 1]); g.addEventListener('click', () => { mostra(i + 1, true); const t = T.children[i + 1].getBoundingClientRect().top - (T.offsetHeight ? 72 : 88); scrollBy({top: t - 90, behavior: quiet.matches ? 'instant' : 'smooth'}); }); s.append(g); }
    });
    T.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); mostra(([...T.children].indexOf(document.activeElement) + d + S.length) % S.length, true); } });
    P.prepend(T); mostra(0);
  });
})();
