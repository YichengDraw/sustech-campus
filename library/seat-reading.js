import {D} from '../src/base.js';
import {readingLight} from './desk-material.js';

// The same circulating copy moves by hand to its new position. Its Rapier
// body stays in the visitor's possession until G or R outside the chair.
const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
const broad=/阅览|沙发|讨论间|培训教室|连廊长凳|学习|书架|窗|茶歇室|花园长凳|露台座位|镜池边|北广场花坛/;
const eligible=s=>s.readingDesk||broad.test(s.label);
const leaf=.01635;
const middle=.1017;

function roomFor(p,s){
 const {deskY,deskEdge}=s.posture||{};
 const h=deskY-s.y;
 if(!(h>.133&&h<.436&&deskEdge<.426))return null;
 const d=clamp(deskEdge+.181,.476,.598);
 let bump=0,solid=0;
 if(p.world?.floor){
   const u=Math.sin(s.a),v=Math.cos(s.a);
   for(const z of [d-.119,d,d+.119])for(const x of [-.19,0,.19]){
     const hit=p.world.floor(s.x+v*x+u*z,deskY+.284,s.z+u*x-v*z,.338);
     if(!hit)continue;
     const diff=hit.p.y-deskY;
     if(Math.abs(diff)<.017)solid++;
     if(diff>.017)bump=Math.max(bump,diff);
   }
 }
 // A high obstruction or the narrow tops of a shared lounge table leave
 // room to raise the book above the knees, with both thumbs supporting it.
 if(bump>.013||solid<5)return {high:true,h};
 return {d,h};
}

function contactPatch(T,ctx){
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
  uniforms:{open:{value:0},amount:{value:0}},
  vertexShader:'varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 st;
  uniform float open,amount;
  void main(){
   float left=-.204*open;
   vec2 q=vec2(abs(st.x-(left+.204)*.5)-(.204-left)*.5,abs(st.y)-.139);
   float d=length(max(q,0.));
   float a=amount*(.25*exp(-d/.016)+.4*exp(-d/.0027));
   gl_FragColor=vec4(.051,.033,.012,a);
  }`
 });
 ctx.materials.add(mat);
 const o=new T.Mesh(new T.PlaneGeometry(.495,.368),mat);
 o.rotation.x=-Math.PI*.5;
 o.name='书脊与桌面接触阴影';
 o.renderOrder=1;
 return o;
}

// The gesture atlas encodes wrist-space vertices. The rest/open mixture
// below puts fingertip 527 on the curled paper, while the book grip pivots
// under the cover. Blending at the wrist avoids popping at release.
function handFrames(T,ctx,volume){
 const V=(...a)=>new T.Vector3(...a),Q=()=>new T.Quaternion();
 const tmp=V(),ax=V(),ay=V(),az=V(),A=V(),B=V(),point=V(),d=V();
 const gripQ=Q(),poseQ=Q(),basis=Q(),rotation=Q(),frame=new T.Matrix4();
 const make=side=>({side,x:V(),y:V(),position:V(),S:V(),bend:V(),tip:V(),grip:false,tipIndex:527});
 const hands=[make(-1),make(1)];
 const {left,root,front}=volume;
 function set(s,stage,progress,spread,flight,direction,onTable,ready,camera,gripReady){
  root.updateWorldMatrix(true,false);
  root.getWorldQuaternion(basis);
  const right=ax.set(Math.cos(s.a),0,Math.sin(s.a)),near=az.set(-Math.sin(s.a),0,Math.cos(s.a));
  ctx.tip.value.w=0;
  for(const h of hands){
   const side=h.side,j=side===1?1:0;
   const stroke=direction===side?flight:0,swing=ease(stroke);
   const active=stage==='turn'&&swing>0;
   const cover=(stage==='open'||stage==='close')&&swing>0;
   const arc=4*progress*(1-progress);
   const unhook=side>0&&(stage==='open'||stage==='close')?flight*ease((.326-spread)/.183):0;
   const retreat=side!==direction&&stage==='turn'?flight*ease((progress-.301)/.428):unhook;
   let x=side*(.179+.105*retreat),z=.115-.032*retreat;
   if(side<0&&spread<.97)x*=.83+.17*spread;
   point.set(x,side<0?.00527+.024*(1-spread):.00527+.0164*(1-spread),z);
   if(cover){
     tmp.set(-.125,-.0058,.13867+.00617*(1-ease(arc*7))).applyQuaternion(left.obj.quaternion);
     point.lerp(tmp,swing);
   }
   if(active){
     tmp.fromBufferAttribute(front.mesh.geometry.attributes.position,26);
     const u=1-ease(Math.min(progress,1-progress)*39);
     tmp.y+=u*.0041;
     tmp.z+=.00016+u*.0019;
     point.lerp(tmp,swing);
   }
   // Release the fingertips before the wrist changes from extension
   // into the supporting grip around the edge of the binding.
   point.y+=(cover?.081:.057)*4*swing*(1-swing)+.009*ease((swing-.662)/.201)*ease((1-swing)/.017);
   h.tip.copy(point).applyMatrix4(root.matrixWorld);
   h.progress=progress;h.contact=swing;h.leaf=active;
   const fold=.57+.116*arc*swing,df=fold-.57;
   const angle=cover?-.038*swing:onTable?.462*(1-swing)+.188*swing:.223*swing;
   rotation.setFromAxisAngle(ay.set(1,0,0),angle);
   if(active)rotation.premultiply(poseQ.setFromAxisAngle(ay.set(0,1,0),side*(.544+.381*progress)*swing));
   rotation.premultiply(basis);
   A.set(side*(.047022752-.00125982*df),.115987034+.03962958*df,.129681561-.05843137*df)
     .applyQuaternion(rotation).add(h.tip);
   const e=h.x.set(-.97254745,side*.20387961,side*.11218094).applyQuaternion(rotation);
   h.y.set(side*.11218094,.83312501,-.54158854).applyQuaternion(rotation);
   tmp.crossVectors(e,h.y).normalize();h.y.crossVectors(tmp,e).normalize();
   poseQ.setFromRotationMatrix(frame.makeBasis(e,h.y,tmp));
   const closed=side>0&&spread<.07;
   const zGrip=.054+.009*(1-gripReady);
   B.set(side*(.283+(onTable?.028:.018)*unhook),-leaf-.0195-(onTable?.00372:0)*unhook,zGrip).applyMatrix4(root.matrixWorld);
   tmp.set(0,0,-side);ay.set(0,-1,0);
   gripQ.setFromRotationMatrix(frame.makeBasis(tmp,ay,d.set(-side,0,0))).premultiply(basis);
   const travel=onTable?(side<0?1:gripReady):side<0?Math.max(1-ease((spread-.756)/.244),stroke):stroke;
   const pressure=ease((travel-.179)/.369);
   h.position.copy(B).addScaledVector(right,side*.111*ease(travel/.179));
   if(travel>.179){
     tmp.set(side*.372,.15,.182).applyMatrix4(root.matrixWorld);
     h.position.lerp(tmp,pressure).lerp(A,ease((travel-.548)/.452));
   }
   gripQ.slerp(poseQ,pressure);
   h.x.set(1,0,0).applyQuaternion(gripQ);h.y.set(0,1,0).applyQuaternion(gripQ);
   h.shape=closed?'folder':'book';h.next='rest';
   h.open=(1-fold)*pressure;h.blend=fold*pressure/(1-h.open);
   const actual=D.visitor?.shoulders?.[j];
   h.S.set(s.x,s.y+.559,s.z).addScaledVector(right,side*.173).addScaledVector(near,-.04);
   if(D.visitor?.visible&&actual&&h.S.distanceToSquared(actual)<.049)h.S.copy(actual);
   if(ready<1&&camera)h.S.lerp(tmp.set(side*.182,-.188,.012).applyQuaternion(camera.quaternion).add(camera.position),1-ready);
   d.copy(h.position).sub(h.S);
   const len=d.length();
   if(!D.visitor?.visible&&len>.524)h.S.addScaledVector(d,Math.min(len-.524,.135)/len);
   h.bend.copy(right).multiplyScalar(side*.831).addScaledVector(near,-.515+(active?.424*swing:0));h.bend.y=-.756-(active?.18*swing:0);
   if(swing>0){
     ctx.tip.value.set(h.tip.x,h.tip.y,h.tip.z,swing);
     ctx.wrist.value.copy(h.position);
   }
  }
  return hands;
 }
 return set;
}

export function attachLibrarySeats(parts,buildBook){
 const {T,seating}=parts;
 if(!seating)return;
 let cache;
 function prepare(index,parent,issue){
   if(!cache){
    const ctx={...parts,data:{},...readingLight(T)};
    ctx.knob.value=0;ctx.hasVolume.value=1;
    const carriage=new T.Group(),emitter=new T.Vector3();
    carriage.name=parts.name+' · 手中阅读';
    const volume=buildBook(ctx,{carriage,emitter},index,issue),shadow=contactPatch(T,ctx);
    carriage.add(shadow);
    const poseHands=handFrames(T,ctx,volume);
    cache={ctx,carriage,volume,shadow,poseHands};
   }
   parent.add(cache.carriage);
   cache.carriage.visible=true;
   cache.volume.reset(index,issue);
   return cache;
 }
 function readHere(p,item,camera,tell){
  const s=p.seat,index=item.reading.index,mesh=item.mesh;
  const {ctx,volume,shadow,carriage,poseHands}=prepare(index,mesh.parent,item.issue);
  const {root}=volume,oldZoom=p.zoom;
  const title=mesh.name;
  const old=mesh.position.clone(),oldQ=mesh.quaternion.clone();
  const origin=camera.position.clone(),face=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
  const entered=-face.y;
  const wrapAngle=r=>Math.atan2(Math.sin(r),Math.cos(r));
  const duration=.34+.16*ease((Math.abs(wrapAngle(s.a-entered))-.69)/2.1);
  const V=(...a)=>new T.Vector3(...a),q=new T.Quaternion(),euler=new T.Euler();
  const right=V(),near=V(),final=V(),now=V(),tmp=V();
  const table=roomFor(p,s),onTable=!!table&&!table.high;
  const depth=onTable?table.d:table?.high?.45:.414;
  const altitude=onTable?table.h+leaf+.00087:table?.high?Math.max(.386,table.h+.124):.34;
  const pitch=onTable?0:table?.high?.361:.395;
  const tilt=-Math.atan2(.75-altitude,depth-.092)-(onTable?.045:.037);
  let stage='sit',age=0,elapsed=0,current=0,next=0,direction=0,autoclose=false;
  p.pitch=tilt;p.zoom=onTable?1.428:1.372;
  p.pageHand=null;
  let rising=0;
  // Knees bend after moving over the cushion. On G the last part of
  // closing the cover overlaps with rising to the original standing place.
  function adjustView(eye,seatEye,dt){
   const a=elapsed+dt;
   rising=stage==='close'?ease(((age+dt)/1.04-.761)/.239):0;
   if(a<.49||a<duration||rising>0){
    const shift=(1-rising)*ease(a/.374),lower=(1-rising)*ease((a-.047)/.404);
    eye.position.lerpVectors(origin,seatEye,shift);
    eye.position.y=origin.y+(seatEye.y-origin.y)*lower;
    const turn=ease(a/duration);
    eye.rotation.set((face.x+(p.pitch-face.x)*turn)*(1-rising)-.085*rising,
     -entered-wrapAngle(p.yaw-entered)*turn,p.roll,'YXZ');
   }
  }
  shadow.visible=onTable;
  function exit(){
    p.zoom=oldZoom;p.pitch=-.085;mesh.visible=true;
    carriage.visible=false;
    ctx.tip.value.w=0;
    p.pageHands=null;
  }
  function set(to){stage=to;age=0}
  function close(){
    if(stage==='read'){direction=-1;set('close')}
    else if(stage!=='close')autoclose=true;
    return '合上'+title+'，带书起身。';
  }
  function back(){return Math.sin(p.yaw-s.a)<-.084}
  function act(){
    if(stage!=='read')return;
    direction=back()?-1:1;
    next=current+direction;
    if(next>2||next<0){next=current;return close()}
    set('turn');
    return title+' · 第 '+(next+1)+' 组，共 3 组';
  }
  function hint(){
   switch(stage){
    case 'sit':case 'open':return '打开'+title;
    case 'close':return '合书起身';
    case 'turn':return '翻至第 '+(next+1)+' 组';
    default:return (back()?(current?'上一页':'合书起身'):(current<2?'下一页':'合书起身'))+' · 看向左页可往回翻，G 起身';
   }
  }
  function move(dt){
   elapsed+=dt;age+=dt;
   const coverOut=stage==='close'?ease((age/1.04-.718)/.214):0;
   const transfer=ease((elapsed-.092)/.518)*(1-coverOut),ready=clamp((elapsed-.247)/.339)*(1-rising);
   const opening=stage==='open',closing=stage==='close',paging=stage==='turn';
   const u=stage==='sit'?age/.61:opening?age/1.14:closing?age/1.04:paging?age/1.08:1;
   const sheet=ease((u-.207)/.518);
   const flight=(opening||closing||paging)?clamp(u/.207)*clamp((1-u)/.275):0;
   const spread=stage==='sit'?0:opening?sheet:closing?1-sheet:1;
   const breath=onTable?0:Math.sin(elapsed*2.32)*.00183;
   right.set(Math.cos(s.a),0,Math.sin(s.a));near.set(-Math.sin(s.a),0,Math.cos(s.a));
   const y=onTable?s.posture.deskY+leaf+.00087:s.y+altitude;
   const letOut=onTable?0:ease(flight/.647);
   final.set(s.x,y+breath+.007*letOut,s.z).addScaledVector(near,-depth-.072*letOut);
   q.setFromEuler(euler.set(pitch-.28*letOut+breath*1.127,-s.a,0,'YXZ'));
   if(item.grasp&&transfer<1){
    const v=ease((elapsed-.248)/.153)*(1-rising);
    const heldPitch=clamp(camera.rotation.x,-1.21,.14);
    oldQ.setFromEuler(euler.set(heldPitch-(heldPitch+.185)*v,camera.rotation.y,0,'YXZ'));
    old.copy(item.grasp.position).applyQuaternion(oldQ).add(camera.position);
    oldQ.multiply(item.grasp.tilt);
   }
   root.quaternion.copy(oldQ).slerp(q,transfer);
   now.copy(final).addScaledVector(right,middle).lerp(old,1-transfer);
   now.y+=.114*4*transfer*(1-transfer);
   if(onTable&&transfer<1){
     const up=tmp.set(0,1,0).applyQuaternion(root.quaternion.clone().invert());
     const gap=.1385*Math.abs(up.z)+.1017*Math.abs(up.x)+leaf*Math.abs(up.y);
     now.y=Math.max(now.y,s.posture.deskY+gap+.117*(1-ease((ready-.5)/.49))+.00087);
   }
   root.position.copy(now).sub(tmp.set(middle,0,0).applyQuaternion(root.quaternion));
   mesh.position.copy(now);mesh.quaternion.copy(root.quaternion);mesh.visible=false;
   if(onTable){
    shadow.position.copy(final);shadow.position.y=s.posture.deskY+.00054;
    shadow.rotation.set(-Math.PI*.5,-s.a,0,'YXZ');
    shadow.material.uniforms.open.value=Math.max(0,-Math.cos(Math.PI*spread));
    shadow.material.uniforms.amount.value=ease((transfer-.957)/.043);
   }
   ctx.openAmount.value=spread;
   const tt=paging?sheet:0;
   volume.pose(spread,current,next,tt);
   const gripReady=closing?1-ease((u-.783)/.114):ready;
   const hands=poseHands(s,stage,sheet,spread,flight,direction,onTable,ready,camera,gripReady);
   p.pageHands=elapsed<.327||rising>.38?[hands[1]]:hands;
   if(u>=1){
     if(stage==='sit'){direction=-1;set('open')}
     else if(opening||paging){
       current=next;
       direction=0;set('read');
       if(autoclose)close();
     }else if(closing)return true;
   }
   return false;
  }
  move(0);
  tell('看向左右页按 E 翻阅，按 G 合书起身。');
  return {move,exit,close,act,hint,volume,onTable,depth,altitude,adjustView,get seatingIn(){return elapsed<.369||rising>.042},get stage(){return stage},get spread(){return current}};
 }
 for(const s of seating)if(!s.readHere&&eligible(s))s.readHere=readHere;
}
