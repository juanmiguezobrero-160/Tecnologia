/* Les unitats a mida de mòbil: els subapartats i les targetes amb foto o fórmula es despleguen
   en tocar-los, i les fotos són més baixes. A l'ordinador i en imprimir no canvia res.
   S'ha de carregar al final del body, abans del menú. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
.plb{display:none}
@media screen and (max-width:700px){
  .plb{display:block;flex:none;align-self:center;width:34px;height:34px;margin:0 0 0 auto;padding:0;border:0;background:none;color:var(--s,#cc0000);cursor:pointer}
  .plb::before{content:"";display:block;width:11px;height:11px;margin:7px auto 0;border:solid currentColor;border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .25s,margin .25s}
  .obert>.plb::before{transform:rotate(225deg);margin-top:14px}
  .plb::after{content:"";position:absolute;inset:0}
  .plb:focus-visible{outline:0}.plb:focus-visible::after{outline:3px solid var(--c,#990000);outline-offset:-1px}
  .vista>h3.sub.plt{position:relative;margin:0;padding:13px 0;border-top:1px solid #bbb;font-size:21px;align-items:center;cursor:pointer}
  .vista>h3.sub.plt:has(.rec){border-top:0;padding-top:16px}.vista>h3.sub.plt.ult:not(.obert){border-bottom:1px solid #bbb;margin-bottom:22px}
  .plec{display:none;padding-bottom:20px}.plec.obert{display:block;animation:ple .3s ease-out}
  @keyframes ple{from{opacity:0;transform:translateY(-10px)}}
  .targ.plg>h4{position:relative;display:flex;align-items:center;gap:8px;cursor:pointer}
  .targ.plg:not(.obert)>:not(h4,.mfoto){display:none}.targ.plg:not(.obert)>h4{border-bottom:0;min-height:36px}
  .targ.plg.amf:not(.obert){position:relative;display:grid;grid-template-columns:104px minmax(0,1fr)}
  .targ.plg.amf:not(.obert)>.mfoto{grid-area:1/1;width:104px;height:78px;aspect-ratio:auto;border-bottom:0;border-right:var(--bt,2px) solid var(--ink,#000)}
  .targ.plg.amf:not(.obert)>h4{grid-area:1/2;position:static}
  .targ.plg.obert>.mfoto{aspect-ratio:2/1}
  .grid3:has(>.plg){gap:10px}
  .ifig:not(.ample,.plant,.infogr)>img{width:100%;height:auto;aspect-ratio:2/1;max-height:none;object-fit:cover}
  .full1{grid-template-columns:minmax(0,1fr)}
  .ifig>img.alta,.ifig>img[src*="f-caiguda"]{aspect-ratio:1!important;object-position:50% 0}
  .nopt{width:72px!important;min-width:0}
}
@media(prefers-reduced-motion:reduce){.plec.obert{animation:none!important}}`;
  document.head.append(st);
  const petit = matchMedia('(max-width:700px)');
  const posa = (caixa, bt, si) => { caixa.forEach(e => e.classList.toggle('obert', si)); bt.setAttribute('aria-expanded', si); };
  const boto = (t, caixa, si) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'plb'; b.setAttribute('aria-label', t.textContent.trim().replace(/\s+/g, ' ')); t.append(b);
    t.addEventListener('click', e => { if (petit.matches && !e.target.closest('a')) posa(caixa, b, !caixa[0].classList.contains('obert')); });
    caixa.forEach(e => { e.plec = () => posa(caixa, b, true); }); posa(caixa, b, si);
  };
  /* Subapartats: només on n'hi ha dos o més. El primer surt obert */
  document.querySelectorAll('.vista').forEach(v => {
    const H = [...v.children].filter(e => e.matches('h3.sub[id]')); if (H.length < 2) return;
    H.forEach((h, i) => {
      const p = document.createElement('div'); p.className = 'plec'; let n = h.nextSibling;
      while (n && !(n.nodeType === 1 && n.matches('h3.sub,[data-feina],.segapt'))) { const s = n.nextSibling; p.append(n); n = s; }
      h.after(p); h.classList.add('plt'); if (i === H.length - 1) h.classList.add('ult'); boto(h, [h, p], !i);
    });
  });
  document.querySelectorAll('.grid3').forEach(g => [...g.children].filter(t => t.matches('.targ:has(>h4):is(:has(>.mfoto),.fpar)')).forEach((t, i) => {
    const f = !!t.querySelector(':scope>.mfoto'), h = t.querySelector(':scope>h4'); t.classList.add('plg'); if (f) t.classList.add('amf');
    boto(h, [t, h], !f && !i);
  }));
  /* Un enllaç, el menú o el cercador obren el plec on hi ha el que es cerca */
  window.obrePlecs = e => { e?.closest('.ppn')?.obre?.(); const x = e?.closest('.exb'); if (x && x !== e) x.obreEx?.(); if (e?.plec) e.plec(); for (let d = e?.parentElement?.closest('.plec,.plg'); d; d = d.parentElement.closest('.plec,.plg')) d.plec(); };
  const vaA = h => { const e = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1))); if (!e) return; const ocult = !e.offsetParent; obrePlecs(e); if (ocult || e.closest('.ppn')) setTimeout(() => e.scrollIntoView({block: 'start'}), 30); };
  addEventListener('hashchange', () => vaA(location.hash), true);
  document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (a) vaA(a.hash); }, true);
  if (location.hash) { vaA(location.hash); const e = document.getElementById(location.hash.slice(1)); if (e && petit.matches) requestAnimationFrame(() => e.scrollIntoView()); }
})();
