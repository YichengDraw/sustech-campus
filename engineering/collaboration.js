import {PI} from '../science/kit.js';
import {G,level} from './frame.js';
import {ivory,steel,mid,rects,cutwall,glazing,section,slats,lampArray,screen} from './common.js';
import {seat,bottle,acoustic,pad,sound,machine,indoorBromeliads} from './furnishings.js';

const l=3.964,r=23.318,z0=41.903,z1=73.424,end=58.943;
const room=9.144,midX=(room+r)*.5,top=4.509,Y=G+.017;
const white=0xfff5dc,gray=0x6f7c7a,platinum=0xbfc4c2;
const wing=[l,z0,r,z1],space=[room,z0,r,end];
function stage(k,art){
 const {box,block,axis,beam}=k;
 const f=axis(room,42.041,r,42.041),u=f.L*.5;
 block('plaster',l,40.794,r,z0,G,5.892,ivory,true);
 f.box('panel',u,2.288,-.027,f.L,4.529,.227,0xf5e9d8,true);
 for(let d of [-1,1]){
   f.box('inside',u+d*4.811,2.319,.101,3.794,2.656,.041,0xf1f3ed);
   f.box('rail',u+d*4.811,.982,.117,3.816,.028,.054,platinum);
   f.box('trim',u+d*4.811,3.661,.107,3.816,.012,.054,platinum);
   f.box('inside',u+d*4.771,1.012,.162,.197,.021,.021,d>0?0x2d4533:0x36383b);
   sound(k,f,u+d*3.316,3.958,.223,.281,.474);
   f.box('inside',u+d*3.571,.418,.094,.165,.108,.031,0xf7ece2)
 }
 f.box('trim',u,4.043,.16,5.3,.129,.13,0xebe5da);
 screen(k,f,u,2.372,5.038,2.834,.22,'collab');
 const x=20.09,z=43.887;
 beam('trim',[x,Y,z],[x,Y+1.125,z],.072,steel,1,20);
 beam('trim',[x,Y,z],[x,Y+.069,z],.356,platinum,1,24);
 box('honey',x,Y+1.106,z,.786,.055,.511,0xffe7cb);
 box('inside',x,Y+1.147,z-.231,.787,.081,.036,0xd4c8aa);
 machine(k,x,Y+1.138,z,PI);
 beam('trim',[x+.306,Y+1.127,z-.111],[x+.276,Y+1.298,z+.055],.008,0x304545);
 beam('inside',[x+.276,Y+1.298,z+.055],[x+.18,Y+1.346,z+.152],.016,0x292c2f);
 k.collision(x,Y+.583,z,.716,1.162,.602);
 k.interact([x,Y+1.315,z],'改变截面高度',art.deeper,2.572)
}
function longTable(k,x,z,d,n,size,material='inside'){
 const {box,beam,shape}=k;
 const depth=.991,width=n*size,top=Y+.761;
 box(material,x,top-.024,z,depth,.046,width,0xf7dfbc);
 box('inside',x,top-.056,z,depth+.003,.013,width+.001,0xb8a688);
 box('inside',x+d*.107,Y+.458,z,.038,.487,width-.106,0x9c9d98);
 k.collision(x-d*.302,Y+.417,z,1.615,.812,width);
 for(let i=0;i<=n;i++){
   const v=z+(i-n*.5)*size;
   if(i<n)box('inside',x,top+.001,v,.984,.002,.007,0xa9997c);
   if(i%2===0||i===n){
     box('trim',x,Y+.375,v,.181,.687,.062,gray);
     box('trim',x,Y+.088,v,.871,.064,.08,gray);
     for(let m of [-1,1])box('seatBase',x+m*.363,Y+.036,v,.097,.069,.075,0x394244)
   }
 }
 for(let j=0;j<n;j++){
   const u=z+(j-(n-1)*.5)*size;
   const a=d>0?PI/2:-PI/2;
   seat(k,x-d*.803,Y,u,a+(k.rnd()-.5)*.133,'mesh','协作中心研讨席');
   if(j%2===1||j===0)machine(k,x-d*.016,top,u,-a);
   else pad(k,x-d*.228,top,u,0x48352a,-a+(k.rnd()-.5)*.12);
   bottle(k,x+d*.208,top,u+d*.321,true);
   // Blank place cards, cups and coasters are intentionally free of personal information.
   box('inside',x+d*.353,top+.052,u,.021,.103,.219,0xf7f1e5);
   box('inside',x+d*.367,top+.088,u,.012,.024,.217,0xb85135);
   for(let v of [-.047,.021,.047])box('inside',x+d*.367,top+.049,u+v,.011,.021,.008,0x797570);
   box('inside',x-d*.115,top+.009,u+d*.382,.204,.011,.141,0x2b3435);
   beam('inside',[x-d*.111,top+.013,u+d*.361],[x-d*.111,top+.123,u+d*.361],.034,0xbb8e68,1.244,12);
   beam('inside',[x-d*.111,top+.12,u+d*.361],[x-d*.111,top+.139,u+d*.361],.045,ivory,1,12);
   if(j%3===0){
     box('inside',x+d*.26,top+.055,u-d*.379,.131,.103,.218,0x287f9b);
     box('inside',x+d*.261,top+.124,u-d*.379,.042,.044,.106,ivory)
   }
 }
 k.floor('shadow',x-.998,z-width*.526,x+.998,z+width*.526,Y+.004,0x272214,1.996,width*1.052,0,0)
}
function ceiling(k,doors){
 const {box,block}=k;
 block('hall',l,41.913,r,73.483,4.976,5.732,ivory,true);
 block('hall',room,42.031,r,end,top,4.967,0xd9d7cf,true);
 section(k,'协作中心吊顶',wing,G,5.96,17.23,()=>{
   for(let x of [room+.313,r-.317]){
      box('hall',x,top-.108,50.445,.751,.326,16.953,ivory);
      for(let z=43.19;z<58.57;z+=3.691){
        box('inside',x,top-.285,z,.233,.033,1.344,0x6d7271);
        for(let h of [-.073,-.024,.024,.073])box('hall',x+h,top-.309,z,.025,.024,1.337,ivory)
      }
   }
   box('hall',midX,top-.083,42.319,14.149,.261,.49,ivory);
   for(let i=0;i<6;i++){
     const x=10.69+i*2.231;
     for(let j=0;j<6;j++){
       const z=43.586+j*2.689;
       box('inside',x,top-.018,z,.446,.043,1.463,0x989e9c);
       box('glow',x,top-.044,z,.391,.021,1.413,0xfffbf5);
       if(i%2)box('trim',x-.709,top-.039,z,.11,.061,.111,0xe4e1dc);
       if(j===2||j===4){
         box('hall',x+.686,top-.019,z+.33,.52,.041,.52,0xd6d2c8);
         box('inside',x+.686,top-.035,z+.33,.457,.017,.458,0xbebcb4)
       }
     }
   }
   lampArray(k,[3.996,42.058,8.931,58.889],4.973,2,4,false);
   lampArray(k,[4.055,59.147,23.014,73.413],4.972,6,4,false)
 })
}
function roomWalls(k,art,doors){
 const {axis,block,box}=k;
 // West breakout wall and writable partitions.
 const side=axis(room,end,room,42.018);
 cutwall(k,side,G,4.712,[[4.11,6.424,2.72]],ivory,.15);
 doors.pair(side,5.267,2.314,'协作中心小组讨论区',false,Y);
 const back=axis(room,end,r,end),p=16.113-room,w=2.714;
 glazing(k,back,G,3.786,[[p-w*.5,p+w*.5,2.749]],1.549,0x77796e);
 doors.pair(back,p,w,'协作中心研讨室',false,Y);
 art.place(back,p,3.271,2.087,.456,'协作中心研讨室','SEMINAR ROOM',4);
 block('plaster',room,end-.091,23.618,end+.09,3.74,5.067,0xe9dfcf,true);
 const entry=axis(l,z1,23.659,z1);
 // Keep both entries set back from the northern circulation core.
 const gates=[13.763,20.233];
 glazing(k,entry,G,4.979,gates.map(u=>[u-l-1.168,u-l+1.168,2.736]),1.641,0x707775);
 for(let x of gates)doors.pair(entry,x-l,2.336,'北楼协作中心',false,Y);
 art.place(entry,16.907-l,3.246,3.242,.766,'工学院协作中心','ENGINEERING   /   COLLABORATION CENTRE',4,.13);
 section(k,'协作中心装修',wing,G,5.104,17.4,()=>{
   acoustic(k,side,.128,4.036,G,4.23,.088,0xe6dcc7);
   acoustic(k,side,6.504,side.L-.127,G,4.23,.088,0xeae6d8);
   side.box('inside',10.821,2.13,.147,5.746,1.938,.071,0xf4f1ea);
   side.box('trim',10.821,1.133,.25,5.747,.038,.136,0x989a90);
   for(let t=0;t<4;t++)side.box('inside',8.321+t*.337,1.168,.28,.197,.022,.018,[0x475b64,0xb04438,0x302d2b,0x3a7158][t]);
   for(let u=0;u<8;u++){
     const z=43.002+u*2.101;
     box('inside',23.183,.356,z,.079,.519,2.093,0xdfbf81);
     box('trim',23.162,.674,z,.144,.023,2.092,0xa9aaa0)
   }
   for(let [a,b] of [[.096,p-w/2-.04],[p+w/2+.04,back.L-.089]]){
     back.box('inside',mid(a,b),1.406,.044,b-a,.123,.01,0xc5d0cc);
     back.box('inside',mid(a,b),1.491,.044,b-a,.019,.01,0xc5d0cc);
   }
   const f=axis(3.943,58.82,3.943,42.066);
   for(let i=0;i<3;i++){
     const x=3.31+i*5.27;
     f.box('honey',x,1.913,.099,4.61,3.292,.22,0xdfba8d);
     f.box('inside',x,1.948,.221,4.159,2.069,.031,0xf3eddd);
     f.box('trim',x,.924,.242,4.181,.027,.123,steel)
   }
 })
}
function breakout(k,art,doors){
 const {box,beam,block,axis}=k;
 const x=6.277;
 for(let [i,z] of [45.393,50.112,55.486].entries()){
    beam('honey',[x,Y+.703,z],[x,Y+.771,z],.747,i===1?0xe2bd82:0xf1d6ae,1,32);
    beam('rail',[x,Y+.048,z],[x,Y+.707,z],.067,steel,1,12);
    beam('trim',[x,Y,z],[x,Y+.058,z],.371,steel,1,20);
    k.collision(x,Y+.39,z,1.385,.78,1.385);
    for(let a=0;a<6;a++){
      const t=PI/3*a+.296,u=x-Math.sin(t)*1.098,v=z+Math.cos(t)*1.097;
      seat(k,u,Y,v,t,'mesh','小组讨论席');
      k.collision(u,Y+.386,v,.521,.772,.522)
    }
    if(i!==0)pad(k,x-.18,Y+.773,z+.37);
    if(i===2)machine(k,x+.23,Y+.773,z-.21,PI);
 }
 const xx=16.902;
 const area=k.axis(3.961,73.196,3.961,59.229);
 for(let j=0;j<3;j++){
   const z=61.521+j*4.385;
   box('honey',4.181,1.614,z,.42,3.092,3.806,0xc5a37c,0,true);
   for(let i=0;i<5;i++){
     const y=.461+i*.486;
     box('inside',4.395,y+.204,z,.047,.401,3.636,0x604e3e);
     box('honey',4.492,y,z,.346,.049,3.682,0xe8bd86);
     let v=z-1.669;
     while(v<z+1.619){
       let w=.031+k.rnd()*.058,h=.222+k.rnd()*.122;
       let col=k.pick([0xe1e0cd,0xc8945d,0x477879,0x3c5961,0x9a6147,0xd0c3a1,0x385662]);
       box('inside',4.541,y+.024+h/2,v+.5*w,.212,h,w,col);
       if(k.rnd()<.39)box('inside',4.649,y+h*.76,v+w*.5,.006,.021,w*.83,ivory);
       v+=w+.003+(k.rnd()<.08?k.rnd()*.221:0)
     }
   }
   const f=7.531;
   box('panel',f,.833,z,2.646,.073,.962,0xeac696);
   for(let d of [-1,1]){
     box('inside',f+d*1.164,.471,z,.109,.687,.876,gray);
     for(let a of [-1,0,1])seat(k,f+a*.807,Y,z+d*.823,d>0?0:PI,'mesh','研读桌座位');
     box('trim',f+d*.847,.976,z,.062,.209,.068,0x848675)
   }
   box('glow',f,1.103,z,1.851,.074,.092,0xfff3cf);
   k.collision(f,Y+.389,z,2.676,.771,2.131);
   pad(k,f+.146,.872,z+.203);machine(k,f-.759,.871,z-.18,PI)
 }
 for(let i=0;i<2;i++){
   const u=i?20.593:12.717,dir=i?-1:1;
   for(let j=0;j<2;j++){
     const z=63.071+4.777*j;
     const x=u-.518*dir;
     box('seatBase',x,.246,z,.874,.333,3.621,0xb9956c);
     k.shape('fabric','cushion',[x-.31*dir,.674,z],[.218,.913,3.588],0x4a807b);
     for(let q=0;q<4;q++){
       const v=z+(q-1.5)*.877;
       k.shape('fabric','cushion',[x+.058*dir,.483,v],[.759,.195,.868],0x678c89);
       k.seat(x+.061*dir,.569,v,dir>0?PI*.5:-PI*.5,'靠窗沙发')
     }
     k.collision(x,.552,z,.886,.852,3.618);
     box('honey',x+dir*1.297,.558,z,.764,.072,2.287,0xecc490);
     box('seatBase',x+dir*1.297,.324,z,.38,.416,1.828,0x7e7262);
     k.collision(x+dir*1.297,.355,z,.762,.508,2.287);
     pad(k,x+dir*1.297,.598,z+.136);
     bottle(k,x+dir*1.36,.597,z-.544)
   }
 }
 for(const x of [10.407,22.456])for(const z of [59.891,71.899])doors.consolePlant(x,z,1.961,G,1.087)
}
export function collaboration(k,art,doors){
 const {box,block,axis}=k;
 block('marble',3.917,42.02,23.251,73.417,G+.002,Y,0xc6c8c1);
 block('carpet',3.934,42.02,9.077,58.884,Y+.001,Y+.012,0xc8c4ba);
 block('carpet',3.942,58.935,23.27,73.419,Y+.001,Y+.012,0xd3cbbd);
 roomWalls(k,art,doors);ceiling(k,doors);stage(k,art);
 section(k,'协作中心研讨室',space,G,top,13.872,()=>{
    longTable(k,12.825,50.49,1,10,1.069);
    longTable(k,19.61,50.49,-1,10,1.069);
    for(let j=0;j<4;j++)indoorBromeliads(k,16.186,Y,46.539+j*2.66,.698,2.252,true);
    for(let d of [-1,1]){
      for(let j=0;j<6;j++){
        if(d<0&&(j===3||j===4||j===5))continue;
        const x=midX+d*5.983,z=46.671+j*1.757;
        box('inside',x,Y+.737,z,.763,.046,1.584,0xf5dfb5);
        for(const s of [-1,1])box('trim',x,Y+.378,z+s*.707,.683,.704,.052,gray);
        seat(k,x+d*.659,Y,z,d>0?-PI/2:PI/2,'mesh','协作中心旁听席');
        k.collision(x+d*.268,Y+.419,z,1.399,.818,1.555);
        if(j%2)machine(k,x,Y+.761,z,d>0?PI/2:-PI/2);
        bottle(k,x,Y+.761,z+.387,true)
      }
    }
 });
 section(k,'协作中心讨论和阅读区',[l,z0,r,z1],G,4.92,13.762,()=>breakout(k,art,doors));
 k.spawn('工学院北楼协作中心',[18.089,1.748,52.079],[15.91,1.839,42.309],
   '研讨室有两排相对的长桌和红色凤梨花。使用演示台可观察梁截面高度对抗弯刚度的影响。','室内');
}
