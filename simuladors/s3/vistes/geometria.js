/* Geometria de les peces: unió de sòlids convexos amb vèrtexs a la quadrícula.
   Calcula les vistes ortogonals (silueta i arestes visibles i ocultes) llançant raigs
   a banda i banda de cada segment candidat de la quadrícula. */
(function(root){
const EPS=1e-7;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a);return [a[0]/l,a[1]/l,a[2]/l]};

/* Envolupant convexa per força bruta (poques desenes de vèrtexs). */
function hull(points){
  const pts=[];for(const p of points)if(!pts.some(q=>Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1])+Math.abs(q[2]-p[2])<1e-9))pts.push(p.slice());
  const planes=[];
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)for(let k=j+1;k<pts.length;k++){
    let n=cross(sub(pts[j],pts[i]),sub(pts[k],pts[i]));if(Math.hypot(...n)<1e-9)continue;n=norm(n);let d=dot(n,pts[i]);
    let pos=0,neg=0;for(const p of pts){const s=dot(n,p)-d;if(s>1e-7)pos++;else if(s<-1e-7)neg++}
    if(pos&&neg)continue;if(pos){n=n.map(v=>-v);d=-d}
    if(planes.some(P=>dot(P.n,n)>1-1e-9&&Math.abs(P.d-d)<1e-7))continue;
    planes.push({n,d});
  }
  const faces=planes.map(P=>{const on=pts.filter(p=>Math.abs(dot(P.n,p)-P.d)<1e-7);const c=on.reduce((a,p)=>[a[0]+p[0]/on.length,a[1]+p[1]/on.length,a[2]+p[2]/on.length],[0,0,0]);
    const u=norm(sub(on[0],c)),w=cross(P.n,u);on.sort((a,b)=>Math.atan2(dot(sub(a,c),w),dot(sub(a,c),u))-Math.atan2(dot(sub(b,c),w),dot(sub(b,c),u)));return {n:P.n,points:on}});
  return {planes,faces,points:pts};
}
/* Triangulació d'un polígon simple (orelles). */
function earcut(poly){
  let p=poly.slice();const area=p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0);if(area<0)p.reverse();
  const tris=[];let guard=0;
  while(p.length>3&&guard++<500){let cut=false;
    for(let i=0;i<p.length;i++){const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];
      const cr=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(cr<=1e-9)continue;
      const inside=p.some(q=>q!==a&&q!==b&&q!==c&&(()=>{const s1=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]),s2=(c[0]-b[0])*(q[1]-b[1])-(c[1]-b[1])*(q[0]-b[0]),s3=(a[0]-c[0])*(q[1]-c[1])-(a[1]-c[1])*(q[0]-c[0]);return s1>=-1e-9&&s2>=-1e-9&&s3>=-1e-9})());
      if(inside)continue;tris.push([a,b,c]);p.splice(i,1);cut=true;break}
    if(!cut)break}
  if(p.length===3)tris.push(p);return tris;
}
const isConvex=poly=>{let sign=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],c=poly[(i+2)%poly.length];const cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cr)<1e-9)continue;if(sign&&Math.sign(cr)!==sign)return false;sign=Math.sign(cr)}return true};
const SEG=48,AXI={x:0,y:1,z:2};
const circ=(c,r,a)=>[c[0]+r*Math.cos(a*Math.PI/180),c[1]+r*Math.sin(a*Math.PI/180)];
const drop=(axis,p)=>axis==='y'?[p[0],p[2]]:axis==='x'?[p[1],p[2]]:[p[0],p[1]];
const lift=(axis,q,t)=>axis==='y'?[q[0],t,q[1]]:axis==='x'?[t,q[0],q[1]]:[q[0],q[1],t];

/* Converteix la descripció d'una peça en sòlids convexos.
   - Matriu d'altures H[y][x] (y=0 és la fila del davant).
   - {voxels:[[x,y,z],...]}
   - {profile:[[x,z],...],depth:d} (perfil extrudit cap enrere, com al laboratori original)
   - {parts:[...]} amb {box:[x0,y0,z0,x1,y1,z1]}, {hull:[[x,y,z],...]}, {prism:'x'|'y'|'z',poly:[[a,b],...],from,to},
     {heights:H,base:z0}  (els eixos: x a la dreta, y cap enrere, z amunt). */
function solids(shape){
  if(shape._solids)return shape._solids;
  const out=[];const box=b=>out.push(hull([[b[0],b[1],b[2]],[b[3],b[1],b[2]],[b[0],b[4],b[2]],[b[3],b[4],b[2]],[b[0],b[1],b[5]],[b[3],b[1],b[5]],[b[0],b[4],b[5]],[b[3],b[4],b[5]]]));
  const prism=(axis,poly,from,to)=>{for(const t of (isConvex(poly)?[poly]:earcut(poly)))out.push(hull(t.flatMap(q=>[lift(axis,q,from),lift(axis,q,to)])))};
  const heights=(H,z0=0)=>H.forEach((row,y)=>row.forEach((h,x)=>{if(h>0)box([x,y,z0,x+1,y+1,z0+h])}));
  const part=p=>{
    if(Array.isArray(p))return heights(p);
    if(p.box)return box(p.box);
    if(p.hull)return out.push(hull(p.hull));
    if(p.prism)return prism(p.prism,p.poly,p.from??0,p.to);
    if(p.heights)return heights(p.heights,p.base||0);
    if(p.voxels)return p.voxels.forEach(v=>box([v[0],v[1],v[2],v[0]+1,v[1]+1,v[2]+1]));
    if(p.profile)return prism('y',p.profile,0,p.depth);
    if(p.cyl)return cylinder(p.cyl);
    if(p.holebox)return holebox(p.holebox);
  };
  /* Cilindre (o sector de cilindre, a0..a1 en graus, fins a 180°) al voltant d'un eix. */
  const curves=[];
  const tagCurved=(from,c,r,axis,tag)=>{for(let i=from;i<out.length;i++){const h=out[i];h.curved=true;for(const f of h.faces){const ax=AXI[axis];if(Math.abs(f.n[ax])>1e-6)continue;
    if(f.points.every(q=>{const [a,b]=drop(axis,q);return Math.abs(Math.hypot(a-c[0],b-c[1])-r)<1e-6})){f.tag=tag;for(const P of h.planes)if(dot(P.n,f.n)>1-1e-9&&Math.abs(P.d-dot(f.n,f.points[0]))<1e-7)P.tag=tag}}}};
  function cylinder(o){const a0=o.a0??0,a1=o.a1??360,from=out.length,tag='c'+curves.length;const pts=[];
    if(a1-a0>=360)for(let k=0;k<SEG;k++)pts.push(circ(o.c,o.r,k*360/SEG));
    else{pts.push(o.c.slice());for(let a=a0;a<=a1+1e-9;a+=360/SEG)pts.push(circ(o.c,o.r,a))}
    out.push(hull(pts.flatMap(q=>[lift(o.axis,q,o.from),lift(o.axis,q,o.to)])));tagCurved(from,o.c,o.r,o.axis,tag);curves.push({axis:o.axis,c:o.c,r:o.r})}
  /* Bloc rectangular amb un forat cilíndric que el travessa: peces convexes entre el cercle i el contorn. */
  function holebox(o){const [x0,y0,x1,y1]=o.rect,from=out.length,tag='c'+curves.length,c=o.c,r=o.r;
    const outer=a=>{const d=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];let t=Infinity;
      if(d[0]>1e-12)t=Math.min(t,(x1-c[0])/d[0]);if(d[0]<-1e-12)t=Math.min(t,(x0-c[0])/d[0]);if(d[1]>1e-12)t=Math.min(t,(y1-c[1])/d[1]);if(d[1]<-1e-12)t=Math.min(t,(y0-c[1])/d[1]);return [c[0]+d[0]*t,c[1]+d[1]*t]};
    const corners=[[x1,y1],[x0,y1],[x0,y0],[x1,y0]].map(q=>({q,a:(Math.atan2(q[1]-c[1],q[0]-c[0])*180/Math.PI+360)%360}));
    for(let k=0;k<SEG;k++){const a=k*360/SEG,b=(k+1)*360/SEG;const poly=[circ(c,r,a),circ(c,r,b),outer(b)];
      for(const C of corners.filter(C=>C.a>a+1e-9&&C.a<b-1e-9).sort((m,n)=>n.a-m.a))poly.push(C.q);poly.push(outer(a));
      out.push(hull(poly.flatMap(q=>[lift(o.axis,q,o.from),lift(o.axis,q,o.to)])))}
    tagCurved(from,c,r,o.axis,tag);curves.push({axis:o.axis,c,r})}
  if(Array.isArray(shape)||shape.voxels||shape.profile||shape.box||shape.hull||shape.prism||shape.heights)part(shape);else shape.parts.forEach(part);
  Object.defineProperty(shape,'_solids',{value:out,enumerable:false});
  Object.defineProperty(shape,'_curves',{value:curves,enumerable:false});
  return out;
}
function bounds(shape){const s=solids(shape);let mx=[0,0,0];for(const h of s)for(const p of h.points)for(let k=0;k<3;k++)mx[k]=Math.max(mx[k],p[k]);return mx}
function size(shape){const b=bounds(shape);return Math.max(5,Math.ceil(Math.max(...b)-1e-9))}

/* Interseccions d'un raig amb la unió de sòlids: llista d'entrades i sortides. */
function crossings(shape,o,dir){
  const iv=[];
  for(const h of solids(shape)){let t0=-Infinity,t1=Infinity,n0=null,n1=null,ok=true;
    for(const P of h.planes){const den=dot(P.n,dir),num=P.d-dot(P.n,o);
      if(Math.abs(den)<1e-12){if(num<-1e-9){ok=false;break}continue}
      const t=num/den;if(den<0){if(t>t0){t0=t;n0=P}}else{if(t<t1){t1=t;n1=P}}}
    if(ok&&t1-t0>1e-6&&n0&&n1)iv.push([t0,t1,n0,n1])}
  iv.sort((a,b)=>a[0]-b[0]);const merged=[];
  for(const v of iv){const last=merged[merged.length-1];if(last&&v[0]<=last[1]+1e-6){if(v[1]>last[1]){last[1]=v[1];last[3]=v[3]}}else merged.push(v.slice())}
  const out=[];for(const m of merged){out.push([m[0],m[2].n,m[2].tag]);out.push([m[1],m[3].n,m[3].tag])}return out;
}
const VIEWS={
  front:{ray:(u,v,N)=>[[u,-50,N-v],[0,1,0]]},
  left:{ray:(u,v,N)=>[[-50,N-u,N-v],[1,0,0]]},
  right:{ray:(u,v,N)=>[[N+50,u,N-v],[-1,0,0]]},
  top:{ray:(u,v,N)=>[[u,N-v,N+50],[0,0,-1]]}
};
function cast(shape,view,u,v,N){const [o,d]=VIEWS[view].ray(u,v,N);return crossings(shape,o,d)}
/* Índex de la primera capa diferent (0: visible, >0: oculta, -1: iguals). */
function firstDiff(a,b){const n=Math.max(a.length,b.length);for(let i=0;i<n;i++){const p=a[i],q=b[i];if(!p||!q)return i;if(Math.abs(p[0]-q[0])>0.04||(dot(p[1],q[1])<0.9995&&!(p[2]&&p[2]===q[2])))return i}return -1}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let DIRS=null;function dirs(){if(DIRS)return DIRS;DIRS=[];for(let dx=0;dx<=5;dx++)for(let dy=-5;dy<=5;dy++){if(gcd(dx,Math.abs(dy))!==1)continue;if(dx===0&&dy!==1)continue;DIRS.push([dx,dy])}return DIRS}
const key=(x1,y1,x2,y2)=>(x1<x2||(x1===x2&&y1<y2))?`${x1},${y1},${x2},${y2}`:`${x2},${y2},${x1},${y1}`;

const VIEWAXIS={front:'y',left:'x',right:'x',top:'z'};
function toView(view,p,N){return view==='front'?[p[0],N-p[2]]:view==='left'?[N-p[1],N-p[2]]:view==='right'?[p[1],N-p[2]]:[p[0],N-p[1]]}
const r3=v=>Math.round(v*1000)/1000;
const fkey=(x1,y1,x2,y2)=>{x1=r3(x1);y1=r3(y1);x2=r3(x2);y2=r3(y2);return (x1<x2||(x1===x2&&y1<y2))?`${x1},${y1},${x2},${y2}`:`${x2},${y2},${x1},${y1}`};
/* Cordes d'un arc a la quadrícula de la vista (v cap avall): angles en graus, en sentit antihorari. */
function arcKeys(cu,cv,r,a0,a1){const st=360/SEG,out={};let A0=Math.round(a0/st),A1=Math.round(a1/st);if(A1<=A0)A1+=SEG;if(A1-A0>SEG)A1=A0+SEG;
  for(let k=A0;k<A1;k++){const p=k*st*Math.PI/180,q=(k+1)*st*Math.PI/180;out[fkey(cu+r*Math.cos(p),cv-r*Math.sin(p),cu+r*Math.cos(q),cv-r*Math.sin(q))]=1}return out}
function computeView(shape,view,N){
  const edges={};
  for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)for(const [dx,dy] of dirs()){
    const X=x+dx,Y=y+dy;if(X>N||Y<0||Y>N)continue;
    const len=Math.hypot(dx,dy),px=-dy/len*0.0031,py=dx/len*0.0031;let styles=[];
    for(const s of [0.2713,0.5137,0.7291]){const u=x+dx*s,v=y+dy*s;
      const i=firstDiff(cast(shape,view,u+px,v+py,N),cast(shape,view,u-px,v-py,N));if(i<0){styles=null;break}styles.push(i)}
    if(!styles)continue;edges[key(x,y,X,Y)]=styles[1]===0?'solid':'dash';
  }
  /* Cercles: cordes del polígon de 48 costats, només a la vista que mira en la direcció de l'eix. */
  solids(shape);for(const cv of shape._curves||[]){if(VIEWAXIS[view]!==cv.axis)continue;
    const P3=lift(cv.axis,cv.c,0),[cu,cvv]=toView(view,P3,N);
    for(const k of Object.keys(arcKeys(cu,cvv,cv.r,0,360))){const [a,b,c,d]=k.split(',').map(Number);const dx=c-a,dy=d-b,len=Math.hypot(dx,dy),px=-dy/len*0.0031,py=dx/len*0.0031;let styles=[];
      for(const s of [0.2713,0.5137,0.7291]){const u=a+dx*s,v=b+dy*s;const i=firstDiff(cast(shape,view,u+px,v+py,N),cast(shape,view,u-px,v-py,N));if(i<0){styles=null;break}styles.push(i)}
      if(styles)edges[k]=styles[1]===0?'solid':'dash'}}
  const mask=Array(N*N).fill(0);
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const hit=[[.2,.2],[.8,.2],[.2,.8],[.8,.8]].map(([a,b])=>cast(shape,view,c+a,r+b,N).length>0);const [tl,tr,bl,br]=hit,n=hit.filter(Boolean).length;
    mask[r*N+c]=n===4?1:n===0?0:n===3?(!tr?2:!tl?3:!br?4:5):(cast(shape,view,c+.5,r+.5,N).length?1:0)}
  /* Silueta exacta per a la solució: franges horitzontals de 1/20 d'unitat. */
  const fill=[];const step=1/20;
  for(let r=0;r<N*20;r++){const v=(r+.5)*step;let start=null;for(let c=0;c<=N*20;c++){const u=(c+.5)*step;const on=c<N*20&&cast(shape,view,u,v,N).length>0;if(on&&start===null)start=c;if(!on&&start!==null){fill.push([start*step,r*step,(c-start)*step,step]);start=null}}}
  /* Forats: zones buides envoltades per la silueta (es veu a través de la peça). */
  const R=N*20,occ=new Uint8Array(R*R);for(const [u,v,w] of fill){const r=Math.round(v/step),c0=Math.round(u/step),c1=c0+Math.round(w/step);for(let c=c0;c<c1;c++)occ[r*R+c]=1}
  const out=new Uint8Array(R*R),stack=[];for(let i=0;i<R;i++)for(const j of [i,(R-1)*R+i,i*R,i*R+R-1])if(!occ[j]&&!out[j]){out[j]=1;stack.push(j)}
  while(stack.length){const j=stack.pop(),r=Math.floor(j/R),c=j%R;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr,cc=c+dc;if(rr<0||cc<0||rr>=R||cc>=R)continue;const k=rr*R+cc;if(!occ[k]&&!out[k]){out[k]=1;stack.push(k)}}}
  const holes=[];for(let r=0;r<R;r++){let start=null;for(let c=0;c<=R;c++){const on=c<R&&!occ[r*R+c]&&!out[r*R+c];if(on&&start===null)start=c;if(!on&&start!==null){holes.push([start*step,r*step,(c-start)*step,step]);start=null}}}
  const holeMask=Array(N*N).fill(0);for(let r=0;r<N;r++)for(let c=0;c<N;c++){const k=(r*20+10)*R+c*20+10;if(!occ[k]&&!out[k])holeMask[r*N+c]=1}
  return {edges,mask,fill,holes,holeMask};
}
function geometry(shape,N){
  N=N||size(shape);const key='_views'+N;if(shape[key])return shape[key];
  const out={N};for(const v of Object.keys(VIEWS))out[v]=computeView(shape,v,N);
  for(const v of Object.keys(VIEWS)){out[v].outline=outline(out[v].mask,N);}
  Object.defineProperty(shape,key,{value:out,enumerable:false});return out;
}
/* Contorn de la silueta pintada (caselles senceres i mitges caselles). */
function outline(mask,N){const counts={};for(let i=0;i<N*N;i++){const val=Number(mask[i]);if(!val)continue;const x=i%N,y=Math.floor(i/N);
  const T=key(x,y,x+1,y),B=key(x,y+1,x+1,y+1),L=key(x,y,x,y+1),R=key(x+1,y,x+1,y+1),D=key(x,y,x+1,y+1),A=key(x,y+1,x+1,y);
  const keys=val===2?[L,B,D]:val===3?[R,B,A]:val===4?[T,L,A]:val===5?[T,R,D]:[T,B,L,R];for(const k of keys)counts[k]=(counts[k]||0)+1}
  return Object.fromEntries(Object.entries(counts).filter(([k,n])=>n===1).map(([k])=>[k,'solid']))}
/* Descompon una línia entre dos punts de la quadrícula en segments primitius. */
function split(x1,y1,x2,y2){const g=gcd(Math.abs(x2-x1),Math.abs(y2-y1));if(!g)return [];const sx=(x2-x1)/g,sy=(y2-y1)/g,out=[];for(let i=0;i<g;i++)out.push(key(x1+sx*i,y1+sy*i,x1+sx*(i+1),y1+sy*(i+1)));return out}
function volume(shape){/* Mostreig de Monte Carlo determinista no cal: volum exacte per a cada sòlid convex (sense solapaments en les peces definides). */
  let v=0;for(const h of solids(shape)){const c=h.points.reduce((a,p)=>[a[0]+p[0]/h.points.length,a[1]+p[1]/h.points.length,a[2]+p[2]/h.points.length],[0,0,0]);
    for(const f of h.faces){const p=f.points;for(let i=1;i<p.length-1;i++)v+=Math.abs(dot(sub(p[0],c),cross(sub(p[i],c),sub(p[i+1],c))))/6}}return Math.round(v*100)/100}
root.VistesGeometry={geometry,outline,solids,size,bounds,split,key,volume,crossings,arcKeys,curved:shape=>{solids(shape);return (shape._curves||[]).length>0}};if(typeof module!=='undefined')module.exports=root.VistesGeometry;
})(typeof window==='undefined'?globalThis:window);
