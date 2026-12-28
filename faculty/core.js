import {PI,RAD,q,I,edge,frame,seeded} from './frame.js';
import {furnishing} from './furnish.js';
import {plantPart} from './flora.js';
import {compact} from './batch.js';
import {skyline} from './skyline.js';
import {D} from '../src/base.js';
import {palette} from './materials.js';
import {signage} from './signage.js';

// Buildings, navigation, spawns, dynamic furniture and doors share the same local frames.
export function makeCampus(args){
 const T=args.THREE,H=args.H||((x,z)=>32.15),out={group:new T.Group(),far:new T.Group(),doors:[],colliders:[],lights:[],seating:[],spawns:[],interact:[],toys:[],extraTrees:[],lifts:[]};
 const covers=D.rainCovers??=[];
 const {group,far,colliders}=out;group.name='教师公寓 · 专家公寓';far.name='教职工生活区 · 远景';
 const materials=palette(args),m=materials.mat,words=signage(T,materials);
 const shapes=new Map(),layers=[],colors=new Map(),animate=[],temp=new T.Matrix4(),v=new T.Vector3(),sz=new T.Vector3(),a=new T.Quaternion(),e=new T.Euler(),up=new T.Vector3(0,1,0);
 const color=c=>{if(c?.isColor)return c;let z=colors.get(c);if(!z){z=new T.Color(c);colors.set(c,z)}return z};
 function geometry(key){
  if(shapes.has(key))return shapes.get(key);
  let g;
  if(typeof key==='object')g=key;
  else if(key==='box')g=new T.BoxGeometry();
  else if(key==='plane')g=new T.PlaneGeometry();
  // Centre stays at the pane, so its night light and spill share one seed.
  else if(key==='reveal')g=new T.PlaneGeometry().rotateX(-PI*.5).translate(0,-1,.5);
  else if(key==='ball')g=new T.SphereGeometry(.5,10,7);
  else if(key==='berry')g=new T.IcosahedronGeometry(.5,0);
  else if(key==='bush')g=new T.IcosahedronGeometry(.5,1);
  else if(key==='torus')g=new T.TorusGeometry(.45,.05,6,24);
  else if(['sprig','clump','fig','petals'].includes(key))g=plantPart(T,key);
  else if(key==='blade'){
    const pos=[],ind=[],uv=[],col=[];
    // Tapering leaf with a central ridge, bent tip and slightly curled margins.
    for(let i=0;i<6;i++){
      let t=i/5,w=.473*Math.pow(Math.max(.019,Math.sin(PI*t)),.74);
      for(let j=-1;j<=1;j++){
        const v=.578+.386*t-.039*Math.abs(j)+(j===0?.095:0);
        pos.push(w*j,t-.5,.123*Math.sin(PI*t)-.142*t*t-.047*Math.abs(j));
        uv.push(.5*j+.5,t);col.push(v,v,v);
        if(i&&j>-1){let a=pos.length/3-1;ind.push(a-4,a-3,a,a-4,a,a-1)}
      }
    }
    g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ind);g.computeVertexNormals()
  }else if(key==='hedge'){
    g=new T.BoxGeometry(1,1,1,5,3,3);
    const p=g.attributes.position,c=[],rand=seeded(453);
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),y=p.getY(j),z=p.getZ(j),f=.5/Math.pow(Math.pow(x,6)+Math.pow(y,6)+Math.pow(z,6),1/6);
      p.setXYZ(j,x*f,y*f,z*f);
      const a=.817+.236*y+.269*rand();c.push(a,a,a)
    }
    g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals()
  }
  else if(key==='thin')g=new T.TorusGeometry(.479,.021,5,24);
  else if(key.startsWith('tube')){let [,n,r]=key.split(':');g=new T.CylinderGeometry(+r*.5,.5,1,+n,1)}
  else g=furnishing(T,key);
  if(!g.attributes.color)g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));shapes.set(key,g);return g
 }
 function layer(name,f,reach=1e6,min=0,parent=group,vertical=1,ceiling=0){
  const g=new T.Group();g.name=name;parent.add(g);
  const l={name,g,f,reach,min,vertical,ceiling,buckets:new Map(),surfaces:new Map(),signs:[]};layers.push(l);return l
 }
 function add(l,shape,mat,p,x,y,z,c,angle=0,pitch=0,roll=0){
  if(x<1e-5||y<1e-5||z<1e-5)return;
  const geo=geometry(shape);
  if(!m[mat])throw Error('未注册材质 '+mat);
  const key=mat+'/'+geo.id;
  let data=l.buckets.get(key);
  if(!data){data={mat,geo,trans:[],colors:[]};l.buckets.set(key,data)}
  if(!angle?.isQuaternion)a.setFromEuler(e.set(pitch,angle,roll,'YXZ'));
  temp.compose(v.fromArray(p),angle?.isQuaternion?angle:a,sz.set(x,y,z)).toArray(data.trans,data.trans.length);
  const t=color(c);data.colors.push(t.r,t.g,t.b)
 }
 function surface(l,mat,pts,indices,c,uv=null,hit=false){
  let ss=l.surfaces.get(mat);if(!ss){ss={P:[],C:[],I:[],U:[]};l.surfaces.set(mat,ss)}
  const base=ss.P.length/3;
  for(let j=0;j<pts.length;j++){
   const p=pts[j],t=color(Array.isArray(c)?c[j]:c);
   ss.P.push(...p);ss.C.push(t.r,t.g,t.b);ss.U.push(...(uv?uv[j]:[p[0],-p[2]]))
  }
  for(const i of indices)ss.I.push(i+base);
  if(hit)meshHit(pts,indices);
  else if(mat==='deck')meshHit(pts,indices,covers)
 }
 function meshHit(pts,idx,target=colliders){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex([...idx]);
   const proxy=new T.Mesh(g);proxy.visible=false;proxy.matrixAutoUpdate=false;target.push({mesh:proxy})
 }
 function scope(l,f=I){
  const {p,at}=f;
  function solid(x,y,z,w,h,d,r=0,extra={}){
   colliders.push({center:at(x,y,z),size:[w,h,d],yaw:f.a+r,...extra})
  }
  function shape(key,x,y,z,w,h,d,c,mat='coat',rot=0,pitch=0,roll=0){
   add(l,key,mat,at(x,y,z),w,h,d,c,f.a+rot,pitch,roll)
  }
  function box(x,y,z,w,h,d,c,mat='coat',hit=false,r=0){
   if(w<=.0001||h<=.0001||d<=.0001)return;
   add(l,'box',mat,at(x,y,z),w,h,d,c,f.a+r);
   if(hit)solid(x,y,z,w,h,d,r);
   else if(mat==='deck')cover(x,y,z,w,h,d,r)
  }
  function cover(x,y,z,w,h,d,r=0){
   covers.push({center:at(x,y,z),size:[w,h,d],yaw:f.a+r})
  }
  function pipe(x,y,z,rad,h,c,mat='trim',n=10,taper=1,hit=false){
   add(l,'tube:'+n+':'+taper,mat,at(x,y,z),2*rad,h,2*rad,c,f.a);
   if(hit)colliders.push({center:at(x,y,z),cylinder:[h,rad]})
  }
  function beam(x1,y1,z1,x2,y2,z2,w,d,c,mat='trim',n=0,taper=1){
   const p=at(x1,y1,z1),b=at(x2,y2,z2);let r=v.set(b[0]-p[0],b[1]-p[1],b[2]-p[2]),h=r.length();
   if(h<.0001)return;
   if(n>0)a.setFromUnitVectors(up,r.divideScalar(h));
   else a.setFromEuler(e.set(Math.atan2(r.y,Math.hypot(r.x,r.z))*-1,Math.atan2(r.x,r.z),0,'YXZ'));
   const ctr=[(p[0]+b[0])*.5,(p[1]+b[1])*.5,(p[2]+b[2])*.5];
   if(n>0)add(l,'tube:'+n+':'+taper,mat,ctr,w,h,d,c,a);
   else add(l,'box',mat,ctr,w,d,h,c,a)
  }
  function rod(A,B,R,c,mat='trim',n=8,taper=1){beam(...A,...B,2*R,2*R,c,mat,n,taper)}
  function quad(points,c,mat='coat',hit=false,uv=null){
   surface(l,mat,points.map(p=>at(...p)),[0,1,2,0,2,3],c,uv,hit)
  }
  function skin(x,y,z,w,h,c,mat='pane',r=0,pitch=0){shape('plane',x,y,z,w,h,1,c,mat,r,pitch)}
  function tree(x,z,t,h,w=1,yy=null,hit=true){
   const [X,Z]=p(x,z);out.extraTrees.push([X,Z,t,h,w,yy===null?H(X,Z)-.055:f.y+yy,hit])
  }
  function light(x,y,z,intensity=10,radius=6.2,c=0xfff2d3,live=true,interior=live){
   const [X,Y,Z]=at(x,y,z);
   const baked=interior&&!!args.data?.['faculty-light.bin']?.byteLength;
   out.lights.push({x:X,y:Y,z:Z,intensity,radius,c,live,baked})
  }
  function seat(x,y,z,turn=0,label='落座'){
   const [X,Y,Z]=at(x,y,z);out.seating.push({x:X,y:Y,z:Z,a:turn-f.a,label})
  }
  function action(x,y,z,label,fn,reach=2.32,when){
   let o={pos:at(x,y,z),label,action:fn,reach,when};out.interact.push(o);return o
  }
  function spawn(name,x,y,z,target,desc,kind='建筑',more={}){
   const pos=at(x,y??0,z);if(y===null)pos[1]=H(pos[0],pos[2])+.041;
   pos[1]+=1.65;const s={name,pos,target:at(...target),desc,kind,...more};out.spawns.push(s);return s
  }
  function sign(label,x,y,z,w,h,opts={}){words.sign(l,f,label,x,y,z,w,h,opts)}
  function contact(x,y,z,w,d,str=0xffffff,r=0){shape('plane',x,y+.007,z,w,d,1,str,'shadow',r,-PI/2)}
  function point(x,z){return H(...p(x,z))-f.y}
  return {l,f,p,at,cover,solid,shape,box,skin,beam,rod,pipe,quad,sign,tree,light,seat,spawn,action,contact,point,sub:(...par)=>scope(l,f.sub(...par)),in:g=>scope(g,f)}
 }
 function door(l,f,x,z,w,h,label,side=1,openAngle=-1.52,y=0,c=0x4d5758,frameless=false){
   const h0=f.sub(x-side*w*.5,y,z);
   const pivot=new T.Group();pivot.name=label;pivot.position.set(h0.x,h0.y,h0.z);pivot.rotation.y=f.a;l.g.add(pivot);
   const leaf=layer(label,h0,52,0,pivot),s=scope(leaf,I),dx=side*w*.5;
   if(frameless){
     s.skin(dx,h/2,0,w-.012,h-.029,0xd4dfdd,'window');
     for(let u of [side*.006,side*(w-.006)])s.box(u,h*.5,0,.009,h-.011,.015,0x8e9590,'steel');
     for(let yy of [.047,h-.041])s.box(side*.129,yy,0,.236,.072,.042,c,'steel');
     const u=side*(w-.093);
     for(let k of [-1,1]){
      s.pipe(u,1.249,.083*k,.016,1.108,0x80735d,'steel',12);
      for(let v of [.801,1.697])s.rod([u,v,0],[u,v,.083*k],.013,0x918774,'steel',9)
     }
   }else{
     s.skin(dx,h/2,0,w-.068,h-.105,0xd4dfdd,'window');
     for(let x of [side*.032,side*(w-.032)])s.box(x,h*.5,0,.061,h,.056,c,'trim');
     for(let yy of [.067,h-.033])s.box(dx,yy,0,w-.079,yy<1?.134:.065,.056,c,'trim');
     for(let k of [-1,1]){
       const u=side*(w-.153);
       s.box(u,1.125,.087*k,.032,.715,.037,0xdacfb7,'trim');
       for(let v of [.86,1.391])s.box(u,v,.058*k,.032,.034,.062,0x9d9993,'trim');
       s.box(dx,1.291,k*.002,w-.071,.041,.0014,0xc4cbc6,'trim');
     }
   }
   const o={pivot,angle:side*openAngle,offset:[dx,h*.5,0],size:[w,h,.082],label};out.doors.push(o);return o
 }
 function loose(f,pos,label,opts,draw){
  const carrier=new T.Group(),pp=f.at(...pos);carrier.name=label;carrier.position.fromArray(pp);carrier.rotation.y=f.a;
  (out.loose??=new T.Group()).add(carrier);const sub=layer(label,frame(...pp,f.a),1e6,0,carrier);
  draw(scope(sub,I));
  const item={mesh:carrier,pos:pp,label,yaw:f.a,mass:.24,bounce:.13,friction:.66,...opts};
  out.toys.push(item);return item
 }
 function finish(){
  const optimised=args.streams!==false;
  if(optimised)skyline({layer,scope,far},layers);
  for(const l of layers){
   function insert(a,mat){
    a.castShadow=!!m[mat].userData.cast;a.receiveShadow=!a.material.isMeshBasicMaterial;
    a.name=l.name+' / '+m[mat].name;a.matrixAutoUpdate=false;l.g.add(a)
   }
   for(const {mat,geo,trans,colors} of l.buckets.values()){
    const inst=new T.InstancedMesh(geo,m[mat],trans.length/16);
    inst.instanceMatrix.array.set(trans);inst.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3);
    inst.computeBoundingSphere();insert(inst,mat)
   }
   for(const [mat,{P,C,I,U}] of l.surfaces){
    const g=new T.BufferGeometry();
    for(const [k,values,dim] of [['position',P,3],['color',C,3],['uv',U,2]])g.setAttribute(k,new T.Float32BufferAttribute(values,dim));
    g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
    const ma=m[mat];if(!ma.vertexColors)throw Error('Surface color attribute missing for '+mat);
    insert(new T.Mesh(g,ma),mat)
   }
   l.buckets.clear();l.surfaces.clear()
  }
  words.finish(layers);
  const updateDraws=optimised?compact(T,group,layers,m):null;
  group.updateMatrixWorld(true);far.updateMatrixWorld(true);
  out.update=(dt,time,camera,night=0)=>{
    const p=camera.position;
    for(const l of layers){
      if(l.reach>=1e5&&!l.min)continue;
      const d=(p.x-l.f.x)**2+(p.z-l.f.z)**2+((p.y-l.f.y)*l.vertical)**2;
      l.g.visible=d<l.reach*l.reach&&d>=l.min*l.min&&(!l.ceiling||p.y<l.ceiling)
    }
    updateDraws?.(camera);materials.update(night,time);words.update(night);for(const cb of animate)cb(dt,time,camera,night)
  };
  out.dispose=()=>{
   const geos=new Set();
   for(const g of [group,far,out.loose].filter(Boolean))g.traverse(obj=>{if(obj.geometry)geos.add(obj.geometry);if(obj.isInstancedMesh)obj.dispose()});
   for(const g of shapes.values())geos.add(g);
   for(const g of geos)g.dispose();for(const mat of Object.values(m))mat.dispose?.();materials.dispose();words.dispose()
  };
  return out
 }
 return {T,m,mat:m,materials,H,out,group,far,layer,scope,surface,meshHit,door,loose,add,animate,finish,words,shapes}
}
