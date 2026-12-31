/* UdP 2: factures de la llum inventades, amb l'estructura d'una de real (2.0TD, impostos de finals de 2026).
   Els imports estan arrodonits línia per línia i quadren al cèntim. FACTURES.html('A') torna el codi de la factura. */
window.FACTURES = (() => {
  const c = x => x === null ? Q + ' €' : x.toLocaleString('ca-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €', n = (x, d = 3) => x.toLocaleString('ca-ES', {minimumFractionDigits: d, maximumFractionDigits: d}), Q = '<mark>?</mark>', kw = p => n(p, p * 10 % 1 > .01 && p * 10 % 1 < .99 ? 2 : 1);
  const F = {
    A: {nom: 'Elèctrica Sargantana', col: '#1f6f54', cl: '#dcefe6', logo: '<path d="M4 20C9 8 15 22 20 12S30 4 32 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="12" r="3.500" fill="#fff"/>', per: "De l'1 al 30 de novembre de 2026", tit: 'Família de tres persones', dies: 30, p: 4.6, mx: 3.9, tar: "Preu segons l'hora",
      pot: [[.090, 12.42], [.040, 5.52]], lec: [[4210, 4286, 76], [3894, 3962, 0], [7105, 7221, 116]], kwh: 0, en: [['Punta', 76, .216, 16.42], ['Pla', 0, .152, 10.34], ['Vall', 116, .108, 12.53]], bo: .74, base: 57.97, ie: 2.96, cm: .80, bi: 61.73, iva: 0, tot: 0, hist: [271, 262, 240, 214, 196, 205, 268, 342, 371, 239, 218, 260]},
    B: {nom: 'Llum Garrovera', col: '#7a4a10', cl: '#f3e6d3', logo: '<path d="M8 24C6 12 16 4 30 6C30 18 22 26 8 24ZM8 24L22 13" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>', per: 'Del 5 de novembre al 4 de desembre de 2026', tit: 'Parella amb un fill', dies: 30, p: 5.75, mx: 2.9, tar: 'Preu únic les 24 hores',
      pot: [[.071, 12.25], [.071, 12.25]], lec: [[2851, 2912, 61], [2467, 2530, 63], [5020, 5141, 121]], kwh: 245, en: [['Tot el dia', 245, .150, 36.75]], bo: .74, base: 61.99, ie: 3.17, cm: .80, bi: 65.96, iva: 13.85, tot: 79.81, hist: [258, 249, 236, 221, 207, 203, 231, 248, 254, 222, 226, 245]},
    C: {nom: 'Energia Eriçó', col: '#3d4f8a', cl: '#e1e6f5', logo: '<path d="M6 22A13 13 0 0 1 32 22ZM9 13L5 8M14 9L12 3M20 8V2M26 10L29 4M31 15L36 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', per: "De l'1 al 30 de novembre de 2026", tit: 'Casa de vacances', dies: 30, p: 6.9, mx: .8, tar: "Preu segons l'hora",
      pot: [[.098, 20.29], [.032, 6.62]], lec: [[918, 921, 3], [870, 874, 4], [1602, 1609, 7]], kwh: 14, en: [['Punta', 3, .205, .62], ['Pla', 4, .140, .56], ['Vall', 7, .100, .70]], bo: .74, base: 29.53, ie: 1.51, cm: .80, bi: 31.84, iva: 6.69, tot: 38.53, hist: [16, 14, 13, 48, 22, 31, 61, 284, 397, 41, 13, 14]},
    /* Repàs: els imports calculats estan tapats. Solució: 62, 55 i 93 kWh; 13,02 + 8,25 + 10,23; impost 2,35; base 49,05; IVA 10,30; total 59,35 */
    D: {nom: 'Llum de Migjorn', col: '#8a2f5c', cl: '#f6e2ec', logo: '<circle cx="20" cy="15" r="6" fill="#fff"/><path d="M20 1v4M20 25v3M6 15H2M38 15h-4M10 5l3 3M30 5l-3 3M10 25l3-3M30 25l-3-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', per: "De l'1 al 30 de novembre de 2026", tit: 'Dos companys de pis', dies: 30, p: 3.45, mx: 2.8, tar: "Preu segons l'hora",
      pot: [[.092, 9.52], [.040, 4.14]], lec: [[5120, 5182, 0], [4307, 4362, 0], [8011, 8104, 0]], kwh: 0, en: [['Punta', 0, .210, null], ['Pla', 0, .150, null], ['Vall', 0, .110, null]], bo: .74, base: null, ie: null, cm: .80, bi: null, iva: 0, tot: 0, hist: [226, 219, 208, 197, 184, 176, 203, 231, 118, 189, 201, 210]}
  };
  const M = ['D', 'G', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N'], MES = ['desembre', 'gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre'];
  const l = (a, b, v) => `<tr><td>${a}${b ? `<small>${b}</small>` : ''}</td><td>${v}</td></tr>`;
  function html(k) {
    const f = F[k], mx = Math.max(...f.hist), FR = ['Punta', 'Pla', 'Vall'];
    return `<div class="fctr" style="--k:${f.col};--l:${f.cl}" role="group" aria-label="Factura ${k}, inventada per a classe">
      <div class="fcap"><svg viewBox="0 0 40 28" aria-hidden="true">${f.logo}</svg><b>${f.nom}</b><span>Factura ${k}</span></div>
      <div class="fres"><p><b>${f.tit}</b>${f.per}<br>${f.dies} dies facturats</p><p class="ftot"><small>Total a pagar</small>${f.tot ? c(f.tot) : Q + ' €'}</p></div>
      <dl class="fcon"><div><dt>Potència contractada</dt><dd>${kw(f.p)} kW</dd></div><div><dt>Potència màxima feta servir</dt><dd>${n(f.mx, 1)} kW</dd></div><div><dt>Tarifa</dt><dd>${f.tar}</dd></div></dl>
      <h5>Lectures del comptador, en kWh</h5>
      <table class="flec"><thead><tr><th></th><th>Anterior</th><th>Actual</th><th>Consum</th></tr></thead><tbody>${f.lec.map((r, i) => `<tr><th>${FR[i]}</th><td>${r[0]}</td><td>${r[1]}</td><td>${r[2] || Q}</td></tr>`).join('')}<tr class="t"><th colspan="3">Consum total</th><td>${f.kwh || Q}</td></tr></tbody></table>
      <h5>Què es paga?</h5>
      <table class="fdet"><tbody>${f.pot.map((p, i) => l(`Potència, ${i ? 'vall' : 'punta i pla'}`, `${kw(f.p)} kW × ${f.dies} dies × ${n(p[0])} €`, c(p[1]))).join('')}${f.en.map(e => l(`Energia, ${e[0].toLowerCase()}`, `${e[1] || Q} kWh × ${n(e[2])} €`, c(e[3]))).join('')}${l('Finançament del bo social', '', c(f.bo))}${l('Impost elèctric', `5,11 % de ${c(f.base)}`, c(f.ie))}${l('Lloguer del comptador', `${f.dies} dies × 0,0267 €`, c(f.cm))}<tr class="t">${`<td>Base imposable</td><td>${c(f.bi)}</td>`}</tr>${l('IVA', `21 % de ${c(f.bi)}`, f.iva ? c(f.iva) : Q + ' €')}<tr class="tt"><td>Total</td><td>${f.tot ? c(f.tot) : Q + ' €'}</td></tr></tbody></table>
      <h5>Consum dels darrers 12 mesos, en kWh</h5>
      <div class="fhis" role="img" aria-label="${f.hist.map((v, i) => `${MES[i]}, ${v || 'sense dada'} kWh`).join('; ')}">${f.hist.map((v, i) => `<div><small>${!f.kwh && i === 11 ? '?' : v}</small><i style="height:${Math.max(3, v / mx * 46)}px"></i><b>${M[i]}</b></div>`).join('')}</div>
      <p class="fpeu">Empresa i dades inventades per a classe.</p></div>`;
  }
  return {html};
})();
