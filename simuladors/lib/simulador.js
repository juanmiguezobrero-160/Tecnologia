/* Aspecte comú de tots els simuladors, eines i exemples interactius de les unitats:
   franja negra amb els engranatges que giren, el tipus, el títol i «Interactiu».
   A la pàgina només s'ha d'escriure, dins .lab o .full1:
     <p class="tsim">Simulador - Títol</p>      (o Eina - ..., Exemple - ...)
   i, al final del body:  <script src="../lib/simulador.js"></script>
   El quadre dels engranatges agafa el color del curs (--s). */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.lab,.full1:has(>.tsim){border:3px solid #1d1d1d;background:#f3f3f3 linear-gradient(#e6e6e6 1px,transparent 1px) 0 0/22px 22px;background-image:linear-gradient(#e4e4e4 1px,transparent 1px),linear-gradient(90deg,#e4e4e4 1px,transparent 1px);box-shadow:7px 7px 0 #d5d5d5;margin:14px 7px 26px 0}
.lab .esc{background-color:#fff}.lab .passos,.full1:has(>.tsim) .passos{background:#fff}.full1:has(>.tsim) .mini{color:#444}
:where(.full1:has(>.tsim) .desb){background:#fff}
.tsim{display:flex;align-items:center;gap:12px;margin:0;padding:9px 12px;min-height:46px;background:#1d1d1d;color:#fff;line-height:1.15}
.lab>.tsim{grid-column:1/-1}.full1>.tsim{margin:-14px -14px 2px}
.tsim .pan-i{flex:none;align-self:stretch;width:84px;margin:-9px 0 -9px -12px;background:var(--s,#cc0000);display:grid;place-items:center}.tsim .pan-i svg{display:block;width:74px;height:60px}
.tsim .e1{transform-origin:34px 40px;animation:gira 7s linear infinite}.tsim .e2{transform-origin:62.500px 25.500px;animation:gira 5.250s linear infinite reverse}@keyframes gira{to{transform:rotate(360deg)}}
@media(max-width:600px){.tsim .pan-i{width:66px}.tsim .pan-i svg{width:58px;height:47px}}
.tsim .ti{flex:1;min-width:0;display:grid;font-size:19px;font-weight:700}.tsim .ti small{font-size:14px;font-weight:300;color:#fff}
.tsim .toca{flex:none;display:flex;align-items:center;gap:6px;padding:5px 11px 5px 8px;background:#fff;color:var(--c);font-size:14px;font-weight:700}
.tsim .ma{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;transform-origin:10px 4px;animation:toc 2.6s ease-in-out infinite}@keyframes toc{0%,60%,100%{transform:none}72%{transform:translateY(3px) scale(.86)}84%{transform:none}}
@media(max-width:600px){.tsim .ti{font-size:17px}.tsim .toca{padding:6px}.tsim .toca span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
.simx{display:block;margin:14px 0;text-decoration:none}.simx .tsim{border:3px solid #1d1d1d}.simx:hover .tsim{background:#3a3a3a}.simx:focus-visible{outline:3px solid #c00;outline-offset:3px}
@media print{.tsim .toca{display:none}}
`;
  document.head.append(st);
  document.querySelectorAll('p.tsim').forEach(p => {
    const [, tipus, titol] = p.textContent.trim().match(/^(?:(Simulador|Eina|Exemple)\s*[-:]\s*)?(.*)$/s), d = document.createElement('div');
    d.className = 'tsim'; if (p.id) d.id = p.id;
    d.innerHTML = `<span class="pan-i" aria-hidden="true"><svg viewBox="8 6 74 60"><g class="e1"><circle cx="34" cy="40" r="17" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="6.675 6.675"/><circle cx="34" cy="40" r="15" fill="#fff"/><circle cx="34" cy="40" r="5.500" fill="var(--s,#cc0000)"/></g><g class="e2"><circle cx="62.500" cy="25.500" r="12.500" fill="none" stroke="#f1c232" stroke-width="7" stroke-dasharray="6.545 6.545"/><circle cx="62.500" cy="25.500" r="10.500" fill="#f1c232"/><circle cx="62.500" cy="25.500" r="4" fill="var(--s,#cc0000)"/></g></svg></span><span class="ti"><small></small><span></span></span><span class="toca"><svg class="ma" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.500V4.700a1.700 1.700 0 0 1 3.400 0V10l5.300 1.100a2 2 0 0 1 1.600 2.200l-.6 4.300A4 4 0 0 1 14.700 21h-2.500a4 4 0 0 1-3-1.300l-4.400-5a1.600 1.600 0 0 1 2.300-2.200z"/></svg><span>Interactiu</span></span>`;
    const t = d.querySelector('.ti'); t.firstChild.textContent = tipus || 'Simulador'; t.lastChild.textContent = titol;
    /* Als simuladors de dues columnes, la franja passa a dalt de tot */
    const lab = p.closest('.lab'); if (lab && lab !== p.parentNode) { p.remove(); lab.prepend(d); } else p.replaceWith(d);
  });
  /* Enllaç a un simulador d'una altra pàgina: <a class="simx" href="...">Títol</a> */
  document.querySelectorAll('a.simx').forEach(a => { const t = a.textContent.trim(); a.innerHTML = `<span class="tsim"><span class="pan-i" aria-hidden="true"><svg viewBox="8 6 74 60"><g class="e1"><circle cx="34" cy="40" r="17" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="6.675 6.675"/><circle cx="34" cy="40" r="15" fill="#fff"/><circle cx="34" cy="40" r="5.500" fill="var(--s,#cc0000)"/></g><g class="e2"><circle cx="62.500" cy="25.500" r="12.500" fill="none" stroke="#f1c232" stroke-width="7" stroke-dasharray="6.545 6.545"/><circle cx="62.500" cy="25.500" r="10.500" fill="#f1c232"/><circle cx="62.500" cy="25.500" r="4" fill="var(--s,#cc0000)"/></g></svg></span><span class="ti"><small>Simulador</small><span></span></span><span class="toca"><svg class="ma" style="animation:none" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9"/></svg><span>Obre'l</span></span></span>`; a.querySelector('.ti').lastChild.textContent = t; });
})();
