(() => {
  'use strict';
  const $ = s=>document.querySelector(s), root=document.documentElement;
  const home=!!$('#aparador'), id=location.pathname.split('/').pop().replace(/\.html$/,'');
  const get=k=>{try{return JSON.parse(localStorage.getItem('tec4-'+k))}catch{return null}};
  const set=(k,v)=>{try{localStorage.setItem('tec4-'+k,JSON.stringify(v))}catch{}};
  const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f·]/g,'').trim();
  const el=(tag,html='',cls='')=>{const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n};
  const sheet=$('#aula-css')||el('link');
  sheet.rel='stylesheet';sheet.id='aula-css';
  const cssURL=new URL('aula-s4.css?v=8',document.currentScript.src).href;
  if(sheet.href!==cssURL)sheet.href=cssURL;
  if(!sheet.isConnected)document.head.append(sheet);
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
  const bar=el('div',(home?'':'<button data-tool="board">Presentació</button><button data-tool="sheet">Consulta ràpida</button><button data-tool="print">Imprimeix</button>'),'s4-bar');
  (home?$('.accions'):$('.capu')).after(bar);
  let startSlides=()=>{},stopSlides=()=>{},moveSlide=()=>{};
  if(!home){
    const dock=el('div','<button aria-label="Diapositiva anterior">←</button><select aria-label="Apartat"></select><select aria-label="Diapositiva"></select><button aria-label="Diapositiva següent">→</button><button aria-label="Redueix">−</button><span></span><button aria-label="Amplia">+</button><button>Surt</button>','s4-dock');
    dock.setAttribute('role','group');dock.setAttribute('aria-label','Presentació');
    document.body.append(dock);
    const [prev,menu,pages,next,minus,value,plus,exit]=dock.children;
    const links=[...document.querySelectorAll('.nav a[data-v]')];
    links.forEach((a,i)=>menu.add(new Option(a.textContent.trim().replace(/\s+/g,' '),i)));
    let zoom=innerWidth<860?110:135,slides=[],page=0,back=false,view,oldScroll=0,oldHash;
    const opened=new Map();
    const active=()=>root.classList.contains('s4-board');
    const clear=()=>{
      document.querySelectorAll('.s4-off').forEach(e=>e.classList.remove('s4-off'));
      opened.forEach((state,d)=>d.open=state);opened.clear();
    };
    function sync(){
      prev.disabled=page===0&&menu.selectedIndex<=0;
      next.disabled=page===slides.length-1&&menu.selectedIndex>=links.length-1;
      minus.disabled=zoom<=85;plus.disabled=zoom>=185;value.textContent=zoom+'%';
      root.style.setProperty('--s4-zoom',zoom/100);
    }
    function display(n){
      page=Math.max(0,Math.min(n,slides.length-1));pages.selectedIndex=page;
      const chosen=slides[page];
      if(!chosen)return;
      for(const row of slides)for(const e of row.nodes)e.classList.toggle('s4-off',!chosen.nodes.includes(e));
      for(const row of slides)if(row.detail)row.detail.classList.toggle('s4-off',row!==chosen);
      if(chosen.detail)chosen.detail.open=true;
      sync();window.scrollTo({top:0,behavior:'instant'});
      dock.style.setProperty('--slide-progress',100*(page+1)/slides.length+'%');
      document.dispatchEvent(new Event('s4-slide'));
    }
    startSlides=(initial=false)=>{
      if(!active())return;
      clear();
      if(initial){oldScroll=scrollY;oldHash=location.hash}
      view=$('.vista:not([hidden])');
      if(!view)return;
      menu.selectedIndex=links.findIndex(a=>a.dataset.v===view.dataset.vista);
      const blocks=[...view.children].filter(e=>!e.matches('.segapt,script,style,template,dialog,[hidden]'));
      slides=[];
      let group=[],height=0;
      const push=()=>{
        if(!group.length)return;
        const name=group.find(e=>e.matches('h2,h3,h4,.capfoto'))||group[0].querySelector('h2,h3,h4,.exh b')||group[0];
        slides.push({nodes:group,title:name.textContent.trim().replace(/\s+/g,' ').slice(0,65)});
        group=[];height=0;
      };
      for(const e of blocks){
        if(e.id==='sketchup'){
          push();
          slides.push({nodes:[e],title:'Taller de SketchUp'});
          for(const d of e.querySelectorAll(':scope > details')){
            opened.set(d,d.open);
            slides.push({nodes:[e],detail:d,title:d.querySelector('summary').textContent.trim()});
          }
          continue;
        }
        const heading=e.matches('h2,h3,h4,.sub,.capfoto');
        const size=e.offsetHeight+20;
        const attach=group.at(-1)?.matches('h2,h3,h4,.sub,.capfoto');
        if(!attach&&(heading||e.matches('[data-sims],[data-quiz],[data-exs],.practica-s4,.qz,.exs,.portada')||height+size>520))push();
        group.push(e);height+=size;
      }
      push();
      pages.replaceChildren();
      slides.forEach((s,i)=>pages.add(new Option((i+1)+' / '+slides.length+' · '+s.title,i)));
      const target=document.getElementById(location.hash.slice(1));
      let n=target?slides.findIndex(s=>s.detail?.contains(target)):-1;
      if(n<0&&target)n=slides.findIndex(s=>s.nodes.some(e=>e.contains(target)));
      if(initial&&oldScroll>120&&n<0)n=slides.findIndex(s=>s.nodes.some(e=>e.getBoundingClientRect().bottom>80));
      display(back?slides.length-1:Math.max(n,0));back=false;
    };
    stopSlides=()=>{
      const anchor=slides[page]?.detail||slides[page]?.nodes[0];
      clear();
      if(location.hash===oldHash&&page===0)scrollTo(0,oldScroll);
      else anchor?.scrollIntoView({block:'start'});
    };
    moveSlide=dir=>{
      const destination=page+dir;
      if(destination>=0&&destination<slides.length)display(destination);
      else{
        const link=links[menu.selectedIndex+dir];
        if(link){back=dir<0;link.click()}
      }
    };
    prev.onclick=()=>moveSlide(-1);next.onclick=()=>moveSlide(1);
    pages.onchange=()=>display(pages.selectedIndex);
    menu.onchange=()=>links[menu.selectedIndex]?.click();
    minus.onclick=()=>{zoom-=25;sync()};plus.onclick=()=>{zoom+=25;sync()};
    exit.onclick=()=>board(false);
    addEventListener('hashchange',()=>startSlides());
    sync();
  }
  function board(on){
    if(root.classList.contains('s4-board')===on)return;
    root.classList.toggle('s4-board',on);
    if(on){startSlides(true);root.requestFullscreen?.().catch(()=>{});document.activeElement?.blur()}
    else {stopSlides();if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})}
  }
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)board(false)});
  bar.onclick=e=>{
    const action=e.target.closest('button')?.dataset.tool;
    if(action==='board')board(!root.classList.contains('s4-board'));
    if(action==='sheet')show('Consulta ràpida',entry.map(t=>'<p>'+(t.includes('|')?'<b>'+t.replace('|','</b> — '):t)+'</p>').join(''));
    if(action==='print'){
      show('Imprimeix o desa en PDF','<button id="s4-one">Apartat actual</button> <button id="s4-all">Tots els apunts</button>');
      content.onclick=e=>{if(!['s4-all','s4-one'].includes(e.target.id))return;dialog.close();root.classList.toggle('s4-all',e.target.id==='s4-all');window.print()};
    }
  };
  addEventListener('afterprint',()=>root.classList.remove('s4-all'));
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable],[role=slider]'))return;
    if(root.classList.contains('s4-board')){
      if(e.key==='Escape')board(false);
      if(!e.defaultPrevented&&['ArrowLeft','ArrowRight','PageUp','PageDown'].includes(e.key)){
        e.preventDefault();moveSlide(['ArrowRight','PageDown'].includes(e.key)?1:-1);
      }
      return;
    }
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
  const search=$('#cerca-cap');
  bar.remove();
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
  // Llegim les pàgines com a plantilles inertes: sense executar scripts ni
  // descarregar les imatges. Només s'indexen quan s'obre el cercador.
  const fold=s=>norm(s).replace(/micro\s*:?\s*bit/g,'microbit').replace(/[’'‘´\x60]/g,' ')
    .replace(/[^a-z0-9]+/g,' ').replace(/\b([ld]) +/g,'').trim();
  const equivalents={ley:'llei',voltaje:'tensio',voltatge:'tensio',intensidad:'intensitat',corriente:'corrent',robotica:'robotica',dibujo:'dibuix',diseño:'disseny',engranajes:'engranatges',neumatica:'pneumatica',presion:'pressio',impresion:'impressio',electricidad:'electricitat',circuito:'circuit',circuitos:'circuits',ohmios:'ohm',condensadores:'condensadors',submarino:'submari',escalera:'escala'};
  const keyText=s=>fold(s).split(' ').map(w=>Object.hasOwn(equivalents,w)?equivalents[w]:w).join(' ');
  const known=new Map(),catalog=[];
  let busy, ready=false;
  const clean=node=>node?.textContent.replace(/\s+/g,' ').trim()||'';
  async function source(href){
    const res=await fetch(href,{cache:'no-cache',signal:globalThis.AbortSignal?.timeout?.(12000)});
    if(!res.ok)throw Error(res.status);
    return res.text();
  }
  async function readUnit(u){
    const template=document.createElement('template');
    template.innerHTML=await source(url(u));
    const entries=[];
    for(const v of template.content.querySelectorAll('section[data-vista]')){
      const hash=v.dataset.vista;
      if(hash==='inici')continue;
      v.querySelectorAll('script,style,svg,.segapt,template').forEach(n=>n.remove());
      const title=clean(v.querySelector('h2'))||hash;
      const add=(target,name,desc)=>entries.push({target,title:name,desc:desc.slice(0,8000),key:keyText(name),body:keyText(desc.slice(0,8000))});
      let current=hash,heading=title,body='';
      for(const child of v.children){
        if(child.matches('h3[id],h4[id]')){
          add(current,heading,body);
          current=child.id;heading=clean(child);body='';
        }
        if(child.id==='sketchup'){
          for(const d of child.querySelectorAll(':scope > details[id]'))add(d.id,clean(d.querySelector('summary')),clean(d));
        }else body+=' '+clean(child);
      }
      add(current,heading,body);
    }
    if(!entries.length)throw Error('Sense apartats');
    known.set(u,entries);
  }
  async function readLabs(){
    const html=await source(ARREL+'index.html');
    for(const m of html.matchAll(/curs: "([^"]+)"[^\n]*?titol: "([^"]+)", descripcio: "([^"]+)", enllac: "(simuladors\/[\w/-]+\.html)"/g)){
      catalog.push({name:'Simulador · '+m[1],title:m[2],desc:m[3],key:keyText(m[2]),body:keyText(m[3]),fitxer:m[4]});
    }
  }
  function updateIndex(){
    if(busy)return busy;
    const queue=unitats.filter(u=>!tancada(u)&&!known.has(u));
    const worker=async()=>{while(queue.length){const u=queue.shift();try{await readUnit(u)}catch{}document.dispatchEvent(new Event('s4-index'))}};
    ready=false;
    busy=Promise.all([catalog.length?null:readLabs().catch(()=>{}),worker(),worker(),worker()]).finally(()=>{busy=null;ready=true;document.dispatchEvent(new Event('s4-index'))});
    return busy;
  }
  search.onclick=()=>{
    show('Cerca continguts','<input aria-label="Cerca continguts" type="search" placeholder="SketchUp, llei d’Ohm, micro:bit…"><div class="s4-filtres"><button aria-pressed="true">Tot</button><button aria-pressed="false">Unitats</button><button aria-pressed="false">Simuladors</button></div><p role="status"></p><div id="s4-results"></div>');
    const input=content.querySelector('input'),status=content.querySelector('p'),results=$('#s4-results'),buttons=[...content.querySelectorAll('.s4-filtres button')];
    let filter=0,timer;
    function render(){
      const q=keyText(input.value),words=q.split(' ').filter(Boolean),rows=[];
      const match=(row,name,href,kind)=>{
        const title=row.key,all=title+' '+row.body+' '+keyText(name);
        if(!words.every(w=>all.includes(w)))return;
        const score=!q?0:title===q?100:title.includes(q)?85:words.every(w=>title.includes(w))?75:row.body.includes(q)?45:25;
        rows.push({...row,name,href,score:score+(kind==='unit'?15:0)});
      };
      for(const u of unitats.filter(u=>!tancada(u))){
        if(filter===2)break;
        const name=(u.projecte?'':'UdP '+u.udp+' · ')+u.curt;
        match({title:name,key:keyText(name),desc:u.text,body:keyText(u.text)},'',url(u),'unit');
        if(q&&!keyText(name).includes(q))for(const item of known.get(u)||[])match(item,name,url(u)+'#'+item.target,'section');
      }
      if(filter!==1&&(q||filter===2))for(const item of catalog)if(!tancada(item))match(item,item.name,ARREL+item.fitxer,'lab');
      const partial=unitats.some(u=>!tancada(u)&&!known.has(u))||!catalog.length;
      status.textContent=(rows.length?rows.length+(rows.length===1?' resultat':' resultats'):ready?'Cap resultat. Prova un altre terme.':'Cercant…')+(!ready?' · Actualitzant…':partial?' · Índex parcial':'');
      rows.sort((a,b)=>b.score-a.score);
      results.replaceChildren();
      for(const r of rows){
        const a=el('a');a.href=r.href;a.textContent=r.title;
        if(r.name){const small=el('small');small.textContent=r.name;a.append(small)}
        if(q&&r.desc&&!r.key.includes(q)){
          const wordsRaw=r.desc.split(/\s+/),i=wordsRaw.findIndex(w=>words.some(t=>keyText(w).includes(t)));
          if(i>=0){const frag=el('small');frag.textContent=(i>6?'… ':'')+wordsRaw.slice(Math.max(0,i-6),i+13).join(' ')+(i+13<wordsRaw.length?'…':'');a.append(frag)}
        }
        results.append(a);
      }
    }
    const tick=()=>{clearTimeout(timer);timer=setTimeout(render,60)};
    const reload=()=>{updateIndex();render()};
    buttons.forEach((b,i)=>b.onclick=()=>{filter=i;buttons.forEach((x,j)=>x.setAttribute('aria-pressed',String(j===i)));render()});
    document.addEventListener('s4-index',tick);
    document.addEventListener('bloqueig',reload);
    dialog.addEventListener('close',()=>{clearTimeout(timer);document.removeEventListener('s4-index',tick);document.removeEventListener('bloqueig',reload)},{once:true});
    input.oninput=render;input.onkeydown=async e=>{if(e.key==='Enter'){e.preventDefault();await busy;if(input.isConnected&&dialog.open){render();results.firstChild?.click()}}};
    reload();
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
