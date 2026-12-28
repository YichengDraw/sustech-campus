import {frame,shift,rect,PI,inside,nearest,yaw} from './plan.js';
const zinc=0x737b7b,dark=0x3b4444,caution=0xffb024,pumpkin=0xeb782c,brick=0xb3392b,blue=0x227289,linen=0xeae4d6,coal=0x3c4142,wood=0xb18154;
const xyz=(f,u,y,v)=>{let [x,z]=f.p(u,v);return [x,y,z]};
function crane(K,x,z,a,h,n){
 let f=frame(x,z,a),B=K.frameBox(f),P=(u,y,v)=>xyz(f,u,y,v);
 let I=0xebad32,J=0xb97220;
 B(0,.475,0,4.79,.95,4.79,0x9c998a,true,'util',true);K.ao(x,.005,z,9,9);
 K.solid(x,h/2,z,1.86,h,1.86,a);
 for(let s of [-1,1])for(let t of [-1,1]){
  let v=.911*s,u=.911*t;
  B(u,h*.505,v,.154,h,.154,I);
  B(u,.972,v,.54,.24,.54,dark);
  for(let j=0;j<15;j++){
   let lo=1+(h-1)*j/15,hi=1+(h-1)*(j+1)/15;
   B(0,hi,v,1.85,.099,.094,J);B(u,hi,0,.097,.099,1.85,J);
   let d=(j%2?1:-1)*.911;
   if(s===-1)K.pipe(P(u,lo,d),P(u,hi,-d),.089,I);
   if(t===1)K.pipe(P(d,lo,v),P(-d,hi,v),.089,I)
  }
 }
 B(0,h-.033,0,3.92,.315,3.64,0xd88611,true,'util',true);
 B(.79,h+1.18,1.32,1.8,2.14,1.37,caution);
 B(.79,h+1.267,1.32,1.882,1.439,1.45,0x38555a);
 B(1.61,h+1.267,2.055,.065,1.447,.06,caution);
 B(-8,h+2.39,0,14,.64,1.78,J);
 for(let i=0;i<6;i++)B(-14.05+i*.52,h+2.61,0,.491,2.11,1.65,0x8f8982);
 B(-6.47,h+2.92,0,6.08,1.52,1.922,0xf8c25d);
 for(let s of [-1,1]){
  K.sign(...P(-6.47,h+2.92,s*.972),a+(s<0?PI:0),5.82,1.328,'深圳建工    '+n+'#','施工区域   /   TOWER CRANE','#f8c75b','#70351b');
  K.pipe(P(-12.43,h+3.36,s*.71),P(0,h+9,s*.27),.062,dark);
  K.pipe(P(0,h+9,s*.27),P(30.85,h+2.49,s*.51),.056,dark);
  K.pipe(P(0,h+9,s*.27),P(48,h+2.49,s*.51),.057,dark)
 }
 for(let i of [-1,1])K.pipe(P(i*1.561,h+2.63,0),P(0,h+9,0),.198,I);
 for(let j=0;j<5;j++){let y=h+2.7+j*1.24,w=1.46-.262*j;B(0,y,0,w*2,.133,.17,I);K.pipe(P(-w,y,0),P(w-.25,y+1.24,0),.081,I)}
 K.blob(...P(0,h+9.11,0),.157,.21,.157,brick,'pulse');
 for(let i of [-1,1]){
  B(26,h+2.45,.62*i,52,.11,.132,I);
  for(let j=0;j<26;j++){
   let u=j*2;
   K.pipe(P(u,h+2.45,.62*i),P(u+1,h+3.8,0),.089,I);
   K.pipe(P(u+1,h+3.8,0),P(u+2,h+2.45,.62*i),.089,I);
   if(i===1)B(u,h+2.45,0,.102,.115,1.25,J)
  }
 }
 B(25.7,h+3.8,0,51,.118,.128,I);
 for(let ix of [4,22,43]){
  B(ix,h+2.292,0,.58,.219,1.02,dark);
  B(ix,h+2.157,0,.515,.087,.963,linen,false,'light');
 }
 B(31,h+2.35,0,1.55,.45,1.53,0xae791f);
 K.blob(...P(52,h+2.55,0),.132,.19,.132,brick,'pulse');
 for(let t of [-1,1])B(31+t*.32,(h+2.12+27)/2,0,.028,h+2.12-27,.028,dark);
 B(31,27,0,1.19,.72,.52,caution);
 for(let j of [-1,0,1])B(31+j*.37,27,.001,.16,.72,.536,dark);
 K.pipe(P(31,26.8,0),P(31,26.1,0),.075,dark);
 K.pipe(P(31,26.1,0),P(31.35,26.24,0),.077,dark)
}
function pallet(K,f,y,n=5,tint=0xc1ad8f){
 const B=K.frameBox(f);
 for(let i of [-1,0,1])B(i*.864,y+.086,0,.114,.166,1.13,wood);
 B(0,y+.178,0,2.42,.058,1.14,wood);
 for(let j=0;j<n;j++)B(j%2*.023,y+.258+j*.099,0,2.26,.095,1.095,j%2?0xd5c5ab:tint);
 for(let i of [-1,1])B(i*.726,y+.16+.051*n,0,.047,.103*n+.111,1.104,0x41816f);
 K.solid(f.x,y+.111+n*.049,f.z,2.41,.222+n*.105,1.15,f.a);
 K.ao(f.x,y,f.z,4.18,2.36,f.a)
}
function cone(K,f,u,v,y=0){
 let [x,z]=f.p(u,v);
 K.box(x,y+.043,z,.445,.084,.445,f.a,coal);K.column(x,y+.414,z,.189,.72,0xe15027,false,'util',true);
 K.column(x,y+.522,z,.129,.092,linen);K.column(x,y+.33,z,.151,.094,linen);
 K.ao(x,y,z,1,1)
}
function fence(K,f,len){
 let B=K.frameBox(f),n=Math.ceil(len/3.02);
 B(0,1.041,0,len,2.083,.102,0xd9dcdc,true,'util',true);
 B(0,.204,0,len,.41,.115,0x21738d);B(0,2.081,0,len,.119,.146,0x317992);
 for(let i=0;i<=n;i++)B(-len/2+i*len/n,1.092,0,.097,2.18,.147,0x64757c);
 for(let i=0;i<n;i++){
  let u=-len/2+(i+.5)*len/n;
  if(i%5===1){
   K.sign(...xyz(f,u,1.26,.07),f.a,len/n-.22,.84,'南方科技大学附属医院','校本部  /  在建项目','#1e6279');
   K.sign(...xyz(f,u,1.26,-.07),f.a+PI,len/n-.22,.84,'文明施工    安全第一','SAFETY FIRST','#a6332a')
  }
  if(i%3===0)B(u,2.183,0,.813,.085,.129,linen,false,'light')
 }
}
function awning(K,f,i){
 let B=K.frameBox(f),depth=i===0?3.82:2.9,w=i===0?10.16:8.28;
 B(0,3.66,-depth/2,w,.23,depth+.22,0xb9b7af,true,'util',true);
 B(0,3.841,-depth/2,w,.176,depth+.23,0x719798);
 B(0,3.755,-depth-.14,w,.48,.101,blue);
 for(let s of [-1,1]){
  let u=(w/2-.289)*s;
  B(u,1.82,-depth+.41,.22,3.64,.224,blue,true);
  for(let j=0;j<6;j++)B(u,.15+j*.216,-depth+.41,.227,.216,.23,j%2?caution:dark);
  K.pipe(xyz(f,u,2.7,-depth+.41),xyz(f,u,3.518,.84-depth),.095,blue);
  K.pipe(xyz(f,u,2.668,-depth+.41),xyz(f,u*.81,3.55,-depth+.41),.109,blue);
  B(u*.6,3.474,-depth/2,.091,.078,depth*.74,linen,false,'light');
  cone(K,f,u*.85,-depth-.28,-.068)
 }
 for(let j=1;j<10;j++)B(-w/2+w*j/10,3.951,-depth/2,.058,.052,depth+.187,0xb2c3c1);
 K.sign(...xyz(f,0,3.763,-depth-.197),f.a+PI,w-.24,.436,'南方科技大学附属医院（校本部）     '+K.b.name+'施工通道    '+(i+1),'','#225974');
 K.light(...xyz(f,0,3.19,-depth*.71),29,9,0xffecd4);
 if(i===0){
  B(-3.19,1.613,-depth+.43,1.882,1.32,.094,0x454e4e,true);
  B(-3.823,.596,-depth+.43,.078,1.124,.093,zinc,true);
  K.sign(...xyz(f,-3.19,1.63,-depth+.373),f.a+PI,1.813,1.258,'施工现场','请佩戴安全帽','#9e352e');
  K.sign(...xyz(f,-3.19,1.63,-depth+.488),f.a,1.813,1.258,'工完场清','保持通道畅通','#1b6276');
  K.sense(...xyz(f,-3.19,1.43,-depth+.175),'看施工公示',()=>K.b.name+'主体已封顶，室内装修施工中。模型按校方封顶航拍和公开设计图估建。')
 }
}
function containers(K,f){
 let B=K.frameBox(f);
 B(0,1.421,0,11.974,2.845,2.983,0xf2eee1,true,'util',true);K.ao(f.x,.004,f.z,17,6,f.a);
 for(let j of [.102,2.772])B(0,j,0,12.056,.192,3.12,0x29677e);
 for(let x of [-5.91,0,5.91])B(x,1.428,0,.151,2.67,3.127,blue);
 for(let x of [-4,2.15]){
  B(x,1.45,0,2.136,1.36,3.003,0x385665);
  B(x,1.458,0,.075,1.37,3.057,0xd4d7cf);
  B(x,1.75,0,2.17,.065,3.045,0xc9c7c0);
  B(x+2.22,1.205,1.51,1.204,2.17,.08,blue);
  B(x+2.22,1.695,1.555,1.012,.851,.04,0x394957);
  B(x+2.591,1.137,1.585,.181,.071,.061,linen);
  B(x+2.22,.042,1.706,1.66,.085,.52,0x8a8a7b);
  K.sign(...xyz(f,x+2.22,2.46,1.53),f.a,1.45,.259,x<0?'材料登记处':'值班室')
 }
}
function generator(K,f){
 let B=K.frameBox(f);
 B(0,.64,0,2.2,1.31,1.29,0x356568,true,'util',true);
 B(0,.12,0,2.33,.26,1.38,dark);
 B(-.41,.79,.651,.923,.843,.035,0x263e40);
 for(let j=0;j<13;j++)B(-.41,.46+j*.056,.688,.898,.024,.044,zinc);
 B(.56,.878,.67,.613,.419,.068,dark);
 K.sign(...xyz(f,.56,.863,.709),f.a,.55,.33,'施工照明','SITE POWER','#efc254','#282821');
 B(.51,.479,.686,.462,.143,.058,brick);
 K.ao(f.x,.01,f.z,3.78,2.33,f.a);
 const lamp=K.light(...xyz(f,1.92,2.69,.01),0,17,0xffebcc,true);
 B(1.92,1.54,0,.079,3.07,.079,zinc,true);
 let m=K.furniture(...xyz(f,1.92,2.9,0),.714,.382,.145,0xadb2ae);
 K.group.add(m);m.rotation.y=f.a;
 const sw=()=>{let on=lamp.intensity<1;lamp.intensity=on?74:0;m.material.emissive.setHex(on?0xffdd95:0x080806);m.material.emissiveIntensity=on?2.4:.05;return (on?'已打开':'已关闭')+K.b.name+'场地照明'};
 K.sense(...xyz(f,.56,.925,.729),'切换场地照明',sw);sw()
}
export function yard(K){
 const {b}=K;
 if(b.west){
  crane(K,-65,53,1.32,38,1);crane(K,113,-6,2.04,43,2);
  for(let s of [-1,1])fence(K,frame(s*27,61,0),44);fence(K,frame(72,58,-.016),36);
  fence(K,frame(-83,60),47);fence(K,frame(114,-39,-.36),17);
  fence(K,frame(72,-53,PI),48);
  for(let i=0;i<8;i++)pallet(K,frame(-86+i*2.77,49.18,.062),-.047,i%3+3);
  containers(K,frame(68,54,PI));generator(K,frame(-10,-55.47,PI));
  K.spawn('西楼材料场',-74,.01,54.49,-62,6,44);
 }else{
  crane(K,72,20,2.91,35,3);
  containers(K,frame(-27,-56,-.387));generator(K,frame(48,-17,.13));
  fence(K,frame(21,-36,PI-.527),37);fence(K,frame(-8,-57,PI-.552),25);
  fence(K,frame(62,60,.952),27);
  for(let i=0;i<5;i++)pallet(K,frame(75,27+2.67*i,1.47),-.05,4+i)
 }
 for(let [i,f] of b.entrances.entries())if(i!==1)awning(K,f,i)
}
function ducts(K,f,y,n=4){
 const B=K.frameBox(f);
 for(let s of [-1,1]){
  B(0,y+.185,s*1.69,2.82*n+.783,.37,.427,0xa7a397,true);
  B(0,y+.403,s*1.69,2.82*n+.761,.076,.371,0x615d51)
 }
 K.ao(f.x,y,f.z,n*3.81,8.86,f.a);
 for(let i=0;i<n;i++){
  let t=(i-(n-1)/2)*2.82;
  B(t,y+1.247,0,2.734,1.642,4.16,i%2?0xc8cac7:0xdadad1,true,'util',true);
  for(let s of [-1,1]){
   B(t,y+1.26,s*2.09,2.327,1.29,.074,dark);
   for(let j=1;j<8;j++)B(t,y+.585+j*.166,s*2.12,2.295,.033,.077,0x949e9f);
   let [x,z]=f.p(t,s*.983);
   K.column(x,y+2.134,z,.863,.15,0x6f787a);
   K.column(x,y+2.194,z,.769,.105,dark);
   for(let j=0;j<4;j++){
    let a=f.a+j*PI/4;
    K.box(x,y+2.267,z,1.452,.043,.139,a,0x717675)
   }
   K.column(x,y+2.305,z,.194,.126,0x8c8f8d)
  }
 }
 B(0,y+1.18,3.21,2.78*n+.11,.892,1.071,0x9ca29f,true);
 for(let j=0;j<=n*3;j++){
  B((j-n*1.5)*.918,y+1.18,3.21,.06,.947,1.102,0xc7c6c2)
 }
 for(let i=0;i<3;i++)B((i-1)*1.985,y+.412,3.21,.263,.762,.286,zinc)
}
function uncrate(K,f,y){
 let B=K.frameBox(f);
 for(let i of [-1,0,1])B(0,y+.128,i*.759,5.98,.248,.132,wood);
 for(let j=0;j<13;j++)B(0,y+.298+(j%2)*.067,(j-6)*.162,5.83,.135,.123,j%3?0xb76239:0xb8936a);
 for(let j of [-1.55,1.55])B(j,y+.311,0,.061,.302,2.16,0x637477);
 K.solid(f.x,y+.227,f.z,5.95,.455,2.1,f.a);K.ao(f.x,y,f.z,8.8,4.8,f.a)
}
export function roof(K){
 const {b}=K,y=b.floor[5],low=b.floor[2];
 if(b.west){
  ducts(K,frame(-73,-14),y,5);ducts(K,frame(66,14),y,5);
  ducts(K,frame(-34,35,PI/2),y,4);ducts(K,frame(34,-36,PI/2),y,4);
  for(let i of [-1,1]){
   for(let z of [-18,18]){
    const f=frame(i*69,z);
    if(i*z<0)for(let j=0;j<4;j++)pallet(K,frame(...f.p((j-1)*3.527,0)),y,2+j)
   }
   uncrate(K,frame(68*i,-34,0),low);uncrate(K,frame(74*i,35,.04),low);
   for(let j=-2;j<3;j++)pallet(K,frame(j*3.38,39*i),low,3+Math.round(K.random()*5));
   // With the helipad deck pending, the west end retains a bare circular base.
   for(let z of [-1,1]){
    let f=frame(98*i,28*z,i*z>0?-PI/4:PI/4);
    for(let j of [-1,1])uncrate(K,frame(...f.p(2,j*2.25),f.a),y)
   }
  }
  K.column(-84,y+.158,0,11.24,.316,0xb7b5ac);
  K.solid(-84,y+.156,0,15.84,.31,15.84,PI/4);
  for(let j=0;j<28;j++){
   let a=PI*2*j/28,x=-84+10.45*Math.cos(a),z=-10.45*Math.sin(a);
   K.box(x,y+.437,z,.457,.266,.381,a,0x98938a);
   K.column(x,y+.686,z,.059,.478,0x675445)
  }
  for(let [x,z] of [[-87,17],[-46,-34],[17,16],[72,2],[103,22]])K.spill(x,y,z,27,23,-.28);
  K.spawn('西楼屋面',-34.52,y,-27.16,-53,y+2.53,-4.6);
 }else{
  ducts(K,frame(-27,-15,-.392),y,3);ducts(K,frame(31,13,-.392),y,3);
  for(let i of [-1,1]){
   uncrate(K,frame(39*i,-2*i,.746),y);uncrate(K,frame(44*i,1*i,.746),y);
   for(let j=0;j<4;j++)pallet(K,frame((j*2.7-5)*i,21*i,-.397),low,3+j)
  }
  K.spill(-47,y,-20,24,23,-.56);K.spill(35,y,17,29,25,-.56);
  K.spawn('东楼屋面',43,y,28,13,y+2,13)
 }
 for(let i=0;i<(b.west?49:18);i++){
  let x=(K.random()-.5)*(b.west?192:90),z=(K.random()-.5)*(b.west?84:56);
  if(!inside([x,z],b.upper)||inside([x,z],b.court)||b.stairs.some(f=>Math.hypot(f.x-x,f.z-z)<8)||b.west&&Math.hypot(x+84,z)<13)continue;
  if([b.court,b.upper].some(r=>{let e=nearest(r,[x,z]);return Math.hypot(e.x-x,e.z-z)<3}))continue;
  let a=b.west?0:-.394;
  K.box(x,y+.196,z,1.497,.39,1.167,a,0x9d9e97,true);
  K.box(x,y+.402,z,1.537,.028,1.203,a,0x7f7972);
  for(let j=0;j<4;j++){
   let [u,v]=shift(x,z,a,.39*(j%2?1:-1),.27*(j<2?1:-1));
   K.column(u,y+.78,v,.059,.803,j%2?0x977458:0x786651);
  }
  K.ao(x,y,z,3.31,2.86,a)
 }
}
export function stock(K,f,y=0,mode=0){
 if(mode===0)return pallet(K,f,y,4+Math.floor(K.random()*4));
 if(mode===1)return uncrate(K,f,y);
 if(mode===2)return cone(K,f,0,0,y)
}
export function paths(K,H){
 const {b}=K;
 // End at the edge of the municipal walk, preserving the road and kerb meshes.
 for(let [idx,length,delta] of (b.west?[[0,8.62,0],[2,10.5,0]]:[[0,13.12,-3.26]])){
  const f=b.entrances[idx],N=Math.ceil(length),w=idx===2?2.45:2.11;
  const point=(u,t,dy=0)=>{
   let [x,z]=f.p(u+delta*t*t*(3-2*t),-length*t),h=H(...b.world(x,z))-b.ground;
   let y=t<.1?Math.max(-.008,h+.023):h+.023;
   return [x,y+dy,z]
  };
  function strip(u,v,t0,t1,c,step=0,k='concrete'){
   const q=[point(u,t0,step),point(v,t0,step),point(v,t1,step),point(u,t1,step)];
   K.quad(k,...q,c,[u/3,t0*length/3,v/3,t0*length/3,v/3,t1*length/3,u/3,t1*length/3])
  }
  for(let i=0;i<N;i++){
   let t=i/N,u=(i+1)/N;
   for(let j=-2;j<2;j++)strip(j*w/2,(j+1)*w/2,t,u,0xe5e1d8);
   for(let s of [-1,1]){
    strip(w*s,(w+.25)*s,t,u,0x858780,.004,'skin');
    strip((w-.161)*s,(w-.082)*s,t,u,0xf5b835,.009,'skin');
   }
   strip(-w,w,Math.max(0,u-.0015),u,0x717572,.006,'skin')
  }
  if(idx===0){
   for(let s of [-1,1]){
    let [x,y,z]=point(s*(w+.051),.704);
    K.column(x,y+.374,z,.083,.844,0x48565c,true);
    K.column(x,y+.652,z,.091,.168,caution);
    K.column(x,y+.036,z,.155,.106,zinc);
    K.ao(x,y,z,1.12,1.09)
   }
   strip(-w,w,.138,.167,0x3d4544,.008,'skin');
   for(let j=0;j<72;j++){
    let u=-w+2*w*j/72;strip(u,u+.025,.138,.167,0x818b8e,.012,'skin')
   }
  }
 }
}
