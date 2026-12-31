/* Apartat «Avaluació» de cada unitat (vista avaluacio): criteris, activitats que s'avaluen i sabers bàsics.
   Cada criteri surt una sola vegada, amb les activitats que l'avaluen.
   A la unitat:  <div class="avalua" id="curriculum" data-unitat="electronica-analogica"></div>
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
    },
    'secure-the-egg': {
      ca: ['1.2', '1.3', '2.1', '2.2', '3.1', '3.2', '6.1'],
      sb: {
        A1: [
          ["Estratègies de gestió de projectes col·laboratius que incentivin la participació, l'aportació d'idees i el repartiment de rols.", 'a4'],
          ['Tècniques de resolució de problemes iteratives que permetin, en tot moment, revisar i redissenyar qualsevol part del projecte (diagrames de flux, diagrames Gantt, sistemes Kanban, ús d\'aplicacions específiques, etc.).', 'a1 a4 a5'],
          ['Plantejament de projectes col·laboratius o cooperatius, assignant diferents rols.', 'a4'],
          ["Tècniques d'ideació clàssiques: pluja d'idees, anàlisi d'objectes, veig-pens-em deman, capells per pensar, debat, role-playing… entre d'altres.", 'a1']
        ],
        A2: [["Estratègies clau per a la selecció de materials en el disseny i fabricació d'un producte. Propietats mecàniques, físiques, químiques, tèrmiques i magnètiques. Criteris econòmics, de sostenibilitat, disponibilitat, etc.", 'a2']],
        A3: [['Fabricació manual i mecànica.', 'a5']],
        A4: [
          ['Presentació i difusió del projecte. Elements, tècniques i eines.', 'a8'],
          ["Comunicació de les idees i els resultats d'un projecte de manera clara i estructurada, utilitzant diferents formats digitals per arribar a diferents públics.", 'a7 a8'],
          ["Tècniques de presentació per adaptar el discurs al públic de manera eficient com ara el discurs de l'ascensor, l'anunci publicitari o l'storytelling.", 'a8'],
          ["Habilitats comunicatives com l'ús d'una entonació adequada, gestió del temps, adaptació del discurs a l'audiència, i l'ús d'un llenguatge inclusiu, evitant estereotips sexistes i promovent la igualtat.", 'a8']
        ],
        D1: [["Selecció de materials que minimitzin l'impacte ambiental i afavoreixin el reciclatge o la reutilització.", 'a1 a2']]
      }
    },
    'electricitat': {
      ca: ['3.1'],
      sb: {B1: [
        ['Components bàsics, simbologia, anàlisi i muntatge físic i simulat de circuits elementals.', 'a1 a3 a7 a8'],
        ['Instruments de mesura.', 'a2']
      ]}
    },
    'electronica-digital': {
      ca: ['3.1', '5.1'],
      sb: {B2: [
        ['Sistemes de numeració (sistema binari, hexadecimal, decimal) i conversió entre sistemes.', 'a3'],
        ["Introducció a l'àlgebra de Boole: operacions lògiques, portes lògiques i propietats.", 'a4'],
        ['Funcions lògiques, taules de la veritat.', 'a2 a4'],
        ['Simplificació de funcions (mètode algebraic i de Karnaugh).', 'a4 a5'],
        ['Implementació de portes lògiques amb circuits físics i simulacions.', 'a4', 'A la unitat es treballa amb simulacions.'],
        ["Aplicacions quotidianes i industrials de l'electrònica digital.", 'a1']
      ]}
    },
    'pneumatica-hidraulica': {
      ca: ['3.1', '4.1'],
      sb: {B3: [
        ['Principis bàsics: pressió, cabal, equació de continuïtat, principi de Pascal.', 'a2 a3'],
        ['Simbologia pneumàtica i hidràulica bàsica.', 'a4'],
        ["Funcionament d'un circuit pneumàtic i hidràulic. Simuladors.", 'a5'],
        ['Aplicacions dels circuits pneumàtics i hidràulics.', 'a1']
      ]}
    },
    'sistemes-automatics': {
      ca: ['4.1', '5.1', '6.1'],
      sb: {
        C1: [['Identificació i funcionament de components de sistemes de control programat: placa controladora, actuadors, sensors i elements de control (bucle obert, bucle tancat, comparador, planta…).', 'a1 a2 a3 a4']],
        C3: [
          ['Telecomunicacions en sistemes de control digital.', 'a6'],
          ['Internet de les coses (IoT), aparells connectats a Internet. Sensors i recopilació de dades. Elements, comunicacions i control.', 'a6']
        ]
      }
    },
    'robotica': {
      ca: ['4.1', '5.1'],
      sb: {
        B4: [['Elements mecànics, electrònics i pneumàtics aplicats a la robòtica. Muntatge físic o simulat.', 'a2 a3']],
        C4: [
          ["Disseny de robots senzills que puguin obtenir dades de l'entorn proper.", 'a3 a5'],
          ["Simulació o construcció de robots que puguin interactuar amb l'entorn.", 'a4 a5'],
          ['Simulació o control de sistemes automàtics que resolguin necessitats detectades.', 'a5']
        ]
      }
    },
    'disseny-fabricacio-digital': {
      ca: ['1.1', '1.2', '1.3', '2.2', '6.1', '6.3'],
      sb: {
        A3: [
          ['Eines de disseny assistit per computador (2D i 3D). Representació de figures i diferents peces aplicades a projectes. Fabricació d\'elements dels projectes.', 'a2'],
          ['Fases en la fabricació: disseny, selecció i adquisició de matèries primes, processament i transformació, muntatges i construcció, control i gestió de qualitat, embalatge i transport.', 'a1'],
          ['Fabricació manual i mecànica.', 'a1'],
          ["Tècniques de fabricació digital. Diferents formats d'imatges.", 'a1'],
          ["Fases per a la impressió en 3D: biblioteques d'imatges 3D, disseny assistit per ordinador o editor d'imatges 3D i laminador.", 'a1 a2 a3'],
          ['Impressió en tres dimensions. Maquinari (Impressora 3D).', 'a3'],
          ["Disseny i fabricació d'objectes amb talladora làser.", 'a6'],
          ['Aplicacions pràctiques de tècniques de fabricació digital.', 'a3 a5 a6']
        ],
        A4: [["Comunicació de les idees i els resultats d'un projecte de manera clara i estructurada, utilitzant diferents formats digitals per arribar a diferents públics.", 'repte']],
        D4: [['Col·laboració en projectes tecnològics a través de plataformes obertes, on qualsevol persona pot contribuir, compartir coneixements i desenvolupar solucions.', 'a1 repte']]
      }
    },
    'intelligencia-artificial': {
      ca: ['4.1', '4.2'],
      sb: {C2: [['Introducció a la intel·ligència artificial: aplicacions bàsiques.', 'a1 a2 a3']]}
    },
    'tecnologia-sostenible': {
      ca: ['2.1', '5.1', '6.2'],
      sb: {
        A2: [
          ["Cicle de vida d'un producte.", 'a2'],
          ['Etapes del cicle: desenvolupament, introducció, creixement, maduresa i declivi.', 'a2'],
          ["Objectiu de l'anàlisi del cicle de vida d'un producte.", 'a2'],
          ["Estratègies clau per a la selecció de materials en el disseny i fabricació d'un producte. Propietats mecàniques, físiques, químiques, tèrmiques i magnètiques. Criteris econòmics, de sostenibilitat, disponibilitat, etc.", 'a3']
        ],
        D1: [
          ["Selecció de materials que minimitzin l'impacte ambiental i afavoreixin el reciclatge o la reutilització.", 'a3'],
          ['Optimització dels processos tecnològics per reduir el consum de recursos i la generació de residus.', 'a3'],
          ["Creació de productes que integrin l'ecodisseny, facilitant-ne la reparació, reutilització i el reciclatge.", 'a2']
        ],
        D2: [["Aplicació de sistemes i tecnologies eficients que optimitzin l'ús d'energia en la construcció i funcionament dels espais o habitatges.", 'a4']]
      }
    },
    'segona-vida': {
      ca: ['2.1', '2.2', '3.2', '6.1'],
      sb: {
        A1: [["Tècniques d'ideació clàssiques: pluja d'idees, anàlisi d'objectes, veig-pens-em deman, capells per pensar, debat, role-playing… entre d'altres.", 'a2 a3']],
        A2: [
          ["Cicle de vida d'un producte.", 'a2'],
          ['Etapes del cicle: desenvolupament, introducció, creixement, maduresa i declivi.', 'a2'],
          ["Objectiu de l'anàlisi del cicle de vida d'un producte.", 'a2']
        ],
        A3: [['Fabricació manual i mecànica.', 'a3 a4']],
        A4: [['Presentació i difusió del projecte. Elements, tècniques i eines.', 'a4']],
        D1: [["Creació de productes que integrin l'ecodisseny, facilitant-ne la reparació, reutilització i el reciclatge.", 'a1 a3 a4']]
      }
    },
    'gegant-de-vidre': {
      ca: ['1.1', '3.2', '5.1', '6.1', '6.2', '6.3'],
      sb: {
        A1: [
          ["Estratègies de gestió de projectes col·laboratius que incentivin la participació, l'aportació d'idees i el repartiment de rols.", 'a1 a4'],
          ["Estudi de necessitats del centre, locals, regionals, etc. Plantejament de projectes col·laboratius o cooperatius.", 'a4']
        ],
        A4: [["Habilitats comunicatives com l'ús d'una entonació adequada, gestió del temps, adaptació del discurs a l'audiència, i l'ús d'un llenguatge inclusiu, evitant estereotips sexistes i promovent la igualtat.", 'a6']],
        C2: [['Introducció a la intel·ligència artificial: aplicacions bàsiques.', 'a6']],
        D1: [['Sostenibilitat i accessibilitat en la selecció de materials i disseny de processos, de productes i sistemes tecnològics.', 'a2 a3']],
        D2: [["Aplicació de sistemes i tecnologies eficients que optimitzin l'ús d'energia en la construcció i funcionament dels espais o habitatges.", 'a2 a5']],
        D3: [["Ús eficient i responsable de recursos energètics i materials, per minimitzar l'impacte ambiental i promoure solucions com els transports nets (elèctrics, híbrids, etc.) i el foment del transport públic o altres alternatives sostenibles.", 'a3']],
        D4: [
          ['Col·laboració en projectes tecnològics a través de plataformes obertes, on qualsevol persona pot contribuir, compartir coneixements i desenvolupar solucions.', 'a4'],
          ["Aplicació dels coneixements tecnològics en activitats de voluntariat per millorar la comunitat, com ara l'ensenyament de competències digitals o la creació de solucions tecnològiques que responguin a necessitats socials (Objectius de Desenvolupament Sostenible).", 'a4']
        ]
      }
    },
    'ciutats-segle-xxi': {
      ca: ['3.2', '6.2', '6.3'],
      sb: {D3: [
        ["Relació de mobilitat entre el moviment de les persones i els productes d'un lloc a un altre, incloent-hi diferents tipus de vehicles, infraestructures i tecnologies associades, com també l'impacte sobre la societat i l'economia.", 'a2'],
        ["Ús eficient i responsable de recursos energètics i materials, per minimitzar l'impacte ambiental i promoure solucions com els transports nets (elèctrics, híbrids, etc.) i el foment del transport públic o altres alternatives sostenibles.", 'a2']
      ], D4: [
        ['Col·laboració en projectes tecnològics a través de plataformes obertes, on qualsevol persona pot contribuir, compartir coneixements i desenvolupar solucions.', 'a3'],
        ["Aplicació dels coneixements tecnològics en activitats de voluntariat per millorar la comunitat, com ara l'ensenyament de competències digitals o la creació de solucions tecnològiques que responguin a necessitats socials (Objectius de Desenvolupament Sostenible).", 'a3']
      ]}
    },
    'robosub': {
      ca: ['1.2', '1.3', '2.2', '3.1', '3.2', '4.1', '6.1'],
      sb: {
        A1: [
          ["Estratègies de gestió de projectes col·laboratius que incentivin la participació, l'aportació d'idees i el repartiment de rols.", 'a1'],
          ['Tècniques de resolució de problemes iteratives que permetin, en tot moment, revisar i redissenyar qualsevol part del projecte (diagrames de flux, diagrames Gantt, sistemes Kanban, ús d\'aplicacions específiques, etc.).', 'a7']
        ],
        A3: [['Fabricació manual i mecànica.', 'a2 a4 a5']],
        A4: [['Presentació i difusió del projecte. Elements, tècniques i eines.', 'lliurables']],
        B4: [['Elements mecànics, electrònics i pneumàtics aplicats a la robòtica. Muntatge físic o simulat.', 'a4 a5']],
        C1: [['Identificació i funcionament de components de sistemes de control programat: placa controladora, actuadors, sensors i elements de control (bucle obert, bucle tancat, comparador, planta…).', 'a5 a6']],
        C4: [["Simulació o construcció de robots que puguin interactuar amb l'entorn.", 'a6 a7']]
      }
    }
  };
  /* Avaluació de cada unitat, segons la programació didàctica.
     dem: què ha de saber fer l'alumnat, per criteri. act: [activitat, què es valora, equip o individual, criteris] */
  const AVALUACIO = {
    'secure-the-egg': {
      dem: {
        '1.2': "Treballar en equip durant tot el projecte: complir la teva part, cooperar i proposar millores després de cada prova.",
        '1.3': "Planificar les tasques, cercar informació i triar el disseny amb arguments.",
        '2.1': "Analitzar el dispositiu: quina necessitat resol, com funciona i què en pots millorar.",
        '2.2': "Construir un dispositiu que protegeixi l'ou, amb les eines i els materials adequats.",
        '3.1': "Documentar el projecte amb vocabulari tècnic, plànols i taules.",
        '3.2': "Explicar la vostra solució amb claredat i dins del temps previst.",
        '6.1': "Aprofitar i reutilitzar els materials, i treballar amb seguretat al taller."
      },
      /* pes: percentatge de la nota. rub: clau a window.RUBRIQUES. doc: rúbrica a Drive */
      act: [
        ['Construcció del dispositiu', "Que superi el repte, la qualitat del muntatge, l'aprofitament dels materials i les millores.", 'En equip', '2.2 6.1',
          {pes: 35, ico: '🔨', fas: "Construïu el dispositiu, en feis proves prèvies i el professorat el deixa caure des d'almenys dos pisos.", mira: 'a2 a5', rub: 'construccio', doc: '1tjJx1m61mEjYuTdle25x5UQ4gNnPgUY5Fsb0fML5lU4'}],
        ['Memòria tècnica', "L'estructura, el vocabulari tècnic, la planificació, la justificació del disseny i l'anàlisi dels resultats.", 'En equip', '1.3 2.1 3.1',
          {pes: 30, ico: '📘', fas: "Explicau tot el procés sobre la plantilla: disseny, construcció, pressupost, proves i millores. L'entregau en PDF.", mira: 'a3 a4 a6 a7', rub: 'memoria', doc: '1fVAN9LM3egTRocgyOIuZ3l4EFDxbi1_57H6zeQJeeIA'}],
        ["Treball a l'aula-taller", "La participació, l'autonomia, la cooperació i l'ús segur de les eines.", 'Individual', '1.2 6.1',
          {pes: 20, ico: '🧤', fas: 'El professorat observa com treballes a cada sessió: la feina que fas, com cooperes i si compleixes les normes.', mira: 'a4 a5', rub: 'taller', doc: '1OZicHg-Nps3jF1Bk3chQZYEMPw-_MKRoWK9H-d-3uuU'}],
        ['Exposició oral amb infografia', "La claredat, el vocabulari tècnic, la gestió del temps i la teva intervenció.", 'Individual', '3.1 3.2',
          {pes: 15, ico: '🎤', fas: "L'equip té 5 minuts i una infografia en horitzontal. Cada membre explica una part i té la seva nota.", mira: 'a8', rub: 'exposicio', doc: '1xoIC3GxFxW_6uN3RqJ2kvj19UcyKYyjuLf5CwSHLZEQ'}]
      ],
      nota: "També fareu una autoavaluació i una coavaluació breus del treball en equip. Serveixen per millorar i no tenen un pes propi en la nota."
    },
    'electricitat': {
      dem: {'3.1': "Resoldre problemes i circuits elèctrics amb els símbols, les fórmules i les unitats correctes, i explicar com ho has fet."},
      act: [
        ['Exercicis lliurables individuals', "El plantejament, el procediment, els càlculs, les unitats i la correcció dels errors.", 'Individual', '3.1'],
        ['Exercicis en pissarres verticals', "El plantejament, el procediment, els càlculs i la justificació de les respostes.", 'En equip', '3.1'],
        ['Prova escrita', "La resolució de problemes, l'anàlisi de circuits, les unitats i la interpretació dels resultats.", 'Individual', '3.1']
      ]
    },
    'electronica-analogica': {
      dem: {
        '2.2': "Muntar circuits a la protoboard amb els components ben connectats i comprovar que funcionen.",
        '3.1': "Identificar els components, interpretar i dibuixar esquemes, i explicar el circuit amb vocabulari tècnic.",
        '5.1': "Fer servir simuladors per provar un circuit i resoldre'l amb autonomia."
      },
      act: [
        ['Exercicis lliurables', "La identificació dels components, els esquemes, els càlculs i la justificació.", 'Individual', '3.1'],
        ['Pràctiques de muntatge de circuits', "La interpretació de l'esquema, les connexions, la seguretat i la correcció d'errors. Inclou un circuit simulat.", 'En equip i individual', '2.2 3.1 5.1'],
        ['Prova escrita', "Els components, la simbologia, els càlculs i l'explicació del funcionament dels circuits.", 'Individual', '3.1']
      ]
    },
    'electronica-digital': {
      dem: {
        '3.1': "Expressar un problema amb taules de veritat, funcions lògiques i esquemes de portes, amb els símbols correctes.",
        '5.1': "Fer servir simuladors per comprovar que un circuit digital fa el que ha de fer."
      },
      act: [
        ['Activitat lliurable', 'El procediment, les taules de veritat, la simplificació, els esquemes de portes i la comprovació del circuit amb un simulador.', 'Individual', '3.1 5.1'],
        ['Prova escrita', 'Les conversions, les funcions, els mapes de Karnaugh i un problema complet.', 'Individual', '3.1']
      ]
    },
    'pneumatica-hidraulica': {
      dem: {
        '3.1': "Interpretar i dibuixar esquemes pneumàtics i hidràulics amb la simbologia i el vocabulari tècnic.",
        '4.1': "Dissenyar i simular circuits que facin una tasca, i calcular-ne les pressions, les forces i els cabals."
      },
      act: [
        ['Activitats lliurables', "L'explicació dels circuits, la simbologia, els càlculs i les unitats.", 'Individual', '3.1'],
        ['Pràctica amb simulador', 'Que el circuit faci la seqüència demanada i que en corregiu els errors.', 'En parella', '4.1'],
        ['Prova escrita', "La pressió, el principi de Pascal, el cabal i la interpretació d'un circuit.", 'Individual', '3.1']
      ]
    },
    'sistemes-automatics': {
      dem: {
        '4.1': "Dissenyar, programar i provar un sistema de control amb sensors i actuadors.",
        '5.1': "Fer servir l'editor i el simulador de MakeCode per resoldre un problema amb autonomia.",
        '6.1': "Valorar l'impacte del sistema i triar solucions responsables, sostenibles i accessibles."
      },
      act: [
        ['Muntatge amb micro:bit', "Les connexions, el programa, el funcionament i la correcció d'errors.", 'En parella', '4.1 5.1'],
        ["Activitat lliurable «L'aula bioclimàtica»", "El disseny del sistema, els càlculs, el programa i l'energia que estalvia.", 'Individual', '4.1 6.1'],
        ['Prova escrita', "El llaç obert i el tancat, els sensors i actuadors, i la interpretació d'un programa.", 'Individual', '4.1']
      ]
    },
    'robotica': {
      dem: {
        '4.1': "Explicar les parts d'un robot, calcular-ne els moviments i programar-lo perquè faci una tasca.",
        '5.1': "Fer servir simuladors i eines de programació per resoldre reptes amb autonomia."
      },
      act: [
        ['Repte de programació amb mBot2', "Que el robot faci la tasca, l'ús dels sensors, la claredat del programa i les millores.", 'En parella', '4.1 5.1'],
        ['Activitat lliurable «Un rover a Mart»', 'Les parts del robot, els càlculs de moviment i la justificació.', 'Individual', '4.1']
      ]
    },
    'disseny-fabricacio-digital': {
      dem: {
        '1.1': "Detectar una necessitat del teu entorn i idear un objecte que la resolgui.",
        '1.2': "Treballar en equip, provar la peça i millorar-la a partir dels resultats.",
        '1.3': "Planificar el projecte i comparar diferents idees abans de decidir.",
        '2.2': "Dissenyar una peça en 3D i preparar-la per fabricar-la amb la impressora o la talladora làser.",
        '6.1': "Triar el material i el disseny per gastar menys, reparar millor i generar menys residus.",
        '6.3': "Valorar com ajuden els dissenys compartits i els projectes amb finalitat social."
      },
      act: [
        ['Peça fabricada', 'El disseny en CAD, el material i el laminat, el funcionament i el residu generat.', 'En equip', '2.2 6.1'],
        ['Fitxa del producte', 'La necessitat detectada, les idees comparades, les mesures i la llicència per compartir-la.', 'En equip', '1.1 1.3 6.3'],
        ["Treball a l'aula-taller", "La cooperació, les millores després de la prova i l'ús segur de les màquines.", 'Individual', '1.2 6.1']
      ]
    },
    'robosub': {
      dem: {
        '1.2': "Treballar en equip durant tot el projecte i millorar el robot després de cada prova.",
        '1.3': "Planificar les tasques i justificar les decisions del disseny.",
        '2.2': "Construir el xassís, el sistema motriu i la caixa de control amb les tècniques adequades.",
        '3.1': "Documentar el robot amb esquemes i vocabulari tècnic.",
        '3.2': "Presentar el robot amb claredat i dins del temps previst.",
        '4.1': "Connectar, programar i controlar el robot perquè superi les proves.",
        '6.1': "Aprofitar els materials i treballar amb seguretat al taller i a la piscina."
      },
      act: [
        ['Robot i proves', "La qualitat del muntatge, la flotabilitat, el control, el programa i l'aprofitament dels materials.", 'En equip', '2.2 4.1 6.1'],
        ['Memòria breu', 'La planificació, la justificació del disseny, els esquemes i el vocabulari tècnic.', 'En equip', '1.3 3.1'],
        ['Presentació de 5 minuts', 'La claredat, la gestió del temps i la teva intervenció.', 'Individual', '3.2'],
        ["Treball a l'aula-taller", "La participació, la cooperació i l'ús segur de les eines.", 'Individual', '1.2 6.1']
      ]
    },
    'intelligencia-artificial': {
      dem: {
        '4.1': "Explicar com un sistema automàtic pren decisions a partir de regles o de dades.",
        '4.2': "Fer servir la intel·ligència artificial amb sentit crític i ètic, i comprovar-ne les respostes."
      },
      act: [
        ["Pràctica d'entrenament d'un model", "La qualitat de les dades, les proves, la resposta del sistema i l'explicació dels errors.", 'En parella', '4.1 4.2'],
        ['Debat «Projecte Aura»', 'Els arguments amb dades i fonts, el sentit crític i ètic, i la rèplica.', 'Individual', '4.2']
      ]
    },
    'tecnologia-sostenible': {
      dem: {
        '2.1': "Analitzar un producte: quina necessitat resol, el seu cicle de vida i com es pot millorar.",
        '5.1': "Resoldre problemes d'energia i de materials amb simuladors i eines digitals.",
        '6.2': "Analitzar com ajuden l'estalvi d'energia i les energies netes a cuidar l'entorn."
      },
      act: [
        ['Activitat lliurable «El racó de reparació»', "Els càlculs d'energia, l'ús d'eines digitals i les decisions justificades.", 'Individual', '5.1 6.2'],
        ["Anàlisi d'un producte, en una pàgina", "La necessitat que resol, el cicle de vida, l'impacte i una millora.", 'En parella', '2.1']
      ]
    },
    'segona-vida': {
      dem: {
        '2.1': "Analitzar un producte real: per què existeix, com ha evolucionat i què en passa quan es descarta.",
        '2.2': "Reparar o transformar l'objecte amb les eines i els materials adequats.",
        '3.2': "Presentar l'abans i el després amb claredat i un llenguatge inclusiu.",
        '6.1': "Allargar la vida dels objectes, reduir els residus i treballar amb seguretat."
      },
      act: [
        ["Fitxa d'anàlisi del producte", "La necessitat, la demanda, l'evolució, els materials, la fi de vida i la valoració.", 'Individual', '2.1',
          {pes: 40, ico: '🔍', fas: "Analitzes l'objecte que ha triat el grup i justifiques cada resposta amb motius i fonts.", mira: 'a1 a2', rub: 'fitxa'}],
        ['Projecte «Una segona vida»', "El disseny, el resultat, l'ús de les eines i la reducció de residus.", 'En equip', '2.2 6.1',
          {pes: 40, ico: '🔧', fas: "Reparau o transformau l'objecte segons el vostre disseny.", mira: 'a3 a4', rub: 'projecte'}],
        ['Presentació i feina personal', "L'exposició oral, les respostes i l'aportació al grup.", 'Individual', '2.2 3.2 6.1',
          {pes: 20, ico: '🎤', fas: "Expliques la teva part de l'abans i el després, i respons les preguntes.", mira: 'a4', rub: 'individual'}]
      ]
    },
    'gegant-de-vidre': {
      dem: {
        '1.1': "Observar un edifici real i el seu entorn, i idear una proposta que aporti valor a la ciutat.",
        '3.2': "Defensar l'oferta amb claredat, dins del temps i amb un llenguatge inclusiu.",
        '5.1': "Fer servir el full de càlcul, els mapes digitals i la IA per resoldre el pla.",
        '6.1': "Aplicar criteris de sostenibilitat i accessibilitat a les decisions.",
        '6.2': "Analitzar els beneficis de l'arquitectura bioclimàtica i del transport ecològic.",
        '6.3': "Valorar com una comunitat oberta o el voluntariat poden donar vida a l'edifici."
      },
      act: [
        ["Oferta de l'empresa", "La diagnosi, els usos, les mesures, el pressupost i les normes.", 'En equip', '1.1 5.1 6.1 6.2 6.3',
          {pes: 40, ico: '🏢', fas: "Presentau una oferta curta amb les cinc parts, damunt un alçat i una vista aèria, i amb el full de càlcul.", mira: 'a2 a3 a4 a5', rub: 'oferta'}],
        ['Informe individual i defensa oral', "La justificació de la teva part, amb dades, i com la defenses davant el ple.", 'Individual', '3.2 6.1',
          {pes: 30, ico: '🎤', fas: "L'informe val un 15 % i la defensa, un altre 15 %. Expliques què has decidit com a responsable i respons les preguntes dels regidors i regidores.", mira: 'a6', rub: 'defensa'}],
        ['Qüestionari final', "Transport sostenible, arquitectura bioclimàtica i interpretació d'un pressupost.", 'Individual', '6.2',
          {pes: 30, ico: '📝', fas: "Preguntes breus sobre la teoria i un pressupost senzill. Els exercicis de cada apartat t'hi preparen.", mira: 'a2 a3 a5'}]
      ],
      nota: "El resultat del concurs no modifica la nota de cap grup."
    },
    'ciutats-segle-xxi': {
      dem: {
        '3.2': "Presentar una proposta per millorar la ciutat amb claredat i un llenguatge inclusiu.",
        '6.2': "Analitzar els beneficis de l'arquitectura bioclimàtica i del transport ecològic.",
        '6.3': "Valorar com un projecte tecnològic pot ajudar la gent del barri."
      },
      act: [
        ['Activitat lliurable «El casal del barri»', "L'edifici, el transport, els càlculs i les decisions justificades.", 'Individual', '6.2'],
        ["Presentació breu d'una millora per al barri", 'La claredat, el temps, el llenguatge inclusiu i la utilitat per a la comunitat.', 'En equip, amb nota individual', '3.2 6.3']
      ]
    }
  };
  /* La portada en fa el mapa del currículum (mapa-curriculum.js) */
  window.CURRICULUM = {CA, SB, UNITATS};
  const NOM = {practiques: 'Pràctiques', repte: 'Repte', debat: 'Debat', lliurables: 'Lliurable'};
  const caixa = document.querySelector('.avalua[data-unitat]'), u = caixa && UNITATS[caixa.dataset.unitat];
  if (!u) return;
  const av = AVALUACIO[caixa.dataset.unitat];
  const llista = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' i ' + l.at(-1) : l[0];
  const amb = c => llista(av.act.filter(a => a[3].split(' ').includes(c)).map(a => a[0][0].toLowerCase() + a[0].slice(1)));
  const on = s => llista(s.split(' ').map(v => `<a href="#${v}">${NOM[v] || v.slice(1)}</a>`));
  /* Apartat nou: primer la nota, després cada part amb la seva rúbrica i, plegats, criteris i sabers */
  function ambPesos() {
    const R = window.RUBRIQUES || {}, A = av.act, per = q => A.filter(a => a[2] === q).reduce((s, a) => s + a[4].pes, 0);
    const ic = e => `<span class="emoc" aria-hidden="true">${e}</span>`;
    const fletxa = '<i class="ap-f" aria-hidden="true"></i>';
    const item = (f, niv) => `<details class="ap-item"><summary><span class="ap-nom">${f[0]}</span><span class="ap-bar" aria-hidden="true"><i style="width:${Math.min(100, f[2] * 100 / 30)}%"></i></span><b>${f[1]}</b>${fletxa}</summary>` +
      (niv ? `<div class="ap-niv">${niv.map((n, i) => `<div><b>${n}</b><p>${f[3][i]}</p></div>`).join('')}</div>` : `<ul class="ap-ind">${f[3].map(x => `<li>${x}</li>`).join('')}</ul>`) + '</details>';
    const rubrica = a => { const r = R[a[4].rub]; if (!r) return ''; return `<h5>Què es valora?</h5><p class="ap-aj">${r.niv ? 'Obre cada ítem per veure què es demana a cada nivell.' : "Cada ítem té 5 indicadors. Si n'hi ha 5 de ben fets, té el 100 % dels punts; si n'hi ha 4, el 80 %; 3, el 60 %; 2, el 50 %; i 1, el 30 %."}</p>${r.files.map(f => item(f, r.niv)).join('')}`; };
    const url = 'https://docs.google.com/document/d/';
    const curr = caixa.dataset.nomes === 'curriculum';
    /* Només la concreció curricular: dues pestanyes amb una quadrícula cadascuna. Les files s'obren per llegir el text oficial */
    function quadre() {
      const CURTS = ['Construcció', 'Memòria', 'Taller', 'Exposició'], vist = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>', fl = '<svg class="cu-f" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500l7 7 7-7"/></svg>';
      const AP = [...document.querySelectorAll('.nav a[data-v]')].map(a => a.dataset.v).filter(v => /^a\d+$/.test(v)), nomAp = v => document.querySelector(`.nav a[data-v=${v}]`).textContent.trim().replace(/^\d+\s*/, '');
      const tab = (id, d, nom, sub, n, on) => `<button type="button" role="tab" id="t-${id}" aria-controls="${id}" aria-selected="${on}"><span class="cu-i"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span><span><b>${nom}</b>${sub}</span><em>${n}</em></button>`;
      return `<div class="cu-t" role="tablist" aria-label="Concreció curricular">${tab('cu-ca', '<path d="M4 12.500l5 5L20 6.500"/>', "Criteris d'avaluació", "Què s'ha de saber fer", u.ca.length, true)}${tab('cu-sb', '<path d="M12 6.500C9.500 4.500 6 4.200 3 5v13.500c3-.8 6.500-.5 9 1.500 2.500-2 6-2.300 9-1.500V5c-3-.8-6.500-.5-9 1.500zM12 6.500V20"/>', 'Sabers bàsics', "Què s'ha d'aprendre", Object.keys(u.sb).length, false)}</div>
      <div class="cu-p cu-ca" id="cu-ca" role="tabpanel" aria-labelledby="t-cu-ca"><p>Cada criteri s'avalua amb les parts <b>marcades</b>. Podeu obrir una fila per llegir el text oficial.</p>
        <div class="cu-h"><span></span><span></span>${A.map((a, i) => `<a class="p${i}" href="#ap-${i}"><b>${a[4].pes} %</b>${CURTS[i]}</a>`).join('')}<span></span></div>
        ${u.ca.map(c => `<details><summary><b class="cu-c">${c}</b><span class="cu-n">${av.dem[c]}</span><span class="cu-m">${A.map((a, i) => a[3].split(' ').includes(c) ? `<i class="si p${i}" data-n="${CURTS[i]}" role="img" aria-label="S'avalua amb: ${a[0]}">${vist}</i>` : '<i></i>').join('')}</span>${fl}</summary><p><b>Criteri ${c}.</b> ${CA[c]}</p></details>`).join('')}</div>
      <div class="cu-p cu-sb" id="cu-sb" role="tabpanel" aria-labelledby="t-cu-sb" hidden><p>Els números són els <b>apartats</b> de la unitat on es treballa cada bloc. Podeu obrir una fila per llegir els sabers oficials.</p>
        <div class="cu-h"><span></span><span></span>${AP.map(v => `<a href="#${v}" title="${nomAp(v)}"><b>${v.slice(1)}</b></a>`).join('')}<span></span></div>
        ${Object.entries(u.sb).map(([c, l]) => { const V = l.flatMap(x => x[1].split(' ')); return `<details><summary><b class="cu-c">${c}</b><span class="cu-n">${SB[c].replace(/\.$/, '')}</span><span class="cu-m">${AP.map(v => V.includes(v) ? `<i class="si" role="img" aria-label="Apartat ${v.slice(1)}">${v.slice(1)}</i>` : '<i></i>').join('')}</span>${fl}</summary><ul>${l.map(([x, v, n]) => `<li><span>${x}${n ? ` <small>${n}</small>` : ''}</span><span class="cu-a">${v.split(' ').map(y => `<a href="#${y}"${AP.includes(y) ? ` title="${nomAp(y)}"` : ''}>${NOM[y] || y.slice(1)}</a>`).join('')}</span></li>`).join('')}</ul></details>`; }).join('')}</div>
      <p class="av-font"><em>Currículum de les Illes Balears, Decret 42/2025.</em></p>`;
    }
    caixa.innerHTML = curr ? quadre() : `<h3 class="sub">Com es calcula la nota?</h3>
      <p class="txt">La nota surt de ${['', 'una', 'dues', 'tres', 'quatre', 'cinc'][A.length]} parts.</p>
      <div class="ap-tot">${A.map((a, i) => `<a href="#ap-${i}" class="ap-s${i}" style="flex:${a[4].pes}"><span>${ic(a[4].ico)}</span><b>${a[4].pes} %</b><em>${a[0]}</em></a>`).join('')}</div>
      <div class="ap-qui" aria-hidden="true"><span style="flex:${per('En equip')}">${ic('👥')}Nota d'equip: ${per('En equip')} %</span><span style="flex:${per('Individual')}">${ic('👤')}Nota individual: ${per('Individual')} %</span></div>
      <h3 class="sub">Què es valora a cada part?</h3>
      ${A.map((a, i) => `<details class="ap-part" id="ap-${i}"><summary><span class="ap-ico ap-s${i}" aria-hidden="true">${ic(a[4].ico)}</span><span class="ap-t"><b>${a[0]}</b><small>${ic(a[2] === 'En equip' ? '👥' : '👤')}${a[2]}</small></span><span class="ap-pes">${a[4].pes} %</span>${fletxa}</summary>
        <div class="ap-cos"><p>${a[4].fas}</p><p><b>T'hi ajuda:</b> ${a[4].mira.split(' ').map(v => `<a href="#${v}">${(document.querySelector(`.nav a[data-v=${v}]`)?.textContent || v.slice(1)).trim().replace(/^(\d)\s*/, '$1. ')}</a>`).join(', ')}.</p>${rubrica(a)}
        ${a[4].doc ? `<div class="fila"><a class="boto prim" target="_blank" rel="noopener" href="${url}${a[4].doc}/view">Obre la rúbrica</a><a class="boto" target="_blank" rel="noopener" href="${url}${a[4].doc}/export?format=pdf">PDF</a></div>` : ''}</div></details>`).join('')}
      ${av.nota ? `<p class="callout">${av.nota}</p>` : ''}
      <h3 class="sub">Concreció curricular</h3>
      <details class="ap-part"><summary><span class="ap-ico">${ic('🎯')}</span><span class="ap-t"><b>Criteris d'avaluació</b><small>${u.ca.map(c => 'CA ' + c).join('; ')}</small></span>${fletxa}</summary>
        <div class="ap-cos ap-ca">${u.ca.map(c => `<div><b class="av-ca">CA ${c}</b><p>${av.dem[c]}</p><div class="ap-amb">${A.map((a, i) => a[3].split(' ').includes(c) ? `<a href="#ap-${i}">${ic(a[4].ico)}${a[0]}</a>` : '').join('')}</div><details><summary>Text oficial</summary><p>${CA[c]}</p></details></div>`).join('')}</div></details>
      <details class="ap-part"><summary><span class="ap-ico">${ic('🧩')}</span><span class="ap-t"><b>Sabers bàsics</b><small>${Object.keys(u.sb).map(c => 'SB.' + c).join('; ')}</small></span>${fletxa}</summary>
        <div class="ap-cos"><table class="av-sab"><thead><tr><th>Saber bàsic</th><th>Apartat</th></tr></thead><tbody>${Object.entries(u.sb).map(bloc).join('')}</tbody></table></div></details>
      <p class="av-font"><em>Currículum de les Illes Balears, Decret 42/2025.</em></p>`;
    /* Els enllaços de la barra i dels criteris obrin la part sense canviar d'apartat */
    const T = [...caixa.querySelectorAll('.cu-t button')], tria = b => T.forEach(x => { const s = x === b; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !s; });
    if (T.length) { tria(T[0]); T.forEach((b, i) => { b.onclick = () => tria(b); b.onkeydown = e => { if (!/^Arrow(Left|Right)$/.test(e.key)) return; const n = T[1 - i]; tria(n); n.focus(); }; }); }
    caixa.addEventListener('click', e => {
      const l = e.target.closest('a[href^="#ap-"]'); if (!l) return;
      e.preventDefault(); const d = document.querySelector(l.getAttribute('href')); if ('open' in d) d.open = true; d.scrollIntoView({block: 'start'}); d.querySelector('summary, button, a').focus({preventScroll: true});
    });
  }
  /* Si l'únic saber d'un bloc té el mateix text que el títol del bloc, només s'escriu una vegada */
  const net = t => t.toLowerCase().replace(/[^\p{L}]/gu, '');
  const fila = (t, v, n) => `<tr><td>${t}${n ? ` <small>${n}</small>` : ''}</td><td>${on(v)}</td></tr>`;
  const bloc = ([c, l]) => l.length === 1 && net(SB[c]) === net(l[0][0])
    ? fila(`<b>SB.${c}</b> ${SB[c]}`, l[0][1], l[0][2])
    : `<tr><th colspan="2" scope="rowgroup"><b>SB.${c}</b> ${SB[c]}</th></tr>` + l.map(x => fila(...x)).join('');
  if (av.act[0][4]) { ambPesos(); return; }
  caixa.innerHTML = `<h3 class="sub">Què has de saber fer?</h3>
    <ul>${u.ca.map(c => `<li><b class="av-ca">CA ${c}</b><div>${av.dem[c]}<small><b>Criteri oficial:</b> ${CA[c]}</small><small><b>S'avalua amb:</b> ${amb(c)}.</small></div></li>`).join('')}</ul>
    <h3 class="sub">Amb què s'avalua?</h3>
    <table class="av-act"><thead><tr><th>Activitat</th><th>Què es valora?</th><th>Com es fa?</th></tr></thead>
      <tbody>${av.act.map(([n, q, e]) => `<tr><th scope="row">${n}</th><td>${q}</td><td>${e}</td></tr>`).join('')}</tbody></table>
    ${av.nota ? `<p>${av.nota}</p>` : ''}
    <p>Els percentatges de la nota són als criteris de qualificació de la matèria, a Classroom.</p>
    <h3 class="sub av-tsab">Quins sabers bàsics es treballen?</h3>
    <table class="av-sab"><thead><tr><th>Saber bàsic</th><th>Apartat</th></tr></thead>
      <tbody>${Object.entries(u.sb).map(bloc).join('')}</tbody></table>
    <p class="av-font"><em>Currículum de les Illes Balears, Decret 42/2025.</em></p>`;
  /* Avaluació pròpia de la unitat (div.av-extra a la pàgina): va abans dels sabers */
  const extra = document.querySelector('#v-avaluacio .av-extra');
  if (extra) caixa.querySelector('.av-tsab').before(extra);
  centraEmojis();
})();

/* Emojis ben centrats: cada sistema els dibuixa amb un marge diferent. Es pinta l'emoji en un canvas,
   se'n cerquen les vores i es torna a pintar just al mig d'un quadre. Si no es pot, queda el text. */
function centraEmojis() {
  const fets = {}, N = 128;
  const pinta = e => {
    if (e in fets) return fets[e];
    try {
      const c = document.createElement('canvas'); c.width = c.height = N * 2;
      const x = c.getContext('2d', {willReadFrequently: true});
      x.font = `${N}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, N, N);
      const d = x.getImageData(0, 0, N * 2, N * 2).data; let l = N * 2, r = -1, s = N * 2, b = -1;
      for (let j = 0; j < N * 2; j++) for (let i = 0; i < N * 2; i++) if (d[(j * N * 2 + i) * 4 + 3] > 40) { if (i < l) l = i; if (i > r) r = i; if (j < s) s = j; if (j > b) b = j; }
      if (r < 0) return fets[e] = '';
      const w = r - l + 1, h = b - s + 1, k = N / Math.max(w, h), q = document.createElement('canvas'); q.width = q.height = N;
      q.getContext('2d').drawImage(c, l, s, w, h, (N - w * k) / 2, (N - h * k) / 2, w * k, h * k);
      return fets[e] = q.toDataURL();
    } catch (err) { return fets[e] = ''; }
  };
  document.querySelectorAll('.emoc').forEach(n => {
    const e = n.textContent.trim(), u = e && pinta(e);
    if (u) { const im = new Image(); im.src = u; im.alt = ''; n.replaceChildren(im); }
  });
}
