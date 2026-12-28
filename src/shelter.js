import {D,T,ground,bounds,inside,signal as U} from './base.js';
// A local depth layer seen from above. The same centimetre-scale roofline stops
// streaks, shields the paving and sets the impact plane of visible droplets.
const m=320,size=50,pix=m/size,buffer=new Float32Array(m*m),at=new T.Vector2(-4e3,-4e3);
const top=new T.DataTexture(buffer,m,m,T.RedFormat,T.FloatType);
top.generateMipmaps=false;top.minFilter=top.magFilter=T.NearestFilter;top.needsUpdate=true;
const shelter=new T.Vector4(-4000,-4000,-1e3,0);
export const precip={movingRoof:{value:shelter},rainTop:{value:top},rainMin:{value:at},fall:{value:0}};
export const rainSource=`
 uniform sampler2D rainTop;
 uniform vec2 rainMin;
 uniform float fall;
 uniform vec4 movingRoof;
 float roofAt(vec2 xz){
  float h=texture2D(rainTop,(xz-rainMin)/50.).r;
  vec2 d=xz-movingRoof.xy;
  if(dot(d,d)<22.){
   vec2 axis=vec2(cos(movingRoof.w),sin(movingRoof.w));
   if(abs(dot(d,axis))<1.223&&abs(dot(d,vec2(axis.y,-axis.x)))<4.361)h=max(h,movingRoof.z);
  }
  return h;
 }
 float rainAt(vec3 pt){
  vec2 t=(pt.xz-rainMin)/50.;
  if(any(lessThan(t,vec2(.0)))||any(greaterThan(t,vec2(1.))))return 1.;
  // The overhang is stamped at 15.625 cm. Interpolate wetness after the
  // height comparison so a roof edge covers part of a cell. Sampling the
  // raw height before the comparison would turn tall walls into ramps.
  vec2 box=t*320.-.5;
  vec2 f=fract(box),st=(floor(box)+.5)*.15625+rainMin;
  vec4 z=vec4(roofAt(st),roofAt(st+vec2(.15625,0.)),roofAt(st+vec2(0.,.15625)),roofAt(st+.15625));
  vec4 shade=smoothstep(vec4(.38),vec4(1.44),z-pt.y);
  return 1.-mix(mix(shade.x,shade.y,f.x),mix(shade.z,shade.w,f.x),f.y);
 }
`;
// Annular wave packets expand from independent impacts with varying amplitude.
export const rings=`
 vec2 ringSeq(vec2 uv,float t){
   vec2 id=floor(uv);
   vec3 h=fract(vec3(id.xyx)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   h=fract((h.xxy+h.yzz)*h.zyx);
   vec2 d=fract(uv)-.5-(h.xy-.5)*.218;
   float r=length(d),dt=fract(t*(.716+.552*h.x)+h.z);
   float x=r-.375*dt;
   float amp=sin(x*119.6)*exp(-abs(x)*26.2)*(1.-dt)*(1.-smoothstep(.271,.38,r));
   return d/(r+.002)*amp;
 }
 vec2 dropsAt(vec2 xz,float t){
  vec2 uv=xz*1.67;
  return ringSeq(uv,t*1.51)+ringSeq(mat2(.8,-.6,.6,.8)*uv*1.13+.431,t*1.25)*.93;
 }
`;
let spatial,seq=0;
function index(){
 spatial=new Map();
 function save(x0,z0,x1,z1,item){
  for(let j=Math.floor(z0/32);j<=Math.floor(z1/32);j++)
   for(let i=Math.floor(x0/32);i<=Math.floor(x1/32);i++){
    let n=i+j*8192,arr=spatial.get(n);if(arr)arr.push(item);else spatial.set(n,[item])
   }
 }
 for(let o of D.colliders.concat(D.rainCovers||[])){
  if(o.size&&o.center){
   let [w,h,d]=o.size;
   if(w*d<.158||w<.065||d<.065)continue;
   let [x,y,z]=o.center,c=Math.cos(o.yaw||0),s=Math.sin(o.yaw||0),halfU=w*.5,halfV=d*.5;
   let sx=halfU*Math.abs(c)+halfV*Math.abs(s),sz=halfU*Math.abs(s)+halfV*Math.abs(c);
   save(x-sx,z-sz,x+sx,z+sz,{x,z,y:y+.5*h,sx,sz,halfU,halfV,c,s,src:o.track?o:null})
  }else if(o.mesh){
   let t=o.mesh,g=t.geometry;t.updateWorldMatrix(true,false);
   let p=g.attributes.position.clone().applyMatrix4(t.matrixWorld),ids=g.index?.array,n=ids?ids.length:p.count;
   for(let j=0;j<n;j+=3){
    let a=ids?ids[j]:j,b=ids?ids[j+1]:j+1,c=ids?ids[j+2]:j+2;
    let x=p.getX(a),y=p.getY(a),z=p.getZ(a),dx=p.getX(b)-x,dz=p.getZ(b)-z,ex=p.getX(c)-x,ez=p.getZ(c)-z;
    let det=dx*ez-ex*dz;if(Math.abs(det)<.0067)continue;
    let l=x+Math.min(0,dx,ex),r=x+Math.max(0,dx,ex),t=z+Math.min(0,dz,ez),b0=z+Math.max(0,dz,ez);
    save(l,t,r,b0,{tri:1,src:o.track?o:null,x,z,y,l,r,t,b:b0,dy:p.getY(b)-y,ey:p.getY(c)-y,u:ez/det,v:-ex/det,w:-dz/det,k:dx/det})
   }
  }else if(o.cylinder&&o.center&&o.cylinder[1]>.34){
   let [x,y,z]=o.center,[h,r]=o.cylinder;
   save(x-r,z-r,x+r,z+r,{src:o.track?o:null,x,z,y:y+h*.5,sx:r,sz:r,r2:r*r})
  }
 }
}
function stampArea(cx,cz){
 if(!spatial)index();
 let x0=at.x=Math.round(cx*pix-m*.5)/pix,z0=at.y=Math.round(cz*pix-m*.5)/pix;
 let X=x0+.5/pix,Z=z0+.5/pix;
 const a=x=>Math.max(0,Math.ceil((x-X)*pix)),b=x=>Math.min(m-1,Math.floor((x-X)*pix)),c=z=>Math.max(0,Math.ceil((z-Z)*pix)),d=z=>Math.min(m-1,Math.floor((z-Z)*pix));
 for(let j=0;j<m;j++){
  let z=Z+j/pix;
  for(let i=0;i<m;i++)buffer[j*m+i]=ground(X+i/pix,z)
 }
 for(const cut of (D.pavingHeights||[]).concat(D.rainCuts||[])){
  const bnd=cut.b||(cut.b=bounds(cut.ring));
  if(bnd.maxx<x0||bnd.minx>x0+size||bnd.maxz<z0||bnd.minz>z0+size)continue;
  const i0=a(bnd.minx),i1=b(bnd.maxx),j0=c(bnd.minz),j1=d(bnd.maxz);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const x=X+i/pix,z=Z+j/pix;
   if(!inside(x,z,cut.ring))continue;
   const h=cut.height(x,z);if(Number.isFinite(h))buffer[j*m+i]=h
  }
 }
 for(let lake of D.g.water){
  let r=lake.rings[0],box=lake.b||(lake.b=bounds(r));
  if(box.maxx<x0||box.minx>x0+size||box.maxz<z0||box.minz>z0+size)continue;
  let i0=a(box.minx),i1=b(box.maxx),j0=c(box.minz),j1=d(box.maxz);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   let x=X+i/pix,z=Z+j/pix;
   if(inside(x,z,r)&&!lake.rings.slice(1).some(t=>inside(x,z,t)))buffer[j*m+i]=lake.y
  }
 }
 seq++;
 for(let v=Math.floor(z0/32);v<=Math.floor((z0+size)/32);v++)
 for(let u=Math.floor(x0/32);u<=Math.floor((x0+size)/32);u++)
 for(let o of spatial.get(u+8192*v)||[]){
  if(o.seq===seq||o.src?.active===false)continue;o.seq=seq;
  if(o.tri){
   let i0=a(o.l),i1=b(o.r),j0=c(o.t),j1=d(o.b);
   for(let j=j0;j<=j1;j++){
    let q=Z+j/pix-o.z,row=m*j;
    for(let i=i0;i<=i1;i++){
     let p=X+i/pix-o.x,alpha=o.u*p+o.v*q,beta=o.w*p+o.k*q;
     if(alpha<-.00001||beta<-.00001||alpha+beta>1.00001)continue;
     let h=o.y+alpha*o.dy+beta*o.ey;
     if(h>buffer[row+i])buffer[row+i]=h
    }
   }
  }else{
   let i0=a(o.x-o.sx),i1=b(o.x+o.sx),j0=c(o.z-o.sz),j1=d(o.z+o.sz);
   for(let j=j0;j<=j1;j++){
    let q=Z+j/pix-o.z,row=m*j;
    for(let i=i0;i<=i1;i++){
     if(o.y<=buffer[row+i])continue;
     let p=X+i/pix-o.x;
     if(o.r2?p*p+q*q<=o.r2:Math.abs(p*o.c-q*o.s)<=o.halfU&&Math.abs(p*o.s+q*o.c)<=o.halfV)buffer[row+i]=o.y
    }
   }
  }
 }
 top.needsUpdate=true;
}
D.refreshShelter=()=>at.set(-4000,-4000);
export function updateShelter(climate,camera){
 precip.fall.value=climate.rain;
 if(climate.rain<.002&&U.wet.value<.016)return;
 let {x,z}=camera.position;
 let dist=1000;shelter.z=-1000;
 for(let b of D.shuttle?.fleet||[]){let d=(b.x-x)**2+(b.z-z)**2;if(d<dist){dist=d;shelter.set(b.x,b.z,b.y+3.16,b.yaw)}}
 if(Math.abs(x-at.x-25)>6.8||Math.abs(z-at.y-25)>6.8)stampArea(x,z);
}
export function coveredHeight(x,z){
 let i=Math.floor((x-at.x)*pix),j=Math.floor((z-at.y)*pix);
 if(i<0||i>=m||j<0||j>=m)return null;return buffer[i+m*j]
}

