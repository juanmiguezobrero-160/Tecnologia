/* Aspecte comú de les unitats interactives de S4: portada amb foto gran, targetes d'apartat,
   capçalera de cada apartat i menú. Es carrega al final del <body>, després de l'script de la unitat:
   <script src="../lib/unitat.js" data-fotos="unitat-nom/"></script>
   Fotos: unitat-nom/cap-inici.jpg (1200x760) i unitat-nom/cap-<vista>.jpg (880x440).
   Les vistes que no surten a data-sense="repas lliurables avaluacio" han de tenir foto. */
(() => {
  const dades = document.currentScript.dataset, base = dades.fotos;
  const sense = (dades.sense || 'repas lliurables avaluacio').split(' ');
  const crea = (tag, classe, html) => { const e = document.createElement(tag); if (classe) e.className = classe; if (html) e.innerHTML = html; return e; };
  const foto = v => { const i = crea('img'); i.loading = 'lazy'; i.decoding = 'async'; i.src = `${base}cap-${v}.jpg`; i.alt = ''; i.width = 880; i.height = 440; return i; };

  /* Portada: els tres passos surten de la caixa del títol i fan una franja a sota */
  const portada = document.querySelector('.portada'), ordre = portada && portada.querySelector('.ordre');
  if (ordre) portada.after(ordre);

  /* Targetes d'apartat */
  const cami = document.querySelector('#cami');
  if (cami) {
    const n = cami.children.length;
    cami.style.setProperty('--cols', n <= 5 ? n : n === 6 ? 3 : n <= 8 ? 4 : 5);
    cami.querySelectorAll('a').forEach(a => {
      const text = crea('span', 'ctxt');
      text.append(a.querySelector('b'), a.querySelector('.dsc'));
      a.prepend(foto(a.hash.slice(1)));
      a.append(text);
    });
  }

  /* Capçalera de cada apartat: número, títol i foto */
  document.querySelectorAll('.vista').forEach(vista => {
    const v = vista.dataset.vista, sec = vista.querySelector('.sec');
    if (v === 'inici' || !sec) return;
    const cap = crea('div', 'capfoto'), vella = sec.closest('.capapt'), dies = vella && vella.querySelector('.dies');
    (vella || sec).before(cap);
    const num = sec.querySelector('.num'), tit = crea('span', 'tit');
    if (num) num.textContent = num.textContent.replace('.', '');
    tit.append(...[...sec.childNodes].filter(n => !(n.classList && (n.classList.contains('num') || n.classList.contains('emo')))));
    sec.append(tit);
    cap.append(sec);
    if (!sense.includes(v)) { const i = foto(v); i.loading = 'lazy'; cap.append(i); } else cap.classList.add('llisa');
    if (dies) { cap.after(dies); dies.prepend(crea('span', 'dtit', 'Diapositives')); }
    if (vella) vella.remove();
  });

  // Activitats dels projectes i segon intent a les preguntes ràpides.
  for (const box of document.querySelectorAll('.practica-s4, [data-quiz]')) {
    const project = box.matches('.practica-s4');
    const status = crea('span');
    const buttons = [...box.querySelectorAll('button[data-ok]')];
    const reset = crea('button', 'reinicia-s4', 'Torna a començar');
    reset.type = 'button';
    const footer = crea('div', 'resultat-s4');
    footer.append(status, reset);
    box.append(footer);
    const total = buttons.filter(b => b.dataset.ok === '1').length;
    const update = () => {
      const solved = buttons.filter(b => b.classList.contains('ok')).length;
      status.textContent = solved + ' de ' + total + (total === 1 ? ' resolta' : ' resoltes');
      reset.disabled = !buttons.some(b => b.matches('.ko,.ok'));
    };
    const feedback = box.querySelector('[role=status]');
    const explanation = feedback?.textContent;
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-ok]');
      if (!b || b.disabled) return;
      if (project) {
        const ok = b.dataset.ok === '1';
        b.classList.add(ok ? 'ok' : 'ko');
        if (ok) buttons.forEach(x => x.disabled = true);
        feedback.hidden = false;
        feedback.textContent = (ok ? '✔ Correcte! ' : '✘ Torna-ho a provar. ') + explanation;
      }
      // El gestor de les preguntes ràpides s'executa al document.
      requestAnimationFrame(update);
    });
    reset.onclick = () => {
      buttons.forEach(b => { b.disabled = false; b.classList.remove('ok','ko'); });
      box.querySelectorAll('[role=status]').forEach(p => { p.hidden = true; });
      update();
      buttons[0]?.focus();
    };
    update();
  }

  /* Menú: al mòbil, un botó que obre la llista d'apartats */
  const nav = document.querySelector('.nav'), ul = nav && nav.querySelector('ul');
  if (!ul) return;
  const boto = crea('button', 'menub');
  boto.type = 'button';
  ul.id = ul.id || 'menuApartats';
  boto.setAttribute('aria-controls', ul.id);
  nav.prepend(boto);
  const obre = si => { nav.classList.toggle('obert', si); boto.setAttribute('aria-expanded', si); };
  const posa = () => {
    const a = nav.querySelector('a[aria-current=page]');
    boto.innerHTML = '<span class="ratlles" aria-hidden="true"></span><span class="mt"><b>Menú</b><span class="on"></span></span><span class="fl" aria-hidden="true">▼</span>';
    if (a) boto.querySelector('.on').textContent = a.textContent.trim().replace(/^(\d+)\s*/, '$1. ');
    obre(false);
  };
  boto.addEventListener('click', () => obre(!nav.classList.contains('obert')));
  ul.addEventListener('click', e => { if (e.target.closest('a')) obre(false); });
  nav.addEventListener('keydown', e => { if (e.key === 'Escape') { obre(false); boto.focus(); } });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) obre(false); });
  addEventListener('hashchange', posa);
  posa();
})();

if (window.top === window && location.pathname.includes('/s4/unitat-')) {
  const einesS4 = document.createElement('script');
  einesS4.src = new URL('aula-s4.js?v=8',document.currentScript.src);
  document.head.append(einesS4);
}
