/* Modes addicionals del Laboratori de vistes: isomètrica a partir de les vistes, exercici invers
   (quina peça té aquestes vistes?) i full per al quadern. Fa servir l'estat de la pàgina principal. */
(function(){
const I=window.VistesIso,C=I.C;
let mode='vistes',isoLines={},isoPending=null,isoShown=false,isoChecked=false,isoTool='line';

/* ---------- Estructura ---------- */
const ws=document.querySelector('.workspace');
const bar=document.createElement('div');bar.className='modes';bar.innerHTML=`<nav id="modeNav" aria-label="Tipus d'exercici"><button data-mode="vistes" class="active">Dibuixa les vistes</button><button data-mode="iso">Dibuixa la peça en isomètrica</button><button data-mode="invers">Quina peça és?</button></nav><button id="printBtn">Full per al quadern</button>`;
ws.before(bar);
const ws2=document.createElement('div');ws2.className='workspace';ws2.id='ws2';ws2.hidden=true;
ws2.innerHTML=`<section class="card"><div class="cardhead"><div><p class="eyebrow">01 / OBSERVA</p><h2 id="x-title"></h2></div><span class="pill" id="x-size"></span></div><p class="instruction" id="x-viewsInfo"></p><div class="roviews" id="x-views"></div></section>
<section class="card" id="x-iso"><div class="cardhead"><div><p class="eyebrow">02 / REPRESENTA</p><h2>Dibuixa la peça en isomètrica</h2></div><button id="x-clear" class="textbtn">Esborra</button></div>
<p class="instruction">Clica un punt de la trama i després un altre per traçar una aresta visible (també en diagonal). Pots seguir des del darrer punt; clica’l una altra vegada per acabar. A la isomètrica només es dibuixen les arestes visibles. La fletxa vermella indica l’alçat.</p>
<div class="drawing-tools"><button data-isotool="line" class="active"><svg class="ico" viewBox="0 0 24 8" aria-hidden="true"><line x1="0" y1="4" x2="24" y2="4" stroke="currentColor" stroke-width="2.6"/></svg> Línia</button><button data-isotool="erase">Esborra línia</button><button id="x-undo">Desfés</button></div>
<div class="isogrid" id="x-isogrid"></div>
<div id="x-feedback" class="xfeedback" role="status">Dibuixa la peça i comprova-la.</div>
<div class="actions"><button id="x-model" class="textbtn">Mostra el model 3D</button><button id="x-solution" class="textbtn">Mostra la solució</button><button id="x-check" class="primary">Comprova el dibuix →</button></div></section>
<section class="card" id="x-inv" hidden><div class="cardhead"><div><p class="eyebrow">02 / TRIA</p><h2>Quina peça té aquestes vistes?</h2></div></div>
<p class="instruction">Observa l’alçat, la planta i el perfil, i tria la peça que hi correspon. Totes les opcions estan dibuixades des del mateix punt de vista; la fletxa vermella indica l’alçat.</p>
<div class="options4" id="x-options"></div><div id="x-invFeedback" class="xfeedback" role="status">Tria una de les quatre peces.</div>
<div class="actions"><button id="x-next" class="primary">Peça següent →</button></div></section>`;
ws.after(ws2);
const dlg=document.createElement('dialog');dlg.id='printDlg';dlg.innerHTML=`<button class="tanca" aria-label="Tanca">✕</button><p class="eyebrow">FULL PER AL QUADERN</p><h2>Imprimeix la peça actual</h2>
<fieldset><legend>Què han de dibuixar?</legend><label><input type="radio" name="ptype" value="vistes" checked> Les vistes (alçat, planta i perfil) a partir de la peça en isomètrica</label><label><input type="radio" name="ptype" value="iso"> La peça en isomètrica a partir de les vistes</label><label><input type="radio" name="ptype" value="tots"> Les dues coses en el mateix full</label></fieldset>
<label class="chk"><input type="checkbox" id="pSol"> Amb la solució (full del professor)</label>
<div class="actions"><button id="pGo" class="primary">Imprimeix</button></div>`;
document.body.append(dlg);
const sheet=document.createElement('div');sheet.id='printSheet';document.body.append(sheet);

/* ---------- Vistes de només lectura ---------- */
function viewSVG(n,g,N,opt={}){const s=100/N;let out='';
 if(opt.grid!==false)for(let i=0;i<=N;i++)out+=`<line x1="0" y1="${i*s}" x2="100" y2="${i*s}" stroke="#d9d9d9" stroke-width=".5"/><line x1="${i*s}" y1="0" x2="${i*s}" y2="100" stroke="#d9d9d9" stroke-width=".5"/>`;
 if(opt.fill!==false)out+=g.fill.map(([u,v,w,h])=>`<rect x="${u*s}" y="${v*s}" width="${w*s+.05}" height="${h*s+.05}" fill="${PAINT[n]}" stroke="${PAINT[n]}" stroke-width=".35"/>`).join('');
 if(opt.lines!==false)out+=lineSVG(g.edges,s,opt.sw||1.6,'#000');
 return `<svg viewBox="-3 -3 106 106" role="img" aria-label="${opt.label||''}">${out}</svg>`}
function layout(p,cell){const dret=p.fletxa==='L',lbl={front:'Alçat',side:dret?'Perfil dret':'Perfil esquerre',top:'Planta'};const c=n=>cell(n,lbl[n]),e='<div class="rov empty"></div>';
 return dret?c('side')+c('front')+e+c('top'):c('front')+c('side')+c('top')+e}
function renderViews(){const p=piece(),g=geo();$('x-title').textContent=SHORT[p.col]+' - '+p.nom;$('x-size').textContent=`${p.N} × ${p.N} × ${p.N}`;
 $('x-viewsInfo').textContent=p.fletxa==='L'?'Fletxa a l’esquerra: el perfil dret va a l’esquerra de l’alçat i la planta, a sota.':'Fletxa a la dreta: el perfil esquerre va a la dreta de l’alçat i la planta, a sota.';
 $('x-views').innerHTML=layout(p,(n,l)=>`<div class="rov ${n}"><h3><i></i>${l}</h3>${viewSVG(n,g[n],p.N,{label:l})}</div>`)}

/* ---------- Isomètrica ---------- */
let expected={},history=[];
function isoBox(N,arrow,pad=.9){const b=I.bounds(N,arrow);return {x:b.i0*C-pad,y:-b.j1*.5-pad,w:(b.i1-b.i0)*C+2*pad,h:(b.j1-b.j0)*.5+2*pad}}
function arrowSVG(N,arrow,sw=.09){const a=arrow==='L'?[N/2,-1.6,0]:[N/2,-1.6,0],b=[N/2,-.25,0];const P1=I.proj(a,arrow),P2=I.proj(b,arrow);const x1=P1[0]*C,y1=-P1[1]*.5,x2=P2[0]*C,y2=-P2[1]*.5;const ang=Math.atan2(y2-y1,x2-x1),h=.32;
 return `<g stroke="#c00000" stroke-width="${sw}" fill="#c00000"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><polygon points="${x2},${y2} ${x2-h*Math.cos(ang-.45)},${y2-h*Math.sin(ang-.45)} ${x2-h*Math.cos(ang+.45)},${y2-h*Math.sin(ang+.45)}" stroke="none"/></g><text x="${x1}" y="${y1+.45}" font-size=".38" fill="#c00000" font-weight="700" text-anchor="middle" font-family="Helvetica,Arial,sans-serif">ALÇAT</text>`}
function segSVG(keys,color,sw,extra=''){return keys.map(k=>{const [i1,j1,i2,j2]=k.split(',').map(Number);return `<line x1="${i1*C}" y1="${-j1/2}" x2="${i2*C}" y2="${-j2/2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`}).join('')}
function isoSVG(p,opt={}){const N=p.N,b=isoBox(N,p.fletxa);let out=`<svg viewBox="${b.x} ${b.y} ${b.w} ${b.h}" role="img" aria-label="Trama isomètrica">`;
 const pts=I.lattice(N,p.fletxa);for(const [i,j] of pts)out+=`<circle cx="${i*C}" cy="${-j/2}" r="${opt.dot||.045}" fill="#8c8c8c"/>`;
 out+=arrowSVG(N,p.fletxa);
 if(opt.solution)out+=segSVG(Object.keys(expected),'#000',opt.sw||.075);
 if(opt.lines){const keys=Object.keys(opt.lines);out+=segSVG(keys.filter(k=>!opt.bad||!opt.bad.has(k)),'#000',.075)+segSVG(keys.filter(k=>opt.bad&&opt.bad.has(k)),'#c00000',.085)}
 if(opt.pending){const [i,j]=opt.pending;out+=`<circle cx="${i*C}" cy="${-j/2}" r=".13" fill="#e69138" stroke="#783f04" stroke-width=".03"/>`}
 return out+'</svg>'}
function renderIso(){const p=piece(),corba=G.curved(p.shape);$('x-iso').querySelectorAll('.drawing-tools,.actions').forEach(e=>e.hidden=corba);if(corba){$('x-isogrid').innerHTML='';$('x-feedback').className='xfeedback';$('x-feedback').textContent='Aquesta peça té superfícies corbes i no es pot dibuixar unint punts de la trama. Tria una peça sense corbes per practicar la isomètrica.';return}$('x-isogrid').innerHTML=isoSVG(p,{solution:isoShown,lines:isoShown?null:isoLines,pending:isoPending,bad:isoChecked?new Set(Object.keys(isoLines).filter(k=>!expected[k])):null});
 const svg=$('x-isogrid').firstChild;svg.addEventListener('pointerdown',isoDown);
 document.querySelectorAll('[data-isotool]').forEach(b=>{b.classList.toggle('active',b.dataset.isotool===isoTool);b.setAttribute('aria-pressed',b.dataset.isotool===isoTool)})}
function svgPoint(svg,e){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());return [q.x,q.y]}
function isoDown(e){if(isoShown)return;e.preventDefault();const p=piece(),svg=e.currentTarget,[X,Y]=svgPoint(svg,e);
 if(isoTool==='erase'){let best=null,bd=.25;for(const k of Object.keys(isoLines)){const [i1,j1,i2,j2]=k.split(',').map(Number);const ax=i1*C,ay=-j1/2,bx=i2*C,by=-j2/2,dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((X-ax)*dx+(Y-ay)*dy)/(dx*dx+dy*dy)));const d=Math.hypot(X-ax-dx*t,Y-ay-dy*t);if(d<bd){bd=d;best=k}}
  if(best){history.push({...isoLines});delete isoLines[best];isoChanged()}return}
 let best=null,bd=.3;for(const q of I.lattice(p.N,p.fletxa)){const d=Math.hypot(q[0]*C-X,-q[1]/2-Y);if(d<bd){bd=d;best=q}}if(!best)return;
 if(!isoPending){isoPending=best;renderIso();return}
 if(isoPending[0]===best[0]&&isoPending[1]===best[1]){isoPending=null;renderIso();return}
 history.push({...isoLines});for(const k of I.split(isoPending,best))isoLines[k]='solid';isoPending=best;isoChanged()}
function isoChanged(){isoChecked=false;$('x-feedback').className='xfeedback';$('x-feedback').textContent='Quan ho tenguis, comprova el dibuix.';renderIso()}
function isoCheck(){const drawn=Object.keys(isoLines),exp=Object.keys(expected);const extra=drawn.filter(k=>!expected[k]).length,miss=exp.filter(k=>!isoLines[k]).length;isoChecked=true;
 const fb=$('x-feedback');if(!extra&&!miss){fb.className='xfeedback good';fb.textContent=isoShown?'Aquesta és la solució. Prem «Esborra» i dibuixa-la tu.':'Molt bé! La perspectiva isomètrica és correcta.'}
 else{fb.className='xfeedback';fb.textContent=(miss?`Hi falten ${miss} ${miss===1?'tram':'trams'} d’aresta. `:'')+(extra?`Hi ha ${extra} ${extra===1?'tram que no hi va':'trams que no hi van'} (en vermell). `:'')+'Recorda: només arestes visibles.'}
 renderIso()}

/* ---------- Exercici invers ---------- */
function viewsKey(shape,p){const g=G.geometry(shape,p.N);return JSON.stringify([g.front.edges,g[sideName(p)].edges,g.top.edges].map(o=>Object.keys(o).sort().map(k=>k+o[k])))}
function rng(seed){let s=0;for(const ch of seed)s=(s*31+ch.charCodeAt(0))>>>0;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let invAnswered=false;
function buildOptions(){const p=piece(),r=rng(p.id),target=viewsKey(p.shape,p),seen=new Set([target]),opts=[{shape:p.shape,ok:true}];
 for(const name of shuffle(['mirrorX','mirrorY','rotZ90','rotZ180','rotZ270'],r)){if(opts.length>=3)break;let s;try{s=I.transform(p.shape,p.N,name)}catch{continue}const k=viewsKey(s,p);if(seen.has(k))continue;seen.add(k);opts.push({shape:s,ok:false})}
 const pool=shuffle(P.filter(q=>q!==p&&q.N===p.N),r).sort((a,b)=>(b.col===p.col)-(a.col===p.col));
 for(const q of pool){if(opts.length>=4)break;const k=viewsKey(q.shape,p);if(seen.has(k))continue;seen.add(k);opts.push({shape:q.shape,ok:false})}
 return shuffle(opts,r)}
function renderInverse(){const p=piece(),opts=buildOptions();invAnswered=false;$('x-invFeedback').className='xfeedback';$('x-invFeedback').textContent='Tria una de les quatre peces.';
 const host=$('x-options');host.innerHTML='';opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.setAttribute('aria-label','Opció '+'ABCD'[i]);
  const c=document.createElement('canvas');I.paint(c,o.shape,p.N,p.fletxa,{k:34,arrow:true});const wrap=document.createElement('div');wrap.className='optimg';wrap.append(c);
  b.append(wrap);b.insertAdjacentHTML('beforeend',`<span class="optl">${'ABCD'[i]}</span>`);
  b.onclick=()=>{if(invAnswered&&!o.ok)return;const fb=$('x-invFeedback');if(o.ok){invAnswered=true;b.classList.add('ok');fb.className='xfeedback good';fb.textContent=`Correcte! La peça ${'ABCD'[i]} és la que té aquestes vistes.`}
   else{b.classList.add('bad');const g=G.geometry(o.shape,p.N),t=geo();const diff=[['front','l’alçat'],['top','la planta'],['side','el perfil']].filter(([n])=>JSON.stringify(g[n==='side'?sideName(p):n].edges)!==JSON.stringify(t[n].edges)).map(x=>x[1]);
    fb.className='xfeedback';fb.textContent=`La peça ${'ABCD'[i]} no hi correspon: ${diff.length?'no coincideix '+diff.join(', ').replace(/, ([^,]*)$/,' ni $1')+'.':'revisa-la.'} Torna-ho a provar.`}};
  host.append(b)})}

/* ---------- Canvi de mode ---------- */
function refresh(){const p=piece();expected=I.edges(p.shape,p.N,p.fletxa);isoLines={};history=[];isoPending=null;isoShown=false;isoChecked=false;
 $('x-feedback').className='xfeedback';$('x-feedback').textContent='Dibuixa la peça i comprova-la.';
 if(mode!=='vistes'){renderViews();if(mode==='iso')renderIso();else renderInverse()}}
function setMode(m){mode=m;document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.mode===m);b.setAttribute('aria-pressed',b.dataset.mode===m)});
 ws.hidden=m!=='vistes';ws2.hidden=m==='vistes';$('x-iso').hidden=m!=='iso';$('x-inv').hidden=m!=='invers';
 if(m==='vistes'){model3d.show($('colors').checked);draw()}refresh()}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
document.querySelectorAll('[data-isotool]').forEach(b=>b.onclick=()=>{isoTool=b.dataset.isotool;isoPending=null;renderIso()});
$('x-clear').onclick=()=>{isoLines={};history=[];isoPending=null;isoShown=false;isoChanged()};
$('x-undo').onclick=()=>{if(history.length){isoLines=history.pop();isoPending=null;isoChanged()}};
$('x-check').onclick=isoCheck;
$('x-solution').onclick=()=>{isoShown=true;isoPending=null;$('x-feedback').className='xfeedback';$('x-feedback').textContent='Aquesta és la solució. Prem «Esborra» per practicar sense ajuda.';renderIso()};
$('x-model').onclick=()=>{const host=$('x-isogrid');if(host.querySelector('canvas')){renderIso();$('x-model').textContent='Mostra el model 3D';return}const c=document.createElement('canvas');I.paint(c,piece().shape,piece().N,piece().fletxa,{k:40,arrow:true});c.className='isohelp';host.replaceChildren(c);$('x-model').textContent='Amaga el model 3D'};
$('x-next').onclick=()=>move(1);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isoPending){isoPending=null;renderIso()}});
const baseInit=init;init=function(){baseInit();if(mode!=='vistes'){model3d.hide();ws.hidden=true}refresh();$('x-model').textContent='Mostra el model 3D'};

/* ---------- Full per al quadern ---------- */
$('printBtn').onclick=()=>{const corba=G.curved(piece().shape);dlg.querySelectorAll('[name=ptype]').forEach(r=>{if(r.value!=='vistes'){r.disabled=corba;r.parentNode.style.opacity=corba?.45:1}});if(corba)dlg.querySelector('[name=ptype][value=vistes]').checked=true;dlg.showModal()};dlg.querySelector('.tanca').onclick=()=>dlg.close();
function emptyGrid(N){return viewSVG('front',{fill:[],edges:{}},N,{fill:false,lines:false})}
$('pGo').onclick=()=>{const p=piece(),g=geo(),type=dlg.querySelector('[name=ptype]:checked').value,sol=$('pSol').checked;
 const src=p.font?srcText(p):'Laboratori de vistes';
 const c=document.createElement('canvas');I.paint(c,p.shape,p.N,p.fletxa,{k:60,plain:true,lw:3,arrow:true});
 const isoImg=`<div class="p-iso"><img src="${c.toDataURL()}" alt="Peça en isomètrica"></div>`;
 const views=(withSol)=>`<div class="p-views">${layout(p,(n,l)=>`<div class="rov"><h3>${l}</h3>${withSol?viewSVG(n,g[n],p.N,{fill:false,sw:1.8}):emptyGrid(p.N)}</div>`)}</div>`;
 let body='';
 if(type==='vistes'||type==='tots')body+=`<div class="p-sec"><h3 class="p-q">Dibuixa l’alçat, la planta i el ${p.fletxa==='L'?'perfil dret':'perfil esquerre'} de la peça. La fletxa indica l’alçat.</h3><div class="p-row">${isoImg}${views(sol)}</div></div>`;
 if(type==='iso'||type==='tots'){expected=I.edges(p.shape,p.N,p.fletxa);body+=`<div class="p-sec p-sec-iso"><h3 class="p-q">Dibuixa la peça en perspectiva isomètrica a partir de les seves vistes.</h3><div class="p-row">${views(true)}<div class="p-isogrid">${isoSVG(p,{solution:sol,dot:.05,sw:.07})}</div></div></div>`}
 sheet.innerHTML=`<img class="logo" src="s3-tecno-capcalera.png" alt="Tecnologia i digitalització II, S3"><table class="s2-head"><tr><td class="lbl">Full de treball</td><td class="strong">Laboratori de vistes</td></tr></table>
 <table class="p-nom"><tr><td class="lbl">Nom i llinatges:</td><td></td><td class="lbl">Grup:</td><td class="g"></td></tr></table>
 <p class="p-titol"><b>${SHORT[p.col]+' - '+p.nom}</b> <span>${src}${sol?' - Solució':''}</span></p>${body}`;
 dlg.close();const imgs=[...sheet.querySelectorAll('img')];Promise.all(imgs.map(im=>im.complete?1:new Promise(r=>{im.onload=im.onerror=r}))).then(()=>setTimeout(()=>window.print(),50))};
})();
