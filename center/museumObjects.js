// Artwork here is made of new, closed forms. The room follows the white
// plinths and the projection-room arrangement in the opening photographs.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {D} from '../src/base.js';
import {PI,TAU,shift,p3,seedRand,clamp} from './kit.js';
import {interpret} from './museumPrints.js';
import {projector} from './museumProjection.js';
const stone=0xe2e2db,white=0xf7f6ef,iron=0x575956,datum=.009;
function sculpture(index){
 let shape;
 if(index===0){
  // A single continuous ribbon. Two separate rows of points at the join
  // preserve the sign of the normal after a half-turn.
  const xyz=[],indices=[],uv=[],n=112,m=8;
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   const t=TAU*i/n,u=(j/m-.5)*.319,r=.356+u*Math.sin(t*.5);
   xyz.push(r*Math.sin(t),r*Math.cos(t),u*Math.cos(t*.5)+.081*Math.sin(t*3));
   uv.push(i/n,j/m);
   if(i&&j){const a=i*(m+1)+j,b=a-m-1;indices.push(b-1,a-1,a,a,b,b-1);}
  }
  shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute(xyz,3));shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  shape.setIndex(indices);shape.computeVertexNormals();
 }else if(index===1){
  const profile=[];
  for(let i=0;i<=32;i++){
   const y=i/32-.5;
   profile.push(new T.Vector2(.175*Math.cosh(y*2.934),y));
  }
  for(let i=32;i>=0;i--){
   const y=i/32-.5;
   profile.push(new T.Vector2(.175*Math.cosh(y*2.934)-.032,y));
  }
  profile.push(profile[0]);shape=new T.LatheGeometry(profile,52);
  const p=shape.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x);
   const g=1+.098*Math.cos(8*a+y*5.08);
   p.setXYZ(i,x*g,y+.049*Math.cos(4*a-2*y),z*g);
  }
  shape.computeVertexNormals();
 }else if(index===2){
  shape=new T.TorusKnotGeometry(.311,.094,104,13,2,3);shape.rotateX(.811);shape.rotateY(-.312);
 }else{
  const p=[];
  for(let j=0;j<29;j++){
   const y=j/28-.5;
   p.push(new T.Vector2((.244+.156*Math.cos(y*10+1.1))*Math.pow(Math.sin(PI*j/28),.223),y));
  }
  shape=new T.LatheGeometry(p,index===3?22:56);
  const q=shape.attributes.position;
  for(let i=0;i<q.count;i++){
   const x=q.getX(i),y=q.getY(i),z=q.getZ(i),a=Math.atan2(z,x),r=1+.29*Math.sin(3*a+5.88*y);
   q.setXYZ(i,x*r+.171*Math.cos(y*4.12),y,z*r*.864+.149*Math.sin(y*7));
  }
  shape.computeVertexNormals();
 }
 shape.computeBoundingBox();
 const bounds=shape.boundingBox,size=bounds.getSize(new T.Vector3()),c=bounds.getCenter(new T.Vector3());
 shape.translate(-c.x,-bounds.min.y,-c.z);shape.scale(1/size.x,1/size.y,1/size.z);
 return shape;
}
export function sculptures(k,b,print,upper,G){
 for(let i=0;i<5;i++)if(!k.geos['exhibit'+i])k.geos['exhibit'+i]=sculpture(i);
 function base(p,w,h,d){
  k.box(p,b+h*.5+.012,w,h-.024,d,white,'museumWall');
  k.box(p,b+.028,w-.036,.041,d-.036,0x8f8e87,'museumMetal');
  k.solidBox(p,b+h/2,w,h,d);k.shadow(p,b+.01,w+.595,d+.595);
 }
 function turn(p,y,w,h,d,c,id,a=.443,active=true){
  const axis=new T.Group();axis.position.set(p[0],y,p[1]);k.getZone().add(axis);
  k.cyl(p,y+.008,Math.max(w,d)*.364,.018,0x9b9c93,'museumMetal',false,false,'disc');
  const draw=()=>{
   k.cyl(p,y+.024,Math.max(w,d)*.303,.015,0xc3beb3,'museumMetal',false,false,'disc');
   if(id!==1){
    const geo=k.geos['exhibit'+id].attributes.position;let m=0;
    for(let i=1;i<geo.count;i++)if(geo.getY(i)<geo.getY(m))m=i;
    const foot=shift(p,a,w*geo.getX(m),d*geo.getZ(m));
    k.rod(p3(p,y+.023),p3(foot,y+.051),.012,0x746d5a,'museumMetal');
   }
   k.primitive('exhibit'+id,p,y+.033,w,h,d,c,'museumArt',a,true);
  };
  if(!active){draw();return}
  G.casters.push({target:!upper?0:p[0]<-269?1:2,axis,pos:[p[0],y+.033,p[1]],scale:[w,h,d],a,geo:k.geos['exhibit'+id]});
  const phase=k.bind(axis,draw);let omega=0;
  const item={axis,get omega(){return omega}};
  (G.turntables??=[]).push(item);
  k.action(p,y+.39*h,()=>omega>.566?'停下转台':'转动展台上的雕塑',()=>{
   omega=omega>.566?.15:2.82;
   return omega>.566?'转台会慢慢停下，留意曲面上的反光。':'转台减速';
  },1.86);
  k.updaters.push((dt)=>{
   if(omega<.004)return;
   const coef=omega>.58?.423:1.738;
   const damp=Math.exp(-Math.min(dt,.123)*coef);
   axis.rotation.y+=omega*(1-damp)/coef;omega*=damp;phase.dirty=true;
  });
 }
 // The small form at the end of the entry corridor is at the side of the lift.
 const end=[-274.423,21.987];
 base(end,.446,1.162,.466);
 turn(end,b+1.162,.378,.622,.357,0xe8e2d6,upper?1:3,.77,false);
 print('note'+(upper?13:15),[-274.43,22.224],b+.865,.296,.057);
 interpret(k,upper?13:15,[-274.43,22.232],b+.871,1.252);
 if(upper){
  const left=[-272.46,31.979],right=[-265.491,25.319];
  base(left,.538,1.127,.538);base(right,.533,1.083,.546);
  turn(left,b+1.127,.558,.819,.422,0xe7e8e4,2,.312);
  turn(right,b+1.083,.484,.974,.423,0xe9e7de,4,2.031);
  for(const [p,id]of [[left,14],[right,15]]){
   print('note'+id,p,b+.839,.308,.057,0,.276);
  }
 }else{
  const origin=[-268.97,28.118];base(origin,2.54,.381,2.54);
  const rng=seedRand(86);
  for(let j=0;j<83;j++){
   const p=[origin[0]+(rng()-.5)*2.454,origin[1]+(rng()-.5)*2.446];
   const w=.008+rng()*.021;
   k.primitive('globe',p,b+.382,w,.009,w*.73,0x9d9b91,'museumStone',rng()*PI);
  }
  const group=[[-.714,.673,.383,.637,.314,0xbc9675,0],[.692,.747,.368,.583,.378,0x768a84,1],[.073,.097,.474,.828,.398,0xdbceaa,2],[-.625,-.717,.321,.609,.346,0xc8bea5,3],[.835,-.688,.342,.575,.333,0xa29f90,4]];
  for(const [j,[x,z,w,h,d,c,id]]of group.entries()){
   const p=[origin[0]+x,origin[1]+z];
   turn(p,b+.381,w,h,d,c,id,id*1.166,j!==2);
   k.solidBox(p,b+.371+h*.5,w*.78,h,d*.78);
  }
  for(let i=0;i<4;i++){
   const a=i*PI*.5,q=shift(origin,a,0,1.284);
   print('note'+(i+12),q,b+.189,.388,.071,a);
  }
 }
}
function chairs(k,b,G){
 const rng=seedRand(66),frames=[],bead=0x899093;
 k.geos.museumCushion=new RoundedBoxGeometry(.471,.057,.449,2,.023);
 k.geos.museumBack=new RoundedBoxGeometry(.428,.398,.034,2,.016);
 k.geos.museumTablet=new RoundedBoxGeometry(.306,.022,.253,2,.01);
 function single(p,a,i,j){
  const P=(x,z)=>shift(p,a,x,z),base=b+datum;
  const part=(type,y,x,z,c,m,rot=a)=>k.primitive(type,P(x,z),base+y,1,1,1,c,m,rot);
  const hue=[0x767e81,0x777e7f,0x676f74,0x778080][Math.floor(rng()*4)];
  part('museumCushion',.427,0,0,hue,'museumMetal');
  const slant=new T.Quaternion().setFromEuler(new T.Euler(.156,a,0,'YXZ'));
  part('museumBack',.692,0,.246,0x969d9f,'museumMetal',slant);
  k.box(P(0,.284),base+.838,.075,.032,.004,0xe4e5e6,'museumWall',slant);
  k.box(P(.013,.286),base+.836,.03,.006,.006,0x6d7277,'museumMetal',slant);
  for(const side of [-1,1]){
   for(const sign of [-1,1]){
    const p0=P(.188*side,.213*sign),p1=P(.194*side,.139*sign);
    k.rod(p3(p0,base+.037),p3(p1,base+.418),.013,bead,'museumMetal');
    k.cyl(p0,base+.025,.018,.039,iron,'museumMetal',false,false,'tube');
   }
   k.rod(p3(P(side*.195,.196),base+.316),p3(P(side*.191,.249),base+.7),.014,bead,'museumMetal');
  }
  k.rod(p3(P(.236,-.048),base+.339),p3(P(.236,-.131),base+.683),.014,iron,'museumMetal');
  k.rod(p3(P(.235,-.131),base+.682),p3(P(.234,-.406),base+.682),.018,iron,'museumMetal');
  k.rod(p3(P(.192,-.119),base+.384),p3(P(.237,-.046),base+.343),.014,iron,'museumMetal');
  k.shadow(p,base,1.01,1.028,a);k.solidBox(P(0,.038),b+.358,.419,.695,.397,a);
  k.seat(p,base,-a,'在文博中心 212 就座',.456);
  const seat=k.seating.at(-1);
  const parent=new T.Group(),axis=new T.Group();
  const hinge=P(.238,-.266);
  parent.position.fromArray(p3(hinge,base+.7));parent.rotation.y=a;k.getZone().add(parent);parent.add(axis);
  const binding=k.bind(axis,()=>part('museumTablet',.697,.089,-.265,0xe9e9e3,'museumWall'));
  const home=(i+j)%3===0?1.52:0;
  if(home>0){axis.rotation.z=home;binding.dirty=true;}
  frames.push({seat,axis,binding,home,i,j,v:0});
 }
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const x=-268.97+(i-2.5)*.764+(i<3?-.421:.421);
  single([x+(rng()-.5)*.026,25.38+1.227*j+(rng()-.5)*.039],(rng()-.5)*.076,i,j);
 }
 G.chairs=frames;
 k.updaters.push((dt,t,camera)=>{
  if(!k.zones.museum.visible)return;
  for(const o of frames){
   const {axis,binding,seat,home}=o;
   const target=D.player?.seat===seat?0:home;
   const x=axis.rotation.z;
   if(Math.abs(x-target)<.0003&&Math.abs(o.v)<.0003)continue;
   const d=Math.min(dt,.08),f=target-x,v=(o.v+f*81*d)/(1+17.82*d+81*d*d);
   o.v=v;axis.rotation.z=x+v*d;binding.dirty=true;
  }
 });
}
export function lecture(k,b,print,G){
 const p=[-272.528,22.79],base=b+datum;
 // Low aluminium lectern with slightly sloping work surface, switches and gooseneck.
 k.box(p,base+.038,.657,.076,.571,0xa2aaad,'museumMetal');
 k.box(p,base+.493,.493,.881,.375,0xbbc0c0,'museumMetal');
 k.box(p,base+.977,.956,.146,.578,0xb0b5b8,'museumMetal');
 k.box([p[0],p[1]+.289],base+.982,.536,.038,.016,0x58676b,'museumMetal');
 for(const s of [-1,1])k.box([p[0]+s*.227,p[1]+.194],base+.51,.014,.77,.019,0x989e9f,'museumMetal');
 k.box(p,base+1.064,.947,.04,.552,0xd0d5d4,'museumMetal');
 k.solidBox(p,base+.537,.747,1.071,.496);k.shadow(p,base,1.058,1.074);
 print('floor1',[p[0],p[1]+.191],base+.716,.378,.076);
 const q=(x,y,z)=>[p[0]+x,base+y,p[1]+z];
 k.rod(q(-.361,1.085,.042),q(-.361,1.327,.092),.008,iron);
 k.rod(q(-.361,1.327,.092),q(-.222,1.399,-.069),.009,iron);
 k.rod(q(-.222,1.399,-.069),q(-.189,1.413,-.106),.017,0x232427);
 const strip=[-269.032,21.485];
 k.box(strip,b+3.565,7.224,.141,.164,white,'museumWall');
 for(let side of [-1,1]){
  const z=24.281,x=-268.97+4.831*side;
  k.box([x,z],b+2.973,.215,.532,.276,0x242428,'museumMetal');
  k.box([x,z+.141],b+2.972,.182,.479,.016,0x373839,'museumMetal');
  for(let j=0;j<12;j++)k.box([x,z+.15],b+2.793+.034*j,.158,.009,.017,0x282828,'museumMetal');
 }
 chairs(k,b,G);projector(k,p,base,G);
}

