/* Versió «Lectura fàcil» de la unitat del projecte Sistema mecano-elèctric.
   Frases curtes, una idea per frase, paraules difícils explicades amb imatge i pistes als passos.
   Fa servir les peces de ../../lib/versions.js i els simuladors de la unitat. */
{
  const {bloc, passos, mots, sim, tria, frases} = Versions;
  const p = o => o[MAT.p];
  const im = (f, a, c = '') => `<img src="${DIR}${f}.jpg" alt="${a}"${c ? ` class="${c}"` : ''} loading="lazy">`;
  const ic = e => `<span class="emo" aria-hidden="true">${e}</span>`;
  const sv = (d, vb = '0 0 300 300') => `<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;
  const mq = (e, vb = '0 0 460 420', pos = .5) => sv(maq(MAT.p, pos, {e}), vb);
  const peca = i => $$('#pecC figure')[i].querySelector('svg').outerHTML;
  const alerta = t => `<p class="valerta">⚠️ ${t}</p>`, clau = t => `<p class="vclau">${t}</p>`;
  const llista = l => `<ul class="vsi">${l.map(t => `<li>${t}</li>`).join('')}</ul>`;
  const mes = (a, t) => `<p class="vmes"><a class="boto" href="#${a}" data-estandard>${t || 'Vull saber-ne més: versió estàndard'}</a></p>`;

  /* Dibuixos que ja fa la unitat: es copien un pic, sense tornar-los a dibuixar */
  const copia = (botons, dib) => { const b = $$(botons), l = b.map(x => { x.click(); return $(dib).innerHTML; }); b[0].click(); return l; };
  const SOLDA = copia('#guiaSol .gpunts button', '#guiaSol svg'), BONES = copia('#boB button', '#svgBon');

  /* Les mateixes feines que la versió estàndard (mateix ordre), amb frases més curtes */
  const FET = {
    a1: ['He llegit què demana el projecte.', 'Sé explicar el nostre projecte.', 'Tinc el diari obert i signat.'],
    a2: ['He respost les preguntes que em toquen.', 'Tenim tres maquetes d\'altres estudiants.', 'He apuntat d\'on he tret la informació.'],
    a3: ['Sé quin mecanisme farem servir.', 'He mirat les rpm del nostre motor.', 'Hem triat la mida del tambor o del rodet.'],
    a4: ['He dibuixat el meu esbós. Hi he posat el nom.', 'Hem triat un esbós entre tots.', 'El plànol té les mides en mil·límetres.', 'Sé quines peces he de fer jo.', 'El professor ha revisat el plànol i l\'esquema.'],
    a5: ['Sé dibuixar el circuit.', 'He trobat les potes COM i NC.', 'Hem provat el circuit abans de soldar.'],
    a6: ['He fet la peça de pràctica.', 'Les soldadures aguanten quan les estires un poc.', 'Totes les unions estan tapades amb tub.', 'El multímetre xiula a tots els cables.'],
    a7: ['L\'estructura no es mou.', 'La part mòbil es mou bé amb la mà.', 'El motor la mou en els dos sentits.', 'La maqueta s\'atura sola als dos extrems.', 'Els cables tenen etiqueta i estan subjectats.'],
    a8: ['Hem fet cada prova tres vegades.', 'He escrit els errors al diari.', 'Tenim fotos de tots els costats.', 'Hem assajat la prova final.'],
    memoria: ['He omplert tots els apartats de la memòria.', 'El pressupost té preus i enllaços.', 'El diari està complet i signat.', 'He mirat la rúbrica.']
  };
  for (const k in FEINA) if (FET[k].length !== FEINA[k].length) console.error('Lectura fàcil: revisa les feines de ' + k);
  const feines = k => bloc('✅', 'Abans de continuar', `<p>Marca el que ja has fet.</p><div class="vfet">${FET[k].map((t, i) => `<label class="chk"><input type="checkbox" data-k="${k}-${i}"${fet[`${k}-${i}`] ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`);
  /* Les caselles de les dues versions són la mateixa feina */
  document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.k; if (k) $$(`input[data-k="${k}"]`).forEach(x => { x.checked = e.target.checked; }); });

  const vistes = {
    inici: () => bloc('📖', 'Què faràs?', `<div class="vfila"><div>
        <p>Construiràs una <b>maqueta</b> amb el teu equip.</p><p>Una maqueta és un model petit d'una cosa real.</p>
        <p>La maqueta es mourà amb un <b>motor</b>.</p><p>Quan arribi a l'extrem, <b>s'aturarà tota sola</b>.</p></div>${mq(6)}</div>`)
      + bloc('👉', 'Tria el teu projecte', `<p>Prem el dibuix del teu equip.</p>${sim('#v-inici .mat.gran')}`)
      + bloc('🧭', 'Els vuit passos', `<p>Fes els passos en ordre. Comença pel número 1.</p>${sim('#cami')}`)
      + bloc('🆘', 'Si necessites ajuda', passos(['Llegeix el pas una altra vegada, a poc a poc.', 'Prem el botó <b>Una pista</b>.', 'Demana ajuda a una persona del teu equip.', 'Demana ajuda al professor.'])),

    a1: () => bloc('🎯', 'Què ens demanen?', p({
        asc: '<p>Un edifici té dues plantes.</p><p>Hi ha persones que no poden pujar l\'escala.</p><p>L\'edifici necessita un <b>ascensor</b>.</p><p>Has de fer la maqueta de l\'ascensor.</p>',
        cin: '<p>Una cooperativa envasa fruita.</p><p>Les caixes de fruita pesen molt.</p><p>La cooperativa necessita una <b>cinta transportadora</b>.</p><p>La cinta porta les caixes d\'un lloc a un altre.</p><p>Has de fer la maqueta de la cinta.</p>',
        pon: '<p>Un port té dos molls. Entre els molls hi ha aigua.</p><p>Les persones han de passar d\'un moll a l\'altre.</p><p>Els velers també han de passar.</p><p>El port necessita un <b>pont que s\'aixequi</b>.</p><p>Has de fer la maqueta del pont.</p>'}))
      + bloc('📚', 'Paraules importants', mots([
        ['Motor amb reductora', im('f-reductores', 'Tres motors amb reductora'), 'El motor gira. La reductora fa que giri lent i amb força.'],
        ['Interruptor general', peca(1), 'Encén i apaga tota la maqueta.'],
        ['Commutador doble', peca(2), 'Canvia el sentit del motor. El motor gira cap a un costat o cap a l\'altre.'],
        ['Final de carrera', im('f-fc', 'Final de carrera amb palanca', 'sencer'), 'És un botó amb palanca. Quan la maqueta el toca, el motor s\'atura.']]))
      + bloc('🖥️', 'Prova la maqueta', passos([
          'A l\'interruptor general, prem <b>Tancat</b>. Tancat vol dir que passa el corrent.',
          [`Mira com es mou ${Q().mob}. On s'atura?`, [`S'atura quan arriba a l'extrem.`, `${Q().Mob} toca el final de carrera. El final de carrera talla el corrent.`], 'Mira la resposta'],
          `Al commutador doble, prem <b>${Q().B}</b>.`,
          ['Lleva la marca de <b>Amb finals de carrera</b>. Què passa ara?', ['El motor no s\'atura i empeny contra l\'extrem.', 'Es pot rompre. Per això necessitam els finals de carrera.'], 'Mira la resposta']])
        + sim('#labMaq'))
      + bloc('🔗', 'Què mou què?', `<p>Llegeix les peces en ordre. Cada peça fa funcionar la següent.</p>${sim('#cadena')}`)
      + bloc('📏', 'Què ha de tenir la maqueta?', '<h4>El teu projecte</h4>' + llista(p({
          asc: ['Fa 30 cm d\'alt o més.', 'Té dues plantes o més.', 'La cabina puja recta. No s\'encalla.', 'La cabina puja una càrrega. Una càrrega és un pes.', 'La cabina no cau quan el motor s\'atura.'],
          cin: ['Fa 30 cm de llarg o més.', 'La banda és tancada. Fa tota la volta.', 'Té dos rodets. El motor en fa girar un.', 'Porta un objecte d\'un extrem a l\'altre.', 'L\'objecte no cau ni se\'n va cap a un costat.'],
          pon: ['El tauler fa 30 cm o més. El tauler és la part que s\'aixeca.', 'S\'aixeca 70 graus o més. Queda quasi dret.', 'Quan baixa, toca l\'altre moll.', 'Baixat, aguanta un pes.', 'El tauler no cau quan el motor s\'atura.']}))
        + '<h4>Tots els projectes</h4>' + llista(['Un motor amb reductora.', 'Un interruptor general.', 'Un commutador doble.', 'Dos finals de carrera.', 'Cables ordenats i amb etiqueta.']))
      + feines('a1') + mes('a1'),

    a2: () => bloc('🎯', 'Què has de fer?', '<p>Has de cercar informació abans de dibuixar.</p><p>Mira com són les màquines reals.</p><p>Mira també maquetes d\'altres estudiants.</p>')
      + bloc('📚', 'Paraules importants', mots([
        ['Màquina real', im(p({asc: 'f-motorasc', cin: 'f-equipatges', pon: 'f-towerdia'}), p({asc: 'Motor d\'un ascensor', cin: 'Cinta d\'equipatges', pon: 'Tower Bridge de Londres'})), p({asc: 'És el motor d\'un ascensor de veritat.', cin: 'És la cinta de maletes d\'un aeroport.', pon: 'És un pont de Londres. S\'aixeca quan passa un vaixell.'})],
        ['Font', ic('🌐'), 'És el lloc on has trobat la informació. Pot ser una pàgina web, un vídeo o un llibre.'],
        ['Enllaç', ic('🔗'), 'És l\'adreça de la pàgina web. Comença per https.']]))
      + bloc('🖥️', 'Les parts de la màquina', passos(['Prem un número del dibuix.', 'Llegeix com és aquesta part a la màquina real.', 'Llegeix com la pots fer a la teva maqueta.', 'Fes el mateix amb els cinc números.']) + sim('#labReal'))
      + bloc('✍️', 'Escriu el que has trobat', '<p>Completa les frases. Pots mirar els exemples.</p>' + frases('mecano-recerca', [
          [p({asc: 'Un ascensor serveix per...', cin: 'Una cinta transportadora serveix per...', pon: 'Un pont llevadís serveix per...'}), p({asc: 'pujar i baixar persones.', cin: 'portar paquets en una fàbrica.', pon: 'deixar passar vaixells.'})],
          ['Les seves parts són...', p({asc: 'la cabina, el cable, el motor i les guies.', cin: 'la banda, els rodets i el motor.', pon: 'el tauler, la torre i els cables.'})],
          ['Una maqueta que m\'agrada fa servir...', p({asc: 'un motor i un fil que s\'enrotlla.', cin: 'dos tubs i una banda de tela.', pon: 'un fil que estira el tauler.'})],
          ['Jo la faria millor perquè...', 'hi posaria els cables més ordenats.']]))
      + bloc('🌐', 'Apunta les fonts', passos([
          ['Cerca <b>tres maquetes</b> d\'altres estudiants.', ['Escriu aquestes paraules al cercador:', p({asc: '<b>maqueta ascensor motor ESO</b>', cin: '<b>maqueta cinta transportadora ESO</b>', pon: '<b>maqueta pont llevadís motor ESO</b>'}), p({asc: 'En castellà: maqueta ascensor motor ESO.', cin: 'En castellà: maqueta cinta transportadora ESO.', pon: 'En castellà: maqueta puente levadizo motor ESO.'})]],
          'Escriu a la taula què hi has trobat.', ['Copia l\'enllaç de cada pàgina.', ['Prem damunt l\'adreça de la pàgina, a dalt de tot.', 'Prem les tecles <b>Ctrl i C</b> alhora.', 'Torna aquí, prem la casella i prem <b>Ctrl i V</b>.']]]) + sim('#labFon'))
      + feines('a2') + mes('a2'),

    a3: () => bloc('🎯', 'Què és un mecanisme?', `<div class="vfila"><div><p>El motor només sap <b>girar</b>.</p><p>${p({asc: 'La cabina ha de <b>pujar i baixar</b>.', cin: 'La banda ha d\'<b>avançar</b>.', pon: 'El tauler s\'ha d\'<b>aixecar</b>.'})}</p><p>El mecanisme transforma el gir en aquest moviment.</p></div>${mq(4)}</div>`)
      + bloc('📚', 'Paraules importants', mots([
        ['Reductora', im('f-reductores', 'Motors amb reductora'), 'Caixa amb engranatges. Fa que el motor giri lent i amb força.'],
        MAT.p === 'cin' ? ['Rodet', mq(4, '40 205 95 95'), 'Cilindre que gira. La banda passa per damunt.'] : ['Tambor', mq(4, p({asc: '185 5 95 75', pon: '70 25 95 75'})), 'Cilindre que gira. El fil s\'hi enrotlla.'],
        ['Politges i corretja', im('f-politges', 'Politges i corretges'), 'Dues rodes unides amb una goma. Una roda fa girar l\'altra.'],
        ['Cargol sense fi', im('f-sensefi', 'Cargol sense fi i roda'), 'Un cargol que fa girar una roda. La roda no pot fer girar el cargol.']]))
      + bloc('🖥️', 'Compara els mecanismes', passos(['Tria un mecanisme.', `Prem <b>${Q().A}</b> i mira com es mou.`, 'Prem <b>Atura el motor</b>.',
          p({cin: ['L\'objecte es queda quiet?', ['Sí. La cinta és plana i l\'objecte no cau.'], 'Mira la resposta'], asc: ['La cabina cau o aguanta?', ['Amb el <b>cargol sense fi</b> i amb la <b>vis i femella</b>, aguanta.', 'Amb els altres, pot caure. Una reductora forta ho pot evitar.'], 'Mira la resposta'], pon: ['El tauler cau o aguanta?', ['Amb el <b>cargol sense fi</b>, aguanta.', 'Amb els altres, pot caure. Una reductora forta ho pot evitar.'], 'Mira la resposta']})]) + sim('#labMec')
        + clau(p({cin: 'Un consell: «Politges i corretja» és senzill de fer.', asc: 'Un consell: «Tambor i fil» és senzill de fer.', pon: 'Un consell: «Tambor i fil» és senzill de fer.'})))
      + bloc('🐢', 'Ni massa ràpid ni massa lent', `<p>Les <b>rpm</b> són les voltes que fa el motor en un minut.</p><p>El <b>diàmetre</b> és l'amplada del ${p({cin: 'rodet', asc: 'tambor', pon: 'tambor'})}.</p>` + passos(['Prem <b>Prova-ho</b> i mira la velocitat.', ['Mou les barres fins que surti <b>Bona velocitat</b>.', ['Si diu «Massa ràpid», mou les barres cap a l\'esquerra.', 'Si diu «Massa lent», mou les barres cap a la dreta.']], ['Mira les rpm del motor del taller.', ['Cerca l\'etiqueta del motor. Hi ha un número i les lletres rpm.', 'Si no la trobes, demana-ho al professor.']]]) + sim('#labVel'))
      + bloc('✍️', 'Escriu la teva tria', frases('mecano-mecanisme', [['Hem triat el mecanisme...', p({cin: 'de politges i corretja.', asc: 'de tambor i fil.', pon: 'de tambor i fil.'})], ['L\'hem triat perquè...', 'és senzill i el podem fer al taller.']]))
      + feines('a3') + mes('a3'),

    a4: () => bloc('🎯', 'Què has de fer?', passos(['Dibuixa la teva idea.', 'Ensenya-la al teu equip.', 'Triau una idea entre tots.', 'Feis el plànol amb les mides.', 'Ensenyau el plànol i l\'esquema elèctric al professor.']) + alerta('No comencis a construir fins que el professor digui que sí.'))
      + bloc('📚', 'Paraules importants', mots([
        ['Esbós', sv('<rect x="20" y="10" width="200" height="130" fill="#fff" stroke="#000" stroke-width="3"/><path d="M70 125q-3-45 1-92q48-4 96 1q4 45-1 90q-50 4-96 1M88 118q2-22 0-42q30-3 60 1q-2 20 1 41q-30 2-61 0M118 75q1-20 0-41" fill="none" stroke="#666" stroke-width="3.5" stroke-linecap="round"/>', '0 0 240 150'), 'Dibuix ràpid, fet a mà. No cal regle.'],
        ['Plànol', sv(`<g transform="translate(20 -12) scale(.44)">${$('#svgPla').innerHTML}</g>`, '0 0 240 175'), 'Dibuix net, amb regle o ordinador. Hi ha totes les mides.'],
        ['Cota', sv('<rect x="50" y="70" width="140" height="50" fill="#f4cccc" stroke="#000" stroke-width="3"/><path d="M50 45H190M50 36v18M190 36v18" stroke="#0b5394" stroke-width="3"/><text x="120" y="34" text-anchor="middle" font-size="24" font-weight="700" fill="#0b5394">250</text>', '0 0 240 150'), 'Línia amb un número. Diu quant fa la peça, en mil·límetres.'],
        ['Full de processos', ic('📋'), 'Taula amb les peces. Diu qui fa cada peça i amb quines eines.']]))
      + bloc('✏️', 'Fes el teu esbós', passos([
          'Agafa un full i un llapis. Escriu-hi el teu nom.',
          ['Dibuixa l\'estructura. L\'estructura és el que aguanta la maqueta.', p({asc: ['Dibuixa una base, dos costats i una peça a dalt.'], cin: ['Dibuixa una taula llarga amb quatre potes.'], pon: ['Dibuixa els dos molls i una torre.']})],
          [`Dibuixa ${Q().mob}${MAT.p === 'cin' ? ' i la banda' : ''}.`, p({asc: ['La cabina és una capsa. Va entre dues guies.'], cin: ['La banda fa la volta a dos rodets.'], pon: ['El tauler gira per un extrem. L\'altre extrem toca el moll.']})],
          ['Dibuixa el motor i el mecanisme.', ['Mira el dibuix de la maqueta a l\'apartat 1.']],
          ['Dibuixa els dos finals de carrera.', [`Posa'n un ${p({asc: 'a dalt i un a baix', cin: 'a cada extrem', pon: 'dalt la torre i un al moll'})}.`, `${Q().Mob} els ha de tocar quan arriba a l'extrem.`]],
          'Escriu el nom de cada part amb una fletxa.']))
      + bloc('🗳️', 'Triau una idea', passos(['Escriviu el nom de cada esbós.', 'Llegiu cada pregunta en veu alta.', 'Posau un número a cada esbós: <b>1</b> fluix, <b>2</b> bé, <b>3</b> molt bé.', 'Guanya l\'esbós amb més punts.']) + sim('#labDec'))
      + bloc('✍️', 'Explica per què', '<p>Dir «m\'agrada més» no basta. Has de donar un motiu.</p>' + frases('mecano-tria', [['Hem triat aquest esbós perquè...', 'el podem fer amb les eines del taller.'], ['No hem triat els altres perquè...', 'eren massa difícils i no tenim temps.']]))
      + bloc('📐', 'Com ha de ser el plànol?', passos(['Marca una casella.', 'Mira què surt al dibuix.', 'Fes-ho amb les cinc caselles.', 'Mira si el vostre plànol té les mateixes coses.']) + sim('#labPla'))
      + feines('a4') + mes('a4'),

    a5: () => bloc('🎯', 'Què ha de fer el circuit?', '<p>El circuit és el camí del corrent.</p><p>El nostre circuit fa <b>tres coses</b>:</p>' + llista(['Encén i apaga el motor.', 'Canvia el sentit del motor.', 'Atura el motor als extrems.']))
      + bloc('📚', 'Les peces', mots([
        ['Pila', peca(0), 'Dona el corrent. Té un costat positiu (+) i un costat negatiu (-).'],
        ['Interruptor general', peca(1), 'Té dues potes. Obert: no passa corrent. Tancat: sí que passa corrent.'],
        ['Commutador doble', peca(2), 'Té sis potes. Canvia el sentit del motor.'],
        ['Final de carrera', im('f-fc', 'Final de carrera', 'sencer'), 'Té tres potes: COM, NC i NA. Nosaltres feim servir COM i NC.'],
        ['Motor', peca(4), 'Té dues potes. Si canvies els cables, gira al revés.'],
        ['Multímetre', sv(`<svg width="226" height="286" viewBox="18 32 226 286">${$('#svgMul').innerHTML}</svg>`, '0 0 226 286'), 'Diu si dues peces estan ben unides. Si estan unides, xiula.']]))
      + bloc('🖥️', 'Construeix el circuit', '<p>La línia <b>vermella</b> és el camí del corrent.</p>' + passos([
          'Prem <b>1. Motor</b>. El motor gira i no es pot aturar.', 'Prem <b>2. Interruptor</b>. Ara el pots aturar. Prova-ho.', 'Prem <b>3. Commutador</b>. Canvia de la posició A a la posició B.',
          [`Prem <b>4. Finals de carrera</b>. A «Part mòbil», prem <b>${Q().e1}</b>. El motor s'atura?`, ['Sí. El final de carrera ha tallat el corrent.', 'Ara prem <b>Posició B</b>. El motor torna a girar, en l\'altre sentit.'], 'Mira la resposta']]) + sim('#labCir'))
      + bloc('🔌', 'Connecta els nou cables', passos([
          'Desconnecta la pila. Sempre.', 'Mira el cable del dibuix.', ['Posa aquest cable al teu circuit, amb <b>pinces de cocodril</b>.', ['Una pinça de cocodril és un cable amb una pinça a cada punta.', 'Així pots provar el circuit sense soldar.']],
          'Prem <b>Cable següent</b>. Fes-ho nou vegades.', ['Prova el circuit. Va bé?', ['Si no va, no passa res. Torna al cable 1.', 'Mira els cables d\'un en un.', 'Demana a una persona de l\'equip que miri amb tu.'], 'Una pista si no va bé']]) + sim('#labCab')
        + clau('El dibuix mostra el commutador per darrere. Ho veuràs així quan soldis.'))
      + bloc('🔔', 'Troba les potes COM i NC', passos(['Prem <b>COM i NC</b>. El multímetre xiula.', 'Prem la palanca. El multímetre calla.', ['Ara fes-ho amb un final de carrera de veritat.', ['Posa el multímetre al símbol del so.', 'Posa una punta a cada pota.', 'Si xiula i calla quan prems la palanca, són COM i NC.']]]) + sim('#labMul') + alerta('Abans de posar la pila, crida el professor perquè miri el circuit.'))
      + feines('a5') + mes('a5'),

    a6: () => bloc('🎯', 'Què és soldar?', `<div class="vfila"><div><p>Soldar és unir dos metalls.</p><p>Els unim amb un altre metall: l'<b>estany</b>.</p><p>El soldador s'escalfa molt i fon l'estany.</p><p>Quan l'estany es refreda, torna dur. La unió queda feta.</p></div>${im('f-tercera', 'Dues mans solden un cable')}</div>`)
      + bloc('⚠️', 'Seguretat: llegeix-ho abans', llista(['Agafa el soldador només pel <b>mànec</b>. La punta passa de 300 graus.', 'Posa\'t les <b>ulleres</b>. Recull-te els cabells.', 'Obre la finestra. No respiris el fum.', 'Deixa sempre el soldador al seu <b>suport</b>.', 'Desconnecta la <b>pila</b> abans de soldar.', 'Quan acabis, desendolla el soldador i renta\'t les mans.']) + alerta('T\'has cremat? Posa la mà davall l\'aigua fresca de seguida, 20 minuts. Avisa el professor.'))
      + bloc('📚', 'Paraules importants', mots([
        ['Soldador', sv(soldador(25, 165, -32, .95), '0 0 260 200'), 'Eina amb una punta molt calenta.'],
        ['Estany', sv('<g fill="none"><circle cx="110" cy="100" r="52" stroke="#000" stroke-width="42"/><circle cx="110" cy="100" r="52" stroke="#d9d9d9" stroke-width="36"/><circle cx="110" cy="100" r="60" stroke="#999" stroke-width="2"/><circle cx="110" cy="100" r="50" stroke="#999" stroke-width="2"/><circle cx="110" cy="100" r="42" stroke="#999" stroke-width="2"/><path d="M110 170Q190 184 240 130" stroke="#000" stroke-width="9"/><path d="M110 170Q190 184 240 130" stroke="#d9d9d9" stroke-width="5"/></g>', '0 0 260 200'), 'Fil de metall gris. Es fon amb la calor.'],
        ['Pelacables', im('f-pelacables', 'Pelacables i un cable'), 'Eina per llevar el plàstic del cable.'],
        ['Pota', sv(pota(0), '60 130 190 160'), 'Part de metall d\'una peça. Hi soldam el cable.'],
        ['Tub termoretràctil', sv('<path d="M10 75H250" stroke="#000" stroke-width="27"/><path d="M10 75H250" stroke="#cc0000" stroke-width="22"/><rect x="85" y="52" width="90" height="46" rx="3" fill="#333" stroke="#000" stroke-width="3"/>', '0 0 260 150'), 'Tub de plàstic. Amb la calor es fa petit i tapa la unió.']]))
      + bloc('👣', 'Solda en vuit passos', `<p>Pots tenir aquesta pàgina oberta mentre soldes.</p><div class="vtargs">${[
          ['Neteja la punta', 'Passa la punta calenta per l\'esponja humida.', 'Ha de brillar. No la llimis mai.'], ['Posa estany a la punta', 'Fon un poc d\'estany a la punta neta.', 'Ha de quedar platejada.'],
          ['Pela el cable', 'Lleva 8 mm de plàstic i trena els fils.', 'Posa-hi un poc d\'estany.'], ['Passa el cable', 'Primer, posa el tub al cable, ben enrere.', 'Després, passa el cable pel forat i doblega\'l.'],
          ['Escalfa', 'Toca la pota i el cable amb el soldador.', 'Compta: un, dos.'], ['Acosta l\'estany', 'Toca la pota i el cable amb l\'estany.', 'No toquis la punta del soldador amb l\'estany.'],
          ['Retira', 'Primer, retira l\'estany.', 'Després, retira el soldador.'], ['Espera', 'No moguis res durant uns segons.', 'Quan sigui fred, tapa la unió amb el tub.']].map((x, i) => `<div>${sv(SOLDA[i])}<h4>${i + 1}. ${x[0]}</h4><p>${x[1]}</p><p>${x[2]}</p></div>`).join('')}</div>`)
      + bloc('🖥️', 'Prova-ho aquí primer', passos(['Prem <b>Acosta el soldador</b>.', 'Espera que la barra digui <b>l\'estany es fon</b>.', 'Prem <b>Acosta l\'estany</b>.', ['Quan la barra de l\'estany arribi a la zona marcada, retira l\'estany.', ['Torna a prémer el botó de l\'estany per retirar-lo.', 'Després, torna a prémer el botó del soldador.', 'Si no surt bé, prem <b>Una altra vegada</b>.']]]) + sim('#labSol'))
      + bloc('🔍', 'És bona o dolenta?', `<div class="vtargs">${[['Bona', 'Brilla i té forma de con.', 'No la toquis més.'], ['Freda', 'És grisa i té grumolls.', 'Torna-la a escalfar i posa-hi un poc d\'estany.'], ['Amb poc estany', 'L\'estany no tapa la unió.', 'Escalfa-la i posa-hi més estany.'], ['Amb massa estany', 'Sembla una bola.', 'Lleva estany. Demana ajuda al professor.'], ['Amb un pont', 'L\'estany toca dues potes. És perillós.', 'Lleva l\'estany del mig. Demana ajuda al professor.']].map((x, i) => `<div class="${i ? 'mal' : 'be'}">${sv(BONES[i], '0 0 300 260')}<h4>${i ? '✗' : '✓'} ${x[0]}</h4><p>${x[1]}</p><p>${x[2]}</p></div>`).join('')}</div>`)
      + bloc('🪜', 'Primer, una peça de pràctica', '<p>Fes una figura amb fil de coure. Així aprens a soldar abans de tocar el motor.</p>' + passos(['Tria una figura. L\'<b>escala</b> és la més senzilla.', 'Talla els fils de coure.', 'Solda on hi ha un cercle gris.', 'Estira un poc. Si aguanta, està ben feta.']) + sim('#labPra'))
      + bloc('🧩', 'Què heu de soldar al projecte?', llista(['<b>Motor:</b> dues potes.', '<b>Commutador doble:</b> les sis potes.', '<b>Finals de carrera:</b> només COM i NC, a cada un.', '<b>Interruptor general:</b> dues potes.']) + clau('Posa el tub al cable ABANS de soldar. Després ja no hi entra.'.replace('ABANS', 'abans')))
      + feines('a6') + mes('a6'),

    a7: () => {
      const M = p({
        asc: [['Fes l\'estructura', 'Uneix la base, els costats i la peça de dalt.', 'Empeny-la amb la mà. No s\'ha de moure.'], ['Posa les guies i la cabina', 'Les dues guies han d\'estar a la mateixa distància a dalt i a baix.', 'Mou la cabina amb la mà. No s\'ha d\'encallar.'], ['Posa el tambor i el fil', 'El fil va lligat al centre de la cabina.', 'Gira el tambor amb la mà. La cabina puja recta.'], ['Posa el motor', 'Subjecta\'l amb cargols o amb una abraçadora.', 'Connecta la pila al motor. La cabina puja.'], ['Posa el circuit', 'Posa un final de carrera a dalt i un a baix.', 'La cabina s\'atura sola als dos extrems.'], ['Acaba la maqueta', 'Pinta, posa noms i ordena els cables.', 'No hi ha cola ni cables fluixos.']],
        cin: [['Fes l\'estructura', 'Fes dos laterals iguals i uneix-los.', 'Posa-la damunt la taula. No ha de coixejar.'], ['Posa els rodets i la banda', 'La banda fa la volta als dos rodets. Ha d\'estar tibant.', 'Gira un rodet amb la mà. La banda va recta.'], ['Posa les politges', 'Les dues politges han d\'estar en línia recta.', 'Gira la politja amb la mà. La banda avança.'], ['Posa el motor', 'Subjecta\'l amb cargols a l\'estructura.', 'Connecta la pila al motor. La banda es mou.'], ['Posa el circuit', 'Posa un final de carrera a cada extrem.', 'L\'objecte toca la palanca i la cinta s\'atura.'], ['Acaba la maqueta', 'Pinta, posa noms i ordena els cables.', 'No hi ha cola ni cables fluixos.']],
        pon: [['Fes els molls i la torre', 'Uneix els dos molls a la mateixa base.', 'Empeny la torre. El pont no ha de caure.'], ['Posa el tauler', 'El tauler gira amb un eix. L\'eix és una vareta.', 'Aixeca\'l amb la mà. Ha de girar bé.'], ['Posa el tambor i el fil', 'Lliga el fil lluny de l\'eix.', 'Gira el tambor amb la mà. El tauler puja.'], ['Posa el motor', 'Subjecta\'l bé, a dalt de la torre.', 'Connecta la pila al motor. El tauler puja i no cau.'], ['Posa el circuit', 'Posa un final de carrera al moll i un a la torre.', 'El pont s\'atura sol a dalt i a baix.'], ['Acaba la maqueta', 'Pinta, posa noms i ordena els cables.', 'No hi ha cola ni cables fluixos.']]});
      const S = [['Coneix el projecte', ['Forma equip.', 'Tria el projecte amb l\'equip.', 'Escriu el teu nom al diari.'], 'Tens el diari obert.'], ['Dibuixa la teva idea', ['Acaba de cercar informació.', 'Fes el teu esbós.', 'Triau un esbós entre tots.'], 'Tens el teu esbós fet.'], ['Feis el plànol', ['Dibuixau el plànol amb les mides.', 'Dibuixau l\'esquema elèctric.', 'Repartiu les peces.'], 'El professor ha dit que sí.'],
        ['Mesura i talla', ['Marca les peces amb llapis.', 'Talla-les.', 'Llima les vores.'], 'Les peces iguals fan el mateix.'], ['Fes l\'estructura', ['Uneix les peces.', 'Mira els angles amb l\'esquadra.', 'Si no muntes, fes la peça de pràctica de soldadura.'], 'L\'estructura no es mou.'], ['Posa la part mòbil', [p({asc: 'Posa les guies.', cin: 'Posa els rodets.', pon: 'Posa l\'eix.'}), p({asc: 'Posa la cabina.', cin: 'Posa la banda.', pon: 'Posa el tauler.'}), 'Mou-la amb la mà.'], 'Es mou bé amb la mà.'],
        ['Posa el motor', ['Subjecta el motor.', 'Posa el mecanisme.', 'Prova-ho amb la pila.'], 'El motor la mou en els dos sentits.'], ['Prova el circuit', ['Connecta els nou cables amb pinces de cocodril.', 'Encara no soldis res.', 'Prova els finals de carrera.'], 'El motor s\'atura quan toca.'], ['Solda', ['Posa el tub a cada cable.', 'Solda els cables d\'un en un.', 'Prova cada cable amb el multímetre.'], 'El multímetre xiula a cada cable.'], ['Ordena els cables', ['Posa cada final de carrera al seu lloc.', 'Posa etiquetes als cables.', 'Subjecta els cables.'], 'La maqueta s\'atura sola.'], ['Acaba la maqueta', ['Pinta la maqueta.', 'Posa-hi noms i colors.', 'Acabau el pressupost.'], 'La maqueta es pot ensenyar.'],
        ['Fes les proves', ['Fes totes les proves.', 'Arregla el que falli.', 'Feis la prova final davant el professor.'], 'Tens fotos de tots els costats.'], ['Entrega la feina', ['Acaba la memòria.', 'Revisa-la.', 'Entrega la memòria i el diari.'], 'El diari està complet i signat.']];
      return bloc('🎯', 'Què has de fer?', '<p>Has de construir la maqueta per parts.</p><p>Prova cada part abans de fer la següent.</p>')
        + bloc('📚', 'Paraules importants', mots([['Estructura', mq(1), 'La part que aguanta la maqueta.'], ['Part mòbil', mq(p({asc: 2, cin: 2, pon: 2})), `La part que es mou. A la teva maqueta és ${p({asc: 'la cabina', cin: 'la banda', pon: 'el tauler'})}.`], ['Llimar', im('f-llima', 'Una mà llima un tub'), 'Fer llises les vores d\'una peça.'], ['Trepar', im('f-broca', 'Trepant i una peça subjectada'), 'Fer un forat amb el trepant. La peça ha d\'estar ben subjectada.']]))
        + bloc('📅', 'Quina sessió és avui?', '<p>Prem el número de la sessió.</p>' + tria('Sessions', S.map((s, i) => [`S${i}`, `<h4>Sessió ${i}. ${s[0]}</h4>${passos(s[1])}<p class="vclau">Has acabat quan: ${s[2].replace(/^./, c => c.toLowerCase())}</p>`])) + clau('Els darrers 7 minuts: omple el diari, recull i neteja la taula. Després, el professor signa el diari.'))
        + bloc('👣', 'Munta la maqueta en sis passos', `<div class="vtargs">${M.map((x, i) => `<div>${mq(i + 1)}<h4>${i + 1}. ${x[0]}</h4><p>${x[1]}</p><p><b>Prova:</b> ${x[2]}</p></div>`).join('')}</div>`)
        + bloc('🖥️', 'On va el final de carrera?', `<p>El motor no s'atura de cop. Encara avança un poc.</p><p>Per això el final de carrera va <b>un poc abans</b> de l'extrem.</p>` + passos(['Prem <b>Prova</b>. La peça pica contra el topall?', ['Canvia la distància i torna a provar.', ['Si pica, mou la barra de la distància cap a la dreta.', 'Si s\'atura massa prest, mou-la cap a l\'esquerra.']], 'Repeteix fins que surti <b>S\'atura bé</b>.']) + sim('#labFc'))
        + bloc('⚠️', 'Normes del taller', llista(['Demana permís per fer servir la serra, el trepant, la làser i la impressora 3D.', 'Posa\'t les ulleres. Recull-te els cabells.', 'Desconnecta la pila abans de tocar els cables.', 'No aguantis mai una peça amb la mà quan trepes.']))
        + feines('a7') + mes('a7');
    },

    a8: () => bloc('🎯', 'Què has de fer?', '<p>Has de provar la maqueta.</p><p>És <b>normal</b> que falli. Totes les maquetes fallen al principi.</p><p>Si falla, cerca la causa, arregla-la i escriu-ho.</p>')
      + bloc('📝', 'Fes les proves', passos(['Llegeix la primera prova de la taula.', 'Fes la prova <b>tres vegades</b>.', 'Si va bé, tria <b>✓ Bé</b>. Si no va bé, tria <b>✗ Falla</b>.', ['Si falla, escriu què has canviat.', ['Exemple: «El cable estava fluix. L\'hem tornat a soldar.»']]]) + sim('#labPro'))
      + bloc('🔧', 'Què no funciona?', '<p>Tria el problema. Mira les causes en ordre.</p>' + tria('Problemes', [
          ['🔇 El motor no gira', ['Connecta el motor directament a la pila.', 'Si gira, el motor va bé. L\'error és als cables.', 'Desconnecta la pila.', 'Mira cada cable amb el multímetre. Ha de xiular.', 'Mira els finals de carrera. Els cables van a COM i NC.']],
          ['💥 No s\'atura', ['Encén la maqueta.', 'Prem un final de carrera amb el dit.', 'Si no s\'atura, prem l\'altre.', 'Si s\'atura amb l\'altre, desconnecta la pila.', 'Canvia de lloc els dos cables del motor.']],
          ['➡️ Només va en un sentit', ['Desconnecta la pila.', 'Mira si un final de carrera ha quedat premut.', 'Mira les soldadures del commutador.', 'Prova els cables d\'aquest sentit amb el multímetre.']],
          ['🔥 S\'escalfa', ['Desconnecta la pila ara mateix.', 'Avisa el professor.', 'Cerca dues potes que es toquen.', 'Mira si hi ha estany entre dues potes.']],
          ['🐌 No té força', ['Prova la maqueta sense càrrega.', 'Si va bé, falta força.', p({asc: 'Posa un tambor més petit.', cin: 'Posa una politja petita al motor i una de gran al rodet.', pon: 'Posa un tambor més petit.'}), 'Canvia la pila per una de nova.']],
          p({asc: ['🛗 La cabina s\'encalla', ['Desconnecta la pila.', 'Lleva el fil i mou la cabina amb la mà.', 'Si s\'encalla, mesura la distància entre les guies.', 'Lleva la cola o les estelles de les guies.']], cin: ['🎞️ La banda no va bé', ['Desconnecta la pila.', 'Estira un poc més la banda.', 'Posa goma al rodet del motor.', 'Mira si els dos rodets estan rectes.']], pon: ['🌉 El tauler no puja', ['Desconnecta la pila.', 'Aixeca el tauler amb un dit. Ha de girar bé.', 'Lliga el fil més lluny de l\'eix.', 'Si hi ha dos fils, han de ser iguals.']]})
        ].map(x => [x[0], `<h4>${x[0].replace(/^\S+ /, '')}</h4>${passos(x[1])}`])))
      + bloc('🏁', 'La prova final', '<p>Feis la prova davant el professor. La maqueta ha de fer això:</p>' + llista(p({
          asc: ['S\'encén amb l\'interruptor general.', 'Puja la càrrega i s\'atura sola a dalt.', 'La cabina no cau.', 'Baixa la càrrega i s\'atura sola a baix.'], cin: ['S\'encén amb l\'interruptor general.', 'Porta l\'objecte a un extrem i s\'atura sola.', 'Torna a l\'altre extrem i s\'atura sola.', 'La banda va recta.'], pon: ['S\'encén amb l\'interruptor general.', 'S\'aixeca 70 graus o més i s\'atura sol.', 'El tauler no cau.', 'Baixa, toca l\'altre moll i s\'atura sol.']})))
      + bloc('🗣️', 'Explica el circuit', '<p>El professor et demanarà com funciona. Prepara la resposta aquí.</p>' + frases('mecano-explica', [['El corrent surt de...', 'la pila.'], ['El commutador serveix per...', 'canviar el sentit del motor.'], ['La maqueta s\'atura sola perquè...', `${Q().mob} toca el final de carrera i talla el corrent.`]]))
      + feines('a8') + mes('a8'),

    memoria: () => bloc('🎯', 'Com es posa la nota?', sim('#v-memoria .aval') + '<p>La nota de <b>construcció</b> és de tot l\'equip.</p><p>La nota de <b>memòria</b> i la de <b>participació</b> són només teves.</p>')
      + bloc('📚', 'Paraules importants', mots([['Memòria tècnica', ic('📘'), 'Document que explica tot el projecte. Cada persona fa la seva.'], ['Diari de projecte', ic('📓'), 'Quadern on escrius què has fet cada dia.'], ['Pressupost', ic('🧮'), 'Taula amb els preus de les peces.'], ['Rúbrica', ic('📊'), 'Taula que diu com es posa la nota.']]))
      + bloc('📓', 'Escriu el diari', '<p>Fes-ho els darrers 7 minuts de cada sessió.</p>' + frases('mecano-diari', [['Avui jo he...', 'serrat dues peces de fusta i les he llimades.'], ['Els meus companys han...', 'soldat els cables del motor.'], ['Hem tingut aquest problema:', 'el motor girava al revés.'], ['Ho hem resolt així:', 'hem canviat de lloc els dos cables del motor.']]) + alerta('Cada dia sense signar perds 1 punt. Demana la signatura abans de sortir.'))
      + bloc('📘', 'Què va a la memòria?', '<p>Prem un apartat per saber què has d\'escriure.</p>' + tria('Apartats de la memòria', [
          ['1. Plantejament', ['Explica què us han demanat.', 'Escriu què ha de tenir la maqueta.'], 'Ho trobaràs a <a href="#a1">El repte</a>.'],
          ['2. Recerca', ['Explica com és la màquina real.', 'Escriu tres maquetes d\'altres estudiants.', 'Copia els enllaços.'], 'Ho trobaràs a <a href="#a2">Recerca</a>.'],
          ['3.1. Disseny', ['Posa una foto del teu esbós.', 'Explica per què heu triat la idea.', 'Posa el plànol amb les mides.'], 'Ho trobaràs a <a href="#a4">El disseny</a>.'],
          ['3.2. Circuit', ['Posa l\'esquema elèctric.', 'Explica com funciona.', 'Esborra l\'apartat 3.2.2. No feim cap programa.'], 'Ho trobaràs a <a href="#a5">El circuit</a>.'],
          ['4. Construcció', ['Escriu les peces, els materials i les eines.', 'Copia el que has escrit al diari.', 'Posa-hi fotos.', 'Afegeix el pressupost.'], 'Ho trobaràs a <a href="#a7">La construcció</a>.'],
          ['5. Resultat', ['Posa fotos de la maqueta acabada.', 'Posa una foto del circuit.'], 'Demana permís abans de fer fotos.'],
          ['6. Conclusions', ['Escriu les proves que heu fet.', 'Escriu els errors i com els heu arreglat.', 'Digues què faries millor.'], 'Ho trobaràs a <a href="#a8">Les proves</a>.']].map(x => [x[0], `<h4>${x[0]}</h4>${passos(x[1])}<p>${x[2]}</p>`])))
      + bloc('🧮', 'El pressupost', passos(['Cerca el preu de cada peça a Internet.', 'Escriu el preu a la taula.', 'Guarda l\'enllaç de la botiga.', 'La taula suma els preus tota sola.']) + sim('#labPre'))
      + bloc('📊', 'Què mirarà el professor?', llista(['La maqueta és forta i no es mou.', p({asc: 'La cabina va recta.', cin: 'La banda va recta i està tibant.', pon: 'El tauler gira bé i toca l\'altre moll.'}), 'El motor està ben subjectat.', 'El circuit s\'atura als dos extrems.', 'Els cables estan ordenats.', 'Heu fet les proves i heu arreglat els errors.', 'La maqueta està neta i ben acabada.', 'Hi ha idees vostres.']))
      + bloc('📎', 'Documents', `<p>S'obren amb el compte del centre.</p>${sim('#v-memoria .docs3')}`)
      + feines('memoria') + mes('memoria')
  };

  /* Missatges dels simuladors, amb frases més senzilles. A l'esquerra, el text exacte de la versió estàndard */
  const TEXTOS = [
    ['L\'interruptor general és obert i no hi ha corrent.', 'L\'interruptor general és obert. No passa corrent.'],
    ['Ningú no li talla el corrent: s\'escalfa i qualque cosa es romprà. Per això calen els finals de carrera.', 'El motor s\'escalfa i es pot rompre.'],
    ['Ara canviau el commutador: en sentit contrari, sí que arrenca.', 'Ara canvia el commutador. La maqueta tornarà enrere.'],
    ['A la vostra maqueta', 'A la teva maqueta'],
    ['Ara aturau el motor.', 'Ara atura el motor.'], ['Ràpid: cada volta recull tot el perímetre del tambor.', 'Va ràpid.'], ['Va molt a poc a poc, però amb molta força.', 'Va lent, però amb molta força.'],
    ['Una <b>reductora</b> forta al motor ho pot frenar: comprovau-ho amb càrrega.', 'Una <b>reductora</b> forta ho pot evitar.'], ['Per molt que pesi', 'Encara que pesi'],
    ['En una cinta horitzontal no cau res. Si és inclinada, l\'objecte pot tirar la banda enrere.', 'La cinta és plana. L\'objecte no cau.'], ['Aquí, un final de carrera hauria d\'aturar el motor.', 'Aquí hi va un final de carrera.'],
    ['Massa ràpid: arribarà als extrems amb molta força i costarà que s\'aturi al lloc. Baixau les rpm o el diàmetre.', '<b>Massa ràpid.</b> Mou les barres cap a l\'esquerra.'],
    ['Massa lent: la prova es farà eterna. Pujau les rpm o el diàmetre.', '<b>Massa lent.</b> Mou les barres cap a la dreta.'], ['Bona velocitat: es veu el moviment i s\'atura bé.', '<b>✓ Bona velocitat.</b>'],
    ['Posau el nom de cada esbós i puntuau-lo entre tots. Parlau-ne: el número és l\'excusa per discutir-ho.', 'Encara no hi ha cap número.'], ['Mirau la primera fila: el que compleix les condicions va davant.', 'Mirau la primera fila. Guanya el que té més punts en aquesta fila.'],
    ['Quin altre esbós ho resol millor? Copiau-ne la idea.', 'Mirau si un altre esbós ho fa millor.'], ['Mirau si podeu afegir-hi qualque bona idea dels altres.', 'Hi podeu afegir idees dels altres esbossos.'],
    ['Línia gruixuda i contínua. Dibuixat a <b>escala</b>, amb regle o amb ordinador.', 'És la forma de la maqueta. Fes-la amb regle o amb ordinador.'], ['Totes les mides en <b>mil·límetres</b>, sense escriure «mm» a cada una. Línia fina, sense creuar-se.', 'Són les mides. Van en <b>mil·límetres</b>.'],
    ['On va cada eix. Si aquí no hi cap, a la maqueta tampoc.', 'Dibuixa on van el motor i el mecanisme.'], ['Dibuixau-los amb la part mòbil als <b>dos extrems</b>. És el que més s\'oblida.', 'Dibuixa\'n un a cada extrem. No te n\'oblidis.'], ['Títol, vista, escala, equip i data. Un plànol sense nom no és de ningú.', 'Escriu el títol, l\'escala, els noms de l\'equip i la data.'],
    ['El corrent surt del positiu, passa pel motor i torna al negatiu. El motor gira, però no el podeu aturar ni canviar de sentit.', 'El corrent surt del costat positiu de la pila. Passa pel motor. Torna al costat negatiu.'],
    ['Va just després de la pila. Obert, no hi ha corrent enlloc: és la vostra <b>seguretat</b>.', 'Va just després de la pila. Si és obert, no passa corrent.'],
    ['Mirau els cables que es creuen: en la posició B, el corrent entra al motor per <b>l\'altra pota</b>.', 'En la posició B, el corrent entra al motor per <b>l\'altra pota</b>. El motor gira al revés.'],
    ['Un a cada camí. Quan es prem, talla <b>el seu sentit</b> i deixa lliure el contrari.', 'N\'hi ha dos. Cada un atura el motor en <b>un sentit</b>.'],
    ['prem el final de carrera i talla el camí A. Canviau el commutador: el camí B continua viu.', 'prem el final de carrera. El motor s\'atura. Prem la posició B per tornar.'], ['prem el final de carrera i talla el camí B. Canviau el commutador: el camí A continua viu.', 'prem el final de carrera. El motor s\'atura. Prem la posició A per tornar.'],
    ['directe a l\'altra pota del <b>centre</b>', 'a l\'altra pota del <b>centre</b>'], ['La del mig, NA, queda lliure.', 'No posis res a la pota NA.'], ['M1 també en té dos. Ja teniu els <b>nou cables</b>.', 'M1 també en té dos. Ja tens els <b>nou cables</b>.'],
    ['En repòs, el corrent <b>passa</b>. Ara premeu la palanca.', 'El corrent <b>passa</b>. Ara prem la palanca.'], ['Premut, <b>es talla</b>. Són les potes que volem: COM i NC.', 'El corrent <b>no passa</b>. Són les potes bones: COM i NC.'],
    ['NA només s\'uneix a COM quan es prem. Al nostre circuit no serveix.', 'La pota NA no ens serveix.'], ['En repòs, NA està separada: el motor no arrencaria.', 'La pota NA no ens serveix.'], ['NC i NA no s\'uneixen mai entre elles. Heu de canviar una punta.', 'Aquestes dues potes no s\'uneixen mai. Prem COM i NC.'],
    ['Per on començau?', 'Comença.'], ['Acostau una eina. Tornau a prémer el botó per retirar-la.', 'Prem «Acosta el soldador».'], ['Esperau que l\'estany es pugui fondre.', 'Espera un poc.'], ['Ara, acostau l\'estany.', 'Ara, prem «Acosta l\'estany».'],
    ['Retirau-lo quan arribi a la zona verda.', 'Retira\'l quan arribi a la zona verda.'], ['Doncs retirau el soldador.', 'Ara, retira el soldador.'], ['No ho mogueu.', 'No ho moguis.'], ['Peces calentes, estany just i cap moviment. Així s\'han de fer totes.', 'Molt bé. Fes-les totes així.'],
    ['L\'estany ha caigut damunt metall fred: fa grumolls i no s\'aferra. Escalfau primer la unió.', 'La unió era freda. Primer, escalfa la unió.'], ['El cable queda mig a l\'aire i es despendrà. Aportau-ne un poc més.', 'Posa-hi un poc més d\'estany.'],
    ['Una bola gran amaga la unió i pot tocar la pota veïna. Amb la meitat n\'hi ha prou.', 'Posa-hi menys estany.'], ['Heu tingut el soldador massa temps. El plàstic del motor o de l\'interruptor es fon.', 'Has tingut el soldador massa temps. Retira\'l abans.'], ['Heu retirat el soldador abans que l\'estany. L\'ordre és al revés.', 'Primer, retira l\'estany. Després, retira el soldador.'],
    ['Premeu «Prova».', 'Prem «Prova».'], ['Mirau on s\'atura.', 'Mira on s\'atura.'], ['El final de carrera talla massa tard. Allunyau-lo del topall o feis que la part mòbil vagi més lenta.', 'Mou la barra de la distància cap a la dreta.'],
    ['per arribar. Acostau-lo al topall.', 'per arribar. Mou la barra de la distància cap a l\'esquerra.'], ['de marge. Ara marcau-ne la posició i estrenyeu els cargols.', 'fins a l\'extrem. Molt bé.'],
    ['Ja podeu demanar la prova final.', 'Ja podeu fer la prova final.'], ['Ara arreglau:', 'Ara, arregla això:'], ['Escriviu la causa i què heu canviat: també va al diari.', 'Escriu què has canviat.'], ['Tornau a fer la prova després del canvi.', 'Després, torna a fer la prova.'], ['Començau per les que es fan sense càrrega.', 'Comença per la primera.'],
    ['Cercau-los en una botiga i guardau l\'enllaç.', 'Cerca\'ls en una botiga.'], ['A la plantilla hi van també la imatge i l\'enllaç de cada ítem.', 'Ara, copia\'ls a la plantilla.']];

  Versions.registra('facil', {nom: 'Lectura fàcil', vistes, despres: pintaAvanc,
    textos: ['#mqOut,#reOut,#meOut,#veOut,#deOut,#plOut,#ciT,#ciOut,#caOut,#muOut,#soOut,#fcOut,#poOut,#prOut', TEXTOS],
    /* Com s'han de llegir en veu alta algunes abreviatures */
    pronuncia: [[/\bNC\b/g, 'ena ce'], [/\bNA\b/g, 'ena a'], [/\brpm\b/g, 'erra pe ema'], [/(\d) mm\b/g, '$1 mil·límetres'], [/(\d) cm\b/g, '$1 centímetres'], [/\(\+\)|\(-\)/g, ''], [/\b3D\b/g, 'tres de'], [/https/g, 'hac te te pe esse'], [/[✓✗⚠️🔊💡]/gu, '']]});
  /* Quan canvia el projecte de l'equip, els textos també */
  escolta.push(() => { if (Versions.actual() === 'facil') Versions.repinta(); });
}
