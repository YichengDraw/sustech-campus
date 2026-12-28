// Lecture photographs (SUSTech News, Sep 17 and Oct 15) show a lecturer
// beside the white lectern and listeners in groups. Times and seats are simulated.
import {D,PI,rng} from '../src/base.js';
import {G} from './frame.js';
import {handMic} from './handMic.js';
const room='labsWest-a1';
const groups=[
 [8,9,12,13,14,20],
 [4,5,10,11,15,16,18,19],
 [6,7,9,12,13,14,21],
 [2,3,8,9,11,15,16,17,18],
 [5,6,10,12,13,14,20,21],
 [7,11,12,15,18,19],
 [4,5,9,10,14,15,22],
 [6,11,12,17,18],
 [3,4,15,19],
 [12,13,20],
 [17,18]
];
function listener(place){
 const {x,y,z,a,row,seat,side}=place;
 if(!groups[row-1]?.includes(seat))return false;
 const key=65000+(row-1)*23+seat,random=rng(key*14731+2323);
 // Bodies follow the chair. Gaze converges on the lecturer and centre screen.
 const dist=4.8+1.322*(row-1);
 return {x,y,z,yaw:PI-a,place,type:[0,1,2,3,4,5,6,7,9][Math.floor(random()*9)],
   audience:room,activity:'sit',neutralYaw:Math.atan2(side-1.01,dist)*.63+random()*.116-.058,
   neutralPitch:Math.atan2(.098*(row-1)-1.134,dist)*.82,
   scale:.883+.086*random(),width:.954+.059*random(),reading:false,standing:false,
   key,id:-1,seed:random(),active:random()}
}
export function lecture(J,scope,start,x,centre){
 const places=J.out.seating;
 for(let i=start;i<places.length;i++){
   const place=places[i],q=i-start;
   Object.assign(place,{theatre:room,row:1+Math.floor(q/23),seat:1+q%23,scope,
      side:J.t.q(place.x,place.z)[1]-centre,hallCrowd:listener})
 }
 (D.programmes??={})[room]=[[10,11.25],[14.5,16]];
 // Stay clear of the lectern, its microphone, the visitor's remote and stairs.
 // The guest gestures on stage. The visitor keeps control of slide changes.
 const pos=J.world(x+2.889,G+.28,centre+3.401),yaw=J.worldYaw(PI*.5-.036);
 (D.lectureStages??=[]).push(({add,actors,talks})=>{
   const [x,y,z]=pos;
   const a=add(actors,{role:'lecturer',activity:'serve',type:2,scale:1.006,desk:1.051,x,y,z,yaw,
     width:.982,head:0,nod:0,serve:.54,room,top:0xb7d3de,pants:0x334253,key:65000});
   Object.assign(a,{scope,live:false,next:0,manualUntil:-50});
   const mic=handMic(J.T,a,scope);
   J.dynamic.push(mic.material);
   a.present=mic.present;
   talks.set(room,a)
 })
}
