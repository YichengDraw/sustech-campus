import {recordFinish,reportsGloss} from './gloss.js';
import {measuredFinish,finishProfile} from './patina.js';
// Static omnidirectional depth maps on a sparse 3-D grid. Every surface
// queries the same local lamps, even when the viewer or mirror has moved.
import {jointLight,gateField,gateLight} from './carLight.js';
import {lamps,dippedGLSL,lightRoad} from './passingBeam.js';
import {courtyard,skyClass} from './skylight.js';
import {solarCoverage} from './sunView.js';
import {T,D,bytes,signal as U} from './base.js';
const step=6,Y=5,C=54,W=1024;
function tex(data,w,h,format=T.RGBAFormat,type=T.FloatType){
 const a=new T.DataTexture(data,w,h,format,type);
 a.magFilter=a.minFilter=T.NearestFilter;a.generateMipmaps=false;a.needsUpdate=true;
 return a
}
// The baked light atlas stores Float32 coordinates.
const binCoord=x=>Math.round(Math.fround(x)*25);
function id(x,y,z){return binCoord(x)+','+binCoord(y)+','+binCoord(z)}
function field(){
 const tiles=new Map(),key='practicals.bin';
 if(!D.data[key])return {tiles,r:1,texture:tex(new Uint8Array([255]),1,1,T.RedFormat,T.UnsignedByteType)};
 const buf=bytes(key);delete D.data[key];
 const [n,r]=new Uint32Array(buf,0,2),rows=new Float32Array(buf,8,n*4),px=new Uint8Array(buf,8+n*16);
 const stride=r*C,height=r*Math.ceil(n/C);
 const data=new Uint8Array(stride*height);
 for(let i=0;i<n;i++){
  tiles.set(id(rows[i*4],rows[i*4+1],rows[i*4+2]),[i,rows[i*4+3]]);
  let d=(i%C)*r+Math.floor(i/C)*stride*r;
  for(let j=0;j<r;j++){
   let k=(i*r+j)*r;data.set(px.subarray(k,k+r),d+stride*j)
  }
 }
 return {tiles,r,texture:tex(data,stride,height,T.RedFormat,T.UnsignedByteType)}
}
function cluster(list,shadows){
 const gx=q=>Math.floor(q/step),gy=q=>Math.floor(q/Y);
 const ex=(s,k)=>Math.min(...list.map(a=>gx(a[k]-a.radius)*s));
 const minX=ex(1,'x'),minZ=ex(1,'z'),nx=1+Math.max(...list.map(a=>gx(a.x+a.radius)))-minX,nz=1+Math.max(...list.map(a=>gx(a.z+a.radius)))-minZ;
 const columns=new Array(nx*nz);let nRefs=0,cells=0,largest=0,baked=0;
 for(let i=0;i<list.length;i++){
  const {x,y,z,radius:r}=list[i],l=gx(x-r),h=gx(x+r),b=gx(z-r),t=gx(z+r);
  for(let iz=b;iz<=t;iz++){
   const dz=Math.max(0,Math.abs((iz+.5)*step-z)-step*.5);
   for(let ix=l;ix<=h;ix++){
    const dx=Math.max(0,Math.abs((ix+.5)*step-x)-step*.5);
    const v=r*r-dx*dx-dz*dz;if(v<0)continue;
    const p=(iz-minZ)*nx+(ix-minX),low=gy(y-Math.sqrt(v)),high=gy(y+Math.sqrt(v));
    const col=columns[p]||(columns[p]={lo:low,hi:high+1,tiers:[],live:false});
    col.lo=Math.min(low,col.lo);col.hi=Math.max(high+1,col.hi);
    if(list[i].live)col.live=true;
    for(let k=low;k<=high;k++){
      let ids=col.tiers[k+64];if(!ids){ids=col.tiers[k+64]=[];cells++}
      ids.push(i);nRefs++
    }
   }
  }
 }
 const table=nx*nz+4*list.length;
 let rows=0,extras=0;
 for(const q of columns)if(q){
  rows+=q.hi-q.lo;
  for(const a of q.tiers)if(a&&a.length>4)extras+=Math.ceil(a.length/4)
 }
 const h=Math.ceil((table+rows+extras)/W),data=new Float32Array(W*h*4);
 const sun=new T.Color(),ray=new T.Vector3(),first=nx*nz;
 const dynamic=[];
 function update(i){
  const q=list[i],d=4*(first+i*4);sun.set(q.c??0xffdfbb).multiplyScalar(q.intensity);
  data[d+4]=sun.r;data[d+5]=sun.g;data[d+6]=sun.b;data[d+7]=+!!q.live
 }
 for(let i=0;i<list.length;i++){
  const q=list[i],{x,y,z,radius:r,aim}=q,entry=shadows.tiles.get(id(x,y,z)),d=4*(first+i*4);
  const index=entry?entry[0]:-1;
  if(entry)baked++;
  if(aim)ray.set(aim[0]-x,aim[1]-y,aim[2]-z).normalize();else ray.set(0,-1,0);
  data.set([x,y,z,r, 0,0,0,0, ray.x,ray.y,ray.z,aim?q.cone??.43:-1.9, index,entry?.[1]||r,q.inner??.81, q.pole?.1:0],d);update(i);
  if(q.live||q.intensity===0||q.dynamic||q.control||q.switchable)dynamic.push(i)
 }
 let base=table,next=table+rows;
 for(let j=0;j<columns.length;j++){
  const c=columns[j];if(!c)continue;
  data.set([base,c.lo,c.hi,+c.live],j*4);
  for(let y=c.lo;y<c.hi;y++,base++){
   const ids=c.tiers[y+64];if(!ids)continue;
   const n=ids.length;largest=Math.max(n,largest);
   const address=n>4?next:base;
   if(n>4){data[4*base]=-next;data[4*base+1]=n;next+=Math.ceil(n/4)}
   for(let k=0;k<n;k++)data[address*4+k]=first+ids[k]*4
  }
 }
 const lut=tex(data,W,h);
 let t=0;
 // Re-upload touched lamp texels only for switched stage and reading lights.
 D.updates.push(dt=>{
  t+=dt;if(t<.124)return;t=0;let dirty=false;
  for(let i of dynamic){
   const q=list[i],d=4*(first+4*i)+4;
   sun.set(q.c??0xffdfbb).multiplyScalar(q.intensity);
   if(Math.abs(sun.r-data[d])+Math.abs(sun.g-data[d+1])+Math.abs(sun.b-data[d+2])<.00048&&data[d+3]===+!!q.live)continue;
   update(i);dirty=true;lut.addUpdateRange?.(d,4)
  }
  if(dirty)lut.needsUpdate=true
 });
 return {lut,bounds:new T.Vector4(minX,minZ,nx,nz),report:{count:list.length,baked,switched:dynamic.length,cells,nRefs,largest,overflow:0,mb:Math.round(data.byteLength/104857.6)/10}}
}

const parameters=gateField+dippedGLSL+`
uniform highp sampler2D lcGrid,lcDepth;
uniform vec4 lcBounds;
uniform float lcNight,lcDusk,lcTile;
vec4 lcAt(int i){return texelFetch(lcGrid,ivec2(i&1023,i>>10),0);}
vec2 lcOcta(vec3 d){
 d/=dot(abs(d),vec3(1.));
 vec2 uv=d.xz;
 if(d.y<0.)uv=(1.-abs(uv.yx))*mix(vec2(-1.),vec2(1.),step(0.,uv));
 return uv*.5+.5;
}
float lcVisibility(vec4 info,vec3 ray,float range,float cosine){
 if(info.x<-.5||range<.159)return 1.;
 int slot=int(info.x);
 float bias=.018+range*(.012+.057*sqrt(max(0.,1.-cosine*cosine)));
 float t=max(.04,range-bias),soft=.016+.015*range;
 vec2 uv=clamp(lcOcta(ray)*lcTile-.5,vec2(0.),vec2(lcTile-1.001));
 ivec2 origin=ivec2(slot%${C},slot/${C})*int(lcTile)+ivec2(uv);
 vec4 d=vec4(texelFetch(lcDepth,origin,0).r,
   texelFetch(lcDepth,origin+ivec2(1,0),0).r,
   texelFetch(lcDepth,origin+ivec2(0,1),0).r,
   texelFetch(lcDepth,origin+ivec2(1,1),0).r);
 vec4 v=smoothstep(vec4(t-soft),vec4(t+soft),d*d*info.y);
 vec2 frac=fract(uv);
 return mix(mix(v.x,v.y,frac.x),mix(v.z,v.w,frac.x),frac.y);
}
`;
const gather=`
#if defined(RE_Direct) && defined(STANDARD)
{
 vec3 w=cameraPosition-vViewPosition*mat3(viewMatrix);
 ${lightRoad}
 ${gateLight}
 vec2 xz=floor(w.xz/6.)-lcBounds.xy;
 if(all(greaterThanEqual(xz,vec2(0.)))&&all(lessThan(xz,lcBounds.zw))){
  vec4 col=lcAt(int(xz.x+xz.y*lcBounds.z));
  float iy=floor(w.y/5.);
  float exterior=lcNight+.115*lcDusk;
  if((exterior>.008||col.w>.01)&&iy>=col.y&&iy<col.z){
   vec4 ids=lcAt(int(col.x+iy-col.y));int addr=0,total=4;
   if(ids.x<0.){addr=int(-ids.x);total=int(ids.y);}
   for(int l=0;l<total;l++){
    if(addr>0&&(l&3)==0)ids=lcAt(addr+(l>>2));
    int id=int(ids[l&3]);if(id<1)break;
    vec4 light=lcAt(id);vec3 q=w-light.xyz;
    float rr=dot(q,q);
    if(rr>=light.w*light.w||rr<1.e-6)continue;
    vec4 e=lcAt(id+1);
    float level=mix(exterior,.52+1.005*lcNight,e.w);
    if(level<.001)continue;
    float r=sqrt(rr);vec3 L=q/r;
    vec3 d=mat3(viewMatrix)*(-L);
    float cs=dot(geometryNormal,d);if(cs<=0.)continue;
    vec4 axis=lcAt(id+2),info=lcAt(id+3);
    float angle=dot(L,axis.xyz);
    float beam=axis.w<-1.?1.:smoothstep(axis.w,info.z,angle);
    if(beam<.001)continue;
    float trans=lcVisibility(info,L,r,cs);
    float u=rr/(light.w*light.w);
    float roll=1.-u*u;
    // Smoothly bounded finite luminaire approximates near-field rolloff.
    float a=roll*roll*beam*level/(rr+.12+min(.9,.021*e.r));
    IncidentLight fixture;
    fixture.color=e.rgb*(a*trans);fixture.direction=d;fixture.visible=true;
    RE_Direct(fixture,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
   }
  }
 }
}
#endif
`;
export function installLighting(root,renderer,climate){
 if(__DEV__&&location.search.includes('streetLights=0'))return;
 const t=performance.now(),shadows=field(),solar=solarCoverage(renderer,climate),court=courtyard(),finish=measuredFinish(renderer);
 const list=D.lights.filter(q=>!q.baked&&q.radius>0&&Number.isFinite(q.x+q.y+q.z+q.radius+q.intensity));
 const {lut,bounds,report}=cluster(list,shadows),seen=new WeakSet();
 const uniforms={...lamps,...jointLight(D),lcGrid:{value:lut},lcDepth:{value:shadows.texture},lcTile:{value:shadows.r},lcBounds:{value:bounds},lcNight:U.night,lcDusk:U.sky};
 function affect(m){
  if(!m?.isMeshStandardMaterial||seen.has(m)||m===D.mats.lamp||m.name==='luminaire'||m.name==='lightUp')return;
  seen.add(m);
  const fn=m.onBeforeCompile,ck=m.customProgramCacheKey();
  // Bind a single shader layout per material. The brightness of a live
  // lamp may have changed between setup, a reflected view and the first draw.
  const profile=finish&&finishProfile(m),gloss=reportsGloss(m),sky=skyClass(m);
  m.customProgramCacheKey=()=>ck+'|lc-grid-2'+sky+(profile?'p':'')+(gloss?'r':'');
  m.onBeforeCompile=function(s,r){
   fn.call(this,s,r);
   if(s.uniforms.lcGrid||!s.fragmentShader.includes('#include <lights_fragment_end>'))return;
   Object.assign(s.uniforms,uniforms,solar?.uniforms);
   if(profile)finish(s,profile);
   if(gloss)recordFinish(s);
   const indirect=court?.(s,sky)||'';
   s.fragmentShader=(solar?.common||'')+parameters+s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+(solar?.visibility||'')+indirect+gather)
  };
  m.needsUpdate=true
 }
 root.traverse(o=>Array.isArray(o.material)?o.material.forEach(affect):affect(o.material));
 D.installLight=affect;
 D.exterior={report,uniforms,list};
 if(__DEV__)D.exterior.missing=list.filter(q=>!shadows.tiles.has(id(q.x,q.y,q.z))).map(({x,y,z,radius,live})=>[x,y,z,radius,!!live]);
 if(__DEV__)console.log('ready DATA lamps',JSON.stringify(report),Math.round(performance.now()-t))
}
