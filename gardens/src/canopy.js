// General Affairs 2022 p.17, and the north face of Lychee 6 on panorama
// node 783. Model dimensions are in metres. Catchment split,
// drip points and leakage into individual drops are visual estimates.
import {T,signal as U} from '../../src/base.js';
import {seedRand} from '../../center/kit.js';

function lip(f,key,u,v,y,floor,area){
 if(f.k.rawBake)return;
 const [x,z]=f.p(u,v),sin=Math.sin(f.a),cos=Math.cos(f.a);
 (f.k.dripSources||=[]).push({key,x,z,y:y+f.k.ground,floor:floor+f.k.ground,sin,cos,area});
}
export function clothLip(f,a,b,v,y,d,floor){
 if(f.k.rawBake)return;
 // Pick a few hem creases. Leave the cloth above the patio chairs alone.
 const seams=[.05,.25,.5,.75,.95].map(t=>a+(b-a)*t).filter(x=>
  [-5.11,3.739,10.25].every(c=>Math.abs(c-x)>1.38));
 for(let i=0;i<seams.length;i++){
  const u=seams[i],left=i?(seams[i-1]+u)/2:a,right=i+1<seams.length?(u+seams[i+1])/2:b;
  lip(f,'XPatio',u,v+.019,y,floor,(right-left)*d);
 }
}

export function cycleRoof(q){
 const {k}=q,x=9.431,width=8.748,mid=1.4705,r=1.2365,top=2.82,fall=.236;
 const panel=width/4,steel=0x9faeaf,low=top-fall;
 const z=t=>mid+r*t,h=t=>top-fall*t*t;
 // Four panels meet on arched ribs. The middle post sits in the gap
 // between the two groups of bicycle slots.
 for(let j=0;j<=4;j++){
  const u=x+(j-2)*panel;
  for(let i=0;i<12;i++){
   const a=i/6-1,b=(i+1)/6-1;
   q.beam(u,h(a)-.033,z(a),u,h(b)-.033,z(b),.029,steel);
   if(j)k.face([q.pt(u-panel,h(a),z(a)),q.pt(u-panel,h(b),z(b)),q.pt(u,h(b),z(b)),q.pt(u,h(a),z(a))],0xb5c2be,'glaze');
  }
  const area=panel*r*(j&&j<4?1:.5);
  lip(q,'LFoodPatio',u+(j===0?.12:j===4?-.12:0),mid+r+.032,low-.066,.045,area);
 }
 for(const u of [x-width/2,x-.254,x+width/2]){
  q.ctr(u,1.402,mid,.094,2.704,.112,steel,'alum',0,true,true);
  q.ctr(u,.092,mid,.175,.067,.211,0x7c8182,'alum');
  for(let s of [-1,1])q.beam(u,2.174,mid,u,2.697,mid+s*.612,.029,steel);
 }
 for(const t of [-1,-.5,0,.5,1])q.ctr(x,h(t)-.034,z(t),width+.067,.062,.069,steel,'alum');
}

const count=256,scale=5.5;
// One strip of impact data for each wet surface. Multi-cell stamps keep
// ripples continuous across sample boundaries. The road mirror and lights
// then see the disturbed normal on the existing paving itself.
function makeBand(k,key,source){
 const tag=key==='XPatio'?'apron':'salmon';
 const surface=k.zones[key].children.find(m=>m.isMesh&&m.name.includes('-'+tag+'-'));
 const data=new Float32Array(count*4),tex=new T.DataTexture(data,count,1,T.RGBAFormat,T.FloatType);
 tex.generateMipmaps=false;tex.magFilter=tex.minFilter=T.NearestFilter;tex.needsUpdate=true;
 const active={value:0},axis=new T.Vector4(source.x,source.z,source.cos,-source.sin);
 const prev=surface.material,m=prev.clone(),id=prev.customProgramCacheKey();
 m.customProgramCacheKey=()=>id+'-edge-wave';
 m.onBeforeCompile=function(s,r){
  prev.onBeforeCompile.call(this,s,r);
  Object.assign(s.uniforms,{lipTrace:{value:tex},lipFrame:{value:axis},lipWet:active});
  s.fragmentShader='uniform sampler2D lipTrace;uniform vec4 lipFrame;uniform float lipWet;\n'+s.fragmentShader.replace('#include <lights_physical_fragment>',`
   if(lipWet>.5 && scFlDistance<12. && scFlGeom.y>.99){
    vec2 lipRel=scFlWorld.xz-lipFrame.xy;
    float lipU=dot(lipRel,lipFrame.zw);
    if(abs(dot(lipRel,vec2(-lipFrame.w,lipFrame.z)))<1.48){
     float ix=floor((lipU+3.)*${scale.toFixed(1)});
     vec4 evt=texture2D(lipTrace,vec2((ix+.5)/256.,.5));
     if(evt.w>.001){
      vec2 shift=scFlWorld.xz-evt.xy;
      float len=length(shift);
      float arrival=.006+evt.z*(.548-.368*evt.z)-len;
      float amp=(1.-smoothstep(.003,.025,abs(arrival)))*evt.w;
      amp*=1.-smoothstep(.009,.052,length(fwidth(scFlWorld.xz)));
      float ridge=amp*sin(134.*arrival);
      vec2 radial=shift/max(.001,len);
      normal=normalize(normal+mat3(viewMatrix)*vec3(radial.x,0.,radial.y)*ridge*.22);
      roughnessFactor=mix(roughnessFactor,.129,amp*.582);
      scFlPools=max(scFlPools,amp*.49);
      diffuseColor.rgb*=1.-ridge*.119;
     }
    }
   }
   #include <lights_physical_fragment>`);
 };
 m.addEventListener('dispose',()=>tex.dispose());
 surface.material=m;
 return {active,tex,data,axis,key};
}

function particles(){
 const g=new T.InstancedBufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
 g.setIndex([0,1,2,0,2,3]);g.instanceCount=0;
 for(const key of ['bead','motion'])g.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(512*4),4).setUsage(T.DynamicDrawUsage));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{night:U.night,flash:U.lightning},
  vertexShader:`
   attribute vec4 bead,motion;
   varying vec2 uvDrop;
   varying float fade;
   void main(){
    vec3 eye=(viewMatrix*vec4(bead.xyz,1.)).xyz;
    vec3 speed=mat3(viewMatrix)*motion.xyz;
    vec2 a=normalize(speed.xy+vec2(0.,-.0001));
    vec2 side=vec2(a.y,-a.x);
    float dist=length(eye);
    float radius=max(bead.w,.0016*dist/projectionMatrix[1][1]);
    float stretch=min(.0076,length(speed)*.00088);
    uvDrop=position.xy;
    fade=motion.w*sqrt(bead.w/radius)*smoothstep(.14,.42,dist)*(1.-smoothstep(6.,11.4,dist));
    eye.xy+=side*position.x*radius+a*position.y*(radius+stretch);
    gl_Position=projectionMatrix*vec4(eye,1.);
   }`,
  fragmentShader:`
   uniform float night,flash;
   varying vec2 uvDrop;
   varying float fade;
   void main(){
    vec2 p=uvDrop;
    p.x*=1.-.087*p.y;
    float rr=dot(p,p),edge=1.-smoothstep(.74,1.,rr);
    float rim=rr*rr;
    vec2 st=p+vec2(.30,.41);
    float glint=exp(-16.*dot(st,st));
    float sky=smoothstep(.04,.64,p.y-.14*p.x);
    vec3 col=mix(vec3(.021,.036,.045),vec3(.325,.456,.544),sky);
    col+=glint*.86+.239*rim;
    col*=1.-night*.73+flash*.39;
    gl_FragColor=vec4(col,edge*fade*(.236+.233*rim+.394*glint+.082*sky));
    #include <colorspace_fragment>
   }`});
 const mesh=new T.Mesh(g,m);
 mesh.name='檐口 · 汇滴';mesh.frustumCulled=false;mesh.renderOrder=14;mesh.visible=false;
 return mesh;
}

const gravity=9.81,life=.31;
export function installDrips(k){
 const sources=k.dripSources;
 if(k.rawBake||!sources?.length)return;
 const bands={};
 const rand=seedRand(9503);
 for(const s of sources){
  s.band=bands[s.key]??=makeBand(k,s.key,s);
  s.capacity=4.1+rand()*5.9;
  s.water=0;s.rate=0;s.active=false;
 }
 const mesh=particles(),g=mesh.geometry,{bead,motion}=g.attributes;
 k.group.add(mesh);
 const drops=[],splashes=[];
 let living=false;
 function update(dt,t,camera){
  const rain=U.rainRate.value;
  if((!rain&&!living)||dt<=0)return;
  const p=camera.position;
  let n=0;
  for(const k in bands){
   const b=bands[k];if(b.active.value){b.data.fill(0);b.active.value=0}
  }
  const put=(x,y,z,r,vx,vy,vz,alpha)=>{
   if(n>=512)return;
   bead.setXYZW(n,x,y,z,r);motion.setXYZW(n,vx,vy,vz,alpha);n++;
  };
  const Uair=U.wind10.value*U.gust.value,wx=U.windDir.value.x*Uair,wz=U.windDir.value.y*Uair;
  let feeding=false;
  for(const s of sources){
   const x=p.x-s.x,z=p.z-s.z;
   if(Math.abs(x)>12||Math.abs(z)>12||p.y>s.y+3||p.y<s.floor-1||x*x+z*z>139){
    if(s.active){s.active=false;s.water=0;s.rate=0}continue;
   }
   if(!s.active){
    if(!rain)continue;
    s.active=true;s.water=s.capacity*rand()*.59;
   }
   // mm/hour over m² gives mL/s after division by 3.6. A visible bead
   // represents a small packet of runoff, not the full volume of a sheet.
   const rate=s.area*rain*(s.key==='XPatio'?.55:.78)/3.6;
   s.rate+=(rate-s.rate)*(1-Math.exp(-(rain?3.9:7.8)*dt));
   if(!rain&&s.rate<.23){s.active=false;s.water=s.rate=0;continue}
   feeding=true;
   s.water+=s.rate*dt;
   if(s.water>=s.capacity){
    const r=.00264+.00213*rand(),vt=7+1.84*rand(),v=.059+.069*rand();
    const hit=vt/gravity*Math.acosh(Math.exp(gravity*(s.y-s.floor)/(vt*vt)));
    drops.push({s,x:s.x,y:s.y,z:s.z,r,vt,vx:s.sin*v,vy:0,vz:s.cos*v,age:0,hit});
    s.water-=s.capacity;s.capacity=4.1+rand()*5.9;
   }
   if(s.water>.19*s.capacity){
    const r=.0045*Math.min(1,s.water/s.capacity)*(rain?1:Math.min(1,s.rate));
    put(s.x,s.y-r*.71,s.z,r,0,-.4,0,.89);
   }
  }
  for(let j=drops.length-1;j>=0;j--){
   const d=drops[j],s=d.s;
   if(Math.abs(d.x-p.x)>12||Math.abs(d.z-p.z)>12||p.y>s.y+3||p.y<s.floor-1){drops.splice(j,1);continue}
   const step=Math.min(dt,d.hit-d.age),couple=1-Math.exp(-step*.82);
   // Lower wind speed in the wall's lee. The drop begins at the hem,
   // picks up horizontal drag and falls under gravity with quadratic drag.
   const normal=wx*s.sin+wz*s.cos;
   const along=wx*s.cos-wz*s.sin;
   const cross=3.35*Math.tanh(normal*(normal<0?.008:.044)),side=1.75*Math.tanh(along*.07);
   d.vx+=(s.sin*cross+s.cos*side-d.vx)*couple;
   d.vz+=(s.cos*cross-s.sin*side-d.vz)*couple;
   d.x+=step*d.vx;d.z+=step*d.vz;d.age+=step;
   if(d.age+1e-6>=d.hit){
    if(Math.abs(d.x-p.x)<12&&Math.abs(d.z-p.z)<12){
     const hole=s.key==='XPatio'&&k.dripGrates?.some(([x,z])=>(d.x-x)**2+(d.z-z)**2<.325**2);
     splashes.push({s,x:d.x,z:d.z,y:s.floor+(hole?.027:0),hole,age:dt-step,r:d.r,angle:rand()*6.283});
    }
    drops.splice(j,1);continue;
   }
   const u=gravity*d.age/d.vt;
   d.y=s.y-d.vt*d.vt/gravity*Math.log(Math.cosh(u));
   d.vy=-d.vt*Math.tanh(u);
   put(d.x,d.y,d.z,d.r,d.vx,d.vy,d.vz,.96);
  }
  for(let j=splashes.length-1;j>=0;j--){
   const d=splashes[j],s=d.s,a=d.age;
   if(a>=life||Math.abs(d.x-p.x)>12||Math.abs(d.z-p.z)>12||p.y>s.y+3||p.y<s.floor-1){splashes.splice(j,1);continue}
   const b=s.band,f=b.axis;
   if(!d.hole)b.active.value=1;
   const tx=((d.x-f.x)*f.z+(d.z-f.y)*f.w+3)*scale;
   const envelope=(1-a/life)**.78;
   const R=(.032+a*(.548-.368*a))*scale;
   for(let i=Math.floor(tx-R);!d.hole&&i<=Math.floor(tx+R);i++){
    if(i<0||i>=count||b.data[4*i+3]>envelope)continue;
    b.data[4*i]=d.x;b.data[4*i+1]=d.z;b.data[4*i+2]=a;b.data[4*i+3]=envelope;
   }
   for(let i=0;i<3;i++){
    const v=.56+i*.14,vy=v-gravity*a,y=a*(v-.5*gravity*a);
    if(y<=0)continue;
    const angle=d.angle+2.094*i,vx=(.194+.06*i)*Math.cos(angle),vz=(.194+.06*i)*Math.sin(angle);
    put(d.x+vx*a,d.y+y,d.z+vz*a,d.r*.493,vx,vy,vz,envelope*.881);
   }
   d.age+=dt;
  }
  for(const k in bands)if(bands[k].active.value)bands[k].tex.needsUpdate=true;
  mesh.visible=n>0;g.instanceCount=n;
  if(n){bead.needsUpdate=true;motion.needsUpdate=true}
  living=feeding||drops.length>0||splashes.length>0;
 }
 k.updaters.push(update);
}
