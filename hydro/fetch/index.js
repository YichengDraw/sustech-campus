// Upwind lengths use the open interval on the actual water polygon. Identical
// elevations share one field, so a river tile boundary casts no wind shadow.
const PI=Math.PI,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function roughness(D,H){
 const n=957,step=3,offset=1160,Z=1810;
 const urban=new Uint8Array(n*n),leaf=new Uint8Array(n*n),span=new Uint8Array(n*n);
 const key=(x,z)=>Math.round((x+offset)/step)+Math.round((z+Z)/step)*n;
 for(const [x,z,type,h] of D.g.trees){
   if(h<1.8)continue;
   const r=clamp(Math.ceil(.092*h),1,3),i=key(x,z);
   for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
     const b=i+u+n*v;
     leaf[b]=Math.max(leaf[b],h*(u||v?.76:1))
   }
 }
 for(const b of D.g.buildings){
   if(b.base>4)continue;
   const r=b.rings[0];
   for(let j=0;j<r.length;j++){
     const [x,z]=r[j],[u,v]=r[(j+1)%r.length],count=Math.ceil(Math.hypot(x-u,z-v)/1.7);
     for(let l=0;l<count;l++){
       const i=key(x+(u-x)*l/count,z+(v-z)*l/count);
       urban[i]=Math.max(urban[i],Math.min(120,b.h))
     }
   }
 }
 for(const r of D.g.roads)if(r.bridge){
   for(let j=1;j<r.pts.length;j++){
     const [x,z]=r.pts[j-1],[u,v]=r.pts[j],count=Math.ceil(Math.hypot(x-u,z-v)/1.96),w=clamp((r.w||4)/6,.75,4);
     for(let l=0;l<count;l++){
       const i=key(x+(u-x)*l/count,z+(v-z)*l/count);
       for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){
         const m=i+a+n*b;span[m]=Math.max(span[m],Math.round(255*clamp(1-(Math.hypot(a,b)-w)*.43)))
       }
     }
   }
 }
 return {urban,leaf,span,n,Z,step,offset}
}
function compute(model,c,s,reuse){
 const {terrain,grid,rough,layers}=model;
 const {urban,leaf,n,Z,step,offset}=rough;
 const [x0,z0,W,J,hstep]=grid;
 function ground(x,z){
   const a=Math.max(0,Math.min(W-1.001,(x-x0)/hstep)),b=Math.max(0,Math.min(J-1.001,(z-z0)/hstep));
   const i=a|0,j=b|0,u=a-i,v=b-j,k=i+j*W;
   return .01*((1-v)*(terrain[k]*(1-u)+terrain[k+1]*u)+v*(terrain[k+W]*(1-u)+terrain[k+W+1]*u))
 }
 // Porous crown and terrain heights relative to each basin, capped for distant towers.
 const distances=[2,5,9,14,21,29,40,54,70,91,115,147];
 function loss(x,z,y,c,s){
   let peak=0,sum=0;
   for(const r of distances){
     const a=x-c*r,b=z-s*r;
     const i=Math.max(0,Math.min(n-1,Math.round((a+offset)/step)))+Math.max(0,Math.min(n-1,Math.round((b+Z)/step)))*n;
     const h=Math.max(0,ground(a,b)-y),l=Math.max(urban[i],.54*leaf[i]);
     const wake=(l+.68*h)/(r+8);
     peak=Math.max(peak,wake);sum+=wake
   }
   return Math.min(.84,.078+.54*(1-Math.exp(-1.51*peak))+.25*(1-Math.exp(-.53*sum)))
 }

 return layers.map(({w,h,edges,shore,valid,u,v,deck,halo,y,size},idx)=>{
   const out=reuse[idx]||new Uint8Array(w*h*4);
   // A bin only selects possible upwind edges. The actual hit is solved
   // at the pixel centre, so a grazing wind still follows a narrow inlet.
   const pitch=Math.max(1.2,size*1.5),bins=new Map();
   for(const [x,z,X,Z] of edges){
     const q=z*c-x*s,dq=Z*c-X*s-q;
     if(Math.abs(dq)<1e-8)continue;
     const p=x*c+z*s,dp=X*c+Z*s-p;
     const n=Math.ceil(Math.hypot(X-x,Z-z)/2.5);
     const gain=[];
     for(let j=0;j<=n;j++)gain.push(loss(x+(X-x)*j/n,z+(Z-z)*j/n,y,c,s));
     const data={q,p,dq,dp,n,gain};
     const from=Math.floor(Math.min(q,q+dq)/pitch),to=Math.floor(Math.max(q,q+dq)/pitch);
     for(let j=from;j<=to;j++){if(!bins.has(j))bins.set(j,[]);bins.get(j).push(data)}
   }
   for(let j=0;j<valid.length;j++){
     const id=valid[j],x=u[id],z=v[id],p=x*c+z*s,q=z*c-x*s;
     let f=205,attenuation=0;
     const row=bins.get(Math.floor(q/pitch));
     if(row)for(let i=0;i<row.length;i++){
       const edge=row[i],t=(q-edge.q)/edge.dq;
       if(t<0||t>1)continue;
       const len=p-edge.p-t*edge.dp;
       if(len<-.00002||len>=f)continue;
       f=Math.max(0,len);
       const a=t*edge.n,b=Math.min(edge.n-1,a|0);
       attenuation=edge.gain[b]+(a-b)*(edge.gain[b+1]-edge.gain[b])
     }
     const ratio=(1-attenuation*Math.exp(-f/(13+62*attenuation)))*(1-.27*deck[id]/255);
     const a=id*4;
     out[a]=f|0;out[a+1]=Math.max(33,Math.round(255*ratio));out[a+2]=shore[id];out[a+3]=Math.round(255*(f-out[a]))
   }
   for(let i=0;i<halo.length;i+=2){
     const k=halo[i]*4,q=halo[i+1]*4;
     out[q]=out[k];out[q+1]=out[k+1];out[q+2]=shore[halo[i+1]];out[q+3]=out[k+3]
   }
   return out
 })
}

// Rotate the atlas frame to fit the banks. Adjacent scanline intervals include
// the 1 mm survey rounding at the west river join.
function frame(rings,k){
 let best=Infinity,a;
 for(let t=0;t<30;t++){
   const c=Math.cos(t*PI/60),s=Math.sin(t*PI/60);
   let l=1e9,r=-1e9,b=1e9,h=-1e9;
   for(const ring of rings)for(const [x,z] of ring){
     const u=x*c+z*s,v=z*c-x*s;
     l=Math.min(l,u);r=Math.max(r,u);b=Math.min(b,v);h=Math.max(h,v)
   }
   if((r-l)*(h-b)<best){best=(r-l)*(h-b);a={c,s,l,b,dx:r-l,dz:h-b}}
 }
 const size=Math.max(.29,Math.sqrt(best/(k.type==='river'?197000:64000)),Math.max(a.dx,a.dz)/1310);
 const w=Math.ceil(a.dx/size)+5,h=Math.ceil(a.dz/size)+5;
 return {...a,l:a.l-2*size,b:a.b-2*size,size,w,h}
}
function lines(rings,c,s,pitch,offset=null){
 let min=Infinity,max=-Infinity;
 const coords=[];
 for(const ring of rings){
   const out=[];
   for(const [x,z] of ring){
     const u=x*c+z*s,v=z*c-x*s;
     min=Math.min(min,v);max=Math.max(max,v);out.push(u,v)
   }
   coords.push(out)
 }
 const base=offset??(min-2*pitch);
 const rows=Array.from({length:Math.ceil((max-base)/pitch)+4},()=>[]);
 for(const r of coords)for(let a=0,b=r.length-2;a<r.length;b=a,a+=2){
   const v=r[a+1],z=r[b+1],u=r[a];
   const first=Math.ceil((Math.min(v,z)-base)/pitch),end=Math.ceil((Math.max(v,z)-base)/pitch);
   for(let j=first;j<end;j++)rows[j].push(u+(r[b]-u)*(base+j*pitch-v)/(z-v))
 }
 for(const row of rows){
   row.sort((a,b)=>a-b);
   let m=0;
   for(let i=0;i+1<row.length;i+=2){
     if(m&&row[i]-row[m-1]<.018)row[m-1]=row[i+1];
     else{row[m++]=row[i];row[m++]=row[i+1]}
   }
   row.length=m
 }
 return {rows,base}
}
function basin(group,wind){
 const rings=group.flatMap(k=>k.rings),k=group[0];
 const {w,h,l,b,c,s,size}=frame(rings,k),count=w*h;
 const shore=new Uint8Array(count),valid=[];
 const {rows}=lines(rings,c,s,size,b);
 const u=new Float32Array(count),v=new Float32Array(count),deck=new Uint8Array(count);
 for(let j=0;j<h;j++){
   const row=rows[j];
   for(let r=0;r<row.length;r+=2){
     const start=Math.ceil((row[r]-l)/size),end=Math.ceil((row[r+1]-l)/size);
     for(let i=start;i<end;i++){
       const a=l+i*size,d=b+j*size,id=i+j*w;
       u[id]=a*c-d*s;v[id]=a*s+d*c;deck[id]=wind.span[Math.round((u[id]+wind.offset)/wind.step)+Math.round((v[id]+wind.Z)/wind.step)*wind.n];shore[id]=255;
       valid.push(id)
     }
   }
 }

 // Signed distance in the bank fringe keeps the interpolated shoreline at zero.
 // Test only the 10 m strip about the real exterior and island rings.
 const edges=[];
 const sq=new Float32Array(count).fill(100);
 function edgeDistance(x,z,x1,z1,x2,z2){
   const dx=x2-x1,dz=z2-z1,t=clamp(((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz||1));
   return (x-x1-dx*t)**2+(z-z1-dz*t)**2
 }
 for(const m of group)for(const r of m.rings)for(let j=0;j<r.length;j++){
   const [x,z]=r[j],[X,Z]=r[(j+1)%r.length],px=(x+X)/2,pz=(z+Z)/2;
   if(group.length>1&&group.some(o=>o!==m&&px>=o.b.minx-.002&&px<=o.b.maxx+.002&&pz>=o.b.minz-.002&&pz<=o.b.maxz+.002&&o.rings[0].some(([a,b],i,g)=>{
     const [d,e]=g[(i+1)%g.length];return edgeDistance(px,pz,a,b,d,e)<1.2e-6
   })))continue;
   edges.push([x,z,X,Z]);
   const a=x*c+z*s-l,d=z*c-x*s-b,A=X*c+Z*s-l,B=Z*c-X*s-b;
   const i0=Math.max(0,Math.floor((Math.min(a,A)-10)/size)),i1=Math.min(w-1,(Math.max(a,A)+10)/size);
   const j0=Math.max(0,Math.floor((Math.min(d,B)-10)/size)),j1=Math.min(h-1,(Math.max(d,B)+10)/size);
   for(let v=j0;v<=j1;v++)for(let u=i0;u<=i1;u++){
      const id=v*w+u;
      sq[id]=Math.min(sq[id],edgeDistance(u*size,v*size,a,d,A,B))
   }
 }
 for(let i=0;i<count;i++)shore[i]=Math.round(255*clamp((4+(shore[i]?1:-1)*Math.sqrt(sq[i]))/14));
 const mask=new Uint8Array(count),halo=[];
 for(const id of valid)mask[id]=1;
 for(const dir of [-1,1,w,-w,w+1,w-1,1-w,-w-1])for(const id of valid){
   if(!mask[id+dir]){halo.push(id,id+dir);mask[id+dir]=2}
 }

 return {w,h,l,b,c,s,size,edges,shore,valid:Uint32Array.from(valid),u,v,deck,halo:Uint32Array.from(halo),y:k.y}
}
function background(model){
 try{
  const code='const project='+compute.toString()+
   ';let model;onmessage=({data:d})=>{if(d.model){model=d.model;return}'+
   'const pixels=project(model,d.c,d.s,d.reuse);postMessage({pixels,id:d.id},pixels.map(v=>v.buffer))}';
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'})),w=new Worker(url);
  URL.revokeObjectURL(url);w.postMessage({model});return w
 }catch{return null}
}
function sheet(T,layer,blend,data){
 const {c,s,l,b,w,h,size}=layer;
 function make(p){
   const t=new T.DataTexture(p,w,h,T.RGBAFormat,T.UnsignedByteType);
   t.name='水域 · 迎风岸距与遮蔽';t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t
 }
 const uniforms={
   whMap:{value:make(data)},whPrior:{value:make(data.slice())},whBlend:blend,
   whAxis:{value:new T.Vector4(c,s,l,b)},whScale:{value:new T.Vector4(1/(w*size),1/(h*size),.5/w,.5/h)}
 };
 const {whPrior:a,whMap:t}=uniforms;
 function swap(next){
   const tmp=a.value;a.value=t.value;t.value=tmp;
   tmp.image.data.set(next);tmp.needsUpdate=true
 }
 function sample(x,z){
   const X=clamp((x*c+z*s-l)/size,0,w-1.00001),Z=clamp((z*c-x*s-b)/size,0,h-1.00001);
   const i=Math.floor(X),j=Math.floor(Z),dx=X-i,dz=Z-j,at=4*(i+j*w),d=4*w;
   const read=(p,h)=>((p[h]*(1-dx)+p[h+4]*dx)*(1-dz)+(p[h+d]*(1-dx)+p[h+d+4]*dx)*dz)/255;
   const mix=n=>blend.value===1?read(t.value.image.data,at+n):read(t.value.image.data,at+n)*blend.value+read(a.value.image.data,at+n)*(1-blend.value);
   return {fetch:Math.min(205,255*mix(0)+mix(3)),shelter:mix(1),shore:clamp(mix(2)*14-4,0,10)}
 }
 return {uniforms,sample,swap}
}
const glsl=`
uniform sampler2D whMap,whPrior;
uniform vec4 whAxis,whScale;
uniform float whBlend;
vec3 hydroFetch(vec2 x){
 vec2 uv=(vec2(dot(x,whAxis.xy),dot(x,vec2(-whAxis.y,whAxis.x)))-whAxis.zw)*whScale.xy+whScale.zw;
 vec4 w=texture2D(whMap,uv);
 if(whBlend<1.)w=mix(texture2D(whPrior,uv),w,whBlend);
 return vec3(min(205.,w.x*255.+w.w),w.y,clamp(w.z*14.-4.,0.,10.));
}`;
export function makeFetch({THREE:T,D,H,U}){
 const blend={value:1},sets=new Map(),ids=new Map(),groups=new Map();
 for(const k of D.g.water){
   if(!groups.has(k.y))groups.set(k.y,[]);
   groups.get(k.y).push(k)
 }
 const rough=roughness(D,H),each=Array.from(groups.values());
 const layers=each.map(group=>basin(group,rough));
 const model={rough,grid:D.g.grid,terrain:D.height,layers};
 const current=()=>Math.atan2(U.windDir.value.y,U.windDir.value.x);
 let angle=current(),progress=1,reuse=[],id=0,active=false,ready=null;
 const initial=compute(model,Math.cos(angle),Math.sin(angle),[]);
 const sheets=each.map((group,i)=>{
   const body=sheet(T,layers[i],blend,initial[i]);
   for(const k of group){sets.set(k,body);ids.set(k.k,body)}
   return body
 });
 const get=k=>sets.get(k)||ids.get(k?.k||k);
 let worker=background(model);
 if(worker){
   worker.onmessage=e=>{active=false;if(e.data.id===id)ready=e.data.pixels};
   worker.onerror=e=>{e.preventDefault();worker.terminate();worker=null;active=false;angle=1e3}
 }
 function update(dt){
   const next=current(),delta=next-angle;
   progress=clamp(progress+dt*4.8);
   if(progress===1&&ready){
     for(let i=0;i<sheets.length;i++)sheets[i].swap(ready[i]);
     reuse=ready;ready=null;progress=0
   }
   blend.value=progress*progress*(3-2*progress);
   if(Math.cos(delta)>.99988)return;
   const c=Math.cos(next),s=Math.sin(next);
   if(dt>=1||!worker){
     if(dt<1&&progress<1)return;
     angle=next;id++;ready=null;
     reuse=compute(model,c,s,reuse);
     for(let i=0;i<sheets.length;i++)sheets[i].swap(reuse[i]);
     blend.value=progress=dt>=1?1:0
   }else if(!active&&!ready){
     angle=next;active=true;
     worker.postMessage({id:++id,c,s,reuse},reuse.map(p=>p.buffer));reuse=[]
   }
 }
 return {bind:k=>get(k).uniforms,glsl,update,sample:(x,z,k)=>get(k).sample(x,z),get threaded(){return !!worker},get pending(){return active||!!ready||progress<1}}
}
