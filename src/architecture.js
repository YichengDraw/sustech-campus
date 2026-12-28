import {timber} from './finish.js';
import {D,T,H,V,PI,TAU,col,clamp,point,lerp,rng,edges,dst,landmarkGroup,addBox,lightDot,addSeat,spawn,standard,signal as U} from './base.js';
import {Batch,Soup,pivotDoor,sign,paintTexture,place,block,CN} from './geom.js';
import {local,handrail} from './streets.js';
export function line(A,B){
 let [x,z]=A,dx=B[0]-x,dz=B[1]-z,q=Math.hypot(dx,dz);
 return {x:(x+B[0])*.5,z:(z+B[1])*.5,a:Math.atan2(-dz,dx),L:q,
  at(u,v=0){return [x+(dx*u-dz*v)/q,z+(dz*u+dx*v)/q]},
  pos(t,v=0){return [x+dx*t-dz*v/q,z+dz*t+dx*v/q]}
 }
}
export function unitMaterials(){
 if(D.mats.bentGlass)return;
 timber();
 standard('bentGlass',0x669494,.124,.35,{transparent:true,opacity:.24,side:T.DoubleSide,envMapIntensity:1.02,depthWrite:false,forceSinglePass:true});
 standard('tintedGlass',0x406264,.121,.58,{transparent:true,opacity:.43,side:T.DoubleSide,envMapIntensity:2.23,depthWrite:false,forceSinglePass:true});
 standard('indoorFloor',0xffffff,.46,.045,{map:D.tex.tiles,normalMap:D.tex.tilesN,normalScale:new T.Vector2(.09,.09),vertexColors:true,side:T.DoubleSide});
 standard('inStone',0xffffff,.64,.072,{map:D.tex.stone,normalMap:D.tex.stoneN,normalScale:new T.Vector2(.22,.22),vertexColors:true,side:T.DoubleSide});
 standard('outdoorFloor',0xffffff,.75,.01,{map:D.tex.tiles,normalMap:D.tex.tilesN,normalScale:new T.Vector2(.31,.31),vertexColors:true,side:T.DoubleSide});
 D.mats.indoorFloor.color.setRGB(1.67,2.,2.42);
 D.mats.inStone.color.setRGB(3.13,3.34,3.29);
 D.mats.outdoorFloor.color.setRGB(1.66,2.08,2.41);
 standard('warmWood',0xf5dac3,.54,.026,{map:D.tex.wood,side:T.DoubleSide});
 D.mats.warmWood.color.setRGB(3.39,6.86,10.74);
 standard('whiteWall',0xf2efe6,.75,.005,{side:T.DoubleSide,vertexColors:true});
 standard('grout',0xffffff,.7,.045,{map:D.tex.concrete,side:T.DoubleSide,vertexColors:true});
 standard('colouredMetal',0xffffff,.47,.46,{side:T.DoubleSide,vertexColors:true});
 standard('smoked',0x263e42,.21,.46,{envMapIntensity:1.75});
 standard('luminaire',0xffedcb,.55,.11,{emissive:0xfff0dc,emissiveIntensity:.93});
 standard('printed',0xc4cec5,.82,.03);
 standard('chalkboard',0x2b4b40,.87,0);
 standard('lightUp',0xf4f7f3,.31,.06,{emissive:0xd5eeff,emissiveIntensity:.37});
 standard('planter',0x889265,.96,.0,{map:D.tex.grass,side:T.DoubleSide,vertexColors:true});
 standard('chairFabric',0xffffff,.93,.012,{map:D.tex.plaster});
 standard('alloy',0xc7d0d4,.37,.73);
 standard('charcoal',0x36403e,.69,.21);
 standard('satin',0xffffff,.42,.14);
}
function colorStyle(k){
 return k==='indoorFloor'?col(0xe3ded6).multiplyScalar(1.81):k==='outdoorFloor'?col(0xccc5bd).multiplyScalar(2.11):k==='inStone'?col(0xd5d3cd).multiplyScalar(1.76):0xffffff
}
export function kit(name,ground,center,opts={}){
 unitMaterials();
 const all=new T.Group(),parts={},faces={},materials={},b=new Batch(name+' · 主体'),inside=new Batch(name+' · 室内'),trim=new Batch(name+' · 细部');
 const doors=new T.Group(),r=rng(opts.seed||736);all.name=name;doors.name=name+' · 活动门';all.add(doors);
 let bottom=ground;
 const proxy=new Soup(),customMeshes=[];
 const spot=(label,pos,y,aim,ty,extra={})=>spawn(name+' · '+label,pos[0],ground+y+1.65,pos[1],aim[0],ground+ty,aim[1],'室内',{district:name,...extra});
 const pos=([x,z],h=0)=>[x,ground+h,z],tint=(q,t=1)=>col(q).multiplyScalar(t);
 function layer(k,how='base'){
  let key=k+'/'+how,base=how==='base'?b:how==='in'?inside:trim;
  return (faces[key]??={s:new Soup(),k,base}).s
 }
 function box(k,A,w,l,h0,h1,c=0xffffff,a=0,solid=true,bat=b,cast=true){
  if(h1<=h0||w<=0||l<=0)return;
  bat.box(k,...pos(A,(h0+h1)*.5),w,h1-h0,l,a,c,solid,cast)
 }
 function wall(A,B,h0,h1,k='white',c=0xf2efe9,d=.18,solid=true,bat=b,cast=true){
  let m=line(A,B);if(m.L<.006||h1<h0+.002)return;
  box(k,[m.x,m.z],m.L+.018,d,h0,h1,c,m.a,solid,bat,cast)
 }
 function shaft(A,B,h0,h1,opts={}){
  let {L,a,at}=line(A,B),h=h1-h0,label=opts.label||'玻璃门',door=opts.door||0,gap=door?.995*(opts.w||2.14):0;
  let mid=opts.center??L*.5,u0=clamp(mid-gap*.5,.15,L-.15),u1=clamp(mid+gap*.5,.15,L-.15);
  let mat=opts.material||'bentGlass',frame=opts.frame||'darkMetal',w=opts.beam||.05,c=opts.c||0xffffff;
  function section(q0,q1,base,top,count){
   if(q1-q0<.08||top<base+.06)return;
   let n=count||Math.max(1,Math.round((q1-q0)/(opts.pitch||1.42)));
   wall(at(q0),at(q1),base,top,mat,0xffffff,.045,opts.block!==false,b,false);
   for(let j=0;j<=n;j++)box(frame,at(lerp(q0,q1,j/n)),w,w*1.95,base,top,c,a,false,b,false);
   for(let f of [base+.054,top-.045,...(opts.bars||[]).filter(k=>k>base+.2&&k<top-.2)])wall(at(q0),at(q1),f-w*.5,f+w*.5,frame,c,w*1.76,false,b,false)
  }
  if(gap>0&&L>gap+.16){
   let head=Math.min(h0+(opts.doorH||2.56),h1-.15);
   section(0,u0,h0,h1);section(u1,L,h0,h1);
   section(u0,u1,head,h1,2);
   let d=(u1-u0)*.5;
   if(!opts.open){
    let q1=pivotDoor(doors,...pos(at(u0),h0),a,d,head-h0,1,label),q2=pivotDoor(doors,...pos(at(u1),h0),a,d,head-h0,-1,label);
    q1.mate=q2;q2.mate=q1
   }
   if(opts.tag)panel(opts.tag,opts.en||'',at(mid,.084),head+.265,Math.min(gap*1.16,3.1),.41,a,{color:'#ffffff',bg:'#253938',ratio:5.1,weight:520});
  }else section(0,L,h0,h1);
 }
 function doorway(A,B,y,t,o={}){
   let {L,a,at}=line(A,B);let w=o.w||1.04,m=o.center??L*.5,lo=m-w*.5,hi=m+w*.5,h=o.height||2.32,frame=o.frame||'tint';
   const side=(p,q,low)=>wall(p,q,low,t,o.k||'white',o.c||0xdadcd2,o.d||.165,true);
   side(A,at(lo),y);side(at(hi),B,y);side(at(lo),at(hi),y+h);
   for(let p of [lo,hi])box(frame,at(p),.072,.214,y,y+h+.087,o.edge||0x4a4d49,a,false,inside);
   wall(at(lo),at(hi),y+h,y+h+.071,frame,o.edge||0x4a4d49,.218,false,inside);
   if(o.mobile!==false){
    const leaf=o.paired?w/2:w;
    const door=pivotDoor(doors,...pos(at(lo),y),a,leaf,h,1,o.label||'房门',o.wood!==false);
    if(o.paired){
     const second=pivotDoor(doors,...pos(at(hi),y),a,leaf,h,-1,o.label||'房门',o.wood!==false);
     door.mate=second;second.mate=door
    }
   }
   else wall(at(lo),at(hi),y,y+h,'warmWood',o.leaf||0x9a7759,.097,true,inside);
   if(o.label&&o.tag!==false)panel(o.label,o.en||'',at(m,.12),y+h+.255,Math.min(w*1.48,2.3),.316,a,{color:'#f5f6ed',bg:'#33574d',ratio:4.6,pixels:512});
 }
 function rail(A,B,y,h=1.11,metal=0x454b4c,opts={}){
  let {a,L,at}=line(A,B),end=opts.to??y;if(L<.053)return;
  let n=Math.max(1,Math.ceil(L/(opts.pitch||.138)));
  let zmat=opts.mat||'tint',group=opts.far?b:trim;
  for(let i=0;i<=n;i++){
    let w=i%9===0||i===n?.041:.023,f=i/n,g=lerp(y,end,f);
    box(zmat,at(L*f),w,w*1.17,g,g+h,metal,a,false,group,false);
  }
  for(let [v,s] of [[.101,.033],[h,.065]])b.beam(zmat,pos(A,y+v),pos(B,end+v),s,s*1.16,metal,false);
  if(opts.solid!==false){
   let steps=Math.max(1,Math.ceil(Math.abs(end-y)/.35));
   for(let j=0;j<steps;j++){
    let point=at((j+.5)*L/steps);
    addBox(...pos(point,lerp(y,end,(j+.5)/steps)+h*.5),L/steps+.015,h+.035+Math.abs(end-y)/steps,.066,a)
   }
  }
 }
 function floor(rings,y,k='indoorFloor',options={}){
  let {depth=.275,finish=colorStyle(k),rim=0xd4d1c7,cast=true,insideOnly=false,solid=true,uv=3.35}=options;
  let how=insideOnly?'in':'base',f=layer(k,how);
  f.slab(rings,ground+y,finish,uv);
  if(depth>.004){
   let trim=layer('whiteWall',how);trim.slab(rings,ground+y-depth,options.ceiling??0xdad8ce);
   for(let ring of rings)trim.wall(ring,ground+y-depth,ground+y,rim,3.1);
  }
  if(solid){proxy.slab(rings,ground+y);if(depth>.05){proxy.slab(rings,ground+y-depth);for(let a of rings)proxy.wall(a,ground+y-depth,ground+y)}}
  return f
 }
 function slash(A,B,y,to,w,opts={}){
   let {a,L,at}=line(A,B);
   const q=[at(0,-w/2),at(0,w/2),at(L,w/2),at(L,-w/2)];
   const corners=q.map((p,i)=>pos(p,i<2?y:to));
   proxy.quad(...corners,0xffffff);
   if(opts.visual!==false){
    layer(opts.k||'outdoorFloor').quad(...corners,opts.c||col(0xe0ded4).multiplyScalar(1.91),w/3.38,L/3.38);
    let d=opts.depth??.21;
    b.beam('cement',pos(A,y-d*.545),pos(B,to-d*.545),d,w-.012,0xf8f7f5);
   }
   if(opts.rails!==false)for(let i of [-1,1])rail(at(0,i*(w*.5-.038)),at(L,i*(w*.5-.038)),y,opts.h||1.12,opts.edge||0x404644,{to,pitch:opts.pitch});
   if(opts.light)for(let i of [-1,1])b.beam('lamp',pos(at(0,i*w*.5),y+.94),pos(at(L,i*w*.5),to+.94),.027,.03)
 }
 function steps(A,B,base,top,width,options={}){
   let {L,a,at}=line(A,B),n=options.n||Math.ceil(Math.abs(base-top)/.166),interval=(top-base)/n,tread=L/n,mat=options.mat||'tint';
   slash(A,B,base,top,width,{rails:options.rails,edge:options.edge,visual:false});
   let stair=layer(options.k||'inStone');
   for(let i=0;i<n;i++){
    let low=base+interval*i,high=low+interval,Y=Math.max(low,high),m=i*tread;
    let x0=at(m,-width/2),x1=at(m,width/2),x2=at(m+tread,width/2),x3=at(m+tread,-width/2);
    stair.quad(pos(x0,Y),pos(x1,Y),pos(x2,Y),pos(x3,Y),options.c||col(0xd7d8ca).multiplyScalar(1.62),width/2,tread/2,.4,i*.1);
    box(mat,at(m+tread*.5),tread+.004,width,Y-Math.abs(interval)-.098,Y-.004,options.riser||0xb9bdb9,a,false,b);
    let center=at(m+(interval>0?.029:tread-.029));
    box('tint',center,.03,width-.09,Y,Y+.006,0x817b6c,a,false,trim,false)
   }
   b.beam('cement',pos(A,base-.22),pos(B,top-.22),.22,width-.031)
 }
 function panel(text,en,at,h,w,d,a,opts={}){
   let {mount='trim',...o}=opts,mat=sign(text,en,{ratio:w/d,...o});
   const m=mount==='far'?b:trim;
   m.label(mat,...pos(at,h),w,d,a)
 }
 function planter(at,y,w,d,a=0,style='shrub',opts={}){
  const l=local(a,...at,ground+y),h=opts.h??.41,k=opts.k||'tint';
  box(k,at,w,d,y-.03,y+h,opts.c||0xa29a8a,a,true,b);
  box('dark',at,w-.072,d-.072,y+h,y+h+.032,0x997b4c,a,false,trim);
  let length=Math.floor(w*d*(style==='bamboo'?1.48:.98));
  for(let i=0;i<length;i++){
    let u=(r()-.5)*(w-.13),v=(r()-.5)*(d-.13),root=h;
    if(style==='bamboo'){
     let H=(1.44+2.2*r())*(opts.scale||1),dx=(r()-.5)*.41,dz=(r()-.5)*.35;
     let p=l(u,v,root),q=l(u+dx,v+dz,root+H);
     trim.rod('tint',p,q,.017+r()*.011,0x808856,5,.43,false);
     for(let j=0;j<8;j++){
      let t=.46+r()*.55,k=r()*TAU;
      let x=u+dx*t,z=v+dz*t,y=root+H*t;
      let tip=l(x+.328*Math.cos(k),z+.32*Math.sin(k),y+.21);
      trim.rod('tint',l(x,z,y),tip,.008,0x65773a,4,.51,false);
      for(let e=0;e<3;e++){
       let phi=k+.76*(e-1),cc=col(0x79933f).multiplyScalar(.66+r()*.72);
       trim.oval('tint',tip[0]+.11*Math.cos(phi),tip[1]+.055*r(),tip[2]+.1*Math.sin(phi),.177,.016,.032,[.038,-phi,-.37+r()*.72],cc,4,false)
      }
     }
    }else{
     let height=.36+r()*.33;
     let [x,y,z]=l(u,v,root-.018);
     (D.extraTrees??=[]).push([x,z,5,height,1.78,y,false]);
     let pos=V(x,y,z);
     for(let j=0;j<9;j++){
      let a=j*2.399+r(),dx=Math.cos(a)*.24,dz=Math.sin(a)*.24;
      let c=col(0x527029).multiplyScalar(.55+.7*r());
      trim.oval('tint',x+dx,y+.135+height*r()*.297,z+dz,.11,.092,.071,[r(),a,r()],c,4,false)
     }
    }
  }
 }
 function finish(){
  for(let t of Object.values(faces)){
   let m=t.s.toMesh(t.k,!['bentGlass','tintedGlass','planter'].includes(t.k),true);
   t.base.group.add(m)
  }
  if(proxy.i.length>0)D.colliders.push({mesh:new T.Mesh(proxy.toGeo()),group:name+'楼板'});
  let base=b.flush(),units=inside.flush(),details=trim.flush();
  all.add(base,units,details);
  landmarkGroup(units,...center,opts.insideRange||143);landmarkGroup(details,...center,opts.detailRange||126);landmarkGroup(doors,...center,opts.detailRange||146);
  return {group:all,core:base,units,details,doorNodes:doors}
 }
 return {all,b,inside,trim,doors,proxy,r,ground,layer,box,wall,shaft,doorway,floor,slash,steps,rail,pos,spot,panel,planter,finish}
}

