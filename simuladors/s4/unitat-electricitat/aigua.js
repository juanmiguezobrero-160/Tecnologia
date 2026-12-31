/* UdP 2: simuladors que comparen l'aigua amb l'electricitat.
   Tensió (#labAV), intensitat (#labQT) i resistència (#labRE), i els dibuixos dels tres factors (svg[data-fac]). */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const n = (x, d = 1) => x.toLocaleString('ca-ES', {maximumFractionDigits: d}), f = x => x.toFixed(1);
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.fs || 15}" font-weight="${o.fw || 700}" fill="${o.c || '#1a1a1a'}" font-family="Inter,Helvetica,Arial,sans-serif" stroke="${o.h || '#fff'}" stroke-width="${o.sw ?? 4}" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
  const gr = (id, v, st, r) => `<${r ? 'radial' : 'linear'}Gradient id="${id}" ${r ? r : v ? 'x1="0" y1="0" x2="0" y2="1"' : ''}>${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</${r ? 'radial' : 'linear'}Gradient>`;
  const bola = 'cx=".35" cy=".3" r=".75"';
  const defs = p => '<defs>' + gr(p + 'mur', 1, [[0, '#f7fafc'], [1, '#dde5ec']]) + gr(p + 'fus', 1, [[0, '#d9ab79'], [.25, '#c08d58'], [1, '#8f6234']])
    + gr(p + 'aig', 1, [[0, '#8fd3f7'], [.35, '#46a3e0'], [1, '#17619f']]) + gr(p + 'mv', 1, [[0, '#7d8790'], [.25, '#f6f8f9'], [.6, '#a3adb5'], [1, '#535c64']]) + gr(p + 'mh', 0, [[0, '#7d8790'], [.3, '#f6f8f9'], [.65, '#a3adb5'], [1, '#535c64']])
    + gr(p + 'cou', 1, [[0, '#b0602a'], [.22, '#f7c79b'], [.5, '#d98643'], [1, '#7c3d14']]) + gr(p + 'alu', 1, [[0, '#8e979f'], [.22, '#fbfcfd'], [.5, '#c7ced4'], [1, '#6e777f']]) + gr(p + 'fer', 1, [[0, '#4b4f55'], [.22, '#c2c6cb'], [.5, '#7d8289'], [1, '#33363b']]) + gr(p + 'nic', 1, [[0, '#5b5646'], [.22, '#d6cfb6'], [.5, '#9b937a'], [1, '#403c30']])
    + gr(p + 'e', 0, [[0, '#cfe2ff'], [.4, '#3f7fe0'], [1, '#0f2f6b']], bola) + gr(p + 'ped', 0, [[0, '#d9d2c7'], [.5, '#9b9184'], [1, '#5a5248']], bola) + gr(p + 'ato', 0, [[0, '#fff', .75], [.5, '#ffd9b5', .45], [1, '#5a2c0c', .4]], bola)
    + gr(p + 'gl', 0, [[0, '#fffbe6', 1], [.25, '#ffe27a', .85], [1, '#ffd24d', 0]], 'cx=".5" cy=".5" r=".5"') + gr(p + 'vid', 0, [[0, '#fff', .85], [.35, '#eaf4fb', .25], [1, '#9fb4c4', .55]], bola)
    + gr(p + 'pil', 0, [[0, '#8a3b06'], [.22, '#ffb866'], [.5, '#e8791c'], [1, '#7a3204']]) + gr(p + 'neg', 0, [[0, '#0d0d0d'], [.22, '#8a8a8a'], [.5, '#2b2b2b'], [1, '#000']]) + gr(p + 'gro', 1, [[0, '#ffe27a'], [.5, '#f0b400'], [1, '#9a6c00']]) + '</defs>';
  const base = p => `<rect width="440" height="322" fill="url(#${p}mur)"/>`;
  /* cada svg té els degradats fixos i una capa que es torna a dibuixar */
  const capa = (sel, p) => { const s = $(sel); s.innerHTML = defs(p) + '<g></g>'; const g = s.lastChild; return h => { g.innerHTML = h; }; };
  const flux = (d, w, x) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${f(w * .3)}" stroke-linecap="round" stroke-dasharray=".1 27" stroke-dashoffset="${f(-x)}"/><path d="${d}" fill="none" stroke="#e3f5ff" stroke-opacity=".7" stroke-width="${f(w * .18)}" stroke-linecap="round" stroke-dasharray=".1 16.5" stroke-dashoffset="${f(-x * 1.1 - 7)}" transform="translate(${f(w * .16)} ${f(w * .18)})"/>`;
  const tub = (d, w) => [['#46535e', w + 6], ['#d6e6f0', w + 3], ['#2f86c8', w - 1], ['#58b2ea', w * .62]].map(([c, k]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(k)}" stroke-linejoin="round"/>`).join('') + `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="${f(Math.max(1.5, w * .13))}" stroke-linejoin="round" transform="translate(${f(-w * .26)} ${f(-w * .26)})"/>`;
  const fila = (p, x, y, w, h, v) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#${p}${v ? 'mv' : 'mh'})" stroke="#3e474f" stroke-width="1.5"/>`;
  const ona = (x0, x1, y, a, t) => { let d = ''; for (let i = 0; i <= 14; i++) { const x = x0 + (x1 - x0) * i / 14; d += `${i ? 'L' : 'M'}${f(x)} ${f(y + a * Math.sin(i * .95 + t * 5) + a * .5 * Math.sin(i * 1.9 - t * 7))}`; } return d; };
  function dip(p, x0, x1, y, bas, a, t) {
    const o = ona(x0, x1, y, a, t);
    return `<path d="${o}V${bas}H${x0}Z" fill="url(#${p}aig)"/><path d="${o}" fill="none" stroke="#e2f6ff" stroke-width="2.5"/><path d="M${x0} ${y - 26}V${bas}H${x1}V${y - 26}" fill="none" stroke="#50606d" stroke-width="6" stroke-linejoin="round"/><path d="M${x0} ${y - 26}V${bas}H${x1}V${y - 26}" fill="none" stroke="#dbe8f1" stroke-width="2.500" stroke-linejoin="round"/><rect x="${x0 + 9}" y="${y - 20}" width="7" height="${bas - y + 12}" rx="3.5" fill="#fff" opacity=".45"/><rect x="${x1 - 14}" y="${y - 20}" width="3" height="${bas - y + 12}" rx="1.500" fill="#fff" opacity=".4"/>`;
  }
  /* portapiles amb els cables soldats a cada extrem; centre a x = 82, entre y = 82 i y = 212 */
  const pila = (p, V) => `<ellipse cx="90" cy="222" rx="40" ry="6" fill="#000" opacity=".16"/><rect x="42" y="78" width="80" height="138" rx="7" fill="#23272b" stroke="#000" stroke-width="1.5"/><rect x="48" y="84" width="68" height="126" rx="4" fill="#3a4046"/><rect x="42" y="78" width="80" height="4" rx="2" fill="#fff" opacity=".25"/><rect x="68" y="72" width="28" height="13" rx="2" fill="url(#${p}mh)" stroke="#4d565e"/><rect x="68" y="209" width="28" height="13" rx="2" fill="url(#${p}mh)" stroke="#4d565e"/><path d="M72 208l20 -4l-20 -4l20 -4l-20 -4" fill="none" stroke="#c9d1d7" stroke-width="2.500"/>` + (V ? `<rect x="72" y="86" width="20" height="13" rx="3" fill="url(#${p}mh)" stroke="#4d565e"/><rect x="51" y="96" width="62" height="106" rx="7" fill="url(#${p}pil)" stroke="#4a1e02" stroke-width="1.5"/><path d="M51 128V103Q51 96 58 96H106Q113 96 113 103V128Z" fill="url(#${p}neg)"/><path d="M82 105v14M75 112h14M75 192h14" stroke="#ffe27a" stroke-width="4"/>` + T(82, 165, n(V) + ' V', {fs: 20, c: '#fff', h: '#6b2a00', sw: 5}) : T(82, 140, 'Sense', {fs: 15, c: '#fff', h: '#23272b'}) + T(82, 159, 'pila', {fs: 15, c: '#fff', h: '#23272b'}));
  const cable = (d, c, b) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="22" stroke-linejoin="round" transform="translate(3 5)"/><path d="${d}" fill="none" stroke="${b}" stroke-width="22" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="19" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#8a4717" stroke-width="13" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e6a66d" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#ffe0c2" stroke-opacity=".8" stroke-width="2.500" stroke-linejoin="round" transform="translate(-3 -3)"/>`;
  const electro = (p, a, b, r = 7.5) => `<circle cx="${f(a)}" cy="${f(b)}" r="${r}" fill="url(#${p}e)" stroke="#0b1f47" stroke-width=".8"/><path d="M${f(a - r * .47)} ${f(b)}h${f(r * .94)}" stroke="#fff" stroke-width="2"/>`;
  const cami = PT => { const g = PT.slice(1).map((q, i) => [PT[i], q, Math.hypot(q[0] - PT[i][0], q[1] - PT[i][1])]), PER = g.reduce((s, k) => s + k[2], 0); return [PER, d => { d = ((d % PER) + PER) % PER; for (const [a, b, l] of g) { if (d <= l) return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l]; d -= l; } return PT[0]; }]; };
  const visible = e => !e.closest('.vista').hidden && (r => r.bottom > 0 && r.top < innerHeight)(e.getBoundingClientRect());
  const bucle = (e, fn) => { let ant = 0; const v = a => { const d = Math.min(.05, (a - ant) / 1000); ant = a; if (visible(e)) fn(d); requestAnimationFrame(v); }; requestAnimationFrame(v); };

  /* ================= 1. Tensió ================= */
  if ($('#labAV')) (() => {
    const A = capa('#svgAg', 'ag'), E = capa('#svgEl', 'el'), R = $('#avV'); let V = 4.5, x = 0, t = 0;
    const YB = 214, BAS = 258;
    function aigua() {
      const yA = YB - V * 12.6, p = 'ag', a = V ? 1 + V * .13 : 0, lvl = `M150 ${yA + 32} H212 V246 H292`, puja = `M352 ${BAS} V298 H17 V${yA - 38} H72 V${yA - 24}`;
      let h = base(p) + `<rect x="0" y="${BAS + 5}" width="440" height="13" fill="url(#${p}fus)"/><path d="M0 ${BAS + 18}H440" stroke="#5e3f1e" stroke-width="1.5"/><rect y="${BAS + 19}" width="440" height="9" fill="#000" opacity=".1"/>`;
      if (yA + 52 < BAS - 4) { const y = yA + 52, b = BAS + 5; h += `<path d="M58 ${y}L134 ${b}M134 ${y}L58 ${b}" stroke="#7d8790" stroke-width="3"/>` + [52, 130].map(k => fila(p, k, y, 10, b - y)).join('') + fila(p, 34, y - 4, 124, 8, 1); }
      h += tub(puja, 9) + (V ? flux(puja, 9, x * .9) : '') + tub(lvl, 17) + (V ? flux(lvl, 17, x) : '');
      h += [[158, yA + 20, 7, 24, 1], [280, 234, 7, 24, 1]].map(k => fila(p, ...k)).join('') + fila(p, 200, 226, 24, 6, 0).replace('height="6"', yA + 60 < 226 ? 'height="6"' : 'height="0"');
      if (V) h += `<path d="M72 ${yA - 24}V${yA + 4}" stroke="#58b2ea" stroke-width="8" stroke-linecap="round" opacity=".9"/><path d="M70 ${yA - 24}V${yA + 2}" stroke="#fff" stroke-width="2" opacity=".7"/>`;
      h += dip(p, 40, 152, yA, yA + 46, a, t) + dip(p, 290, 416, YB, BAS, a * .8, t + 2);
      if (V) h += `<ellipse cx="72" cy="${yA + 1}" rx="${10 + V * .5}" ry="3" fill="#fff" opacity=".6"/>`;
      /* roda de pales */
      const g = x * .034; h += `<g transform="translate(250 230)"><circle r="29" fill="#dcebf5" stroke="#50606d" stroke-width="4"/><path d="M-26 8H26A27 27 0 0 1 -26 8Z" fill="#4fb0ea"/><g transform="rotate(${f(-g * 57.3)})">` + [...Array(8)].map((_, i) => `<path d="M0 -4Q14 -7 25 1L24 6Q12 0 0 4Z" transform="rotate(${i * 45})" fill="${i ? '#b9783a' : '#d62d20'}" stroke="#5b3412" stroke-width="1.2"/>`).join('') + `</g><circle r="7" fill="url(#${p}mh)" stroke="#3e474f" stroke-width="1.5"/><path d="M-20 -17A27 27 0 0 1 -2 -26" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
      /* bomba */
      h += `<g transform="translate(182 298)"><rect x="16" y="-12" width="40" height="24" rx="4" fill="url(#${p}gro)" stroke="#5e4300" stroke-width="1.5"/><path d="M24 -11V11M31 -11V11M38 -11V11M45 -11V11" stroke="#8a6200" stroke-width="1.5"/><circle r="19" fill="url(#${p}gro)" stroke="#5e4300" stroke-width="2"/><circle r="12" fill="#e8f3fa" stroke="#5e4300" stroke-width="1.5"/><g transform="rotate(${f(-g * 90)})">` + [0, 90, 180, 270].map(k => `<path d="M0 0Q6 -2 10 -6" stroke="#2f5f86" stroke-width="3.500" stroke-linecap="round" transform="rotate(${k})"/>`).join('') + '</g></g>' + T(246, 303, 'Bomba', {a: 'start', fs: 14}) + T(250, 191, 'Roda', {fs: 14});
      if (V) { h += `<path d="M${V < 3.5 ? 286 : 160} ${f(yA)}H384" stroke="#cc0000" stroke-width="2" stroke-dasharray="7 5"/>`; if (V >= 2.5) h += `<path d="M352 ${f(yA + 8)}V${YB - 9}" stroke="#cc0000" stroke-width="4"/><path d="M344 ${f(yA + 14)}l8 -13 8 13zM344 ${YB - 15}l8 13 8 -13z" fill="#cc0000"/>` + T(366, (yA + YB) / 2 + 5, 'Desnivell', {a: 'start', c: '#cc0000', fs: 14}); }
      A(h);
    }
    /* recorregut dels electrons: del pol negatiu al positiu passant per la bombeta */
    const [PER, pos] = cami([[82, 214], [82, 284], [398, 284], [398, 44], [82, 44], [82, 80]]);
    function corrent() {
      const p = 'el', k = V / 12, bx = 290; let h = base(p);
      if (V) h += `<circle cx="${bx}" cy="150" r="${f(60 + 95 * k)}" fill="url(#${p}gl)" opacity="${f(.25 + .75 * k)}"/>`;
      h += cable('M82 214V284H270', '#2b2b2b', '#000') + cable('M310 284H398V44H82V80', '#c81e1e', '#6d0000');
      for (let i = 0, N = 26; i < N; i++) { const [a, b] = pos(i * PER / N + x); if (a > 252 && a < 328 && b > 260) continue; h += electro(p, a, b); }
      /* portalàmpades i bombeta */
      const c = V ? `rgb(255,${Math.round(150 + 100 * k)},${Math.round(40 + 190 * k)})` : '#6b6b6b';
      h += `<ellipse cx="${bx}" cy="300" rx="46" ry="6" fill="#000" opacity=".15"/><path d="M${bx - 38} 298V276Q${bx - 38} 262 ${bx - 22} 260H${bx + 22}Q${bx + 38} 262 ${bx + 38} 276V298Z" fill="#fafafa" stroke="#8b8b8b" stroke-width="2"/><path d="M${bx - 38} 290H${bx + 38}" stroke="#d5d5d5" stroke-width="3"/>` + [-28, 28].map(d => `<circle cx="${bx + d}" cy="282" r="6" fill="url(#${p}mh)" stroke="#444"/><path d="M${bx + d - 4} 282h8" stroke="#333" stroke-width="1.5"/>`).join('')
        + `<path d="M${bx - 17} 262V226H${bx + 17}V262Z" fill="url(#${p}mh)" stroke="#4d565e" stroke-width="1.5"/>` + [233, 241, 249, 257].map(y => `<path d="M${bx - 19} ${y}Q${bx} ${y + 6} ${bx + 19} ${y - 1}" fill="none" stroke="#59626a" stroke-width="2.500"/>`).join('')
        + `<path d="M${bx - 16} 227C${bx - 18} 205 ${bx - 50} 188 ${bx - 50} 148A50 50 0 0 1 ${bx + 50} 148C${bx + 50} 188 ${bx + 18} 205 ${bx + 16} 227Z" fill="${V ? `rgba(255,232,140,${f(.2 + .6 * k)})` : '#fff'}" fill-opacity="${V ? 1 : .5}" stroke="#7f8c96" stroke-width="2.500"/><path d="M${bx - 7} 226V186L${bx - 21} 150M${bx + 7} 226V186L${bx + 21} 150" fill="none" stroke="#7c858c" stroke-width="2.500"/><path d="M${bx - 21} 150q5 -13 10 0t10 0t11 0t11 0" fill="none" stroke="${c}" stroke-width="${f(3 + 2 * k)}" stroke-linecap="round"/>` + (V ? `<circle cx="${bx}" cy="148" r="${f(16 + 26 * k)}" fill="url(#${p}gl)" opacity="${f(.4 + .6 * k)}"/>` : '')
        + `<path d="M${bx - 36} 150A37 37 0 0 1 ${bx - 14} 114" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>`;
      h += pila(p, V);
      E(h + T(176, 313, 'Electrons', {fs: 14, c: '#123a80'}));
    }
    const pinta = () => { aigua(); corrent(); };
    function posa(v) {
      V = v; R.value = v; $('#avVo').textContent = n(v) + ' V'; $$('#labAV [data-av]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.av === v));
      const k = v === 0 ? 0 : v < 4 ? 1 : v < 8.5 ? 2 : 3;
      $('#txAg').innerHTML = '<span>' + ["<b>Sense desnivell</b>, l'aigua no es mou.", "Amb <b>poc desnivell</b>, l'aigua va a poc a poc.", "Amb <b>més desnivell</b>, l'aigua va més de pressa.", "Amb <b>molt desnivell</b>, l'aigua empeny molt la roda."][k] + '</span>';
      $('#txEl').innerHTML = '<span>' + ['<b>Sense tensió</b>, no hi ha corrent.', 'Amb <b>poca tensió</b>, passa poc corrent.', 'Amb <b>més tensió</b>, passa més corrent.', 'Amb <b>molta tensió</b>, la bombeta fa molta llum.'][k] + '</span>';
      pinta();
    }
    R.addEventListener('input', () => posa(+R.value)); $$('#labAV [data-av]').forEach(b => b.addEventListener('click', () => posa(+b.dataset.av)));
    posa(4.5); if (!quiet) bucle($('#labAV'), d => { if (!V) return; t += d; x += d * V * 13; pinta(); });
  })();

  /* ================= 2. Intensitat ================= */
  if ($('#labQT')) (() => {
    const A = capa('#svgQa', 'qa'), E = capa('#svgQe', 'qe'), R = $('#qtI'), TT = 5; let I = 2, x = 0, t = 0, tc = 0, corre = false, fet = false;
    const Gx = '<defs>' + gr('qaR', 0, [[0, '#2b7fb8', .85], [.16, '#8ccdf0', .6], [.38, '#f4fcff', .9], [.55, '#a9dcf5', .55], [.82, '#5fb0de', .7], [1, '#1f6da5', .9]])
      + gr('qaP', 1, [[0, '#8f999f'], [.12, '#d9dfe3'], [.7, '#b4bdc3'], [1, '#8b959c']]) + gr('qaS', 1, [[0, '#aab4ba'], [.4, '#e9edef'], [1, '#b9c2c8']])
      + gr('qaW', 0, [[0, '#1d6ea8', .9], [.14, '#5db4e4', .75], [.5, '#8fd2f4', .62], [.86, '#4aa3d8', .75], [1, '#175f95', .92]]) + gr('qaV', 0, [[0, '#8fb0c2', .55], [.08, '#fff', .55], [.2, '#e8f4fa', .12], [.8, '#e8f4fa', .1], [.93, '#fff', .45], [1, '#7f9fb2', .6]])
      + '<pattern id="qaT" width="74" height="58" patternUnits="userSpaceOnUse"><rect width="74" height="58" fill="#cdd9df"/><rect x="1.500" y="1.500" width="71" height="55" rx="2" fill="#f1f6f8"/><path d="M3 55V3H71" fill="none" stroke="#fff" stroke-width="2"/></pattern></defs>';
    const crom = (d, w) => [['#3f4950', w + 3, 0], ['#89949b', w, 0], ['#c9d1d6', w * .74, -1], ['#6d7880', w * .16, w * .2], ['#fff', w * .22, -w * .2]].map(([c, k, o]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(k)}" stroke-linejoin="round" transform="translate(${f(o)} ${f(o)})"/>`).join('');
    const az = i => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
    function aigua() {
      const p = 'qa', w = 7 + I * 4.6, Q = I * tc, y0 = 292, yQ = y0 - Q * 6.1, compta = corre || fet, cau = corre || !fet, X = 262, yF = corre ? yQ : 303;
      let h = Gx + '<rect width="440" height="322" fill="url(#qaT)"/><rect width="440" height="322" fill="url(#qamur)" opacity=".35"/>';
      /* taulell i pica d'acer */
      h += '<rect y="234" width="440" height="88" fill="#7b6a5a"/><rect y="234" width="440" height="7" fill="#b39d88"/><path d="M112 236H432L414 322H130Z" fill="url(#qaP)"/><path d="M128 292H420L414 322H130Z" fill="url(#qaS)"/><path d="M112 236L128 292M432 236L420 292M128 292H420" stroke="#7d878e" stroke-width="1.500" fill="none"/><rect x="104" y="231" width="336" height="9" rx="4" fill="url(#qamv)" stroke="#5e686f"/>';
      h += `<ellipse cx="${X}" cy="306" rx="26" ry="7" fill="#6b757c"/><ellipse cx="${X}" cy="306" rx="21" ry="5" fill="#2a3137"/>`;
      /* aixeta: columna, coll corb, airejador i maneta */
      h += '<ellipse cx="66" cy="237" rx="30" ry="6" fill="#000" opacity=".25"/>' + crom('M62 236V92Q62 34 120 34H204Q262 34 262 92V104', 25) + fila(p, 38, 222, 48, 14, 1) + fila(p, 244, 100, 36, 20) + '<path d="M248 107h28M248 113h28" stroke="#59646c" stroke-width="1.500"/>';
      h += `<g transform="translate(62 166)">` + fila(p, -21, -17, 42, 34) + `<g transform="rotate(${f(cau ? 24 - I * 15 : 34)})"><path d="M0 0L50 -4" stroke="#3f4950" stroke-width="14" stroke-linecap="round"/><path d="M0 0L50 -4" stroke="#c8d0d5" stroke-width="11" stroke-linecap="round"/><path d="M4 -3L49 -6.500" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><circle r="10" fill="#e7ecef" stroke="#59646c" stroke-width="1.500"/><path d="M-10 0A10 10 0 0 0 10 0Z" fill="#2f7fd0"/><circle r="10" fill="none" stroke="#59646c" stroke-width="1.500"/></g>`;
      /* gerra, part de darrere, i aigua que conté */
      if (compta) {
        h += `<ellipse cx="${X}" cy="300" rx="78" ry="10" fill="#000" opacity=".22"/><path d="M329 178C378 168 384 262 329 252" fill="none" stroke="#7e9db0" stroke-width="13"/><path d="M329 178C378 168 384 262 329 252" fill="none" stroke="#eef7fb" stroke-width="9"/><path d="M332 175C372 168 378 252 340 254" fill="none" stroke="#fff" stroke-width="2.500"/><ellipse cx="${X}" cy="147" rx="68" ry="9" fill="#dfeef5" fill-opacity=".5" stroke="#7e9db0" stroke-width="2"/>`;
        if (Q > .05) {
          const a = corre ? 1.6 : 0; h += `<path d="M196 ${f(yQ)}V${y0 - 3}Q196 ${y0 + 6} ${X} ${y0 + 6}Q328 ${y0 + 6} 328 ${y0 - 3}V${f(yQ)}Z" fill="url(#qaW)"/><ellipse cx="${X}" cy="${f(yQ)}" rx="66" ry="8.500" fill="#a9ddf6" stroke="#e9f9ff" stroke-width="1.500"/>`;
          if (corre) { for (let i = 0; i < 3; i++) { const k = (t * 1.3 + i / 3) % 1; h += `<ellipse cx="${X}" cy="${f(yQ)}" rx="${f(w * .6 + k * (60 - w * .6))}" ry="${f(1.5 + k * 6.500)}" fill="none" stroke="#fff" stroke-width="1.800" opacity="${f((1 - k) * .9)}"/>`; }
            const fons = Math.min(y0 - yQ - 6, 34 + I * 14); if (fons > 8) for (let i = 0; i < 9 + I * 5; i++) { const k = (t * (.7 + az(i) * .6) + az(i + 40)) % 1, s = Math.sin(k * Math.PI); h += `<circle cx="${f(X + (az(i + 9) - .5) * (w + 34 * k))}" cy="${f(yQ + 6 + fons * s * (.4 + .6 * az(i + 3)))}" r="${f(1.2 + az(i + 5) * 2.4)}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-opacity=".8" stroke-width=".8"/>`; } }
        }
      }
      /* raig: s'estreny quan cau, perquè l'aigua s'accelera */
      if (cau) {
        const yA = 120, L = yF - yA, m = 16, bord = s => [...Array(m + 1)].map((_, i) => { const k = i / m, a = w / 2 * (1 - .34 * Math.sqrt(k)) + Math.sin(k * 13 - t * 15 + s) * .5 * I * k; return [X + s * a, yA + L * k]; });
        const e = bord(-1), r = bord(1).reverse(); h += `<path d="M${[...e, ...r].map(q => f(q[0]) + ' ' + f(q[1])).join('L')}Z" fill="url(#qaR)"/>`;
        for (let i = 0; i < 5; i++) { const k = (t * 1.7 + i / 5) % 1, y1 = yA + L * k * k, y2 = Math.min(yF, y1 + 12 + 26 * k), a = X + (az(i + 2) - .5) * w * .5; h += `<path d="M${f(a)} ${f(y1)}Q${f(a + 1.500)} ${f((y1 + y2) / 2)} ${f(a - .5)} ${f(y2)}" stroke="#fff" stroke-width="${f(1.2 + I * .3)}" stroke-linecap="round" opacity=".75" fill="none"/>`; }
        if (!corre) for (let i = 0; i < 3; i++) { const k = (t * 1.5 + i / 3) % 1; h += `<ellipse cx="${X}" cy="305" rx="${f(8 + k * (34 + I * 10))}" ry="${f(2 + k * 9)}" fill="none" stroke="#d9f2ff" stroke-width="2" opacity="${f(1 - k)}"/>`; }
        h += `<ellipse cx="${X}" cy="${f(yF)}" rx="${f(w * .8)}" ry="${f(2 + I * .5)}" fill="#fff" opacity=".8"/>`;
        for (let i = 0; i < 4 + I * 4; i++) { const k = (t * (1.7 + az(i) * .7) + az(i + 20)) % 1, vx = (az(i + 30) - .5) * (30 + I * 11), alt = 8 + az(i + 50) * (7 + I * 5); h += `<circle cx="${f(X + (vx > 0 ? 1 : -1) * w * .35 + vx * k)}" cy="${f(yF - 4 * alt * k * (1 - k))}" r="${f(1 + az(i + 60) * 1.5)}" fill="#bfe6fa" stroke="#3d93c9" stroke-width=".6"/>`; }
      }
      /* gerra, vidre de davant i escala */
      if (compta) {
        h += `<path d="M194 147V${y0 - 2}Q194 ${y0 + 9} ${X} ${y0 + 9}Q330 ${y0 + 9} 330 ${y0 - 2}V147A68 9 0 0 1 194 147Z" fill="url(#qaV)" stroke="#6d8ea2" stroke-width="2"/><path d="M194 147A68 9 0 0 0 330 147" fill="none" stroke="#fff" stroke-width="2.500"/><path d="M206 166V276" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/><path d="M318 170V240" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".6"/>`;
        for (let l = 0; l <= 20; l += 5) h += `<path d="M196 ${f(y0 - l * 6.1)}h${l % 10 ? 13 : 20}" stroke="#b00000" stroke-width="2.500"/>` + T(188, f(y0 - l * 6.1 + 5), l + ' L', {a: 'end', fs: 13});
      }
      A(h);
    }
    function corrent() {
      const p = 'qe', y = 100, r = 46, sp = 26, N = 20; let h = base(p) + `<rect y="${y - r + 6}" width="440" height="${2 * r + 2}" fill="#000" opacity=".12"/><rect y="${y - r}" width="440" height="${2 * r}" fill="url(#${p}cou)"/><rect y="${y - r + 8}" width="440" height="${2 * r - 16}" fill="#ffd9b0" opacity=".45"/>`
        + [[0, 46], [394, 46]].map(([a, w]) => `<rect x="${a}" y="${y - r - 9}" width="${w}" height="${2 * r + 18}" rx="4" fill="#c81e1e" stroke="#6d0000" stroke-width="2"/><rect x="${a}" y="${y - r - 2}" width="${w}" height="9" fill="#ff9a90" opacity=".8"/>`).join('');
      for (let i = 0; i < N; i++) { const a = ((i * sp + x * 2) % (N * sp)) - 30, b = y + [-26, 4, 28, -8, 18][i % 5]; h += `<circle cx="${f(a)}" cy="${b}" r="11" fill="url(#${p}e)" stroke="#0b1f47" stroke-width=".8"/><path d="M${f(a - 5)} ${b}h10" stroke="#fff" stroke-width="2.500"/>`; }
      h += [[0, 46], [394, 46]].map(([a, w]) => `<rect x="${a}" y="${y - r - 9}" width="${w}" height="${2 * r + 18}" rx="4" fill="#c81e1e"/><rect x="${a}" y="${y - r - 2}" width="${w}" height="9" rx="4" fill="#ff9a90" opacity=".7"/>`).join('');
      h += `<path d="M220 ${y - r - 18}V${y + r + 22}" stroke="#cc0000" stroke-width="4" stroke-dasharray="9 6"/><path d="M211 ${y - r - 26}h18l-9 12z" fill="#cc0000"/>` + T(220, 26, 'Aquí es compten', {c: '#cc0000', fs: 15});
      /* comptador */
      h += `<rect x="74" y="186" width="292" height="112" rx="12" fill="#30363c" stroke="#0d0f11" stroke-width="2"/><rect x="80" y="191" width="280" height="6" rx="3" fill="#fff" opacity=".15"/>` + [[92, 'Temps', n(tc) + ' s', '#ffe27a'], [226, 'Càrrega', n(I * tc) + ' C', '#8dff9a']].map(([a, l, v, c]) => `<rect x="${a}" y="222" width="122" height="60" rx="6" fill="#0c1a10" stroke="#000" stroke-width="2"/>` + T(a + 61, 214, l, {c: '#fff', sw: 0, fs: 15}) + T(a + 61, 263, v, {c, sw: 0, fs: 29})).join('');
      E(h);
    }
    const tex = s => window.katex ? katex.renderToString(s, {throwOnError: false}) : s, N = v => n(v).replace(',', '{,}');
    function text() {
      $('#txQa').innerHTML = `<span>${corre ? "La gerra s'omple..." : fet ? `En 5 segons han caigut <b>${n(I * TT)} litres</b>.` : I < 1.5 ? "Poc <b>cabal</b>: cada segon passa poca aigua." : I < 3 ? "Més <b>cabal</b>: cada segon passa més aigua." : "Molt <b>cabal</b>: cada segon passa molta aigua."}</span>`;
      $('#txQe').innerHTML = `<span>${corre ? 'Es compta la càrrega que passa...' : fet ? `En 5 segons han passat <b>${n(I * TT)} coulombs</b>.` : I < 1.5 ? 'Poca <b>intensitat</b>: cada segon passa poca càrrega.' : I < 3 ? 'Més <b>intensitat</b>: cada segon passa més càrrega.' : 'Molta <b>intensitat</b>: cada segon passa molta càrrega.'}</span>`;
      $('#qtF').innerHTML = fet ? tex(`I=\\dfrac{Q}{t}=\\dfrac{${N(I * TT)}\\ \\text{C}}{5\\ \\text{s}}=\\mathbf{${N(I)}\\ A}`) : tex('I=\\dfrac{Q}{t}');
      $('#qtB').textContent = corre ? 'Comptant...' : fet ? 'Torna a comptar' : 'Compta 5 segons'; $('#qtB').disabled = corre;
    }
    const pinta = () => { aigua(); corrent(); };
    R.addEventListener('input', () => { I = +R.value; $('#qtIo').textContent = n(I) + ' A'; corre = fet = false; tc = 0; text(); pinta(); });
    $('#qtB').addEventListener('click', () => { tc = 0; fet = false; corre = true; if (quiet) { tc = TT; corre = false; fet = true; } text(); pinta(); });
    text(); pinta();
    if (!quiet) bucle($('#labQT'), d => { t += d; x += d * I * 26; if (corre) { tc += d; if (tc >= TT) { tc = TT; corre = false; fet = true; text(); } } pinta(); });
  })();

  /* ================= 3. Resistència ================= */
  const MAT = {coure: ['Coure', .017, 'cou', 5], alumini: ['Alumini', .028, 'alu', 9], ferro: ['Ferro', .1, 'fer', 17], nicrom: ['Nicrom', 1.1, 'nic', 34]};
  const SEC = [.5, 1, 1.5, 2.5, 4, 6];
  let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647, PED = [...Array(60)].map(() => [rnd(), rnd(), .75 + rnd() * .5]);
  /* fil amb el tall (secció) a la vista; m: clau del material */
  function fil(p, m, x0, L, y, r, o = {}) {
    const g = `url(#${p}${MAT[m][2]})`, e = Math.max(4, r * .36), x1 = x0 + L;
    return `<ellipse cx="${(x0 + x1) / 2}" cy="${y + r + 7}" rx="${L / 2}" ry="5" fill="#000" opacity=".13"/><path d="M${x0} ${y - r}H${x1}A${e} ${r} 0 0 1 ${x1} ${y + r}H${x0}Z" fill="${g}"/>` + (o.dins || '') + `<ellipse cx="${x0}" cy="${y}" rx="${e}" ry="${r}" fill="${o.s ? '#ffb3b3' : g}" stroke="${o.s ? '#cc0000' : '#3b2412'}" stroke-width="${o.s ? 3 : 1.2}"/>`;
  }
  /* els tres factors */
  $$('svg[data-fac]').forEach((s, i) => {
    const p = 'fc' + i, k = s.dataset.fac, fl = (y, q) => T(150, y, q, {fs: 15, c: q[0] === 'M' && q[1] === 'e' ? '#38761d' : '#cc0000'});
    s.innerHTML = defs(p) + `<rect width="300" height="190" fill="url(#${p}mur)"/>` + (k === 'L' ? fil(p, 'coure', 30, 80, 34, 13) + fl(74, 'Menys resistència') + fil(p, 'coure', 30, 236, 124, 13) + fl(164, 'Més resistència')
      : k === 'S' ? fil(p, 'coure', 50, 200, 42, 26, {s: 1}) + fl(92, 'Menys resistència') + fil(p, 'coure', 50, 200, 130, 8, {s: 1}) + fl(164, 'Més resistència')
      : fil(p, 'coure', 40, 210, 34, 17) + T(148, 40, 'Coure', {fs: 15, c: '#fff', h: '#5a2c0c'}) + fl(76, 'Menys resistència') + fil(p, 'nicrom', 40, 210, 120, 17) + T(148, 126, 'Nicrom', {fs: 15, c: '#fff', h: '#2b281f'}) + fl(164, 'Més resistència'));
  });
  if ($('#labRE')) (() => {
    const A = capa('#svgRa', 'ra'), E = capa('#svgRe', 're'); let m = 'coure', L = 50, k = 2, x = 0, t = 0;
    const R = () => MAT[m][1] * L / SEC[k], vel = () => 150 / (1 + Math.pow(R() / .35, .62) * 1.6);
    const mida = () => ({l: 90 + L * 2.5, r: 13 + k * 6.4});
    const pedres = (l, r) => PED.slice(0, Math.round(MAT[m][3] * (l * r) / (215 * 32) + 1));
    function aigua() {
      const p = 'ra', {l, r} = mida(), x0 = 30, y = 112, x1 = x0 + l; let h = base(p) + `<clipPath id="raC"><rect x="${x0}" y="${y - r}" width="${l}" height="${2 * r}"/></clipPath><ellipse cx="${x0 + l / 2}" cy="${y + r + 12}" rx="${l / 2 + 10}" ry="5" fill="#000" opacity=".13"/><rect x="${x0}" y="${y - r - 4}" width="${l}" height="${2 * r + 8}" fill="#46535e"/><rect x="${x0}" y="${y - r - 2}" width="${l}" height="${2 * r + 4}" fill="#d6e6f0"/><rect x="${x0}" y="${y - r}" width="${l}" height="${2 * r}" fill="url(#${p}aig)"/><g clip-path="url(#raC)">`;
      const nf = Math.max(1, Math.round(r / 9)); for (let i = 0; i < nf; i++) { const yy = y - r + (2 * r) * (i + .5) / nf; h += flux(`M${x0 - 30} ${f(yy)}H${x1 + 30}`, 14, x + i * 13); }
      pedres(l, r).forEach(([a, b, c]) => { h += `<ellipse cx="${f(x0 + 8 + a * (l - 16))}" cy="${f(y - r + b * 2 * r)}" rx="${f(8 * c)}" ry="${f(6.5 * c)}" fill="url(#${p}ped)" stroke="#40392f" stroke-width="1"/>`; });
      h += `</g><rect x="${x0}" y="${y - r + 3}" width="${l}" height="${f(Math.max(2.5, r * .16))}" fill="#fff" opacity=".5"/>` + fila(p, x0 - 7, y - r - 8, 12, 2 * r + 16, 1) + fila(p, x1 - 5, y - r - 8, 12, 2 * r + 16, 1);
      A(h + T(220, 200, m === 'coure' ? 'Canonada gairebé neta' : m === 'nicrom' ? 'Canonada plena de pedres' : 'Canonada amb pedres', {fs: 14, fw: 600}));
    }
    function corrent() {
      const p = 're', {l, r} = mida(), x0 = 30, y = 112, x1 = x0 + l; let d = `<clipPath id="reC"><rect x="${x0}" y="${y - r}" width="${l + 3}" height="${2 * r}"/></clipPath><g clip-path="url(#reC)">`;
      const ob = pedres(l, r); ob.forEach(([a, b, c], i) => { const j = Math.sin(t * 9 + i * 2) * 1.6; d += `<circle cx="${f(x0 + 8 + a * (l - 16) + j)}" cy="${f(y - r + b * 2 * r)}" r="${f(8.5 * c)}" fill="url(#${p}ato)" stroke="#3b2412" stroke-opacity=".6"/>`; });
      const nf = Math.max(1, Math.round(r / 12)), ne = Math.ceil(l / 46) + 1, z = Math.min(5, MAT[m][3] * .16);
      for (let i = 0; i < nf; i++) for (let q = 0; q < ne; q++) { const a = ((q * 46 + i * 21 + x) % (ne * 46)) - 14, b = y - r + 2 * r * (i + .5) / nf + Math.sin(a * .13 + i * 2 + q) * z; d += `<circle cx="${f(x0 + a)}" cy="${f(b)}" r="7" fill="url(#${p}e)" stroke="#0b1f47" stroke-width=".8"/><path d="M${f(x0 + a - 3.2)} ${f(b)}h6.4" stroke="#fff" stroke-width="1.8"/>`; }
      let h = base(p) + fil(p, m, x0, l, y, r, {dins: d + '</g>', s: 1});
      h += `<path d="M${x0} ${y + r + 18}v12M${x1} ${y + r + 18}v12M${x0 + 4} ${y + r + 24}H${x1 - 4}" stroke="#1a1a1a" stroke-width="2"/><path d="M${x0 + 1} ${y + r + 24}l9 -5v10zM${x1 - 1} ${y + r + 24}l-9 -5v10z"/>` + T(x0 + l / 2, y + r + 46, `L = ${L} m`, {fs: 15}) + T(x0 - 14, y - r - 14, `S = ${n(SEC[k])} mm²`, {fs: 15, a: 'start', c: '#cc0000'}) + T(424, 30, `${MAT[m][0]}: ρ = ${n(MAT[m][1], 3)}`, {fs: 15, a: 'end', c: '#7a4a10'});
      E(h);
    }
    const N = v => n(v, 3).replace(',', '{,}'), pinta = () => { aigua(); corrent(); };
    function posa(msg) {
      const r = R(), rr = r >= 10 ? n(r, 0) : r >= 1 ? n(r, 1) : n(r, 2), g = Math.max(2, Math.min(100, (Math.log10(r) + 1.6) / 4 * 100));
      $('#reLo').textContent = L + ' m'; $('#reSo').textContent = n(SEC[k]) + ' mm²'; $$('#labRE [data-mat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mat === m));
      $('#reF').innerHTML = window.katex ? katex.renderToString(`R=\\rho\\cdot\\dfrac{L}{S}=${N(MAT[m][1])}\\cdot\\dfrac{${L}}{${N(SEC[k])}}=\\mathbf{${rr.replace(',', '{,}')}\\ \\Omega}`, {throwOnError: false}) : `R = ${rr} Ω`;
      $('#reG').style.width = g + '%'; $('#reM').innerHTML = msg; pinta();
    }
    const canvi = fn => { const a = R(); fn(); return R() > a ? '<b>la resistència puja</b>.' : R() < a ? '<b>la resistència baixa</b>.' : 'la resistència no canvia.'; };
    $('#reL').addEventListener('input', e => { const v = +e.target.value, s = v > L ? 'El fil és més llarg i els electrons xoquen més vegades: ' : 'El fil és més curt i els electrons xoquen menys vegades: '; posa(s + canvi(() => { L = v; })); });
    $('#reS').addEventListener('input', e => { const v = +e.target.value, s = v > k ? 'El fil és més gruixat i hi passen més electrons alhora: ' : 'El fil és més prim i hi passen menys electrons alhora: '; posa(s + canvi(() => { k = v; })); });
    $$('#labRE [data-mat]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.mat, s = MAT[v][1] > MAT[m][1] ? `El ${MAT[v][0].toLowerCase()} té més resistivitat i frena més els electrons: ` : `El ${MAT[v][0].toLowerCase()} té menys resistivitat i frena menys els electrons: `; if (v !== m) posa(s.replace('El alumini', "L'alumini") + canvi(() => { m = v; })); }));
    posa('Podeu canviar <b>una cosa cada vegada</b> i mirar què li passa a la resistència.');
    if (!quiet) bucle($('#labRE'), d => { t += d; x += d * vel(); pinta(); });
  })();

  /* ================= 4. Llei d'Ohm ================= */
  if ($('#labOH')) (() => {
    const A = capa('#svgOc', 'oc'), G = capa('#svgOg', 'og'), RV = $('#ohV'); let V = 6, R = 20, x = 0;
    const [PER, pos] = cami([[82, 214], [82, 284], [398, 284], [398, 44], [82, 44], [82, 80]]);
    function circuit() {
      const p = 'oc', I = V / R, c = Math.min(1, V * V / R / 14.4); let h = base(p) + cable('M82 214V284H398V200', '#2b2b2b', '#000') + cable('M398 130V44H82V80', '#c81e1e', '#6d0000');
      for (let i = 0, N = 27; i < N; i++) { const [a, b] = pos(i * PER / N + x); h += electro(p, a, b); }
      /* resistència ceràmica: s'encalenteix */
      h += (c > .02 ? `<ellipse cx="240" cy="44" rx="98" ry="48" fill="url(#${p}gl)" opacity="${f(c * .9)}"/>` : '') + `<rect x="166" y="38" width="148" height="12" rx="3" fill="url(#${p}mv)" stroke="#4d565e"/><rect x="180" y="20" width="120" height="48" rx="5" fill="#f3efe6" stroke="#8d8676" stroke-width="2"/><rect x="180" y="20" width="120" height="48" rx="5" fill="#e8501c" opacity="${f(c * .55)}"/><rect x="185" y="24" width="110" height="6" rx="3" fill="#fff" opacity=".7"/>` + T(240, 53, R + ' Ω', {fs: 23, sw: 3}) + T(240, 90, 'Resistència', {fs: 14});
      /* amperímetre */
      h += `<rect x="326" y="118" width="106" height="94" rx="9" fill="#f0b400" stroke="#6b4e00" stroke-width="2"/><rect x="334" y="126" width="90" height="78" rx="6" fill="#30363c"/><rect x="340" y="133" width="78" height="40" rx="4" fill="#c9dcc0" stroke="#111"/>` + T(379, 161, n(I, 2) + ' A', {fs: 21, sw: 0}) + T(379, 194, 'Amperímetre', {fs: 11.5, c: '#fff', sw: 0});
      A(h + pila(p, V) + T(230, 313, 'Electrons', {fs: 14, c: '#123a80'}));
    }
    const X = v => 62 + v * 28.5, Y = i => 268 - i * 188, COL = {10: '#cc0000', 20: '#b45f06', 50: '#1c5fa8'};
    function grafica() {
      const I = V / R; let h = '<rect width="440" height="322" fill="#fff"/>';
      for (let v = 0; v <= 12; v += 2) h += `<path d="M${X(v)} ${Y(1.2)}V${Y(0)}" stroke="#e3e7ea"/>` + T(X(v), 288, v, {fs: 13, fw: 500, sw: 0});
      for (let i = 0; i <= 12; i += 3) h += `<path d="M${X(0)} ${f(Y(i / 10))}H${X(12)}" stroke="#e3e7ea"/>` + T(54, f(Y(i / 10) + 5), n(i / 10), {fs: 13, fw: 500, a: 'end', sw: 0});
      h += `<path d="M${X(0)} ${Y(1.24)}V${Y(0)}H${X(12.3)}" stroke="#1a1a1a" stroke-width="2.500" fill="none"/>` + T(62, 26, 'I (A)', {fs: 14}) + T(418, 310, 'V (V)', {fs: 14, a: 'end'});
      for (const r of [10, 20, 50]) h += `<path d="M${X(0)} ${Y(0)}L${X(12)} ${f(Y(12 / r))}" stroke="${COL[r]}" stroke-width="${r === R ? 6 : 2.500}" stroke-linecap="round" opacity="${r === R ? 1 : .35}"/>` + (r === R ? T(X(10.4), f(Y(10.4 / r) - (r === 10 ? 26 : 18)), r + ' Ω', {fs: 16, c: COL[r], a: 'end'}) : '');
      if (V) h += `<path d="M${f(X(V))} ${Y(0)}V${f(Y(I))}H${X(0)}" stroke="#1a1a1a" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
      G(h + `<circle cx="${f(X(V))}" cy="${f(Y(I))}" r="9" fill="#1a1a1a" stroke="#fff" stroke-width="3"/>`);
    }
    const N = (v, d) => n(v, d).replace(',', '{,}');
    function posa() {
      $('#ohVo').textContent = n(V) + ' V'; $$('#labOH [data-r]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === R));
      $('#ohF').innerHTML = window.katex ? katex.renderToString(`I=\\dfrac{V}{R}=\\dfrac{${N(V)}\\ \\text{V}}{${R}\\ \\Omega}=\\mathbf{${N(V / R, 2)}\\ A}`, {throwOnError: false}) : '';
      $('#txOc').innerHTML = `<span>${V ? `La pila empeny amb ${n(V)} V i passen <b>${n(V / R, 2)} A</b>.` : '<b>Sense tensió</b>, no passa corrent.'}</span>`;
      $('#txOg').innerHTML = `<span>${{10: 'Poca resistència: la recta <b>puja molt</b>.', 20: 'Si la tensió es duplica, la intensitat <b>també</b>.', 50: 'Molta resistència: la recta <b>puja poc</b>.'}[R]}</span>`;
      circuit(); grafica();
    }
    RV.addEventListener('input', () => { V = +RV.value; posa(); }); $$('#labOH [data-r]').forEach(b => b.addEventListener('click', () => { R = +b.dataset.r; posa(); }));
    posa(); if (!quiet) bucle($('#labOH'), d => { if (!V) return; x += d * (12 + V / R * 150); circuit(); });
  })();

  /* ================= 5. Potència i energia: qui gasta més? ================= */
  if ($('#labPE')) (() => {
    const A = capa('#svgPm', 'pm'), B = capa('#svgPr', 'pr'), INI = 14, FI = 14.25; let hora = 0, corre = false, t = 0;
    const em = () => .8 * Math.max(0, Math.min(hora, FI) - INI), er = () => .01 * hora;
    const hm = () => { const m = Math.min(1440, Math.round(hora * 60)); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
    function micro() {
      const p = 'pm', on = hora >= INI && hora < FI && corre; let h = base(p) + `<rect y="188" width="440" height="22" fill="url(#${p}fus)"/><ellipse cx="220" cy="190" rx="160" ry="7" fill="#000" opacity=".25"/><rect x="76" y="40" width="288" height="146" rx="9" fill="url(#${p}mv)" stroke="#3e474f" stroke-width="2"/><rect x="88" y="52" width="190" height="122" rx="6" fill="#15181b" stroke="#000" stroke-width="2"/><rect x="98" y="62" width="170" height="102" rx="4" fill="${on ? '#ffd873' : '#2c3238'}"/>`;
      h += (on ? `<ellipse cx="183" cy="108" rx="84" ry="50" fill="url(#${p}gl)"/>` : '') + `<ellipse cx="183" cy="150" rx="58" ry="8" fill="#cfe0ea" opacity=".75"/><ellipse cx="${f(183 + (on ? Math.sin(t * 5) * 7 : 0))}" cy="146" rx="40" ry="7" fill="#fff"/><path d="M${f(151 + (on ? Math.sin(t * 5) * 7 : 0))} 143q32 -46 64 0z" fill="#c0612b" stroke="#6b2f0e"/>` + (on ? [0, 1, 2].map(i => `<path d="M${165 + i * 18} 96q6 -7 0 -14t0 -14" fill="none" stroke="#fff" stroke-width="3" opacity="${f(.4 + .4 * Math.sin(t * 6 + i))}" stroke-linecap="round"/>`).join('') : '')
        + `<path d="M104 66l52 0l-58 74v-68q0 -6 6 -6z" fill="#fff" opacity=".1"/><rect x="284" y="58" width="9" height="110" rx="4" fill="url(#${p}mh)" stroke="#3e474f"/><rect x="302" y="58" width="52" height="24" rx="3" fill="#0c1a10"/>` + T(328, 76, hm(), {c: '#8dff9a', sw: 0, fs: 15});
      for (let i = 0; i < 9; i++) h += `<rect x="${304 + i % 3 * 17}" y="${92 + Math.floor(i / 3) * 16}" width="13" height="11" rx="2" fill="#eef2f5" stroke="#7d8790"/>`;
      A(h + `<circle cx="328" cy="156" r="11" fill="url(#${p}mh)" stroke="#3e474f"/><circle cx="410" cy="60" r="11" fill="${on ? '#38c172' : '#9aa3ab'}" stroke="#1a1a1a" stroke-width="2"/>` + T(410, 92, on ? 'Encès' : 'Apagat', {fs: 13}));
    }
    function router() {
      const p = 'pr'; let h = base(p) + `<rect y="188" width="440" height="22" fill="url(#${p}fus)"/><ellipse cx="220" cy="190" rx="130" ry="7" fill="#000" opacity=".25"/>` + [130, 220, 310].map((a, i) => `<rect x="${a - 5}" y="${i === 1 ? 52 : 60}" width="10" height="90" rx="5" fill="url(#${p}neg)" transform="rotate(${(i - 1) * 10} ${a} 145)"/>`).join('');
      h += `<path d="M106 186L118 140H322L334 186Z" fill="#f4f6f8" stroke="#6b757d" stroke-width="2" stroke-linejoin="round"/><path d="M118 140H322L320 147H116Z" fill="#fff"/><rect x="124" y="160" width="192" height="15" rx="7" fill="#1c2126"/>`;
      for (let i = 0; i < 6; i++) h += `<circle cx="${144 + i * 30}" cy="167.500" r="4.500" fill="${Math.sin(t * (6 + i * 2.3) + i * 2) > -.4 ? '#4dff88' : '#1f5e36'}"/>`;
      h += [18, 34, 50].map((r, i) => `<path d="M${220 - r} ${f(46 - r * .1)}A${r * 1.25} ${r * 1.25} 0 0 1 ${220 + r} ${f(46 - r * .1)}" fill="none" stroke="#1c5fa8" stroke-width="5" stroke-linecap="round" opacity="${f(.35 + .6 * Math.max(0, Math.sin(t * 4 - i)))}"/>`).join('');
      B(h + '<circle cx="410" cy="60" r="11" fill="#38c172" stroke="#1a1a1a" stroke-width="2"/>' + T(410, 92, 'Encès', {fs: 13}));
    }
    function posa() {
      const a = em(), b = er(), fi = hora >= 24; micro(); router(); $('#peH').textContent = hm();
      for (const [i, v] of [['m', a], ['r', b]]) { $('#peb' + i).style.width = f(v / .25 * 100) + '%'; $('#pev' + i).textContent = n(v, 2) + ' kWh'; }
      $('#peB').textContent = corre ? 'Passant el dia...' : fi ? 'Torna a començar' : 'Passa un dia'; $('#peB').disabled = corre;
      const m = fi ? "Al final del dia, l'encaminador ha gastat <b>més energia</b>, tot i que té 80 vegades menys potència. La diferència és el <b>temps</b>." : corre && hora >= INI && hora < FI ? 'El microones està encès: en pocs minuts gasta <b>molta energia</b>.' : corre && hora < INI ? "L'encaminador gasta molt poc, però <b>no s'atura mai</b>." : corre ? "El microones ja està apagat, però l'encaminador <b>continua sumant</b>." : 'Qui creis que gastarà més energia en un dia?';
      if ($('#peM').innerHTML !== m) $('#peM').innerHTML = m;
    }
    $('#peB').addEventListener('click', () => { hora = 0; corre = true; if (quiet) { hora = 24; corre = false; } posa(); });
    posa(); if (!quiet) bucle($('#labPE'), d => { t += d; if (corre) { const lent = hora >= INI - .001 && hora < FI; hora += d * (lent ? .11 : 3.2); if (!lent && hora > INI && hora - d * 3.2 < INI) hora = INI; if (hora >= 24) { hora = 24; corre = false; } posa(); } else { micro(); router(); } });
  })();
})();
