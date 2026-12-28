import {stageDoor} from './hallDetails.js';
import {PI} from './kit.js';
import {Ground} from './campus.js';
import {axes,oriented} from '../academic/frame.js';
import {clock,wallDrapes} from '../academic/av.js';
import {lectureChairs,lectern,exitMark,aisleLights} from './lectureKit.js';

// 2025 venue sheet, rear wall photograph and both stage flanks.
// In this local frame the audience faces +z. The main entrance is on the stage wall.
const width=16.84,half=width/2,depth=17.59;
const layout={id:'1142',width,depth,count:[5,14,5],pitch:1.063,step:.548,rise:.139,rows:12,
   aisles:1.264,first:4.207,tone:0x386999,back:0xb67444};
export function auditorium(K,art,tools,ink){
 const space=axes('1142','1142 报告厅',94.54,92.858,90,0,width,depth);
 const k=oriented(K,space);
 const {box,block,axis,beam,shape,tint,rnd}=k;
 const {pair,plaque}=tools;
 const back=-depth,top=7.772,ivory=0xf6edda,oak=0xe6b77e;
 // Front casing and two independent double doors opening into the exhibition foyer.
 const door=1.874,centres=[-7.095,7.095],f=axis(-half,0,half,0);
 const cuts=[-half,centres[0]-door/2,centres[0]+door/2,centres[1]-door/2,centres[1]+door/2,half];
 for(let i=0;i<5;i++){
   const x=cuts[i],xx=cuts[i+1],entry=i%2===1;
   const q=(x+xx)/2;
   const bottom=entry?pair(f,q+half,door,'1142 报告厅'+(q<0?'北门':'南门'),true,Ground,-1):Ground;
   block('plaster',x,-.151,xx,.12,bottom,7.94,0xf9f4e5,true);
   block('panel',x,-.228,xx,-.148,bottom,7.86,oak);
   if(entry){
     plaque(f,q+half,3.086,.16,2.09,.583,art.tag('1142  报告厅','LECTURE HALL',1),'trim',0xc4b8a3);
     exitMark(k,q,2.859,-.236);
     for(let s of [-1,1])box('panel',q+(.905+.082)*s,1.35,-.146,.098,2.54,.191,0xc89760)
   }
 }
 // Stage outlets, cameras, front loudspeaker grilles and tawny wood framing.
 const screen=8.17,sh=screen*9/16,cy=3.776;
 const front=axis(half,-.229,-half,-.229);
 box('seatBase',0,cy,-.302,screen+.154,sh+.137,.159,0x362e26);
 box('trim',0,cy,-.394,screen+.067,sh+.069,.042,0xaa9888);
 front.side('projector',half-screen*.5,half+screen*.5,cy-sh*.5,cy+sh*.5,.193);
 for(let s of [-1,1]){
   const x=s*5.872;
   box('seatBase',x,4.187,-.276,.437,.928,.136,0x252828);
   for(let i=0;i<23;i++)box('seatBase',x,3.777+i*.038,-.348,.413,.01,.015,0x393635);
   box('seatBase',s*4.694,3.411,-.331,.247,.049,.232,0x363736);
   shape('inside','sphere',[s*4.694,3.512,-.364],[.169,.163,.17],0x20282a);
   beam('seatBase',[s*4.694,3.517,-.4],[s*4.694,3.517,-.465],.044,0x242a2e,1,12);
   box('plaster',s*5.27,3.93,-.343,.551,7.82,.24,0xe4dfd4);
   for(let j of [-1,1])box('trim',s*5.27+j*.279,3.932,-.458,.014,7.761,.019,0x9f8d76);
   for(let y=1.92;y<7.74;y+=1.926)box('inside',s*5.27,y,-.465,.569,.012,.005,0x987f66);
 }
 for(let x of [-4.745,-3.272,.293,2.745,4.719]){
   box('inside',x,.414,-.245,.213,.112,.035,0xeadfce);
   for(let s of [-1,1])box('inside',x+.054*s,.414,-.266,.043,.032,.011,0x978870)
 }
 // Doors, monitor and wooden ribs leave very fine butt joints on the facing.
 for(let side of [-1,1]){
   for(let i=0;i<5;i++){
     const x=side*(.469+i*.977);
     box('inside',x,6.804,-.232,.0043,1.308,.005,0x865431);
     box('inside',x,.831,-.232,.0043,1.251,.005,0x99653d)
   }
   for(let j=0;j<2;j++){
     const x=side*(6.738+j*.661);
     box('inside',x,5.209,-.232,.0031,4.371,.004,0x835937)
   }
 }
 const port=stageDoor(k,half);
 // The side-wall relief terminates at the stepped ceiling coves.
 for(let s of [-1,1]){
   const x=s*half;
   const groups=s<0?[[back-.041,-port.r],[-port.l,.114]]:[[back-.041,.114]];
   for(let [a,b] of groups)block('plaster',x-.085,a,x+.085,b,Ground,7.95,ivory,true);
   for(let i=0;i<15;i++){
     const z=-depth*(i+.5)/15;
     const wood=tint(oak,.943+.081*rnd());
     for(let [a,b] of groups){
       const l=Math.max(a,z-depth/30+.0045),r=Math.min(b,z+depth/30-.0045);
       if(r-l>.004)box('auburn',x-s*.096,3.777,(l+r)*.5,.052,7.55,r-l,wood)
     }
     box('panel',x-s*.197,5.954,z,.174,3.56,depth/15-.008,tint(oak,.968+.053*rnd()));
   }
   for(let z of [-1.229,-8.276]){
     box('panel',x-s*.248,3.894,z,.495,7.87,.872,z>-3?0xf3e6cf:0xe8b77d,0,true);
     box('auburn',x-s*.503,3.914,z,.021,7.8,.822,z>-3?0xf3ecd6:0xe8b178)
   }
   if(s<0)for(let [l,r] of [[.056,port.l],[port.r,3.926]])box('panel',x-s*.127,Ground+.091,-(l+r)*.5,.212,.182,r-l,0x906547);
   else box('panel',x-s*.127,Ground+.091,-1.966,.212,.182,3.926,0x906547)
 }
 // Rear window drapes are divided by a structural pier carrying a wall clock.
 block('matt',-half,back-.521,half,back,0,7.94,0x353735,true);
 block('panel',-half,back,half,back+.304,5.658,7.9,oak);
 box('panel',0,4.035,back+.214,.876,7.756,.502,0xe7b87f);
 for(let s of [-1,1]){
   const edge=s*(half-.366),mid=s*.35;
   wallDrapes(k,axis(-half,back,half,back),Math.min(edge,mid)+half,Math.max(edge,mid)+half,1.368,4.396,2,0xc4b6a6,.183);
   box('auburn',s*(half-.286),3.171,back+.123,.601,6.26,.289,0xe7b885)
 }
 clock(k,axis(-half,back,half,back),half,5.541,.62,.577);
 box('inside',-1.682,6.014,back+.379,.123,.201,.169,0x333939);
 // Smooth plaster steps, recessed line lighting and ventilation slots.
 for(let i=0;i<7;i++){
   const z=-(i+1)*depth/7,d=depth/7,b=7.484-i*.062;
   box('hall',0,b+.198,z+d/2,width,.397,d-.009,i%2?0xf4eadd:0xfdf5e8);
   if(i%2===1){
     box('steel',0,b-.022,z+.181,width,.044,.118,0x686560);
     for(let x=-half+.831;x<half-.344;x+=4.16)box('inside',x,b-.023,z+.93,.398,.051,.547,0x99928b)
   }else if(i!==6){
     box('panel',0,b-.068,z+.009,width,.152,.139,0xe3c9ad);
     box('glow',0,b-.141,z+.027,width-.12,.052,.128,0xffefcc)
   }
   for(let j=0;j<10;j++){
     const x=-half+.89+j*(width-1.78)/9;
     aisleLights(k,x,b-.002,z+.577,.073);
     if(!i||i%2)aisleLights(k,x,b-.003,z+1.952,.073);
     if(j%3===1){
       box('trim',x,b-.025,z+.286,.092,.052,.092,0xd9cfc7);
       beam('inside',[x,b-.021,z+.286],[x,b-.071,z+.286],.018,0x72665c,.68,10)
     }
     if(j===3||j===6){
       box('trim',x,b-.028,z+1.357,.446,.046,.293,0xb9b1a3);
       for(let m=0;m<10;m++)box('seatBase',x-.18+m*.04,b-.056,z+1.357,.019,.012,.226,0x504e4c);
       box('inside',x,b-.014,z+.951,.472,.017,.004,0xc3bfb2)
     }
   }
 }
 block('plaster',-half,back,half,-.14,7.772,7.915,ivory);
 lectureChairs(k,layout);
 k.zone('1142 · 讲台',0,-4.1,28,()=>lectern(k,art,ink,layout,3.896,-1.946,'projector',art.change));
 return {name:'1142 报告厅',space,range:[-half,back,half,0,.089,top],
   display:[0,cy,-.423,-screen],buttons:[[-8.292,1.568,-3.263,PI*.5],[5.747,1.387,-.233,PI]]}
}
