// Ground-floor dining room. Distinctive bent-wood arms, square pedestal
// feet and the continuous white blade ceiling follow the 2022 GAO photo.
import * as T from 'three';
import {PI,TAU,shift,yaw,seedRand,contains} from './kit.js';
import {datum,lower,diningOpening} from './plan.js';
import {frame,texture} from '../gym/frame.js';
import {restaurant} from './southWalk.js';
import {column} from './parts.js';
const B=datum;
const steel=0xa2a4a5;
// One indexed geometry for the four tapered feet, bowed crest, arm returns
// and saddle. A continuous section keeps the side arms joined to the back.
function bentwood(){
 const pos=[],uv=[],ind=[];
 function patch(n,m,fn,flip=false){
  const o=pos.length/3;
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [x,y,z,u,v]=fn(i/n,j/m);
   pos.push(x,y,z);uv.push(u,v);
   if(!i||!j)continue;
   const c=o+j*(n+1)+i,d=c-1,b=c-n-1,a=b-1;
   if(flip)ind.push(a,d,b,b,d,c);else ind.push(a,b,d,b,c,d);
  }
 }
 // Legs have a shallow toe-out. There is just enough taper to produce a
 // moving vertical highlight under the longitudinal ceiling lamps.
 for(const s of [-1,1])for(const t of [-1,1]){
  patch(6,2,(u,v)=>{
   const a=TAU*u,x=s*(.202-(t>0?.031:.016)*v),z=t*(.193-(t>0?.043:.041)*v)+.011;
   const y=v*(t>0?.766:.608);
   return [x+Math.sin(a)*(.014+.003*v),y,z+Math.cos(a)*(.013+.005*v),.071*u,.928*v];
  });
 }
 // Seat contour. Front edge curves down towards the apron.
 patch(13,4,(u,v)=>{
  const a=TAU*u,s=Math.sin(a),t=Math.cos(a);
  const r=Math.sin(v*PI),x=Math.sign(s)*Math.abs(s)**.647*(.199+.016*r),
    z=Math.sign(t)*Math.abs(t)**.635*(.194+.021*r)-.012;
  return [x,.378+.066*v-.007*(1-t)*.5,z,.47*u,.2*v];
 });
 for(const s of [-1,1])patch(13,2,(u,v)=>{
  const a=TAU*u,X=Math.sin(a),Z=Math.cos(a);
  const x=.199*v*Math.sign(X)*Math.abs(X)**.647,z=.194*v*Math.sign(Z)*Math.abs(Z)**.635;
  return [x,(s>0?.429+.015*v*v:.378)-.007*(1-Z)*v*.5,z-.012,.511+x*.77,.5-z*.77];
 },s>0);
 // Bowed back splat inside the arms, thin at the two ends.
 for(const side of [-1,1]){
  patch(13,4,(u,v)=>{
   const a=(u-.5)*1.689,sa=Math.sin(a),c=Math.cos(a),R=.226+side*.009;
   const bottom=.528+.058*sa*sa;
   const top=.752-.065*sa*sa;
   return [sa*R,bottom+(top-bottom)*v,c*R-.004,.739*u,.371*v];
  },side>0);
 }
 for(const end of [0,1])patch(13,2,(u,v)=>{
  const a=(u-.5)*1.689,sa=Math.sin(a),c=Math.cos(a),R=.217+.018*v;
  return [sa*R,end?.752-.065*sa*sa:.528+.058*sa*sa,c*R-.004,.561*u,.061*v];
 },end===0);
 // One upper arm left-to-right, with an oval section and a gently arched
 // back. The lower web is deliberately open through the middle.
 for(const i of [0,1]){
  patch(i?10:16,6,(u,v)=>{
   const a=(u-.5)*(i?2.368:4.365),ang=(1-v)*TAU;
   const s=Math.sin(a),c=Math.cos(a),R=i?.012:.021;
   const hx=.229*s+.016*Math.cos(ang)*s;
   const hz=.237*c-.004+.024*Math.cos(ang)*c;
   const hy=i?.702+.021*c+.036*Math.cos(a*2):.666+.129*c+.034*c*c;
   return [hx,hy+R*Math.sin(ang),hz,.151*v,.791*u];
  });
 }
 return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ind);
}
function marker(){
 return texture(128,128,(c,w,h)=>{
  c.fillStyle='#bb5430';c.beginPath();c.arc(64,64,62,0,TAU);c.fill();
  c.lineWidth=2.7;c.strokeStyle='#f6eedf';c.beginPath();c.arc(64,64,57,0,TAU);c.stroke();
  c.fillStyle='#fff8ee';c.textAlign='center';
  c.font='600 20px "Noto Sans CJK SC",sans-serif';
  c.fillText('餐具回收',64,55);c.fillText('谢谢配合',64,85);
 });
}
function finish(k){
 k.geos.teakChair=bentwood();k.geos.teakChair.computeVertexNormals();
 const surface=k.mm.merbau=k.mm.veneer.clone();
 Object.assign(surface,{roughness:.313,metalness:.062,envMapIntensity:.856,side:T.DoubleSide});
 k.mm.woodBend=surface.clone();
 k.mm.woodBend.roughness=.393;
 k.mm.busTub=new T.MeshStandardMaterial({map:marker(),roughness:.46,metalness:.041,alphaTest:.49});
}
function brownChair(k,p,a,tint){
 const base=B;
 k.primitive('teakChair',p,base,1,1,1,tint,'woodBend',a);
 k.shadow(p,base,.838,.879,a);
 k.solidBox(shift(p,a,0,.031),base+.312,.409,.614,.398,a);
 k.seat(p,base,-a,'在中心餐厅就座',.456*.943);
 k.seating.at(-1).posture={floorY:k.ground+base,kneeY:k.ground+base+.648,deskY:k.ground+base+.75,deskEdge:.306};
}
export function diningSet(k,p,a){
 if(!k.geos.teakChair)finish(k);
 const {p:q,ctr}=frame(k,p,a),y=B+.75;
 ctr(0,y-.024,0,1.394,.048,.753,0x67301e,'merbau');
 ctr(0,y-.055,0,1.264,.027,.591,0x2d2825,'rubber');
 for(const d of [-.343,.343]){
  ctr(d,B+.358,0,.086,.679,.086,steel,'steel');
  ctr(d,B+.691,0,.327,.038,.312,0x393933,'steel');
  ctr(d,B+.011,0,.409,.022,.409,0x474342,'mirror');
  k.shadow(q(d,0),B,.77,.739,a);
 }
 k.solidBox(p,B+.375,1.394,.75,.753,a);
 k.shadow(p,B,2.221,1.61,a);
 if(!k.rawBake)k.primitive('blur',p,y+.0014,.106,1,.106,0xffffff,'busTub',a);
 const tones=[0x7e3923,0x6c3220,0x72351f,0x6e2f1f,0x803822];
 for(const s of [-1,1])for(const d of [-.3485,.3485]){
  const rot=a+(s===1?0:PI),color=tones[Math.floor(k.rand()*tones.length)];
  brownChair(k,q(d,s*.6825),rot,color);
  k.rand(); // Match the old accessory probability draw for this chair.
 }
 // Keep the same decorative rhythm, reserving each seat for the user's
 // actual meal tray. Napkins fit between the trays of facing visitors.
 const print=k.rand()<.253;
 if(print){
  for(let j=0;j<15;j++)k.rand();
  ctr(.127,y+.001,-.003,.101,.002,.049,0xefdfc8,'read');
  for(let j=-2;j<=2;j++)ctr(.127,y+.0024,j*.005-.003,.076,.001,.002,0xb3402d,'read');
 }
 if(k.rand()<.26){
  ctr(-.069,y+.052,.011,.122,.104,.065,0xcca177,'wood');
  ctr(-.073,y+.121,.014,.087,.044,.009,0xfffde8,'read');
 }
}

import {art,wrap} from './foodArt.js';
// The tile joints are circularly wrapped at 2.40 m, four units per side.
function porcelain(){
 return texture(512,512,(c,w,h)=>{
  const data=c.createImageData(w,h),rnd=seedRand(381),luma=Array.from({length:16},()=>2*(rnd()-.5));
  for(let i=0;i<w*h;i++){
   const x=i%w,y=Math.floor(i/w),id=(x>>7)+4*(y>>7),f=Math.min(Math.min(x%128,127-x%128),Math.min(y%128,127-y%128));
   const grout=f===0?51:f===1?-3:0;
   const grain=(rnd()-.5)*5.84+.853*Math.sin(x*.157+Math.sin(y*.03124)*12+x*y*.0041)+.597*Math.sin(x*.037+y*.117);
   const tint=luma[id]+grain-grout;
   data.data.set([231+tint,222+tint,205+tint,255],4*i);
  }
  c.putImageData(data,0,0);
 },true,8);
}
// Split the blade ceiling along the two glazed bays. A line clip gives an
// exact return all along the fan and at the stair opening, even on a slope.
function ceiling(k){
 const y=3.519,cutX=-223.04,cutZ=41.951,cutBay=-200.208;
 const floor=restaurant.slice(),hole=diningOpening;
 const above=([x,z])=>x>cutX&&(z>cutZ||x>cutBay);
 const crosses=[[[cutX,15],[cutX,77]],[[cutBay,15],[cutBay,77]],[[-270,cutZ],[-155,cutZ]]];
 k.slab(floor,y+.201,.064,0xbdbab3,'solid',[hole],{cast:false,collision:false,under:0x777977,side:'read'});
 for(const [i,P0,a]of [[1,lower.south[4],yaw(lower.south[4],lower.south[5])],[0,[-258,23.5],0]]){
  const F=frame(k,P0,a),{ctr,p,uv}=F;
  const edges=crosses.map(([a,b])=>[uv(a),uv(b)]);
  for(const ring of [floor,hole])ring.forEach((pt,j)=>edges.push([uv(pt),uv(ring[(j+1)%ring.length])]));
  function valid(pt){return contains(floor,pt)&&!contains(hole,pt)&&+above(pt)===i}
  function spans(v){
   let xs=[];
   for(const [[x,z],[X,Z]]of edges)if((z>v)!==(Z>v))xs.push(x+(v-z)*(X-x)/(Z-z));
   xs.sort((a,b)=>a-b);
   const out=[];
   for(let j=0;j<xs.length-1;j++){
    const x=xs[j],X=xs[j+1];
    if(X-x>.001&&valid(p((x+X)*.5,v))){
     if(out.length&&Math.abs(out.at(-1)[1]-x)<.001)out.at(-1)[1]=X;
     else out.push([x,X]);
    }
   }
   return out;
  }
  for(let j=0;j<(i?194:395);j++){
   const v=(j+.72)*.1054;
   const dark=i&&v>4.60&&v<6.28;
   for(const [u,U]of spans(v)){
    const len=U-u-.129;
    if(len>.08)ctr((u+U)/2,y,v,len,.101,.056,dark?0x545350:0xeeeae4,'read');
   }
  }
  // Vents have a pair of vanes and a deep black return. Glow panels are
  // intentionally in one registered grid, shared with the table highlights.
  const rows=i?[1.15,3.65,5.464,7.2,9.7,12.2,14.7,17.2,19.7]:Array.from({length:16},(_,a)=>1.6+a*2.58);
  for(const v of rows){
   const vent=i&&v===5.464;
   for(const [u,U]of spans(v))for(let j=Math.ceil((u+.734)/2.46);j*2.46<U-.656;j++){
    const t=j*2.46;
    if(!valid(p(t-.61,v-.23))||!valid(p(t+.61,v+.23)))continue;
    if(vent||(!i&&j%5===1)){
     ctr(t,y-.057,v,.662,.055,.566,0xcccdca,'alum');
     ctr(t,y-.088,v,.599,.014,.493,0x25272a,'rubber');
     for(let side=-1;side<=1;side+=2){
      ctr(t,y-.091,v+side*.229,.571,.019,.019,0x909293,'alum');
      ctr(t+side*.286,y-.091,v,.019,.019,.453,0x909293,'alum');
     }
     for(let m=-4;m<=4;m++)ctr(t+m*.061,y-.105,v,.021,.026,.453,0x888983,'alum');
     continue;
    }
    const L=i?1.05:1.17;
    ctr(t,y-.052,v,L,.034,.279,0x797c7e,'alum');
    ctr(t,y-.077,v,L-.029,.019,.251,0xe7e7e0,'read');
    ctr(t,y-.091,v,L-.052,.019,.228,0xf8f7ed,'lamp');
   }
  }
 }
 // A continuous trim bridges the change of slat direction.
 for(const [a,b]of [[[-223.04,41.956],[-223.04,64.01]],[[-223,41.96],[-200.182,41.96]],[[-200.208,40.918],[-200.208,41.93]]])
  k.wall(a,b,y-.071,.136,.11,0xb6b7b0,'alum');
}
export function foodHall(k,columns){
 k.zone='mealShell';
 art(k);
 k.mm.mealTile=new T.MeshStandardMaterial({map:porcelain(),roughness:.396,metalness:.057,envMapIntensity:.774,side:T.DoubleSide});
 k.slab(restaurant,B+.0039,0,0xeae1d4,'mealTile',[],{uv:1/2.4,cast:false,collision:false});
 ceiling(k);
 for(const [i,p]of columns.entries()){
  column(k,p,B,3.565,.341);
  wrap(k,p,B+2.174,i);
  for(const y of [.054,1.778,2.57])k.cyl(p,B+y,.355,.016,0xc3a484,'alum');
  k.cyl(p,3.433,.403,.139,0xecece6,'read',false,false,'disc');
 }
 k.updaters.push((dt,t,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const {x,y,z}=camera.position;
  const flat=Math.max(0,Math.abs(x+215)-42)**2+Math.max(0,Math.abs(z-45)-21)**2;
  const height=y-k.ground;
  if(k.zones.mealShell)k.zones.mealShell.visible=flat<93**2&&height<27;
  if(k.zones.mealRows)k.zones.mealRows.visible=flat<53**2&&height<13.6;
  if(k.zones.mealBooths)k.zones.mealBooths.visible=flat<45**2&&height<11.7;
 });
}

// The long glazed area has two square tables pushed together on each side
// of the central aisle. The gaps face real doors and the structural columns.
const bankRows=[
 [2.622,[6,21]],[4.023,[6]],[6.794,[3,4,7,8,19,20]],
 [8.195,[4,13,19,20]],[9.596,[4]]
];
export function bank(k,a,angle){
 for(const [v,omit]of bankRows){
  for(let i=1;i<=(v>9?6:21);i++){
   if(omit.includes(i))continue;
   const q=shift(a,angle,.976+2.198*i,v);
   diningSet(k,q,angle+PI*.5);
   if((v===2.622||v===6.794)&&i%3===1)k.light(q,3.155,15.7,7.68,0xfff6e9);
  }
 }
}
