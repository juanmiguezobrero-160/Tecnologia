/* Perspectiva isomètrica de les peces: projecció sobre la trama isomètrica, arestes visibles
   (amb un z-buffer d'identificadors de pla) i dibuix en color. També transforma peces
   (simetries i girs) per a l'exercici invers. Funciona al navegador i a Node. */
(function(root){
const G=root.VistesGeometry||(typeof require!=='undefined'?require('./geometria.js'):null);
const C=Math.sqrt(3)/2;
/* Coordenades de trama (i,j): i horitzontal, j cap amunt; d = profunditat cap a l'observador.
   Fletxa R: es veuen les cares -x, -y i +z. Fletxa L: les cares +x, -y i +z. */
function proj(p,arrow){const [x,y,z]=p;return arrow==='L'?[x+y,y-x+2*z,x-y+z]:[x-y,x+y+2*z,-x-y+z]}
function bounds(N,arrow){return arrow==='L'?{i0:0,i1:2*N,j0:-N,j1:3*N}:{i0:-N,i1:N,j0:0,j1:4*N}}

/* Cares exteriors de la unió de sòlids, amb un identificador per pla. */
function faces(shape){const out=[],planes=new Map(),solids=G.solids(shape);
 const inside=(p,skip)=>solids.some(o=>o!==skip&&o.planes.every(P=>P.n[0]*p[0]+P.n[1]*p[1]+P.n[2]*p[2]-P.d<1e-9));
 for(const h of solids)for(const f of h.faces){const c=f.points.reduce((a,p)=>[a[0]+p[0]/f.points.length,a[1]+p[1]/f.points.length,a[2]+p[2]/f.points.length],[0,0,0]);
  const samples=[c,...f.points.map(p=>p.map((v,i)=>v*.9+c[i]*.1))].map(p=>p.map((v,i)=>v+f.n[i]*.01));if(samples.every(p=>inside(p,h)))continue;
  const d=f.n[0]*f.points[0][0]+f.n[1]*f.points[0][1]+f.n[2]*f.points[0][2];const k=f.tag?'t'+f.tag:f.n.map(v=>v.toFixed(3)).join(',')+'|'+d.toFixed(3);
  if(!planes.has(k))planes.set(k,planes.size+1);out.push({points:f.points,n:f.n,id:planes.get(k),tag:f.tag})}
 return out}

/* Raster d'identificadors de pla, a k píxels per unitat. */
function raster(F,N,arrow,k,pad=4){const b=bounds(N,arrow),W=Math.ceil((b.i1-b.i0)*C*k)+2*pad,H=Math.ceil((b.j1-b.j0)*.5*k)+2*pad;
 const toPx=q=>[(q[0]-b.i0)*C*k+pad,(b.j1-q[1])*.5*k+pad,q[2]];
 const ids=new Int32Array(W*H),depth=new Float32Array(W*H).fill(-Infinity),fi=new Int32Array(W*H).fill(-1);
 F.forEach((f,fIndex)=>{const ps=f.points.map(p=>toPx(proj(p,arrow)));for(let t=1;t<ps.length-1;t++){const a=ps[0],bb=ps[t],c=ps[t+1];const den=(bb[1]-c[1])*(a[0]-c[0])+(c[0]-bb[0])*(a[1]-c[1]);if(Math.abs(den)<1e-6)continue;
  const x0=Math.max(0,Math.floor(Math.min(a[0],bb[0],c[0]))),x1=Math.min(W-1,Math.ceil(Math.max(a[0],bb[0],c[0]))),y0=Math.max(0,Math.floor(Math.min(a[1],bb[1],c[1]))),y1=Math.min(H-1,Math.ceil(Math.max(a[1],bb[1],c[1])));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const u=((bb[1]-c[1])*(x+.5-c[0])+(c[0]-bb[0])*(y+.5-c[1]))/den,v=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/den,w=1-u-v;if(u<-1e-4||v<-1e-4||w<-1e-4)continue;
   const z=u*a[2]+v*bb[2]+w*c[2],i=y*W+x;if(z>depth[i]+1e-6){depth[i]=z;ids[i]=f.id;fi[i]=fIndex}}}});
 return {W,H,ids,fi,toPx,k}}

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
/* Divideix un segment entre punts de la trama en segments elementals. */
function split(a,b){const di=b[0]-a[0],dj=b[1]-a[1];let g=gcd(Math.abs(di),Math.abs(dj));if(!g)return [];let si=di/g,sj=dj/g;if((si+sj)%2){g/=2;si*=2;sj*=2}
 const out=[];for(let t=0;t<g;t++)out.push(key([a[0]+si*t,a[1]+sj*t],[a[0]+si*(t+1),a[1]+sj*(t+1)]));return out}
function key(a,b){return (a[0]<b[0]||a[0]===b[0]&&a[1]<b[1])?`${a[0]},${a[1]},${b[0]},${b[1]}`:`${b[0]},${b[1]},${a[0]},${a[1]}`}

/* Arestes visibles de la peça en isomètrica, com a segments elementals de la trama. */
function edges(shape,N,arrow,F=faces(shape)){const R=raster(F,N,arrow,40),cand=new Set();let LAT=null;
 for(const f of F)for(let t=0;t<f.points.length;t++){const a=proj(f.points[t],arrow),b=proj(f.points[(t+1)%f.points.length],arrow);
  if(![...a.slice(0,2),...b.slice(0,2)].every(v=>Math.abs(v-Math.round(v))<1e-6)){const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;if(L2<1e-9)continue;
   if(!(Math.abs(dx)<1e-9||Math.abs(Math.abs(dx)-Math.abs(dy))<1e-9))continue;
   const on=(LAT||(LAT=lattice(N,arrow))).filter(q=>Math.abs((q[0]-a[0])*dy-(q[1]-a[1])*dx)<1e-6).map(q=>[((q[0]-a[0])*dx+(q[1]-a[1])*dy)/L2,q]).sort((u,v)=>u[0]-v[0]);
   for(let m=0;m+1<on.length;m++)if(on[m+1][0]>1e-6&&on[m][0]<1-1e-6)for(const s of split(on[m][1],on[m+1][1]))cand.add(s);continue}
  for(const s of split(a.slice(0,2).map(Math.round),b.slice(0,2).map(Math.round)))cand.add(s)}
 const id=(x,y)=>{x=Math.round(x);y=Math.round(y);return x<0||y<0||x>=R.W||y>=R.H?0:R.ids[y*R.W+x]};
 const out={};for(const s of cand){const [i1,j1,i2,j2]=s.split(',').map(Number);const A=R.toPx([i1,j1,0]),B=R.toPx([i2,j2,0]);const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L*3,ny=dx/L*3;
  let hits=0;for(const t of [.25,.5,.75]){const mx=A[0]+dx*t,my=A[1]+dy*t;if(id(mx+nx,my+ny)!==id(mx-nx,my-ny))hits++}if(hits>=2)out[s]='solid'}
 return out}

/* Arestes fora de la trama (peces amb superfícies corbes): es dibuixen on canvia la cara visible a banda i banda. */
function curveEdges(F,R,arrow){const out=[],seen=new Set(),id=(x,y)=>{x=Math.round(x);y=Math.round(y);return x<0||y<0||x>=R.W||y>=R.H?0:R.ids[y*R.W+x]};
 for(const f of F)if(f.tag)for(let t=0;t<f.points.length;t++){const a=proj(f.points[t],arrow),b=proj(f.points[(t+1)%f.points.length],arrow);
  if([...a.slice(0,2),...b.slice(0,2)].every(v=>Math.abs(v-Math.round(v))<1e-6))continue;
  const A=R.toPx(a),B=R.toPx(b),kk=[A[0],A[1],B[0],B[1]].map(v=>v.toFixed(1)),key=kk[0]<kk[2]||kk[0]===kk[2]&&kk[1]<kk[3]?kk.join():[kk[2],kk[3],kk[0],kk[1]].join();if(seen.has(key))continue;seen.add(key);
  const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);if(L<.5)continue;const nx=-dy/L*2,ny=dx/L*2,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  const fid=(x,y)=>{x=Math.round(x);y=Math.round(y);return x<0||y<0||x>=R.W||y>=R.H?-1:R.fi[y*R.W+x]},f1=fid(mx+nx,my+ny),f2=fid(mx-nx,my-ny);
  if(id(mx+nx,my+ny)===id(mx-nx,my-ny))continue;
  if(!((f1>=0&&F[f1].tag===f.tag)||(f2>=0&&F[f2].tag===f.tag)))continue;
  if(f1>=0&&f2>=0){const n1=F[f1].n,n2=F[f2].n,ax=n=>Math.max(...n.map(Math.abs))>.999;if(n1[0]*n2[0]+n1[1]*n2[1]+n1[2]*n2[2]>.97&&!ax(n1)&&!ax(n2))continue}
  out.push([A,B])}
 return out}

/* Punts de la trama que formen el contorn del cub de referència (on es pot dibuixar). */
function lattice(N,arrow){const set=new Map();for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)for(let z=0;z<=N;z++){const [i,j]=proj([x,y,z],arrow);set.set(i+','+j,[i,j])}return [...set.values()]}

/* Color de cada cara segons la seva orientació (mateixos colors que el visor 3D). */
function color(n){if(Math.max(...n.map(Math.abs))<.999){const l=.82+.18*Math.max(0,n[2]);return [255,229,153].map(v=>Math.round(v*l))}
 const Cc={'-1':[246,178,107],'1':[222,150,80]},X={'-1':[164,194,244],'1':[130,165,225]},Z={'1':[182,215,168],'-1':[147,196,125]};
 const parts=[[n[0]*n[0],X[n[0]<0?-1:1]],[n[1]*n[1],Cc[n[1]<0?-1:1]],[n[2]*n[2],Z[n[2]<0?-1:1]]];return [0,1,2].map(i=>Math.round(parts.reduce((s,[w,c])=>s+w*c[i],0)))}

/* Dibuixa la peça en isomètrica sobre un canvas: cares en color (o blanques) i arestes visibles. */
function paint(canvas,shape,N,arrow,opt={}){const k=opt.k||40,F=faces(shape),R=raster(F,N,arrow,k,opt.arrow?Math.round(1.7*k):4),E=edges(shape,N,arrow,F);canvas.width=R.W;canvas.height=R.H;const ctx=canvas.getContext('2d'),img=ctx.createImageData(R.W,R.H);
 const cols=F.map(f=>opt.plain?[255,255,255]:color(f.n));for(let i=0;i<R.W*R.H;i++){const j=i*4;if(R.fi[i]<0){img.data[j+3]=0;continue}const c=cols[R.fi[i]];img.data[j]=c[0];img.data[j+1]=c[1];img.data[j+2]=c[2];img.data[j+3]=255}
 ctx.putImageData(img,0,0);ctx.strokeStyle=opt.ink||'#000';ctx.lineWidth=opt.lw||Math.max(1.5,k/18);ctx.lineCap='round';ctx.beginPath();
 for(const [A,B] of curveEdges(F,R,arrow)){ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1])}
 for(const s of Object.keys(E)){const [i1,j1,i2,j2]=s.split(',').map(Number);const A=R.toPx([i1,j1,0]),B=R.toPx([i2,j2,0]);ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1])}ctx.stroke();
 if(opt.arrow){const A=R.toPx(proj([N/2,-1.5,0],arrow)),B=R.toPx(proj([N/2,-.2,0],arrow)),ang=Math.atan2(B[1]-A[1],B[0]-A[0]),h=k*.35;ctx.strokeStyle=ctx.fillStyle='#c00000';ctx.lineWidth=Math.max(2,k/14);ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0]-Math.cos(ang)*h*.6,B[1]-Math.sin(ang)*h*.6);ctx.stroke();
  ctx.beginPath();ctx.moveTo(B[0],B[1]);ctx.lineTo(B[0]-h*Math.cos(ang-.45),B[1]-h*Math.sin(ang-.45));ctx.lineTo(B[0]-h*Math.cos(ang+.45),B[1]-h*Math.sin(ang+.45));ctx.closePath();ctx.fill();
  ctx.font=`700 ${Math.round(k*.36)}px Helvetica,Arial,sans-serif`;ctx.textAlign='center';ctx.fillText('ALÇAT',A[0],A[1]+k*.45)}
 return canvas}

/* Transformacions de la peça dins el cub N: retornen una forma nova feta de sòlids convexos. */
const T={
 mirrorX:(p,N)=>[N-p[0],p[1],p[2]],
 mirrorY:(p,N)=>[p[0],N-p[1],p[2]],
 rotZ90:(p,N)=>[N-p[1],p[0],p[2]],
 rotZ180:(p,N)=>[N-p[0],N-p[1],p[2]],
 rotZ270:(p,N)=>[p[1],N-p[0],p[2]],
 flipZ:(p,N)=>[p[0],p[1],N-p[2]]};
function transform(shape,N,name){const src=G.solids(shape),out={parts:src.map(s=>({hull:s.points.map(p=>T[name](p,N))}))};
 if(!G.curved(shape))return out;
 const cen=ps=>ps.reduce((a,p)=>[a[0]+p[0]/ps.length,a[1]+p[1]/ps.length,a[2]+p[2]/ps.length],[0,0,0]);
 G.solids(out).forEach((h,i)=>{const o=src[i];if(!o.curved)return;h.curved=true;const oc=o.faces.map(f=>[T[name](cen(f.points),N),f.tag]);
  for(const f of h.faces){const c=cen(f.points),m=oc.find(([q])=>Math.abs(q[0]-c[0])+Math.abs(q[1]-c[1])+Math.abs(q[2]-c[2])<1e-6);if(m&&m[1]){f.tag=m[1];(h.planes.find(P=>Math.abs(P.n[0]*f.n[0]+P.n[1]*f.n[1]+P.n[2]*f.n[2]-1)<1e-9)||{}).tag=m[1]}}});
 return out}

const api={proj,bounds,faces,edges,split,key,lattice,paint,transform,TRANSFORMS:Object.keys(T),C};
if(typeof module!=='undefined')module.exports=api;else root.VistesIso=api;
})(typeof window!=='undefined'?window:globalThis);
