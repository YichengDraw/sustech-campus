// 大沙河，一小片投光草地。World coordinates are metres. The three fixtures,
// drifts and colours are estimates inside the area marked by campus map #13.
import {D,rng,signal,smooth} from '../../src/base.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const X=186,Z=211,TAU=2*Math.PI;
const fixtures=[
 // x, z, centre height, ground aim x/z, beam radius
 [183.96,216.92,1.78,184.42,211.85,4.7],
 [190.34,206.59,1.68,185.67,208.46,4.5],
 [191.22,216.15,1.84,188.99,212.08,4.3]
];
const highlights=`
uniform vec4 proj[3];
uniform vec4 aim[3];
uniform float lamp,clock;
varying vec3 groveP;
float hashG(vec2 p) {
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
// Each patch and every blade sample the same projected mask. Flecks move
// only slightly in the mask, while the grass bends through the cones.
vec3 lightAt(vec3 p) {
 vec3 result=vec3(0.);
 for(int i=0;i<3;i++) {
  vec3 d=p-proj[i].xyz,dir=aim[i].xyz-proj[i].xyz;
  float floorD=max(.001,proj[i].y-aim[i].y), along=dot(d,dir)/dot(dir,dir);
  float height=p.y-aim[i].y;
  vec2 plane=proj[i].xz+d.xz*(floorD/max(.26,floorD-height));
  vec2 local=plane-aim[i].xz;
  float fade=(1.-smoothstep(.37,1.,length(local)/aim[i].w))*smoothstep(.13,.60,along);
  // The grass catches low warm spill between the sharply focused spots.
  float fill=max(.0,.58-dot(p.xz-aim[i].xz,p.xz-aim[i].xz)*.016);
  result+=vec3(.122,.12,.056)*smoothstep(.08,.44,height)*fill;
  if(fade<.0001)continue;
  float seed=proj[i].w;
  vec2 field=mat2(.84,-.5426,.5426,.84)*local;
  field+=vec2(.065*sin(.29*clock+seed+field.y),.041*cos(.27*clock+seed+field.x));
  vec2 p2=field*2.04+seed;
  vec2 grid=floor(p2);
  float f=hashG(grid),u=hashG(grid+1.83),s=hashG(grid+7.14);
  vec2 jitter=mix(vec2(.177),vec2(.823),vec2(f,u)),r=fract(p2)-jitter;
  float width=.032+.054*s*s;
  float phase=.5+.5*sin(clock*(.52+.76*s)+32.*u);
  float size=dot(r,r)/(width*width);
  float star=exp2(-size*1.61)*1.34+.19*exp2(-size*.171)+1.66*exp2(-size*14.);
  star*=1.-smoothstep(.089,.178,length(r));
  float on=smoothstep(.14,.86,phase)*.89+.11;
  float dapple=.55+.29*sin(3.31*field.y+1.2*sin(field.x*5.1))+.13*cos(5.84*field.x+field.y);
  vec3 warm=mix(vec3(1.,.64,.224),vec3(1.,.87,.435),f);
  result+=fade*(warm*star*on*step(.22,s)+vec3(.059,.052,.021)*dapple);
 }
 return result;
}`;

// Mirror just the existing grass triangles under the light. No terrain changes,
// extra collision floor, surface-height estimates or per-frame ray casts.
function receiver(T,u){
 const {verts:p,indices:id}=D.land,arr=[];
 for(let i=0;i<id.length;i+=3){
  const a=id[i]*3,b=id[i+1]*3,c=id[i+2]*3;
  if(Math.min(p[a],p[b],p[c])>X+9||Math.max(p[a],p[b],p[c])<X-9||
   Math.min(p[a+2],p[b+2],p[c+2])>Z+9||Math.max(p[a+2],p[b+2],p[c+2])<Z-9)continue;
  arr.push(p[a],p[a+1],p[a+2],p[b],p[b+1],p[b+2],p[c],p[c+1],p[c+2]);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(arr,3));
 const mat=new T.ShaderMaterial({
  name:'萤火虫森林 · 草地投光',transparent:true,depthWrite:false,
  blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
  uniforms:{...u,lawn:{value:D.tex.meadow}},
  vertexShader:`varying vec3 groveP;
  void main(){groveP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:highlights+`
  uniform sampler2D lawn;
  void main(){
   vec3 l=lightAt(groveP);
   vec3 grass=texture2D(lawn,groveP.xz/vec2(3.1,-3.1)).rgb;
   gl_FragColor=vec4(l*mix(vec3(.51,.50,.43),grass*3.,.73),lamp);
  }`
 });
 return new T.Mesh(geo,mat);
}

function projectors(T,H,group,u) {
 const enclosures=[],glass=[],colliders=[],lights=[];
 const Y=new T.Vector3(0,1,0),tmp=new T.Quaternion();
 function shape(g,p,q,tint) {
  const g2=g.index?g.toNonIndexed():g;
  if(g!==g2)g.dispose();
  g2.deleteAttribute('uv');g2.applyQuaternion(q);g2.translate(p.x,p.y,p.z);
  let n=g2.getAttribute('position').count,colors=new Float32Array(3*n),c=new T.Color(tint);
  for(let i=0;i<n;i++)c.toArray(colors,3*i);
  g2.setAttribute('color',new T.BufferAttribute(colors,3));
  (tint===0xffda9d?glass:enclosures).push(g2);
 }
 const vec=(...args)=>new T.Vector3(...args),body=0x343b3a,edge=0x65716e,bolt=0x929995;
 const round=(a,b,r,c,tip=r,m=16,open=false)=>{
  const v=b.clone().sub(a);
  shape(new T.CylinderGeometry(tip,r,v.length(),m,1,open),a.clone().lerp(b,.5),tmp.setFromUnitVectors(Y,v.normalize()),c);
 };
 for(const [x,z,h,tx,tz,rad] of fixtures){
  let y=H(x,z),src=vec(x,y+h,z),aim=vec(tx,H(tx,tz),tz),dir=aim.clone().sub(src).normalize();
  let side=Y.clone().cross(dir).normalize(),up=dir.clone().cross(side);
  let at=(s=0,b=0,t=0)=>src.clone().addScaledVector(dir,s).addScaledVector(side,b).addScaledVector(up,t);
  const stem=v=>vec(x,y+v,z);
  round(stem(-.035),stem(.035),.13,0x6f7166,.128,12);
  round(stem(.035),stem(.053),.10,edge);
  round(stem(.053),stem(.21),.056,body,.043);
  round(stem(.21),stem(h-.14),.033,body,.030);
  round(stem(h-.17),stem(h-.125),.045,edge);
  for(let s of [-1,1]){
   let a=stem(h-.134),b=a.clone().addScaledVector(side,s*.094);
   round(a,b,.013,edge);round(b,at(0,.094*s),.013,body);
   round(at(0,.066*s),at(0,.104*s),.021,edge);
   round(at(0,.104*s),at(0,.111*s),.012,bolt,.012,6);
  }
  round(at(-.147),at(-.115),.048,body,.065);
  round(at(-.115),at(.056),.065,body,.069);
  for(let j=0;j<5;j++)round(at(-.116+j*.014),at(-.109+j*.014),.074,0x252c2c);
  round(at(.053),at(.087),.076,edge);
  round(at(.087),at(.089),.069,0x181d1e);
  round(at(.089),at(.102),.058,0x80928f,.047);
  round(at(.102),at(.109),.047,0x1b211f,.042);
  round(at(.109),at(.111),.038,0xffda9d);
  round(at(.087),at(.143),.076,body,.079,24,true);
  round(at(.139),at(.145),.081,edge,.081,24,true);
  for(let j=0;j<4;j++){
   const a=TAU*j*.25+.61,dx=Math.cos(a)*.077,dz=Math.sin(a)*.077;
   round(vec(x+dx,y+.053,z+dz),vec(x+dx,y+.062,z+dz),.009,bolt,.009,6)
  }
  colliders.push({center:[x,y+h*.5,z],size:[.134,h+.07,.134]});
  const fill=at(.72);
  lights.push({x:fill.x,y:fill.y,z:fill.z,c:0xffdfae,intensity:2.36,radius:4.47});
  u.proj.value.push(new T.Vector4(x,y+h,z,u.proj.value.length*11.51+7.4));
  u.aim.value.push(new T.Vector4(tx,aim.y,tz,rad));
 }
 const steel=new T.MeshStandardMaterial({name:'防眩射灯 · 金属支架',vertexColors:true,side:T.DoubleSide,roughness:.44,metalness:.55});
 const optics=new T.MeshStandardMaterial({name:'射灯 · 暖白透镜',vertexColors:true,emissive:0xffd591,roughness:.24});
 for(let [list,mat] of [[enclosures,steel],[glass,optics]]) {
  const mesh=new T.Mesh(mergeGeometries(list),mat);list.forEach(g=>g.dispose());
  mesh.castShadow=mat===steel;mesh.receiveShadow=true;group.add(mesh)
 }
 return {colliders,lights,optics};
}

// A clump carries arching leaves, narrow stems and small radial awns.
// The lower-detail version keeps the same tuft placements and silhouettes.
function tuft(T,r,full,flowers){
 const ps=[],ns=[],cs=[],details=[],idx=[];
 function vertex(x,y,z,nx,ny,nz,col,light=1){
  const n=Math.hypot(nx,ny,nz);
  ps.push(x,y,z);ns.push(nx/n,ny/n,nz/n);cs.push(light*col.r,light*col.g,light*col.b);
 }
 function ribbon(n,section,kind=0){
  let start=ps.length/3;
  for(let j=0;j<=n;j++){
   section(j/n); details.push(-1,j/n,kind,1,j/n,kind);
   let a=start+j*2;
   if(j)idx.push(a-2,a-1,a,a,a-1,a+1);
  }
 }
 for(let i=0;i<(flowers?18:full?66:21);i++){
  const a=TAU*r(),x=Math.cos(a),z=Math.sin(a),base=.145*r(),curl=r(),v=.47+r()*.47,
   len=flowers?.15+.15*r():.33+.43*curl,w=(flowers?.023:.008+.012*r())*(full?1:1.7),
   bend=(r()-.5)*.33,leaf=new T.Color(r()<.08?0xa0904d:r()<.45?0x6a9741:0x96b653);
  ribbon(full?5:3,t=>{
   let f=base+t*len*(.10+.87*t),k=bend*t*t,ww=w*(.16+.96*Math.cos(1.583*t)),
    y=v*(1.9*t-t*t*(.78+.94*curl))*(flowers?.39:.77);
   for(let s of [-1,1]){
    const b=k+ww*s;
    vertex(f*x-z*b,y,f*z+x*b,x*(.39-curl*t),.33+t,z*(.39-curl*t),leaf,.255+1.04*t);
   }
  },1)
 }
 for(let i=0;i<(flowers?6:full?9:5);i++){
  let a=TAU*r(),x=Math.cos(a),z=Math.sin(a),b=.09+.22*r(),h=.60+.43*r(),
   sideX=-z,sideZ=x,stem=new T.Color(0x9ca765);
  if(flowers){b*=.74;h*=.424}
  const tip=t=>[x*(.047+b*t*t),h*t,z*(.047+b*t*t)];
  for(let o=0;o<(full?2:1);o++)ribbon(full?4:2,t=>{
   const [u,y,v]=tip(t);
   for(let s of [-1,1])vertex(u+s*(o?x:sideX)*.003,y,v+s*(o?z:sideZ)*.003,x,.61,z,stem,.32+.54*t)
  });
  let ear=new T.Color(flowers?(r()<.8?0xffdf73:0xfff7e4):(r()<.23?0xc69371:r()<.4?0xe3ceab:0xfff4d3));
  if(flowers){
   const [u,y,v]=tip(1),seed=new T.Color(0xca7919);
   for(let j=0;j<8;j++){
    const t=j*TAU/8+a,dx=Math.cos(t),dz=Math.sin(t),w=.008;
    ribbon(2,k=>{
     for(let s of [-1,1]){
      let wide=s*w*(k===.5?1:.26);
      vertex(u+.027*k*dx-dz*wide,y+.002*k+.008*k*k+.005*dx*k,v+.027*k*dz+dx*wide,dx*.1,1,dz*.1,k===0?seed:ear);
     }
    })
   }
  }else{
   const amp=.12+r()*.094;
   const spike=t=>[x*(.047+b+amp*t*(.27+t*.67)),h+amp*(.955*t-.263*t*t),z*(.047+b+amp*t*(.27+t*.67))];
   for(let j=0;j<2;j++)ribbon(full?5:3,t=>{
    const [u,y,v]=spike(t),p=a+j*Math.PI*.5+.3;
    for(let s of [-1,1]){
     let w=(full?.016:.017)*(.12+.92*Math.pow(Math.sin(t*3.10),.52))*s;
     vertex(u+w*Math.cos(p),y-.31*w,v+w*Math.sin(p),x*.36,1,z*.36,ear,.66+.42*t)
    }
   },2);
  }
 }
 const g=new T.BufferGeometry();
 for(const [name,attr] of [['position',ps],['normal',ns],['color',cs],['groveDetail',details]])g.setAttribute(name,new T.Float32BufferAttribute(attr,3));
 g.setIndex(idx);return g;
}

function plant(T,H,group,u){
 const r=rng(20210722),bunches=[],flowers=[];
 const material=new T.MeshStandardMaterial({name:'大沙河 · 白穗草花',vertexColors:true,side:T.DoubleSide,roughness:.97});
 material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u,{breeze:signal.wind});
  s.vertexShader='attribute vec3 groveDetail; varying vec3 groveP,gDetail; uniform float clock,breeze;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    gDetail=groveDetail;
    vec3 root=instanceMatrix[3].xyz;
    float phase=root.x*.97+.46*root.z;
    float a=.028*sin(phase+1.26*clock)+.013*cos(2.8*clock-.76*phase);
    vec3 flutter=vec3(a,.0,a*.51)*position.y*position.y*breeze;
    groveP=(instanceMatrix*vec4(position,1.)).xyz+flutter;
    transformed+=inverse(mat3(instanceMatrix))*flutter;
  `);
  s.fragmentShader=highlights+'varying vec3 gDetail;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float edge=abs(gDetail.x);
   if(gDetail.z>1.5) {
    // The bristles follow the curving seed head and lean toward the tip.
    float t=(gDetail.y-.119*edge)*93.;
    float seed=hashG(vec2(floor(t),7.1*sign(gDetail.x)));
    float comb=abs(fract(t)-.5);
    float thickness=clamp(1.-.49*seed-.62*comb,.37,1.);
    if(edge>thickness)discard;
    diffuseColor.rgb*=.69+.43*edge+.22*seed+.22*comb;
   } else if(gDetail.z>.5) {
    float spine=exp(-31.*edge);
    float fineVeins=.03*cos(gDetail.x*27.4+1.5*gDetail.y);
    diffuseColor.rgb*=.84+.16*edge+.19*spine+fineVeins+.11*gDetail.x;
   }
  `).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   if(lamp>.001)totalEmissiveRadiance+=lamp*lightAt(groveP)*(.41+diffuseColor.rgb*1.43);
  `);
 };
 // Keep an open crossing from the greenway between the existing trunks.
 const drifts=[
  [181.83,214.41,2.83,.98,.56,13],[182.4,210.16,2.19,1.05,-.93,12],
  [186.19,206.62,3.56,1.19,-.37,22],[190.42,209.3,2.67,1.12,-1.21,15],
  [188.42,212.3,1.66,.93,.42,7],[185.15,215.74,1.6,.78,-.38,8],
  [192.51,213.64,1.84,.88,.96,8],[178.57,211.06,1.72,.83,.47,6],
  [184.15,211.91,1.93,.64,.38,9],[185.88,208.44,2.23,.77,.29,10],
  [189.33,210.15,1.67,.76,.86,8],[183.51,208.33,1.41,.75,-.2,9],
  [181.51,215.10,1.83,.6,-.84,9],[188.52,206.46,1.68,.74,-.93,9]
 ];
 const trunks=D.g.trees.filter(([x,z])=>Math.hypot(x-X,z-Z)<14);
 for(const [x,z,w,h,a,count] of drifts){
  const c=Math.cos(a),s=Math.sin(a);
  for(let i=0;i<count;i++){
   let angle=i*2.4+.15*r(),d=Math.sqrt((i+.37)/count);
   let u=w*Math.cos(angle)*d,v=h*Math.sin(angle)*d;
   const tx=x+c*u-s*v,tz=z+c*v+s*u;
   if(trunks.some(([u,v])=>Math.hypot(tx-u,tz-v)<.59)||fixtures.some(([u,v])=>Math.hypot(tx-u,tz-v)<.37))continue;
   bunches.push([tx,tz,.71+.45*r()-.21*d]);
   if((i>count*.51&&r()<.49)||r()<.07)flowers.push([tx+.32*Math.cos(angle+a),tz+.32*Math.sin(angle+a),.63+.44*r()])
  }
 }
 function meadow(list,full,flower=false){
  const geo=tuft(T,rng(flower?722:full?822:797),full,flower),mesh=new T.InstancedMesh(geo,material,list.length);
  mesh.name=flower?'草坡野花':full?'白穗观赏草':'白穗观赏草 · 远';
  const scale=new T.Object3D(),random=rng(173);
  for(let i=0;i<list.length;i++){
   const [x,z,k]=list[i];
   scale.position.set(x,H(x,z)-.017,z);
   scale.rotation.y=random()*TAU;
   scale.scale.set(k*(.96+.25*random()),k,k*(.91+.40*random()));scale.updateMatrix();
   mesh.setMatrixAt(i,scale.matrix);
   mesh.setColorAt(i,new T.Color().setRGB(.75+.39*random(),.82+.28*random(),.66+.35*random()));
  }
  mesh.castShadow=full;mesh.receiveShadow=true;
  mesh.computeBoundingSphere();group.add(mesh);return mesh
 }
 return [meadow(bunches,true),meadow(bunches,false),meadow(flowers,true,true)];
}

export function buildGrove({THREE:T,H}){
 const group=new T.Group(),island=new T.Group();
 group.name='大沙河 · 萤火虫森林';group.add(island);
 const u={proj:{value:[]},aim:{value:[]},clock:{value:0},lamp:{value:0}};
 const {optics,lights,colliders}=projectors(T,H,island,u);
 const pool=receiver(T,u);island.add(pool);
 const [near,far,flowers]=plant(T,H,island,u);
 const x=189.13,z=215.59;
 const spawns=[{name:'萤火虫森林',kind:'景观',pos:[x,H(x,z)+1.65,z],target:[185.34,H(185.34,210.85)+.42,210.85]}];
 const center=new T.Vector3(X,H(X,Z),Z);
 function update(dt,t,camera,night){
  let d=camera.position.distanceTo(center);
  island.visible=d<87;
  if(!island.visible)return;
  u.clock.value=t;u.lamp.value=smooth(.06,.87,night)*(1-smooth(45,84,d));
  pool.visible=u.lamp.value>.001;
  optics.emissiveIntensity=.03+5.48*u.lamp.value;
  near.visible=d<29;far.visible=!near.visible;flowers.visible=d<22;
 }
 function dispose(){
  const materials=new Set();
  island.traverse(o=>{if(o.geometry){o.geometry.dispose();materials.add(o.material);if(o.isInstancedMesh)o.dispose()}});
  for(const m of materials)m.dispose();
 }
 return {group,spawns,lights,colliders,update,dispose};
}
