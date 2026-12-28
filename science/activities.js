// Standalone schedules for public lecture and seminar spaces. Times, slides,
// attendance and performers are illustrative. Real visitors take precedence.
import {D} from '../src/base.js';
import {paperSite} from '../src/writer.js';
import {rand,PI,clamp} from './kit.js';
const neutral=[0x485565,0xe7dcd6,0x888477,0x929892,0x3a4456,0x7b93a9,0x303c46,0xe5e7e5,0xb9c8d2,0x755956,0x786977,0x483b3d];
const varied=[0xbabb9c,0x455974,0x8e675d,0x674552,0xb8af96,0x728496,0x52726b,0xded2c4,0xb5c8d8,0x9789a7,0x413349,0xa9b6c6,0x876a5d];
const empty=()=>false;
function hear(s){
 const {x,y,z,a,target,serial,event}=s;
 const {formal,id,key}=event;
 const random=rand(131519+id*357407+serial*43367);
 const yaw=PI-a,look=Math.atan2(target[0]-x,target[2]-z)-yaw;
 const pitch=Math.atan2(y+.712-target[1],Math.hypot(target[0]-x,target[2]-z));
 const clothing=formal?neutral:random()<.385?neutral:varied;
 const size=.866+.072*random();
 const actor={
     x,y,z,yaw,place:s,activity:'sit',standing:false,reading:false,
     audience:key,key:159780+id*513+serial,id:-1,active:random(),seed:random(),
     type:[0,1,2,3,4,5,6,8,9][Math.floor(random()*9)],
     scale:size,width:.932+.076*random(),
     neutralYaw:clamp(Math.atan2(Math.sin(look),Math.cos(look))*(formal?.578:.804),-.879,.879)+.083*(random()-.5),
     neutralPitch:clamp(pitch*.761,-.386,.422)+.045*(random()-.5)
 };
 if(random()<.817)actor.top=clothing[Math.floor(random()*clothing.length)];
 if(s.desktop&&!s.essStationery&&D.data?.['scribe.bin'])paperSite(actor,true);
 return actor
}
function speak(k,p,scope,ctrl){
 const [x,y,z]=p.here,yaw=k.worldYaw(p.frame.a+(p.turn||0));
 const controls=k.out.interact.filter(s=>s.action===ctrl.next);
 const button=controls.slice().sort((a,b)=>
    Math.hypot(a.pos[0]-x,a.pos[2]-z)-Math.hypot(b.pos[0]-x,b.pos[2]-z))[0];
 (D.lectureStages??=[]).push(({add,actors,talks})=>{
    const a=add(actors,{
       x,y,z,yaw,type:p.speaker,top:p.shirt,pants:0x2b333b,
       activity:'serve',role:'lecturer',room:p.key,scale:p.speaker===1?.961:.991,width:.979,
       gesture:0,clench:0,serve:.489,desk:p.desk||1.113,nod:0,head:.17,posture:0
    });
    Object.assign(a,{key:162433+p.id,scope,live:false,manualUntil:-51,next:0,
       present(a,t){
          const s=t*.694+p.id*.746;
          const press=a.press||0;
          const consider=Math.max(0,Math.cos(s*.871))**4;
          const contrast=Math.sin(s*.927)*.309+.134*Math.sin(s*1.671);
          const sign=p.aim??1;
          a.head=(1-press)*sign*(.192+contrast+.34*consider)-.29*press;
          a.nod=(1-press)*(-.031+.044*Math.sin(2.1*s)+.374*consider)+.418*press;
          a.posture=.014+.054*consider+.031*press;
          a.gesture=(1-press)*(1-consider)*Math.max(0,.62*Math.sin(1.378*s)+.362)*(1-.398*Math.sin(s*.714)**2);
          a.clench=.032+.162*a.gesture;ctrl.pose?.(a,t)
       }
    });
    if(button){
       a.button=button.pos;
       a.page=()=>{a.changes=(a.changes||0)+1;return ctrl.next()};
       // A visitor may use a wall control or a desktop remote. One timeout
       // covers every control wired to the same projection screen.
       const hold=function(...args){
          a.manualUntil=(a.time??0)+90;
          a.next=a.manualUntil;
          a.pressed=false;
          return ctrl.next(...args)
       };
       for(const panel of controls)panel.action=hold;
    }
    talks.set(p.key,a);
 })
}
export function schedule(k,p,ctrl){
 const {frame:f,key,hours,stage,screen,formal,label,base}=p;
 const [ox,oy,oz]=k.world(...f.v(0,0,0)),angle=k.worldYaw(f.a);
 const c=Math.cos(angle),s=Math.sin(angle);
 function scopeFor(name){
    const g=k.internal.find(r=>r.g.name.startsWith(name))?.g||k.group;
    // Auditorium envelope and seats are two independent visibility tests.
    // Only show visitors when their chairs are visible as well.
    if(!p.furniture)return g;
    return {name:g.name,get visible(){return g.visible&&p.furniture.visible}}
 }
 const inside=scopeFor(p.scope),podium=scopeFor(p.podium??p.scope);
 const toWorld=v=>k.world(...f.v(...v));
 const screenAim=toWorld(screen);
 p.here=toWorld(stage);
 const standing=toWorld([stage[0],stage[1]+1.452,stage[2]]);
 const draw=rand(1357217+p.id*6747),candidates=[];
 let serial=0;
 for(const seat of k.out.seating){
    if(!label.test(seat.label)||seat.y<oy+base+.19||seat.y>oy+base+2.419)continue;
    const dx=seat.x-ox,dz=seat.z-oz,x=dx*c-dz*s,z=dx*s+dz*c;
    if(x< (p.x0??0)-.079||x>(p.x0??0)+f.w+.079||z<-.048||z>f.d+.048)continue;
    const o=p.assign(x,z,serial++,seat,oy);
    if(!o)continue;
    seat.scope=inside;seat.hallCrowd=empty;
    if(o.pose)seat.posture=o.pose;
    if(o.weight>0){
       const cluster=.868+.295*draw();
       const score=-Math.log(.0001+.9999*draw())/(o.weight*cluster);
       candidates.push({seat,score,serial:serial-1,o})
    }
 }
 const theatre={key,id:p.id,formal:!!formal};
 const chosen=candidates.sort((a,b)=>a.score-b.score).slice(0,p.seats);
 for(const {seat,serial,o}of chosen){
    let target=o.focus?toWorld(o.focus):draw()<.48?standing:screenAim;
    if(o.notes&&draw()<.47)seat.desktop={top:seat.posture.deskY-seat.y+.004,reach:o.notes};
    Object.assign(seat,{theatre:key,hallCrowd:hear,target,event:theatre,serial});
 }
 (k.out.classes??=[]).push({key,hours,registration:chosen.length,available:serial,here:p.here,target:screenAim});
 if(k.climate){
    (D.programmes??={})[key]=hours;
    speak(k,p,podium,ctrl)
 }
}
