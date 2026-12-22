/* Versions d'una mateixa unitat: el botó «Versió» canvia entre l'estàndard i les que registri la unitat.
   Es carrega al final del <body>, després d'unitat.js i pantalla-completa.js:
     <script src="../lib/versions.js"></script>
     <script src="unitat-nom/facil.js"></script>   (crida Versions.registra)
   Enllaç directe: unitat-nom.html?versio=facil (i ?versio=estandard per tornar-hi).
   La versió estàndard no es toca: només s'amaga. Els simuladors no es dupliquen: es mouen
   al lloc que toca (Versions.sim) i tornen al seu lloc en canviar de versió. */
const Versions = (() => {
  const $1 = (s, d = document) => d.querySelector(s), $n = (s, d = document) => [...d.querySelectorAll(s)];
  const V = {estandard: {nom: 'Estàndard'}}, moguts = [];
  let actual = 'estandard', barra;
  const guarda = v => { try { sessionStorage.setItem('versio-unitats', v); } catch (e) {} };
  const recorda = () => { try { return sessionStorage.getItem('versio-unitats'); } catch (e) { return null; } };
  const demanada = () => new URLSearchParams(location.search).get('versio') || recorda();

  /* ---------- Peces per escriure una versió ---------- */
  const net = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const pista = (t, titol = 'Una pista') => `<details class="vpista"><summary><span aria-hidden="true">💡</span> ${titol}</summary><div>${t}</div></details>`;
  const linies = l => [].concat(l).map(t => `<p>${t}</p>`).join('');
  const bloc = (icona, titol, cos, classe = '') => `<section class="vbloc ${classe}"><h3 class="vtit"><span class="emo" aria-hidden="true">${icona}</span><span>${titol}</span></h3><div class="vcos">${cos}</div></section>`;
  /* Cada pas: 'text' o ['text', 'pista'] o ['text', 'pista', 'títol de la pista'] */
  const passos = l => `<ol class="vpas">${l.map(p => typeof p === 'string' ? `<li><p>${p}</p></li>` : `<li><p>${p[0]}</p>${pista(linies(p[1]), p[2])}</li>`).join('')}</ol>`;
  /* Vocabulari: [paraula, imatge en HTML, explicació] */
  const mots = l => `<div class="vmots">${l.map(m => `<figure><div class="vim">${m[1]}</div><figcaption><b>${m[0]}</b><p>${m[2]}</p></figcaption></figure>`).join('')}</div>`;
  /* Lloc on es mou un element que ja és a la unitat */
  const sim = sel => `<div class="vsim" data-mou="${sel}"></div>`;
  /* Botons que canvien un text: [[botó, HTML], ...] */
  const tria = (nom, l) => `<div class="vtria"><div class="vtb" role="group" aria-label="${nom}">${l.map((x, i) => `<button type="button" aria-pressed="${!i}">${x[0]}</button>`).join('')}</div>${l.map((x, i) => `<div class="vtp"${i ? ' hidden' : ''}>${x[1]}</div>`).join('')}</div>`;
  /* Frases per començar: [[principi, exemple], ...]. El text es desa al navegador */
  const frases = (clau, l) => {
    let d = {}; try { d = JSON.parse(localStorage.getItem('frases-' + clau)) || {}; } catch (e) {}
    return `<div class="vfra" data-frases="${clau}">${l.map((f, i) => `<label><b>${f[0]}</b><textarea rows="2" data-i="${i}">${net(d[i] || '')}</textarea><small>Exemple: ${f[1]}</small></label>`).join('')}<button type="button" class="boto prim vcopia">📋 Copia el que he escrit</button></div>`;
  };

  document.addEventListener('input', e => {
    const f = e.target.closest('[data-frases]'); if (!f) return;
    const d = {}; $n('textarea', f).forEach(t => { if (t.value.trim()) d[t.dataset.i] = t.value; });
    try { localStorage.setItem('frases-' + f.dataset.frases, JSON.stringify(d)); } catch (x) {}
  });
  document.addEventListener('click', async e => {
    const c = e.target.closest('.vcopia'), b = e.target.closest('.vtb button'), est = e.target.closest('[data-estandard]');
    if (b) {
      const t = b.closest('.vtria'), i = [...b.parentNode.children].indexOf(b);
      $n('.vtb button', t).forEach((x, j) => x.setAttribute('aria-pressed', i === j));
      $n('.vtp', t).forEach((x, j) => { x.hidden = i !== j; });
      veu.atura();
    }
    if (c) {
      const t = $n('label', c.closest('.vfra')).map(l => [$1('b', l).textContent.replace(/\.\.\.$/, ''), $1('textarea', l).value.trim()]).filter(x => x[1]).map(x => x.join(' ')).join('\n'), abans = c.textContent;
      try { if (!t) throw 0; await navigator.clipboard.writeText(t); c.textContent = '✓ Copiat'; } catch (x) { c.textContent = t ? 'No s\'ha pogut copiar' : 'Encara no has escrit res'; }
      setTimeout(() => { c.textContent = abans; }, 2000);
    }
    if (est) posa('estandard');
  });

  /* ---------- Lectura en veu alta ---------- */
  const veu = (() => {
    const S = window.speechSynthesis; let cua = [], lent = false, boto = null, torn = 0;
    const troba = () => { const l = S ? S.getVoices().filter(v => /^ca\b/i.test(v.lang)) : []; return l.find(v => /natural|online/i.test(v.name)) || l[0]; };
    const marca = el => { $n('.vllegint').forEach(x => x.classList.remove('vllegint')); if (el) { el.classList.add('vllegint'); el.scrollIntoView({block: 'nearest'}); } };
    const text = el => {
      let t = (el.innerText || '').replace(/\s+/g, ' ').trim();
      (V[actual].pronuncia || []).forEach(([a, b]) => { t = t.replace(a, b); });
      return t;
    };
    const atura = () => { torn++; cua = []; if (S) S.cancel(); marca(); if (boto) { boto.innerHTML = boto.dataset.t; boto = null; } };
    const seguent = n => {
      if (n !== torn) return; const el = cua.shift(); if (!el) return atura();
      const t = text(el); if (!t) return seguent(n);
      const u = new SpeechSynthesisUtterance(t); u.voice = troba(); u.lang = 'ca-ES'; u.rate = lent ? .7 : .92;
      u.onend = () => seguent(n); u.onerror = () => { if (n === torn) atura(); };
      marca(el); S.speak(u);
    };
    const avis = arrel => { const a = $1('.vavis', arrel); if (a) a.hidden = false; };
    const escolta = (b, arrel) => {
      const mateix = b === boto; atura(); if (mateix) return;
      if (!troba()) return avis(b.closest('.vversio'));
      cua = $n('.vtit>span:last-child,.vcos p,.vcos small,.vcos label>b,.vcos summary,.vcos li:not(:has(p)),.vcos figcaption>b,.vcos label>span', arrel).filter(x => x.offsetParent && !x.closest('.vsim'));
      boto = b; b.dataset.t = b.innerHTML; b.innerHTML = '<span aria-hidden="true">⏹</span> Atura'; seguent(torn);
    };
    addEventListener('hashchange', atura); addEventListener('pagehide', atura);
    if (S) S.getVoices();
    return {atura, escolta, lent: v => { lent = v; }};
  })();
  document.addEventListener('click', e => {
    const b = e.target.closest('.vescolta'); if (b) veu.escolta(b, b.closest('.vbloc') || b.closest('.vversio'));
    const l = e.target.closest('.vlent'); if (l) { const si = l.getAttribute('aria-pressed') !== 'true'; $n('.vlent').forEach(x => x.setAttribute('aria-pressed', si)); veu.lent(si); veu.atura(); }
  });
  const EINES = '<div class="veines"><button type="button" class="boto vescolta"><span aria-hidden="true">🔊</span> Escolta tot l\'apartat</button><button type="button" class="boto vlent" aria-pressed="false"><span aria-hidden="true">🐢</span> Veu més lenta</button><p class="vavis" role="status" hidden>Aquest navegador no té cap veu en català. Obre la pàgina amb el navegador Microsoft Edge.</p></div>';

  /* ---------- Textos dels simuladors ----------
     v.textos = [selector, [[text estàndard, text de la versió], ...]]: es canvien mentre la versió és activa */
  const originals = new Map();
  const adapta = el => {
    let h = el.innerHTML; const abans = h;
    V[actual].textos[1].forEach(([a, b]) => { h = h.split(a).join(b); });
    if (h !== abans) { el.innerHTML = h; originals.set(el, [el.innerHTML, abans]); }
  };
  const vigila = new MutationObserver(ms => {
    const s = V[actual].textos[0];
    new Set(ms.map(m => m.target.nodeType === 1 && m.target.closest(s)).filter(Boolean)).forEach(adapta);
    vigila.takeRecords();
  });
  const textos = () => {
    vigila.disconnect(); originals.forEach(([facil, orig], el) => { if (el.innerHTML === facil) el.innerHTML = orig; }); originals.clear();
    if (!V[actual].textos) return;
    $n(V[actual].textos[0]).forEach(adapta); vigila.observe($1('main'), {childList: true, subtree: true});
  };

  /* ---------- Muntar i desmuntar ---------- */
  const torna = () => { while (moguts.length) { const [el, lloc] = moguts.pop(); lloc.replaceWith(el); } $n('.vversio').forEach(x => x.remove()); };
  const munta = () => {
    veu.atura(); torna(); textos(); const v = V[actual]; if (!v.vistes) return;
    for (const [nom, fn] of Object.entries(v.vistes)) {
      const vista = $1(`.vista[data-vista="${nom}"]`), d = document.createElement('div');
      d.className = 'vversio'; d.innerHTML = EINES + fn();
      $n('.vtit', d).forEach(h => h.insertAdjacentHTML('beforeend', '<button type="button" class="vescolta vpetit" aria-label="Escolta aquest bloc"><span aria-hidden="true">🔊</span></button>'));
      const seg = $1(':scope>.segapt', vista); if (seg) seg.before(d); else vista.append(d);
      $n('[data-mou]', d).forEach(s => {
        const el = $1(s.dataset.mou); if (!el) { console.error('Versions: no hi ha ' + s.dataset.mou); return; }
        const lloc = document.createComment('mogut'); el.replaceWith(lloc); s.append(el); moguts.push([el, lloc]);
      });
    }
    if (v.despres) v.despres();
  };
  const pinta = () => {
    document.body.dataset.versio = actual;
    $n('button', barra).forEach(b => b.setAttribute('aria-pressed', b.dataset.versio === actual));
  };
  function posa(v, inici) {
    if (!V[v] || (v === actual && !inici)) return;
    actual = v; guarda(v); pinta(); munta();
    try { const u = new URL(location.href); if (v === 'estandard') u.searchParams.delete('versio'); else u.searchParams.set('versio', v); history.replaceState(history.state, '', u); } catch (e) {}
    if (!inici) dispatchEvent(new Event('hashchange'));
  }
  const registra = (clau, dades) => {
    V[clau] = dades;
    if (!barra) {
      barra = document.createElement('div'); barra.className = 'vbarra'; barra.setAttribute('role', 'group'); barra.setAttribute('aria-label', 'Versió de la unitat');
      const pc = $1('.pc-barra'), logo = $1('main .logo');
      if (pc) pc.prepend(barra); else if (logo) logo.after(barra); else $1('main').prepend(barra);
      barra.addEventListener('click', e => { const b = e.target.closest('button'); if (b) posa(b.dataset.versio); });
    }
    barra.innerHTML = '<b>Versió</b>' + Object.entries(V).map(([k, o]) => `<button type="button" data-versio="${k}">${o.nom}</button>`).join('');
    if (demanada() === clau) posa(clau, true); else pinta();
  };
  return {registra, repinta: munta, actual: () => actual, pista, linies, bloc, passos, mots, sim, tria, frases};
})();
