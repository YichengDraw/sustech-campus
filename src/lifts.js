import {D,T,H,V,PI,TAU,clamp,lerp,smooth,rng,point,relative,standard,landmarkGroup,addBox,signal as U} from './base.js';
import {Batch,block,sign,paintTexture,place,CN} from './geom.js';
import {local} from './streets.js';
import {lightCabin} from './carLight.js';
import {unitMaterials} from './architecture.js';
function buildLift(root,options){
 const {x,z,yaw=0,width:w,depth:d,levels,label='电梯',floorNames,interior=0xb6a78e}=options;
 const f=levels[0],h=levels.at(-1)-f+3.031,l=local(yaw,x,z,f),half=w*.5,edge=d*.5,doorW=clamp((w-.326)*.5,.951,1.45),doorH=2.34;
 const through=options.reverseGround===true,sideAt=i=>through&&i===0?-1:1,mainYaw=yaw,carOffset=through?0:-.043;
 const outer=new Batch('升降梯 · '+label),lobby=new T.Group(),car=new T.Group(),flank=new Batch('轿厢',car);
 root.add(lobby);lobby.name='升降梯 · '+label;
 const metal=standard('拉丝轿厢',0xa9aaa2,.33,.71);
 const sheen=standard('光面香槟铝',0xada48c,.39,.58);
 const levelsDesc=levels.map((_,i)=>floorNames?.[i]??(i+1)+'F');
 const status=document.createElement('canvas');status.width=256;status.height=96;
 let led=new T.CanvasTexture(status);led.colorSpace=T.SRGBColorSpace;led.anisotropy=4;
 let digits=new T.MeshBasicMaterial({map:led,name:label+'楼层灯'});
 function refresh(floor,sign){
   const c=status.getContext('2d');
   c.fillStyle='#192420';c.fillRect(0,0,256,96);
   c.textBaseline='middle';c.textAlign='center';c.font='600 68px '+CN;c.fillStyle='#ffe0bd';c.fillText((sign>0?'↑ ':sign<0?'↓ ':'')+levelsDesc[floor],128,48,212);
   led.needsUpdate=true
 }
 const near=landmarkGroup(lobby,x,z,114);
 // Each landing retains an independent collider, with all metal leaves drawn in one batch.
 const N=levels.length*2;
 const doorSkin=new T.InstancedMesh(new T.BoxGeometry(doorW*.5-.012,doorH,.045),metal,N);
 const edgeSkin=new T.InstancedMesh(new T.BoxGeometry(.01,doorH-.03,.008),D.mats.darkMetal,N);
 const m=new T.Matrix4();
 let ordinal=0;
 for(const layer of [doorSkin,edgeSkin]){
  layer.receiveShadow=true;layer.instanceMatrix.setUsage(T.DynamicDrawUsage);
  layer.boundingSphere=new T.Sphere(V(x,f+h*.5,z),Math.hypot(h*.5,w,d)+1);lobby.add(layer)
 }
 D.updates.push((_dt,_tm,cam)=>{
  const rad=(x-cam.position.x)**2+(z-cam.position.z)**2;
  edgeSkin.visible=rad<37**2;
  car.visible=rad<62**2&&Math.abs(car.position.y+1.4-cam.position.y)<15.6;
 });
 for(let s of [-1,1]){
  outer.box('cement',...l((half-.043)*s,0,h*.5),.086,h,d,yaw,0xc2c5bc,true);
  outer.box('steel',...l((half-.16)*s,-.02,h*.5),.073,h,.098,yaw,0xffffff,false,false)
 }
 if(!through)outer.box('cement',...l(0,-edge+.044,h*.5),w,.088+h,.087,yaw,0xe7e4df,true);
 outer.box('slate',...l(0,0,h),w,.15,d,yaw,0xdddddd,true);
 let gates=[],panels=[];
 function leaves(parent,x,y,z,a,door=false){
   let set=[];
   for(let s of [-1,1]){
    let pivot=new T.Group();pivot.position.set(x,y,z);pivot.rotation.y=a;parent.add(pivot);
    let cut=doorW*.25*s;
    if(!door){
    let mesh=block(sheen,0,doorH*.5,0,doorW*.5-.012,doorH,.045,0,false);
    pivot.add(mesh);
    let trace=block('darkMetal',s*doorW*.241,doorH*.5,.022,.01,doorH-.03,.008,0,false);
    pivot.add(trace);}
    const idx=door?ordinal++:-1;
    let o={idx,pivot,parkWhenClosed:true,size:[doorW*.5-.008,doorH,.052],offset:[0,doorH*.5,0],cut,s,origin:[x,y,z],rotY:a,active:true};
    D.kinematics.push(o);set.push(o)
   }
   return set
 }
 function gap(arr,v){
  for(let j of arr){
   let [u,g,q]=j.origin,[X,Z]=point(u,q,j.rotY,j.cut+j.s*(doorW*.5-.018)*v,0);
   j.pivot.position.set(X,g,Z);j.active=true;
   if(j.idx>=0){
    m.makeRotationY(j.rotY);m.setPosition(X,g+doorH*.5,Z);
    doorSkin.setMatrixAt(j.idx,m);
    let [u,v]=point(X,Z,j.rotY,j.s*doorW*.241,.022);
    m.setPosition(u,g+doorH*.5,v);edgeSkin.setMatrixAt(j.idx,m);
    doorSkin.instanceMatrix.needsUpdate=edgeSkin.instanceMatrix.needsUpdate=true
   }
  }
 }
 const y0=levels[0],lift={...options,car,levelsDesc,y:y0,at:0,destination:0,mode:'ready',opening:1,wait:0,passenger:null,l,request,step,inside,coords:p=>relative(x,z,yaw,p.feet.x,p.feet.z),sideAt,exit(i){return l(0,sideAt(i)*(edge+1.28),levels[i]-f+.012)}};
 // The landing panels, the shaft and the moving car are separate collision objects.
 for(let [i,level] of levels.entries()){
  const yaw=mainYaw+(sideAt(i)<0?PI:0),l=local(yaw,x,z,f);
  let y=level-f,height=(levels[i+1]??(level+3.03))-level;
  if(through)outer.box('cement',...l(0,-edge+.044,y+.5*height),w,height,.087,yaw,0xe7e4df,true);
  for(let s of [-1,1]){
   let sideWidth=(w-doorW)*.5;
   outer.box('tint',...l(s*(half-sideWidth/2),edge-.053,y+doorH*.5),sideWidth,doorH,.102,yaw,0xdbdcd6,true);
   outer.box(sheen,...l(s*(doorW*.5+.038),edge+.016,y+doorH*.5),.072,doorH,.057,yaw,0xe4e1d9,false,false);
  }
  outer.box('chalk',...l(0,edge-.055,y+doorH+(height-doorH)*.5),w,height-doorH,.109,yaw,0xdedfd9,true);
  outer.box(sheen,...l(0,edge+.016,y+doorH+.039),doorW+.15,.078,.057,yaw,0xffffff,false,false);
  outer.box('steel',...l(0,edge-.125,y+.005),w-.21,.031,.27,yaw,0xeceada,true,false);
  for(let j=0;j<4;j++)outer.box('darkMetal',...l(0,edge-.023-j*.035,y+.021),doorW,.005,.008,yaw,0xffffff,false,false);
  outer.label(digits,...l(0,edge+.007,y+doorH+.249),.492,.177,yaw);
  let callPos=l(doorW*.5+.272,edge+.039,y+1.132);
  outer.box('ink',...callPos,.186,.493,.084,yaw,0xffffff,false,false);
  outer.label(sign('◆','',{ratio:1,pixels:128,color:'#ffeba2',illuminated:true}),...l(doorW*.5+.272,edge+.085,y+1.175),.112,.112,yaw);
  outer.label(sign(levelsDesc[i],'',{ratio:1.58,pixels:192,color:'#40413e'}),...l(-half+.31,edge+.022,y+1.77),.448,.295,yaw);
  let o=leaves(lobby,...l(0,edge-.101,y+.022),yaw,true);gap(o,i===0?1:0);gates.push(o);
  D.sensors.push({pos:l(.098,edge+.24,y+1.24),reach:2.57,when:p=>!inside(p),label:()=>lift.at===i&&lift.opening>.86?'电梯已到 · 请进入':label+' · 呼叫',action:p=>request(i) });
 }
 const FL=2.59,fw=w-.265,fd=d-.38;
 place(car,yaw,...l(0,carOffset,0));lobby.add(car);
 flank.box('white',0,-.045,0,fw,.106,fd,0,0xe2ded7,false,false);
 flank.box('tint',0,-.004,0,fw-.18,.034,fd-.17,0,0x9b9382,false,false);
 flank.box('white',0,.012,0,fw-.228,.024,fd-.21,0,0xdcd6c9,false,false);
 flank.box('tint',0,FL,0,fw,.128,fd,0,0xede9db,false,false);
 function kin(pivot,offset,size){let v={pivot,offset,size,active:true,parkWhenClosed:true};D.kinematics.push(v);panels.push(v)}
 kin(car,[0,-.04,0],[fw,.115,fd]);panels[0].deck=lift;kin(car,[0,FL,0],[fw,.122,fd]);
 if(through){
  for(let s of [-1,1])for(let v of [-1,1]){
   let m=(fw-doorW)*.5;
   flank.box(sheen,s*(fw-m)*.5,FL*.5,v*(fd*.5-.029),m,FL,.052,0,0xffffff,false,false);
   kin(car,[s*(fw-m)*.5,FL*.5,v*(fd*.5-.029)],[m,FL,.052])
  }
 }else{
 flank.box(sheen,0,FL/2,-fd/2+.03,fw,FL,.053,0,0xffffff,false,false);
 kin(car,[0,FL/2,-fd/2+.03],[fw,FL,.053]);
 }
 for(let s of [-1,1]){
   flank.box(metal,s*(fw/2-.024),FL/2,0,.047,FL,fd,0,0xffffff,false,false);
   kin(car,[s*(fw/2-.024),FL/2,0],[.047,FL,fd]);
   for(let f of [-1,0,1])flank.box('smoked',s*(fw/2-.052),FL/2,f*fd*.279,.015,FL-.02,.018,0,0xaaaaaa,false,false);
   flank.rod('aluminium',[s*(fw/2-.115),.903,-fd*.38],[s*(fw/2-.115),.903,fd*.376],.029,0xffffff,8,1,false);
   flank.box('luminaire',s*(fw/2-.228),FL-.075,0,.203,.016,fd-.173,0,0xffffff,false,false);
   flank.box('luminaire',s*(fw/2-.058),1.271,-fd*.43,.014,2.476,.035,0,0xffffff,false,false);
 }
 if(through){
  for(let s of [-1,1])flank.box('charcoal',0,FL-.103,s*(fd/2-.052),doorW,.19,.071,0,0xffffff,false,false);
  flank.label(digits,0,FL-.113,-fd/2+.096,.447,.161,0)
 }else{
 flank.box('charcoal',0,1.474,-fd/2+.072,fw*.673,1.57,.047);
 flank.box('warmWood',0,1.473,-fd/2+.104,fw*.665,1.546,.026,0,interior);
 flank.label(sign('南方科技大学','SUSTECH',{pixels:512,illuminated:true,ratio:4.9,color:'#fff2d9'}),0,1.79,-fd/2+.124,1.084,.262);
 flank.label(digits,0,1.358,-fd/2+.131,.62,.232,0);
 }
 flank.label(digits,0,FL-(through?.113:.226),fd/2-.096,.355,.145,PI);
 const cols=levels.length>18?4:levels.length>10?3:2,rows=Math.ceil(levels.length/cols);
 const dy=Math.min(.134,1.009/Math.max(1,rows-1)),dx=cols>2?.115:.15,cy=1.124,sz=Math.min(.093,.826*dy);
 const cz=Math.min(.231,fd*.5-dx*cols*.5-.157),panelH=Math.max(.627,dy*(rows-1)+.271);
 const buttonFace=standard('电梯按键银边',0xb6bdb6,.21,.522);
 flank.box('ink',fw*.5-.086,cy+panelH*.5-.133,cz,.072,panelH,dx*cols+.092,0,0xffffff,false,false);
 for(let i=0;i<levels.length;i++){
  let z=cz+((i%cols)-(cols-1)*.5)*dx,y=cy+Math.floor(i/cols)*dy;
  flank.box(buttonFace,fw*.5-.124,y,z,.019,sz+.016,sz+.016,0,0xffffff,false,false);
  flank.label(sign(levelsDesc[i],'',{ratio:1,pixels:96,color:'#162623',bg:'#e1e8dd',illuminated:true}),fw*.5-.142,y,z,sz,sz,-PI/2)
 }
 let cabinDoors=leaves(car,0,.021,fd*.5-.034,0),rearDoors=through?leaves(car,0,.021,.034-fd*.5,PI):null;
 gap(cabinDoors,through?0:1);if(rearDoors){gap(rearDoors,1);panels.push(...rearDoors)}
 panels.push(...cabinDoors);flank.flush();
 lightCabin(lift,fw,fd);
 lobby.add(outer.flush());
 refresh(0,0);
 const sensor={inCar:true,pos:l(0,0,1.2),reach:3.14,when:p=>inside(p),label:()=>lift.mode==='ready'?'电梯 · 选择楼层':'正在前往 '+levelsDesc[lift.destination],action:p=>{
   if(lift.mode==='ready')D.ui?.elevator(lift);
   return null
 }};
 D.sensors.push(sensor);
 function inside(p){
   let [u,v]=lift.coords(p);
   return Math.abs(u)<half-.128&&Math.abs(v-carOffset)<fd*.5-.011&&Math.abs(p.feet.y-lift.y)<.56
 }
 function request(i){
   if(i<0||i>=levels.length)return;
   if(lift.mode!=='ready')return lift.destination===i?'正在前往 '+levelsDesc[i]:'电梯正在运行';
   if(i===lift.at&&lift.opening>.95)return '层门已打开';
   lift.destination=i;lift.mode='close';lift.wait=.163;
   return '前往 '+levelsDesc[i]
 }
 let elapsed=0,from=f,duration=.1,lastFloor=0;
 function step(dt,p){
   if(lift.mode==='ready')return;
   for(let k of panels)k.active=true;
   let [xx,zz]=lift.coords(p),opening=lift.opening;
   lift.wait=Math.max(0,lift.wait-dt);
   if(lift.wait>.0001)return;
   if(lift.mode==='close'){
     if(!p.fly&&Math.abs(p.feet.y-lift.y)<.5&&Math.abs(xx)<doorW/2+.19&&Math.abs(zz-sideAt(lift.at)*(edge-.13))<.364){
       lift.mode='open';lift.destination=lift.at;D.ui?.tell('请离开门槛，重新选择楼层')
     }else{
       lift.opening=Math.max(0,lift.opening-dt/1.12);
       if(!lift.opening){
        lift.mode='travel';from=lift.y;elapsed=0;
        duration=Math.max(2.46,1.25+Math.abs(levels[lift.destination]-from)/1.91);
        if(!p.fly&&inside(p))p.lift=lift;
        refresh(lift.at,Math.sign(lift.destination-lift.at));D.sound?.elevator(false,car.position)
       }
     }
   }else if(lift.mode==='travel'){
    elapsed=Math.min(duration,elapsed+dt);
    lift.y=lerp(from,levels[lift.destination],smooth(0,1,elapsed/duration));
    car.position.y=lift.y;sensor.pos[1]=lift.y+1.2;
    let i=levels.findLastIndex?levels.findLastIndex(v=>lift.y>=v-.036):levels.reduce((j,v,i)=>lift.y>=v-.036?i:j,0);
    if(i!==lastFloor){lastFloor=i;refresh(i,Math.sign(levels[lift.destination]-from))}
    if(elapsed===duration){
     lift.at=lift.destination;lift.mode='open';lift.wait=.204;
     D.sound?.elevator(true,car.position);refresh(lift.at,0);
     if(p.lift===lift)D.ui?.tell(levelsDesc[lift.at]+' 到了')
    }
   }else if(lift.mode==='open'){
     lift.opening=Math.min(1,lift.opening+dt/.997);
     if(lift.opening>.87&&p.lift===lift)p.lift=null;
     if(lift.opening===1)lift.mode='ready'
   }
   if(opening!==lift.opening){
    let pos=smooth(0,1,lift.opening);gap(gates[lift.at],pos);gap(sideAt(lift.at)<0?rearDoors:cabinDoors,pos)
   }
 }
 return lift
}
export function addLifts(root){
 unitMaterials();D.lifts=D.liftSpecs.map(o=>buildLift(root,o))
}
