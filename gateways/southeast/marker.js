import {T,D,PI,TAU,standard,addBox,lightDot,rng,col} from '../../src/base.js';
import {Soup,paintTexture,place,sign} from '../../src/geom.js';
import {letters} from '../../src/entrance.js';

// Raised number line, drawn in the proportions of the sign. Coordinates are in cap heights.
function gateNumber(){
 const shapes=[];
 function polygon(x,y,w,h,pts,holes=[]){
  const path=arr=>arr.map(([u,v])=>new T.Vector2(x+u*w,y+(1-v)*h));
  const s=new T.Shape(path(pts));for(const hole of holes)s.holes.push(new T.Path(path(hole)));shapes.push(s)
 }
 const two=[[.01,.29],[.055,.15],[.18,.049],[.36,0],[.6,0],[.8,.05],[.936,.145],[.982,.271],[.941,.396],[.837,.501],[.634,.621],[.351,.768],[.271,.844],[1,.844],[1,1],[0,1],[.021,.883],[.13,.754],[.316,.613],[.644,.436],[.738,.353],[.762,.273],[.721,.19],[.616,.15],[.404,.15],[.284,.197],[.236,.313]];
 polygon(0,.013,.188,.284,two);
 polygon(.257,.006,.31,.314,[[.122,.013],[.889,.013],[.889,.398],[.122,.398]],[[[.249,.122],[.249,.289],[.764,.289],[.764,.122]]]);
 polygon(.257,.006,.31,.314,[[0,.467],[1,.467],[1,.577],[.358,.577],[.319,.653],[.863,.653],[.834,.898],[.804,.966],[.742,.994],[.5,.994],[.47,.88],[.677,.88],[.707,.865],[.721,.76],[.127,.76],[.216,.577],[0,.577]]);
 polygon(.646,.006,.296,.314,[[0,.19],[.128,.19],[.128,1],[0,1]]);
 polygon(.646,.006,.296,.314,[[.052,.051],[.15,-.023],[.315,.126],[.22,.21]]);
 polygon(.646,.006,.296,.314,[[.327,.049],[.986,.049],[.986,.906],[.963,.959],[.906,1],[.668,1],[.622,.882],[.818,.882],[.849,.864],[.849,.175],[.327,.175]]);
 const glyphs=[
  [[1,.259],[.75,.291],[.695,.199],[.61,.16],[.415,.16],[.312,.21],[.255,.303],[.235,.483],[.252,.676],[.331,.797],[.443,.843],[.575,.846],[.762,.798],[.762,.616],[.532,.616],[.532,.462],[1,.462],[1,.877],[.807,.965],[.601,1],[.385,.998],[.185,.924],[.059,.799],[0,.583],[.01,.368],[.064,.201],[.19,.067],[.39,0],[.653,0],[.821,.04],[.948,.133]],
  [[0,1],[.356,0],[.631,0],[1,1],[.76,1],[.687,.785],[.298,.785],[.224,1]],
  [[0,0],[1,0],[1,.161],[.619,.161],[.619,1],[.381,1],[.381,.161],[0,.161]],
  [[0,0],[1,0],[1,.161],[.248,.161],[.248,.4],[.939,.4],[.939,.562],[.248,.562],[.248,.839],[1,.839],[1,1],[0,1]],two
 ];
 let x=1.048;
 glyphs.forEach((pts,i)=>{
  const w=[.17,.19,.162,.145,.144][i];polygon(x,.006,w,.234,pts,i===1?[[[.498,.222],[.356,.614],[.631,.614]]]:[]);x+=w+.021
 });
 return new T.ExtrudeGeometry(shapes,{depth:.024,bevelEnabled:false,steps:1});
}
function sandstone(){
 // Fine bedding lines and small pores on the pale panels. No photos are packed with the scene.
 const grain=paintTexture('gate2-veins',1024,512,(ctx,w,h)=>{
  const r=rng(2594);ctx.fillStyle='#dfd2be';ctx.fillRect(0,0,w,h);
  for(let j=0;j<1500;j++){
   const y=r()*h,dy=(r()-.5)*27,offset=Math.sin(y*.022)*11;
   ctx.beginPath();ctx.moveTo(-6,y);ctx.bezierCurveTo(.3*w,y+offset,.73*w,y-offset+dy,w+6,y+dy);
   ctx.lineWidth=.24+1.45*r();ctx.strokeStyle=r()<.37?'rgba(83,66,45,.061)':'rgba(255,251,239,.17)';ctx.stroke();
  }
  for(let j=0;j<6700;j++){ctx.fillStyle=j%4?'rgba(86,70,51,.14)':'rgba(255,246,227,.35)';ctx.fillRect(w*r(),h*r(),.3+1.3*r(),.62+r())}
 });
 grain.wrapS=grain.wrapT=T.RepeatWrapping;
 return standard('二号门 · 横纹砂岩',0xfffcf6,.86,.013,{map:grain,side:T.DoubleSide,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.2,.2),vertexColors:true})
}
export function marker(b,n,a,F){
 const u=-1.99,v=6.46,W=3.84,depth=.44,top=3.16,Y=F(u,v)[1];
 const bend=x=>.043*x*x;
 function l(x,z,h){let [X,,Z]=F(u+x,v+z+bend(x));return [X,Y+h,Z]}
 const stone=new Soup(),r=rng(531),seams=new Soup(),line=[-.14,.415,1.325,2.241,top];
 for(let i=0;i<8;i++){
  let x0=-W/2+i*.48,x1=x0+.48;
  for(let j=0;j<4;j++){
   let y0=line[j],y1=line[j+1];
   const c=col(0xffffff).multiplyScalar(.945+.063*r()),sx=r(),sy=r();
   for(let k=0;k<2;k++){
    const x=x0+k*.24,xx=x+.24;
    for(let z of [0,-depth])stone.quad(l(x,z,y0),l(xx,z,y0),l(xx,z,y1),l(x,z,y1),c,.12,(y1-y0)/1.37,sx+.12*k,sy);
    if(!j)stone.quad(l(x,0,top),l(xx,0,top),l(xx,-depth,top),l(x,-depth,top),c,.12,.27);
    if(j)seams.quad(l(x,.005,y0-.005),l(xx,.005,y0-.005),l(xx,.005,y0+.005),l(x,.005,y0+.005),0xa59782)
   }
   if(i===0||i===7){
    const x=i?x1:x0;
    stone.quad(l(x,0,y0),l(x,-depth,y0),l(x,-depth,y1),l(x,0,y1),c,.22,(y1-y0)/1.37,sx,sy);
    if(j)b.beam('tint',l(x+(i?.002:-.002),0,y0),l(x+(i?.002:-.002),-depth,y0),.006,.005,0x766c5f,false)
   }
  }
  if(i)seams.quad(l(x0-.004,.005,0),l(x0+.004,.005,0),l(x0+.004,.005,top),l(x0-.004,.005,top),0xb0a28d);
  if(i%2===0)addBox(...l(x0+.48,-depth*.5,top/2),.98,top,.465,a-Math.atan(.086*(x0+.48)))
 }
 b.group.add(stone.toMesh(sandstone()),seams.toMesh('white',false));
 const ink=standard('二号门 · 蓝黑烤漆',0x10212d,.44,.23);
 const name=letters('name',3.056,0,0,0,0,ink,.028);
 // Shared lettering geometry is cached. Bend a private copy so the main gate keeps its own type.
 function embossed(geo,x0,y0,sy){
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const x=x0+pos.getX(i);pos.setXYZ(i,x,y0+pos.getY(i)*sy,.004+bend(x)+pos.getZ(i))}
  geo.computeVertexNormals();geo.computeBoundingSphere();
  place(b.mesh(geo,ink),a,...l(0,0,0))
 }
 embossed(name.geometry.clone(),-.036,2.399,.945);
 embossed(gateNumber(),-1.585,1.788,1);
 const legend=paintTexture('gate2-en',2048,128,(ctx,w,h)=>{
  ctx.textBaseline='middle';ctx.fillStyle='#112632';ctx.font='bold 118px Arial,sans-serif';
  let s='SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY';ctx.scale(w/ctx.measureText(s).width,1);ctx.fillText(s,0,h*.54)
 });
 const cap=standard('二号门 · 英文校名',0xffffff,.6,.04,{map:legend,alphaTest:.4,vertexColors:true});
 const text=new Soup();
 for(let i=0;i<24;i++){let x=-1.56+i*.128,q=x+.128;text.quad(l(x,.012,2.172),l(q,.012,2.172),l(q,.012,2.322),l(x,.012,2.322),0xffffff,1/24,1,i/24)}
 b.group.add(text.toMesh(cap,false));
 b.box('tint',...l(W/2+.009,-.222,1.64),.023,.264,.17,a,0x172439);
 n.label(sign('南科大','2 号门',{pixels:128,ratio:.88,bg:'#172439'}),...l(W/2+.022,-.222,1.64),.153,.18,a+PI/2);
 D.sensors.push({pos:l(0,.15,1.7),label:'查看二号门方位',action:()=> '这里是二号门。面向校园，向左沿学苑大道走到主校门，向前通往创业路。'});
 for(let x of [-1.19,1.22]){
  let p=F(u+x,v+.89,.044);
  b.box('darkMetal',...p,.23,.095,.14,a,0xadb2ad);
  b.box('lamp',...F(u+x,v+.88,.094),.201,.026,.107,[-.39,a,0],0xffe3b9);
  lightDot(...l(x,.958,.72),7.2,4.4,0xffebcb)
 }
}
export function flowers(b,a,F){
 const r=rng(720),leaves=new Soup(),blossoms=new Soup();
 for(let [start,end] of [[-14.31,-4.02],[-.006,.49],[11.78,26.04]]){
  for(let i=0;i<(end-start)*39;i++){
   const u=start+r()*(end-start),v=5.93+r()*1.02;
   const [x,y,z]=F(u,v),h=.266+r()*.311+.07*Math.sin(u*1.82);
   const tint=col(r()>.64?0x617e3c:0x42622e).multiplyScalar(.69+r()*.65);
   for(let j=0;j<6;j++){
    const t=r()*TAU,d=.06+r()*.165,dx=Math.sin(t)*d,dz=Math.cos(t)*d,hw=h*(.67+.42*r());
    leaves.quad([x,y+.027,z],[x+dx*.33-dz*.137,y+.58*hw,z+dz*.33+dx*.137],[x+dx,y+hw,z+dz],[x+dx*.33+dz*.137,y+.58*hw,z+dz*.33-dx*.137],tint)
   }
   if(r()>.23)continue;
   const color=col(r()>.52?0xaa70df:0x7245a6).multiplyScalar(.9+.2*r());
   const phi=r()*TAU;
   for(let j=0;j<5;j++){
    const t=phi+j*TAU/5,d=.031+.012*r(),dx=Math.sin(t)*d,dz=Math.cos(t)*d;
    blossoms.quad([x,y+h-.028,z],[x+dx*.69-dz*.55,y+h+.011,z+dz*.69+dx*.55],[x+dx*1.13,y+h+.022,z+dz*1.13],[x+dx*.69+dz*.55,y+h+.011,z+dz*.69-dx*.55],color)
   }
  }
 }
 const m=standard('二号门 · 紫花地被',0xffffff,.88,.01,{side:T.DoubleSide,vertexColors:true});
 b.group.add(leaves.toMesh(m,false),blossoms.toMesh(m,false))
}
