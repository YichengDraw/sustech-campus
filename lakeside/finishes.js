import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {texture} from '../gym/frame.js';
import {seedRand,PI,TAU,p3,at,distance,yaw} from '../center/kit.js';
export const ivory=0xede8d8,render=0xddd9cc,iron=0x343d3d,glassBlue=0x6d9299,white=0xf4f2ea,clay=0xa2684e;
function louver(c,w,h) {
 const rng=seedRand(772),n=12,step=w/n;
 for(let i=0;i<n;i++){
  const left=step*i+2;
  const g=c.createLinearGradient(left,0,left+step*.74,0);
  g.addColorStop(0,'#6a5038');g.addColorStop(.15,'#896947');
  g.addColorStop(.36,'#c9a880');g.addColorStop(.88,'#ad8862');g.addColorStop(1,'#936f51');
  c.fillStyle=g;c.fillRect(left,0,step*.69,h);
  for(let j=0;j<8;j++){
   c.fillStyle='rgba(59,20,12,'+rng()*.114+')';
   c.fillRect(left+rng()*(step*.58),rng()*h,1.8,rng()*451);
  }
  if(i%2)c.clearRect(left-.02,.386*h,step*.86,.192*h);
 }
 c.fillStyle='#845745';
 for(let y of [.012,.381,.58,.988])c.fillRect(0,y*h,w,3);
}
function ironwork(c,w,h){
 for(let i=0;i<16;i++){
  c.fillStyle='#b0b7b6';c.fillRect(i*w/16,0,4.7,h);c.fillStyle='#e3ece9';c.fillRect(i*w/16+.3,0,1.22,h);
 }
 c.fillStyle='#d9e1df';for(let y of [0,h-7])c.fillRect(0,y,w,7);
}
function ac(c,w,h){
 c.fillStyle='#e7e6db';c.fillRect(0,0,w,h);
 c.fillStyle='#c3c6bc';c.fillRect(8,9,336,h-18);
 c.fillStyle='#8e938d';c.fillRect(12,12,331,h-24);
 c.fillStyle='#d7dbd0';c.fillRect(15,15,324,h-30);
 c.fillStyle='#5a6260';c.beginPath();c.arc(178,h/2,h*.426,0,TAU);c.fill();
 for(let i=0;i<4;i++){
  c.save();c.translate(178,h/2);c.rotate(i*PI*.5);
  c.fillStyle='#7b8380';c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-105,-61,-49,-147,60,-119);c.bezierCurveTo(33,-96,44,-31,0,0);c.fill();c.restore();
 }
 c.strokeStyle='#b9bbb8';c.lineWidth=1.96;
 for(let r=39;r<h*.438;r+=7.3){c.beginPath();c.arc(178,h/2,r,0,TAU);c.stroke();}
 for(let a=0;a<TAU;a+=PI/12){
  c.beginPath();c.moveTo(178,h/2);c.lineTo(178+Math.cos(a)*h*.422,h/2+Math.sin(a)*h*.422);c.stroke();
 }
 c.fillStyle='#d7d6ce';c.beginPath();c.arc(178,h/2,34,0,TAU);c.fill();
 c.fillStyle='#dddcd2';c.fillRect(358,10,w-367,h-20);c.fillStyle='#d5593f';c.fillRect(380,47,63,15);
 c.fillStyle='#8d9793';c.fillRect(380,67,86,3);c.fillRect(380,74,79,4);
}
function panel(c,w,h){
 c.fillStyle='#aaaeb0';c.fillRect(0,0,w,h);
 for(let x=0;x<6;x++)for(let y=0;y<12;y++){
  const a=x*w/6,b=y*h/12;c.fillStyle=(x+y*7)%4===0?'#33465f':'#293a51';c.fillRect(a+1,b+1,w/6-2,h/12-2);
  c.fillStyle='#435566';for(let i=1;i<6;i++)c.fillRect(a+i*w/36,b+1,.94,h/12-2);
 }
 c.strokeStyle='#d3dadb';c.lineWidth=9;c.strokeRect(0,0,w,h);
}
function shade(c,w,h){
 const rng=seedRand(734);
 c.fillStyle='#efefee';c.fillRect(0,0,w,h);
 for(let i=0;i<100;i++){c.fillStyle='rgba(100,72,37,'+rng()*.075+')';c.fillRect(rng()*w,0,1.4,h);}
 for(let i=0;i<56;i++){c.fillStyle='rgba(100,72,37,'+rng()*.063+')';c.fillRect(0,rng()*h,w,.9);}
}
function curtainGeometry(){
 const g=new T.PlaneGeometry(1,1,19,2);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),fold=Math.cos(x*TAU*6+.178*y);
  p.setXYZ(i,x*(.97-.063*y),y+(.5-y)*.008*fold,fold*.022+.021*Math.sin(TAU*x*1.64)*(.5-y));
 }
 g.computeVertexNormals();return g;
}
function porcelain(c,w,h){
 const r=seedRand(4197);
 c.fillStyle='#a3a7a2';c.fillRect(0,0,w,h);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const x=i*w/4,y=j*h/4,v=Math.floor(244+r()*7);
  c.fillStyle='rgb('+v+','+v+','+(v-1)+')';c.fillRect(x+.8,y+.8,w/4-1.6,h/4-1.6);
  c.fillStyle='#ffffff8c';c.fillRect(x+.8,y+.9,w/4-1.6,1.17);
  for(let t=0;t<130;t++){
   c.fillStyle='rgba(56,49,42,'+(.005+r()*.047)+')';c.fillRect(x+r()*w/4,y+r()*h/4,.76+r()*1.47,.61+r()*1.27);
  }
 }
}
function pad(g,w,h,d,r,pleat=0){
 const geo=new RoundedBoxGeometry(w,h,d,g,r),a=geo.attributes.position;
 for(let i=0;i<a.count;i++){
  const x=a.getX(i)/w,y=a.getY(i)/h,z=a.getZ(i)/d;
  const puff=.24*Math.max(0,(.25-x*x)*(.25-z*z)*16);
  const wave=pleat*(Math.sin(x*23+z*4)*Math.sin(z*18)+.24*Math.cos(z*32+x*12));
  a.setXYZ(i,x,y*(1+puff+wave),z);
 }
 return geo;
}
// Pack by measured width. A single ideograph on a vertical sign needs
// only a fraction of the space occupied by a full bilingual title.
function labels(atlas){
 const c=atlas.ctx;
 if(!c)return;
 let rows=[];
 atlas.label=(text,col='#f7f5ee',bg='',fs=52)=>{
  const key=[text,col,bg,fs].join('|');
  if(atlas.lookup.has(key))return atlas.lookup.get(key);
  c.font='600 '+Math.min(57,Math.floor(fs*1.122))+'px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  c.fillStyle=col;c.textBaseline='middle';c.textAlign='center';
  const width=bg?546:Math.min(578,Math.ceil(c.measureText(text).width)+10);
  const height=68,step=74;
  let j=rows.findIndex(x=>x+width<2043);
  if(j<0){j=rows.length;rows.push(5);}
  const x=rows[j],y=5+j*step;
  rows[j]+=width+8;
  if(y+height>2047)throw Error('湖畔标识图集没有空位');
  if(bg){c.fillStyle=bg;c.fillRect(x-1,y-1,width+2,height+2);}
  c.fillStyle=col;
  c.fillText(text,x+width/2,y+height/2,width-8);atlas.tex.needsUpdate=true;
  const uv=[[x,y+height],[x+width,y+height],[x+width,y],[x,y]].map(([x,y])=>[x/2048,1-y/2048]);
  atlas.lookup.set(key,uv);return uv;
 };
}
export function finishes(k){
 labels(k.atlas);
 // Each label occupies its measured portion of the glyph sheet. Fit the
 // aspect ratio inside the panel and keep the baseline centered.
 const label=k.sign.bind(k);
 k.sign=(a,b,y,h,text,color='#fff6e6',bg='',font=52)=>{
  if(!bg){
   const q=k.atlas.label(text,color,bg,font);
   const ratio=(q[1][0]-q[0][0])/(q[3][1]-q[0][1]);
   const w=distance(a,b),f=Math.min(1,h*ratio*1.125/w);
   if(w<.002)return;
   h=Math.min(h,w/ratio*1.15);label(at(a,b,(1-f)*.5),at(a,b,(1+f)*.5),y,h,text,color,bg,font);
  }else label(a,b,y,h,text,color,bg,font);
 };

 const tex=(name,srgb=false)=>{
  if(!k.assets[name]||typeof document==='undefined')return null;
  const t=new T.TextureLoader().load(k.assets[name]);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  if(srgb)t.colorSpace=T.SRGBColorSpace;
  return t;
 };
 const standard=(name,args)=>k.mm[name]=new T.MeshStandardMaterial(args);
 const blend=tex('plaster.jpg',true),bump=tex('plasterN.jpg');
 const plaster=standard('stucco',{roughness:.86,side:T.DoubleSide,metalness:.012,map:blend,normalMap:bump,normalScale:new T.Vector2(.13,.13)});
 if(blend){
  plaster.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
   'vec3 plasterBase=texture2D(map,vMapUv).rgb*vec3(3.27,3.52,4.2); diffuseColor.rgb*=mix(vec3(.92),plasterBase,.29);');
  plaster.customProgramCacheKey=()=>'lake thin stucco';
 }
 k.geos.pillow=pad(5,.426,.146,.683,.069,.052);
 k.geos.mattress=pad(2,1.958,.113,.911,.039,.005);
 k.geos.quilt=pad(3,.59,.057,.806,.027,.047);
 standard('porcelain',{roughness:.4,metalness:.061,map:texture(1024,1024,porcelain),side:T.DoubleSide});
 standard('louver',{roughness:.61,metalness:.09,side:T.DoubleSide,map:texture(512,1024,louver),alphaTest:.31,alphaToCoverage:true});
 standard('ironwork',{roughness:.48,metalness:.42,side:T.DoubleSide,map:texture(512,256,ironwork),alphaTest:.379});
 standard('ac',{roughness:.82,metalness:.06,map:texture(512,348,ac)});
 standard('cloth',{roughness:.96,side:T.DoubleSide,map:texture(256,384,shade)});
 standard('pv',{roughness:.23,metalness:.47,map:texture(256,512,panel)});
 standard('pane',{roughness:.259,metalness:.56,envMapIntensity:.67});
 standard('brushed',{roughness:.43,metalness:.48});
 standard('warmPane',{roughness:.306,metalness:.4,envMapIntensity:.64,emissive:0xffc68e,emissiveIntensity:.017});
 standard('litShade',{roughness:.9,side:T.DoubleSide,map:k.mm.cloth.map,emissive:0xffce89,emissiveIntensity:.017});
 k.geos.screen=new T.PlaneGeometry(1,1);k.geos.curtain=curtainGeometry();k.geos.pvFace=new T.PlaneGeometry(1,1).rotateX(-PI/2);
 k.updaters.push((dt,t,cam,night)=>{k.mm.warmPane.emissiveIntensity=.017+night*.397;k.mm.litShade.emissiveIntensity=.012+night*.687;});
}
export function screen(f,x,y,z,w,h,c,m='louver',dir=1,cast=false,type='screen'){
 f.k.primitive(type,f.p(x,z),y,w,h,1,c,m,f.a+(dir<0?PI:0),cast);
}
export function balustrade(k,a,b,y,h=1.105,opts={}){
 const l=distance(a,b);if(l<.021)return;
 const col=opts.color||iron;
 if(opts.collision!==false)k.barrier(a,b,y,h,.083);
 k.wall(a,b,y+h-.043,.049,.052,col,'alum');
 k.wall(a,b,y+.043,.019,.027,col,'alum');
 const f=l/1.83;
 k.face([p3(a,y+.044),p3(b,y+.044),p3(b,y+h-.035),p3(a,y+h-.035)],col,'ironwork',[[0,0],[f,0],[f,1],[0,1]]);
 const n=Math.ceil(l/1.79),angle=yaw(a,b);
 for(let i=0;i<=n;i++)k.box(at(a,b,i/n),y+h/2,.029,h,.037,col,'alum',angle);
}
