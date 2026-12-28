// Submerged rosettes are an estimate of shallow freshwater vegetation. The
// water polygons and exposed bed determine their locations.
import {random} from './shore.js';

const TAU=Math.PI*2, radius=5.75, maxBeds=24, capacity=maxBeds*24*13;
const tile=(x,z)=>x+z*32768;
function series(seed){
 let i=0;
 return ()=>random(seed,++i,137);
}
function plant(shore){
 const beds=[],cells=new Map();
 for(const k of shore.basins){
  const river=k.type==='river', cascade=k.k.startsWith('955206099:');
  const outer=k.y>45, step=outer?44:river?7.1:cascade?4.2:4.6;
  for(let j=0;j<k.rings.length;j++){
   const ring=k.rings[j];
   let area=0;
   for(let i=0,l=ring.length-1;i<ring.length;l=i++)area+=ring[l][0]*ring[i][1]-ring[i][0]*ring[l][1];
   if(Math.abs(area)<33)continue;
   const inward=(j?-1:1)*Math.sign(area);
   const rand=series((random(Math.round(ring[0][0]*100),Math.round(ring[0][1]*100),126)*2147483647)|0);
   let d=step*rand();
   for(let i=0,l=ring.length-1;i<ring.length;l=i++){
    const [x,z]=ring[l],dx=ring[i][0]-x,dz=ring[i][1]-z,len=Math.hypot(dx,dz);
    if(len<.001)continue;
    const tx=dx/len,tz=dz/len,nx=-tz*inward,nz=tx*inward;
    for(;d<len;d+=step*(.29+rand()*1.39)){
     const px=x+d*tx,pz=z+d*tz;
     const shelter=.59+.25*Math.cos(px*.13+pz*.28)+.18*Math.sin(pz*.094-px*.061);
     if(rand()>shelter)continue;
     // River banks extend several metres beneath the water before meeting silt.
     const offset=river?3.6+rand()*6.7:.78+rand()**1.36*(cascade?1.9:3.61);
     const cx=px+offset*nx,cz=pz+offset*nz,mid=shore.sample(k,cx,cz);
     if(!mid||mid.distance<.55||mid.depth<.4)continue;
     const wide=rand()<(river ? .13 : .31),count=6+Math.floor(18*rand()**1.56);
     const girth=.35+.58*rand(),h=(wide ? .185 : .24)*(river ? .83 : 1)*(.68+1.47*rand());
     const roots=[];
     for(let u=0;u<count;u++){
      const phi=TAU*rand(),r=Math.sqrt(rand()),a=Math.cos(phi)*r*girth,b=Math.sin(phi)*r*girth*.52;
      const X=cx+a*tx+b*nx,Z=cz+a*tz+b*nz,p=shore.sample(k,X,Z);
      if(!p||p.distance<=.55||p.depth<=.4||!shore.clear(k,X,Z,.157))continue;
      if(roots.some(o=>(o.x-X)**2+(o.z-Z)**2<.0064))continue;
      const broad=rand()<.127?!wide:wide;
      const height=Math.min(p.depth-.26,h*(1.31-.47*r)*(.596+.746*rand())*(broad?1.17:1.39));
      const n=broad?4+Math.floor(4*rand()):6+Math.floor(8*rand());
      roots.push({x:X,y:p.y-.012,z:Z,height,broad,n,seed:rand()*2147483647|0});
     }
     if(roots.length<3)continue;
     // Short stolons link scattered, smaller offshoots to a parent tuft.
     for(let i=roots.length-1;i>=0&&roots.length<24;i--){
      const o=roots[i],pick=series(o.seed+479);
      if(o.broad||pick()>.307)continue;
      const az=TAU*pick(),r=.059+.129*pick();
      const X=o.x+Math.cos(az)*r,Z=o.z+Math.sin(az)*r,p=shore.sample(k,X,Z);
      if(!p||p.distance<=.55||p.depth<=.4||!shore.clear(k,X,Z,.113))continue;
      if(roots.some(a=>(a.x-X)**2+(a.z-Z)**2<.0025))continue;
      roots.push({x:X,y:p.y-.012,z:Z,height:Math.min(p.depth-.25,o.height*(.215+.391*pick())),
       broad:false,n:3+Math.floor(4*pick()),seed:pick()*2147483647|0,runner:o});
     }
     const bed={x:cx,z:cz,k,roots},id=tile(Math.floor(cx/radius),Math.floor(cz/radius));
     if(!cells.has(id))cells.set(id,[]);
     cells.get(id).push(bed);beds.push(bed);
    }
    d-=len;
   }
  }
 }
 return {cells,beds};
}

// Five vertices across a blade give its midrib a real fold. The shared
// strip is bent, twisted and lit per instance, with no cutout or alpha sort.
function leafStrip(T){
 const g=new T.InstancedBufferGeometry(),pos=[],ix=[];
 const cuts=[0,.078,.156,.236,.311,.397,.48,.56,.64,.72,.8,.87,.93,.97,.991,1];
 for(let j=0;j<cuts.length;j++){
  for(let side=-2;side<=2;side++){
   const i=pos.length/3;
   pos.push(side*.5,cuts[j],0);
   if(j+1<cuts.length&&side<2)ix.push(i,i+1,i+5,i+5,i+1,i+6);
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(new Float32Array(pos.length),3));
 g.setIndex(ix);
 for(const name of ['leafRoot','leafForm','leafSap']){
  const a=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4);
  a.setUsage(T.DynamicDrawUsage);g.setAttribute(name,a);
 }
 g.instanceCount=0;
 return g;
}

function populate(g,local){
 const {leafRoot,leafForm,leafSap}=g.attributes;
 let n=0;
 for(let j=0;j<local.length;j++)for(const root of local[j].roots){
  const {x,y,z,height,broad,seed}=root,rand=series(seed),spin=rand()*TAU;
  const hue=rand(),width=broad ? .063*(.62+.59*rand()) : .0029+.0056*rand();
  if(root.runner){
   const base=root.runner;
   leafRoot.setXYZW(n,x,y+.012,z,0);
   leafForm.setXYZW(n,base.x,base.y+.012,base.z,0);
   leafSap.setXYZW(n,.174,.132,.072,j+rand()*.98);n++;
  }
  for(let i=0;i<root.n;i++){
   const age=i/root.n,angle=spin+2.4*i+.439*rand(),spread=.064+(broad?1.82:1.45)*age**1.59+.294*rand();
   const twist=(rand()-.5)*(broad?2.41:6.25),wide=width*(.641+.622*rand());
   const L=height*(.56+.44*rand())*(1-.147*age**2);
   const shade=.75+.50*rand(),old=age>.61&&rand()<.27;
   leafRoot.setXYZW(n,x+Math.cos(angle)*age*.012,y,z+Math.sin(angle)*age*.012,L);
   leafForm.setXYZW(n,angle,spread,twist,broad?-Math.min(wide,.259*L):Math.min(.0096,wide));
   leafSap.setXYZW(n,shade*(old ? .156 : .079+.072*hue),shade*(old ? .115 : .157+.075*hue),
    shade*(old ? .049 : .036+.006*hue),j+.981*rand());
   n++;
  }
 }
 for(const a of [leafRoot,leafForm,leafSap]){
  a.clearUpdateRanges();a.addUpdateRange(0,4*n);a.needsUpdate=true;
 }
 g.instanceCount=n;
}


const leafVertex=`
 attribute vec4 leafRoot,leafForm,leafSap;
 uniform float leafTime;
 uniform vec4 leafSurge[${maxBeds}];
 uniform vec2 leafWind;
 varying vec3 vLeafWorld;
 varying vec4 vBlade;
 varying vec3 vSap;
 void growLeaf(out vec3 tip, out vec3 n){
  float u=position.x, s=position.y, L=leafRoot.w;
  if(leafForm.w==0.){
   vec3 dir=normalize(leafForm.xyz-leafRoot.xyz);
   vec3 side=vec3(-dir.z,0.,dir.x);
   tip=mix(leafRoot.xyz,leafForm.xyz,s)+side*(.012*sin(s*4.4)*sin(s*3.14159)+u*.00121);
   tip.y+=.0043*sin(s*4.7)+.001*(1.-u*u);
   n=normalize(vec3(0.,1.,0.)+.51*u*side);
   vBlade=vec4(u,s,.0,2.);
   vSap=leafSap.rgb;
   return;
  }
  vec4 flow=leafSurge[int(leafSap.w)];
  float angle=leafForm.x;
  float broad=step(leafForm.w,0.);
  float seed=fract(leafSap.w);
  float p=dot(leafRoot.xz,vec2(2.31,.94))+.64*seed;
  float wave=sin(1.75*leafTime+p-s*1.36)+.334*sin(3.013*leafTime-p*1.448-s);
  float flicker=sin(3.92*leafTime+angle*1.8+seed*3.-s*4.16);
  vec2 radial=vec2(cos(angle),sin(angle));
  vec2 side=vec2(-radial.y,radial.x);
  vec2 current=flow.xy+leafWind*(.019+.018*wave+flow.z*.062);
  current+=side*(wave*(.043+.076*flow.w)+flicker*(.013+.014*flow.w));
  // Basal tissue stays pinned. Length is conserved to first order by
  // redirecting growth down-current instead of stretching the tips.
  // Waves reach the flexible tip later than the sheath. Long ribbons
  // have a second shallow bend and a variable hook towards the light.
  float roll=sin(seed*16.+3.1*s+wave*.195)*(.078+.123*seed);
  float bow=smoothstep(.45,.98,s)*(.167+.251*seed);
  vec2 lean=radial*leafForm.y*(.094+.865*s+.137*wave*s)+current*(1.23-.39*broad)*s;
  lean+=((1.-.68*broad)*roll*side+bow*vec2(cos(p),sin(p)))*s;
  float bend=dot(lean,lean);
  vec3 centre=leafRoot.xyz+vec3(lean.x,1.,lean.y)*s*L*inversesqrt(1.+1.15*bend);
  float hang=(.231+.46*seed)*smoothstep(.47,1.86,leafForm.y);
  float arch=smoothstep(.54,1.26,s);
  centre.y-=min((centre.y-leafRoot.y)*.62,hang*arch*arch*L);
  float twist=angle+leafForm.z*s*(.56+.44*s)+.145*wave*s+.125*flicker*s;
  vec3 across=vec3(-sin(twist),0.,cos(twist));
  vec3 axis=normalize(vec3(lean.x*1.77,1.-.07*bend-1.6*hang*arch,lean.y*1.77));
  vec3 face=normalize(cross(across,axis));
  across=normalize(cross(axis,face));
  // Rounded narrow blades and a second, oval leaf with a narrow petiole.
  float wideT=clamp((s-.311)/.689,0.,1.);
  float shape=pow(max(0.,sin(wideT*3.141593)),.563)*(1.116-.308*wideT);
  float ribbon=(.65+.35*smoothstep(0.,.24,s))*sqrt(max(.0,1.-pow(s,37.)));
  float width=abs(leafForm.w)*mix(ribbon,shape+.043*(1.-wideT),broad);
  float ripple=sin(26.*s+angle*2.+u*2.7)+.344*cos(36.*s+seed*19.);
  width*=1.+.023*ripple;
  float ridge=(.28-.047*broad)*(1.-abs(u))+.08*u*u*ripple;
  tip=centre+width*(u*across+ridge*face);
  n=normalize(face+u*(.343-.132*ripple)*across);
  vBlade=vec4(u,s,seed,broad);
  vSap=leafSap.rgb*(.32+.68*smoothstep(.0,.63,s));
 }
`;
const leafFragment=`
 uniform vec3 leafSun;
 uniform float leafNight,leafCloud;
 varying vec3 vLeafWorld;
 varying vec4 vBlade;
 varying vec3 vSap;
 vec3 leafTint(){
  float u=vBlade.x,s=vBlade.y,id=vBlade.z;
  if(vBlade.w>1.5)return vSap;
  float broad=vBlade.w;
  float arc=u*(1.+broad*.237*abs(u)*cos((s-.641)*7.61));
  float ribs=(2.+floor(3.*id)+1.*broad)*6.283185;
  float veins=pow(.5+.5*cos(arc*ribs),7.)*.166;
  float crossVein=pow(.5+.5*cos(148.*s+abs(arc)*5.91),13.)*.077*broad;
  float centre=1.-smoothstep(.014,.091-.043*broad,abs(u));
  float speckle=sin(s*52.+id*9.)*cos(11.*u+12.*s+id*11.);
  float fleck=smoothstep(.59,.95,speckle+.191*cos(s*162.+u*41.));
  float tawny=smoothstep(.74,1.02,s+.033*speckle)*smoothstep(.41,.91,id)+.46*fleck;
  vec3 tint=vSap*(1.+.099*speckle+veins+crossVein+.27*centre);
  return tint*mix(vec3(1.),vec3(1.25,.493,.341),min(1.,tawny))+.13*vSap*smoothstep(.84,1.,abs(u));
 }
`;
// Thin leaves transmit a portion of daylight from the back, strongest
// along the more translucent margins. Keep depth for the water pass.
const leafBacklight=`
 vec3 skyRay=mat3(viewMatrix)*(-refract(-leafSun,vec3(0.,1.,0.),.75019));
 float day=(1.-leafNight)*(1.-.87*leafCloud)*max(leafSun.y,0.);
 float beam=max(0.,-dot(normal,skyRay));
 float rim=pow(max(0.,dot(normalize(vViewPosition),-skyRay)),3.);
 float thin=smoothstep(.025,.589,vBlade.y)*(.684+.316*abs(vBlade.x));
 outgoingLight+=day*(.49*beam+.263*rim+.072)*thin*diffuseColor.rgb*vec3(.84,1.,.659);
 #include <opaque_fragment>
`;
function foliage(T,uniforms,beams){
 const material=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.722,metalness:0});
 material.name='沉水植物 · 折叶与叶脉';
 material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms);
  s.vertexShader=leafVertex+s.vertexShader
   .replace('#include <beginnormal_vertex>','vec3 sprout,objectNormal; growLeaf(sprout,objectNormal);')
   .replace('#include <begin_vertex>','vec3 transformed=sprout; vLeafWorld=sprout;');
  s.fragmentShader=leafFragment+s.fragmentShader
   .replace('#include <color_fragment>','diffuseColor.rgb*=leafTint();')
   .replace('#include <opaque_fragment>',leafBacklight);
  beams?.patch(s,'leaf','vLeafWorld');
 };
 return material;
}

export function installSubmerged({THREE:T,D,camera,U},shore,beams){
 const {cells,beds}=plant(shore);
 const geo=leafStrip(T),drive=Array.from({length:maxBeds},()=>new T.Vector4());
 const uniforms={leafSurge:{value:drive},leafWind:{value:new T.Vector2()},leafTime:{value:0},
  leafSun:U.sun,leafNight:U.night,leafCloud:U.cloud};
 const mesh=new T.Mesh(geo,foliage(T,uniforms,beams));
 mesh.name='浅水 · 沉水草丛';mesh.frustumCulled=false;mesh.visible=false;mesh.receiveShadow=true;
 shore.group.add(mesh);
 const last=new T.Vector3(Infinity,Infinity,Infinity);
 let active=[];
 function select(p){
  last.copy(p);
  const ix=Math.floor(p.x/radius),iz=Math.floor(p.z/radius),local=[];
  for(let i=ix-1;i<=ix+1;i++)for(let j=iz-1;j<=iz+1;j++){
   const group=cells.get(tile(i,j));if(!group)continue;
   for(const b of group){
    if(p.y>b.k.y+3.11||p.y<b.k.y-b.k.depth-.63)continue;
    b.r2=(p.x-b.x)**2+(p.z-b.z)**2;
    if(b.r2<radius*radius)local.push(b);
   }
  }
  if(local.length>maxBeds){local.sort((a,b)=>a.r2-b.r2);local.length=maxBeds}
  if(local.length===active.length&&local.every((b,i)=>b===active[i]))return;
  active=local;mesh.visible=active.length>0;
  if(mesh.visible)populate(geo,active);else geo.instanceCount=0;
 }
 function update(dt,t){
  if(!shore.group.visible)return;
  const p=camera.position;
  if(last.distanceToSquared(p)>.48**2)select(p);
  if(!active.length)return;
  uniforms.leafTime.value=t;
  uniforms.leafWind.value.copy(U.windDir.value).multiplyScalar(Math.min(2.75,U.wind10.value*.29));
  for(let i=0;i<active.length;i++){
   const b=active[i],w=D.hydro.sample(b.x,b.z,b.k,t);
   const speed=Math.hypot(w.vx,w.vz),gain=1.51/(.71+speed);
   drive[i].set(w.vx*gain+w.nx*.332,w.vz*gain+w.nz*.332,w.vy,Math.min(1,speed+w.rapid*.416));
  }
 }
 return {mesh,beds,update};
}

