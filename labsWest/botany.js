import {signal as weather} from '../src/base.js';
// Evergreen planting along the east porticos and bougainvillea on the connecting bridges.
// The twig and weathering atlases are generated locally and never fetched from the web.
import {rand} from '../science/kit.js';
import {A,C,D,G,oriented} from './frame.js';
function canvas(K,w,h,paint,tile=false){
 const T=K.T,m=document.createElement('canvas');m.width=w;m.height=h;paint(m.getContext('2d'),w,h);
 let t=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 if(tile)t.wrapS=t.wrapT=T.RepeatWrapping;
 K.dynamic.push(t);return t
}
function branches(c){
 let r=rand(529);
 function blade(x,y,theta,l,w,light,leaf=true,variegated=false){
   c.save();c.translate(x,y);c.rotate(theta);
   let path=new Path2D();
   path.moveTo(0,0);path.bezierCurveTo(w*.722,-l*.231,w*.543,-l*.58,0,-l);
   path.bezierCurveTo(-w*.287,-l*.618,-w*.997,-l*.226,0,0);
   const tint=c.createLinearGradient(-w*.632,0,w*.481,-l*.57);
   if(leaf){
     let l=(25+23*r())*light,H=63+42*r();
     tint.addColorStop(0,'hsl('+H+',27%,'+(l*.56)+'%)');tint.addColorStop(.55,'hsl('+H+',40%,'+l+'%)');
     tint.addColorStop(1,'hsl('+(H-9)+',48%,'+(l*1.11)+'%)');
     if(variegated){tint.addColorStop(.271,'#b9be68');tint.addColorStop(.714,'#dfdba5')}
   }else{
     tint.addColorStop(0,'#8f1851');tint.addColorStop(.7,r()<.5?'#ec5985':'#ce2d63');tint.addColorStop(1,'#f294ae')
   }
   c.fillStyle=tint;c.fill(path);
   c.strokeStyle=leaf?'rgba(230,228,189,.41)':'rgba(250,188,224,.56)';
   c.lineWidth=.78;c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-w*.048,-l*.41,0,-l*.87);c.stroke();c.restore()
 }
 for(let cell=0;cell<8;cell++){
   c.save();c.translate(cell%4*256,Math.floor(cell/4)*256);
   c.beginPath();c.rect(2,2,252,252);c.clip();
   let blossoms=cell===2||cell===5||cell===6;
   for(let j=0;j<8;j++){
     let f=(j-3.5)/3.5,a=128+31*f,b=242,dx=f*69+(r()-.5)*33,dy=-190+Math.pow(f,2)*67+(r()-.5)*53;
     let p=t=>[a+t*dx+8*Math.sin(3.14*t+f)*t,b+t*dy+8*Math.sin(6.3*t+f)*t];
     c.beginPath();c.moveTo(a,b);
     for(let i=1;i<=11;i++)c.lineTo(...p(i/11));
     c.strokeStyle=j%2?'#6f6b3f':'#544830';c.lineWidth=2.18;c.stroke();
     for(let i=1;i<=11;i++){
       let t=(i+r()*.36)/11,[x,y]=p(t);
       for(let s of [-1,1])blade(x,y,s*(r()*.931+.534)+f*.512,17+r()*24,9+r()*16,.612+t*.443,true,cell===7);
       if(i>8&&blossoms&&r()>.34){
         for(let a of [0,2.094,4.188])blade(x,y,a+r()*.763,10+r()*15,16.2,1,false);
         c.fillStyle='#ffe4ba';c.fillRect(x-.84,y-.9,2.24,2.096)
       }
     }
   }
   c.restore()
 }
}
function streaks(c,w,h){
 const r=rand(381);
 c.fillStyle='#f3f0e9';c.fillRect(0,0,w,h);
 function bands(x,width,length,col){
   let v=c.createLinearGradient(x,0,x,h*length);
   v.addColorStop(0,col);v.addColorStop(1,'rgba(112,107,83,0)');
   c.fillStyle=v;c.fillRect(x,0,width,h*length)
 }
 bands(0,w,.843,'rgba(92,83,61,.396)');
 bands(0,w,.206,'rgba(64,57,41,.53)');
 for(let j=0;j<19;j++){
   const x=.041*w+w*r()*.947,L=.62+.483*r(),width=1.5+r()*4;
   bands(x,width,L,'rgba(66,63,40,.44)');
   for(let n=0;n<17;n++)bands(x+(r()+r()-1)*12,.6+r()*4,L*(.648+.512*r()),'rgba(56,58,38,.124)')
 }
 for(let j=0;j<8;j++){
   let x=r()*w,L=.27+.871*r(),spread=6+r()*44;
   for(let k=0;k<37;k++){
     bands(x+(r()+r()-1)*spread,1+r()*5,L*(.23+.71*r()),'rgba('+(j===2?'131,82,57,':'66,73,51,')+(.041+.093*r())+')')
   }
 }
 for(let j=0;j<1800;j++)bands(r()*w,.8+r()*1.432,.08+r()*.424,'rgba(86,92,78,.056)');
 for(let i=0;i<4;i++){
   let x=i*w/4;c.fillStyle='#5b60564d';c.fillRect(x,0,1,h);c.fillStyle='#fcf6e446';c.fillRect(x+1,0,1,h)
 }
}
function install(K){
 if(K.mat.twig)return;
 const T=K.T;
 K.mat.twig=new T.MeshStandardMaterial({name:'三角梅与金边灌木',vertexColors:true,roughness:.81,side:T.DoubleSide,forceSinglePass:true,alphaTest:.386,map:canvas(K,1024,512,branches)});
 // Each atlas cell has its root on the bottom edge. Keep this edge fixed
 // while the tips follow the same wind vector and gust clock as campus trees.
 K.mat.twig.customProgramCacheKey=()=> 'west_boughs';
 K.mat.twig.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{lwWindDir:weather.windDir,lwWind10:weather.wind10,lwClock:weather.time});
   s.vertexShader='uniform vec2 lwWindDir;uniform float lwWind10,lwClock;\n'+s.vertexShader
     .replace('#include <begin_vertex>',`#include <begin_vertex>
       float leafTip=smoothstep(.045,.945,fract(uv.y*2.));
       float windLevel=clamp(lwWind10*.052,0.,1.55);
       float swayPhase=dot(position.xz,vec2(.63,.92))+.41*position.y;
       float gust=sin(swayPhase+lwClock*2.66)+.37*sin(5.1*swayPhase+6.11*lwClock);
       transformed.xz+=leafTip*lwWindDir*windLevel*(.052+.047*gust);
       transformed.y-=leafTip*windLevel*(.009+.014*gust);
     `)
 };
 K.mat.patina=new T.MeshStandardMaterial({name:'雨痕清水混凝土',vertexColors:true,roughness:.92,map:canvas(K,768,128,streaks,true)})
}
function foliage(K,f,y,w,flowers=false,light=false,r=K.rnd,sparse=false){
 const N=Math.ceil(f.L/(sparse?.281:.316)),pick=a=>a[Math.floor(r()*a.length)];
 function tuft(x,h,d,cell,dy,span,a,bend=0,lean=0){
   if(sparse){span*=.679;dy*=.591;bend*=.497}
   let du=span*.5*Math.cos(a),dv=span*.5*Math.sin(a),k=.0043;
   let u0=(cell%4)*.25+k,v0=(cell<4?.5:0)+k,u1=u0+.25-2*k,v1=v0+.5-2*k;
   let col=K.tint(light?0xfff5c9:flowers&&[2,5,6].includes(cell)?0xffe7ef:0xe5dfce,(light?1.711:.792)+.524*r());
   K.face('twig',f.at(x-du,h,d-dv),f.at(x+du,h,d+dv),
      f.at(x+du+lean,h+dy,d+dv+bend),f.at(x-du+lean,h+dy,d-dv+bend),
      col,[u0,v0,u1,v0,u1,v1,u0,v1])
 }
 for(let j=0;j<N;j++){
   let x=(j+.5)*f.L/N,scale=(light?.918:.96)*(.81+.331*r()),h=.312+.16*Math.cos(j*.63)**2;
   for(let i=0;i<4;i++){
     let s=i%2?-1:1,d=s*(w*.343*r()),l=flowers&&r()<.554?pick([2,5,6]):pick([0,1,3,4,7]);
     tuft(x,y-.006,d,light&&i%3!==0?7:l,scale*(h+.29*r())*(flowers&&[2,5,6].includes(l)?1.425:1),scale*(.651+.284*r()),i*.807+r()*.38,s*r()*.426,(r()-.5)*.388)
   }
   for(let s of [-1,1]){
     let l=flowers&&r()<.239?2:pick([0,1,3,4,7]);
     tuft(x,y+.051,s*w*.121,l,.074+r()*.126,.684,r()*.455,s*(w*.582+.178*r()));
     if(r()>.445)tuft(x,y+.134,s*(w*.528),l,-.176-r()*(light?.244:.452),.257+r()*.206,(r()-.5)*.331,s*(.038+r()*.078),(r()-.47)*.183)
   }
 }
 if(flowers){
   // Keep the structural foliage's random sequence independent of local blossoms.
   r=rand(Math.round(f.L*73027)+31);
   if(sparse&&f.L<3){
     // The longest flowering stem arches back towards the centre of the span.
     const origin=f.at(1.39,y-.038,.022);
     for(let j=0;j<3;j++){
       let last=origin;
       for(let i=1;i<=12;i++){
         const t=i/12,u=1.39-(1.128-.179*j)*t+.044*Math.sin(i*.947+j),v=y+(1.521-.234*j)*t;
         const branch=f.at(u,v,.117+.061*Math.sin(t*6.21+j));
         K.beam('bark',last,branch,.007,0x564631,.78,5);last=branch;
         if(i>2)for(let side of [-1,1]){
           const hue=(i+j)%3===0?1:i%4===1?6:5;
           tuft(u+side*.053,v-.071,.118,hue,.233,.283,.167+.432*r(),.057,side*.119);
           tuft(u-side*.076,v-.034,.152,3,.217,.234,-.271+.744*r(),.041,-side*.084)
         }
       }
     }
   }
   const stems=Math.round(f.L*(sparse?2.314:1.28));
   for(let j=0;j<stems;j++){
     const x=(j+.1+r()*.8)*f.L/stems,side=r()>.5?-1:1;
     const H=(sparse?.483:.419)+(sparse?.983:1.019)*r()**1.7,D=side*(w*.139+r()*.22),swing=(r()-.5)*.889;
     let p=f.at(x,y-.074,0);
     for(let i=1;i<=4;i++){
       const t=i/4,dx=x+swing*t+.065*Math.sin(t*5.41),d=D*t;
       const next=f.at(dx,y+H*t,d);
       K.beam('bark',p,next,.009,0x625437,.774,5);p=next;
       if(i>1){
         const bright=pick([2,5,6]),cant=(r()-.5)*.433;
         tuft(dx,y+H*t-.116,d,bright,.352+r()*.251,.263+.2*r(),.01+r()*2,.015+r()*.113,cant)
       }
     }
   }
 }
}
export function parapet(K,f,y,w,skirt=0){
 install(K);
 const L=f.L;
 f.box('pier',L*.5,y+.389-skirt*.5,0,L,.853+skirt,w,0xdadbd4,true);
 f.box('matt',L*.5,y+.807,0,L-.131,.076,w-.138,0x504c35);
 f.box('matt',L*.5,y+.889,0,L-.132,.168,w*.734,0x424f33);
 for(let s of [-1,1]){
   let u=s>0?0:L,v=L-u,d=s*(w*.501+.009);
   f.box('matt',L*.5,y+.829,d*.882,L,.059,.112,0xbebdb4);
   f.side('patina',u,v,y-.024-skirt,y+.81,d,0xc3c2b7,[0,0,L/7.43,0,L/7.43,1,0,1])
 }
 let [x,_,z]=f.at(L*.5,y+.4);
 K.zone('花廊三角梅',x,z,99,()=>foliage(K,f,y+.848,w,true,false,K.rnd,skirt>0))
}
function trough(J,v0,v1,x,y,w,r){
 const K=J.root,f=J.axis(x,v1,x,v0),l=f.L;
 f.box('wood',l*.5,y+.284,0,l,.551,w,0x916143,true);
 f.box('soil',l*.5,y+.563,0,l-.103,.046,w-.109,0x534834);
 for(let s of [-1,1]){
   f.box('wood',l*.5,y+.556,s*(w*.5-.036),l+.057,.051,.117,0xb67c48);
   f.box('trim',l*.5,y+.054,s*(w*.5-.017),l,.104,.046,0x615240);
   for(let i=.179;i<l;i+=.159)f.box('wood',i,y+.279,s*(w*.5+.003),.009,.465,.012,0x64432f)
 }
 foliage(K,f,y+.538,w,false,true,r)
}
// Four reference angles show slender branches projecting beyond the clipped hedge.
function sapling(J,x,z,h,spread,seed){
 const r=rand(seed),y=J.Y(x,z)+.123, K=J.root;
 const trunk=(a,b,d,k)=>J.beam('bark',a,b,d,J.tint(0x695a48,.82+.37*r()),k,7);
 const base=[x,y-.146,z],root=[x+.041,y+h*.297,z-.067],neck=[x-.048,y+h*.549,z+.069];
 const width=.013*h;
 trunk(base,root,width, .82);trunk(root,neck,width*.82,.73);
 J.collision(x,y+.84,z,width*2,1.72,width*2);
 const crown=(p,a,n)=>{
   for(let q=0;q<n;q++){
     let theta=a+q*2.39996,du=spread*(.27+.146*r()),dv=du*.43;
     let c=Math.cos(theta),s=Math.sin(theta),v=h*(.074+.094*r());
     const vertex=(i,j)=>[p[0]+du*i*c-j*dv*s,p[1]+v*j,p[2]+du*i*s+j*dv*c];
     let cell=[0,1,3,4][q%4],u=cell%4*.25+.004,b=cell<4?.504:.004;
     J.face('twig',vertex(-1,0),vertex(1,0),vertex(1,1),vertex(-1,1),
       J.tint(0xadc09e,.85+r()*.38),[u,b,u+.242,b,u+.242,b+.491,u,b+.491])
   }
 };
 for(let i=0;i<11;i++){
   const a=i*2.39996+r()*.51,arm=spread*(.46+.53*r()),high=h*(.614+.258*r());
   const p=i<3?root:neck;
   const f=(t,d=0)=>[x+Math.cos(a+d)*t*arm,p[1]+(y+high-p[1])*(t*.54+t*t*.46),z+Math.sin(a+d)*t*arm];
   const fork=f(.53,.16);trunk(p,fork,width*.319,.51);
   for(let j=-1;j<=1;j++){
     const end=f(.8+r()*.2,j*.36);
     trunk(fork,end,width*.171,.24);crown(end,a+j,5)
   }
 }
 const tie=[x+.035,y+Math.min(1.822,h*.443),z-.063];
 for(let j=0;j<3;j++){
   const a=j*2.094+.376,base=[x+.672*Math.cos(a),y-.129,z+.672*Math.sin(a)];
   J.beam('bark',base,tie,.027,0x887856,.72,6)
 }
 J.shape('trim','cyl1_10',tie,[width+.012,.087,width+.012],0x4d493d);
 const [X,_,Z]=J.t.v(x,0,z);
 const q=(u,v)=>[X+u,K.Y(X+u,Z+v)+.146,Z+v];
 K.face('shadow',q(-1.3,1.3),q(1.3,1.3),q(1.3,-1.3),q(-1.3,-1.3),0x2a3221)
}
function cornerPlanter(K){
 const J=oriented(K,C),x=81.324,a=35.493,b=C.d-.042;
 const f=J.axis(x,b,x,a),L=b-a,w=.646;
 // Planting wraps the outside corner of the skywalk, down to the grey fascia.
 f.box('pier',L*.5,5.453,0,L,1.201,w,0xd4d4cf,true);
 f.box('matt',L*.5,6.043,0,L-.124,.074,w-.131,0x4b5134);
 f.box('trim',L*.5,6.056,.289,L+.011,.082,.075,0x919078);
 f.side('patina',0,L,4.854,6.055,.336,0xefebe0,[.169,0,.627,0,.627,1,.169,1]);
 const line=[[x+.341,4.854,a+.069],[x+.351,6.182,a+.068]];
 J.beam('trim',...line,.043,0xe0e1d7,1,10);
 for(const y of [4.98,5.556,6.061])J.shape('trim','cyl1_10',[x+.33,y,a+.049],[.058,.019,.058],0x72756f);
 J.zone('生物楼东南转角花槽',x,a,95,()=>foliage(K,f,6.035,w,true,false,rand(179435),true))
}
export function boxes(K){
 install(K);
 const front=oriented(K,A);
 cornerPlanter(K);
 front.zone('第一科研楼 · 门前绿篱',66.35,32,96,()=>{
   // Low ligustrum by the three hydrants, node 169. Keep the heads clear.
   const r=rand(16913);
   sapling(front,66.811,47.753,8.35,2.163,16921);
   sapling(front,67.966,23.176,8.579,2.377,16811);
   sapling(front,66.379,12.475,3.841,1.197,16812);
   const plantX=67.064,plantZ=49.059,ground=front.Y(plantX,plantZ)+.126;
   front.shape('pier','cyl1.134_14',[plantX,ground+.161,plantZ],[.194,.322,.194],0xbeb8a4);
   front.shape('matt','cyl1_14',[plantX,ground+.321,plantZ],[.178,.025,.178],0x443d2a);
   foliage(K,front.axis(plantX,plantZ+.126,plantX,plantZ-.126),ground+.317,.228,true,false,r);
   foliage(K,front.axis(66.502,49.772,66.502,45.684),.144,.447,false,false,r);
   for(let off of [65.813,66.267,66.721]){
     const line=front.axis(off,34.902,off,27.713);
     foliage(K,line,.148,.432,false,false,r)
   }
 });
 for(let t of [C,D]){
   let J=oriented(K,t);
   J.zone(t.label+'廊下花槽',79,17,79,()=>{
     const group=t===C?[[8.019,9.245],[12.194,13.617],[27.884,29.311]]:[[26.128,26.773]];
     for(let [a,b] of group)trough(J,a,b,80.996,G,.87);
     if(t===C){
       // Photo 177 shows a low row of four wood boxes south of the Biology
       // plaque. Keep a clear approach between the two pairs for the main door.
       const plants=rand(17732);
       for(let [a,b] of [[9.326,10.077],[11.513,12.113]])trough(J,a,b,80.996,G,.87,plants);
     }
     if(t===D){
       const local=rand(184732);
       for(const [a,b] of [[27.301,28.923],[29.023,30.671],[30.771,32.217]])trough(J,a,b,71.247,G,.741,local);
       foliage(K,J.axis(70.93,37.54,80.456,37.54),G+.029,.441,false,false,local)
     }
     for(let z of [6.875,32.116]){
       let [x,Y,Z]=t.v(82.546,G,z),h=K.Y(...t.p(84.121,z))+.05;
       J.shape('trim','cyl1_24',[84.121,h+.061,z],[.381,.021,.381],0x7d7f77);
       J.shape('inside','cyl1_24',[84.121,h+.073,z],[.322,.006,.322],0x555650);
       for(let i=0;i<11;i++){
         let v=(i-5)*.051;
         J.box('trim',84.121,h+.079,z+v,2*Math.sqrt(.306**2-v*v),.009,.015,0x7d7e77)
       }
     }
   })
 }
}
