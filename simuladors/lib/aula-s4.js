(() => {
  'use strict';
  const $ = s=>document.querySelector(s);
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
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable],[role=slider]'))return;
    if(!home && e.altKey&&['ArrowLeft','ArrowRight'].includes(e.key)){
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
  const dialog=el('dialog','<form method="dialog"><strong id="s4-title"></strong><button>Tanca ×</button></form><div class="s4-content"></div>','s4-dialog');
  dialog.setAttribute('aria-labelledby','s4-title');document.body.append(dialog);
  const content=dialog.lastChild;
  function show(title,html){
    $('#s4-title').textContent=title;content.innerHTML=html;
    content.onclick=null; if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;(content.querySelector('input')||dialog.querySelector('button')).focus();
  }
  const path=u=>u.fitxer.split('/').pop().replace(/\.html$/,'');
  const quick=el('div','','s4-quick');$('.accions').after(quick);
  const search=$('#cerca-cap');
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
