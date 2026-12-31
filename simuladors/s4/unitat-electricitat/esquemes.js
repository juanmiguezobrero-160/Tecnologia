/* UdP 2: esquemes de circuits dibuixats a partir d'una expressió. «+» vol dir en sèrie i «|» en paral·lel: '100+(50|(100+100))'.
   Tots els esquemes de la unitat surten d'aquí i, per tant, tenen el mateix aspecte. */
window.ESQ = (() => {
  const f = x => +x.toFixed(1), num = x => x >= 1000 ? (x / 1000).toLocaleString('ca-ES') + ' kΩ' : x.toLocaleString('ca-ES', {maximumFractionDigits: 2}) + ' Ω';
  const W = 66, H = 26, SEP = 15, GAP = 20, FN = 'font-family="Inter,Helvetica,Arial,sans-serif" font-weight="700"';
  function llegeix(t) {
    let i = 0, k = 0;
    const p = () => { const a = [s()]; while (t[i] === '|') { i++; a.push(s()); } return a.length > 1 ? {p: a} : a[0]; };
    const s = () => { const a = [u()]; while (t[i] === '+') { i++; a.push(u()); } return a.length > 1 ? {s: a} : a[0]; };
    const u = () => { if (t[i] === '(') { i++; const r = p(); i++; return r; } const m = /^[\d.]+/.exec(t.slice(i))[0]; i += m.length; return {r: +m, k: ++k}; };
    return p();
  }
  const req = n => n.s ? n.s.reduce((a, b) => a + req(b), 0) : n.p ? 1 / n.p.reduce((a, b) => a + 1 / req(b), 0) : n.r;
  /* text amb subíndex: R_1, R_eq */
  const sub = (x, y, t, o = {}) => { const [a, b = ''] = t.split('_'), [c, ...d] = b.split(' '); return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.fs || 15}" fill="${o.c || '#000'}" ${FN}${o.h ? ' stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"' : ''}>${a}${c ? `<tspan dy="4" font-size="${(o.fs || 15) * .72}">${c}</tspan><tspan dy="-4">${d.length ? ' ' + d.join(' ') : ''}</tspan>` : ''}</text>`; };
  function mida(n, o) {
    if (n.s) { n.s.forEach(c => mida(c, o)); n.w = n.s.reduce((a, c) => a + c.w, 0) + GAP * (n.s.length - 1); n.up = Math.max(...n.s.map(c => c.up)); n.dn = Math.max(...n.s.map(c => c.dn)); }
    else if (n.p) { n.p.forEach(c => mida(c, o)); n.w = Math.max(...n.p.map(c => c.w)) + 2 * SEP; n.ys = [0]; n.p.forEach((c, i) => { if (i) n.ys.push(n.ys[i - 1] + n.p[i - 1].dn + c.up + 12); }); const m = n.ys[n.ys.length - 1] / 2; n.ys = n.ys.map(y => y - m); n.up = -n.ys[0] + n.p[0].up; n.dn = m + n.p[n.p.length - 1].dn; }
    else { n.w = W; n.up = H / 2 + (n.n || o.noms ? 21 : 3); n.dn = H / 2 + 3 + (n.v ? 20 : 0) + (n.i ? 18 : 0); }
    if (n.g) { n.up += 9; n.dn += 9; }
    return n;
  }
  function pinta(n, x, y, o) {
    let h = '', w = '';
    if (n.g) o.fons.push(`<rect x="${f(x - 9)}" y="${f(y - n.up + 1)}" width="${f(n.w + 18)}" height="${f(n.up + n.dn - 2)}" rx="8" fill="${n.g}" fill-opacity=".13" stroke="${n.g}" stroke-width="2.500" stroke-dasharray="7 5"/>`);
    if (n.s) { let a = x; n.s.forEach((c, i) => { h += pinta(c, a, y, o); a += c.w; if (i < n.s.length - 1) { w += `M${f(a)} ${f(y)}h${GAP}`; a += GAP; } }); }
    else if (n.p) { const A = x, B = x + n.w; w += `M${f(A)} ${f(y + n.ys[0])}V${f(y + n.ys[n.ys.length - 1])}M${f(B)} ${f(y + n.ys[0])}V${f(y + n.ys[n.ys.length - 1])}`; n.p.forEach((c, i) => { const q = y + n.ys[i], a = x + (n.w - c.w) / 2; w += `M${f(A)} ${f(q)}H${f(a)}M${f(a + c.w)} ${f(q)}H${f(B)}`; h += pinta(c, a, q, o); }); o.nus.push([A, y], [B, y]); }
    else {
      const c = n.c, nom = n.n || (o.noms ? 'R_' + n.k : '');
      h += `<rect x="${f(x)}" y="${f(y - H / 2)}" width="${W}" height="${H}" rx="2" fill="${c || '#fff'}" stroke="#000" stroke-width="2.500"/>` + sub(x + W / 2, y + 5, n.t || num(n.r), {fs: 14, c: c ? '#fff' : '#000'}) + (nom ? sub(x + W / 2, y - H / 2 - 7, nom, {fs: 15}) : '');
      let q = y + H / 2 + 17; if (n.v) { h += sub(x + W / 2, q, n.v, {fs: 14, c: c || '#000', h: 1}); q += 18; } if (n.i) h += sub(x + W / 2, q, n.i, {fs: 14, c: '#434343', h: 1});
    }
    o.fil.push(w); return h;
  }
  /* o: {V: tensió, noms: mostra R1, R2..., it: text de la intensitat total} */
  function svg(t, o = {}) {
    const n = mida(typeof t === 'string' ? llegeix(t) : t, o), q = {noms: o.noms, fil: [], nus: [], fons: []}, M = 26, x = M + 6, y = n.up + 6, ww = n.w + 2 * M + 12, by = y + n.dn + 36, hh = by + 44, cx = ww / 2;
    const cos = pinta(n, x, y, q), L = 6, R = ww - 6, piles = o.V > 11 ? 2 : 1, bw = piles * 24 - 12, b0 = cx - bw / 2;
    let bat = ''; for (let i = 0; i < piles; i++) bat += `<path d="M${b0 + i * 24} ${by - 17}v34" stroke="#000" stroke-width="2.500"/><path d="M${b0 + 11 + i * 24} ${by - 10}v20" stroke="#000" stroke-width="7"/>` + (i ? '' : piles > 1 ? `<path d="M${b0 + 11} ${by}h13" stroke="#000" stroke-width="2.500"/>` : '');
    const fil = `M${x} ${f(y)}H${L}V${f(by)}H${f(b0)}M${f(b0 + bw)} ${f(by)}H${f(R)}V${f(y)}H${f(x + n.w)}`;
    const E = o.it ? 100 : 0;
    return `<svg viewBox="${-E} 0 ${f(ww + E)} ${f(hh)}" width="${f(ww + E)}" height="${f(hh)}" style="--w:${Math.round(ww + E)}px" role="img" aria-label="${o.alt || 'Esquema del circuit'}">${q.fons.join('')}<path d="${fil}${q.fil.join('')}" fill="none" stroke="#000" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/>${bat}${sub(b0 - 12, by + 17, '+', {fs: 17})}${o.V ? sub(cx, by + 37, o.V.toLocaleString('ca-ES') + ' V', {fs: 15}) : ''}${o.it ? `<path d="M${L - 5.5} ${f((y + by) / 2 + 6)}l5.500 -11 5.500 11z" fill="#cc0000"/>` + sub(L - 11, (y + by) / 2 + 6, o.it, {fs: 14, a: 'end', c: '#cc0000'}) : ''}${cos}</svg>`;
  }
  /* escala amb dos borns: files de dalt, escalons i files de baix; 0 vol dir fil */
  function escala(d, e, b) {
    const P = 104, x0 = 12, y1 = 20, y2 = 122, X = i => x0 + P * (i + 1), h = []; let w = `M${x0} ${y1}H${X(d.length - 1)}M${x0} ${y2}H${X(d.length - 1)}`;
    const r = (x, y, v, vt) => { h.push(vt ? `<rect x="${x - 13}" y="${y - 32}" width="26" height="64" rx="2" fill="#fff" stroke="#000" stroke-width="2.500"/><text transform="translate(${x + 5} ${y}) rotate(-90)" text-anchor="middle" font-size="14" ${FN}>${num(v)}</text>` : `<rect x="${x - 33}" y="${y - 13}" width="66" height="26" rx="2" fill="#fff" stroke="#000" stroke-width="2.500"/>` + sub(x, y + 5, num(v), {fs: 14})); };
    d.forEach((v, i) => { w += `M${X(i)} ${y1}V${y2}`; if (v) r(X(i) - P / 2, y1, v); if (b[i]) r(X(i) - P / 2, y2, b[i]); if (e[i]) r(X(i), 71, e[i], 1); });
    const ww = X(d.length - 1) + 20;
    return `<svg viewBox="0 0 ${ww} 142" width="${ww}" height="142" style="--w:${ww}px" role="img" aria-label="Esquema amb dos borns"><path d="${w}" fill="none" stroke="#000" stroke-width="2.500" stroke-linejoin="round"/>${[y1, y2].map(y => `<circle cx="${x0}" cy="${y}" r="5" fill="#cc0000" stroke="#000" stroke-width="1.500"/>`).join('')}${h.join('')}</svg>`;
  }
  const reqEsc = (d, e, b) => { let r = 0; for (let i = d.length - 1; i >= 0; i--) { const u = i === d.length - 1 ? e[i] : (e[i] ? 1 / (1 / e[i] + 1 / r) : r); r = u + d[i] + b[i]; } return r; };
  return {svg, escala, llegeix, req, reqEsc, sub};
})();
