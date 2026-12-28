import sites from './sites.json';
import {TAU,rand,clamp} from '../science/kit.js';
import {wideBeam} from './course.js';
const logTone=0xc59c6d,fastener=0x989894;

function timberMaterial(k){
 const T=k.T,tex=k.materials.tex;
 const wood=document.createElement('canvas');wood.width=256;wood.height=512;
 const ctx=wood.getContext('2d'),noise=rand(47695);ctx.fillStyle='#f2f0ed';ctx.fillRect(0,0,256,512);
 for(let i=0;i<460;i++){
    let x=256*noise(),a=noise()*6.28,b=noise()*6.28,w=noise()**3*3+.33;
    ctx.strokeStyle=i%4?'rgba(99,74,42,'+(.031+noise()*.136)+')':'rgba(255,255,255,.347)';
    ctx.lineWidth=w;ctx.beginPath();
    for(let y=-8;y<=520;y+=4)ctx.lineTo(x+Math.sin(y/81.487+a)*2.36+Math.sin(y/16.297+b)*.705+noise()*.27,y);
    ctx.stroke()
 }
 for(let j=0;j<8;j++){
    ctx.save();ctx.translate(noise()*256,noise()*512);ctx.rotate(noise()*.25-.125);
    for(let i=6;i>=1;i--){ctx.beginPath();ctx.ellipse(0,0,i*.86,i*2.12,0,0,TAU);
      ctx.strokeStyle='rgba(105,73,39,'+(.27-.026*i)+')';ctx.lineWidth=.733;ctx.stroke()}
    ctx.fillStyle='rgba(112,66,19,.25)';ctx.fill();ctx.restore()
 }
 const grain=new T.CanvasTexture(wood);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.colorSpace=T.SRGBColorSpace;
 grain.anisotropy=8;k.materials.own.push(grain);
 k.materials.surface('post','圆木扶架',.719,.035,[1.25,1.27,1.35],{map:grain,normalMap:tex.concreteN,normalScale:new T.Vector2(.137,.132)},[.841,2.578]);
 k.materials.surface('seatMat','橡胶秋千与包边',.843,.012,[1,1,1],{normalMap:tex.pebbleN,normalScale:new T.Vector2(.286,.274)});
 k.materials.surface('cord','编织缆绳',.874,.01);
 const chips=document.createElement('canvas');chips.width=chips.height=512;
 let c=chips.getContext('2d'),rnd=rand(983);c.fillStyle='#564630';c.fillRect(0,0,512,512);
 const shades=['#7f543e','#a28569','#a48666','#bd9a73','#9e744e','#775130','#bdab94','#977056'];
 for(let i=0;i<8486;i++){
   let x=rnd()*512,y=rnd()*512,w=1.9+rnd()*10,h=.87+rnd()*3.8,angle=(rnd()-.5)*6.28;
   c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=shades[Math.floor(rnd()*shades.length)];
   c.beginPath();c.moveTo(-w,.36*h);c.lineTo(-w*.19,-h);c.lineTo(w,-h*.31);c.lineTo(w*.75,h);c.lineTo(.4*w,h*.55);c.fill();
   c.fillStyle='#eadfcc3e';c.fillRect(-w*.45,-h*.4,w*.93,.77);c.restore()
 }
 let map=new T.CanvasTexture(chips);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;
 k.materials.own.push(map);
 k.materials.surface('chips','木屑安全垫',.889,.014,[1.09,1.068,1.045],{map,normalMap:tex.pebbleN,normalScale:new T.Vector2(.715,.714)},[1.15,1.15],false)
}
function log(k,p,q,r,tone=logTone,solid=true,ratio=1){
 k.beam('post',p,q,r,tone,ratio,12);
 if(!solid)return;
 let a=new k.T.Vector3(...p),b=new k.T.Vector3(...q),dir=b.clone().sub(a),h=dir.length();
 const quaternion=new k.T.Quaternion().setFromUnitVectors(new k.T.Vector3(0,1,0),dir.normalize());
 k.out.colliders.push({center:a.lerp(b,.5).toArray(),quaternion,size:[r*1.71,h,r*1.71]})
}
function pit(k,pad){
 const [x,z,r,h]=pad;
 const p=(a,R,y)=>[x+Math.cos(a)*R,h+y,z+Math.sin(a)*R];
 const uv=v=>[(v[0]-x)/1.31,(v[2]-z)/1.31];
 const n=96;
 for(let i=0;i<n;i++){
    const a=TAU*i/n,b=TAU*(i+1)/n,q=p(a,r-.023,.012),v=p(b,r-.023,.012),o=[x,h+.012,z];
    k.face('chips',o,v,q,q,0xf2f1ec,[...uv(o),...uv(v),...uv(q),...uv(q)]);
    const m=TAU*(i+.5)/n;
    const u=p(m,r-.041,0);
    if((i>18&&i<29)||i>43&&i<54||i<3||i>92)continue;
    k.shape('post','cyl1_10',[u[0],h-.072+k.rnd()*.027,u[2]],[.127,.26,.127],k.pick([0x9b744b,0xa67954,0xbd9166]));
    if(i%3===0)k.shape('post','cyl1_10',[u[0],h+.069,u[2]],[.101,.021,.101],0xd9b88d)
 }
}
function chain(k,pivot,x,L){
 const T=k.T;
 const link=new T.TorusGeometry(.0127,.00326,5,10);
 link.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(link.attributes.position.count*3).fill(1),3));
 let n=Math.ceil(L/.035),m=new T.InstancedMesh(link,k.mat.rivets,n),tmp=new T.Object3D();
 m.name='秋千 · 交错镀锌链环';m.castShadow=false;m.receiveShadow=true;
 for(let i=0;i<n;i++){
    tmp.position.set(x,-(i+.5)*L/n,0);
    tmp.rotation.set(0,(i%2)*Math.PI/2+.37,0);tmp.scale.set(1,1.74,1);tmp.updateMatrix();
    m.setMatrixAt(i,tmp.matrix);m.setColorAt(i,k.color(i%5===0?0xa2a39e:0xc5c5c1))
 }
 m.computeBoundingSphere();pivot.add(m)
}
function swings(k){
 const [x,z,,ground]=sites.pads.swing,yaw=.221;
 const a=k.axis(x,z,x+Math.cos(yaw),z-Math.sin(yaw)),H=ground+2.713;
 const top=u=>a.at(u,H,0);
 const root=new k.T.Group();root.name='双人秋千';root.position.set(x,H,z);root.rotation.y=yaw;k.group.add(root);
 k.nearby(x,z,'park',()=>{
    log(k,top(-2.924),top(2.924),.139,0xc99d72);
    for(let s of [-1,1]){
      let u=s*2.373;
      for(let t of [-1,1]){
        log(k,a.at(u+.08*s,ground-.1,t*1.416),a.at(u,H+.083,0),.117,0xbd9567,true,.924);
        k.beam('web',a.at(u+.08*s,ground-.018,t*1.381),a.at(u+.08*s,ground+.158,t*1.297),.128,0x635a4f,1,12)
      }
      log(k,a.at(u+.046*s,H-1.273,.64),a.at(u+.046*s,H-1.273,-.64),.044,0xaf8760,false);
      k.beam('enamel',top(u-.13),top(u+.13),.153,0x8e7d6e,1,12)
    }
 });
 let all=[];
 for(let s of [-1,1]){
   let f=s*.942,L=2.198;
   const pivot=new k.T.Group();pivot.name='秋千 · '+(s<0?'东':'西');pivot.position.x=f;root.add(pivot);
   for(let i of [-1,1]){
      k.beam('rivets',top(f+i*.255-.038),top(f+i*.255+.038),.154,fastener,1,12);
      chain(k,pivot,i*.255,L-.018)
   }
   k.under(pivot,()=>{
      k.shape('seatMat','cyl1_22',[0,-L,0],[.293,.078,.225],0x2c302b);
      k.shape('seatMat','cyl1_22',[0,-L+.038,0],[.263,.014,.195],0x3c3f3c);
      for(let i of [-1,1]){
         k.shape('rivets','cyl1_6',[i*.243,-L+.041,0],[.027,.029,.027],0xb0b1ad);
         k.shape('rivets','box',[i*.256,-L,0],[.074,.056,.103],0x89897f)
      }
   });
   let slot={x:0,z:0,y:0,a:Math.PI-yaw,label:'坐上秋千'},angle=0,speed=0,rider=null;
   let body={pivot,size:[.578,.086,.425],offset:[0,-L,0],active:false,parkWhenClosed:true};
   const position=()=>{
      const [u,y,v]=a.at(f,H-Math.cos(angle)*L+.046,-Math.sin(angle)*L);
      slot.x=u;slot.y=y;slot.z=v;pivot.rotation.x=angle
   };position();
   slot.when=p=>{
     if(p.seat===slot&&rider!==p){
       rider=p;
       if(Math.abs(speed)<.25)speed-=.478
     }
     return Math.abs(speed)<1.47||p.seat===slot
   };
   k.out.kinematics.push(body);k.out.seating.push(slot);
   let handle=a.at(f,ground+1.586,.061);
   k.interact(handle,'轻推秋千',()=>{
      if(!rider)speed=clamp(speed+(speed<0?-.754:.754),-1.52,1.52);
      return '松手后，秋千会慢慢停下。'
   },1.692);
   const focus=[slot.x,slot.y+.288,slot.z],pos=a.at(f,ground,1.514);
   const motion=(dt)=>{
      if(rider&&rider.seat!==slot)rider=null;
      if(Math.abs(angle)+Math.abs(speed)<.00024){angle=speed=0;position();return}
      // Damped physical pendulum, integrated in substeps. The rubber pad,
      // contact cuboid and seated camera follow the same rigid suspension.
      let steps=Math.min(32,Math.max(1,Math.ceil(dt*147))),step=Math.min(dt,.188)/steps;
      for(let j=0;j<steps;j++){
        speed+=(-9.81/L*Math.sin(angle)-speed*(rider?.194:.289)-.071*speed*Math.abs(speed))*step;
        angle+=speed*step
      }
      body.active=true;position()
   };
   all.push(motion);k.out.samples.swings.push({pos,focus,handle,slot,body,motion})
 }
 k.animate((dt,_t,u,_h,v)=>{
   root.visible=(u-x)**2+(v-z)**2<153**2;
   for(let fn of all)fn(dt)
 })
}
function ropeNet(k){
 const [x,z,,g]=sites.pads.net,postTop=g+4.417,n=14;
 const at=(a,r,h)=>[x+r*Math.cos(a),g+h,z+r*Math.sin(a)];
 const radius=h=>3.531-.816*h;
 k.nearby(x,z,'park',()=>{
   log(k,[x,g-.158,z],[x,postTop,z],.134,0xc29556,true,.89);
   k.beam('web',[x,postTop-.097,z],[x,postTop+.016,z],.142,0x615547,1,12);
   for(let j=0;j<n;j++){
      const a=j*TAU/n;
      let last=at(a,radius(.03),.03);
      for(let ring=1;ring<=9;ring++){
        let h=.341*ring,r=radius(h),t=at(a,r,h),offset=TAU/(n*2),q=at(a+offset,r*Math.cos(offset),h-.041);
        const tone=ring<5?0xd8d2be:ring<8?0xb66d54:0x925c45;
        k.beam('cord',last,t,.0187,tone,1,6);
        k.beam('cord',t,q,.0143,tone,1,6);
        k.beam('cord',q,at(a+offset*2,r,h),.0143,tone,1,6);
        k.shape('cord','shrub',t,[.084,.076,.078],ring%3===1?0x79553c:0x9c856c);
        if(ring<=6&&j%2===0){
          const u=at(a+offset,radius(h-.341)*Math.cos(offset),h-.377);
          k.beam('cord',u,q,.0127,tone,1,6)
        }
        last=t
      }
      k.beam('cord',last,at(a,.093,4.352),.016,0xd5cdb4,1,6);
      k.beam('rivets',at(a,3.52,.005),at(a,3.52,.138),.041,0xa9a29a);
      k.beam('rivets',at(a,.126,4.214),at(a,.138,4.379),.02,0xc2ac8c)
   }
 });
 const A=.736,offset=radius(0)+.431;
 const sample={pos:at(A,offset+.487,.024),focus:at(A,radius(.97),1.023)};
 k.out.samples.net=sample;
 let sensed=[0,0,0],az=A;
 function climb(p,dt,go,side,run){
    const h=p.feet.y-g;
    if(h<-.27||h>2.789||p.input.down.has('Space')||p.held||p.swim||p.fly||p.bike){p.guide=null;return}
    const v=p.vel,dh=clamp(h+go*(run?1.07:.716)*dt,0,2.428)-h;
    if(h<.055&&go<-.24){p.guide=null;return}
    const r=radius(h)+.378;
    az+=side*dt*.817/r;
    const dx=x+r*Math.cos(az)-p.feet.x,dz=z+r*Math.sin(az)-p.feet.z;
    v.y=clamp(dh/dt,-1.41,1.15);
    v.x=clamp(dx*7.5-Math.sin(az)*side*.812,-1.68,1.68);
    v.z=clamp(dz*7.5+Math.cos(az)*side*.812,-1.68,1.68)
 }
 k.out.interact.push({pos:sensed,mobile:true,reach:2.551,label:()=>sensorActive?'松开攀爬网':'抓住攀爬网',
    when(p){
      sensorActive=p.guide===climb;
      if(p.fly||p.swim||p.bike||p.held||p.seat||p.game)return false;
      const h=p.feet.y-g,th=Math.atan2(p.feet.z-z,p.feet.x-x);
      const dist=Math.hypot(p.feet.x-x,p.feet.z-z);
      if(!sensorActive&&(h>1.08||h<-.28||dist<3.2||dist>5.13))return false;
      const aim=clamp(h+1.11,.97,3.44);
      sensed.splice(0,3,...at(th,radius(aim),aim));return true
    },
    action(p){
      if(p.guide===climb){p.guide=null;return '松手'}
      az=Math.atan2(p.feet.z-z,p.feet.x-x);p.guide=climb;
      return '前后攀爬，左右横移。再次交互可松手。'
    }
 });
 let sensorActive=false
}
export function exercise(k){
 timberMaterial(k);pit(k,sites.pads.net);pit(k,sites.pads.swing);swings(k);ropeNet(k);runnel(k);stepping(k);
 const [x,z,,g]=sites.pads.net;
 const camera=[x+2.11,k.H(x+2.11,z+7.07)+1.65,z+7.07];
 k.spawn('林下儿童乐园',camera,[x,g+1.54,z],'走近绳网可攀爬，秋千可以坐下或轻推。','公园')
}

// The short crossing in the playground follows the wash in the meadow.
// Its ends are sampled from the same triangulated ground used by walking.
function runnel(k){
 const start=[1016.14,-416.56],end=[1023.18,-420.11],a=k.axis(...start,...end);
 const terrain=(u,v=0)=>{let [x,,z]=a.at(u,0,v);return k.H(x,z)};
 const y=u=>terrain(0)*(1-u/a.L)+terrain(a.L)*u/a.L;
 let lift=.094;
 for(let j=0;j<=25;j++)for(let s of [-.795,0,.795]){
   const u=j*a.L/25;lift=Math.max(lift,terrain(u,s)-y(u)+.024)
 }
 const floor=u=>y(u)+lift;
 const W=1.642,deck=(u,h,v)=>a.at(u,floor(u)+h,v);
 const floorEnds=[[-1.254,terrain(-1.254)+.012],[0,floor(0)],[a.L,floor(a.L)],[a.L+1.254,terrain(a.L+1.254)+.012]];
 k.nearby(...start,'park',()=>{
    const samples=[];
    for(let i=1;i<floorEnds.length;i++){
      const [l,yl]=floorEnds[i-1],[r,yr]=floorEnds[i],n=Math.ceil((r-l)/.152);
      const A=a.at(l,yl),B=a.at(r,yr),P=(t,h=0,v=0)=>a.at(l+t*(r-l),yl+(yr-yl)*t+h,v);
      k.ramp(A[0],A[2],B[0],B[2],W,yl,yr);
      for(let v of [-.706,-.186,.186,.706])wideBeam(k,'slats',P(0,-.131,v),P(1,-.131,v),.104,.126,0x725338);
      for(let j=0;j<n;j++){
        let u=(j+.5)/n;
        let p=P(u,-.039);
        k.shape('post','box',p,[(r-l)/n-.004,.078,W],k.pick([0x9b734f,0xa67f59,0x967659,0x987654]),a.a,0,Math.atan2(yr-yl,r-l));
        if(j%4===1)samples.push(P(u));
        for(let v of [-.705,.705])k.shape('rivets','cyl1_6',P(u,.002,v),[.007,.006,.007],0xc8b89d)
      }
      samples.push(B)
    }
    k.out.samples.creek=[a.at(floorEnds[0][0],floorEnds[0][1]),...samples];
    for(let side of [-1,1]){
      let v=side*.771;
      for(let j=0;j<=4;j++){
        const u=.07+(a.L-.14)*j/4,bottom=Math.min(-.18,terrain(u,v)-floor(u)-.057);
        log(k,deck(u,bottom,v),deck(u,1.049,v),.062,0xb59069,false,.928);
        k.beam('post',deck(u,1.048,v),deck(u,1.051,v),.056,0xcba372,1,12);
        k.beam('web',deck(u,-.122,v),deck(u,.034,v),.065,0x705d48,1,12)
      }
      for(let h of [.385,.946])log(k,deck(-.12,h,v),deck(a.L+.12,h,v),h>.8?.055:.035,0xb3916e,true);
      wideBeam(k,'slats',deck(-.036,.041,v),deck(a.L+.036,.041,v),.093,.085,0x896747)
    }
 });
 const g=sites.gully,stone=[0x978b79,0x877f69,0x807971,0x9b9282,0xc2aea1,0xa29d90,0xb6ab93,0x66635a];
 for(let j=1;j<g.length;j++){
    let axis=k.axis(...g[j-1],...g[j]);
    k.nearby(...g[j],'metal',()=>{
      for(let b of [-1,1])for(let d=.09;d<axis.L;){
         let u=b*(.714+k.rnd()*.481),[x,,z]=axis.at(d,0,u),h=k.H(x,z),w=.231+k.rnd()*.308;
         k.shape('paver','shrub',[x,h-.019,z],[w,.16+k.rnd()*.16,.324+k.rnd()*.38],k.pick(stone),axis.a+k.rnd()*.39-.192,b*.396+k.rnd()*.14-.07,k.rnd()*.15);
         d+=w*.788
      }
    });
    k.nearby(...g[j],'leaf',()=>{
      for(let i=0;i<21*axis.L;i++){
         let [x,,z]=axis.at(k.rnd()*axis.L,0,k.rnd()*1.496-.748),h=k.H(x,z),w=.046+k.rnd()**2*.187;
         k.shape('paver','shrub',[x,h,z],[w,w*.624,w*(.5+k.rnd()*.48)],k.pick(stone),k.rnd()*TAU,k.rnd()*.51,k.rnd()*.49)
      }
    })
 }
}

// Half-buried rounds edge a ramp of stepping logs in the mulch. Heights
// rise in short steps and use a common bearing surface for each shallow row.
function stepping(k){
 const a=k.axis(1038.14,-433.67,1046.91,-434.774);
 const at=(u,v)=>{let [x,,z]=a.at(u,0,v);return [x,k.H(x,z),z]};
 k.nearby(1042,-434,'park',()=>{
    for(let j=0;j<8;j++){
       const l=Math.sin(j*.5603)*.43;
       const vx=-.195*j;
       const left=.521+l+(j%2)*.091,right=a.L*.71+l-j*.216;
       for(let d=left;d<right;d+=.218){
          let [x,h,z]=at(d,vx),r=.095+.013*k.rnd();
          const y=h+.044+.043*j+.015*k.rnd();
          k.shape('post','cyl1_10',[x,(y+h)*.5-.098,z],[r,y-h+.196,r],k.pick([0x8a603e,0x916a4a,0xad8260,0xa27355]));
          k.shape('post','cyl1_10',[x,y-.006,z],[r*.942,.023,r*.942],k.pick([0xbf9a6d,0xbe8961,0xae895d,0xc69660]))
       }
       for(let d=left;d<right;d+=.79){
          let w=Math.min(right-d,.79),[x,h,z]=at(d+w/2-.064,vx);
          let t=.044+.043*j;
          k.collision(x,h+(t-.16)/2,z,w,t+.19,.197,a.a)
       }
    }
    const b=k.axis(1011.94,-406.12,1019.64,-408.91);
    for(let j=0;j<3;j++){
       let u=.11+2.287*j,v=Math.sin(j*2.37)*.39;
       const p=(d,h)=>{let [x,,z]=b.at(u+d,0,v);return [x,k.H(x,z)+h,z]};
       for(let d of [.202,1.861])log(k,p(d,-.142),p(d,.269),.106,0x80604a);
       log(k,p(0,.249),p(2.093,.249),.104,0xa17958);
       for(let d of [.2,1.86])k.beam('web',p(d-.018,.249),p(d+.016,.249),.107,0x675443)
    }
 })
}
