import * as T from 'three';
import {V,clamp} from './shuttleFlight.js';

const navy=0x263b4d,ink=0x182c38,teal=0x196663,warm=0xe5d4a6;
const knit=[
 [.098,.029,ink],[.099,.0398,ink],[.103,.041,teal],
 [.111,.0417,teal],[.113,.0411,warm],[.115,.0414,warm],
 [.117,.042,teal],[.123,.043,teal],[.125,.042,navy],
 [.132,.0446,navy],[.157,.048,navy],[.185,.051,navy],
 [.206,.056,navy],[.219,.058,navy],[.234,.060,navy],
 [.247,.059,navy],[.265,.059,navy],[.281,.061,navy],
 [.298,.061,navy],[.323,.066,navy],[.362,.073,navy],
 [.396,.072,navy],[.431,.072,navy],[.471,.073,navy],
 [.505,.072,navy],[.535,.072,navy],[.57,.069,navy],
 [.63,.065,navy],[.715,.058,navy],[.83,.052,navy],[.96,.048,navy]
];

// The sleeve shares the shoulder and wrist with the hand controller. The
// elbow uses the same 26 cm forearm, 27.8 cm upper arm and bend direction.
// A quadratic fillet over the elbow allows the loose material to fold.
export function jersey(root){
 const sides=24,points=knit.length*sides;
 const p=new T.BufferAttribute(new Float32Array(points*3),3);
 p.setUsage(T.DynamicDrawUsage);
 const rgb=[],tri=[],cx=[],sy=[];
 for(let j=0;j<sides;j++){
  const a=j*Math.PI*2/sides;cx.push(Math.cos(a));sy.push(Math.sin(a));
 }
 for(let i=0;i<knit.length;i++){
  const c=new T.Color(knit[i][2]);
  for(let j=0;j<sides;j++){
   const m=j===15||j===14?.84:j===16?1.12:1;
   rgb.push(m*c.r,m*c.g,m*c.b);
   if(i){
    const a=(i-1)*sides+j,b=(i-1)*sides+(j+1)%sides;
    tri.push(a,b,b+sides,a,b+sides,a+sides);
   }
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',p);
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(tri);
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.886});
 const obj=new T.Mesh(g,mat);
 obj.name='羽球练习 · 右臂运动袖';obj.castShadow=obj.receiveShadow=true;
 obj.frustumCulled=false;root.add(obj);
 const axis=V(),pole=V(),elbow=V(),lower=V(),upper=V(),body=V(),
  centre=V(),pt=V(),prior=V(),tangent=V(),u=V(),v=V(),up=V(0,1,0);
 const smoothEdge=(t,s,w)=>{
  const d=t-s;
  if(d<=-w)return 0;
  if(d>=w)return d;
  return (d+w)*(d+w)/(4*w);
 };
 function point(out,W,t){
  const a=smoothEdge(t,.26,.072),b=smoothEdge(t,.538,.083);
  return out.copy(W).addScaledVector(lower,t-a).addScaledVector(upper,a-b).addScaledVector(body,b);
 }
 return (pose,yaw)=>{
  const W=pose.wrist,S=pose.shoulder;
  axis.subVectors(S,W);
  const len=Math.max(.03,axis.length());
  axis.normalize();
  pole.set(-.184,-.842,.621).applyAxisAngle(up,-yaw);
  pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  const along=clamp((len*len+.26**2-.278**2)/(2*len),-.26,.26);
  elbow.copy(W).addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,.26**2-along**2)));
  lower.subVectors(elbow,W).normalize();upper.subVectors(S,elbow).normalize();
  body.set(-.961,-.547,.081).applyAxisAngle(up,-yaw).normalize();
  u.set(0,0,1).applyAxisAngle(up,-yaw);
  if(Math.abs(u.dot(lower))>.976)u.set(0,1,0);
  const bend=Math.max(0,1-lower.dot(upper));
  for(let i=0;i<knit.length;i++){
   const [s,r]=knit[i];
   point(centre,W,s);
   tangent.subVectors(point(pt,W,s+.001),point(prior,W,s-.001)).normalize();
   v.crossVectors(tangent,u).normalize();u.crossVectors(v,tangent).normalize();
   const fold=Math.exp(-Math.abs(s-.25)*19)*bend;
   for(let j=0;j<sides;j++){
    const f=(j===15?.0021:0)+r*(1+.018*Math.sin(s*31+j*1.83)+.057*fold*Math.cos(s*151+j*.57));
    pt.copy(centre).addScaledVector(u,f*cx[j]).addScaledVector(v,f*sy[j]);
    p.setXYZ(i*sides+j,pt.x,pt.y,pt.z);
   }
  }
  p.needsUpdate=true;g.computeVertexNormals();
 };
}

