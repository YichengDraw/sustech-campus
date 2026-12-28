import {D} from '../src/base.js';
import {paperSite} from '../src/writer.js';
import {PI,rand,clamp,inverse} from './kit.js';
import {Ground} from './campus.js';

// These are demonstration periods. They do not encode the university's
// timetable, attendance lists or any particular lecturer.
const programmes={
 '1142':{index:0,registration:54,hours:[[9,10.25],[15,16+1/6],[19,20.5]],podium:[3.896,-1.946],shirt:0x374e5e,model:6},
 'P1078':{index:1,registration:21,hours:[[10.5,11.5],[16.25,17.25]],podium:[1.28,-1.54],shirt:0xe1ded1,model:2},
 'C1038':{index:2,registration:24,hours:[[8.5,9.5],[14.25,15+1/6]],podium:[1.28,-1.54],shirt:0x3a515f,model:9},
 'M1001':{index:3,registration:30,hours:[[10.75,11+35/60],[13.75,14+43/60],[17+40/60,18+35/60]],podium:[.687,-1.54],shirt:0xb9c4bd,model:4}
};
const outfits=[1,3,0,2,7,8,4,6,5,9,0,3,5,2,1,7];
const unused=()=>false;
function listener(place){
 const {x,y,z,a,target,serial,phase}=place;
 const r=rand(9830140+phase*21621+serial*6133),yaw=PI-a;
 const dx=target[0]-x,dz=target[2]-z;
 const angle=Math.atan2(dx,dz)-yaw;
 const atScreen=Math.atan2(Math.sin(angle),Math.cos(angle));
 const actor={x,y,z,place,yaw,type:outfits[Math.floor(r()*outfits.length)],audience:place.theatre,
   activity:'sit',neutralYaw:clamp(atScreen,-.731,.731)*.73+.088*r()-.041,
   neutralPitch:Math.atan2(y+.725-target[1],Math.hypot(dx,dz))*.687+.047*r(),
   scale:.859+r()*.082,width:.941+r()*.076,reading:false,standing:false,key:88219+phase*384+serial,
   id:-1,seed:r(),active:r()};
 if(place.desktop&&D.data?.['scribe.bin'])paperSite(actor,true);
 return actor
}
export function classSession(k,e,places,scope){
 const setup=programmes[e.id];
 const {index,registration,hours,podium,shirt,model}=setup;
 const key='science'+e.id;
 const target=k.world(0,e.id==='1142'?3.359:1.941,-.486);
 const here=k.world(podium[0],Ground+.009,podium[1]+.573);
 const yaw=k.worldYaw(PI);
 const candidates=[];
 for(const [i,q] of places.entries()){
    const {seat,row,local,x,n}=q;
    const r=rand(379113+index*80191+i*19201);
    const pair=rand(Math.floor((local+(row%2))* .5)*78321+row*6617+index*16341+(x<0?541:0));
    let score=(.65*r()+.35*pair())*(.71+.328*(x/e.width)**2);
    if(row===0)score*=e.id==='M1001'?.739:1.719;
    if(row===e.rows-2)score*=1.35;
    if(local===0||local===n-1)score*=1.52;
    seat.hallCrowd=unused;seat.scope=scope;
    if(row===e.rows-1||row===e.rows-2&&local===n-1||Math.abs(x)>e.width*.45)continue;
    candidates.push({seat,i,score})
 }
 for(const {seat,i} of candidates.sort((a,b)=>a.score-b.score).slice(0,registration)){
   Object.assign(seat,{serial:i,phase:index,theatre:key,target,hallCrowd:listener})
 }
 (k.out.classes??=[]).push({key,hours,registration,here,target,yaw});
 if(!k.climate)return;
 (D.programmes??={})[key]=hours;
 (D.lectureStages??=[]).push(({add,actors,talks})=>{
    const [x,y,z]=here;
    const a=add(actors,{role:'lecturer',activity:'serve',type:model,scale:.976,desk:1.063,x,y,z,
       yaw,width:.98,head:0,nod:0,serve:.54,room:key,top:shirt,pants:0x303537});
    const r=rand(41622+index)();
    const face=Math.atan2(podium[0],e.depth*.48);
    Object.assign(a,{key:88471+index,scope,live:false,next:0,manualUntil:-50,
      present(a,t){
        // Eyes follow one side of the room, then glance toward the notes.
        const h=t*.557+6.28*r,u=.5+.5*Math.sin(h*.91);
        const notes=Math.max(0,Math.sin(1.73*h))**5;
        const press=a.press||0;
        a.head=(1-press)*(face+.386*Math.sin(h*.714)+.123*Math.sin(h*1.731))*(1-.85*notes);
        a.nod=(1-press)*(-.046+.057*Math.cos(2.007*h)+.393*notes)+.47*press;
        a.gesture=(1-press)*Math.max(0,.052+.718*u-.501*notes)*(.62+.39*Math.sin(h*.61)**2);
        a.clench=.091+.183*a.gesture;
        a.posture=.036+.073*notes+.014*Math.cos(h*.941)
      }
    });
    // The visible speaker uses the same control as the visitor. A manual
    // selection holds the chosen slide until the visitor has had time to read.
    const title=e.id==='1142'?'切换讲座投影':'切换 '+e.id+' 投影';
    const button=k.out.interact.find(o=>o.label===title),advance=button?.action;
    if(advance){
      a.button=button.pos;
      a.page=()=>{
         a.changes=(a.changes??0)+1;
         return advance.call(button)
      };
      button.action=function(...args){
         a.manualUntil=(a.time||0)+90;
         a.next=a.manualUntil;a.pressed=false;
         return advance.apply(this,args)
      }
    }
    talks.set(key,a)
 })
}

// The 2025 floor plan places a wall and two operable doors on three paths
// generated from old ground-level centre lines. The only edits below are to
// synthetic pedestrians. They turn along the garden or approach the entrance
// and do not walk across a door panel that may have been shut by the player.
export function matchLanes(k){
 const link=k.out.alignLanes;
 k.out.alignLanes=rows=>{
   link?.(rows);
   const make=(x,z,w=.45,h=.071)=>{
     const [X,Y,Z]=k.world(x,h,z);return [X,Z,Y,w,w]
   };
   for(const row of rows){
     const [id,kind,,p]=row;if(kind!==3||!['p2','p4','p6'].includes(id))continue;
     const near=(point,x,z)=>{
       const [u,v]=inverse(...point);return Math.hypot(u-x,v-z)<.41
     };
     if(id==='p6'&&near(p.at(-1),40.98,121.9)){
       p.splice(p.length-5,5,make(43.02,132.81),make(40.79,132.55),make(38.28,132.49),make(36.13,132.4),make(34.061,132.083))
     }
     if(id==='p2'&&near(p.at(-1),68.15,100.47)){
       p.splice(0,p.length,make(56.458,123.596,.24),make(56.781,117.047,.363),make(57.709,111.36),
         make(58.677,108.54),make(60.052,106.929),make(62.033,105.669),make(68.039,103.279),
         make(70.712,102.94),make(72.171,102.639,.29))
     }
     if(id==='p4'&&near(p[0],68.15,100.47)){
       p.splice(0,15,make(87.634,81.171,.386),make(87.644,78.474,.386),make(87.423,76.884,.36),
        make(86.17,75.452),make(82.368,74.817),make(76.373,75.102),make(70.614,75.229),
        make(65.412,75.241),make(61.853,74.891),make(59.194,73.466))
     }
   }
 }
}
