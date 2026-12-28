// Rain on recessed panes. Reuse the contact model and the two-interface
// optics used in the workshops; project reflected rays into each library's
// own interior capture. A top-hung pane rotates about its top rail.
import {signal as U} from '../src/base.js';
import {RainPane,flux} from '../second/adhesion.js';
import {vertex,optics} from '../second/wetGlass.js';

const clip=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const maxSheets=8,limit=20500;
const shader=`
 uniform sampler2D captures;
 uniform vec4 rainRoom[8];
 uniform vec3 rainA[8],rainB[8];
 uniform vec2 layoutUV;
 uniform vec3 hazeRain;
 int secRoom(vec3 source){return 8+int(air.x+.5);}
 vec3 secView(int room,vec3 source,vec3 d,float night,float mip){
   int ix=room%8;
   vec4 eye=rainRoom[ix];
   vec3 lo=rainA[ix]+.02,hi=rainB[ix]-.02;
   vec3 pt=clamp(source,lo,hi);
   vec3 hit=(mix(lo,hi,step(vec3(0.),d))-pt)/(abs(d)+.00001)*sign(d);
   vec3 look=room>=8?normalize(pt+d*min(hit.x,min(hit.y,hit.z))-eye.xyz):d;
   vec2 uv=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
   vec2 st=(vec2(mod(eye.w,layoutUV.x),floor(eye.w/layoutUV.x))+clamp(uv,vec2(.01,.018),vec2(.99,.982)))/layoutUV;
   vec3 image=mix(textureLod(captures,st,mip).rgb,textureLod(captures,st+vec2(0.,.5),mip).rgb,night)*2.0;
   if(room<8){
     vec3 ambient=mix(vec3(.127,.153,.149),mix(vec3(.887,.962,1.083),hazeRain,.39),smoothstep(-.23,.383,d.y));
     vec3 exterior=mix(ambient,vec3(.018,.033,.063),night);
     image=mix(image,exterior,.572+.412*abs(d.y));
   }
   return image;
 }
`;
function fragment(decodeLog){
 // On an opened top-hung sash, "up" in the plane is no longer world Y.
 const lookup=decodeLog?shader.replace('if(room<8){','image=(exp2(image*2.)-1.)/3.; if(room<8){'):shader;
 return optics.replace('vec3 ambient(',lookup+'\nvec3 ambient(')
  .replace('vec3 q0=vec3(dot(q,across),q.y*zScale,dot(q,axis));',
     'vec3 panelUp=cross(axis,across);vec3 q0=vec3(dot(q,across),dot(q,panelUp)*zScale,dot(q,axis));')
  .replace('dot(d,across),d.y*zScale','dot(d,across),dot(d,panelUp)*zScale')
  .replace('vec3(0.,dy*zScale,0.)','panelUp*(dy*zScale)')
  .replace('vec3 n=vec3(shape.x,0.,shape.y),t=vec3(n.z,0.,-n.x);',
    'vec3 n=vec3(shape.x,sqrt(max(0.,1.-dot(shape.xy,shape.xy))),shape.y),t=normalize(vec3(n.z,0.,-n.x));');
}
function emitter(T,group,image,columns,tiles,label,decodeLog){
 const V=()=>new T.Vector3(),eye=V(),sun=V(),P=new T.Matrix4();
 const A=Array.from({length:maxSheets},V),B=Array.from({length:maxSheets},V);
 const loc=Array.from({length:maxSheets},()=>new T.Vector4());
 const m=new T.ShaderMaterial({
   name:label+' · 窗面雨滴',vertexShader:vertex,fragmentShader:fragment(decodeLog),
   uniforms:{
    secEye:{value:eye},secSun:{value:sun},secDusk:U.night,secCloud:U.cloud,
    captures:{value:image},hazeRain:U.haze,rainA:{value:A},rainB:{value:B},rainRoom:{value:loc},
    layoutUV:{value:new T.Vector2(columns,2*Math.ceil(tiles/columns))}
   },
   transparent:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide
 });
 const g=new T.InstancedBufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);
 function attr(name){
  const p=new T.InstancedBufferAttribute(new Float32Array(limit*4),4).setUsage(T.DynamicDrawUsage);
  g.setAttribute(name,p);return p;
 }
 const anchor=attr('anchor'),profile=attr('profile'),media=attr('media');
 const mesh=new T.Mesh(g,m);mesh.name=label+' · 玻璃雨迹';mesh.renderOrder=5;
 mesh.frustumCulled=false;mesh.visible=false;group.add(mesh);
 let n=0,matrix;
 function start(camera,x,y,z){
  eye.set(x,y,z);sun.copy(U.sun.value).applyAxisAngle(up,-group.rotation.y);
  matrix=P.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(group.matrixWorld).elements;n=0;
 }
 const up=new T.Vector3(0,1,0);
 function sheet(p,i,shape,room){
  const [spot,lo,hi]=room;
  loc[i].set(...spot,p.index);A[i].fromArray(lo);B[i].fromArray(hi);
  const {s,c}=shape,ox=p.x+.0014*p.nx,oz=p.z+.0014*p.nz;
  const alpha=clip((11.61-p.d2)*.1613),a=p.water;
  function draw(x,y,r,stretch,cap,weight,taper,slant){
   if(n>=limit||weight<=.002)return;
   const u=x*.001,v=(p.height-y)*.001;
   const X=ox+u*p.u+p.nx*v*s,Y=p.top-c*v,Z=oz+u*p.v+p.nz*v*s;
   const M=matrix,w=M[3]*X+M[7]*Y+M[11]*Z+M[15],extent=w*1.018+.015+stretch*r*.003;
   if(w<.046||Math.abs(M[0]*X+M[4]*Y+M[8]*Z+M[12])>extent||Math.abs(M[1]*X+M[5]*Y+M[9]*Z+M[13])>extent)return;
   const density=clip((r/w-.125)*2.38)*alpha*weight;
   if(density<=.002)return;
   anchor.setXYZW(n,X,Y,Z,.001*r);
   profile.setXYZW(n,p.nx*c,p.nz*c,stretch,cap);
   media.setXYZW(n++,i,density,taper,slant);
  }
  for(const d of a.free){
   const aspect=1.075+.00332*d.speed;
   draw(d.x,d.y,d.r/Math.cbrt(aspect),aspect,d.cap,1,Math.min(.438,.173+d.speed*.00078),clip(-d.vx*.00376*p.face,-.167,.167));
  }
  for(const d of a.pinned)if(d){
   const b=.136*d.r*d.r,stretch=1.+.086*b+.077*(d.grip-.86);
   draw(d.x,d.y,d.r/Math.cbrt(stretch),stretch,d.cap,1,Math.min(.286,b*(.182+.14*d.seed)),(d.seed-.5)*.11);
  }
  if(p.d2<3.54){
   for(const d of a.micro)if(d)draw(d.x,d.y,d.r,1,d.cap,.908,.019,(d.seed-.5)*.083);
   for(const f of a.damp)if(f&&f.v>.042){
    const length=Math.max(2,f.top-f.bottom),r=clip(Math.sqrt(f.v/length)*4.23,.22,2.51);
    draw(f.x,(f.top+f.bottom)*.5,r,Math.max(1,.561*length/r),.176,.403*clip(f.v/.326),.096,0);
   }
  }
 }
 function end(){
  g.instanceCount=n;mesh.visible=n>0;
  if(n)for(const a of [anchor,profile,media]){a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true}
  return n;
 }
 return {start,sheet,end,mesh};
}

// a,b are [local X,local Z]. Outward is the left normal [-dz,dx]
// multiplied by face. Bars are absolute model-local Y values in metres.
export function createPaneWater({T,group,mirrorAtlas,probeRooms,columns=4,label='阅览室',decodeLog=false,maxArea=5.627,focus=0}){
 const panes=[],history=new Map();let live=[],gpu=null;
 const api={panes,wall,update,instances:0,visible:live,
  stats:()=>live.filter(a=>a.water).map(a=>({id:a.id,tile:a.index,d2:a.d2,feed:a.feed,...a.water.stats()}))};
 function wall(a,b,y0,y1,{bays=1,bars=[],stile=.052,bar=.043,face=1,lip=.042,cover=0,efficiency=.613,angle=null,court=false,index}={}){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.083)return;
  const u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,nx=-v*face,nz=u*face;
  const lines=[y0,...bars.filter(y=>y>y0&&y<y1).sort((a,b)=>a-b),y1];
  for(let j=0;j<bays;j++)for(let i=1;i<lines.length;i++){
   const btm=lines[i-1]+bar*.5,top=lines[i]-bar*.5;
   const w=L/bays-stile,h=top-btm;
   if(w<.062||h<.058)continue;
   const x=a[0]+u*(L*j/bays+stile*.5),z=a[1]+v*(L*j/bays+stile*.5);
   const p={x,z,lo:btm,top,u,v,nx,nz,width:w*1000,height:h*1000,area:w*h,
    lip:(i===lines.length-1?lip:bar*.87)*1000,cover:cover*1000,head:1000*(y1-top),
    id:panes.length,angle,court,face,efficiency,index,d2:Infinity};
   panes.push(p);
  }
 }
 function choose(p){
  if(p.index!=null)return;
  const x=p.x+.0005*p.u*p.width-p.nx*.49,z=p.z+.0005*p.v*p.width-p.nz*.49,y=(p.top+p.lo)*.5;
  let best=1e20;
  for(const [i,[q,a,b]]of probeRooms.entries()){
   const dx=Math.max(a[0]-x,x-b[0],0),dy=Math.max(a[1]-y,y-b[1],0),dz=Math.max(a[2]-z,z-b[2],0);
   const score=21*(dx*dx+dz*dz)+36*dy*dy+(q[0]-x)**2+(q[1]-y)**2+(q[2]-z)**2;
   if(score<best){best=score;p.index=i}
  }
 }
 function select(x,y,z,time,fx,fz){
  const nearest=[];
  for(const p of panes){
    const dy=Math.max(p.lo-y,y-p.top,0);
    if(dy>3.36)continue;
    const dx=x-p.x,dz=z-p.z,s=dx*p.u+dz*p.v,t=dx*p.nx+dz*p.nz;
    if(Math.abs(t)>3.41)continue;
    const along=Math.max(-s,s-p.width*.001,0);p.d2=along*along+t*t+dy*dy;
    if(p.d2<11.31){
       if(focus){
          // Favour the visible side of a broad pane when looking across it.
          // The actual eye, drop shapes and depth fade stay in camera space.
          const shift=fx*p.u+fz*p.v;
          const slant=Math.max(-s-shift,s+shift-p.width*.001,0);
          p.rank=slant*slant+t*t+dy*dy
       }
       nearest.push(p)
    }
  }
  nearest.sort(focus?(a,b)=>a.rank-b.rank:(a,b)=>a.d2-b.d2);
  const next=[];let area=0;
  for(const p of nearest){
   if(area>maxArea||next.length===maxSheets)break;
   choose(p);next.push(p);area+=p.area;
  }
  for(const p of live)if(!next.includes(p)&&p.water){
   history.set(p,{time,data:p.water});p.water=null;
  }
  while(history.size>12)history.delete(history.keys().next().value);
  api.visible=live=next;
 }
 let lx=-1e4,ly=-1e4,lz=-1e4,begin=null,refresh=1;
 function update(dt,time,cam,x,y,z){
  if(!mirrorAtlas||!cam?.projectionMatrix)return;
  const rate=U.rainRate.value;
  if(rate>.001)begin??=time;else begin=null;
  if(rate<=.001&&!live.length&&!history.size)return;
  let fx=0,fz=0;
  if(focus&&cam.matrixWorld){
     const m=cam.matrixWorld.elements,c=Math.cos(group.rotation.y),s=Math.sin(group.rotation.y);
     fx=(-m[8]*c+m[10]*s)*focus;fz=(-m[8]*s-m[10]*c)*focus
  }
  if(refresh>.65||Math.abs(lx-x-fx)+Math.abs(ly-y)+Math.abs(lz-z-fz)>.176){
    select(x,y,z,time,fx,fz);refresh=0;lx=x+fx;ly=y;lz=z+fz;
    if(!rate&&time-history.values().next().value?.time>170)history.clear();
  }
  refresh+=dt;
  const wind=U.windDir.value,speed=U.wind10.value*U.gust.value;
  const C=Math.cos(group.rotation.y),S=Math.sin(group.rotation.y),
    wx=(wind.x*C-wind.y*S)*speed,wz=(wind.x*S+wind.y*C)*speed;
  let active=false;
  const drying=(1.-U.cloud.value)*(1.-U.night.value);
  for(const p of live){
    const theta=p.angle?.()||0,c=Math.cos(theta),s=Math.sin(theta);
    const [feed,shade,cross]=flux(p,rate,wx,wz);
    p.feed=feed;p.s=s;p.c=c;
    if(!p.water){
      const old=history.get(p);history.delete(p);
      const age=Math.max(0,time-(old?.time??begin??time));
      p.water=old?.data??new RainPane(p.width,p.height,48613+3943*p.id);
      if(old&&age>.15)p.water.evaporate(age,drying);
      if(feed>0&&age>.19)p.water.feed(Math.min(3.24*feed,feed*age,3295*p.area),shade);
    }
    const model=p.water;
    if(dt>0)model.step(Math.min(.12,dt),feed,shade,cross,drying);
    if(model.wet||model.free.length||model.input-model.runoff-model.lost-model.carry>.08)active=true;
  }
  if(!active){
    if(gpu){gpu.mesh.visible=false;gpu.mesh.geometry.instanceCount=0;}
    api.instances=0;
    if(rate<=.001){for(const p of live)p.water=null;api.visible=live=[];lx=-9999}
    return;
  }
  gpu??=emitter(T,group,mirrorAtlas,columns,probeRooms.length,label,decodeLog);
  gpu.start(cam,x,y,z);for(let i=0;i<live.length;i++){const p=live[i];gpu.sheet(p,i,p,probeRooms[p.index])}
  api.instances=gpu.end();
 }
 return api;
}
