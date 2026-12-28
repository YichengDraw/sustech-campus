import {PI,TAU,clamp,rand} from './kit.js';
import {CN} from './materials.js';
import {cup,book} from '../lakeside/appliances.js';
import {capacity,depth,waterWeight} from '../greenway/liquid.js';

const black=0x292d2e,gun=0x484743,steel=0xb6bec1,oak=0x884f32;
const plate=1.108,neck=1.351,nx=50.264,nz=98.555;
// An accessible drip tray projects forward of the body. The player must
// still have a free arm path and a solid supporting surface under the rim.
function atStation(goal) {
 return (eye,dir)=>{
  const x=goal[0]-eye.x,y=goal[1]+.061-eye.y,z=goal[2]-eye.z;
  const r=x*x+z*z;
  if(y< -1.07||y>-.166||r>.84**2||r<.319**2)return;
  if(dir.x*x+dir.y*y+dir.z*z>Math.cos(.194)*Math.sqrt(y*y+r))return goal
 }
}
function display(k){
 const {T}=k;
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=224;
 const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 k.mat.brewer=new T.MeshBasicMaterial({map,name:'咖啡机面板',toneMapped:false,vertexColors:true});
 const release=k.materials.dispose;k.materials.dispose=()=>{release();map.dispose()};
 let previous='';
 return function update(title,milliliters,pressure,progress){
   const key=title+'/'+Math.round(milliliters)+'/'+Math.round(pressure*10)+'/'+Math.round(100*progress);
   if(key===previous)return;previous=key;
   c.fillStyle='#152426';c.fillRect(0,0,512,224);
   const put=(s,x,y,f,col)=>{c.fillStyle=col;c.font='500 '+f+'px '+CN;c.fillText(s,x,y)};
   put(title,25,62,39,'#f4efe3');
   put('01',425,57,32,'#75a89a');
   put(Math.round(milliliters)+' ml',23,141,51,'#79dec9');
   put(pressure.toFixed(1)+' bar',292,139,40,'#d0dad4');
   for(let i=0;i<26;i++){c.fillStyle=i/26<progress?'#76d6c1':'#35464a';c.fillRect(25+i*18,179,15,19)}
   map.needsUpdate=true
 }
}
function machinery(k,deck){
 const {box,beam,shape,axis}=k;
 const x=nx-.067,z=98.824,d=plate-deck;
 const front=axis(x+.396,98.48,x-.396,98.48),rng=rand(18238);
 box('seatBase',x,deck+d*.5,98.811,.827,d,.797,gun,0,true);
 box('trim',x,plate-.009,98.594,.797,.015,.331,steel);
 for(let i=0;i<28;i++)box('seatBase',x-.371+i*.0275,plate-.0007,98.596,.01,.003,.264,black);
 for(let v of [98.433,98.762])box('rail',x,plate+.003,v,.801,.009,.011,steel);
 // Bodies behind the reach path are solid. The nozzle stays above the
 // open tray instead of using a solid collision box around the whole machine.
 box('panel',x,deck+.314,98.984,.781,.554,.432,black,0,true);
 box('trim',x,deck+.267,98.789,.748,.407,.063,steel);
 box('inside',x,deck+.286,98.748,.587,.316,.018,black);
 for(let side of [-1,1]){
   box('honey',x+.381*side,deck+.311,98.906,.028,.538,.582,oak,0,true);
   box('trim',x+.368*side,deck+.325,98.629,.021,.469,.022,steel);
   for(let j=0;j<5;j++)box('seatBase',x+side*.399,deck+.116+j*.046,99.069,.01,.012,.159,black)
 }
 box('rail',x,deck+.489,98.839,.819,.217,.701,steel);
 box('seatBase',x,deck+.478,98.492,.787,.17,.034,black);
 box('rail',x,deck+.601,98.834,.812,.019,.69,steel);
 box('seatBase',x,deck+.611,98.847,.777,.009,.574,gun);
 for(let j=0;j<14;j++)box('trim',x,deck+.618,98.585+j*.039,.734,.007,.012,steel);
 front.side('brewer',.319,.581,1.476,1.589,.0065);
 for(let j=0;j<3;j++){
   const u=.087+j*.079;
   beam('rail',front.at(u,1.537,.003),front.at(u,1.537,.015),.0288,steel,1,20);
   beam('inside',front.at(u,1.537,.015),front.at(u,1.537,.017),.0221,j===0?0x356259:black,1,20);
   beam('glow',front.at(u,1.536,.017),front.at(u,1.536,.018),.0037,j===0?0x77fdc2:0xffd996,1,10)
 }
 const c=.697;
 beam('rail',front.at(c,1.533,.003),front.at(c,1.533,.014),.056,steel,1,30);
 beam('inside',front.at(c,1.533,.014),front.at(c,1.533,.017),.049,0xfff7d7,1,30);
 for(let j=0;j<17;j++){
   const t=-2.3+j*4.6/16;
   beam('seatBase',front.at(c+.038*Math.sin(t),1.533+.038*Math.cos(t),.019),
       front.at(c+.044*Math.sin(t),1.533+.044*Math.cos(t),.019),j%4?.0013:.002,gun)
 }
 // The gauge follows the same pressure curve as the extraction.
 const needle=new k.T.Group();k.group.add(needle);needle.name='萃取压力表';
 needle.position.fromArray(front.at(c,1.533,.021));
 k.under(needle,()=>{
    box('inside',0,.017,0,.003,.041,.002,0xab3426);beam('trim',[0,0,0],[0,0,-.003],.005,gun)
 });
 needle.rotation.z=-2.29;
 const p=(u,h,v=0)=>[nx+u,h,nz+v];
 beam('trim',p(0,1.427),p(0,1.463),.079,steel,1,24);
 beam('seatBase',p(0,1.403),p(0,1.428),.073,gun,1,20);
 beam('rail',p(0,1.377),p(0,1.405),.052,steel,1.3,20);
 beam('rail',p(0,neck),p(0,1.379),.012,steel,1.21,16);
 beam('inside',p(0,neck-.001),p(0,neck),.009,black,1,16);
 beam('trim',p(-.029,1.398,-.027),p(-.118,1.389,-.107),.014,steel);
 beam('honey',p(-.108,1.39,-.098),p(-.254,1.392,-.181),.019,oak,1.235,16);
 beam('seatBase',p(-.254,1.392,-.181),p(-.262,1.392,-.186),.023,black,1,16);
 for(let s of [-1,1]){
   const u=s*.305-.068;
   beam('trim',p(u,1.468,.091),p(u,1.389,.025),.013,steel,1,12);
   beam('rail',p(u,1.389,.025),p(u-s*.076,1.243,.024),.009,steel,1,12);
   beam('seatBase',p(u-s*.076,1.243,.024),p(u-s*.081,1.231,.024),.009,black);
   beam('seatBase',p(u,1.452,.076),p(u,1.415,.045),.023,black)
 }
 // A separate conical grinder hopper and a knock box.
 const xg=50.934,zg=98.886;
 box('inside',xg,deck+.045,zg,.321,.09,.439,black,0,true);
 box('seatBase',xg,deck+.271,zg+.053,.273,.481,.231,gun,0,true);
 beam('trim',[xg,deck+.272,zg-.049],[xg,deck+.491,zg-.049],.154,steel,.951,24);
 beam('seatBase',[xg,deck+.521,zg-.049],[xg,deck+.483,zg-.049],.112,black,1.392,24);
 beam('window',[xg,deck+.517,zg-.049],[xg,deck+.771,zg-.049],.078,0x776d60,1.829,26);
 beam('panel',[xg,deck+.52,zg-.049],[xg,deck+.684,zg-.049],.073,0x543224,1.552,26);
 for(let i=0;i<91;i++){
   const a=rng()*TAU,r=.109*Math.sqrt(rng());
   shape('honey','sphere',[xg+r*Math.cos(a),deck+.703-r*.167,zg-.049+r*Math.sin(a)],[.019,.013,.014],k.tint(0x673b29,.74+rng()*.49),a,.04,i*.32)
 }
 beam('inside',[xg,deck+.768,zg-.049],[xg,deck+.792,zg-.049],.144,black,1,28);
 beam('inside',[xg,deck+.291,zg-.143],[xg,deck+.198,zg-.181],.039,black,.74,12);
 box('trim',51.29,deck+.061,zg,.311,.121,.39,steel,0,true);
 box('seatBase',51.29,deck+.123,zg,.287,.008,.364,black);
 beam('seatBase',[51.132,deck+.156,zg],[51.449,deck+.156,zg],.021,gun,1,12);
 return needle
}

export function coffeeService(k,ink,actions,deck){
 const {T,out,world}=k;
 const loose=out.loose??=new T.Group(),toys=out.toys??=[];
 loose.name='一层咖啡区';
 const camera={position:new T.Vector3()},updaters=[];
 const station=world(nx,plate,nz),cups=[];
 const looseItem=k.mat.inside;
 const make=()=>({k:{ground:0,mm:{looseItem},updaters,loose,toys},a:k.worldYaw(PI),pt:world});
 for(const [x,z,top] of [[nx,nz,plate],[51.919,98.591,deck]]){
   const q=make();
   cup(q,x,z,top);
   const o=toys.at(-1);o.name='瓷杯';o.label='拿起陶瓷杯';
   o.supportTarget=atStation(station);
   const mm=q.k.mm;
   const c={o,liquid:mm.cupWater,brewed:false};
   waterWeight({T,mat:mm,animate:f=>updaters.push(f)},o);
   cups.push(c)
 }
 book(make(),55.48,91.412,.85,0x366774);
 toys.at(-1).name='波与光';toys.at(-1).label='拿起物理读物';
 const needle=machinery(k,deck),refresh=display(k);
 const jet=new T.Mesh(new T.CylinderGeometry(.00395,.00254,1,12),
    k.mat.freshCoffee=new T.MeshStandardMaterial({name:'浓缩液',color:0x90471e,metalness:.04,roughness:.21}));
 jet.name='刚萃出的咖啡';jet.position.set(nx,neck,nz);jet.visible=false;
 k.group.add(jet);
 const [wx,wy,wz]=station,up=new T.Vector3();
 const onTray=()=>cups.find(({o})=>{
    const mesh=o.mesh,p=mesh.position;
    if(o.body&&!o.body.isEnabled())return false;
    if(Math.abs(p.y-wy-.061)>.008||Math.hypot(p.x-wx,p.z-wz)>.041)return false;
    return up.set(0,1,0).applyQuaternion(mesh.quaternion).y>.991
 });
 const contents=capacity*1e6,target=205;
 const pressure=t=>9*Math.min(1,clamp((t-.23)/.98,0,1),clamp((7.037-t)/.486,0,1));
 const volume=t=>{
   const a=clamp(t-.853,0,5.998),rise=.429,fall=.389,n=5.998;
   const integrated=a<rise?a*a*.5/rise:a<n-fall?a-rise*.5:n-(rise+fall)*.5-(n-a)**2*.5/fall;
   return target*integrated/(n-(rise+fall)*.5)
 };
 let elapsed=0,time=0,current=null,served=0,remaining=0,status='';
 const clear=()=>{current=null;time=0;needle.rotation.z=-2.29;jet.visible=false};
 k.interact([nx+.242,1.54,98.463],()=>current?'停止萃取':'萃取咖啡',()=>{
   if(current){
     clear();status='已暂停';remaining=2;
     return '停止萃取。杯中刚接了 '+Math.round(served)+' 毫升。'
   }
   const c=onTray();
   if(!c)return '把陶瓷杯放到出液口下的金属接盘上。';
   if(c.o.vessel.fill*contents>contents*.91-target)return '这只杯子快满了，换一只再接。';
   if(c.o.vessel.fill>.022&&!c.brewed)return '请将空瓷杯放在出液口下。';
   current=c;time=0;served=0;
   return '开始研磨，约七秒后接满一份。再次按键可提前停止。'
 },2.01);
 refresh('准备就绪',0,0,0);
 actions.push((dt,u,h,v)=>{
   elapsed+=dt;
   const near=(u-nx)**2+(v-nz)**2+(h-1.5)**2<12**2;
   if(current){
     const last=time;time+=dt;
     const request=pressure(time);needle.rotation.z=-2.29+request*.413;
     if(current!==onTray()){
       clear();status='杯子已移开';remaining=2
     }else{
       const {o,liquid}=current;
       const amount=volume(time)-volume(last);
       jet.visible=amount>.0001;
       if(jet.visible){
         if(!current.brewed){
           current.brewed=true;
           liquid.color.setHex(0x85401b);liquid.opacity=.958;liquid.roughness=.239;liquid.envMapIntensity=.74
         }
         o.vessel.fill=clamp(o.vessel.fill+amount/contents,0,.936);
         served+=amount;
         const surface=o.mesh.position.y+depth(o.vessel.fill);
         const len=Math.max(.001,k.elevation+neck-surface+.002);
         const force=amount/Math.max(dt,.0001)/1000;
         const r=clamp(Math.sqrt(force/.0368),.116,1.3);
         jet.scale.set(r,len,r);jet.position.y=neck-len*.5;
         o.receiveJet?.([wx,surface,wz],force)
       }
       if(near)refresh(time<.85?'研磨中':'萃取中',served,request,served/target);
       if(time>=7.037){clear();status='萃取完成';remaining=4.5}
     }
   }
   remaining=Math.max(0,remaining-dt);
   if(!current&&near){
     const ready=!!onTray();
     refresh(remaining>0?status:ready?'准备就绪':'请放入瓷杯',remaining>0?served:0,0,remaining>0?served/target:0)
   }
   for(const c of cups){
     if(c.brewed&&c.o.vessel.fill<.001&&!current){
       c.brewed=false;c.liquid.color.setHex(0x4394ab);c.liquid.opacity=.407;
       c.liquid.roughness=.039;c.liquid.envMapIntensity=2.25
     }
   }
   camera.position.fromArray(world(u,h,v));
   for(const fn of updaters)fn(dt,elapsed,camera)
 })
}
