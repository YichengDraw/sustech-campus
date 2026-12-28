// The three saplings, low ground cover and pale gravel are visible on the
// front face of official VR 17. Branch angles and leaf species are estimated.
// Positions refer to the local structural frame, with a clear stair at x=37.32.
import {D,signal} from '../src/base.js';
import {rand} from '../science/kit.js';
import {cz as Z,base as b} from './frame.js';

const tau=2*Math.PI,phi=2.39996323;
const soil=b+.234,edging=b+.217;
function surface(T){
 const positions=[],rgb=[],uv=[],indices=[];
 function put(v,c,u,w){
  positions.push(v.x,v.y,v.z);rgb.push(c.r,c.g,c.b);uv.push(u,w);
  return positions.length/3-1;
 }
 function finish(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  return g;
 }
 return {put,ix:indices,finish};
}

// A short, recurved rachis carries opposing leaflets with a folded midrib.
// The house leaf-vein texture runs from the petiole toward the tip.
function frond(T){
 const {put,ix,finish}=surface(T);
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const tone=k=>new T.Color(k,k,k);
 const level=t=>.068*t-.083*t*t;
 for(let i=0;i<=5;i++){
  const t=i*.2,w=.00186-t*.0012;
  const j=put(V(.318*t,level(t),w),tone(.73),t,.484);
  put(V(.318*t,level(t),-w),tone(.71),t,.516);
  if(i)ix.push(j-2,j,j-1,j-1,j,j+1);
 }
 function leaflet(t,angle,len,w,droop,s){
  const x=.318*t,h=level(t),c=Math.cos(angle),a=Math.sin(angle);
  const point=(u,z,lift,shade)=>put(V(x+len*c*u-w*a*z,
   h+.056*u-droop*u*u+lift+.006*s*z,len*a*u+w*c*z),tone(shade),u,.5-z*.483);
  const i=point(0,0,0,.62);
  point(.382,.91,0,.91);point(.407,0,.008,1.17);point(.382,-.91,-.002,.76);
  point(.708,.74,.004,1.13);point(.708,-.74,.002,.88);
  point(1,0,-.002,1.03);
  ix.push(i,i+1,i+2,i,i+2,i+3,
   i+1,i+4,i+2,i+2,i+4,i+5,i+2,i+5,i+3,i+4,i+6,i+5);
 }
 for(let j=0;j<4;j++)for(const s of [1,-1]){
  const bend=Math.sin(j*4.73+s);
  leaflet(.109+.226*j+.027*s,s*(1.162-.105*j+.143*bend),
   .137+.024*Math.sin(j*.86)-.007*bend,.0227+.0031*bend,.058+.013*bend+.008*j,s);
 }
 leaflet(.981,.056,.142,.027,.098,1);
 return finish();
}

// Fine, bending blades fill the ground between the larger three-dimensional
// leaves. The cutout is generated here, not sampled from the reference.
function fringe(T,materials){
 return materials.make('检测中心 · 细长叶',384,192,c=>{
 const rnd=rand(1717);
 c.fillStyle='#d2d997';c.fillRect(0,0,5,192);
 for(let j=0;j<83;j++){
  const base=47+291*rnd(),reach=(rnd()-.5)*186,dry=rnd()<.09;
  const h=(dry?48:75)+(dry?75:108)*rnd(),y=192-h*(.38+.59*rnd());
  const w=2.1+5.4*rnd(),end=base+reach;
  const g=c.createLinearGradient(base,192,end,192-h);
  g.addColorStop(0,dry?'#4c4526':'#42602b');g.addColorStop(.58,dry?'#8a773d':'#82a654');
  g.addColorStop(1,dry?'#c6a454':'#a5b76b');
  c.fillStyle=g;
  c.beginPath();c.moveTo(base-w*.54,192);
  c.bezierCurveTo(base-w*.51,192-h*.56,base+reach*.45-w*.64,192-h*1.05,end,y);
  c.bezierCurveTo(base+reach*.5+w*.59,192-h,base+w*.56,192-h*.55,base+w*.53,192);
  c.closePath();c.fill();
 }
 },false);
}
function groundTuft(T){
 const {put,ix,finish}=surface(T);
 for(let i=0;i<3;i++){
  const a=Math.cos(i*2.31),c=Math.sin(i*2.31),h=.157+.031*Math.sin(4*i);
  const v=(x,z,y,u,b)=>put(new T.Vector3(a*x-c*z,y,c*x+a*z),
   new T.Color(b,b,b),u,y>0?1:0);
  const j=v(-.195,0,0,.047,.696);
  v(-.214,-.046,h,.047,1.17);v(0,.023,0,.51,.73);v(0,-.032,h*1.04,.51,1.04);
  v(.192,0,0,.996,.684);v(.203,-.059,h*.92,.996,1.153);
  ix.push(j,j+1,j+2,j+2,j+1,j+3,j+2,j+3,j+4,j+4,j+3,j+5);
 }
 // The nearby blades bend continuously over their tips. Keep the narrow
 // strip of opaque texels at the left margin for the solid curved leaves.
 for(let i=0;i<3;i++){
  const a=Math.cos(i*phi),c=Math.sin(i*phi),h=.126+.027*Math.cos(i);
  const v=(x,z,y,b)=>put(new T.Vector3(a*x-c*z,y,c*x+a*z),
   new T.Color(b*.83,b,b*.79),.004,.5);
  for(let j=0;j<=4;j++){
   const t=j/4,x=.012+(.109+.029*i)*t*(.38+.62*t);
   const y=h*t*(2.25-(1.41+.18*Math.cos(i*2.17))*t);
   const z=.018*Math.sin(t*3.42+i*1.82),w=.0047*(1.-t*t)+.00009;
   const k=v(x,z-w,y,.239+.625*t);
   v(x,z+w,y+.001*t,.282+.641*t);
   if(j)ix.push(k-2,k,k-1,k-1,k,k+1)
  }
 }
 return finish();
}
function pebble(T,close){
 const g=new T.SphereGeometry(1,close?11:7,close?4:2,0,tau,0,close?2.318:2.016),p=g.attributes.position,n=g.attributes.normal,colors=[];
 const tex=g.attributes.uv;
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j),r=1+.046*Math.sin(4.73*x+y*4.7+z*4.98);
  p.setXYZ(j,x*r,y*r,z*r);
  n.setXYZ(j,x,y,z);tex.setXY(j,.41+x*.081+y*.039,.688-z*.081+.037*y);
  const c=.39+.81*Math.max(-.417,y);
  colors.push(c*1.038,c,c*.955);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));return g;
}

// Between the larger stones, a finer bed fills the rim of the planter.
// The patch is one metre long; draw its tiny gravel and seam on a single
// repeatable surface to avoid another few thousand individual pebbles.
function gravelBed(k){
 const {T}=k;
 const map=k.materials.make('检测中心 · 小砾石',512,128,(c,w,h)=>{
   const rnd=rand(31707);
   c.fillStyle='#9a8d75';c.fillRect(0,0,w,h);
   for(let i=0;i<1912;i++){
    const x=rnd()*w,y=rnd()*h,a=rnd()*Math.PI;
    const l=2.55+5.86*rnd(),t=l*(.47+.434*rnd());
    const p=118+Math.floor(rnd()*83);
    const v=(n)=>'rgb('+Math.round(n*(p+8))+','+Math.round(n*p)+','+Math.round(n*(p-17))+')';
    const shade=c.createRadialGradient(-l*.226,-t*.24,l*.073,0,0,l);
    shade.addColorStop(0,v(1.047));shade.addColorStop(.5,v(.884));shade.addColorStop(1,v(.605));
    for(let u of x<l?[x,x+w]:x>w-l?[x,x-w]:[x]){
     c.save();c.translate(u,y);c.rotate(a);c.scale(1,t/l);
     c.beginPath();c.arc(0,0,l,0,tau);c.fillStyle=shade;c.fill();c.restore()
    }
   }
 });
 const mat=k.mat.courtGravel=new T.MeshStandardMaterial({name:'检测中心 · 砾石垫层',map,
   roughness:.95,bumpMap:map,bumpScale:.00061});
 const g=new T.BufferGeometry(),pos=[],uv=[],idx=[];
 function strip(x,z,X,Z1,d){
   const j=pos.length/3,h=edging+.0019,l=Math.hypot(X-x,Z1-z),u=(Z1-z)*d/l,v=(x-X)*d/l;
   pos.push(x,h,z,X,h,Z1,X+u,h,Z1+v,x+u,h,z+v);
   uv.push(0,.03,l,.03,l,.97,0,.97);idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 strip(24.879,Z+3.939,37.26,Z+3.939,.205);
 strip(37.26,Z-3.969,24.879,Z-3.969,.221);
 strip(24.879,Z-3.748,24.879,Z+3.734,.232);
 strip(37.26,Z+3.734,37.26,Z-3.748,.219);
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
 const bed=new T.Mesh(g,mat);bed.receiveShadow=true;bed.name=mat.name;return bed
}
export function courtPlant(k){
 const {T,zone2,mat,shadow}=k;
 const rnd=rand(17751),between=(a,c)=>a+(c-a)*rnd();
 const color=(c,f=1)=>new T.Color(c).multiplyScalar(f);
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const offset=(p,az,d,dy)=>V(p.x+Math.cos(az)*d,p.y+dy,p.z+Math.sin(az)*d);
 const crown=mat.courtLeaf=mat.foliage.clone(),low=mat.courtGrass=mat.foliage.clone();
 crown.name='检测中心 · 复叶';crown.color.setRGB(1.424,1.508,1.465);
 low.name='检测中心 · 地被';low.map=fringe(T,k.materials);low.alphaTest=.464;
 low.color.setRGB(1.484,1.539,1.515);low.roughness=.81;
 crown.onBeforeCompile=s=>{
  s.uniforms.courtTime=signal.time;s.uniforms.courtWind=signal.wind;
  s.vertexShader='uniform float courtTime,courtWind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.853,.712))+courtTime*1.914;
   transformed.y+=position.x*clamp(courtWind,.0,2.4)*(.0097*sin(phase)+.0041*sin(phase*1.673));
  `);
 };
 const wood=mat.courtTrunk=new T.MeshStandardMaterial({name:'检测中心 · 枝干',map:D.tex.bark||null,
  side:T.DoubleSide,roughness:.906,vertexColors:true});
 const stones=mat.courtPebble=new T.MeshStandardMaterial({name:'检测中心 · 河砾',vertexColors:true,map:D.tex.sand||null,roughness:.78});
 if(D.tex.sand)stones.color.setRGB(3.292,3.832,4.412);
 const dummy=new T.Object3D();
 const over=[],grass=[],rock=[];
 const tree=surface(T);
 function instance(list,pos,a,b,c,az,tilt,roll,tint){
  dummy.position.copy(pos);dummy.scale.set(a,b,c);
  dummy.rotation.set(roll,-az,tilt,'YZX');dummy.updateMatrix();
  list.push([dummy.matrix.clone(),tint]);
 }
 function tubes(p,q,r,R,tint,n=5){
  const dir=q.clone().sub(p),l=dir.length();dir.normalize();
  const side=dir.clone().cross(Math.abs(dir.z)<.91?V(0,0,1):V(1,0,0)).normalize();
  const front=side.clone().cross(dir);
  for(let i=0;i<=n;i++){
   const a=i*tau/n;
   const u=side.clone().multiplyScalar(Math.cos(a)).addScaledVector(front,Math.sin(a));
   const j=tree.put(p.clone().addScaledVector(u,r),tint,i*.32/n,.0);
   tree.put(q.clone().addScaledVector(u,R),tint,i*.32/n,l*.92);
   if(i)tree.ix.push(j-2,j-1,j,j,j-1,j+1);
  }
 }
 function spray(p,az,scale,brightness,warm){
  const n=3+Number(rnd()>.63);
  for(let i=0;i<n;i++){
   const d=between(.736,1.132)*scale;
   const hue=warm?0xb67445:rnd()<.22?0x8baf76:rnd()<.55?0x678558:0x355737;
   instance(over,p,d,d,d*between(.91,1.16),az+(i===0?.0:i===1?1.15:i===2?-1.19:2.47)+between(-.25,.25),
    between(-.45,.59)+(i>2?.317:0),between(-.496,.564),color(hue,brightness*between(.74,1.31)));
  }
 }
 function sapling(x,z,h,r,num){
  const center=V(x,soil-.026,Z+z),fork=between(0,6.2),bark=color(0xa99e8d,1.087);
  shadow(x,Z+z,soil,2.45,2.12,fork);
  shadow(x,Z+z,soil,.93,.79,fork);
  for(let j=0;j<7;j++){
   let t=fork+j*.901,p=offset(center,t,.037,.11),q=offset(center,t,.243,-.018);
   tubes(p,q,.026,.0051,bark,5);
  }
  for(let s=0;s<3;s++){
   const angle=fork+s*phi;
   const H=h*(s===0?1:s===1?.798:.72);
   const radial=s===0?.26:between(.395,.559);
   let p=offset(center,angle,s?.074:.014,0),rad=s===0?.047:.027;
   for(let tier=0;tier<6;tier++){
    const t=[.24,.425,.6,.754,.891,.983][tier];
    const axis=angle+.31*Math.sin(tier*1.83);
    const q=offset(center,axis,radial*t,H*t);
    const tip=.0037+rad*(1.-t);
    tubes(p,q,rad,tip,bark,tier<3?7:5);
    rad=tip;p=q;
    if(tier===0||tier===1&&s)continue;
    if(!s&&tier===5){
     // Spear of new growth above the western sapling, and the
     // oblique silver-green sprays crossing the near crown in VR 17.
     if(num===0)instance(over,p,1.416,1.013,.219,3.64,1.451,.026,color(0x9a9535,1.74));
     if(num===2){
      instance(over,p,1.588,1.191,1.305,3.74,.483,.36,color(0x9bb489,2.227));
      instance(over,p,1.293,1.025,1.121,2.51,.715,-.416,color(0x98ac7e,2.581))
     }
    }
    const limbs=s?1:tier===5?2:3;
    for(let j=0;j<limbs;j++){
     let theta=fork+phi*(tier+s*.79)+j*tau/limbs+between(-.306,.261);
     const L=r*between(.622,.947)*(tier===5?.53:s?.689:1);
     const up=H*(tier===5?.018:between(.007,.134));
     const a=offset(q,theta+.113,L*.465,up*.884),e=offset(a,theta-.15,L*.49,up*.41);
     tubes(q,a,.0124,.00832,bark,5);tubes(a,e,.0092,.0041,bark,4);
     const light=(tier===5?1.615:tier<3?.511:.887)*(num===2?1.573:1.18);
     for(const side of [-1,1]){
      const dir=theta+side*between(.54,1.2),to=offset(a,dir,L*between(.32,.592),between(-.047,.133));
      tubes(a,to,.0057,.0029,bark,4);
      spray(to,dir,between(.862,1.087),light,num===1&&tier===2&&rnd()<.192);
     }
     spray(e,theta,between(1.,1.23),light,false);
    }
   }
  }
 }
 // Projected from VR17 front. The nearest crown falls below the two
 // more distant tips, with its low leaders visible through the black rail.
 sapling(26.03,-.359,4.343,1.425,0);
 sapling(31.304,2.739,3.24,1.168,1);
 sapling(33.08,-.66,3.023,1.022,2);
 const palette=[0xe6ddcb,0xe2d1b4,0xf0e4d3,0xc0ad98,0x968d7d,0xc4bfb5,0x716657,0xd6c8b7];
 function stream(x,z,len,az,rows){
  const cx=Math.cos(az),sz=Math.sin(az);
  for(let j=0;j<rows;j++){
   for(let l=.043+rnd()*.059;l<len-.038;l+=between(.092,.107)){
    const w=between(.032,.05),d=between(.019,.033),h=between(.015,.036);
    const v=(j-(rows-1)*.5)*.062+between(-.009,.009);
    const tint=palette[Math.floor(rnd()*palette.length)];
    instance(rock,V(x+cx*l-sz*v,edging+.003+rnd()*.005,z+sz*l+cx*v),w,h,d,
     az+between(-.52,.52),between(-.116,.14),between(-.108,.122),color(tint,between(.79,1.201)));
   }
  }
 }
 stream(24.899,Z-3.858,12.343,0,3);stream(24.899,Z+3.836,12.343,0,3);
 stream(24.992,Z-3.725,7.438,Math.PI*.5,3);stream(37.146,Z-3.725,7.438,Math.PI*.5,3);
 // Reuse the former 22 shrub and 144 stone draws as the ground-cover
 // palette. Downstream roof equipment, trees and bike bays retain their seed.
 const speckle=Array.from({length:22*3+144*4},k.rnd);
 for(let i=0;i<42;i++)for(let j=0;j<27;j++){
  const x=25.303+i*.2811+between(-.092,.093),z=Z-3.536+j*.272+between(-.086,.087);
  const patch=Math.sin(.827*x-.633*z)*Math.cos(x*2.086+z*.119);
  const h=between(.793,1.244)*(.93+.251*patch+.093*Math.cos(x*1.983-z*3.371));
  const tone=rnd()<.12?0xceb57a:rnd()<.49?0x9bb096:0xb4bfa8;
  instance(grass,V(x,soil-.011,z),between(.918,1.319),h,between(.838,1.286),rnd()*tau,0,0,color(tone,.665+.357*speckle[(i*27+j)%speckle.length]+.108*patch));
 }
 zone2('检测中心 · 绿庭',31.156,Z,41,g=>{
  for(let sign of [-1,1]){
   for(let j=0;j<9;j++)shadow(25.577+j*1.366,Z+sign*3.864,edging,1.435,.224,0);
   for(let j=0;j<5;j++)shadow(sign>0?37.125:24.984,Z-3.041+j*1.52,edging,1.774,.241,Math.PI*.5);
  }
  function scatter(data,geometry,material,cast){
   const m=new T.InstancedMesh(geometry,material,data.length);
   for(let i=0;i<data.length;i++){m.setMatrixAt(i,data[i][0]);m.setColorAt(i,data[i][1])}
   m.name=material.name;m.receiveShadow=true;m.castShadow=cast;
   m.computeBoundingSphere();g.add(m);
   return m;
  }
  const bed=gravelBed(k);g.add(bed);
  const bark=new T.Mesh(tree.finish(),wood);
  bark.name=wood.name;bark.castShadow=true;bark.receiveShadow=true;g.add(bark);
  scatter(over,frond(T),crown,true);
  const floor=scatter(grass,groundTuft(T),low,false);
  const rim=scatter(rock,pebble(T,true),stones,false);
  // The ground-level walk is the only place the rounded stone profiles
  // need four rings. Preserve the gallery's original triangle budget.
  const far=rim.clone();far.geometry=pebble(T,false);g.add(far);
  k.fx.push((dt,t,x,y,z)=>{
   const d=(x-31.1)**2+(z-Z)**2;
   floor.visible=d<23*23&&y<15;
   bed.visible=d<25*25&&y<15;
   rim.visible=bed.visible&&y<3.68&&d<11*11;
   far.visible=bed.visible&&!rim.visible;
  });
 },-.4,18.31);
}
