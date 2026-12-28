// The 32 chairs in the public photo have ribbed upholstery, loop arms,
// a swivelling shell and a polished five-star base. The caster model keeps
// contact with a flat carpet. Inertia and rolling drag are estimates.
import * as T from 'three';
import {D,PI,V,clamp,wrap} from '../src/base.js';
import {frame} from '../gym/frame.js';
import {shift} from './kit.js';
const chrome=0xd5d6d4,rubber=0x222222,offwhite=0xe4e0d6;
const cr=.308,diam=cr*2;
function upholstery(){
 const verts=[],uv=[],tints=[],idx=[],profile=[];
 // Seat-front, raised hips and back. Each weld follows a shallow valley
 // across the grey quilt. The rear of the leather is plain.
 const add=(y,z)=>profile.push([y,z]);
 add(.397,-.185);add(.398,-.217);add(.414,-.244);add(.449,-.249);
 for(let j=0;j<7;j++){
  const z=-.241+j*.056,y=.487-.003*j;
  add(y-.019,z);add(y-.005,z+.006);add(y,z+.03);add(y-.006,z+.049);
 }
 add(.461,.15);add(.481,.18);add(.511,.183);
 for(let j=0;j<8;j++){
  const z=.182+.012*j,y=.513+.051*j;
  add(y,z+.01);add(y+.006,z);add(y+.029,z+.0005);add(y+.046,z+.01);
 }
 add(.922,.282);add(.937,.3);add(.943,.337);add(.932,.361);
 add(.909,.371);add(.697,.315);add(.496,.267);
 add(.425,.241);add(.383,.17);add(.379,.073);add(.395,-.175);
 const N=profile.length;
 const cuts=[-.248,-.242,-.23,-.199,-.101,0,.101,.199,.23,.242,.248];
 for(let i=0;i<cuts.length;i++){
  const x=cuts[i];
  const trim=Math.max(0,Math.abs(x)-.222);
  const soft=trim*trim*23;
  const lip=.014*(x/.25)**4;
  for(let j=0;j<N;j++){
   const [Y,Z]=profile[j];
   const y=Y+(j>3&&j<34?lip-soft:j===68||j===69?-soft:.002);
   const z=Z+(j>=33&&j<68?-lip+soft:0)-.032*(x/.248)**2*Math.max(0,Math.min(1,(y-.472)/.314));
   verts.push(x,y,z);uv.push(x+.5,j/N);
   const rear=j>=69?.319:j>=67?.611:1;
   const quilt=(j>=4&&j<32&&(j-4)%4===0)||(j>=35&&j<67&&(j-35)%4===0)?.694:1;
   const tint=rear*quilt;
   tints.push(tint,tint*(j>68?.971:1),tint*(j>68?.940:1));
   if(i>0){
    const a=i*N+j,c=i*N+(j+1)%N;
    idx.push(a-N,c,a,c,a-N,c-N);
   }
  }
 }
 // The leather side is a sewn-in piece with its own normal and grain.
 const caps=verts.length/3;
 for(const side of [0,(cuts.length-1)*N])for(let j=0;j<N;j++){
  const k=(side+j)*3;
  verts.push(verts[k],verts[k+1],verts[k+2]);uv.push(verts[k+2],verts[k+1]);
  const tone=j<69?.756:.384;
  tints.push(tone,tone*.991,tone*.979);
 }
 const fixed=profile.map(([y,z],j)=>new T.Vector2(z+(j>=33&&j<68?-.00355:0),y+(j>3&&j<34?.00355:j===68||j===69?-.0104:.002)));
 for(const [a,b,c]of T.ShapeUtils.triangulateShape(fixed,[])){
  const n=caps+N;
  idx.push(caps+a,caps+b,caps+c,n+a,n+c,n+b);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setAttribute('color',new T.Float32BufferAttribute(tints,3));
 g.setIndex(idx);g.computeVertexNormals();
 return g;
}
function model(k,origin,dir,b,row,col){
 const f=frame(k,origin,dir),{ctr,p,pt,beam}=f;
 const base=new T.Group(),shell=new T.Group(),casters=[];
 const set=(o,yaw)=>{
  o.position.set(origin[0],b,origin[1]);o.rotation.y=yaw;k.getZone().add(o);
 };
 set(base,dir);set(shell,dir);
 const heel=k.bind(base,()=>{
  k.cyl(origin,b+.245,.035,.261,chrome,'filmChrome');
  k.cyl(origin,b+.186,.045,.149,0xa5a6a7,'filmChrome');
  for(const [h,c]of [[.261,0x454243],[.268,0xcccdcb],[.329,0x656767]])k.cyl(origin,b+h,.044,.005,c,'filmChrome');
  k.cyl(origin,b+.172,.057,.054,0x6c6b69,'alum');
  for(let i=0;i<5;i++){
   const a=2*PI*i/5+.119;
   const u=.274*Math.sin(a),v=.274*Math.cos(a);
   beam(u*.099,b+.174,v*.099,u,b+.089,v,.016,chrome,'filmChrome');
   beam(u*.092,b+.159,v*.092,u,b+.083,v,.013,0x838581,'filmChrome');
   const p0=p(u,v);
   k.cyl(p0,b+.078,.021,.048,0xa1a19f,'filmChrome',false,false,'tube');
   k.cyl(p0,b+.061,.024,.034,0x484845,'rubber',false,false,'tube');
   // Caster direction is independent of the rotating shell. Each fork
   // steers about the vertical axis. The twin treads rotate on their axle.
   const axle=new T.Group();
   base.add(axle);axle.position.set(u,.031,v);axle.rotation.order='YXZ';axle.rotation.y=a;
   const dx=Math.cos(a),dz=Math.sin(a);
   const skin=k.bind(axle,()=>{
    const spoke=(s,t,r,col,m,height=0,kind='tube')=>beam(u+s*dx,b+.031+height,v-s*dz,u+t*dx,b+.031+height,v-t*dz,r,col,m,kind);
    spoke(-.034,.034,.019,0x71726f,'filmChrome');
    for(const sign of [-1,1]){
     spoke(sign*.008,sign*.03,.031,0x222324,'rubber',0,'round');
     spoke(sign*.0295,sign*.032,.023,0x303130,'rubber',0,'round');
    }
    spoke(-.035,.035,.009,0xbfc1be,'filmChrome');
    spoke(-.035,.035,.002,0xb5b4b1,'filmChrome',.014);
   });
   casters.push({axle,skin});
  }
  k.shadow(origin,b-.008,.919,.937,dir);
 });
 const body=k.bind(shell,()=>{
  ctr(0,b+.36,.022,.312,.042,.258,0x3f3d3d,'alum');
  beam(.076,b+.351,.024,.168,b+.333,-.029,.009,0x777979,'alum');
  ctr(.191,b+.333,-.032,.075,.021,.046,0x303132,'rubber');
  const c=[0xc7c4bc,0xc9c5bc,0xc9c6bf,0xc4c2bd,0xbebdb8][(row*3+col*9)%5];
  k.primitive('quilt',origin,b,1,1,1,c,'filmLeather',dir);
  for(const sign of [-1,1]){
   const x=.266*sign;
   beam(.194*sign,b+.423,-.074,x,b+.443,-.09,.011,chrome,'filmChrome');
   beam(.194*sign,b+.427,.186,x,b+.448,.168,.011,chrome,'filmChrome');
   beam(x,b+.444,-.09,x,b+.653,-.12,.011,0xb2b2ad,'filmChrome');
   beam(x,b+.44,.168,x,b+.653,.194,.011,0xb8b8b2,'filmChrome');
   ctr(x,b+.654,.034,.033,.015,.322,0xc2c2be,'filmChrome');
   ctr(x,b+.661,.034,.024,.007,.296,0xcecec9,'alum');
   beam(.246*sign,b+.448,-.22,.246*sign,b+.422,.176,.005,offwhite);
   for(const z of [-.072,.161])beam(.26*sign,b+.46,z,.278*sign,b+.46,z,.012,0x767c78,'alum');
   beam(.246*sign,b+.423,.176,.246*sign,b+.469,.219,.005,offwhite);
   beam(.246*sign,b+.469,.219,.246*sign,b+.903,.318,.005,offwhite);
   beam(.246*sign,b+.902,.318,.246*sign,b+.933,.336,.005,offwhite);
  }
  beam(-.239,b+.935,.334,.239,b+.935,.334,.004,offwhite);
 });
 const obstacles=[
  {pivot:shell,size:[.487,.563,.434],offset:[0,.329,.011],active:false,parkWhenClosed:true},
  {pivot:shell,size:[.474,.343,.056],offset:[0,.743,.283],active:false,parkWhenClosed:true},
 ];
 k.kinematics.push(...obstacles);
 k.seat(origin,b,-dir,'在放映厅就座',.471);
 const s=k.seating.at(-1);
 s.separateAudience=true;
 s.lottery={x:-202.36+col*.569+(col>3?.657:0),z:-27.31+1.126*row,y:b-.007+k.ground+.457,a:0,label:'坐在放映厅',retired:true};
 s.mobile=true;s.row=row;s.col=col;
 return {base,shell,heel,body,casters,obstacles,s,row,col,x:s.x,z:s.z,yaw:dir,home:[s.x,s.z,dir],vx:0,vz:0,w:0};
}
function sync(c){
 const {base,shell,heel,body,s,x,z,yaw,obstacles}=c;
 if(Math.abs(x-s.x)+Math.abs(z-s.z)+Math.abs(yaw+s.a)<.00003)return;
 const dx=x-s.x,dz=z-s.z,ds=Math.hypot(dx,dz);
 if(ds>1e-6){
  const angle=Math.atan2(dx,dz)-base.rotation.y;
  for(const {axle,skin} of c.casters){
   let d=wrap(angle-axle.rotation.y);
   if(d>PI*.5)d-=PI;
   if(d<-PI*.5)d+=PI;
   axle.rotation.y=wrap(axle.rotation.y+d*(1-Math.exp(-ds/.023)));
   axle.rotation.x=wrap(axle.rotation.x+Math.cos(angle-axle.rotation.y)*ds/.031);
   skin.dirty=true;
  }
 }
 base.position.x=shell.position.x=s.x=x;
 base.position.z=shell.position.z=s.z=z;
 shell.rotation.y=yaw;s.a=-yaw;
 heel.dirty=body.dirty=true;
 const q=c.push?.pos;
 if(q){q[0]=x+.321*Math.sin(yaw);q[2]=z+.321*Math.cos(yaw);}
 for(const wall of obstacles)wall.active=true;
}
const arm=()=>({x:V(),y:V(),position:V(),S:V(),bend:V(),shape:'grip',next:'rest',blend:.167,sleeve:true,scale:1});
function rolling(k,cells,b,outline){
 const floor=k.ground+b;
 const walls=outline.map(([x,z],i)=>{
  const [X,Z]=outline[(i+1)%outline.length],r=Math.hypot(X-x,Z-z);
  return [x,z,(z-Z)/r,(X-x)/r];
 });
 let user=null,held=null,awake=false;
 const hand=arm(),handLeft=arm();
 function pose(){
  if(!user||!held)return;
  const a=held.yaw,l=Math.cos(a),m=Math.sin(a);
  const u=Math.cos(user.yaw),v=Math.sin(user.yaw);
  for(let sign of [-1,1]){
   const h=sign===1?hand:handLeft;
   h.position.set(held.x+.178*sign*l+.332*m,floor+.916,held.z-.178*sign*m+.332*l);
   h.S.set(user.feet.x+.183*sign*u+.012*v,floor+1.266,user.feet.z+.183*sign*v-.012*u);
   h.bend.set(sign*.47*u-.505*v,-.906,sign*.47*v+.505*u);
   h.x.set(-l-.081*sign*m,0,m-.081*sign*l);
   h.y.set(.293*m,.956,.293*l);
  }
 }
 function release(p){
  if(user!==p)return;
  if(p.game===game)p.game=null;
  user=null;held=null;
 }
 function disk(c,x,z,r){
  const dx=c.x-x,dz=c.z-z;
  const r2=dx*dx+dz*dz;
  if(r2>=r*r)return;
  const d=Math.max(.00001,Math.sqrt(r2)),a=dx/d,t=dz/d;
  const speed=(a*c.vx+t*c.vz);
  c.x+=a*(r-d);c.z+=t*(r-d);
  if(speed<0){c.vx-=a*speed*1.04;c.vz-=t*speed*1.04;}
 }
 function step(dt){
  if(!awake)return;
  const avatar=D.player;
  let speed=0;
  for(const c of cells){
   c.pin=!!(c.s.occupied||avatar?.seat===c.s);
   if(c.pin){c.vx=c.vz=c.w=0;continue;}
   const drive=c===held&&user;
   if(drive){
    const yaw=-user.yaw;
    const x=user.feet.x-.683*Math.sin(yaw),z=user.feet.z-.683*Math.cos(yaw);
    // A held back follows the walking hands. Damping in the reference
    // frame of the hands prevents a moving person fighting the stationary
    // damper through the chair's contact body.
    const v=user.vel,s=Math.min(1,2.82/(1e-6+Math.hypot(v.x,v.z)));
    let fx=(x-c.x)*222-23.7*(c.vx-v.x*s),fz=(z-c.z)*222-23.7*(c.vz-v.z*s);
    const gain=Math.min(1,21.6/(Math.hypot(fx,fz)+1e-6));
    c.vx+=fx*dt*gain;c.vz+=fz*dt*gain;
    c.w+=clamp(88*wrap(yaw-c.yaw)-14*c.w,-26,26)*dt;
   }else{
    const v=Math.hypot(c.vx,c.vz);
    const drag=Math.max(0,1-(1.794+.792/(v+1e-6))*dt);
    c.vx*=drag;c.vz*=drag;c.w*=Math.max(0,1-dt*6.73);
    if(Math.abs(c.w)<.0003)c.w=0;
   }
   const g=Math.min(1,3.32/(Math.hypot(c.vx,c.vz)+1e-6));
   c.vx*=g;c.vz*=g;
   c.x+=c.vx*dt;c.z+=c.vz*dt;c.yaw=wrap(c.yaw+c.w*dt);
  }
  // Project contacts onto the room's inward-facing half planes. Friction
  // adds a small swivel torque on glancing chair-to-chair impacts.
  for(let pass=0;pass<4;pass++){
   for(let i=0;i<cells.length;i++){
    const a=cells[i];
    for(let j=i+1;j<cells.length;j++){
     const c=cells[j],dx=c.x-a.x,dz=c.z-a.z,r2=dx*dx+dz*dz;
     if(r2>=diam*diam||a.pin&&c.pin)continue;
     const d=Math.max(.00001,Math.sqrt(r2)),x=dx/d,z=dz/d;
     const delta=diam-d,fA=a.pin?0:c.pin?1:.5,fB=1-fA;
     a.x-=delta*x*fA;a.z-=delta*z*fA;c.x+=delta*x*fB;c.z+=delta*z*fB;
     const u=c.vx-a.vx,v=c.vz-a.vz,down=u*x+v*z;
     if(down<0){
      const impulse=down*1.093,tangent=clamp((v*x-u*z)*.128,impulse*.237,-impulse*.237);
      const Jx=impulse*x-tangent*z,Jz=impulse*z+tangent*x;
      a.vx+=Jx*fA;a.vz+=Jz*fA;c.vx-=Jx*fB;c.vz-=Jz*fB;
      a.w+=tangent*fA;c.w+=tangent*fB;
     }
    }
    if(a.pin)continue;
    for(const [x,z,u,v]of walls){
     const dist=(a.x-x)*u+(a.z-z)*v;
     const h=cr+.115-dist;
     if(h<=0)continue;
     a.x+=h*u;a.z+=h*v;
     const impulse=Math.min(0,u*a.vx+v*a.vz)*1.012;
     a.vx-=impulse*u;a.vz-=impulse*v;
    }
    disk(a,-197.848,-29.251,.737);
    // Preserve the return space under the projection housing and prevent
    // a swivel back from clipping through the screen.
    if(a.z< -29.935){a.z=-29.935;a.vz=Math.max(0,a.vz);}
    if(avatar&&!avatar.fly&&Math.abs(avatar.feet.y-floor)<.231)disk(a,avatar.feet.x,avatar.feet.z,.614);
   }
  }
  for(const c of cells){
   sync(c);
   speed=Math.max(speed,Math.abs(c.vx)+Math.abs(c.vz)+Math.abs(c.w));
  }
  awake=!!held||speed>.0007;
 }
 const game={
  name:'推椅',hand,handLeft,
  label:()=> '移动或转向 · E 松开椅背',
  interact(p){release(p);},
  exit(p){release(p);},
  tick(p,h){
   if(!held||p!==user||p.fly||p.bus||p.bike||p.seat||p.swim||Math.abs(p.feet.y-floor)>.16){release(p);return;}
   step(h);
   const dx=p.feet.x-held.x,dz=p.feet.z-held.z;
   if(Math.hypot(dx,dz)>1.134||dx*Math.sin(held.yaw)+dz*Math.cos(held.yaw)<.29){release(p);return;}
   pose();
  },
  view(camera){
   if(!user)return;
   pose();
   camera.position.y-=.173;
   camera.updateMatrixWorld();
  }
 };
 for(const c of cells){
  const s=c.s;
  c.push={label:'推放映厅座椅',pos:[s.x+.321*Math.sin(c.yaw),floor+.91,s.z+.321*Math.cos(c.yaw)],mobile:true,reach:1.146,
   when(p){
    if(p.game||p.fly||p.bike||p.bus||p.seat||p.held||s.occupied)return false;
    const dx=p.feet.x-c.x,dz=p.feet.z-c.z;
    if(Math.abs(dx)>1.1||Math.abs(dz)>1.1||Math.abs(p.feet.y-floor)>.197)return false;
    const front=dx*Math.sin(c.yaw)+dz*Math.cos(c.yaw);
    return front>.412&&front<.936&&Math.abs(dx*Math.cos(c.yaw)-dz*Math.sin(c.yaw))<.362&&p.pitch>-1.267;
   },
   action(p){
    if(!c.push.when(p))return;
    awake=true;held=c;user=p;p.game=game;
    p.yaw=-c.yaw;p.pitch=-.738;pose();return '双手扶住椅背，移动或转向，按 E 松开。';
   }};
  k.interact.push(c.push);
 }
 k.updaters.push(dt=>{
  if(!awake||held)return;
  let t=Math.min(dt,.1);while(t>1e-5){const h=Math.min(t,1/60);step(h);t-=h;}
 });
 return {cells,game,get active(){return !!held},get awake(){return awake}};
}
export function screeningSeats(k,b,outline){
 const cells=[];
 k.geos.quilt=upholstery();
 const metal=k.mm.filmChrome=k.mm.steel.clone();
 metal.metalness=.89;metal.roughness=.227;
 const leather=k.mm.filmLeather=k.mm.textile.clone();
 leather.vertexColors=true;
 leather.roughness=.618;leather.metalness=.017;
 for(let row=0;row<4;row++)for(let j=0;j<8;j++){
  const x=-202.12+j*.651+(j>=4?.745:0);
  const z=-27.314+1.39*row+.043*Math.sin(row*7.71+j*4.66);
  const t=.082*Math.cos(row*3.78+j*5.913)+.195*(x+199.641)/2.58;
  if(k.rawBake){
   k.box([x,z],b+.425,.475,.088,.427,0xb0aba0,'textile',t);
   k.box(shift([x,z],t,0,.238),b+.661,.461,.426,.049,0x7f7d74,'textile',t);
  }else cells.push(model(k,[x,z],t,b,row,j));
 }
 if(k.rawBake)return;
 return rolling(k,cells,b,outline);
}
