import clipping from 'polygon-clipping';
import {edge,frame,PI,rect,shift,inside,nearest} from './plan.js';
const ivory=0xf2eee4,ochre=0xd4b89b,black=0x394243,al=0xb6b3a9,red=0xb74032,amber=0xf2ad31;
function point(f,u,y,t=0){let [x,z]=f.p(u,t);return [x,y,z]}
function screen(K,f,y,h,green){
 const B=K.frameBox(f),n=Math.max(1,Math.round(f.len/3.16)),w=f.len/n;
 K.panel('mesh',f,y,h,f.len+.1,green?0x2c997b:0xf6f7f3,0,-.67,3.18);
 for(let j=0;j<3;j++){
  let v=y+j*h/3;
  B(0,v,-.736,f.len+.12,j===0?.215:.046,.065,j===0?red:0x877870);
  if(j===0)B(0,v+.105,-.747,f.len+.14,.033,.07,ivory)
 }
 for(let i=0;i<n;i++){
  let a=-f.len*.5+i*w;
  if(f.len>1.8||i===0)B(a,y+h*.5,-.727,.054,h,.061,0xb1a58c);
  if(w>1.35)K.pipe(point(f,a+.01,y+.063,-.76),point(f,a+w,y+h-.03,-.76),.046,0x6d6b5c)
 }
}
function ribbon(K,f,y,h,base,phase,inner){
 const B=K.frameBox(f),l=f.len,n=l<2?.5:Math.max(1,Math.round(l/(base?2.22:1.78)));
 const stone=base?ochre:ivory,full=l+.028,glassBottom=y+(base?.23:.82),glassTop=y+h-(base?.87:.91);
 const unfinished=phase===1,mask=phase>1;
 // Recessed curtain wall, separate spandrel, slab edge and thin return.
 B(0,y+(glassBottom-y)/2,0,full,glassBottom-y,.24,unfinished?al:stone,false,'util',false);
 B(0,(y+h+glassTop)*.5,0,full,y+h-glassTop,.31,unfinished?al:stone);
 B(0,glassTop-.062,-.025,full,.115,.3,black);
 B(0,glassBottom+.036,-.046,full,.072,.28,black);
 B(0,y+h-.326,-.151,full,.052,.14,base?0x876f5c:0x717672);
 if(l>1.76&&!unfinished){
  const w=l/Math.ceil(l/(base?3.8:2.8));
  for(let i=1;i<l/w-.1;i++)B(i*w-l/2,y+h-.439,-.157,.023,.85,.016,base?0x948472:0xb5b2ac);
  B(0,glassTop-.029,-.148,full,.09,.39,base?0x9b7958:0xe7e0d0)
 }
 if(unfinished){
  for(let j=0;j<2;j++)B(0,y+.77+.47*j,.05,l,.065,.06,j?red:amber);
  for(let i=0;i<Math.ceil(l/3);i++)B(-l/2+i*l/Math.ceil(l/3),y+.74,.04,.065,1.48,.063,red)
 }else{
  K.panel('glass',f,glassBottom,glassTop-glassBottom,l+.017,inner?0xaccacd:K.random()>.46?0xd6eef2:0xc3dfe9,0,.013);
  B(0,glassTop-.415,0,l,.047,.092,0x596569);
  if(l>1.5)for(let i=0;i<n;i++)B(-l/2+i*l/n,(glassTop+glassBottom)/2,0,.066,glassTop-glassBottom,.126,0x3f5354)
 }
 K.solid(f.x,y+h/2,f.z,l+.021,h,.21,f.a);
 if(!inner&&mask)screen(K,f,y+.06,h,phase===2);
}
function passage(K,f,h,labels,door){
 const B=K.frameBox(f),w=6.8;
 B(0,h-.73,0,w,1.46,.57,ochre,true);
 for(let x of [-3.28,3.28,1.68]){
  B(x,(h-1.46)*.5,0,.154,h-1.46,.266,black,true);
  B(x,.32,0,.196,.64,.312,al);
 }
 B(-2.6,1.71,0,1.27,3.42,.086,0x829c9d,true);
 B(2.47,2.987,0,1.48,1.06,.137,black,true);
 B(-1.92,1.78,0,.137,3.54,.197,black,true);
 if(door)K.door(frame(...f.p(2.469,0),f.a),0,1.404,2.45,labels+'便门',0x377275);
 else B(2.47,1.215,0,1.5,2.46,.132,0x7c8f8d,true);
 K.sign(...point(f,0,h-.81,-.303),f.a+PI,w-.17,.84,labels,'施 工 区 域    /    CONSTRUCTION ACCESS','#1c5660');
 K.sign(...point(f,0,h-.81,.304),f.a,w-.17,.79,'出  口    ↓','EXIT     /     01','#196959');
 for(let x of [-1.83,1.58])B(x,1.795,.008,.092,3.57,.177,0x9eaba7);
 for(let x of [-1.31,.97])B(x,3.48,-.162,.74,.047,.082,0xf3fbdd,false,'light')
}
function wrapped(b,x,z){
 const d=b.west?x:x*.86+z*.41;
 return b.west?d<-48||(z>0&&d>10&&d<64):d>20||(z<=0&&d<-31)
}
function cladding(K,r,j,inner=false){
 const {b}=K,y=b.floor[j],h=b.floor[j+1]-y,base=j<2;
 for(let f of edge(r)){
  let x=f.x,z=f.z,phase=0;
  if(!inner){
   const along=b.west?x:x*.86+z*.41;
   const net=wrapped(b,x,z);
   if(net)phase=j>=3?2:3;
   else if(j===4&&Math.abs(along)>14)phase=1;
   if(j<=1&&b.entrances.some(e=>Math.hypot(x-e.x,z-e.z)<19||e.i===f.i))phase=0
  }
  // Short groups of occupied work bays rather than an illuminated occupied hospital.
  if(!inner && !phase && f.len>7.5 && j>0 && j<4){
   const n=Math.round(f.len/7.58),span=f.len/n;
   for(let i=0;i<n;i++){
    if(((i*7+f.i*3+j*13) % 11)>2)continue;
    let u=(i+.5)*span-f.len*.5,t=Math.min(span-.1,7.6);
    if(j===1 && f.i===b.landing.i && Math.abs(u-b.landing.u)<t*.5+3.3)continue;
    let [X,Z]=f.p(u-t*.5,.135),[U,V]=f.p(u+t*.5,.135),floor=y+(base?.29:.89),top=y+h-.973;
    K.quad('occupied',[X,floor,Z],[U,floor,V],[U,top,V],[X,top,Z],0xffffff)
   }
  }
  const courtDoor=inner&&j===0?nearest(r,[0,b.west?-11:-3.5],5.2):null;
  const doors=courtDoor?.i===f.i?[courtDoor]:j===0&&!inner?b.entrances.filter(e=>e.i===f.i):j===1&&!inner?[b.landing].filter(e=>e.i===f.i):[];
  let start=-f.len/2;
  for(let a of doors.sort((v,w)=>v.u-w.u)){
   let half=inner?2.6:j===1?3.27:3.4,end=a.u-half,l=end-start;
   if(l>.025)ribbon(K,{...frame(...f.p(start+l/2,0),f.a),len:l},y,h,base,phase,inner);
   if(inner){
    const B=K.frameBox(a);
    B(0,4.05,0,5.23,1.901,.254,ochre,true);
    for(let t of [-1,1])B(2.54*t,1.552,0,.125,3.105,.2,black,true);
    K.sign(...point(a,0,3.537,.14),a.a,3.8,.542,'中庭     /     COURTYARD');
    K.sign(...point(a,0,3.537,-.14),a.a+PI,3.8,.542,'首层大厅     /     LEVEL 1')
   }else if(!j)passage(K,a,h,'附属医院  ·  '+b.name+'  '+(b.entrances.indexOf(a)+1)+' 号口',b.entrances.indexOf(a)<=1);
   else {
    const B=K.frameBox(a);
    B(0,y+h-.61,0,6.59,1.22,.37,ochre,true);
    K.sign(...point(a,0,y+h-.61,.191),a.a,4.05,.48,b.west?'东楼连廊   ↑':'西楼连廊   ↑','LINK BRIDGE • 2F')
   }
   start=a.u+half;
  }
  let len=f.len/2-start;
  if(len>.015)ribbon(K,{...frame(...f.p(start+len*.5,0),f.a),len},y,h,base,phase,inner)
 }
}
function cap(K,r,y){
 for(const f of edge(r)){
  let B=K.frameBox(f);
  B(0,y+.248,0,f.len+.014,.51,.179,0xc2c0b6);
  B(0,y+.984,0,f.len+.029,.054,.049,amber);
  B(0,y+.693,0,f.len+.029,.047,.052,red);
  if(f.len>.83)for(let i=0;i<Math.ceil(f.len/2.6);i++)B(-f.len/2+i*f.len/Math.ceil(f.len/2.6),y+.752,0,.054,.573,.053,red);
  K.solid(f.x,y+.51,f.z,f.len+.04,1.025,.153,f.a);
  if(r===K.b.upper&&wrapped(K.b,f.x,f.z)){
    // Continue the green mesh above the slab as on the topping-out flight.
    const n=Math.ceil(f.len/3.16),w=f.len/n;
    K.panel('mesh',f,y-.027,1.384,f.len+.091,0x329975,0,-.673,3.18);
    B(0,y+.044,-.73,f.len+.096,.168,.066,0x9e3c32);
    B(0,y+1.35,-.714,f.len+.093,.063,.055,0x52867d);
    for(let i=0;i<n;i++)B(-f.len/2+i*w,y+.672,-.723,.049,1.443,.052,0x778f83)
  }
 }
}
function structure(K){
 const {b}=K,inc=b.west?8.7:8.05,step=b.west?8.65:7.95;
 const excludes=[...b.stairs.map(f=>rect(f.x,f.z,f.a,7.1,14)),rect(b.lift.x,b.lift.z,b.lift.a,5.5,8)];
 for(let i=-15;i<=15;i++)for(let k=-7;k<=7;k++){
  let [x,z]=shift(0,0,b.west?0:-.39,(i+.5)*inc,(k+.5)*step);
  // Fix the 4F central bay columns to a partition line, clear of the sample-room door.
  if(b.west&&Math.abs(x)<26&&Math.abs(Math.abs(z)-21.625)<.14)x=Math.sign(x)*Math.round(Math.abs(x)/6.88)*6.88;
  if(!b.west&&Math.abs((i+.5)*inc)<6&&Math.abs(Math.abs((k+.5)*step)-11.925)<.14)
    [x,z]=shift(0,0,-.39,Math.sign(i+.5)*5.645,(k+.5)*step);
  if(!inside([x,z],b.bottom)||inside([x,z],b.court)||excludes.some(q=>inside([x,z],q)))continue;
  const dist=(r)=>{let f=nearest(r,[x,z]);return Math.hypot(x-f.x,z-f.z)};
  if(dist(b.court)<1||dist(b.bottom)<1.37||dist(b.upper)<.87)continue;
  let high=inside([x,z],b.upper)?5:2;
  if(Math.abs(z)<3||(b.west&&Math.abs(Math.abs(z)-16.3)<1.4))continue;
  if(b.entrances.some(e=>Math.hypot(x-e.x,z-e.z)<5.75))continue;
  const e=b.entrances[0],[u,v]=shift(0,0,-e.a,x-e.x,z-e.z);
  if(Math.abs(u)<8.24&&v<14.5||Math.abs(u)<2.52&&v<27)continue;
  let h=b.floor[high]-.32;
  K.column(x,h/2,z,.391,h,0xd9d6ce,true);
  for(let f=0;f<high;f++){
   let y=b.floor[f];
   K.ao(x,y,z,3.45,3.45);K.column(x,y+.125,z,.409,.25,0x858989);
   K.column(x,b.floor[f+1]-.43,z,.52,.23,0xb6b3ae);
   if(f===0){
    for(let j=0;j<4;j++)K.column(x,y+.56+j*.151,z,.398,.149,j%2?0xe9ab27:0x444645)
   }
  }
 }
}
export function shell(K){
 let {b}=K,cores=b.stairs.map(a=>rect(a.x,a.z,a.a,4.55,7.89)),lift=rect(b.lift.x,b.lift.z,b.lift.a,3.16,3.16);
 let y=b.floor,turn=[...b.court].reverse();
 // The planted court is still a work yard. Only the upper slabs are cut through it.
 K.slab(b.bottom,[],0,.52,0xe7e1d6,'concrete');
 for(let j=0;j<5;j++){
  let r=j<2?b.bottom:b.upper;
  const holes=[b.court,...cores];if(j<4)holes.push(lift);
  const floorRing=j===1?clipping.union([b.bottom],[b.upper])[0][0].slice(0,-1):r;
  K.slab(floorRing,holes,y[j+1],.312,j===4?0xe1ded2:0xd4d1c8,j===4?'concrete':'floors');
  cladding(K,r,j);cladding(K,turn,j,true)
 }
 let [x,z]=b.world(b.lift.x,b.lift.z);
 outLift(K,x,z);
 cap(K,b.upper,y[5]);cap(K,b.court,y[5]);
 // Only expose the terrace guard at a gap in the upper building.
 for(let f of edge(b.bottom))if(!inside(f.p(0,.34),b.upper)&&!inside(f.p(0,0),b.upper)&&!inside(f.p(.42*f.len,0),b.upper)&&!inside(f.p(-.42*f.len,0),b.upper)){
  let F=K.frameBox(f);F(0,y[2]+.169,0,f.len,.337,.168,0xbebbb3);
  for(let t of [.53,1.01])F(0,y[2]+t,0,f.len+.045,.049,.05,red);
  for(let i=0;i<Math.ceil(f.len/2.7);i++)F(-f.len/2+i*f.len/Math.ceil(f.len/2.7),y[2]+.675,0,.052,.68,.052,red);
  K.solid(f.x,y[2]+.52,f.z,f.len,1.043,.145,f.a)
 }
 structure(K)
}
function outLift(K,x,z){
 const {b}=K;
 K.lifts.push({x,z,yaw:.62+b.lift.a,width:3.18,depth:3.18,levels:b.floor.slice(0,5).map(y=>y+b.ground),label:'附属医院'+b.name+'施工梯',interior:0x82897b});
}

// At a distance the same plans can be read from the edge bands alone. Keep the
// central light wells and setbacks; equivalent bays no longer need individual frames.
export function silhouette(K){
 let {b}=K;
 for(let j=0;j<5;j++){
  const r=j<2?b.bottom:b.upper,base=j<2,y=b.floor[j],h=b.floor[j+1]-y;
  for(let ring of [r,b.court])for(let f of edge(ring)){
   let u=b.west?f.x:f.x*.86+f.z*.41;
   let wrap=ring!==b.court&&(b.west?u< -48||(f.z>0&&u>10&&u<64):u>20||(f.z<=0&&u< -31));
   if(base&&b.entrances.some(e=>e.i===f.i||Math.hypot(f.x-e.x,f.z-e.z)<19))wrap=false;
   if(wrap){
    K.panel('skin',f,y,h,f.len,j>2?0x467d71:0xbfc4c1);
    K.panel('skin',f,y+.04,.167,f.len,0x95473e,0,-.06)
   }else{
    let l=base?.352:.872;
    K.panel('skin',f,y,l,f.len,base?0xc8a986:0xece9e1);
    if(j===4&&Math.abs(u)>14)K.panel('skin',f,y+l,h-l-.927,f.len,0x404543);
    else {
     const [x,z]=f.p(-f.len/2,0),[X,Z]=f.p(f.len/2,0),t=y+h-.927;
     K.quad('farGlass',[x,y+l,z],[X,y+l,Z],[X,t,Z],[x,t,z],0xffffff,[0,0,f.len/15,0,f.len/15,1,0,1]);
    }
    K.panel('skin',f,y+h-.927,.927,f.len,base?0xd1b193:0xe4e1da)
   }
  }
  if(j===1||j===4)K.slab(r,[b.court],b.floor[j+1],0,0xd7d3c9,'concrete',false)
 }
}
