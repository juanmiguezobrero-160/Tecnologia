// Presentació de la UdP 2. Els esquemes i les dades són independents dels apunts.
(()=>{
'use strict';
const names=['Circuits','Magnituds','Llei d’Ohm','Potència i energia','Factura de la llum','Efecte Joule','Resolució de circuits','Lleis de Kirchhoff'];
const red='#910505',ink='#161616';
const line=(d,c=ink)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
const label=(x,y,t,c=ink,f=29)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+f+'" font-weight="600">'+t+'</text>';
const rect=(x,y,w,h,fill='#fae1dc',stroke=red)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4"/>';
const dot=(x,y,r=7,c=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const pic=(alt,body)=>'<svg viewBox="0 0 540 310" role="img" aria-label="'+alt+'">'+body+'</svg>';
const resistor=(x,y,t)=>rect(x-53,y-18,106,36)+label(x,y-34,t);
const battery=(x,y,t)=>line('M'+x+' '+(y-14)+'h-26h52 M'+(x-13)+' '+(y+14)+'h26')+label(x-25,y-24,'+',red,22)+label(x+64,y+10,t);
const flow=(x,y)=>line('M'+x+' '+y+'h80m-15 -12l15 12-15 12',red)+label(x+36,y-15,'I',red,23);
function circuit(v,r,other='',open=false){
 const wire=line('M55 146V82H485V258H55V174')+battery(55,160,v);
 return pic('Circuit amb una pila de '+v+' i '+r+(other?' i '+other:''),wire+
   (other?resistor(195,82,r)+resistor(385,82,other):resistor(270,82,r))+
   (open?rect(208,249,124,18,'white','white')+line('M202 258L307 203')+dot(202,258)+dot(338,258):flow(259,179)));
}
function parallel(a,b,v,mixed=false){
 return pic('Dues branques en paral·lel'+(mixed?' i una resistència en sèrie':''),line('M46 150V80H490V260H46V178 M180 80V193H490')+
 battery(46,164,v)+resistor(335,80,a)+resistor(335,193,b)+dot(180,80)+dot(490,193)+
 (mixed?rect(82,62,69,36)+label(116,46,'2 Ω'):flow(80,80)));
}
function meter(symbol){
 const amp=symbol==='A';
 return pic(amp?'Amperímetre en sèrie':'Voltímetre en paral·lel',line('M48 173V97H490V270H48V201')+battery(48,187,'9 V')+resistor(297,97,'30 Ω')+
 (amp?'':line('M193 97V196H401V97')+dot(193,97)+dot(401,97))+
 dot(297,amp?270:196,35,red)+dot(297,amp?270:196,30,'white')+label(297,amp?280:206,symbol,red,30));
}
const formula=(big,small)=>pic(big,label(270,144,big,red,64)+line('M76 183H464','#d7d4d1')+label(270,240,small,ink,30));
const bars=(data,max)=>pic('Comparació de magnituds',data.map(([name,value,unit],i)=>{
 const y=30+96*i;
 return label(86,y+18,name,ink,23)+rect(178,y,300*value/max,23,i?'#990000':'#222',i?red:ink)+label(330,y+59,unit,i?red:ink,24)
}).join(''));
const ac=pic('Corrent continu i corrent altern',label(89,78,'Continu')+line('M190 95H512 M190 246H512','#ccc')+line('M190 54H512',red)+label(89,251,'Altern')+line('M190 246q40-110 80 0t80 0t80 0t80 0',red));
const heat=pic('Resistència que transforma energia elèctrica en calor',line('M25 218H105l20-35 45 70 45-70 45 70 45-70 45 70 45-70 20 35H515')+[170,265,360].map(x=>line('M'+x+' 136q-28-25 0-51t0-51m-15 18 15-18 17 10',red)).join(''));
const node=pic('Nus amb una entrada i dues sortides',line('M35 155H270L445 47M270 155L445 263')+dot(270,155,12,red)+line('M157 143l18 12-18 12M349 91l22 2-8 20M349 219l22-2-8-20',red)+label(100,128,'0,8 A')+label(447,98,'0,3 A')+label(441,220,'I₂ ?',red));
const mesh=pic('Dues malles amb una resistència comuna',line('M45 154V72H496V154M496 182V267H45V182M270 72V267')+battery(45,168,'9 V')+battery(496,168,'').replace('x="558"','x="410"')+label(425,177,'6 V')+resistor(158,72,'3 Ω')+resistor(386,72,'3 Ω')+rect(252,124,36,90)+label(327,180,'3 Ω')+dot(270,72)+dot(270,267)+label(270,45,'V?',red));
const led=pic('LED en sèrie amb una resistència',line('M48 150V82H485V258H48V178')+battery(48,164,'9 V')+resistor(271,82,'R ?')+rect(463,131,45,73,'white','white')+line('M485 127V146M452 195H518M485 195V211')+'<path d="M455 146H515L485 195Z" fill="#900"/>'+line('M448 152l-29-24m0 12v-12h14M429 180l-29-24m0 12v-12h14',red)+label(300,178,'LED · 2 V',red)+label(300,221,'20 mA'));
const deck=[];
function add(n,title,question,image,given,step,answer,lab){
 deck.push({n,title,question,image,rows:[given,step,answer],lab});
}
add(1,'Per què no circula corrent?','Segueix el camí des del pol positiu fins al negatiu.',circuit('9 V','30 Ω','',true),'Interruptor obert','El camí està interromput.','I = 0 A','#labCurt');
add(1,'Què canvia quan tancam el circuit?','Identifica el generador, el receptor i els conductors.',circuit('9 V','30 Ω'),'La pila manté la tensió.','Els cables tanquen el camí.','La resistència s’escalfa.','#labCurt');
add(1,'El corrent sempre va en el mateix sentit?','Compara una pila amb un endoll de casa.',ac,'Pila · corrent continu','Endoll · corrent altern','El corrent altern canvia de sentit.');
add(1,'Quina protecció ha d’actuar?','Un cable uneix dos punts del circuit amb una resistència molt baixa.',formula('I = V / R','Si R baixa, I puja'),'Un curtcircuit','El corrent augmenta molt.','El magnetotèrmic talla el circuit.','#labCurt');
add(2,'Què mesuram en un circuit?','Compara la tensió, la intensitat i la resistència.',circuit('9 V','30 Ω'),'Tensió · volts (V)','Resistència · ohms (Ω)','Intensitat · amperes (A)','analogia-hidraulica');
add(2,'Quanta càrrega passa cada segon?','Per una secció del cable passen 6 coulombs en 3 segons.',formula('I = Q / t','1 A = 1 C/s'),'Q = 6 C     ·     t = 3 s','I = 6 C / 3 s','I = 2 A');
add(2,'On connectaries l’amperímetre?','Volem mesurar el corrent que passa per la resistència.',meter('A'),'Seguim el camí del corrent.','El corrent passa pel mesurador.','Amperímetre en sèrie');
add(2,'I si volem mesurar la tensió?','Comparam els dos extrems de la resistència.',meter('V'),'Una punta a cada extrem.','El voltímetre forma una branca.','Voltímetre en paral·lel');
add(2,'Quin fil ofereix més resistència?','Dos fils del mateix material i secció fan 2 m i 4 m.',formula('R = ρ · L / S','Mateix material i secció'),'La longitud es duplica.','R és proporcional a L.','El fil de 4 m té el doble de resistència.','#v-a2 .lab');
add(3,'Què passa si doblam la tensió?','La resistència es manté a 30 Ω.',circuit('9 V','30 Ω'),'9 V   →   0,3 A','18 V   →   18 / 30','0,6 A · el doble','llei-ohm');
add(3,'I si doblam la resistència?','Ara mantenim la pila de 9 V i passam de 30 Ω a 60 Ω.',circuit('9 V','60 Ω'),'30 Ω   →   0,3 A','60 Ω   →   9 / 60','0,15 A · la meitat','llei-ohm');
add(3,'Com aïllam cada magnitud?','Una resistència de 220 Ω és recorreguda per un corrent de 20 mA.',formula('V = I · R','I = V / R      R = V / I'),'20 mA = 0,020 A','V = 0,020 × 220','V = 4,4 V','llei-ohm');
add(3,'Quina resistència necessita el LED?','La pila dona 9 V. El LED té una caiguda de 2 V a 20 mA.',led,'A la resistència li queden 7 V.','R = 7 / 0,020','R = 350 Ω','funcions-resistencia');
add(4,'Quina potència té aquest motor?','El motor funciona a 12 V i consumeix 2 A.',formula('P = V · I','1 W = 1 J/s'),'12 V   ·   2 A','P = 12 × 2','P = 24 W','#calcP');
add(4,'Potència i energia són el mateix?','Un radiador de 2.000 W funciona durant mitja hora.',formula('E = P · t','kW × h = kWh'),'2.000 W = 2 kW','30 min = 0,5 h','E = 2 × 0,5 = 1 kWh','#calcP');
add(4,'Quina bombeta consumeix menys?','Les dues fan la mateixa llum durant 100 hores.',bars([['Clàssica',60,'60 W'],['LED',9,'9 W']],60),'Clàssica · 6 kWh','LED · 0,9 kWh','Estalvi · 5,1 kWh','#calcP');
add(5,'Si no gastam energia, pagam res?','Diferencia la potència contractada de l’energia consumida.',formula('kW ≠ kWh','Potència ≠ energia'),'Part fixa · potència','Part variable · energia','Amb 0 kWh pot quedar un cost fix.','consum-factura');
add(5,'A quina hora convé posar la rentadora?','Compara dos preus hipotètics per al mateix consum de 2 kWh.',bars([['Preu A',24,'0,24 €/kWh'],['Preu B',12,'0,12 €/kWh']],24),'Preu A · 2 × 0,24 = 0,48 €','Preu B · 2 × 0,12 = 0,24 €','Estalvi · 0,24 € per rentada','consum-factura');
add(5,'Podem encendre els dos aparells?','Tenim 3,45 kW contractats. La resta dels aparells estan apagats.',bars([['Forn',2,'2 kW'],['Escalfador',1.8,'1,8 kW']],2),'Potència simultània','2 + 1,8 = 3,8 kW','Superam el límit en 0,35 kW.','consum-factura');
add(5,'Quant costa un mes de consum?','Calcula només el terme d’energia amb un preu constant de 0,20 €/kWh.',formula('6 kWh/dia','30 dies'),'6 × 30 = 180 kWh','180 × 0,20 €/kWh','36 € pel consum','consum-factura');
add(6,'Per què s’escalfa un conductor?','El corrent travessa un material que ofereix resistència.',heat,'Energia elèctrica','Interacció amb el material','Energia tèrmica · efecte Joule','#v-a6 .lab');
add(6,'Quanta energia es transforma en calor?','Hi circulen 2 A durant 10 s. La resistència és de 5 Ω.',formula('Q = I² · R · t','A² × Ω × s = J'),'I² = 2² = 4 A²','Q = 4 × 5 × 10','Q = 200 J','#v-a6 .lab');
add(6,'Si doblam el corrent, doblam la calor?','Mantenim la resistència i el temps de l’exemple anterior.',bars([['2 A',2,'2 A'],['4 A',4,'4 A']],4),'Amb 2 A · 200 J','Amb 4 A · 4² × 5 × 10','800 J · quatre vegades més','#v-a6 .lab');
add(7,'Què comparteixen en sèrie?','Les dues resistències formen un únic camí.',circuit('12 V','10 Ω','20 Ω'),'R total = 10 + 20 = 30 Ω','I = 12 / 30 = 0,4 A','Hi passen els mateixos 0,4 A.','laboratori-circuits');
add(7,'Com es reparteix la tensió?','Aplica la llei d’Ohm a cada resistència del circuit anterior.',circuit('12 V','10 Ω','20 Ω'),'V₁ = 0,4 × 10 = 4 V','V₂ = 0,4 × 20 = 8 V','Comprovació · 4 + 8 = 12 V','laboratori-circuits');
add(7,'Què comparteixen en paral·lel?','Les dues branques estan connectades als mateixos dos punts.',parallel('6 Ω','12 Ω','12 V'),'I₁ = 12 / 6 = 2 A','I₂ = 12 / 12 = 1 A','I total = 3 A · R total = 4 Ω','laboratori-circuits');
add(7,'Per on començam un circuit mixt?','Localitza primer les dues resistències en paral·lel.',parallel('6 Ω','12 Ω','12 V',true),'6 Ω ∥ 12 Ω = 4 Ω','R total = 2 + 4 = 6 Ω','I total = 12 / 6 = 2 A','resolutor-circuits-mixtos');
add(8,'Quin corrent surt per la segona branca?','En un nus, la suma dels corrents que entren és igual a la dels que surten.',node,'0,8 A = 0,3 A + I₂','I₂ = 0,8 − 0,3','I₂ = 0,5 A');
add(8,'Què passa si feim una volta completa?','En una malla, la suma dels canvis de tensió és zero.',circuit('12 V','10 Ω','20 Ω'),'+12 V − 4 V − V₂ = 0','V₂ = 12 − 4','V₂ = 8 V');
add(8,'Com calculam la tensió del nus?','Pren el conductor inferior com a 0 V. Quina tensió té el nus superior?',mesh,'Entren (9 − V)/3 i (6 − V)/3.','Surt V/3. Per tant, 15 − 2V = V.','V = 5 V','#v-a8 .lab');
add(8,'Com comprovam els resultats?','Al nus superior tenim 5 V. Calcula els corrents de cada branca.',mesh.replace('V?','5 V'),'Esquerra · (9 − 5) / 3 = 4/3 A','Dreta · (6 − 5) / 3 = 1/3 A','Centre · 5/3 A = 4/3 A + 1/3 A','#v-a8 .lab');
const modal=document.createElement('dialog');
modal.id='electric-deck';
modal.setAttribute('aria-label','Presentació d’electricitat');
modal.innerHTML=`
<style>
body:has(#electric-deck[open]){overflow:hidden}
#electric-deck{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:hidden;padding:0;border:0;margin:0;color:#171717;background:#121212;box-sizing:border-box;font:400 28px/1.2 "Helvetica Neue",Arial,sans-serif}
#electric-deck::backdrop{background:#121212}
#electric-deck [hidden]{display:none!important}
#electric-deck .ed-stage{position:absolute;top:50%;left:50%;width:1280px;height:720px;overflow:hidden;transform:translate(-50%,-50%) scale(var(--fit,1));background:white;box-sizing:border-box;padding:0 56px}
#electric-deck .ed-head,#electric-deck .ed-foot,#electric-deck .ed-nav{display:flex;align-items:center;gap:14px}
#electric-deck .ed-head{height:88px;border-bottom:3px solid #161616;justify-content:space-between;font-size:23px}
#electric-deck .ed-head strong{color:#900;font-weight:700}
#electric-deck .ed-title{font:700 53px/1.08 "Helvetica Neue",Arial,sans-serif;letter-spacing:-1.6px;margin:39px 0 17px;text-align:left;color:#111;background:none;border:0;padding:0}
#electric-deck .ed-question{font-size:30px;line-height:1.28;max-width:1160px;min-height:77px;color:#303030}
#electric-deck .ed-body{display:grid;grid-template-columns:1fr 1fr;height:314px;align-items:center}
#electric-deck .ed-visual{padding-right:36px}
#electric-deck .ed-visual svg{width:100%;height:auto;max-height:305px;display:block;font-family:"Helvetica Neue",Arial,sans-serif}
#electric-deck .ed-rows{border-left:2px solid #ddd;padding-left:44px}
#electric-deck .ed-row{height:95px;display:flex;align-items:center;font-size:31px;line-height:1.15;font-weight:500;box-sizing:border-box}
#electric-deck .ed-row+.ed-row{border-top:2px solid #ddd}
#electric-deck .ed-row:last-child{font-weight:bold;font-size:34px;color:#910505}
#electric-deck .ed-row.ed-pending{color:#888;font-size:24px;font-weight:400}
#electric-deck .ed-foot{position:absolute;bottom:40px;left:56px;right:56px;height:64px}
#electric-deck button.ed-btn{box-sizing:border-box;cursor:pointer;background:transparent;border:0;color:#181818;font:600 23px/1.12 "Helvetica Neue",Arial,sans-serif;min-height:54px;min-width:55px;padding:12px 16px;border-radius:4px;text-align:center}
#electric-deck button.ed-primary{background:#920000;color:white;min-width:252px}
#electric-deck button.ed-btn:hover{background:#f5e1df;color:#710000}
#electric-deck button.ed-btn:disabled{opacity:.3;cursor:default}
#electric-deck button.ed-arrow{font-size:34px;padding:4px 8px}
#electric-deck .ed-nav{margin-left:auto;font-size:22px;font-variant-numeric:tabular-nums;gap:5px}
#electric-deck .ed-nav,#electric-deck .ed-tools{transition:opacity .2s}
#electric-deck.ed-idle :is(.ed-nav,.ed-tools):not(:hover,:focus-within){opacity:0}
#electric-deck .ed-tools{display:flex;align-items:center;gap:10px}
#electric-deck .ed-progress{position:absolute;bottom:0;left:0;height:6px;background:#900}
#electric-deck .ed-index{display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;margin-top:35px}
#electric-deck .ed-index button.ed-btn{display:flex;align-items:center;text-align:left;font-size:29px;gap:22px;padding:21px 16px;border:2px solid #222}
#electric-deck .ed-index b{color:#900;font-size:24px}
#electric-deck .ed-lab{background:white;position:absolute;inset:0;z-index:5;display:flex;flex-direction:column}
#electric-deck .ed-lab-head{display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid;padding:7px 15px;font-size:19px}
#electric-deck .ed-host{flex:1;min-height:0;overflow:auto;position:relative;font-size:18px}
#electric-deck .ed-host iframe{width:100%;height:100%;display:block;border:0}
#electric-deck .ed-host>.lab,#electric-deck .ed-host>.calc{margin:24px auto;width:94%;max-width:1200px}
@media(max-width:700px){#electric-deck .ed-lab-head{font-size:14px}#electric-deck .ed-lab-head button.ed-btn{font-size:15px;min-height:36px}}
@media(prefers-reduced-motion:reduce){#electric-deck .ed-nav,#electric-deck .ed-tools{transition:none}}
</style>
<div class="ed-stage">
 <div class="ed-head"><strong>UdP 2 &nbsp; / &nbsp; Electricitat</strong><span class="ed-chapter"></span><div class="ed-tools"><button class="ed-btn" data-do="index">Índex</button><button class="ed-btn" data-do="full" aria-label="Pantalla completa">⛶</button><button class="ed-btn" data-do="exit">Surt ×</button></div></div>
 <div class="ed-main"></div>
 <div class="ed-foot"><button class="ed-btn ed-primary" data-do="reveal"></button><button class="ed-btn" data-do="lab">Obre el simulador ↗</button><div class="ed-nav"><button class="ed-btn ed-arrow" data-do="prev" aria-label="Diapositiva anterior">←</button><span class="ed-count"></span><button class="ed-btn ed-arrow" data-do="next" aria-label="Diapositiva següent">→</button></div></div>
 <div class="ed-progress"></div>
</div>
<div class="ed-lab" hidden><div class="ed-lab-head"><strong>Laboratori · Electricitat</strong><button class="ed-btn" data-do="return">← Torna a la diapositiva</button></div><div class="ed-host"></div></div>`;
document.body.append(modal);
const find=s=>modal.querySelector(s),action=k=>find('[data-do="'+k+'"]');
const stage=find('.ed-stage'),main=find('.ed-main'),lab=find('.ed-lab'),host=find('.ed-host');
let at=0,step=0,index=false,timer,restore,launcher,startY,owned=false;
function size(){
 stage.style.setProperty('--fit',Math.min(modal.clientWidth/1280,modal.clientHeight/720));
}
function wake(){
 modal.classList.remove('ed-idle');clearTimeout(timer);
 if(!index&&lab.hidden&&matchMedia('(hover:hover) and (pointer:fine)').matches)timer=setTimeout(()=>modal.classList.add('ed-idle'),3600);
}
function answers(){
 const data=deck[at];
 const rows=[...main.querySelectorAll('.ed-row')];
 rows.forEach((r,i)=>{
   r.textContent=i<=step?data.rows[i]:(i===step+1?'?':'');
   r.classList.toggle('ed-pending',i>step);
 });
 action('reveal').textContent=['Mostra el primer pas','Mostra la resposta','Amaga la solució'][step];
}
function render(){
 const data=deck[at];
 find('.ed-chapter').textContent=index?'4t ESO':String(data.n).padStart(2,'0')+'   /   '+names[data.n-1];
 action('index').textContent=index?'Continua':'Índex';
 action('lab').hidden=index||!data.lab;
 action('lab').textContent=data.lab==='#calcP'?'Obre la calculadora ↗':'Obre el simulador ↗';
 action('prev').disabled=index||at===0;
 action('next').disabled=!index&&at===deck.length-1;
 find('.ed-count').textContent=index?'Índex':(at+1)+' / '+deck.length;
 find('.ed-progress').style.width=index?'0':(at+1)/deck.length*100+'%';
 if(index){
   main.innerHTML='<h2 class="ed-title">Electricitat i circuits elèctrics</h2><div class="ed-index">'+names.map((name,i)=>'<button class="ed-btn" data-chapter="'+(i+1)+'"><b>0'+(i+1)+'</b>'+name+'</button>').join('')+'</div>';
   action('reveal').textContent=at===0?'Comença →':'Continua →';
 }else{
   main.innerHTML='<h2 class="ed-title"></h2><div class="ed-question"></div><div class="ed-body"><div class="ed-visual">'+data.image+'</div><div class="ed-rows" aria-live="polite"><div class="ed-row"></div><div class="ed-row"></div><div class="ed-row"></div></div></div>';
   find('.ed-title').textContent=data.title;find('.ed-question').textContent=data.question;
   answers();
 }
 const heading=find('.ed-title');
 for(let f=52;heading.offsetHeight>70&&f>34;f-=2)heading.style.fontSize=f+'px';
 wake();
}
function jump(n){
 if(n<0||n>=deck.length)return;
 index=false;at=n;step=0;render();
}
function openLab(){
 const key=deck[at].lab;
 if(!key||index)return;
 if(key[0]==='#'){
   const node=document.querySelector(key);
   if(!node)return;
   const marker=document.createComment('laboratori');
   node.before(marker);host.append(node);restore=()=>marker.replaceWith(node);
 }else{
   const [title,,src]=SIMS[key],frame=document.createElement('iframe');
   frame.title=title;frame.src=src;frame.allowFullscreen=true;host.append(frame);
 }
 lab.hidden=false;stage.hidden=true;action('return').focus();wake();
}
function closeLab(){
 if(lab.hidden)return;
 restore?.();restore=null;host.replaceChildren();lab.hidden=true;stage.hidden=false;size();action('lab').focus();wake();
}
function full(){
 if(document.fullscreenElement){if(owned)document.exitFullscreen().catch(()=>{});return}
 if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().then(()=>{owned=true;size()}).catch(()=>{});
}
function perform(k){
 wake();
 if(k==='exit'){modal.close();return}
 if(k==='return'){closeLab();return}
 if(!lab.hidden)return;
 if(k==='index'||(index&&['next','reveal'].includes(k))){index=!index;render();return}
 if(k==='next')jump(at+1);
 if(k==='prev')jump(at-1);
 if(k==='full')full();
 if(k==='lab')openLab();
 if(k==='reveal'){step=(step+1)%3;answers()}
}
modal.addEventListener('click',e=>{
 const b=e.target.closest('button.ed-btn');
 if(!b)return;
 if(b.dataset.chapter)jump(deck.findIndex(s=>s.n===+b.dataset.chapter));
 else perform(b.dataset.do);
 if(e.detail&&lab.hidden){b.blur();modal.focus({preventScroll:true})}
});
modal.addEventListener('cancel',e=>{if(!lab.hidden){e.preventDefault();closeLab()}});
modal.addEventListener('close',()=>{
 clearTimeout(timer);closeLab();clearTimeout(timer);
 if(owned&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 owned=false;launcher?.focus({preventScroll:true});scrollTo({top:startY,behavior:'instant'});
});
modal.addEventListener('keydown',e=>{
 if(!lab.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
 const key={ArrowRight:'next',PageDown:'next',ArrowLeft:'prev',PageUp:'prev',' ':'reveal',i:'index'}[e.key];
 if(e.key===' '&&e.target.matches('button'))return;
 if(key){e.preventDefault();e.stopPropagation();perform(key)}
 else if(e.key==='Tab')wake();
});
modal.addEventListener('pointermove',wake);
modal.addEventListener('pointerdown',wake);
addEventListener('resize',()=>{if(modal.open)size()});
document.addEventListener('fullscreenchange',()=>{if(modal.open)size();if(!document.fullscreenElement)owned=false});
document.addEventListener('click',e=>{
 const b=e.target.closest('.s4-bar [data-tool=board]');
 if(!b||modal.open)return;
 e.preventDefault();e.stopPropagation();launcher=b;startY=scrollY;
 const v=document.querySelector('.vista:not([hidden])')?.dataset.vista;
 const n=deck.findIndex(s=>'a'+s.n===v);
 at=Math.max(0,n);step=0;index=n<0;
 modal.showModal();size();render();modal.focus({preventScroll:true});if(!document.fullscreenElement)full();
},true);
})();