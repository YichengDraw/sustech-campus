import {T,D,rng,V,col,clamp,TAU,signal as U,landmarkGroup} from './base.js';

// The 2022 panorama (347/3) shows an ochre band, red spikes and a
// wine-coloured border. Flower varieties are an interpretation of the image.
const swatches=[0xffbf12,0xfbae0b,0xffa619,0xff8b03,0xffd12b,0xffb927];
const tangerine=[0xff7102,0xff6401,0xff7400,0xff8103,0xff6b04,0xff8009];
const reds=[0xca3815,0x9e2318,0xbb3511,0xb7270d,0x961d0c,0xb43a10];
const greens=[0x385323,0x52601b,0x354e24,0x37642e,0x517530,0x345924];
const cooler=[0x235634,0x315b32,0x2f512b,0x286037,0x28502f,0x214432];
function plant(species,kind,close){
 const macro=close===2;
 const rnd=rng((2917+species*553+kind*7991)),P=[],K=[],idx=[],uv=[];
 function hull(n,m,map,c){
  const start=P.length/3,cc=col(c),w=m+1;
  for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
    let u=j/n,v=2*i/m-1;
    const [x,y,z,s,b=1]=map(u,v);
    P.push(x,y,z);K.push(cc.r*s,cc.g*s*b,cc.b*s);uv.push(u,v);
    if(i&&j){let a=start+w*j+i;idx.push(a-w-1,a-w,a,a-w-1,a,a-1)}
  }
 }
 const angle=TAU*rnd(),lean=.021*(rnd()-.41),mag=(species===1?.245:.179);
 const spine=(y)=>lean*(.4+.6*y/mag)**2;
 const ring=(t,h,w,a,x=0,z=0)=>[x+Math.cos(a)*t-Math.sin(a)*w,h,z+Math.sin(a)*t+Math.cos(a)*w];
 const stem=(h,t,r,c,x=0,z=0)=>hull(close?4:1,close?5:3,(u,v)=>{
   let y=h+(t-h)*u,r1=r*(1.-.35*u);return [x+spine(y)+r1*Math.cos(v*Math.PI),y,z+r1*Math.sin(v*Math.PI),.63+.25*u]
 },c);
 if(close)stem(-.05,mag,.0042,0x446e1b);
 for(let k=0;k<(close?9:5);k++){
  const a=angle+2.4*k,l=.095+rnd()*.073,d=.091+k*.0094+.024*rnd();
  const y=mag*(.115+k*.06),w=.032+.023*rnd(),turn=rnd()*.031-.015;
  const c=species===2?cooler[kind]:species===1&&k>3?reds[(kind+1)%6]:greens[kind];
  hull(macro?9:close?5:2,macro?6:2,(u,v)=>{
   let s=Math.sin((.92*u+.028)*Math.PI),h=y+d*u-.073*u*u+.019*s-.014*s*Math.abs(v)+turn*u*v;
   return [...ring(l*u,h,w*v*s*(1+.052*Math.sin(u*35.2+a+v*2.)*v*v),a,spine(y)),(.248+.486*u+.224*y/mag)*(.947-.123*v),1+.093*u]
  },c)
 }
 if(species===0||species===3){
  const c=(species===3?tangerine:swatches)[kind],X=spine(mag);
  // Stagger each ring relative to the previous one. Curved tips keep the
  // round outline at petal scale under raking sun.
  const sizes=close?[15,12,9,7]:[10,7];
  for(let [level,N]of sizes.entries())for(let j=0;j<N;j++){
   let q=level/(sizes.length-1),a=angle+TAU*(j+.47*level+rnd()*.084)/N;
   let R=(.049-.037*q)*(.85+.29*rnd()),w=(.0118-.0055*q)*(.864+.265*rnd()),H=.022+.029*q+.011*rnd(),curl=.007+rnd()*.009;
   const tilt=(rnd()-.5)*.012,phase=rnd()*TAU,fold=.0013+.0018*rnd();
   hull(macro?7:close?4:2,macro?8:close?4:2,(u,v)=>{
    let e=.165+.861*Math.pow(Math.sin(Math.PI*(u*.682+.008)),.787);
    let shoulder=.081*v*v+.038*v**6+.029*Math.cos(v*10.+phase);
    let s=u-u*u*shoulder,r=.0018+R*(s+.114*Math.sin(3.018*s));
    let ripple=Math.sin(v*7.79+phase+.88*s)*fold*s*s;
    let h=mag+H*s+curl*Math.sin(Math.PI*s)-.0051*s**6+(.0037+.0042*q)*e*v*v+.0015*q+
       ripple+tilt*v*s;
    return [...ring(r,h,v*e*w,a,X),(.428+.704*u+.112*v)*(1-.061*q),.616+.44*u]
   },c)
  }
  if(close)for(let j=0;j<(macro?32:10);j++){
   const a=2.4*j,t=Math.sqrt((j+.22)/(macro?32:10)),len=.013+.032*(.85+.126*rnd());
   hull(macro?4:2,macro?5:3,(u,v)=>{
     let bulge=(.00094+.00133*Math.exp(-((u-.81)**2)*75.));
     return [...ring(.0084*t+bulge*Math.cos(v*Math.PI),mag+.028+len*.64*u-t*t*.003,bulge*Math.sin(v*Math.PI),a,X),.35+.824*u]
   },j%5===1?0xfcbb10:0xe68703)
  }
 }else if(species===1){
  const c=reds[kind];
  for(let k=0;k<(close?20:9);k++){
   let f=k/(close?20:9),a=k*2.401+angle,h=mag-.13*(1-f);
   let l=(.046-.026*f)*(.74+.4*rnd()),w=.009-.003*f;
   hull(close?3:1,close?3:2,(u,v)=>{
    let e=(.52+.54*u*u)*(1.-.22*f),curl=Math.cos(v*2.36);
    let y=h+(.034+.016*f)*u+.009*Math.sin(3.22*u)+curl*w*e;
    return [...ring(l*u,y,w*e*Math.sin(2.38*v),a,spine(h)),.45+.39*u+.121*curl,.48+.49*u]
   },c)
   if(close)hull(2,2,(u,v)=>[...ring((.68+.49*u)*l,h+.032+.016*f-.008*u+.005*(1.-v*v),w*v,a,spine(h)),.72+.36*u,.81],c)
  }
 }else if(kind===2){
   for(let k=0;k<6;k++)hull(2,2,(u,v)=>[...ring(u*.033,mag+.015*u,.011*v*(1-u*.52),k*1.047,spine(mag)),.723+u*.33],0x578444)
 }
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 return g
}
const motion=`
 #include <begin_vertex>
 vec3 p0=instanceMatrix[3].xyz;
 float along=dot(p0.xz,vec2(1.23,1.795));
 float j=sin(along-.96*flowClock);
 float w=sin(dot(p0.xz-current*.796,vec2(.756,.991))+j*.397+flowClock*1.38);
 float d=pow(max(0.,position.y)*3.7,2.);
 vec2 drift=downwind*(.008+w*.009+.002*sin(along*4.1+3.73*flowClock))*flowRate;
 transformed+=d*(vec3(drift.x,-.44*dot(drift,drift),drift.y)*mat3(instanceMatrix));
`;
function shade(depth=false){
 const m=depth?new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}):new T.MeshStandardMaterial({roughness:.732,metalness:.018,vertexColors:true,side:T.DoubleSide});
 m.name='花坛 · 微风';m.customProgramCacheKey=()=>depth?'gateBed2d':'gateBed2c';
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{flowClock:U.time,flowRate:U.wind,current:U.windFlow,downwind:U.windDir});
   s.vertexShader='uniform float flowClock,flowRate;uniform vec2 current,downwind;\n'+s.vertexShader.replace('#include <begin_vertex>',motion);
   if(depth)return;
   Object.assign(s.uniforms,{leafSun:U.sun,after:U.night});
   s.vertexShader='varying vec2 corolla;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\ncorolla=uv;');
   s.fragmentShader='varying vec2 corolla;uniform vec3 leafSun; uniform float after;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float ridge=1.-smoothstep(.012,.064,abs(corolla.y));
     float living=1.-smoothstep(.86,1.,abs(corolla.y));
     float organ=smoothstep(.218,.533,diffuseColor.r-diffuseColor.g);
     float line=sin(abs(corolla.y)*15.51-corolla.x*44.+corolla.y*corolla.y*6.);
     float barb=pow(max(0.,line),6.)*living;
     float veins=sin(corolla.y*38.81+corolla.x*2.6+sin(corolla.y*5.56)*1.28);
     diffuseColor.rgb*=mix(1.+.293*ridge+.179*barb+.028*line,1.+.071*veins+.063*ridge,organ);
     diffuseColor.g+=organ*max(.0,corolla.x-.34)*(.049+.022*veins);
   `).replace('#include <opaque_fragment>',`
     float back=max(0.,-dot(normal,mat3(viewMatrix)*leafSun));
     float tissue=.082+.119*max(.0,corolla.x)+.25*back*back;
     outgoingLight+=diffuseColor.rgb*tissue*(1.-after);
     #include <opaque_fragment>`)
 };
 return m
}
export function flowers(root,loc){
 const random=rng(65620),P=new T.Matrix4(),a=new T.Quaternion(),e=new T.Euler(),s=V(),pt=V(),cc=new T.Color();
 const rows=[
  // front / back offset, width, height, species, spacing
  // Low clipped foliage sits between two distinct flower ribbons visible
  // in the autumn view. The rear mixed planting meets the base of the stone.
  [-.49,.938,17.64,.84,.807,2,.164],
  [.938,1.738,18.236,.847,.771,1,.114],
  [1.738,2.915,18.892,.607,.482,2,.131],
  [2.915,3.48,19.746,.424,.347,2,.123],
  [3.48,4.612,19.54,.328,.152,3,.098]
 ];
 let bunches=new Map();
 for(let [u,v,L,h1,h2,t,step]of rows){
  let nx=Math.floor(L/step),nz=Math.round((v-u)/step);
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   if(random()<(t===2?.061:.024))continue;
   let f=2*(i+random()*.63+.18)/nx-1,d=(j+.15+.7*random())/nz;
   let x=f*L*.5,z=u+d*(v-u)+.324-.757*f*f;
   let near=1-Math.abs(f)**8,lift=.014*Math.sin(x*3.53+z*.563)+.022*Math.cos(x*4.28-z*5.124);
   let y=h1+(h2-h1)*d+lift-.032+(random()-.5)*.053;
   let kind=Math.floor(random()*6);
   const variety=t===1&&random()<.46+.21*Math.sin(2.26*x+2.28*d)?0:t;
   let key=variety*8+kind;
   if(!bunches.has(key))bunches.set(key,[]);
   let scale=.918+random()*.328;
   const tilt=(random()-.5)*.33;
   bunches.get(key).push([loc(x,z,y),random()*TAU,tilt,scale,scale*(.881+.247*random())*(variety===0?1.27:1),.786+random()*.39]);
  }
 }
 const mat=shade(),depth=shade(true);
 const [x,,z]=loc(0,2,.5);
 for(let close of [true,false]){
  let g=new T.Group();g.name=close?'一号桥 · 花冠':'一号桥 · 远处花坛';
  for(let [k,list]of bunches){
   let o=new T.InstancedMesh(plant(k>>3,k&7,close),mat,list.length);
   for(let [i,[p,ang,tilt,w,h,b]] of list.entries()){
    pt.fromArray(p);a.setFromEuler(e.set(tilt,ang,.034*Math.sin(ang*17),'YXZ'));
    P.compose(pt,a,s.set(w,h,w));o.setMatrixAt(i,P);o.setColorAt(i,cc.setRGB(b,b,b))
   }
   o.customDepthMaterial=depth;o.castShadow=close;o.receiveShadow=true;
   o.userData.tinyGarden=true;g.add(o);
   // The front row may be examined at arm's length. Keep one copy of each
   // matrix and move instances between the two resolutions in small batches.
   if(close&&D.quality!==0){
    const m=new T.InstancedMesh(plant(k>>3,k&7,2),mat,list.length);
    m.userData.tinyGarden=true; m.customDepthMaterial=depth;
    m.castShadow=m.receiveShadow=true;
    const A=o.instanceMatrix.array.slice(),C=o.instanceColor.array.slice();
    m.setColorAt(0,cc);m.count=0;
    o.computeBoundingSphere();m.boundingSphere=o.boundingSphere.clone();
    let old=V(1e6,1e6,1e6),active=false;
    D.updates.push((_dt,_t,cam)=>{
     if(!g.visible)return;
     let q=cam.position;
     if(q.distanceToSquared(old)<.0064)return;
     let inReach=Math.hypot(x-q.x,z-q.z)<14.1;
     if(!active&&!inReach)return;
     old.copy(q);active=inReach;
     m.count=o.count=0;
     for(let i=0;i<list.length;i++){
      const q0=list[i][0],dx=q0[0]-q.x,dy=q0[1]+.175-q.y,dz=q0[2]-q.z;
      let dst=dx*dx+dy*dy+dz*dz<3.36?m:o;
      let j=dst.count++;
      for(let l=0;l<16;l++)dst.instanceMatrix.array[j*16+l]=A[i*16+l];
      for(let l=0;l<3;l++)dst.instanceColor.array[j*3+l]=C[i*3+l]
     }
     for(let a of [m,o])a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=true;
    });
    g.add(m)
   }
  }
  root.add(g);landmarkGroup(g,x,z,close?28.5:138,close?0:28.5);
 }
}
