import * as T from 'three';
import {signal as signals} from '../src/base.js';
import {PI,distance,at,p3,yaw,shift,edgeLoop,seedRand} from '../center/kit.js';
import {frame,texture} from '../gym/frame.js';
import {faceFrame} from './highrise.js';

const paper=0xe8e2d4,bronze=0x796045,metal=0x393b3a,glow=0xffdfa7;
const shopNames=[
 ['茶集','TEA  ROOM','#344633','#fff3cb'],
 ['咖啡','DAILY  COFFEE','#413930','#ffebd7'],
 ['书店','BOOKS','#303c4a','#f2edd1'],
 ['鲜果','FRUIT  MARKET','#858936','#faffdf'],
 ['光影','CINEMA','#603738','#fff4e8'],
 ['面馆','NOODLES','#9b4937','#fef9de'],
 ['简餐','LUNCH','#684b37','#fff3e1'],
 ['生活','HOME','#655b51','#fff6ea'],
 ['花房','FLOWERS','#33453f','#ffe8dc'],
 ['运动','SPORT','#252d31','#eef2ee'],
 ['银饰','SILVER','#676362','#f8f4ea'],
 ['潮品','STYLE','#243745','#f4f9ff'],
 ['烘焙','BAKERY','#aa693c','#fff0d7'],
 ['粤味','CANTONESE','#96523b','#fffce9'],
 ['甜点','DESSERTS','#725461','#fcebd8'],
 ['小食','SNACKS','#7e3826','#f9dba1'],
];
function signs(c,w,h){
 const font='system-ui,"Noto Sans CJK SC","PingFang SC","Microsoft Yahei",sans-serif';
 for(let i=0;i<shopNames.length;i++){
  const [zh,en,bg,fg]=shopNames[i];
  c.save();c.translate((i%2)*w/2,Math.floor(i/2)*h/8);
  c.fillStyle=bg;c.fillRect(0,0,1024,128);
  c.fillStyle=fg;c.textBaseline='middle';c.textAlign='left';
  if(i%4===1||i%4===3){
   c.font='560 65px '+font;c.fillText(zh[0]+' '+zh[1],175,66,204);
   c.font='500 41px '+font;c.fillText(en,398,70,454);
   c.fillRect(362,41,3,49);
  }else{
   c.font='600 63px '+font;c.textAlign='right';c.fillText(zh,849,66,207);
   c.font='500 45px '+font;c.textAlign='left';c.fillText(en,186,68,426);
   c.fillRect(649,45,2,41);
  }
  c.restore();
 }
}
function interiors(c,w,h){
 // Small back-of-shop illustrations. Racks and shelves are drawn once,
 // then placed behind projecting urban shopfronts and real light strips.
 const r=seedRand(11),ten=(v)=>Math.round(v+r()*19);
 for(let j=0;j<16;j++){
  c.save();c.translate(j%4*512,Math.floor(j/4)*256);
  const hue=[29,35,31,46,27,23,28,42,59,207,218,18][j%12];
  const bg=c.createLinearGradient(0,0,0,235);
  bg.addColorStop(0,'#251f1d');bg.addColorStop(.3,'hsl('+hue+',21%,44%)');bg.addColorStop(.86,'hsl('+hue+',25%,31%)');bg.addColorStop(1,'#342e29');
  c.fillStyle=bg;c.fillRect(0,0,512,256);
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
  rect(10,22,492,8,'#494131');rect(15,29,482,4,'#fee4af');
  for(let a=0;a<5;a++){
   const x=21+94*a;rect(x,52,92,151,'#3d332b');rect(x+2,54,88,143,'hsl('+(hue-5)+',22%,25%)');
   if(j===9||j===11||j===7){
    rect(x+3,70,85,3,'#d2c4ad');
    for(let n=0;n<6;n++){
     const x0=x+7+n*11;rect(x0,75,10,8,'#918671');
     const tone='hsl('+ten(4+r()*207)+','+ten(13)+'%,'+ten(37)+'%)';
     rect(x0-2,83,16,18,tone);rect(x0,101,14,29+43*r(),tone);
    }
    rect(x+4,168,84,5,'#6d5742');
   }else{
    for(let b=0;b<4;b++){
     const y=88+35*b;
     rect(x,y,92,4,'#baa88c');rect(x,y+4,92,1.6,'#ffcb75');
     let u=x+4;
     while(u<x+79){
      const t=(j===2?5:8)+r()*6,h=9+r()*19;
      const hue=(j===3||j===8)?r()*121:r()*229;
      rect(u,y-h,t,h,'hsl('+hue+','+ten(21)+'%,'+ten(31)+'%)');
      if(j!==2)rect(u+2,y-h-3,t*.46,4,'#bb9976');
      rect(u+1,y-h*.67,t*.66,3,'#eee0ba');u+=t+r()*4;
     }
    }
   }
   const cone=c.createRadialGradient(x+43,32,0,x+43,32,67);
   cone.addColorStop(0,'#fff3c98a');cone.addColorStop(1,'#fff3c900');
   c.fillStyle=cone;c.fillRect(x-1,31,94,76);
  }
  rect(34,181,425,50,'#755246');rect(40,184,412,5,'#f6d394');
  for(let i=0;i<42;i++)rect(36+10*i,194,3,37,'#5f4336');
  for(let i=0;i<7;i++){
   const x=59+64*i,rise=13+r()*23;
   rect(x,177-rise,38,rise,'#b7ac96');
   rect(x+3,178-rise,31,7,'#fff2c8');
   rect(x+3,171,31,3,'#826755');
  }
  c.restore();
 }
}
function garland(c,w,h){
 c.fillStyle='#141924';c.fillRect(0,0,w,h);
 const r=seedRand(24);
 for(let i=-1;i<=13;i++){
  const x=(i+.01)*w/13,y=122+44*Math.sin(i*4*Math.PI/13);
  const a=i%5==1?66:47+r()*22;
  const col=['#f8bc73','#e376e4','#7eddf4','#fff1a0','#b89dff','#a4ece5'][(i+12)%6];
  c.save();c.translate(x,y);c.rotate(i*.428);c.strokeStyle=col;
  c.shadowColor=col;c.shadowBlur=8;c.lineWidth=3;
  for(let j=0;j<4;j++){
   c.beginPath();
   for(let k=0;k<=96;k++){
    const b=k*Math.PI/48;
    const R=a*(.91+Math.cos(6*b-j*.67)*.143-j*.181);
    c[k?'lineTo':'moveTo'](Math.cos(b)*R,Math.sin(b)*R);
   }
   c.closePath();c.stroke();
  }
  c.fillStyle=col;c.beginPath();c.arc(0,0,6,0,2*PI);c.fill();
  c.restore();
 }
 for(let i=0;i<577;i++){
  const x=w*r(),y=h*r(),s=.4+r()*1.4;
  c.fillStyle='#eadab6';c.fillRect(x,y,s,s);
 }
}
function artwork(m,k,n,emission){
 m.onBeforeCompile=s=>{
  s.uniforms.galleryNight=k.night;s.uniforms.galleryClock=signals.time;
  s.fragmentShader='uniform float galleryNight;uniform float galleryClock;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*(${emission}+.073*galleryNight);
  `);
 };
 m.customProgramCacheKey=()=>n;
}
export function marketMaterials(k){
 for(const [name,size,h,fn,emission]of [
  ['signArt',2048,1024,signs,'.314+.477*galleryNight'],
  ['shopArt',2048,1024,interiors,'.36+.169*galleryNight'],
  ['lightFlower',2048,256,garland,'.83+galleryNight*(1.07+.56*sin(vMapUv.x*4.73+galleryClock*1.034))']
 ]){
  const m=k.mm[name]=new T.MeshStandardMaterial({map:texture(size,h,fn),roughness:.442,metalness:.146,side:T.DoubleSide});
  artwork(m,k,'arcade-'+name,emission);
 }
}
function plate(f,x,z,X,y,Y,mat,j,c=0xffffff){
 const {k}=f;
 const cols=mat==='signArt'?2:4,rows=16/cols;
 const u=(j%cols+.007)/cols,v=1.-(Math.floor(j/cols)+.985)/rows,U=u+.986/cols,V=v+.97/rows;
 k.face([f.pt(x,y,z),f.pt(X,y,z),f.pt(X,Y,z),f.pt(x,Y,z)],c,mat,[[u,v],[U,v],[U,V],[u,V]]);
}
export function banner(f,x,z,X,b,t,key){plate(f,x,z,X,b,t,'signArt',key%16);}
export function market(f,x,z,X,Z,b,t,{seed=0,count,depth=2.408,color=paper,back=metal,display=true,cast=true,glass='glass',collide=true}={}){
 const {k}=f,a=f.p(x,z),q=f.p(X,Z),g=faceFrame(k,a,q);
 const L=g.l,n=count||Math.max(1,Math.round(L/7.531)),w=L/n;
 const height=t-b,lintel=t-.911,top=t-.164;
 if(collide)k.barrier(a,q,b,height,.117);
 g.ctr(0,b+.137,-depth*.5,L,.274,depth,color,'stone');
 g.ctr(0,t-.341,-depth*.5,L,.68,depth,color,'solid',0,cast);
 for(let i=0;i<n;i++){
  const x0=-L/2+i*w,x1=x0+w,mid=(x0+x1)/2,j=(seed+7*i)%16;
  g.ctr(mid,lintel+.426,-.012,w-.208,.925,.517,back,'solid');
  banner(g,x0+.22,.254,x1-.22,lintel+.071,top,j);
  g.ctr(mid,lintel-.026,-.276,w*.854,.066,.076,glow,'bright');
  g.ctr(mid,b+(lintel-b)*.428,-depth*.72,w*.762,.226,.342,shadeColors[j%4],'solid');
  if(display){
   plate(g,x0,-depth+.01,x1,b+.217,lintel+.01,'shopArt',j);
   // Real counters sit in front of the painted stock on the rear wall.
   g.ctr(mid,b+.578,-depth*.493,w*.513,.873,.692,shadeColors[(j+1)%4],'wood');
   g.ctr(mid,b+1.064,-depth*.493,w*.543,.156,.757,paper,'solid');
   g.ctr(mid-.51,b+1.247,-depth*.485,.559,.297,.239,metal,'alum');
   g.ctr(mid+.91,b+1.224,-depth*.538,.746,.179,.328,0xcb9968,'wood');
  }
  g.ctr(x0,(b+t)*.5,-depth*.5,.27,height,depth,color,'solid',0,cast);
  if(w>3)for(const s of [-1,1]){
   g.ctr(mid+s*1.091,(b+lintel)*.5,.017,.052,lintel-b,.107,bronze,'alum');
   g.ctr(mid+s*.114,b+1.273,.069,.043,1.023,.155,bronze,'alum');
   g.ctr(mid+s*1.742,lintel-.481,-depth*.355,.469,.127,.083,0xffe6ad,'bright');
  }
 }
 g.ctr(L*.5,(b+t)*.5,-depth*.5,.222,height,depth,color,'solid');
 g.ctr(0,b+.161,-.046,L,.278,.229,back,'alum');
 if(glass)k.panel(a,q,b+.169,b+.169,lintel,lintel,0x89a9ad,glass);
 return g;
}
const shadeColors=[0x624638,0x856243,0x654a45,0x9a7b5e];
export function railLights(k,points,b,h=.953,mat='lightFlower',c=0xffffff){
 let u=0;
 edgeLoop(points,(a,d)=>{
  const v=u+distance(a,d)/13.75;
  k.face([p3(a,b),p3(d,b),p3(d,b+h),p3(a,b+h)],c,mat,[[u,0],[v,0],[v,1],[u,1]]);
  u=v;
 });
}
export function bench(f,x,z,b,a=0,n=3,label='休息一会'){
 const {k}=f,g=frame(k,f.p(x,z),f.a+a),w=n*.625;
 for(let s of [-1,1])g.ctr(w*.36*s,b+.197,0,.104,.394,.388,0x444d4f,'alum');
 for(let j=-2;j<=2;j++)g.ctr(0,b+.431,.109*j,w,.091,.096,0xad7749,'wood');
 k.solidBox(g.origin,b+.232,w,.464,.556,g.a);
 for(let j=0;j<n;j++)k.seat(g.p((j-(n-1)*.5)*.625,.016),b,Math.PI-g.a,label,.482);
 k.shadow(g.origin,b+.005,w+.46,.914,g.a);
}
export function handrail(k,a,b,y,h=1.128,glass=true){
 const L=distance(a,b);
 if(L<.09)return;
 const n=Math.ceil(L/1.654);
 k.wall(a,b,y+.074,.079,.053,0x778081,'alum');
 k.wall(a,b,y+h-.027,.06,.066,0x7d8583,'alum');
 for(let i=0;i<=n;i++)k.box(at(a,b,i/n),y+h*.499,.046,h,.051,0x859597,'alum',yaw(a,b));
 k.barrier(a,b,y,h,.099);
 if(glass)k.panel(a,b,y+.096,y+.096,y+h-.083,y+h-.083,0xadc6c4,'glass');
}
export function shopLift(f,x,z,levels,a,label,names,w=2.485,d=2.517){
 const {k}=f,[X,Z]=f.p(x,z);
 k.lifts.push({x:X,z:Z,width:w,depth:d,yaw:a+f.a,levels:levels.map(h=>h+k.ground),label,floorNames:names,interior:0x9b9485});
 return frame(k,[X,Z],a+f.a).rect(-w*.5,-d*.5,w*.5,d*.5);
}
