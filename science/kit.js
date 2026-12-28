// The default local frame follows the northern eave of OSM relation 18716462.
export const Turn=-39.1*Math.PI/180,C=Math.cos(Turn),S=Math.sin(Turn),X=-62.523,Z=226.927;
export const PI=Math.PI,TAU=PI*2;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function rand(seed=1){let x=seed|0;return ()=>((x=(Math.imul(1664525,x)+1013904223)|0)>>>0)/4294967296}
export function project(u,v){return [X+C*u+S*v,Z-S*u+C*v]}
export function inverse(x,z){return [(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C]}
const defUV=[0,0,1,0,1,1,0,1];
const white=0xffffff;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const unit=v=>{const norm=Math.hypot(...v);return v.map(x=>x/norm)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const uv=(w,h,x=0,y=0)=>[x,y,x+w,y,x+w,y+h,x,y+h];

export function kit(args,materials){
 const T=args.THREE, elevation=args.ground, {mat}=materials;
 const {x:ox=X,z:oz=Z,a:angle=Turn,name='理学院'}=args.frame||{};
 const cos=Math.cos(angle),sin=Math.sin(angle);
 const fromWorld=(x,z)=>[(x-ox)*cos-(z-oz)*sin,(x-ox)*sin+(z-oz)*cos];
 const group=new T.Group(),far=new T.Group(),detail=[],zones=[],batches=new Map(),instances=new Map();
 for(let g of [group,far]){g.position.set(ox,elevation,oz);g.rotation.y=angle}
 group.name=name;far.name=name+' · 远景';
 const out={group,far,spawns:[],seating:[],colliders:[],doors:[],interact:[]};
 const colors=new Map();
 const color=c=>c&&c.isColor?c:(colors.get(c)||colors.set(c,new T.Color(c)).get(c));
 const tint=(c,m)=>color(c).clone().multiplyScalar(m);
 const rnd=rand(57), pick=a=>a[Math.floor(rnd()*a.length)];
 const world=(u,y,v)=>[ox+cos*u+sin*v,elevation+y,oz-sin*u+cos*v];
 const worldYaw=a=>a+angle;
 let root=group;
 function zone(name,u,v,d,fn){
   let old=root,g=root=new T.Group();g.name=name;
   old.add(g);zones.push({g,u,v,d});
   fn(g);root=old;
   return g
 }
 function under(g,fn){const old=root;root=g;fn();root=old}
 function bucket(id) {
   const key=root.id+'_'+id;
   if(!batches.has(key))batches.set(key,{id,root,pos:[],norm:[],uvs:[],col:[],ind:[],spec:[]});
   return batches.get(key)
 }
 function face(id,a,b,c,d,t=white,tex=defUV,spec=null) {
   const s=bucket(id),n=s.pos.length/3,
     normal=unit(cross(sub(b,a),sub(d,a))),fill=Array.isArray(t)?t:null;
   s.pos.push(...a,...b,...c,...d);
   s.norm.push(...normal,...normal,...normal,...normal);
   s.uvs.push(...tex);
   if(fill)for(let j=0;j<4;j++){const col=color(fill[j]);s.col.push(col.r,col.g,col.b)}
   else {const {r,g,b}=color(t);s.col.push(r,g,b,r,g,b,r,g,b,r,g,b)}
   if(!spec&&id==='blade'&&mat.blade.userData.solarLabel)spec=[0,0,0,0];
   if(spec)s.spec.push(...spec,...spec,...spec,...spec);
   if(spec&&id==='glass'&&mat.glass.userData.interiorDepth){
     const w=Math.hypot(...sub(b,a))/Math.max(.001,Math.abs(tex[2]-tex[0]));
     const h=Math.hypot(...sub(d,a))/Math.max(.001,Math.abs(tex[7]-tex[1]));
     (s.sizes??=[]).push(w,h,w,h,w,h,w,h)
   }
   s.ind.push(n,n+1,n+2,n,n+2,n+3)
 }
 function collision(u,y,v,w,h,d,yaw=0) {
   out.colliders.push({center:world(u,y,v),size:[w,h,d],yaw:worldYaw(yaw)})
 }
 function ramp(x0,z0,x1,z1,w,y0,y1,outline){
   const a=axis(x0,z0,x1,z1),g=new T.BufferGeometry();
   // An oblique landing can also be cross-sloped. Match its visible diagonal.
   const p=outline||[a.at(0,y0,-w*.5),a.at(0,y0,w*.5),a.at(a.L,y1,w*.5),a.at(a.L,y1,-w*.5)];
   g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.setIndex([0,1,2,0,2,3]);
   const m=new T.Mesh(g);m.visible=false;group.add(m);
   out.colliders.push({mesh:m})
 }
 function box(id,u,y,v,w,h,d,t=white,a=0,solid=false){
   if(w<.0001||h<.0001||d<.0001)return;
   if(id==='glow'&&root!==far)mat.glow.userData.fittings?.push([u,y-h*.5,v,w,d,a,0]);
   const c=Math.cos(a),s=Math.sin(a),l=y-h/2,r=y+h/2,
    x=u-c*w/2,z=v+s*w/2,x2=u+c*w/2,z2=v-s*w/2,
    dx=s*d/2,dz=c*d/2,
    p=[x+dx,l,z+dz], q=[x2+dx,l,z2+dz], e=[x2-dx,l,z2-dz], f=[x-dx,l,z-dz],
    P=[p[0],r,p[2]], Q=[q[0],r,q[2]], E=[e[0],r,e[2]], F=[f[0],r,f[2]];
   // UV coordinates use metres to keep panel seams and wood grain continuous.
   const scale=mat[id]?.userData.units || [1,1];
   const fw=uv(w/scale[0],h/scale[1]),fw2=uv(d/scale[0],h/scale[1]),top=uv(w/scale[0],d/scale[1]);
   const spec=id==='blade'&&mat.blade.userData.solarLabel?[s,c,+(y>7.6),d]:null;
   face(id,p,q,Q,P,t,fw,spec);face(id,e,f,F,E,t,fw,spec);
   face(id,q,e,E,Q,t,fw2,spec);face(id,f,p,P,F,t,fw2,spec);
   face(id,P,Q,E,F,t,top,spec);face(id,f,e,q,p,t,top,spec);
   if(solid)collision(u,y,v,w,h,d,a)
 }
 function block(id,x0,z0,x1,z1,y0,y1,t=white,solid=false){
   box(id,(x0+x1)*.5,(y0+y1)*.5,(z0+z1)*.5,x1-x0,y1-y0,z1-z0,t,0,solid)
 }
 function floor(id,x0,z0,x1,z1,y,t=white,tw=1,th=tw,uvx=x0,uvz=z0){
   face(id,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],t,uv((x1-x0)/tw,(z1-z0)/th,uvx/tw,-uvz/th))
 }
 // Local +Z is the outward face normal, +X runs left to right for a viewer in front.
 function axis(x0,z0,x1,z1){
   const L=Math.hypot(x1-x0,z1-z0),a=-Math.atan2(z1-z0,x1-x0),c=(x1-x0)/L,s=(z1-z0)/L;
   const at=(x,y,d=0)=>[x0+c*x-s*d,y,z0+s*x+c*d];
   return {a,L,c,s,at,
     box:(id,x,y,d,w,h,th,t=white,solid=false)=>box(id,...at(x,y,d),w,h,th,t,a,solid),
     side:(id,l,r,bot,top,d=0,t=white,tex=defUV,spec=null)=>face(id,at(l,bot,d),at(r,bot,d),at(r,top,d),at(l,top,d),t,tex,spec),
     solid:(x,y,d,w,h,th)=>collision(...at(x,y,d),w,h,th,a)
   }
 }
 function inst(id,shape,pos,scale,q,t=white){
   const key=root.id+':'+id+':'+shape;
   if(!instances.has(key))instances.set(key,{root,id,shape,mats:[],colors:[]});
   const o=instances.get(key);
   o.mats.push(new T.Matrix4().compose(new T.Vector3(...pos),q,new T.Vector3(...scale)));
   o.colors.push(color(t))
 }
 const yAxis=new T.Vector3(0,1,0);
 function beam(id,p,q,r,t=white,endR=1,segments=8){
   if(id==='glow'&&root!==far)mat.glow.userData.fittings?.push([p[0],Math.min(p[1],q[1]),p[2],r,0,0,1]);
   const v=new T.Vector3(...sub(q,p)),length=v.length();if(length<.0001)return;
   inst(id,'cyl'+endR+(segments===8?'':'_'+segments),add(p,q).map(x=>x/2),[r,length,r],new T.Quaternion().setFromUnitVectors(yAxis,v.normalize()),t)
 }
 function shape(id,geo,pos,scale,t=white,yaw=0,pitch=0,roll=0){
   if(id==='glow'&&root!==far&&geo==='cyl1')mat.glow.userData.fittings?.push([pos[0],pos[1]-scale[1]*.5,pos[2],scale[0],0,0,1]);
   if(id==='glow'&&geo==='ring')mat.glow.userData.fittings?.push([...pos,scale[0]*.5,scale[0]*.034,0,2]);
   inst(id,geo,pos,scale,new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')),t)
 }
 function spawn(name,pos,target,desc,kind='建筑',extra={}){
   out.spawns.push({name,pos:world(...pos),target:world(...target),desc,kind,...extra})
 }
 function seat(x,y,z,a,label='坐下'){
   const p=world(x,y,z);
   out.seating.push({x:p[0],y:p[1],z:p[2],a:a-angle,label})
 }
 function interact(p,label,action,reach=2.7){
   out.interact.push({pos:world(...p),label,action,reach})
 }
 function limited(mesh,id,parent){
   if(parent!==group)return;
   const reach=({fabric:39,inside:76,plaster:128,carpet:39,seatBase:35,honey:89,
     glow:131,rail:105,sign:126,projector:39,panel:82,auburn:44,marble:135,interiorPlant:69,leaf:68,bark:61,soil:81,shadow:72,beacon:47})[id];
   if(!reach)return;
   if(mesh.isInstancedMesh)mesh.computeBoundingBox();
   const b=mesh.isInstancedMesh?mesh.boundingBox:mesh.geometry.boundingBox;
   const {max,min}=b;
   detail.push({mesh,x0:min.x,x1:max.x,z0:min.z,z1:max.z,d:reach})
 }
 function fnMesh(g,id,parent){
   const m=mat[id];if(!m)throw new Error(name+' missing material '+id);
   const mesh=new T.Mesh(g,m);mesh.name=m.name;
   mesh.castShadow=!!m.userData.cast && parent!==far;
   mesh.receiveShadow=!m.isMeshBasicMaterial;
   if(m.userData.order)mesh.renderOrder=m.userData.order;
   if(m.userData.nodepth)mesh.frustumCulled=false;
   parent.add(mesh);limited(mesh,id,parent)
 }
 function finish(){
   for(const {root:g,id,pos,norm,uvs,col,ind,spec,sizes=[]} of batches.values()){
     const m=new T.BufferGeometry();
     for(const [name,arr,k] of [['position',pos,3],['normal',norm,3],['uv',uvs,2],['color',col,3],['panel',spec,4],['aperture',sizes,2]]){
       if(!arr.length)continue;
       if(arr.length/k!==pos.length/3)throw new Error(id+' '+name+' attributes have inconsistent vertex count');
       m.setAttribute(name,new T.Float32BufferAttribute(arr,k))
     }
     m.setIndex(ind);m.computeBoundingBox();m.computeBoundingSphere();
     fnMesh(m,id,g)
   }
   if(args.captureMaterials)out.materialTable=mat;
   batches.clear();
   const geos={};
   for(const {root:g,id,shape,mats,colors} of instances.values()){
     let geo=geos[shape];
     if(!geo){
       if(shape.startsWith('cyl')){
         const [taper,sides=8]=shape.slice(3).split('_').map(Number);
         geo=new T.CylinderGeometry(taper,1,1,sides,1)
       }
       else if(shape==='sphere')geo=new T.SphereGeometry(.5,10,7);
       else if(shape==='shrub')geo=new T.IcosahedronGeometry(.5,1);
       else if(shape==='cushion')geo=cushion(T);
       else if(shape==='ring')geo=new T.TorusGeometry(.5,.017,8,64);
       else geo=new T.BoxGeometry(1,1,1);
       geo.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
       geos[shape]=geo
     }
     const m=new T.InstancedMesh(geo,mat[id],mats.length);m.name=mat[id].name;
     mats.forEach((v,i)=>{m.setMatrixAt(i,v);m.setColorAt(i,colors[i])});
     m.castShadow=!!mat[id].userData.cast;m.receiveShadow=true;m.computeBoundingSphere();
     g.add(m);limited(m,id,g)
   }
   instances.clear();
   for(const {pivot:mesh} of out.doors){
     const {x,z}=mesh.position;
     detail.push({mesh,x0:x,x1:x,z0:z,z1:z,d:89})
   }
   group.updateMatrixWorld(true);far.updateMatrixWorld(true);
   out.update=(dt,t,camera,night=0)=>{
     const [u,v]=fromWorld(camera.position.x,camera.position.z),y=camera.position.y-elevation;
     materials.update(night,t);
     out.updateLighting?.(dt);
     for(const zone of zones)zone.g.visible=(u-zone.u)**2+(v-zone.v)**2+Math.max(0,y-20)**2<zone.d**2;
     for(const d of detail)d.mesh.visible=(u-clamp(u,d.x0,d.x1))**2+(v-clamp(v,d.z0,d.z1))**2+Math.max(0,y-13)**2<d.d**2;
     if(out.tick)out.tick(dt,t,u,y,v,night)
   };
   out.dispose=()=>{
     const geom=new Set();
     for(const q of [group,far])q.traverse(m=>{if(m.geometry)geom.add(m.geometry);if(m.isInstancedMesh)m.dispose()});
     for(const g of geom)g.dispose();
     for(const m of Object.values(mat))m.dispose();
     materials.dispose()
   };
   return out
 }
 return {T,group,far,mat,out,climate:args.climate,world,worldYaw,rnd,pick,color,tint,face,box,block,floor,axis,beam,shape,collision,ramp,
   zone,under,spawn,seat,interact,finish,uv,elevation,materials}
}

// Rounded, stitched shell in three rings, shared by the lecture hall's upholstered seats.
function cushion(T){
 const pos=[],ind=[],tex=[];
 for(const [y,r,ext] of [[-.5,.15,.43],[-.31,.12,.5],[.32,.12,.5],[.5,.15,.435]]){
   for(let k=0;k<4;k++)for(let i=0;i<3;i++){
     const phi=(k*2+i*.98)*Math.PI/4,dx=k===0||k===3?1:-1,dz=k<2?1:-1;
     const x=(ext-r)*dx+r*Math.cos(phi),z=(ext-r)*dz+r*Math.sin(phi);
     pos.push(x,y,z);tex.push(x+.5,z+.5)
   }
 }
 for(let j=0;j<3;j++)for(let k=0;k<12;k++){
   const a=j*12+k,b=j*12+((k+1)%12);ind.push(a,a+12,b+12,a,b+12,b)
 }
 for(let i=1;i<11;i++)ind.push(0,i,i+1,36,37+i,36+i);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setIndex(ind);g.computeVertexNormals();
 return g
}
