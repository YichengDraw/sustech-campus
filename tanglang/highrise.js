import * as T from 'three';
import {Panels,shade,finish} from './mesh.js';
import {frame} from '../gym/frame.js';
import {distance,yaw,edgeLoop,positive,at,p3,shift,mix} from '../center/kit.js';
import {streetGlass} from './daylight.js';

const clockwise=path=>positive(path)?path.slice().reverse():path;
const corners=[0,1,2,0,2,3];
const arrow=(p,q,d)=>at(p,q,.5,d);
const up=new T.Vector3(0,1,0);

export function planAngle(pts){
 let a=0,m=0;
 edgeLoop(pts,(p,q)=>{
  const l=distance(p,q);
  if(l>m){m=l;a=yaw(p,q);}
 });
 while(a<-.5*Math.PI)a+=Math.PI;
 while(a>.5*Math.PI)a-=Math.PI;
 return a;
}
export function expand(pts,d){
 // Offset the contour by intersecting adjacent parallel lines. Both input
 // winding orders are accepted. At a sharp corner keep a bounded mitre.
 const way=positive(pts)?-1:1;
 return pts.map((p,i)=>{
  const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length];
  let n=at(a,p,1,way),m=at(p,b,0,way);
  const x=n[0]+m[0]-2*p[0],z=n[1]+m[1]-2*p[1];
  const k=d/Math.max(.38,x*(m[0]-p[0])+z*(m[1]-p[1]));
  return [p[0]+x*k,p[1]+z*k];
 });
}
export function terrace(pts,r=3,n=4){
 const result=[];
 pts.forEach((p,i)=>{
  const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length];
  let t=Math.min(.455,r/distance(p,a)),s=Math.min(.455,r/distance(p,b));
  const A=at(p,a,t),B=at(p,b,s);
  for(let j=0;j<=n;j++){
   const f=j/n,k=1-f;
   result.push([k*k*A[0]+2*k*f*p[0]+f*f*B[0],k*k*A[1]+2*k*f*p[1]+f*f*B[1]]);
  }
 });
 return result;
}
export function faceFrame(k,a,b){
 const l=distance(a,b);return Object.assign(frame(k,at(a,b,.5),yaw(a,b)),{l});
}
export function normalizedFrame(k,d){
 const f=frame(k,d.center,planAngle(d.footprint));
 const loops=d.footprint.map(f.uv);
 return {f,loops};
}

function solid(g,a,b,y0,y1,d,c,front=0,e=0){
 const aa=at(a,b,0,front),bb=at(a,b,1,front),cc=at(a,b,1,front-d),dd=at(a,b,0,front-d);
 const side=shade(c,.81),under=shade(c,.47),over=shade(c,1.033);
 const lower=[aa,bb,cc,dd].map(q=>p3(q,y0)),upper=[aa,bb,cc,dd].map(q=>p3(q,y1));
 for(let i=0;i<4;i++){
  const j=(i+1)%4;
  g.face([lower[i],lower[j],upper[j],upper[i]],i===0?c:side,e);
 }
 g.face(upper,over,e);g.face(lower.reverse(),under,e);
}
export class Skyline{
 constructor(k,features){
  this.k=k;this.map=new Map(features.map(p=>[p.k,p]));
  this.outer=new Panels();this.plates=new Panels();this.ribs=new Map();
  this.style=[];this.info=[];this.rows=[];this.set=new Map();
  this.instances=new Map();this.loaded=[];this.ranges=[];
 }
 include(id,top,outline=null,origin=null){
  const key=String(id),d=this.map.get(key),ring=outline||d.footprint,center=origin||d.center;
  let j=this.set.get(key);
  if(j==null){
   j=this.rows.length;this.set.set(key,j);
   this.rows.push({id:key,ring,center,top:top+this.k.ground});
  }else this.rows[j].top=Math.max(this.rows[j].top,top+this.k.ground);
  this.current=j;return j;
 }
 edge(a,b,bottom,top,n,style,c,options={}){
  const {A=a,B=b,collision=true,pitch=3.32,repeat=0,u=0,v=0,left=1,right=1,seed=0}=options;
  const l=distance(a,b),L=distance(A,B);
  if(l<.025||top<=bottom+.001)return;
  const j=this.current,block=this.rows[j];
  const width=.5*(l+L);
  const slots=repeat||Math.max(1,Math.round(width/pitch));
  const mode=width<.819&&slots<=1&&style<14?0:style;
  const key=seed||(j+1)*5.31+Math.round((a[0]+b[1])*3.176)*.073;
  const pts=[p3(a,bottom),p3(b,bottom),p3(B,top),p3(A,top)];
  this.outer.face(pts,[shade(c,left*.896),shade(c,right*.896),shade(c,right),shade(c,left)],0,[[u,v],[u+slots,v],[u+slots,v+n],[u,v+n]]);
  for(let q=0;q<4;q++){
   this.style.push(mode,width/slots,(top-bottom)/n,Math.round(8*key)/8);
   this.info.push(j,...block.center);
  }
  if(collision)this.k.hit.collision(pts,corners);
 }
 wall(ring,b,t,n,mode,c,opt={}){
  const outline=clockwise(ring),top=opt.upper?clockwise(opt.upper):outline;
  edgeLoop(outline,(a,d,i)=>{
   const j=(i+1)%outline.length;
   const out=opt.select?.(a,d,i,outline);
   if(out?.skip)return;
   this.edge(a,d,b,t,n,out?.mode??mode,out?.col??c,{...opt,A:top[i],B:top[j],...out});
  });
  if(opt.close!==false)this.cap(top,t,opt.cap??0xacada6,true,opt.collision!==false);
  if(opt.under)this.cap(outline,b,opt.under,false,opt.collision!==false);
  return outline;
 }
 cap(ring,h,c,sky=true,collision=true,holes=[]){
  const ps=[ring,...holes].map(rr=>rr.map(a=>new T.Vector2(...a)));
  const tri=T.ShapeUtils.triangulateShape(ps[0],ps.slice(1)),verts=ps.flat().map(a=>[a.x,h,a.y]);
  const ids=[];
  for(const [a,b,d] of tri){
   const order=sky?[a,d,b]:[a,b,d];
   this.plates.face(order.map(i=>verts[i]),c);
   ids.push(...order);
  }
  if(collision)this.k.hit.collision(verts,ids);
 }
 box(f,x,y,z,w,h,d,c,e=0,g=this.plates){
  solid(g,f.p(x-w*.5,z),f.p(x+w*.5,z),y-h*.5,y+h*.5,d,c,d*.5,e);
 }
 strip(a,b,y0,y1,d,c,front=d,e=0,g=this.plates){solid(g,a,b,y0,y1,d,c,front,e);}
 band(pts,y0,y1,d,c,front=d,e=0,g=this.plates){
  const shape=clockwise(pts);
  const oo=expand(shape,front),ii=expand(shape,front-d);
  const side=shade(c,.754),under=shade(c,.51);
  edgeLoop(oo,(a,b,i)=>{
   const A=ii[i],B=ii[(i+1)%ii.length];
   g.face([p3(a,y0),p3(b,y0),p3(b,y1),p3(a,y1)],c,e);
   g.face([p3(a,y1),p3(b,y1),p3(B,y1),p3(A,y1)],c,e);
   g.face([p3(B,y0),p3(A,y0),p3(A,y1),p3(B,y1)],side,e);
   g.face([p3(b,y0),p3(a,y0),p3(A,y0),p3(B,y0)],under,e);
  });
 }
 pier(a,b,s,y0,y1,w,d,c,off=.0,g=this.plates){
  const p=at(a,b,s),angle=yaw(a,b);
  solid(g,shift(p,angle,-w*.5,off),shift(p,angle,w*.5,off),y0,y1,d,c,d-.032);
 }
 fins(pts,b,t,pitch,w,d,c,reduce=1,g=this.plates){
  edgeLoop(clockwise(pts),(a,e)=>{
   if(distance(a,e)<.24)return;
   const n=Math.max(1,Math.round(distance(a,e)/pitch));
   for(let j=0;j<n;j+=reduce)this.pier(a,e,j/n,b,t,w,d,c,0,g);
  });
 }
 roof(f,x,z,y,w,d,c=0x879194,h=4.6){
  // Parapet, recessed mechanical screen, roof grilles and aircraft lamp.
  this.box(f,x,y+h*.5,z,w,h,d,c);
  this.box(f,x,y+h,z,w+.456,.196,d+.447,0xbfc0b9);
  for(let i=1;i<=3;i++){
   this.box(f,x,y+h*.573,z+i*.218,d*.21,.314,d+.135,0x555e60);
  }
  const n=Math.max(1,Math.floor(w/3.11));
  for(let i=0;i<n;i++){
   this.box(f,x+w*((i+.5)/n-.5),y+h+.494,z,w/n*.765,.847,d*.463,0x989e9f);
   this.box(f,x+w*((i+.5)/n-.5),y+h+.936,z,w/n*.626,.076,d*.33,0x596162);
  }
  this.box(f,x-w*.457,y+h+.837,z-d*.443,.171,.272,.171,0xf63823,-3.1);
  this.box(f,x-w*.457,y+h+.365,z-d*.443,.099,.729,.099,0x889596);
 }
 // Details and datums are grouped by street; clipped separately from the
 // full silhouette so an eye at the campus gate always sees the whole city.
 near(name,origin,range){
  if(!this.ribs.has(name))this.ribs.set(name,{name,origin,range,g:new Panels()});
  return this.ribs.get(name).g;
 }
 zone(name,origin,range){
  this.k.zone='CITY-'+name;
  this.ranges.push({key:this.k.zone,origin,range});
 }
 instance(key,build,f,x,y,z,w,h,d,r=219){
  let list=this.instances.get(key);
  if(!list){
   const g=new Panels();build(g);
   list={key,g:g.build(),m:[],p:[],r};
   this.instances.set(key,list);
  }
  const [X,Z]=f.p(x,z),mat=new T.Matrix4().makeRotationY(f.a);
  mat.scale(new T.Vector3(w,h,d));mat.setPosition(X,y,Z);
  list.m.push(mat);list.p.push(X,y,Z);
 }
 finalize(){
  const k=this.k;
  const plate=finish(k,{roughness:.569,metalness:.166});
  const append=(g,m,name,cast)=>{
   const mesh=new T.Mesh(g,m);mesh.name='学苑大道 · '+name;
   mesh.castShadow=cast;mesh.receiveShadow=true;k.group.add(mesh);return mesh;
  };
  if(this.outer.i.length){
   const g=this.outer.build();
   // Continuous curved glass keeps the seam at each insulated glazing unit,
   // with a shared normal on gently rolling edges. A hard return keeps its break.
   if(this.smoothBays?.length){
    const normals=g.getAttribute('normal'),u=new T.Vector3(),v=new T.Vector3();
    for(const [start,stop]of this.smoothBays)for(let i=start;i<stop;i+=4){
     const j=i+4===stop?start:i+4;
     for(let a=0;a<2;a++){
      const p=i+1+a,q=j+3*a;
      u.fromBufferAttribute(normals,p);v.fromBufferAttribute(normals,q);
      if(u.dot(v)<.887)continue;
      u.add(v).normalize();normals.setXYZ(p,u.x,u.y,u.z);normals.setXYZ(q,u.x,u.y,u.z);
     }
    }
   }
   g.setAttribute('openings',new T.Float32BufferAttribute(this.style,4));
   g.setAttribute('projectInfo',new T.Float32BufferAttribute(this.info,3));
   append(g,streetGlass(k,this.rows),'楼群与窗内光影',true);
  }
  if(this.plates.i.length)append(this.plates.build(),plate,'水平构件与竖框',false);
  const near=[];
  for(const {name,origin,range,g}of this.ribs.values()){
   if(g.i.length)near.push({mesh:append(g.build(),plate,name,true),origin,range});
  }
  const ranges=this.ranges,visible=[];
  for(const {key,g,m,p,r}of this.instances.values()){
   const mesh=new T.InstancedMesh(g,plate,m.length);
   mesh.frustumCulled=false;mesh.name='学苑大道 · '+key;mesh.receiveShadow=true;
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);k.group.add(mesh);
   for(let i=0;i<m.length;i++)mesh.setMatrixAt(i,m[i]);
   const sets=[],unit=key.startsWith('橱窗')?2:7;
   for(let i=0;i<m.length;i+=unit){
    const end=Math.min(i+unit,m.length);
    let x=0,y=0,z=0;
    for(let j=i;j<end;j++){x+=p[3*j];y+=p[3*j+1];z+=p[3*j+2];}
    sets.push({start:i,end,x:x/(end-i),y:y/(end-i),z:z/(end-i)});
   }
   visible.push({mesh,m,p,sets,r:r*r});
  }
  let lastX=1e8,lastY=1e8,lastZ=1e8;
  k.updaters.push((dt,t,camera)=>{
   const {x,y:Y,z}=camera.position,y=Y-k.ground;
   if(Math.abs(x-lastX)+Math.abs(y-lastY)+Math.abs(z-lastZ)<2.1)return;
   lastX=x;lastZ=z;lastY=y;
   const test=(o,r)=>Math.hypot(x-o[0],z-o[1],y<24?0:(y-24)*.51)<r;
   for(const {mesh,origin,range}of near)mesh.visible=test(origin,range);
   for(const {key,origin,range}of ranges)if(k.zones[key])k.zones[key].visible=test(origin,range);
   for(const {mesh,sets,m,r}of visible){
    let count=0;
    for(const a of sets){
     if((a.x-x)**2+(a.y-y)**2*.593+(a.z-z)**2>r)continue;
     for(let j=a.start;j<a.end;j++)mesh.setMatrixAt(count++,m[j]);
    }
    mesh.visible=count>0;mesh.count=count;
    if(count){
     mesh.instanceMatrix.clearUpdateRanges();mesh.instanceMatrix.addUpdateRange(0,count*16);mesh.instanceMatrix.needsUpdate=true;
    }
   }
  });
 }
}
