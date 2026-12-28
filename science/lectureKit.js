import {edgeOfRow} from './hallDetails.js';
import {classSession} from './sessions.js';
import {PI,rand} from './kit.js';
import {Ground} from './campus.js';

export function aisleLights(k,x,y,z,r=.067){
 k.beam('trim',[x,y+.011,z],[x,y-.017,z],r+.017,0xcfc7bb,1,10);
 k.beam('glow',[x,y-.021,z],[x,y-.033,z],r,0xfff6e4,1,10)
}
export function exitMark(k,x,y,z,f=null){
 if(f)f.box('beacon',x,y,z-.013,.382,.144,.04,0x1b8959);
 else k.box('beacon',x,y,z-.013,.382,.144,.04,0x1b8959);
 const tex=k.materials.sticker('报告厅出口',240,88,(p,w,h)=>{
   p.fillStyle='#007143';p.fillRect(0,0,w,h);
   p.fillStyle='#d4ffe4';p.fillRect(14,12,46,65);
   p.fillStyle='#007143';p.fillRect(20,17,36,60);
   p.fillStyle='#efffe9';p.beginPath();p.arc(42,27,5.4,0,2*PI);p.fill();
   p.strokeStyle='#efffe9';p.lineWidth=5;p.lineCap='round';p.beginPath();
   p.moveTo(30,47);p.lineTo(34,37);p.lineTo(42,35);p.lineTo(50,47);p.lineTo(59,46);
   p.moveTo(42,36);p.lineTo(35,48);p.lineTo(25,61);p.lineTo(16,61);
   p.moveTo(36,49);p.lineTo(48,54);p.lineTo(49,68);p.stroke();
   p.textAlign='center';p.font='bold 32px sans-serif';p.fillText('安全出口',151,43);
   p.font='bold 22px Arial, sans-serif';p.fillText('E X I T',151,69)
 });
 if(f)f.side('sign',x+.185,x-.185,y-.067,y+.067,z-.036,0xffffff,tex);
 else k.axis(x+.185,z-.036,x-.185,z-.036).side('sign',0,.37,y-.067,y+.067,0,0xffffff,tex)
}

// Occupants of the new small lecture rooms have a separate deterministic stream.
// Adding these rows leaves the reading groups in the surrounding buildings in place.
export function reader(seat,seed,reading=false,on=true){
 if(!on){seat.hallCrowd=()=>false;return}
 const r=rand(417199103+seed*9534623);
 const listener={x:seat.x,y:seat.y+.003,z:seat.z,place:seat,yaw:PI-seat.a+(r()-.5)*.092,
   type:[0,1,2,3,4,5,6,7,9][Math.floor(r()*9)],scale:.861+.08*r(),width:.959+.061*r(),
   activity:reading?'read':'sit',reading,standing:false,key:82200+seed,id:-1,seed:r(),active:.28+.72*r()};
 seat.hallCrowd=()=>listener
}

export function lectureChairs(k,layout){
 const {width,depth,id,count,step,pitch,rise,rows,first,aisles,tone,back}=layout;
 const {box,block,shape,collision,ramp,floor,tint}=k;
 const main=id==='1142',math=id==='M1001';
 const span=count.reduce((a,b)=>a+b*step,0)+(count.length-1)*aisles;
 const banks=[],walks=[];
 const limit=width*.5;
 let left=-span*.5;
 if(limit+left>.873)walks.push([-limit,left]);
 for(let c of count){
   const end=left+c*step;
   banks.push([left,end,c]);
   if(banks.length<count.length)walks.push([end,end+aisles]);
   left=end+aisles
 }
 if(limit-span*.5>.873)walks.push([span*.5,limit]);
 const rear=-first-(rows-1)*pitch,maxRise=(rows-1)*rise,end=rear-pitch*.526;
 const threshold=first-pitch*.472;
 block('honey',-limit,-depth,limit,.018,-.058,Ground,main?0xf6d299:0xe2ba82,true);
 for(let j=0;j* .197<threshold-.62;j++){
   box('inside',0,Ground+.0019,-.496-j*.197,width-.04,.002,.004,0xb88e55)
 }
 const ledge=main?.046:.031;
 box('trim',0,Ground+.003,-threshold,width-.31,.007,ledge,0xcba454);
 for(let [a,b]of walks){
   const x=(a+b)*.5;
   ramp(x,-first,x,rear,b-a+.004,Ground+.015,Ground+maxRise+.015);
   collision(x,Ground+maxRise*.5,rear-pitch*.266,b-a,maxRise,pitch*.543)
 }
 block('honey',-limit,-depth,limit,end,Ground,Ground+maxRise,0xe1b479,true);
 for(let i=0;i<rows;i++){
   const z=-first-i*pitch,y=Ground+i*rise;
   if(i>0)box('honey',0,(y+Ground)*.5,z-.026*pitch,width,y-Ground,pitch+.003,0xe4b577);
   for(const [a,b]of walks){
     box('trim',(a+b)*.5,y+.004,z+.431*pitch,b-a-.013,.007,.041,0xb69a60);
     box('seatBase',(a+b)*.5,y+.004,z+.388*pitch,b-a-.023,.007,.022,0x86684d);
     if(i>0)box('glow',b-.165,y-rise*.481,z+pitch*.475+.007,.133,.026,.016,0xffdeaa)
   }
   for(const [a,b]of banks){
     const l=a===banks[0][0]&&limit+a<=.873?-limit:a;
     const r=b===banks.at(-1)[1]&&limit-b<=.873?limit:b;
     if(i>0)collision((l+r)*.5,(y+Ground)*.5,z-.026*pitch,r-l,y-Ground,pitch+.001);
     box('trim',(a+b)*.5,y+.004,z+pitch*.442,b-a,.006,.027,0x997046);
     collision((a+b)*.5,y+.256,z+.014,b-a-.015,.474,.391);
     collision((a+b)*.5,y+.697,z-.212,b-a-.015,.536,.122)
   }
 }
 const seed=math?1100:id==='C1038'?1400:1700;
 const random=rand(seed);
 const velvet=0x253445,brass=0xbe9d63,iron=0x343539;
 const places=[];
 const scope=k.zone(id+' · 听众席',0,-depth*.5,main?29:22,()=>{
   for(let i=0;i<rows;i++){
     const z=-first-i*pitch,y=Ground+rise*i;
     for(const [a,b,n]of banks){
       const bank={id,row:i};
       floor('shadow',a-.348,z-.598,b+.348,z+.536,y+.006,0x221a14,b-a+.696,1.134,0,0);
       for(let j=0;j<n;j++){
         const x=a+(j+.5)*step,seat=tint(tone,.886+random()*.168);
         const wood=tint(back,.87+random()*.189);
         const w=step-.061;
         shape('fabric','cushion',[x,y+.44,z+.023],[w,.143,.459],seat);
         shape('fabric','cushion',[x,y+.708,z-.214],[w,.155,.766],seat,0,-PI*.5-.109);
         shape('honey','cushion',[x,y+.676,z-.288],[w-.018,.051,.672],wood,0,-PI*.5-.109);
         shape('seatBase','cube',[x,y+.356,z+.002],[w-.021,.068,.375],iron);
         shape('seatBase','cube',[x,y+.344,z-.211],[w+.008,.205,.074],0x292b2f);
         const tablet=(i*5+j*11+seed)%9===2&&!math;
         if(tablet){
           shape('seatBase','cushion',[x-.045,y+.759,z+.349],[.306,.031,.262],0x414442);
           shape('seatBase','cube',[x-.221,y+.706,z+.242],[.027,.124,.115],0x242c2d)
         }
         if(!main)shape('trim','cube',[x,y+.898,z-.347],[.089,.038,.009],0xc8b398,0,-.106);
         k.seat(x,y+.495,z,PI,main?'坐在报告厅第'+(i+1)+'排':id+' 报告厅第'+(i+1)+'排');
         const place=k.out.seating.at(-1);
         place.rowBank=bank;place.rowIndex=j;
         place.posture={floorY:k.elevation+y};
         if(math&&!i)Object.assign(place.posture,{kneeY:k.elevation+.778,deskY:k.elevation+.852,deskEdge:first-3.192});
         if(math&&!i)place.desktop={top:.852-y-.495,reach:first-2.991};
         if(tablet){
           Object.assign(place.posture,{kneeY:k.elevation+y+.7435,deskY:k.elevation+y+.7745,deskEdge:.218});
           place.desktop={top:.2795,reach:.349}
         }
         places.push({seat:place,row:i,local:j,x,n})
       }
       for(let j=0;j<=n;j++){
         const x=a+j*step;
         shape('seatBase','cube',[x,y+.027,z-.037],[.111,.041,.362],0x34363a);
         shape('seatBase','cube',[x,y+.309,z-.074],[.056,.59,.082],0x3a3b3f,0,-.181);
         shape('seatBase','cube',[x,y+.587,z-.002],[.066,.067,.239],0x2f3439);
         if(main){
           shape('seatBase','cube',[x,y+.609,z+.024],[.072,.052,.403],0x282826);
           if(j&&j<n)shape('honey','cube',[x,y+.641,z+.017],[.079,.039,.407],0xb9773f);
           else edgeOfRow(k,x,y,z,i+1,j?1:-1,0x416788)
         }else shape('fabric','cushion',[x,y+.641,z+.011],[.078,.073,.411],velvet);
         if(!main&&(!j||j===n))shape('trim','cube',[x,y+.607,z+.173],[.069,.074,.015],brass);
       }
     }
   }
 });
 classSession(k,layout,places,scope)
}

export function lectern(k,art,ink,layout,x,z,id,change){
 const {box,shape,face,beam,axis}=k;
 const main=layout.id==='1142',math=layout.id==='M1001';
 const wood=main?0xc68a4e:math?0x71462e:0x996343,edge=main?0xda9e5d:math?0x5d3422:0x7c4c2f;
 const y=Ground;
 box('honey',x,y+.064,z,1.099,.112,.658,edge);
 box('honey',x,y+.535,z,.826,.921,.506,wood,0,true);
 box('honey',x,y+1.003,z,1.221,.136,.715,wood);
 box('honey',x,y+1.153,z-.31,1.247,.237,.103,edge);
 for(let side of [-1,1])box('honey',x+side*.591,y+1.122,z,.071,.169,.678,edge);
 box('inside',x,y+.197,z+.254,.588,.106,.017,0x655342);
 for(let j=0;j<13;j++)box('inside',x-.226+j*.037,y+.197,z+.264,.014,.066,.011,0x382f2c);
 box('trim',x,y+1.075,z+.073,.428,.022,.276,0x404345);
 shape('seatBase','cube',[x,y+1.223,z-.095],[.435,.277,.017],0x1b2224,0,-.267);
 face(id,[x-.199,y+1.101,z-.049],[x+.199,y+1.101,z-.049],
   [x+.199,y+1.343,z-.115],[x-.199,y+1.343,z-.115]);
 for(let j=0;j<4;j++)for(let i=0;i<12;i++)shape('inside','cube',[x+(i-5.5)*.028,y+1.092,z-.015+j*.036],[.024,.009,.027],0x4e5454);
 shape('trim','cube',[x,y+1.092,z+.157],[.142,.004,.053],0x5c6364);
 for(let s of [-1,1]){
   beam('seatBase',[x+s*.353,y+1.073,z-.168],[x+s*.34,y+1.381,z-.041],.01,0x272d31);
   beam('seatBase',[x+s*.34,y+1.381,z-.041],[x+s*.186,y+1.479,z+.145],.011,0x272d31);
   beam('carpet',[x+s*.186,y+1.479,z+.145],[x+s*.159,y+1.486,z+.207],.028,0x19202a)
 }
 const p=axis(x+.57,z-.366,x-.57,z-.366);
 p.side('sign',.021,1.119,y+1.049,y+1.253,.004,0xffffff,art.welcome);
 if(main)ink.emblem(axis(x+.41,z-.256,x-.41,z-.256),.41,y+.597,.004,.381);
 k.interact([x,y+1.264,z+.151],main?'切换讲座投影':'切换 '+layout.id+' 投影',change,2.22);
 if(main){
   const stool=x+1.07;
   box('inside',stool,y+.426,z+.288,.436,.066,.391,0xfbf5e9,0,true);
   for(let a of [-1,1])for(let b of [-1,1])box('inside',stool+a*.17,y+.208,z+.288+b*.146,.047,.414,.049,0xf1eae1)
 }
}
