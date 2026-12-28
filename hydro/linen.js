// Small movable poolside effects. The OSA picture identifies this row of
// chairs; the damp cotton and sandals are set dressing, not survey data.
import {coat} from '../src/wetGear.js';
import {T,PI,standard,signal as U} from '../src/base.js';
const {sin,cos,max,min,abs,sqrt}=Math;
function practiceKit(){
 const p=[],uv=[],c=[],index=[],mark=new T.Color();
 function skin(n,m,fn,flipped=false){
  const base=p.length/3;
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [x,y,z,u,v,colour,shade=1]=fn(i/n,j/m);
   p.push(x,y,z);uv.push(u,v);
   mark.set(colour).multiplyScalar(shade);
   c.push(mark.r,mark.g,mark.b);
   if(i&&j){
    let d=base+j*(n+1)+i,a=d-n-2,b=a+1,e=d-1;
    if(flipped)index.push(a,d,b,a,e,d);
    else index.push(a,b,d,a,d,e)
   }
  }
 }
 function done(){
  const g=new T.BufferGeometry();
  for(const [name,value,n] of [['position',p,3],['uv',uv,2],['color',c,3]])g.setAttribute(name,new T.Float32BufferAttribute(value,n));
  g.setIndex(index);g.computeVertexNormals();
  return g
 }
 return {skin,done}
}

function towel({skin}){
 // Both ends droop independently from a curved crown. Measure the textile
 // coordinates along the material so the hem follows the folds.
 const W=.301,L=.828,stone=0xeee6d6;
 const panel=(s,t,below=0)=>{
  const x0=(s-.5)*W,y0=t*L,arc=(y0-.266)/.143,phase=PI*min(1,max(0,arc));
  const front=arc<0,back=arc>1,sign=back?-1:1;
  const depth=front?-arc*.143:back?(arc-1)*.143:0;
  const a=depth/(front?.266:.419);
  const drift=.13*sin(4.723*s+.8)+.008*cos(21*s);
  const pleat=.53*sin(19.3*s+.81*t)+.31*sin(38*s+.447*t)+.19*cos(66.41*s-2*t);
  const x=x0-.012+.014*a*(drift+sign*.29)+.0024*pleat;
  const crest=.8798-1.15*max(0,abs(x)-.017)**2;
  const width=.046+.006*pleat;
  const tail=.064*depth*(1.+drift)+.0047*sin(16.8*s+1.2*t)*a;
  const roll=(max(0,.0029-min(y0,L-y0))+.0011*max(0,1.-min(s,1-s)*68.));
  const r=width+roll+below,arcRise=.027+below+.002*pleat;
  const fold=.013*(1.+a)*pleat*min(1,depth*11.);
  const y=crest-arcRise*(1.-sin(phase))-depth-tail+.0085*pleat*a;
  // The mould leans forward below the crest. Carry the valley of each
  // fold just clear of the slat front, even next to the horizontal rail.
  const loose=-.224+.986*x*x+cos(phase)*(r+fold+.012*a);
  const edge=-.147+.962*x*x-.133*max(0,y-.516)+below;
  const z=front?max(edge,loose+.043*a):loose;
  const dark=1.-.106*(.93-pleat)*min(1,a+.19)-.251*a*(.762+.33*sin(s*23.+4.97*t));
  return [x,y,z,s*W,t*L,stone,max(.47,dark-.211*(below<0))]
 };
 skin(46,62,panel);
 for(const s of [0,1])skin(1,62,(q,t)=>panel(s,t,-q*.0039));
 for(const t of [0,1])skin(46,1,(s,q)=>panel(s,t,-q*.0039));
}

function sandal({skin},side){
 // Two slightly different sizes, rubber edge welt, contoured insole,
 // undercut floating arch and a continuous vaulted strap with rolled ends.
 const yaw=side>0?-.128:.194,C=cos(yaw),S=sin(yaw),length=side>0?.281:.284;
 const foot=(s,t,y,dye,gain=1)=>{
  let belly=.003*sin(9.7*t),a=2*t-1;
  let width=.0589*sqrt(max(.007,1.-a**4))*(.949+.07*cos(5*t-1));
  let x=width*s+side*belly,z=(t-.5)*length;
  return [side*.068+C*x+S*z,y,.029+.032*side+C*z-S*x,3+s,t,dye,gain]
 };
 const rubber=0x44595f,top=0x5e696b,blue=0x236680;
 const sole=t=>.0002+.011*max(.0,1.-t*7.)**2+.0035*max(.0,t*8.-7.)**2;
 const rise=(s,t)=>.022+.0037*s*s+.0036*(t-.24)+sole(t)+
   .0062*(.5-s*.49*side)*max(0,1.-abs(t-.561)*4.)**2;
 skin(11,35,(i,t)=>{
  const s=i*2.-1.;
  return foot(.981*s,t,rise(s,t),top,.694+.216*cos(s*2.43)*cos(1.4*t-.28))
 });
 skin(11,35,(i,t)=>foot(.948*(i*2-1),t,sole(t),rubber,.61),true);
 for(const sign of [-1,1]){
  skin(5,35,(i,t)=>{
   const s=sign*(.981+.058*sin(i*PI)-.033*i);
   return foot(s,t,rise(sign,t)*(1.-i)+sole(t)*i,rubber,.786+.219*cos(i*7))
  });
  skin(5,13,(i,j)=>{
   const t=.142+.293*j;
   return foot(sign*(1.023+.061*i),t,sole(t)+.007+.017*i,blue,.79+.23*i)
  })
 }
 for(const t of [0,1])skin(4,1,(i,d)=>foot(2*i-1,t,sole(t)+d*(rise(2*i-1,t)-sole(t)),rubber,.738));
 function strap(i,j,d=0){
   const u=(i-.5)*PI,s=sin(u);
   const m=.138+.303*j+.022*(s*side+cos(u*.51));
   const outer=(1.065+.079*sin(j*PI)+d);
   const y=.0275+(.051+.014*j+.049*d)*cos(u)+.0027*sin(j*PI);
   const gain=.818+.18*cos(u-1)*cos(PI*j-.73);
   return foot(outer*s,m,y,(j<.041||j>.954)?0x4a7c84:blue,gain)
 }
 skin(17,15,strap);
 for(const t of [0,1])skin(17,1,(i,j)=>strap(i,t,-j*.059))
}


function cotton(){
 const m=standard('poolPracticeKit',0xffffff,.863,.009,{side:T.DoubleSide,vertexColors:true});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 thread;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nthread=uv;');
  s.fragmentShader='varying vec2 thread;\n'+s.fragmentShader.replace('#include <color_fragment>',String.raw`
  #include <color_fragment>
  float meshWidth=max(fwidth(thread.x),fwidth(thread.y));
  vec2 micro=thread*vec2(617.,676.);
  float microW=1.-smoothstep(.00037,.00166,meshWidth);
  float p=sin(micro.x*6.283)*cos(micro.y*6.283);
  float j=fract(dot(fract(floor(micro)*vec2(.41877,.38711)),vec2(.41741,11.413437)));
  if(thread.x<.6){
   float y=min(thread.y,.828-thread.y);
   float x=min(thread.x,.301-thread.x);
   float rim=min(y,x);
   float a=1.-smoothstep(.0043,.0059+meshWidth,rim);
   float soft=max(.00019,.52*meshWidth);
   float bars=(1.-smoothstep(.009-soft,.009+soft,abs(y-.038)))+
              (1.-smoothstep(.0015-soft,.0015+soft,abs(abs(y-.038)-.015)));
   diffuseColor.rgb*=mix(vec3(1.),vec3(.027,.213,.273),clamp(bars,0.,1.));
   diffuseColor.rgb*=1.-.114*a;
   diffuseColor.rgb*=1.+(.148*p+.289*(j-.5))*microW;
  }else{
   diffuseColor.rgb*=.938+.149*fract(j+.1*p);
  }
 `);
 };
 m.customProgramCacheKey=()=> 'terry cloth';
 return m;
}
export function restKit(parent,p,angle){
 const kit=practiceKit();towel(kit);sandal(kit,-1);sandal(kit,1);
 const m=new T.Mesh(kit.done(),cotton());m.name='游泳池 · 休息椅上的棉巾与拖鞋';
 m.position.set(...p(0,0,0));m.rotation.y=angle;
 m.receiveShadow=true;m.castShadow=true;parent.add(m)
}


// EVA is closed-cell foam. It holds water around the finger openings and
// on the surface, but its physical mass and volume do not change here.
export function kickboardFinish(board){
 const shell=board?.mesh?.children;
 if(!shell?.length)return;
 for(const mesh of shell){
  const m=mesh.material;
  m.normalScale.set(.105,.105);
  m.onBeforeCompile=s=>{
   s.uniforms.filmOnEva=U.wet;
   s.vertexShader='varying vec3 evaPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nevaPoint=position;');
   s.fragmentShader='varying vec3 evaPoint;\nuniform float filmOnEva;\n'+s.fragmentShader
    .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    // Roll-off around each of the two bevelled finger openings.
    vec2 aperture=vec2(abs(evaPoint.x)-.061,evaPoint.z-.102);
    float rd=length(aperture/vec2(.041,.019));
    float edgeEv=1.-smoothstep(.91,1.411,rd);
    float wearEv=1.-smoothstep(.0019,.009,abs(evaPoint.y-.019));
    float dewEv=.311*filmOnEva*(.32+.67*wearEv);
    vec2 foamP=evaPoint.xz*613.+evaPoint.y*101.3;
    float fs=length(fwidth(foamP));
    float pores=fract(dot(fract(floor(foamP)*vec2(.4021,.6913)),vec2(13.687,7.491)));
    float nxFoam=(pores-.5)*(1.-smoothstep(.321,1.77,fs));
    diffuseColor.rgb*=1.-.099*edgeEv-.21*dewEv+.136*nxFoam;
    roughnessFactor=max(.21,roughnessFactor-.133*edgeEv-.347*dewEv+.117*nxFoam);
 `);
  };
  m.customProgramCacheKey=()=> 'eva-finger-grip';
 }
 // All three extrusion layers use the body's own frame. The buoyancy
 // solver calls feed only upon contact; share its true interface normals.
 let coating;
 board.wetGear={
  feed(axis,d){
   if(!coating)coating=shell.map(coat);
   for(const layer of coating)layer.feed(axis,d)
  },
  dry(){if(coating)for(const layer of coating)layer.dry()},
  dispose(){if(coating)for(const layer of coating)layer.dispose();coating=null}
 };
}


// One mould shared by the ten poolside chairs. Keep the original seat pad,
// back height, and footprint. The splayed feet terminate on the tile.
export function sideChairs(group){
 const {skin,done}=practiceKit(),blue=0x769bc3,base=0x5c85b8;
 function rim(i){
  const a=i*2*PI;
  return [Math.sign(cos(a))*abs(cos(a))**.452,Math.sign(sin(a))*abs(sin(a))**.452]
 }
 function rail(path,m=3,n=12,colour=blue){
  skin(n,m,(i,t)=>{
   let [x,y,z,rx,rz,k=1]=path(t),[dx,dz]=rim(i);
   return [x+dx*rx,y,z+dz*rz,0,t,colour,k*(.953+.047*dz)]
  });
  for(const t of [0,1])skin(n,1,(i,d)=>{
   let [x,y,z,rx,rz,k=1]=path(t),[dx,dz]=rim(i);
   return [x+d*dx*rx,y,z+d*dz*rz,0,0,colour,k]
  },t===1)
 }
 // Foot caps, front strut, back posts and rounded armrests.
 for(const s of [-1,1]){
  for(const q of [-1,1]){
   rail(t=>[s*(.224-.033*t),.015+.431*t,q*(.21-.041*t),.018+.013*t,.018+.012*t,.819+.137*t],3,12);
   rail(t=>[.224*s,t*.019,.21*q,.0177+.0019*t,.0178+.0018*t,.636],1,8,base)
  }
  rail(t=>[s*(.211-.019*t*t),.439+.397*t,-.173-.029*t,.022-.005*t,.031-.011*t,.927+.035*t],3,12);
  rail(t=>[s*(.203+.005*t),.445+.142*t,.151+.026*t,.019,.022,.92],2,8);
  skin(12,8,(i,t)=>{
   let [dx,dy]=rim(i),r=.024*(1.-.414*t**5);
   return [s*(.204+.004*sin(t*PI))+r*dx,.596-.017*t-.011*t**6+.011*dy,-.192+.388*t,i,t,blue,.975+.106*dy]
  });
  skin(12,1,(i,t)=>{
   let [dx,dy]=rim(i);return [s*.204+t*.0141*dx,.568+t*.011*dy,.196,0,0,blue]
  })
 }
 // The seat mould has a shallow central dip and a rolled front edge.
 skin(28,8,(i,t)=>{
  let [x,z]=rim(i),r=t<.75?t*1.286:t<.9?1.:.992;
  const H=.441+.018*r*r-.007*max(0,z)**6*r-(t>.8?(t-.8)*.165:0);
  return [.243*r*x,H,.223*r*z,0,0,blue,.753+.132*t]
 });
 skin(28,1,(i,t)=>{
  let [x,z]=rim(i);
  return [.241*x*t,.427-.007*max(0,z)**6*t,.221*z*t,0,0,base,.793]
 },true);
 // Seven vertical slats are fused to a pair of curved horizontal rails.
 for(let j=-3;j<=3;j++){
  rail(t=>{
   let x=j*(.052-.003*t);
   return [x,.459+.332*t,-.167-.049*t+.92*x*x,.017+.002*sin(t*PI),.011,.864+.122*t]
  },3,8)
 }
 for(const top of [0,1]){
  skin(22,8,(t,s)=>{
   const u=(t-.5)*2,x=(top?.207:.223)*u,z=-.181-.044*top+.907*x*x;
   const w=sin(PI*t)**.131;
   const h=top?.875-.034*u*u:.524;
   const a=[0,.012,.026,.126,.132,.126,.024,.011,0][Math.round(s*8)];
   const d=[-.006,-.019,-.021,-.018,0,.016,.022,.017,-.006][Math.round(s*8)];
   return [x,h-a*(top?1.:.475)*w,z+d*w,0,0,top?0x81a9cd:blue,.912+.08*cos(s*PI*2)]
  })
 }
 const mat=standard('bluePoolChairs',0xffffff,.418,.018,{side:T.DoubleSide,vertexColors:true});
 const seats=new T.InstancedMesh(done(),mat,10),m=new T.Matrix4();
 seats.name='游泳池 · 蓝塑椅';seats.castShadow=true;seats.receiveShadow=true;
 group.add(seats);let n=0;
 return (p,a)=>{
  m.makeRotationY(a);m.setPosition(...p(0,0,0));seats.setMatrixAt(n++,m);
  seats.instanceMatrix.needsUpdate=true
 }
}

