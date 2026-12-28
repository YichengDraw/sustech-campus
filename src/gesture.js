import {movingLight} from './characterLight.js';
import {D,T,V,PI,TAU,signal as U,clamp,smooth,lerp,standard} from './base.js';

function armData(raw,fit=0){
 if(raw.byteOffset%4)raw=raw.slice();
 const data=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
 let off=0;
 function take(C,n){
  const a=new C(raw.buffer,raw.byteOffset+off,n);off+=n*C.BYTES_PER_ELEMENT;return a
 }
 function float(){const f=data.getFloat32(off,true);off+=4;return f}
 function point(){return V(float(),float(),float())}
 const [magic,n,ntri,nkeys]=take(Uint32Array,4);
 if(fit?(magic!==0x35465354||n!==fit):magic!==0x31475253)throw Error('手部模型错误');
 const elbow=fit?null:point(),shoulder=fit?null:point(),upper=fit?null:shoulder.clone().sub(elbow);
 const triangles=take(Uint16Array,ntri),uv=fit?null:take(Uint16Array,n*2),influence=fit?null:take(Uint8Array,2*n);
 const shapes={};
 for(let i=0;i<nkeys;i++){
  const key=String.fromCharCode(...take(Uint8Array,12)).split('\0')[0],center=point(),radius=float();
  shapes[key]={key,center,radius,p:Float32Array.from(take(Int16Array,n*3),a=>a/48000),n:Float32Array.from(take(Int8Array,n*3),a=>a/127)};
  if(n%2)off++
 }
 return {n,triangles,uv,influence,elbow,upper,shapes}
}
const q=()=>new T.Quaternion(),Y=V(0,1,0),F=V(0,0,1);
function buildArm(data,root,mat,side){
 const {n,triangles,uv,influence,elbow,upper,shapes}=data;
 const ar=new T.BufferGeometry(),vtx=new Float32Array(n*3),norm=new Float32Array(n*3);
 const positions=new T.BufferAttribute(vtx,3),normals=new T.BufferAttribute(norm,3);
 positions.setUsage(T.DynamicDrawUsage);normals.setUsage(T.DynamicDrawUsage);
 ar.setAttribute('position',positions);ar.setAttribute('normal',normals);
 ar.setAttribute('uv',new T.BufferAttribute(uv,2,true));ar.setIndex(new T.BufferAttribute(triangles,1));
 ar.boundingSphere=new T.Sphere(V(0,0,-.09),.626);
 const skin=new T.Mesh(ar,mat);
 skin.name=side>0?'右手 · 腕与前臂':'左手 · 腕与前臂';
 skin.visible=false;skin.frustumCulled=false;skin.castShadow=true;skin.receiveShadow=true;
 skin.scale.set(side,1,1);root.add(skin);
 const basis=new T.Matrix4(),up=V(),radial=V(),forward=V(),axis=V(),el=V(),shoulder=V(),pole=V(),qinv=q(),pose=q(),qr=q(),qu=q();
 const Eb=elbow.clone().normalize(),Ub=upper.clone().normalize();
 const mf=new T.Matrix4(),mu=new T.Matrix4(),work=V(),centre=V();
 const stats={side,active:false,elbow:V()};
 // A short taper where the interaction arm meets the visitor's short sleeve.
 const cuffRatio=new Float32Array(n),cuffWeight=new Float32Array(n);
 const uu=upper.lengthSq();
 for(let i=0;i<n;i++){
  const along=work.fromArray(shapes.open.p,3*i).sub(elbow).dot(upper)/uu;
  cuffRatio[i]=along;
  cuffWeight[i]=.33*smooth(.087,.154,along*Math.sqrt(uu))
 }
 const mirror=V(side,1,1),thumb=V(),normal=V(),at=V();
 function render({x,y,position,S,bend,shape='rest',next,blend=0,open=0,scale=1,grip=true,sleeve=false}){
  const primary=shapes[shape]||shapes.open,secondary=shapes[next]||primary;
  radial.copy(x).normalize();up.copy(y).normalize();
  forward.crossVectors(radial,up).normalize();
  up.crossVectors(forward,radial);
  basis.makeBasis(radial,up,forward);pose.setFromRotationMatrix(basis);
  skin.quaternion.copy(pose);qinv.copy(pose).invert();
  centre.copy(primary.center).lerp(secondary.center,blend);
  skin.position.copy(position);
  if(grip)skin.position.sub(work.copy(centre).multiply(mirror).multiplyScalar(scale).applyQuaternion(pose));
  // Solve shoulder, elbow and wrist in the hand's frame. A side-specific
  // pole keeps the forearm outside the rib cage during a tight turn.
  shoulder.copy(S).sub(skin.position).applyQuaternion(qinv).multiply(mirror);
  pole.copy(bend).applyQuaternion(qinv).multiply(mirror);
  const d=Math.max(.03,shoulder.length()),ratio=Math.max(1,d/.537),a=.278*ratio,b=.26*ratio;
  axis.copy(shoulder).normalize();pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  const ext=clamp((d*d+b*b-a*a)/(2*d),-b,b);
  el.copy(axis).multiplyScalar(ext).addScaledVector(pole,Math.sqrt(Math.max(0,b*b-ext*ext)));
  qr.setFromUnitVectors(Eb,work.copy(el).normalize());
  const upperEnd=work.copy(shoulder).sub(el);
  qu.setFromUnitVectors(Ub,upperEnd.normalize());
  mf.makeRotationFromQuaternion(qr);mu.makeRotationFromQuaternion(qu);
  const A=mf.elements,B=mu.elements,t=work.copy(elbow).applyQuaternion(qu).negate().add(el);
  const kf=b/elbow.length(),ka=a/upper.length(),ix=el.x,iy=el.y,iz=el.z;
  const tx=ix+(t.x-ix)*ka,ty=iy+(t.y-iy)*ka,tz=iz+(t.z-iz)*ka;
  const coeff1=(1-blend)*(1-open),coeff2=blend*(1-open),op=shapes.open;
  const p0=primary.p,p1=secondary.p,po=op.p,n0=primary.n,n1=secondary.n,no=op.n;
  for(let i=0,j=0;i<n;i++,j+=3){
   let upper=+influence[i*2]/255,lower=+influence[i*2+1]/255,hand=1-lower-upper;
   let u=p0[j]*coeff1+p1[j]*coeff2+po[j]*open;
   let v=p0[j+1]*coeff1+p1[j+1]*coeff2+po[j+1]*open;
   let w=p0[j+2]*coeff1+p1[j+2]*coeff2+po[j+2]*open;
   let nu=n0[j]*coeff1+n1[j]*coeff2+no[j]*open,nv=n0[j+1]*coeff1+n1[j+1]*coeff2+no[j+1]*open,nw=n0[j+2]*coeff1+n1[j+2]*coeff2+no[j+2]*open;
   if(upper+lower<.001){
    vtx[j]=u*scale;vtx[j+1]=v*scale;vtx[j+2]=w*scale;
    norm[j]=nu;norm[j+1]=nv;norm[j+2]=nw;continue
   }
   const ka1=ka*upper,kf1=kf*lower,h=scale*hand;
   vtx[j]=h*u+(A[0]*u+A[4]*v+A[8]*w)*kf1+(B[0]*u+B[4]*v+B[8]*w)*ka1+upper*tx;
   vtx[j+1]=h*v+(A[1]*u+A[5]*v+A[9]*w)*kf1+(B[1]*u+B[5]*v+B[9]*w)*ka1+upper*ty;
   vtx[j+2]=h*w+(A[2]*u+A[6]*v+A[10]*w)*kf1+(B[2]*u+B[6]*v+B[10]*w)*ka1+upper*tz;
   if(sleeve&&cuffWeight[i]>.00001){
     const w=cuffWeight[i],d=cuffRatio[i];
     vtx[j]+=w*(ix+(shoulder.x-ix)*d-vtx[j]);
     vtx[j+1]+=w*(iy+(shoulder.y-iy)*d-vtx[j+1]);
     vtx[j+2]+=w*(iz+(shoulder.z-iz)*d-vtx[j+2]);
   }
   for(let l=0;l<3;l++)norm[j+l]=hand*(l===0?nu:l===1?nv:nw)+lower*(A[l]*nu+A[l+4]*nv+A[l+8]*nw)+upper*(B[l]*nu+B[l+4]*nv+B[l+8]*nw)
  }
  positions.needsUpdate=normals.needsUpdate=true;
  skin.visible=true;
  stats.distance=d;stats.shape=shape;stats.next=next;stats.blend=blend;stats.active=true;stats.extension=ratio;
  stats.wrist=skin.position;stats.target=position;
  stats.elbow.copy(el).multiply(mirror).applyQuaternion(pose).add(skin.position);
  return skin
 }
 return {render,side,skin,stats,hide(){skin.visible=stats.active=false}}
}
const curve=(kind,r)=>{
 let options=kind==='ball'?[['ping',.02],['tennis',.034],['soft',.061],['water',.083],['volley',.102],['basket',.1195],['foam',.151],['fit',.300]]:kind==='handle'?[['grip',.019],['glass',.032],['cup',.041],['mug',.053],['can',.064]]:[['leaf',.0012],['book',.009],['folder',.017]];
 let i=0;while(i+2<options.length&&options[i+1][1]<r)i++;
 const [shape,min]=options[i],[next,max]=options[i+1],blend=clamp((r-min)/(max-min),0,1);
 return {shape,next,blend,scale:clamp(r/(lerp(min,max,blend)||1),.936,1.086)}
};

export function gripFor(o){
 const [w=0,h=0,d=0]=o.size||[],c=o.cylinder;
 if(o.displacer&&o.mesh?.name==='橡胶哑铃'){
  // The shaft runs along its local Z axis. Keep the palm at its centre and
  // the end plates below the sight line, with a pronated right-hand grip.
  return {kind:'weight',two:false,position:V(.182,-.209,-.493),tilt:new T.Quaternion().setFromEuler(new T.Euler(.073,-1.331,-.101,'YXZ'))}
 }
 if(o.meal)return {kind:'tray',two:true,position:V(0,-.352,-.42),tilt:q()};
 const kind=c&&c[1]<.067?'handle':!c&&!w?'ball':o.sport==='kickboard'?'board':w>.35&&h<=.121||/餐盘|小炒饭/.test(o.name)?'tray':h<.063&&!c?'sheet':'corner';
 const two=kind==='ball'?o.radius>.078:kind==='handle'?false:kind==='sheet'?w>.236:kind==='corner'?w>.126||h>.192:true;
 const position=kind==='ball'?V(two?0:.202,-.166-(two?.189*o.radius:.01),-Math.max(two?.469:.413,(o.radius||.11)*1.99)):
  kind==='handle'?V(.181,-.178,-.461):
  kind==='sheet'?V(two?0:.092,two?-.117:-.129,-.482):
  V(two?0:.17,-.175+Math.min(.113,Math.max(0,h-.116)*.45),-Math.min(.658,.466+d*.47));
 const rotation=kind==='handle'?new T.Euler(.056,o.name==='瓷杯'?-2.834:-.14,.025):
  kind==='sheet'?new T.Euler(1.033,two?0:-.068,two?.014:.052):
  new T.Euler(kind==='tray'?.085:.119,0,.005);
 return {two,kind,position,tilt:new T.Quaternion().setFromEuler(rotation)};
}
export function hands(scene,camera,p){
 if(!D.data['gesture.bin'])return;
 const data=armData(D.data['gesture.bin']);
 delete D.data['gesture.bin'];
 const extra=D.data['life-tableware.bin'];
 if(extra){
   Object.assign(data.shapes,armData(extra,data.n).shapes);
   delete D.data['life-tableware.bin'];
 }
 const skin=standard('皮肤 · 双手',0xffeadf,.52,.012,{map:D.tex.gesture,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.026,.026),side:T.FrontSide});
 const moving=V();
 movingLight(skin,()=>{
   // A resting book sits inside the trilinear filter footprint of the
   // desktop. Interpolate incident light in the air above the knuckles,
   // one vertical probe interval toward the ceiling when the book lies flat.
   if(p.pageHands?.length){
     const ps=p.pageHands
     moving.copy(ps[0].position)
     if(ps.length>1)moving.lerp(ps[1].position,.5)
     moving.y+=p.reading?.onTable?.288:.113
     return moving
   }
   if(p.seat?.posture?.deskY>0){
     moving.copy(camera.position).addScaledVector(p.lookDirection(),.317)
     moving.y=p.seat.posture.deskY+.31
     return moving
   }
   return p.held?.mesh?.position||p.autoCard?.mesh?.getWorldPosition(moving)||moving.copy(camera.position).addScaledVector(p.lookDirection(),.42).addScaledVector(Y,-.16)
 });
 D.installLight?.(skin);
 const actors=[-1,1].map(s=>buildArm(data,scene,skin,s));
 D.carried=scene;
 const status=D.handView={arms:actors.map(a=>a.stats),enabled:true};
 // After the body has settled, use the same high-resolution hands as for
 // picking up books, with the shoulder fixed to the skinned sleeve.
 // Orient the palm in the desk frame and relax the fingers against its top.
 const hx=V(),hy=V(),wrist=V(),joint=V(),hint=V()
 status.restOn=function(a,rig,frame,t){
   const table=a.desk>0
   if(!status.enabled)return
   for(let arm of actors){
    if(arm.stats.active)continue
    const dir=arm.side,outer=dir>0,base=outer?8:5
    const flex=.5+.5*Math.cos(.528*t+dir*1.36),breathe=Math.sin(t*2.29)
    const reach=table?clamp(a.palmReach-.052,.239,.398):outer?.221:.201
    const height=table?a.desk+.0414:outer?.209:.224
    const offset=table?(outer?.157:.137):outer?.127:.131
    // +z is the book-facing direction in the local sitting frame.
    hx.set(.976,dir*(table?.039:.077),dir*(table?(outer?.276:.168):.113)).transformDirection(frame)
    hy.set(-dir*.039,1,table?.041:.139).transformDirection(frame)
    wrist.set(-dir*(offset+.006*flex),height+(table?0:.006*breathe),reach+(outer?.007:-.002)).applyMatrix4(frame)
    joint.copy(rig[base].p).applyMatrix4(frame)
    hint.set(-dir*.91,table?-.615:-.85,-.62).transformDirection(frame)
    arm.render({x:hx,y:hy,position:wrist,S:joint,bend:hint,shape:'open',next:'rest',blend:table?.299+.018*flex:.473+.066*flex,grip:false})
   }
 }
 let lastMode='',held=null,holdTime=0;
 function update(dt,t){
  for(let arm of actors)arm.hide();
  if(!status.enabled||p.fly||p.ride||p.bus)return;
  if(p.pageHands?.length){
    for(const h of p.pageHands){
     h.sleeve=true;const a=actors[h.side===-1?0:1],m=a.render(h)
     h.fitArm?.(m,h.S,a.side)
    }
    lastMode='pageHands';return
  }
  if(p.seat)return;
  if(p.bike){
   const b=p.bike.steering;if(!b)return;
   b.updateWorldMatrix(true,false);
   for(let a of actors){
    const s=a.side;
    const at=V(s*.239,1.126-.742,-.4585+.43).applyMatrix4(b.matrixWorld);
    const x=V(-.104,0,-s*.045).transformDirection(b.matrixWorld);
    const y=V(0,.968,.264).transformDirection(b.matrixWorld);
    let S=V(s*.182,-.173,.179).applyAxisAngle(Y,-p.bike.bearing).add(camera.position);
    const bend=V(s*.44,-.96,.354).applyAxisAngle(Y,-p.bike.bearing);
    a.render({x,y,position:at,S,bend,shape:'grip'})
   }
   lastMode='bike';return
  }
  const orient=camera.quaternion,eye=camera.position,cam=v=>v.applyQuaternion(orient),point=v=>cam(v).add(eye);
  if(p.game?.hand){actors[1].render(p.game.hand);if(p.game.handLeft)actors[0].render(p.game.handLeft);lastMode='hand';return}
  if(p.pageHand&&!p.held&&!p.autoCard?.mesh?.visible){
   const h=p.pageHand,a=actors[h.side===-1?0:1],m=a.render(h);
   h.fitArm?.(m,h.S,a.side);lastMode='page';return
  }
  if(p.held||p.autoCard?.mesh?.visible){
   const o=p.held||p.autoCard,b=o.handGuide||o.mesh,card=!p.held,at=card?b.getWorldPosition(V()):b.position;
   if(!card)b.visible=true;
   const blink=held!==o||lastMode!=='held';
   if(blink)holdTime=0;
   held=o;lastMode='held';holdTime+=dt;
   const open=.224*(1-smooth(.014,.134,holdTime));
   let {kind,two}=o.grasp;
   const ball=kind==='ball';
   for(let a of actors){
    let s=a.side;
    if(!two&&s<0)continue;
    const S=point(V(s*.181,-.185,-.018)),bend=cam(V(s*.659,-.842,.42));
    if(kind==='weight'){
      const x=V(0,0,1).applyQuaternion(b.quaternion),y=cam(V(.213,.909,.388));
      a.render({x,y,position:at.clone(),S,bend,...curve('handle',.016),open});
      continue
    }
    if(ball||kind==='handle'){
     const type=ball?'ball':'handle',r=ball?o.radius:o.cylinder[1];
     let y,x;
     if(ball){
      y=cam(V(.843*s,-.477,.235).normalize());x=cam(V(.404,.831*s,.206*s).normalize());
     }else{
      x=V(0,1,0).applyQuaternion(b.quaternion);
      y=cam(V(.985,-.04,.178))
     }
     const contact=at.clone();
     if(!ball)contact.addScaledVector(x,-Math.min(.013,o.cylinder[0]*.096));
     a.render({x,y,position:contact,S,bend,...curve(type,r),open})
    }else{
     const sz=o.size||[2*o.cylinder[1],o.cylinder[0],2*o.cylinder[1]];
     let x,y,A,shape={},grip=true;
     y=V(0,-1,0);x=V(0,0,-s);
     if(o.meal&&data.shapes.rim){
      x.set(.54802394,0,-s*.83646265);
      A=V(s*.185,-.0398,.059);
      shape={shape:'rim'};
      S.set(s*.181,-.168,.012).applyAxisAngle(Y,-p.yaw).add(camera.position);
      bend.set(s*.902,-.813,.374).applyAxisAngle(Y,-p.yaw)
     }else if(kind==='sheet'||kind==='board'){
      if(o.handGuide?.shoulder)S.add(o.handGuide.shoulder);
      A=V(s*(sz[0]*.5-.023),0,Math.min(sz[2]*.197,.061));shape=curve('sheet',sz[1]*.5);
     }else{
      const z=Math.min(.096,Math.max(0,sz[2]*.5-.067));
      A=V(s*(sz[0]*.5),-sz[1]*.5,z);
      shape={shape:'corner'}
     }
     const graspRotation=card?b.getWorldQuaternion(new T.Quaternion()):b.quaternion;
     x.applyQuaternion(graspRotation);y.applyQuaternion(graspRotation);A.applyQuaternion(graspRotation).add(at);
     const palm=a.render({x,y,position:A,S,bend,open,...shape,grip});
     o.handGuide?.fitArm?.(palm,S,a.side)
    }
   }
   return
  }
  if(p.releasing&&p.releasing.elapsed<.326&&!p.swim){
   const {elapsed,throwing,two}=p.releasing;
   let travel=smooth(.0,.326,elapsed),push=throwing?Math.sin(Math.PI*smooth(.0,.282,elapsed)):.0;
   for(let a of actors){
    const s=a.side;if(!two&&s<0)continue;
    const n=V(.783*s,-.519,.21).normalize(),x=V(.521,.861*s,.134*s).normalize();
    const S=point(V(s*.181,-.185,-.018)),bend=cam(V(s*.66,-.73,.38));
    const local=V(s*(.18+travel*.115-push*.07),-.202+.175*push-.281*travel,-.365-.167*push+.343*travel);
    let k=p.releasing.wrists[s===1?1:0];
    const wrist=point(local);
    if(k)wrist.lerp(k,1-smooth(0,.142,elapsed));
    a.render({x:cam(x),y:cam(n),position:wrist,S,bend,shape:'open',next:'rest',blend:travel*.637,grip:false})
   }
   lastMode='free';held=null;return
  }
  held=null;
  if(p.swim&&!p.shore){
   const {draw:stroke,width,drop,reach}=p.stroke;
   const swim=V();
   for(let a of actors){
    let s=a.side;
    swim.set(s*width,-drop,-reach).applyAxisAngle(Y,-p.yaw);
    const S=V(s*.178,-.196,.061).applyAxisAngle(Y,-p.yaw).add(eye);
    const x=V(-.98,.155*s,s*stroke*.585).applyAxisAngle(Y,-p.yaw);
    const n=V(s*.145,1.,-.39*stroke).applyAxisAngle(Y,-p.yaw);
    const bend=V(s*.677,-.55,.54).applyAxisAngle(Y,-p.yaw);
    a.render({x,y:n,position:swim.clone().add(eye),S,bend,shape:'open',next:'rest',blend:.214+.344*stroke,grip:false})
   }
   lastMode='swim';return
  }
  lastMode=''
 }
 D.updates.push(update)
}

