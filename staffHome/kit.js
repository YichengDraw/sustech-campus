import {playMesh} from './play.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const PI=Math.PI, Q=PI/4, rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
export const chalk=0xf8f5ed, cream=0xeee8dd, bronze=0xaa825f, steel=0x455059, ink=0x30393d, pine=0x335554, timber=0xd5ab7a
const axis=new T.Vector3(0,1,0)
export function builders({features,assets,H}){
 let group=new T.Group(),colliders=[],seating=[],spawns=[],extraTrees=[],doors=[],lights=[],interact=[],lifts=[],toys=[],tasks=[],ground=features[0].ground
 group.name='教师宿舍 · 架空花园和附属幼儿园'
 const batches=new Map(),geometry=new Map(),texture={},night={value:0},centres=[]
 const sm=o=>new T.MeshStandardMaterial(o)
 const M={wall:sm({roughness:.82}),roof:sm({roughness:.66}),trim:sm({roughness:.59,metalness:.24}),metal:sm({roughness:.33,metalness:.53}),
  stone:sm({roughness:.72}),wood:sm({roughness:.62}),tile:sm({roughness:.56}),plant:sm({roughness:.97}),
  pane:sm({metalness:.18,roughness:.095,transparent:true,opacity:.23,envMapIntensity:1.3,depthWrite:false}),
  bal:sm({metalness:.51,roughness:.18,envMapIntensity:1.43,transparent:true,opacity:.58,depthWrite:false}),
  lite:sm({emissive:0xffddae,emissiveIntensity:.25}),
  shade:sm({roughness:.42,metalness:.1}),window:sm({roughness:.18,metalness:.38,envMapIntensity:1.32})}
 M.honed=sm({roughness:.657});M.ash=sm({roughness:.47}); M.porcelain=sm({roughness:.61})
 M.bal.side=T.DoubleSide;M.bal.forceSinglePass=true
 const colorRules={
  honed:`vec3 grain=texture2D(map,vMapUv*.873).rgb;
   vec2 hpStone=(vMapUv.x*vec2(.707107,-.707107)+vMapUv.y*vec2(.707107,.707107))/.425/vec2(1.22,.61);
   vec2 distanceToEdge=abs(fract(hpStone+.5)-.5);
   vec2 aa=max(vec2(.001),fwidth(hpStone));
   vec2 line=(vec2(1.)-smoothstep(vec2(.0014),.005+aa,distanceToEdge))*min(vec2(1.),.009/aa);
   float tone=fract(sin(dot(floor(hpStone+.5),vec2(3.6,46.03)))*271.36);
   diffuseColor.rgb*=(.665+.096*tone+.555*grain)*(1.-.28*max(line.x,line.y));`,
  wood:'vec3 albedo=texture2D(map,vMapUv).rgb;diffuseColor.rgb*=vec3(.028,.026,.025)+albedo*vec3(.94,1.21,1.56);',
  ash:'vec3 sampleAsh=texture2D(map,vMapUv*1.52).rgb; diffuseColor.rgb*=vec3(.56,.5,.44)+sampleAsh*vec3(1.66,2.49,3.42);',
  porcelain:'vec3 pattern=texture2D(map,vMapUv*.683).rgb; diffuseColor.rgb*=vec3(.68,.67,.64)+pattern*.53;'
 }
 for(const [k,file,f]of [['honed','slabs',.425],['stone','slabs',.425],['wood','wood',.535],['tile','tiles',.398],['wall','plaster',.36],['ash','wood',.535],['porcelain','tiles',.398]]){
  if(!assets?.[file+'.jpg'])continue
  let tex=texture[file]??=new T.TextureLoader().load(assets[file+'.jpg'])
  tex.wrapT=tex.wrapS=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;tex.repeat.set(f,f)
  M[k].map=tex
  if(k==='wall')M[k].color.setRGB(2.06,2.04,2.03)
  if(k==='stone')M[k].color.setRGB(2.48,2.44,2.4)
  if(k==='wood')M[k].color.setRGB(4.16,4.66,5.43)
  M[k].onBeforeCompile=s=>{
   if(colorRules[k])s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',colorRules[k])
   s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    vec3 hp=position;
    #ifdef USE_INSTANCING
      hp*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    #endif
    vec2 tc=abs(normal.y)>.72?hp.xz:abs(normal.x)>.7?hp.zy:hp.xy;
    vMapUv = (mapTransform*vec3(tc,1.)).xy;`)
  }
  M[k].customProgramCacheKey=()=>'staffSurface'+(colorRules[k]?k:'')
 }
 // Illuminated public rooms remain visible beyond the local point lights.
 // Exclude handrails, the glass roofs and the moving door leaves.
 M.pane.onBeforeCompile=s=>{
  s.uniforms.hpNight=night
  s.vertexShader='varying vec3 glowPane;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   glowPane=vec3(0.);
   #ifdef USE_INSTANCING
    float dims=length(instanceMatrix[1].xyz);
    vec3 center=instanceMatrix[3].xyz;
    glowPane=vec3(uv,step(2.5,dims)*smoothstep(9.,32.,distance(center,cameraPosition)));
   #endif`)
  s.fragmentShader='uniform float hpNight; varying vec3 glowPane;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float windowX=glowPane.x;
   float rim=1.-smoothstep(.36,.52,abs(glowPane.y-.5));
   float band=pow(max(0.,cos(windowX*37.699)),4.);
   float lightStrength=hpNight*glowPane.z*rim*(.29+.22*glowPane.y+.38*band);
   totalEmissiveRadiance+=vec3(.75,.48,.25)*lightStrength;`)
 }
 M.pane.customProgramCacheKey=()=>'staffSheer'
 // Mullions are solid at human height. Above, the glass gets per-flat drapery and a recessed room.
 M.window.onBeforeCompile=s=>{
  s.uniforms.hpNight=night
  s.vertexShader='varying vec3 hpView; varying vec2 hpUv; varying float hpSeed;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   hpUv=uv; vec3 dir=cameraPosition-instanceMatrix[3].xyz;
   hpView=dir*mat3(normalize(instanceMatrix[0].xyz),vec3(0,1,0),normalize(instanceMatrix[2].xyz));
   hpSeed=fract(sin(dot(floor(10.*instanceMatrix[3].xyz),vec3(1.345,7.385,3.216)))*673.12);`)
  s.fragmentShader='uniform float hpNight; varying vec3 hpView; varying vec2 hpUv; varying float hpSeed;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 q=hpUv; float h=hpSeed;
   vec2 inset=q-.036*hpView.xy/max(.5,abs(hpView.z));
   float edge=smoothstep(.0,.12,min(q.x,1.-q.x))*smoothstep(.0,.16,min(q.y,1.-q.y));
   vec2 bars=abs(fract(q*vec2(3.,1.))-.5);
   float aa=min(.22,fwidth(q.x)*2.);
   float frame=smoothstep(.474-aa,.487+aa,bars.x)+smoothstep(.484,.496,bars.y);
   float curtains=1.-smoothstep(.03,.08,min(inset.x,inset.y*2.)-h*.45);
   vec3 curtain=vec3(.51,.46,.38)*(.66+.28*cos(59.*inset.x));
   diffuseColor.rgb=mix(diffuseColor.rgb,curtain,curtains*.45);
   diffuseColor.rgb*=mix(.41,1.1,edge)*mix(1.,.16,min(frame,1.));
   float on=smoothstep(.54,.57,h)*hpNight;
   vec3 warmth=mix(vec3(1.,.56,.23),vec3(1.,.88,.67),fract(12.*h));
   totalEmissiveRadiance=warmth*(.13+.55*fract(4.3*h))*on*edge*(1.-.54*curtains)*(1.-min(frame,1.));`)
 }
 M.window.customProgramCacheKey=()=>'staffGlass3'
 const blob=new T.PlaneGeometry(1,1).rotateX(-PI/2),rounded=new RoundedBoxGeometry(1,1,1,1,.135)
 const N=64,pixels=new Uint8Array(4*N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  let n=4*(i+N*j),r=Math.hypot((i+.5)/32-1,(j+.5)/32-1)
  pixels[n]=pixels[n+1]=pixels[n+2]=255;pixels[n+3]=Math.round(255*Math.pow(Math.max(0,1-r*r),2.51))
 }
 let mask=new T.DataTexture(pixels,N,N,T.RGBAFormat);mask.magFilter=T.LinearFilter;mask.minFilter=T.LinearFilter;mask.needsUpdate=true
 M.contact=new T.MeshBasicMaterial({map:mask,transparent:true,opacity:.48,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 const disc=new T.LatheGeometry([[.0,-.5],[.471,-.5],[.488,-.469],[.497,-.372],[.5,-.261],[.5,.261],[.497,.372],[.488,.469],[.471,.5],[.0,.5]].map(p=>new T.Vector2(...p)),48)
 const tip=new T.CylinderGeometry(.076,.5,1,7),railBar=new T.CylinderGeometry(.5,.5,1,10).rotateZ(Math.PI/2)
 const sheet=new T.PlaneGeometry(1,1),solids=new T.BoxGeometry(),pole=new T.CylinderGeometry(.5,.5,1,14),orb=new T.SphereGeometry(.5,8,6)
 let seed=12671;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const matrix=new T.Matrix4(),rot=new T.Quaternion(),pos=new T.Vector3(),scale=new T.Vector3()
 const atlas=typeof document==='undefined'?null:document.createElement('canvas'),mark=[]
 if(atlas){atlas.width=2048;atlas.height=2048}
 const ctx=atlas?.getContext('2d'),colorMap=new Map()
 function frame(x,z,a=-Q,zone='苑'){
  const c=Math.cos(a),s=Math.sin(a),XZ=(u,v)=>[x+u*c+v*s,z+v*c-u*s],P=(u,v,h)=>[x+u*c+v*s,h+ground,z+v*c-u*s],
  inv=([X,Z])=>[(X-x)*c-(Z-z)*s,(X-x)*s+(Z-z)*c]
  const sub=(u,v,b=0,k=zone)=>frame(...XZ(u,v),a+b,k)
  function shape(geo,u,v,h,w,d,l,color,m='wall',solid=false,b=0){
   if(m==='window'||m==='bal'){
    geo=sheet
    if(m==='window')v+=d/2
    d=1
   }
   const k=zone+'|'+m+'|'+geo.id
   if(!batches.has(k))batches.set(k,{geo,m,zone,st:[]})
   const centre=P(u,v,h),yaw=a+b
   batches.get(k).st.push([centre,yaw,w,d,l,color])
   if(solid)colliders.push(geo===pole||geo===disc?{center:centre,cylinder:[l,w/2]}:{center:centre,size:[w,l,d],yaw})
  }
  const box=(...q)=>shape(solids,...q),cyl=(u,v,y,d,h,col,m='wall',hit=false)=>shape(pole,u,v,y,d,d,h,col,m,hit)
  const disk=(u,v,y,d,h,col,m='trim',hit=false)=>shape(disc,u,v,y,d,d,h,col,m,hit)
  const point=(u,v,y,d,h,col)=>shape(tip,u,v,y,d,d,h,col,'trim')
  const oval=(...q)=>shape(orb,...q),soft=(...q)=>shape(rounded,...q)
  const shadow=(u,v,y,w,d,al=0x241d19)=>shape(blob,u,v,y+.007,w,d,1,al,'contact')
  function edges(r,fn,loop=true){
   for(let i=0;i<r.length-(loop?0:1);i++){
    const [u,v]=r[i],[U,V]=r[(i+1)%r.length]
    const len=Math.hypot(U-u,V-v)
    if(len>.001)fn(sub((u+U)/2,(v+V)/2,-Math.atan2(V-v,U-u)),len,i)
   }
  }
  function slab(poly,y,d,color,m='wall',solid=true,holes=[]){
   const path=ring=>ring.map(([u,v])=>new T.Vector2(u,-v)),outline=new T.Shape(path(poly))
   for(const r of holes)outline.holes.push(new T.Path(path(r)))
   const geo=new T.ExtrudeGeometry(outline,{bevelEnabled:false,depth:d,steps:1})
   geo.rotateX(-Math.PI/2);geo.rotateY(a);geo.translate(x,ground+y-d,z)
   const C=new T.Color(color),arr=new Float32Array(geo.attributes.position.count*3)
   for(let n=0;n<arr.length;n+=3)C.toArray(arr,n)
   geo.setAttribute('color',new T.BufferAttribute(arr,3))
   const key=zone+'|'+m
   if(!geometry.has(key))geometry.set(key,[])
   geometry.get(key).push(geo)
   if(solid)colliders.push({mesh:new T.Mesh(geo,M[m])})
  }
  function tag(u,v,y,w,h,txt,bg='#264845',fg='#fff7df',b=0,subtxt=''){
   if(!ctx)return
   const idx=mark.length,i=idx%4*512,j=Math.floor(idx/4)*128
   ctx.fillStyle=bg;ctx.fillRect(i,j,512,128);ctx.textBaseline='middle';ctx.textAlign='center'
   ctx.fillStyle=fg;ctx.font='600 '+(subtxt?64:77)+'px "Noto Sans CJK SC","PingFang SC",sans-serif'
   ctx.fillText(txt,i+256,j+(subtxt?43:64),478)
   if(subtxt){ctx.font='500 28px sans-serif';ctx.fillText(subtxt,i+256,j+97,458)}
   let geo=new T.PlaneGeometry(w,h);geo.rotateY(a+b);geo.translate(...P(u,v,y))
   const uv=geo.attributes.uv
   for(let j0=0;j0<4;j0++)uv.setXY(j0,(i+4+uv.getX(j0)*504)/2048,1-(j+124-uv.getY(j0)*120)/2048)
   mark.push(geo)
  }
  function light(u,v,y,intensity=13,radius=7,live=true,color=0xffebd8){
   let [x,Y,z]=P(u,v,y);lights.push({x,y:Y,z,intensity,radius,c:color,live})
  }
  function tree(u,v,h,typ=1,w=1,y=.1,hit=true){extraTrees.push([...XZ(u,v),typ,h,w,ground+y,hit])}
  function seat(u,v,h,b=0,label='坐下'){
   let [x,y,z]=P(u,v,h);seating.push({x,y,z,a:(PI-a-b),label})
  }
  function spot(name,eye,aim,desc,kind='建筑',extras={}){
   spawns.push({name,pos:P(...eye),target:P(...aim),kind,desc,...extras})
  }
  function act(u,v,h,label,action,reach){interact.push({pos:P(u,v,h),label,action,reach})}
  function hinge(u,v,h,label,w=1.37,height=2.56,b=0){
   const F=sub(u,v,b),pivot=new T.Group()
   pivot.rotation.y=a+b;pivot.position.set(...F.P(-w/2,0,h));group.add(pivot)
   const panel=new T.Mesh(solids,M.pane)
   panel.scale.set(w-.025,height-.02,.044);panel.position.set(w/2,height*.5,0);pivot.add(panel)
   const geo=[]
   for(let [U,Y,V,W,L,D]of [[.03,height/2,0,.058,height,.077],[w-.03,height*.5,0,.058,height,.077],[w/2,.085,0,w,.17,.073],[w/2,height-.038,0,w,.076,.073],[w-.172,1.08,.079,.034,.62,.115],[w/2,1.39,0,w,.051,.062]])geo.push(new T.BoxGeometry(W,L,D).translate(U,Y,V))
   let edge=new T.Mesh(mergeGeometries(geo),sm({color:0x465756,roughness:.31,metalness:.45}));pivot.add(edge)
   doors.push({pivot,size:[w,height,.084],offset:[w*.5,height*.5,0],angle:-1.77,label})
  }
  function glass(u,v,y,w,h,b=0,bar=1.42,sill=.035){
   if(w<.06)return
   let g=sub(u,v,b),n=Math.max(1,Math.round(w/bar))
   g.box(0,0,y+(h+sill)/2,w,.057,h-sill,0x91bdc6,'pane',true)
   for(let i=0;i<=n;i++)g.box(w*(i/n-.5),0,y+h/2,.063,.103,h,ink,'trim')
   for(let [t,th]of [[sill*.5,sill],[h-.06,.12],[Math.min(h*.79,2.61),.052]])
    g.box(0,0,y+t,w,.103,th,steel,'trim')
  }
  function shapeRail(g,w,y,h,clr){
   g.handrail(0,0,y+h,w+.036,.076,.069,clr,'trim')
   g.box(0,0,y+h-.039,w+.012,.055,.015,0xb2ada1,'metal')
   g.box(-w*.5,0,y+.035,.107,.088,.052,0xc3c4bb,'metal')
   g.box(0,0,y+.036,w+.011,.123,.077,0xe1ddd1,'roof')
  }
  const handrail=(...args)=>shape(railBar,...args)
  function rail(A,B,y,height=1.16,clr=steel,step=.17,fill=false){
   edges([A,B],(g,w)=>{
    const school=zone==='幼儿园'
    if(school){
     shapeRail(g,w,y,height,clr)
    }else g.box(0,0,y+height,w+.014,.072,.064,clr,'trim')
    g.box(0,0,y+.115,w+.008,.048,.047,clr,'trim')
    if(fill)g.box(0,0,y+height*.5,w,.025,height-.112,0xb7d5de,'pane')
    colliders.push({center:g.P(0,0,y+height*.5),size:[w,height,.067],yaw:g.a})
    const n=Math.max(1,Math.ceil(w/step));for(let i=0;i<n;i++){
     const ext=school&&i!==0?.119:0
     g.box(w*(i/n-.5),0,y+(height+ext)*.5,i===0?.041:.026,.028,height-ext,clr,'trim')
    }
   },false)
  }
  // A flight rises in local +V. Only the sloped carrier is collidable.
  function flight(u,v,y,w,run,rise,n,b=0,lead=0){
   const g=sub(u,v,b),angle=Math.atan2(rise,run),L=Math.hypot(run,rise)
   for(let i=lead;i<n;i++){
    const t=(i+.5)/n
    g.box(0,run*t,y+rise*(i+1)/n-.115,w,run/n+.007,.23,cream,'wall')
    g.box(0,run*i/n+.042,y+rise*(i+1)/n+.003,w-.064,.048,.01,0x999990,'trim')
   }
   const q=new T.Quaternion().setFromEuler(new T.Euler(-angle,g.a,0,'YXZ'))
   function slope(x,y0,h,d,W,color,solid){
    const mesh=new T.Mesh(new T.BoxGeometry(W,h,d),M.roof)
    mesh.quaternion.copy(q);mesh.position.set(...g.P(x,run/2+(x===0?0:run*lead/(2*n)),y0+(x===0?0:rise*lead/(2*n))));mesh.updateMatrixWorld()
    if(solid)colliders.push({mesh})
    const geo=mesh.geometry.toNonIndexed().applyMatrix4(mesh.matrixWorld),arr=new Float32Array(geo.attributes.position.count*3)
    const C=new T.Color(color);for(let i=0;i<arr.length;i+=3)C.toArray(arr,i)
    geo.setAttribute('color',new T.BufferAttribute(arr,3));const key=zone+'|roof'
    if(!geometry.has(key))geometry.set(key,[]); geometry.get(key).push(geo)
   }
   slope(0,y+rise*.5-.12,.256,L+.026,w,lead?0xb5a998:0xd9d8ce,true)
   for(let i of [-1,1]){
    slope(i*(w*.5-.047),y+rise*.5+1,.074,L*(1-lead/n),.074,0x575c57,true)
    for(let j=lead;j<=n;j+=2)g.box(i*(w*.5-.047),j*run/n,y+j*rise/n+.5,.045,.045,1,ink,'trim',true)
   }
  }
  function lift(u,v,width,depth,levels,label,b=0,floorNames){
   let [x,z]=XZ(u,v);lifts.push({x,z,yaw:a+b,width,depth,levels:levels.map(y=>ground+y),label,floorNames})
   return rect(u,v,width,depth)
  }
  function toy(u,v,h,name,color,size){
   const mesh=playMesh(texture,size,color,toys.length)
   mesh.receiveShadow=true
   const pos=P(u,v,h);mesh.position.set(...pos);mesh.castShadow=true;group.add(mesh)
   const shade=new T.Mesh(blob,M.contact.clone())
   shade.material.color.setHex(0x302a25)
   shade.scale.setScalar(size?size*2.111:.569);shade.position.set(pos[0],pos[1]-.12,pos[2]);group.add(shade)
   toys.push({name,hint:'已拿起皮球，按 E 抛出，G 放下。',shadow:shade,label:'拿起'+name,mesh,pos,radius:size?size*.87:.154,mass:.29,yaw:size?(.305+[-.207,-.062,.211,.076][toys.length]):.231,bounce:size?.15:.68,size:size?[size,size,size]:undefined})
  }
  return {P,inv,a,XZ,sub,box,cyl,handrail,disk,point,oval,shadow,soft,edges,slab,tag,light,tree,seat,spot,act,hinge,glass,rail,flight,lift,toy}
 }
 function finish(){
  if(mark.length){
   let tex=new T.CanvasTexture(atlas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
   group.add(new T.Mesh(mergeGeometries(mark),sm({map:tex,emissiveMap:tex,emissive:0x675a47})))
  }
  function attach(mesh,m,zone){
   mesh.name='教职工住区 · '+zone+' / '+m;mesh.receiveShadow=true
   mesh.castShadow=['wall','roof','stone','shade','wood'].includes(m)
   group.add(mesh)
  }
  for(let {geo,m,zone,st}of batches.values()){
   let mesh=new T.InstancedMesh(geo,M[m],st.length)
   st.forEach(([centre,yaw,w,d,l,col],i)=>{
    matrix.compose(pos.fromArray(centre),rot.setFromAxisAngle(axis,yaw),scale.set(w,l,d))
    mesh.setMatrixAt(i,matrix);if(!colorMap.has(col))colorMap.set(col,new T.Color(col))
    mesh.setColorAt(i,colorMap.get(col))
   })
   mesh.computeBoundingSphere();attach(mesh,m,zone)
   let cutoff=zone.includes('近景')?85:m==='contact'?95:m==='metal'&&zone==='塔楼'?171:
    (zone==='幼儿园'&&m==='trim')?216:zone==='门厅'||zone==='庭院'?255:0
   if(cutoff)centres.push([mesh,(mesh.boundingSphere.radius+cutoff)**2])
  }
  for(let [key,src]of geometry){
   let [zone,m]=key.split('|'),mat=M[m].clone()
   mat.vertexColors=true;mat.onBeforeCompile=M[m].onBeforeCompile;mat.customProgramCacheKey=M[m].customProgramCacheKey
   const mesh=new T.Mesh(mergeGeometries(src),mat);attach(mesh,m,zone)
  }
  function update(dt,t,cam,ng=0){
   night.value=ng;M.lite.emissiveIntensity=.35+ng*2.25
   for(let [o,limit] of centres)o.visible=cam.position.distanceToSquared(o.boundingSphere.center)<limit
   for(let o of doors)o.pivot.visible=cam.position.distanceToSquared(o.pivot.position)<180*180
   for(let fn of tasks)fn(dt,t,cam,ng)
  }
  return {group,doors,colliders,lights,extraTrees,interact,seating,spawns,lifts,toys,update}
 }
 return {finish,frame,features,ground,H,rand,M,group,colliders,tasks}
}
