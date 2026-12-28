import {jersey} from './jersey.js';
import * as T from 'three';
import {V,clamp,postZ,ballR,corkArm,tail,skirtR,netTop} from './shuttleFlight.js';
import {shaft,halfWidth,halfHeight,handle} from './shuttleStroke.js';
const pi=Math.PI,tau=pi*2,up=V(0,1,0),ivory=0xf7f6ed,carbon=0x12212a;
const polar=(r,h,t)=>V(r*Math.sin(t),h,r*Math.cos(t));
function parts(){
 const pos=[],nor=[],rgb=[],idx=[];
 const delta=V(),q=new T.Quaternion();
 const add=(g,col)=>{
  const i=pos.length/3,c=new T.Color(col);
  const {position:p,normal:n}=g.attributes;
  for(let j=0;j<p.count;j++){
   pos.push(p.getX(j),p.getY(j),p.getZ(j));nor.push(n.getX(j),n.getY(j),n.getZ(j));
   rgb.push(c.r,c.g,c.b);
  }
  if(g.index){for(const j of g.index.array)idx.push(i+j)}
  else for(let j=0;j<p.count;j++)idx.push(i+j);
  g.dispose();
 };
 const rod=(a,b,r,col,n=8,t=r)=>{
  delta.subVectors(b,a);
  const h=delta.length();
  if(h<.000001)return;
  q.setFromUnitVectors(up,delta.multiplyScalar(1/h));
  const g=new T.CylinderGeometry(t,r,h,n,1,false);
  const p=b.clone().lerp(a,.5);
  add(g.applyQuaternion(q).translate(p.x,p.y,p.z),col);
 };
 const box=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d).translate(x,y,z),c);
 const cyl=(y,r,h,c,t=r,n=24)=>rod(V(0,y-h/2,0),V(0,y+h/2,0),r,c,n,t);
 const bead=(p,r,c,n=12)=>add(new T.SphereGeometry(r,n,8).translate(...p.toArray()),c);
 const torus=(p,r,t,c,a=pi/2,b=0,n=32)=>add(new T.TorusGeometry(r,t,6,n).rotateX(a).rotateY(b).translate(...p.toArray()),c);
 const mesh=(material,title)=>{
  const g=new T.BufferGeometry();
  for(const [k,list] of Object.entries({position:pos,normal:nor,color:rgb}))g.setAttribute(k,new T.Float32BufferAttribute(list,3));
  g.setIndex(idx);g.computeBoundingSphere();
  const result=new T.Mesh(g,material);result.castShadow=true;result.receiveShadow=true;result.name=title;return result;
 };
 return {rod,box,cyl,bead,torus,add,mesh};
}
function featherShell(mat){
 const t=parts();
 t.bead(V(0,-corkArm,0),ballR,ivory,26);
 t.cyl(-.0092,.013,.0156,ivory);
 t.cyl(-.0032,.01333,.0051,0x263a3a);
 t.cyl(-.0029,.01337,.0013,0x40ac87);
 t.cyl(-.0066,.01307,.0008,0xb8c5ba);
 t.cyl(-.00041,.01257,.0015,0xe3e0c7);
 // The outer edge of each vane overlaps the next quill. The shaft has a
 // shallow twist, and the two sides of a feather are slightly cambered.
 for(let i=0;i<16;i++){
  const base=i*tau/16;
  const pt=(u,v=0)=>{
   const a=base+.238*u+.025*u*u;
   const width=.0075*Math.pow(clamp((u-.311)*4,0,1),.61)*clamp(1-(u-.86)**2*22*(u>.86?1:0),.41,1);
   const r=.00959+u*(skirtR-.00959)-.00091*v*v;
   const p=polar(r,.00061+(tail-.00061)*u-.0036*v*v*u**7,a);
   p.x+=Math.cos(a+.216)*v*width;p.z-=Math.sin(a+.216)*v*width;return p;
  };
  for(let j=0;j<5;j++)t.rod(pt(j*.2),pt((j+1)*.2),.000613-.000083*j,0xeee7cd,5,.00054-.000083*j);
  const p=[],ix=[],nu=11,nv=4;
  for(let u=0;u<=nu;u++)for(let v=0;v<=nv;v++){
   const k=p.length/3;
   p.push(...pt(.322+.678*u/nu,2*v/nv-1).toArray());
   if(u&&v)ix.push(k-1,k-nv-2,k-nv-1,k-1,k-nv-1,k);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
  t.add(g,[0xfffdf5,0xf8f6ed,0xf3f4f0,0xfffefc][i%4]);
 }
 for(const u of [.23,.438])for(const w of [0,.00061]){
  t.torus(V(0,u*tail+w,0),.01051+u*.02012,.00044,0xe8e7d3);
 }
 return t.mesh(mat,'羽球 · 16 根羽毛与双线环');
}
function graphite(mat){
 const t=parts();
 t.cyl(.173,.00386,.283,carbon,.00336);
 t.cyl(.219,.00382,.071,0x106158);
 for(let j=0;j<7;j++)t.cyl(.177+.0031*j,.00397,.00145,j%2?0xebcc93:ivory);
 t.cyl(.078,.01358,.049,carbon,.00501);
 t.cyl(.0855,.0108,.0067,0x259f80,.0093);
 t.cyl(.0932,.00946,.0018,0xe9c284,.0086);
 t.cyl(-.003,.01644,.128,0x1c2728,.01564,10);
 t.cyl(-handle+.006,.0192,.012,0x28645c,.0173,10);
 t.cyl(-handle+.0013,.0194,.0025,0xe2c990,.0194,14);
 // A continuous overgrip with a rounded overlap at each turn.
 const p=[],ix=[],segments=26;
 for(let j=0;j<=segments*13;j++){
  const u=j/segments,a=tau*u;
  for(const [v,d]of [[-.12,-.00048],[.022,.00022],[.15,.00034],[.57,.00018],[.98,-.00012]]){
   const i=p.length/3,y=-.061+(u+v)*.00923;
   p.push(...polar(.01768-.000068*(u+v)+d,y,a).toArray());
   if(j&&i%5)ix.push(i-6,i-1,i,i-6,i,i-5);
  }
 }
 const wrap=new T.BufferGeometry();
 wrap.setAttribute('position',new T.Float32BufferAttribute(p,3));
 wrap.setIndex(ix);wrap.computeVertexNormals();t.add(wrap,0x374548);
 t.cyl(.06,.01686,.008,0x112624,.01597);
 t.cyl(.06261,.01624,.0014,0xcdb88e,.01619);
 const curve=a=>V(Math.sin(a)*(.096+.007*Math.cos(a)),shaft+.126*Math.cos(a),0);
 for(let j=0;j<80;j++){
  const x=j*tau/80,y=(j+1)*tau/80;
  const color=j<4||j>=76?0xe1734c:j===4||j===75||j===12||j===67?0xf3d193:j<16||j>63?0x14766a:carbon;
  t.rod(curve(x),curve(y),.0048,color,8);
  if(j%2===0)t.bead(curve(x),.00512,0x28363c,6);
 }
 for(let i=-10;i<=10;i++){
  const x=i*.00837;
  let r=Math.sqrt(1-(x/.096)**2);
  const root=sign=>{let y=r*sign;for(let j=0;j<4;j++)y=sign*Math.sqrt(Math.max(0,1-(x/(.096+.007*y))**2));return shaft+y*.1257};
  t.rod(V(x,root(-1),.00027),V(x,root(1),.00027),.000392,0xedf7d3,4);
 }
 for(let i=-11;i<=11;i++){
  const y=i*.01017,z=y/.126,x=Math.sqrt(1-z*z)*(.0954+.007*z);
  t.rod(V(-x,shaft+y,-.00027),V(x,shaft+y,-.00027),.000371,i%3?0xeaf5dc:0xe1ec9f,4);
 }
 return t.mesh(mat,'球拍 · 侧向拍框与编带手柄');
}
function launcher(mat){
 const x=5.89,z=.047,t=parts(),body=0xe2e5db,trim=0x1a8b81;
 for(const s of [-1,1]){
  t.rod(V(x-.338,.126,z+s*.25),V(x+.336,.126,z+s*.25),.024,carbon);
  for(const d of [-1,1]){
   const u=x+.282*d,v=z+s*.25;
   t.rod(V(u,.127,v),V(x,.269,z),.027,carbon);
   t.rod(V(u,.068,v-.023),V(u,.068,v+.023),.065,0x222932,16);
   t.rod(V(u,.068,v-.026),V(u,.068,v+.026),.038,0xc4cbc8);
  }
 }
 t.rod(V(x,.154,z),V(x,.812,z),.044,0x4a5b63);
 t.rod(V(x,.57,z),V(x,1.139,z),.035,0xd1d6cf);
 t.rod(V(x,.683,z),V(x,.723,z),.052,trim);
 t.box(x,.353,z,.273,.258,.287,carbon);
 t.box(x,1.203,z,.35,.233,.349,body);
 t.box(x-.181,1.199,z,.021,.162,.287,carbon);
 for(let i=0;i<5;i++)t.box(x-.195,1.152+.021*i,z,.005,.009,.181,0x506164);
 t.box(x,1.317,z,.434,.042,.433,trim);
 for(const s of [-1,1]){
  t.rod(V(x-.144,1.355,z+s*.118),V(x-.144,1.515,z+s*.118),.089,0x222c30,20);
  t.rod(V(x-.144,1.408,z+s*.118),V(x-.144,1.475,z+s*.118),.0903,0x5a6465,24);
  t.box(x-.105,1.523,z+s*.133,.293,.027,.185,body);
 }
 t.rod(V(x+.084,1.325,z),V(x+.084,1.57,z),.109,trim,16,.071);
 for(let j=0;j<9;j++){
  const y=1.579+j*.0444;
  t.rod(V(x+.084,y,z),V(x+.084,y+.061,z),.011,ivory,16,.030);
 }
 for(let j=0;j<6;j++){
  const p=polar(.044,0,tau*j/6);p.x+=x+.084;p.z+=z;
  p.y=1.54;t.rod(p,p.clone().setY(2.047),.0038,0x647473);
 }
 t.torus(V(x+.084,2.046,z),.044,.005,trim);
 return t.mesh(mat,'十号场 · 自动发球机');
}
function netGeometry(bottom,top,rows){
 const g=new T.BufferGeometry(),pos=[],uv=[],ix=[],cols=64;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const z=(2*i/cols-1)*postZ,n=pos.length/3;
  pos.push(0,netTop(z)-bottom+(bottom-top)*j/rows,z);uv.push(j*2.65/rows,i*21/cols);
  if(i&&j)ix.push(n-1,n-cols-2,n-cols-1,n-1,n-cols-1,n);
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
function movingNet(k,node){
 const mesh=new T.Mesh(netGeometry(.76,.034,13),k.mm.net.clone());
 mesh.material.color.setHex(0x715d4f);mesh.name='十号场 · 动态网';
 const hem=new T.Mesh(netGeometry(.035,0,1),k.mm.shuttleTape);hem.name='十号场 · 白网带';
 node.add(mesh,hem);
 let still=true;
 const ripple=load=>{
  if(still&&load.time>.61)return;
  still=load.time>.61;
  const w=still?0:load.weight*Math.exp(-8.64*load.time)*Math.sin(31.614*load.time);
  for(const m of [mesh,hem]){
   const p=m.geometry.attributes.position;
   for(let i=0;i<p.count;i++){
    const z=p.getZ(i),h=p.getY(i),b=(z-load.z)**2+(h-load.y)**2*2;
    const damp=(1-(z/postZ)**6)*(m===hem||netTop(z)-h<.037?.39:1);
    p.setX(i,w*damp*Math.exp(-b/(.417+.64*load.time)));
   }
   p.needsUpdate=true;
  }
 };
 ripple.net=mesh;return ripple;
}
export function equipment(k,root){
 const shuttle=featherShell(k.mm.shuttleSilk),racket=graphite(k.mm.shuttleSteel),unit=launcher(k.mm.shuttleSteel);
 const led=new T.Mesh(new T.SphereGeometry(.032,12,8),k.mm.shuttleLED);
 led.position.set(5.689,1.273,.047);
 const blur=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),k.mm.shuttleShadow);
 blur.name='羽球 · 地面投影';blur.position.y=.008;
 root.add(shuttle,racket,unit,led,blur);
 const ripple=movingNet(k,root),sleeve=jersey(root);
 function update(bird,scene,pose,ready,shown,yaw){
  sleeve(pose,yaw);
  racket.position.copy(pose.grip);racket.quaternion.copy(pose.orient);
  shuttle.position.copy(scene?.p||bird.p);shuttle.quaternion.copy(scene?.q||bird.q);
  blur.visible=shuttle.visible=shown;
  const {x,y,z}=shuttle.position;
  const feather=clamp(y,.01,2.1);
  blur.position.set(x,.01,z);
  blur.scale.setScalar(.157+.203*feather);blur.material.opacity=.56/(1+5.3*feather);
  led.material.color.setHex(ready?0xc6ff64:shown?0xffb035:0xfbe7d4);
  ripple(bird.netLoad);
 }
 return {shuttle,racket,update,net:ripple.net};
}
export function materials(k){
 k.mm.shuttleSilk=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.641,metalness:.015,emissive:0xfff8e9,emissiveIntensity:.155});
 k.mm.shuttleSteel=new T.MeshStandardMaterial({vertexColors:true,roughness:.401,metalness:.174});
 k.mm.shuttleTape=new T.MeshStandardMaterial({color:0xfbf4da,roughness:.672,side:T.DoubleSide});
 k.mm.shuttleLED=new T.MeshBasicMaterial({color:0xfbf3eb,toneMapped:false});
 k.mm.shuttleShadow=new T.MeshBasicMaterial({color:0x111e1a,map:k.mm.ao.map,transparent:true,opacity:.36,depthWrite:false});
}
