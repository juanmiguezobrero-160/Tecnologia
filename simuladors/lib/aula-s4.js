(() => {
  'use strict';
  const $ = s=>document.querySelector(s), root=document.documentElement;
  const home=!!$('#aparador'), id=location.pathname.split('/').pop().replace(/\.html$/,'');
  const get=k=>{try{return JSON.parse(localStorage.getItem('tec4-'+k))}catch{return null}};
  const set=(k,v)=>{try{localStorage.setItem('tec4-'+k,JSON.stringify(v))}catch{}};
  const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f·]/g,'').trim();
  const el=(tag,html='',cls='')=>{const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n};
  if(!$('#aula-css')){const style=el('link');style.rel='stylesheet';style.href=new URL('aula-s4.css?v=3',document.currentScript.src);document.head.append(style)}
  const items={
    'secure-the-egg':['Escala|Relació entre la mida del dibuix i la mida real, expressades en la mateixa unitat.','Prototip|Primer model que permet provar i corregir un disseny.','Escala = dibuix / realitat. A 1:5, una peça de 20 cm ocupa 4 cm al plànol.','Cost = suma de cada quantitat multiplicada pel seu preu unitari.'],
    electricitat:['Intensitat|Càrrega elèctrica que passa per una secció del conductor cada segon.','Tensió|Energia transferida per unitat de càrrega entre dos punts.','V = I × R · P = V × I · E = P × t. Amb kW i hores obtens kWh.','Sèrie: R = R₁ + R₂. Paral·lel: 1/R = 1/R₁ + 1/R₂. Exemple: 12 V / 600 Ω = 20 mA.'],
    'electronica-analogica':['LDR|Resistència que disminueix quan rep més llum.','NTC|Resistència que disminueix quan augmenta la temperatura.','LED|Díode que emet llum quan circula corrent en sentit directe.','Divisor: Vsortida = Ventrada × R₂ / (R₁ + R₂), mesurant sobre R₂.','LED: Rmín = (Vfont − VLED) / I màxima. Amb 9 V, 2 V i 20 mA, Rmín = 350 Ω. Comprova la tolerància.','Circuit RC: τ = R × C, en segons amb Ω i F.'],
    'electronica-digital':['Karnaugh|Mapa que permet simplificar funcions booleanes agrupant cel·les adjacents.','Bit|Dígit binari que pot valer 0 o 1.','n entrades → 2ⁿ files. Ordre Gray: 00, 01, 11, 10. Les vores oposades són veïnes.','AND exigeix tots els uns. OR necessita almenys un 1. NOT inverteix el valor.'],
    'disseny-fabricacio-digital':['STL|Format que representa una superfície amb triangles.','Laminador|Programa que divideix el model en capes i genera instruccions per a la impressora.','Nombre aproximat de capes = altura / gruix de capa. 12 mm / 0,2 mm = 60 capes.'],
    'sistemes-automatics':['Sensor|Dispositiu que transforma una magnitud física en un senyal.','Actuador|Component que produeix una acció a partir d’una ordre.','Entrada → processament → sortida. Exemple: si la temperatura supera 28 °C, encén el ventilador. Si baixa de 26 °C, apaga’l.'],
    robotica:['Servomotor|Motor amb control de posició o de moviment.','Realimentació|Ús de la sortida mesurada per ajustar el control.','Distància per volta = π × diàmetre. Amb rodes de 6 cm, 10 voltes sense lliscar recorren 188,5 cm.'],
    'intelligencia-artificial':['Biaix|Desviació sistemàtica que pot perjudicar determinats grups.','Entrenament|Procés en què un model ajusta els seus paràmetres a partir d’exemples.','Exactitud = encerts / casos de prova × 100 %. Si encerta 18 de 20 casos, obtens un 90 %. Compara també els resultats per grups.'],
    'pneumatica-hidraulica':['Pressió|Força perpendicular per unitat de superfície.','Cilindre|Actuador que genera moviment lineal per la pressió d’un fluid.','F ideal = p × A. 1 bar = 100 000 Pa. Avanç: A = πD²/4. Retrocés: A = π(D² − d²)/4, on d és el diàmetre de la tija.'],
    'tecnologia-sostenible':['Rendiment|Fracció de l’energia aportada que s’aprofita.','kWh|Energia que consumeix un aparell d’1 kW durant una hora.','η = E útil / E aportada × 100 %. Un aparell de 2 kW durant 30 minuts consumeix 1 kWh.'],
    'ciutats-segle-xxi':['Illa de calor|Zona urbana amb temperatura més alta que l’entorn rural proper.','Mobilitat sostenible|Desplaçaments que redueixen l’impacte ambiental i faciliten l’accés als serveis.','Consum per habitant = consum total / població. Compara sempre el mateix període.'],
    'mecano-electric':['Transmissió|Mecanisme que transfereix moviment i força.','Reductor|Mecanisme que disminueix la velocitat de gir.','Engranatges: n₁ × Z₁ = n₂ × Z₂. Si 12 dents mouen 36 dents, la sortida gira a un terç de la velocitat.'],
    cansat:['Telemetria|Mesura i enviament de dades a distància.','Càrrega útil|Equipament que duu a terme la missió.','Velocitat mitjana de descens = altura perduda / temps. Si baixa 50 m en 5 s, és de 10 m/s.'],
    robosub:['Flotabilitat|Tendència d’un cos a surar en un fluid.','ROV|Vehicle submarí controlat a distància.','Empenta = densitat del fluid × g × volum desplaçat. Si iguala el pes, la flotabilitat és neutra.'],
    reedificam:['Aïllament tèrmic|Material o sistema que dificulta la transmissió de calor.','Orientació|Direcció cap a la qual mira una façana.','Estalvi (%) = (consum inicial − consum final) / consum inicial × 100. Passar de 100 a 75 kWh estalvia un 25 %.'],
    'meet-robotics':['Encoder|Sensor que mesura el gir d’un eix.','Algorisme|Seqüència ordenada de passos per resoldre un problema.','Voltes = impulsos comptats / impulsos per volta. Amb 360 impulsos per volta, 90 impulsos equivalen a 90°.']
  };
  const entry=items[id.replace('unitat-','')]||[];
  const dialog=el('dialog','<form method="dialog"><strong id="s4-title"></strong><button>Tanca ×</button></form><div class="s4-content"></div>','s4-dialog');
  dialog.setAttribute('aria-labelledby','s4-title');document.body.append(dialog);
  const content=dialog.lastChild;
  function show(title,html){
    $('#s4-title').textContent=title;content.innerHTML=html;
    content.onclick=null; if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;(content.querySelector('input')||dialog.querySelector('button')).focus();
  }
  const bar=el('div','<button data-tool="view">Lectura</button>'+(home?'':'<button data-tool="sheet">Consulta ràpida</button><button data-tool="print">Imprimeix</button>'),'s4-bar');
  (home?$('.accions'):$('.capu')).after(bar);
  const pref=get('prefs')||{};
  const scheme=matchMedia('(prefers-color-scheme: dark)');
  const theme=()=>['auto','clar','fosc'].includes(pref.theme)?pref.theme:(pref.night?'fosc':'clar');
  const dark=()=>theme()==='auto'?scheme.matches:theme()==='fosc';
  const themeToggle=el('button','','s4-theme');
  themeToggle.type='button';
  themeToggle.dataset.tool='theme';
  bar.append(themeToggle);
  function setTheme(mode){
    pref.theme=mode;pref.night=dark();set('prefs',pref);apply();
  }
  scheme.addEventListener('change',()=>{if(theme()==='auto')apply()});
  addEventListener('pageshow',()=>{Object.assign(pref,get('prefs')||{});apply()});
  addEventListener('storage',e=>{if(e.key==='tec4-prefs'){Object.assign(pref,get('prefs')||{});apply()}});

  function apply(){
    const night=dark();
    root.classList.toggle('s4-night',night);
    themeToggle.setAttribute('aria-label',night?'Activa el mode clar':'Activa el mode fosc');
    themeToggle.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(night?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>')+'</svg><span>'+(night?'Clar':'Fosc')+'</span>';
    document.querySelectorAll('[data-s4-theme]').forEach(b=>b.setAttribute('aria-pressed',String(theme()===b.dataset.s4Theme)));
    root.classList.toggle('s4-large',pref.size>1);
    root.style.setProperty('--s4-scale',String([.9,1,1.15,1.3,1.5].includes(pref.size)?pref.size:1));
    document.querySelectorAll('[data-tool="view"]').forEach(b=>b.textContent=root.classList.contains('s4-board')?'Surt de la presentació':'Lectura');
  }
  apply();
  function board(on){
    root.classList.toggle('s4-board',on);apply();
    if(on)root.requestFullscreen?.().catch(()=>{});
    else if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
  }
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)board(false)});
  bar.onclick=e=>{
    const action=e.target.closest('button')?.dataset.tool;
    if(action==='theme')setTheme(dark()?'clar':'fosc');
    if(action==='sheet')show('Consulta ràpida',entry.map(t=>'<p>'+(t.includes('|')?'<b>'+t.replace('|','</b> — '):t)+'</p>').join(''));
    if(action==='view'){
      if(root.classList.contains('s4-board'))return board(false);
      show('Lectura','<fieldset class="s4-modes"><legend>Aparença</legend><div><button data-s4-theme="clar">Clar</button><button data-s4-theme="fosc">Fosc</button><button data-s4-theme="auto">Sistema</button></div></fieldset><label class="s4-size-label">Mida del text <select id="s4-size">'+[90,100,115,130,150].map(n=>'<option value="'+n+'">'+n+' %</option>').join('')+'</select></label><button id="s4-board">Presentació a la pissarra</button>');
      content.querySelectorAll('[data-s4-theme]').forEach(b=>b.onclick=()=>setTheme(b.dataset.s4Theme));
      $('#s4-size').value=Math.round((pref.size||1)*100);
      $('#s4-size').onchange=()=>{pref.size=Number($('#s4-size').value)/100;set('prefs',pref);apply()};
      apply();
      $('#s4-board').onclick=()=>{dialog.close();board(true)};
    }
    if(action==='print'){
      show('Imprimeix o desa en PDF','<button id="s4-one">Apartat actual</button> <button id="s4-all">Tots els apunts</button>');
      content.onclick=e=>{if(!['s4-all','s4-one'].includes(e.target.id))return;dialog.close();root.classList.toggle('s4-all',e.target.id==='s4-all');window.print()};
    }
  };
  addEventListener('afterprint',()=>root.classList.remove('s4-all'));
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable],[role=slider]'))return;
    if(e.key==='Escape'&&root.classList.contains('s4-board'))board(false);
    if(!home && (e.altKey||root.classList.contains('s4-board'))&&['ArrowLeft','ArrowRight'].includes(e.key)){
      const links=[...document.querySelectorAll('.nav a[data-v]')],i=links.findIndex(a=>a.getAttribute('aria-current')==='page');
      if(i>=0){e.preventDefault();links[i+(e.key==='ArrowRight'?1:-1)]?.click()}
    }
  });
  const key='last';
  if(!home){
    // Accés equivalent als controls personalitzats que ja responen al clic.
    function keyboard(){
      for(const b of document.querySelectorAll('.vista [role="button"]:not(button):not(a),.vista [onclick]:not(button):not(input):not(a):not(select)')){
        if(b.closest('[aria-hidden=true]')||b.hasAttribute('tabindex'))continue;
        b.tabIndex=0;
        if(!b.hasAttribute('role'))b.setAttribute('role','button');
        b.addEventListener('keydown',e=>{if(!e.defaultPrevented&&e.target===b&&['Enter',' '].includes(e.key)){e.preventDefault();b.click()}});
      }
    }
    keyboard();addEventListener('hashchange',keyboard);
    const remember=()=>{if(!$('.bq-tapa') && !window.Bloqueig?.es('simuladors/s4/'+id))set(key,{id,hash:location.hash,title:$('.vista:not([hidden]) h2')?.textContent.trim()||'Portada'})};
    addEventListener('hashchange',()=>{remember();const h=$('.vista:not([hidden]) h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}});
    addEventListener('pageshow',remember);remember();
    const skip=el('a','Ves al contingut','s4-skip');skip.href='#';skip.onclick=e=>{e.preventDefault();const v=$('.vista:not([hidden])');v.tabIndex=-1;v.focus();v.scrollIntoView()};document.body.prepend(skip);
    return;
  }
  const path=u=>u.fitxer.split('/').pop().replace(/\.html$/,'');
  const quick=el('div','','s4-quick');bar.after(quick);
  const search=el('button','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg> Cerca','s4-search');
  search.setAttribute('aria-label','Cerca continguts');search.title='Cerca continguts (/)';bar.prepend(search);
  function refresh(){
    quick.replaceChildren();
    const last=get(key),current=unitats.find(u=>window.Bloqueig?.es('actual/'+u.fitxer.replace(/\.html$/,''))&&!tancada(u));
    unitats.forEach((u,i)=>[boto(u),tesseles[i]].forEach(b=>b.classList.toggle('s4-current',u===current)));
    const link=(u,t,hash='',resume=false)=>{
      if(!u||tancada(u))return;
      const a=el('a','<strong>'+t+'</strong><span></span>');a.href=url(u)+(hash.startsWith('#')?hash:'');
      const full=(u.projecte?'':'UdP '+u.udp+' · ')+u.curt+(resume&&hash&&last?.title?' — '+last.title:'');
      a.title=(resume?'Continua on ho vares deixar':t)+' — '+full;
      a.setAttribute('aria-label',a.title);
      if(resume){
        a.className='s4-resume';
        a.firstChild.insertAdjacentHTML('beforebegin','<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 3 8M3 5v6h6M12 7v5l3 2"/></svg>');
        a.lastChild.textContent=(u.projecte?u.curt:'UdP '+u.udp)+(hash&&last.title?' · '+last.title:'');
      }else a.lastChild.textContent=full;
      quick.append(a);
    };
    link(current,'Ara treballam');
    if(last && typeof last.hash==='string')link(unitats.find(u=>path(u)===last.id),'Continua',last.hash,true);
  }
  addEventListener('pageshow',refresh);document.addEventListener('bloqueig',refresh);refresh();
  let index;
  search.onclick=async()=>{
    show('Cerca continguts','<input aria-label="Cerca continguts" type="search" placeholder="Karnaugh, LDR, CanSat…"><p role="status">Carregant…</p><div id="s4-results"></div>');
    const input=content.querySelector('input'),status=content.querySelector('p'),results=$('#s4-results');
    function render(){
      const q=norm(input.value),words=q.split(/\s+/),rows=[];
      for(const u of unitats.filter(u=>!tancada(u))){
        const name=(u.projecte?'':u.udp+'. ')+u.curt;
        for(const [hash,title,desc] of [['',name,''],...(q?index?.[path(u)]||[]:[])]){
          const h=norm(title),all=norm(name+' '+title+' '+desc);
          if(words.every(w=>all.includes(w)))rows.push({name,title,href:url(u)+(hash?'#'+hash:''),score:h===q?4:h.includes(q)?3:words.every(w=>h.includes(w))?2:1,hash});
        }
      }
      results.replaceChildren();status.textContent=rows.length?rows.length+' resultats':'Cap resultat. Prova un altre terme.';
      rows.sort((a,b)=>b.score-a.score).forEach(r=>{const a=el('a');a.href=r.href;a.textContent=r.title;if(r.hash){const small=el('small');small.textContent=r.name;a.append(small)}results.append(a)});
    }
    const locks=()=>render();document.addEventListener('bloqueig',locks);dialog.addEventListener('close',()=>document.removeEventListener('bloqueig',locks),{once:true});
    input.oninput=render;input.onkeydown=e=>{if(e.key==='Enter')results.firstChild?.click()};
    try{if(!index){
        await new Promise((ok,fail)=>{const script=el('script');script.src='cerca.js';script.onload=ok;script.onerror=fail;document.head.append(script)});
        index=window.cercaS4;
      }
      render()}catch{render();status.textContent='Només es pot cercar per títol ara mateix.'}
  };
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.target.closest('input,select,textarea'))return;
    if(e.key==='/'){e.preventDefault();search.click()}
    const f=e.target.closest('.fila');
    if(f&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
      e.preventDefault();const rows=unitats.map(boto);
      rows[e.key==='Home'?0:e.key==='End'?rows.length-1:rows.indexOf(f)+(e.key==='ArrowDown'?1:-1)]?.focus();
    }
  });
})();
