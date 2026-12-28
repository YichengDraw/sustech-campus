// A middle fingertip guides the leading edge of an illustrated leaf.  The
// finger approaches from the reader's side, so neither the palm nor the arm
// has to pass through the sheet as the leading edge crosses the spine.
export function pageReach(T,ctx,W){
 const V=(...a)=>new T.Vector3(...a);
 const clamp=a=>Math.max(0,Math.min(1,a)),ease=a=>{a=clamp(a);return a*a*a*(10+a*(6*a-15))};
 const x=V(),y=V(),S=V(),position=V(),bend=V(),eye=V(),tip=V(),worldTip=V();
 const spare=V(),home=V(),basis=new T.Quaternion(),across=V(),front=V();
 const fix=V(...W(0,1.05,.056));
 across.set(...W(1,1.05,.056)).sub(fix);front.set(...W(0,1.05,1.056)).sub(fix);
 const cuff={shoulder:V()};
 ctx.bindery.fabric?.bind(cuff);
 let owner;
 const hand={x,y,S,position,bend,shape:'open',next:'rest',blend:.57,grip:false,tip:worldTip,tipIndex:527,
   fitArm(arm){
     // A warp can unload this wing while the gesture is under way.
     if(!owner?.feet||!active(owner)){
       arm.visible=false;release();return;
     }
     cuff.fitArm?.(arm,S,hand.side);
   }
 };
 function active(p){
  return !p.held&&!p.seat&&!p.fly&&!p.ride&&!p.bus&&!p.bike&&!p.swim&&
   Math.abs(p.feet.y-fix.y+1.05)<.32&&Math.hypot(p.feet.x-fix.x,p.feet.z-fix.z)<1.16;
 }
 function release(){
   if(owner?.pageHand===hand)owner.pageHand=null;
   owner=null;ctx.tip.value.w=0;
 }
 function begin(p){
   release();
   if(!p?.feet||!active(p)||p.autoCard?.mesh?.visible||p.pageHand)return;
   owner=p;
 }
 function place(camera,volume,side,q,progress,leaf=false){
  if(!owner)return;
  if(!active(owner)||owner.autoCard?.mesh?.visible){release();return}
  const {root,left,front:page}=volume;
  const v=clamp(progress),arc=4*v*(1-v);
  // Sample the same moving vertices as the renderer, including the curl on
  // the side closest to the reader. Fixed sheet-space contact avoids drift.
  if(leaf){
   const p=page.mesh.geometry.attributes.position;
   const i=26;
   tip.fromBufferAttribute(p,i);
   tip.z+=.00016;
   const nudge=1-ease(Math.min(v,1-v)*39);
   tip.y+=nudge*.0041;
   tip.z+=nudge*.0019;
  }else{
   tip.set(-.125,-.0058,.13867).applyQuaternion(left.obj.quaternion);
  }
  root.updateWorldMatrix(true,false);root.getWorldQuaternion(basis);
  worldTip.copy(tip).applyMatrix4(root.matrixWorld);
  const close=clamp(q),fold=.57+.116*arc;
  // Frame fitted to vertex 527 of the shared open/rest right-hand mesh.
  // The left arm uses the same mesh mirrored on local X.
  x.set(-.97254745,side*.20387961,side*.11218094).applyQuaternion(basis);
  y.set(side*.11218094,.83312501,-.54158854).applyQuaternion(basis);
  const d=fold-.57;
  position.set(side*(.047022752-.00125982*d),.115987034+.03962958*d,.129681561-.05843137*d)
   .applyQuaternion(basis).add(worldTip);
  eye.copy(camera.position);
  home.set(side*.352,-.396,-.158).applyQuaternion(camera.quaternion).add(eye);
  // Leave room above the brass stops when entering and leaving.
  position.lerp(home,1-close).addScaledVector(front,.034*4*close*(1-close));
  position.y+=.064*4*close*(1-close);
  S.copy(eye).addScaledVector(across,side*.179).addScaledVector(front,.004);S.y-=.223;
  spare.copy(position).sub(S);const distance=spare.length();
  // Small forward lean, strongest just after reaching over the centre line.
  cuff.shoulder.copy(spare).multiplyScalar(distance>.516?Math.min(.206,distance-.516)/distance:0);S.add(cuff.shoulder);
  bend.copy(across).multiplyScalar(side*.665).addScaledVector(front,.427);bend.y=-.793;
  hand.side=side;hand.blend=.842*(1-close)+fold*close;
  hand.contact=close;hand.progress=v;hand.leaf=leaf;
  ctx.tip.value.set(worldTip.x,worldTip.y,worldTip.z,close);
  ctx.wrist.value.copy(position);
  owner.pageHand=hand;
 }
 return {begin,release,place};
}
