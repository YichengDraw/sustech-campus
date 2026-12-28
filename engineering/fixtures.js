import {PI,TAU,rand} from '../science/kit.js';
import {G,level} from './frame.js';
import {mid,slats,section,steel,guard,ivory,grille} from './common.js';

const ink=0x242929,gray=0x9b9b94;
function workshop(k){
 const {box,shape,beam,face,axis,Y}=k,rnd=rand(1715);
 function shelteredBikes(x,z,w,n){
   const y=Y(x,z)+.063;
   box('steel',x,y+2.398,z,w,.091,2.776,0x525955);
   box('screen',x,y+2.46,z,w-.049,.029,2.751,0x6d8182);
   box('trim',x,y+2.476,z,w+.081,.034,.057,0x667173);
   const count=Math.ceil(w/4.683);
   for(let i=0;i<=count;i++){
     let u=x-w*.5+.115+(w-.23)*i/count;
     box('steel',u,y+1.202,z-.921,.093,2.406,.091,0x424e4b,0,true);
     box('steel',u,y+2.296,z,.104,.135,2.738,0x364243);
     beam('steel',[u,y+1.679,z-.894],[u,y+2.286,z+.366],.031,0x536063,.999,6);
   }
   for(let a of [-1,1])box('trim',x,y+2.311,z+a*1.376,w+.033,.189,.051,0x3a4241);
   box('steel',x,y+.229,z-.626,w-.091,.05,.054,gray);
   k.collision(x,y+.484,z,w-.114,.959,1.977);
   section(k,'连桥旁车棚',[x-w*.5,z-1.743,x+w*.5,z+1.662],0,2.622,43,()=>{
     for(let i=0;i<n;i++){
       let u=x-w*.5+(i+.5)*w/n,v=z+(rnd()-.5)*.343;
       const rot=(rnd()-.5)*.397+PI*.5;
       const c=Math.cos(rot),s=Math.sin(rot);
       const f=axis(u-c,v+s,u+c,v-s);
       const base=Y(u,v)+.052,r=.319;
       const M=(dx,h,t=0)=>f.at(1+dx,base+h,t);
       const paint=k.pick([0x364345,0x214662,0x636a59,0xe8d9aa,0xa68d71,0x26768b,0xc8893e,0xc1cbcb]);
       const pole=(a,b,w=.017,col=paint)=>beam('trim',M(...a),M(...b),w,col,1,5);
       const v0=[-.531,r],v1=[.512,r],q=[-.105,.318],p=[-.232,.717],head=[.37,.728];
       for(const [x0,h] of [v0,v1]){
         const pt=(j,rad,t)=>M(x0+rad*Math.cos(TAU*j/23),h+rad*Math.sin(TAU*j/23),t);
         for(let j=0;j<23;j++){
           face('bloom',pt(j,r-.049,.001),pt(j,r,.001),pt(j+1,r,.001),pt(j+1,r-.049,.001),0x22292a);
           face('bloom',pt(j,r,-.021),pt(j,r,.021),pt(j+1,r,.021),pt(j+1,r,-.021),0x282b2c);
           if(j%3===0){
             const a=pt(j,r-.052,0),b=pt(j+.168,r-.052,0);
             face('bloom',a,b,M(x0+.005,r),M(x0-.005,r),0xb4b9ba)
           }
         }
       }
       for(let pair of [[v0,p],[p,q],[q,v0],[p,head],[q,head],[head,v1]])pole(...pair,.022);
       pole([-.105,.318,-.071],[-.105,.318,.071],.068,0x505856);
       pole(p,[-.269,.86],.015,steel);
       pole(head,[.369,.952],.023,steel);
       pole([.369,.952,-.218],[.369,.952,.217],.022,ink);
       f.box('inside',.719,base+.862,0,.221,.061,.143,ink);
       if(rnd()<.36){
         f.box('steel',1.583,base+.792,0,.242,.018,.329,ink);
         f.box('steel',1.583,base+.928,0,.237,.019,.328,ink);
         for(let q of [-1,1])for(let p of [-1,1])f.box('steel',1.578+.11*q,base+.862,p*.149,.016,.131,.021,ink)
       }
     }
   })
 }
 shelteredBikes(33.358,109.831,10.482,13);
 shelteredBikes(78.123,110.021,11.677,14);
 shelteredBikes(51.834,131.88,8.923,10)
}
function arrival(k,art,doors){
 const {box,block,axis,beam,shape}=k;
 const plants=[[98.965,137.821],[112.727,153.026],[112.38,139.536]];
 for(let [x,z] of plants)doors.consolePlant(x,z,1.71,level(2),1.114);
 for(let z of [141.092,146.308,151.358]){
   const y=level(2),x=109.69;
   box('pave',x,y+.215,z,.632,.413,3.13,0xddd9cd,0,true);
   for(let j=-3;j<4;j++)box('wood',x+j*.088,y+.438,z,.079,.04,3.172,0xbe854c);
   for(let i=-1;i<=1;i++)k.seat(x,y+.463,z+i*.827,-PI*.5,'二层平台长凳');
   k.floor('shadow',x-.846,z-1.868,x+.846,z+1.868,y+.004,0x2e2517,1.692,3.736,0,0)
 }
 const side=axis(113.386,135.91,113.386,153.62);
 grille(k,side,5.381,level(2)+2.031,.081,2.481,.786);
 art.place(side,11.528,level(2)+1.776,4.766,1.054,'工学院  ·  南楼','COLLEGE OF ENGINEERING    SOUTH',1,.088);
 for(let v of [141.416,146.31,151.267]){
   const f=axis(98.336,v+.936,98.336,v-.936);
   if(v<147){
     f.box('honey',.936,level(2)+1.308,0,1.812,2.578,.078,0xd7a777);
     f.box('inside',.936,level(2)+1.294,.056,1.57,2.42,.051,0xf5ece3);
     for(let i=0;i<9;i++)f.box('inside',.937,level(2)+.416+.142*i,.086,1.32-.321*(i%2),.051,.009,0xbab18e)
   }
 }
 const slab=axis(113.37,135.431,104.61,135.431);
 slab.box('trim',4.414,3.819,.251,4.19,.636,.073,0x596264);
 const over=axis(104.61,135.573,113.37,135.573);
 over.side('sign',2.425,6.338,3.527,4.101,.012,0xffffff,art.label('工学院  ·  南楼','COLLEGE  OF  ENGINEERING     SOUTH',1));
 for(let dx of [-1.273,1.273])box('trim',108.921+dx,4.169,135.311,.034,.622,.031,gray);
 const court=axis(.124,154.783,6.595,154.783);
 court.box('trim',4.304,4.073,.086,3.73,.729,.139,0xb4b4ab);
 art.place(court,4.304,4.076,3.698,.683,'工学院  ·  南楼','COLLEGE OF ENGINEERING    SOUTH',1,.153);
 for(let v of [137.54,145.812,153.215])doors.consolePlant(22.714,v,1.739,G,.922);
 for(let [x,z] of [[1.572,163.649],[.734,89.711],[98.895,138.128],[98.969,146.588]]){
   doors.consolePlant(x,z,2.102,G,.994)
 }
 // Fix the north plate to the wall beside the void. In the south hall,
 // the sign on the recessed glazed wall is sufficient at street level.
 const northPlate=axis(.03,78.935,.03,81.979);
 art.place(northPlate,1.747,2.105,1.546,.348,'工学院北楼','NORTH  /  COLLEGE OF ENGINEERING',0,.138);
 northPlate.box('trim',1.747,2.104,.064,1.584,.381,.147,0x65666a)
 // Worktop and stools near the window of the double-height lobby.
 for(let [x,z,len] of [[20.704,99.174,5.464],[19.893,169.371,3.786]]){
   box('honey',x,1.054,z,.674,.082,len,0xdeaa78);
   for(let d of [-1,1])box('trim',x,.551,z+d*(len*.5-.171),.464,.978,.066,0x636462);
   k.collision(x,.599,z,.643,.957,len);
   const count=Math.round(len/1.082);
   for(let i=0;i<count;i++){
     const v=z+(i+.5)*len/count-len*.5,u=x-.705;
     beam('inside',[u,.811,v],[u,.886,v],.202,0x877258,1,16);
     beam('rail',[u,.127,v],[u,.813,v],.051,steel,1,12);
     beam('trim',[u,.085,v],[u,.13,v],.192,0x717778,1,16);
     k.seat(u,.89,v,PI*.5,'窗边高脚凳');
     k.collision(u,.497,v,.397,.803,.398)
   }
 }
 k.spawn('工学院南楼二层平台',[100.42,level(2)+1.65,149.263],[104.326,level(2)+1.674,137.291],
   '平台朝向南北楼之间的道路，沿室内走廊可以回到西侧电梯。','建筑')
}
function corridor(k,art,doors){
 const {box,beam,axis}=k;
 for(let j of [1,2]){
   const y=level(j);
   section(k,'南楼办公室过道照明 '+j,[23,147,98,154],y,y+3.93,17,()=>{
     for(let x=27.417;x<97.98;x+=4.136){
       beam('hall',[x,y+3.214,150.613],[x,y+3.159,150.613],.212,0xbdbdb4,.984,18);
       beam('inside',[x,y+3.159,150.613],[x,y+3.146,150.613],.176,0xf4f4ed,.992,16);
       beam('trim',[x+.671,y+3.253,149.669],[x+.671,y+3.162,149.669],.019,0x8e7971,1,6)
     }
     const a=axis(23.51,147.59,98,147.59),b=axis(98,153.64,23.51,153.64);
     for(const [f,n] of [[a,2],[b,5]])for(let i=0;i<8;i++){
       const u=n+9.063*i;
       f.box('honey',u+.412,y+2.333,.122,2.279,.122,.082,0xdeba87);
       f.box('inside',u+1.112,y+1.133,.151,.649,2.201,.023,0xd7e5df);
       f.box('trim',u-.937,y+1.501,.112,.195,.134,.069,0x52595a);
       f.box('inside',u-.94,y+1.479,.155,.134,.016,.01,0xe1dfda);
       f.box('inside',u-.94,y+1.534,.155,.092,.016,.01,0xe1dfda)
     }
     for(const [x,z] of [[32.227,153.109],[56.91,148.162],[80.266,153.085],[94.861,148.177]])doors.consolePlant(x,z,1.608,y,.876);
   })
 }
 for(let N of [true,false]){
   const z0=N?90.994:161.976;
   for(let j of [2,3,4,5,6,7]){
     const y=level(j),x0=N?13.593:13.034;
     const f=N?axis(x0+1.411,z0,x0-1.411,z0):axis(x0-1.411,z0,x0+1.411,z0);
     f.box('trim',1.411,y+2.988,0,2.221,.463,.089,0x586869);
     const t=N?'北楼  ·  '+j+'F':'南楼  ·  '+j+'F',sub=N?'NORTH':'SOUTH';
     const uv=art.label(t,sub,N?4:2,251,71);
     f.side('sign',.32,2.5,y+2.781,y+3.193,.052,0xffffff,uv);
     f.side('sign',2.5,.32,y+2.781,y+3.193,-.052,0xffffff,uv);
     for(let d of [-.749,.749])f.box('trim',1.411+d,y+3.539,0,.019,.69,.027,0x616864)
   }
 }
 for(let j of [2,3,4,5,6,7,8]){
   const north=[8.796,81.299],south=[16.61,164.051],y=level(j);
   section(k,'楼梯厅饰面 '+j,[0,64,23.62,191.29],y,y+4.31,7.44,()=>{
     for(let [x,z] of [[11.023,73.966],[16.86,76.606],[21.897,98.415],...(j===8?[]:[[22.678,166.16],[17.937,154.292]])])doors.consolePlant(x,z,1.651,y,.711);
     for(let N of [true,false]){
       const dir=N?-1:1,zc=N?73.578:176.984;
       const f=N?axis(10.626,zc,.463,zc):axis(.463,zc,10.612,zc);
       const u=N?2.04:8.234;
       f.box('inside',u,y+1.191,.087,.316,1.179,.061,0xbe3026);
       f.box('inside',u,y+1.339,.127,.231,.673,.031,0xf4ebdd)
     }
   })
 }
}
export function fixtures(k,art,doors){
  workshop(k);arrival(k,art,doors);corridor(k,art,doors)
}
