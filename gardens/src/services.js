import * as T from 'three';
import {texture} from '../../gym/frame.js';
import {PI,TAU,seedRand} from '../../center/kit.js';
import {child,ivory} from './model.js';

function porthole(c,w,h){
 const rd=seedRand(42);
 c.translate(w*.5,h*.5);
 const g=c.createRadialGradient(8,12,10,0,0,w*.526);
 for(const [t,col]of [[0,'#344658'],[.566,'#344854'],[.727,'#516571'],[.861,'#89999e'],[.937,'#394f58'],[1,'#1b2326']])g.addColorStop(t,col);
 c.fillStyle=g;c.fillRect(-w/2,-h/2,w,h);
 for(let j=0;j<6;j++)for(let i=0;i<52;i++){
  const r=w*(.361+.017*j),a=TAU*(i+.5*(j%2))/52;
  c.fillStyle='rgba(26,37,43,.64)';c.beginPath();c.arc(Math.sin(a)*r,Math.cos(a)*r,1.14,0,TAU);c.fill();
 }
 for(let i=0;i<17;i++){
  c.save();c.translate((rd()-.5)*.43*w,(rd()-.51)*.379*h);c.rotate(rd()*PI);
  const g=c.createLinearGradient(6,-28,13,28),s=['#bbbdbe','#818f92','#3f6f77','#7d6b61','#436483'][i%5];
  g.addColorStop(0,'#23343d');g.addColorStop(.36,s);g.addColorStop(.41,'#536776');g.addColorStop(.79,s);g.addColorStop(1,'#253a45');
  c.fillStyle=g;c.beginPath();c.ellipse(0,0,32+rd()*18,17+rd()*18,0,0,TAU);c.fill();c.restore();
 }
 for(let i=0;i<84;i++){
  const r=w*(.073+rd()*.347),a=TAU*rd();
  c.strokeStyle='rgba(192,228,231,.39)';c.lineWidth=.762;c.beginPath();c.arc(Math.sin(a)*r,Math.cos(a)*r,.961+rd()*2.061,0,TAU);c.stroke();
 }
}
export function washers(q,y,n){
 const {k}=q;
 if(k.rawBake)return;
 const m=k.mm.washer=new T.MeshStandardMaterial({roughness:.227,metalness:.204,map:texture(256,256,porthole),emissive:0x122a30,emissiveIntensity:.229});
 const mesh=new T.InstancedMesh(new T.CircleGeometry(.185,32),m,n);
 mesh.name='洗衣房滚筒';mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 k.getZone().add(mesh);
 const state=[],mat=new T.Matrix4(),roll=new T.Matrix4();
 const place=i=>{
  const a=state[i];
  mat.makeRotationY(q.a).multiply(roll.makeRotationZ(a.angle)).setPosition(a.x,y+.531,a.z);
  mesh.setMatrixAt(i,mat);mesh.instanceMatrix.needsUpdate=true;
 };
 for(let i=0;i<n;i++){
  const u=.793*(i-(n-1)/2),[x,z]=q.p(u,.426);
  const s={x,z,angle:i*2.197,speed:0,elapsed:0,active:false};state.push(s);place(i);
  q.sign(u-.294,.381,u-.156,.381,y+.959,.075,String(i+1).padStart(2,'0'),'#1b343e');
  k.action(q.p(u+.113,.409),y+.957,()=>(s.active?'暂停':'启动')+(i+1)+'号洗衣机',()=>{
   s.active=!s.active;
   return (i+1)+'号洗衣机'+(s.active?'开始转动':'已暂停');
  },1.431);
 }
 mesh.computeBoundingSphere();
 k.updaters.push(dt=>{
  for(let i=0;i<state.length;i++){
   const s=state[i];
   if(!s.active&&!s.speed)continue;
   if(s.active){
    s.elapsed+=dt;
    if(s.elapsed>42){s.active=false;s.elapsed=0}
   }
   const v=s.active?3.961*Math.tanh(5*Math.sin(s.elapsed*.528)):0;
   s.speed+=(v-s.speed)*(1-Math.exp(-dt*4));
   if(!s.active&&Math.abs(s.speed)<.004)s.speed=0;
   s.angle=(s.angle+dt*s.speed)%TAU;place(i);
  }
 });
}
function wrap(name,col,alt){
 return texture(512,320,(c,w,h)=>{
  c.fillStyle=col;c.fillRect(0,0,w,h);
  c.fillStyle=alt;c.fillRect(0,h-68,w,62);c.fillRect(0,9,w,4);
  for(let i=0;i<2;i++){
   const x=w*(.25+.5*i);
   c.fillStyle='rgba(240,255,254,.39)';
   for(let j=0;j<6;j++){
    const t=TAU*j/6;c.beginPath();c.ellipse(x+Math.cos(t)*27,70+Math.sin(t)*27,12,26,t+PI*.5,0,TAU);c.fill();
   }
   c.fillStyle='#fcf9ed';c.textAlign='center';c.textBaseline='middle';c.font='700 45px "Noto Sans CJK SC",sans-serif';c.fillText(name,x,167);
   c.font='600 17px sans-serif';c.fillText(name==='乌龙茶'?'OOLONG TEA':'SPARKLING WATER',x,212);
   c.fillStyle=col;c.font='bold 21px sans-serif';c.fillText('330 mL',x,h-34);
  }
 });
}
export function vend(f,x,v,y,i){
 const {k}=f,q=child(f,x-.144,v+.466);
 const name=i?'苏打水':'乌龙茶';
 // Keep a single retrievable can per vending machine. The shelf and the
 // low retaining lip catch the can when it falls out of the dispenser.
 q.ctr(0,y+.237,.089,.536,.05,.222,0x384343,'read',0,false,true);
 q.ctr(0,y+.279,.198,.521,.043,.021,0x677773,'alum',0,false,true);
 for(let s of [-1,1])q.ctr(.259*s,y+.316,.081,.022,.15,.182,0x455056,'read',0,false,true);
 q.sign(-.271,.035,.271,.035,y+.551,.101,name,'#f7fded');
 if(k.rawBake)return;
 const label=k.mm['vendingCan'+i]?.map??wrap(name,i?'#246881':'#34745c',i?'#bdceca':'#e6d8be');
 const finish=k.mm['vendingCan'+i]??=new T.MeshStandardMaterial({map:label,roughness:.348,metalness:.271});
 const body=new T.Mesh(new T.CylinderGeometry(.036,.036,.123,24),finish);
 body.name=name;body.castShadow=true;body.receiveShadow=true;
 body.position.fromArray(q.pt(0,k.ground+y+.336,.097));body.rotation.y=q.a;
 const rim=k.mm.canRim??=new T.MeshStandardMaterial({color:0xb4c2c0,roughness:.31,metalness:.7});

 for(const s of [-1,1]){
  const end=new T.Mesh(new T.CylinderGeometry(.033,.034,.006,20),rim);
  end.position.y=.062*s;body.add(end);
 }
 const tab=new T.Mesh(new T.TorusGeometry(.008,.0022,5,11),rim);
 tab.rotation.x=PI/2;tab.scale.y=1.54;tab.position.set(0,.067,.006);body.add(tab);
 const can={mesh:body,pos:body.position.toArray(),size:[.073,.134,.073],cylinder:[.132,.036],yaw:q.a,mass:.342,bounce:.081,friction:.591,drag:.044,name,label:'拿起'+name};
 k.loose.add(body);k.toys.push(can);
 k.action(q.p(.556,.044),y+1.121,'取一罐'+name,actor=>{
  if(actor?.held)return '先放下手里的物品';
  if(!can.body)return '正在准备饮料';
  can.reset();
  const p=can.body.translation();can.body.setTranslation({x:p.x,y:p.y+.114,z:p.z},true);
  return name+'已落入取物槽';
 },1.573);
}

