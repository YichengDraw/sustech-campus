import {PI} from '../science/kit.js';
import {level} from './frame.js';
import {slot,well,shafts} from './stairs.js';
import {ivory,steel,mid,rects,cutwall,glazing,section,slats,lampArray,screen,guard} from './common.js';
import {seat,bottle,acoustic,pad,sound,machine,indoorBromeliads} from './furnishings.js';

const Y=level(8),U=13.786,endZ=162.138,centerZ=157.981;
const boardArea=[.461,153.89,U,endZ];
const boardFloor=Y+.016;
function projection(k){
 const {axis,block,box,beam,shape}=k;
 const f=axis(.523,endZ,.523,153.894),midZ=endZ-centerZ;
 block('plaster',.386,153.864,.604,endZ,Y,Y+4.251,ivory,true);
 acoustic(k,f,.109,f.L-.017,Y,3.59,.101,0xd6d0bc);
 for(let a of [centerZ-3.264,centerZ+3.264]){
   const u=endZ-a;
   sound(k,f,u,Y+3.03,.268,.19,.325);
   indoorBromeliads(k,1.137,Y+.016,a,.626,1.349,false)
 }
 // The retractable screen sits forward of the acoustic timber wall.
 f.box('honey',midZ,Y+1.812,.181,4.108,3.371,.086,0xb2ac9c);
 f.box('trim',midZ,Y+3.393,.263,3.939,.143,.148,0xcfd0c8);
 f.box('inside',midZ,Y+1.891,.301,3.757,2.927,.058,0x282b2e);
 f.box('inside',midZ,Y+1.919,.338,3.626,2.854,.021,0xbebbb0);
 f.side('meeting',midZ-1.815,midZ+1.815,Y+.911,Y+2.953,.358);
 box('trim',7.333,Y+3.327,centerZ,.075,.523,.075,steel);
 box('inside',7.333,Y+3.042,centerZ,.417,.139,.326,0xdbdbd3);
 box('trim',7.328,Y+3.066,centerZ,.339,.043,.338,0x97998f);
 beam('inside',[7.162,Y+3.041,centerZ-.084],[7.091,Y+3.041,centerZ-.084],.056,0x151b23);
 beam('glow',[7.091,Y+3.041,centerZ-.084],[7.084,Y+3.041,centerZ-.084],.033,0xe6efec);
 for(let j=0;j<9;j++)box('inside',7.118,Y+3.037,centerZ+j*.014,.01,.078,.008,0x403e3c)
}
function borders(k){
 const {box,block,axis,beam}=k;
 const range=[.558,154.035,13.69,162.039],center=mid(...[.558,13.69]);
 const base=Y+3.387,upper=Y+3.632;
 block('hall',...range,upper,Y+3.924,0xe1dfd5);
 for(let j of [-1,0,1]){
   box('glow',center,upper-.019,centerZ+j*1.346,10.524,.027,.197,0xffffec);
   for(let i=0;i<4;i++){
     const x=2.967+i*3.154;
     box('inside',x,upper-.021,centerZ+j*1.346,.012,.032,.209,0x797774)
   }
 }
 for(const f of [
   axis(.595,154.126,13.62,154.126),axis(13.611,161.946,.587,161.946),
   axis(.582,161.952,.582,154.076),axis(13.608,154.076,13.608,161.952)
 ]){
   f.box('hall',f.L*.5,base+.064,.215,f.L,.195,.539,0xe8e4d6);
   f.box('glow',f.L*.5,base+.187,.408,f.L-.122,.033,.067,0xffe7bc);
   f.box('inside',f.L*.5,base+.045,.488,f.L-.803,.137,.019,0x46433d);
   for(let i=0;i<5;i++)f.box('inside',f.L*.5,base-.009+i*.025,.505,f.L-.802,.01,.021,0xddd9cc);
   for(let u=.966;u<f.L-.71;u+=1.016)f.box('inside',u,base+.035,.516,.011,.124,.024,0xe4decc)
 }
 for(let x of [2.462,5.499,9.347,11.825])for(let v of [155.569,160.425])
   beam('inside',[x,upper-.095,v],[x,upper,v],.017,0x737673)
}
function table(k){
 const {box,block,shape,collision}=k;
 const Y=boardFloor,top=Y+.757,x=7.046,z=centerZ,W=8.869,D=2.284;
 const walnut=0x714532,shade=0x432b25;
 box('panel',x,top-.059,z,W,.117,D,0x683f2e);
 box('trim',x,top-.111,z,W+.003,.008,D+.003,0xa68d6f);
 box('inside',x,top-.132,z,W-.122,.036,D-.154,0x311d1a);
 for(let side of [-1,1]){
   box('inside',x,top+.006,z+side*.253,W-.585,.008,.021,0x341b16);
   box('panel',x,top-.283,z+side*.521,W-.674,.348,.066,shade);
   for(let j=0;j<10;j++){
     const u=x+(j-4.5)*.846;
     const a=side===1?0:PI;
     seat(k,u,Y,z+side*1.472,a+(k.rnd()-.5)*.147,'board','会议桌座位');
     if(j%2===1)bottle(k,u+.211*side,top,z+side*.653,k.rnd()<.18);
     if(j%3===0)pad(k,u-.063*side,top,z+side*.855,0x30443a,(k.rnd()-.5)*.15);
     if(j===1||j===7)machine(k,u+.03,top,z+side*.806,-a)
   }
 }
 for(let q=0;q<4;q++){
   const u=x+(q-1.5)*2.109;
   box('panel',u,Y+.351,z,.293,.692,1.489,shade);
   box('rail',u,Y+.033,z,.372,.062,1.629,0x858183);
   box('trim',u,top+.004,z,.19,.009,.102,0x948272);
   box('inside',u,top+.011,z,.128,.01,.036,dark);
   if(q===0||q===3){
     box('inside',u+.513,top+.05,z,.184,.091,.137,0x1d6b81);
     box('inside',u+.513,top+.1,z,.104,.037,.043,0xf4f3eb)
   }
 }
 for(let q=-1;q<2;q++)seat(k,x+W/2+.321,Y,z+q*.761,-PI/2,'board','会议桌座位');
 collision(x,Y+.386,z,W,.742,D);
 for(let d of [-1,1])collision(x,Y+.482,z+d*1.477,W-.321,.964,.527);
 collision(x+W*.5+.321,Y+.467,z,.526,.934,2.067);
 k.floor('shadow',x-W*.553,z-D*.836,x+W*.553,z+D*.836,Y+.004,0x271d18,W*1.106,D*1.672,0,0);
 for(let q=0;q<8;q++){
   const u=3.418+q*1.079;
   for(let side of [-1,1])seat(k,u,Y,z+side*3.604,side===1?-.18:PI+.182,'mesh','侧排旁听席')
 }
 for(let side of [-1,1])collision(x+.15,Y+.411,z+side*3.606,8.342,.822,.532)
}
const dark=0x383532;
function boardroom(k,art,doors){
 const {axis,block,box}=k;
 const f=axis(U,endZ,U,153.852),doorZ=159.217,open=[endZ-doorZ-1.014,endZ-doorZ+1.014,2.555];
 cutwall(k,f,Y,4.171,[open],ivory,.174);
 doors.pair(f,endZ-doorZ,2.028,'812 会议室',true,boardFloor);
 art.place(f,endZ-doorZ,Y+2.812,1.666,.393,'812  会议室','CONFERENCE ROOM',0);
 const south=axis(.289,endZ,13.778,endZ);
 glazing(k,south,Y+.032,Y+3.11,[],1.413,0x463e3b);
 block('plaster',.255,endZ-.09,U,endZ+.09,Y+3.105,Y+4.239,0xdfddcf,true);
 block('carpet',.533,153.951,13.713,162.106,Y+.001,boardFloor,0xaaaaa6);
 section(k,'812 会议室硬装与投影',boardArea,Y,Y+4.01,20.11,()=>{
   const front=axis(.391,153.872,13.731,153.872);
   acoustic(k,front,.216,13.274,Y,3.572,.094,0xcfc7b7);
   const inward=axis(U,153.852,U,endZ);
   acoustic(k,inward,.061,doorZ-153.852-1.067,Y,3.562,.102,0xeee5d0);
   acoustic(k,inward,doorZ-153.852+1.057,endZ-153.852-.053,Y,3.562,.102,0xeee5d0);
   for(let j=0;j<9;j++){
     const w=south.L/9,x=(j+.5)*w;
     for(let h=.399;h<3.096;h+=.073)south.box('inside',x,Y+h,-.079,w-.084,.041,.038,0xb9bbb4);
     south.box('inside',x,Y+.349,-.079,w-.084,.059,.059,0x898c87);
     for(let d of [-1,1])south.box('inside',x+d*w*.347,Y+1.718,-.098,.008,2.744,.007,0xa19e98)
   }
   projection(k);borders(k)
 });
 section(k,'812 座椅与会议桌',boardArea,Y,Y+3.81,10.21,()=>table(k));
 k.spawn('工学院南楼 812 会议室',[12.847,Y+1.662,159.496],[1.11,Y+1.612,157.925],
  '南楼八层的会议室，玻璃百叶隔开走廊，长桌两侧可落座。','室内')
}
function gallery(k,art,doors){
 const {axis,box,block,beam}=k;
 const G=Y+.016,area=[.123,136.435,23.406,192.688],ceiling=Y+3.909;
 for(const r of rects(area,[[0,136.062,17.395,153.937],well(shafts.south),slot(shafts.south)]))block('hall',...r,ceiling,ceiling+.228,ivory,true);
 block('plaster',17.258,136.39,23.421,136.752,Y,Y+4.104,ivory,true);
 // Office gallery on the eastern edge follows the public F8 design plan.
 const wall=axis(16.137,166.282,16.137,192.668);
 glazing(k,wall,Y,Y+3.658,[[2.056,4.147,2.728]],1.533,0x908a7e);
 doors.pair(wall,3.101,2.091,'八楼交流区',false,Y);
 art.place(wall,3.101,Y+3.062,1.912,.437,'交流区','LOUNGE',1);
 cutwall(k,axis(16.172,166.267,23.51,166.267),Y,3.959,[],ivory,.17);
 cutwall(k,axis(16.189,173.959,23.44,173.959),Y,3.959,[],0xd5b490,.17,'honey');
 block('carpet',16.201,166.352,23.122,192.676,Y+.001,G,0xd1c8bf);
 section(k,'八层公共走廊',[.22,136.4,23.37,192.69],Y,Y+4.08,16.53,()=>{
   lampArray(k,[17.669,136.661,23.222,161.791],ceiling,2,8);
   lampArray(k,[.25,162.133,16.071,169.912],ceiling,5,3,false);
   lampArray(k,[10.778,170.038,15.961,192.553],ceiling,2,9,false);
   lampArray(k,[13.985,154.034,16.745,161.662],ceiling,1,2);
   lampArray(k,[16.456,166.731,23.274,192.316],ceiling,2,9);
   
   const f=axis(23.34,166.144,16.074,166.144);
   art.place(f,4.08,Y+1.988,3.338,.773,'813 报告厅   ·   812 会议室','8F    /    AUDITORIUM    •    CONFERENCE',1,.109);
   for(let x of [7.6,14.916,19.977]){
     const z=x>17?140.216:164.311;
     const f=axis(x+1.28,z,x-1.28,z);
     art.place(f,1.28,Y+3.121,2.246,.496,x>17?'813 前门  →':'←  南楼客梯',x>17?'AUDITORIUM':'LIFT',0,.02);
     const reverse=axis(x-1.28,z,x+1.28,z);
     reverse.side('sign',.157,2.403,Y+2.873,Y+3.369,.004,0xffffff,art.label(x>17?'← 813 前门':x>11?'813 报告厅  →':'812 会议室  →',x>17?'AUDITORIUM':x>11?'AUDITORIUM':'CONFERENCE',0));
     for(let d of [-1,1])f.box('trim',1.28+d*.742,Y+3.619,.029,.013,.624,.019,steel)
   }
   for(let x of [16.193,22.859])doors.consolePlant(x,163.404,1.682,Y,.923);
   doors.consolePlant(21.808,137.674,1.881,Y,.95);
   const side=axis(23.323,136.66,23.323,157.34);
   for(let i=0;i<5;i++){
     const u=2.551+i*3.844;
     side.box('panel',u,Y+1.821,.034,2.972,3.641,.098,0xe7d4bd);
     side.box('inside',u,Y+1.484,.094,2.308,1.633,.048,0xf8f0de);
     const title=['荷载与挠度','材料与结构','协作与设计','实验与验证','工程与环境'][i];
     const sub=['LOAD   /   DEFLECTION','MATERIAL   /   STRUCTURE','COLLABORATION   /   DESIGN','EXPERIMENT   /   VERIFICATION','ENGINEERING   /   ENVIRONMENT'][i];
     side.side('sign',u-.99,u+.99,Y+1.527,Y+2.023,.124,0xffffff,art.label(title,sub,i%2?4:0));
     for(let j=0;j<8;j++)side.box('trim',u-.914+j*.257,Y+1.028,.127,.089,.153+.182*Math.sin((j+2*i)*.41),.022,0x89705a);
     side.box('glow',u,Y+3.727,.638,.724,.066,.074,0xffe5c9)
   }
   for(let z of [164.092,165.126]){
     box('honey',2.33,Y+.356,z,2.349,.712,.238,0xd8ac7f);
     box('honey',2.331,Y+.794,z,2.819,.089,.752,0xe5b788)
   }
   box('inside',2.33,Y+.483,164.637,2.521,.923,1.374,0xffedda,0,true);
   for(let z of [180.931,187.326]){
     for(let d of [-1,1]){
       const x=19.571+d*1.053;
       box('honey',x,G+.72,z,1.969,.063,5.411,0xcb986d);
       box('inside',x,G+.368,z,.581,.726,5.31,0x8e857b);
       for(let i=0;i<4;i++){
         const u=z+(i-1.5)*1.301;
         box('honey',x,G+.819,u-.64,1.984,.292,.036,0xe2ba89);
         box('inside',x-d*.262,G+1.116,u,.046,.419,.693,dark);
         box('trim',x-d*.262,G+.916,u,.071,.331,.079,steel);
         seat(k,x+d*1.338,G,u,-d*PI*.5,'mesh',null)
       }
     }
   }
   for(let t of [178.01,184.023,191.758])cutwall(k,axis(16.18,t,23.48,t),G,3.69,[],ivory,.088);
 });
 section(k,'八楼交流区',[16.141,166.311,23.46,174.26],Y,Y+3.806,9.31,()=>{
   for(let [x,z] of [[18.83,171.531],[21.396,168.27]]){
     beam('honey',[x,G+.686,z],[x,G+.746,z],.649,0xebc59b,1,32);
     beam('trim',[x,G+.051,z],[x,G+.692,z],.059,steel);
     beam('inside',[x,G+.013,z],[x,G+.084,z],.363,0x5c5c57,1,24);
     k.collision(x,G+.378,z,1.229,.757,1.208);
     for(let i=0;i<4;i++){
       let a=i*PI*.5+.084,u=x-Math.sin(a)*.921,v=z+Math.cos(a)*.921;
       seat(k,u,G,v,a,'mesh','圆桌旁座位');
       k.collision(u,G+.422,v,.464,.844,.462)
     }
     pad(k,x+.152,G+.746,z+.294);bottle(k,x-.227,G+.746,z-.21)
   }
   indoors(k,G,art)
 })
}
function indoors(k,y,art){
 const wall=k.axis(23.274,173.868,16.208,173.868);
 for(let i=0;i<4;i++){
   const u=1.267+i*1.503;
   wall.box('inside',u,y+1.661,.021,1.394,1.841,.066,0xf7f4ed);
   wall.box('inside',u,y+.786,.068,1.431,.033,.121,0x918473);
   wall.box('inside',u-.328,y+.81,.107,.184,.018,.018,0x156977);
   if(i===0)art.place(wall,u,y+2.972,1.932,.451,'工学院交流区','DISCUSSION SPACE',0)
 }
 indoorBromeliads(k,22.562,y,172.674,.57,1.683,false)
}
export function meeting(k,art,doors){boardroom(k,art,doors);gallery(k,art,doors)}
