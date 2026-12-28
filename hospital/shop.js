import {PI,yaw,shift,edge,frame,rect} from './plan.js';
import {D} from '../src/base.js';

// Mesh instances for repeating elements, indexed skins for the continuous slabs and fabric.
export function shop({THREE:T,H},out){
 const yAxis=new T.Vector3(0,1,0),v=new T.Vector3(),m=new T.Matrix4(),q=new T.Quaternion(),s=new T.Vector3(),rgb=new T.Color();
 let seed=20260630;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 function texture(c){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=6;return t}
 // A few temporarily illuminated bays, visible only through the outer glass.
 function workBays(){
  let c=canvas(512,192),g=c.getContext('2d');
  g.fillStyle='#111916';g.fillRect(0,0,512,192);
  for(let i=0;i<4;i++){
   let x=i*128,grad=g.createLinearGradient(x,0,x+17,192);
   for(let [v,col] of [[0,'#a89875'],[.21,'#eed7a5'],[.61,'#ae9476'],[.68,'#77624e'],[1,'#372e28']])grad.addColorStop(v,col);
   g.fillStyle=grad;g.fillRect(x+3,2,125,188);
   if(i%2===0){g.fillStyle='#574b36';g.fillRect(x+66,112,28,80);g.fillRect(x+9,151,74,41)}
   if(i!==2){g.fillStyle='#fffde4';g.fillRect(x+12,25,95,6)}
   if(i===1){g.fillStyle='#4e493c';g.fillRect(x,2,29,188)}
   g.fillStyle='#342d29';g.fillRect(x,7,128,3);
  }
  return texture(c)
 }
 function farGlass(){
  let c=canvas(640,144),g=c.getContext('2d');
  let grad=g.createLinearGradient(0,0,0,144);
  for(let [v,col] of [[0,'#223940'],[.2,'#7698a5'],[.63,'#738c98'],[1,'#43515a']])grad.addColorStop(v,col);
  g.fillStyle=grad;g.fillRect(0,0,640,144);
  for(let i=0;i<8;i++){
   g.fillStyle=i%3===0?'#a8c3c955':'#ddd1ae19';g.fillRect(i*80,0,79,144);
   g.fillStyle='#364048';g.fillRect(i*80,0,4,144);
   g.fillStyle='#cad7d4';g.fillRect(i*80+4,0,2,144)
  }
  g.fillStyle='#384545';g.fillRect(0,18,640,3);g.fillRect(0,135,640,9);
  return texture(c)
 }
 function fabric(){
  let c=canvas(256,256),ctx=c.getContext('2d');ctx.fillStyle='#ccceca';ctx.fillRect(0,0,256,256);
  let grad=ctx.createLinearGradient(0,0,256,0);
  for(let i=0;i<=64;i++){let j=Math.floor(177+random()*71);grad.addColorStop(i/64,'rgb('+j+','+j+','+j+')')}
  ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
  for(let i=0;i<256;i+=4){ctx.fillStyle='rgba(37,50,45,.12)';ctx.fillRect(i,0,1,256);ctx.fillRect(0,i,256,1)}
  for(let i=0;i<4;i++){
   ctx.fillStyle='rgba(0,10,5,.35)';ctx.fillRect(0,64*i,256,1.6);
   ctx.fillStyle='rgba(235,255,249,.34)';ctx.fillRect(0,64*i+1.6,256,1)
  }
  ctx.strokeStyle='#747a78';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(256,256);ctx.moveTo(256,0);ctx.lineTo(0,256);ctx.stroke();
  return texture(c)
 }
 let sheet=canvas(2048,2048),ctx=sheet.getContext('2d'),swatches=new Map(),row=0,col=0;
 const front=T.FrontSide,both=T.DoubleSide,mat=(name,c,rough,metal,extra={})=>new T.MeshStandardMaterial({name:'附属医院 · '+name,color:c,roughness:rough,metalness:metal,...extra});
 ctx.scale(.625,.625);const canvasMap=texture(sheet);
 // Narrow ambient contact gradients for floors, coves, jambs and suspended lights.
 const shadow=canvas(32,96),painter=shadow.getContext('2d');
 for(let i=0;i<96;i++){
   painter.fillStyle='rgba(36,30,24,'+(.493*Math.exp(-i*.071)+.145*(1-i/96)**2)+')';
   painter.fillRect(0,i,32,1)
 }
 const fade=texture(shadow);fade.wrapS=fade.wrapT=T.ClampToEdgeWrapping;
 const laminate=canvas(512,512),glaze=laminate.getContext('2d');
 let seed1=74371;
 const noise=()=>((seed1=Math.imul(seed1,1664525)+1013904223>>>0)/4294967296);
 glaze.fillStyle='#f9f9f7';glaze.fillRect(0,0,512,512);
 for(let k=0;k<42462;k++){
   let c=Math.round(158+96*noise());
   glaze.fillStyle='rgba('+c+','+c+','+c+','+(.075+.181*noise())+')';
   glaze.fillRect(noise()*512,noise()*512,.66+noise()*2.1,.66+noise()*.88)
 }
 const palette={
  stone:mat('石英纤维板及饰面',0xffffff,.478,.045,{map:texture(laminate),side:both,vertexColors:true}),
  seam:new T.MeshBasicMaterial({name:'医院 · 贴面接缝阴影',map:fade,transparent:true,opacity:.953,side:both,depthWrite:false,forceSinglePass:true,polygonOffset:true,polygonOffsetUnits:-1,polygonOffsetFactor:-1}),
  occupied:new T.MeshBasicMaterial({name:'施工楼层 · 夜班',map:workBays(),side:T.BackSide,depthWrite:false,transparent:true,opacity:0,blending:T.AdditiveBlending}),
  spill:new T.MeshBasicMaterial({name:'临时照明 · 漫反射',map:D.mats.contact.map,color:0xffdca6,depthWrite:false,transparent:true,opacity:0,blending:T.AdditiveBlending}),
  util:mat('混凝土与钢构',0xffffff,.74,.075,{vertexColors:true}),
  skin:mat('折边铝板',0xffffff,.5,.22,{vertexColors:true,side:both}),
  concrete:mat('浇筑面',0xffffff,.85,.01,{map:D.tex.concrete,vertexColors:true,side:both,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.33,.33)}),
  floors:mat('地坪',0xffffff,.69,.02,{map:D.tex.plaster,vertexColors:true,side:both,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.19,.19)}),
  light:mat('施工灯带',0xffecc7,.38,.13,{emissive:0xffdda0,emissiveIntensity:1}),
  farGlass:mat('远处窗带',0xffffff,.26,.25,{map:farGlass(),side:both,envMapIntensity:.78}),
  glass:mat('灰蓝中空玻璃',0xa5c9dd,.16,.55,{transparent:true,opacity:.53,depthWrite:false,side:both,forceSinglePass:true,envMapIntensity:1.5,vertexColors:true}),
  mesh:mat('脚手架围护',0xffffff,.89,.01,{map:fabric(),vertexColors:true,side:both,transparent:true,opacity:.83,forceSinglePass:true,depthWrite:false}),
  sign:mat('工地标识',0xffffff,.61,.05,{map:canvasMap,side:front,emissiveMap:canvasMap,emissive:0x373837}),
  pulse:new T.MeshBasicMaterial({name:'塔吊障碍灯',color:0xff3a13,toneMapped:false}),
  ao:D.mats.contact
 };
 palette.concrete.color.setRGB(1.93,2.43,3.29);palette.floors.color.setRGB(1.36,1.47,1.68);
 const cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(1,1,1,10),cone=new T.CylinderGeometry(.31,1,1,10),oval=new T.SphereGeometry(1,10,6),patch=new T.PlaneGeometry(1,1).rotateX(-PI/2);
 for(let geo of [cube,cylinder,oval,cone]){
  let p=geo.attributes.position,cols=[];
  for(let i=0;i<p.count;i++){
   let t=p.getY(i)>.05?1:geo===cube?.69:.81;
   cols.push(t,t,t)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 }
 function region(b,label,limit=0,center=b.origin,height=34){
  let group=new T.Group();group.name='医院 · '+label;group.position.set(b.origin[0],b.ground,b.origin[1]);group.rotation.y=yaw;out.group.add(group);
  const batches=new Map(),surfaces=new Map(),C=out.colliders;
  let zone={b,T,spill,loose:out.loose,lifts:out.lifts,toys:out.toys,group,random,world,blocks,box,column,pipe,blob,triangles,quad,panel,skin,slab,note,ao,sign,light,spawn,seat,sense,door,finish,solid,frameBox,furniture,step,glass:palette.glass,custom:palette};
  function world(x,y,z){let [u,v]=b.world(x,z);return [u,b.ground+y,v]}
  function solid(x,y,z,w,h,d,a=0){C.push({center:world(x,y,z),size:[w,h,d],yaw:yaw+a})}
  function blocks(geo,k,x,y,z,w,h,d,a,c=0xffffff,shadow=false){
   let key=geo.id+'|'+k+'|'+shadow,u=batches.get(key);
   if(!u)batches.set(key,u={geo,k,shadow,mats:[],colors:[]});
   m.compose(v.set(x,y,z),typeof a==='number'?q.setFromAxisAngle(yAxis,a):a,s.set(w,h,d)).toArray(u.mats,u.mats.length);
   rgb.set(c).toArray(u.colors,u.colors.length)
  }
  function box(x,y,z,w,h,d,a,c,hit=false,k='util',shadow=false){
   if(w<=0||h<=0||d<=0)return;
   blocks(cube,k,x,y,z,w,h,d,a,c,shadow);if(hit)solid(x,y,z,w,h,d,a);
  }
  function frameBox(f){return (u,y,t,...args)=>{let [x,z]=f.p(u,t);box(x,y,z,args[0],args[1],args[2],f.a,...args.slice(3))}}
  function column(x,y,z,r,h,c,hit=false,k='util',taper=false){
   blocks(taper?cone:cylinder,k,x,y,z,r,h,r,0,c);if(hit)C.push({center:world(x,y,z),cylinder:[h,r]})
  }
  function blob(x,y,z,w,h,d,c,k='util'){blocks(oval,k,x,y,z,w,h,d,0,c)}
  function pipe(a,g,r,c,k='util',round=false){
   v.set(g[0]-a[0],g[1]-a[1],g[2]-a[2]);let h=v.length();q.setFromUnitVectors(yAxis,v.normalize());
   blocks(round?cylinder:cube,k,(a[0]+g[0])/2,(a[1]+g[1])/2,(a[2]+g[2])/2,r,h,r,q,c)
  }
  function spill(x,y,z,w,d,a=0){blocks(patch,'spill',x,y+.025,z,w,1,d,a)}
  function ao(x,y,z,w,d,a=0){blocks(patch,'ao',x,y+.013,z,w,1,d,a)}
  function triangles(k,p,uv,idx,c,shadow=false){
   let key=k+'|'+shadow,u=surfaces.get(key);
   if(!u)surfaces.set(key,u={k,shadow,pos:[],uv:[],idx:[],cols:[]});
   const i=u.pos.length/3;for(let a of p)u.pos.push(...a);u.uv.push(...uv);
   for(let j of idx)u.idx.push(i+j);
   rgb.set(c);for(let a of p)u.cols.push(rgb.r,rgb.g,rgb.b)
  }
  function quad(k,a,g,t,d,c,uv=[0,0,1,0,1,1,0,1],shadow=false){triangles(k,[a,g,t,d],uv,[0,1,2,0,2,3],c,shadow)}
  function panel(k,f,y,h,len,color,at=0,v=0,ratio=1,shadow=false){
   let [x,z]=f.p(at-len*.5,v),[u,r]=f.p(at+len*.5,v);
   quad(k,[x,y,z],[u,y,r],[u,y+h,r],[x,y+h,z],color,[0,0,len/ratio,0,len/ratio,h/ratio,0,h/ratio],shadow)
  }
  function skin(r,y,h,c,k='skin',shadow=false){
   for(const f of edge(r))panel(k,f,y,h,f.len+.004,c,0,0,3.4,shadow)
  }
  function collision(vertices,idx){
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices.flatMap(([x,y,z])=>world(x,y,z)),3));g.setIndex(idx);C.push({mesh:new T.Mesh(g)})
  }
  function slab(r,holes,y,depth,c,k='concrete',hit=true){
   const rings=[r,...holes].map(q=>q.map(([x,z])=>new T.Vector2(x,z))),faces=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),a=[r,...holes].flat();
   const uv=a.flatMap(([x,z])=>[x/3.8,-z/3.8]),pts=a.map(([x,z])=>[x,y,z]),idx=faces.flatMap(([i,j,k])=>[i,k,j]);
   triangles(k,pts,uv,idx,c,true);
   if(depth){
    let inv=faces.flat(),lo=a.map(([x,z])=>[x,y-depth,z]);
    triangles('concrete',lo,uv,inv,0xc4c1b9);
    for(const t of [r,...holes])skin(t,y-depth,depth,0xb4afa4,'concrete');
    if(hit)collision([...pts,...lo],idx.concat(inv.map(i=>i+pts.length)))
   }else if(hit)collision(pts,idx)
  }
  function step(f,u,z1,z2,width,y1,y2){
   let pts=[[u-width/2,z1,y1],[u+width/2,z1,y1],[u+width/2,z2,y2],[u-width/2,z2,y2]].map(([a,d,y])=>{let [x,z]=f.p(a,d);return [x,y,z]});
   collision(pts,z2<z1?[0,1,2,0,2,3]:[0,2,1,0,3,2])
  }
  function note(label,sub,bg,fg,w,h){
   const key=[label,sub,bg,fg,Math.round(w/h*2)].join('|');let old=swatches.get(key);if(old)return old;
   let H=116,W=Math.min(1024,Math.max(110,Math.round(w/h*H)));
   if(col+W+10>3276.8){col=0;row+=126}
   if(row+H+10>3276.8)throw new Error('Hospital signs exceed sheet');
   const x=col+5,y=row+5;
   ctx.fillStyle=bg;ctx.fillRect(x-5,y-5,W+10,H+10);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.font='bold '+(sub?62:79)+'px "Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';ctx.fillText(label,x+W/2,y+(sub?42:57),W*.91);
   if(sub){ctx.font='500 26px Arial,"Noto Sans CJK SC",sans-serif';ctx.fillText(sub,x+W/2,y+91,W*.9)}
   let u=x/3276.8,v=1-(y+H)/3276.8,l=(x+W)/3276.8,t=1-y/3276.8;
   let uv=[u,v,l,v,l,t,u,t];swatches.set(key,uv);col+=W+10;return uv
  }
  function sign(x,y,z,a,w,h,label,sub='',bg='#16454e',fg='#fff8ea'){
   let [u,v]=shift(x,z,a,-w*.5,0),[p,t]=shift(x,z,a,w*.5,0);
   quad('sign',[u,y-h/2,v],[p,y-h/2,t],[p,y+h/2,t],[u,y+h/2,v],0xffffff,note(label,sub,bg,fg,w,h))
  }
  function light(x,y,z,intensity=33,radius=8,c=0xffdfa5,live=false){
   let [X,Y,Z]=world(x,y,z),o={x:X,y:Y,z:Z,intensity,radius,c,live};out.lights.push(o);return o
  }
  function spawn(name,x,y,z,tx,ty,tz){out.spawns.push({name:'附属医院 · '+name,pos:world(x,y+1.65,z),target:world(tx,ty,tz)})}
  function seat(x,y,z,a,label){let [X,Y,Z]=world(x,y,z);out.seating.push({x:X,y:Y,z:Z,a:PI-yaw-a,label})}
  function sense(x,y,z,label,action,reach=2.65){out.interact.push({pos:world(x,y,z),label,action,reach})}
  function furniture(x,y,z,w,h,d,c,matte=.56){
   let a=new T.Mesh(cube,new T.MeshStandardMaterial({color:c,roughness:matte,metalness:.16}));a.position.set(x,y,z);a.scale.set(w,h,d);return a
  }
  function door(f,y,w,h,label,color=0x35717a,sgn=1){
   let pivot=new T.Group(),[x,z]=f.p(-w/2,0);group.add(pivot);pivot.position.set(x,y,z);pivot.rotation.y=f.a;
   // The cut-out is a real opening with a single smoked pane. Hinge and
   // handle hardware are instanced in leaf coordinates and move as one body.
   let parts=[];
   const piece=(x,Y,z,W,H,D,c)=>parts.push([x,Y,z,W,H,D,c]);
   const center=w*.5,opening=.515*w,frame=(w-opening)*.5;
   for(const sign of [-1,1]){
    piece(center+sign*(opening+frame)*.5,h*.5,0,frame-.009,h-.019,.09,color);
    piece(center+sign*(opening-.02)*.5,1.621,0,.046,.586,.109,0x839893);
    piece(center,1.621+sign*.275,0,opening,.047,.109,0x839893);
    piece(center+sign*(opening-.075)*.5,1.621,0,.013,.507,.104,0x313836);
    piece(center,1.621+sign*.248,0,opening-.061,.011,.104,0x313836);
    piece(w-.167,1.072,sign*.05,.079,.225,.031,0x87948e);
    piece(w-.167,1.084,sign*.093,.048,.043,.094,0xbdc3bf);
    piece(w-.235,1.087,sign*.139,.191,.035,.041,0xd7deda);
    piece(w-.169,1.015,sign*.069,.019,.041,.009,0x394542);
    piece(center,.18,sign*.052,w-.067,.281,.011,0xb7b7ae);
   }
   for(let h1 of [.246,1.011,h-.206])piece(.017,h1,-.045,.032,.135,.046,0x9da4a2);
   piece(center,.678,0,opening+.005,1.339,.09,color);
   piece(center,(h+1.913)*.5,0,opening+.005,h-1.921,.09,color);
   piece(.227,h-.096,-.076,.355,.093,.088,0x6e796f);
   const skin=new T.InstancedMesh(cube,palette.util,parts.length);
   for(const [i,[x,y,z,W,H,D,c]] of parts.entries()){
    skin.setMatrixAt(i,new T.Matrix4().makeScale(W,H,D).setPosition(x,y,z));
    skin.setColorAt(i,new T.Color(c))
   }
   skin.castShadow=skin.receiveShadow=true;pivot.add(skin);
   const pane=new T.Mesh(cube,palette.glass);
   pane.scale.set(opening-.066,.513,.021);pane.position.set(center,1.621,0);pivot.add(pane);
   out.doors.push({pivot,offset:[w*.5,h*.5,0],size:[w,h,.092],angle:-sgn*PI*.506,label})
  }
  function install(o,k,cast){
   o.castShadow=cast;o.receiveShadow=!['ao','light','sign','pulse'].includes(k);
   group.add(o);o.name=group.name+' / '+k;
  }
  function finish(){
   for(let {geo,k,shadow,mats,colors} of batches.values()){
    let a=new T.InstancedMesh(geo,palette[k],mats.length/16);
    a.instanceMatrix.array.set(mats);
    if(!['ao','light','pulse','spill'].includes(k))a.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3);
    install(a,k,shadow);
   }
   for(let {k,shadow,pos,uv,idx,cols} of surfaces.values()){
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setIndex(idx);g.computeVertexNormals();
    install(new T.Mesh(g,palette[k]),k,shadow)
   }
   batches.clear();surfaces.clear();
   if(limit>0)out.lod.push([group,center,limit,false,height]);
  }
  return zone
 }
 return {region,palette,random}
}
