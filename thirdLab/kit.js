// All plans use world X/Z. Heights in this file are measured from the first podium datum.
import {T,D,point,rng,col} from '../src/base.js';
import {Batch,Soup,CN} from '../src/geom.js';
export const pi=Math.PI, half=pi/2;
export function edge(A,B){
 const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),a=Math.atan2(-dz,dx);
 return {L,a,at:(u,v=0)=>point(...A,a,u,v)};
}
export const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]];
export const along=(x,z,a=0)=>(u,v=0)=>point(x,z,a,u,v);
export function kit({ground,assets,H,features}){
 const rand=rng(1506997102),group=new T.Group(),far=new T.Group();
 const out={group,far,doors:[],colliders:[],lifts:[],seating:[],spawns:[],extraTrees:[],interact:[]};
 group.name='第三科研楼 · 梯田花园'; far.name='第三科研楼 · 远景';
 const B=new Batch('第三科研楼 / 外墙'),inside=new Batch('第三科研楼 / 室内'),fine=new Batch('第三科研楼 / 构件'),sky=new Batch('第三科研楼 / 远景');
 const maps={},m={},animated=[],proxy=new Soup(),surfaces=new Map();
 let current=B;
 function layer(b){current=b}
 function tex(n){
  if(!assets?.[n+'.jpg'])return null;
  if(D.tex?.[n])return D.tex[n];
  if(!maps[n]){const t=new T.TextureLoader().load(assets[n+'.jpg']);t.wrapS=t.wrapT=T.RepeatWrapping;
   if(!n.endsWith('N'))t.colorSpace=T.SRGBColorSpace;t.anisotropy=6;maps[n]=t}
  return maps[n]
 }
 // Add reflected interior illumination in linear space, attenuated by the base colour.
 function mat(key,roughness,metalness,opt={},day=0,night=0){
  const material=m[key]=new T.MeshStandardMaterial({name:'科研三 / '+key,roughness,metalness,...opt});
  if(day||night){
   const intensity={value:day};
   material.onBeforeCompile=s=>{
    s.uniforms.tlLight=intensity;
    s.fragmentShader='uniform float tlLight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
      'outgoingLight += diffuseColor.rgb * vec3(1.07,0.98,0.85) * tlLight;\n#include <opaque_fragment>');
   };
   material.customProgramCacheKey=()=> 'thirdLabLit';
   animated.push((t,n)=>intensity.value=day+(night-day)*n);
  }
  return material
 }
 const ds={side:T.DoubleSide};
 mat('chalk',.65,.06,{map:tex('plaster')}).color.setRGB(3.5,3.88,4.85);
 mat('alloy',.36,.57);mat('matte',.7,.025);
 mat('satin',.51,.09,{},.16,.39);
 // Quarter-sawn ash veneer, with a quieter grain than the campus outdoor timber.
 const veneer=document.createElement('canvas');veneer.width=768;veneer.height=384;
 const vg=veneer.getContext('2d'),vp=vg.createImageData(768,384),rr=rng(819);
 const fineGrain=Array.from({length:768},()=>rr()-.5);
 for(let z=0;z<384;z++)for(let x=0;x<768;x++){
  const u=x+Math.sin(.013*z+x*.003)*2.18+Math.sin(.024*z)*.82;
  const grain=Math.min(255,239+Math.sin(.34*u)*6+Math.sin(u*.082)*3.5+fineGrain[(769+Math.floor(u))%768]*23+(rr()-.5)*6);
  const i=4*(768*z+x);vp.data[i]=grain;vp.data[i+1]=grain-3;vp.data[i+2]=grain-6;vp.data[i+3]=255
 }
 vg.putImageData(vp,0,0);const grainTex=new T.CanvasTexture(veneer);
 grainTex.colorSpace=T.SRGBColorSpace;grainTex.anisotropy=6;
 mat('veneer',.46,.043,{map:grainTex},.19,.41).color.setRGB(1.075,1.136,1.17);
 mat('stone',.47,.07,{...ds,map:tex('tiles'),normalMap:tex('tilesN'),normalScale:new T.Vector2(.12,.12),vertexColors:true},.11,.29).color.setRGB(6.8,7.77,9.7);
 mat('paving',.73,.02,{...ds,map:tex('tiles'),normalMap:tex('tilesN'),normalScale:new T.Vector2(.32,.32),vertexColors:true}).color.setRGB(6.5,7.55,9.21);
 mat('soffit',.72,.02,{...ds,vertexColors:true},.15,.29);
 mat('plant',.93,0,{...ds,map:tex('meadow'),vertexColors:true}).color.setRGB(2.4,3.39,6.51);
 mat('glass',.113,.34,{transparent:true,opacity:.29,depthWrite:false,envMapIntensity:1.61});
 mat('lowE',.14,.51,{transparent:true,opacity:.52,depthWrite:false,envMapIntensity:2.08});
 mat('smoke',.162,.59,{envMapIntensity:1.63});
 mat('shutter',.6,.02,{},.04,.68);
 mat('lamps',.37,.09,{},1.33,2.63);
 mat('led',.42,.14,{},.21,1.36);
 mat('leaves',.77,.0,{side:T.DoubleSide,vertexColors:true});
 const W=(x,y,z)=>[x,ground+y,z],P=([x,z],y)=>W(x,y,z);
 const solid=(x,y,z,w,h,d,yaw=0)=>out.colliders.push({center:W(x,y,z),size:[w,h,d],yaw});
 function box(x,y,z,w,h,d,c=0xffffff,k='matte',a=0,collision=false,shadow=false){
  current.box(m[k],...W(x,y,z),w,h,d,a,c,false,shadow);
  if(collision)solid(x,y,z,w,h,d,a)
 }
 function wall(A,Z,y,Y,d,c=0xffffff,k='chalk',collision=true,cast=true){
  if(Y-y<=0)return;
  const {L,a,at}=edge(A,Z);if(L<.003)return;
  const [x,z]=at(L*.5);box(x,(y+Y)*.5,z,L,Y-y,d,c,k,a,collision,cast)
 }
 function beam(A,Z,y,Y,h,d,c,k='alloy',cast=false){
  current.beam(m[k],P(A,y),P(Z,Y),h,d,c,cast)
 }
 function disk(x,y,z,r,h,c,k='alloy',n=10,top=1){
  current.disk(m[k],...W(x,y,z),r,h,0,c,n,false,top)
 }
 function rod(A,Z,r,c,k='alloy'){current.rod(m[k],W(...A),W(...Z),r,c,8,1,false)}
 function surf(key){
  if(!surfaces.has(key))surfaces.set(key,new Soup());return surfaces.get(key)
 }
 function slab(ring,level,key='stone',depth=.29,c=0xebe9e3,holes=[],scale=3.4,collide=true){
  const rings=[ring,...holes],Y=level+ground;
  surf(key).slab(rings,Y,c,scale);
  if(collide)proxy.slab(rings,Y);
  if(depth>0){
   const trim=surf('soffit');
   trim.slab(rings,Y-depth,0xeae8e1);
   for(const r of rings)trim.wall(r,Y-depth,Y,0xdbd8cc);
   if(collide){proxy.slab(rings,Y-depth);for(const r of rings)proxy.wall(r,Y-depth,Y)}
  }
 }
 function bevel(A,Z,y,Y,w,draw=true){
  const {L,at}=edge(A,Z),corners=[P(at(0,-w/2),y),P(at(0,w/2),y),P(at(L,w/2),Y),P(at(L,-w/2),Y)];
  proxy.quad(...corners);if(draw)surf('paving').quad(...corners,0xd6d2cd,w/3.4,L/3.4);
 }
 function stairs(A,Z,y,Y,width,n=Math.ceil((Y-y)/.166)){
  const {L,at}=edge(A,Z),d=L/n,h=(Y-y)/n;
  bevel(A,Z,y,Y,width,false);
  for(let i=0;i<n;i++){
   const b=y+i*h;
   wall(at(d*i+d*.5,-width/2),at(d*i+d*.5,width/2),b-.098,b+h,d+.001,0xbcbcb8,'satin',false,false);
   wall(at(d*i+.037,-width/2+.03),at(d*i+.037,width/2-.03),b+h,b+h+.006,.027,0x695c4a,'alloy',false,false)
  }
  beam(A,Z,y-.195,Y-.195,.206,width-.033,0xbdbbb4,'matte',true)
 }
 function railing(A,Z,y,Y=y,h=1.11,pitch=1.46){
  const {L,at}=edge(A,Z),n=Math.ceil(L/pitch);
  for(let i=0;i<=n;i++){
   let [x,z]=at(i*L/n);box(x,y+(Y-y)*i/n+h*.5,z,.048,h,.05,0x6e7374,'alloy')
  }
  for(let dh of [.085,h])beam(A,Z,y+dh,Y+dh,.064,.063,0x495054);
  beam(A,Z,y+h/2,Y+h/2,h-.107,.024,0x779da2,'glass');
  if(y===Y){let [x,z]=at(L*.5);solid(x,y+h*.5,z,L,h,.066,edge(A,Z).a)}
  else for(let i=0;i<n;i++){
   let [x,z]=at((i+.5)*L/n);solid(x,y+(Y-y)*(i+.5)/n+h*.5,z,L/n+.011,h+Math.abs((Y-y)/n),.07,edge(A,Z).a);
  }
 }
 function plant(x,y,z,h,t=5,width=1.2){
  out.extraTrees.push([x,z,t,h,width,ground+y-.025,t!==5])
 }
 function seat(x,y,z,a,label='长椅'){out.seating.push({x,y:ground+y,z,a,label})}
 function spot(name,x,y,z,X,Y,Z,kind='室内',fly=false){
  out.spawns.push({name,pos:W(x,y+1.65,z),target:W(X,Y,Z),kind,fly})
 }
 function action(pos,label,fn,reach){
  out.interact.push({pos:W(...pos),label,action:fn,reach})
 }
 // Atlas the bilingual signs in one draw, including independent F1–F10 wayfinding.
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=2048;
 const ctx=canvas.getContext('2d'),signs=new Soup(),labels=new Map();
 const atlas=new T.CanvasTexture(canvas);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8;
 mat('signage',.55,.08,{map:atlas,alphaTest:.32,vertexColors:true},.49,.82);
 let tx=4,ty=4,dy=0;
 function sign(A,y,w,h,a,cn,en='',bg='#244043',ink='#fff9e8',px=384){
  const id=cn+en+bg+ink+w/h;
  if(!labels.has(id)){
   const tw=px,th=Math.round(tw*h/w);
   if(tx+tw>2044){tx=4;ty+=dy+6;dy=0}
   if(ty+th>2045)throw Error('thirdLab signage atlas full');
   if(bg){ctx.fillStyle=bg;ctx.fillRect(tx,ty,tw,th)}
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink;
   ctx.font='600 '+Math.floor(th*(en?.52:.67))+'px '+CN;
   ctx.fillText(cn,tx+tw*.5,ty+th*(en?.37:.5),tw*.92);
   if(en){ctx.font='500 '+Math.floor(th*.194)+'px Arial,'+CN;ctx.fillText(en,tx+tw*.5,ty+th*.803,tw*.92)}
   labels.set(id,[tw/2048,th/2048,tx/2048,1-(th+ty)/2048]);tx+=tw+6;dy=Math.max(dy,th)
  }
  const f=along(...A,a);signs.quad(P(f(-w*.5),y-h/2),P(f(w*.5),y-h/2),P(f(w*.5),y+h/2),P(f(-w*.5),y+h/2),0xffffff,...labels.get(id))
 }
 // A radial contact shadow under each major fixture survives the distant shadow cascade.
 const shade=document.createElement('canvas');shade.width=shade.height=96;
 const g=shade.getContext('2d'),rad=g.createRadialGradient(48,48,0,48,48,48);
 for(let [s,o] of [[0,.58],[.42,.33],[.73,.11],[1,0]])rad.addColorStop(s,'rgba(34,28,22,'+o+')');
 g.fillStyle=rad;g.fillRect(0,0,96,96);
 const ao=new T.MeshBasicMaterial({name:'科研三 / 接触阴影',transparent:true,map:new T.CanvasTexture(shade),depthWrite:false});
 const contact=(x,y,z,w,d,a=0)=>current.contact(...W(x,y,z),w,d,a,ao);
 // Thin door leaves use a local pivot. Fixed framing stays batched.
 function door(A,a,y,w=2.36,h=2.66,label='玻璃门',wood=false,openIn=true){
  const root=new T.Group();root.position.set(...P(A,y));root.rotation.y=a;group.add(root);
  animated.push((t,n,p)=>{root.visible=root.position.distanceToSquared(p)<82*82});
  const f=along(...A,a);
  for(let s of [-1,1]){
   let [x,z]=f(s*(w/2+.046));box(x,y+h/2,z,.092,h+.038,.17,0x4d504f,'alloy',a)
  }
  wall(f(-w/2-.09),f(w/2+.09),y+h,y+h+.092,.168,0x4e5350,'alloy',false,false);
  let last;
  for(const side of (wood?[1]:[1,-1])){
   const width=wood?w:w/2,pivot=new T.Group();pivot.position.x=-side*w/2;root.add(pivot);
   const leaf=new Batch('科研三 / '+label,pivot);
   const dx=side*width/2;
   leaf.box(wood?m.veneer:m.glass,dx,h*.5,0,width-.055,h-.082,.049,0,wood?0xf0d8b5:0x8daab1,false,false);
   for(const x of [side*.028,side*(width-.028)])leaf.box(m.alloy,x,h/2,0,.052,h,.078,0,0x65676a,false,false);
   for(const yy of [.075,h-.049])leaf.box(m.alloy,dx,yy,0,width,.097,.084,0,0x676765,false,false);
   if(!wood)leaf.box(m.alloy,dx,1.33,0,width-.081,.064,.056,0xf2e6d2,false,false);
   for(let s of [-1,1]){
    let x=side*(width-.152);
    if(wood)leaf.box(m.alloy,x-side*.04,1.05,s*.099,.19,.031,.026,0,0x252c31,false,false);
    else leaf.box(m.alloy,x,1.16,s*.102,.032,.89,.036,0,0xdbd5c8,false,false);
    for(const yy of wood?[1.05]:[.786,1.532])leaf.box(m.alloy,x,yy,s*.063,.041,.043,.079,0,0xa8a8a2,false,false)
   }
   leaf.flush();const d={pivot,angle:side*(openIn?1:-1)*1.547,size:[width,h,.081],offset:[dx,h/2,0],label};
   if(last){last.mate=d;d.mate=last}last=d;out.doors.push(d)
  }
 }
 function glazing(A,Z,y,Y,opt={}){
  const {L,a,at}=edge(A,Z),{gap=0,mid=L*.5,h=2.65,pitch=1.64,k='glass',frame=0x555d62,c=0x7796a0}=opt;
  function span(lo,hi,b,t){
   if(hi-lo<.01||t-b<.01)return;
   wall(at(lo),at(hi),b,t,.039,c,k,true,false);
   const n=Math.ceil((hi-lo)/pitch);
   for(let j=0;j<=n;j++){let [x,z]=at(lo+(hi-lo)*j/n);box(x,(b+t)/2,z,.064,t-b,.11,frame,'alloy',a)}
   for(const q of [b+.07,t-.065,b+2.704])if(q<t)wall(at(lo),at(hi),q-.037,q+.037,.11,frame,'alloy',false,false)
  }
  if(gap){
   span(0,mid-gap/2,y,Y);span(mid+gap/2,L,y,Y);span(mid-gap/2,mid+gap/2,y+h,Y);
   if(!opt.open)door(at(mid),a,y,gap,h,opt.label,false,opt.openIn)
  }else span(0,L,y,Y)
 }
 function screen(A,y,a,w,h,draw){
  const c=document.createElement('canvas');c.width=1024;c.height=576;
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=6;
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false}));
  mesh.position.set(...P(A,y));mesh.rotation.y=a;group.add(mesh);
  animated.push((t,n,p)=>{mesh.visible=mesh.position.distanceToSquared(p)<85*85});
  const refresh=i=>{draw(c.getContext('2d'),i);t.needsUpdate=true};
  refresh(0);return refresh
 }
 function finish(){
  for(const b of [B,inside,fine])group.add(b.flush());far.add(sky.flush());
  for(const [key,s] of surfaces)if(s.p.length)group.add(s.toMesh(m[key],key!=='leaves'));
  // Split only the heaviest instancing batches into vertical bands. The floor plates and all collision
  // surfaces are retained independently so traversal and shadowing remain continuous during lift travel.
  for(const batch of [...inside.group.children]){
   if(!batch.isInstancedMesh||batch.count<1150)continue;
   const matrices=batch.instanceMatrix.array,colors=batch.instanceColor?.array;
   const bands=Array.from({length:5},()=>[]);
   for(let i=0;i<batch.count;i++){
    const height=matrices[i*16+13]-ground;
    bands[height<11.59?0:height<21.65?1:height<30.25?2:height<38.85?3:4].push(i)
   }
   for(const [band,ids] of bands.entries()){
    if(!ids.length)continue;
    const mesh=new T.InstancedMesh(batch.geometry,batch.material,ids.length);
    mesh.castShadow=batch.castShadow;mesh.receiveShadow=batch.receiveShadow;
    if(colors)mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(ids.length*3),3);
    for(let i=0;i<ids.length;i++){
     const j=ids[i];
     mesh.instanceMatrix.array.set(matrices.subarray(j*16,j*16+16),i*16);
     if(colors)mesh.instanceColor.array.set(colors.subarray(j*3,j*3+3),i*3)
    }
    mesh.computeBoundingSphere();mesh.name=batch.name+' '+(band*2+1)+'F';mesh.matrixAutoUpdate=false;
    inside.group.add(mesh);const center=ground+[5.79,16.62,25.95,34.55,43.175][band];
    animated.push((t,n,p)=>{mesh.visible=Math.abs(p.y-center)<12.2})
   }
   inside.group.remove(batch);batch.dispose()
  }
  atlas.needsUpdate=true;group.add(signs.toMesh(m.signage,false,true));
  out.colliders.push({mesh:new T.Mesh(proxy.toGeo())});
  out.update=(dt,t,camera,night=0)=>{
   const p=camera.position,dist=Math.hypot(p.x+429,p.z+674);
   fine.group.visible=dist<116;inside.group.visible=dist<218;
   for(const fn of animated)fn(t,night,p,dt)
  };
  return out
 }
 return {out,group,ground,H,features,rand,layer,B,inside,fine,sky,W,P,m,animated,box,wall,beam,disk,rod,solid,surf,proxy,slab,bevel,stairs,railing,plant,seat,spot,action,sign,contact,door,glazing,screen,finish}
}
