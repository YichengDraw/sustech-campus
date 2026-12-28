// Rain at a glass surface. Vertices define a tight camera-facing search area.
// Each covered pixel then intersects the actual curved drop and the flat pane.
import {signal as U} from '../src/base.js';
import {C,S} from './frame.js';
import {RainPane,flux} from './adhesion.js';
const vertex=`
 attribute vec4 anchor;  // local position and contact radius (metres)
 attribute vec4 profile; // outward horizontal normal, vertical aspect and height
 attribute vec4 media;   // outside probe, optical coverage, taper, slant
 uniform vec3 secEye;
 varying vec3 ray,screenOffset;
 flat varying vec3 center;
 flat varying vec4 shape;
 flat varying vec4 air;
 void main(){
  center=anchor.xyz;shape=profile;air=media;
  vec3 view=center-secEye;
  vec3 right=normalize(vec3(-view.z,0.,view.x)+vec3(.0000001,0.,0.));
  vec3 vertical=normalize(cross(right,view));
  screenOffset=position.x*1.27*right+position.y*(profile.z+.43)*vertical;
  vec3 extent=screenOffset*anchor.w;
  ray=view+extent;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(center+extent,1.);
 }
`;
const optics=`
 varying vec3 ray,screenOffset;
 flat varying vec3 center;
 flat varying vec4 shape;
 flat varying vec4 air;
 uniform float secDusk,secCloud;
 uniform vec3 secSun;
 const float ior=1.33333333;
 vec3 ambient(vec3 d,vec3 n){
   int id=dot(d,n)>.0?int(air.x+.5):secRoom(center-.32*n);
   vec3 c=secView(id,center,d,secDusk,.57);
   float k=1.-.41*secCloud*(1.-secDusk);
   return min(c*k,vec3(2.8));
 }
 // Ellipsoid tangent to the circular cap; it is lengthened vertically
 // at speed, keeping the product of the two in-plane radii constant.
 vec3 capNormal(vec3 q,vec3 d,vec3 axis,vec3 across,bool exitSide,out float edge){
   float stretch=shape.z,zScale=1./stretch;
   vec3 q0=vec3(dot(q,across),q.y*zScale,dot(q,axis));
   vec3 u=normalize(vec3(dot(d,across),d.y*zScale,dot(d,axis)));
   float h=shape.w,R=.5*(h+1./h),offset=R-h;
   q0.z+=offset;
   // Gravity spreads the foot of the drop and narrows the receding edge.
   // Horizontal stretch is linear in local height: the opposite width
   // changes cancel on integration, so the cap volume remains unchanged.
   float taper=air.z,slant=air.w;
   float iy=clamp(q0.y,-1.,1.),scale=max(.42,1.-taper*iy);
   vec3 start=vec3((q0.x-slant*iy)/scale,q0.y,q0.z);
   vec3 warped=normalize(vec3((u.x-u.y*slant)/scale,u.yz));
   vec3 nearP=start-warped*dot(start,warped);
   float D=R*R-dot(nearP,nearP);
   vec3 pt=nearP+(exitSide?1.:-1.)*warped*sqrt(max(D,0.));
   edge=exitSide?1.-dot(start.xy,start.xy):min(D,(pt.z-offset)*(1.+offset));
   if(edge<0.||pt.z<offset)discard;
   float grad=pt.x/max(.41,1.-taper*pt.y);
   float dy=pt.y+grad*(taper*pt.x-slant);
   return normalize(across*grad+vec3(0.,dy*zScale,0.)+axis*pt.z);
 }
 float F(float cosI){
   float s=1.-clamp(cosI,0.,1.);return .02038+.97962*s*s*s*s*s;
 }
 void main(){
   vec3 n=vec3(shape.x,0.,shape.y),t=vec3(n.z,0.,-n.x);
   vec3 d=normalize(ray),q=screenOffset;
   float normalIn=dot(n,d),edge=0.;
   bool back=normalIn>0.;
   vec3 transmitted,reflected,normal;
   float fresnel;
   if(back){
    // From the room: parallel glass faces give the same final air/water
    // angle as a single planar interface when the pane is optically thin.
    q-=d*dot(q,n)/max(.00002,normalIn);
    vec3 inside=refract(d,-n,1./ior);
    normal=capNormal(q,inside,n,t,true,edge);
    transmitted=refract(inside,-normal,ior);
    reflected=reflect(inside,normal);
    fresnel=F(dot(inside,normal));
   }else{
    normal=capNormal(q,d,n,t,false,edge);
    vec3 inside=refract(d,normal,1./ior);
    transmitted=refract(inside,n,ior);
    reflected=reflect(d,normal);
    fresnel=F(-dot(d,normal));
   }
   float total=1.-step(.01,dot(transmitted,transmitted));
   fresnel=mix(fresnel,1.,total);
   transmitted=mix(transmitted,reflected,total);
   float bend=1.-clamp(dot(transmitted,d),0.,1.);
   vec3 outsideRay=back?transmitted:reflected;
   float spec=pow(max(0.,dot(outsideRay,secSun)),276.);
   spec*=clamp(1.-secDusk-secCloud*.72,0.,1.);
   vec3 lit=mix(ambient(transmitted,n),ambient(reflected,n),fresnel);
   // The lower arc redirects a bright part of the sky into the viewer.
   lit+=vec3(.92,.98,1.)*spec*2.27;
   float a=.26+.572*smoothstep(.0002,.021,bend)+.137*fresnel+.16*spec;
   float aa=clamp(edge/max(.0003,fwidth(edge))+.36,.0,1.);
   gl_FragColor=vec4(lit,min(.94,a)*air.y*aa);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }
`;

const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const limit=22500;
function renderer(k,probe){
 const {T}=k,eye=new T.Vector3(),sun=eye.clone();
 const material=new T.ShaderMaterial({name:'外窗雨滴 · 双界面折射',
  uniforms:{...probe.uniforms,secEye:{value:eye},secDusk:U.night,secSun:{value:sun},secCloud:U.cloud},
  vertexShader:vertex,fragmentShader:probe.fragment+optics,
  transparent:true,forceSinglePass:true,side:T.DoubleSide,depthWrite:false});
 const geometry=new T.InstancedBufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));geometry.setIndex([0,1,2,0,2,3]);
 const attr=(name,n)=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(limit*n),n).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute(name,a);return a
 };
 const pos=attr('anchor',4),params=attr('profile',4),media=attr('media',4);
 const mesh=new T.Mesh(geometry,material);mesh.frustumCulled=false;mesh.renderOrder=3;
 mesh.visible=false;mesh.name='窗面水珠';k.group.add(mesh);
 geometry.addEventListener('dispose',()=>material.dispose());
 const strip=new T.Matrix4();let M=null;
 let n=0;
 function draw(a,x,y,r,aspect,h,alpha,taper=0,slant=0){
  if(n>=limit||alpha<=.002)return;
  let X=a.x+.001*x*a.u,Y=a.lo+.001*y,Z=a.z+.001*x*a.v;
  if(M){
    const zc=M[3]*X+M[7]*Y+M[11]*Z+M[15];
    if(zc<.072)return;
    const limit=zc*1.025+.018+aspect*r*.004;
    if(Math.abs(M[0]*X+M[4]*Y+M[8]*Z+M[12])>limit||Math.abs(M[1]*X+M[5]*Y+M[9]*Z+M[13])>limit)return;
    alpha*=clamp((r/zc-.18)*2.8,0,1);
    if(alpha<=.002)return
  }
  pos.setXYZW(n,X,Y,Z,.001*r);
  params.setXYZW(n,a.nx,a.nz,aspect,h);
  media.setXYZW(n++,a.outer,alpha,taper,slant)
 }
 function begin(x,y,z,camera){
  M=camera?strip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(k.group.matrixWorld).elements:null;
  n=0;eye.set(x,y,z);
  const d=U.sun.value;sun.set(C*d.x-S*d.z,d.y,S*d.x+C*d.z)
 }
 function end(){
  mesh.visible=n>0;geometry.instanceCount=n;
  if(n)for(const a of [pos,params,media]){
    a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
  }
  return n
 }
 return {begin,draw,end,mesh}
}

// Pane metadata is recorded by the existing frame builder. Internal partitions,
// the inset craft window and the light-well roof have no exterior feed here.
export function glassRain(k){
 const panes=[];
 k.weatherPane=(a,l,r,lo,hi,d,n,bar,rows,opts)=>{
  const {face,lip,cover=0,efficiency,outer,court=false}=opts;
  const lines=[lo,...rows.filter(q=>q>lo&&q<hi).sort((p,q)=>p-q),hi];
  for(let j=0;j<n;j++)for(let i=1;i<lines.length;i++){
    const [x,,z]=a.at(l+(r-l)*j/n+bar*.5,0,d);
    const w=(r-l)/n-bar,b=lines[i-1]+bar*.5,h=lines[i]-bar*.5-b;
    if(w<.075||h<.073)continue;
    panes.push({x,z,lo:b,top:b+h,u:a.c,v:a.s,nx:-face*a.s,nz:face*a.c,outer,efficiency,court,
      width:w*1000,height:h*1000,area:w*h,lip:(i===lines.length-1?lip:.057)*1000,cover:cover*1000,
      head:(hi-b-h)*1000,id:panes.length,d2:Infinity})
  }
 };
 return probe=>{
  if(!probe)return;
  let drawing=null,live=[],clock=0,cam=null;
  const stash=new Map();
  function track(){
    const update=k.out.update;
    k.out.update=(dt,t,camera,night)=>{
     cam=camera;
     return update(dt,t,camera,night)
    }
  }
  const wet=k.out.windowRain={panes,track,instances:0,visible:[],pause:false,
    stats:()=>live.map(a=>({id:a.id,d2:a.d2,feed:a.feed,...a.water.stats()}))};
  function nearest(x,y,z){
   let selected=[];
   for(let a of panes){
    const dx=(x-a.x)*1000,dz=(z-a.z)*1000;
    let u=dx*a.u+dz*a.v,side=dx*a.nx+dz*a.nz;
    const du=u-clamp(u,0,a.width),v=(y-a.lo)*1000,dv=v-clamp(v,0,a.height);
    a.d2=(du*du+dv*dv+side*side)*1e-6;
    if(a.d2<3.36*3.36)selected.push(a)
   }
   selected.sort((a,b)=>a.d2-b.d2);
   let area=0;const close=[];
   for(let a of selected){
    if(area>4.3||close.length>=6)break;
    if(area>2.15&&a.d2>3.18&&U.rainRate.value>45)continue;
    area+=a.area;close.push(a)
   }
   for(let a of live)if(!close.includes(a)){
     stash.set(a,{sim:a.water,t:U.time.value});a.water=null
   }
   while(stash.size>10)stash.delete(stash.keys().next().value);
   live=close;wet.visible=close
  }
  function show(a){
   const model=a.water,alpha=clamp((11.24-a.d2)/8.44,0,1);
   // Prioritise larger moving drops when many millimetre-size beads are visible.
   for(const m of model.free){
     const stretch=1.09+.00339*m.speed;
     drawing.draw(a,m.x,m.y,m.r/Math.cbrt(stretch),stretch,m.cap,alpha,
        Math.min(.454,.17+.00095*m.speed),clamp(-m.vx*.004*a.nz,-.168,.168))
   }
   for(const m of model.pinned)if(m){
     const visible=clamp(m.r/Math.sqrt(.23+a.d2)*1.51-.15,0,1);
     const bond=.136*m.r*m.r,stretch=1.+.088*bond+.073*(m.grip-.86);
     drawing.draw(a,m.x,m.y,m.r/Math.cbrt(stretch),stretch,m.cap,alpha*visible,
        Math.min(.302,bond*(.194+.13*m.seed)),(m.seed-.5)*.139)
   }
   if(a.d2>3.84)return;
   for(const d of model.micro)if(d)drawing.draw(a,d.x,d.y,d.r,1,d.cap,.91*alpha,.019,(d.seed-.5)*.079);
   for(const f of model.damp)if(f&&f.v>.049){
     let len=Math.max(2.,f.top-f.bottom),r=clamp(Math.sqrt(f.v/len)*4.18,.2,2.48);
     drawing.draw(a,f.x,.5*(f.bottom+f.top),r,Math.max(1,.57*len/r),.187,.387*alpha*clamp(f.v/.32,0.,1.))
   }
  }
  let lastX=-999,lastY=-999,lastZ=-999,stormStart=Infinity;
  k.fx.push((dt,t,x,y,z)=>{
   let rate=U.rainRate.value;
   if(rate<=.001)stormStart=Infinity;
   else if(stormStart===Infinity)stormStart=t;
   if(!live.length&&rate<=.001&&!stash.size)return;
   if(!live.length&&rate<=.001&&stash.size){
     if(t-stash.values().next().value.t>140)stash.clear();
   }
   const diff=Math.abs(x-lastX)+Math.abs(y-lastY)+Math.abs(z-lastZ);
   if(diff>.17||clock>=.58){
     nearest(x,y,z);clock=0;lastX=x;lastY=y;lastZ=z
   }
   if(!live.length){
     if(drawing){drawing.mesh.visible=false;drawing.mesh.geometry.instanceCount=0}
     wet.instances=0;return
   }
   clock+=dt;
   const w=U.windDir.value,speed=U.wind10.value*U.gust.value;
   const wx=(w.x*C-w.y*S)*speed,wz=(w.x*S+w.y*C)*speed;
   const dry=clamp((1.-U.cloud.value)*(1.-U.night.value),0,1);
   let any=false;
   for(let a of live){
    let [feed,shade,cross]=flux(a,rate,wx,wz);
    a.feed=feed;
    if(!a.water){
     let old=stash.get(a);stash.delete(a);
     let age=old?Math.max(0,U.time.value-old.t):0;
     a.water=old?.sim??new RainPane(a.width,a.height,18434879+7547*a.id);
     if(old&&age>.2)a.water.evaporate(age,dry);
     // Near-field resume: seed unresolved arrivals since the last visit.
     // A wet film at steady rain cannot keep accumulating all day.
     let prior=old?age:t-stormStart;
     if(feed>0&&prior>.2)a.water.feed(Math.min(3.7*feed,feed*prior,3220*a.area),shade)
    }
    const m=a.water;
    if(!wet.pause&&dt>0)m.step(Math.min(.12,dt),feed,shade,cross,dry);
    if(m.wet||m.free.length||m.input>0&&m.input-m.runoff-m.lost-m.carry>.075)any=true
   }
   if(!any){
     if(drawing){drawing.mesh.visible=false;drawing.mesh.geometry.instanceCount=0}
     if(rate===0&&!stash.size){for(let a of live)a.water=null;wet.visible=live=[];lastX=-999}
     wet.instances=0;return
   }
   drawing??=renderer(k,probe);
   drawing.begin(x,y,z,cam);
   if(!wet.hide)for(let a of live)show(a);
   wet.instances=drawing.end()
  })
 }
}
export {vertex,optics};
