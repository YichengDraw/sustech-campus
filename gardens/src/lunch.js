import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,TAU,seedRand} from '../../center/kit.js';

// The three lunch sets share their mesh between counters. Keep the rigid
// underside flat, and model each pressed well with a separate rolled edge.
export function lunchware(k,style){
 const id='lunch'+style;
 if(k.geos[id])return k.geos[id];
 const rand=seedRand(1919+style),num=(a,b)=>a+rand()*(b-a),pick=palette=>palette[Math.floor(rand()*palette.length)];
 const xyz=[],rgb=[],tri=[],point=new T.Vector3(),rot=new T.Euler(),ink=new T.Color();
 function add(g,x,y,z,rx,ry,rz,paint,shade=1){
  const start=xyz.length/3,p=g.attributes.position,idx=g.index;
  rot.set(rx,ry,rz,'YXZ');
  for(let i=0;i<p.count;i++){
   point.fromBufferAttribute(p,i);
   const c=typeof paint==='function'?paint(point):paint;
   const value=shade*Math.min(1.23,Math.max(.46,.917+point.y*20));
   point.applyEuler(rot);
   xyz.push(x+point.x,y+point.y,z+point.z);
   ink.set(c).multiplyScalar(value);rgb.push(ink.r,ink.g,ink.b);
  }
  if(idx)for(let i=0;i<idx.count;i++)tri.push(start+idx.getX(i));
  else for(let i=0;i<p.count;i++)tri.push(start+i);
 }
 function slab(x,y,z,w,h,d,r,c,a=0){
  const g=new RoundedBoxGeometry(w,h,d,1,r);
  add(g,x,y,z,0,a,0,c);g.dispose();
 }
 function lip(x,z,w,d,r,profile){
  const first=xyz.length/3,N=24;
  for(let j=0;j<profile.length;j++){
   const [extra,h,c]=profile[j];
   for(let i=0;i<N;i++){
    const corner=Math.floor(i/6),a=(corner+(i%6)/5)*PI/2;
    const u=Math.cos(a),v=Math.sin(a);
    xyz.push(x+((corner===0||corner===3)?1:-1)*(w*.5-r)+u*(r+extra),h,z+(corner<2?1:-1)*(d*.5-r)+v*(r+extra));
    ink.set(c).multiplyScalar(.793+.236*Math.abs(.892*v-.494*u));rgb.push(ink.r,ink.g,ink.b);
    if(j>0){
     const a0=first+(j-1)*N+i,b=first+(j-1)*N+(i+1)%N;
     tri.push(a0,b,a0+N,b,b+N,a0+N);
    }
   }
  }
 }
 const base=0xadb4b1;
 slab(0,-.017,0,.388,.021,.281,.01,base);
 lip(0,0,.383,.28,.014,[[-.012,-.005,0x68777c],[-.006,.001,0xb3bcbb],[-.003,.008,0xe5e8e7],[.001,.009,0xffffff],[.004,.007,0xb3bebb],[.004,-.013,0x94a29f],[.001,-.022,0x677471]]);
 const wells=[[-.096,-.06,.141,.113],[.056,-.06,.141,.113],[-.096,.063,.141,.116],[.056,.063,.141,.116]];
 for(const [x,z,w,d] of wells){
  slab(x,-.005,z,w,.009,d,.004,0x818f92);
  lip(x,z,w,d,.019,[[-.014,0,0x465150],[-.007,.003,0x758c91],[-.002,.011,0xc8d3d2],[.001,.012,0xf6f8f5],[.003,.01,0xbec8c9],[.005,-.002,0x7e8886]]);
 }
 lip(.153,0,.031,.241,.013,[[-.004,-.006,0x676d68],[-.001,.002,0xa3b0b0],[.001,.008,0xd0d9d9],[.003,.007,0x899699]]);
 // Light bamboo shafts with narrow, lacquered ends.
 for(let a of [0,1]){
  const stick=new T.CylinderGeometry(.00209,.00356,.225,8);
  add(stick,.147+a*.011,.005,-.001,-PI/2,.009,0,v=>v.y<-.076?0x783d21:0xb57b47);
  stick.dispose();
  for(let i=0;i<3;i++){
   const band=new T.CylinderGeometry(.00363,.00368,.002,8);
   add(band,.148+a*.011,.005,.083+i*.005,-PI/2,.009,0,i===1?0xe5af6d:0x422d24);band.dispose();
  }
 }
 const nugget=new T.IcosahedronGeometry(1,0),grain=new T.IcosahedronGeometry(1,0),soft=new T.IcosahedronGeometry(1,1);
 const ball=(x,y,z,rx,ry,rz,c,base=nugget,s=1,a=rand()*TAU,tilt=0)=>{
  const g=base.clone().scale(rx,ry,rz);
  add(g,x,y,z,tilt,a,0,c,s);g.dispose();
 };
 const riceY=.005,white=[0xfff2d3,0xffefd0,0xfff6dc,0xede0c3,0xfaf0d9];
 ball(.056,riceY,.063,.058,.031,.049,0xede2cd,new T.SphereGeometry(1,20,9,0,TAU,0,PI*.5));
 for(let i=0;i<166;i++){
  const a=num(0,TAU),r=Math.sqrt(rand())*.969;
  const y=riceY+.031*Math.sqrt(1-r*r)+num(-.002,.003);
  ball(.056+.055*r*Math.cos(a),y,.063+.048*r*Math.sin(a),.00257,.00265,num(.0036,.0061),pick(white),grain,num(.828,1.075),a+num(-1.4,1.4),num(-.67,.62));
 }
 const palette=[
  [0x2f5827,0x649032,0x40791e,0x789720,0x879a34],
  [0x932f0e,0xac542d,0x793019,0x68361c,0xac4d22],
  [0xcd3215,0xe04f24,0xbc260f,0xf27523,0xeda737,0xffda64],
  [0xb86518,0xd39538,0xefe179,0xe8b752,0xe1b863],
  [0x9f4023,0x843311,0x98532a,0xb24b21,0xcc7048]
 ];
 const orders=[[0,1,2],[2,3,0],[4,3,0]];
 for(const [n,dish]of orders[style].entries()){
  const [x,z]=wells[n],c=palette[dish];
  slab(x,.003,z,.114,.005,.083,.002,c[0]);
  for(let i=0;i<37;i++){
   const a=i*2.39996,r=Math.sqrt((i+1)/37);
   const xx=x+.049*r*Math.cos(a),zz=z+.034*r*Math.sin(a),y=.012+(1-r)*.015+num(-.002,.005);
   ball(xx,y,zz,num(.008,.016),num(.005,.012),num(.009,.017),pick(c),nugget,num(.642,1.065));
  }
  if(dish===4){
   // Thin roast slices, fat and skin.
   for(let j=0;j<5;j++){
    const p=x-.036+j*.018;
    slab(p,.028,z,.023,.013,.063,.006,0x873115,-.14);
    slab(p,.035,z,.019,.007,.056,.003,0xcb7449,-.145);
    slab(p+.001,.039,z-.017,.019,.004,.006,.002,0xefd194,-.145);
   }
  }else if(dish===0){
   for(let i=0;i<18;i++){
    const a=i*2.39996,r=Math.sqrt((i+1)/18),xx=x+.047*r*Math.cos(a),zz=z+.031*r*Math.sin(a),y=.024+(.87-r)*.009;
    ball(xx,y-.004,zz,.003,.003,.022,i%2?0x9ea75a:0x638834,nugget,1,a+.5,.148);
    ball(xx,y,zz,.009,.0034,.017,pick(c),soft,1.147,a+.41,num(-.44,.31));
   }
  }else{
   for(let j=0;j<12;j++){
    const a=2.39996*j,r=Math.sqrt((j+1)/12),yy=.023+(.921-r)*.008;
    ball(x+.048*r*Math.cos(a),yy,z+.03*r*Math.sin(a),.008,.008,.021,pick(c),soft,num(.91,1.24),a+.62,num(-.32,.211));
   }
  }
  for(let j=0;j<14;j++){
   const t=2.4*j,r=Math.sqrt((j+1)/14);
   const top=dish===4?.039:.031+(1-r)*.007;
   ball(x+.043*r*Math.cos(t),top,z+.03*r*Math.sin(t),.0031,.0027,.0047,pick(dish===0?[0xa1220b,0xfce9c9,0xb5b55b]:[0x4d8026,0x729327,0x9eaf42,0xb22004]),grain,1.07);
  }
 }
 for(const g of [nugget,grain,soft])g.dispose();
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geometry.setIndex(tri);
 geometry.computeVertexNormals();geometry.computeBoundingSphere();
 return k.geos[id]=geometry;
}
