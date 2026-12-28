import {T,D,signal as U,TAU,PI,clamp,smooth,rng,standard} from './base.js';
import {solid,groupOf} from './parts.js';
const rest=.083,sweep=1.475,origin=.053,pivot=1.087,low=.168,high=1.025;
const lean=.079,c=Math.cos(lean),s=Math.sin(lean);
const baseZ=-4.195+Math.tan(lean)*(pivot-1.793);
const mix=(a,b,q)=>a+(b-a)*q;

// Each of the two radial blades lies on the front glass, at the true rake.
export function fitWipers(near,index,parked){
 const black=0x12191d,profile=standard('雨刮 · 胶条与弹簧钢',0xffffff,.381,.312,{vertexColors:true});
 const rig=groupOf(near,'雨刷轴',[0,pivot,baseZ-.02]);
 rig.rotation.x=lean;
 const blades=[];
 for(let i of [-1,1]){
  let pivotNode=groupOf(rig,'摆臂 '+i,[i*origin,0,0]);
  const hardware=solid('校巴 · 雨刷 '+i,b=>{
   b.rod('white',[0,0,.007],[0,0,-.071],.023,0x15171b,12);
   b.rod('white',[0,0,-.071],[0,0,-.074],.012,0x55585c,6);
   b.beam('white',[0,0,-.057],[i*.452,0,-.055],.02,.036,0x1e2224);
   b.beam('white',[i*.452,0,-.055],[i*.611,0,-.041],.014,.026,black);
   b.box('white',i*.61,0,-.032,.073,.026,.043,0x333738);
   for(const u of [-1,1]){
    b.beam('white',[i*.606,0,-.027],[i*(.606+.236*u),0,-.011],.011,.013,black);
    for(let r of [-1,1])b.beam('white',[i*(.603+u*.23),0,-.015],[i*(.603+u*.23+r*.142),0,-.003],.011,.01,0x33393c)
   }
   b.box('white',i*(low+high)*.5,0,.004,high-low,.017,.011,black);
   b.box('white',i*(low+high)*.5,0,.012,high-low,.008,.007,0x171719)
  },profile);
  pivotNode.add(hardware);blades.push({i,pivotNode})
 }
 const drive={phase:0,theta:rest,last:rest,duration:1,pause:0,cycles:0}
 function advance(dt=0){
   const rain=U.rainRate.value,run=!parked&&rain>.7
   drive.last=drive.theta
   if(run||drive.phase>0){
    if(drive.phase===0){
     drive.pause-=dt
     if(drive.pause<=0&&run){
      drive.duration=1.607-.791*smooth(4,67,rain)
      drive.phase=Math.max(.0001,dt/drive.duration)
     }
    }else drive.phase+=dt/drive.duration
    if(drive.phase>=1.){
     drive.phase=0;drive.pause=(3.25+.235*(index%3))*(1-smooth(.8,16,rain));drive.cycles++
    }
    drive.theta=rest+.5*sweep*(1.-Math.cos(TAU*drive.phase))
   }
   for(let {i,pivotNode}of blades)pivotNode.rotation.z=i*drive.theta
 }
 advance(0)
 return {drive,advance}
}

// Wet glass in millimetres. Each cell carries a sessile or moving droplet.
// Collision conserves volume and velocity. A drop depins once contact-line
// hysteresis can no longer balance the tangential component of gravity.
const W=218,H=151,L=W*H;
const g=9810,density=.000001, tension=.072;
const toIndex=(x,y)=>Math.floor(y*.1)*W+Math.floor(x*.1);
const rad=q=>Math.cbrt(q*1.5/Math.PI);
// The gauge measures a horizontal flux. Integrate the size distribution
// in air first, then project each size class onto the moving glass.
// Marshall-Palmer (1948), diameter in mm. Atlas et al. fall speed fit (m/s).
const bins=43;
const rainDrops=Array.from({length:bins},(_,i)=>{
 const d=.2025+.145*i,m=PI*d*d*d/6,speed=9.65-10.3*Math.exp(-.6*d)
 return {d,m,speed,packet:Math.max(.7113,m)}
});
function spectrum(side){
 const number=new Float64Array(bins),balance=new Float64Array(bins)
 let rain=-1,gauge=0,transport=0
 return function(rate,head,dt,history,land){
  if(rate<=0)return 0
  if(rate!==rain){
   rain=rate;gauge=transport=0
   const lambda=4.1*Math.pow(rate,-.21)
   for(let i=0;i<bins;i++){
    const {speed,d,m}=rainDrops[i]
    number[i]=Math.exp(-lambda*d)*m
    gauge+=number[i]*speed;transport+=number[i]
   }
  }
  const scale=rate*(W*.01*H*.01)*1e6/(3600*gauge);
  let flux=0
  for(let i=0;i<bins;i++){
   const {speed,packet}=rainDrops[i]
   const normal=side?head:head*c+speed*s
   const bin=scale*number[i]*Math.max(0,normal)
   flux+=bin;balance[i]+=bin*dt
   let chunk=packet
   // The smallest impacts arrive in volume-preserving packets in one
   // cell, instead of individually integrating invisible aerosol droplets.
   while(balance[i]>=chunk){land(chunk);balance[i]-=chunk}
  }
  if(__DEV__){
   history.pending=balance.reduce((x,y)=>x+y,0);history.incident+=flux*dt;
   history.lambda=4.1*Math.pow(rate,-.21);history.fallSpeed=gauge/transport
  }
  return flux
 }
}

function rainfall(seed,side){
 const rand=rng(seed),a=new Float32Array(L*4),b=new Float32Array(L*4)
 const history={incident:0,pending:0,delivered:0,swept:0,drained:0,evaporated:0,onGlass:0,live:0,merges:0,side}
 const project=spectrum(side);
 function add(d,x,y,q,v){
   if(x<0||x>=W*10||y<0||y>=H*10){history.drained+=q;return}
   let j=4*toIndex(x,y),m=d[j+2];
   if(m>0){
    const k=q/(q+m)
    x=mix(d[j],x,k);y=mix(d[j+1],y,k);v=mix(d[j+3],v,k);history.merges++
   }
   d[j]=x;d[j+1]=y;d[j+2]=m+q;d[j+3]=v
 }
 function replenish(m){
    history.delivered+=m;
    add(a,rand()*W*10,rand()*H*10,m,rand()*31)
 }
 function step(dt,rate,lateral,head,theta0,theta){
   if(dt<=.000001)return;
   let n=Math.min(8,Math.max(1,Math.ceil(dt*46))),h=Math.min(dt/n,.029)
   for(let j=0;j<n;j++){
    b.fill(0)
    const A=mix(theta0,theta,j/n),B=mix(theta0,theta,(j+1)/n),wiping=!side&&Math.abs(B-A)>.00001
    const d0=Math.min(A,B)-.009,d1=Math.max(A,B)+.009
    const d00=Math.tan(Math.max(0,d0)),d11=Math.tan(Math.min(1.5706,d1))
    const xAir=.41*lateral*Math.abs(lateral),gDown=g*(side?1.:c)
    const flux=project(rate,head,h,history,replenish);history.flux=flux;
    for(let i=0;i<L*4;i+=4){
     let q=a[i+2];if(q<=0)continue
     let x=a[i],y=a[i+1],v=a[i+3]
     if(wiping){
      let u=Math.abs(x-1090)-1000*origin,z=y-46,rr=u*u+z*z
      if(u>0&&z>u*d00&&z<u*d11&&rr>low*low*1e6&&rr<high*high*1e6){
       const capture=q*.977;history.swept+=capture;q-=capture
      }
     }
     let old=q;
     q=Math.max(0,q-h*(.09+.48*(1-clamp(flux/380,0,1)))*Math.cbrt(q*q))
     if(q<.073)q=0
     history.evaporated+=old-q
     if(q<=0)continue
     let R=rad(q),mass=density*q;
     // Width in metres. Contact angle hysteresis decreases after breakaway.
     let hold=2*R*.001*tension*(v>21?.123:.253);
     let drive=gDown-1000*hold/mass-21*head
     if(drive>0||v>0){
      let drag=10.54+.027*v
      v=clamp((v+h*drive)/(1+h*drag),0,650)
      y-=v*h;x+=xAir*h*smooth(.1,105,v)
     }
     add(b,x,y,q,v)
    }
    a.set(b)
   }
 }
 function write(out){
  let count=0,sum=0;
  for(let i=0;i<L*4;i+=4){
   let q=a[i+2];
   if(!out){if(q>0){count++;sum+=q}continue}
   if(q===0){out[i+2]=0.;continue}
   out[i]=a[i]*.001;out[i+1]=a[i+1]*.001;
   out[i+2]=clamp(rad(q)*.001012,.00031,.00496);out[i+3]=a[i+3]*.001
   count++;sum+=q
  }
  history.onGlass=sum;history.live=count
 }
 return {step,write,history}
}

export function travelGlass(){
 const data=new Float32Array(L*4),map=new T.DataTexture(data,W,H,T.RGBAFormat,T.FloatType);
 map.name='校巴 · 车窗水珠';map.magFilter=map.minFilter=T.NearestFilter;map.needsUpdate=true
 const uniforms={wcView:{value:new T.Matrix4()},wcPane:{value:new T.Vector4()},wcDrops:{value:map}};
 let selected=null;const panes=new Map();
 const eye=new T.Vector3(),v=new T.Vector3(),inv=new T.Matrix4();
 function collect(camera,dt){
  const p=uniforms.wcPane.value;p.w=0
  if(D.driverGlass?.(camera,dt,uniforms))return
  if(!D.shuttle)return
  const rainfallNow=U.rainRate.value
  if(rainfallNow<=.03&&!panes.size)return
  let best=null,score=15.1
  for(const bus of D.shuttle.fleet){
   const delta=camera.position.distanceTo(bus.model.root.position)
   if(delta<score){best=bus;score=delta}
   if(bus.rider){best=bus;break}
  }
  if(!best||!best.model.wipers){panes.clear();selected=null;return}
  const body=best.model.car
  body.updateWorldMatrix(true,false)
  inv.copy(body.matrixWorld).invert();
  uniforms.wcView.value.multiplyMatrices(inv,camera.matrixWorld)
  const a=uniforms.wcView.value
  eye.setFromMatrixPosition(a);v.set(0,0,-1).transformDirection(a)
  const side=best.rider&&best.seat!==4&&Math.abs(v.x)>.575?Math.sign(v.x):0;
  if(selected!==best){panes.clear();selected=best}
  // Model windows in car coordinates. A glance away from the windshield does
  // not stop the wipers or replace the existing drops with a fresh surface.
  const show=side!==0||(best.rider?best.seat!==4:eye.z<=-4.01);
  if(!show&&!panes.size)return
  const w=U.windDir.value,q=U.wind10.value*U.gust.value*.556
  const u=Math.sin(best.yaw),z=Math.cos(best.yaw)
  const across=q*(z*w.x+u*w.y),ahead=q*(u*w.x-z*w.y)-best.speed;
  const d=best.model.wipers.drive
  const origin=side?eye.z:0
  const code=side*(1+best.seat)
  if(show&&rainfallNow>.03&&!panes.has(code)){
   const state=rainfall(9127+best.line*845+best.index*13+code*29,side)
   panes.set(code,{state,side,origin,age:0});
  }
  for(const [id,piece] of panes){
   const pane=piece.side,state=piece.state,report=state.history;
   const head=pane?-across*pane:-ahead,lateral=pane?-ahead:across;
   const step=(h,start,end)=>state.step(h,rainfallNow,lateral,head,start,end)
   if(!piece.age&&rainfallNow>.05)step(.188,d.last,d.last);
   step(dt,d.last,d.theta);piece.age+=dt
   const visible=show&&code===id
   if(visible||rainfallNow<.03||__DEV__)state.write(visible?data:null)
   if(!report.live&&rainfallNow<.03){panes.delete(id);continue}
   if(!visible)continue
   if(__DEV__){
    D.busWeather=report;D.glassCache=panes;
    Object.assign(report,{theta:d.theta,cycles:d.cycles,normal:head,rate:rainfallNow,age:piece.age,retained:panes.size})
   }
   if(!report.live)continue
   map.needsUpdate=true;p.set(pane,piece.origin,d.theta,1)
  }
 
 }
 return {collect,uniforms}
}

// Intersect the camera ray with the actual pane, then sample the already
// resolved scene through a rounded meniscus. Opaque seats, blades, frames,
// passengers and the driver mask this operation through the camera depth.
export const throughGlass=`
uniform highp sampler2D wcDrops;
uniform mat4 wcView;
uniform vec4 wcPane;
vec3 windshield(vec2 st,float z,vec3 original){
 if(wcPane.w<.5)return original;
 vec3 o=wcView[3].xyz,d=mat3(wcView)*at(st,1.);
 float b=wcPane.x;
 vec2 p;
 float depth;
 vec3 ex,ey;
 if(b==0.){
  float det=d.z-.07916*d.y;
  if(abs(det)<.00001)return original;
  depth=(-4.195+.07916*(o.y-1.793)-o.z)/det;
  vec3 point=o+d*depth;
  p=vec2(point.x+1.09,(point.y-1.793)*1.00313+.755);
  ex=vec3(1.,0.,0.);ey=vec3(0.,.99688,.07892);
 }else{
  if(abs(d.x)<.00001)return original;
  depth=(1.173*b-o.x)/d.x;
  vec3 point=o+d*depth;
  if(abs(point.y-2.025)>.652||abs(point.z)>4.094||b>.5&&(point.z< -2.827||point.z>-.032&&point.z<1.218))return original;
  p=vec2(point.z-wcPane.y+1.09,point.y-1.27);
  ex=vec3(0.,0.,1.);ey=vec3(0.,1.,0.);
 }
 if(depth<.087||depth>min(z+.0003,12.)||any(lessThan(p,vec2(0.)))||any(greaterThan(p,vec2(2.18,1.51))))return original;
 float fp=depth*2.*px.y*frustum.y;
 if(fp>.015)return original;
 ivec2 cell=ivec2(floor(p*100.));
 float fill=0.,glint=0.;
 vec2 grad=vec2(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  ivec2 coord=cell+ivec2(i,j);
  if(coord.x<0||coord.y<0||coord.x>=218||coord.y>=151)continue;
  vec4 m=texelFetch(wcDrops,coord,0);
  if(m.z<.00001)continue;
  vec2 delta=p-m.xy;
  float ratio=1.+m.w*1.81;
  vec2 q=delta*vec2(sqrt(ratio),1./ratio)/m.z;
  float aa=clamp(.56*fp/m.z,.094,3.);
  float edge=length(q);
  float area=min(1.,3.22*m.z*m.z/(fp*fp));
  float w=(1.-smoothstep(1.-aa,1.+aa,edge))*area;
  if(w>fill){
    float h=sqrt(max(.09,1.-min(1.,edge*edge)));
    grad=q/(h+.465);
    vec3 n=normalize(vec3(grad,1.));
    glint=pow(max(0.,dot(n,normalize(vec3(-.31,.62,.741)))),19.)+.27*smoothstep(.7,1.,edge);
    fill=w;
  }
 }
 if(fill<.001)return original;
 mat3 view=transpose(mat3(wcView));
 vec3 offset=view*(grad.x*ex+grad.y*ey);
 vec2 drift=.018*(offset.xy+offset.z*(2.*st-1.)*frustum)/frustum;
 vec2 uv=clamp(st-drift,vec2(.002),vec2(.998));
 vec3 lens=texture2D(screenTex,viewDepth(uv)<depth?st:uv).rgb;
 float light=.077+(.78-.59*cloud)*(1.-night);
 lens=lens*.91+vec3(.84,.905,1.)*(glint*light+.051*luma(lens));
 return mix(original,lens,fill*.87);
}
`;
