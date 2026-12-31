/* Rúbriques i barra de pesos de l'apartat d'avaluació (disseny base de la UdP 1).
   Necessita window.RUBRIQUES. S'ha de carregar després de curriculum.js */
/* ---------- Avaluació ---------- */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  /* Rúbriques: per nivells (es tria el nivell i surten tots els ítems) o per indicadors (memòria) */
  /* Els colors són els de les rúbriques de Drive: [capçalera, cel·la] */
  const NC = [['#6fa8dc', '#c9daf8'], ['#b6d7a8', '#d9ead3'], ['#ffe599', '#fff2cc'], ['#f9cb9c', '#fce5cd'], ['#e06666', '#f4cccc']];
  $$('.rub').forEach(c => {
    const r = window.RUBRIQUES[c.id.slice(3)];
    if (!r.niv) {
      c.innerHTML = `<p>Cada ítem té <b>cinc indicadors</b>. Com més se'n compleixen, més puja el nivell i més punts dona. Si l'apartat no hi és, val 0:</p><div class="ptsi">${[[5, 100, 'Excel·lent', ...NC[0]], [4, 80, 'Notable', ...NC[1]], [3, 60, 'Bé', '#d6e88c', '#ebf5d1'], [2, 50, 'Suficient', ...NC[2]], [1, 30, 'Insuficient', ...NC[3]], [0, 10, 'Molt insuficient', ...NC[4]]].map(([n, p, t, a, b]) => `<div style="--n:${a};--m:${b}"><em>${t}</em><span>${'<i></i>'.repeat(n)}${'<i class="no"></i>'.repeat(5 - n)}</span><b>${p} %</b></div>`).join('')}</div><div class="rui">${r.files.map(x => `<section><h5>${x[0]}<b>${x[1]}</b></h5><ul>${x[3].map(y => `<li>${y}</li>`).join('')}</ul></section>`).join('')}</div>`; return;
    }
    c.innerHTML = `<p>Podeu triar un <b>nivell</b> per veure què s'hi demana a cada ítem:</p><div class="run" role="group" aria-label="Nivell">${r.niv.map((n, i) => `<button type="button" style="--n:${NC[i][0]};--m:${NC[i][1]}" data-n="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="rul"></div>`;
    const veu = k => { c.style.setProperty('--n', NC[k][0]); c.style.setProperty('--m', NC[k][1]); c.querySelector('.rul').innerHTML = r.files.map(x => `<div><h5>${x[0]}<b>${x[1]}</b></h5><p>${x[3][k]}</p></div>`).join(''); c.querySelectorAll('.run button').forEach((b, i) => b.setAttribute('aria-pressed', i === k)); };
    c.querySelector('.run').addEventListener('click', e => { const b = e.target.closest('button'); if (b) veu(+b.dataset.n); }); veu(0);
  });
  $$('.obRu').forEach(b => b.addEventListener('click', () => { const c = $('#ru-' + b.dataset.r), o = c.hidden; c.hidden = !o; b.setAttribute('aria-expanded', o); b.textContent = o ? 'Amaga la rúbrica' : 'Mira la rúbrica'; }));
  $$('.pes4 a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const s = $(a.getAttribute('href')); window.obrePlecs?.(s); s.scrollIntoView({block: 'start'}); }));
})();
