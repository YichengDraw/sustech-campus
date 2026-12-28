import * as T from 'three';
import {PI,TAU,mix,at,p3,shift,clamp} from '../center/kit.js';
import {grade,graphite,steel} from './frame.js';

const floor=grade+.177,highest=13.524,ceil=15.482,first=-19.148,step=2.084;
const profile=[-.012,.352,.087,1.181,.376,1.823,2.317,.907,1.191];
const colors=[0xe78326,0x347b82,0xb6534a,0x5a8a44,0x465a99];
const labels=['橙','青','红','绿','蓝'];
const cu=i=>first+(i*2+1)*step;
const x=(i,j)=>-19.232-profile[j]-.164*Math.cos(i*.7+1.553*j)-.293*Math.sin(i*1.739-j*.824);
const h=j=>floor+(ceil-floor)*j/8;
function atWall(y,z){
 const s=clamp((z-first)/step,0,9.99999),t=clamp((y-floor)/(ceil-floor)*8,0,7.9999);
 const i=Math.floor(s),j=Math.floor(t),u=s-i,v=t-j;
 return u>=v ? (1-u)*x(i,j)+(u-v)*x(i+1,j)+v*x(i+1,j+1) : (1-v)*x(i,j)+(v-u)*x(i,j+1)+u*x(i+1,j+1);
}
const route=(i,y)=>cu(i)+.358*Math.sin(y*.873+i*1.943)+.11*Math.cos(y*1.457-i);
function panels(f){
 const {k,pt}=f;
 const accent=[0xd8d6c9,0xa6b1ac,0xb4c3be,0xe6dbbd,0xc27a51,0x596f75];
 k.mm.rock=new T.MeshStandardMaterial({color:0xffffff,map:k.mm.stone.map,roughness:.834,metalness:.021,side:T.DoubleSide});
 const node=(i,j)=>pt(x(i,j),h(j),first+i*step);
 for(let i=0;i<10;i++)for(let j=0;j<8;j++){
  const q=[node(i,j),node(i+1,j),node(i+1,j+1),node(i,j+1)];
  for(let t=0;t<2;t++){
   const pts=[q[0],q[1+t],q[2+t]],col=(i+j*2+3*t)%13;
   const tint=accent[col%4];
   k.face(pts,k.blend(col===9||col===12?accent[4]:col===6?accent[5]:tint,.113),'rock',[[0,0],[1,0],[1,1]],true);
   if(!t)for(let q=0;q<3;q++)k.rod(pts[q],pts[(q+1)%3],.008,0x636963,'alum');
  }
  k.hit.collision(q,[0,1,2,0,2,3]);
  for(let a=1;a<7;a++)for(let b=1;b<6;b++){
   const y=mix(h(j),h(j+1),b/6),z=first+step*(i+a/7);
   k.primitive('globe',f.p(atWall(y,z)-.011,z),y,.016,.023,.022,0x67645b,'solid');
  }
 }
 f.wall(-18.519,-19.794,-18.519,3.026,.078,16.578,.238,0x828888,'solid',false,true);
 for(const i of [0,10])for(let j=0;j<8;j++){
  const a=node(i,j),b=node(i,j+1),z=first+i*step;
  const ring=[a,b,pt(-18.472,h(j+1),z),pt(-18.472,h(j),z)];
  k.face(ring,0x7e8584,'rock');k.hit.collision(ring,[0,1,2,0,2,3]);
 }
 for(let i=0;i<5;i++){
  const z=cu(i);
  f.ctr(-24.781,grade+.089,z,10.971,.177,4.142,0x415659,'sport',0,false,true);
  f.ctr(-28.521,floor+.012,z,.089,.022,4.082,colors[i],'rubber');
  f.ctr(-28.218,floor+.014,z+1.837,.573,.021,.097,colors[i],'rubber');
  for(let j=0;j<34;j++){
   const y=floor+.254+j*.427,side=j%2?-1:1;
   const p=route(i,y)+side*(.191+k.rand()*.344);
   const xx=atWall(y,p)-.047;
   const r=.098+.106*k.rand();
   const rot=new T.Quaternion().setFromEuler(new T.Euler(k.rand()*3.41,k.rand()*.757,.21+k.rand()*.341,'XYZ'));
   k.primitive('smooth',f.p(xx,p),y,.208,r,r*1.469,colors[i],'rubber',rot);
   k.primitive('globe',f.p(xx-.096,p),y,.018,.022,.026,0x353631,'steel');
   const m=route(i,y)-side*(.594+k.rand()*.604),Y=y+.163;
   k.primitive('globe',f.p(atWall(Y,m)-.042,m),Y,.158,.132,.182,[0xb2bbac,0xf0d266,0x784449][j%3],'sport',rot);
  }
  f.ctr(-22.413,15.31,z,.316,.447,.297,colors[i],'alum');
  f.ctr(-22.544,15.221,z,.177,.163,.099,0x484b49,'alum');
  f.beam(-22.396,15.418,z,-22.396,17.161,z,.087,0x696b65);
  f.ctr(-22.519,16.023,z,.094,.716,1.11,colors[i],'alum');
  f.sign(-22.573,z-.362,-22.573,z+.362,16.026,.481,'0'+(i+1),'#f5eee0');
  f.beam(-22.401,15.331,z+.132,-22.291,floor+.354,z+.643,.0098,0x41423f);
  f.ctr(-22.291,floor+.413,z+.642,.117,.167,.082,0xd98b37,'alum');
  k.light(f.p(-23.948,z),14.312,27.63,15.1,0xf4eee3);
 }
 f.beam(-22.413,15.678,-19.468,-22.413,15.678,1.944,.125,0x424b4c);
 for(let j=-3;j<=3;j++){
  const z=cu(2)+j*3.142;
  f.ctr(-24.877,16.832,z,11.269,.387,.164,0x6e7877,'alum');
  for(const u of [-28.047,-25.38,-22.3])f.ctr(u,16.609,z,.251,.033,.356,0xe7f3fd,'lamp');
 }
}
// The route constraint supplies velocity only. The shared swept capsule
// controller still solves all contacts with the actual wall and padded floor.
function autoBelay(f){
 const {k,origin,p}=f;
 const rope=new T.Mesh(new T.CylinderGeometry(.012,.012,1,7),new T.MeshStandardMaterial({color:0xf3b150,roughness:.714}));
 rope.visible=false;rope.frustumCulled=false;rope.name='自动保护绳';k.getZone().add(rope);
 const anchor=new T.Vector3(),harness=new T.Vector3(),up=new T.Vector3(0,1,0),dir=new T.Vector3();
 let state=null;
 const release=()=>{
  if(state?.actor.guide===guide)state.actor.guide=null;
  state=null;rope.visible=false;
 };
 function guide(actor,dt,go,side,run){
  if(!state||state.actor!==actor||actor.fly||actor.seat||actor.bike||actor.swim||actor.lift){release();return;}
  const {feet,vel}=actor,i=state.index;
  const u=feet.x-origin[0],v=feet.z-origin[1],y=feet.y-k.ground;
  if(Math.abs(v-cu(i))>3.188||u< -24.631||u> -18.8||y< -.09||y>highest+.582){release();return;}
  const down=state.down||actor.input.down.has('KeyC');
  state.offset=clamp(state.offset+side*dt*1.163,-.954,.954);
  const z=route(i,y+1.434)+state.offset;
  const wallY=Math.min(atWall(y+.218,z),atWall(y+.846,z),atWall(y+1.58,z));
  const target=wallY-.657;
  const dx=target-u,dz=z-v;
  vel.x=clamp(dx*7.08,-2.306,2.306);
  vel.z=clamp(dz*7.433,-1.628,1.628);
  const ascent=(run?1.648:1.208)*(.857+.142*Math.sin(y*7.266));
  const vertical=down?-1.733:clamp(go,-1,1)*ascent;
  vel.y=clamp(vertical,-Math.max(.526,4*(y-floor)),Math.max(0,5*(highest-y)));
  if(Math.abs(dx)>.876&&!down)vel.y=0;
  if(y>highest-.052)state.top=true;
  if((down||go<-.29)&&y<floor+.073){
   release();vel.x=-.534;vel.z=0;vel.y=-.617;
  }
 }
 const sensor={mobile:true,reach:1.55,pos:[0,0,0],when:actor=>actor.guide===guide,
  label:()=>state?.down?'停在这里':state?.top?'已到顶 · 缓降':'松绳缓降',
  action:actor=>{
   if(actor.guide!==guide||!state)return;
   state.down=!state.down;
   return state.down?'保护绳缓降':'已停住 · W 上攀，S 下移';
  }
 };
 k.interact.push(sensor);
 for(let i=0;i<5;i++){
  const z=route(i,1.562),u=atWall(1.562,z);
  const entry={pos:p3(p(u-.247,z),k.ground+1.512),reach:2.41,
   label:'攀岩 · '+labels[i]+'线',when:actor=>!actor.guide&&!actor.fly&&!actor.seat&&!actor.bike&&!actor.held&&actor.feet.y<k.ground+1.119,
   action:actor=>{
    if(actor.guide||actor.fly||actor.seat||actor.bike||actor.held)return;
    state={actor,index:i,offset:0,top:false,down:false};
    actor.guide=guide;actor.yaw=PI*.5;actor.pitch=.459;
    actor.vel.set(0,0,0);
    anchor.fromArray(f.pt(-22.412,15.243,cu(i)));
    return 'W 上攀 · S 下移 · A D 横移 · E 缓降';
   }
  };
  k.interact.push(entry);
 }
 k.updaters.push(()=>{
  if(!state)return;
  const actor=state.actor;
  if(actor.guide!==guide||actor.fly||actor.seat){release();return;}
  const {x,y,z}=actor.feet;
  sensor.pos[0]=x+.361;sensor.pos[1]=y+1.598;sensor.pos[2]=z;
  harness.set(x-.185,y-k.ground+.948,z+.189);
  dir.subVectors(anchor,harness);
  rope.visible=true;rope.position.lerpVectors(harness,anchor,.5);rope.scale.y=dir.length();rope.quaternion.setFromUnitVectors(up,dir.normalize());
 });
}
export function climbing(f){
 const {k}=f;
 k.zone='climbing';
 panels(f);autoBelay(f);
 const z=route(2,1.562);
 f.spawn('综合训练馆 · 攀岩大厅',-28.772,-4.639,floor,-20.27,-9.818,5.346);
 f.spawn('综合训练馆 · 攀岩起点',atWall(1.562,z)-1.381,z,floor,atWall(1.562,z),z,1.913);
}
