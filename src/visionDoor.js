import {D,T,PI,standard,smooth} from './base.js';
import {Batch,place} from './geom.js';
import {solid} from './parts.js';
// Inside sj/106 and 206 the two panes sit beside the centre meeting stile.
// Keep the surveyed arrival axis down the main leaf.
function lever(sign){
 const g=solid('教室 · 不锈钢门把 '+sign,b=>{
   const e=sign;
   for(let side of [-1,1]){
    const h=z=>z*side;
    b.rod('white',[0,0,h(.039)],[0,0,h(.057)],.028,0xb3b4b2,24);
    b.rod('white',[0,0,h(.056)],[0,0,h(.098)],.0136,0xbec2c4,20);
    b.rod('white',[e*.004,0,h(.103)],[-e*.142,0,h(.103)],.0127,0xcececb,20);
    b.oval('white',-e*.142,0,h(.103),.0128,.0127,.0127,0,0xb5bcc0,16);
    b.oval('white',0,0,h(.103),.013,.0128,.0128,0,0xc2c6c6,16);
    b.rod('white',[-e*.142,0,h(.103)],[-e*.142,0,h(.075)],.012,0xacaeac,18)
   }
 },standard('通廊拉丝钢',0xffffff,.27,.681,{vertexColors:true}));
 g.castShadow=false;return g
}
export function doorleaf(room,x0,side,w,secondary=false,paired=false){
 let {doorColor,code,name}=room,{l,a}=room.access;
 const hinge=new T.Group(),bearing=x0-w*.5*side;
 place(hinge,a,...l(bearing,0,.017));room.door.add(hinge);
 const h=2.345,o=new Batch('教室门 '+code,hinge),x=side*w*.5,front=side*(w-.112);
 const windowX=side*(paired?w-.312:w*.59),W=paired?.112:.157;
 const low=1.122,high=1.932,middle=(low+high)*.5;
 const c=room.school==='sj'&&room.interior==='maple'?0xfcd823:doorColor;
 const paint=standard('通廊烤漆',0xffffff,.371,.07);
 const strip=(u,v,y,H)=>o.box(paint,(u+v)*.5,(y+H)*.5,0,v-u,H-y,.056,0,c,false,false);
 const lo=x-.5*w+.0065,hi=x+.5*w-.0065;
 strip(lo,hi,.012,low);
 strip(lo,hi,high,h-.014);
 strip(lo,windowX-W*.5,low,high);
 strip(windowX+W*.5,hi,low,high);
 o.box('aluminium',x,.066,0,w-.027,.106,.059,0,0xa1a19c,false,false);
 // Glazing between two aluminium beads. The floor, moving audience, corridor
 // lights and their shadows on the other side remain visible through the glass.
 o.label(D.mats.glass2,windowX,middle,0,W,high-low,0,0xe9fffa);
 for(let s of [-1,1]){
  o.box('alloy',windowX+(W*.5+.006)*s,middle,0,.019,high-low+.036,.066,0,0xd9dcd5,false,false);
  o.box('alloy',windowX,middle+((high-low)*.5+.008)*s,0,W+.026,.019,.066,0,0xd9dcd5,false,false);
  o.box('darkMetal',windowX+W*.5*s,middle,0,.005,high-low,.041,0,0x756854,false,false);
  o.box('darkMetal',windowX,middle+(high-low)*.5*s,0,W,.005,.041,0,0x766d64,false,false);
  o.box('alloy',front,1.023,s*.032,secondary?.041:.068,secondary?.284:.218,.012,0,0xe6e4e1,false,false);
  if(secondary)o.box('alloy',front,1.028,s*.067,.017,.252,.047,0,0xc7cac8,false,false);
  else{
   o.rod('alloy',[front,.962,s*.038],[front,.962,s*.046],.0145,0xddddda,16,1,false);
   o.box('darkMetal',front,.962,s*.046,.017,.003,.0014,0,0x151515,false,false)
  }
 }
 if(paired){
  o.box('alloy',side*.265,h-.086,.062,.374,.065,.054,0,0xc9cbcf,false,false);
  o.box('darkMetal',side*.384,h-.026,.136,.19,.021,.03,0,0xbac1c0,false,false)
 }
 for(let yy of [.29,1.161,1.972]){
  o.disk('alloy',0,yy,-.028,.012,.156,0,0xe2e2e2,12,false);
  o.disk('darkMetal',0,yy,-.028,.0125,.009,0,0x777777,12,false)
 }
 o.flush();
 let d={pivot:hinge,angle:-side*PI*.494,size:[w-.012,h,.069],offset:[x,h*.5,0],label:name+' '+code+(secondary?' 副门':' 门')};
 if(!secondary){
   const handle=lever(side);handle.position.set(front,1.068,0);hinge.add(handle);
   d.pressure=u=>{handle.rotation.z=side*.414*smooth(0,.044,u)*(1-smooth(.085,.24,u))};
 }
 if(secondary)d.mate=room.doors[room.doors.length-1];
 room.doors.push(d);D.doors.push(d)
}

