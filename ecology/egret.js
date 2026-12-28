import {T,D,clamp,lerp,TAU,smooth,wrap,rng} from '../src/base.js';
import {Batch} from '../src/geom.js';
import {plumage} from './swans/sculpt.js';
import {egretParts,egretRig} from './egretForm.js';
import {observation} from './watch.js';
const {cos,sin,sqrt,hypot}=Math;
const routes=[
 {
   key:'7659064',track:[[89.35,-351.68],[83.3,-350.38],[78.18,-347.61],[78.22,-343.8],[82.12,-341.6],[90.10,-340.62],[95.53,-342.9],[96.21,-347.74],[94.12,-351.06]],
   altitude:2.5,speed:5.92,scale:1,offset:0
 },{
   key:'916169200',track:[[-91.547,477.305],[-98.16,479.233],[-110.3,482.737],[-126,484.35],[-143,488.5],[-174,493.09],[-190,492.25],[-202,493.1],[-209,497.55],[-205.9,503.47],[-194,506.12],[-181,504.94],[-154,497.83],[-131,489.92],[-111.2,485.5],[-101,482.1],[-91.541,480.693],[-87.983,479.881],[-85.332,477.573],[-86.461,476.283]],
   altitude:3.18,speed:7.91,scale:.962,offset:4.17
 }
];
// The shallow shelf supports the bird's feet and a low weathered timber float.
// It is intentionally submerged. Swimmers feel the transition before the step.
function shelf(x,z,y){
 let p=[],idx=[],c=[],uv=[],steps=47;
 const rand=rng(1149);
 for(let i=0;i<6;i++)for(let k=0;k<steps;k++){
   const a=k*TAU/steps,dist=[.011,.63,.85,1.09,1.41,1.89][i]*(1+.038*sin(5*a)+.016*cos(3*a));
   const X=x+2.032*cos(a)*dist,Z=z+1.035*sin(a)*dist;
   const Y=y-[.082,.085,.1,.257,.87,1.54][i]-.011*rand();
   let l=.78+rand()*.18;
   p.push(X,Y,Z);c.push(.52*l,.615*l,.5*l);uv.push(X*.41,Z*.41);
   let n=i*steps+k,m=i*steps+(k+1)%steps;
   if(i)idx.push(n-steps,m-steps,n,n,m-steps,m);
   else if(k>0&&k<steps-1)idx.push(0,n+1,n)
 }
 const g=new T.BufferGeometry();
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,map:D.tex.pebble,roughness:.89});
 const mesh=new T.Mesh(g,m);mesh.name='镜湖 · 木台浅滩';mesh.receiveShadow=true;return mesh
}
function timber(y){
 const platform=new T.Group(),b=new Batch('镜湖 · 低木台',platform);
 const x=91.16,z=-352.27,a=.083,rand=rng(27191);
 const bleached=new T.MeshStandardMaterial({name:'镜湖 · 水洗木',color:0xd9bb95,map:D.tex.wood,roughness:.91,metalness:0});
 bleached.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      vec3 plank=texture2D(map,vMapUv).rgb;
      float pale=.55+.49*clamp(log(1.+plank.r*37.),.03,1.5);
      diffuseColor.rgb*=pale;
   `)
 };
 const v=(u,h,w)=>[x+u*cos(a)+w*sin(a),y+h,z+w*cos(a)-u*sin(a)];
 const surface=shelf(90.245,-352.21,y);platform.add(surface);
 for(let k=0;k<9;k++){
   let w=(k-4)*.106,jitter=(rand()-.5)*.003;
   b.box(bleached,...v(0,.106+jitter,w),2.15,.064,.102,a,k%3?0xf3f2ec:0xf8f6e4);
   for(let s of [-1,1]){
     b.disk('ink',...v(s*.974,.137+jitter,w),.006,.0035,0,0xc9b9a0,8,false);
   }
 }
 for(let s of [-1,1]){
   b.box(bleached,...v(0,.042,s*.421),2.18,.118,.109,a,0xc1b191);
   b.box(bleached,...v(s*1.031,.051,0),.091,.108,.963,a,0xd3c5aa);
   for(let side of [-1,1]){
     b.disk('timber',...v(.946*side,-.033,s*.295),.062,.189,a,0x9f896a,12);
     for(let j=-1;j<=1;j++)b.rod('timber',v(.834*side+.01*j,.141,.409*s),v(.834*side+.01*j,.141,.49*s),.0048,0x6e573e,6,1,false);
     b.rod('timber',v(.834*side,.141,.49*s),v(.843*side,.012,.483*s),.0083,0x735940,7,1,false)
   }
 }
 b.flush();
 const colliders=[{mesh:surface,group:'shoal'},{center:v(0,.052,0),size:[2.178,.173,.96],yaw:a,group:'lakeTimber'}];
 return {platform,colliders,dispose(){
   surface.material.dispose();surface.geometry.dispose();bleached.dispose();
   platform.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
 }}
}
function visit(route,parts,mats,y){
 const {key:waterKey,track,offset,scale,speed,altitude}=route,[x,z]=track[0];
 const rig=egretRig(parts,mats,scale),obj=rig.obj,p=rig.obj.position;
 const curve=new T.CatmullRomCurve3(track.map(([a,b])=>new T.Vector3(a,0,b)),true);
 curve.arcLengthDivisions=380;
 const length=curve.getLength(),duration=length/speed;
 const heading=t=>{let v=curve.getTangentAt(clamp(t,0,1));return Math.atan2(v.z,v.x)};
 const resting=heading(0);
 const events=Array.from({length:4},()=>({x,z,waterKey,power:0,start:-4}));
 const st={age:0,travel:0,launch:null,flight:duration+.94,lastReach:0,looks:0,phase:0,alert:0,loops:0,flaps:0,air:0,pass:false,high:false};
 const river=waterKey==='916169200';
 let next=river?11.75:Infinity,pi=0,mode=0,elapsed=0;
 function drop(X,Z,t,magnitude){
   let e=events[pi++%events.length];
   e.x=X;e.z=Z;e.start=t;e.power=magnitude
 }
 function start(){
   if(st.launch!==null)return;
   st.launch=st.age;st.travel=0;st.phase=-3.71;st.flaps=0;st.pass=st.high=false;mode=0
 }
 function animateFlight(dt,t,near){
    const time=st.age-st.launch;
    let u=clamp((time-.263)/duration,0,1);
    let q=u-.518*sin(TAU*u)/TAU;
    // If somebody remains on the shelf the bird makes another circuit above
    // their heads. The joined endpoints have the same tangent and height.
    if(near&&q>.66&&q<.934)st.pass=true;
    const lift=st.high?1:smooth(0,.372,time),alight=st.pass?1:1-smooth(duration+.275,duration+.855,time);
    const spread=lift*alight,progress=q*length;
    let h=curve.getPointAt(q),angle=heading(q);
    const elev=(st.high?1.:1.-Math.exp(-progress*.412))*(st.pass?1.:1.-Math.exp(-(length-progress)*.363));
    const bank=wrap(heading(q+.008)-heading(q-.008));
    let glide=river?smooth(.06,.37,cos(time*.99+.44))*smooth(2.13,3.7,time)*(1-smooth(duration-3.24,duration-1.29,time)):0;
    if(!st.pass)glide=Math.max(glide,smooth(duration-.59,duration+.09,time)*.91);
    const tilt=clamp(-bank*.59,-.437,.437)*spread;
    st.air=spread;st.travel=q;st.phase+=dt*(16.13+2.68*(1-elev))*(1-glide*.71);
    st.flaps=st.phase/TAU;
    p.copy(h);p.y=y+elev*(altitude+.25*sin(TAU*q*3)+.075*cos(st.phase-.73)*(1-glide));
    obj.rotation.set(tilt,-angle,0,'YXZ');
    rig.pose({phase:st.phase,spread,glide,lean:lift*(1-smooth(.24,.88,time))+(1-alight)*alight*2.8});
    if(mode===0&&time>.298){
      drop(x,z,t,1.37);drop(x+.24*cos(angle),z+.24*sin(angle),t+.077,.64);mode=1
    }
    if(st.pass&&time>duration+.263){
      st.loops++;st.launch+=duration;st.high=true;st.pass=false;mode=1;return
    }
    if(mode===1&&!st.pass&&time>duration+.19){
      drop(x,z,t,1.27);drop(x-.15*cos(angle),z-.15*sin(angle),t+.078,.73);mode=2
    }
    if(time>duration+.94){
      st.launch=null;st.loops++;st.travel=0;st.air=0;st.age=0;st.lastReach=0;st.alert=0;
      next=river?22.3+4.3*sin(1.73*st.loops):Infinity;
      st.looks=2.28;
    }
 }
 function animateRest(dt,t,near,night){
   st.alert=lerp(st.alert,near?1:0,1.-Math.exp(-3.8*dt));
   let a=st.age+offset;
   st.looks=Math.max(0,st.looks-dt);
   let dip=(a%13.83);
   const glance=smooth(1.58,3.67,dip)*(1-smooth(4.18,5.11,dip));
   let reach=smooth(4.065,4.373,dip)*(1-smooth(4.568,5.108,dip));
   reach*=(1-st.alert)*(1-smooth(.77,1,night));
   let fold=clamp(.21+.172*sin(a*.813)+.32*glance+.62*night-.48*st.alert-.26*smooth(0,.93,st.looks),0,1);
   let look=.21*sin(a*.853)+.187*sin(.42*a)+.53*st.alert+.34*smooth(0,.98,st.looks);
   let nod=.46*sin(a*2.59)+.33*sin(a*.692)-glance*.74+.68*st.alert;
   let step=.16*sin(1.03*a),yaw=resting+.044*sin(a*.383)+.051*cos(a*.935);
   p.set(x,y,z);
   obj.rotation.set(0,-yaw,0);
   let blink=smooth(.914,1,cos(1.05*a+.3*cos(.91*a)))**3;
   rig.pose({fold,reach,look,nod,step,blink,bill:smooth(.742,.967,reach)});
   if(reach>.968&&st.lastReach<=.968){
     let v=rig.head.localToWorld(new T.Vector3(.155,-.005,0));
     drop(v.x,v.z,t,.834)
   }
   st.lastReach=reach
 }
 function update(dt,t,camera,night=0){
   const a=camera.position;
   let r2=(a.x-x)**2+(a.z-z)**2+(a.y-y)**2;
   if(r2>(river?192:109)**2&&st.launch===null){obj.visible=false;return}
   st.age+=dt;elapsed=Math.min(elapsed+dt,.16);
   const player=D.player;
   const f=player?.feet;
   const near=f&&!player.fly&&Math.abs(f.y-y)<2.35&&hypot(f.x-x,f.z-z)<(river?4.6:3.47);
   if(st.launch===null&&((st.age>next&&night<.68)||(near&&st.age>.46)))start();
   const far=p.distanceToSquared(a);
   obj.visible=far<132*132;
   if(!obj.visible&&st.launch===null){elapsed=0;return}
   // Nearby neck motion is evaluated at the display rate. At a distance the
   // same continuous trajectory is sampled less often, including flight poses.
   const interval=far<26*26?0:far<58*58?.031:.062;
   if(elapsed<interval&&st.age>dt)return;
   if(st.launch!==null)animateFlight(elapsed,t,near);else animateRest(elapsed,t,near,night);
   elapsed=0
 }
 p.set(x,y,z);obj.rotation.y=-resting;
 rig.pose({});
 return {rig,obj,st,events,update,start,route,curve,heading,y,observe(){st.looks=2.62}}
}
export function buildEgrets({THREE:T,H},shared){
 const group=new T.Group(),parts=egretParts(),kit=shared||plumage();
 const white=kit.body.clone();
 white.name='白鹭 · 细绒';white.bumpScale=.000137;
 white.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
    'diffuseColor.rgb*=.514+.59*texture2D(map,vMapUv).rgb;')
 };
 const mats={...kit,body:white};
 group.name='镜湖与大沙河 · 白鹭';
 const flock=routes.map(o=>visit(o,parts,mats,D.g.water.find(w=>w.k===o.key).y));
 const a=flock[0],b=flock[1],shore=timber(a.y);
 group.add(...flock.map(b=>b.obj),shore.platform);
 const pos=[90.09,H(90.09,-333.81)+1.65,-333.81],target=[89.74,a.y+.367,-351.71];
 const take=(bird,y)=>()=>[bird.obj.position.x,bird.obj.position.y+y,bird.obj.position.z];
 const lens=observation({name:'白鹭',pos:[pos[0],pos[1]-.24,pos[2]-.51],range:2.53,point:take(a,.351),zoom:3.14,onUse:a.observe,
   hint:'白鹭会低头觅食。按 E 收起望远镜。'});
 const bank=[-116.57,H(-116.57,467.58)+1.65,467.58];
 const look=observation({name:'草岛上的白鹭',pos:[bank[0]+.08,bank[1]-.24,bank[2]+.46],range:2.6,point:take(b,.388),zoom:3.14,onUse:b.observe,
   hint:'沿着河面寻找白鹭，按 E 收起望远镜。'});
 return {group,flock,shore,events:flock.flatMap(k=>k.events),colliders:shore.colliders,interact:[lens.sensor,look.sensor],
   spawns:[
     {name:'镜湖 · 白鹭',pos,target,kind:'风景',aliases:['观鹭','白鹭','镜湖南岸'],desc:'从南岸望向风车草和浅水木台，在水边观察白鹭的长喙和弯颈。'},
     {name:'大沙河 · 草岛',pos:bank,target:[-91.547,b.y+.47,477.305],kind:'风景',aliases:['草坡','河心岛','飞鸟'],desc:'站在北岸看白鹭掠过草岛。可以沿草坡下水，游到对岸。'}
   ],
   update(dt,t,camera,night){
     lens.update(dt);look.update(dt);
     shore.platform.visible=(camera.position.x-90)**2+(camera.position.z+352)**2<172*172;
     for(let k of flock)k.update(dt,t,camera,night)
   },
   dispose(){
     lens.reset();look.reset();shore.dispose();
     for(let k of flock)k.rig.dispose();
     for(let g of Object.values(parts))(g.geom||g).dispose();
     white.dispose();
     if(!shared){kit.body.map.dispose();for(let m of Object.values(kit))m.dispose()}
   }}
}
