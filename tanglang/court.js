// JKP, typical floor and roof plans (NFU 24, 25), viewed through the A3
// glass entry. Typical gallery, stair run and elevations are estimated.
import {at,distance,mix,edgeLoop,p3} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {armchair,plant,cascade,luminaire,terminal,dark,steel,warm} from './officeObjects.js';
const ivory=0xf2f0e7,panel=0xe8e2d4,graphite=0x383b3e,stone=0x9b9389;
const x0=-12.364,x1=13.462,back=-26.79,shaft=-24.893,wd=2.676,dp=2.644;
const lifts=[-9.906,-6.236,-2.566];
const stairZ=[-17.476,-15.622],ra=14.823,rb=19.313;
const voidPlan=[[-3.594,-6.514],[5.094,-6.514],[9.277,-19.687],[-3.594,-19.687]];
const cladding={side:'iIvory',soffit:'iIvory',under:0xe9e9e3,edge:0xefece3};
const capZ=shaft+dp*.5;

function stairCourt(f,o,levels,roof){
 const {k}=f;
 const l=-18.408,r=-14.69;
 const paths=[];
 for(const [j,b] of levels.entries()){
  const top=levels[j+1]||roof;
  const d=top-b;
  f.deck(x1,l,ra,r,b,0xe7e5dc,'iIvory',.19,[],cladding);
  for(const z of [l,r])f.wall(x1,z,20.969,z,b,top,.167,panel,'iIvory');
  f.wall(20.969,l,20.969,r,b,top,.171,panel,'iIvory');
  f.block(x1-.061,l-.049,x1+.066,r+.012,b+2.694,top,ivory,'iIvory');
  f.sign(x1-.082,r,x1-.082,l,b+2.867,.196,'安全出口  EXIT','#edfff3','#29664e',38);
  f.sign(14.548,l+.091,14.019,l+.091,b+1.526,.268,(j+1)+'F','#39413e','',47);
  if(j===0)f.deck(ra,l,20.969,r,b,0xaca89f,'iIvory',.231,[],cladding);
  if(j<levels.length-1){
   const half=b+d*.5,steps=Math.round(d/.325);
   f.deck(rb,l,20.969,r,half,0xd6d4cb,'iIvory',.193,[],cladding);
   for(const [q,z]of stairZ.entries()){
    const a=q?rb:ra,A=q?ra:rb,y=q?half:b,Y=q?top:half;
    f.stairs(a,z,A,z,1.779,y,Y,{count:steps,edge:false,depth:.164,stone:0xc9c6bc,stairsMat:'iIvory'});
    for(const s of [-1,1]){
     const v=z+s*.788;
     f.beam(a,y+.949,v,A,Y+.949,v,.028,steel,'iMetal');
     for(let i=0;i<=5;i++){
      const u=mix(a,A,i/5),h=mix(y,Y,i/5);
      f.ctr(u,h+.487,v,.043,.917,.043,steel,'iMetal');
     }
    }
   }
   f.block(ra,-16.573,rb,-16.525,b,top,ivory,'iIvory');
   luminaire(o,19.899,half+1.773,-17.018,.376,.591,.086);
   paths.push([14.14,stairZ[0]],[20.084,stairZ[0]],[20.084,stairZ[1]],[14.14,stairZ[1]]);
  }else{
   f.wall(ra,stairZ[0]-.8,ra,stairZ[0]+.84,b,b+1.161,.126,0xb4b9b6,'iIvory');
   f.deck(x1,l,20.969,r,roof-.047,ivory,'iIvory',.177,[],cladding);
  }
 }
 // Split QA at landings to isolate any controller issue to one stair turn.
 for(let j=0;j<levels.length-1;j++){
  const p=paths.slice(4*j,4*j+4),q=f.q(p);
  k.visits.push(['智园 A3 '+(j+1)+'层上行',[...f.p(12.326,stairZ[0]),levels[j]],[...q,f.p(12.327,stairZ[1])],levels[j+1]]);
  k.visits.push(['智园 A3 '+(j+2)+'层下行',[...f.p(12.327,stairZ[1]),levels[j+1]],[...q.reverse(),f.p(12.326,stairZ[0])],levels[j]]);
 }
}

function landings(f,o,levels){
 const {k}=f;
 // Three numbered cars face the gallery behind the visitor desk.
 for(let j=0;j<lifts.length;j++){
  const u=lifts[j],[x,z]=f.p(u,shaft);
  k.lifts.push({x,z,yaw:f.a,width:wd,depth:dp,label:'南山智园 A3 · '+(j+2)+' 号梯',levels:levels.map(b=>k.ground+b),interior:0xc3c0b4});
 }
 for(const [j,b]of levels.entries()){
  for(let i=0;i<lifts.length;i++){
   const u=lifts[i];
   for(const s of [-1,1]){
    f.ctr(u+s*1.132,b+1.272,capZ+.091,.294,2.536,.153,0x443738,'iMarble');
    f.ctr(u+s*1.273,b+1.315,capZ+.118,.023,2.632,.137,0xb3ab9e,'iMetal');
   }
   f.ctr(u,b+2.93,capZ+.079,2.567,.505,.155,0x4d3e3e,'iMarble');
   f.sign(u-.29,capZ+.163,u+.29,capZ+.163,b+2.923,.238,'②③④'[i],'#fffbe7','',47);
   if(!j){
    f.ctr(u,b+3.466,capZ+.044,2.571,.593,.132,0x4d3e3e,'iMarble');
    f.sign(u-.569,capZ+.119,u+.569,capZ+.119,b+3.301,.203,'-1 ~ 12F','#f8f4e7','',41);
   }
  }
  for(let i=0;i<=lifts.length;i++){
   const u=i?lifts[i-1]+wd*.5:x0,v=i<3?lifts[i]-wd*.5:x1;
   f.block(u,-26.416,v,capZ-.007,b,b+(j?3.19:3.886),panel,'iIvory');
   if(i===0||i===3)continue;
   const m=(u+v)*.5;
   f.ctr(m,b+1.762,capZ+.046,.671,.536,.091,0x463f3e,'iMetal');
   f.ctr(m,b+1.762,capZ+.096,.617,.481,.023,0xc9a287,'iIvory');
   f.sign(m-.29,capZ+.11,m+.29,capZ+.11,b+1.821,.074,'南 山 智 园','#5a442c','#f0e4d0',27);
   f.ctr(m,b+1.68,capZ+.111,.607,.077,.011,0xc35437,'iIvory');
  }
  f.ctr(-6.834,b+(j?3.216:3.865),-22.402,11.04,.214,2.491,ivory,'iIvory',0,false,true);
  for(let i=0;i<3;i++)luminaire(o,lifts[i],b+(j?3.09:3.741),-22.422,.436,.281,.127);
 }
}

function atrium(f,o,b,Y,j){
 const {k}=f;
 const edge=f.q(voidPlan);
 const apron=b-.721;
 f.deck(x0,back,x1,-2.52,b,0xe6e1d3,'iIvory',.707,[edge,...lifts.map(u=>f.rect(u-wd*.5,shaft-dp*.5,u+wd*.5,capZ))],cladding);
 f.wall(-3.608,-19.69,-3.608,-6.514,b-.056,Y+.013,.113,ivory,'iIvory');
 // Thin brushed-steel returns anchor the balustrade at each change of angle.
 edgeLoop(edge,(a,c,i)=>{
  if(i===3)return;
  k.wall(a,c,b,.102,.097,0xc0c5bd,'iMetal');
  k.wall(a,c,b+1.031,.039,.048,0xc1c7be,'iMetal');
  k.wall(a,c,apron-.038,.063,.094,0xb5b7ae,'iMetal');
  k.wall(a,c,b+.068,.986,.027,0xa3c8b9,'iPane');
  k.barrier(a,c,b,1.104,.08);
  const n=Math.round(distance(a,c)/1.664);
  for(let r=0;r<=n;r++){
   const p=at(a,c,r/n);k.box(p,b+.573,.017,.911,.017,0x9ca4a3,'iMetal');
  }
  for(let m=0;m<3;m++){
   const x=at(a,c,(m+.382)/3),z=at(a,c,(m+.622)/3);
   k.wall(x,z,apron+.114,.121,.071,0x727a77,'iMetal');
   for(let r=0;r<3;r++)k.wall(x,z,apron+.128+r*.031,.009,.083,0xb5bab8,'iIvory');
  }
 });
 for(const [x,z,w,d] of [[-.274,-4.8,1.383,.227],[4.764,-4.749,1.023,.216],[1.132,-21.566,1.121,.211],[6.337,-21.177,1.18,.213],[11.27,-18.991,.222,1.159],[11.017,-14.447,.208,1.148],[10.92,-9.912,.192,1.162],[9.145,-5.58,.21,1.176]]){
  luminaire(o,x,Y-.766,z,.418,w,d);
 }
 // Outer walls and grouped doors drawn only on the public side of the offices.
 for(const [u,v,U,V]of [[-11.381,-2.627,-6.812,-2.627],[-1.017,-2.627,2.741,-2.627],[4.377,-2.627,8.911,-2.627],[13.343,-7.854,13.343,-12.179],[13.343,-19.854,13.343,-23.2],[3.82,-23.526,8.402,-23.526]]){
  const a=f.p(u,v),c=f.p(U,V);
  k.wall(a,c,b+.223,2.215,.052,0xbec7b9,'iIvory');
  for(let m=0;m<=4;m++)k.wall(at(a,c,m/4),at(a,c,m/4+.005),b+.223,2.228,.094,steel,'iMetal');
  k.wall(a,c,b+2.443,.051,.099,steel,'iMetal');
  k.wall(a,c,b+.124,.082,.091,steel,'iMetal');
 }
 for(const x of [1.03,8.896]){
  f.ctr(x,b+1.21,-23.392,1.213,2.413,.116,0xb8b9ab,'iIvory');
  f.ctr(x+.44,b+1.086,-23.273,.179,.047,.081,0x8b8a82,'iMetal');
  f.sign(x-.27,-23.313,x+.27,-23.313,b+2.126,.103,'办公区','#ebece1','#5c6763',38);
 }
 if([1,2,4,7,10].includes(j)){
  for(const x of [3.047,6.116]){
   k.cyl(f.p(x,-21.041),b+.638,.042,.69,graphite,'iMetal');
   k.cyl(f.p(x,-21.041),b+.949,.34,.048,0xbcae99,'iWood',false,true);
   k.solidBox(f.p(x,-21.041),b+.39,.394,.773,.394,f.a);
  }
  for(const x of [10.31,12.27])plant(f,x,b,-22.328,1.17,j*147+Math.round(x*19));
 }
 if([2,5,8,11].includes(j)){
  for(const [x,X]of [[-3.372,-1.332],[2.143,4.335],[7.548,8.979]]){
   f.block(x,-19.94,X,-19.618,Y-.911,Y-.682,0xafb9a3,'iIvory',false,false);
   cascade(f,x,-19.488,X,-19.488,Y-.826,12,j*319+Math.round(92*x));
  }
  cascade(f,7.899,-15.991,7.328,-14.507,Y-.83,9,729*j);
  cascade(f,6.187,-10.316,5.719,-8.667,Y-.83,8,219*j);
 }
}

function entranceHall(f,o,y,top){
 const {k}=f;
 f.deck(x0,back,x1,-.034,y,0x897b72,'iFloor',.302,[],cladding);
 for(const s of [-1,1]){
  f.ctr(11.925*s,y+2.134,-.045,.68,4.342,.404,panel,'iIvory',0,false,true);
  f.ctr(11.719*s,y+2.106,.101,.123,4.2,.194,dark,'iMetal');
 }
 f.block(11.841,-.151,x1,.044,y,top,ivory,'iIvory');
 f.block(x0,-.214,-11.63,.013,y,top,ivory,'iIvory');
 f.ctr(0,top-.293,-1.183,25.81,.561,3.168,ivory,'iIvory',0,true,true);
 // The white service desk covers the left core, leaving the lift lane open.
 f.block(-8.021,-19.74,-3.615,-14.739,y,top,panel,'iIvory');
 f.block(-3.697,-19.823,x1,-19.608,y,top,panel,'iIvory');
 f.block(-8.231,-13.119,-3.553,-12.338,y+.082,y+1.092,0xf9f5ee,'iIvory');
 f.block(-8.262,-13.054,-3.568,-12.317,y+.017,y+.098,0x5b544c,'iMetal');
 f.ctr(-7.176,y+.596,-12.303,.899,.648,.036,0x706f6c,'iMetal');
 f.sign(-6.245,-12.296,-4.249,-12.296,y+.658,.212,'服 务 台   INFO','#6c6556','',39);
 f.ctr(-4.417,y+1.164,-12.76,.446,.132,.347,dark,'iMetal');
 f.ctr(-4.415,y+1.428,-12.819,.748,.442,.057,dark,'iMetal',-.09);
 f.ctr(-6.964,y+1.186,-12.739,.693,.211,.286,0xe3e3df,'iIvory');
 f.sign(-7.245,-12.589,-6.699,-12.589,y+1.197,.084,'来访登记','#525951','',38);
 for(const x of [-8.948,-3.113])plant(f,x,y,-12.445,1.246,518+Math.round(75*x));
 f.ctr(-3.437,y+1.028,-14.924,.097,2.028,.078,steel,'iMetal');
 f.ctr(-3.208,y+1.184,-14.802,.666,1.491,.084,0x419dd0,'iMetal');
 f.sign(-3.454,-14.751,-2.943,-14.751,y+1.311,.116,'A3','#ffffff','',48);
 f.sign(-5.547,-14.652,-4.678,-14.652,y+2.652,.441,'A3','#c7beaa','',53);
 k.action(f.p(-5.795,-12.414),y+1.016,'查看 · 访客导引',()=> '左后方乘客梯前往各层公共回廊，右侧等候区旁有步行楼梯。');
 terminal(f,-11.669,y,-8.251,Math.PI*.5,false);
 terminal(f,3.172,y,-19.195,0,true);
 plant(f,4.732,y,-18.993,1.372,438);
 for(const x of [7.443,8.811]){
  f.ctr(x,y+1.19,-19.539,1.321,2.389,.072,0xb9b9aa,'iIvory');
  f.ctr(x+.472,y+1.164,-19.453,.197,.048,.065,steel,'iMetal');
  f.sign(x-.29,-19.486,x+.29,-19.486,y+1.914,.071,'工作间','#edeedb','#548571',31);
 }
 f.ctr(7.991,y+2.783,-19.487,.442,.175,.115,0x5a8653,'iIvory');
 f.sign(7.77,-19.427,8.212,-19.427,y+2.783,.151,'出口','#ffffff','#227541',38);
 for(const x of [-10.473,-11.771,12.062])plant(f,x,y,-1.088,1.146,Math.round(213*x));
 for(const z of [-7.181,-12.076]){
  for(const side of [-1,1])for(let n=0;n<3;n++)armchair(f,8.603+1.232*side,y,z+.698*(n-1),side*Math.PI/2,1,0xf0e9d4);
  f.ctr(8.603,y+.457,z,.781,.062,1.478,0xc99c69,'iWood',0,true,true);
  for(const s of [-1,1])for(const t of [-1,1])f.ctr(8.603+s*.331,y+.224,z+t*.687,.044,.441,.044,dark,'iMetal');
  k.solidBox(f.p(8.603,z),y+.200,.715,.4,1.41,f.a);
  k.shadow(f.p(8.601,z),y,1.454,1.83,f.a);
 }
 // Parcel cubbies and brushed pulls on six rows.
 f.block(12.769,-12.751,13.415,-9.367,y,y+2.232,0xa9aa9f,'iMetal');
 for(let i=0;i<6;i++)for(let j=0;j<7;j++){
  const z=-12.454+i*.554,h=y+.225+j*.299;
  f.ctr(12.748,h,z,.061,.279,.533,j===6?0xebe8d8:0xc1bfb0,'iMetal');
  f.ctr(12.702,h+.049,z+.014,.074,.034,.186,0x5b584f,'iMetal');
 }
 plant(f,12.074,y,-13.735,1.419,931);
 for(const x of [-10.347,-6.934,-3.598,-.262,3.182,6.309,9.822,12.131]){
  for(let i=0;i<5;i++){
   const z=-2.212-i*4.006;
   if(x>-3.69&&x<8.984&&z<-6.513)continue;
   luminaire(o,x,top-.74,z,.802,x>9||x<-9?1.048:.137,.136);
  }
 }
 for(let i=0;i<3;i++)luminaire(o,1.343+i*3.471,top-.767,-20.451,.621,.637,.156);
}

export function makeCourtyard(city,t){
 const o=t.public,{y,f}=o,{k}=f,levels=[y,...Array.from({length:t.n-1},(_,j)=>t.level(j+1))];
 const Y=t.wallTop;
 for(const [j,b]of levels.entries()){
  const top=levels[j+1]||Y;
  f.wall(x0,back,x1,back,b,top,.196,panel,'iIvory');
  f.wall(x0,back,x0,j?-2.431:.093,b,top,.137,panel,'iIvory');
  f.wall(x1,-18.386,x1,back,b,top,.154,panel,'iIvory');
  f.wall(x1,-14.708,x1,j?-2.434:.09,b,top,.157,panel,'iIvory');
  if(j){
   f.wall(x0,-2.5,x1,-2.5,b,top,.155,panel,'iIvory');
   atrium(f,o,b,top,j);
   if(j===levels.length-1){
    f.deck(x0,-26.661,x1,-2.54,top-.026,ivory,'iIvory',.228,[f.q(voidPlan)],cladding);
   }
  }
 }
 entranceHall(f,o,y,levels[1]);
 stairCourt(f,o,levels,Y);
 landings(f,o,levels);
 f.spawn('南山智园 A3 · 中庭',.003,-3.361,y,1.558,-18.685,y+4.267);
 f.spawn('南山智园 A3 · 三层回廊',6.783,-20.485,levels[2],.093,-6.844,levels[2]-.918);
 const visit=(label,p,b,targets,h=b)=>k.visits.push([label,[...f.p(...p),b],f.q(targets),h]);
 const start=f.p(.018,4.292),street=k.H(...start)-k.ground;
 visit('智园 A3 · 入馆',[.018,4.292],street,[[.014,-4.434],[-5.181,-10.994]],y);
 visit('智园 A3 · 出馆',[-5.181,-10.994],y,[[.006,-4.434],[.018,4.292]],street);
 visit('智园 A3 · 接待至客梯',[-5.181,-10.994],y,[[-10.404,-11.034],[-10.411,-21.574],[-6.148,-21.689]]);
 visit('智园 A3 · 等候至楼梯',[.014,-4.434],y,[[4.95,-5.608],[4.949,-16.361],[12.788,-17.199]]);
 const around=[[-6.149,-21.697],[11.469,-21.693],[11.461,-5.349],[-7.174,-4.451],[-9.455,-19.548],[-6.141,-21.757]];
 for(const n of [1,2,6,11])visit('智园 A3 '+(n+1)+'层环廊',around[0],levels[n],around.slice(1));
}
