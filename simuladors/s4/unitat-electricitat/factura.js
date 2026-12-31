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
    const suma = `<svg viewBox="0 0 150 122" aria-hidden="true">${G}<path d="M30 4H120V112l-9-6-9 6-9-6-9 6-9-6-9 6-9-6-9 6-9-6-9 6z" fill="#fff" stroke="#5e6a73" stroke-width="2"/>${[[13.8, '#2f75b5'], [39.6, '#c96a00'], [2.73, '#6a4fa0'], [.81, '#38761d'], [11.96, '#b3261e']].reduce(([s, y], [v, c]) => [s + `<rect x="42" y="${f(y)}" width="66" height="${f(v * 1.28)}" fill="${c}"/>`, y + v * 1.28], ['', 12])[0]}</svg>`;
    const P = [
      {t: 'Dades del contracte', c: '#434343', l: '#ececec', d: 'Aquí hi ha els <b>dies</b> que es cobren i la <b>potència contractada</b>. No es calculen: surten del contracte amb la companyia.', s: palanca, o: `<div class="ops">${bl('4,6 kW', 'potència contractada')}${bl('30 dies', 'període de la factura')}</div>`},
      {t: 'Lectures del comptador', c: '#00707d', l: '#d5eef1', d: "El comptador no torna mai a zero. Per saber el <b>consum</b>, s'ha de restar la lectura anterior de l'actual.", s: comptador('8482', 'kWh a la punta'), o: [['pu', 'punta', 8482, 8412], ['pl', 'pla', 6310, 6230], ['va', 'vall', 9805, 9705]].map(([k, t, x, y]) => `<div class="ops">${bl(x, 'actual', k)}${op('−')}${bl(y, 'anterior', k)}${op('=')}${bl(x - y + ' kWh', t, k)}</div>`).join('')},
      {k: 'p1', t: 'Terme de potència', v: 13.80, c: '#2f75b5', l: '#dbe9f6', d: "Es paga per tenir <b>4,6 kW</b> a punt cada dia, encara que no s'encengui res.", s: palanca, o: `<div class="ops">${bl('4,6', 'kW')}${op('×')}${bl('30', 'dies')}${op('×')}${bl('0,10 €', 'preu')}${op('=')}${bl('13,80 €', '', 'r')}</div>`},
      {k: 'p2', t: "Terme d'energia", v: 39.60, c: '#c96a00', l: '#fde8cf', d: "Es paga pels <b>kWh consumits</b>. És la part que canvia més d'un mes a l'altre i el preu depèn de l'hora.", s: comptador('250', 'kWh'), o: `<div class="ops">${bl('70', 'kWh punta', 'pu')}${op('×')}${bl('0,24 €', '', 'pu')}${op('=')}${bl('16,80 €', '', 'pu')}</div><div class="ops">${bl('80', 'kWh pla', 'pl')}${op('×')}${bl('0,16 €', '', 'pl')}${op('=')}${bl('12,80 €', '', 'pl')}</div><div class="ops">${bl('100', 'kWh vall', 'va')}${op('×')}${bl('0,10 €', '', 'va')}${op('=')}${bl('10,00 €', '', 'va')}</div>`},
      {k: 'p3', t: 'Impost elèctric', v: 2.73, c: '#6a4fa0', l: '#e7e0f3', d: 'És un impost de l\'Estat: <b>5,11 €</b> de cada 100 € de potència i energia.', s: cent(5.11, '#6a4fa0'), o: `<div class="ops">${bl('53,40 €', 'potència + energia')}${op('×')}${bl('5,11 %', '')}${op('=')}${bl('2,73 €', '', 'r')}</div>`},
      {k: 'p4', t: 'Lloguer del comptador', v: .81, c: '#38761d', l: '#dfeeda', d: "L'aparell que mesura el consum sol ser de l'<b>empresa distribuïdora</b>, i se'n paga el lloguer cada dia.", s: comptador('250', 'kWh'), o: `<div class="ops">${bl('30', 'dies')}${op('×')}${bl('0,027 €', 'preu')}${op('=')}${bl('0,81 €', '', 'r')}</div>`},
      {k: 'p5', t: 'IVA', v: 11.96, c: '#b3261e', l: '#f8dcda', d: "S'afegeix al final, damunt de tot: <b>21 €</b> de cada 100 €.", s: cent(21, '#b3261e'), o: `<div class="ops pet">${bl('13,80', 'potència')}${op('+')}${bl('39,60', 'energia')}${op('+')}${bl('2,73', 'impost')}${op('+')}${bl('0,81', 'comptador')}${op('=')}${bl('56,94 €', 'base')}</div><div class="ops">${bl('56,94 €', 'base imposable')}${op('×')}${bl('21 %', '')}${op('=')}${bl('11,96 €', '', 'r')}</div>`},
      {t: 'Total a pagar', c: '#990000', l: '#f4cccc', d: "És la suma de la <b>base imposable</b> i l'<b>IVA</b>. Aquest import també surt a dalt de la factura.", s: suma, o: `<div class="ops">${bl('56,94 €', 'base imposable')}${op('+')}${bl('11,96 €', 'IVA')}${op('=')}${bl('68,90 €', '', 'r')}</div>`}
    ];
    const N = P.length, bar = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1].reduce(([s, x], w, k) => [s + (k % 2 ? '' : `<rect x="${x}" width="${w}" height="26"/>`), x + w], ['', 0])[0];
    const z = (i, x, c = '') => `<button type="button" class="fz ${c}" data-p="${i}" style="--c:${P[i].c};--l:${P[i].l}" aria-label="${i + 1}. ${P[i].t}"><em>${i + 1}</em>${x}</button>`;
    const li = (t, d, v) => `<span class="fl"><span>${t}</span><span>${d}</span><b>${v}</b></span>`;
    const lec = (t, x, y) => `<span class="lc"><span>${t}</span><span>${y}</span><span>${x}</span><b>${x - y} kWh</b></span>`;
    const his = [231, 244, 262, 238, 214, 196, 189, 247, 271, 222, 208, 250], mes = 'DGFMAMJJASON';
    $('.fp1').innerHTML = `<div class="fulf">
      <div class="fuc"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#ffd966"/><path d="M22 6L10 23h8l-2 12 13-18h-8z" fill="#7a0000"/></svg><div><b>Llum de Mestral</b><small>Comercialitzadora d'energia</small></div><p>FACTURA D'ELECTRICITAT<br>Núm. 2026-11-00482<br>Data: 4 de novembre de 2026</p></div>
      <div class="fua"><p class="fut">Import de la factura<b>${eu(TOT)}</b><small>Es cobrarà el 12 de novembre de 2026</small></p><p class="fud"><b>Família Exemple</b><br>Carrer de l'Escola, 4, 2n B<br>07000 Vila Exemple<br>Illes Balears</p></div>
      ${z(0, '<h6>Dades del contracte</h6><span class="fuk"><span>Període<b>Del 3 d\'octubre a l\'1 de novembre (30 dies)</b></span><span>Potència contractada<b>4,6 kW</b></span><span>Tarifa<b>2.0TD</b></span></span>')}
      ${z(1, `<h6>Lectures del comptador</h6><span class="lc cp"><span>Franja</span><span>Anterior</span><span>Actual</span><b>Consum</b></span>${lec('Punta', 8482, 8412)}${lec('Pla', 6310, 6230)}${lec('Vall', 9805, 9705)}<span class="lc tt"><span>Consum total</span><b>250 kWh</b></span>`)}
      <p class="fuh">Detall de la factura</p>
      ${z(2, li('Terme de potència', '4,6 kW × 30 dies × 0,10 €', '13,80 €'))}
      ${z(3, li("Terme d'energia, punta", '70 kWh × 0,24 €', '16,80 €') + li("Terme d'energia, pla", '80 kWh × 0,16 €', '12,80 €') + li("Terme d'energia, vall", '100 kWh × 0,10 €', '10,00 €'))}
      ${z(4, li('Impost elèctric', '5,11 % de 53,40 €', '2,73 €'))}
      ${z(5, li('Lloguer del comptador', '30 dies × 0,027 €', '0,81 €'))}
      <p class="fub"><span>Base imposable</span><b>56,94 €</b></p>
      ${z(6, li('IVA', '21 % de 56,94 €', '11,96 €'))}
      ${z(7, '<span class="fl"><span>TOTAL A PAGAR</span><span></span><b>68,90 €</b></span>', 'ft')}
      <div class="fup"><div><h6>Consum dels darrers 12 mesos, en kWh</h6><div class="fuhi" aria-hidden="true">${his.map((v, i) => `<span><i style="height:${f(v / 271 * 34)}px"></i>${mes[i]}</span>`).join('')}</div></div><div class="fucb"><svg viewBox="0 0 66 26" preserveAspectRatio="none" aria-hidden="true">${bar}</svg><small>Factura inventada per a classe</small></div></div></div>`;
    let a = 0; const ample = matchMedia('(min-width: 701px)');
    /* el requadre es posa a l'altura de la zona triada, unit amb una línia */
    function lloc() {
      const o = $('.fp2'), b = $('.fz.ac'), q = $('.fpar'), u = $('.funi'); if (!ample.matches || !q.offsetHeight) { o.style.marginTop = ''; return; }
      const R = q.getBoundingClientRect(), B = b.getBoundingClientRect(), y = B.top - R.top + B.height / 2; o.style.marginTop = Math.max(0, Math.min(q.offsetHeight - o.offsetHeight, y - o.offsetHeight / 2)) + 'px';
      u.style.top = y - 2 + 'px'; u.style.left = B.right - R.left + 'px'; u.style.width = o.getBoundingClientRect().left - B.right + 'px'; u.style.background = P[a].c;
    }
    function posa(i) {
      a = (i + N) % N; const p = P[a];
      L.querySelectorAll('.fz').forEach(e => { const s = +e.dataset.p === a; e.classList.toggle('ac', s); e.setAttribute('aria-pressed', s); });
      const o = $('.fp2'); o.style.setProperty('--c', p.c); o.style.setProperty('--l', p.l);
      o.innerHTML = `<div class="pc"><em>${a + 1}</em><b>${p.t}</b></div><div class="pm"><div class="pi">${p.s}</div><p>${p.d}</p></div><div class="po"><h6>${a ? "Com es calcula?" : "D'on surt?"}</h6>${p.o}</div>${p.v ? `<p class="pq">De cada 100 € de la factura, <b>${n(Math.round(p.v / TOT * 100))} €</b> són d'aquesta part.</p>` : ''}<div class="pn"><button type="button" data-d="-1">Anterior</button><span>${a + 1} de ${N}</span><button type="button" data-d="1">Següent</button></div>`;
      lloc(); o.classList.remove('nou'); void o.offsetWidth; o.classList.add('nou');
    }
    L.addEventListener('click', e => { const b = e.target.closest('.fz'), d = e.target.closest('[data-d]'); if (b) { posa(+b.dataset.p); if (!ample.matches) $('.fp2').scrollIntoView({block: 'center', behavior: quiet ? 'auto' : 'smooth'}); } if (d) { const k = d.dataset.d; posa(a + +k); L.querySelector(`[data-d="${k}"]`).focus({preventScroll: true}); } });
    posa(2); new ResizeObserver(lloc).observe($('.fp1'));
  }

  /* ============ 3.2. El preu del kWh al llarg del dia ============ */
  const H = document.querySelector('#labHOR');
  if (H) {
    const $ = s => H.querySelector(s), PR = {va: .10, pl: .16, pu: .24}, NO = {va: 'Vall', pl: 'Pla', pu: 'Punta'}, CO = {va: '#4f9a3a', pl: '#f1c232', pu: '#cc0000'}, TI = {va: '#fff', pl: '#1a1a1a', pu: '#fff'};
    const fr = (x, cs) => cs || x < 8 ? 'va' : (x >= 10 && x < 14) || (x >= 18 && x < 22) ? 'pu' : 'pl';
    const C = 230, pt = (r, x) => { const a = (x / 24 * 360 - 90) * Math.PI / 180; return [f(C + r * Math.cos(a)), f(C + r * Math.sin(a))]; };
    const arc = (r1, r2, a, b) => { const g = b - a > 12 ? 1 : 0; return b - a >= 24 ? `M${C} ${C - r2}A${r2} ${r2} 0 1 1 ${C - .01} ${C - r2}ZM${C} ${C - r1}A${r1} ${r1} 0 1 0 ${C + .01} ${C - r1}Z` : `M${pt(r2, a)}A${r2} ${r2} 0 ${g} 1 ${pt(r2, b)}L${pt(r1, b)}A${r1} ${r1} 0 ${g} 0 ${pt(r1, a)}Z`; };
    let h = 19, cs = false, agafat = false;
    const sol = (x, y) => [...Array(8).keys()].map(i => `<path d="M${x} ${y - 15}v-6" transform="rotate(${i * 45} ${x} ${y})" stroke="#e69500" stroke-width="3" stroke-linecap="round"/>`).join('') + `<circle cx="${x}" cy="${y}" r="10" fill="#ffc933" stroke="#e69500" stroke-width="2"/>`;
    const lluna = (x, y) => `<path d="M${x + 5} ${y - 13}a14 14 0 1 0 8 20a11.500 11.500 0 0 1 -8 -20z" fill="#f7efc4" stroke="#c9b75c" stroke-width="1.500"/>`;
    function pinta() {
      const k = fr(h, cs), gr = cs ? [[0, 24]] : [[0, 8], [8, 10], [10, 14], [14, 18], [18, 22], [22, 24]], ara = gr.find(([a, b]) => h >= a && h < b), g = (h + .5) * 15;
      let s = `<defs><linearGradient id="hrM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfd"/><stop offset=".5" stop-color="#aeb7be"/><stop offset="1" stop-color="#5f6a72"/></linearGradient><radialGradient id="hrE"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#edf1f4"/></radialGradient><path id="hrT" d="M${pt(155, 18)}A155 155 0 0 1 ${pt(155, 17.999)}"/></defs><circle cx="${C + 4}" cy="${C + 6}" r="222" fill="#000" opacity=".16"/><circle cx="${C}" cy="${C}" r="222" fill="url(#hrM)"/><circle cx="${C}" cy="${C}" r="212" fill="#fff" stroke="#8b969e"/>`;
      s += gr.map(([a, b]) => { const q = fr(a, cs), viu = a === ara[0]; return `<path d="${arc(108, 178, a, b)}" fill="${CO[q]}" fill-rule="evenodd" stroke="#fff" stroke-width="3" opacity="${viu ? 1 : .5}"/>`; }).join('');
      for (let i = 0; i < 24; i++) { const [x1, y1] = pt(182, i), [x2, y2] = pt(i % 2 ? 187 : 191, i), [x, y] = pt(201, i); s += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#434343" stroke-width="${i % 2 ? 1.5 : 2.5}"/>` + (i % 2 ? '' : `<text x="${x}" y="${+y + 5.5}" text-anchor="middle" font-size="16" font-weight="700" fill="#1a1a1a">${i}</text>`); }
      s += gr.map(([a, b]) => { const q = fr(a, cs), [x, y] = pt(143, cs ? 12 : (a + b) / 2); return `<text x="${x}" y="${+y + 6}" text-anchor="middle" font-size="${b - a < 3 ? 15 : 20}" font-weight="700" fill="${TI[q]}" pointer-events="none">${NO[q]}</text>`; }).join('');
      s += `<g style="transform:rotate(${g}deg);transform-origin:${C}px ${C}px" pointer-events="none"><path d="M${C - 7} ${C - 80}L${C} ${C - 194}L${C + 7} ${C - 80}Z" fill="#1a1a1a" stroke="#fff" stroke-width="2"/></g><circle cx="${C + 2}" cy="${C + 4}" r="96" fill="#000" opacity=".18"/><circle cx="${C}" cy="${C}" r="96" fill="url(#hrE)" stroke="#8b969e" stroke-width="2"/>` + (h >= 7 && h < 20 ? sol(C, C - 58) : lluna(C, C - 58)) + `<text x="${C}" y="${C + 2}" text-anchor="middle" font-size="25" fill="#1a1a1a">${h} h a ${h + 1} h</text><text x="${C}" y="${C + 40}" text-anchor="middle" font-size="35" font-weight="700" fill="#1a1a1a">${eu(PR[k])}</text><text x="${C}" y="${C + 62}" text-anchor="middle" font-size="15" fill="#434343">cada kWh</text>`;
      $('.hos').innerHTML = s; $('input').value = h; $('.hoh').textContent = `${h} h`;
      H.querySelectorAll('[data-cs]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.cs === '1') === cs));
      const VE = {va: 2.6, pl: 2.6, pu: 2.6}[k];
      $('.hor').innerHTML = `<div class="hrc"><svg viewBox="0 0 150 176" aria-hidden="true"><ellipse cx="75" cy="170" rx="66" ry="6" fill="#000" opacity=".16"/><rect x="12" y="6" width="126" height="162" rx="7" fill="url(#hrM)"/><rect x="15" y="8" width="120" height="157" rx="6" fill="#fbfcfd"/><path d="M15 42H135" stroke="#aeb7be" stroke-width="1.500"/><rect x="24" y="16" width="34" height="17" rx="3" fill="#e3e8ec" stroke="#aeb7be"/><circle cx="76" cy="25" r="9" fill="url(#hrM)" stroke="#6c757c"/><path d="M76 25v-7" stroke="#434343" stroke-width="2"/><rect x="94" y="16" width="32" height="17" rx="3" fill="#1a1a1a"/><circle cx="110" cy="24.500" r="4" fill="${CO[k]}"/><circle cx="75" cy="104" r="48" fill="url(#hrM)" stroke="#6c757c"/><circle cx="75" cy="104" r="38" fill="#27455e"/><g class="hrg" style="animation-duration:${VE}s"><path d="M45 112q12-22 28-9t30-6q4 16-10 28t-32 7q-13-6-16-20z" fill="#cc0000"/><path d="M52 122q14-10 24-2t24-10q-3 18-20 25-18 3-28-13z" fill="#fff2cc"/><path d="M63 92q10-9 21 1l-6 15-14-3z" fill="#2f75b5"/></g><path d="M39 112q18-8 36 0t36 0a38 38 0 0 1-72 0z" fill="#8fd0f0" opacity=".45"/><path d="M50 84q9-15 25-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg><div class="hrp" style="background:${CO[k]};color:${TI[k]}"><span>Franja</span><b>${NO[k]}</b></div><p>Una rentada gasta <b>1 kWh</b>. Ara costa <b>${eu(PR[k])}</b>.</p></div>`
        + `<div class="hrb"><h5>Quant val la mateixa rentada?</h5>${['va', 'pl', 'pu'].map(q => `<div class="${q === k ? 'ac' : ''}${cs && q !== 'va' ? ' no' : ''}"><span>${NO[q]}</span><p><i style="width:${f(PR[q] / PR.pu * 100)}%;background:${CO[q]};color:${TI[q]}">${eu(PR[q])}</i></p></div>`).join('')}</div>`
        + `<p class="hra">${cs ? 'El cap de setmana i els festius, <b>tot el dia és vall</b>.' : `Amb 4 rentades cada setmana, en un any es paguen <b>${eu(PR.pu * 208)}</b> a la punta i només <b>${eu(PR.va * 208)}</b> a la vall.`}</p>`;
    }
    const de = e => { const r = $('.hos').getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; const n = Math.floor(((Math.atan2(y, x) * 180 / Math.PI + 450) % 360) / 15) % 24; if (n !== h) { h = n; pinta(); } };
    $('.hos').addEventListener('pointerdown', e => { agafat = true; $('.hos').setPointerCapture(e.pointerId); de(e); });
    $('.hos').addEventListener('pointermove', e => { if (agafat) de(e); });
    ['pointerup', 'pointercancel'].forEach(t => $('.hos').addEventListener(t, () => { agafat = false; }));
    H.addEventListener('input', e => { if (e.target.type === 'range') { h = +e.target.value; pinta(); } });
    H.addEventListener('click', e => { const c = e.target.closest('[data-cs]'); if (c) { cs = c.dataset.cs === '1'; pinta(); } });
    pinta();
  }
})();
