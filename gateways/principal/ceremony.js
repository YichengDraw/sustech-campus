// The temporary opening-day arch, 20 September 2023. Source photographs:
// https://newshub.sustech.edu.cn/html/202309/44367.html (refs/open0.jpg and open1.jpg).
import {T,D,PI,TAU,rng,col,standard} from '../../src/base.js';
import {Batch,Soup,paintTexture,CN} from '../../src/geom.js';
import {local} from '../../src/streets.js';
import {az,floorPt} from './axis.js';
import mark from './logo.json';
import glyph from '../../src/letters.json';

const width=7.52, height=4.41, side=1.155, lintel=.982, face=.86, thickness=.762;
const half=width/2, inside=half-side, opening=height-lintel;

// Print the existing campus outlines on fabric, retaining negative spaces in the inscription.
function insignia(ctx,shapes,cx,cy,w,h,rotation=0){
 const points=shapes.flat(2),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 ctx.save();ctx.translate(cx,cy);ctx.rotate(rotation);ctx.scale(w/(x1-x0),-h/(y1-y0));
 ctx.translate(-(x1+x0)/2,-(y1+y0)/2);
 for(const rings of shapes){
  ctx.beginPath();
  for(const ring of rings){
   ring.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()
  }
  ctx.fill('evenodd')
 }
 ctx.restore()
}
function cloth(){
 const map=paintTexture('主校门 · 2023 启用仪式印花',2256,1323,(ctx,w,h)=>{
  ctx.scale(w/width,h/height);
  const base=ctx.createLinearGradient(0,.75,width,0);
  base.addColorStop(0,'#ffb326');base.addColorStop(.42,'#ff8338');base.addColorStop(.78,'#ff6933');base.addColorStop(1,'#fd401b');
  ctx.fillStyle=base;ctx.fillRect(0,0,width,height);
  ctx.save();ctx.beginPath();ctx.moveTo(5.16,0);ctx.lineTo(width,0);ctx.lineTo(width,2.13);ctx.lineTo(6.39,2.13);ctx.closePath();ctx.clip();
  const stripes=ctx.createLinearGradient(5.25,0,7.56,1.85);
  stripes.addColorStop(0,'rgba(255,230,121,.52)');stripes.addColorStop(.57,'rgba(255,224,116,.10)');stripes.addColorStop(1,'rgba(255,238,181,.31)');
  ctx.strokeStyle=stripes;ctx.lineWidth=.019;
  for(let x=5.06;x<10.5;x+=.127){
   ctx.beginPath();ctx.moveTo(x,-.01);ctx.lineTo(x-2.39,2.38);ctx.stroke()
  }
  ctx.restore();
  const folds=(s,pts,color)=>{
   ctx.fillStyle=color;ctx.beginPath();
   for(let [x,y] of pts)ctx.lineTo(s===1?width-x:x,y);
   ctx.closePath();ctx.fill()
  };
  for(let s of [-1,1]){
   folds(s,[[0,2.022],[side,2.417],[side,3.622],[0,4.052]],'rgba(204,51,29,.21)');
   folds(s,[[0,3.544],[.65,3.793],[side,3.578],[side,height],[0,height]],'rgba(254,181,67,.49)');
   folds(s,[[0,3.92],[side,4.121],[side,height],[0,height]],'#ffb229');
   folds(s,[[0,height],[0,4.267],[side,4.07],[side,height]],'rgba(255,219,105,.62)');
   folds(s,[[0,4.115],[.718,3.732],[side,3.898],[side,4.113]],'rgba(255,209,104,.31)')
  }
  ctx.fillStyle='rgba(255,225,133,.22)';ctx.beginPath();ctx.moveTo(0,.46);ctx.lineTo(0,0);ctx.lineTo(2.875,0);ctx.lineTo(2.19,.841);ctx.fill();
  ctx.fillStyle='rgba(137,44,13,.095)';ctx.fillRect(0,lintel-.005,width,.01);
  ctx.save();ctx.scale(1/300,1/300);ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle=ctx.strokeStyle='#fffdfa';ctx.lineJoin='round';ctx.lineWidth=2.4;
  ctx.font='900 104px '+CN;
  [...'南方科技大学主校门启用仪式'].forEach((ch,i)=>{
   const x=w*.5+(i-6)*138;
   ctx.strokeText(ch,x,145);ctx.fillText(ch,x,145)
  });
  ctx.restore();
  ctx.fillStyle='#fffcf8';
  insignia(ctx,mark.torch.shapes,.573,1.667,.365,.527);
  insignia(ctx,mark.word.shapes,.573,2.647,1.22,.256,PI/2);
  insignia(ctx,glyph.emblem.shapes,width-.573,1.666,.458,.458);
  ctx.fillRect(width-.711,1.944,.013,1.25);
  const parts=[[3],[6,0],[4],[5],[2,7],[1]];
  for(let [i,index] of parts.entries())
   insignia(ctx,index.map(k=>glyph.name.shapes[k]),width-.519,2.042+i*.209,.18,.193)
 });
 return standard('启用仪式 · 橙金印花',col(0xffffff).multiplyScalar(1.34),.81,.012,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.114,vertexColors:true})
}
function arch(b,L,hit){
 const print=new Soup(),centerZ=face-thickness/2;
 function panel(x,y,w,h){
  print.quad(L(x,face+.003,y),L(x+w,face+.003,y),L(x+w,face+.003,y+h),L(x,face+.003,y+h),0xffffff,w/width,h/height,(x+half)/width,y/height)
 }
 panel(-half,opening,width,lintel);
 b.box('tint',...L(0,centerZ,height-lintel/2),width,lintel,thickness,az,0xef7028);
 hit(L(0,centerZ,height-lintel/2),width,lintel,thickness);
 for(let s of [-1,1]){
  const u=s*(half-side/2);
  b.box('tint',...L(u,centerZ,opening*.5),side,opening,thickness,az,s<0?0xf39930:0xe25624);
  hit(L(u,centerZ,opening*.5),side,opening,thickness);
  panel(u-side*.5,0,side,opening);
  b.box('tint',...L(u,centerZ,.018),side+.016,.04,thickness+.021,az,0xe69527);
  b.contact(...L(u,centerZ,.019),2.42,1.79,az);
  // The two hinged inner panels stand open, facing each other. The retracted
  // scissors remain at the outside pillars, well beyond these hinges.
  const ux=s*(inside-.074),vx=face-thickness+.071;
  const angle=az+PI/2+s*.052,w=2.178,thick=.086;
  const [x,y,z]=L(ux,vx,0),door=local(angle,x,z,y);
  b.box('tint',...door(w/2,0,opening*.5-.009),w,opening-.093,thick,angle,s<0?0xf7a154:0xec632f);
  hit(door(w/2,0,opening*.5-.009),w,opening-.093,thick,angle);
  for(let elevation of [.099,opening-.095])b.box('tint',...door(w/2,0,elevation),w,.027,thick+.004,angle,0xf29846);
  b.box('tint',...door(w-.009,0,opening*.5-.009),.022,opening-.093,thick+.008,angle,0xe4783b);
  for(let elevation of [.341,1.653,2.896]){
   b.disk('steel',...L(ux+s*.058,vx,elevation),.017,.167,az,0xa0846c,8);
   b.box('brass',...door(.065,s*.043,elevation),.105,.115,.011,angle,0x846c54)
  }
  b.disk('ink',...door(w-.103,0,.047),.051,.075,angle,0xffffff,8);
  b.contact(...door(w*.5,0,.007),2.741,.559,angle)
 }
 b.group.add(print.toMesh(cloth(),false))
}
function planters(b,L,hit){
 const leaves=new Soup(),flowers=new Soup(),r=rng(2092023);
 const tag=paintTexture('启用仪式 · 花箱铭牌',384,112,(ctx,w,h)=>{
  ctx.fillStyle='#ebe1c7';ctx.fillRect(0,0,w,h);
  ctx.lineWidth=4;ctx.strokeStyle='#a79068';ctx.strokeRect(6,6,w-12,h-12);
  ctx.fillStyle='#355948';insignia(ctx,glyph.emblem.shapes,63,56,64,64);
  insignia(ctx,glyph.name.shapes,224,56,227,44)
 });
 const badge=standard('启用仪式 · 花箱铭牌',0xffffff,.79,.06,{map:tag});
 const green=[0x355718,0x678422,0x8c9f27,0x375f1b,0x78912e],yellow=[0xffbd0c,0xffd329,0xffed61,0xf6db32,0xffe691];
 function bed(u,v,w){
  const d=.554,h=.548;
  const p=(x,z,t)=>L(u+x,v+z,t);
  hit(p(0,0,.369),w,.732,d);
  b.contact(...p(0,0,.016),w*1.68,d*2.22,az);
  b.box('tint',...p(0,0,.284),w-.054,.444,d-.043,az,0x9e4522);
  for(let k of [-1,1]){
   for(let s of [-1,1]){
    const x=s*(w*.5-.048),z=k*(d*.5-.023);
    b.box('tint',...p(x,z,.301),.047,.437,.044,az,0xb85424);
    b.box('darkMetal',...p(x*.907,z*.875,.039),.061,.074,.051,az,0x89807b,false,false)
   }
   for(let i=0;i<5;i++){
    const tint=col(0xfc9952).multiplyScalar(1.06+r()*.16);
    b.box('tint',...p(0,k*(d*.5-.019),.112+i*.085),w-.037,.08,.037,az,tint);
    b.box('tint',...p(k*(w*.5-.014),0,.112+i*.085),.027,.08,d,az,tint)
   }
   b.box('tint',...p(0,k*d*.47,h-.044),w+.027,.062,.053,az,0xef914e);
   b.box('tint',...p(k*w*.483,0,h-.043),.052,.061,d-.068,az,0xe78847);
   b.box('tint',...p(0,k*(d*.5+.009),.287),.491,.165,.022,az,0xa95d30);
   b.label(badge,...p(0,k*(d*.5+.024),.287),.477,.141,az+(k<0?PI:0))
  }
  b.box('white',...p(0,0,h-.048),w-.054,.067,d-.068,az,0x44351c,false,false);
  for(let j=0;j<Math.round(w*69);j++){
   const x=(r()-.5)*(w-.064),z=(r()-.5)*(d-.052),t=h+.087+r()*.133;
   const tone=col(green[Math.floor(r()*green.length)]).multiplyScalar(.93+r()*.61);
   for(let i=0;i<5;i++){
    const a=r()*TAU,len=.061+.106*r(),dx=Math.sin(a)*len,dz=Math.cos(a)*len;
    const mid=t-.083+r()*.048;
    leaves.quad(p(x,z,h-.047),p(x+.39*dx-.27*dz,z+.39*dz+.27*dx,mid),p(x+dx,z+dz,t+.04*r()),p(x+.39*dx+.27*dz,z+.39*dz-.27*dx,mid),tone)
   }
   if(r()<.483)continue;
   // Stems on the rim lean out. Flowers in the centre open towards the sky.
   const phi=r()*TAU,c=col(yellow[Math.floor(r()*yellow.length)]).multiplyScalar(1.23+.36*r());
   const top=t+.043+r()*.055, tilt=z*(2.21+r()*2.25),cs=Math.cos(tilt),sn=Math.sin(tilt);
   const floret=(dx,dz,h)=>p(x+dx,z+.054*sn+dz*cs+h*sn,top-dz*sn+h*cs);
   leaves.quad(p(x-.004,z,h-.025),p(x+.004,z,h-.025),floret(.003,0,0),floret(-.003,0,0),tone);
   for(let k=0;k<5;k++){
    const angle=phi+TAU*k/5,len=.034+r()*.031,dx=Math.sin(angle)*len,dz=Math.cos(angle)*len;
    flowers.quad(floret(0,0,0),floret(.74*dx-.54*dz,.74*dz+.54*dx,.016),floret(dx,dz,.018+r()*.019),floret(.74*dx+.54*dz,.74*dz-.54*dx,.016),c)
   }
  }
 }
 // Four thin boxes flank a 1.46 m opening in the middle for the visitor.
 for(let side of [-1,1]){
  for(let i of [0,1]){
   bed(side*(4.485+1.498*i),.426,1.19);
   bed(side*(1.125+.864*i),.426,.79)
  }
  bed(side*2.288,-2.454,.98)
 }
 const foliage=standard('启用仪式 · 叶片',0xffffff,.9,0,{vertexColors:true,side:T.DoubleSide});
 const petals=standard('启用仪式 · 黄花',0xffffff,.74,0,{vertexColors:true,side:T.DoubleSide});
 b.group.add(leaves.toMesh(foliage,false),flowers.toMesh(petals,false))
}
export function ceremony(host){
 const b=new Batch('主校门 · 2023年9月20日启用仪式'),group=b.group,solids=[];
 const [x,y,z]=floorPt(0,0,.014),L=local(az,x,z,y);
 function hit(center,w,h,d,yaw=az){
  const body={center,size:[w,h,d],yaw,track:true,active:false,ignoreRoute:true};
  D.colliders.push(body);solids.push(body)
 }
 arch(b,L,hit);planters(b,L,hit);b.flush();
 group.visible=false;host.add(group);
 return {
  get visible(){return group.visible},
  set visible(value){
   const visible=!!value;if(visible===group.visible)return;
   group.visible=visible;
   for(let o of solids){
    o.active=visible;
    if(o.col){const [x,y,z]=o.center;o.col.setTranslation({x,y:visible?y:y-218,z})}
   }
   D.refreshShelter?.()
  }
 }
}
