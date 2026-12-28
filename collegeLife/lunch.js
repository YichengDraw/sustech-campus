// Generated from collegeLife/src by notes/shareLunch.py.
import {D as diningWorld} from '../src/base.js';
import {diner} from './guests.js';
import {servingSamples,followMeal} from './garnish.js';
export function lunchService({THREE:T,toys,loose,material,shadowMap}){
  const yaw0=0,world=x=>x,animations=[],protos=new Map(),E=new T.Euler(),P=new T.Vector3(),S=new T.Vector3(),data={};
  const PI=Math.PI,TAU=2*PI,path2=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
  const mat={meal:material?.clone()||new T.MeshStandardMaterial({color:0xffffff,metalness:.054,roughness:.412})};
  mat.meal.color.set(0xffffff);mat.meal.vertexColors=true;
  let seed = 695571955; // deterministic layout, independent from campus weather
  const random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) >>> 0) / 4294967296;
  const rand = (a = 0, b = 1) => a + (b - a) * random();
  const pick = a => a[(a.length * random()) | 0];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const colorCache = new Map();
  function color(c) {
    if (c?.isColor) return c;
    if (!colorCache.has(c)) colorCache.set(c, new T.Color(c));
    return colorCache.get(c);
  }
  function tint(c, k) { return color(c).clone().multiplyScalar(k); }
  function protoGeo(proto) {
    if(protos.has(proto))return protos.get(proto);
    let geo;
    if(proto==='box')geo=new T.BoxGeometry(1,1,1);
    else if(proto.startsWith('cyl'))geo=new T.CylinderGeometry(1,1,1,Number(proto.slice(3)));
    else if(proto==='ball')geo=new T.SphereGeometry(1,10,6);
    else if(proto==='seat')geo=seatGeo(false);
    else if(proto==='back')geo=seatGeo(true);
    else throw Error('Unknown LIFE geometry '+proto);
    if(!geo.attributes.color)geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
    protos.set(proto,geo);return geo;
  }
  // Two rods and two palms, all in the coordinate system of the serving tray.
  // Contact shadows soften as a hand or a chopstick moves up towards the eye.
  const mealContact=new Float32Array(4*8);
  mealContact[3]=-8;
  function contactLighting(shader){
    shader.uniforms.mealContact={value:mealContact};
    shader.fragmentShader=`
      uniform vec4 mealContact[8];
      float occludedBy(vec3 a,vec3 b,vec3 p,float radius){
        vec2 tilt=vec2(.133,.074);
        vec2 delta=b.xz-a.xz+(b.y-a.y)*tilt;
        vec2 rel=p.xz-a.xz-(a.y-p.y)*tilt;
        float along=clamp(dot(rel,delta)/max(dot(delta,delta),.000002),0.,1.);
        vec2 diff=rel-delta*along;
        float h=mix(a.y,b.y,along)-p.y;
        float w=radius+max(h-radius,.0)*.314;
        float intensity=radius/w*smoothstep(-.7*radius,0.,h);
        return intensity*exp2(-1.32*dot(diff,diff)/(w*w));
      }
      float tableLight(vec4 item,vec3 here){
        if(item.x==9.||abs(item.w-mealContact[0].w)>.2)return 1.;
        float stick0=occludedBy(mealContact[0].xyz,mealContact[1].xyz,here,.0043);
        float stick1=occludedBy(mealContact[2].xyz,mealContact[3].xyz,here,.0043);
        float palmL=occludedBy(mealContact[4].xyz,mealContact[5].xyz,here,.049);
        float palmR=occludedBy(mealContact[6].xyz,mealContact[7].xyz,here,.049);
        return (1.-.449*stick0)*(1.-.449*stick1)*(1.-.46*palmL)*(1.-.46*palmR);
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight*=tableLight(ingredient,pastry);
      #include <opaque_fragment>
    `);
  }
  function contacts(g,all,menu){
    const tray=all[0],patch=[];
    const slot=g.userData.sauceSlot;
    const {culinary:flavour,color:rgb,position:P}=g.attributes;
    // Remove the precomputed occlusion only under the resting sticks. The
    // edge, plate, bowl, rice, garnishes and sauces retain their own bake.
    if(!menu.light)for(let i=tray.offset;i<tray.offset+tray.count;i++){
      const x=P.getX(i)-.0173,y=P.getY(i),z=P.getZ(i)-.1172;
      if(y<-.038||Math.abs(x)>.152||Math.abs(z)>.026)continue;
      const old=flavour.getZ(i);
      if(old>=.974)continue;
      const lift=clamp((.026-Math.abs(z))/.012)*clamp((.148-Math.abs(x))/.021);
      patch.push([i,rgb.getX(i),rgb.getY(i),rgb.getZ(i),old,lerp(old,Math.max(old,.924),lift)]);
    }
    function toggle(open){
      menu.light?.(menu.shadowLayers-1,open);
      for(const [i,r,g,b,prev,next]of patch){
        const key=open?next:prev,ratio=key/prev;
        flavour.setZ(i,key);
        rgb.setXYZ(i,r*ratio,g*ratio*(.975+.025*key)/(.975+.025*prev),b*ratio*(.949+.051*key)/(.949+.051*prev));
      }
      if(patch.length)for(const attr of [rgb,flavour]){
        attr.clearUpdateRanges();attr.addUpdateRange(tray.offset*attr.itemSize,tray.count*attr.itemSize);attr.needsUpdate=true;
      }
      if(!open&&mealContact[3]===slot)mealContact[3]=-8;
    }
    const point=V(),dir=V(),inverse=new T.Quaternion();
    const record=(i,v)=>v.toArray(mealContact,4*i);
    function cast(item,hands){
      const m=item.mesh;
      inverse.copy(m.quaternion).invert();
      mealContact[3]=slot;
      for(let j=0;j<2;j++){
        const rod=item.meal.sticks[j];
        point.copy(rod.userData.center).applyQuaternion(rod.quaternion).add(rod.position);
        dir.set(.1085,0,0).applyQuaternion(rod.quaternion);
        record(j*2,point.sub(dir));record(j*2+1,point.addScaledVector(dir,2));
        const palm=hands[j];
        dir.crossVectors(palm.x,palm.y).applyQuaternion(inverse);
        point.copy(palm.position).sub(m.position).applyQuaternion(inverse);
        record(4+j*2,point.addScaledVector(dir,.016));record(5+j*2,point.addScaledVector(dir,.105));
      }
    }
    return {toggle,cast};
  }
  // A return tray can have come from any nearby cafeteria. Coordinates
  // are at the supporting surface, not the floor below the counter.
  const dropStations=diningWorld.trayReturns??=[];
  function collect(pos,yaw){
    const pad={pos,yaw,c:Math.cos(yaw),s:Math.sin(yaw)};
    dropStations.push(pad);return pad;
  }
  function quickReturn(o,station){
    // A disabled rigid body can leave its last shape in Rapier's query
    // pipeline until the next sweep. Park the unused body clear of the
    // rack and explicitly re-enable its shape immediately before service.
    let installed=false;
    const zero={x:0,y:0,z:0};
    function ensureRecovery(){
      if(installed||!o.body||!o.col||!o.reset)return;
      const reset=o.reset;
      installed=true;
      o.reset=()=>{
        const active=o.enabled!==false;
        if(active)o.col.setEnabled(true);
        reset();
        if(active)return;
        o.col.setEnabled(false);
        o.body.setTranslation({x:o.pos[0],y:o.pos[1]-6.1,z:o.pos[2]},false);
        o.body.setLinvel(zero,false);o.body.setAngvel(zero,false);
      };
      if(o.enabled===false)o.reset();
    }
    const here=V();
    function padAt(eye,dir){
      let best=null,score=.917;
      for(const pad of dropStations){
        const [x,y,z]=pad.pos;
        if(Math.abs(x-eye.x)>1.38||Math.abs(z-eye.z)>1.38||y>eye.y-.286||y<eye.y-1.136)continue;
        const dx=eye.x-x,dz=eye.z-z;
        const side=dx*pad.c-dz*pad.s,out=dx*pad.s+dz*pad.c;
        if(out<.18||out>1.238||Math.abs(side)>.64)continue;
        here.set(x,y+.053,z).sub(eye);
        const f=here.normalize().dot(dir);
        if(f>score){score=f;best=pad}
      }
      return best;
    }
    o.supportTarget=(eye,dir)=>padAt(eye,dir)?.pos;
    let recent=null,timeout=0,dwell=0,feedback=null;
    o.reshelve=(p,eye,dir,tell)=>{
      const pad=padAt(eye,dir);if(!pad)return;
      const [x,y,z]=pad.pos,d=Math.hypot(x-eye.x,z-eye.z);
      if(!tell)return d>.926?'走近餐具回收台':'归还餐盘';
      if(d>.926||p.speed>.79||p.pitch>-.191){
        tell('走近回收台，停稳后对准台面放下。');return true;
      }
      feedback=tell;recent=pad;timeout=2.77;dwell=0;
      return false;
    };
    animations.push(dt=>{
      if(!installed)ensureRecovery();
      if(!recent)return;
      if((timeout-=dt)<0||o.enabled===false){recent=null;return}
      const b=o.body;
      if(!b?.isEnabled()){dwell=0;return}
      const [x,y,z]=recent.pos,w=o.mesh.position,dx=w.x-x,dz=w.z-z;
      const lateral=dx*recent.c-dz*recent.s,out=dx*recent.s+dz*recent.c;
      if(Math.abs(lateral)>.242||Math.abs(out)>.136||Math.abs(w.y-y-.0525)>.023){dwell=0;return}
      const v=b.linvel();
      if(v.x*v.x+v.y*v.y+v.z*v.z>.012){dwell=0;return}
      if((dwell+=dt)<.87)return;
      recent=null;station.resetTake();feedback?.('餐盘已回收，窗口可以重新取餐。');
    });
    return station;
  }
  // The top of the table is shared by two pairs of diners. Check the full
  // tray and shift towards the aisle when a cup or a tissue box is in the way.
  function roomForMeal(p,s,o){
    if(!s?.dining||!o?.meal||s.occupied)return null;
    const u=Math.sin(s.a),v=Math.cos(s.a),h=s.posture?.deskY??s.y+.2885;
    const depth=s.dining;
    function gap(x,z){
      if(!p.world?.floor)return 0;
      const hit=p.world.floor(x,h+.283,z,.342);
      if(!hit)return -1;
      return hit.p.y-h;
    }
    for(const side of [0,-.059,.059,-.101,.101]){
      const x=s.x+v*side+u*depth,z=s.z+u*side-v*depth;
      let busy=false;
      for(const a of diningWorld.toys||toys){
        if(a===o||a.enabled===false||!a.mesh?.visible)continue;
        const pt=a.mesh.position,dx=pt.x-x,dz=pt.z-z;
        if(pt.y<h-.027||pt.y>h+.249||Math.abs(dx)+Math.abs(dz)>1.048)continue;
        const m=a.size||[],rx=dx*v+dz*u,rz=-dx*u+dz*v;
        const r=a.cylinder?.[1]??(m[0]?Math.max(m[0],m[2])*.5:a.radius||.111);
        if(Math.abs(rx)<r+.211&&Math.abs(rz)<(a.meal?.152:r)+.152){busy=true;break}
      }
      if(busy)continue;
      let top=h,count=0;
      for(const a of [-.199,0,.199])for(const b of [-.138,0,.138]){
        const dy=gap(x+v*a+u*b,z+u*a-v*b);
        if(dy<-.025||dy>.019){busy=true;continue}
        top=Math.max(top,h+dy);count++;
      }
      if(busy||count<8)continue;
      return {pos:V(x,top+.0534,z),side,depth,top};
    }
  }
  function haveLunch(p,item,camera,tell,place){
    const s=p.seat,m=item.mesh,meal=item.meal;
    const near=V(-Math.sin(s.a),0,Math.cos(s.a)),right=V(Math.cos(s.a),0,Math.sin(s.a));
    const Y=V(0,1,0),X=V(1,0,0),Z=V(0,0,1);
    const Q=()=>new T.Quaternion();
    const qSeat=Q().setFromAxisAngle(Y,-s.a);
    const ease=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
    const delta=a=>Math.atan2(Math.sin(a),Math.cos(a));
    const interval=(t,start,end)=>ease((t-start)/(end-start));
    const origin=camera.position.clone(),face=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
    const oldZoom=p.zoom,startPos=m.position.clone(),startQ=m.quaternion.clone();
    const chair=place.pos,tilt=-1.019;
    const exitPitch=-.265,exitEye=V(p.feet.x,p.feet.y+p.eye,p.feet.z);
    const leaveQ=Q(),leavePos=V();
    const plateOf=point=>point.clone().applyQuaternion(m.quaternion).add(m.position);
    const localOf=point=>point.clone().sub(m.position).applyQuaternion(Q().copy(m.quaternion).invert());
    const yawPose=(x,y,z)=>Q().setFromEuler(new T.Euler(x,y,z,'YZX'));
    const idleAngle=yawPose(-.345,-1.043,.415),restAngle=yawPose(-.278,-.739,.349);
    const arc=(a,b,s,up=0)=>{let pt=a.clone().lerp(b,s);pt.y+=4*up*s*(1-s);return pt};
    const dotCenter=V(.0173,-.0317,.1172);
    const cradle=V(0,.087,.114),ready=V(.132,.134,.075);
    const fingers=servingGrip.pose;
    let age=0,elapsed=0,stage='arrive',current,chosen=null,closing=false;
    let rising=0;
    const moving=()=>stage==='arrive'||stage==='leave';
    const settle=()=>stage==='arrive'?age:stage==='leave'?Math.max(0,2.26-age):2.26;
    p.yaw=s.a-.063;p.pitch=tilt;p.zoom=1.186;
    meal.arrange(true);
    function adjustView(eye,v,dt){
      const a=elapsed+dt;
      rising=stage==='leave'?interval(age+dt,1.741,2.26):0;
      if(a<.59||rising>0){
        const shift=(1-rising)*ease(a/.507),lower=(1-rising)*ease((a-.077)/.478);
        const from=rising?exitEye:origin;
        eye.position.lerpVectors(from,v,shift);
        eye.position.y=from.y+(v.y-from.y)*lower;
        const turn=ease(a/.55);
        eye.rotation.set(lerp(lerp(face.x,p.pitch,turn),exitPitch,rising),face.y-delta(p.yaw+face.y)*turn,p.roll,'YXZ');
      }
    }
    function exit(){
      p.zoom=oldZoom;p.pitch=exitPitch;p.pageHands=null;
      meal.arrange(false);if(item.shadow)item.shadow.visible=false;
    }
    function set(a){stage=a;age=0}
    function close(){
      closing=true;if(stage==='ready')set('leave');
      return '放下筷子，端起餐盘。';
    }
    function nearest(){
      if(!meal.left)return null;
      const pos=localOf(camera.position),dir=p.lookDirection().clone().applyQuaternion(Q().copy(m.quaternion).invert());
      const direct=meal.hit(pos,dir);if(direct)return direct;
      const d=dir.y<-.071?(pos.y-.016)/-dir.y:0;
      const x=pos.x+d*dir.x,z=pos.z+d*dir.z;
      let target=null,best=Infinity;
      for(const k of meal.portions){
        if(k.eaten)continue;
        const score=(x-k.x)**2+(z-k.z)**2-.012*k.high;
        if(score<best){target=k;best=score}
      }
      return target;
    }
    function act(){
      if(stage!=='ready')return;
      const k=nearest();if(!k)return close();
      current=k;set('bite');
      return '夹起'+k.label;
    }
    function hint(){
      if(stage==='arrive')return '入座 · 拿起筷子';
      if(stage==='leave'||closing)return '收筷起身';
      if(stage==='bite')return '品尝'+meal.name;
      chosen=nearest();
      return chosen?'夹起'+chosen.label+' · 看向盘里选菜，G 起身':'用餐完毕 · 端盘起身';
    }
    function reach(side,pos,q,shape,next,blend){
      const wrist=plateOf(pos),joint=V(s.x,s.y+.575,s.z).addScaledVector(right,side*.18).addScaledVector(near,-.052);
      const shoulder=diningWorld.visitor?.shoulders?.[side===1?1:0];
      if(diningWorld.visitor?.visible&&shoulder&&shoulder.distanceToSquared(joint)<.0625)joint.copy(shoulder);
      if(moving()&&settle()<.65){
        const from=V(.181*side,-.168,.012).applyQuaternion(m.quaternion).add(camera.position);
        joint.lerp(from,1-interval(settle(),.28,.646));
      }
      const prep=side>0?(stage==='bite'?1-interval(age,.806,1.227)+interval(age,1.484,1.927):interval(settle(),1.207,1.647)):0;
      const bend=V((.83+.247*prep)*side,-.824+.416*prep,.497-.243*prep).applyQuaternion(qSeat);
      const rot=Q().multiplyQuaternions(m.quaternion,q);
      return {side,x:X.clone().applyQuaternion(rot),y:Y.clone().applyQuaternion(rot),position:wrist,S:joint,bend,
        shape,next,blend,grip:false};
    }
    function rail(side,t){
      const tx=interval(t,.351,.554),lean=interval(t,.543,.715);
      const a=side<0?servingGrip.pinch0:fingers[0],b=side<0?'pinch0':'sticks0';
      const base=V(side*(.27032+.112*tx),-.072225,.1149);
      const q=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(V(.54802394,0,-side*.83646265),V(0,-1,0),V(-side*.83646265,0,-.54802394)));
      const dest=V(...a.p).add(dotCenter);
      const k=interval(t,.704,1.114);
      const pos=arc(base,dest,k,.145);
      pos.y+=.098*lean*(1-k);
      const turn=interval(t,.657,1.06);
      q.slerp(Q().fromArray(a.q),turn);
      let c=interval(t,.491,.689);
      return t<.704?reach(side,pos,q,'rim','open',c):reach(side,pos,q,'open',b,interval(t,.796,1.113));
    }
    function setPair(center,q,width,tail){
      const pitch=Math.asin((tail-width)/.434);
      for(let j=0;j<2;j++){
        const rod=meal.sticks[j],s=j===0?-1:1;
        rod.quaternion.copy(q).multiply(Q().setFromAxisAngle(Y,-s*pitch));
        rod.position.set(0,0,s*(width+tail)*.25).applyQuaternion(q).add(center);
        rod.position.sub(rod.userData.center.clone().applyQuaternion(rod.quaternion));
      }
    }
    const leftRest=V(-.248,-.0095,.127);
    const leftAngle=Q().setFromAxisAngle(Y,PI);
    function exchange(t){
      const lift=interval(t,1.112,1.521),rotate=interval(t,1.254,1.565),open=interval(t,1.331,1.596);
      const switchOver=interval(t,1.802,2.26);
      const center=arc(arc(dotCenter,cradle,lift,.014),ready,switchOver,.032);
      const rot=Q().slerp(restAngle,rotate).slerp(idleAngle,switchOver);
      const a=fingers[0],b=fingers[1];
      setPair(center,rot,lerp(a.width,b.width,open),lerp(a.tail,b.tail,open));
      if(t<1.112)return [rail(-1,t),rail(1,t)];
      const present=(key,to,blend)=>V(...key.p).lerp(V(...to.p),blend).applyQuaternion(rot).add(center);
      const l=servingGrip.pinch0,l2=servingGrip.pinch1;
      const withdraw=interval(t,1.793,2.257);
      const Lq=rot.clone().multiply(Q().fromArray(l.q)).slerp(leftAngle,withdraw);
      const leftPos=arc(present(l,l2,open),leftRest,withdraw,.115);
      leftPos.x-=.06*Math.sin(Math.PI*withdraw);
      let left=t<1.802?reach(-1,leftPos,Lq,'pinch0','pinch1',open):
        reach(-1,leftPos,Lq,'pinch1','edge',withdraw);
      const depart=interval(t,1.111,1.36),turn=interval(t,1.287,1.538),thread=interval(t,1.542,1.778);
      const slip=1-Math.min(1,thread/.75),f=clamp((1-thread)*4);
      const out=V(.168*slip,.005239*slip,0).applyQuaternion(rot);
      const Rq=Q().fromArray(a.q).slerp(Q().fromArray(b.q),turn).premultiply(rot);
      const target=present(b,b,1).add(out);
      const Rpos=arc(present(a,a,0),target,turn,.047);
      Rpos.x+=.127*depart*(1-turn);
      Rpos.y+=.035*depart*(1-turn);
      let hand;
      if(t<1.287)hand=reach(1,Rpos,Rq,a.key,'open',depart);
      else if(t<1.542)hand=reach(1,Rpos,Rq,'open','thread',turn);
      else if(f>.357)hand=reach(1,Rpos,Rq,'midTwist','thread',(f-.357)/.643);
      else hand=reach(1,Rpos,Rq,b.key,'midTwist',f/.357);
      return [left,hand];
    }

    function eat(){
      const t=age;
      const down=interval(t,0,.551),dip=interval(t,.551,.721);
      const raise=interval(t,.737,1.321),recover=interval(t,1.456,1.996);
      const width=Math.min(current.gap+.011,.04318);
      const size=lerp(lerp(lerp(.0057,width,interval(t,.017,.406)),current.gap,dip),.0057,interval(t,1.334,1.734));
      let k=1;while(k<4&&size>fingers[k+1].width)k++;
      const a=fingers[k],b=fingers[k+1],f=clamp((size-a.width)/(b.width-a.width));
      const tail=lerp(a.tail,b.tail,f);
      const qTaste=yawPose(-.294,-.918,.536),toward=yawPose(-.551,-.401,.283);
      const twist=idleAngle.clone().slerp(qTaste,down).slerp(toward,raise).slerp(idleAngle,recover);
      const target=V(current.x,current.y,current.z);
      const first=ready.clone().sub(V(.10834,0,0).applyQuaternion(idleAngle));
      const mouth=localOf(camera.position);mouth.add(V(.002,-.104,.011));
      const pt=arc(arc(arc(first,target,down,.047),mouth,raise,.025),first,recover,.017);
      pt.z-=.052*Math.sin(Math.PI*raise)*(1-recover);
      const half=Math.sqrt(.1085**2-((tail-size)*.25)**2);
      const center=V(half,0,0).applyQuaternion(twist).add(pt);
      setPair(center,twist,size,tail);
      const pick=V(...a.p).lerp(V(...b.p),f).applyQuaternion(twist).add(center);
      const handQ=Q().fromArray(a.q).slerp(Q().fromArray(b.q),f).premultiply(twist);
      if(t>=.721&&t<1.403){
        meal.pickPiece(current);
        const food=meal.moving;
        const wet=interval(t,.75,.931),amount=1-interval(t,1.31,1.421);
        food.scale.set(1-wet*(current.kind==='noodles'?.752:current.grain?.397:.052),
          1-wet*(current.grain?.314:.068),1-wet*(current.kind==='noodles'?.788:current.grain?.417:.114));
        food.scale.multiplyScalar(amount);
        food.quaternion.copy(twist).multiply(qTaste.clone().invert()).slerp(Q(),.801);
        food.position.copy(pt).sub(target.clone().multiply(food.scale).applyQuaternion(food.quaternion));
      }else if(t>=1.403)meal.lower(true);
      return [reach(-1,leftRest,leftAngle,'edge','edge',0),reach(1,pick,handQ,a.key,b.key,f)];
    }
    function move(dt){
      age+=dt;elapsed+=dt;
      const t=settle(),w=interval(t,.014,.589),angled=interval(t,.032,.571);
      const returning=stage==='leave';
      if(returning){
        const k=-exitPitch/.961;
        leavePos.set(0,-.352-.155*k,-.42+.108*k).applyAxisAngle(Y,-p.yaw).add(exitEye);
        leaveQ.setFromEuler(new T.Euler(exitPitch*.022,-p.yaw,0,'YXZ'));
      }
      m.visible=true;
      m.quaternion.copy(returning?leaveQ:startQ).slerp(qSeat,angled);
      m.position.copy(arc(returning?leavePos:startPos,chair,w,.057));
      const clearing=interval(t,.12,.432)*(1-interval(t,.551,.726));
      m.rotateX(-.078*clearing);m.position.y+=.054*clearing;
      if(item.shadow){
        item.shadow.visible=t>.37;
        item.shadow.position.set(chair.x,place.top+.0012,chair.z);
        item.shadow.rotation.y=-s.a;
        item.shadow.material.opacity=.181*interval(t,.37,.513)+.422*interval(t,.544,.729);
      }
      p.pageHands=stage==='bite'?eat():exchange(t);meal.cast(item,p.pageHands);
      if(stage==='arrive'&&age>=2.26||stage==='bite'&&age>=1.996){
        current=null;set('ready');if(closing)set('leave');
      }else if(stage==='leave'&&age>=2.26)return true;
      return false;
    }
    move(0);tell('对准菜品按 E 夹菜 · G 收筷起身');
    return {act,close,exit,hint,adjustView,move,onTable:true,dining:true,get seatingIn(){return elapsed<.387||rising>.036},
      get stage(){return stage},get bite(){return current},get time(){return age},get target(){return chosen}};
  }
  // Millimetre-scale hand–stick alignment, fitted offline in the wrist frame.
  const servingGrip={"pinch0":{"q":[0.2993485,0.8350015,-0.0314248,0.4606251],"p":[-0.11161,0.101597,0.070827]},"pinch1":{"q":[0.2993485,0.8350015,-0.0314248,0.4606251],"p":[-0.11158,0.101332,0.070668]},"pose":[{"q":[-0.2993485,0.8350015,-0.0314248,-0.4606251],"p":[0.098617,0.101914,0.071205],"key":"sticks0","width":0.01002,"tail":0.01002},{"q":[-0.0588093,-0.4128831,-0.2001815,0.8865644],"p":[0.11064,0.031031,-0.083718],"key":"sticks1","width":0.0057,"tail":0.0291},{"q":[-0.0561972,-0.4243944,-0.2009305,0.8811119],"p":[0.112745,0.031031,-0.082385],"key":"sticks2","width":0.014495,"tail":0.0266},{"q":[-0.0532173,-0.4373883,-0.2017402,0.8747344],"p":[0.115322,0.031031,-0.080794],"key":"sticks3","width":0.024462,"tail":0.023722},{"q":[-0.0502155,-0.4503303,-0.2025082,0.8681425],"p":[0.118103,0.031031,-0.079093],"key":"sticks4","width":0.034374,"tail":0.020746},{"q":[-0.0474865,-0.4619689,-0.2031655,0.8620056],"p":[0.120784,0.031031,-0.077441],"key":"sticks5","width":0.043226,"tail":0.017932}]};
  // A meal stays on one Rapier body. While eating, use exact subsets of
  // its indexed surface for the two sticks and the selected mouthful.
  function setServing(item,choice,name){
    const mesh=item.mesh,g=mesh.geometry,all=g.userData.ingredients;
    delete g.userData.ingredients;
    const tableware=all.filter(a=>a.proto==='stick');
    if(tableware.length!==2)return;
    const menu=item.meal={choice,name,left:null,ready:false,foodEnd:tableware[0].start};
    const frame=all.slice(1,all.findIndex(a=>a.proto==='gingerCup'));
    let source,portions,sticks,moving,current=null,shade;
    menu.samples=servingSamples(frame,choice);
    menu.freshIndices=()=>source||g.index.array;
    function split(){
      const dish=new Set(['plantain','dinnerChina','leafBowl','noodleBowl','potRim','wideFoil','cyl8','tomatoDrop','chilliCup']);
      const pieces=[],bits=[],rice=frame.find(a=>a.proto==='riceCap');
      const main=(a)=>({x:a.x,y:a.y,z:a.z,kind:a.proto,entries:[a],eaten:false});
      const wedge=[];
      if(rice){
        for(let j=0;j<6;j++){
          let phi=(j+.5)*TAU/6;
          wedge.push({x:rice.x+.612*rice.w*Math.cos(phi),y:rice.y+.482*rice.h,z:rice.z+.612*rice.d*Math.sin(phi),
            kind:'rice',entries:[],eaten:false,sector:j});
        }
        const byAngle=(x,z)=>Math.floor(((Math.atan2((z-rice.z)/rice.d,(x-rice.x)/rice.w)+TAU)%TAU)*6/TAU);
        const xyz=g.attributes.position;
        for(let i=rice.start;i<rice.end;i+=3){
          let x=0,z=0;
          for(let k=0;k<3;k++){
            const j=source[i+k];x+=xyz.getX(j);z+=xyz.getZ(j);
          }
          wedge[byAngle(x/3,z/3)].entries.push({start:i,end:i+3});
        }
        for(const a of frame)if(a.tag===5&&(a.proto==='grain'||a.proto==='morsel'))wedge[byAngle(a.x,a.z)].entries.push(a);
      }
      const anchors=/^(cyl16|tender|poultry|fold|roll|roast|bananaPepper|cracker|pakChoi|friedEgg|tangle)/;
      const stacks=(a,b)=>((a.x-b.x)**2+(a.z-b.z)**2+((a.y-b.y)*.58)**2);
      for(const a of frame){
        // The cucumber and flowers on the chicken plate are separate
        // garnishes. Keep petals on the fern bed when lifting a slice.
        if(choice===0&&['fern','petal','crumb'].includes(a.proto))continue;
        if(dish.has(a.proto)||a===rice||rice&&a.tag===5&&(a.proto==='grain'||a.proto==='morsel'))continue;
        if((a.proto==='cyl24'||a.proto==='cyl36'||a.proto==='crumb')&&a.w>.042)continue;
        if(!anchors.test(a.proto)){bits.push(a);continue}
        if(a.proto.startsWith('tangle')){
          const candidates=pieces.filter(v=>v.kind==='noodles'&&v.entries.length<3);
          if(candidates.length)candidates[0].entries.push(a);
          else {
            const p=main(a),i=pieces.filter(v=>v.kind==='noodles').length;
            p.kind='noodles';p.x+=.036*(i%2-.5);p.z+=.047*(Math.floor(i/2)-.5);pieces.push(p);
          }
          continue;
        }
        const bare=/^(tender|poultry|fold|roll|friedEgg)/.test(a.proto);
        const near=bare?null:pieces.find(p=>p.kind===a.proto&&stacks(p,a)<(a.proto==='pakChoi'?.027:a.proto==='cyl16'?.009:.022)**2);
        if(near)near.entries.push(a);else pieces.push(main(a));
      }
      for(const a of bits){
        let best,pick=Infinity;
        for(const p of pieces){
          const d=stacks(a,p);
          if(a.proto.startsWith('goldCoat')&&!p.kind.startsWith('poultry'))continue;
          if(d<pick){best=p;pick=d}
        }
        if(best)best.entries.push(a);
      }
      pieces.push(...wedge);
      const pos=g.attributes.position;
      for(const p of pieces){
        const bounds=p.bounds=new T.Box3(),point=V();
        let low=2,high=-2;
        for(const a of p.entries){
          for(let i=a.start;i<a.end;i++){
            bounds.expandByPoint(point.fromBufferAttribute(pos,source[i]));
            const y=point.y;
            if(y<low)low=y;
            if(y>high)high=y;
          }
        }
        p.low=low;p.high=high;p.y=low+.594*(high-low);
        let k=p.entries[0];
        const breadth=p.kind==='rice'?.022:p.kind==='noodles'?.014:p.kind==='fold'?.028:p.kind.startsWith('poultry')?k.d*1.743:Math.min(k.d||.012,k.w||.016)*1.79;
        p.gap=clamp(breadth+.0042,.0087,.0383);
        p.grain=p.kind==='rice';
        p.label=p.kind==='cyl16'?'黄瓜片':p.grain?'米饭':p.kind==='noodles'?'面条':p.kind==='pakChoi'?'青菜':p.kind.startsWith('poultry')?'鸡肉':p.kind==='fold'?'水饺':p.kind==='roll'?'肠粉':p.kind==='friedEgg'?'煎蛋':p.kind.startsWith('tender')?'鸡柳':p.kind==='cracker'?'薯条':p.kind==='bananaPepper'?'茄子':
          p.kind==='roast'?(['鸡肉','卤肉','番茄鸡蛋','杂蔬','牛肉','牛肉','水饺','腊肉','肉馅','肉片','茄子','牛排','肉末','烤肉'][choice]||'配菜'):'配菜';
      }
      return pieces;
    }
    // The cursor follows visible triangle intersections. Some individual
    // grains share an angular sector. The broad phase discards other sectors
    // before testing the fine meshes for rice, skin, crumbs and garnish.
    const r=new T.Ray(),a=V(),b=V(),c=V(),pt=V(),keep=V(Infinity,0,0),aim=V();
    let lastCount=-1,seen=null;
    function hit(origin,dir){
      if(menu.left===lastCount&&keep.distanceToSquared(origin)<.00008**2&&aim.distanceToSquared(dir)<.00012**2)return seen;
      lastCount=menu.left;keep.copy(origin);aim.copy(dir);r.set(origin,dir);seen=null;
      let nearest=Infinity;
      const v=g.attributes.position;
      for(const part of portions){
        if(part.eaten||!r.intersectsBox(part.bounds))continue;
        for(const e of part.entries)for(let i=e.start;i<e.end;i+=3){
          a.fromBufferAttribute(v,source[i]);b.fromBufferAttribute(v,source[i+1]);c.fromBufferAttribute(v,source[i+2]);
          if(r.intersectTriangle(a,b,c,false,pt)){
            const d=pt.distanceToSquared(origin);
            if(d<nearest){seen=part;nearest=d}
          }
        }
      }
      return seen;
    }
    function part(name){
      const b=new T.BufferGeometry();
      for(const [key,data]of Object.entries(g.attributes))b.setAttribute(key,data);
      const m=new T.Mesh(b,mesh.material);m.name=name;m.frustumCulled=false;m.visible=false;
      m.castShadow=true;m.receiveShadow=true;mesh.add(m);return m;
    }
    function show(entries,on){
      const dst=g.index;
      for(const {start,end}of entries){
        if(on)dst.array.set(source.subarray(start,end),start);
        else dst.array.fill(0,start,end);
      }
      dst.needsUpdate=true;
    }
    function setup(){
      if(menu.ready)return;
      source=g.index.array.slice();portions=split();
      if(menu.shadowLayers!==portions.length+1)menu.light=null;
      for(const [j,p]of portions.entries())p.id=j;
      shade=contacts(g,all,menu);menu.cast=shade.cast;
      sticks=tableware.map((a,i)=>{
        const m=part(i?'筷子 · 上筷':'筷子 · 下筷');
        m.geometry.setIndex(new T.BufferAttribute(source.slice(a.start,tableware[i+1]?.start),1));
        m.userData.center=V(a.x,a.y,a.z);return m;
      });
      moving=part('夹起的食物');
      menu.ready=true;menu.portions=portions;menu.left=portions.length;
      menu.sticks=sticks;menu.moving=moving;
      const capacity=Math.max(...portions.map(p=>p.entries.reduce((s,k)=>s+k.end-k.start,0)));
      moving.geometry.setIndex(new T.BufferAttribute(new source.constructor(capacity),1));
    }
    function pickPiece(portion){
      if(current||!portion||portion.eaten)return;
      const idx=moving.geometry.index;
      let k=0;
      for(const {start,end}of portion.entries){idx.array.set(source.subarray(start,end),k);k+=end-start}
      moving.geometry.setDrawRange(0,k);idx.needsUpdate=true;
      moving.position.set(0,0,0);moving.scale.setScalar(1);moving.quaternion.identity();moving.visible=true;
      show(portion.entries,false);menu.light?.(portion.id,true);current=portion;
    }
    function lower(eat=false){
      if(!current)return;
      moving.visible=false;
      if(eat){
        current.eaten=true;menu.left--;
        if(!menu.left)item.label='拿起用过的餐盘';
      }else {show(current.entries,true);menu.light?.(current.id,false)}
      current=null;
    }
    function arrange(open){
      setup();shade.toggle(open);
      g.setDrawRange(0,open?tableware[0].start:source.length);
      for(const m of sticks)m.visible=open;
      if(!open)lower();
    }
    function refill(){
      if(!menu.ready)return;
      arrange(false);
      g.index.array.set(source);g.index.needsUpdate=true;
      for(const p of portions){p.eaten=false;menu.light?.(p.id,false)}
      menu.left=portions.length;item.label='端起'+name;
    }
    Object.assign(menu,{arrange,pickPiece,lower,refill,setup,hit});
  }
  // Cast sections of a serving tray and a leaf-shaped glazed dish.
  // All local measurements are metres except the dish template.
  function platterRings(name,n,rows,sample){
    const p=[],ix=[],gain=[],uv=[];
    for(let j=0;j<rows.length;j++)for(let i=0;i<n;i++){
      const [x,y,z,t]=sample(i,rows[j]);
      p.push(x,y,z);gain.push(t,t,t);uv.push(i/n,j/(rows.length-1));
      if(j>0){
        const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;
        ix.push(a,a+n,b,b,a+n,b+n);
      }
    }
    const g=new T.BufferGeometry();
    for(const [k,a,d] of [['position',p,3],['color',gain,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,d));
    g.setIndex(ix);g.computeVertexNormals();template(name,g);
  }
  const trayRows=[
    [.0001,-.0525,.8],[.966,-.0525,.774],[.981,-.0522,.83],[.987,-.0512,.95],[.992,-.048,1],
    [.997,-.0338,1],[1,-.032,1.09],[1,-.0292,1.18],[.996,-.0275,1.15],
    [.982,-.0271,1.12],[.9745,-.0279,1.06],[.969,-.0291,.92],[.96,-.0345,.69],
    [.949,-.0352,.78],[.938,-.0355,.77]
  ];
  for(let i=20;i>=0;i--)trayRows.push([.924*(i+.033)/20.033,-.0355,1]);
  platterRings('mealWell',104,trayRows,(i,[k,y,t])=>{
    // Begin above the right end of each long edge. The sections all share
    // a tangent so the straight rail and the corner are continuous.
    const a=.2105*k,b=.1515*k,r=.0181*k;
    const row=i%26,corner=(i-row)/26;
    const axis=q=>[q===0||q===3?1:-1,q<2?1:-1];
    const [u,v]=axis(corner),[m,n]=axis((corner+1)%4);
    const theta=(corner+Math.min(1,row/7))*PI*.5;
    const d=Math.max(0,row-7)/19;
    return [(a-r)*lerp(u,m,d)+r*Math.cos(theta),y,(b-r)*lerp(v,n,d)+r*Math.sin(theta),t];
  });
  const leafRows=[[0,-.5,.77],[.52,-.5,.793],[.565,-.493,.805],[.62,-.403,.84],[.716,-.317,.852],[.82,-.146,.906],[.929,.144,.99],
    [.99,.356,1],[1,.434,1.06],[.999,.478,1.14],[.986,.5,1.16],[.974,.483,1.12],[.949,.402,1.07],
    [.895,.205,1.01],[.749,-.083,.946],[.684,-.15,.894],[.636,-.176,.829]];
  for(let j=11;j>=0;j--)leafRows.push([.605*(j+.012)/11,-.181,.895]);
  platterRings('plantain',52,leafRows,(i,[r,y,t])=>{
    const a=i*TAU/52,s=Math.sin(a),c=Math.cos(a),k=.071*c*r+.08*Math.cos(a*2+.27)*r;
    const fold=(.12*Math.sin(3*a+.28)+.197*Math.pow(Math.abs(c),8))*r**6;
    return [c*r*(.966+k),y+fold,s*r*(.921+.076*s-.061*c*c),t];
  });
  // A thin spun bowl has a rolled lip and a smaller foot. Extra rings on
  // horizontal surfaces receive the baked occlusion below the condiments.
  function tastingBowl(name,foot){
    vessel(name,[[.001,-.5],[foot,-.5],[foot+.032,-.499],[foot+.042,-.477],[foot+.05,-.431],
      [.628,-.384],[.734,-.277],[.836,-.124],[.936,.097],[.991,.334],[1,.46],[.991,.499],
      [.974,.503],[.956,.491],[.95,.357],[.892,.108],[.815,-.11],[.727,-.25],[.627,-.335],[.517,-.394],[.285,-.424],[0,-.431]],40);
  }
  tastingBowl('gingerCup',.389);tastingBowl('chilliCup',.344);
  const lengths=[0,.074,.161,.259,.346,.424,.537,.64,.766,.85,.936,.976,1];
  platterRings('cooledSauce',36,lengths.reverse(),(i,r)=>{
    const a=i*TAU/36;
    return [Math.cos(a)*r,Math.sin(i*5.524+r*40)*.131+Math.pow(r,12)*.429,Math.sin(a)*r,1-.084*r];
  });
  const isMealTag={
    mealWell:1,dinnerChina:2,noodleBowl:2,gingerCup:2,chilliCup:2,leafBowl:2,plantain:2,
    skin:3,grain:5,riceCap:5,pakChoi:6,bananaPepper:6,petal:8,fern:8,
    cooledSauce:7,fold:5,roll:4,stick:9,onionRing:6,roast:3
  };
  const gloss=[.415,.432,.25,.172,.356,.431,.276,.142,.493,.48];
  const foodPacket=data?.['life-plating.bin'];
  const platingView=foodPacket?.buffer?new DataView(foodPacket.buffer,foodPacket.byteOffset,foodPacket.byteLength):null;
  let platingPtr=0;
  function dishOcclusion(g){
    const p=g.attributes.position,c=g.attributes.color;
    if(data?.captureDishes)data.captureDishes(g);
    if(!platingView||platingPtr+4+p.count>platingView.byteLength)return;
    const n=platingView.getUint32(platingPtr,true);
    if(n!==p.count){platingPtr=platingView.byteLength;return;}
    platingPtr+=4;
    for(let j=0;j<p.count;j++){
      const light=.224+.776*platingView.getUint8(platingPtr++)/255;
      g.attributes.culinary.array[j*4+2]=light;
      c.array[j*3]*=light;c.array[j*3+1]*=light*(.975+.025*light);
      c.array[j*3+2]*=light*(.949+.051*light);
    }
  }
  // Each visibility sample belongs to its first removable obstruction. Store
  // the largest light changes sparsely, in the original plate vertex order.
  // The first section of the packet remains usable by older dining scenes.
  function readShading(raw){
    if(!raw?.buffer||raw.length<12)return;
    const v=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
    const at=raw.length-12;
    if(v.getUint32(at,true)!==0x3253594c)return;
    let off=v.getUint32(at+4,true),tiles=v.getUint32(at+8,true);
    const rows=new Map();
    for(let j=0;j<tiles;j++){
      const code=v.getInt32(off,true),n=v.getUint32(off+4,true),pieces=v.getUint32(off+8,true);
      const base=v.getUint32(off+12,true),size=v.getUint32(off+16,true);
      rows.set(code,{n,pieces,base,offset:off+20});off+=20+size;
    }
    return {raw,v,rows};
  }
  const plateChanges=readShading(foodPacket||diningWorld.data?.['life-plating.bin']);
  function installChanges(item,code){
    const g=item.mesh.geometry,row=plateChanges?.rows.get(code);
    if(!row||row.n!==g.attributes.position.count)return;
    const {raw,v}=plateChanges,{n,base,pieces,offset}=row;
    const {culinary:ao,color:c}=g.attributes;
    if(base)for(let i=0;i<n;i++){
      const t=.224+.776*raw[offset+i]/255;
      ao.setZ(i,t);
      c.setXYZ(i,c.getX(i)*t,c.getY(i)*t*(.975+.025*t),c.getZ(i)*t*(.949+.051*t));
    }
    let delta=null;
    const slices=[],enabled=new Uint8Array(pieces);
    let ptr=offset+base;
    for(let j=0;j<pieces;j++){
      const end=ptr+4+v.getUint32(ptr,true);
      slices.push([ptr+4,end]);ptr=end;
    }
    item.meal.shadowLayers=pieces;
    item.meal.light=(j,open)=>{
      if(j>=pieces||!!enabled[j]===open)return;
      const [begin,end]=slices[j];
      const step=open?1:-1;
      if(!delta)delta=new Int16Array(n);
      let k=0;
      for(let l=begin;l<end;){
        let shift=0,b;
        do{b=raw[l++];k+=(b&127)<<shift;shift+=7}while(b>=128);
        const a=ao.getZ(k),m=raw[l++];
        // Add increments as integers so that opening, resetting or returning
        // a meal never accumulates a drift in the amount of shadow.
        if(!delta[k])delta[k]=1+Math.round((a-.224)*255/.776);
        delta[k]+=step*m;
        const b0=.224+.776*clamp((delta[k]-1)/255),ratio=b0/a;
        ao.setZ(k,b0);
        c.setXYZ(k,c.getX(k)*ratio,c.getY(k)*ratio*(.975+.025*b0)/(.975+.025*a),c.getZ(k)*ratio*(.949+.051*b0)/(.949+.051*a));
      }
      enabled[j]=open?1:0;
      if(end>begin){ao.needsUpdate=true;c.needsUpdate=true}
    };
  }
  // The booklet shows the grain of the light breast meat at each cut, a
  // thin yellow skin draping over one edge, cucumber and a small blossom.
  function freshSlices(){
    culinaryForm('grain',6,4,(x,y,z)=>[x-.132*y*y,y*(1+.19*x)+.18*x*x,z-.139*x*x]);
    culinaryForm('fern',9,4,(x,y,z)=>[x,y*.074+.398*x*x-.307*z*z,z*(.68+.391*x)]);
    culinaryForm('petal',13,5,(x,y,z)=>[x,y*.407+.412*x*x+.261*Math.cos(4*z+5*x),z*(1+.392*x)]);
    for(let j=0;j<5;j++){
      const shell='goldCoat'+j,cut='poultry'+j;
      isMealTag[shell]=3;isMealTag[cut]=4;
      function chunk(x,y,z,skin){
        const a=signedPow(x,.56),b=signedPow(z,.381),c=signedPow(y,.408);
        const wave=.059*Math.sin(a*7.38+j)+.039*Math.cos(b*9.43+j*.764)+.053*Math.sin(b*6.148+a*2.109*j);
        const surface=1-.418*a*a+.188*b*Math.sin(.701*j)+.172*Math.cos(a*2.247+j*.79)+wave;
        const lip=Math.max(0,Math.abs(a)-.677)*2.847;
        const X=a*(.925+.119*b*Math.cos(j*2.163)+.063*Math.sin(b*6.626+j))+(skin?-.02:.0);
        const Z=b*(.944+.091*Math.cos(a*4.819+j)+.045*Math.cos(8.14*a-j))+.106*Math.sin(a*2.434+.626*j);
        const Y=skin?surface+.143+.286*c-.219*lip*lip:surface*(.5+c*.5)-.689*(.5-c*.5)-.029+.088*b*a;
        return [X*(skin?1.044:1),Y,Z*(skin?1.057:.964),skin?'#fffaef':c<-.493?'#d3b29f':'#fff6ef'];
      }
      culinaryForm(cut,19,11,(x,y,z)=>chunk(x,y,z,false));
      culinaryForm(shell,23,12,(x,y,z)=>chunk(x,y,z,true));
    }
    vessel('stick',[[0,-.5],[.489,-.5],[.604,-.498],[.877,.189],[.992,.303],[1,.486],[.988,.497],[.851,.5],[0,.5]],12);
  }
  function sideDishes(add,choice){
    const chicken=choice===0,bx=.127,bz=-.056;
    const height=chicken?.063:.084,base=height*.5-.0353,top=base+.167*height;
    add('gingerCup',bx,base,bz,.057,height,.057,'#f7f6f2');
    add('cooledSauce',bx,top,bz,.051,.0021,.051,chicken?'#bdba72':'#c99342');
    if(chicken){
      for(let i=0;i<149;i++){
        const a=TAU*i*.6180368,r=.042*Math.sqrt((i+.463)/149);
        const x=bx+r*Math.cos(a)+rand(-.001,.001),z=bz+.963*r*Math.sin(a);
        const h=top+.0012+.0075*(1-(r/.042)**2)+rand(-.001,.0023);
        const green=i%6===2||i%13===0;
        add(green?'onionRing':'morsel',x,h,z,rand(.0021,.0052),rand(.0012,.0034),rand(.0014,.0037),
          green?pick(['#426721','#769731','#355a22','#5e7429']):pick(['#b5b568','#e1d79a','#dce1a3','#c3cd83','#e8d993']),
          a,rand(-.918,.913),rand(-.864,.811),green?6:7);
      }
    }else{
      for(let i=0;i<44;i++){
        const a=rand(0,TAU),r=rand(.009,.044);
        add('morsel',bx+r*Math.cos(a),top+.0011,bz+r*Math.sin(a),.0058,.0014,.0034,
          pick(['#ead69c','#778a25','#ebcd88','#e3ad62']),rand(-1,1));
      }
    }
    const sx=.13,sz=.058;
    add('chilliCup',sx,-.0151,sz,.048,.0398,.046,'#f9f8f2');
    add('cooledSauce',sx,-.0108,sz,.0421,.0031,.0403,'#c8320b');
    for(let j=0;j<82;j++){
      const a=rand(0,TAU),r=.0384*Math.sqrt((j+.513)/82);
      add('morsel',sx+r*Math.cos(a),-.0107+rand(.0001,.0014),sz+r*Math.sin(a),.0024,.00091,.00148,
        pick(['#c43407','#dd330d','#d14103','#a72304','#c13703','#ec4812','#cb3011','#dd8f41']),a,.19,.053,7);
    }
    for(const s of [-1,1]){
      const p=.1172+s*.00501;
      add('stick',.0173,-.0317,p,.0038,.217,.0038,'#d3b07a',0,0,-PI*.5);
      for(let j=0;j<4;j++)add('cyl12',.0894+j*.0066,-.0317,p,.00389,.00107,.00389,'#8f572d',0,0,PI*.5,9);
    }
  }
  function poachedChicken(add){
    add('plantain',-.068,-.014,-.011,.114,.042,.113,'#badb2d',.095);
    // Bed of greens below the chopped thigh.
    for(let i=0;i<16;i++){
      const a=i/16*TAU;
      add('pakChoi',-.031+.016*Math.cos(a),-.0066+rand(-.002,.003),-.016+.046*Math.sin(a),.033,.006,.014,
        tint('#c1d9a1',rand(.701,1.058)),a*.351,rand(-.31,.31),rand(-.17,.164));
    }
    steamedRice(add,-.109,-.021,.042,.058,.036,'#f1e7d0',true);
    // Independent thickness and rake at each cut. The first and last pieces
    // are smaller; the ends of the row tuck inside the raised ceramic rim.
    const slices=[
      [-.036,.0035,-.069,.031,.014,.0167,-.216,-.242,.133],
      [-.025,.006,-.052,.036,.0162,.0147,.127,-.391,-.081],
      [-.021,.0077,-.032,.0363,.0196,.0155,.09,-.274,.108],
      [-.023,.0086,-.011,.0422,.0182,.0161,.026,-.304,-.077],
      [-.024,.0058,.012,.039,.0174,.0135,-.057,-.336,.133],
      [-.026,.0066,.032,.0315,.0163,.0141,.114,-.371,.16],
      [-.032,.0033,.051,.0311,.014,.0111,.333,-.397,.179],
    ];
    for(let i=0;i<slices.length;i++){
      const [x,y,z,w,h,d,a,p,r]=slices[i],k=i%5;
      add('poultry'+k,x,y,z,w,h,d,pick(['#f4d8c2','#eed0b6','#e0c0a6','#ecc9b8']),a,p,r);
      add('goldCoat'+k,x,y,z,w,h,d,tint('#ecc553',rand(.841,1.112)),a,p,r);
    }
    vegetableServings(add,-.098,.0005,.052,.768);
    for(let i=0;i<3;i++){
      const x=.009+.011*Math.sin(i*1.147),z=-.051+i*.0213;
      add('cyl16',x,.0002,z,.0155,.006,.0155,'#466821',-.217,.433,.108,6);
      add('cyl16',x,.0029,z+.0015,.0143,.0026,.0143,'#c8df87',-.217,.433,.108,6);
    }
    const x=-.002,z=.045;
    for(let j=0;j<5;j++){
      const a=TAU*j/5-.433;
      add('fern',x+.008*Math.cos(a),.015,z+.009*Math.sin(a),.021,.0058,.0069,'#4d702c',-a,.109,.20);
    }
    const flower=(u,h,v,count,scale,ink)=>{
      for(let j=0;j<count;j++){
        const a=TAU*j/count+.143,t=.0083*scale;
        add('petal',u+t*Math.cos(a),h,v+t*Math.sin(a),.0106*scale,.0051*scale,.0076*scale,tint(ink,rand(.719,1.256)),-a,.104,.389);
      }
      add('crumb',u,h+.00077,v,.00337,.00317,.00331,'#f7cc58');
    };
    flower(x,.018,z,6,1,'#a363c7');flower(x+.009,.0178,z-.021,10,.58,'#960a67');
  }
  // Keep the broth and both garnishes attached to their own free surface.
  // In the dish frame the apparent gravity is g minus tray acceleration.
  // A damped first sloshing mode follows its horizontal component.
  const sauceField=new Float32Array(4*24),sauceControl={count:0};
  function movingSoup(item,choice){
    const slot=item.mesh.geometry.userData.sauceSlot,first=4*slot;
    const a=V(),prev=V(),speed=V(),vel=V(),filtered=V(),q=new T.Quaternion();
    let initialized=false,sx=0,sz=0,vx=0,vz=0,t=0;
    const r=.05,depth=choice===0?.036:.05;
    const omega=Math.sqrt(9.81*1.841/r*Math.tanh(1.841*depth/r));
    item.resetFluid=()=>{
      initialized=false;sx=sz=vx=vz=t=0;sauceField.fill(0,first,first+4);
    };
    item.meniscus=()=>({x:sx,z:sz,vx,vz,rise:r*Math.hypot(sx,sz)});
    animations.push(dt=>{
      const m=item.mesh;
      if(!m.visible){initialized=false;return;}
      if(dt<=1.e-6)return;
      const pos=m.position;
      if(!initialized||dt>.21||prev.distanceToSquared(pos)>.172){
        speed.set(0,0,0);filtered.set(0,0,0);prev.copy(pos);sx=sz=vx=vz=0;initialized=true;
      }
      vel.subVectors(pos,prev).multiplyScalar(1/dt);
      a.subVectors(speed,vel).multiplyScalar(1/dt);
      prev.copy(pos);speed.copy(vel);
      filtered.lerp(a,1-Math.exp(-dt*56));
      a.copy(filtered);a.y-=9.81;
      a.applyQuaternion(q.copy(m.quaternion).invert());
      const factor=Math.min(.947/Math.max(.53,-a.y),.217/Math.max(1.e-6,Math.hypot(a.x,a.z)));
      const n=Math.ceil(234*dt),h=dt/n;
      for(let i=0;i<n;i++){
        vx+=(omega*omega*(a.x*factor-sx)-omega*.896*vx)*h;
        vz+=(omega*omega*(a.z*factor-sz)-omega*.896*vz)*h;
        sx+=vx*h;sz+=vz*h;
        const limit=Math.hypot(sx,sz);
        if(limit>.298){sx*=.298/limit;sz*=.298/limit;}
      }
      sauceField[first]=sx;sauceField[first+1]=sz;
      sauceField[first+2]=Math.min(.0024,.000294*Math.hypot(vx,vz));
      sauceField[first+3]=t=(t+dt*omega)%TAU;
    });
  }
  function template(name,g) {
    if(!g.attributes.color)g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
    protos.set(name,g);return g;
  }
  function vessel(name,path,sides=16){
    template(name,new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),sides));
  }
  vessel('bowl',[[0,-.5],[.54,-.5],[.54,-.438],[.7,-.349],[.919,.012],[1,.489],[.955,.502],[.883,.007],[.71,-.222],[.519,-.331],[0,-.332]],22);
  vessel('plate',[[0,-.5],[.59,-.491],[.654,-.301],[.976,.209],[1,.421],[.995,.484],[.947,.457],[.68,-.151],[0,-.167]],19);
  vessel('tumbler',[[0,-.5],[.801,-.5],[.928,.227],[.98,.449],[1,.473],[.98,.499],[0,.5]],18);
  vessel('bottle',[[0,-.5],[.812,-.498],[.977,-.454],[1,-.312],[.994,.21],[.9,.297],[.409,.381],[.41,.5],[0,.5]],14);
  const smallShape=new T.IcosahedronGeometry(1,0);template('morsel',smallShape);
  function packFood(draw,matKey,sideDish=false){
    const segments=sideDish?[]:null;
    const flavourSlot=sideDish?sauceControl.count++:-1;
    const po=[],co=[],no=[],ii=[],uv=[],finish=[];
    const q=new T.Quaternion(),m=new T.Matrix4(),normalMat=new T.Matrix3();
    const v=new T.Vector3(),n=new T.Vector3();
    function shape(proto,x,y,z,w,h,d,c,angle=0,pitch=0,roll=0,flavour=null){
      const start=ii.length;
      const tag=flavour??isMealTag[proto]??0;
      const g=protoGeo(proto),a=g.attributes,count=a.position.count,b=po.length/3,k=color(c);
      q.setFromEuler(E.set(pitch,angle,roll,'YXZ'));m.compose(P.set(x,y,z),q,S.set(w,h,d));normalMat.getNormalMatrix(m);
      for(let j=0;j<count;j++){
        v.fromBufferAttribute(a.position,j).applyMatrix4(m);n.fromBufferAttribute(a.normal,j).applyNormalMatrix(normalMat);
        po.push(v.x,v.y,v.z);no.push(n.x,n.y,n.z);if(matKey==='meal'){uv.push(v.x+.353*v.y,v.z+.427*v.y);finish.push(tag,gloss[tag],1,flavourSlot);}
        else uv.push(a.uv.getX(j),a.uv.getY(j));
        co.push(k.r*a.color.getX(j),k.g*a.color.getY(j),k.b*a.color.getZ(j));
      }
      if(g.index)for(const x of g.index.array)ii.push(b+x);
      else for(let j=0;j<count;j++)ii.push(b+j);
      if(segments)segments.push({proto,x,y,z,w,h,d,start,end:ii.length,offset:b,count,tag});
    }
    draw(shape,(...a)=>shape('box',...a));
    const g=new T.BufferGeometry();g.setIndex(ii);
    for(const [name,data,d] of [['position',po,3],['normal',no,3],['color',co,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,d));
    if(matKey==='meal'){
      g.userData.sauceSlot=flavourSlot;
      if(segments)g.userData.ingredients=segments;

      g.setAttribute('culinary',new T.Float32BufferAttribute(finish,4));
      dishOcclusion(g);
    }
    g.computeBoundingSphere();return g;
  }
  function looseObject({name,label='拿起'+name,center,yaw=0,size,mass=.4,friction=.57,radius=.132,cylinder=null,draw,matKey='portable',bounce=.069}){
    const g=packFood(draw,matKey,matKey==='meal');
    const mesh=new T.Mesh(g,mat[matKey]),pos=world(center);
    mesh.position.fromArray(pos);mesh.rotation.y=yaw+yaw0;mesh.name=name;mesh.receiveShadow=true;mesh.castShadow=true;loose.add(mesh);
    const item={name,label,mesh,pos,yaw:yaw+yaw0,size,mass,friction,bounce,radius,drag:.148};
    if(cylinder)item.cylinder=cylinder;
    toys.push(item);return item;
  }
  // All components of a serving move as one rigid body. A small amount of
  // colour occlusion is painted into the tray beneath each piece of china.
  const riceCap=template('riceCap',new T.SphereGeometry(1,18,8,0,TAU,0,PI*.57));
  for(let j=0;j<riceCap.attributes.position.count;j++){
    const g=.726+.253*riceCap.attributes.position.getY(j);
    riceCap.attributes.color.setXYZ(j,g,g,g);
  }
  vessel('dinnerChina',[[0,-.5],[.59,-.491],[.654,-.301],[.976,.209],[1,.421],[.995,.484],[.947,.457],[.68,-.151],[0,-.167]],36);
  vessel('noodleBowl',[[0,-.5],[.504,-.5],[.523,-.416],[.722,-.327],[.951,.131],[1,.45],[1,.487],[.993,.5],[.95,.484],[.85,.077],[.661,-.29],[.514,-.364],[0,-.366]],36);
  function noodleLunch(add,white=false){
    add('noodleBowl',-.046,.004,-.01,.113,.081,.112,'#ebe5db');
    add('cyl36',-.046,.026,-.01,.098,.009,.097,white?'#c59c63':'#9d4c22');
    for(let j=0;j<3;j++){
      const name='tangle'+j;
      if(!protos.has(name)){
        const curve=path2(19,t=>{
          const a=TAU*(t*1.31+.3*j),radius=.51+.197*Math.cos(3*a+j*.65)+.117*Math.cos(6*a);
          return V(radius*Math.cos(a),Math.sin(a*3.14),radius*Math.sin(a));
        });
        template(name,new T.TubeGeometry(new T.CatmullRomCurve3(curve),42,.017,5,false));
      }
      for(let i=0;i<4;i++)add(name,-.049,.031+j*.0025,-.008,.102,.0047,.091,white?'#fff4d9':pick(['#edd392','#f3cc88','#e6c789']),rand(-2,2));
    }
    for(let j=0;j<5;j++){
      const a=.67*j,r=.039;
      add('roast',-.049+Math.cos(a)*r,.037,-.01+Math.sin(a)*r,.022,.007,.013,pick(['#9d633e','#874825','#bc7e4b']),-a);
    }
    for(let j=0;j<13;j++){
      const a=rand(-3,-.02),r=rand(.049,.082);
      add('pakChoi',-.049+Math.cos(a)*r,.035,-.01+Math.sin(a)*r,.023,.011,.01,'#dfebce',a);
    }
    for(let j=0;j<46;j++){
      const a=rand(0,6.28),r=rand(.014,.093);
      add('morsel',-.049+Math.cos(a)*r,.038,-.01+Math.sin(a)*r,.0043,.0017,.0027,j%4?'#79a334':'#efb274',a);
    }
  }
  function mealTray(f,x,y,z,choice=0){
    const name=['海南鸡饭','卤肉饭','番茄鸡蛋饭','时蔬饭','牛肉面','铁板牛肉饭','手工水饺','腊味煲仔饭','肠粉','鲜汤米粉','家常茄子饭','西式套餐','石锅拌饭','烧烤拼盘','鸡柳薯条套餐'][choice];
    const restore=seed;
    const variant=129935+choice*986+Math.round(421*x+473*z);seed=variant;
    const result=looseObject({matKey:'meal',name:'餐盘',label:'端起'+name,center:f.pt(x,y+.061,z),yaw:f.yaw,size:[.421,.105,.303],mass:.842,radius:.211,draw:(add,b)=>{
      add('mealWell',0,0,0,1,1,1,'#492f28');
      plateMeal(add,choice);
      sideDishes(add,choice);
    }});
    seed=restore;movingSoup(result,choice);
    setServing(result,choice,name);result.meal.seed=variant;installChanges(result,variant);
    return result;
  }
  function culinaryForm(name,columns,rows,morph){
    const g=new T.SphereGeometry(1,columns,rows),p=g.attributes.position,values=new Float32Array(3*p.count);
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=morph(x,y,z);
      p.setXYZ(i,r[0],r[1],r[2]);
      const k=(.778+.215*y)*(1+.043*Math.sin(x*9.11+y*8.45+z*6.839));
      const c=r[3]?color(r[3]):color('#ffffff');
      values[i*3]=c.r*k;values[i*3+1]=c.g*k;values[i*3+2]=c.b*k;
    }
    g.setAttribute('color',new T.BufferAttribute(values,3));g.computeVertexNormals();template(name,g);
  }
  const signedPow=(x,e=.54)=>Math.sign(x)*Math.pow(Math.abs(x),e);
  culinaryForm('roast',9,6,(x,y,z)=>{
    const fat=.067*Math.sin(x*3+z*5),k=1+fat+.062*y*z;
    return [k*signedPow(x),k*signedPow(y,.68)+.181*x*z,k*signedPow(z)];
  });
  culinaryForm('skin',14,8,(x,y,z)=>{
    const X=signedPow(x,.58),Z=signedPow(z,.38);
    return [X,.714*signedPow(y,.45)+.382-X*X*.537+.088*x*Z,Z*(1+.039*Math.sin(8*x))];
  });
  culinaryForm('pakChoi',11,6,(x,y,z)=>{
    const m=1+.23*x+.214*Math.cos(9*x+3*z),blade=x>.123;
    return [x,y*.168+.226*Math.sin(x*5)-.449*z*z+.537*x*x,z*m,
      blade?'#5d8d28':x>-.443?'#aace67':'#e6e5a5'];
  });
  culinaryForm('fold',19,9,(x,y,z)=>{
    const j=signedPow(x,.807),ridge=Math.max(0,1-Math.abs(z)*4.5)*Math.max(0,y);
    const pleat=1+.129*Math.cos(26*x+2*z)*ridge;
    return [j,signedPow(y,.82)*pleat+.4*j*j+.446*ridge-.021,
      z*(1-.278*y)-.517*j*j+ridge*.202*Math.sin(x*25)];
  });
  culinaryForm('roll',12,6,(x,y,z)=>{
    const u=signedPow(x,.189);
    return [u,y+.329*u*u+.228*Math.cos(5*u+z),z*(1+.035*Math.sin(19*u))-.093*u];
  });
  culinaryForm('bananaPepper',9,5,(x,y,z)=>[x,y-.211*x+.196*Math.sin(x*7),z*(1-.157*x)-.649*x*x]);
  culinaryForm('friedEgg',17,5,(x,y,z)=>{
    const f=1+.088*Math.cos(11*x+13*z)+.039*Math.sin(23*x*z);
    return [x*f,y+.28*Math.sin(x*8+z*3),z*f,Math.abs(y)<.1?'#ca9057':'#fff6d8'];
  });
  culinaryForm('cracker',9,6,(x,y,z)=>[signedPow(x,.435),y+.163*Math.sin(z*8+x*8),signedPow(z,.43)]);
  culinaryForm('crumb',7,4,(x,y,z)=>[x*(1+.171*z),y+.074*Math.sin(6*x),z*(1-.132*x)]);
  vessel('leafBowl',[[0,-.5],[.639,-.5],[.667,-.443],[.805,-.178],[.971,.239],[.997,.442],[1,.5],[.977,.493],[.938,.241],[.759,-.158],[.629,-.313],[0,-.313]],26);
  vessel('potRim',[[1,-.5],[1,.5],[.956,.5],[.956,-.5],[1,-.5]],36);
  vessel('onionRing',[[1,-.5],[1,.5],[.78,.5],[.787,-.5],[1,-.5]],8);
  vessel('wideFoil',[[0,-.5],[.752,-.493],[.796,-.436],[.938,.24],[.967,.338],[.994,.367],[.99,.461],[.969,.459],[.945,.374],[.912,.334],[.72,-.36],[0,-.365]],25);
  function scatterHerbs(add,x,y,z,r=.031,n=22){
    for(let j=0;j<n;j++){
      const a=rand(0,TAU),s=Math.sqrt(rand(0,1))*r;
      const v=z+.88*s*Math.sin(a),u=x+s*Math.cos(a),h=y+(.8-s/r)*.004+rand(-.0005,.001);
      add(j%3?'morsel':'onionRing',u,h,v,.003,.003,.0028,
        pick(['#3c7d35','#275023','#447922','#9cbe40','#89ab41','#416e27']),a,rand(-1.18,1.18),rand(-1.1,1.1));
    }
  }
  function steamedRice(add,x,z,r=.05,d=.069,top=.031,col='#f2e7d6',fresh=false){
    add('riceCap',x,-.004,z,r,top+.004,d,col);
    const count=fresh?963:171;
    for(let i=0;i<count;i++){
      const phi=i*2.399963+rand(-.087,.087),a=(i+rand(.161,.91))/count,rad=Math.sqrt(1-a*a)*rand(.981,1.008);
      let dx=rad*Math.cos(phi),dz=rad*Math.sin(phi);
      add(fresh?'grain':'morsel',x+dx*r,-.00391+a*(top+.004)+rand(-.00078,.00072),z+dz*d,rand(.00235,.00372),.00116,.00133,
       tint(col,rand(.784,1.164)),rand(-1.6,1.6),dz*.63,-dx*.79,5);
    }
  }
  function vegetableServings(add,x,y,z,ratio=1){
    for(let k=0;k<7;k++){
      const a=-.353+k*.131;
      add('pakChoi',x+rand(-.01,.011),y+k*.0018,z+(k-3)*.005,.043*ratio,.0052,.01*ratio,
        tint('#d1e9b8',rand(.605,1.134)),a,rand(-.74,.72),rand(-.118,.117));
      add('morsel',x+rand(-.014,.018),y+.014,z+rand(-.012,.015),.003,.002,.0017,'#faf2c4');
    }
  }
  freshSlices();
  function hainanLunch(add){poachedChicken(add)}
  function braisedBowl(add,rice=true){
    add('leafBowl',-.048,.001,-.011,.109,.076,.104,'#eeeeea');
    add('cyl24',-.048,.016,-.011,.094,.0078,.09,'#9d5c34');
    if(rice)steamedRice(add,-.084,-.015,.057,.073,.035);
    for(let k=0;k<31;k++){
      const a=k*2.39996,d=Math.sqrt((k+.5)/31);
      const u=-.035+Math.cos(a)*.065*d,v=-.017+Math.sin(a)*.064*d;
      const y=.027+.014*(1-d),turn=rand(-.585,.5);
      add('roast',u,y,v,.014,.0085,.0124,pick(['#803a16','#894219','#a45820','#8a3a12','#66371e']),turn,.162);
      if(k%4!==0)add('roast',u-.002,y+.006,v+.002,.0095,.0041,.0098,
        pick(['#cb8637','#d88d46','#ac581b']),turn,.161);
    }
    add('crumb',.014,.029,-.056,.023,.021,.031,'#b27639',.259);
    vegetableServings(add,-.103,.032,-.025,.784);
    scatterHerbs(add,-.031,.052,-.009,.023,18);
    add('morsel',-.047,.051,-.015,.006,.0024,.0038,'#ef4e26',.557);
  }

  function dumplingPlate(add){
    add('dinnerChina',-.048,-.015,-.009,.112,.047,.112,'#faf8ee');
    add('crumb',-.047,-.011,-.012,.088,.005,.086,'#e6dabc');
    for(let j=0;j<12;j++){
      const a=j*2.3999,r=Math.sqrt((j+.5)/12)*.077,h=.004+(j<5?.013:-.001);
      const x=-.048+r*Math.cos(a),z=-.011+r*Math.sin(a),k=rand(-.38,.38);
      add('fold',x,h,z,.029,.0143,.016,tint('#f4deae',rand(.827,1.065)),PI*.5-a+k,rand(-.53,.56),rand(-.145,.227));
    }
    scatterHerbs(add,-.068,.031,-.023,.032,12);
  }
  function cheungFun(add){
    add('dinnerChina',-.048,-.015,-.009,.112,.047,.112,'#f1f2e7');
    add('cyl36',-.048,-.003,-.011,.082,.003,.078,'#7e3512');
    for(let j=0;j<5;j++){
      const z=-.069+.029*j,w=.089-Math.abs(j-2)*.011;
      for(let side of [-1,1]){
        const x=-.047+side*w*.531,turn=.054*j-.157;
        add('roll',x,.013,z,w*.503,.016,.0151,tint('#f6ecce',rand(.917,1.083)),turn,.032,rand(-.065,.074));
        add('crumb',x,.0273,z,w*.367,.004,.0074,'#ddac6a',turn);
        if(j%2===0)add('roast',x-.009,.026,z,.0081,.005,.0067,'#bd7b48',turn);
      }
    }
    scatterHerbs(add,-.038,.031,-.025,.038,23);
  }
  function clayRice(add,bibimbap=false){
    const x=-.048,z=-.011,c=bibimbap?'#362f2a':'#ac5c2f';
    add('leafBowl',x,.002,z,.104,.077,.104,c);
    add('potRim',x,.038,z,.105,.008,.105,bibimbap?'#282329':'#d19b60');
    add('cyl36',x,.019,z,.085,.015,.084,'#dcc491');
    for(let j=0;j<41;j++){
      const a=TAU*(j+.54)/41,r=rand(.037,.076),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
      const col=bibimbap?['#b35323','#e68932','#cfad77','#6a8024','#9a4b28']:['#a83011','#ba5f33','#7b2611','#bf7736','#682a0c'];
      if(bibimbap){
        add('bananaPepper',u,.028+.0042*Math.sin(4*a),v,.021,.0054,.0042,col[Math.floor(5*j/41)],-a);
      }else if(j%4===0){
        add('cyl12',u,.032,v,.0109,.009,.012,col[j%5],-a,.201,-.271);
        add('crumb',u,.038,v,.005,.003,.005,'#eee1b8');
      }else add('roast',u,.028,v,.012,.008,.011,col[j%5],a,.399);
    }
    add('friedEgg',x,.036,z,.048,.0042,.049,'#ffedbf');
    add('crumb',x-.007,.043,z,.021,.011,.0215,'#ee9b11');
    vegetableServings(add,x-.02,.025,z-.06,.73);
    scatterHerbs(add,x-.023,.045,z+.029,.023,14);
  }
  function grillPlate(add){
    add('dinnerChina',-.043,-.015,-.009,.112,.047,.112,'#f2f2ec');
    for(let j=0;j<5;j++){
      let z=-.07+j*.028,x=-.035,theta=rand(-.045,.057);
      add('cyl8',x,.012,z,.0019,.238,.0019,'#cfac78',theta,0,PI*.5);
      for(let k=0;k<6;k++){
        let u=x-.069+.021*k,v=z-(u-x)*Math.sin(theta);
        const col=k===2&&j%2===0?'#9b9826':k===4&&j%2===1?'#c93116':k%2?'#71300d':'#ae5619';
        add('roast',u,.013,v,.011,.011,.0126,tint(col,rand(.7,1.213)),theta,rand(-.371,.27),.058);
        add('crumb',u+.002,.023,v-.002,.003,.0008,.0017,'#4e270f',theta+.67);
        add('crumb',u-.002,.024,v+.001,.002,.0009,.0014,'#ffe8b5',theta-.732);
      }
    }
    scatterHerbs(add,-.069,.025,-.011,.052,12);
  }
  function crispChicken(add){
    if(!protos.has('tender0')){
      for(let j=0;j<3;j++){
        const key='tender'+j;
        culinaryForm(key,26,16,(x,y,z)=>{
          const crisp=Math.sin(x*35+y*39-z*24+j*2.1)*Math.sin(52*z+12*x-31*y);
          const coarse=.091*Math.sin(9*z+5*x+j*.67)+.086*Math.cos(10*z-4.71*y);
          const fry=1+coarse+.113*crisp;
          return [signedPow(x,.61)*fry+.184*Math.sin(z*3.21+j*.41),
            signedPow(y,.64)*fry+.14*z*z,signedPow(z,.66)*(.991+.023*crisp),
            crisp>.39?'#fff1ad':crisp<-.366?'#b86022':'#f2b65e'];
        });
        isMealTag[key]=3;
      }
      culinaryForm('tomatoDrop',23,9,(x,y,z)=>[x,y+.143*Math.cos(z*5),z*(.947+.29*x)]);
    }
    for(let j=0;j<3;j++){
      const x=-.056+j*.035,z=-.022-(j===1?.011:0),yaw=-.066+j*.061;
      add('tender'+j,x,.011,z,.0151,.0121,j===1?.052:.048,'#ffdeba',yaw,.013,-.03+j*.071);
      for(let i=0;i<63;i++){
        const v=rand(-.042,.042),u=rand(-.013,.013),h=Math.max(.03,1-(u/.016)**2-(v/.055)**2);
        add('morsel',x+u+v*yaw,.013+.0101*Math.sqrt(h),z+v,rand(.0013,.003),rand(.0013,.0029),rand(.0011,.0032),
          pick(['#c47724','#e59436','#ffe096','#f1be5c']),rand(-2.67,2.67),rand(-1,1),rand(-1,1),3);
      }
    }
    add('chilliCup',-.033,.0037,.061,.031,.024,.029,'#faf4ee');
    add('tomatoDrop',-.033,.0098,.061,.0257,.00346,.0238,'#c02b16',.035,0,0,3);
    for(let j=0;j<5;j++)add('tomatoDrop',-.048+j*.006,.0128,.058,.0041,.0021,.014,'#db3114',-.214,0,0,3);
  }
  function ricePlate(add,choice){
    const rice=choice!==11&&choice!==14;
    add('dinnerChina',-.046,-.014,-.012,.117,.048,.117,'#f3efe6');
    if(rice)steamedRice(add,-.091,-.023,.051,.063,.029);
    const tone=choice===10?'#652218':choice===11?'#673319':choice===5?'#834221':choice===2?'#b52d11':'#667927';
    if(choice!==14)add('crumb',-.005,-.007,-.021,.049,.0072,.072,tint(tone,.614));
    if(choice===11||choice===14){
      for(let j=0;j<27;j++){
        let x=rand(-.126,-.087),z=rand(-.051,.021);
        add('cracker',x,.002+j*.00069,z,.005,.0043,.036,tint('#e8ab53',rand(.742,1.125)),rand(-.549,.33),rand(-.353,.4));
      }
      if(choice===14){crispChicken(add);return}
      add('roast',-.011,.009,-.022,.043,.015,.064,'#703116',.332);
      for(let j=0;j<7;j++)add('crumb',-.012+.0028*(j-3),.023,-.02+(j-3)*.013,.029,.003,.0013,'#3a1c0e',-.078);
      add('crumb',.006,.029,.012,.019,.004,.014,'#8a5530');
    }else{
      for(let j=0;j<30;j++){
        const a=j*2.4,d=Math.sqrt((j+.5)/30),u=-.01+.042*d*Math.sin(a),v=-.021+.057*d*Math.cos(a),h=.005+.017*(1-d);
        let base=choice===2&&j%3!==1?'#ffbc36':choice===5&&j%6===0?'#579227':choice===3?pick(['#26632e','#ddce88','#94b635','#d78027']):tone;
        if(choice===10){
          add('bananaPepper',u,h,v,.026,.008,.007,tint('#8d4417',rand(.64,1.384)),a);
          add('bananaPepper',u,h+.0045,v,.024,.0036,.004,'#c8852d',a);
        }else if(choice===3&&j%4===0){
          add('pakChoi',u,h,v,.023,.009,.018,'#cbdb9e',a);
        }else add(j%3===0?'crumb':'roast',u,h,v,.014,.009,.012,tint(base,rand(.663,1.23)),a,rand(-.41,.3),rand(-.53,.65));
      }
      scatterHerbs(add,-.021,.027,-.019,.029,14);
    }
    vegetableServings(add,-.078,.003,.058,.958);
  }
  function plateMeal(add,choice){
    switch(choice){
      case 0:hainanLunch(add);break;
      case 1:braisedBowl(add);break;
      case 4:case 9:noodleLunch(add,choice===9);break;
      case 6:dumplingPlate(add);break;
      case 7:case 12:clayRice(add,choice===12);break;
      case 8:cheungFun(add);break;
      case 13:grillPlate(add);break;
      default:ricePlate(add,choice);
    }
  }



  const inherited=material?.onBeforeCompile;
  const cacheKey=material?.customProgramCacheKey?.()||'';
  mat.meal.customProgramCacheKey=()=>cacheKey+'-dining-1';
  mat.meal.onBeforeCompile=(shader,renderer)=>{
    inherited?.call(mat.meal,shader,renderer);
    shader.uniforms.lifeCondiments={value:sauceField};
    shader.vertexShader='attribute vec4 culinary;uniform vec4 lifeCondiments[24];varying float servingGloss;varying vec3 pastry;varying vec4 ingredient;\n'+shader.vertexShader;
    shader.fragmentShader='varying float servingGloss;varying vec3 pastry;varying vec4 ingredient;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=servingGloss;');
    shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      servingGloss=culinary.y;ingredient=culinary;pastry=position; vec3 shift=vec3(0.);
      if(culinary.w>=0. && position.x>.066 && position.z<.108 && (culinary.x<.5||culinary.x==6.||culinary.x==7.)){
        bool broth=position.z<.001;
        vec2 point=position.xz-(broth?vec2(.127,-.056):vec2(.13,.058));
        vec4 angle=lifeCondiments[int(culinary.w+.1)];
        float phase=angle.w+length(point)*178.;
        float damp=broth?1.:.392;
        shift.y=damp*(dot(angle.xy,point)+angle.z*sin(phase));
        if(culinary.x==7.&&length(point)>(broth?.048:.04)){
          float slope=broth?8.46:13.22;
          shift.xz=point*clamp(slope*shift.y,-.135,.047);
        }
        vec2 gradient=angle.xy+angle.z*178.*cos(phase)*point/max(.002,length(point));
        objectNormal.xz-=objectNormal.y*gradient*damp;
      }
    `).replace('#include <begin_vertex>','#include <begin_vertex>\n transformed+=shift;');

    contactLighting(shader);followMeal(shader);
  };
  const root=new T.PlaneGeometry(.681,.501);
  root.rotateX(-Math.PI/2);
  function serve([x,y,z],yaw=0,choice=11){
    if(sauceControl.count>=24)throw Error('单个餐厅最多配置 24 份展示餐。');
    const result=mealTray({yaw,pt:(x,y,z)=>[x,y,z]},x,y-.0076,z,choice);
    if(shadowMap){
      const sm=new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity:.55,depthWrite:false});
      const shadow=new T.Mesh(root,sm);shadow.position.set(x,y+.001,z);shadow.rotation.y=yaw;
      shadow.renderOrder=1;loose.add(shadow);result.shadow=shadow;
    }
    return result;
  }
  function seat(s){
    if(!Number.isFinite(s.posture?.deskY)||!Number.isFinite(s.posture?.deskEdge))return false;
    s.dining=s.posture.deskEdge+.170;s.dineHere=haveLunch;s.roomForMeal=roomForMeal;return true;
  }
  function handoff({cook,tray,base,yaw}){
    const [x,y,z]=[0,base[1],0],ground=0,c=Math.cos(yaw),s=Math.sin(yaw);
    const f={yaw,pt:(u,h,v)=>[base[0]+u*c+v*s,h,base[2]+v*c-u*s]};
    const stop=.433,origin=-.465,leave=-.132;
    const local=offset=>f.pt(x,y+.982,z+offset),position=offset=>world(local(offset));
    const [handY,reach]=({0:[1.013,.195],1:[1.016,.179],2:[1.019,.193],4:[1.019,.193],5:[1.007,.188]})[cook.type];
    const push=.322,grab=.665,speed=(leave-origin)*2/push;
    let time=-1,pose=null,released=false;
    const smooth=t=>{const s=clamp(t);return s*s*(3-2*s)};
    cook.serveAt=()=>pose;
    tray.enabled=false;tray.mesh.visible=false;
    const waiting=position(origin),initialFacing=tray.mesh.quaternion.clone();
    const vec=p=>({x:p[0],y:p[1],z:p[2]});
    animations.push((dt,elapsed,camera)=>{
      if(time<0){
        if(tray.enabled===false){
          const p=camera?.position||cook;
          const show=(p.x-cook.x)**2+(p.z-cook.z)**2<14.8**2&&Math.abs(p.y-cook.y)<3.91;
          tray.mesh.visible=show;
          if(show)tray.mesh.position.fromArray(waiting);
          if(tray.shadow){
            tray.shadow.visible=show;
            if(show){tray.shadow.position.set(waiting[0],y+ground+.9315,waiting[2]);tray.shadow.material.opacity=.603}
          }
        }
        return;
      }
      time+=dt;
      const phase=clamp((time-grab)/push),slide=phase*phase;
      const fade=smooth((time-grab-push)/.406);
      const t=lerp(origin,leave,slide);
      const palm=(side)=>world(f.pt(x+side*(.119+.02*fade),y+handY+.091*fade,z+t-reach-.157*fade));
      const weight=smooth((time-.02)/.372)*(1-smooth((time-grab-push-.036)/.493));
      pose={left:palm(1),right:palm(-1),weight};
      if(!released){
        const at=position(t);
        if(time>0){
          tray.mesh.visible=true;
          tray.mesh.position.fromArray(at);
          if(tray.shadow){tray.shadow.visible=true;tray.shadow.position.set(at[0],y+ground+.9315,at[2]);tray.shadow.material.opacity=.603}
        }
        if(phase>=1){
          released=true;tray.enabled=true;tray.mesh.visible=true;tray.reset?.();
          if(tray.body){
            tray.body.setTranslation(vec(at),true);
            tray.last.fromArray(at);
            tray.body.setLinvel({x:speed*Math.sin(f.yaw),y:0,z:speed*Math.cos(f.yaw)},true);
          }else tray.mesh.position.fromArray(position(stop));
        }
      }
      if(time>grab+push+.55){pose=null;time=-1}
    });
    return quickReturn(tray,{
      when:()=>time<0&&tray.enabled===false,
      resetTake:()=>{
        time=-1;pose=null;released=false;tray.enabled=false;tray.meal?.refill?.();tray.resetFluid?.();tray.reset?.();
        tray.mesh.visible=false;tray.mesh.position.fromArray(waiting);tray.mesh.quaternion.copy(initialFacing);
        if(tray.shadow)tray.shadow.visible=false;
      },
      action:()=>{
        if(tray.enabled)return '请在台面拿取餐盘';
        if(time>=0)return '师傅正在递餐';
        time=0;return '师傅正在递餐，托盘滑到面前就能端走。';
      }
    });
  }

  const update=(dt,t,camera)=>{for(const f of animations)f(dt,t,camera)};
  return {serve,seat,handoff,collect,diner:(a,choice)=>diner(a,choice,mat.meal),update,material:mat.meal};
}
