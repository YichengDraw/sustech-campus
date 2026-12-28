// 东广场水岸的大榕树。主干的外轮廓来自建成照 7、10、12 和 87、88 的反向视图。
// The low fork leans across the landing. Exposed roots follow the ridges of
// the trunk, then hang free when a ridge passes the underside of the fork.
import {T,V,D,col} from '../src/base.js';
import {Soup} from '../src/geom.js';
import {sprig,leavesGeo,canopyMaterial} from '../src/foliage.js';
import {PI,TAU,at,mix,clamp,seedRand,edgeLoop} from './kit.js';

const anchor=V(-149.07,1.7,1.45),scale=1.475;
const local=p=>p.clone().sub(anchor).multiplyScalar(1/scale);
function bole(k){
 const rng=seedRand(23175),bark=new Soup(),green=new Soup(),spot=seedRand(4193);
 // Parallel transport an elliptical fluted section along each stem. The
 // cambium and the ribs have a common parameterization at the first fork.
 function grow(points,segments=13,sides=9,shade=1,rough=.065,real=false) {
  const spline=new T.CatmullRomCurve3(points.map(v=>V(...v)),false,'catmullrom',.409);
  const frames=spline.computeFrenetFrames(segments,false),seed=TAU*rng();
  const tone=col(0xae9e8e).multiplyScalar(shade*(.75+.377*rng()));
  const radius=t=>{
   const u=clamp(t,0,1)*(points.length-1),e=Math.min((u|0),points.length-2);
   return mix(points[e][3],points[e+1][3],u-e);
  };
  function sector(t,a) {
   const v=segments*t,i=Math.min(v|0,segments-1),b=v-i;
   const N=frames.normals[i].clone().lerp(frames.normals[i+1],b);
   const B=frames.binormals[i].clone().lerp(frames.binormals[i+1],b);
   const w=seed+t*1.532+Math.sin(t*6.75+seed)*.28;
   const rib=Math.cos(5*a+w)*.382+.458*Math.sin(8*a-w*1.13)+.32*Math.cos(11*a+.5*w)+.26*Math.sin(15*a+seed);
   const unit=N.multiplyScalar(Math.cos(a)).addScaledVector(B,Math.sin(a)*(1+rough*.65));
   return [unit,radius(t)*(1+rib*rough),rib];
  }
  function skin(t,a,delta=0){
   const [u,r]=sector(t,a);return spline.getPoint(t).addScaledVector(u,r+delta);
  }
  let v0=rng(),v=v0;
  const uScale=Math.max(.63,Math.round(points[0][3]*TAU*.66));
  for(let i=0;i<=segments;i++){
   const t=i/segments,r=radius(t),p=spline.getPoint(t);
   if(i)v+=p.distanceTo(spline.getPoint((i-1)/segments))*.324;
   if(real&&p.y-r<4.05&&r>.14)k.solidBox([p.x,p.z],p.y,1.72*r,1.82*r,1.76*r,-.42);
   for(let j=0;j<=sides;j++){
    const a=TAU*j/sides,[n,rad,rib]=sector(t,a),q=p.clone().addScaledVector(n,rad);
    const o=bark.p.length/3;
    const m=tone.clone().multiplyScalar(.813+rib*.212+.067*n.y+.141*rng());
    bark.p.push(q.x,q.y,q.z);bark.n.push(n.x,n.y,n.z);bark.c.push(m.r,m.g,m.b);
    bark.uv.push(j/sides*uScale,v);
    if(i&&j)bark.i.push(o-sides-2,o-sides-1,o,o-sides-2,o,o-1);
   }
  }
  return {at:t=>spline.getPoint(t),skin};
 }
 const base=grow([[-146.31,1.163,-3.719,1.086],[-146.52,2.408,-3.29,1.101],[-147.27,3.098,-2.631,.866],[-147.92,3.971,-1.548,.749],[-148.741,4.422,-.951,.69],[-149.361,4.857,.126,.554],[-150.117,5.127,1.245,.504],[-150.638,5.728,2.024,.433],[-151.51,6.76,2.495,.312],[-152.107,7.492,2.781,.04]],35,38,1.08,.134,true);
 const p4=(p,r)=>[p.x,p.y,p.z,r];
 // Flared buttresses and grafted rope roots.
 for(let i=0;i<19;i++){
  const a=i*TAU/19+.091*rng(),end=.431+.53*rng(),b=base.skin(.182,a),r=.068+.118*rng();
  const foot=V(b.x+1.27*Math.cos(a),1.849,b.z+1.67*Math.sin(a));
  let chain=[p4(foot,r*.465),[b.x+.252,2.06,b.z-.244,r*1.356]];
  for(let j=0;j<=7;j++){
   const t=mix(.176,end,j/7),q=base.skin(t,a+.166*Math.sin(j*1.19+i),-.061+.044*rng());
   chain.push(p4(q,r*(1-.114*j)));
  }
  grow(chain,16,6,.84+.32*rng(),.04);
 }
 function hair(p,minY,L=2.084){
  const n=2+Math.floor(5*rng());
  for(let j=0;j<n;j++){
   const x=p.x+.25*(rng()-.5),z=p.z+.24*(rng()-.5);
   const h=Math.max(minY,p.y-L*(.61+.68*rng()));
   if(h>p.y-.23)continue;
   const r=.008+.018*rng();
   grow([[p.x,p.y,p.z,r*1.63],[x,mix(p.y,h,.347),z,r],[x-.054,mix(p.y,h,.635),z+.018,r*.72],[x+.017,h,z+.037,.003]],5,4,.873,.013);
  }
 }
 for(let i=0;i<10;i++){
  const p=base.at(.216+i*.036);
  p.z+=.373*rng();
  hair(p,p.z>-1.461?4.289:1.945,2.483);
 }
 // Branch apices mark the silhouette in the three matched views. Each
 // carries a fan of smaller branches, which in turn bifurcate into sprays.
 const crowns=[
  [.86,[-152.24,7.33,2.84],[-153.61,9.14,4.15],1.99],
  [.74,[-152.2,6.55,3.87],[-154.02,8.75,4.69],1.71],
  [.91,[-152.14,8.66,1.85],[-151.04,10.04,1.34],1.97],
  [.796,[-151.23,7.21,.947],[-151.67,8.47,-.42],1.83],
  [.715,[-150.35,6.01,3.82],[-150.62,8.17,5.559],1.568],
  [.686,[-151.39,6.09,4.17],[-150.56,9.56,4.58],1.89],
  [.667,[-149.89,6.878,2.696],[-149.365,11.76,3.145],2.264],
  [.589,[-148.467,7.24,3.933],[-148.721,11.45,5.15],2.12],
  [.614,[-149.16,6.629,1.151],[-147.04,9.692,1.418],2.097],
  [.52,[-147.96,6.441,4.79],[-147.443,8.655,6.228],1.86],
  [.435,[-145.92,6.417,2.694],[-144.087,8.111,5.559],2.134],
  [.367,[-145.69,5.372,-.844],[-145.708,8.552,.676],2.336],
  [.428,[-146.47,5.44,-.6],[-148.137,7.33,-2.495],1.856],
  [.379,[-145.811,4.773,-2.467],[-145.133,7.527,-4.782],2.476],
  [.321,[-144.33,5.417,-2.365],[-142.359,7.082,-.473],2.357],
  [.33,[-144.83,5.539,1.426],[-143.288,7.827,2.731],1.876]
 ];
 for(const [t,pin,qin,size] of crowns){
  const from=base.at(t),p=V(...pin),q=V(...qin);
  const half=p.clone().lerp(q,.47).add(V(.63*(rng()-.5),0,.692*(rng()-.51)));
  const w=.193+.106*rng();
  let axis=grow([p4(from,w*1.29),p4(from.clone().lerp(p,.51).add(V(-.21,.155,.351)),w),p4(p,w*.713),p4(half,w*.411),p4(q,.032)],11,9,.965,.082,from.y<4.1);
  if(rng()<.71)hair(axis.at(.48),p.z>-1.46||p.x< -149.1?4.353:2.09,1.14+rng());
  for(let j=0;j<8;j++){
   const u=j/8,az=TAU*2.381*u+.57*rng(),b=axis.at(.556+.422*u);
   const radius=(j===7?.335:.438+.272*rng())*size;
   const tip=q.clone().add(V(radius*Math.cos(az),size*(u*.715-.394),radius*Math.sin(az)));
   const elbow=b.clone().lerp(tip,.523).add(V(-.317*rng(),-.166,.375*rng()));
   grow([p4(b,.064),p4(elbow,.037),p4(tip,.014)],4,5,1.08,.043);
   for(let e=0;e<3;e++){
    const h=az+(e-1)*1.132+.431*rng(),a=elbow.clone().lerp(tip,.29+e*.344);
    const v=a.clone().add(V(Math.cos(h)*.564,.177+.667*rng(),Math.sin(h)*.564));
    grow([p4(a,.023),p4(v,.006)],1,4,.909,.029);

    for(let i=0;i<8;i++){
     const phi=2.399*i+.687*rng(),len=(.694+.564*rng())*.649*size;
     const dir=V(Math.cos(phi),rng()*1.714-.638,Math.sin(phi)).normalize();
     const A=a.clone().lerp(v,.17+.951*rng()),B=A.clone().addScaledVector(dir,len);
     const tint=col(0xffffff).setRGB(.898,.814,.701).multiplyScalar((.51+.527*clamp((B.y-5.1)/8,0,1))*(.865+.37*rng()));
     if(!k.rawBake&&D.tex.foliage)sprig(green,local(A),local(B),len*(.725+.267*rng())/scale,(rng()-.5)*PI,tint,local(q),1,spot);
    }
   }
  }
 }
 const mat=new T.MeshStandardMaterial({name:'古榕 · 纵向树皮',color:0xece7de,map:D.tex.bark||null,vertexColors:true,roughness:.942,side:T.DoubleSide});
 const wood=bark.toMesh(mat);wood.name='水岸榕树 · 主干、气根和侧枝';
 const parent=k.getZone();parent.add(wood);
 if(!green.i.length)return;
 const phenomenology={value:V()},g=leavesGeo(green),tree=new T.InstancedMesh(g,canopyMaterial(1,phenomenology),1);
 tree.customDepthMaterial=canopyMaterial(1,phenomenology,true);
 tree.castShadow=tree.receiveShadow=true;
 tree.name='水岸榕树 · 榕叶';
 // twigDetail uses world transforms directly, including in the instance buffer.
 tree.position.y=-k.ground;
 tree.setMatrixAt(0,new T.Matrix4().makeScale(scale,scale,scale).setPosition(anchor.x,anchor.y+k.ground,anchor.z));
 tree.setColorAt(0,col(0xffffff));tree.computeBoundingSphere();
 parent.add(tree);
 (D.featureCanopies??=[]).push([tree,1,phenomenology]);
}

// A retained bed, open towards the glazed reading room. The projecting
// corner stops short of the fifth stone arch, leaving water round the roots.
export function banyan(k){
 const deck=2.073;
 const rim=[[-150.83,-4.87],[-150.39,-5.895],[-149.704,-6.383],[-148.685,-6.703],
  [-147.46,-6.755],[-146.12,-6.565],[-145.277,-6.031],[-144.896,-5.16],[-144.887,-3.793],
  [-145.353,-2.518],[-145.995,-1.954],[-147.196,-1.556],[-148.836,-1.532],[-149.983,-1.713],[-150.628,-2.386],[-150.868,-3.58]];
 k.slab(rim,deck,4.542,0xacb372,'lawn',[],{edge:0x72787a,side:'granite',uv:.218});
 edgeLoop(rim,(a,b)=>{
  k.wall(a,b,deck-.068,.077,.133,0xb7b5a4,'granite');
  k.wall(a,b,deck-.132,.063,.089,0x49473f,'granite');
  if(a[0]>-148.487){
   k.wall(a,b,.018,.255,.143,0x6d755a,'granite');
   k.wall(a,b,-.89,.921,.093,0x444830,'stone');
  }
 });
 const old=k.zone;k.zone='green';bole(k);
 const tints=[0x59792c,0x324d1a,0x394f16,0x557924,0x5d7632],r=seedRand(6723);
 for(let i=0;i<154;i++){
  const a=r()*TAU,u=Math.sqrt(r()),q=[-147.921+Math.cos(a)*u*2.778,-4.148+Math.sin(a)*u*2.442],R=.132+.297*r();
  if(Math.hypot(q[0]+146.66,q[1]+3.61)<1.484)continue;
  k.primitive('globe',q,deck+.098,R*1.19,.105+.212*r(),R*.988,tints[i%5],'leaf',r()*PI);
  for(let j=0;j<4;j++){
   const heading=r()*TAU,tilt=(r()-.735)*.776;
   const turn=new T.Quaternion().setFromEuler(new T.Euler(tilt,heading,.05,'YXZ'));
   k.primitive('blade',q,deck+.137,.316*R,1.212*R,1.234*R,tints[(i+j)%5],'leaf',turn);
  }
 }
 k.shadow([-147.77,-3.912],deck,5.79,4.377,.34);
 for(const [x,z,c]of [[-148.967,-1.997,0xffd697],[-146.081,-5.668,0xffc984]]){
  const p=[x,z];k.cyl(p,deck+.067,.149,.151,0x546061,'steel');
  k.cyl(p,deck+.152,.11,.032,c,'lamp');
  const l=k.light(p,deck+.427,7.721,5.318,c);l.accent=true;
 }
 k.zone=old;
}
