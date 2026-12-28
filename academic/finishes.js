import {stonework} from './forecourt.js';
import {brickReturns} from './details.js';
import {closedRooms} from '../science/rooms.js';
import {workplace} from '../engineering/workday.js';
import {rand} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
import {textiles} from '../engineering/furnishings.js';
import {mid,plane} from './fabric.js';

export function finishes(k){
 const {mat,T,materials}=k;
 textiles(k);
 const pile=mat.carpet.onBeforeCompile;
 mat.carpet.onBeforeCompile=(s,r)=>{pile(s,r);s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>", "#ifdef USE_MAP\n diffuseColor.rgb*=.273+texture2D(map,vMapUv).rgb*.243;\n #endif")};
 mat.carpet.customProgramCacheKey=()=>"academic-office-carpet";
 mat.pier.side=T.DoubleSide;
 mat.glass.color.setHex(0xdee4e6);mat.glass.envMapIntensity=.72;
 mat.window.opacity=.299;mat.window.envMapIntensity=.682;
 closedRooms(k,{tint:[.813,.958,1.016],sky:.745,transmission:1.048,occupied:.727});
 workplace(k,{lights:.86,fraction:.792,close:18.41,last:22.78});
 mat.letters=new T.MeshStandardMaterial({map:mat.sign.map,vertexColors:true,
  name:'浮雕字',roughness:.496,metalness:.285,alphaTest:.41,side:T.DoubleSide});
 const random=rand(1225);
 const tex=[];
 function spawn(size,fn,SRGB=true){
   const node=document.createElement('canvas');node.width=node.height=size;
   const p=node.getContext('2d');fn(p,size);
   const t=new T.CanvasTexture(node);if(SRGB)t.colorSpace=T.SRGBColorSpace;
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;tex.push(t);return t
 }
 function noise(p,size,delta=8){
   const packed=p.getImageData(0,0,size,size),v=packed.data;
   for(let j=0;j<v.length;j+=4){
     const s=(random()+random()-1)*delta;v[j]+=s;v[j+1]+=s;v[j+2]+=s
   }
   p.putImageData(packed,0,0)
 }
 function standard(id,name,options,units=[4,4],cast=true){
   const m=mat[id]=new T.MeshStandardMaterial({name,vertexColors:true,roughness:.735,metalness:.023,...options});
   m.userData.cast=cast;m.userData.units=units;return m
 }
 stonework(k,spawn,noise,standard);
 // Fine lacquer grain breaks up broad lamp reflections on the boardroom tables.
 const pore=spawn(512,(p,n)=>{
   const r=rand(37112);
   p.fillStyle='#bdbdbd';p.fillRect(0,0,n,n);
   for(let i=0;i<1651;i++){
      const x=n*r(),y=n*r(),d=r()*69+11;
      const gray=124+Math.floor(98*r());
      p.strokeStyle='rgba('+gray+','+gray+','+gray+',.377)';
      p.lineWidth=.472+r()*.726;
      p.beginPath();p.moveTo(x,y);p.bezierCurveTo(x-.85,y+d*.34,x+1.172,y+d*.76,x,y+d);p.stroke();
   }
   noise(p,n,9)
 },false);
 mat.auburn.roughness=.51;mat.auburn.roughnessMap=pore;
 mat.auburn.bumpMap=pore;mat.auburn.bumpScale=.00142;
 const metal=spawn(512,(p,n)=>{
   for(let j=0;j<8;j++){
     const x=j*64,b=223+Math.floor(random()*21);
     const g=p.createLinearGradient(x,0,x+64,0);
     for(let [x,c] of [[0,110],[.028,161],[.074,255],[.13,b-21],[.31,b],[.596,b+5],[.968,b-3],[1,130]])g.addColorStop(x,'rgb('+c+','+c+','+c+')');
     p.fillStyle=g;p.fillRect(x,0,64,n)
   }
   noise(p,n,6)
 });
 const seams=spawn(512,(p,n)=>{
   for(let j=0;j<8;j++){
     let x=j*64;
     for(let [l,w,c] of [[0,2,'#858585'],[2,3,'#ffffff'],[5,3,'#585858'],[8,56,'#393939']]){
       p.fillStyle=c;p.fillRect(x+l,0,w,n)
     }
   }
 },false);
 standard('lock','双折咬缝',{roughness:.43,metalness:.41,side:T.DoubleSide});
 standard('raisedType','拉丝钛字',{side:T.DoubleSide,metalness:.38,roughness:.37});
 standard('zinc','深灰立边咬合屋面',{map:metal,bumpMap:seams,bumpScale:.013,metalness:.374,roughness:.401,side:T.DoubleSide},[3.62,5.6]);
 const tiled=spawn(512,(p,n)=>{
   p.fillStyle='#757575';p.fillRect(0,0,n,n);
   for(let i=0;i<6;i++)for(let j=0;j<6;j++){
     let h=Math.floor(227+random()*22);
     p.fillStyle='rgb('+h+','+h+','+(h+1)+')';
     p.fillRect(i*n/6+1.2,j*n/6+1.2,n/6-1.32,n/6-1.32)
   }
   noise(p,n,4)
 });
 standard('eve','檐下铝板',{map:tiled,metalness:.375,roughness:.352,side:T.DoubleSide},[5.4,5.4]);
 const tile=spawn(512,(p,n)=>{
   p.fillStyle='#888989';p.fillRect(0,0,n,n);
   for(let j=0;j<10;j++)for(let i=-1;i<5;i++){
     let x=Math.floor((i+(j%2)*.5)*n/5),y=Math.floor(j*n/10);
     let h=Math.floor(222+random()*26);
     p.fillStyle='rgb('+h+','+(h+2)+','+(h+2)+')';
     p.fillRect(x+.6,y+.74,n/5-.94,n/10-.82);
     p.fillStyle='#ffffff';p.fillRect(x+1,y+.86,n/5-1.4,.84)
   }
   noise(p,n,24)
 });
 standard('flag','细凿灰石',{map:tile,bumpMap:tile,bumpScale:.007,roughness:.784},[3.2,3.2],false);
 const fret=spawn(512,(p,n)=>{
   for(let j=0;j<8;j++)for(let i=-1;i<4;i++){
     const x=128*(i+(j%2)*.5),y=j*64;
     const shade=.813+random()*.122;
     for(let [a,b,h,d,c] of [[0,2,93,62,135],[0,2,92,57,257],[0,8,91,51,237],[0,53,91,6,189],[92,3,2,52,119]]){
       let l=Math.min(255,Math.floor(shade*c));
       p.fillStyle='rgb('+l+','+l+','+(l-4)+')';p.fillRect(x+a,y+b,h,d)
     }
   }
   noise(p,n,14)
 });
 brickReturns(standard('screenBrick','镂空砖屏',{map:fret,alphaTest:.35,side:T.DoubleSide},[1.528,1.04]));
 const basalt=spawn(512,(p,n)=>{
   p.fillStyle='#6b6c6c';p.fillRect(0,0,n,n);
   for(let i=0;i<13;i++)for(let j=-1;j<8;j++){
     const x=i*n/13,y=(j+.5*(i%2))*n/8,w=n/13,h=n/8;
     let l=Math.floor(153+random()*89);
     p.fillStyle='rgb('+l+','+(l+4)+','+(l+6)+')';p.fillRect(x+.8,y+.9,w-1.47,h-1.53);
     p.fillStyle='#dfdedf';p.fillRect(x+1,y+1,w-1.82,1.4);
     for(let a=1;a<6;a++)for(let b=1;b<8;b++){
       p.fillStyle='rgba(36,36,36,.25)';p.fillRect(x+a*w/6-1.5,y+b*h/8-1.55,3.01,3.18)
     }
   }
   noise(p,n,23)
 });
 standard('moonrock','灰色方石',{map:basalt,bumpMap:basalt,bumpScale:.014,side:T.DoubleSide},[2.6,2]);
 const pool=standard('pool','浅池水面',{transparent:true,opacity:.642,depthWrite:false,side:T.DoubleSide,
   roughness:.102,metalness:.262,envMapIntensity:1.26,forceSinglePass:true},[5,5],false);
 pool.userData.order=1;
 const clockTime={value:0};k.clockTime=clockTime;
 pool.onBeforeCompile=s=>{
   s.uniforms.dewTime=clockTime;
   s.vertexShader='varying vec3 dewPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n dewPos=position;');
   s.fragmentShader='varying vec3 dewPos;uniform float dewTime;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     float u=dewPos.x+dewPos.z*.19;
     float v=dewPos.z+dewPos.x*.14;
     float tm=dewTime;
     vec2 offset=.021*vec2(sin(u*9.91+tm*.80+sin(v*2.94))+.8*sin(u*18.71+v*8.14-tm*1.15),
                      cos(v*15.71+u*1.25+tm*1.01)+.61*cos(v*6.27+u*3.74-tm*.963));
     normal=normalize(normal+mat3(viewMatrix)*vec3(offset.x,0.,offset.y));
   `)
 };
 pool.customProgramCacheKey=()=>'office-court-water';
 const release=materials.dispose;
 materials.dispose=()=>{release();for(let t of tex)t.dispose()};
 return signs(k)
}
function signs(k){
 const {sticker}=k.materials;
 function letters(c,text,x,y,size,width,font=CN,color='#ffffff',weight=650){
   c.font=weight+' '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';
   c.fillStyle=color;c.fillText(text,x,y,width)
 }
 function plate(f,x,y,d,w,h,t,sub='',dark=false,n=320,m=99){
   const tx=sticker('AP'+t+sub+dark,n,m,(c,W,H)=>{
     c.fillStyle=dark?'#433b34':'#edece5';c.fillRect(0,0,W,H);
     c.fillStyle=dark?'#ca9858':'#9a6746';c.fillRect(0,0,W*.046,H);
     letters(c,t,W*.511,H*(sub?.38:.514),H*(sub?.419:.635),W*.877,CN,dark?'#f6ecda':'#342f2b',610);
     if(sub)letters(c,sub,W*.516,H*.779,H*.22,W*.866,CN,dark?'#dfd7c5':'#615951',450)
   });
   f.box('trim',x,y,d,w+.006,h+.016,.047,0x605d52);
   f.side('sign',x-w*.5,x+w*.5,y-h*.5,y+h*.5,d+.025,0xffffff,tx)
 }
 function text(f,x,y,d,w,h,t,col=0x333132,{font=CN,n=768,m=105,bold=690,shadow=true,depth=.052}={}){
   const tx=sticker('AL'+t,n,m,(c,W,H)=>letters(c,t,W*.502,H*.479,H*.866,W*.995,font,'#ffffff',bold));
   if(shadow)f.side('letters',x-w*.5-.018,x+w*.5-.018,y-h*.5-.026,y+h*.5-.026,d+.002,0x282621,tx);
   if(depth>.015)f.side('letters',x-w*.5,x+w*.5,y-h*.5-.008,y+h*.5-.008,d+depth*.5,k.tint(col,.735),tx);
   f.side('letters',x-w*.5,x+w*.5,y-h*.5,y+h*.5,d+depth,col,tx)
 }
 return {plate,text,letters}
}
