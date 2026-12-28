import {V,T,TAU,D,clamp,relative,lerp,col,standard,signal as U} from './base.js';

import {floats,rope,nearestRope} from '../hydro/racing.js';

// Each racing line is pretensioned between two fixed anchor eyes. Sample
// the water at metre intervals, propagate the tension across the line and
// use the resulting tangents to orient the sleeves.
function mouldedSleeve(){
 const mat=standard('racingLine',0xffffff,.276,.036);
 mat.onBeforeCompile=m=>{
  m.vertexShader='attribute float slimSpool; varying vec4 spoolP;varying float spoolLevel;\n'+m.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   spoolP=vec4(position,slimSpool);
   spoolLevel=(modelMatrix*instanceMatrix*vec4(position,1.)).y-34.64;
  `);
  m.fragmentShader='varying vec4 spoolP;varying float spoolLevel;\n'+m.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 shellXZ=spoolP.xz;
   float coverWidth=fwidth(spoolP.y);
   float spY=abs(spoolP.y);
   float flash=1.-smoothstep(.00028,.00075+.4*fwidth(spoolP.z),abs(spoolP.z));
   float polished=1.-smoothstep(.0,.0027,abs(spY-.091));
   float scuff=sin(spoolP.y*2168.+315.36*shellXZ.x+19.39*shellXZ.y);
   float ridge=smoothstep(.052,.071,length(shellXZ));
   float nearEdge=1.-smoothstep(.00046,.00373,coverWidth);
   float abrasion=nearEdge*(.041*(scuff-.5)+.105*flash+.059*polished);
   float soak=smoothstep(-.034,.052,spoolLevel);
   // At five metres we switch from moulded discs to a simple cylinder.
   // Integrate the dark sleeve ends over the pixel to preserve the rhythm
   // of the nearest line without adding more triangles to the distant rows.
   float fadeSpool=spoolP.w*(1.-smoothstep(.033,.103,coverWidth));
   float halfPx=coverWidth*.51;
   float collar=smoothstep(.099-halfPx,.108+halfPx,spY);
   float finA=1.-smoothstep(.0014,.0044+halfPx,abs(spY-.0228));
   float finB=1.-smoothstep(.0013,.0036+halfPx,abs(spY-.0574));
   float fluting=fadeSpool*(.489*collar+(.094*finA+.071*finB)*(.0035/(.0035+halfPx)));
   diffuseColor.rgb*=(.63+.37*ridge)*(.841+.159*soak)*(1.+abrasion)*(1.-fluting);
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor-.118*(1.-soak)+.031*abrasion+.093*(1.-ridge)+.29*fluting,.14,.59);
  `);
 };
 mat.customProgramCacheKey=()=>'racing-sleeve';
 return mat
}
export function laneLines(root,f,water){
 const {a,x,z,y,L,W,l}=f,c=Math.cos(a),s=Math.sin(a);
 // The photographed lanes use blue and white sleeves, with red end markers.
 const div=109,stride=div+1,spacing=L/div,cap=floats*stride,m=217,h=L/m;
 const radius=.068,center=.018;
 const fill=h=>{const q=clamp(h/radius,-1,1);return radius**2*(Math.acos(q)-q*Math.sqrt(1-q*q))};
 const buoy=fill(center),rho=997.8*.32*.956,mass=rho*spacing*(buoy+.62*Math.PI*radius**2);
 const tension=new Float32Array(div),lift=new Float32Array(513);
 for(let i=0;i<=512;i++)lift[i]=9.81*spacing*rho*(fill((i/256-1)*radius)-buoy)/mass;
 const table=()=>new Float32Array(cap);
 const dy=table(),dz=table(),vy=table(),vz=table(),sink=table(),w=table(),vv=table(),acc=table();
 let group=new T.Group();group.name='分道线和防浪片';root.add(group);
 const poly=[[-.503,.035],[-.467,.036],[-.455,.061],[-.421,.066],[-.409,.060],[-.401,.058],
   [-.34,.062],[-.322,.068],[-.272,.07],[-.254,.065],[-.24,.069],[-.197,.071],[-.11,.071],[-.098,.066],[-.082,.071],
   [.075,.071],[.09,.066],[.106,.071],[.223,.07],[.24,.065],[.254,.069],[.337,.067],
   [.361,.057],[.39,.059],[.405,.067],[.429,.069],[.451,.062],[.457,.038],[.503,.035]];
 const shell=new T.LatheGeometry(poly.map(([u,r])=>new T.Vector2(r,h*u)),32);
 const tube=new T.CylinderGeometry(.067,.067,h*1.002,13,true);
 for(const geom of [tube,shell]){
  const stream=new Uint8Array(geom.attributes.position.count);
  if(geom===tube)stream.fill(1);
  geom.setAttribute('slimSpool',new T.BufferAttribute(stream,1))
 }
 const mat=mouldedSleeve();
 const far=new T.InstancedMesh(tube,mat,m*floats);
 const near=new T.InstancedMesh(shell,mat,475);
 near.frustumCulled=false;group.add(far,near);
 for(const k of [near,far]){
  k.instanceMatrix.setUsage(T.DynamicDrawUsage);k.castShadow=false;k.receiveShadow=true;
  k.name='游泳池 · 浮标'
 }
 let shades=[];
 for(let i=0;i<floats;i++){
  for(let j=0;j<m;j++){
   const u=-L*.5+(j+.5)*h;
   let k=Math.abs(u)>20.275?0xac433b:Math.abs(u)<.142?0x182b49:j%8>3?0xe4f3f1:0x105bba;
   const shade=col(k).multiplyScalar(.911+.089*Math.sin(831.634*(i*m+j+36))**2);shades.push(shade);far.setColorAt(i*m+j,shade)
  }
 }
 const dir=V(),up=V(0,1,0),quat=new T.Quaternion(),matrix=new T.Matrix4(),p=V(),q=V(),ctr=V(),scale=V(1,1,1);
 const zero=new T.Matrix4().makeScale(0,0,0);
 let old=V(8e5,0,0);
 function pose(cam){
  let id=0,hi=0;
  for(let i=0;i<floats;i++){
   let base=i*stride,lat=rope(i);
   const node=(j,b)=>{
    const u=-L*.5+h*j,n=j*div/m,k=base+Math.min(div-1,n|0),v=n-(k-base);
    const side=lat+lerp(dz[k],dz[k+1],v);
    return b.set(x+c*u+s*side,y+.018+lerp(dy[k],dy[k+1],v),z-s*u+c*side)
   };
   node(0,p);
   for(let j=1;j<=m;j++,id++){
    node(j,q);dir.subVectors(q,p);
    scale.y=dir.length()/h;
    quat.setFromUnitVectors(up,dir.normalize());
    matrix.compose(ctr.lerpVectors(p,q,.5),quat,scale);
    if(cam&&cam.distanceToSquared(ctr)<5.16**2&&hi<475){
      far.setMatrixAt(id,zero);
      near.setMatrixAt(hi,matrix);near.setColorAt(hi++,shades[id])
    }else far.setMatrixAt(id,matrix);
    p.copy(q)
   }
  }
  far.instanceMatrix.needsUpdate=true;near.instanceMatrix.needsUpdate=true;
  near.count=hi;if(hi)near.instanceColor.needsUpdate=true
 }
 pose(null);far.computeBoundingSphere();far.boundingSphere.radius+=.58;
 let full=0;
 function wave(t,eye){
  for(let i=0;i<floats;i++){
   let v=rope(i);
   for(let j=1;j<div;j++){
    let u=(j-div*.5)*spacing,k=i*stride+j;
    let px=x+c*u+s*(v+dz[k]),pz=z-s*u+c*(v+dz[k]);
    if((eye.x-px)**2+(eye.z-pz)**2>19**2){w[k]=0;vv[k]=0;continue}
    let a=D.hydro?.sample(px,pz,water,t);
    w[k]=a?a.y-y:0;vv[k]=a?.vy||0
   }
  }
 }
 function push(u,v,horiz,r,dip){
  if(Math.abs(u)>L*.5||Math.abs(v)>10.96)return;
  const i=nearestRope(v),u0=u/spacing+div*.5;
  const center=clamp(Math.round(u0),1,div-1);
  for(let j=Math.max(1,center-1);j<=Math.min(div-1,center+1);j++){
   const k=i*stride+j,delta=(u0-j)*spacing;
   const l=v-rope(i)-dz[k],overlap=r-Math.abs(l);
   const span=dip>.09?.61:.32;
   const falloff=clamp(1-(l/r)**2-(delta/span)**2,0,1);
   if(falloff<=0)continue;
   sink[k]-=dip*falloff;
   acc[k]+=((.74*horiz-Math.sign(l||1)*overlap)*falloff)*(dip>.09?18:5.1)
  }
 }
 function integrate(dt){
  const swimmer=D.player;
  sink.fill(0);acc.fill(0);
  if(swimmer?.swim){
   const {feet:p,vel}=swimmer,[u,v]=relative(x,z,a,p.x,p.z);
   let gate=clamp(1-Math.max(0,y-p.y-1.44)*6,0,1);
   push(u,v,gate*(s*vel.x+c*vel.z),.47,.202*gate)
  }
  for(let o of D.pool.equipment)if(o.immersed){
   const p=o.body.translation(),d=o.body.linvel();
   if(Math.abs(p.y-y)>.23)continue;
   let [u,v]=relative(x,z,a,p.x,p.z);
   push(u,v,s*d.x+c*d.z,(o.radius||.18)+.115,.053)
  }
  let N=Math.max(1,Math.ceil(dt*90)),d=dt/N;
  for(let step=0;step<N;step++){
   for(let i=0;i<floats;i++){
    let length=0,base=i*stride;
    for(let j=0;j<div;j++){
     let k=base+j,a=dy[k+1]-dy[k],b=dz[k+1]-dz[k],d=Math.sqrt(spacing*spacing+a*a+b*b);
     length+=d;tension[j]=1/d
    }
    // Tension and nonlinear circular-section buoyancy, with hydrodynamic
    // added mass for each span. Both ends remain at the original anchor eyes.
    const F=(145+14500*clamp(length/L-1,0,.018))/mass;
    for(let j=1;j<div;j++){
     let k=base+j,low=tension[j-1]*F,high=tension[j]*F;
     let z=low*(dz[k-1]-dz[k])+high*(dz[k+1]-dz[k])+acc[k];
     let y=low*(dy[k-1]-dy[k])+high*(dy[k+1]-dy[k]);
     const u=clamp((center+dy[k]-w[k])/radius*256+256,0,511.999),l=u|0;
     y+=lerp(lift[l],lift[l+1],u-l)+81*sink[k];
     const drag=4.65+2.74*Math.abs(vy[k]-vv[k]);
     vy[k]=(vy[k]+d*(y+drag*vv[k]))/(1+d*drag);
     vz[k]=(vz[k]+d*z)/(1+d*(1.31+4.1*Math.abs(vz[k])))
    }
   }
   for(let k=0;k<cap;k++){dy[k]=clamp(dy[k]+d*vy[k],-.26,.19);dz[k]=clamp(dz[k]+d*vz[k],-.39,.39)}
  }
 }
 // Pack the camera's nearby mechanical nodes into vertex-independent
 // uniforms. Reuse the exact simulation rather than a fixed row of waves.
 const rim=new Float32Array(128),header=new T.Vector2(-40,-4);
 function wetRim(eye){
  const [u,v]=relative(x,z,a,eye.x,eye.z);
  const j0=clamp(Math.floor((u+.5*L)/spacing)-7,0,div-15);
  const lane=clamp(nearestRope(v)-(v<rope(nearestRope(v))?2:1),0,floats-4);
  header.set(j0,lane);
  for(let i=0;i<4;i++){
    let k=(lane+i)*stride+j0;
    for(let j=0;j<16;j++){
     let ix=(i*16+j)*2;
     rim[ix]=dy[k+j];rim[ix+1]=dz[k+j]
    }
  }
 }
 D.pool.ropes={uniforms:{rimOrigin:{value:header},rimNodes:{value:rim}},update(dt,t,cam){
  const eye=cam.position;if((eye.x-x)**2+(eye.z-z)**2>63**2||Math.abs(eye.y-y)>47)return;
  full-=dt;if(full<=0||old.distanceToSquared(eye)>9){full=.031;wave(t,eye);old.copy(eye)}
  integrate(Math.min(dt,.085));pose(eye);wetRim(eye)
 }};
 // Transfer a small transverse impulse between floating sports equipment
 // and the mobile rope. A sufficiently energetic projectile can skip over it.
 D.pool.contact=(o,b,p,v,dt)=>{
   if(Math.abs(p.y-y)>.31)return;
   let [u,fv]=relative(x,z,a,p.x,p.z);
   if(Math.abs(u)>L*.5||Math.abs(fv)>10.77)return;
   let i=nearestRope(fv),n=clamp(u/spacing+div*.5,0,div-.00001);
   let j=n|0,k=stride*i+j,t=n-j;
   let h=p.y-y-.018-lerp(dy[k],dy[k+1],t),g=fv-rope(i)-lerp(dz[k],dz[k+1],t);
   let d=Math.hypot(g,h),overlap=.064+(o.radius||.113)-d;
   if(overlap<=0||d<.0001)return;
   const l=g/d,r=h/d;
   let speed=(s*v.x+c*v.z-lerp(vz[k],vz[k+1],t))*l+(v.y-lerp(vy[k],vy[k+1],t))*r;
   let kick=Math.max(0,(overlap*670-speed*20)*dt);
   let mu=b.mass()*mass/(b.mass()+mass),impulse=Math.min(kick,mu*(.9*Math.max(0,-speed)+Math.min(1,overlap*15)));
   b.applyImpulse({x:s*l*impulse,y:r*impulse,z:c*l*impulse},true);
   if(j>0){vy[k]-=impulse*r*(1-t)/mass;vz[k]-=impulse*l*(1-t)/mass}
   if(j<div-1){vy[k+1]-=impulse*r*t/mass;vz[k+1]-=impulse*l*t/mass}
 };
 if(__DEV__)D.pool.lines={dy,dz,vy,vz,integrate,wave,rope,floats,div,m,near,far}
}
