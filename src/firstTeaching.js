import {schoolOptics} from './zhihuaOptics.js';
import {T,D,V,col,H,PI,TAU,point,relative,rng,clamp,dst,addBox,addSeat,spawn,standard,signal as U,lerp,lightDot,edges,landmarkGroup} from './base.js';
import {Batch,Soup,sign,block,place,paintTexture,CN} from './geom.js';
import {collegeKit} from './college.js';
import {support} from './seminar.js';
import {firstFacade,frontWall} from './lectureWall.js';
import {line} from './architecture.js';
import {bench,bin,local} from './streets.js';
const White=0xe2e1d9,yellow=0xe7bb73,gray=0x777b79,black=0x393c40;
// Two independently oriented wings. Local axes follow the longitudinal
// corridor, then the direction across each room bank.
export const A=-.457,B=A+.2179,F=[.054,4.769,9.297,13.567,17.821,22.067];
export const P=(u,t)=>point(-320.983,152.79,A,u,-t);
export const Q=(u,t)=>point(...P(4.073,51.622),B,u,-t);
function sideFlights(c,rightWing){
 const {P,rect,para,b,k,box,wall,steps,rail,floor,holes,inside,trim,a}=c;
 const u=rightWing?50.263:49.132,x=4.442,t=10.672,len=6.729,w=x*.5;
 const max=5;
 holes.push({rect:rect(u,t,u+x,t+len+1.853),from:1,to:max-1});
 for(let j=0;j<max-1;j++){
   let y=F[j],top=F[j+1],mid=(y+top)*.5,n=Math.ceil((top-y)/.343);
   steps(P(u+w*1.5,t-.033),P(u+w*1.5,t+len),y,mid,w-.067,{n,rails:false,riser:White});
   steps(P(u+w*.5,t+len+.021),P(u+w*.5,t-.025),mid,top,w-.068,{n,rails:false,riser:White});
   for(let [X,low,high] of [[u,top,mid],[u+w-.081,top,mid],[u+w+.031,y,mid],[u+x-.012,y,mid]]){
    rail(P(X,t),P(X,t+len),low,1.103,0x464c4d,{to:high,pitch:.141});
    b.beam('white',para(X,t,low-.071),para(X,t+len,high-.071),.231,.146,White);
    if(j<2&&(X===u||X>u+x-.1))b.beam('white',para(X,t,low+.46),para(X,t+len,high+.46),1.009,.122,White)
   }
   floor([rect(u,t+len-.02,u+x,t+len+1.853)],mid,'outdoorFloor',{depth:.246});
   for(let X of [u,u+x]){
    rail(P(X,t+len),P(X,t+len+1.851),mid,1.101,0x494e51);
    if(j<2)wall(P(X,t+len),P(X,t+len+1.851),mid-.17,mid+.96,'white',White,.126,false)
   }
   rail(P(u,t+len+1.79),P(u+x,t+len+1.79),mid,1.105,0x484d4f);
   if(j<2)wall(P(u,t+len+1.797),P(u+x,t+len+1.797),mid-.19,mid+.96,'white',White,.126,false);
   for(let i of [-1,1]){
      trim.box('tint',...para(u+x*.5+i*.681,t+len+.983,mid-.307),1.184,.107,.393,a,0xb8bdb7,false,false);
      trim.box('luminaire',...para(u+x*.5+i*.681,t+len+.983,mid-.366),1.02,.017,.229,a,0xf7f7f5,false,false)
   }
 }
 rail(P(u+w,t),P(u+x,t),F[4],1.16,black);
 for(let j=1;j<max;j++){
   rail(P(u,t),P(u,t+len+1.852),F[j],1.143,black);
   rail(P(u,t+len+1.852),P(u+x,t+len+1.852),F[j],1.143,black);
   rail(P(u+x,t+len+1.852),P(u+x,t),F[j],1.143,black);
 }
}
function rooms(L,R){
 const {rect:annex}=support(L),{rect:annexR}=support(R);
 L.room(107,27.2,10.62,40.967,24.587,'north',{back:'inside',double:true});
 L.room(108,14.176,10.62,27.199,24.587,'north',{back:'inside',side:-1,double:true});
 for(let [i,t,T]of [[110,28.615,41.126],[111,41.126,53.695]])
    L.room(i,24.219,t,38.756,T,'west',{back:'inside',double:true});
 let low=[12.566,20.611,28.687,40.076];
 for(let i=0;i<3;i++){
   R.room(123+i,low[i],16.928,low[i+1],27.03,'south',{side:-1,back:'glazed',double:true});
   if(i<2)R.room(120+i,low[i],6.371,low[i+1],13.643,'north',{side:1,back:'inside',double:i===0});
 }
 for(let i=0;i<3;i++)annex(0,14.34+4.291*i,6.736,14.34+4.291*(i+1),10.339,'south',{style:'office',rear:true,label:String(101+i)});
 annex(0,27.272,6.56,38.221,10.339,'south',{style:'office',rear:true,label:'104'});
 annexR(0,28.758,6.782,39.713,13.654,'north',{style:'table',rear:true,label:'122'});
 annex(0,5.293,22.643,11.144,28.347,'south',{style:'office',rear:true,label:'109'});
 L.room(201,33.589,7.587,41.251,14.31,'north',{back:'inside',side:1,double:true});
 L.room(202,25.882,7.587,33.589,14.31,'north',{back:'inside',side:1,double:true});
 annex(1,17.363,7.638,25.839,14.302,'north',{style:'table',rear:true,label:'203'});
 L.room(204,21.691,22.167,33.377,29.862,'south',{back:'inside',side:-1,double:true});
 for(let i=0;i<4;i++){
   let U=12.979+i*7.922;
   R.room(224+i,U,16.928,U+7.922,27.03,'south',{side:-1,back:'glazed',double:true});
   if(i<3)R.room(220+i,U,5.847,U+7.922,13.613,'north',{side:1,back:'inside'});
 }
 annexR(1,36.78,6.342,42.761,13.666,'north',{style:'office',rear:true,label:'223'});
 // Every 300/400/500 series classroom follows the two banks and gap sizes
 // in the university diagrams. The four broadcast rooms have no public capacity.
 const left=[5.33,15.978,23.86,31.727,39.757,47.793,59.651],inner=[15.199,23.126,31.055,38.861,46.788,58.739],right=[12.788,20.848,28.903,36.97,49.632];
 for(let j of [2,3,4]){
  let N=(j+1)*100;
  for(let i=0;i<6;i++){
    let top=i===5&&j>2?56.298:left[i+1];
    L.room(N+6-i,left[i],.495,top,10.619,'north',{side:i===4&&j===2?0:1,double:true,back:'glazed'})
  }
  for(let i=0;i<5;i++){
    let top=i===4&&j>2?55.751:inner[i+1];
    L.room(N+11-i,inner[i],20.886,top,27.996,'south',{side:-1,back:'glazed'})
  }
  for(let i=0;i<4;i++){
    const u=right[i],U=right[i+1];
    R.room(N+20+i,u,.248,U,10.957,'north',{side:i===0&&j===2?0:1,back:'glazed',double:true});
    R.room(N+24+i,u,16.777,U,27.097,'south',{side:-1,back:'glazed',double:true})
  }
 }
 for(let j of [1,2,3,4]){
   for(let i=0;i<4;i++){
     let code=100*(j+1)+[5,12,12,12][j-1]+i,T=27.911+3.932*i;
     if((i===0||i===3)&&(j===2||j===4))L.room(code,4.451,T,12.649,T+3.9,'east',{back:'inside'});
     else annex(j,4.456,T,12.636,T+3.902,'east',{style:'office',label:String(code),rear:true})
   }
 }
}
function grandStair(L,R){
 const {k,b,inside,trim,f,ground,deck,rail,steps,box,wall,planter,rect,para,spot,panel,floor}=L;
 const low=F[0],top=F[1],split=low+(top-low)*.51,middle=44.762;
 const spans=[[57.651,50.301,low,split],[48.991,41.721,split,top]];
 for(let [u,U,y,Y]of spans){
    steps(P(u,middle),P(U,middle),y,Y,12.424,{rails:false,n:15,edge:gray,riser:0x9c9e98});
    for(let sign of [-1,1]){
      let t=middle+sign*6.188;
      b.beam('white',para(u,t,y+.137),para(U,t,Y+.137),.498,.373,0xd3d2c8);
      rail(P(u,t),P(U,t),y,1.006,0x707473,{to:Y,pitch:.193})
    }
 }
 floor([rect(48.942,middle-6.229,50.321,middle+6.229)],split,'inStone');
 for(let sign of [-1,1])rail(P(48.988,middle+sign*6.18),P(50.316,middle+sign*6.18),split,1.006,gray);
 for(let [i,sign]of [-1,1].entries()){
   const widths=i===0?[6.385,4.631,3.314]:[5.515,6.321,6.757];
   for(let j=0;j<3;j++){
     let h=.896+1.34*(2-j),name='shrub',w=widths[j],u=44.51+5.68*j;
     let C=P(u,middle+sign*(6.546+w*.5));
     k.planter(C,low,5.626,w,A,name,{h,c:0xa1a197});
     for(let l of [-1.41,1.45]){
      let z=middle+sign*(6.523+w*.5);
      let [x,y0,Z]=para(u+l,z,low+h+.032);
      D.extraTrees.push([x,Z,5,1.28+r0(j),1.64,y0,false])
     }
   }
 }
 function r0(n){return [.182,-.039,.345][n]}
 // Front podium, broad entry steps and the sloping accessible approach.
 for(let [t,T,x,z]of [[.538,28.352,59.851,6.28],[65.011,90.323,59.987,7.48]]){
  const m=(t+T)*.5,st=(T-t)*.5,v=F[0],X=x+z*.772,lo=H(...P(X,m))-ground+.008;
  floor([rect(x-.02,t,x+.922,T)],v,'inStone',{depth:1.328});
  steps(P(X,m),P(x+.906,m),lo,v,T-t,{n:Math.round((v-lo)/.16),rails:false,riser:0xd7d3c7});
  for(let Z of [t,T]){
   rail(P(x+.938,Z),P(X,Z),v,1.01,0x69706f,{to:lo,pitch:.104});
   wall(P(x-.115,Z),P(x+.925,Z),-1.2,v,'grout',0xbfbdb4,.234,false)
  }
 }
 // These two edges have independent inclines and a central open path.
 for(let [t,T,X]of [[28.328,38.563,60.63],[50.97,65.024,62.431]]){
  let C=(t+T)*.5;
  floor([rect(59.65,t,X,T)],low,'inStone',{depth:1.363});
  wall(P(X,t),P(X,T),-1.23,low,'white',0xbab8b2,.238);
  rail(P(X,t),P(X,T),low,1.012,gray,{pitch:.112})
 }
 let last=[60,44.76],start=[72.431,44.76];
 k.slash(P(...start),P(...last),H(...P(...start))-ground+.029,F[0],6.23,{rails:true,edge:0x676d6d});
 for(let side of [-1,1]){
    let t=44.76+side*3.173;
    rail(P(60,t),P(60,44.76+side*6.222),low,.996,gray,{pitch:.118})
 }
 for(let t of [18.612,26.188,60.117,85.886])bench(inside,...para(57.794,t,low),A-PI/2,'坐在架空层');
 spot('大台阶',P(58.747,44.856),F[0],P(40.324,44.689),6.792,{kind:'建筑',desc:'两翼之间的露天台阶通往二楼平台。'});
 spot('二楼平台',P(39.54,43.64),F[1],P(61.074,45.425),3.12)
}
export function firstTeaching(parent,climate){
 const home='第一教学楼',key='533170982';
 const L=collegeKit(home,key,{school:'index',angle:A,P,levels:F});
 L.k.firstClimate=climate;
 const R=collegeKit(home,key,{school:'index',angle:B,P:Q,k:L.k,lifts:L.lifts,holes:L.holes,levels:F});
 const {k,ground,deck,poly,rect,box,wall,b,trim,inside,f,r,front,facade,rail,spot,panel,para,shaft}=L;
 const W=59.842,tl=28.362,tr=27.462;
 const end=54.307,outer=60.231;
 const outline=[P(0,.221),P(0,tl),Q(.04,0),Q(.04,tr),Q(outer,tr),Q(end,0),Q(12.221,0),P(17.03,tl),P(W,tl),P(W,.221)];
 const plinth=[P(-.2,.22),P(-.2,tl),Q(-.241,0),Q(-.241,tr),Q(60.443,tr),P(60.031,91.329),P(60.031,44.14),P(59.867,.22)];
 const balcony=[P(0,.221),P(0,tl),Q(.04,0),Q(.04,tr),Q(55.652,tr),Q(55.652,5.879),Q(53.76,0),Q(41.698,0),P(41.773,59.574),P(41.778,30.188),P(40.179,tl),P(54.357,tl),P(54.357,.221)];
 L.stair(1.239,11.604,3.797,6.954);
 L.elevator(3.67,22.492,2.69,2.902,'A 区电梯');
 R.stair(3.437,11.707,3.901,6.993);
 R.elevator(9.461,15.19,2.74,3.124,'B 区电梯');
 sideFlights(L,false);sideFlights(R,true);
 // The long voids beside the upper walkways supply the daylight on the third to fifth floors.
 const voids=[rect(18.842,13.884,44.88,17.542),R.rect(17.41,13.587,43.331,14.349)];
 for(let j=0;j<=5;j++){
   let q=j===0?plinth:j===1?balcony:outline;
   deck(j>=2&&j<5?[q,...voids]:[q],j,j===5||j===1?'outdoorFloor':'indoorFloor',{depth:j?.278:1.291});
   if(j>=2&&j<5)for(let ring of voids)for(let e of edges(ring))rail(e.p,e.q,F[j],1.124,gray);
   if(j===1){
     for(let [p,q]of [[P(41.744,30.054),P(41.744,38.466)],[P(41.744,50.998),P(41.733,59.568)],[P(54.371,28.299),P(40.19,28.299)],[Q(41.701,.061),Q(end,.061)]])rail(p,q,F[1],1.155,gray)
   }
 }
 rooms(L,R);grandStair(L,R);
 firstFacade(L,R);
 frontWall(L,R);
 for(let j=0;j<5;j++){
   const lo=F[j],top=F[j+1]-.28;
   for(let [c,u,v]of [[L,6.521,16.636],[R,9.53,20.71]]){
     const p=c.P(u,v);
     box('white',p,.608,.618,lo,F[j+1],0xe9e4d8,c.a,true);
     panel((j+1)+'F','第一教学楼',c.P(u,v-.331),lo+1.685,.548,.541,c.a,{color:'#167167',pixels:144})
   }
   for(let t=30.5;t<54;t+=3.951){
     f.ceiling(P(14.861,t),top,A,1.214,.211);
     if(j>=2)f.ceiling(P(2.623,t),top,A,.211,1.292)
   }
   for(let [c,coords]of [[L,j>=2?[12.41,19.11]:j===1?[16.984,20.378]:[26.342,4.511]],[R,j>=2?[12.445,15.521]:[15.231,4.317]]]){
     for(let u=11.688;u<57;u+=3.711){
       for(let t of coords)if(u<47.5||u>55.625)f.ceiling(c.P(u,t),top,c.a,1.472,.259);
     }
   }
   if(j>1){
    for(let x of [17.021,28.664,41.373,55.91])for(let c of [L,R]){
      if(x>49&&c===R)continue;
      let tt=c===L?18.255:14.878;
      if(c===L&&x<45.5)bench(inside,...c.para(x,tt,lo),c.a,'在走廊坐下')
    }
    for(let [c,u,z]of [[L,15.693,12.13],[R,46.233,12.047]])c.f.foliage(c.P(u,z),lo,1.622)
   }
 }
 f.board(P(45.424,24.304),F[0],A-PI/2,2.451,['第一教学楼','5 F|501 – 515　520 – 527','4 F|401 – 411　420 – 427','3 F|301 – 315　320 – 327','2 F|201 – 208　220 – 227','1 F|107 – 111　120 – 125'],{h:2.886,action:'教学楼楼层导览'});
 f.reception(P(10.219,38.238),F[0],A-PI/2,4.982,'第一教学楼','LECTURE HALL 1');
 for(let e of edges(outline))wall(e.p,e.q,F[5],F[5]+.821,'white',0xd4d3cc,.219);
 for(let c of [L,R]){
  let x=c===L?3.541:6.921;
  box('white',c.P(x+1.032,16.542),6.847,12.546,F[5],F[5]+2.392,0xe9e9df,c.a,true);
  for(let i=0;i<12;i++)box('tint',c.P(x-2.492,16.526),.248,6.593,F[5]+.317+.121*i,F[5]+.407+.121*i,0x555f60,c.a,false)
 }
 spot('A 区入口',P(72.384,14.334),H(...P(72.384,14.334))-ground,P(47.671,14.382),6.778,{kind:'建筑'});
 spot('B 区入口',P(74.017,75.614),H(...P(74.017,75.614))-ground,Q(44.021,17.514),7.414,{kind:'建筑'});
 spot('A 区电梯厅',P(3.67,19.571),F[0],P(3.67,21.959),1.42);
 spot('B 区电梯厅',Q(9.44,12.302),F[0],Q(9.44,14.538),1.643);
 spot('上层走廊',P(20.743,19.628),F[3],P(40.186,18.956),F[3]+1.66);
 schoolOptics('index');
 return L.finish(parent,climate,[],1107)
}
