/* Mapa del currículum: quins criteris d'avaluació i sabers bàsics es treballen a cada unitat de programació.
   El munta la portada (unitats/index.html). Els repartiments i els textos oficials surten de curriculum.js:
   si es canvien allà, el mapa canvia sol. Aquí només hi ha els noms curts que surten al dibuix. */
{
const oficialJs = new URL('curriculum-oficial.js', document.currentScript.src).href;
window.MapaCurriculum = (el, {CA, SB, UNITATS}, {unitats, foto, nomU, url, tancada}) => {
  const CURT = {
    '1.1': "Idear solucions per a l'entorn", '1.2': 'Gestionar projectes en equip', '1.3': 'Idear amb creativitat i recerca',
    '2.1': 'Analitzar un producte', '2.2': 'Fabricar solucions',
    '3.1': 'Usar el llenguatge tècnic', '3.2': 'Presentar i difondre',
    '4.1': 'Sistemes automàtics i robots', '4.2': 'IA i internet de les coses',
    '5.1': 'Resoldre amb eines digitals',
    '6.1': 'Ús responsable i sostenible', '6.2': 'Arquitectura i transport ecològics', '6.3': 'Projectes socials i oberts',
    A1: 'Estratègies i tècniques', A2: 'Productes naturals', A3: 'Fabricació', A4: 'Difusió',
    B1: 'Electrònica analògica', B2: 'Electrònica digital', B3: 'Pneumàtica', B4: 'Operadors de la robòtica',
    C1: 'Components de control', C2: 'Simuladors, IA i big data', C3: 'Internet de les coses', C4: 'Robòtica',
    D1: 'Materials i processos sostenibles', D2: 'Arquitectura bioclimàtica', D3: 'Transport sostenible', D4: 'Comunitats i voluntariat'
  };
  const GRUP = {
    1: 'Idear i planificar', 2: 'Fabricar', 3: 'Comunicar', 4: 'Automatitzar', 5: 'Eines digitals', 6: 'Tecnologia responsable',
    A: 'Resolució de problemes', B: 'Operadors tecnològics', C: 'Pensament computacional, automatització i robòtica', D: 'Tecnologia sostenible'
  };
  const NOMU = {
    'secure-the-egg': 'Secure The Egg!', 'electricitat': 'Electricitat', 'electronica-analogica': 'Analògica', 'electronica-digital': 'Digital',
    'disseny-fabricacio-digital': 'Disseny 3D', 'sistemes-automatics': 'Control', 'robotica': 'Robòtica', 'robosub': 'RoboSub',
    'intelligencia-artificial': 'IA', 'pneumatica-hidraulica': 'Pneumàtica', 'tecnologia-sostenible': 'Energia', 'ciutats-segle-xxi': 'Ciutats'
  };
  const LLOC = {robosub: 8};  // a la web no porta número, però a la programació és la vuitena
  const clau = u => u.fitxer.replace(/^.*unitat-|\.html$/g, '');
  const U = unitats.filter(u => UNITATS[clau(u)]).map(u => {
    const id = clau(u), d = UNITATS[id];
    return {id, u, ordre: LLOC[id] || u.udp, te: [...d.ca, ...Object.keys(d.sb)]};
  }).sort((a, b) => a.ordre - b.ordre);
  const codis = [...Object.keys(CA), ...Object.keys(SB)], tipus = c => CA[c] ? 'ca' : 'sb', oficial = c => CA[c] || SB[c];
  const enllacos = U.flatMap((x, n) => x.te.map(c => ({x, c, n})));
  const quants = (n, un, molts) => `<b>${n}</b> ${n === 1 ? un : molts}`;

  el.innerHTML = `<div class="mapa-cap"><div><h2><b>Mapa</b> del currículum</h2>
      <p>Cada línia uneix una unitat amb els criteris d'avaluació i els sabers bàsics que s'hi treballen. Tria'n un i segueix-ne el camí.</p></div>
      <div class="mapa-bot"><button class="guiat" type="button" aria-pressed="false"><i aria-hidden="true"></i><span>Recorre el curs</span></button><button class="guiat text" type="button" aria-haspopup="dialog"><i aria-hidden="true"></i><span>Currículum de Tecnologia de 4t d'ESO</span></button></div></div>
    <div class="mapa-esc espera"><svg aria-hidden="true">${enllacos.map(e => `<path class="l-${tipus(e.c)}" pathLength="1" style="--n:${e.n}"/>`).join('')}</svg>
      <h3 class="mc-t ca">Criteris d'avaluació</h3>
      ${['ca', 'sb'].map(t => (t === 'sb' ? '<div class="mc-c" aria-live="polite"></div>' + U.map((x, n) => `<button class="mc-u" type="button" data-k="${x.id}" style="--n:${n}" aria-label="${nomU(x.u)}: ${x.u.curt}"><span class="hex"></span><img src="${foto(x.u)}" alt="" loading="lazy"><span class="nom"><i>${x.u.projecte ? x.u.icona : x.u.udp}</i><span>${NOMU[x.id] || x.u.curt}</span></span></button>`).join('') + '<h3 class="mc-t sb">Sabers bàsics</h3>' : '') +
        codis.filter(c => tipus(c) === t).map((c, i, l) => (c[0] !== (l[i - 1] || '')[0] ? `<p class="mc-g ${t}" data-g="${c[0]}">${GRUP[c[0]]}</p>` : '') +
          `<button class="mc-i ${t}" type="button" data-k="${c}"><b>${c}</b><span>${CURT[c]}</span></button>`).join('')).join('')}
    </div><div class="mc-d"></div>
    <p class="mapa-peu"><em>Currículum de les Illes Balears, Decret 42/2025</em></p>
    <dialog class="guia mt" aria-labelledby="mt-titol"><div class="mt-dalt"><header><h2 id="mt-titol"><b>Currículum de Tecnologia</b> de 4t d'ESO</h2><button class="tanca" type="button" aria-label="Tanca">×</button></header>
      <nav><button type="button" data-p="criteris">Criteris d'avaluació</button><button type="button" data-p="sabers">Sabers bàsics</button></nav></div>
      <div class="mt-tots"><span>Prem un nom per llegir-ne el text.</span><button class="tots" type="button">Obre'ls tots</button></div><div class="mt-cos" tabindex="-1"></div></dialog>`;
  const esc = el.querySelector('.mapa-esc'), svg = esc.querySelector('svg'), centre = esc.querySelector('.mc-c'), detall = el.querySelector('.mc-d'), curs = el.querySelector('.guiat');
  const linies = [...svg.children], nodes = [...esc.querySelectorAll('[data-k]')], node = k => nodes.find(n => n.dataset.k === k);

  /* ---------- Posicions ---------- */
  const posa = (n, x, y) => { n.style.left = x + 'px'; n.style.top = y + 'px'; };
  function dibuixa() {
    const W = esc.clientWidth;
    if (!W) return;
    const ample = matchMedia('(min-width:1200px)').matches, port = {}, P = {};
    let cx = W / 2, cy, R, w, H;
    if (ample) {
      H = 830; cy = H / 2 + 6; R = Math.max(236, Math.min(292, W * .213)); w = R * .44;
      /* Les dues columnes s'obren al voltant de l'anella */
      ['ca', 'sb'].forEach(t => {
        const s = t === 'ca' ? -1 : 1, files = [...esc.querySelectorAll(`.mc-i.${t},.mc-g.${t}`)];
        const alt = f => f.matches('.mc-g') ? (f.dataset.g === 'C' ? 46 : 33) : t === 'ca' ? 40 : 35.5, total = files.reduce((m, f) => m + alt(f), 0);
        let y = cy + 18 - total / 2;
        files.forEach(f => {
          const h = alt(f), yc = y + h / 2 + (f.matches('.mc-g') ? 4 : 0), k = Math.min(1, Math.abs(yc - cy) / (H / 2));
          const x = cx + s * (R + w / 2 + 40 - 78 * k * k); y += h;
          f.style.top = yc + 'px'; f.style.left = f.style.right = '';
          f.style[s < 0 ? 'right' : 'left'] = (s < 0 ? W - x : x) + 'px';
          f.style.width = (s < 0 ? x : W - x) - W * .02 + 'px';
          if (f.dataset.k) port[f.dataset.k] = [x, yc];
        });
      });
    } else {
      const S = Math.min(W - 24, 640), buit = 6;
      w = S * .19; R = (S - w) / 2; const k = Math.min(56, (S - 7 * buit) / 8);
      esc.style.setProperty('--k', k + 'px');
      const fila = (l, y) => l.forEach((c, i) => { const n = node(c), x = cx + (i - (l.length - 1) / 2) * (k + buit); n.style.right = n.style.width = ''; posa(n, x, y); port[c] = [x, y]; });
      const ca = codis.filter(c => CA[c]), sb = codis.filter(c => SB[c]);
      const T = esc.querySelectorAll('.mc-t'); T[0].style.top = '30px';
      fila(ca.slice(0, 7), 68); fila(ca.slice(7), 114);
      cy = 114 + 62 + w * .43 + R;
      const y0 = cy + R + w * .43 + 62;
      fila(sb.slice(0, 8), y0); fila(sb.slice(8), y0 + 46);
      T[1].style.top = y0 + 88 + 'px'; H = y0 + 116;
    }
    if (ample) esc.querySelectorAll('.mc-t').forEach(t => { t.style.top = ''; });
    esc.style.height = H + 'px'; esc.style.setProperty('--w', w + 'px');
    U.forEach((x, i) => { const a = (i + .5) / U.length * 2 * Math.PI - Math.PI / 2; P[x.id] = [cx + R * Math.cos(a), cy + R * Math.sin(a)]; posa(node(x.id), ...P[x.id]); });
    posa(centre, cx, cy); centre.style.setProperty('--d', 2 * (R - w * (ample ? .56 : .52)) + 'px');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    enllacos.forEach((e, i) => {
      const [a, b] = port[e.c], [x, y] = P[e.x.id];
      const d = ample ? (x - a) * .5 : (y - b) * .5;
      linies[i].setAttribute('d', ample ? `M${x} ${y}C${x - d} ${y} ${a + d} ${b} ${a} ${b}` : `M${x} ${y}C${x} ${y - d} ${a} ${b + d} ${a} ${b}`);
    });
  }

  /* ---------- Tria ---------- */
  let fixa = null, ara, espera, volta = 0;
  const bot = x => tancada(x.u) ? '<p class="n">🔒 El professor l\'obrirà quan toqui a classe.</p>'
    : `<div class="botons"><a class="boto prim" href="${url(x.u)}">Obre la unitat</a><a class="boto" href="${url(x.u)}#avaluacio">Avaluació</a></div>`;
  function mostra(k) {
    if (k === ara) return;
    ara = k;
    const x = U.find(v => v.id === k), amb = k && !x ? U.filter(v => v.te.includes(k)) : [];
    const on = new Set(x ? [k, ...x.te] : [k, ...amb.map(v => v.id)]);
    esc.classList.remove('entra');
    esc.classList.toggle('tria', !!k);
    nodes.forEach(n => { const o = !!k && on.has(n.dataset.k); n.classList.toggle('on', o); n.setAttribute('aria-pressed', n.dataset.k === k); });
    linies.forEach((l, i) => { const e = enllacos[i], o = e.x.id === k || e.c === k; l.classList.toggle('on', o); l.style.setProperty('--de', x ? 1 : -1); if (o) svg.append(l); });
    if (!k) {
      centre.innerHTML = `<div class="tot"><b>${U.length}</b><span>unitats</span><b>${Object.keys(CA).length}</b><span>criteris</span><b>${Object.keys(SB).length}</b><span>sabers</span></div>`;
      detall.innerHTML = '';
    } else if (x) {
      const nc = x.te.filter(c => CA[c]).length;
      centre.innerHTML = `<span class="et">${nomU(x.u)}</span><h3>${x.u.projecte ? NOMU[k] : x.u.titol}</h3><p class="n">${quants(nc, 'criteri', 'criteris')} i ${quants(x.te.length - nc, 'saber bàsic', 'sabers bàsics')}</p>${bot(x)}`;
      detall.innerHTML = bot(x) + `<ul>${x.te.map(c => `<li class="${tipus(c)}"><button type="button" data-ves="${c}"><b>${c}</b>${CURT[c]}</button></li>`).join('')}</ul>`;
    } else {
      const nom = CA[k] ? "Criteri d'avaluació " + k : 'Saber bàsic ' + k;
      const n = `<p class="n">Es treballa a ${quants(amb.length, 'unitat', 'unitats')}</p>`;
      centre.innerHTML = `<span class="et">${nom}</span><h3>${CURT[k]}</h3><p class="of">${oficial(k)}</p>${n}`;
      detall.innerHTML = `<p>${oficial(k)}</p><ul>${amb.map(v => `<li class="u"><button type="button" data-ves="${v.id}"><b>${v.u.projecte ? v.u.icona : v.u.udp}</b>${v.u.curt}</button></li>`).join('')}</ul>`;
    }
  }
  const fixaA = k => { clearTimeout(espera); fixa = k; mostra(k); };
  const atura = () => { clearInterval(volta); volta = 0; curs.setAttribute('aria-pressed', false); curs.lastChild.textContent = 'Recorre el curs'; };
  const ratoli = matchMedia('(hover:hover)');
  nodes.forEach(n => {
    n.addEventListener('click', () => { atura(); fixaA(fixa === n.dataset.k ? null : n.dataset.k); });
    /* Amb el ratolí n'hi ha prou de passar-hi; el clic ho deixa fix */
    n.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || !ratoli.matches || volta || fixa) return; clearTimeout(espera); espera = setTimeout(() => mostra(n.dataset.k), 70); });
    n.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse' || volta || fixa) return; clearTimeout(espera); espera = setTimeout(() => mostra(fixa), 260); });
  });
  centre.addEventListener('pointerenter', () => { if (!volta && !fixa) clearTimeout(espera); });
  centre.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !volta && !fixa) espera = setTimeout(() => mostra(fixa), 260); });
  detall.addEventListener('click', e => { const b = e.target.closest('[data-ves]'); if (!b) return; atura(); fixaA(b.dataset.ves); esc.scrollIntoView({block: 'start'}); });
  document.addEventListener('click', e => { if (!e.target.closest('.mc-u,.mc-i,.mc-c,.mc-d,.mt,.mapa .guiat') && e.target.isConnected && (fixa || volta)) { atura(); fixaA(null); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !text.open && (fixa || volta)) { atura(); fixaA(null); } });
  document.addEventListener('bloqueig', () => { const k = ara; ara = undefined; mostra(k); });
  /* Recorregut: totes les unitats, en l'ordre del curs */
  curs.addEventListener('click', () => {
    if (volta) { atura(); return fixaA(null); }
    let i = 0;
    curs.setAttribute('aria-pressed', true); curs.lastChild.textContent = 'Atura';
    fixaA(U[0].id);
    volta = setInterval(() => { if (++i < U.length) return fixaA(U[i].id); atura(); fixaA(null); }, 2200);
  });

  /* ---------- Text oficial: tots els criteris i sabers, literalment ---------- */
  const text = el.querySelector('.mt'), cos = text.querySelector('.mt-cos'), pestanyes = [...text.querySelectorAll('nav button')];
  /* Cada criteri i cada saber és un desplegable: a la vista, el codi i el nom curt; a dins, el text literal */
  const punts = l => `<ul>${l.map(p => `<li>${p}</li>`).join('')}</ul>`;
  const plec = (t, c, nom, dins) => `<details class="${t}"${t === 'ce' ? '' : ` id="oficial-${c}"`}><summary><b>${c}</b><span>${nom}</span><i aria-hidden="true"></i></summary><div>${dins}</div></details>`;
  const cossos = {
    criteris: o => o.criteris.map(([n, t, l]) => plec('ce', 'CE ' + n, GRUP[n], `<p>${t}</p>`) + l.map(([c, nom, p]) => plec('ca', c, CURT[c], `<p>${nom}</p>` + punts(p))).join('')).join(''),
    sabers: o => o.sabers.map(([n, t, l]) => `<h3><b>${n}</b><span>${t}</span></h3>` + l.map(([c, nom, g]) => plec('sb', c, CURT[c], `<p>${nom}</p>` + g.map(([s, p]) => (s && `<h5>${s}</h5>`) + punts(p)).join(''))).join('')).join('')
  };
  const plecs = () => [...cos.querySelectorAll('details')], tots = text.querySelector('.tots');
  const posaTots = () => { tots.textContent = plecs().every(d => d.open) ? "Tanca'ls tots" : "Obre'ls tots"; };
  tots.addEventListener('click', () => { const obre = !plecs().every(d => d.open); plecs().forEach(d => { d.open = obre; }); });
  cos.addEventListener('toggle', posaTots, true);
  const pestanya = (p, codi) => {
    pestanyes.forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p));
    cos.innerHTML = cossos[p](window.CURRICULUM_OFICIAL) + '<p class="font"><em>Currículum de les Illes Balears, Decret 42/2025</em></p>';
    text.scrollTop = 0; posaTots();
    /* Si al mapa hi ha un criteri o un saber triat, s'obre pel seu text */
    const n = codi && document.getElementById('oficial-' + codi);
    if (n) { n.open = true; text.scrollTop = n.offsetTop - text.querySelector('.mt-dalt').offsetHeight; }
  };
  el.querySelector('.text').addEventListener('click', async e => {
    const b = e.currentTarget, codi = fixa && !U.some(x => x.id === fixa) ? fixa : null;
    atura();
    if (!window.CURRICULUM_OFICIAL) {
      const ok = await new Promise(r => document.head.append(Object.assign(document.createElement('script'), {src: oficialJs, onload: () => r(true), onerror: () => r(false)})));
      if (!ok) { b.lastChild.textContent = "No s'ha pogut obrir. Torna-ho a provar"; return; }
      b.lastChild.textContent = "Currículum de Tecnologia de 4t d'ESO";
    }
    if (text.open) return;
    text.showModal(); pestanya(codi && SB[codi] ? 'sabers' : 'criteris', codi); cos.focus({preventScroll: true});
  });
  pestanyes.forEach(b => b.addEventListener('click', () => pestanya(b.dataset.p)));
  text.querySelector('.tanca').addEventListener('click', () => text.close());
  text.addEventListener('click', e => { if (e.target === text) text.close(); });

  mostra(null); dibuixa();
  new ResizeObserver(dibuixa).observe(esc);
  /* Es dibuixa, unitat per unitat, la primera vegada que es veu */
  const veu = new IntersectionObserver(l => {
    if (!l.some(e => e.isIntersecting)) return;
    veu.disconnect(); esc.classList.replace('espera', 'entra');
    setTimeout(() => esc.classList.remove('entra'), U.length * 130 + 1100);
  }, {rootMargin: '0px 0px -30% 0px'});
  veu.observe(esc);
};
}
