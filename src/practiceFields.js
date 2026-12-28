import {T,D,V,H,PI,TAU,point,relative,addBox,addSeat,spawn,landmarkGroup,lightDot} from './base.js';
import {Batch,Soup,sign,paintTexture} from './geom.js';
import {frame,fence,ink,wireMat} from './sportsKit.js';
import {courtLight} from './tennis.js';
import {bench,bin,local} from './streets.js';
import {batting} from './batting.js';

const green=0x285446,blue=0x174089;
function futsal(root){
 const g=new T.Group(),f=frame({name:'欣园五人制 · 绿网和替补席',x:428.455,z:-940.96,y:45.1,yaw:-1.178},g,571);
 const {b,l,P,fill,a}=f,perim=[P(-22.145,-22.15),P(-22.145,22.16),P(22.455,22.16),P(22.455,-22.15),P(-22.145,-22.15)];
 fence(g,b,perim,4.762,{base:45.1,spacing:3.51,gate:(j,i,n)=>j%2===0?i===6:i===2||i===n-3});
 fence(g,b,[P(-20.13,0),P(20.14,0)],3.618,{base:45.1,spacing:3.51,gate:(j,i,n)=>i===5});
 fill(-22.159,-22.152,22.469,22.168,0x437c58,.008,6.6);
 for(let s of [-1,1]){
  for(let u of [-19.08,0,19.08])courtLight(b,...l(u,22.422*s,.009),a+(s>0?PI:0),8.38);
  for(let u of [-9.511,-5.878,6.14,9.762]){
   let x=l(u,s*23.07,.02);x[1]=H(x[0],x[2]);bench(b,...x,a+(s<0?PI:0),'场边长椅')
  }
  bin(b,...l(-21.715,s*1.974,.044),a+PI*.5)
 }
 b.label(sign('欣园足球场','XINYUAN   /   FOOTBALL',{bg:'#1e6158',color:'#ffffff',ratio:3.7}),...l(-22.2,4.756,2.374),2.72,.734,a-PI*.5);
 root.add(f.finish('fieldTurf'))
}

function range(root,spec){
 const group=new T.Group(),f=frame({...spec,yaw:.802,name:'雁落社射箭训练场'},group,426);
 const {l,P,b,a,box,fill,line,addSolid,spot}=f;
 // The lawn and two red strips follow the public view from the canteen.
 for(let s of [-1,1]){
  fill(-19.925,10.78*s,19.893,12.187*s,0x974f47,.019);
  fill(18.465*s,-10.786,19.885*s,10.781,0x9b5348,.018)
 }
 line(-13,-9.4,-13,9.4,.053,ink,.033);line(-16,-9.4,-16,9.4,.042,ink,.033);
 for(let v of [-9,-6,-3,0,3,6,9]){
  for(let q=-13;q<=17;q+=5)line(q,v-.137,q,v+.137,.044,ink,.031);
 }
 for(let v of [-7.5,-4.5,-1.5,1.5,4.5,7.5]){
  const u=16.76;
  const timber=0xa88655;
  for(let s of [-1,1]){
    b.beam('tint',l(u-.185,v+s*.58,.028),l(u+.24,v+s*.402,2.031),.048,.057,timber);
    b.beam('tint',l(u+.79,v+s*.47,.028),l(u+.21,v+s*.402,1.876),.048,.057,timber)
  }
  addSolid(u-.069,v,.691,.377,1.467,.075,0x9a734e,'tint');
  addSolid(u+.104,v,1.337,.286,1.228,1.228,0x576056,'tint',true);
  b.label(target(),...l(u-.044,v,1.337),1.174,1.174,a-PI*.5);
  b.contact(...l(u+.184,v,.006),1.903,2.286,a);
 }
 for(let v of [-10.2,-5.1,0,5.1,10.2])b.disk('tint',...l(18.121,v,1.72),.046,3.451,a,green);
 for(let i=0;i<48;i++){
   let v=-10.2+i*.425;
   addSolid(18.163+(i%2)*.053,v+.212,1.731,.045,.452,3.306,i%2?0x586a48:0x526344,'tint',false,false)
 }
 addBox(...l(18.189,0,1.697),.124,3.383,20.451,a);
 for(let s of [-1,1])bench(b,...l(-17.744,s*5.655,.046),a+PI*.5,'训练场边坐下');
 spot('雁落社射箭训练场',-14.747,1.556,.06,12.5,1.266,1.319,'沿欣园食堂旁的小路到达，场地位置来自地图，靶位按同类场地布置。');
 root.add(f.finish())
}
function target(){
 if(D.mats.archeryTarget)return D.mats.archeryTarget;
 let map=paintTexture('range.target',512,512,(c,w,h)=>{
  c.fillStyle='#e3e4dc';c.fillRect(0,0,w,h);
  for(let i=10;i>0;i--){
    c.fillStyle=['#ffcd29','#db3130','#268ed1','#252627','#f1eee6'][(i-1)>>1];
    c.strokeStyle=i===8||i===7?'#dddcd7':'#282a27';c.lineWidth=.78;
    c.beginPath();c.arc(256,256,i*24.6,0,TAU);c.fill();c.stroke()
  }
  c.beginPath();c.arc(256,256,12.36,0,TAU);c.stroke()
 });
 return D.mats.archeryTarget=new T.MeshStandardMaterial({map,roughness:.88})
}
function housing(f){
 const {l,P,b,a,addSolid,spot}=f;
 D.landmarkIDs.add('919051717');
 const shell=0xedece6,rim=0xd1d3d0;
 // Low modular rooms behind home plate. Panels, windows, grilles and split units
 // are counted from the 2022 south facade. The sideline canopy has an open back.
 function bay(u,v,w,d,i){
  addSolid(u,v,1.615,w,d,3.21,shell,'white',true);
  addSolid(u,v,.121,w+.025,d+.025,.216,0xaab0ac);
  addSolid(u,v,3.214,w+.126,d+.118,.162,rim,'white');
  for(let s of [-1,1]){
    addSolid(u+s*w*.49,v,1.69,.088,d+.09,3.122,0xd3d6d3);
    let q=v+s*(d/2);
    let entry=i%3===0;
    if(entry){
      addSolid(u,q+.032*s,1.161,1.013,.095,2.319,0xd5d8d6);
      addSolid(u,q+.088*s,1.161,.906,.06,2.22,shell,'white');
      b.rod('steel',l(u+.326,q+.174*s,.942),l(u+.326,q+.174*s,1.102),.016)
    }else{
     let h=i%3===1?.611:1.252;
     addSolid(u,q+.073*s,2.149-h*.28,1.642,.099,h+.115,0xb9bdb9,'white');
     addSolid(u,q+.126*s,2.149-h*.28,1.453,.039,h,0x263739);
     for(let k=-5;k<=5;k++)addSolid(u+k*.139,q+.171*s,2.149-h*.28,.021,.023,h+.031,rim);
     for(let y of [-.448,.448])addSolid(u,q+.171*s,2.149-h*.28+h*y,1.47,.018,.034,rim)
    }
   }
  let q=v+d*.5+.312;
  if(i%2){
   let X=u-.617;
   addSolid(X,q,.406,.882,.385,.694,0xc6c7c2,'white',true);
   b.rod('tint',l(X-.077,q+.178,.421),l(X-.077,q+.218,.421),.274,0x606764,24);
   for(let j=-5;j<=5;j++)addSolid(X-.077,q+.223,.421+.046*j,.496,.014,.009,0xe6e6e0);
   b.rod('white',l(X+.358,q,.78),l(X+.551,q-.322,1.433),.038,rim);
   b.contact(...l(X,q,.011),1.704,1.023,a)
  }
 }
 for(let i=0;i<6;i++)bay(5.67+i*3.212,-2.583,3.207,12.45,i);
 for(let j=0;j<4;j++)bay(24.969+j*3.143,-.54,3.13,8.454,j+6);
 let B=39.042;
 const X=54.893;
 for(let j=0;j<4;j++){
   const v=-4.451+j*1.114,h=.24*j;
   addSolid((B+X)/2,v,h+.123,X-B,1.115,.246+h,0x9faaa7,'tint',true);
   for(let k=0;k<22;k++){
    let x=B+.402+.715*k,col=(k<11)===(j<2)?0x29519d:0xaa3832;
    addSolid(x,v,h+.571,.552,.476,.089,col,'tint');
    addSolid(x,v+.215,h+.816,.536,.055,.389,col,'tint');
    addSolid(x,v,h+.381,.332,.276,.291,0x3c454a);
    addSeat(...l(x,v,h+.618),-a,'在棒球场看台坐下')
   }
   addBox(...l((B+X)*.5,v,h+.541),X-B,.677,.498,a)
 }
 for(let s of [-1,1]){
   let x=s>0?54.92:38.97;
   b.rod('white',l(x,-5.21,1.2),l(x,-.473,2.173),.036,rim);
   for(let j=0;j<=4;j++)b.disk('white',...l(x,-4.928+j*1.082,.612+j*.251),.031,1.181,a,rim)
 }
 for(let q of [1.274,37.42]){
    let v1=4.09,v2=8.7;
    for(let s of [-1,1])for(let j=0;j<3;j++){
      let u=q+s*1.317,v=v1+(v2-v1)*j*.5,p=l(u,v,0),y=H(p[0],p[2])-32;
      b.disk('white',...l(u,v,y+.504),.034,1.028,a,rim);
      if(j<2){
       let r=l(u,v+(v2-v1)*.5,0);r[1]=H(r[0],r[2])+1;
       b.rod('white',l(u,v,y+1.006),r,.039,rim)
      }
    }
 }
}

function stadium(root){
 const g=new T.Group(),f=frame({name:'棒球场 · 内野',x:309,z:-27,y:32,yaw:.34},g,612);
 const {b,l,P,fill,a,line,box,arc,addSolid,spot,A}=f;
 housing(f);
 let edges=[[-7.8,-8.551],[-12.213,-33.47],[-10.73,-72.39],[-11.645,-111.831],[-7.581,-117.759],[57.21,-116.596],[102.567,-114.228],[103.749,-102.81],[101.94,-87.817],[93.672,-62.15],[90.993,-37.491],[95.65,-10.551],[93.28,5.11]];
 fence(g,b,edges.map(v=>P(...v)),1.22,{base:32,spacing:2.526,gate:(j,i,n)=>j===2&&i===4||j===4&&i===18||j===5&&i===10||j===8&&i===3,thick:.029,wire:.155});
 // Perforated blue cushions and the suspended backstop net at the home dugout.
 let guard=[[-9.95,-60.3],[-9.73,-26],[-6.42,-15.644],[-.693,-10.676],[23.167,-10.734],[55.907,-6.663],[89.216,-5.961]],curtain=new Soup();
 fence(g,b,guard.map(t=>P(...t)),4.263,{base:32,spacing:3.897,gate:(j,i,n)=>j===3&&i===0||j===4&&i===n-1});
 for(let i=1;i<guard.length;i++){
  let [u,v]=guard[i-1],[U,V]=guard[i],d=Math.hypot(U-u,V-v),n=Math.ceil(d/3.897),c=Math.ceil(d/9.7);
  const h=(q,t)=>l(u+(U-u)*q,v+(V-v)*q,t);
  for(let j=0;j<n;j++){
    if(i===4&&j===0||i===5&&j===n-1)continue;
    let s=j/n,t=(j+1)/n;
    b.beam('tint',h(s,.651),h(t,.651),1.285,.118,blue);
    b.beam('tint',h(s,1.285),h(t,1.285),.062,.137,0x5068a2)
  }
  for(let j=0;j<c;j++){
   let q=j/c,Q=(j+1)/c;
   let post=h(q,5.047);b.disk('tint',...post,.061,10.11,0,green,8);
   addBox(...h(q,4.37),.121,8.74,.122,a);
   for(let k=0;k<6;k++){
    const t=q+(Q-q)*k/6,T=q+(Q-q)*(k+1)/6,H=t=>10.128-((t*6)%6)*(6-((t*6)%6))*.063;
    let r=h(t,H(k/6)),s=h(T,H((k+1)/6));
    b.rod('tint',r,s,.0135,0x203433,5,1,false);
    curtain.quad(h(t,4.237),h(T,4.237),s,r,0xffffff,d*.953/c,33)
   }
   addBox(...h((q+Q)*.5,6.975),d/c+.012,5.936,.049,a+Math.atan2(v-V,U-u),{net:true,restitution:.044})
  }
 }
 b.disk('tint',...l(...guard.at(-1),5.056),.061,10.11,0,green,8);
 g.add(curtain.toMesh(wireMat('backstopWire',0x213532,.027,false),false));
 // Bullpen and covered practice lanes along the eastern street.
 let bays=[[64.126,-25.944],[64.126,-1.6],[88.401,-1.6],[88.401,-25.944],[64.126,-25.944]];
 fence(g,b,bays.map(v=>P(...v)),4.74,{base:32,gate:(j,i,n)=>j===3&&i===1||j===0&&i===1,wire:.129});
 for(let u of [70.19,76.191,82.296])fence(g,b,[P(u,-22.36),P(u,-1.812)],4.687,{base:32,wire:.128});
 for(let i=0;i<4;i++){
  let u=67.1+6.073*i;
  addSolid(u,-12.47,.007,5.921,20.744,.014,0x36735a,'white',false,false);
  for(let j=0;j<=2;j++){
   let v=-22.56+j*10.421;
   b.rod('tint',l(u-3.103,v,4.704),l(u+3.106,v,4.704),.028,0x2d5236)
  }
  b.disk('white',...l(u,-3.422,.039),.266,.038,0,0xdfdfdc);
  b.disk('tint',...l(u,-3.422,.374),.026,.694,0,0x28292c)
 }
 for(let [u,v] of [[5.33,-117.58],[92.813,-20.45]]){
  b.disk('tint',...l(u,v,6.569),.119,13.228,0,0xf4a642,9);
  for(let i=0;i<24;i++)b.rod('tint',l(u,v,3.997+.394*i),l(u+.61,v,3.997+.394*i),.014,0xe6a043,6);
  b.disk('tint',...l(u+.61,v,8.544),.023,9.115,0,0xe6a043,7)
 }
 const u=5.33,v=-20.45,base=27.432,m=13.095,clay=0xb5684d;
 // Composed of annular strips so that grass remains visible between the mound
 // and base paths. The two lines stop at the edge of the multiuse track.
 const strip=(x,z,r,from=0,to=TAU,y=.022,w=r)=>arc(x,z,r-w*.5,from,to,w,clay,y,0,90,A);
 strip(u,v,4.015,0,TAU,.016);
 strip(u+m,v-m,2.742,0,TAU,.016);
 const corners=[[base,0],[0,-base],[base,-base]];
 for(let [x,z] of corners)strip(u+x,v+z,2.902,0,TAU,.016);
 for(let j=0;j<=1;j++){
  let i=base*j;
  fill(u-1.602+i,v-base,u+1.602+i,v,clay,.015-j*.002,3.573);
  fill(u,v+1.61-i,u+base,v-1.613-i,clay,.014-j*.002,3.573)
 }
 strip(u+m,v-m,27.441,-2.046,.476,.017,5.968);
 const plate=(x,y)=>l(x,y,.035);
 let q=[plate(u-.152,v-.152),plate(u+.075,v-.345),plate(u+.361,v-.058),plate(u+.154,v+.154),plate(u-.142,v+.147)];
 f.paint.tri(q[0],q[4],q[1],ink).tri(q[4],q[3],q[1],ink).tri(q[3],q[2],q[1],ink);
 for(let [x,z] of corners)addSolid(u+x,v+z,.067,.414,.414,.095,ink,'white',true);
 for(let j=0;j<A.p.length;j+=3){A.uv[j/3*2]=A.p[j]/3.55;A.uv[j/3*2+1]=-A.p[j+2]/3.55}
 addSolid(u+m,v-m,.05,.607,.159,.049,ink,'white');
 line(u+1.512,v,u+55.64,v,.079,ink,.031);
 line(u,v-1.51,u,v-71.188,.079,ink,.031);
 for(let k of [-1,1]){
  const R=(x,z)=>[u+(x+z)*.7071068,v+(z-x)*.7071068];
  let ps=[R(-.912,.387*k),R(-.912,1.562*k),R(.913,1.562*k),R(.913,.387*k)];
  ps.forEach((p,i)=>line(...p,...ps[(i+1)%ps.length],.061,ink,.032));
 }
 for(let i of [17.2,21.2,25.2,29.2,33.2]){
   const turn=i>23.167?(4.071/32.74):0;
   const fenceV=-10.734+turn*(i-23.167);
   bench(b,...l(i,fenceV-.795,.011),a+PI-Math.atan(turn),'球员席')
 }
 for(let i of [-8.317,58.229])for(let j of [-23.761,-109.29])courtLight(b,...l(i,j,.014),a+(j>-40?PI:0),10.27);
 spot('棒球场',u-.717,v-.48,.041,u+9.695,v-9.695,1.177,'在本垒旁按 E 开始练习。来球进入击球区时再按 E，转身可以改变出球方向。');
 spot('棒球场 · 看台',54.663,-5.474,.061,28.678,-20.998,1.79,'红蓝看台与本垒后的防护网。');
 batting(root,f,u,v);
 root.add(f.finish())
}
export function practiceFields(root,pitches){
 futsal(root);range(root,pitches.get('638544914'));stadium(root)
}
