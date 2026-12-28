import {T,V,D,H,PI,TAU,col,vec,yAxis,addBox,flatMesh,standard,edges,point,landmarkGroup} from './base.js';
const cube=new T.BoxGeometry(1,1,1), panel=new T.PlaneGeometry(1,1),cyls=new Map(),ellipsoids=new Map();
const matrix=new T.Matrix4(),pos=V(),scale=V(),rot=new T.Quaternion(),angle=new T.Euler(),tmp=V();
export function cylinder(radial=8,top=1,open=false){
 let id=radial+'_'+top+'_'+open;
 if(!cyls.has(id))cyls.set(id,new T.CylinderGeometry(top,1,1,radial,1,open));return cyls.get(id)
}
export function globe(n=10){
 if(!ellipsoids.has(n))ellipsoids.set(n,new T.SphereGeometry(1,n,Math.max(4,Math.ceil(n*.63))));return ellipsoids.get(n)
}
export class Batch {
 constructor(name,group=new T.Group(),range=0){this.name=name;this.group=group;this.group.name=name;this.buffers=new Map();this.range=range;this.instances=0}
 put(g,material,x,y,z,w,h,d,a=0,c=0xffffff,shadow=true){
  const m=typeof material==='string'?D.mats[material]:material;if(!m)throw Error('材质未注册 '+material+' '+this.name);
  // A shared primitive has no per-vertex colour stream. Multiplication by
  // a missing attribute blackens instances of materials used on both types.
  if(m.vertexColors&&!g.getAttribute('color')){
   g.setAttribute('color',new T.BufferAttribute(new Float32Array(3*g.getAttribute('position').count).fill(1),3))
  }
  const cs=this.range?Math.floor(x/this.range)+'|'+Math.floor(z/this.range):'';
  const k=g.id+'_'+m.id+'_'+cs+'_'+(+shadow);
  let arr=this.buffers.get(k);if(!arr){arr={g,m,shadow,matrices:[],colors:[],useColor:false};this.buffers.set(k,arr)}
  if(typeof a==='number')rot.setFromAxisAngle(yAxis,a);
  else if(a?.isQuaternion)rot.copy(a);
  else if(a?.isEuler)rot.setFromEuler(a);
  else rot.setFromEuler(angle.set(a[0]||0,a[1]||0,a[2]||0,'YXZ'));
  matrix.compose(pos.set(x,y,z),rot,scale.set(w,h,d)).toArray(arr.matrices,arr.matrices.length);
  if(c!==0xffffff)arr.useColor=true;
  const cc=c?.isColor?c:col(c);arr.colors.push(cc.r,cc.g,cc.b);
  this.instances++;return this;
 }
 box(mat,x,y,z,w,h,d,a=0,c=0xffffff,collision=false,shadow=true){
  this.put(cube,mat,x,y,z,w,h,d,a,c,shadow);
  if(collision)addBox(x,y,z,w,h,d,typeof a==='number'?a:0);return this
 }
 disk(mat,x,y,z,r,h,a=0,c=0xffffff,n=12,shadow=true,top=1){
  return this.put(cylinder(n,top),mat,x,y,z,r,h,r,a,c,shadow)
 }
 oval(mat,x,y,z,rx,ry,rz,a=0,c=0xffffff,n=10,shadow=true){
  return this.put(globe(n),mat,x,y,z,rx,ry,rz,a,c,shadow)
 }
 rod(mat,p,q,r,c=0xffffff,n=7,top=1,shadow=true){
  const v=tmp.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]),l=v.length();if(l<.001)return this;
  rot.setFromUnitVectors(yAxis,v.multiplyScalar(1/l));
  return this.put(cylinder(n,top),mat,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,r,l,r,rot,c,shadow)
 }
 beam(mat,p,q,w,d,c=0xffffff,shadow=true){
  const v=tmp.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]),l=v.length();if(l<.001)return this;
  let a=Math.atan2(-v.z,v.x),s=Math.asin(v.y/l);
  return this.put(cube,mat,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,l,w,d,[0,a,s],c,shadow)
 }
 label(m,x,y,z,w,h,a=0,c=0xffffff){return this.put(panel,m,x,y,z,w,h,1,a,c,false)}
 contact(x,y,z,w,d,a=0,mat='contact'){return this.put(panel,mat,x,y+.017,z,w,d,1,[-PI/2,a,0],0xffffff,false)}
 mesh(g,m,shadow=true,receive=true){
  let o=new T.Mesh(g,typeof m==='string'?D.mats[m]:m);o.castShadow=shadow;o.receiveShadow=receive;
  this.group.add(o);return o
 }
 flush(){
  // Keep the spatial partition for high-detail groups. Coalesce the small
  // batches that would each submit a separate draw for a single bench post.
  // Opaque static instances share their original geometry and light program.
  let list=this.buffers;
  if(this.range&&!(__DEV__&&location.search.includes('noCompact'))){
   const merged=new Map()
   for(const [name,b] of list){
    const token=b.g.id+'_'+b.m.id+'_'+Number(b.shadow)
    if(b.m.transparent||b.m.opacity!==1){merged.set(name,b);continue}
    const batch=merged.get(token)
    if(!batch){merged.set(token,b);continue}
    if(batch.matrices.length+b.matrices.length>32768||
       b.g.attributes.position.count*(batch.matrices.length+b.matrices.length)>3300000){
      merged.set(name,b);continue
    }
    batch.matrices.push(...b.matrices);batch.colors.push(...b.colors);
    batch.useColor||=b.useColor
   }
   list=merged
  }
  for(let {g,m,shadow,matrices,colors,useColor} of list.values()){
   let a=new T.InstancedMesh(g,m,matrices.length/16);
   a.instanceMatrix.array.set(matrices);
   if(useColor)a.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3);
   a.castShadow=shadow;a.receiveShadow=true;a.name=this.name+' / '+(m.name||m.type);
   a.computeBoundingSphere();a.matrixAutoUpdate=false;this.group.add(a)
  }
  this.buffers.clear();return this.group
 }
}
export class Soup {
 constructor(){this.p=[];this.n=[];this.uv=[];this.c=[];this.i=[]}
 tri(a,b,c,color=0xffffff,uv=null){
  let i=this.p.length/3,cc=color?.isColor?color:col(color);
  let ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
  let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,l=Math.hypot(nx,ny,nz)||1;
  this.p.push(...a,...b,...c);this.i.push(i,i+1,i+2);
  for(let k=0;k<3;k++){this.n.push(nx/l,ny/l,nz/l);this.c.push(cc.r,cc.g,cc.b)}
  this.uv.push(...(uv||[0,0,1,0,0,1]));return this
 }
 quad(a,b,c,d,color=0xffffff,uw=1,vh=1,uc=0,vc=0){
  const an=this.p.length/3,cc=color?.isColor?color:col(color);
  let ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=d[0]-a[0],by=d[1]-a[1],bz=d[2]-a[2];
  let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,l=Math.hypot(nx,ny,nz)||1;
  this.p.push(...a,...b,...c,...d);this.i.push(an,an+1,an+2,an,an+2,an+3);
  for(let k=0;k<4;k++){this.n.push(nx/l,ny/l,nz/l);this.c.push(cc.r,cc.g,cc.b)}
  this.uv.push(uc,vc,uc+uw,vc,uc+uw,vc+vh,uc,vc+vh);return this
 }
 slab(rings,y,color=0xffffff,uvscale=1){
  let g=flatMesh(rings,y,uvscale),id=this.p.length/3,cc=color?.isColor?color:col(color),p=g.getAttribute('position');
  for(let i=0;i<p.count;i++){this.p.push(p.getX(i),p.getY(i),p.getZ(i));this.c.push(cc.r,cc.g,cc.b);this.n.push(0,1,0);this.uv.push(p.getX(i)/uvscale,-p.getZ(i)/uvscale)}
  for(let i of g.index.array)this.i.push(i+id);g.dispose();return this
 }
 wall(r,y0,y1,c=0xffffff,rep=2,skip=null){
  for(let e of edges(r)){
   if(skip&&skip(e.p,e.q))continue;
   let [x,z]=e.p,[u,v]=e.q;
   let h1=typeof y0==='function'?y0(x,z):y0,h2=typeof y0==='function'?y0(u,v):y0;
   let t1=typeof y1==='function'?y1(x,z):y1,t2=typeof y1==='function'?y1(u,v):y1;
   this.quad([x,h1,z],[u,h2,v],[u,t2,v],[x,t1,z],c,e.l/rep,(t1-h1)/rep)
  }return this
 }
 toGeo(){
  let g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));g.setIndex(this.i);g.computeBoundingSphere();return g
 }
 toMesh(mat,cast=true,receive=true){
  let m=typeof mat==='string'?D.mats[mat]:mat;
  if(!m.vertexColors){let key='colored_'+m.id;if(!D.mats[key]){let clone=m.clone();clone.vertexColors=true;D.mats[key]=clone}m=D.mats[key]}
  let o=new T.Mesh(this.toGeo(),m);o.castShadow=cast;o.receiveShadow=receive;return o
 }
}
export function paintTexture(key,w,h,draw,linear=false){
 if(D.tex[key])return D.tex[key];
 let cvs=document.createElement('canvas');cvs.width=w;cvs.height=h;let ctx=cvs.getContext('2d');
 draw(ctx,w,h);
 let tex=new T.CanvasTexture(cvs);if(!linear)tex.colorSpace=T.SRGBColorSpace;
 tex.anisotropy=8;tex.name=key;D.tex[key]=tex;return tex
}
export const CN='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif', SERIF='"Songti SC","Noto Serif CJK SC","STSong",serif';
export function sign(text,sub='',options={}){
 let {color='#f5f0df',bg='',ratio=5,serif=false,font='',weight=600,tracking=.05,illuminated=false,name,align='center',icon='',double=false}=options;
 const key=name||'sign:'+text+sub+color+bg+ratio+weight+font+serif+align+icon+double;
 if(D.mats[key])return D.mats[key];
 let w=options.pixels||1024,h=Math.ceil(w/ratio);
 let tex=paintTexture(key,w,h,(ctx,w,h)=>{
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)}
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=color;
  let fs=Math.min(h*(sub?.56:.82),w/(Math.max(1,[...text].length)*(1+tracking)*1.02));
  ctx.font=weight+' '+fs+'px '+(font||(serif?SERIF:CN));
  let tlen=ctx.measureText(text).width,sp=tracking*fs;
  let xx=align=='left'?w*.055:(w-tlen-sp*([...text].length-1))*.5;
  for(let ch of [...text]){let cw=ctx.measureText(ch).width;ctx.fillText(ch,xx+cw*.5,sub?h*.37:h*.51);xx+=cw+sp}
  if(sub){
   let sz=Math.min(h*.213,w/(sub.length*.58+.3)*.91);
   ctx.font='500 '+sz+'px Arial,'+CN;ctx.textAlign=align;
   ctx.fillText(sub,align=='left'?w*.055:w*.5,h*.793,w*.945)
  }
 });
 let p={name:key,map:tex,alphaTest:bg?0:.31,side:double?T.DoubleSide:T.FrontSide,roughness:.64};
 if(illuminated){p.emissive=0xffffff;p.emissiveMap=tex;p.emissiveIntensity=.5}
 return D.mats[key]=new T.MeshStandardMaterial(p)
}
export function billboard(x,y,z,a,w,h,text,sub,options={}){
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),sign(text,sub,options));mesh.position.set(x,y,z);mesh.rotation.y=a;mesh.receiveShadow=true;return mesh
}
export function block(mat,x,y,z,w,h,d,a=0,shadow=true){
 let o=new T.Mesh(cube,typeof mat==='string'?D.mats[mat]:mat);o.position.set(x,y,z);o.rotation.y=a;o.scale.set(w,h,d);o.castShadow=shadow;o.receiveShadow=true;return o
}
export function place(r,a,x,y,z){r.rotation.y=a;r.position.set(x,y,z);return r}
export function pivotDoor(group,x,y,z,a,w,h,side=1,label='玻璃门',opaque=false){
 const root=new T.Group();group.add(place(root,a,x,y,z));
 const hinge=new T.Group();root.add(hinge);
 const leaf=new Batch('门扇',hinge),dx=side*w/2;
 leaf.box(opaque?'timber':'glass2',dx,h/2,0,w-.05,h-.12,.048,0,0xffffff,false,false);
 for(let xx of [side*.036,side*(w-.036)])leaf.box('steel',xx,h/2,0,.064,h,.07);
 for(let yy of [.056,h-.043])leaf.box('steel',dx,yy,0,w,.084,.08);
 for(let dz of [-.108,.108]){
  leaf.disk('aluminium',side*(w-.19),1.165,dz,.016,.67);
  for(let yy of [.89,1.43])leaf.box('steel',side*(w-.19),yy,dz*.5,.041,.04,.111);
 }
 if(!opaque)leaf.box('chalk',dx,1.29,0,w-.13,.081,.056,0,0xcbd2c8,false,false);
 leaf.flush();
 let door={pivot:hinge,angle:-side*1.49,size:[w,h,.088],offset:[dx,h/2,0],label};D.doors.push(door);return door
}
export function setObjectRange(parent,name,x,z,far,near=0){
 let g=new T.Group();g.name=name;parent.add(g);landmarkGroup(g,x,z,far,near);return g
}
export function roomPlane(x,y,z,w,d,a=0){return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([dx,dz])=>point(x,z,a,dx*w*.5,dz*d*.5))}

