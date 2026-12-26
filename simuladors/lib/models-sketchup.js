// Visor ortogràfic amb geometria en mm i memòria de profunditat per píxel.
(()=>{
  const tau=Math.PI*2;
  function geometry(id){
    const faces=[],edges=[];
    const face=(points,tone=0,outline=true)=>{
      faces.push({points,tone});
      if(outline)points.forEach((p,i)=>edges.push([p,points[(i+1)%points.length]]));
    };
    function prism(profile,y,d,tone=0){
      const front=profile.map(([x,z])=>[x,y,z]),back=profile.map(([x,z])=>[x,y+d,z]);
      face(front,tone);face(back,tone);
      front.forEach((p,i)=>{const j=(i+1)%front.length;face([p,front[j],back[j],back[i]],tone)});
    }
    const box=(x,y,z,w,d,h,t=0)=>prism([[x,z],[x+w,z],[x+w,z+h],[x,z+h]],y,d,t);
    function tray(x,h){
      box(x,0,0,80,50,3);
      for(const y of [0,47])box(x,y,3,80,3,h-3);
      for(const dx of [0,77])box(x+dx,3,3,3,44,h-3);
    }
    function plate(){
      // Dues meitats amb forats passants de radi 3.
      for(const cx of [10,70]){
        const left=cx===10?0:40,right=left+40;
        const angles=Array.from({length:64},(_,i)=>tau*i/64);
        for(const x of [left,right])for(const y of [-15,15])angles.push((Math.atan2(y,x-cx)+tau)%tau);
        angles.sort((a,b)=>a-b);
        const ring=angles.map(a=>{
          const x=Math.cos(a),y=Math.sin(a);
          const r=Math.min((x>=0?right-cx:left-cx)/x,15/Math.abs(y));
          return [[cx+3*x,15+3*y],[cx+r*x,15+r*y]];
        });
        ring.forEach(([a,b],i)=>{
          const [c,d]=ring[(i+1)%ring.length];
          for(const z of [0,5]){
            face([[...a,z],[...b,z],[...d,z],[...c,z]],0,false);
            edges.push([[...a,z],[...c,z]]);
          }
          face([[...a,0],[...c,0],[...c,5],[...a,5]],1,false);
        });
      }
      const border=[[0,0],[80,0],[80,30],[0,30]];
      border.forEach((a,i)=>{const b=border[(i+1)%4];face([[...a,0],[...b,0],[...b,5],[...a,5]])});
    }
    switch(id){
      case 1:box(0,0,0,40,40,40);break;
      case 2:box(0,0,0,30,40,30);box(30,0,0,30,40,15);break;
      case 3:tray(0,30);break;
      case 4:plate();break;
      case 5:tray(0,30);tray(85,30);tray(170,55);break;
      case 6:for(let i=0;i<5;i++)box(280*i,0,0,280,900,160*(i+1));break;
      case 7:for(const x of [0,775])box(x,0,0,25,300,1000);for(let i=0;i<4;i++)box(25,0,325*i,750,300,25,1);break;
      case 8:prism([[0,0],[120,0],[120,80],[60,125],[0,80]],0,180);
        face([[45,0,0],[75,0,0],[75,0,60],[45,0,60]],1);break;
      case 9:for(const x of [0,385])for(const y of [0,385])box(x,y,0,35,35,420);
        box(0,0,420,420,420,30,1);box(0,395,450,420,25,350);break;
      case 10:for(let i=0;i<5;i++)box(10*i,10*i,12*i,120-20*i,120-20*i,12,i%2);break;
    }
    const points=faces.flatMap(f=>f.points);
    const center=[0,1,2].map(i=>{const values=points.map(p=>p[i]);return (Math.max(...values)+Math.min(...values))/2});
    return {faces,edges,points,center};
  }

  function draw(canvas,mesh,yaw,pitch,zoom){
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    const image=ctx.createImageData(w,h),buf=new Uint32Array(image.data.buffer);
    const depth=new Float32Array(w*h).fill(-Infinity);
    const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch);
    function rotate(p){
      const [x,y,z]=p.map((a,i)=>a-mesh.center[i]);
      return [x*c+y*s,(x*s-y*c)*v-z*u,(x*s-y*c)*u+z*v];
    }
    const rot=mesh.points.map(rotate);
    const range=i=>Math.max(...rot.map(p=>Math.abs(p[i])));
    const k=zoom*.415*Math.min(w/Math.max(range(0),.01),h/Math.max(range(1),.01));
    const project=p=>{const [x,y,z]=rotate(p);return [w/2+x*k,h/2+y*k,z*k]};
    function triangle(a,b,c,color){
      const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],det=dx*ey-dy*ex;
      if(Math.abs(det)<.00001)return;
      const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),x1=Math.min(w-1,Math.ceil(Math.max(a[0],b[0],c[0])));
      const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),y1=Math.min(h-1,Math.ceil(Math.max(a[1],b[1],c[1])));
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const i=(x-a[0]),j=(y-a[1]),m=(i*ey-j*ex)/det,n=(dx*j-dy*i)/det;
        if(m<-.00001||n<-.00001||m+n>1.00001)continue;
        const z=a[2]+m*(b[2]-a[2])+n*(c[2]-a[2]),idx=y*w+x;
        if(z>=depth[idx]-.001){buf[idx]=color;depth[idx]=z}
      }
    }
    const rgb=(r,g,b)=>0xff000000|(b<<16)|(g<<8)|r;
    for(const {points,tone} of mesh.faces){
      const [a,b,d]=points,ab=b.map((x,i)=>x-a[i]),ad=d.map((x,i)=>x-a[i]);
      const normal=[0,1,2].map(i=>ab[(i+1)%3]*ad[(i+2)%3]-ab[(i+2)%3]*ad[(i+1)%3]);
      const t=.62+(.12*Math.abs(normal[1])+.38*Math.abs(normal[2]))/(Math.hypot(...normal)||1);
      const color=rgb(...(tone?[252,162,109]:[144,202,229]).map(q=>Math.round(q*t)));
      const p=points.map(project);
      for(let i=1;i<p.length-1;i++)triangle(p[0],p[i],p[i+1],color);
    }
    for(const pair of mesh.edges){
      const [a,b]=pair.map(project),steps=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1]))||1;
      for(let i=0;i<=steps;i++){
        const x=Math.round(a[0]+(b[0]-a[0])*i/steps),y=Math.round(a[1]+(b[1]-a[1])*i/steps),z=a[2]+(b[2]-a[2])*i/steps;
        if(x<1||x>=w-1||y<1||y>=h-1)continue;
        const j=y*w+x;
        if(depth[j]>z+1.6)continue;
        for(const d of [0,1,-1,w,-w])buf[j+d]=rgb(23,51,76);
      }
    }
    ctx.putImageData(image,0,0);
  }
  const tasks=[...document.querySelectorAll('#sketchup > details')];
  function mount(d,i){
    if(d.querySelector('canvas'))return;
    const mesh=geometry(i+1),panel=document.createElement('div');
    panel.className='sk-model';
    panel.innerHTML='<canvas width="840" height="460" tabindex="0"></canvas><div class="sk-controls"></div><small>Arrossega per girar la peça o fes servir les fletxes del teclat.</small>';
    const canvas=panel.firstChild,bar=canvas.nextSibling;
    canvas.setAttribute('aria-label','Model 3D · '+d.querySelector('summary').textContent.trim()+'. Fletxes per girar.');
    const names=['3D','Alçat','Planta','Perfil dret','−','+'];
    const views=[[.58,.48],[0,0],[0,Math.PI/2],[Math.PI/2,0]];
    let yaw=.58,pitch=.48,zoom=1,request=0,drag;
    function paint(){
      if(request)return;
      request=requestAnimationFrame(()=>{request=0;draw(canvas,mesh,yaw,pitch,zoom)});
    }
    function select(n){
      [...bar.children].slice(0,4).forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)));
      if(n>=0&&n<4){[yaw,pitch]=views[n];zoom=1}
      if(n>3)zoom=Math.max(.6,Math.min(1.8,zoom+(n===5?.2:-.2)));
      paint();
    }
    names.forEach((name,j)=>{
      const b=document.createElement('button');b.type='button';b.textContent=name;
      if(j>=4)b.setAttribute('aria-label',j===4?'Redueix el model':'Amplia el model');
      b.onclick=()=>select(j);bar.append(b);
    });
    function spin(x,y){yaw+=x;pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+y));select(-1)}
    canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
    canvas.onpointermove=e=>{if(!drag)return;spin((e.clientX-drag[0])*.012,(e.clientY-drag[1])*.012);drag=[e.clientX,e.clientY]};
    canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
    canvas.onkeydown=e=>{
      const delta={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]}[e.key];
      if(delta){e.preventDefault();e.stopPropagation();spin(...delta)}
    };
    d.querySelector(':scope > div').prepend(panel);select(0);
  }
  function locate(){
    const d=tasks.find(t=>'#'+t.id===location.hash);
    if(d){d.open=true;mount(d,tasks.indexOf(d));requestAnimationFrame(()=>d.scrollIntoView({block:'start'}))}
  }
  tasks.forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open)mount(d,i)}));
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting&&e.target.open)mount(e.target,tasks.indexOf(e.target));
  });
  tasks.forEach(d=>observer.observe(d));
  addEventListener('hashchange',locate);locate();
})();