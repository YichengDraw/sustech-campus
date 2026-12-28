import {D,T,PI,TAU,rng,clamp,addBox,H} from './base.js';
import {Soup} from './geom.js';

function plants(){
 const material=new T.MeshStandardMaterial({name:'九华苑 · 绿篱、芒草与羽穗',roughness:.83,metalness:0,side:T.DoubleSide,vertexColors:true,emissive:0x223617,emissiveIntensity:.118});
 const leaf=new Soup(),inner=new Soup();
 function stem(A,B,C,D1,c0,c1){
  const i=leaf.c.length;
  leaf.quad(A,B,C,D1,c0);
  if(c1){
   const c=new T.Color(c1);
   for(let k=i+6;k<i+12;k+=3){leaf.c[k]=c.r;leaf.c[k+1]=c.g;leaf.c[k+2]=c.b}
  }
 }
 function blade(pt,u,v,h,phi,d,h1,c,w,tilt=.3){
  const x=Math.cos(phi),z=Math.sin(phi),t=d*.45,top=h+h1*.51+tilt*d;
  let a=pt(u,v,h),b=pt(u+t*x-w*z,v+t*z+w*x,top),
      c1=pt(u+x*d,v+z*d,h+h1),d1=pt(u+t*x+w*z,v+t*z-w*x,top-.009);
  stem(a,b,c1,d1,c)
 }
 return {leaf,inner,blade,stem,finish(b,detail){
  if(leaf.i.length)detail.group.add(leaf.toMesh(material,false));
  if(inner.i.length)b.group.add(inner.toMesh(material,true))
 }}
}

// Inner ashlar planters tie into the parapet rather than sitting on the slope.
export function flowerWalls(K,scale){
 const {b,detail,a,pt,crown,R}=K;
 const r=rng(119837),L=plants();
 for(const s of [-1,1]){
  const right=s<0,first=right?5.083:4.811,last=13.719,count=13;
  const mid=t=>s*(3.011+(right?.59:.019)*clamp((12.082-t)/5.271,0,1));
  const half=t=>.294+(right?-.017:.046)*clamp((10.463-t)/2.52,0,1);
  const face=t=>crown(t)+scale(t)+.042;
  const head=t=>face(t)+.256+.028*Math.sin(3.38*t)+.016*Math.sin(13.3*t);
  const lo=t=>.127+face(t);
  // Cement block coursing and a shallow cap with a drip groove.
  for(let j=0;j<count;j++){
   let t=first+(last-first)*j/count,T0=first+(last-first)*(j+1)/count;
   let u=mid(t),v=mid(T0),h=face(t),H1=face(T0),c=.5*(u+v),M=.5*(t+T0),w=half(t)+half(T0);
   let short=(t>=9.82);
   if(!short){
    b.beam('white',pt(u,t,h-.368),pt(v,T0,H1-.368),.582,w-.053,[0x97999b,0xa7a9a9,0x9fa0a2][j%3]);
    b.beam('white',pt(u,t,h-.669),pt(v,T0,H1-.669),.091,w-.074,0x8c9090);
    addBox(...pt(c,M,(h+H1)/2-.19),w,.884,Math.hypot(v-u,T0-t)+.014,a+Math.atan2(v-u,T0-t))
   }
   b.beam('white',pt(u,t,h-.103),pt(v,T0,H1-.103),.027,w-.029,0x686d6f);
   b.beam('white',pt(u,t+.003,h-.047),pt(v,T0-.003,H1-.047),.092,w,[0xb4b6b6,0xbabcbb,0xb4b6b7][j%3]);
   b.beam('tint',pt(u,t+.075,h+.007),pt(v,T0-.038,H1+.007),.031,w-.152,0x414236);
   if(j>0&&j<8)for(let d of [-1,1])detail.box('white',...pt(u+d*(half(t)-.026),t,h-.341),.008,.445,.008,a,0x878784,false,false)
  }
  let u0=mid(first),h0=face(first);
  b.box('white',...pt(u0,first-.011,h0-.32),2*half(first)-.054,.429,.024,a,right?0x696e72:0x9b9ea0);
  b.box('white',...pt(u0,first-.01,h0-.527),2*half(first)-.054,.064,.024,a,right?0x51565b:0x818487);
  detail.contact(...pt(u0,first+.051,h0-.566),1.345,1.151,a);
  // Each plant has an irregular crown and a dark woody heart.
  const hedge=[0x325224,0x436329,0x3b5b26,0x2f5324,0x52722e];
  let P;
  for(let j=0;j<82;j++){
   let t=first+.12+(last-first-.24)*j/81,u=mid(t),top=head(t),h=face(t);
   let arr=[];
   for(let q=0;q<=8;q++){
    let ang=PI*q/8,n=(r()-.5)*.064;
    arr.push(pt(u+(.197+n)*Math.cos(ang),t,lo(t)+Math.sin(ang)*(top-lo(t)+n)))
   }
   arr.push(pt(u-.17,t,h-.009),pt(u+.17,t,h-.009),arr[0]);
   if(P)for(let q=0;q<arr.length-1;q++)L.inner.quad(P[q],arr[q],arr[q+1],P[q+1],hedge[r()*hedge.length|0]);
   else for(let q=1;q<arr.length-1;q++)L.inner.tri(arr[0],arr[q],arr[q+1],0x284521);
   P=arr;
   for(let k=0;k<71;k++){
    const ang=(r()-.5)*PI,x=u+Math.sin(ang)*(.186+r()*.047),z=t+(r()-.5)*.149;
    const y=lo(t)+(top-lo(t))*(.75+.52*r())*Math.cos(ang)-.028+.071*r();
    const hue=[0x4c6d26,0x5b842e,0x486728,0x739248,0x405c2f,0x537830][r()*6|0];
    const phi=(ang<0?PI:0)+(r()-.5)*PI*1.168,d=.029+r()*.047;
    L.blade(pt,x,z,y,phi,d,-.016+r()*.061,hue,.011+r()*.012,.107)
   }
  }
  for(let j=0;j<173;j++){
   let ang=r()*TAU,t=first+.14+r()*.115;
   L.blade(pt,mid(t)+(r()-.5)*.326,t-.00,face(t)+.018+.094*r(),ang,.042+r()*.081,r()*.068,hedge[r()*hedge.length|0],.018,.28)
  }
  // Bank planting at the overhung edge of the garage.
  if(right)for(let j=0;j<17;j++){
   let t=24.454+r()*.568,u=-2.285-r()*.703,h=crown(t)+.024;
   for(let k=0;k<22;k++){
    let ang=PI*.32+r()*TAU,d=.23+r()*.562;
    L.blade(pt,u,t,h+.115*r(),ang,d,.131+r()*.39,hedge[r()*hedge.length|0],.048,.48)
   }
  }
 }
 L.finish(b,detail)
}

// The flowering grass stands on the outside bank, clear of the path,
// the flooded part of the inlet and all of the pre-existing avenue trees.
export function reedBank({b,detail,pt,a,R}){
 const L=plants(),r=rng(32824);
 const straw=[0x727a41,0x899052,0x9b9e5e,0x818d52,0x718036,0xada96d,0x7a834e,0x526038],tip=[0xa3aa6c,0xbdb67a,0xd8c690,0x93914d,0x9d9e55,0xb7ad6a];
 const pale=[0xcec69b,0xd2c698,0xd3ce9a,0xb9b584,0xa8a061,0xd3ce91];
 function ribbon(x,z,y,h,phi,w,reach,fall,sweep,c,d){
  let M=6,dx=Math.cos(phi),dz=Math.sin(phi),A,B;
  for(let k=0;k<=M;k++){
   let t=k/M,s=reach*(.28*t+.72*t*t),u=x+dx*s-dz*sweep*t,v=z+dz*s+dx*sweep*t;
   const border=-5.993-.627*clamp((10.55-v)/5.033,0,1);
   u=Math.min(u,border+(h>1.29?.174:0));
   let H1=y+h*t-fall*t*t;
   let l=w*(.4+.72*Math.sin(t*PI))*(k===M?.08:1);
   let Q=pt(u+l*dz,v-l*dx,H1),P=pt(u-l*dz,v+l*dx,H1);
   if(k>0)L.stem(A,B,P,Q,k===1?0x535e2e:k>3?d:c,k>2?d:c);
   A=Q;B=P
  }
 }
 for(let i=0;i<119;i++){
  let u=-6.754-r()*2.681,t=6.053+r()*4.204;
  let [x,z]=R(u,t),className=D.surface(x,z,1);
  if(className==='void'||className==='pave')continue;
  let h=H(x,z)-.064;
  let size=(.756+r()*.461)*(1-.13*clamp((t-8)*.7,0,1));
  for(let j=0;j<14;j++){
   let phi=TAU*r(),a=.57+.9*r(),b=.25+r()*.85;
   ribbon(u+(r()-.5)*.244,t+(r()-.5)*.235,h,size*(a+.36),phi,.01+r()*.021,.25+b*.614,.127+b*b*.486,-.057+r()*.417,straw[r()*8|0],tip[r()*6|0])
  }
  for(let j=0;j<2;j++){
   let phi=r()*TAU,dir=Math.cos(phi),z0=Math.sin(phi),H1=h+size*(1.024+.47*r()),d=.101+r()*.376;
   let w=dir*d+.106,v=d*z0,B=pt(u+w,t+v,H1);
   detail.rod('white',pt(u,t,h),B,.0047,0x979653,4,.66,false);
   let uu=u+w,vv=t+v;
   let spikeH=.213+r()*.274,dx=.151+.104*dir,dz=z0*.146;
   let prev=B;
   for(let b=1;b<=5;b++){
    let p=b/5,x=uu+p*dx,z=vv+p*dz,y=H1+spikeH*(p-.32*p*p);
    let cur=pt(x,z,y);
    detail.rod('white',prev,cur,.0056,0xb4ad7a,4,.76,false);
    prev=cur;
    for(let k=0;k<4;k++){
     let phi=r()*TAU,reach=(.013+r()*.052)*(1.09-p*.794);
     L.blade(pt,x,z,y,phi,reach,.037+r()*.07,pale[r()*6|0],.008*r()+.003,.13)
    }
   }
  }
 }
 L.finish(b,detail)
}

// The planting trough is above the garage mouth. Short upright stems make
// a porous screen. Fronds on the right turn down over the stone coping.
export function roofGarden({pt,a,b,detail,R},G){
 const L=plants(),r=rng(72981),bush=[0x537131,0x426328,0x345527,0x63873b,0x345b2b,0x5a7936,0x517035],palm=[0x406032,0x527545,0x466737,0x36582d,0x557045];
 b.box('white',...pt(0,G+.357,36.395),5.713,.276,.516,a,0x7c8079,true);
 b.box('tint',...pt(0,G+.371,36.54),5.421,.038,.326,a,0x444139);
 // Slender posts above the low parapet.
 for(let j=0;j<6;j++)detail.box('tint',...pt(-2.87+j*1.148,G+.158,37.013),.054,1.036,.061,a,0x959d9a);
 b.box('tint',...pt(0,G+.158,37.511),5.788,.046,.063,a,0x929996);
 for(let j=0;j<61;j++){
   let u=-2.674+j*.088,v=G+.365+.05*(r()-.5),H0=36.45,h=.44+r()*.537,h2=clamp(h-.032,.53,.95);
   detail.rod('tint',pt(u,v,H0),pt(u+.046,v,H0+h),.012,0x544f40,5,.52,false);
   for(let i=0;i<22;i++){
    let z=H0+.08+h2*r();
    L.blade(pt,u,v,z,r()*TAU,.099+r()*.144,.023+r()*.143,bush[r()*7|0],.014+r()*.029,.31)
   }
 }
 // A clump of pinnate foliage hides the corner of the planter.
 for(let j=0;j<4;j++){
   const u=-2.516+r()*.636,v=G+.159+r()*.217;
   for(let k=0;k<20;k++){
    const phi=TAU*r(),du=Math.cos(phi),dv=Math.sin(phi),len=.732+r()*.629,rise=.514+r()*.829;
    const branch=t=>[u+du*t*len,v+dv*t*len,36.531+t*rise-t*t*(rise*.71+.186)];
    let p=pt(...branch(0));
    for(let n=1;n<=8;n++){
     const t=n/8,[x,z,H1]=branch(t),q=pt(x,z,H1);
     detail.rod('tint',p,q,.007,0x525738,4,.61,false);p=q;
     for(let side of [-1,1])L.blade(pt,x,z,H1,phi+side*.931,.076+.242*Math.sin(Math.PI*t),-.024-r()*.223,palm[r()*5|0],.038,.39)
    }
   }
 }
 // Low shrubs are restricted to the grassy lip of the far bank. The
 // neighbouring foliage and house beds are registered by floraGates.js.
 for(let j=0;j<13;j++){
  let u=-6.868-j*.748,t=31.613+j*.974;
  let q=R(u,t);
  if(D.surface(...q,1)!=='grass')continue;
  let h=H(...q)-.114,size=1.06+r()*1.36;
  const canopy=[0x2d4627,0x344929,0x263e21,0x47603b,0x455832];
  for(let k=0;k<17;k++){
   const phi=TAU*r(),lift=r(),f=(1-.65*lift)*.971*r(),x=u+Math.cos(phi)*f,z=t+Math.sin(phi)*f;
   let rad=.345+.262*r(),center=h+lift*size+.108;
   b.oval('white',...pt(x,z,center),rad,rad*1.282,rad*(1+r()*.359),a,canopy[r()*5|0],7,false);
   for(let i=0;i<39;i++){
    let ang=TAU*r(),ey=r()*.925,d=rad*Math.cos(ey);
    L.blade(pt,x+d*Math.cos(ang),z+d*Math.sin(ang),center+.91*ey*rad,ang,.075+.162*r(),-.097+.201*r(),bush[r()*7|0],.048+r()*.066,.22)
   }
  }
 }
 L.finish(b,detail)
}
