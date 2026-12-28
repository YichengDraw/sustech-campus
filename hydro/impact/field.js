import {lattice,N,L,DT} from './lattice.js';
const areas=2;
// One RGBA atlas. Pack vertical velocity (integer part, 1/8192 m/s)
// and short-lived foam (fractional part) in the alpha lane.
// Explicit bilinear filtering gives the same sampling on all WebGL 2 devices.
const glsl=`
uniform highp sampler2D ipLattice;
uniform vec4 ipPatch[${areas}];
uniform float ipEpoch;
vec4 ipCell(ivec2 a,float dt){
  vec4 q=texelFetch(ipLattice,a,0);
  q.x+=floor(q.w)*(dt/8192.);
  q.w=2.*fract(q.w);
  return q;
}
vec4 impactSurface(vec2 x,float y,float t){
  vec4 sum=vec4(0.);
  float dt=clamp(t-ipEpoch,0.,${DT});
  for(int i=0;i<${areas};i++){
    vec4 g=ipPatch[i];
    if(g.w==0. || abs(y-g.z)>.02)continue;
    vec2 p=(x-g.xy)*g.w;
    if(any(lessThan(p,vec2(0.))) || any(greaterThanEqual(p,vec2(${N-1}.))))continue;
    ivec2 a=ivec2(p)+ivec2(0,i*${N});
    vec2 w=fract(p);
    sum+=mix(mix(ipCell(a,dt),ipCell(a+ivec2(1,0),dt),w.x),
            mix(ipCell(a+ivec2(0,1),dt),ipCell(a+ivec2(1,1),dt),w.x),w.y);
  }
  sum.w=min(1.,sum.w);return sum;
}
vec3 impactAt(vec2 x,float y,float t){return impactSurface(x,y,t).xyz;}
`;
function inRing(x,z,r){
 let hit=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,d]=r[j];
  if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
function inside(k,x,z){
 return (!k.b||(x>=k.b.minx&&x<=k.b.maxx&&z>=k.b.minz&&z<=k.b.maxz))&&
  inRing(x,z,k.rings[0])&&!k.rings.slice(1).some(r=>inRing(x,z,r))
}
export function field(T,water,colliders=[]){
 const solids=colliders.filter(o=>(o.group==='pier'||o.group==='weir'||o.group==='post')&&o.center&&(o.size||o.cylinder));
 const data=new Float32Array(4*L*areas),texture=new T.DataTexture(data,N,N*areas,T.RGBAFormat,T.FloatType);
 texture.needsUpdate=true;
 const rect=Array.from({length:areas},()=>new T.Vector4(0,0,0,0)),grids=[];
 const uniforms={ipPatch:{value:rect},ipEpoch:{value:0},ipLattice:{value:texture}};
 const find=(x,z,k)=>k?.rings?k:water.find(o=>k!=null&&o.k===k&&inside(o,x,z))||water.find(o=>inside(o,x,z));
 let dirty=false,now=-1;
 function sync(){
   for(const [i,g] of grids.entries()){
    if(g.ends<0){rect[i].w=0;continue}
    rect[i].set(g.x,g.z,g.y,1/g.dx);
    g.copy(data,4*L*i)
   }
   uniforms.ipEpoch.value=now;
   texture.needsUpdate=true;dirty=false
 }
 function update(t,wind){
   let live=false;
   for(const g of grids)if(g.ends>=0){
     if(g.ends<t){g.ends=-1;dirty=true}else live=true
   }
   if(live){
     // Resynchronise after teleports instead of replaying the time spent away.
     if(t-now>.38)now=t-.25;
     while(now+DT<=t){
       for(const g of grids)if(g.ends>=0)g.step(wind);
       now+=DT;dirty=true
     }
   }else now=t;
   if(dirty)sync()
 }
 function emit(k,x,z,t,radius,amp,life,bird=false,vx=0,vz=0){
   let dist=g=>Math.max(Math.abs(x-g.x-N*.5*g.dx),Math.abs(z-g.z-N*.5*g.dx))/g.dx;
   let g=null;
   for(const a of grids){
     if(a.ends<t||Math.abs(a.y-k.y)>.02||dist(a)>=N*.41)continue;
     if(!g||dist(a)<dist(g))g=a
   }
   if(!g){
     g=grids.find(g=>g.ends<t);
     if(!g&&grids.length<areas){g=lattice(water,solids);grids.push(g)}
     if(!g){
       for(let m of grids)if((!bird||m.bird)&&(!g||m.ends<g.ends))g=m;
       if(!g)return
     }
     g.set(k,x,z,bird?.043:.067);g.ends=-1;g.bird=bird
   }else if(dist(g)>N*.227){
     const cx=g.x+N*.5*g.dx,cz=g.z+N*.5*g.dx;
     g.set(k,.5*(x+cx),.5*(z+cz),g.dx,true)
   }
   if(now<0||t-now>.38)now=t;
   g.ends=Math.max(g.ends,t+Math.max(life,bird?2.36:4.6));
   if(!bird)g.bird=false;
   g.inject(x,z,radius,amp,bird?0:Math.min(.93,amp*16),vx,vz);dirty=true;
   return {x,z,t,y:k.y,radius,amp,k,grid:g}
 }
 function sample(x,z,k,t){
   if(dirty)sync();
   let h=0,dx=0,dz=0,vy=0,foam=0,y=k?.y??k;
   for(let i=0;i<areas;i++){
     const g=rect[i];
     if(!g.w||Math.abs(g.z-y)>.02)continue;
     let a=(x-g.x)*g.w,b=(z-g.y)*g.w;
     if(a<0||b<0||a>=N-1||b>=N-1)continue;
     const off=4*((a|0)+(b|0)*N+i*L),u=a%1,v=b%1;
     const at=j=>(1-v)*((1-u)*data[off+j]+u*data[off+4+j])+v*((1-u)*data[off+4*N+j]+u*data[off+4*N+4+j]);
     h+=at(0);dx+=at(1);dz+=at(2);
     const t0=off+3;
     const speed=(1-v)*((1-u)*Math.floor(data[t0])+u*Math.floor(data[t0+4]))+
       v*((1-u)*Math.floor(data[t0+4*N])+u*Math.floor(data[t0+4*N+4]));
     vy+=speed/8192;foam+=2*(at(3)-speed)
   }
   return {h:h+Math.max(0,Math.min(t-now,DT))*vy,dx,dz,vy,foam:Math.min(1,foam)}
 }
 return {glsl,uniforms,update,emit,sample,find}
}
