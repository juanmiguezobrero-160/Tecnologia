/* UdP 2, apartat 4: circuits en sèrie (#labSER) i en paral·lel (#labPAR), balanç de potències (#labBAL) i els tres passos d'un circuit mixt (svg[data-mix]). */
(() => {
  const {T, defs, pila, cami, bucle, electro, f, n, quiet} = window.EINES, D = document;
  const tex = s => window.katex ? katex.renderToString(s, {throwOnError: false}) : s;
  const fil = (d, c) => { const [a, b] = {v: ['#c81e1e', '#6d0000'], n: ['#2b2b2b', '#000']}[c]; return `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="17" stroke-linejoin="round" transform="translate(3 5)"/><path d="${d}" fill="none" stroke="${b}" stroke-width="17" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${a}" stroke-width="14.500" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#8a4717" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e6a66d" stroke-width="7.500" stroke-linejoin="round"/>`; };
  /* bombeta dins el portalàmpades; b: brillantor de 0 a 1 */
  const bomb = (p, i, x, y, b, hi) => `<g data-b="${i}" class="bmb" tabindex="0" role="button" aria-label="Bombeta ${i + 1}: ${hi ? 'treu-la' : 'torna-la a posar'}"><rect x="${x - 50}" y="${y - 140}" width="100" height="160" fill="transparent"/><ellipse cx="${x}" cy="${y + 15}" rx="46" ry="6" fill="#000" opacity=".18"/>`
    + (hi ? (b > 0 ? `<circle cx="${x}" cy="${y - 82}" r="${f(44 + b * 48)}" fill="url(#${p}gl)" opacity="${f(.25 + b * .75)}"/>` : '') + `<path d="M${x - 14} ${y - 34}C${x - 14} ${y - 52} ${x - 34} ${y - 58} ${x - 34} ${y - 84}A34 34 0 0 1 ${x + 34} ${y - 84}C${x + 34} ${y - 58} ${x + 14} ${y - 52} ${x + 14} ${y - 34}Z" fill="${b > 0 ? '#fff6cf' : '#dfe8ee'}" fill-opacity="${f(.55 + b * .4)}" stroke="#7f8e98" stroke-width="1.500"/><path d="M${x - 8} ${y - 34}L${x - 13} ${y - 74}M${x + 8} ${y - 34}L${x + 13} ${y - 74}" stroke="#77818a" stroke-width="1.600"/><path d="M${x - 13} ${y - 74}l4-7 4 7 5-7 5 7 4-7 4 7" fill="none" stroke="${b > 0 ? `rgb(255,${Math.round(90 + b * 140)},${Math.round(b * 120)})` : '#5b656d'}" stroke-width="${f(2 + b * 2.2)}" stroke-linejoin="round"/><path d="M${x - 24} ${y - 92}Q${x - 21} ${y - 108} ${x - 7} ${y - 112}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>` : `<path d="M${x - 14} ${y - 34}C${x - 14} ${y - 52} ${x - 34} ${y - 58} ${x - 34} ${y - 84}A34 34 0 0 1 ${x + 34} ${y - 84}C${x + 34} ${y - 58} ${x + 14} ${y - 52} ${x + 14} ${y - 34}Z" fill="none" stroke="#6c757c" stroke-width="2.500" stroke-dasharray="6 5"/>`)
    + (hi ? `<path d="M${x - 14} ${y - 36}h28v20h-28z" fill="url(#${p}mh)" stroke="#4b555d"/><path d="M${x - 14} ${y - 31}l28 4M${x - 14} ${y - 25}l28 4" stroke="#59646c" stroke-width="1.500"/>` : '') + `<path d="M${x - 24} ${y - 18}h48l7 32h-62z" fill="#f4f1ea" stroke="#7d766a" stroke-width="1.500"/><path d="M${x - 19} ${y - 13}h30" stroke="#fff" stroke-width="4"/>${[-22, 22].map(q => `<circle cx="${x + q}" cy="${y + 4}" r="4.500" fill="url(#${p}mh)" stroke="#4b555d"/>`).join('')}</g>`;
  const et = (x, y, s, c) => `<g pointer-events="none"><rect x="${x - 40}" y="${y - 19}" width="80" height="27" rx="4" fill="${c}"/><text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,Helvetica,Arial,sans-serif" font-size="17" font-weight="700" fill="#fff">${s}</text></g>`;
  const VT = 9, R = 10, CB = ['#2f75b5', '#c96a00', '#6a4fa0'];

  function lab(id, par) {
    const L = D.querySelector(id); if (!L) return; const $ = s => L.querySelector(s), p = par ? 'cp' : 'cs', S = $('.cir');
    let N = 3, hi = [1, 1, 1], x = 0, I = [], V = [], IT = 0, vist = '';
    S.innerHTML = defs(p) + '<g class="fons"></g><g class="ele" pointer-events="none"></g><g class="dav"></g>';
    const PX = k => ({1: [500], 2: [360, 650], 3: [290, 505, 720]})[k];
    const camins = () => par ? PX(N).map(a => cami([[82, 222], [82, 284], [a + 62, 284], [a + 62, 226], [a - 62, 226], [a - 62, 44], [82, 44], [82, 76]])) : [cami([[82, 222], [82, 266], [838, 266], [838, 44], [82, 44], [82, 76]])];
    let C = camins();
    function calc() {
      const q = hi.slice(0, N), tots = q.every(Boolean);
      I = q.map(h => par ? (h ? VT / R : 0) : tots ? VT / (N * R) : 0); V = q.map((h, i) => I[i] * R); IT = par ? I.reduce((a, b) => a + b, 0) : I[0];
    }
    function fons() {
      const xs = PX(N), b = V.map(v => Math.pow(v * v / R / (VT * VT / R), .55));
      let h = `<rect width="900" height="330" fill="url(#${p}mur)"/><rect y="296" width="900" height="34" fill="url(#${p}fus)"/>`;
      if (par) h += fil('M82 222V284H' + (xs[N - 1] + 62) + 'V230', 'n') + xs.slice(0, -1).map(a => fil(`M${a + 62} 284V230`, 'n')).join('') + fil('M82 76V44H' + (xs[N - 1] - 62) + 'V226H' + (xs[N - 1] - 20), 'v') + xs.slice(0, -1).map(a => fil(`M${a - 62} 44V226H${a - 20}`, 'v')).join('') + xs.map(a => fil(`M${a + 62} 230H${a + 20}`, 'n')).join('');
      else h += fil('M82 222V266H838V150', 'n') + fil('M838 155V44H82V76', 'v');
      S.querySelector('.fons').innerHTML = h + pila(p, VT);
      S.querySelector('.dav').innerHTML = xs.map((a, i) => bomb(p, i, a, par ? 226 : 262, b[i], hi[i])).join('') + xs.map((a, i) => et(a, par ? 78 : 112, hi[i] ? n(V[i], 1) + ' V' : 'Treta', hi[i] ? CB[i] : '#59646c')).join('');
    }
    function ele() {
      let h = ''; const viu = IT > 0;
      C.forEach(([PER, pos], b) => { if (par && !hi[b]) return; const M = par ? Math.round(PER / 78) : Math.round(PER / 40); for (let i = 0; i < M; i++) { const [a, c] = pos(i * PER / M + (viu ? x * (par ? 1 : 1) : 0) + b * 26); if (Math.abs(a - 82) < 3 && c > 78 && c < 220) continue; h += electro(p, a, c, 5.5); } });
      S.querySelector('.ele').innerHTML = h;
    }
    function dades() {
      const tr = hi.slice(0, N).some(h => !h), k = [...Array(N).keys()], ac = k.filter(i => hi[i]);
      const seg = (l, u, m) => l.map(([v, i]) => `<i style="flex:${v / m} 0 0;background:${i < 0 ? '#434343' : CB[i]}">${v > 0 ? n(v, 2) + ' ' + u : ''}</i>`).join('');
      const fila = (t, b, buit) => `<div class="vb"><span>${t}</span><p>${b}${buit > .001 ? `<i class="bu" style="flex:${buit} 0 0"></i>` : ''}</p></div>`;
      const RQ = par ? (ac.length ? R / ac.length : 0) : N * R, mI = par ? 2.7 : .9, mR = par ? 10 : 30;
      const DI = [
        ['Tensió', par ? 'la mateixa' : 'es reparteix', par ? 'V_T=V_1=V_2=V_3' : 'V_T=V_1+V_2+V_3', fila('Pila', seg([[VT, -1]], 'V', VT), 0) + (par ? k.map(i => fila('Bombeta ' + (i + 1), hi[i] ? seg([[V[i], i]], 'V', VT) : '', hi[i] ? 0 : 1)).join('') : fila(N > 1 ? 'Bombetes' : 'Bombeta', tr ? '' : seg(k.map(i => [V[i], i]), 'V', VT), tr ? 1 : 0))],
        ['Intensitat', par ? 'es reparteix' : 'la mateixa', par ? 'I_T=I_1+I_2+I_3' : 'I_T=I_1=I_2=I_3', fila('Pila', IT ? seg([[IT, -1]], 'A', mI) : '', 1 - IT / mI) + (par ? fila(N > 1 ? 'Bombetes' : 'Bombeta', seg(ac.map(i => [I[i], i]), 'A', mI), 1 - IT / mI) : k.map(i => fila('Bombeta ' + (i + 1), I[i] ? seg([[I[i], i]], 'A', mI) : '', 1 - I[i] / mI)).join(''))],
        ['Resistència equivalent', par ? 'més petita' : 'és la suma', par ? '\\dfrac{1}{R_{eq}}=\\dfrac{1}{R_1}+\\dfrac{1}{R_2}+\\dfrac{1}{R_3}' : 'R_{eq}=R_1+R_2+R_3', (par ? k.map(i => fila('R' + '₁₂₃'[i], hi[i] ? seg([[R, i]], 'Ω', mR) : '', hi[i] ? 0 : 1)).join('') : fila('R₁ a R₃'.replace('R₁ a R₃', N > 1 ? 'Bombetes' : 'Bombeta'), seg(k.map(i => [R, i]), 'Ω', mR), 1 - N * R / mR)) + fila('Rₑq'.replace('ₑq', '<sub>eq</sub>'), !par && tr ? '' : RQ ? seg([[RQ, -1]], 'Ω', mR) : '', !par && tr ? 1 : 1 - RQ / mR)]
      ];
      $('.vis').innerHTML = DI.map(([t, q, fx, b]) => `<section><h5>${t}: <b>${q}</b></h5><div class="vf">${tex(fx)}</div>${b}</section>`).join('');
      $('.dir').innerHTML = tr ? (par ? (IT ? 'Les altres <b>continuen enceses igual</b>, perquè cada bombeta té el seu camí.' : 'No queda cap bombeta: no hi ha cap camí tancat.') : "S'han <b>apagat totes</b>: el circuit ha quedat obert i el corrent no té cap altre camí.") : N === 1 ? 'Amb una sola bombeta, tota la tensió de la pila és per a ella.' : par ? `Hi ha ${N} camins. Cada bombeta <b>brilla igual que si fos tota sola</b>, però la pila ha de donar més corrent i es gasta abans.` : `Hi ha un sol camí. Els ${n(VT)} V es reparteixen entre ${N} bombetes i per això <b>brillen menys</b>.`;
    }
    function tot() { calc(); C = camins(); fons(); ele(); dades(); L.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === N)); }
    const treu = b => { const i = +b.dataset.b; hi[i] = hi[i] ? 0 : 1; tot(); const e = S.querySelector(`[data-b="${i}"]`); if (e) e.focus({preventScroll: true}); };
    L.addEventListener('click', e => { const a = e.target.closest('[data-n]'), b = e.target.closest('[data-b]'); if (a) { N = +a.dataset.n; hi = [1, 1, 1]; tot(); } if (b) treu(b); });
    L.addEventListener('keydown', e => { const b = e.target.closest('[data-b]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); treu(b); } });
    tot(); if (!quiet) bucle(L, d => { if (!IT) return; x += d * (par ? 62 : 25 + IT * 95); ele(); });
  }
  lab('#labSER', false); lab('#labPAR', true);

  /* ================= Balanç de potències ================= */
  const B = D.querySelector('#labBAL');
  if (B) {
    const $ = s => B.querySelector(s), V = 12; let par = false, R1 = 20, R2 = 40, err = false;
    const plat = (x, c) => `<path d="M${x} 74L${x - 92} 214M${x} 74L${x + 92} 214" stroke="#6c757c" stroke-width="2.500"/><path d="M${x - 108} 214H${x + 108}Q${x + 96} 240 ${x} 242Q${x - 96} 240 ${x - 108} 214Z" fill="url(#baM)" stroke="#4b555d" stroke-width="1.500"/><circle cx="${x}" cy="74" r="6" fill="#f0b400" stroke="#7a5a00"/>${c}`;
    function pinta() {
      const RQ = par ? R1 * R2 / (R1 + R2) : R1 + R2, IT = V / RQ, PT = V * IT, P1 = par ? V * V / R1 : IT * IT * R1, P2b = par ? V * V / R2 : IT * IT * R2, P2 = err ? P2b * 1.6 : P2b, S = P1 + P2, a = Math.max(-11, Math.min(11, (S - PT) / PT * 40));
      const k = 118 / Math.max(PT, S), blc = (x, y, w, h, c, t) => `<rect x="${x}" y="${f(y)}" width="${w}" height="${f(h)}" rx="3" fill="${c}" stroke="#000" stroke-width="1.500"/><rect x="${x + 5}" y="${f(y + 4)}" width="${w - 10}" height="4" rx="2" fill="#fff" opacity=".45"/>` + (h > 19 ? `<text x="${x + w / 2}" y="${f(y + h / 2 + 6)}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${t}</text>` : `<text x="${x + w + 8}" y="${f(y + h / 2 + 6)}" font-size="16" font-weight="700" fill="#1a1a1a">${t}</text>`);
      const y = Math.sin(a * Math.PI / 180) * 250, h0 = PT * k, h1 = P1 * k, h2 = P2 * k;
      $('.bal').innerHTML = `<defs><linearGradient id="baM" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8b969e"/><stop offset=".25" stop-color="#fafbfc"/><stop offset=".7" stop-color="#a3adb5"/><stop offset="1" stop-color="#59646c"/></linearGradient><linearGradient id="baF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f7fafc"/><stop offset="1" stop-color="#dde5ec"/></linearGradient><linearGradient id="baT" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#9a6c00"/><stop offset=".35" stop-color="#ffe27a"/><stop offset="1" stop-color="#9a6c00"/></linearGradient></defs><rect width="820" height="330" fill="url(#baF)"/><rect y="306" width="820" height="24" fill="#b98a58"/><ellipse cx="410" cy="306" rx="96" ry="8" fill="#000" opacity=".18"/><path d="M340 306Q344 284 396 280V70H424V280Q476 284 480 306Z" fill="url(#baT)" stroke="#7a5a00" stroke-width="1.500"/>
        <g style="transform:translateY(${f(-y)}px);transition:transform .5s">${plat(160, blc(110, 212 - h0, 100, h0, '#434343', n(PT, 1) + ' W'))}</g><g style="transform:translateY(${f(y)}px);transition:transform .5s">${plat(660, blc(610, 212 - h2, 100, h2, '#c96a00', n(P2, 1) + ' W') + blc(610, 212 - h2 - h1, 100, h1, '#2f75b5', n(P1, 1) + ' W'))}</g>
        <g style="transform:rotate(${f(a)}deg);transform-origin:410px 74px;transition:transform .5s"><path d="M160 74Q410 34 660 74Q410 58 160 74Z" fill="url(#baT)" stroke="#7a5a00" stroke-width="2"/><path d="M405 70h10l-5 54z" fill="#990000"/></g><circle cx="410" cy="66" r="13" fill="#f0b400" stroke="#7a5a00" stroke-width="2"/>
        <text x="160" y="28" text-anchor="middle" font-size="18" font-weight="700" fill="#1a1a1a">Dona la pila</text><text x="660" y="28" text-anchor="middle" font-size="18" font-weight="700" fill="#1a1a1a">Gasten R₁ i R₂</text>`;
      const d = $('.bdi'); d.className = 'bdi ' + (err ? 'ko' : 'ok'); d.innerHTML = err ? `<b>${n(P1, 1)} + ${n(P2, 1)} = ${n(S, 1)} W</b>, i la pila en dona ${n(PT, 1)}. <b>Hi ha algun error</b>.` : `<b>${n(P1, 1)} + ${n(P2, 1)} = ${n(PT, 1)} W</b>, igual que la pila. <b>Està ben resolt</b>.`;
      B.querySelector('[data-err]').setAttribute('aria-pressed', err);
    }
    B.addEventListener('click', e => { if (e.target.closest('[data-err]')) { err = !err; pinta(); } });
    pinta();
  }

  /* ================= Circuit mixt: els tres dibuixos del mètode ================= */
  const M = D.querySelector('#mixt3');
  if (M && typeof SV !== 'undefined') {
    const cv = (x, y, t, c) => `<rect x="${x - 32}" y="${y - 12}" width="64" height="24" rx="3" fill="${c || '#fff'}" stroke="#000" stroke-width="2.500"/>` + SV.t(x, y + 5, t, {fs: 13.5, c: c && c !== '#fff' ? '#fff' : '#000'});
    const bt = SV.bat(38, 102, '') + SV.t(50, 134, '12 V', {fs: 15, a: 'start'}), S = s => `<svg viewBox="0 0 300 190" aria-hidden="true">${s}</svg>`;
    const G = [
      S(SV.w('M38 95V34H221M221 168H38V110') + '<rect x="138" y="50" width="158" height="98" rx="8" fill="#e7e0f3" stroke="#6a4fa0" stroke-width="2.500" stroke-dasharray="7 5"/>' + SV.w('M221 34V62M180 62H262M180 62V136M262 62V136M180 136H262M221 136V168') + cv(120, 34, '2 Ω', '#2f75b5') + cv(180, 99, '4 Ω', '#6a4fa0') + cv(262, 99, '4 Ω', '#6a4fa0') + SV.t(120, 16, 'R₁', {fs: 15}) + bt),
      S('<rect x="82" y="4" width="184" height="118" rx="8" fill="#dbe9f6" stroke="#2f75b5" stroke-width="2.500" stroke-dasharray="7 5"/>' + SV.w('M38 95V34H230V168H38V110') + cv(120, 34, '2 Ω', '#2f75b5') + cv(230, 92, '2 Ω', '#6a4fa0') + SV.t(120, 62, 'R₁', {fs: 15}) + SV.t(186, 97, 'Rₚ', {fs: 15}) + bt),
      S(SV.w('M38 95V34H230V168H38V110') + cv(230, 101, '4 Ω', '#434343') + `<text x="190" y="106" text-anchor="end" font-size="16" font-weight="700" font-family="Helvetica,Arial,sans-serif">R<tspan dy="4" font-size="11">eq</tspan></text>` + bt)
    ];
    const DADES = [['Circuit original', 'Les dues de 4\u00a0Ω estan <b>en paral·lel</b>: valen com una de 2\u00a0Ω.', 'I<sub>2</sub> = I<sub>3</sub> = 6 ÷ 4 = <b>1,5 A</b>'], ['Una mica més simple', 'Ara, les dues de 2\u00a0Ω estan <b>en sèrie</b>: sumen 4\u00a0Ω.', 'V<sub>1</sub> = 3 · 2 = <b>6 V</b> ; V<sub>p</sub> = 3 · 2 = <b>6 V</b>'], ['Una sola resistència', "Amb la <b>llei d'Ohm</b> es troba la intensitat total.", 'I<sub>T</sub> = 12 ÷ 4 = <b>3 A</b>']];
    M.innerHTML = `<p class="m1"><em>1</em><span><b>Simplificar</b> per parts fins que només quedi una resistència</span></p><div class="mg">${DADES.map(([t, d, r], i) => `<section><h5>${t}</h5>${G[i]}<p>${d}</p><div class="mr${i === 2 ? ' m2' : ''}">${i === 2 ? '<em>2</em>' : ''}<span>${r}</span></div></section>`).join('')}</div><p class="m3"><span><b>Tornar enrere</b> per trobar la tensió i la intensitat de cada resistència</span><em>3</em></p>`;
  }

  /* ================= Exemples resolts: circuit i taula a l'esquerra, càlcul a la dreta ================= */
  const K = ['#2f75b5', '#c96a00', '#6a4fa0', '#38761d'], X = '#0b6b5f', PIL = '#434343', sb = t => t.replace(/_(\w+)/g, '<sub>$1</sub>');
  const ops = (t, c = PIL) => `<div class="ops" style="--c:${c}">${t.split(/ ([=×+÷]) /).map((q, i, a) => i % 2 ? `<i>${q}</i>` : (([v, u = '']) => `<span class="${i === a.length - 1 && i ? 'r' : ''}"><b>${sb(v)}</b><small>${sb(u.replace(/~/g, '\u00a0'))}</small></span>`)(q.split('|'))).join('')}</div>`;
  window.EINES.ops = ops;
  const RR = (i, r, o = {}) => Object.assign({r, n: 'R_' + i, c: K[i - 1]}, o), G = (n, r, o = {}) => Object.assign({r, n: 'R_' + n, c: '#434343'}, o);
  const EX = {
    exS: {V: 12, R: [10, 20, 30], P: [
      ['Resistència equivalent', 'Les tres resistències estan <b>en sèrie</b>. Per tant, se sumen:', () => ({s: [RR(1, 10), RR(2, 20), RR(3, 30)], g: X}), ops("10 Ω|R_1 + 20 Ω|R_2 + 30 Ω|R_3 = 60 Ω|R_eq", X), {RT: '60 Ω'}],
      ['Intensitat total', "El circuit es comporta com una sola resistència de 60 Ω. S'ha d'aplicar la <b>llei d'Ohm</b>:", () => G('eq', 60), ops('12 V|V_T ÷ 60 Ω|R_eq = 0,2 A|I_T', X), {VT: '12 V', IT: '0,2 A'}, 1],
      ['Tensió de cada resistència', "Per totes passa la <b>mateixa intensitat</b>, 0,2 A. La tensió es reparteix:", () => ({s: [RR(1, 10, {v: '2 V', i: '0,2 A'}), RR(2, 20, {v: '4 V', i: '0,2 A'}), RR(3, 30, {v: '6 V', i: '0,2 A'})]}), ops('0,2 A|I_1 × 10 Ω|R_1 = 2 V|V_1', K[0]) + ops('0,2 A|I_2 × 20 Ω|R_2 = 4 V|V_2', K[1]) + ops('0,2 A|I_3 × 30 Ω|R_3 = 6 V|V_3', K[2]) + '<p class="cok">2 + 4 + 6 = 12 V, com la pila.</p>', {I1: '0,2 A', I2: '0,2 A', I3: '0,2 A', V1: '2 V', V2: '4 V', V3: '6 V'}, 1],
      ['Balanç de potències', "S'ha de calcular P = V · I a cada fila de la taula i s'han de comparar les dues bandes:", () => ({s: [RR(1, 10), RR(2, 20), RR(3, 30)]}), null, {P1: '0,4 W', P2: '0,8 W', P3: '1,2 W', PT: '2,4 W'}, 1, [[.4, .8, 1.2], 2.4, 1]]
    ], IT: '0,2 A'},
    exP: {V: 12, R: [20, 30], P: [
      ['Resistència equivalent', 'Les dues resistències estan <b>en paral·lel</b>. Es pot fer servir la fórmula curta:', () => ({p: [RR(1, 20), RR(2, 30)], g: X}), ops('600|20~·~30 ÷ 50|20~+~30 = 12 Ω|R_eq', X) + '<p class="cok">12 Ω és menys que 20 Ω: té sentit.</p>', {RT: '12 Ω'}],
      ['Intensitat total', "El circuit es comporta com una sola resistència de 12 Ω. S'ha d'aplicar la <b>llei d'Ohm</b>:", () => G('eq', 12), ops('12 V|V_T ÷ 12 Ω|R_eq = 1 A|I_T', X), {VT: '12 V', IT: '1 A'}, 1],
      ['Intensitat de cada resistència', 'Totes tenen la <b>mateixa tensió</b>, 12 V. El corrent es reparteix:', () => ({p: [RR(1, 20, {v: '12 V', i: '0,6 A'}), RR(2, 30, {v: '12 V', i: '0,4 A'})]}), ops('12 V|V_1 ÷ 20 Ω|R_1 = 0,6 A|I_1', K[0]) + ops('12 V|V_2 ÷ 30 Ω|R_2 = 0,4 A|I_2', K[1]) + '<p class="cok">0,6 + 0,4 = 1 A, com la total.</p>', {V1: '12 V', V2: '12 V', I1: '0,6 A', I2: '0,4 A'}, 1],
      ['Balanç de potències', "S'ha de calcular P = V · I a cada fila de la taula i s'han de comparar les dues bandes:", () => ({p: [RR(1, 20), RR(2, 30)]}), null, {P1: '7,2 W', P2: '4,8 W', PT: '12 W'}, 1, [[7.2, 4.8], 12, 1]]
    ], IT: '1 A'},
    exM: {V: 12, R: [100, 50, 100, 100], P: [
      ['Simplificar: R₃ i R₄', 'R<sub>3</sub> i R<sub>4</sub> estan una darrere l\'altra: <b>en sèrie</b>. Se sumen:', () => ({s: [RR(1, 100), {p: [RR(2, 50), {s: [RR(3, 100), RR(4, 100)], g: X}]}]}), ops('100 Ω|R_3 + 100 Ω|R_4 = 200 Ω|R_34', X), {}],
      ['Simplificar: R₂ i R₃₄', 'R<sub>2</sub> i R<sub>34</sub> estan connectades als mateixos dos punts: <b>en paral·lel</b>. S\'ha de dividir el producte entre la suma:', () => ({s: [RR(1, 100), {p: [RR(2, 50), G('34', 200)], g: X}]}), ops('10\u00a0000|50~·~200 ÷ 250|50~+~200 = 40 Ω|R_p', X), {}],
      ['Simplificar: R₁ i Rₚ', 'R<sub>1</sub> i R<sub>p</sub> estan <b>en sèrie</b>. Ja només queda una resistència:', () => ({s: [RR(1, 100), G('p', 40)], g: X}), ops('100 Ω|R_1 + 40 Ω|R_p = 140 Ω|R_eq', X), {RT: '140 Ω'}],
      ["Llei d'Ohm: intensitat total", "Amb la resistència equivalent es troba la intensitat que surt de la pila:", () => G('eq', 140), ops('12 V|V_T ÷ 140 Ω|R_eq = 0,0857 A|I_T', X), {VT: '12 V', IT: '0,0857 A'}, 1],
      ['Tornar enrere: V₁ i Vₚ', 'R<sub>1</sub> i R<sub>p</sub> estan en sèrie: per les dues passa <b>tota la intensitat</b>.', () => ({s: [RR(1, 100, {v: '8,57 V', i: '0,0857 A'}), G('p', 40, {v: '3,43 V', i: '0,0857 A'})]}), ops('0,0857 A|I_T × 100 Ω|R_1 = 8,57 V|V_1', K[0]) + ops('0,0857 A|I_T × 40 Ω|R_p = 3,43 V|V_p') + '<p class="cok">8,57 + 3,43 = 12 V, com la pila.</p>', {V1: '8,57 V', I1: '0,0857 A'}, 1],
      ['Tornar enrere: I₂ i I₃₄', 'R<sub>2</sub> i R<sub>34</sub> estan en paral·lel: tenen la <b>mateixa tensió</b>, 3,43 V.', () => ({s: [RR(1, 100), {p: [RR(2, 50, {v: '3,43 V', i: '0,0686 A'}), G('34', 200, {v: '3,43 V', i: '0,0171 A'})]}]}), ops('3,43 V|V_p ÷ 50 Ω|R_2 = 0,0686 A|I_2', K[1]) + ops('3,43 V|V_p ÷ 200 Ω|R_34 = 0,0171 A|I_34') + '<p class="cok">0,0686 + 0,0171 = 0,0857 A, com la total.</p>', {V2: '3,43 V', I2: '0,0686 A', I3: '0,0171 A', I4: '0,0171 A'}, 1],
      ['Tornar enrere: V₃ i V₄', 'R<sub>3</sub> i R<sub>4</sub> estan en sèrie: per les dues passen <b>0,0171 A</b>.', () => ({s: [RR(1, 100), {p: [RR(2, 50), {s: [RR(3, 100, {v: '1,71 V', i: '0,0171 A'}), RR(4, 100, {v: '1,71 V', i: '0,0171 A'})]}]}]}), ops('0,0171 A|I_3 × 100 Ω|R_3 = 1,71 V|V_3', K[2]) + ops('0,0171 A|I_4 × 100 Ω|R_4 = 1,71 V|V_4', K[3]) + '<p class="cok">1,71 + 1,71 = 3,42 V, gairebé 3,43 V per l\'arrodoniment.</p>', {V3: '1,71 V', V4: '1,71 V'}, 1],
      ['Balanç de potències', "S'ha de calcular P = V · I a cada fila de la taula i s'han de comparar les dues bandes:", () => ({s: [RR(1, 100), {p: [RR(2, 50), {s: [RR(3, 100), RR(4, 100)]}]}]}), null, {P1: '0,735 W', P2: '0,235 W', P3: '0,029 W', P4: '0,029 W', PT: '1,03 W'}, 1, [[.735, .235, .029, .029], 1.03, 2]]
    ], IT: '0,0857 A'}
  };
  Object.entries(EX).forEach(([id, E]) => {
    const L = D.getElementById(id); if (!L) return; let a = 0; const N = E.P.length;
    L.innerHTML = '<div class="se"><div class="sc"></div><div class="st"></div></div><div class="fp2" aria-live="polite" style="--c:#0b6b5f;--l:#dff1ee"></div>';
    const $ = s => L.querySelector(s);
    function posa(i) {
      a = Math.max(0, Math.min(N - 1, i)); const [t, d, arb, o, , it, bal] = E.P[a], C = {};
      E.R.forEach((r, j) => { C['R' + (j + 1)] = [n(r) + ' Ω', 0]; }); E.P.slice(0, a + 1).forEach((p, j) => Object.entries(p[4]).forEach(([q, v]) => { C[q] = [v, j === a]; }));
      $('.sc').innerHTML = ESQ.svg(arb(), {V: E.V, it: it ? 'I_T = ' + E.IT : '', alt: 'Circuit del pas ' + (a + 1) + ': ' + t});
      const G0 = $('.sc svg'); G0.style.width = Math.round(G0.getAttribute('width') * Math.min(1.3, 280 / G0.getAttribute('height'))) + 'px';
      const cel = q => C[q] ? `<td class="${C[q][1] ? 'nou' : ''}">${C[q][0]}</td>` : '<td class="bu"></td>';
      $('.st').innerHTML = `<table><thead><tr><th></th><th>R</th><th>V</th><th>I</th><th>P</th></tr></thead><tbody>${E.R.map((_, j) => `<tr><th style="--c:${K[j]}">R<sub>${j + 1}</sub></th>${['R', 'V', 'I', 'P'].map(q => cel(q + (j + 1))).join('')}</tr>`).join('')}<tr class="tt"><th style="--c:#434343">Total</th>${['R', 'V', 'I', 'P'].map(q => cel(q + 'T')).join('')}</tr></tbody></table>`;
      const w = (v, m) => `flex:${v / m} 0 0`, B = bal && `<div class="sbal"><p><b>Dona la pila</b><span><i style="background:${PIL};${w(1, 1)}">${E.P[a][4].PT}</i></span></p><p><b>Gasten les resistències</b><span>${bal[0].map((v, j) => `<i style="background:${K[j]};${w(v, bal[1])}">${v / bal[1] > .14 ? n(v, 3) + ' W' : ''}</i>`).join('')}</span></p></div><p class="cok">${bal[0].map(v => n(v, 3)).join(' + ')} ${bal[2] > 1 ? '≈' : '='} ${n(bal[1], 2)} W: està ben resolt.</p>`;
      const P = $('.fp2'); P.innerHTML = `<div class="pc"><em>${a + 1}</em><b>${t}</b></div><p class="sd">${d.replace(/(\d) (V|A|Ω|W)\b/g, "$1\u00a0$2")}</p><div class="po">${o || B}</div><div class="pn"><button type="button" data-d="-1"${a ? '' : ' disabled'}>Anterior</button><span>${a + 1} de ${N}</span><button type="button" data-d="1"${a < N - 1 ? '' : ' disabled'}>Següent</button></div>`;
      P.classList.remove('nou'); void P.offsetWidth; P.classList.add('nou');
    }
    L.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { const k = +b.dataset.d; posa(a + k); const q = L.querySelector(`[data-d="${k}"]`); (q.disabled ? L.querySelector(`[data-d="${-k}"]`) : q).focus({preventScroll: true}); } });
    posa(0);
  });

  /* ================= Taula resum: sèrie i paral·lel ================= */
  const Z = D.querySelector('#resSP');
  if (Z) {
    const ic = {c: '<path d="M4 12h7M29 12h7M4 30h32M4 12v18M36 12v18"/><rect x="11" y="7" width="18" height="10"/>', f: '<path d="M14 26c0-4-5-6-5-12a11 11 0 0 1 22 0c0 6-5 8-5 12zM15 31h10M17 35h6"/><path d="M8 4l24 32" stroke="#cc0000"/>', v: '<rect x="11" y="8" width="18" height="28" rx="2"/><path d="M16 4h8v4h-8zM20 15v8M16 19h8M16 30h8"/>', i: '<path d="M4 20h28M23 10l10 10-10 10"/>', r: '<path d="M2 20h7M31 20h7"/><rect x="9" y="13" width="22" height="14"/>'};
    const rh = (k, t) => `<div class="rh"><svg viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ic[k]}</svg>${t}</div>`;
    const b = (t, l, m) => { const q = l.reduce((a, [v]) => a + v, 0); return `<div class="vb"><span>${t}</span><p>${l.map(([v, u, c]) => `<i style="flex:${v / m} 0 0;background:${c}">${u}</i>`).join('')}${q < m - .001 ? `<i class="bu" style="flex:${1 - q / m} 0 0"></i>` : ''}</p></div>`; };
    const bo = (x, on, fosa) => (on ? `<circle cx="${x}" cy="33" r="29" fill="#ffd94d" opacity=".45"/>` : '') + `<path d="M${x - 7} 49C${x - 7} 41 ${x - 17} 39 ${x - 17} 27A17 17 0 0 1 ${x + 17} 27C${x + 17} 39 ${x + 7} 41 ${x + 7} 49Z" fill="${on ? '#fff3b0' : '#dfe5e9'}" stroke="#5b656d" stroke-width="2"/><path d="M${x - 6} 53h12M${x - 5} 58h10" stroke="#5b656d" stroke-width="3.500"/>` + (fosa ? `<path d="M${x - 15} 12l30 32M${x + 15} 12l-30 32" stroke="#cc0000" stroke-width="5" stroke-linecap="round"/>` : `<path d="M${x - 6} 34l3-6 3 6 3-6 3 6" fill="none" stroke="${on ? '#e69500' : '#8b969e'}" stroke-width="2.500"/>`);
    const fos = on => `<svg class="fos" viewBox="0 0 220 66" aria-hidden="true">${bo(40, on)}${bo(110, 0, 1)}${bo(180, on)}</svg>`, F = t => `<div class="vf">${tex(t)}</div>`, K3 = v => CB.map(c => [v[0], v[1], c]);
    const esq = p => `<svg class="esqp" data-esq="${p}" viewBox="0 0 330 196" aria-hidden="true"></svg>`;
    Z.innerHTML = `<div class="h0"></div><div class="hs">En sèrie</div><div class="hp">En paral·lel</div>`
      + rh('c', 'Camí del corrent') + `<div class="cs">${esq('s')}<p><b>Un de sol</b> per a tots</p></div><div class="cp">${esq('p')}<p><b>Un per a cada</b> receptor</p></div>`
      + rh('f', 'Si una es fon') + `<div class="cs">${fos(0)}<p>S'apaguen <b>totes</b></p></div><div class="cp">${fos(1)}<p>Les altres <b>continuen</b></p></div>`
      + rh('v', 'Tensió') + `<div class="cs"><p><b>Es reparteix</b></p>${b('Pila', [[9, '9 V', '#434343']], 9)}${b('Bombetes', K3([3, '3 V']), 9)}${F('V_T=V_1+V_2+V_3')}</div><div class="cp"><p>És <b>la mateixa</b></p>${b('Pila', [[9, '9 V', '#434343']], 9)}${CB.map((c, i) => b('R' + '₁₂₃'[i], [[9, '9 V', c]], 9)).join('')}${F('V_T=V_1=V_2=V_3')}</div>`
      + rh('i', 'Intensitat') + `<div class="cs"><p>És <b>la mateixa</b></p>${b('Pila', [[.3, '0,3 A', '#434343']], .9)}${CB.map((c, i) => b('R' + '₁₂₃'[i], [[.3, '0,3 A', c]], .9)).join('')}${F('I_T=I_1=I_2=I_3')}</div><div class="cp"><p><b>Es reparteix</b></p>${b('Pila', [[2.7, '2,7 A', '#434343']], 2.7)}${b('Bombetes', K3([.9, '0,9 A']), 2.7)}${F('I_T=I_1+I_2+I_3')}</div>`
      + rh('r', 'Resistència equivalent') + `<div class="cs"><p>Més <b>gran</b> que la més gran</p>${b('Cada una', [[10, '10 Ω', CB[0]]], 30)}${b('Totes', [[30, '30 Ω', '#434343']], 30)}${F('R_{eq}=R_1+R_2+R_3')}</div><div class="cp"><p>Més <b>petita</b> que la més petita</p>${b('Cada una', [[10, '10 Ω', CB[0]]], 30)}${b('Totes', [[3.33, '', '#434343']], 30).replace('class="bu" style="', 'class="bu" style="color:#1a1a1a;justify-content:start;padding-left:6px;').replace(/(padding-left:6px;[^>]*>)/, '$13,33 Ω')}${F('\\dfrac{1}{R_{eq}}=\\dfrac{1}{R_1}+\\dfrac{1}{R_2}+\\dfrac{1}{R_3}')}</div>`;
  }

  /* ================= Esquemes amb el corrent en moviment ================= */
  D.querySelectorAll('svg[data-esq]').forEach(s => {
    const par = s.dataset.esq === 'p', bo = (x, y, c, k) => `<circle cx="${x}" cy="${y}" r="19" fill="#fff6cf" stroke="${c}" stroke-width="3.500"/><path d="M${x - 13} ${y - 13}l26 26M${x + 13} ${y - 13}l-26 26" stroke="${c}" stroke-width="3"/>` + ESQ.sub(x + (par ? 27 : 0), y + (par ? 6 : -28), 'R_' + k, {c, a: par ? 'start' : 'middle', fs: 17});
    const cam = par ? [['M50 92V26H170V174H50V108', K[0], 3.6], ['M50 92V26H270V174H50V108', K[1], 5.4]] : [['M50 92V44H290V174H50V108', X, 6]];
    const pts = quiet ? '' : cam.map(([d, c, t], i) => [...Array(i || !par ? 6 : 4)].map((_, j, l) => `<circle r="5" fill="${c}" stroke="#fff" stroke-width="1.500"><animateMotion dur="${t}s" begin="${-(j * t / l.length).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')).join('');
    s.innerHTML = cam.map(([d]) => `<path d="${d}" fill="none" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/>`).join('') + pts + '<path d="M30 92h40" stroke="#1a1a1a" stroke-width="3.500"/><path d="M39 107h22" stroke="#1a1a1a" stroke-width="9"/><text x="72" y="86" font-size="20" font-weight="700" font-family="Inter,Helvetica,Arial,sans-serif">+</text>' + (par ? bo(170, 100, K[0], 1) + bo(270, 100, K[1], 2) : bo(130, 44, K[0], 1) + bo(220, 44, K[1], 2));
  });
})();
