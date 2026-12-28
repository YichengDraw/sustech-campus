import {fieldPaint} from './fieldInk.js';
import {T,D,V,H,PI,TAU,point,relative,addBox,spawn,signal as U,standard,rng,configureTexture,landmarkGroup,discTexture,col} from './base.js';
import {Batch,Soup,paintTexture,CN} from './geom.js';
import {local} from './streets.js';

export const ink=0xf7f5e5;
export function pitchFrame(o){
 let [x,z]=o.c,r=o.ring,axis=0,area=Infinity,len=0,diameter=0;
 for(let i=0;i<r.length;i++){
  let [x0,z0]=r[i],[x1,z1]=r[(i+1)%r.length],a=Math.atan2(z0-z1,x1-x0);
  let u0=1e5,u1=-1e5,v0=1e5,v1=-1e5;
  for(let [X,Z] of r){
   let [u,v]=relative(x,z,a,X,Z);u0=Math.min(u,u0);u1=Math.max(u,u1);v0=Math.min(v,v0);v1=Math.max(v,v1)
  }
  let ar=(u1-u0)*(v1-v0);if(ar>=area)continue;
  area=ar;axis=a;len=u1-u0;diameter=v1-v0;
  if(len<diameter){[len,diameter]=[diameter,len];axis+=PI*.5}
 }
 if(Math.cos(axis)<0)axis+=PI;axis=Math.atan2(Math.sin(axis),Math.cos(axis));
 return {x,z,y:o.y,yaw:axis,length:len,width:diameter,k:o.k,name:o.name}
}

export function frame(spec,group,span=370){
 const {x,z,y,yaw:a,length:L,width:W}=spec,l=local(a,x,z,y),P=(u,v)=>point(x,z,a,u,v),b=new Batch(spec.name||'球场',group),linework=new Soup();
 const A=new Soup(),paint=new Soup();
 const spot=(name,u,v,h,tu,tv,th,desc)=>spawn(name,...l(u,v,h+1.656),...l(tu,tv,th),'运动',{desc});
 function rect(s,u,v,U,V,c,h=.008,rep=2.154){
  if(u>U)[u,U]=[U,u];if(v>V)[v,V]=[V,v];
  s.quad(l(u,v,h),l(u,V,h),l(U,V,h),l(U,v,h),c,(V-v)/rep,(U-u)/rep)
 }
 function fill(...args){rect(A,...args)}
 function line(u,v,U,V,w=.05,c=ink,h=.024){
   let t=.5*w/Math.hypot(U-u,V-v),dz=(U-u)*t,dx=(v-V)*t;
   paint.quad(l(u-dx,v-dz,h),l(u+dx,v+dz,h),l(U+dx,V+dz,h),l(U-dx,V-dz,h),c)
 }
 function box(u,v,U,V,w=.05,c=ink,h=.024){
   line(u,v,U,v,w,c,h);line(U,v,U,V,w,c,h);line(U,V,u,V,w,c,h);line(u,V,u,v,w,c,h)
 }
 function arc(u,v,r,start=0,end=TAU,w=.05,c=ink,h=.024,dash=0,steps=0,s=paint){
   const p=(r,t)=>l(u+r*Math.cos(t),v+r*Math.sin(t),h),r1=r-.5*w,r2=r+.5*w,step=steps||Math.round(Math.max(18,Math.sqrt(r)*9*(end-start)));
   for(let i=0;i<step;i++){
    if(dash&&i%(dash*2)>=dash)continue;
    let t=start+i*(end-start)/step,a=t+(end-start)/step;
    if(r1<.000001)s.tri(p(0,t),p(r2,a),p(r2,t),c);
    else s.quad(p(r1,t),p(r1,a),p(r2,a),p(r2,t),c)
   }
 }
 function addSolid(u,v,h,w,d,t,c,mat='tint',hit=false,cast=true){b.box(mat,...l(u,v,h),w,t,d,a,c,hit,cast)}
 function finish(mat='hardcourt',style=null){
   if(!D.mats.hardcourt){
    let m=standard('hardcourt',0xffffff,.833,.045,{map:D.tex.concrete,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.112,.112),vertexColors:true});
    m.color.setRGB(5.8,6.512,7.023);
    m.onBeforeCompile=s=>{s.uniforms.damp=U.wet;s.fragmentShader='uniform float damp;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.223,damp); diffuseColor.rgb*=1.-.25*damp;')}
   }
   if(A.i.length)group.add(A.toMesh(style?fieldPaint(D.mats[mat],spec,style):mat,false));
   if(paint.i.length)group.add(paint.toMesh('white',false));
   if(linework.i.length)group.add(linework.toMesh('white',false));
   b.flush();if(span<1e5)landmarkGroup(group,x,z,span);
   return group
 }
 return {spec,x,z,y,a,W,L,b,l,P,fill,rect,line,box,arc,A,paint,linework,spot,addSolid,finish}
}
export function gameBall(root,preset,pos,extra={}){
 const {key,radius,mass,bounce,drag,tex,color=0xffffff}=preset;
 const map=tex?.()||null,mat=standard('ball-'+key,color,.679,.035,{map,bumpMap:map,bumpScale:key==='basket'?.00093:.0004});
 const m=new T.Mesh(new T.SphereGeometry(radius,42,24),mat);
 m.position.set(...pos);m.name=extra.label||key;m.castShadow=m.receiveShadow=true;
 root.add(m);
 const sh=new T.Mesh(new T.PlaneGeometry(radius*4.82,radius*4.82),new T.MeshBasicMaterial({transparent:true,color:0x171716,opacity:.62,map:discTexture(),depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));
 sh.rotation.x=-PI/2;root.add(sh);
 let o={mesh:m,radius,pos,mass,bounce,drag,shadow:sh,game:key,...extra};
 D.toys.push(o);
 return o
}
export function wireMat(name='meshFence',color=0x294c42,wire=.049,diamond=true){
 if(D.mats[name])return D.mats[name];
 let tex=paintTexture('wire.'+name,256,256,(g,w,h)=>{
  g.strokeStyle='#fff';g.lineWidth=w*wire;g.beginPath();
  if(diamond){
   for(let i=-1;i<=1;i++){
    g.moveTo(w*i,0);g.lineTo(w*(1+i),h);g.moveTo(w*i,h);g.lineTo(w*(1+i),0);
   }
  }else{g.moveTo(0,h*.5);g.lineTo(w,h*.5);g.moveTo(w*.5,0);g.lineTo(w*.5,h)}
  g.stroke()
 });
 configureTexture(tex);
 const m=standard(name,color,.75,.31,{side:T.DoubleSide,map:tex,transparent:true,depthWrite:false,alphaTest:.008,forceSinglePass:true,vertexColors:true});
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec4 sampledDiffuseColor=texture2D(map,vMapUv);
   float sd=max(length(dFdx(vMapUv)),length(dFdy(vMapUv)));
   float cov=sampledDiffuseColor.a;
   diffuseColor.a=clamp(cov*1.47,0.,1.)*(1.-smoothstep(1.65,7.,sd));`);
 };
 m.customProgramCacheKey=()=> 'clothMesh';
 return m
}
export function fence(group,b,coords,height=4,{base=H,spacing=3.93,wire=.115,post=0x2d5c50,gate=null,top=true,thick=.044}={}){
 let s=new Soup();
 for(let j=1;j<coords.length;j++){
  const u=coords[j-1],v=coords[j],dx=v[0]-u[0],dz=v[1]-u[1],yaw=Math.atan2(-dz,dx),len=Math.hypot(dx,dz);
  if(len<.01)continue;
  let n=Math.ceil(len/spacing);
  const p=(q,h)=>{let x=u[0]+dx*q,z=u[1]+dz*q;return [x,(typeof base==='number'?base:base(x,z))+h,z]};
  for(let i=0;i<=n;i++){
    const x=i/n,y=(i+1)/n;
    b.disk('tint',...p(x,height*.495),thick,height*1.013,0,post,8);
    if(i===n)continue;
    const open=gate?.(j-1,i,n)??false;
    if(top)b.rod('tint',p(x,height-.013),p(y,height-.013),.031,post,6,1,false);
    if(open)continue;
    b.rod('tint',p(x,.094),p(y,.094),.023,post,6,1,false);
    s.quad(p(x,.094),p(y,.094),p(y,height-.041),p(x,height-.041),0xffffff,len/n/wire,height/wire);
    addBox(...p((x+y)*.5,height*.5),len/n+.026,height,.063,yaw,{friction:.42,restitution:.38})
  }
 }
 let mesh=s.toMesh(wireMat(),false);group.add(mesh)
}
