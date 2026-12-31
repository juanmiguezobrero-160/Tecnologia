/* UdP 2, Per anar més enllà: lleis de Kirchhoff. Esquemes, exemple resolt (#exK) i simulador de dues malles (#labKIR). */
(() => {
  const D = document, {bucle, f, n, quiet, ops} = window.EINES, C = ['#2f75b5', '#c96a00', '#6a4fa0'], M = ['#cc0000', '#0b6b5f'], PIL = '#434343', s = (...a) => ESQ.sub(...a);
  const tex = t => `<div class="vf">${window.katex ? katex.renderToString(t, {displayMode: false, throwOnError: false}) : t}</div>`;
  const BR = ['M280 250H90V60H280', 'M280 250H470V60H280', 'M280 60V250'];
  /* V1 = I1·R1 + I3·R3 ; V2 = I2·R2 + I3·R3 ; I3 = I1 + I2 */
  const sol = d => { const a = d.R1 + d.R3, b = d.R3, e = d.R2 + d.R3, t = a * e - b * b, x = (d.V1 * e - b * d.V2) / t, y = (a * d.V2 - d.V1 * b) / t; return [x, y, x + y]; };
  const fle = (x, y, g, c) => `<path d="M-9 -9L11 0L-9 9Z" transform="translate(${x} ${y}) rotate(${g})" fill="${c}" stroke="#fff" stroke-width="1.500"/>`;
  /* o: d (dades), i (etiquetes de les intensitats), I (valors per saber el sentit), br, malla, nus, punts, net */
  function dib(o) {
    const d = o.d, net = o.net; let h = '';
    [0, 1].forEach(m => { if (o.malla === m + 1 || o.malla === 3) { const x = m ? 302 : 112; h += `<rect x="${x}" y="82" width="146" height="146" rx="16" fill="${M[m]}" opacity=".13"/>` + `<path d="${m ? 'M352 122a34 34 0 1 0 46 0' : 'M208 122a34 34 0 1 1 -46 0'}" fill="none" stroke="${M[m]}" stroke-width="4"/>` + fle(m ? 396 : 164, 122, m ? -138 : -42, M[m]) + s(x + 73, 214, 'Malla ' + (m + 1), {c: M[m], fs: 16}); } });
    h += BR.map((p, k) => `<path d="${p}" fill="none" stroke="${o.br ? C[k] : '#1a1a1a'}" stroke-width="${o.br ? 7 : 3}" stroke-linejoin="round"/>`).join('');
    if (o.punts && !quiet) h += BR.map((p, k) => [...Array(k < 2 ? 5 : 3)].map((_, j, l) => { const t = k < 2 ? 6.5 : 3; return `<circle r="5" fill="${C[k]}" stroke="#fff" stroke-width="1.500"><animateMotion dur="${t}s" begin="${-(j * t / l.length).toFixed(2)}s" repeatCount="indefinite" path="${p}"/></circle>`; }).join('')).join('');
    h += '<g class="pun"></g>';
    [90, 470].forEach((x, m) => { h += `<path d="M${x} 146v14" stroke="#fff" stroke-width="10"/><path d="M${x - 21} 146h42" stroke="#1a1a1a" stroke-width="3.500"/><path d="M${x - 11} 161h22" stroke="#1a1a1a" stroke-width="9"/>` + s(x + (m ? -22 : 22), 138, '+', {fs: 20}) + (net ? '' : s(x + (m ? 28 : -28), 150, 'V_' + (m + 1), {fs: 16, a: m ? 'start' : 'end'}) + s(x + (m ? 28 : -28), 171, n(d['V' + (m + 1)]) + ' V', {fs: 16, a: m ? 'start' : 'end'})); });
    [[185, 60], [375, 60]].forEach(([x, y], k) => { h += `<rect x="${x - 34}" y="${y - 14}" width="68" height="28" rx="2" fill="${o.br && net ? '#fff' : C[k]}" stroke="#000" stroke-width="2.500"/>` + (net ? '' : s(x, y + 6, n(d['R' + (k + 1)]) + ' Ω', {fs: 15, c: '#fff'}) + s(x, y - 23, 'R_' + (k + 1), {fs: 16})); });
    h += `<rect x="266" y="121" width="28" height="68" rx="2" fill="${o.br && net ? '#fff' : C[2]}" stroke="#000" stroke-width="2.500"/>` + (net ? '' : `<text transform="translate(285.500 155) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Inter,Helvetica,Arial,sans-serif">${n(d.R3)} Ω</text>` + s(302, 160, 'R_3', {fs: 16, a: 'start', h: 1}));
    h += [60, 250].map(y => `<circle cx="280" cy="${y}" r="${o.nus ? 9 : 6}" fill="${o.nus ? '#cc0000' : '#1a1a1a'}" stroke="#fff" stroke-width="${o.nus ? 2 : 0}"/>`).join('');
    if (o.nus) h += (o.nus === 2 ? [60, 250] : [60]).map(y => `<circle cx="280" cy="${y}" r="19" fill="none" stroke="#cc0000" stroke-width="3" stroke-dasharray="5 4"/>`).join('') + (net ? '' : s(280, 28, 'Nus A', {c: '#cc0000', fs: 16}));
    if (o.i) { const I = o.I || [1, 1, 1]; h += fle(118, 60, I[0] < 0 ? 180 : 0, C[0]) + s(118, 40, o.i[0], {c: C[0], fs: 16, h: 1}) + fle(442, 60, I[1] < 0 ? 0 : 180, C[1]) + s(442, 40, o.i[1], {c: C[1], fs: 16, h: 1}) + fle(280, 216, I[2] < 0 ? -90 : 90, C[2]) + s(296, 222, o.i[2], {c: C[2], fs: 16, a: 'start', h: 1}); }
    return h;
  }
  window.KIR = {svg: (d, alt) => `<svg viewBox="14 12 532 254" width="430" height="213" style="--w:430px" role="img" aria-label="${alt}">${dib({d, i: ['I_1', 'I_2', 'I_3']})}</svg>`};
  D.querySelectorAll('[data-kirex]').forEach(e => { const d = JSON.parse(e.dataset.kirex); e.innerHTML = KIR.svg(d, `Circuit de dues malles amb piles de ${d.V1} V i ${d.V2} V i resistències de ${d.R1}, ${d.R2} i ${d.R3} ohms`); });
  const NOM = ['I_1', 'I_2', 'I_3'], X = {V1: 9, V2: 5, R1: 3, R2: 2, R3: 1};

  /* ---- Nusos, branques i malles ---- */
  D.querySelectorAll('svg[data-kir]').forEach(e => { const t = e.dataset.kir; e.innerHTML = dib({d: X, net: 1, nus: t === 'nus' ? 2 : 0, br: t === 'branca', punts: t === 'branca', malla: t === 'malla' ? 3 : 0}) + (t === 'malla' && !quiet ? [['M280 250H90V60H280Z', M[0]], ['M280 250H470V60H280Z', M[1]]].map(([p, c]) => [0, 1, 2].map(j => `<circle r="6.500" fill="${c}" stroke="#fff" stroke-width="2" opacity="${1 - j * .3}"><animateMotion dur="6s" begin="${-6 + j * .22}s" repeatCount="indefinite" path="${p}"/></circle>`).join('')).join('') : '') + (t === 'nus' && !quiet ? [60, 250].map(y => `<circle cx="280" cy="${y}" r="10" fill="none" stroke="#cc0000" stroke-width="3"><animate attributeName="r" values="10;30" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="1.8s" repeatCount="indefinite"/></circle>`).join('') : ''); });

  /* ---- Llei dels nusos: el corrent que hi entra en surt ---- */
  const kn = D.querySelector('#kNus');
  if (kn) {
    const P = [['M20 90H210', C[0], 9, 2], ['M400 90H210', C[1], 6, 1], ['M210 90V215', C[2], 13, 3]];
    kn.innerHTML = P.map(([p, c, w]) => `<path d="${p}" stroke="#1a1a1a" stroke-width="${w * 2 + 8}" fill="none"/><path d="${p}" stroke="${c}" stroke-opacity=".28" stroke-width="${w * 2 + 3}" fill="none"/><path d="${p}" stroke="#fff" stroke-opacity=".72" stroke-width="${w * 2 + 3}" fill="none"/><path d="${p}" stroke="${c}" stroke-opacity=".22" stroke-width="${w * 2 + 3}" fill="none"/>`).join('') + '<circle cx="210" cy="90" r="25" fill="#fff" stroke="#cc0000" stroke-width="4"/>'
      + (quiet ? '' : P.map(([p, c, w, q], k) => [...Array(q * 3)].map((_, j, l) => { const L = k < 2 ? 190 : 125, t = L / 50, o = ((j * 7) % 5 - 2) / 2 * (w - 5); return `<g transform="translate(${k < 2 ? 0 : f(o)} ${k < 2 ? f(o) : 0})"><circle r="5" fill="${c}" stroke="#fff" stroke-width="1"><animateMotion dur="${t}s" begin="${-(j * t / l.length).toFixed(2)}s" repeatCount="indefinite" path="${p}"/></circle></g>`; }).join('')).join(''))
      + fle(82, 90, 0, C[0]) + fle(338, 90, 180, C[1]) + fle(210, 180, 90, C[2]) + s(82, 62, 'I_1 = 2 A', {c: C[0], fs: 18}) + s(338, 62, 'I_2 = 1 A', {c: C[1], fs: 18}) + s(240, 186, 'I_3 = 3 A', {c: C[2], fs: 18, a: 'start'}) + s(210, 52, 'Nus A', {c: '#cc0000', fs: 16});
    D.querySelector('#kNusO').innerHTML = ops('2 A|I_1, entra + 1 A|I_2, entra = 3 A|I_3, surt', C[2]);
  }
  /* ---- Llei de les malles: el que puja la pila ho baixen les resistències ---- */
  const km = D.querySelector('#kMal');
  if (km) {
    const y = v => 200 - v * 17, TR = `M20 ${y(0)}H62C84 ${y(0)} 84 ${y(9)} 106 ${y(9)}H176C206 ${y(9)} 206 ${y(3)} 236 ${y(3)}H290C314 ${y(3)} 314 ${y(0)} 338 ${y(0)}H402`;
    const ZO = [[62, 176, `M62 ${y(0)}C84 ${y(0)} 84 ${y(9)} 106 ${y(9)}H150V${y(0)}Z`, PIL], [0, 0, `M150 ${y(0)}V${y(9)}H176C206 ${y(9)} 206 ${y(3)} 236 ${y(3)}H264V${y(0)}Z`, C[0]], [0, 0, `M264 ${y(0)}V${y(3)}H290C314 ${y(3)} 314 ${y(0)} 338 ${y(0)}Z`, C[2]]];
    km.innerHTML = '<defs><linearGradient id="kCel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#cfe5f7"/><stop offset="1" stop-color="#f7fbfe"/></linearGradient></defs><rect width="420" height="240" fill="url(#kCel)"/>' + `<rect y="${y(0)}" width="420" height="40" fill="#b9d6a3"/>`
      + [3, 6, 9].map(v => `<path d="M14 ${y(v)}H406" stroke="#8fa7b8" stroke-width="1" stroke-dasharray="3 5"/>` + s(398, y(v) - 5, v + ' V', {fs: 13, a: 'end', c: '#59646c'})).join('')
      + ZO.map(q => `<path d="${q[2]}" fill="${q[3]}" opacity=".3"/>`).join('') + [84, 106, 128, 150, 172, 200, 236, 264, 290, 314].map(x => { const h0 = x < 85 ? 4.5 : x < 177 ? 9 : x < 205 ? 6.4 : x < 291 ? 3 : 1.5; return `<path d="M${x} ${y(0)}V${y(h0)}" stroke="#8b969e" stroke-width="2"/>`; }).join('')
      + `<path d="${TR}" fill="none" stroke="#1a1a1a" stroke-width="8" stroke-linejoin="round"/><path d="${TR}" fill="none" stroke="#e8edf0" stroke-width="3" stroke-dasharray="3 5"/>`
      + s(118, y(4), '+9 V', {fs: 22, c: '#1a1a1a', h: 1}) + s(222, y(1), '−6 V', {fs: 20, c: C[0], h: 1}) + s(292, y(.35), '−3 V', {fs: 16, c: C[2], h: 1})
      + s(106, 226, 'Pila V_1', {fs: 16}) + s(210, 226, 'R_1', {fs: 16, c: C[0]}) + s(305, 226, 'R_3', {fs: 16, c: C[2]})
      + (quiet ? '' : [0, 1, 2].map(j => `<g><g transform="translate(0 -11)"><rect x="-13" y="-8" width="26" height="13" rx="4" fill="#cc0000" stroke="#5a0000" stroke-width="1.500"/><circle cx="-7" cy="6" r="3.500" fill="#1a1a1a"/><circle cx="7" cy="6" r="3.500" fill="#1a1a1a"/><circle cy="-13" r="7" fill="#ffd94d" stroke="#8a6500" stroke-width="1.500"/><path d="M-3 -13h6M0 -16v6" stroke="#5a4200" stroke-width="1.800"/></g><animateMotion dur="7s" begin="${-7 + j * .62}s" repeatCount="indefinite" rotate="auto" path="${TR}" calcMode="linear" keyPoints="0;.1;.48;.62;.7;.86;1" keyTimes="0;.1;.5;.66;.72;.86;1"/></g>`).join(''));
    D.querySelector('#kMalO').innerHTML = ops('9 V|pila V_1 = 6 V|a R_1 + 3 V|a R_3', PIL).replace(' class="r"', '');
  }

  /* ---- Exemple resolt ---- */
  const E = D.querySelector('#exK');
  if (E) {
    const eq = [['Nus A', '#cc0000', 'I_3=I_1+I_2'], ['Malla 1', M[0], '9=3\\,I_1+1\\cdot I_3'], ['Malla 2', M[1], '5=2\\,I_2+1\\cdot I_3']];
    const bar = (t, l) => `<p><b>${t}</b><span>${l.map(([v, c, u]) => `<i style="background:${c};flex:${v / 23} 0 0">${u || ''} ${v} W</i>`).join('')}</span></p>`;
    const P = [
      ['Dibuixar les intensitats', "Cada <b>branca</b> té la seva. Es posen amb el sentit que sembli lògic: aquí, cada pila empeny el corrent cap amunt i les dues baixen juntes per R<sub>3</sub>.", {i: NOM}, `<div class="ops" style="--c:${C[0]}"><span style="--c:${C[0]}"><b>I<sub>1</sub></b><small>per V<sub>1</sub> i R<sub>1</sub></small></span><span style="--c:${C[1]}"><b>I<sub>2</sub></b><small>per V<sub>2</sub> i R<sub>2</sub></small></span><span style="--c:${C[2]}"><b>I<sub>3</sub></b><small>per R<sub>3</sub></small></span></div><p class="cok">Hi ha 3 incògnites. Per tant, fan falta <b>3 equacions</b>.</p>`, 0, 0],
      ['Llei dels nusos', 'Al nus A hi <b>entren</b> I<sub>1</sub> i I<sub>2</sub>, i en <b>surt</b> I<sub>3</sub>:', {i: NOM, nus: 1}, tex('I_3=I_1+I_2\\qquad(1)'), 1, 0],
      ['Llei de la malla 1', 'La pila V<sub>1</sub> dona 9 V, que es reparteixen entre R<sub>1</sub> i R<sub>3</sub>:', {i: NOM, malla: 1}, tex('V_1=I_1\\cdot R_1+I_3\\cdot R_3') + tex('9=3\\,I_1+1\\cdot I_3\\qquad(2)'), 2, 0],
      ['Llei de la malla 2', 'La pila V<sub>2</sub> dona 5 V, que es reparteixen entre R<sub>2</sub> i R<sub>3</sub>:', {i: NOM, malla: 2}, tex('V_2=I_2\\cdot R_2+I_3\\cdot R_3') + tex('5=2\\,I_2+1\\cdot I_3\\qquad(3)'), 3, 0],
      ['Substituir I₃', "S'ha de posar l'equació (1) dins la (2) i dins la (3):", {i: NOM}, tex('9=3I_1+(I_1+I_2)\\;\\Rightarrow\\;9=4I_1+I_2') + tex('5=2I_2+(I_1+I_2)\\;\\Rightarrow\\;5=I_1+3I_2') + '<p class="cok">Ara només queden <b>2 equacions i 2 incògnites</b>.</p>', 3, 0],
      ['Resoldre el sistema', "S'ha d'aïllar I<sub>2</sub> a la primera, I<sub>2</sub> = 9 − 4I<sub>1</sub>, i s'ha de posar dins la segona:", {i: ['I_1 = 2 A', 'I_2 = 1 A', 'I_3']}, tex('5=I_1+3\\,(9-4I_1)=27-11I_1') + tex('11I_1=22\\;\\Rightarrow\\;I_1=2\\ \\text{A}') + tex('I_2=9-4\\cdot2=1\\ \\text{A}'), 3, 2],
      ['Trobar I₃', "S'ha de tornar a l'equació del nus:", {i: ['I_1 = 2 A', 'I_2 = 1 A', 'I_3 = 3 A'], nus: 1}, ops('2 A|I_1 + 1 A|I_2 = 3 A|I_3', C[2]) + '<p class="cok">Les tres són positives: els sentits dibuixats eren els bons.</p>', 3, 3],
      ['Balanç de potències', 'Les piles donen P = V · I. Les resistències gasten P = I²\u00a0·\u00a0R:', {i: ['I_1 = 2 A', 'I_2 = 1 A', 'I_3 = 3 A']}, `<div class="sbal">${bar('Donen les piles', [[18, PIL], [5, '#7a7a7a']])}${bar('Gasten les resistències', [[12, C[0]], [2, C[1]], [9, C[2]]])}</div><p class="cok">18 + 5 = 12 + 2 + 9 = 23 W: està ben resolt.</p>`, 3, 3]
    ], N = P.length; let a = 0;
    E.innerHTML = '<div class="se"><div class="sc"></div><div class="keq"></div></div><div class="fp2" aria-live="polite" style="--c:#0b6b5f;--l:#dff1ee"></div>'; const $ = q => E.querySelector(q);
    const posa = i => {
      a = Math.max(0, Math.min(N - 1, i)); const [t, d, o, c, ne, ni] = P[a], ant = a ? P[a - 1] : [0, 0, 0, 0, 0, 0];
      $('.sc').innerHTML = `<svg viewBox="14 12 532 254" role="img" aria-label="Circuit de dues malles, pas ${a + 1}">${dib({d: X, ...o})}</svg>`;
      $('.keq').innerHTML = `<div>${eq.map(([q, k, e], j) => `<div style="--c:${k}" class="kq ${j < ne ? (j >= ant[4] ? 'ara' : '') : 'bu'}"><b>${q}</b>${j < ne ? tex(e) : ''}</div>`).join('')}</div><div class="kre">${[2, 1, 3].map((v, j) => `<p style="--c:${C[j]}" class="${j < ni ? (j >= ant[5] ? 'ara' : '') : 'bu'}"><b>I<sub>${j + 1}</sub></b><span>${j < ni ? v + ' A' : '?'}</span></p>`).join('')}</div>`;
      const F = $('.fp2'); F.innerHTML = `<div class="pc"><em>${a + 1}</em><b>${t}</b></div><p class="sd">${d}</p><div class="po">${c}</div><div class="pn"><button type="button" data-d="-1"${a ? '' : ' disabled'}>Anterior</button><span>${a + 1} de ${N}</span><button type="button" data-d="1"${a < N - 1 ? '' : ' disabled'}>Següent</button></div>`;
      F.classList.remove('nou'); void F.offsetWidth; F.classList.add('nou');
    };
    E.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { const k = +b.dataset.d; posa(a + k); const q = E.querySelector(`[data-d="${k}"]`); (q.disabled ? E.querySelector(`[data-d="${-k}"]`) : q).focus({preventScroll: true}); } });
    posa(0);
  }

  /* ---- Simulador ---- */
  const L = D.querySelector('#labKIR');
  if (L) {
    const $ = q => L.querySelector(q), S = $('.kci'), d = {...X}; let I, x = [0, 0, 0];
    const pos = [q => q < 190 ? [280 - q, 250] : q < 380 ? [90, 250 - (q - 190)] : [90 + q - 380, 60], q => q < 190 ? [280 + q, 250] : q < 380 ? [470, 250 - (q - 190)] : [470 - (q - 380), 60], q => [280, 60 + q]], LO = [570, 570, 190];
    const v3 = v => n(Math.abs(v) < .005 ? 0 : v, 2).replace('-', '−');
    function punts() { let h = ''; for (let k = 0; k < 3; k++) { if (Math.abs(I[k]) < .005) continue; const m = k < 2 ? 12 : 4; for (let j = 0; j < m; j++) { const q = (((j * LO[k] / m + x[k]) % LO[k]) + LO[k]) % LO[k], [a, b] = pos[k](q); h += `<circle cx="${f(a)}" cy="${f(b)}" r="5" fill="${C[k]}" stroke="#fff" stroke-width="1.500"/>`; } } $('.pun').innerHTML = h; }
    const fila = (t, tot, c, l) => { const m = Math.max(Math.abs(tot), ...l.map(q => Math.abs(q[0]))) || 1, neg = l.some(q => q[0] < -.005); return `<section><h5>${t}</h5>` + ops(`${v3(tot)} V|${c} = ${l.map(([v, u]) => `${v3(v)} V|${u}`).join(' + ')}`, PIL).replace(' class="r"', '') + (neg ? '' : `<div class="sbal"><p><span><i style="background:${PIL};flex:1 0 0"></i></span></p><p><span>${l.map(([v, , k]) => `<i style="background:${k};flex:${Math.max(0, v) / m} 0 0"></i>`).join('')}</span></p></div>`) + '</section>'; };
    function pinta() {
      I = sol(d); S.innerHTML = dib({d, I, i: I.map((v, k) => `I_${k + 1} = ${v3(v)} A`)}); punts();
      L.querySelectorAll('input').forEach(e => { const k = e.dataset.k; e.value = d[k]; e.nextElementSibling.textContent = d[k] + (k[0] === 'V' ? ' V' : ' Ω'); });
      $('.vis').innerHTML = `<section><h5><b>Nus A</b></h5>${ops(`${v3(I[0])} A|I_1 + ${v3(I[1])} A|I_2 = ${v3(I[2])} A|I_3`, C[2])}</section>` + fila('<b>Malla 1</b>', d.V1, 'V_1', [[I[0] * d.R1, 'a R_1', C[0]], [I[2] * d.R3, 'a R_3', C[2]]]) + fila('<b>Malla 2</b>', d.V2, 'V_2', [[I[1] * d.R2, 'a R_2', C[1]], [I[2] * d.R3, 'a R_3', C[2]]]);
      const g = I[0] < -.005 ? 1 : I[1] < -.005 ? 2 : 0, z = Math.abs(I[0]) < .005 ? 1 : Math.abs(I[1]) < .005 ? 2 : 0;
      $('.dir').innerHTML = g ? `<b>I<sub>${g}</sub> és negativa</b>: el corrent va al revés del que s'havia suposat. La pila ${3 - g} empeny més i fa passar corrent per la pila ${g} en sentit contrari.` : z ? `<b>I<sub>${z}</sub> val 0</b>: la pila ${z} no dona corrent, perquè entre els nusos ja hi ha la mateixa tensió que té ella.` : "Les tres intensitats són positives: el corrent va com s'havia suposat.";
    }
    L.addEventListener('input', e => { if (e.target.dataset.k) { d[e.target.dataset.k] = +e.target.value; pinta(); } });
    L.addEventListener('click', e => { const b = e.target.closest('[data-cas]'); if (b) { const [V1, V2, R1, R2, R3] = b.dataset.cas.split(',').map(Number); Object.assign(d, {V1, V2, R1, R2, R3}); pinta(); } });
    pinta(); if (!quiet) bucle(L, t => { for (let k = 0; k < 3; k++) x[k] += Math.sign(I[k]) * Math.min(170, 18 + Math.abs(I[k]) * 24) * t; punts(); });
  }
})();
