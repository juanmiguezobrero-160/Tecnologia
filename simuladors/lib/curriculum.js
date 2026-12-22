/* Criteris d'avaluació i sabers bàsics de cada unitat, al final de l'última vista.
   A la unitat:  <div class="curric" id="curriculum" data-unitat="electronica-analogica"></div>
                 <script src="../lib/curriculum.js"></script>  (després de l'script de la unitat)
   Els textos són els del currículum (Decret 42/2025). Els criteris i els codis SB són els de la programació didàctica.
   Sabers agrupats per codi; cada un: [text oficial, on es treballa, aclariment]. «On» són vistes de la unitat separades per espais. */
(() => {
  const CA = {
    '1.1': "Idear i planificar solucions tecnològiques emprenedores que generin un valor per a la comunitat, a partir de l'observació i l'anàlisi de l'entorn més pròxim, estudiant-ne les necessitats, requisits i possibilitats de millora.",
    '1.2': "Aplicar amb iniciativa estratègies col·laboratives de gestió de projectes amb una perspectiva interdisciplinària i seguint un procés iteratiu de validació, des de la fase d'ideació fins a la difusió de la solució.",
    '1.3': "Tractar la gestió del projecte de manera creativa, aplicant estratègies i tècniques col·laboratives adients, com també mètodes de recerca en la ideació de solucions més eficients, accessibles i innovadores.",
    '2.1': "Analitzar el disseny d'un producte que doni resposta a una necessitat plantejada, avaluant-ne la demanda, evolució i previsió de fi de cicle de vida amb un criteri ètic, responsable i inclusiu.",
    '2.2': "Fabricar productes i solucions tecnològiques, aplicant eines de disseny assistit, tècniques d'elaboració manual, mecànica i digital i utilitzant els materials i recursos mecànics, elèctrics, electrònics i digitals adients.",
    '3.1': "Intercanviar informació i fomentar el treball en equip de manera assertiva, emprant les eines digitals adequades juntament amb el vocabulari tècnic, símbols i esquemes de sistemes tecnològics apropiats.",
    '3.2': "Presentar i difondre les propostes o solucions tecnològiques de manera efectiva, emprant l'entonació, expressió, gestió del temps i adaptació adequada del discurs, com també un llenguatge inclusiu i no sexista.",
    '4.1': "Dissenyar, construir, controlar i simular sistemes automàtics programables i robots que siguin capaços de fer tasques de manera autònoma, aplicant coneixements de mecànica, electrònica, pneumàtica i components dels sistemes de control, com també altres coneixements interdisciplinaris.",
    '4.2': "Integrar en les màquines i sistemes tecnològics aplicacions informàtiques i tecnologies digitals emergents de control i simulació com a Internet de les coses, el big data o la Intel·ligència Artificial amb sentit crític i ètic.",
    '5.1': "Resoldre tasques proposades de manera eficient mitjançant l'ús i configuració de diferents aplicacions i eines digitals, aplicant coneixements interdisciplinaris amb autonomia.",
    '6.1': "Fer un ús responsable de la tecnologia, mitjançant l'anàlisi i aplicació de criteris de sostenibilitat i accessibilitat en la selecció de materials i en el seu disseny, com també en els processos de fabricació de productes tecnològics, minimitzant l'impacte negatiu en la societat i en el planeta.",
    '6.2': "Analitzar els beneficis que, en la cura de l'entorn, aporten l'arquitectura bioclimàtica i el transport ecològic, valorant la contribució de les tecnologies al desenvolupament sostenible.",
    '6.3': "Identificar i valorar la repercussió i els beneficis del desenvolupament de projectes tecnològics de caràcter social per mitjà de comunitats obertes, accions de voluntariat o projectes de servei a la comunitat."
  };
  const SB = {
    A1: 'Estratègies i tècniques.',
    A2: 'Productes naturals.',
    A3: 'Fabricació.',
    A4: 'Difusió.',
    B1: 'Electrònica analògica. Components bàsics, simbologia, anàlisi i muntatge físic i simulat de circuits elementals.',
    B2: 'Electrònica digital bàsica.',
    B3: 'Pneumàtica bàsica. Circuits.',
    B4: 'Elements mecànics, electrònics i pneumàtics aplicats a la robòtica. Muntatge físic o simulat.',
    C1: 'Components de sistemes de control programat: controladors, sensors i actuadors.',
    C2: "L'ordinador i els dispositius mòbils com elements de programació i control. Treball amb simuladors informàtics en la verificació i comprovació del funcionament dels sistemes dissenyats. Iniciació a la intel·ligència artificial i el big data: aplicacions. Espais compartits i discs virtuals.",
    C3: 'Telecomunicacions en sistemes de control digital; internet de les coses: elements, comunicacions i control. Aplicacions pràctiques.',
    C4: 'Robòtica. Disseny, construcció i control de robots senzills de manera física o simulada.',
    D1: 'Sostenibilitat i accessibilitat en la selecció de materials i disseny de processos, de productes i sistemes tecnològics.',
    D2: 'Arquitectura bioclimàtica i sostenible. Estalvi energètic en edificis.',
    D3: 'Transport i sostenibilitat.',
    D4: 'Comunitats obertes, voluntariat tecnològic i projectes de servei a la comunitat.'
  };
  const UNITATS = {
    'electronica-analogica': {
      ca: ['2.2', '3.1', '5.1'],
      sb: {B1: [
        ["Electrònica analògica. Concepte. Diferència entre l'electrònica analògica i digital. Anàlisi.", 'a1'],
        ["Components bàsics de l'electrònica analògica i la seva simbologia.", 'a2 a3 a4 a5'],
        ['Resistències: identificació de colors, símbols, unitats i subunitats. Potenciòmetres, LDR i termistors.', 'a2'],
        ['Càlcul de toleràncies.', 'a2'],
        ['Díodes: tipus de díodes, LED.', 'a3'],
        ['Condensadors: tipus de condensadors (ceràmics, electrolítics...), unitats i subunitats.', 'a4'],
        ['Relés.', 'a5'],
        ['Transistors: tipus de transistors PNP, NPN. Zones de treball (tall, saturació, treball o activa).', 'a5'],
        ['Circuits integrats: concepte i aplicacions com ara el temporitzador 555.', 'a6'],
        ['Circuits impresos. Pràctica amb soldadura.', 'a6', 'La soldadura es practica al projecte <a href="unitat-mecano-electric.html#a6">Sistema mecano-elèctric</a>.'],
        ['Instruments de mesura.', 'practiques'],
        ['Muntatge físic de components analògics a un circuit elèctric.', 'practiques'],
        ['Muntatge amb simulació de components analògics a un circuit elèctric.', 'practiques']
      ]}
    }
  };
  const NOM = {practiques: 'Pràctiques', repte: 'Repte', debat: 'Debat', lliurables: 'Lliurable'};
  const caixa = document.querySelector('.curric[data-unitat]'), u = caixa && UNITATS[caixa.dataset.unitat];
  if (!u) return;
  const enllac = v => `<a href="#${v}">${NOM[v] || v.slice(1)}</a>`;
  const on = s => { const l = s.split(' ').map(enllac); return l.length > 1 ? l.slice(0, -1).join(', ') + ' i ' + l.at(-1) : l[0]; };
  caixa.innerHTML = `<h3>Criteris d'avaluació i sabers bàsics</h3>
    <ul class="cur-ca">${u.ca.map(c => `<li><b>CA ${c}</b><span>${CA[c]}</span></li>`).join('')}</ul>
    <details><summary>Sabers bàsics que es treballen a la unitat</summary>
      <table><thead><tr><th>Saber bàsic</th><th>Apartat</th></tr></thead>
      <tbody>${Object.entries(u.sb).map(([c, l]) => `<tr><th colspan="2" scope="rowgroup"><b>SB.${c}</b> ${SB[c]}</th></tr>` + l.map(([t, v, n]) => `<tr><td>${t}${n ? ` <small>${n}</small>` : ''}</td><td>${on(v)}</td></tr>`).join('')).join('')}</tbody></table>
    </details>
    <p>Currículum de les Illes Balears, Decret 42/2025.</p>`;
  /* En imprimir la pàgina, la llista de sabers surt oberta */
  const det = caixa.querySelector('details');
  let obert = false;
  addEventListener('beforeprint', () => { obert = det.open; det.open = true; });
  addEventListener('afterprint', () => { det.open = obert; });
})();
