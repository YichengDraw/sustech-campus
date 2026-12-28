import {T,D,rng,V,col,clamp,TAU,signal as U,landmarkGroup} from './base.js';

// The 2022 panorama (347/3) shows an ochre band, red spikes and a
// wine-coloured border. Flower varieties are an interpretation of the image.
const swatches=[0xffbb19,0xf9b518,0xffb61d,0xff890b,0xffc935,0xfccb29];
const reds=[0xff6407,0xf66b0a,0xfb5707,0xef5009,0xe6650c,0xfa490e];
const greens=[0x385323,0x52601b,0x354e24,0x37642e,0x517530,0x345924];
function plant(species,kind,close){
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
  const c=species===2?(kind%2?0x60842a:0x36531a):greens[kind];
  hull(close?4:2,2,(u,v)=>{
   let s=Math.sin((.92*u+.028)*Math.PI),h=y+d*u-.073*u*u+.019*s-.014*s*Math.abs(v)+turn*u*v;
   return [...ring(l*u,h,w*v*s,a,spine(y)),(.248+.486*u+.224*y/mag)*(.947-.123*v),1+.093*u]
  },c)
 }
 if(species===0){
  const c=swatches[kind],X=spine(mag);
  // Stagger each ring relative to the previous one. Curved tips keep the
  // round outline at petal scale under raking sun.
  const sizes=close?[12,10,8]:[8,5];
  for(let [level,N]of sizes.entries())for(let j=0;j<N;j++){
   let q=level/(sizes.length-1),a=angle+TAU*(j+.47*level+rnd()*.084)/N;
   let R=(.048-.033*q)*(.93+.16*rnd()),w=.014-.004*q,H=.014+.02*q+.009*rnd(),curl=.006+rnd()*.005;
   hull(close?3:1,close?2:2,(u,v)=>{
    let e=Math.sqrt(Math.max(.013,1.-(1.-1.33*u)**2)),r=.002+R*(u-.122*v*v);
    let h=mag+H*u+curl*Math.sin(Math.PI*u)+.005*e*v*v;
    return [...ring(r,h,v*e*w,a,X),(.42+.57*u+.052*v)*(1-.081*q),.635+.312*u]
   },c)
  }
  if(close)for(let j=0;j<8;j++){
   const a=2.4*j;
   hull(1,3,(u,v)=>[...ring(.002+j*.00085,.22+.007*u,v*.0023,a,X),.72+.22*u],0xe6920a)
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
 }else if(kind%3===0){
   for(let k=0;k<6;k++)hull(2,2,(u,v)=>[...ring(u*.033,mag+.015*u,.011*v*(1-u*.52),k*1.047,spine(mag)),.723+u*.33],0xe28626)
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
     float small=sin(abs(corolla.y)*13.51-corolla.x*45.);
     diffuseColor.rgb*=1.+.096*ridge+.055*small;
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
  [-.49,1.24,18.36,.87,.727,2,.157],
  [1.24,1.763,18.946,.755,.63,2,.129],
  [1.763,2.725,19.69,.601,.484,0,.102],
  [2.725,4.309,20.11,.429,.209,1,.148],
  [4.309,4.617,19.28,.232,.147,2,.129]
 ];
 let bunches=new Map();
 for(let [u,v,L,h1,h2,t,step]of rows){
  let nx=Math.floor(L/step),nz=Math.round((v-u)/step);
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   if(random()<(t===1?.131:.043))continue;
   let f=2*(i+random()*.63+.18)/nx-1,d=(j+.15+.7*random())/nz;
   let x=f*L*.5,z=u+d*(v-u)+.324-.757*f*f;
   let near=1-Math.abs(f)**8,lift=.014*Math.sin(x*3.53+z*.563)+.022*Math.cos(x*4.28-z*5.124);
   let y=h1+(h2-h1)*d+lift-.032+(random()-.5)*.053;
   let kind=Math.floor(random()*6),key=t*8+kind;
   if(!bunches.has(key))bunches.set(key,[]);
   let scale=.819+random()*.369;
   const tilt=(random()-.5)*.33;
   bunches.get(key).push([loc(x,z,y),random()*TAU,tilt,scale,scale*(.81+.281*random()),.68+random()*.41]);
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
   o.userData.tinyGarden=true;g.add(o)
  }
  root.add(g);landmarkGroup(g,x,z,close?28.5:138,close?0:28.5);
 }
}
