import {PI,TAU,rand} from '../science/kit.js';
import {axes,oriented,life,ash,post,teal} from './frame.js';
import {rect,circ,path,surface,slab,around} from './geometry.js';
import {mid,glassBay,group,white,pearl,wall,grille,closedDoor,cutwall,plane} from '../academic/fabric.js';
import {portal} from '../academic/corridors.js';
import {tree,edgeBench,localLight,tufts} from '../academic/landscape.js';
import {study,counter,pot,loungeSeat,lampRail,table} from './furniture.js';
import {machine,pad,bottle,indoorBromeliads} from '../engineering/furnishings.js';
import {clock} from '../academic/av.js';
import {bookcase} from './library.js';

export const northHouse=axes('MN','博士生公寓',-50.267,-288.33,45.49,0,64.185,20.917);
export const eastHouse=axes('ME','东侧公寓',6.83,-235.9,24.3,0,35.642,22.969);
export const westHouse=axes('MW','西侧公寓',-65.62,-205.665,24.28,0,36.296,17.831);
export const southHouse=axes('MS','南侧公寓',-22.217,-184.996,24.28,0,36.296,17.831);
export const housing=[
 {t:northHouse,rise:2.984,under:4.377,n:15,height:52.2,
  sections:[[3.541,-3.828,64.187,3.714,17],[.519,10.145,64.19,17.263,18]],
  links:[[13.83,3.713,21.477,10.146],[42.118,3.713,51.885,10.146]]},
 {t:eastHouse,rise:2.984,under:4.377,n:15,height:52.2,
  sections:[[-.091,.061,35.445,8.272,10],[-.381,14.891,35.33,23.032,10]],links:[[8.942,8.271,27.495,14.892]]},
 {t:westHouse,rise:3.149,under:4.641,n:10,height:39.35,sections:[[.041,.263,36.306,17.869,10]],links:[]},
 {t:southHouse,rise:3.149,under:4.641,n:10,height:39.35,sections:[[.012,.173,36.352,17.711,10]],links:[]}
];
const frost=0xf4f4f3,gold=0xeaa359,whiteSide=0xe8e9ec,orangeSide=0xe6a058,steel=0x647077,dark=0x2d373b,plinth=0x6c767c;
const paint=(t,j)=>t.n===15?j<4||j>=8&&j<12:j<2||j>=6;
const Y=(b,j)=>life+b.under+b.rise*j;
function screenTone(k,art){
 const map=art.tex('公寓通风百叶',256,512,(p,w,h)=>{
    p.fillStyle='#a9a7a5';p.fillRect(0,0,w,h);
    const rnd=rand(926);
    for(let j=0;j<16;j++){
      const y=j*32,g=p.createLinearGradient(0,y,0,y+32);
      for(let [q,c]of [[0,'#413d3b'],[.073,'#444240'],[.213,'#adaca9'],[.54,'#dcdcdc'],[.78,'#f5f5f5'],[.872,'#ffffff'],[.925,'#a4a3a2'],[1,'#464644']])g.addColorStop(q,c);
      p.fillStyle=g;p.fillRect(0,y,w,32);
      for(let i=0;i<68;i++){p.fillStyle='rgba(90,83,72,.04)';p.fillRect(rnd()*w,y,1+rnd(),32)}
    }
 });
 const m=art.standard('ventMed','公寓外走廊百叶',.396,.166,false,{map,bumpMap:map,bumpScale:.018,side:k.T.DoubleSide});
 m.userData.units=[2.61,1.125]
}
function facade(k,b,f,n,balcony,far,split=false){
 const w=f.L,cell=w/n;
 let xgap=split?7.37*cell:-13,gap=split?2.756:0;
 const sections=split?[[0,xgap],[xgap+gap,w]]:[[0,w]];
 for(let j=0;j<b.n;j++){
    const y=Y(b,j),h=b.rise,isOchre=paint(b,j),m=isOchre?gold:frost;
    const a=y+.846,t=y+h-.281,base=y-.285,over=.161;
    const midY=(a+t)*.5;
    if(far){
      f.side('backing',0,w,base,a,0,m);
      f.side('backing',0,w,a,t,-.021,j%3===0?0x3c5058:0x35484d);
      continue
    }
    for(let [l,r]of sections){
      f.box('backing',mid(l,r),mid(base,a),-.031,r-l,a-base,.316,m);
      f.box('sealBay',mid(l,r),a+.029,.106,r-l,.059,.142,isOchre?0xba713c:0xc9cace);
      const count=Math.round((r-l)/cell),pitch=(r-l)/count;
      for(let i=0;i<count;i++){
        const p=l+i*pitch,q=p+pitch,u=mid(p,q),shift=.015*k.rnd();
        const color=balcony?k.pick([0x284b59,0x31545e,0x3e505a,0x425462]):k.pick([0x38505c,0x2b444c,0x273f44,0x43636b]);
        f.side('glass',p,q,a-.01,t+.003,-.114-shift,color,[0,0,1,0,1,1,0,1],[f.c,f.s,k.rnd(),.979]);
        f.box('sealBay',p,midY,-.014,.088,t-a,.242,0x343d42);
        f.side('sealBay',u-.04,u+.04,a,t,-.061,0x242f37);
        if(balcony){
           f.box('backing',u,base+.584,.222,pitch-.026,1.169,.214,m);
           f.side('ventMed',p+.096,q-.095,base+.105,a-.109,.333,m,k.uv(1,1));
           f.side('sealBay',p+.046,q-.043,a+.115,a+.183,.278,0x485356)
        }else{
           f.side('ventMed',p+.081,q-.083,base+.076,a-.102,.132,m,k.uv(1,1));
           for(let x of [p+.056,p+pitch*.339,p+pitch*.672,q-.071])f.side('backing',x,x+.018,base+.045,a-.048,.142,m)
        }
        if(i%4===0){
          f.side('sealBay',p+.345,q-.057,t-.216,t-.166,-.074,0x3c464e);
          f.side('sealBay',p+.309,p+.349,a,t,-.067,0x35434b)
        }
      }
      f.box('sealBay',r-.023,midY,-.021,.071,t-a,.236,0x343e43);
      f.box('backing',mid(l,r),base+.052,.138,r-l,.084,.167,m)
    }
    if(split){
       const u=mid(xgap,xgap+gap),low=base+.084;
       f.box('backing',u,y+h*.48,-.892,gap+.084,h,.173,0x344043);
       for(let x of [xgap+.044,xgap+gap-.044])f.box('backing',x,y+h*.46,-.361,.096,h,.96,0xe8eae9);
       f.box('backing',u,low,-.43,gap,.197,.892,0xe4e5e4);
       f.box('sealBay',u,low+.948,-.154,gap,.058,.059,steel);
       for(let i=0;i<17;i++)f.side('sealBay',xgap+.144+i*.143,xgap+.159+i*.143,low,low+.952,-.144,steel);
       f.box('steel',u,low+1.272,-.755,1.055,2.179,.064,0x596469)
    }
 }
 f.box('backing',w*.5,Y(b,b.n)-.144,0,w+.13,.305,.382,frost)
}
function toe(k,b,f,dir,far){
 const span=f.L,low=Y(b,0)-.285;
 const parts=b.n===10?[[0,.43*span],[.571*span,span]]:[[0,span]];
 const wall=far?'backing':'sealBay';
 for(let j=0;j<b.n;j++){
   const y=Y(b,j)-.285,t=y+b.rise,m=paint(b,j)?orangeSide:whiteSide;
   const isDark=b.n===15?j%4===0:j===2||j===6||j===0;
   for(let [i,[u,v]]of parts.entries()){
     const width=v-u;
     const band=(b.n===15?j%4===2:j===0||j===4||j===8);
     f.side('backing',u,v,y,t,.008,m);
     if(isDark||band){
        const s=b.n===10?i:dir;
        const thick=band?.828:.946;
        f.side(wall,u+(s===0?0:width*(band?.31:0)),v-(s===1?0:width*(band?.31:0)),t-thick,t,.026,band?0x4c565c:0x464f54)
     }
   }
   if(b.n===10){
     const start=parts[0][1],end=parts[1][0],c=span*.5;
     f.side('backing',start-.006,end+.006,y,t,-.617,0x26333a);
     if(!far){
       f.box('sealBay',c,y+.437,-.29,end-start,.927,.411,0x3d474c);
       f.box('backing',c,y+.876,-.051,end-start,.048,.097,0x7e8c8d);
       f.box('steel',c,y+1.576,-.51,1.119,2.196,.11,0x646c6c);
       for(let x of [start,end])f.box('backing',x,y+b.rise*.5,-.261,.082,b.rise,.81,0x646e72)
     }
   }
 }
}
function gallery(k,b,f,far){
 const n=Math.ceil(f.L/3.37),w=f.L/n;
 for(let j=0;j<b.n;j++){
    const y=Y(b,j),z=Y(b,j+1);
    f.side('backing',0,f.L,y,z,-.532,0x293b41);
    f.box('backing',f.L*.5,y-.073,-.154,f.L,.214,.774,0xe9e8e4);
    f.side('backing',0,f.L,y+.033,y+.907,.137,0x425056);
    if(far)continue;
    f.box('sealBay',f.L*.5,y+.991,.138,f.L,.063,.063,steel);
    for(let i=0;i<n;i++){
      const u=(i+.5)*w;
      f.side('sealBay',u-.544,u+.545,y+.063,y+2.445,-.486,i%4===0?0x778183:0x566263);
      f.side('backing',i*w-.052,i*w+.052,y,z,-.022,whiteSide)
    }
 }
}
function bundles(k,b,far){
 for(let [i,[x,z,u,v,n]]of b.sections.entries()){
    const north=k.axis(u,z,x,z),south=k.axis(x,v,u,v),west=k.axis(x,z,x,v),east=k.axis(u,v,u,z);
    if(!i||b.n===10)facade(k,b,north,n,b.n===15,far);
    else gallery(k,b,north,far);
    if(i||b.n===10)facade(k,b,south,n,false,far,b.t===northHouse);
    else gallery(k,b,south,far);
    toe(k,b,east,0,far);toe(k,b,west,1,far);
    const hi=Y(b,b.n),bottom=Y(b,0)-.331;
    k.box('backing',mid(x,u),bottom-.011,mid(z,v),u-x+.137,.284,v-z+.184,0xe6e6e6);
    k.box('backing',mid(x,u),hi-.04,mid(z,v),u-x+.084,.261,v-z+.193,0xe7e9e7);
    if(!far){
      k.collision(mid(x,u),mid(bottom,hi),mid(z,v),u-x,hi-bottom,v-z);
      k.floor('roof',x+.169,z+.139,u-.142,v-.141,hi+.102,0xaeb4b4,5.4)
    }
 }
 for(let [x,z,u,v]of b.links){
    const hi=Y(b,b.n),bottom=Y(b,0)-.362;
    const w=u-x,depth=v-z,midX=(x+u)*.5,midZ=(z+v)*.5;
    k.box('backing',midX,mid(bottom,hi),midZ,w,hi-bottom,depth,0x727b7c,0,!far);
    for(let f of [k.axis(x,z,x,v),k.axis(u,v,u,z)]){
      if(far)continue;
      for(let j=0;j<b.n;j++){
        const y=Y(b,j),h=b.rise;
        f.side('backing',0,f.L,y,y+h,.024,0x9ca3a6);
        f.side('sealBay',.174,f.L-.171,y+.952,y+h-.422,.052,0x45545b);
        f.box('backing',f.L*.5,y+.055,.119,f.L,.215,.289,0xd3d5d4);
        f.box('rail',f.L*.5,y+1.104,.256,f.L,.058,.043,0x899498);
        for(let i=0;i<15;i++)f.side('sealBay',.114+i*.436,.172+i*.436,y,y+1.104,.24,0x788287)
      }
    }
    k.box('backing',midX,hi,midZ,w+.084,.315,depth+.118,0xe7e7e6);
 }
}
function rooftops(k,b,far){
 const top=life+b.height,low=Y(b,b.n)+.103;
 for(let [i,[x,z,u,v]]of b.sections.entries()){
    const h=top-low,w=u-x,d=v-z;
    for(let f of [k.axis(x,z,x,v),k.axis(u,v,u,z)]){
      f.box('backing',f.L*.5,mid(low,top),-.065,f.L+.227,h,.216,0xe9eced)
    }
    for(let [s,a]of [k.axis(x,v,u,v),k.axis(u,z,x,z)].entries()){
       if(b.n===15){
         const inner=i===s;
         a.box('backing',w*.5,low+(inner?.489:h*.5),0,w,inner?.984:h,.212,frost)
       }else{
         a.box('backing',w*.5,top-.912,0,w,1.824,.226,0xe9e9e7);
         a.box('backing',w*.5,low+.24,0,w,.497,.22,0xddddde);
         for(let j=0;j<=8;j++)a.box('backing',j*w/8,low+1.18,0,.229,1.864,.242,0xd4d5d5);
       }
       a.box('backing',w*.5,top+.031,0,w+.169,.087,.247,0xf2f4f4)
    }
    if(far)continue;
    if(b.n===15){
      for(let j=0;j<Math.round(w/7.43);j++){
        const u=x+3.112+j*7.343;
        k.box('backing',u,low+.63,mid(z,v),3.638,1.255,2.145,0xb6bbbe);
        k.box('slotted',u,low+.717,mid(z,v)+1.092,3.161,.901,.026,0x656d6e);
        k.box('steel',u,low+1.296,mid(z,v),3.757,.086,2.23,0x8a9797);
        for(let p of [-1,1]){
          k.beam('sealBay',[u+p*.79,low+1.32,mid(z,v)],[u+p*.79,low+1.448,mid(z,v)],.653,0x425056,1.03,14)
        }
      }
    }else{
      let m=mid(z,v);
      for(let s of [-1,1]){
        k.box('backing',x+w*.5,low+.27,m+s*4.737,w-4.327,.532,2.376,0xb1b8b9);
        for(let j=0;j<6;j++){
          const X=x+4.112+j*5.786,T=m+s*4.71;
          k.box('steel',X,low+.991,T,3.324,.958,1.828,0x667477);
          k.box('slotted',X,low+.994,T+s*.919,3.02,.778,.05,0x899494);
          for(let p of [-1,1])k.beam('steel',[X+p*.813,low+1.391,T],[X+p*.813,low+1.521,T],.684,0x343c40,1,14);
        }
      }
    }
    for(let j=0;j<3;j++){
      const a=mid(z,v)-d*.391+j*.314,col=j===2?0x7c898b:0x8a483b,h=low+.662+j*.161;
      k.beam('sealBay',[x+1.671,h,a],[u-1.451,h,a],.067,col);
      for(let r of [x+1.671,u-1.451])k.beam('sealBay',[r,h,a],[r,h,mid(z,v)],.067,col);
      for(let t=x+2;t<u-1.59;t+=4.373)k.box('steel',t,mid(h,low),a,.076,h-low,.067,0x8e9797)
    }
 }
 for(let [x,z,u,v]of b.links){
   k.box('backing',mid(x,u),mid(low,top),mid(z,v),u-x-.266,top-low+.221,v-z+1.374,0xd6d8db);
   k.box('backing',mid(x,u),top+.176,mid(z,v),u-x-.208,.189,v-z+1.485,0xf4f6f7)
 }
 if(!b.links.length){
    k.box('backing',18.31,low+1.764,8.98,6.249,3.428,4.281,0xd7dada);
    k.box('backing',18.31,low+3.508,8.98,6.416,.117,4.45,0xf6f4f0)
 }
}
function pilotis(k,b,far){
 const y=life,t=Y(b,0)-.448,h=t-y,W=b.t.w,D=b.t.d;
 const north=b.t===northHouse,east=b.t===eastHouse;
 const z=north?-3.79:.14,v=north?17.18:D;
 const inner=north?6.929:east?11.634:8.91;
 const floorWidth=north?W-.31:W;
 k.box('backing',floorWidth*.5+.088,mid(y-.186,y),inner,floorWidth+.397,.186,v-z+.343,0xd2d3d2,0,!far);
 if(!far)k.floor('gardenStone',-.087,z-.137,W+.268,v+.167,y+.009,0xd8d7d5,4.8);
 for(let [i,[x,z,u,v]]of b.sections.entries()){
   let span=u-x,n=Math.max(3,Math.round((span-3)/7.113));
   for(let j=0;j<=n;j++)for(let p of [z+1.217,v-1.217]){
     let X=x+1.332+j*(span-2.664)/n;
     k.box('backing',X,mid(y,t),p,.667,h,.671,i?0x495152:0x545d60,0,!far);
     if(!far){
       k.box('steel',X,y+.107,p,.685,.214,.69,0x596365);
       k.box('strip',X,t-.093,p+(p>mid(z,v)?-.618:.618),.574,.115,.046,0xffedcb)
     }
   }
 }
 if(north||east){
   for(let [x,a,u,c]of b.links)k.box('backing',mid(x,u),mid(y,t),inner,u-x-.074,h,c-a+.552,0x7f8988,0,!far);
 }else{
   const X=b.t===westHouse?27.161:8.624;
   k.box('backing',X,mid(y,t),8.904,9.924,h,8.157,0x989fa0,0,!far);
 }
}
function shelter(k,b,art,doors,far,movables){
 const y=life,t=Y(b,0)-.448,h=t-y,W=b.t.w,D=b.t.d;
 const north=b.t===northHouse,east=b.t===eastHouse;
 const z=north?-3.79:.14,v=north?17.18:D;
 const inner=north?6.929:east?11.634:8.91;
 if(north||east){
   for(let [j,[x,a,u,c]]of b.links.entries()){
     const X=mid(x,u),d=c-a;

     if(far)continue;
     const l=k.axis(x,c+.284,u,c+.284);
     for(let p of [l,k.axis(u,a-.283,x,a-.283)]){
       p.box('sealBay',p.L*.5,y+1.345,.031,3.665,2.695,.157,0x263235);
       for(let s of [-1,1]){
         p.side('window',p.L*.5+.872*s-.846,p.L*.5+.872*s+.846,y+.141,y+2.558,.131,0x5f7978);
         p.box('trim',p.L*.5+s*.187,y+1.181,.155,.041,.824,.05,0xa0aaa7);
         p.box('sealBay',p.L*.5+1.749*s,y+1.292,.118,.072,2.466,.056,0x506162)
       }
       p.box('rail',p.L*.5,y+1.274,.132,.043,2.582,.116,0x364b4d);
       art.plate(p,p.L*.5,y+3.103,.098,2.213,.383,north?'24    博士生公寓':'学生公寓','RESIDENCE',true,272,66);
     }
     for(let x of [X-2.976,X+2.934])pot(k,x,y,c+.839,.423);
   }
   if(far)return;
   for(let [a,b]of [[z+1.608,z+5.902],[v-5.604,v-1.906]])lampRail(k,2.284,mid(a,b),W-1.042,mid(a,b),t-.153,{pitch:3.263});
   if(north){
      for(let x of [21.617,25.972,30.071])edgeBench(k,x,v-4.272,3.347,y);
      for(let x of [9.79,29.781,39.561,58.288])pot(k,x,y,v-.741,.413)
   }else{
      for(let x of [8.176,12.499,20.691,26.325])edgeBench(k,x,v-5.097,3.588,y);
      for(let x of [2.777,10.6,20.559,31.182])pot(k,x,y,v-.652,.448)
   }
   return
 }
 const doorRoom=b.t===westHouse;
 const x=doorRoom?3.14:20.243,u=doorRoom?15.653:33.391,z0=4.055,v0=13.75;
 const name=doorRoom?'公寓自习室':'公寓活动室';
 const farX=doorRoom?27.161:8.624;

 if(far){
   k.box('backing',mid(x,u),mid(y,t),mid(z0,v0),u-x,h,v0-z0,0x436568);
   return
 }
 for(let s of [-1,1]){
    const p=s<0?k.axis(farX+4.962,4.789,farX-4.962,4.789):k.axis(farX-4.962,13.018,farX+4.962,13.018);
    p.box('sealBay',4.962,y+1.312,.017,3.967,2.624,.091,0x2d383d);
    for(let x of [3.943,4.949,5.976])p.box('steel',x,y+1.348,.09,.066,2.578,.081,0x6c7877);
    for(let x of [4.826,5.047])p.box('rail',x,y+1.196,.152,.039,.892,.061,0x9ba5a1);
    art.plate(p,4.962,y+3.065,.111,2.216,.385,'学生公寓','RESIDENCE',true,272,66)
 }
 const f=k.axis(u,z0,x,z0);
 portal(k,f,f.L*.5,2.384,y,h,name,doors,false,-1);
 art.plate(f,f.L*.5,y+3.076,.117,1.928,.374,name,doorRoom?'STUDY ROOM':'COMMON ROOM',true,229,64);
 const left=k.axis(x,z0,x,v0),right=k.axis(u,v0,u,z0),rear=k.axis(x,v0,u,v0);
 for(let face of [left,right])glassBay(k,face,0,face.L,y,h,{tint:0x637a7e,bar:0x3c4146});
 wall(k,[x,v0],[u,v0],y,h,.173,0xe3e1d9);
 const back=k.axis(u,v0,x,v0);
 clock(k,back,back.L*.5,y+2.82,.579,.129);
 plane(k,x+.057,z0+.076,u-.057,v0-.083,y+.01,y+.024,0xddd9ce,'marble');
 const top=y+.025;
 if(doorRoom){
    bookcase(k,mid(x,u),top,12.877,8.418,4);
    for(let q of [x+3.111,u-3.144])for(let z of [6.826,10.167])study(k,q,top,z,3,{style:2,details:z>=8,label:'公寓自习位'});
    movables.book(k,7.431,top+.762,6.511,-.124,'科学史','#5e6363','公寓阅读');
    movables.tumbler(k,11.363,top+.762,7.291,0xd3a478);
    k.spawn('医学院 · 公寓自习室',[9.531,top+1.65,5.596],[8.377,top+1.384,12.982],'西侧公寓架空层。自习室和活动室依据宿舍组团公共空间功能估建，寝室保留外观。','自习室')
 }else{
    for(let q of [x+2.992,u-2.992]){
       table(k,q,top,9.297,2.322,1.157,{height:.497,col:0xc3a37b});
       for(let j=0;j<3;j++)for(let s of [-1,1])loungeSeat(k,q+(j-1)*.791,top,9.297+s*1.182,s<0?PI:0,{soft:true,label:'公寓活动室',color:s<0?0x467872:0xa56442});
       pad(k,q,top+.499,9.227,0x523028,.433)
    }
    bookcase(k,mid(x,u),top,12.88,6.426,3);
    for(let p of [x+1.176,u-1.176])pot(k,p,top,12.521,.39)
 }
 for(let q of [x+1.278,mid(x,u),u-1.278])lampRail(k,q,4.845,q,13.282,t-.106,{l:1.852});
 for(let z of [2.38,15.581])lampRail(k,1.932,z,W-1.951,z,t-.127,{l:1.432,pitch:4.351});
 localLight(k,mid(x,u),t-.482,8.76,7.74,18.36,0xffe9ce).baked=true;
 for(let q of [5.763,12.064,24.446,29.114])edgeBench(k,q,15.252,2.824,y);
 for(let q of [1.821,34.437])pot(k,q,y,9.088,.465)
}
export function residence(K,art,doors,movables){
 screenTone(K,art);
 for(let far of [false,true]){
   const construct=()=>{
     for(let b of housing){
        const k=oriented(K,b.t);
        bundles(k,b,far);rooftops(k,b,far);pilotis(k,b,far);
        if(far)shelter(k,b,art,doors,far,movables);
        else group(k,'医学院 · '+b.t.label+'架空层',[0,-4,b.t.w,b.t.d],life,life+4.67,52,()=>shelter(k,b,art,doors,far,movables),7.5)
     }
   };
   if(far)K.under(K.far,construct);
   else K.zone('医学院 · 公寓楼群',-17,-228,871,construct)
 }
}
