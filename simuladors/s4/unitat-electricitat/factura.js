/* UdP 2, apartat 3: la factura per parts (#labFAC) i el preu del kWh al llarg del dia (#labHOR). */
(() => {
  const eu = x => x.toLocaleString('ca-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €', n = x => x.toLocaleString('ca-ES', {maximumFractionDigits: 2}), f = x => x.toFixed(1);
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ 3.1. La factura per parts ============ */
  const L = document.querySelector('#labFAC');
  if (L) {
    const $ = s => L.querySelector(s), TOT = 68.90;
    const bl = (v, t, c = '') => `<span class="${c}"><b>${v}</b>${t}</span>`, op = s => `<i>${s}</i>`;
    /* quadrícula de 100 caselles: el percentatge es veu d'un cop d'ull */
    const cent = (p, c) => `<svg viewBox="0 0 122 122" role="img" aria-label="${n(p)} de cada 100">${[...Array(100)].map((_, i) => { const k = 99 - i, ple = Math.max(0, Math.min(1, p - k)), x = 1 + (k % 10) * 12, y = 109 - Math.floor(k / 10) * 12; return `<rect x="${x}" y="${y}" width="11" height="11" fill="#fff" stroke="#9aa5ad"/>${ple ? `<rect x="${x}" y="${y}" width="${f(11 * ple)}" height="11" fill="${c}"/>` : ''}`; }).join('')}</svg>`;
    const G = '<defs><linearGradient id="faM" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7d8790"/><stop offset=".25" stop-color="#f6f8f9"/><stop offset=".6" stop-color="#a3adb5"/><stop offset="1" stop-color="#535c64"/></linearGradient><linearGradient id="faB" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#cfd6db"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#eef1f3"/><stop offset="1" stop-color="#b3bdc5"/></linearGradient></defs>';
    const comptador = (v, u) => `<svg viewBox="0 0 150 122" aria-hidden="true">${G}<rect x="22" y="4" width="106" height="112" rx="9" fill="url(#faB)" stroke="#5e6a73" stroke-width="2"/><rect x="34" y="18" width="82" height="38" rx="4" fill="#b9cbb0" stroke="#4b555d" stroke-width="2"/><text x="111" y="45" text-anchor="end" font-family="'Courier New',monospace" font-size="24" font-weight="700" fill="#16210f">${v}</text><text x="75" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#434343">${u}</text><circle cx="42" cy="84" r="5" fill="#e06666" stroke="#7a0000"/><path d="M58 80h48M58 88h36" stroke="#9aa5ad" stroke-width="3"/><rect x="40" y="98" width="70" height="18" fill="#3a4046"/>${[50, 66, 84, 100].map(x => `<circle cx="${x}" cy="107" r="4" fill="url(#faM)" stroke="#000"/>`).join('')}</svg>`;
    const palanca = `<svg viewBox="0 0 150 122" aria-hidden="true">${G}<rect x="34" y="4" width="82" height="114" rx="7" fill="url(#faB)" stroke="#5e6a73" stroke-width="2"/><rect x="54" y="30" width="42" height="56" rx="4" fill="#3a4046"/><rect x="58" y="33" width="34" height="27" rx="3" fill="#1f66b5" stroke="#0c2f5c"/><path d="M64 41h22M64 47h22M64 53h22" stroke="#8fc0f0" stroke-width="2"/><text x="75" y="22" text-anchor="middle" font-size="14" font-weight="700">ICP</text><text x="75" y="106" text-anchor="middle" font-size="17" font-weight="700" fill="#990000">4,6 kW</text></svg>`;
    const P = [
      {k: 'p1', t: 'Terme de potència', v: 13.80, c: '#2f75b5', l: '#dbe9f6', d: "Es paga per tenir <b>4,6 kW</b> a punt cada dia, encara que no s'encengui res.", s: palanca, o: `<div class="ops">${bl('4,6', 'kW')}${op('×')}${bl('30', 'dies')}${op('×')}${bl('0,10 €', 'preu')}${op('=')}${bl('13,80 €', '', 'r')}</div>`},
      {k: 'p2', t: "Terme d'energia", v: 39.60, c: '#c96a00', l: '#fde8cf', d: "Es paga pels <b>kWh consumits</b>. És la part que canvia més d'un mes a l'altre i el preu depèn de l'hora.", s: comptador('250', 'kWh'), o: `<div class="ops">${bl('70', 'kWh punta', 'pu')}${op('×')}${bl('0,24 €', '', 'pu')}${op('=')}${bl('16,80 €', '', 'pu')}</div><div class="ops">${bl('80', 'kWh pla', 'pl')}${op('×')}${bl('0,16 €', '', 'pl')}${op('=')}${bl('12,80 €', '', 'pl')}</div><div class="ops">${bl('100', 'kWh vall', 'va')}${op('×')}${bl('0,10 €', '', 'va')}${op('=')}${bl('10,00 €', '', 'va')}</div>`},
      {k: 'p3', t: 'Impost elèctric', v: 2.73, c: '#6a4fa0', l: '#e7e0f3', d: 'És un impost de l\'Estat: <b>5,11 €</b> de cada 100 € de potència i energia.', s: cent(5.11, '#6a4fa0'), o: `<div class="ops">${bl('53,40 €', 'potència + energia')}${op('×')}${bl('5,11 %', '')}${op('=')}${bl('2,73 €', '', 'r')}</div>`},
      {k: 'p4', t: 'Lloguer del comptador', v: .81, c: '#38761d', l: '#dfeeda', d: "L'aparell que mesura el consum sol ser de l'<b>empresa distribuïdora</b>, i se'n paga el lloguer cada dia.", s: comptador('250', 'kWh'), o: `<div class="ops">${bl('30', 'dies')}${op('×')}${bl('0,027 €', 'preu')}${op('=')}${bl('0,81 €', '', 'r')}</div>`},
      {k: 'p5', t: 'IVA', v: 11.96, c: '#b3261e', l: '#f8dcda', d: "S'afegeix al final, damunt de tot: <b>21 €</b> de cada 100 €.", s: cent(21, '#b3261e'), o: `<div class="ops">${bl('56,94 €', "suma d'1 a 4")}${op('×')}${bl('21 %', '')}${op('=')}${bl('11,96 €', '', 'r')}</div>`}
    ];
    const lin = (i, extra) => `<button type="button" data-p="${i}" style="--c:${P[i].c};--l:${P[i].l}"><em>${i + 1}</em><span>${P[i].t}${extra ? `<small>${extra}</small>` : ''}</span><b>${eu(P[i].v)}</b></button>`;
    $('.fp1').innerHTML = `<div class="ff"><div class="ffc"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#ffd966"/><path d="M22 6L10 23h8l-2 12 13-18h-8z" fill="#7a0000"/></svg><div><b>Llum de Mestral</b><small>Factura d'exemple, inventada per a classe</small></div></div>
      <div class="ffd"><p><b>Família Exemple</b><br>Carrer de l'Escola, 4<br>Del 3 d'octubre al 1 de novembre</p><p class="fft">Total a pagar<b>${eu(TOT)}</b></p></div>
      <div class="ffb" aria-hidden="true">${P.map((p, i) => `<i data-p="${i}" style="flex:${p.v};background:${p.c}">${p.v > 5 ? i + 1 : ''}</i>`).join('')}</div>
      <p class="ffh">Detall de la factura</p>${lin(0, '4,6 kW contractats, 30 dies')}${lin(1, '250 kWh consumits')}${lin(2, '5,11 %')}${lin(3, '30 dies')}<p class="ffs"><span>Base imposable</span><b>56,94 €</b></p>${lin(4, '21 %')}<p class="ffs t"><span>Total</span><b>${eu(TOT)}</b></p></div>`;
    let a = 0;
    function posa(i) {
      a = (i + 5) % 5; const p = P[a], pc = p.v / TOT * 100;
      L.querySelectorAll('.fp1 [data-p]').forEach(e => { const s = +e.dataset.p === a; e.classList.toggle('ac', s); if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', s); });
      const o = $('.fp2'); o.style.setProperty('--c', p.c); o.style.setProperty('--l', p.l);
      o.innerHTML = `<div class="pc"><em>${a + 1}</em><b>${p.t}</b></div><div class="pm"><div class="pi">${p.s}</div><p>${p.d}</p></div><div class="po">${p.o}</div><p class="pq">De cada 100 € de la factura, <b>${n(Math.round(pc))} €</b> són d'aquesta part.</p><div class="pn"><button type="button" data-d="-1">Anterior</button><span>${a + 1} de 5</span><button type="button" data-d="1">Següent</button></div>`;
      o.classList.remove('nou'); void o.offsetWidth; o.classList.add('nou');
    }
    L.addEventListener('click', e => { const b = e.target.closest('.fp1 [data-p]'), d = e.target.closest('[data-d]'); if (b) posa(+b.dataset.p); if (d) { const k = d.dataset.d; posa(a + +k); L.querySelector(`[data-d="${k}"]`).focus({preventScroll: true}); } });
    posa(0);
  }

  /* ============ 3.2. El preu del kWh al llarg del dia ============ */
  const H = document.querySelector('#labHOR');
  if (H) {
    const $ = s => H.querySelector(s), PR = {va: .10, pl: .16, pu: .24}, NO = {va: 'Vall', pl: 'Pla', pu: 'Punta'}, CO = {va: ['#8fd07a', '#4f9a3a'], pl: ['#ffe08a', '#d9a514'], pu: ['#f59a8e', '#c4301f']};
    const fr = (h, cs) => cs || h < 8 ? 'va' : (h >= 10 && h < 14) || (h >= 18 && h < 22) ? 'pu' : 'pl';
    const X = h => 40 + h * 35, B = 330, alt = p => p * 780;
    let h = 19, cs = false;
    const est = [[70, 40], [120, 84], [172, 30], [226, 66], [292, 36], [836, 60], [790, 28], [862, 104], [742, 58], [54, 112]];
    /* cel: color segons l'hora */
    const cel = x => { const K = [[0, 14, 22, 58], [5.5, 22, 34, 82], [7.5, 246, 170, 120], [9.5, 126, 196, 240], [16, 110, 186, 238], [18.5, 240, 150, 96], [20.5, 34, 40, 92], [24, 14, 22, 58]]; let i = K.findIndex(k => k[0] >= x); if (i < 1) i = 1; const [A, C] = [K[i - 1], K[i]], t = (x - A[0]) / (C[0] - A[0]); return [1, 2, 3].map(j => Math.round(A[j] + (C[j] - A[j]) * t)); };
    function pinta() {
      const k = fr(h, cs), c1 = cel(h + .5), nit = h < 7 || h >= 20, hx = X(h) + 17.5, asc = h >= 7 && h < 20 ? (h + .5 - 7) / 13 : ((h + .5 + (h < 7 ? 24 : 0)) - 20) / 11, ax = 60 + asc * 800, ay = 118 - Math.sin(asc * Math.PI) * 78;
      let s = `<defs><linearGradient id="hoC" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgb(${c1.map(v => Math.round(v * .72))})"/><stop offset="1" stop-color="rgb(${c1.map(v => Math.min(255, Math.round(v * 1.08 + 26)))})"/></linearGradient>${Object.entries(CO).map(([q, [a, b]]) => `<linearGradient id="ho${q}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}<radialGradient id="hoS"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffd24d" stop-opacity="0"/></radialGradient></defs><rect width="920" height="${B + 2}" fill="url(#hoC)"/>`;
      if (nit) s += est.map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${1.2 + i % 3 * .6}" fill="#fff" opacity=".85"/>`).join('');
      s += nit ? `<path d="M${f(ax + 14)} ${f(ay - 20)}a24 24 0 1 0 14 36a20 20 0 0 1 -14 -36z" fill="#f7f2d2"/>` : `<circle cx="${f(ax)}" cy="${f(ay)}" r="58" fill="url(#hoS)"/><circle cx="${f(ax)}" cy="${f(ay)}" r="21" fill="#fff3b0"/>`;
      /* cases de fons amb els llums encesos al vespre i al matí */
      const llum = h >= 18 && h < 24 || h >= 6 && h < 8; s += [[52, 78, 58], [150, 64, 78], [236, 92, 52], [350, 70, 88], [446, 84, 60], [552, 66, 82], [640, 94, 54], [756, 68, 74], [836, 70, 56]].map(([a, w, t]) => `<path d="M${a} ${B}V${B - t}L${a + w / 2} ${B - t - 24}L${a + w} ${B - t}V${B}Z" fill="${nit ? '#1b2444' : '#8fa3b3'}" opacity=".6"/>${[.2, .6].map(q => `<rect x="${f(a + w * q)}" y="${B - t + 10}" width="${f(w * .2)}" height="15" fill="${llum ? '#ffe27a' : nit ? '#0f1630' : '#c8d6e0'}" opacity=".9"/>`).join('')}`).join('');
      for (let i = 0; i < 24; i++) { const q = fr(i, cs), t = alt(PR[q]), se = i === h; s += `<g data-h="${i}" style="cursor:pointer"><rect x="${X(i)}" y="0" width="35" height="${B}" fill="transparent"/><rect x="${X(i) + 1.5}" y="${f(B - t)}" width="32" height="${f(t)}" fill="url(#ho${q})" stroke="${se ? '#000' : CO[q][1]}" stroke-width="${se ? 3.5 : 1}" opacity="${se ? 1 : .88}"/></g>`; }
      const gr = cs ? [[0, 24]] : [[0, 8], [8, 10], [10, 14], [14, 18], [18, 22], [22, 24]];
      s += gr.map(([a, b]) => { const q = fr(a, cs); return `<text x="${(X(a) + X(b)) / 2}" y="${B - 14}" text-anchor="middle" font-size="${b - a < 3 ? 17 : 21}" font-weight="700" fill="#000" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round" pointer-events="none">${NO[q]}</text>`; }).join('');
      const ty = B - alt(PR[k]) - 14, tx = Math.max(64, Math.min(856, hx)); s += `<g pointer-events="none"><path d="M${f(hx - 8)} ${f(ty - 1)}h16l-8 10z" fill="#1a1a1a"/><rect x="${f(tx - 58)}" y="${f(ty - 38)}" width="116" height="38" rx="5" fill="#1a1a1a"/><text x="${f(tx)}" y="${f(ty - 12)}" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">${eu(PR[k])}</text></g>`;
      s += `<rect y="${B}" width="920" height="34" fill="#fff"/><path d="M0 ${B}H920" stroke="#000" stroke-width="3"/>` + [0, 8, 10, 14, 18, 22, 24].map(q => `<path d="M${X(q)} ${B}v7" stroke="#000" stroke-width="2"/><text x="${X(q)}" y="${B + 26}" text-anchor="middle" font-size="18" fill="#1a1a1a">${q} h</text>`).join('');
      $('.hos').innerHTML = s;
      $('.hoh').textContent = `${h} h - ${h + 1} h`; $('input').value = h;
      H.querySelectorAll('[data-cs]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.cs === '1') === cs));
      const o = $('.hor'); o.className = 'hor ' + k; o.innerHTML = `<b>${NO[k]}</b><p>Una rentada gasta <b>1 kWh</b>. A aquesta hora costa <b>${eu(PR[k])}</b>${k === 'va' ? ', el preu més baix del dia.' : `, i a la vall costaria <b>${eu(PR.va)}</b>.`}</p>`;
    }
    H.addEventListener('input', e => { if (e.target.type === 'range') { h = +e.target.value; pinta(); } });
    H.addEventListener('click', e => { const c = e.target.closest('[data-cs]'), g = e.target.closest('[data-h]'); if (c) { cs = c.dataset.cs === '1'; pinta(); } if (g) { h = +g.dataset.h; pinta(); } });
    pinta();
  }
})();
