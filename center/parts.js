// Building systems shared by the colonnade, dining rooms and public reading spaces.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PI,TAU,rad,distance,at,shift,yaw,p3,mix,clamp,edgeLoop,positive} from './kit.js';
export const AL=0xc6cbcb,CH=0x536266,WARM=0xa65d42,STONE=0xdfddd6,WOOD=0xe8caaa;
export function doorPair(k,a,b,y,label,h=2.67,angle=PI*.515) {
 const L=distance(a,b),w=(L-.065)/2;
 const base=new T.Group();base.name=label;
 base.position.set(a[0],y+.017,a[1]);base.rotation.y=yaw(a,b);
 k.getZone().add(base);
 const entrance=label==='一丹图书馆正门'||label==='一丹图书馆平台门';
 const mat=k.mm.steel.clone();mat.color.setHex(entrance?0x758185:0xb3bfbc);
 const glass=entrance?(k.mm.gatePane??=k.mm.glass.clone()):k.mm.glass.clone();
 glass.color.setHex(entrance?0x84969a:0xb8d9d9);
 if(entrance)Object.assign(glass,{opacity:.239,roughness:.113,metalness:.53,envMapIntensity:.81});
 for(const sign of [1,-1]){
  const pivot=new T.Group();pivot.position.x=sign===1?.02:L-.02;base.add(pivot);
  const blocks=[];
  function trim(x,y,z,width,height,d){
   blocks.push(new T.BoxGeometry(width,height,d).translate(sign*x,y,z));
  }
  trim(.032,h/2,0,.064,h,.078);trim(w-.032,h/2,0,.064,h,.078);
  trim(w/2,h-.052,0,w,.104,.078);trim(w/2,.075,0,w,.15,.078);
  trim(w/2,1.02,0,w,.048,.064);
  for(const side of [-1,1]){
   blocks.push(new T.CylinderGeometry(.017,.017,.83,10).translate(sign*(w-.16),1.19,side*.109));
   for(const H of [.87,1.50])trim(w-.16,H,side*.075,.033,.042,.073);
  }
  if(entrance){
   trim(.079,h-.163,0,.032,.11,.129);
   trim(.112,h-.138,0,.135,.043,.097);
   trim(.113,.123,0,.129,.114,.093);
   for(let dz of [-1,1])for(let H of [.87,1.50]){
    const c=new T.CylinderGeometry(.024,.024,.011,14);
    c.rotateX(Math.PI*.5);c.translate(sign*(w-.16),H,dz*.046);blocks.push(c)
   }
   const dots=[];
   for(let i=0;i<17;i++)dots.push(new T.CircleGeometry(.011,13).translate(sign*(.098+i*(w-.196)/16),1.316,0));
   const mark=new T.Mesh(mergeGeometries(dots),new T.MeshBasicMaterial({color:0xdce8e4,side:T.DoubleSide}));
   dots.forEach(g=>g.dispose());pivot.add(mark);
  }
  const frame=new T.Mesh(mergeGeometries(blocks),mat);blocks.forEach(g=>g.dispose());
  const pane=new T.Mesh(entrance?new T.PlaneGeometry(w-.12,h-.247):new T.BoxGeometry(w-.12,h-.247,.012),glass);
  pane.position.set(sign*w*.5,h*.5+.023,0);pane.renderOrder=1;frame.receiveShadow=true;
  pivot.add(frame,pane);
  k.doors.push({pivot,angle:angle*sign,size:[w,h,.11],offset:[sign*w/2,h/2,0],label});
 }
}
export function rail(k,a,b,base,opts={}){
 const {height=1.12,glass=false,collide=true,dy=0,dense=true,color=AL}=opts;
 const L=distance(a,b);if(L<.095)return;
 const n=Math.max(1,Math.ceil(L/1.55));
 if(Math.abs(dy)<.001){
  k.wall(a,b,base+height-.06,.06,.06,color,'alum');
  k.wall(a,b,base+.075,.046,.05,color,'alum');
  if(collide)k.barrier(a,b,base,height,.104);
 }else{
  k.rod(p3(a,base+height-.026),p3(b,base+height-.026+dy),.036,color);
  k.rod(p3(a,base+.11),p3(b,base+.11+dy),.02,color);
  if(collide)for(let i=0;i<n;i++)k.barrier(at(a,b,i/n),at(a,b,(i+1)/n),base+dy*(i+.5)/n-Math.abs(dy/n)*.5,height+Math.abs(dy/n),.09);
 }
 for(let i=0;i<=n;i++)k.box(at(a,b,i/n),base+dy*i/n+height/2,.052,height,.054,color,'alum',yaw(a,b));
 if(glass){
  k.panel(a,b,base+.1,base+.1+dy,base+height-.07,base+height+dy-.07,0xc4e7eb,'glass');
 }else if(dense){
  const n2=n*Math.ceil(L/(.164*n));
  for(let i=1;i<n2;i++)if(i%(n2/n))k.box(at(a,b,i/n2),base+dy*i/n2+height/2+.05,.022,height-.1,.026,color,'alum',yaw(a,b));
 }
}
export function steps(k,start,end,width,base,rise,opts={}){
 const {count=Math.round(rise/.16),edge=true,stone=0xcac8c3,side=0xe8e8e5,stairsMat='stone',landing=[],glass=false,handrails=true,depth=.26}=opts;
 const L=distance(start,end),rot=yaw(start,end),unit=rise/count,run=L/(count+landing.length*2.1);
 let progress=0;
 for(let i=0;i<count;i++){
  const t=run*(landing.includes(i+1)?3.1:1),z=progress/L,z2=(progress+t)/L,height=base+unit*(i+1);
  k.box(at(start,end,(z+z2)*.5),height-unit*.5-depth*.5,t+.006,unit+depth,width,stone,stairsMat,rot);
  k.box(at(start,end,z+.025/L),height-.012,.053,.024,width-.02,0x908f8a,'alum',rot);
  if(width>=5&&i%4===0)k.box(at(start,end,(z+z2)*.5),height+.002,t,.005,.012,0x88847f,'alum',rot);
  progress+=t;
 }
 // A continuous walkable proxy avoids catching the capsule on the individual risers.
 const al=at(start,end,0,-width/2),ar=at(start,end,0,width/2),bl=at(start,end,1,-width/2),br=at(start,end,1,width/2);
 const y0=base+.018,y1=base+rise+.018;
 const pts=[p3(al,y0),p3(ar,y0),p3(br,y1),p3(bl,y1)];
 k.hit.collision(pts,[0,1,2,0,2,3]);k.hit.collision(pts.map(([x,y,z])=>[x,y-depth-.04,z]),[2,1,0,3,2,0]);
 if(edge)for(const s of [-1,1]){
  let u=at(start,end,0,s*(width/2-.043)),v=at(start,end,1,s*(width/2-.043));
  let q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),new T.Vector3(v[0]-u[0],rise,v[1]-u[1]).normalize());
  // Side stringers follow the slope, with legs supporting the landings.
  const axes=new T.Matrix4().makeRotationY(rot).multiply(new T.Matrix4().makeRotationZ(Math.atan2(rise,L)));
  q.setFromRotationMatrix(axes);
  k.box(at(u,v,.5),base+rise/2-.08,Math.hypot(L,rise),depth+.52,.132,side,'solid',q);
  if(handrails)rail(k,u,v,base+.12,{dy:rise,glass});
 }
}
export function column(k,p,base,top,r=.33){
 const h=top-base;
 k.cyl(p,base+h/2,r,h,0xf1f1e8,'alum',true,true);
 k.cyl(p,base+.09,r+.035,.18,0xb6b7b0,'alum');
 k.cyl(p,top-.074,r+.046,.148,0xd8d9d3,'alum');
 k.shadow(p,base,4*r+1.4,4*r+1.4);
}
// Window wall with transom grid, aluminium mullions and occasional terracotta spandrels.
export function curtain(k,a,b,floor,height,opts={}){
 const {ratio=0,pitch=1.63,face=1,glaze='glass',sill=.15,framing=0x425055,wallColor=WARM,doors=null,solid=true,shadows=true,overhead=false,split=2.72,vertical=false}=opts;
 const L=distance(a,b);if(L<.03)return;
 if(doors){
  const {t=.5,width=2.5,label='玻璃门',fixed=false,doorH=2.64,reverse=false}=doors;
  const du=width/(2*L),u=at(a,b,t-du),v=at(a,b,t+du);
  curtain(k,a,u,floor,height,{...opts,doors:null});curtain(k,v,b,floor,height,{...opts,doors:null});
  const h=height-doorH;
  if(h>.01){
   k.wall(u,v,floor+doorH,.125,.165,framing,'alum');
   k.panel(u,v,floor+doorH+.12,floor+doorH+.12,floor+height,floor+height,0x99bbc0,glaze);
   k.wall(u,v,floor+height-.135,.135,.17,framing,'alum');
   k.box(at(u,v,.5),floor+doorH+h/2,.06,h,.066,framing,'alum',yaw(u,v));
   k.barrier(u,v,floor+doorH,h,.1);
  }
  if(!fixed)doorPair(k,u,v,floor,label,doorH-.048,(reverse?-1:1)*PI*.51);
  if(doors.sign){
   const A=at(u,v,-.16,.174*face),B=at(u,v,1.16,.174*face);
   k.wall(u,v,floor+doorH+.15,.55,.078,0x302e28,'alum',false,false,.115*face);
   k.sign(face>0?A:B,face>0?B:A,floor+doorH+.425,.38,doors.sign,'#fff6df','#3b3f3b');
  }
  return;
 }
 if(solid)k.barrier(a,b,floor,height,.148);
 const n=Math.max(1,Math.round(L/pitch)),yaw0=yaw(a,b),dy=Math.min(height-.14,split);
 for(let i=0;i<n;i++) {
  const p=at(a,b,i/n),q=at(a,b,(i+1)/n),open=n<3||ratio===0||((i*7+3)%11)/11>=ratio;
  if(open){
   k.panel(p,q,floor+sill,floor+sill,floor+height-.085,floor+height-.085,k.blend(0x92b3b9,.15),glaze);
   if(vertical&&i%5===2)for(let j=0;j<4;j++){
    k.box(at(p,q,(j+.5)/4,.16*face),floor+height/2,.055,height,.076,0x994f39,'clay',yaw0,shadows);
   }
  }else{
   const c=k.blend(wallColor,.1);
   k.wall(p,q,floor,height,.155,c,'clay',shadows);
   for(let j=1;j<7;j++)k.wall(p,q,floor+height*j/7,.014,.159,0x713f2c,'clay');
  }
  k.box(p,floor+height/2,.075,height,.14,framing,'alum',yaw0);
 }
 k.box(b,floor+height/2,.078,height,.142,framing,'alum',yaw0);
 if(height>dy+.16)k.wall(a,b,floor+dy,.072,.145,framing,'alum');
 if(sill>0)k.wall(a,b,floor,sill,.17,0xa8a49c,'solid');
 k.wall(a,b,floor+height-.103,.105,.15,framing,'alum');
 if(overhead)k.wall(a,b,floor+height-.14,.13,.27,0xe2dfd2,'solid');
}
export function recLight(k,p,y,w,d,turn=0) {
 k.box(p,y-.008,w+.08,.055,d+.075,0x565c5e,'alum',turn);
 k.box(p,y-.042,w,.025,d,0xfbf2ca,'lamp',turn);
}
export function partition(k,a,b,y,h=3.28,color=0xe4dbca,d=.13){
 k.wall(a,b,y,h,d,color,'read',false,true);
 k.wall(a,b,y,.095,d+.025,0x7b746a,'alum');
}
export function furnitureBase(k,p,y,w,d,turn=0,h=.72) {
 k.solidBox(p,y+h/2,w,h,d,turn);k.shadow(p,y,w+.87,d+.87,turn);
}
