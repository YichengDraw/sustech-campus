import {PI,TAU,rand} from '../../science/kit.js';
import {Y,R,H,room,D,X,Z,win,colors as c} from './room.js';

function timekeeper(k,g,atlas,actions,side){
 const K=k.root,T=k.T,z=side>0?5.554:4.996;
 const f=k.axis(R*side,z-side,R*side,z+side);
 const y=Y+2.43;
 K.beam('trim',f.at(1,y,.008),f.at(1,y,.072),.165,0xd3d4d2,1,44);
 K.beam('inside',f.at(1,y,.073),f.at(1,y,.076),.156,0xf8f8f4,1,44);
 K.face('csePrint',f.at(.852,y-.148,.077),f.at(1.148,y-.148,.077),f.at(1.148,y+.148,.077),f.at(.852,y+.148,.077),0xffffff,atlas.time);
 const frame=new T.Group();frame.position.fromArray(f.at(1,y,.0774));frame.rotation.y=f.a;g.add(frame);
 const hands=[];
 for(const [i,[len,w,colour]] of [[.078,.0062,0x191a20],[.107,.0046,0x14151b],[.123,.0019,0xa75046]].entries()){
    const hand=new T.Group();hand.position.z=.0012+i*.002;
    hands.push(hand);frame.add(hand);
    K.under(hand,()=>K.box('inside',0,.427*len,0,w,len*1.146,.0011,colour))
 }
 K.beam('inside',f.at(1,y,.078),f.at(1,y,.086),.006,c.ink,1,12);
 let last=-1;
 const update=()=>{
   if(!g.visible)return;
   const sec=Math.floor(3600*(k.climate?.hour??11));
   if(sec===last)return;last=sec;
   for(let i=0;i<3;i++)hands[i].rotation.z=-TAU*(sec/[43200,3600,60][i]%1)
 };update();actions.push(update)
}
function shades(k,g,atlas,actions){
 const K=k.root,T=k.T;
 const closure=K.cseClosure={value:new T.Vector3()};
 const current=[.321,.388,.487],target=current.slice();
 const closed=[182.591-Z,184.501-Z];
 const edges=[win.x-2.341,...closed,win.x+2.297];
 const shades=[];
 for(let j=0;j<3;j++){
    const x=(edges[j]+edges[j+1])/2,w=edges[j+1]-edges[j]-.026;
    const z=D-.172;
    const panel=new T.Group(),bar=new T.Group();
    panel.rotation.y=bar.rotation.y=room.a;
    panel.position.fromArray(room.v(x,H-.073,z));
    bar.position.copy(panel.position);
    g.add(panel,bar);
    K.under(panel,()=>{
       K.face('cseBlind',[-w/2,-1,0],[w/2,-1,0],[w/2,0,0],[-w/2,0,0],0xf3f0e7,[0,0,w/.613,0,w/.613,2.161,0,2.161]);
       for(const side of [-1,1])K.box('inside',side*(w-.005)*.5,-.5,0,.006,1,.002,0xd0cfc4)
    });
    K.under(bar,()=>{
       K.box('trim',0,0,0,w+.01,.023,.019,0xd8d6cd);
       K.box('trim',0,-.012,0,w-.013,.005,.018,0xbbb8ad);
       for(const side of [-1,1])K.box('inside',side*(w-.024)*.5,0,0,.035,.027,.023,0xe1dfd4)
    });
    k.beam('inside',[x-w/2,H-.094,z+.024],[x+w/2,H-.094,z+.024],.048,0xeae9da,1,16);
    k.box('trim',x,H-.052,z-.031,w+.021,.119,.105,0xd8d6ca);
    shades.push({panel,bar});
 }
 const names=['左','中','右'];
 const controls=[];
 for(let j=0;j<3;j++){
    const u=R-.328,y=Y+1.477-.113*j,z=D-.055;
    k.box('inside',u,y,z,.27,.104,.037,0xd8dad6);
    k.face('csePrint',[u+.115,y-.028,z-.02],[u-.115,y-.028,z-.02],[u-.115,y+.028,z-.02],[u+.115,y+.028,z-.02],0xffffff,atlas.shade(j));
    const i=2-j;
    const turn=()=>{
       target[i]=target[i]>.82?.029:1;
       return '443B · '+['左侧','中间','右侧'][j]+'卷帘'+(target[i]>.82?'放下':'升起')
    };
    k.interact([u,y,z-.022],names[j]+'卷帘升降',turn,1.693);
    controls.push(turn)
 }
 const update=dt=>{
    for(let j=0;j<3;j++){
       if(current[j]===target[j]&&closure.value.getComponent(j)===current[j])continue;
       let v=target[j]-current[j];
       current[j]+=Math.sign(v)*Math.min(Math.abs(v),dt*.416);
       const p=shades[j];
       p.panel.scale.y=.048+2.133*current[j];
       p.bar.position.y=p.panel.position.y-p.panel.scale.y;
       closure.value.setComponent(j,current[j])
    }
 };
 update(0);actions.push(update);
 K.out.cseShades={current,target,controls}
}
function fan(k,g,actions){
 const K=k.root,T=k.T;
 const tx=1.529,z=9.698,h=Y+1.208;
 const pale=0x494d51,wire=0x23282b;
 const pivot=new T.Group();pivot.rotation.y=room.a+PI;
 pivot.position.fromArray(room.v(tx,h,z));g.add(pivot);
 const blades=new T.Group();blades.position.z=.129;pivot.add(blades);
 k.beam('seatBase',[tx,Y+.008,z],[tx,Y+.061,z],.211,0x2b2f34,.967,28);
 k.beam('inside',[tx,Y+.061,z],[tx,Y+.068,z],.183,0x40454a,.884,24);
 k.beam('trim',[tx,Y+.068,z],[tx,Y+.719,z],.023,0x2c3032,1,14);
 k.beam('cseMetal',[tx,Y+.698,z],[tx,h-.074,z],.016,c.silver,1,14);
 k.beam('seatBase',[tx,Y+.638,z],[tx,Y+.844,z],.045,0x2a2d31,1,16);
 k.collision(tx,Y+.727,z,.18,1.453,.241);
 k.collision(tx,h,z-.093,.474,.45,.288);
 const cable=[[tx,Y+.122,z+.021],[tx+.011,Y+.031,z+.133],[tx+.071,Y+.009,z+.204],[tx+.31,Y+.007,z+.263],[tx+.468,Y+.01,z+.236],[tx+.536,Y+.06,D-.082],[tx+.556,Y+.261,D-.063]];
 for(let j=1;j<cable.length;j++)k.beam('inside',cable[j-1],cable[j],.004,c.ink);
 k.box('inside',tx+.552,Y+.261,D-.033,.122,.102,.038,c.wall);
 k.box('inside',tx+.552,Y+.261,D-.063,.045,.043,.039,c.ink);
 K.under(pivot,()=>{
    K.beam('seatBase',[0,0,-.112],[0,0,.091],.077,pale,.983,24);
    K.beam('trim',[0,-.118,-.026],[0,-.039,-.026],.021,pale);
    for(const j of [0,1]){
       K.shape('seatBase','ring',[0,0,.122+j*.016],[.458,.458,.421],wire);
       K.shape('trim','ring',[0,0,.206-j*.157],[.197,.197,.077],pale);
    }
    for(let i=0;i<40;i++){
       const angle=i*TAU/40,point=(r,d)=>[r*Math.cos(angle),r*Math.sin(angle),d];
       const coords=[point(.045,.217),point(.13,.202),point(.222,.17),point(.228,.137),point(.223,.092),point(.089,.031)];
       for(let j=1;j<coords.length;j++)K.beam('seatBase',coords[j-1],coords[j],.0015,wire)
    }
    K.beam('inside',[0,0,.207],[0,0,.223],.049,0x525659,.945,24);
    K.beam('trim',[0,0,.223],[0,0,.227],.036,0xe3e2dc,.978,22)
 });
 K.under(blades,()=>{
    for(let i=0;i<5;i++){
       const a=i*TAU/5;
       K.shape('seatBase','sphere',[.135*Math.cos(a),.135*Math.sin(a),0],[.173,.102,.022],0x242c34,.046,.144,a+.176)
    }
 });
 const power=K.out.cseFan={mode:0,rpm:0,swing:0};
 for(let i=0;i<4;i++)k.box('trim',tx+(i-1.5)*.017,Y+.796,z-.043,.013,.032,.011,i?0xe8e7e6:0x8c3b35);
 const toggle=()=>{
    power.mode=(power.mode+1)%4;
    return ['落地扇 · 停机','落地扇 · 低速','落地扇 · 中速摇头','落地扇 · 高速摇头'][power.mode]
 };
 k.interact([tx,Y+.785,z-.057],'落地扇调速',toggle,1.97);
 actions.push(dt=>{
    if(!power.mode&&power.rpm===0&&Math.abs(power.swing)<.0001)return;
    const speed=[0,334,576,796][power.mode];
    power.rpm+=(speed-power.rpm)*(1-Math.exp(-dt*(speed?1.793:.931)));
    if(!speed&&power.rpm<.15)power.rpm=0;
    power.swing=power.mode>=2?power.swing+.537*dt:power.swing*Math.exp(-dt*2.143);
    pivot.rotation.y=room.a+PI+.538*Math.sin(power.swing);
    blades.rotation.z=(blades.rotation.z-dt*power.rpm*TAU/60)%TAU
 })
}
export function fittings(k,g,atlas,actions){
 shades(k,g,atlas,actions);fan(k,g,actions);
 for(let s of [-1,1])timekeeper(k,g,atlas,actions,s)
}

