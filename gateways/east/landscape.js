// The road and pavement can change independently of this module.
// xy() maps plan coordinates to world x,z; floor() samples the actual triangle.
import {T,D,H,point,addBox,landmarkGroup,lightDot,standard,col,rng,configureTexture} from '../../src/base.js';
import {Batch,Soup,CN,paintTexture} from '../../src/geom.js';
import {numberPlate} from './plaque.js';
import {creeper} from './planting.js';
export {hedge,foliage} from './planting.js';
import {letters} from '../../src/entrance.js';

export function frame(x,z,a=0){
 const xy=(u=0,v=0)=>point(x,z,a,u,v);
 const floor=(u=0,v=0,h=0)=>{const [X,Z]=xy(u,v);return [X,H(X,Z)+h,Z]};
 const fix=(u=0,v=0,y=H(...xy(u,v)))=>(du,dv,dh)=>{const [X,Z]=xy(u+du,v+dv);return [X,y+dh,Z]};
 return {a,xy,floor,fix};
}
export function plot(name,x,z,a){
 const b=new Batch(name),fine=new Batch(name+' · 近景'),paint=new Soup(),pave=new Soup(),L=frame(x,z,a);
 const strip=(u,v,w,d,c,h=.028)=>surface(paint,L,u,v,w,d,c,h);
 const patch=(l,u,v,w,d,c,h=.021)=>surface(pave,l,u,v,w,d,c,h,2.03);
 function finish(parent){
   const paintMat=standard('东门道路标线',0xffffff,.84,.03,{side:T.DoubleSide,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
   const stone=standard('东门步道砖',0xffffff,.9,.01,{map:D.tex.slabs,normalMap:D.tex.slabsN,normalScale:new T.Vector2(.21,.21),vertexColors:true});
   stone.color.setRGB(4.32,4.77,5.6);
   if(paint.i.length)b.group.add(paint.toMesh(paintMat,false));
   if(pave.i.length)b.group.add(pave.toMesh(stone,false));
   b.group.add(landmarkGroup(fine.flush(),x,z,78));
   parent.add(landmarkGroup(b.flush(),x,z,195));
 }
 return {b,fine,strip,patch,finish,...L};
}
// Subdivide through terrain breaks, with UV coordinates tied to the pavement.
function surface(s,L,u,v,w,d,c,h,rep=1){
 const n=Math.ceil(w/.57),m=Math.ceil(d/.57),dx=w/n,dz=d/m;
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=u-w/2+dx*i,t=v-d/2+dz*j,at=L.floor;
   s.quad(at(a,t,h),at(a,t+dz,h),at(a+dx,t+dz,h),at(a+dx,t,h),c,dz/rep,dx/rep,t/rep,a/rep)
 }
}

export function fence(b,A,B,height=1.82){
 const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),a=Math.atan2(-dz,dx);
 const f=frame(...A,a).floor,m=Math.max(1,Math.ceil(L/2.57)),w=L/m;
 for(let j=0;j<=m;j++){
   b.box('white',...f(w*j,0,height*.5-.01),.134,height+.11,.147,a,0xdddcd3);
   if(j===m)break;
   for(let h of [.26,height-.385])b.beam('white',f(w*j,-.042,h),f(w*(j+1),-.042,h),.052,.049,0xe2e0d9);
   let n=Math.round(w/.142);
   for(let i=1;i<n;i++){
     let u=(j+i/n)*w;
     b.box('white',...f(u,.005,height*.5+.047),.049,height-.104,.072,a,0xf2f2e9);
     b.box('white',...f(u,.004,height-.009),.049,.054,.071,[.43,a,0],0xf2f2e9,false,false)
   }
   addBox(...f((j+.5)*w,0,.5*height),w+.08,height+.15,.13,a)
 }
}

function travertine(){
 const tex=paintTexture('东门洞石',768,512,(g,w,h)=>{
   const r=rng(805);
   g.fillStyle='#eadac1';g.fillRect(0,0,w,h);
   // Short horizontal pores, intermittent iron deposits and mineral bands.
   for(let i=0;i<1620;i++){
     let start=r()*(w+226)-226,y=r()*h;
     g.lineWidth=.2+r()**6*5.2;
     g.strokeStyle=r()<.34?'rgba(120,94,67,.151)':'rgba(255,251,230,.20)';
     g.beginPath();g.moveTo(start,y);
     g.bezierCurveTo(start+65,y-3*r(),start+112,y+4*r(),start+54+180*r(),y+7*r());g.stroke()
   }
   for(let i=0;i<5100;i++){
      let u=w*r(),v=h*r();
      g.fillStyle=r()<.17?'rgba(75,61,47,.26)':'rgba(179,143,112,.096)';
      g.fillRect(u,v,.5+5*r()**3,.45+1.9*r()**6)
   }
 });
 configureTexture(tex);
 return standard('东门洞石板',0xffffff,.849,.013,{map:tex,bumpMap:tex,bumpScale:.0057,vertexColors:true,side:T.DoubleSide})
}

export function gateStone(G,num,l){
 const {b,fine}=G,a=l.a,Y=l.floor()[1],m=l.fix(0,0,Y),r=rng(35+num),tiles=new Soup(),width=4.36;
 b.box('white',...m(0,0,1.11),width-.015,2.93,.478,a,0x897862,true);
 for(let side of [-1,1])for(let j=0;j<3;j++)for(let i=0;i<6;i++){
   let ch=.867,x=width*(i/6-.5)+.0045,u=x+width/6-.009,y=(j+1)*ch,t=j*ch+(j?.008:-.367),z=.244*side;
   tiles.quad(m(x,z,t),m(u,z,t),m(u,z,y),m(x,z,y),col(0xfffefa).multiplyScalar(.864+r()*.147),.48,.84,r(),r());
   if(j===0)for(let k=12;k>=7;k--)tiles.c[tiles.c.length-k]*=.586;
 }
 for(let u of [-2.18,2.18])tiles.quad(m(u,-.245,-.36),m(u,.245,-.36),m(u,.245,2.6),m(u,-.245,2.6),0xf1e9dc,.39,2.62);
 b.group.add(tiles.toMesh(travertine()));
 const tone=standard('东门深青烤漆',0x122d34,.42,.32),title=letters('name',3.46,...m(-.09,.246,1.964),a,tone,.034);
 title.scale.y=.736;b.group.add(title);
 const map=paintTexture('入校英文铭文',1664,104,(g,w,h)=>{
   g.fillStyle='#183336';g.textBaseline='alphabetic';
   g.font='560 78px Arial,'+CN;
   g.fillText('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',11,80,1640)
 });
 const plaque=standard('入校英文铭文',0xffffff,.59,.16,{map,transparent:true,depthWrite:false,alphaTest:.058});
 b.label(plaque,...m(-.104,.257,num===4?1.611:1.843),3.48,.193,a);
 b.group.add(numberPlate(num,m(num===4?-1.196:-1.785,.247,num===4?1.39:1.61),a,tone));
 for(let u of [-.55,.44]){
   fine.box('darkMetal',...l.floor(u,.96,.087),.229,.131,.205,[-.52,a,0]);
   fine.box('lamp',...l.floor(u,.947,.152),.199,.011,.188,[-.52,a,0],0xffffff,false,false)
 }
 lightDot(...l.floor(0,1.77,1.46),8.27,5.7,0xffe8bf);
 if(num===4)creeper(G,l,Y);
}

