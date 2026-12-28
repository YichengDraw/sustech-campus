import {PI} from '../science/kit.js';
import {G,F,human,west,east,center,oriented} from './frame.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {switchback,shaft,stairSlot,liftSlot,portal} from './corridors.js';
import {rect,roof,rafter} from './roofs.js';

const specs={
 A:{stair:22.486,lift:29.863,front:26.196,open:[21.9,31.85],notch:[.253,21.8],gap:[0,6.17],bays:[0,6,14.1,22.2,30.3,38.4]},
 B:{stair:24.686,lift:33.408,front:28.337,open:[24.3,32.4],notch:[.244,24.3],bays:[0,8.1,16.2,24.3,32.4,40.5]},
 C:{stair:12.817,lift:8.155,front:11.322,open:[6.65,16.5],notch:[16.6,38.16],gap:[32.23,38.4],bays:[0,8.1,16.2,24.3,32.4,38.4]}
};
export function wingSpec(t){
 const w=specs[t.key],levels=[F(t,1),F(t,2),F(t,3)];
 const stair={x:w.stair,z:8.946,width:1.59,run:3.404,landing:1.641,dir:1};
 const lift={x:w.lift,z:10.185,w:2.682,d:2.602,label:t.label};
 return {...w,lift,stair,levels,stamp:t.key==='B'}
}
export function wings(K,art,doors,far=false){
 for(let t of human){
   const k=oriented(K,t),data=wingSpec(t);
   if(far){shell(k,data,null,true);continue}
   shell(k,data,doors);
   group(k,t.label+' · 走廊',[0,0,t.w,14.4],F(t,1),F(t,3)+5,24,()=>interior(k,data,art,doors),6.53);
   group(k,t.label+' · 电梯和楼梯',[data.stair.x-7,6.3,data.stair.x+11,14.4],F(t,1),F(t,3)+5,12,()=>{
     switchback(k,data.stair,data.levels,art);
     shaft(k,data.lift,data.levels)
   },4)
 }
 bridge(K,far)
}
function shell(k,d,doors,far=false){
 const {t}=k,{w,dy}=t,[bas,e2,e3]=d.levels;
 const n=t===west,c=t===center;
 // Sections 4-4 through 6-6 give 4 m landings and +8.680 to +14.400 m sloping eaves.
 const H=(x,z)=>bas+8.68+(z+1.5)*5.72/16.93;
 const [na,nb]=d.notch,L=-.415,R=w+.415;
 const north=-1.524,south=15.421;
 const profile=[[L,north],[R,north],[R,south],[L,south]];
 const edge=-.091,rim=4.91;
 const notch=[[L,north],[R,north],[R,south],[L,south]];
 if(far){
   roof(k,profile,H,{lod:true});
   k.block('pier',0,.022,w,14.415,bas-.3,e3+.11,white);
   k.block('steel',0,-.097,w,.022,bas+.06,e3-.206,0x435963);
   for(let h of [e2-.82,e3-.82])k.block('wood',0,-.283,w,-.115,h-.612,h+.612,cedar);
   for(let z of [14.465])k.box('matt',w*.5,(e3+H(0,z))*.5,z,w,H(0,z)-e3,.169,pearl);
   for(let x of [0,w])k.face('pier',[x,e3,0],[x,e3,14.4],[x,H(x,14.4),14.4],[x,H(x,0),0],pearl);
   return
 }
 roof(k,rect(L,north,R,edge),H,{trim:[2],seam:false});
 // Rectangular strips keep the opening free and use identical material coordinates along every join.
 roof(k,[[L,rim],[R,rim],[R,south],[L,south]],H,{trim:[0]});
 roof(k,rect(L,edge,na,rim),H,{trim:[0,2]});
 roof(k,rect(nb,edge,R,rim),H,{trim:[0,2]});
 // Roof gable, surface rainwater pipes and the side openings connecting the terraces.
 for(let x of [0,w]){
   const goes=c||(n?x===w:x===0);
   for(let i=0;i<3;i++){
     const y=d.levels[i],near=k.axis(x,0,x,14.4),bottom=goes?6.397:7.67;
     if(goes){
       cutwall(k,near,y,i<2?4:.779,[[6.381,8.817,2.949]],white,.244,'plaster',false);
       if(i===2)k.box('plaster',x,y+2.833,7.605,.24,.214,2.443,white)
     }else{
       const cut=i===1?[[.1,6.65,3.42],[7.136,8.92,3.23]]:[[7.136,8.92,3.26]];
       cutwall(k,near,y,i<2?4:.779,cut,white,.233,'plaster',false);
       glassBay(k,near,7.136,8.92,y,3.274,{base:i===2?1.457:.481,pitch:.915,glazing:'window'});
       if(i===1){
         glassBay(k,near,.095,6.65,y,3.447,{base:.052,pitch:1.77});
         let v=x===0?-1:1;
         plane(k,Math.min(x,x+v*1.04),.2,Math.max(x,x+v*1.04),6.69,y-.213,y+.023,concrete);
         railing(k,k.axis(x+v*.988,.163,x+v*.988,6.666),y+.017,1.101);
         for(let z of [.164,6.664])railing(k,k.axis(x,z,x+v*.988,z),y+.017,1.101);
         k.block('pier',Math.min(x,x+v*1.126),.107,Math.max(x,x+v*1.126),6.827,y+3.409,y+3.64,white)
       }
     }
   }
   const opening=goes?[6.381,8.817,2.925]:[7.136,8.92,3.248];
   for(let [u,v,depth] of [[0,opening[0],.739],[opening[0],opening[1],opening[2]],[opening[1],14.47,.739]]){
     const l=x-.122,r=x+.122;
     const ht=z=>H(x,z)-.273;
     for(let xx of [l,r]){
       const p=[xx,e3+Math.min(depth,ht(u)-e3-.01),u],q=[xx,e3+depth,v],a=[xx,ht(u),u],b=[xx,ht(v),v];
       k.face('pier',p,q,b,a,white,k.uv((v-u)/3.36,(ht(v)-e3-depth)/4.66))
     }
     if(depth<1)k.collision(x,e3+1.287,mid(u,v),.239,2.576,v-u)
   }
   k.box('steel',x+(x===0?-.148:.148),mid(bas,e3),.444,.109,8.027,.103,anod)
 }
 // A shaded, fully glazed elevation towards each courtyard. Horizontal spandrels support vertical timber blades.
 for(let i=0;i<2;i++){
   const y=d.levels[i],a=d.open[0],b=d.open[1],entry=k.axis(b,0,a,0);
   const start=t===west?6.06:0,end=t===east?32.32:w;
   const gl=(l,r,real=false)=>{
     const f=k.axis(r,0,l,0);
     glassBay(k,f,0,r-l,y,3.712,{pitch:1.352,transom:2.69,glazing:real?'window':'glass',bar:0x41494b,weight:.062})
   };
   gl(start,a,c&&i===0);gl(b,end,false);
   if(i===0)portal(k,entry,b-d.front,2.62,y,3.692,t.label+'入口',doors);
   else glassBay(k,entry,0,b-a,y,3.718,{pitch:1.362});
   k.box('soffit',mid(start,end),y+3.5,.018,end-start,.974,.21,0x535151);
   const band=k.axis(end,-.054,start,-.054);
   shutters(k,band,0,band.L,y+2.644,i?1.278:1.412,.207,.188,0x995636,.077,.212);
   k.box('steel',mid(start,end),y+2.624,-.268,end-start,.071,.191,0x5f6264);
   if(t!==center){
     const [l,r]=d.gap,zz=4.916;
     glassBay(k,k.axis(r,zz,l,zz),0,r-l,y,3.747,{pitch:1.534});
     wall(k,[c||n?r:l,.087],[c||n?r:l,zz],y,4,.157,white);
     k.block('plaster',l,-.05,r,zz-.077,y,y+.779,white,true);
     if(i===1)railing(k,k.axis(l,0,r,0),y+.712,.456);
     k.box('matt',mid(l,r),y+3.858,mid(0,zz),r-l,.234,zz,0xe4e4e1)
   }
 }
 // Full-width rear classroom walls, tilt windows, recesses and the repeating concrete lintel.
 const rear=k.axis(0,14.383,w,14.383);
 for(let i=0;i<3;i++){
   const y=d.levels[i],head=i===2?H(0,14.4)-.271:y+4;
   let edge=0;
   const fill=(a,b,l,r)=>{if(b>a+.02&&r>l+.02)rear.box('plaster',mid(a,b),mid(l,r),0,b-a,r-l,.234,white,true)};
   for(let j=0;j<d.bays.length-1;j++){
     const x=d.bays[j],X=d.bays[j+1],cen=mid(x,X);
     const open=i===2&&c&&(j===1||j===2);
     let slot=j===(n?3:c?3:1)?1.135:(j===0&&!n||j===4&&n)?2.815:4.375;
     const l=cen-slot*.5,r=cen+slot*.5,b=slot<2?1.52:.884,top=slot<2?2.651:3.096;
     fill(edge,l,y,head);fill(l,r,y,y+b);fill(l,r,y+top,head);
     glassBay(k,rear,l,r,y+b,top-b,{offset:-.035,pitch:1.03,transom:1.685,glazing:open?'window':'glass',weight:.066});
     rear.box('pier',cen,y+b-.061,.085,slot+.183,.119,.304,0xd0d1ce);
     rear.box('seal',cen,y+top-.052,.084,slot+.047,.103,.046,0x606666);
     edge=r
   }
   fill(edge,w,y,head);
 }
 if(t!==east)k.block('flag',-.153,-.143,w+.151,14.624,bas-(t===west?2.762:.637),bas-.03,0xafb2ae,true);
 else k.block('flag',-.153,-.143,w+.151,14.624,bas-.425,bas-.034,concrete,true);
 const overlook=k.axis(nb,5.794,na,5.794),tx=nb-na;
 {
   const slots=c?[[1.51,3.089],[tx-7.06,tx-5.495]]:[[tx*.5-.907,tx*.5+.907]];
   let s=0;
   for(let [a,b] of slots){
     glassBay(k,overlook,s,a,e3,2.624,{pitch:1.25});
     doors.pair(overlook,mid(a,b),b-a,c?'B 栋三层露台':t.label+'露台',false,e3);
     s=b
   }
   glassBay(k,overlook,s,tx,e3,2.63,{pitch:1.235});
 }
 const mg=H(0,5.794)-.249;
 if(mg>e3+2.623)overlook.box('soffit',tx*.5,mid(mg,e3+2.621),-.008,tx,mg-e3-2.622,.157,anod);
 for(let [a,b] of [[0,na],[nb,w]])if(b-a>.043){
   const closed=k.axis(b,5.81,a,5.81);
   glassBay(k,closed,0,b-a,e3,2.7,{base:.883,pitch:1.562,glazing:'glass'});
   k.box('plaster',mid(a,b),mid(e3+2.7,H(0,5.8)-.268),5.81,b-a,H(0,5.8)-e3-2.95,.17,white);
   k.box('plaster',mid(a,b),e3+.423,.096,b-a,.938,.22,white);
   k.box('soffit',mid(a,b),e3+.921,mid(.13,5.807),b-a,.119,5.707,0x5b6160)
 }
 for(let x of [na,nb]){
   k.face('pier',[x,e3,.098],[x,e3,5.783],[x,H(0,5.783)-.323,5.783],[x,H(0,.098)-.325,.098],white);
   k.collision(x,e3+1.106,2.906,.17,2.203,5.76)
 }
 const bdy=H(0,.061)-.083;
 k.box('pier',mid(na,nb),mid(e3,bdy),.049,nb-na,bdy-e3,.158,pearl,0,true);
 k.box('steel',mid(na,nb),bdy,.049,nb-na,.074,.224,anod);
 for(let i=0;i<9;i++){
   const x=na+.452+i*(nb-na-.894)/8;
   k.box('trim',x,e3+.21,1.058,.173,.423,.203,0xb3b2a9);
   k.box('trim',x,e3+.427,1.063,.234,.022,.261,dark)
 }
 k.box('flag',mid(na,nb),e3+.012,3.01,nb-na-.034,.017,5.43,0xc9cbc7)
}
function interior(k,d,art,doors){
 const {t}=k,{w}=t,c=t===center;
 const stair=stairSlot(d.stair),lift=liftSlot(d.lift);
 for(let i=0;i<3;i++){
   const y=d.levels[i],holes=[lift,...(i>0?[stair]:[])];
   deck(k,[.003,.061,w-.003,14.326],y,holes,'marble',0xf3eee3,.295,3.583);
   // Two broad service cores and a straight, day-lit circulation spine.
   const a=stair[0]-.09,b=stair[2]+.09,l=lift[0]-.086,r=lift[2]+.086;
   const rear=k.axis(w,8.762,0,8.762),first=Math.min(a,l),last=Math.max(b,r);
   const H=i<2?3.745:3.697;
   let keep=[[a,b],[l,r]];
   const conference=i===2&&c;
   if(conference)keep.push([9.278,11.225],[20.986,22.935]);
   cutwall(k,rear,y,H,keep.map(([x,u])=>[w-u,w-x,conference&&x<24?2.5:H-.016]),0xefe9dd);
   k.block('plaster',l+.084,11.496,r-.083,14.262,y,y+H,pearl,true);
   for(let [x,X] of [[0,first],[last,w],[Math.min(r,b),Math.max(l,a)]])if(X-x>1.7){
     k.box('plaster',mid(x,X),y+.061,11.45,X-x,.122,4.867,white);
     for(let u=x+.996;u<X-.672;u+=4.022){
       if(conference&&u>7.819&&u<24.4)continue;
       closedDoor(k,rear,w-u,y,1.022,0xb08459)
     }
   }
   if(conference){
     for(let [j,x] of [[0,10.2515],[1,21.9605]]){
       doors.pair(rear,w-x,1.947,'B 栋三层研讨室',true,y);
       art.plate(rear,w-x-1.47,y+1.619,.132,.728,.241,'研讨室','SEMINAR',true)
     }
     for(let x of [8.11,16.19,24.259])k.box('plaster',x,y+H*.5,11.551,.149,H,5.393,pearl,0,true)
   }
   const [x,X]=d.open;
   if(i!==2){
     for(let u of [x,X])k.box('plaster',u,y+H*.5,3.284,.16,H,6.372,white,0,true);
     const f=k.axis(0,6.476,w,6.476);
     const slots=[[x+.077,X-.077,H]];
     if(c&&i===0)slots.push([1.487,3.576,2.54],[20.369,22.457,2.54]);
     cutwall(k,f,y,H,slots,0xf3efe5);
     if(c&&i===0){
       for(let x of [2.5315,21.413]){
         doors.pair(f,x,2.086,x<8?'B 栋研讨室':'B 栋公共阅览室',true,y);
         art.plate(f,x+1.5,y+1.584,.142,.822,.272,x<8?'研讨室':'阅览室',x<8?'SEMINAR':'READING',true)
       }
     }
     for(let [l,r] of [[0,x],[X,w]])for(let u=l+.981;u<r-.628;u+=4.1){
       if(c&&i===0&&u<x)continue;
       closedDoor(k,f,u,y,1.048,0xab855d)
     }
     k.box('plaster',mid(x,X),y+3.595,3.314,X-x-.06,.221,6.165,white);
     lampArray(k,[x+.245,.242,X-.245,6.244],y+3.467,3,3,false);
     k.box('glow',d.front,y+2.949,.25,1.754,.068,.077,0xffedcf)
   }
   const top=i<2?3.312:2.731;
   k.box('plaster',w*.5,y+top+.113,7.59,w-.19,.224,2.289,white);
   lampArray(k,[.427,6.975,w-.425,8.437],y+top,Math.ceil(w/3.534),1,false);
   for(let z of [6.701,8.505])k.box('trim',w*.5,y+top-.011,z,w-.221,.047,.041,0x817f78);
   for(let x of [1.19,w-1.405]){
     const q=k.axis(x-.804,7.618,x+.804,7.618);
     for(let s of [-1,1])q.box('beacon',.845,y+2.638,s*.064,.492,.166,.028,0x197059)
   }
   for(let x of [a-.666,l-.697])if(x>0&&x<w){
     if(x>a-.17&&x<b+.17||x>l-.17&&x<r+.17)continue;
     art.plate(rear,w-x,y+1.599,.166,.899,.282,t.key+'   '+(i+1)+'F','楼梯   ·   电梯',true,232,78)
   }
 }
}
function bridge(K,far){
 for(let t of [west,east]){
   const left=t===west,s=left?-1:1,base=left?0:40.5,xa=base+2.057*s,xb=base+5.859*s;
   const x=left?t.w:0;
   const p=t.p(x,6.397),q=t.p(x,8.779);
   const near=6.397,back=8.779,tile=0xd3d3ce;
   for(let j=0;j<3;j++){
     let y=F(center,j+1),h=F(t,j+1);
     if(far&&j!==2)continue;
     plane(K,Math.min(base,xa),near,Math.max(base,xa),back,y-.239,y,tile,'flag',!far);
     textureSheet(K,'转折休息台',[[xb,near],[xb,back],q,p],h-.237,h,tile,'flag',3.2,!far);
     if(far)continue;
     const rails=j===0?[]:[-1.084,1.084];
     const A=[xa,mid(near,back)],B=[xb,mid(near,back)];
     stoneStairs(K,left?A:B,left?B:A,back-near,Math.min(y,h),Math.max(y,h),12,{rail:rails,id:'flag',guide:true});
     for(let [z,r] of [[near,p],[back,q]]){
       if(j===0&&z===near)continue;
       const a=K.axis(base,z,xa,z),b=K.axis(xb,z,...r);
       for(let [f,yy] of [[a,y],[b,h]]){
         if(j>0)railing(K,f,yy);
         else f.box('flag',f.L/2,yy+.653,0,f.L,1.306,.224,concrete,true)
       }
     }
     if(j===0){
       const surface=(x,z)=>y+(h-y)*(x-xa)/(xb-xa);
       textureSheet(K,'桥下石屏',[[xa,back-.094],[xb,back-.094],[xb,back+.094],[xa,back+.094]],Math.min(y,h)-.337,(x,z)=>surface(x,z)+1.27,concrete,'flag',3.417,false);
       K.collision(mid(xa,xb),mid(y,h)+.704,back,Math.abs(xa-xb),3.36,.19)
     }
   }
 }
}
