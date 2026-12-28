// The wall texture uses the same arc-length coordinates as the stone courses,
// so a stain stays in place while the camera moves. The wetting field is a
// short, moving window along that arc. No further scene pass is required.
const W=640,H=192,N=64,dx=.008,L=W*dx,spacing=L/N;
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const along=(v,length)=>v-Math.round(v/length)*length;
export const surfaceWetness=`
 uniform sampler2D stoneLine,stoneFilm;
 uniform vec4 stoneBank;
 vec2 stoneWash(float code,vec2 p,float grain,float bevel,vec2 pores,vec2 seam){
   if(abs(code-stoneBank.x)>.25||p.y>1.54||p.y<-.24||stoneBank.w<=.001)return vec2(0.);
   float u=mod(p.x-stoneBank.y+.5*stoneBank.z,stoneBank.z)-.5*stoneBank.z;
   float e=stoneBank.w*(1.-smoothstep(1.97,2.55,abs(u)));
   if(e<.002)return vec2(0.);
   float x=.5+u/5.12;
   vec4 line=texture2D(stoneLine,vec2(x,.5));
   // Two channels give a sub-millimetre instantaneous contact level.
   float water=(dot(line.rg,vec2(256.,1.)/257.)-.5)*.5;
   float cap=max(water,line.b*.25)+.002;
   float h=p.y+.0052*grain-.0071*bevel;
   float trail=1.-smoothstep(cap-.004,cap+.012,h);
   float bright=smoothstep(water-.012,water+.002,h)*trail;
   // Surface moisture follows pores and runs a little farther along the joints.
   vec2 uv=vec2(x,p.y/1.536)+pores*vec2(.001953,.00651);
   vec2 splash=texture2D(stoneFilm,uv).rg;
   vec2 stepUV=seam*vec2(.0058,.0189);
   if(bevel>.001){
     float absorbed=texture2D(stoneFilm,uv-stepUV).r+texture2D(stoneFilm,uv+stepUV).r;
     splash.r+=.43*bevel*absorbed;
   }
   float drop=smoothstep(.011,1.25,splash.r*(1.+.25*grain+.27*bevel));
   float gloss=clamp(.72*bright+.21*bright*line.a+splash.g*(1.+.38*grain),0.,1.);
   return e*vec2(max(.732*drop,.94*trail),gloss);
 }
`;
function texture(T,w,h){
 const data=new Uint8Array(w*h*4);
 const tex=new T.DataTexture(data,w,h,T.RGBAFormat);
 tex.colorSpace=T.NoColorSpace;tex.generateMipmaps=false;tex.needsUpdate=true;
 tex.magFilter=tex.minFilter=T.LinearFilter;
 return tex
}
function nearest(path,x,z){
 let distance=Infinity,s=0,edge=null;
 for(const e of path.list)if(e.surfaces){
  let dx=x-e.a[0],dz=z-e.a[1];
  const u=clamp(e.tx*dx+e.tz*dz,0,e.length);
  dx-=u*e.tx;dz-=u*e.tz;
  let d=dx*dx+dz*dz;
  if(d<distance){distance=d;s=e.u+u;edge=e}
 }
 return {path,distance,s,edge}
}
function impact(t,p,s,y,normal,path){
 // Radius at maximum spread scales with the fourth root of the Weber
 // number. Limit to the neighbouring stone for highly aerated particles.
 const r=p.size,we=998*normal*normal*(2*r)/.072;
 const R=r*clamp(.89*Math.sqrt(Math.sqrt(we)),1.13,5.9);
 // A thin layer drains under gravity; the cap represents uptake by the
 // porous face and contact-line pinning, not a measured absorption rate.
 const film=clamp(4*r*r*r/(3*R*R)*.29,.000026,.000407);
 const speed=998*9.80665*film*film/.0032;
 const marks=path.marks;
 if(marks.length===448)marks.shift();
 marks.push({s,y,t,r:R,speed,weight:clamp(r/.003,.19,1)});
 path.dirty=true
}
function coat(tex,path,ref,t){
 const bytes=tex.image.data;
 bytes.fill(0);let n=0;
 for(const m of path.marks){
  const age=Math.max(0,t-m.t);if(age>28)continue;
  path.marks[n++]=m;
  const u=along(m.s-ref,path.length)+L*.5;
  if(u<-.15||u>L+.15)continue;
  const R=m.r*(1+.17*Math.min(1,age*.91))+.0026*Math.sqrt(age),bottom=m.y-.67*m.speed*(1-Math.exp(-age/.67));
  const shine=Math.exp(-age*.557),dark=(1.-age/28)**.72;
  const x0=Math.max(0,Math.floor((u-R-.019)/dx)),x1=Math.min(W,Math.ceil((u+R+.019)/dx));
  const y0=Math.max(0,Math.floor((bottom-1.25*R-.009)/dx)),y1=Math.min(H,Math.ceil((m.y+R+.009)/dx));
  const film=m.weight*255;
  for(let j=y0;j<y1;j++){
    const v=(j+.5)*dx,dh=v-m.y,h=Math.abs(v-bottom);
    const wick=clamp((m.y-v)/Math.max(.0001,m.y-bottom),0,1);
    const off=.21*R*(Math.sin(26*v+7*m.s)-Math.sin(26*m.y+7*m.s));
    for(let i=x0;i<x1;i++){
     const d=(i+.5)*dx-u-off,da=d*d;
     const arc=Math.sqrt(da+dh*dh)-R;
     const run=Math.sqrt(da+(v-clamp(v,bottom,m.y))**2)-R*(.19+.18*wick);
     const toe=Math.sqrt(da+h*h)-R*.63;
     const wet=clamp(.5-Math.min(arc,run,toe)/(.012+R*.42),0,1);
     let idx=(i+j*W)*4;
     const part=film*wet;
     bytes[idx]=Math.min(255,bytes[idx]+part*dark);
     bytes[idx+1]=Math.min(255,bytes[idx+1]+part*shine*(.57+.43*wick))
    }
  }
 }
 path.marks.length=n;tex.needsUpdate=true;path.dirty=false
}
export function runup(T,D,camera,paths){
 const line=texture(T,N,1),film=texture(T,W,H),bank=new T.Vector4(-1,0,1,0);
 const uniforms={stoneLine:{value:line},stoneFilm:{value:film},stoneBank:{value:bank}};
 for(const path of paths){path.marks=[];path.dirty=false}
 let live=null,ref=-1,samples=[],drawn=false,lastCoat=-9,enabled=true;
 const counts={tested:0,contacts:0,above:0,high:0,crest:0};
 function candidates(e){
   const list=[];
   for(const path of paths)if(path.k===e.k||path.k.k===e.k.k){
    for(let s of path.list)if(s.surfaces){
     let x=e.x-s.a[0],z=e.z-s.a[1];
     const u=clamp(x*s.tx+z*s.tz,0,s.length);
     if((x-u*s.tx)**2+(z-u*s.tz)**2<7**2)list.push(s)
    }
   }
   return list
 }
 // Swept segment against the wall quadrilateral, before a dry finite-volume
 // cell can discard the particle. A higher trajectory clears the parapet.
 function hit(p,x,y,z,t){
  const e=p.e;if(!enabled)return false;
  const list=e.bankSegments??=candidates(e);
  if(!list.length)return false;
  if(!p.launched){x=e.x;y=e.y;z=e.z;p.launched=true}
  counts.tested++;
  let earliest=2,edge=null,where=0,height=0;
  for(const s of list){
   const x0=x-s.a[0],z0=z-s.a[1];
   const a=s.nx*x0+s.nz*z0;
   const b=s.nx*(p.x-s.a[0])+s.nz*(p.z-s.a[1]);
   if(a<=b||b>s.outer+p.size)continue;
   for(const f of s.surfaces){
    const target=f.offset+p.size;
    if(a<f.offset-.0001||b>target)continue;
    const u=Math.max(0,(a-target)/(a-b));
    if(u>=earliest)continue;
    let along=(x0+(p.x-x)*u)*s.tx+(z0+(p.z-z)*u)*s.tz;
    if(along<0||along>s.length)continue;
    const q=along/s.length;
    const h=y+(p.y-y)*u;
    if(h<f.lo+(f.loB-f.lo)*q-p.size||h>f.hi+(f.hiB-f.hi)*q+p.size)continue;
    earliest=u;height=h-s.y;edge=s;where=along
   }
  }
  if(!edge)return false;
  counts.contacts++;
  if(height>0){
   counts.above++;counts.high=Math.max(counts.high,height);
   impact(t,p,edge.u+where,height,edge.nx*p.vx+edge.nz*p.vz,edge.path)
  }
  return true
 }
 D.waveOnStone=hit;
 function sampleAt(path,s){
  s=(s%path.length+path.length)%path.length;
  const edge=path.list.find(e=>e.u+e.length>=s)||path.list.at(-1);
  const offset=(edge.outer||0)+.041;
  const x=edge.a[0]+edge.tx*(s-edge.u)+offset*edge.nx;
  const z=edge.a[1]+edge.tz*(s-edge.u)+offset*edge.nz;
  return {x,z,s,peak:0}
 }
 function update(dt,t){
   if(!camera||!enabled||!D.hydro?.sample){bank.w=0;return}
   const {x,y,z}=camera.position;
   let win=null,d2=8.96**2;
   for(const path of paths){
    const k=path.k;
    if(y<k.y-.76||y>k.y+5.61)continue;
    if(k.b&&(x<k.b.minx-9||x>k.b.maxx+9||z<k.b.minz-9||z>k.b.maxz+9))continue;
    const q=nearest(path,x,z);
    if(q.distance<d2){d2=q.distance;win=q}
   }
   if(!win){bank.w=0;return}
   const {s,path}=win;
   const rel=live===path?along(s-ref,path.length):Infinity;
   let changed=Math.abs(rel)>.48;
   if(changed){
     const old=samples;const step=live===path?Math.round(rel/spacing):null;
     ref=step===null?s:ref+step*spacing;
     ref=(ref%path.length+path.length)%path.length;live=path;
     samples=Array.from({length:N},(_,i)=>step!==null&&old[i+step]||sampleAt(path,ref+spacing*(i+.5-N*.5)))
   }
   const fade=clamp((8.96-Math.sqrt(d2))*.38,0,1)*clamp((5.61+path.k.y-y)*.65,0,1);
   bank.set(path.uid,ref,path.length,fade);
   const data=line.image.data;
   for(let i=0;i<N;i++){
    const q=samples[i],w=D.hydro.sample(q.x,q.z,path.k,t);
    const h=w.y-path.k.y,val=Math.round(65535*clamp(.5+2*h,0,1));
    const energy=Math.min(.071,.43*Math.max(0,w.vy)**2/(2*9.80665));
    const age=Math.max(0,t-(q.t??t));q.t=t;
    q.peak=Math.max(0,h+energy,q.peak*Math.exp(-age*.83));
    counts.crest=Math.max(counts.crest,q.peak);
    data[4*i]=val>>8;data[4*i+1]=val&255;
    data[4*i+2]=Math.min(255,q.peak*1020+.5);
    data[4*i+3]=Math.min(255,Math.abs(w.vy)*460)
   }
   line.needsUpdate=true;
   if((path.dirty||changed||t-lastCoat>=.058)&&(drawn||path.marks.length)){
    coat(film,path,ref,t);lastCoat=t;drawn=path.marks.length>0
   }
 }
 return {uniforms,update,counts,paths,nearest,hit,toggle(on){enabled=on;if(!on)bank.w=0}}
}
