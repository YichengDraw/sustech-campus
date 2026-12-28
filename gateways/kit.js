/** Shared street furniture and motion for the campus entrances. All distances are metres. */
import {T,D,PI,V,point,relative,standard,addBox,clamp,smooth} from '../src/base.js';
import {Batch,block,place,paintTexture,CN} from '../src/geom.js';

const xyz=([x,y,z],a)=>(u,h,v=0)=>{let [X,Z]=point(x,z,a,u,v);return [X,y+h,Z]};
const steel=()=>standard('门区 · 拉丝钢',0xffffff,.33,.61,{envMapIntensity:1.1});
const led=(hex)=>standard('门区指示'+hex,hex,.23,.18,{emissive:hex,emissiveIntensity:1.75});
function tell(type,pos){
 if(!D.sound)return;
 const p=V(...pos);
 if(type==='swipe')D.sound.bell(p);
 else D.sound.door(type==='open',p)
}
function signalUnit(b,loc,a,h,d){
 const lamp=block(led(0x51efad),...loc(0,h,d),.127,.032,.012,a,false);
 b.group.add(lamp);return (isOpen,moving)=>lamp.material=led(moving?0xffb542:isOpen?0x4bf4b1:0xe44825)
}
// Test the swept volume instead of checking just the current position of a thin bar.
function inPath([x,y,z],a,side,start,end,depth=.236,r=.414){
 const p=D.player;
 if(!p||p.fly||p.bus||p.feet.y>y+1.85||p.feet.y<y-1.96)return false;
 const [u,v]=relative(x,z,a,p.feet.x,p.feet.z);
 return side*u>start-r&&side*u<end+r&&Math.abs(v-depth)<r+(p.bike?.62:0)
}
function motion({name,base,button,spec,reach=2.65,seconds,label,feedback,apply,blocked,auto=0,open=true}){
 let phase=open?1:0,goal=phase,delay=0;
 const device={name,base,button,get value(){return phase},get open(){return goal>0},get moving(){return goal!==phase},tick};
 // Store the actual closed blade in the navigation grid. The principal gate
 // admits pedestrians through its centre, including a hand release at each head.
 const {a,side,depth,body}=spec,len=spec.pedestrian?spec.parked:spec.length;
 const [X,Z]=point(base[0],base[2],a,side*len*.5,depth);
 device.routeBlock=[X,Z,base[1],base[1]+1.48,len/2,body.size[2]/2,a,0,.504];
 if(typeof __DEV__!=='undefined'&&__DEV__)device.spec=spec;
 const set=v=>{if(goal!==v)tell(v?'open':'close',button);goal=v;delay=v?auto:0};
 const sensor={pos:button,reach,label:()=>label[goal],action(){
  if(goal&&blocked?.()){if(auto)delay=auto;return '请先离开通道，再关门'}
  set(1-goal);return feedback[goal]
 }};
 function tick(dt){
  if(goal===phase){
   if(phase&&delay>0){delay-=dt;if(delay<=0){if(blocked?.())delay=.25;else set(0)}}
   if(goal===phase)return;
  }
  if(!goal&&blocked?.())set(1);
  phase=clamp(phase+(goal?dt:-dt)/seconds,0,1);
  if(Math.abs(phase-goal)<.00001)phase=goal;
  apply(smooth(0,1,phase),phase===goal)
 }
 D.sensors.push(sensor);D.updates.push(tick);device.sensor=sensor;
 (D.gateDevices??=[]).push(device);
 apply(phase,true);
 return device
}
export function bollard(b,[x,y,z],{r=.088,h=.78,color=0xc0c1bb,band=0xca4423,solid=true}={}){
 const m=steel();
 b.disk(m,x,y+.022,z,r*1.44,.05,0,0x858683,12);
 b.disk(m,x,y+h*.505,z,r,h*.965,0,color,12);
 b.disk(m,x,y+h*.984,z,r*.992,h*.052,0,color,12,false,.84);
 b.disk('tint',x,y+h*.814,z,r+.002,h*.143,0,band,12,false);
 for(let f of [.715,.912])b.disk('white',x,y+h*f,z,r+.0025,h*.033,0,0xf2f3eb,12,false);
 b.contact(x,y,z,r*4.87,r*4.87);
 if(solid)D.colliders.push({center:[x,y+h*.5,z],cylinder:[h,r]})
}
export function cone(b,[x,y,z],{h=.7}={}){
 b.box('tint',x,y+h*.036,z,h*.49,h*.072,h*.49,0,0x343637);
 for(let [s,t,c] of [[.072,.414,0xf15620],[.414,.566,0xf5f4ef],[.566,.682,0xf15620],[.682,.81,0xf5f4ef],[.81,1,0xf15620]]){
  const r=k=>h*(.202-.163*k);
  b.disk('white',x,y+(s+t)*h*.5,z,r(s),(t-s)*h,0,c,10,false,r(t)/r(s))
 }
 b.disk('dark',x,y+h+.001,z,h*.03,.003,0,0xffffff,10,false);
 b.contact(x,y,z,h*.98,h*.98)
}
export function boom(b,pos,a,side,length,{color=0xf4f2e8,stripe=0xd33d28,base=0x525c61,height=1.04,maxAngle=1.43,skirt=false}={}){
 const p=xyz(pos,a),m=steel();
 b.box(m,...p(0,.036),.418,.082,.448,a,0x838a8c);
 b.box('tint',...p(0,(height+.12)*.5),.337,height+.048,.373,a,base,true);
 b.box('tint',...p(0,height+.082),.347,.047,.385,a,0x31363a);
 b.box(m,...p(0,.515,-.193),.251,.746,.013,a,base);
 b.box(m,...p(0,.541,.191),.26,.641,.014,a,base);
 b.box('ink',...p(.086,.645,.2),.017,.1,.016,a);
 b.box('darkMetal',...p(0,height-.191,-.196),.242,.087,.017,a);
 for(let i=0;i<5;i++)b.box('darkMetal',...p(0,.197+i*.03,.201),.166,.011,.011,a,0xffffff,false,false);
 for(let s of [-1,1])for(let z of [-1,1])b.disk(m,...p(s*.18,.088,z*.192),.014,.02,0,0xb7b8b3,6,false);
 b.contact(...p(0,0),.912,.86,a);
 const lamp=signalUnit(b,p,a,height-.193,-.208);
 const hinge=place(new T.Group(),a,...p(0,height,.236));hinge.rotation.order='YXZ';b.group.add(hinge);
 const k=new Batch('门区 · 起落杆',hinge);
 k.box('tint',length*.5*side,0,0,length,.102,.068,0,color);
 k.box('tint',length*.5*side,-.057,0,length,.017,.062,0,0x383534,false,false);
 k.box(m,.108*side,0,0,.388,.147,.101,0,0x798187);
 k.rod(m,[0,0,-.077],[0,0,.094],.086,0x939a99,16);
 k.rod('ink',[0,0,.092],[0,0,.099],.051,0xffffff,12);
 const n=Math.max(3,Math.round((length-.3)/.515)),step=(length-.31)/n;
 for(let i=0;i<n;i++)k.box('tint',side*(.305+(i+.60)*step),0,0,step*.535,.104,.07,0,stripe,false,false);
 k.box('tint',side*(length-.02),0,0,.062,.109,.076,0,0x3d4244);
 k.flush();
 const parallel=skirt?gateSkirt(b,p,a,height,length,side,color):null;
 const body={pivot:hinge,offset:[side*length*.5,0,0],size:[length,.124,.083],active:false};
 D.kinematics.push(body);
 return motion({name:'升降杆',base:pos,spec:{a,body,side,length,height,parked:.46,depth:.236},button:p(0,height-.081,-.115),seconds:1.26,
  label:['抬起栏杆','放下栏杆'],feedback:['栏杆正在下降','栏杆正在抬起'],
  blocked:()=>inPath(pos,a,side,.16,length),
  apply(k,stopped){hinge.rotation.z=side*maxAngle*k;parallel?.(hinge.rotation.z);body.active=true;lamp(k>.995,!stopped)}})
}
// Hinged scissor links maintain their length as the spacing between uprights changes.
export function retract(b,pos,a,side,length,{height=1.43,color=0xb6bec0,parked=1.62,pedestrian=false}={}){
 const p=xyz(pos,a),m=steel(),black=0x353e41;
 const frame=place(new T.Group(),a,...pos);b.group.add(frame);
 const n=Math.max(4,Math.round((length-.44)/.45)),step=(length-.44)/n;
 const L=Math.hypot(step,height*.348),h=height,px=V(),sc=V(),mat=new T.Matrix4(),rot=new T.Quaternion(),Z=V(0,0,1);
 const bars=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,(n+1)*5+n*8);
 bars.instanceMatrix.setUsage(T.DynamicDrawUsage);bars.castShadow=bars.receiveShadow=true;
 bars.boundingSphere=new T.Sphere(V(side*length*.5,h*.5,0),Math.hypot(length*.5+.26,h*.65,.38));
 frame.add(bars);
 let j=0;
 function part(x,y,z,w,H,d,angle,c){
  mat.compose(px.set(side*x,y,z),rot.setFromAxisAngle(Z,angle*side),sc.set(w,H,d));bars.setMatrixAt(j,mat);
  if(!bars.userData.tinted)bars.setColorAt(j,new T.Color(c));j++;
 }
 const head=new T.Group();frame.add(head);
 const k=new Batch('门区 · 伸缩门机头',head);
 k.box(m,0,h*.489,0,.365,h*.899,.62,0,color);
 k.box('tint',0,h*.531,0,.389,h*.753,.631,0,black);
 for(let s of [-1,1]){
  k.box(m,0,h*.49,s*.321,.336,h*.543,.016,0,color);
  for(let r of [-1,1])k.rod('dark', [r*.117,.084,s*.252],[r*.117,.084,s*.324],.084,0xffffff,10);
  k.box(led(0xf7ad53),0,h*.843,s*.32,.231,h*.043,.017)
 }
 k.box(m,0,h*.927,0,.39,.073,.635,0,0xb4bbb9);
 k.box('tint',side*.193,h*.575,0,.011,h*.476,.53,0,0x222729);
 for(let i=-1;i<=1;i++)k.box('white',side*.204,h*.448+i*.095,0,.016,.034,.33,0,0xd85b2a);
 k.flush();
 const body={pivot:frame,offset:[side*parked*.5,h*.5,0],size:[parked,h,.636],active:false};
 D.kinematics.push(body);
 const mount=xyz(pos,a);
 const lamp=signalUnit(b,mount,a,h*.67,.322);
 b.box(m,...p(0,h*.5),.088,h,.619,a,color,true);
 b.box('ink',...p(0,h*.675,.316),.152,.182,.024,a);
 return motion({name:'伸缩门',base:pos,spec:{a,body,side,length,height:h*.5,parked,depth:0,pedestrian},button:p(0,h*.65,.334),seconds:Math.max(2,(length-parked)/1.31),
  label:['打开伸缩门','关闭伸缩门'],feedback:['伸缩门正在合拢','伸缩门正在收起'],
  blocked:()=>inPath(pos,a,side,parked-.1,length,0,.691),
  apply(k,stopped){
   const width=length-(length-parked)*k,t=(width-.44)/n,dy=Math.sqrt(Math.max(.0001,L*L-t*t)),r=Math.atan2(dy,t);
   head.position.x=side*(width-.194);j=0;
   for(let i=0;i<=n;i++){
    let u=i*t+.04;
    for(let s of [-1,1]){
     part(u,.531*h,.249*s,.04,h*.858,.045,0,color);
     part(u,.082,.224*s,.083,.154,.132,0,black);
    }
    part(u,h*.96,0,.052,.039,.544,0,color);
    if(i===n)continue;
    for(let s of [-1,1])for(let sense of [-1,1])for(let y of [.34,.669])
     part(u+t*.5,h*y,s*(.218+sense*.015),L,.031,.02,r*sense,color)
   }
   bars.userData.tinted=true;bars.instanceMatrix.needsUpdate=true;
   body.size[0]=width;body.offset[0]=side*width*.5;
   if(body.col)body.col.setHalfExtents(V(width*.5,h*.5,.318));body.active=true;
   lamp(k>.995,!stopped)
  }})
}
let scanSign;
function screen(){
 if(scanSign)return scanSign;
 const map=paintTexture('校门 · 访客屏',128,192,(c,w,h)=>{
   c.fillStyle='#0c2023';c.fillRect(0,0,w,h);c.strokeStyle='#34ffb1';c.lineWidth=7;
   c.beginPath();c.moveTo(23,87);c.lineTo(64,43);c.lineTo(105,87);c.moveTo(64,44);c.lineTo(64,117);c.stroke();
   c.fillStyle='#bcf5e7';c.textAlign='center';c.font='600 18px '+CN;c.fillText('SUSTech',64,160);
 });
 return scanSign=standard('校门 · 通行指示',0xffffff,.21,.08,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.66})
}
export function reader(b,pos,a,{height=1.18,glass=true,action,label='查看通行屏'}={}){
 const p=xyz(pos,a),h=height;
 b.box(steel(),...p(0,.04),.318,.077,.303,a,0x929995);
 b.box('darkMetal',...p(0,(h-.27)*.5),.17,h-.27,.155,a,0xffffff,true);
 b.box('tint',...p(0,h-.154),.268,.381,.109,[-.173,a,0],0x313536,true);
 b.label(screen(),...p(0,h-.165,.059),.208,.309,[-.173,a,0]);
 if(glass)b.box('glass2',...p(0,h-.155,.064),.216,.319,.005,[-.173,a,0],0xffffff,false,false);
 b.box(led(0x69efb0),...p(0,h-.38,.087),.13,.02,.017,a);
 b.contact(...p(0,0),.85,.83,a);
 let sensor={pos:p(0,h-.151,.125),label,action:action||(()=>{tell('swipe',pos);return 'SUSTech  ·  欢迎来到南方科技大学'})};
 D.sensors.push(sensor);return sensor
}

// A parallelogram keeps all uprights vertical while both rails rotate.
// Separate rigid bodies for the two rails preserve the gap along their length.
function gateSkirt(b,p,a,height,length,side,color){
 const gap=height-.256;
 const bottom=place(new T.Group(),a,...p(0,height-gap,.236));
 bottom.rotation.order='YXZ';b.group.add(bottom);
 const bar=new Batch('一号门 · 黄栏下弦',bottom);
 bar.box('tint',side*length*.5,0,0,length,.061,.063,0,color);
 bar.box('ink',side*(length-.019),0,0,.043,.07,.073,0);
 bar.flush();D.kinematics.push({pivot:bottom,offset:[side*length*.5,0,0],size:[length,.074,.071]});
 const posts=place(new T.Group(),a,...p(0,height,.236));b.group.add(posts);
 const count=Math.floor(length/.281),width=(length-.363)/(count-1);
 const part=new Batch('一号门 · 平行连杆');
 part.box('tint',0,-gap*.50,0,.043,gap+.183,.046,0,color);
 for(let t of [-.031,.033]){
  part.box('white',0,t-gap*.251,0,.046,.042,.049,0,0x912624,false,false);
  part.box('white',0,t-gap*.807,0,.046,.042,.049,0,0xfbf3d0,false,false)
 }
 for(let y of [0,-gap])part.rod('steel',[0,y,-.04],[0,y,.04],.016,0xc4c7c1,8);
 const templates=[];
 for(let o of part.flush().children){
  if(o.isInstancedMesh){
   let copies=new T.InstancedMesh(o.geometry,o.material,count*o.count);
   const m=new T.Matrix4(),c=new T.Color();
   for(let j=0;j<o.count;j++){
     o.getMatrixAt(j,m);if(o.instanceColor)o.getColorAt(j,c);
     for(let i=0;i<count;i++){
      copies.setMatrixAt(i*o.count+j,m);if(o.instanceColor)copies.setColorAt(i*o.count+j,c)
     }
   }
   copies.receiveShadow=true;copies.castShadow=o.castShadow;
   templates.push([copies,o.count,copies.instanceMatrix.array.slice()]);
   posts.add(copies);
  }
 }
 return turn=>{
   bottom.rotation.z=turn;
   let sn=Math.sin(turn),cs=Math.cos(turn);
   for(let [o,n,data]of templates){
    let out=o.instanceMatrix.array;
    for(let i=0;i<count;i++){
     const x=side*(.273+width*i);
     for(let j=0;j<n;j++){
      const at=(n*i+j)*16;
      out[at+12]=data[at+12]+x*cs;out[at+13]=data[at+13]+x*sn
     }
    }
    o.instanceMatrix.needsUpdate=true;o.boundingSphere=null;o.boundingBox=null
   }
 }
}

