// A 1.23 m movable whiteboard. Its two-stage arc stays in the gap between
// the lectern, the projector pull cord, the side entrance and the east wall.
import {room,Y,X,Z} from './space.js';

const speed=1/1.435;
const parts=[
   [[1.232,.984,.093],[0,1.449,.004]], // upper frame
   [[1.096,.051,.146],[0,.972,.042]],   // marker tray
   ...[-1,1].flatMap(s=>[
       [[.059,.922,.368],[s*.598,.49,-.049]],
       [[.063,.085,.683],[s*.598,.044,-.048]]
   ])
];
export function cartPose(t){
 const a=t*t*(3-2*t);
 return [9.093+.399*a-.067*Math.sin(Math.PI*a),.685+.526*a,-.637-.919*a]
}
function occupied(q,x,z,rad){
 const c=Math.cos(q[2]),s=Math.sin(q[2]),dx=x-q[0],dz=z-q[1];
 const u=dx*c-dz*s,v=dx*s+dz*c;
 for(const [[w,,d],[a,,b]] of parts){
    const r=Math.hypot(Math.max(0,Math.abs(u-a)-w*.5),Math.max(0,Math.abs(v-b)-d*.5));
    if(r<rad)return true
 }
 return false
}
export function board(k,group,actions,draw){
 const K=k.root||k;
 const pivot=new K.T.Group(),local=new K.T.Vector3();
 group.add(pivot);pivot.name='804 白板 · 万向轮底架';
 K.under(pivot,()=>draw(K));
 const bodies=parts.map(([size,offset])=>({pivot,size,offset,parkWhenClosed:true,active:false}));
 (k.out.kinematics??=[]).push(...bodies);
 const move={phase:0,end:0,stalled:false};
 k.out.eseBoard=move;
 let operator=null;
 const clear=q=>{
    if(!operator?.feet)return true;
    K.group.worldToLocal(local.copy(operator.feet));
    return local.y>Y+1.99||local.y<Y-1.731||!occupied(q,local.x-X,local.z-Z,.292)
 };
 k.interact([9.006,Y+.974,.751],()=>move.end?'拉回 804 白板':'把白板推到墙边',p=>{
    operator=p;
    const wanted=1-move.end;
    // The controller checks the route once and also yields if the user
    // walks back into the moving cart. The same control reverses it.
    for(let j=1;j<=12;j++)if(!clear(cartPose(move.phase+(wanted-move.phase)*j/12)))
       return '请先离开白板移动的范围';
    move.end=wanted;
    return wanted?'白板收至侧墙，拉绳在幕布右边':'白板移回讲台旁'
 },2.35);
 const handle=k.out.interact.at(-1);handle.mobile=true;
 function set(q,run){
    const [u,v,a]=q;
    pivot.position.fromArray(room.v(u,Y,v));pivot.rotation.y=a;
    const [x,y,z]=k.world(u-.21*Math.cos(a)+.087*Math.sin(a),Y+.994,v+.21*Math.sin(a)+.087*Math.cos(a));
    handle.pos[0]=x;handle.pos[1]=y;handle.pos[2]=z;
    if(run)for(let b of bodies)b.active=true
 }
 set(cartPose(0),false);
 actions.push(dt=>{
    if(move.phase===move.end){operator=null;return}
    const phase=move.end?Math.min(1,move.phase+speed*Math.min(dt,.045)):Math.max(0,move.phase-speed*Math.min(dt,.045));
    const next=cartPose(phase);
    move.stalled=!clear(next);
    if(!move.stalled){move.phase=phase;set(next,true)}
 })
}
