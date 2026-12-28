import {T,D,relative,standard,rng} from '../../src/base.js';
import {paintTexture} from '../../src/geom.js';

function brick(){
 const rand=rng(10263);
 const texture=paintTexture('五号门 · 红砖人行道',512,512,(g,w,h)=>{
  g.fillStyle='#67574f';g.fillRect(0,0,w,h);
  // Trowelled edges and the occasional pale, older concrete unit.
  for(let i=0;i<8;i++)for(let j=-1;j<4;j++){
   const x=(j+.5*(i%2))*128,y=i*64,shade=Math.floor((rand()-.5)*36);
   g.fillStyle='#b08e7a';g.fillRect(x+1,y+1,126,62);
   g.fillStyle='rgb('+(161+shade)+','+(98+shade*.82)+','+(82+shade*.75)+')';
   g.fillRect(x+2,y+2,123,59)
  }
  const pixels=g.getImageData(0,0,w,h),v=pixels.data;
  for(let i=0;i<v.length;i+=4){let t=(rand()-.515)*31;v[i]+=t;v[i+1]+=t;v[i+2]+=t}
  g.putImageData(pixels,0,0)
 });
 texture.wrapS=texture.wrapT=T.RepeatWrapping;
 texture.anisotropy=6;
 return standard('五号门 · 砖道',0xffffff,.89,0,{map:texture,normalMap:D.tex.slabsN,normalScale:new T.Vector2(.087,.091),vertexColors:true})
}
const centre=v=>v<0?-.006831*v:.04832*v;
const border=v=>v>4?6.854-(v-4)*.507:6.854;
export function paths(c){
 const {x,z,a,b,G,paint,tiles}=c;
 const strips=[[-39.79,7.464,-1],[ -14.2,5.957,1]];
 for(let [first,last,side] of strips){
  const n=Math.ceil((last-first)/.42),step=(last-first)/n;
  const at=(t,v,h=0)=>{
   const wide=side<0?border(v):v>3.812?6.074-(v-3.812)*.333:6.074;
   const u=centre(v)+side*(3.857+(wide-3.857)*t);
   return G(u,v,h+.043+.028*Math.min(1,(v-first)/.86,(last-v)/.941))
  };
  for(let j=0;j<n;j++){
   const v=first+j*step,w=first+(j+1)*step,rad=side<0?border(v):6.074;
   const strip=(t,z)=>at(side<0?1-t:t,z);
   for(let k=0;k<4;k++){
    const p=k/4,q=(k+1)/4;
    tiles.quad(strip(p,v),strip(p,w),strip(q,w),strip(q,v),side<0?0xfcf7f4:0xf2efe8,step/1.224,(rad-3.857)/4.896,v/1.224,p*(rad-3.857)/1.224)
   }
   b.beam('white',at(1,v,-.058),at(1,w-.007,-.058),.133,.118,0xc2bdb1,false);
  }
  // Ribbed tactile units follow the diversion round the booth and taper back into the street path.
  const lead=v=>side<0?4.58+1.518*Math.min(1,Math.max(0,(v+14.208)/6.942),Math.max(0,(6.5-v)/4.118)):4.58;
  const f=(offset,v,h=0)=>G(centre(v)+side*lead(v)+offset,v,.052+.029*Math.min(1,(v-first)/.86,(last-v)/.94)+h);
  for(let j=0;j<n;j++){
   const v=first+j*step,w=v+step-.006;
   paint.quad(f(-.129,v),f(-.129,w),f(.129,w),f(.129,v),0xd7a555);
   for(let t=-1;t<=1;t++)paint.quad(f(t*.077-.017,v+.026,.006),f(t*.077-.017,w-.028,.006),f(t*.077+.017,w-.028,.006),f(t*.077+.017,v+.026,.006),0xefbf67)
  }
 }
 b.group.add(tiles.toMesh(brick(),false));
 let orig=D.surface;
 D.surface=(X,Z,mode=0)=>{
  if(mode===1&&X>-534&&X<-483&&Z>-565&&Z<-549){
   const [u,v]=relative(x,z,a,X,Z),r=u-centre(v);
   if(r< -3.75&&r> -border(v)&&v> -39.8&&v<7.47||r>3.75&&r<6.11&&v> -14.2&&v<5.95)return 'pave'
  }
  return orig(X,Z,mode)
 };
}
export function paintRoad(c){
 const {G,paint}=c;
 const f=(u,v,h=.031)=>G(u+centre(v),v,h);
 for(let s of [1,-1]){
  const x=s*1.83;
  paint.quad(f(x-1.534,-3.868),f(x-1.534,-3.627),f(x+1.534,-3.627),f(x+1.534,-3.868),0xe6e4d7);
  for(let k=0;k<3;k++){
   const t=-23.573-k*.487;
   paint.quad(f(x-1.514,t),f(x-1.514,t+.172),f(x+1.514,t+.172),f(x+1.514,t),0xcdb16c)
  }
  for(let k=0;k<9;k++){
   let u=3.446*s,v=-7.822+k*.691;
   paint.quad(f(u-.088,v),f(u-.088,v+.341),f(u+.088,v+.341),f(u+.088,v),0xd4ad5c)
  }
 }
}
