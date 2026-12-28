import {T,D,PI,TAU,standard,addBox,lightDot,rng,signal as U} from '../../src/base.js';
import {Batch,Soup,place} from '../../src/geom.js';
import logo from './logo.json';
import outlines from '../../src/letters.json';
import {az,plinth as center,floorPt} from './axis.js';
import {local} from '../../src/streets.js';

// Chamfered shaft, inward transition, neck and two-step cap. Heights are
// proportional to the 2023 opening photo, with a nominal total of 7.18 m.
const profile=[
 [-.10,1.294,.37],[.21,1.294,.37],[1.004,1.294,.37],[1.203,1.151,.33],
 [2.093,1.151,.33],[2.981,1.151,.33],[3.869,1.151,.33],[4.757,1.151,.33],
 [5.157,1.014,.288],[5.753,1.014,.288],[6.449,1.014,.288],[6.843,1.253,.373],
 [7.081,1.253,.373],[7.146,1.284,.39],[7.18,1.284,.39]
];
const P=(half,c)=>[[-half+c,half],[half-c,half],[half,half-c],[half,-half+c],[half-c,-half],[-half+c,-half],[-half,-half+c],[-half,half-c]];
const nameParts=[[3],[6,0],[4],[5],[2,7],[1]];
// Soft limestone with a pair of recessed asymmetric wall washers. The
// illumination belongs to the shaft, so it survives the street-light LOD.
export function limestone(mat,lit=false){
 mat.color.setRGB(.889,.871,.818);
 mat.customProgramCacheKey=()=>lit?'gateShaftWash2':'gateLimestone2';
 mat.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 mineral=texture2D(map,vMapUv).rgb;
   float grain=clamp((mineral.g-.251)*.314,-.069,.069);
   diffuseColor.rgb *= .976+grain;`);
  if(!lit)return;
  s.uniforms.gateNight=U.night;
  s.vertexShader='varying vec3 facadePoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n facadePoint=position;');
  s.fragmentShader='uniform float gateNight; varying vec3 facadePoint;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec2 localFace=mat2(.63577382,.7718754,-.7718754,.63577382)*(facadePoint.xz-vec2(158.36590,346.26782));
   float front=smoothstep(-.6,1.17,localFace.y);
   float off=abs(abs(localFace.x)-8.11);
   float elev=facadePoint.y-22.15;
   float coverage=exp(-.038*pow(abs(elev-2.44),2.));
   float wash=.85*exp(-.7*off*off)+.15*exp(-5.*abs(off-.446));
   totalEmissiveRadiance += gateNight*vec3(1.,.704,.412)*(.015+.496*front*coverage*wash);`)
 };
 return mat
}
function stone(){
 let mat=standard('主校门 · 浅米岗石',0xffffff,.67,.018,{vertexColors:true,map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.093,.093),side:T.DoubleSide});
 return limestone(mat,true)
}
function raised(group,segments,position,width,height,m,depth=.046){
 const all=segments.flat(2),x0=Math.min(...all.map(p=>p[0])),x1=Math.max(...all.map(p=>p[0])),y0=Math.min(...all.map(p=>p[1])),y1=Math.max(...all.map(p=>p[1]));
 const path=(pts,p)=>{
  for(let i=0;i<pts.length;i++){
   const [x,y]=pts[i],u=(x-.5*(x0+x1))*width/(x1-x0),v=(y-.5*(y0+y1))*height/(y1-y0);
   if(i)p.lineTo(u,v);else p.moveTo(u,v)
  }
  p.closePath();return p
 };
 const shapes=segments.map(([r,...holes])=>{
  let s=path(r,new T.Shape());s.holes=holes.map(q=>path(q,new T.Path()));return s
 });
 let geometry=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:false,steps:1,curveSegments:1});
 let letters=new T.Mesh(geometry,m);letters.castShadow=letters.receiveShadow=true;letters.name='主校门 · '+m.name;
 group.add(place(letters,az,...position))
}
function pier(b,side){
 const x=center*side,[X,Y,Z]=floorPt(x,0,.012),L=local(az,X,Z,Y);
 const face=new Soup(),joints=new Soup(),seed=rng(side*91724);
 const rim=(y,w,c)=>P(w,c).map(([u,v])=>L(u,v,y));
 const along=(r,s,i,t)=>r[i].map((a,k)=>a+(s[i][k]-a)*t);
 const mix=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t);
 // Radial bevel between panels with stagger-free 5 mm recessed joints.
 for(let j=1;j<profile.length;j++){
  const [h1,w1,c1]=profile[j-1],[h2,w2,c2]=profile[j],dh=h2-h1;
  const A=rim(h1,w1,c1),B=rim(h2,w2,c2);
  const f=Math.min(.23,.0029/dh),s0=(j<3?.97:1);
  const ia=rim(h1,w1-.004,c1),ib=rim(h2,w2-.004,c2);
  for(let i=0;i<8;i++){
   const q=(i+1)%8,m=(i%2===0?2:1),a=along(A,B,i,f),d=along(A,B,i,1-f),c=along(A,B,q,1-f),bb=along(A,B,q,f);
   let l=Math.hypot(a[0]-bb[0],a[2]-bb[2]),gap=.0027/l;
   joints.quad(ia[i],ia[q],ib[q],ib[i],0xe1e0d9);
   for(let ix=0;ix<m;ix++){
    const st=ix/m+gap,ed=(ix+1)/m-gap;
    const tone=new T.Color(0xfffffd).multiplyScalar(s0*(.974+.026*seed()));
    face.quad(mix(a,bb,st),mix(a,bb,ed),mix(d,c,ed),mix(d,c,st),tone,l/(m*2.57),dh/2.57,seed(),seed())
   }
  }
 }
 const cap=rim(...profile.at(-1));
 for(let i=0;i<8;i++)face.tri(cap[i],cap[(i+1)%8],L(0,0,7.185),0xdcd7cc);
 b.group.add(face.toMesh(stone()),joints.toMesh(stone(),false));
 // Keep the four chamfered corners clear of the nearest pedestrian lanes.
 const hull=new T.Shape(P(1.294,.37).map(([u,v])=>new T.Vector2(u,-v)));
 const solid=new T.ExtrudeGeometry(hull,{depth:1.12,bevelEnabled:false,steps:1});
 solid.rotateX(-PI/2);solid.rotateY(az);solid.translate(X,Y-.102,Z);
 D.colliders.push({mesh:new T.Mesh(solid)});
 addBox(...L(0,0,4.06),2.29,6.05,2.29,az);
 b.contact(...L(0,0,.008),4.79,4.79,az);
 let ink=standard('题字 · 深青金属',0x0c2226,.333,.326),fire=standard('火炬 · 橙铜',0xed6c16,.352,.254);
 fire.emissive.setHex(0xff601d);
 D.updates.push((_dt,_t,_cam,n)=>{fire.emissiveIntensity=n*.127});
 if(side===1){
  const size=[[.458,.502],[.416,.43],[.529,.501],[.477,.441],[.475,.424],[.448,.517]];
  for(let [i,parts]of nameParts.entries()){
   let [w,h]=size[i];
   raised(b.group,parts.map(k=>outlines.name.shapes[k]),L(0,1.155,4.314-i*.551),w,h,ink,.062)
  }
 }else{
  raised(b.group,logo.torch.shapes,L(0,1.157,3.704),.572,.815,fire,.071);
  raised(b.group,logo.word.shapes,L(0,1.157,3.108),1.229,.263,ink,.066)
 }
 // In-ground wall washers face the two signs.
 for(let j of [-1,1]){
  let u=j*.398;
  b.disk('steel',...L(u,1.633,.018),.126,.012,0,0xc0bdb5,16,false);
  b.disk('ink',...L(u,1.633,.025),.107,.006,0,0xffffff,16,false);
  b.disk('lamp',...L(u,1.633,.028),.088,.006,0,0xf9d8b7,16,false);
  for(let k=0;k<4;k++)b.disk('darkMetal',...L(u+.116*Math.sin(PI*k/2),1.633+.116*Math.cos(PI*k/2),.024),.004,.007,0,0xffffff,5,false)
 }
 lightDot(...L(0,2.171,1.505),3.29,4.63,0xffcf9e);
 return L
}
function lantern(parent,L){
 // February 2024 visitor photograph. The lamps are removable holiday fittings.
 const [x,y,z]=L(0,2.147,6.989);
 const mount=place(new T.Group(),az,x,y,z);parent.add(mount);
 const wires=new Batch('灯笼 · 悬臂',mount);
 wires.rod('steel',[0,-.05,-1.027],[0,.031,.045],.023);
 wires.rod('steel',[0,-.426,-.986],[0,.016,-.016],.015);
 wires.disk('brass',0,-.144,0,.011,.337);wires.flush();
 const swing=new T.Group();mount.add(swing);swing.position.y=-.31;swing.scale.set(.942,.921,.907);
 const b=new Batch('春节 · 红纱灯笼',swing);
 // An elliptical shade with shallow fluting and brass ribs.
 const fabric=standard('灯笼 · 绢纱',0xb9130c,.72,.015,{side:T.DoubleSide,emissive:0xfd1907,emissiveIntensity:.04});
 const gauze=new Soup();
 const pt=(p,t)=>{
  let r=1.049*Math.sqrt(1-t*t)*(1-.018*Math.pow(Math.cos(p*14),4));
  return [Math.cos(p)*r,-.727+t*.691,Math.sin(p)*r]
 };
 for(let k=0;k<112;k++){
  let p=k*TAU/112,q=(k+1)*TAU/112;
  for(let i=0;i<17;i++){
   let a=i/17*1.906-.953,c=(i+1)/17*1.906-.953;
   gauze.quad(pt(p,a),pt(p,c),pt(q,c),pt(q,a),i<2?0xe7bcaa:0xffffff);
   if(k%4===0)b.rod('tint',pt(p,a),pt(p,c),.009,0xe85319,5,1,false)
  }
 }
 b.group.add(gauze.toMesh(fabric));
 for(let j of [-1,1]){
  b.disk('tint',0,-.727+j*.686,0,.322,.113,0,0xbd731e,28);
  b.disk('tint',0,-.727+j*.734,0,.345,.024,0,0xe3a539,28)
 }
 let strands=new T.Group();swing.add(strands);strands.position.y=-1.452;
 const q=new Batch('金色流苏',strands);
 for(let i=0;i<44;i++){
  const c=Math.cos(TAU*i/44),s=Math.sin(TAU*i/44);
  q.rod('tint',[c*.267,0,s*.267],[c*.29,-.398-.059*Math.cos(i*2.38),s*.29],.0135,i%3?0xffb328:0xe9780a,5,.71,false)
 }
 q.flush();b.flush();
 return (dt,t,cam,night)=>{
  if(!parent.visible)return;
  swing.rotation.z=(Math.sin(t*1.193+x)+.427*Math.cos(.85*t+z))*.034*U.wind.value;
  swing.rotation.x=Math.sin(t*.95+z)*.017*U.wind.value;
  strands.rotation.z=(.16*Math.sin(t*2.48+x)+.06*Math.cos(t*2.91))*U.wind.value;
  fabric.emissiveIntensity=.018+night*.786;
  for(let m of b.group.children)if(m.material?.name==='灯笼 · 绢纱')m.material.emissiveIntensity=fabric.emissiveIntensity
 }
}
export function columns(b){
 const left=pier(b,-1),right=pier(b,1);
 const festive=new T.Group();festive.name='主校门 · 春节灯笼';b.group.add(festive);
 const updates=[lantern(festive,left),lantern(festive,right)];
 festive.visible=false;D.updates.push((dt,t,cam,n)=>{
  if(festive.visible&&b.group.visible)for(const run of updates)run(dt,t,cam,n)
 });
 return festive
}
