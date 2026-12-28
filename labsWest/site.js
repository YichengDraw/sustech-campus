import {treeFoot,hydrants,stoneSeatShadow} from './gardens.js';
import {directory} from './wayfinding.js';
import {lampAt} from './lighting.js';
import {parapet,boxes} from './botany.js';
import {tileBand} from './hardscape.js';
import {A,B,C,D,G,tiers,oriented} from './frame.js';
import {mid,textureSheet,white,ink,steel,silver,post,strip,letters,label,terrace,plane} from './details.js';
const PI=Math.PI;
const mix=(a,b,t)=>a+(b-a)*t,lerp=(p,q,t)=>p.map((v,i)=>mix(v,q[i],t));
export function footbridge(K,t,p){
 let name=t===B?'第二科研楼至生物楼':'生物楼至台州楼',a=t.p(72.291,t.d-.047),b=t.p(t===C?81.324:t.w,t.d-.045),c=p.p(p.w-(t===C?.336:0),.044),d=p.p(72.183,.05),y=tiers[1];
 let [X,Z]=lerp(a,c,.5);
 K.zone(name,X,Z,552,()=>{
  textureSheet(K,name,[a,b,c,d],y-.733,y,0xdbded8,'openStone',3.61);
  for(let [l,r,sgn] of [[a,d,-1],[b,c,1]]){
    let f=K.axis(...l,...r);
    const outside=t===C&&sgn===1;
    const skirt=outside?.378:0,depth=outside?.89:.632;
    const fasciaTop=y-(outside?.378:.217),inset=outside?-.427:0;
    f.box('soffit',f.L*.5,fasciaTop-depth*.5,inset,f.L+.062,depth,.295,0x82888c);
    f.box('steel',f.L*.5,fasciaTop-.021,inset,f.L+.095,.065,.34,0x4a5354);
    if(outside)f.box('soffit',f.L*.5,fasciaTop-depth+.056,-.201,f.L+.035,.091,.646,0x747b80);
    parapet(K,f,y,.673,skirt);
    f.box('rail',f.L*.5,y+1.04,0,f.L,.061,.061,steel);
    f.solid(f.L*.5,y+.983,0,f.L,.393,.11);
    const count=Math.round(f.L/6.45);
    for(let i=0;i<count;i++){
      let x=f.L*(i+.5)/count;
      f.box('trim',x,y+.468,sgn*.348,.361,.158,.057,0x495558);
      f.box('strip',x,y+.438,sgn*.384,.281,.046,.028,0xffe6c1);
      if(i%2===(sgn===1?0:1))lampAt(K,f.at(x,y+.484,sgn*.521),3.3,4.26)
    }
    for(let i=.68;i<f.L;i+=1.362)f.box('steel',i,fasciaTop-depth*.5,inset,.016,depth-.048,.314,0x4a5354);
    for(let i=0;i<3;i++){
      let s=f.L*(i+.5)/3,[x,_,z]=f.at(s,0,sgn*1.127);
      post(K,x,z,K.Y(x,z),y-K.Y(x,z)-.727,.901,.916,false)
    }
  }
  for(let j of [.19,.51,.83]){
   let p=lerp(lerp(a,d,j),lerp(b,c,j),.5);
   lampAt(K,[p[0],y-1.177,p[1]],33,9,0xffecd6)
  }
  K.zone(name+'木格栅',X,Z,113,()=>{
   for(let j=0;j<62;j++){
    let L=lerp(a,b,(j+.5)/62),R=lerp(d,c,(j+.5)/62),f=K.axis(...L,...R);
    f.box('wood',f.L*.5,y-.798,0,f.L,.139,.056,0xc69159);
    if(j%14===5)for(let u=.21;u<.94;u+=.269)f.box('strip',f.L*u,y-.866,0,1.411,.031,.082,0xfff6ec)
   }
  });
 });
 if(t===C){
   let [x,z]=C.p(76.392,C.d+8.147);
   K.spawn('生物楼 · 二层花廊',[x,y+1.658,z],D.v(75.521,8.11,4.221),'花廊连接第二科研楼、生物楼与台州楼。','室外')
 }
}
function overpass(K,p,q,where,width){
 let f=K.axis(...p,...q),h=4.612;
 K.westCanopies.push({x:p[0],z:p[1],c:f.c,s:f.s,length:f.L,half:width*.5});
 f.box('pier',f.L*.5,h+.299,0,f.L+.157,.703,width,white,true);
 f.box('plaster',f.L*.5,h-.038,0,f.L-.062,.06,width-.264,0xe6e6de);
 f.box('roof',f.L*.5,h+.677,0,f.L+.062,.065,width-.221,0xbfc3be);
 for(let s of [-1,1]){
   f.box('pier',f.L*.5,h+.721,s*(width*.5-.1),f.L+.101,.154,.193,0xf1efe6);
   f.box('steel',f.L*.5,h+.724,s*(width*.5-.194),f.L,.083,.021,steel);
   for(let u of where){
     let [x,_,z]=f.at(u,0,s*(width*.5-.396)),Y=K.Y(x,z);
     f.box('pier',u,mid(Y-.044,h),s*(width*.5-.396),.687,h-Y+.064,.743,white,true);
   }
 }
 let n=Math.ceil(f.L/4.125);
 for(let j=0;j<n;j++){
   let x=f.L*(j+.5)/n;
   f.box('strip',x,h-.084,0,1.202,.048,.122,0xfff6e6);
   if(j%2===0)lampAt(K,f.at(x,h-.391),29,9,0xffe0ae)
 }
}
function whiteWalk(K){
 K.westCanopies=[];
 K.zone('一教至一、二科过街廊',-335,120,465,()=>{
   overpass(K,A.p(65.23,3.051),A.p(82.039,3.051),[2.291,11.552,15.353],4.121);
   overpass(K,A.p(64.719,65.231),A.p(93.209,65.231),[2.628,11.437,17.381,23.326,27.591],4.690);
   overpass(K,A.p(65.555,66.684),B.p(79.141,.213),[2.904,8.134,13.355,18.587,23.899],4.288);
   // White L-shaped portico between the bicycle bays and the covered route to A.
   overpass(K,B.p(82.136,6.117),B.p(95.289,6.117),[5.917,12.33],4.133);
   overpass(K,B.p(93.219,4.058),A.p(67.369,66.265),[3.653,10.268,16.351,22.594],4.102);
   const J=oriented(K,B);
   for(const offset of [0,.072]){
     const loop=[[82.254,5.721,8.299],[82.328,5.817,8.236],[82.493,5.862,8.181],[82.862,5.777,8.109],[83.167,5.464,8.059],[83.381,5.421,8.043]];
     for(let i=1;i<loop.length;i++){
       const p=a=>[a[0],a[1]+offset,a[2]+offset*.394];
       J.beam('rail',p(loop[i-1]),p(loop[i]),.014,0x414543,1,6)
     }
   }
   let f=K.axis(...A.p(66.974,69.381),...A.p(70.018,69.381));
   f.box('steel',f.L/2,1.582,0,f.L,1.581,.174,0x535d5f,true);
   f.box('soffit',f.L/2,2.521,0,f.L+.294,.135,.875,0x4e585a);
   for(let x of [.117,f.L-.117])f.box('trim',x,1.275,0,.128,2.486,.169,steel);
   directory(K,f)
 })
}
function rope(K,p,q){
 let f=K.axis(...p,...q),n=Math.ceil(f.L/2.61),last;
 for(let j=0;j<=n;j++){
   let u=f.L*j/n,[x,_,z]=f.at(u,0),Y=K.Y(x,z)+.068;
   K.beam('rail',[x,Y-.061,z],[x,Y+.551,z],.018,0x9da2a3);
   K.shape('trim','sphere',[x,Y+.55,z],[.066,.071,.066],0x96999b);
   if(j){
     for(let h of [.223,.476])for(let k=0;k<4;k++){
       const p=t=>f.at(u-f.L/n*(1-t),mix(last,Y,t)+h-.116*Math.sin(PI*t));
       K.beam('rail',p(k*.25),p((k+1)*.25),.0069,0xb6b5ac,1,5)
     }
   }
   last=Y
 }
}
function lamp(K,x,z){
 const y=K.Y(x,z)+.038;
 K.beam('steel',[x,y,z],[x,y+4.169,z],.069,0x424a4f,.802);
 K.beam('trim',[x,y+.013,z],[x,y+.736,z],.129,0x383f45,.666);
 K.beam('strip',[x,y+3.941,z],[x,y+4.269,z],.101,0xf0f2e0,3.771,14);
 K.beam('steel',[x,y+4.236,z],[x,y+4.359,z],.369,0x3c4544,.896,14);
 K.beam('rail',[x,y+4.371,z],[x,y+4.398,z],.394,ink,1,14);
 K.collision(x,y+1.237,z,.188,2.465,.192);
 lampAt(K,[x,y+3.916,z],44,14,0xffd38e)
}
function stake(K,t,u,v,h=7.75,k=1){
 let [x,z]=t.p(u,v),y=K.Y(x,z)+.025;
 K.out.extraTrees.push([x,z,k,h,1.028,y+K.elevation-.066]);
 treeFoot(K,x,z,h,true,t===A)
}
function seat(K,t,u,v){
 let J=oriented(K,t),y=J.Y(u,v)+.129;
 stoneSeatShadow(J,u,v,y);
 J.box('pave',u,y+.209,v,.663,.417,2.22,0xb7ac94,0,true);
 J.box('pier',u,y+.431,v,.687,.071,2.236,0xe1d8c4);
 for(let j of [-1,1])J.seat(u,y+.471,v+j*.472,PI*.5,'树下石凳')
}
function court(K,t,p){
 for(let i=0;i<7;i++){
   let u=8.778+8.821*i,l=t.p(u,t.d+.048),r=p.p(u,.001),center=lerp(l,r,.5);
   let ss=lerp(l,r,.19),ss2=lerp(l,r,.794);
   for(let a of [ss,ss2]){let h=6.644+K.rnd()*1.696;K.out.extraTrees.push([...a,i%3,h,.893]);treeFoot(K,...a,h)}
   for(let a of [.239,.769,.848])K.out.extraTrees.push([...lerp(l,r,a),5,2.158,2.169])
 }
}
function edge(K){
 const grass=[[-346.427,164.384],[-362.96,181.302],[-371.946,194.744],[-380.992,302.603],[-375.343,308.449],[-353.261,304.218]];
 for(let i=1;i<grass.length;i++)rope(K,grass[i-1],grass[i]);
 for(let p of [[-365.181,187.33],[-371.243,208.49],[-372.841,228.76],[-374.399,249.964],[-376.352,271.918],[-378.271,294.63]])lamp(K,...p);
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   let z=j?48.172+i*3.987:10.465+i*6.108;
   stake(K,A,69.172,j?z+(!i?-.327:0):[10.465,26.17,29.63,31.682][i],(j&&!i?8.121:6.622)+K.rnd()*1.72,i%3)
 }
 for(let z of [24.997,48.122,57.367])seat(K,A,72.827,z);
 for(let z of [9.967,49.675,60.677])lamp(K,...A.p(72.113,z));
 hydrants(K);
 court(K,B,C);court(K,C,D);
 for(let j=0;j<7;j++)stake(K,D,9.51+j*9.63,42.514,7.71+K.rnd(),j%3);
 for(let j=0;j<8;j++)stake(K,B,6.27+j*8.15,-5.683,6.12+K.rnd()*1.65,j%3)
}
export function landscape(K){
 K.out.lights=[];
 for(let t of [A,B,C,D]){
  let x=t===A?63.029:t===B?79.637:77.761,h=t===A?4.793:3.552;
  for(let z of (t===A?[7.746,18.511,37.791,42.698,48.815,59.13]:[6.46,18.276,29.328]))lampAt(K,t.v(x,h,z),32,9.511,0xffeedc)
 }
 footbridge(K,B,C);footbridge(K,C,D);whiteWalk(K);boxes(K);
 K.zone('科研楼与创新广场东缘',-376,177,565,()=>tileBand(K));
 K.zone('创新广场护索与绿荫',-377,186,176,()=>{edge(K);stake(K,A,68.702,33.96,8.903,0)})
}
