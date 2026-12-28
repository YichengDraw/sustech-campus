import {northArcade} from './colonnade.js';
import {PI,TAU,clamp} from './kit.js';
import {CN} from './materials.js';

const y=.067;
export function garden(k){
 const {box,block,axis,face,floor,tint,rnd,pick,shape,collision,seat,spawn,beam,zone,uv}=k;
 const cement=0xc1b8a5,steel=0x354341,leaf=0x486521;
 function pad(x0,z0,x1,z1,color=0xc5bfb1,th=y){
   floor('pave',x0,z0,x1,z1,th,color,4.2,4.2);
   collision((x1+x0)*.5,(th-.132)*.5,(z1+z0)*.5,x1-x0,th+.132,z1-z0)
 }
 function pave(){
   pad(0,-4.75,113.65,0,0xb0ac9f);
   pad(0,0,113.65,31.1,0xaba493);
   pad(26.14,31.1,55.59,170.8,0xa7a291);
   pad(55.59,31.1,88.98,142.97,0xcac6b6);
   pad(88.98,31.1,113.65,142.97,0xa19e91);
   pad(55.59,142.97,79.23,170.8,0xc7c2b2);
   pad(2,170.8,79.23,199.48,0xb2aa9b);
   // Close only the skew portal. The entrance paving south of this edge belongs to the main scene.
   face('pave',[79.23,y,174.25],[95.06,y,142.97],[79.23,y,142.97],[79.23,y,170.8],0xbcb5a6,[0,0,3.76,7.448,0,7.448,0,.822]);
   const triangle=new k.T.BufferGeometry();
   triangle.setAttribute('position',new k.T.Float32BufferAttribute([79.23,y,174.25,95.06,y,142.97,79.23,y,142.97],3));
   const ramp=new k.T.Mesh(triangle);ramp.visible=false;k.group.add(ramp);k.out.colliders.push({mesh:ramp});
   for(let x of [58.16,69.05,75.4,86.368]){
     box('trim',x,.071,84.59,.037,.011,116.23,0x76786b)
   }
   // Stone joints extend through the open northern and southern porticos.
   for(let z of [-2.39,31.32,64.56,77.1,88.92,94.27,104.34,122.44,137.1,149.95]){
     const x0=z<118?56:28,x1=z<143?88.92:76.81;
     box('trim',(x0+x1)*.5,.07,z,x1-x0,.009,.051,0x858477)
   }
   for(let i=0;i<6;i++){
     const x=14.17+i*1.021;
     floor('brick',x,-5.44,x+1.021,171.06,.078,i===2||i===3?0xd9b36d:0x915148,2.31,3.31);
   }
   for(let x of [13.97,20.46])floor('pave',x-.16,-5.42,x+.16,170.94,.082,0xc4baa2,3.45);
   collision(17.197,.023,82.9,6.69,.106,176.49);
   floor('pave',20.64,31.1,26.14,170.8,.058,0xbcb5a5,4.2,4.2);
   floor('brick',19.22,126.44,54.05,139.51,.078,0x925c48,2.32,3.2);
   floor('brick',18.86,132.28,55.49,133.71,.083,0xd9b77b,2.32,3.2);
   floor('brick',18.57,199.5,26.85,213.32,.061,0xa76550,2.32,3.2);
   collision(22.687,.022,206.08,8.29,.076,13.21);
   for(let z of [32.51,71.16,110.37,144.23,167.66]){
     let x0=z<100?-2.01:2.45;
     if(z===144.23)x0=10.61;
     floor('pave',x0,z-1.79,26.61,z+1.79,.079,0xbeb7a6,3.4)
   }
   for(let u of [69.29,69.77,70.25,74.09,74.57,75.05]){
     floor('soil',u-.055,-4.66,u+.055,5.93,.077,0x506324)
   }
   for(let [x,z,w,d] of [[55.55,30.68,33.5,1.41],[27.06,32,1.44,138.42],[88.96,31.1,1.41,111.7],[55.1,31.17,1.34,110.7]]){
     floor('shadow',x,z,x+w,z+d,.082,0x25241d,w,d,0,0)
   }
 }
 function dim(x,z,w,d,h=.087,c=0x1a2219){
   floor('shadow',x-w*.5,z-d*.5,x+w*.5,z+d*.5,h,c,w,d,0,0)
 }
 function stalk(x,z,base,h,w,color,pitch=0){
   const a=rnd()*TAU,c=Math.cos(a),s=Math.sin(a);
   const m=h*pitch;
   face('leaf',[x-c*w,base,z-s*w],[x+c*w,base,z+s*w],
     [x+c*w-s*m,base+h,z+s*w+c*m],[x-c*w-s*m,base+h,z-s*w+c*m],color)
 }
 function support(x,z,height=1.66,r=1){
   for(let i=0;i<3;i++){
     const a=i*TAU/3+.27,b=[x+r*Math.cos(a),y+.01,z+r*Math.sin(a)];
     beam('bark',b,[x+.056*Math.cos(a),height,z+.056*Math.sin(a)],.037,0xcfbc99,.8);
     beam('trim',[x,y+height*.93,z],[x,y+height*.93+.071,z],.125,0x5b543b)
   }
 }
 function tree(x,z,h,w,young=true){
   const [u,ground,v]=k.world(x,y-.029,z);
   const type=young?Math.floor(rnd()*3):1;
   (k.out.extraTrees||=[]).push([u,v,type,h,clamp(w/(h*.39),.63,1.02),ground,true]);
   dim(x,z,w*1.91,w*1.52,.161);
   if(young)support(x,z,1.42+rnd()*.612,.744+.35*rnd());
 }
 function hedge(x,z,xx,zz,h=.392,tone=leaf,run=0){
   const width=xx-x,depth=zz-z;
   if(Math.min(width,depth)<.05)return;
   block('green',x,z,xx,zz,.096,h,tint(tone,.54));
   const n=Math.max(2,Math.ceil(Math.max(width,depth,run)/.339));
   for(let i=0;i<n;i++)for(let j=0;j<3;j++){
     const u=x+width*(width>depth?(i+rnd())/n:(j+rnd())/3);
     const v=z+depth*(width>depth?(j+rnd())/3:(i+rnd())/n);
     const length=.265+rnd()*.185;
     stalk(u,v,h-.239,length,.204,tint(tone,.783+rnd()*.72),.58);
   }
 }
 function gardenBed(x,z,xx,zz,red=false,benchside=0){
   // Trim just the two planting beds bordering the glazed north wall.
   // Keep the original plant counts and random stream for all downstream trees.
   const plan=zz-z;
   if(z>=77.17&&z<77.21)zz=83.42;
   const w=xx-x,d=zz-z;
   block('soil',x+.031,z+.031,xx-.031,zz-.031,y,.14,red?0x53392d:0x586c28);
   for(let u of [x,xx])box('pave',u,.113,z+d*.5,.1,.097,d+.118,cement);
   for(let v of [z,zz])box('pave',x+w*.5,.113,v,w,.097,.112,cement);
   const color=red?0x395822:0x4c6c1d;
   hedge(x,z,x+.56,zz,.372,color,plan);
   hedge(xx-.56,z,xx,zz,.372,color,plan);
   hedge(x+.56,z,xx-.56,z+.54,.371,color);
   hedge(x+.56,zz-.54,xx-.56,zz,.361,color);
   if(red){
     const q=0x862940;
     for(let i=0;i<(w-1)*(d-1)*13;i++){
       const u=x+.45+rnd()*(w-.9),v=z+.48+rnd()*(d-.94);
       const h=.29+rnd()*.29;
       stalk(u,v,.131,h,.247,tint(q,.72+rnd()*.67),.64);
       if(i%9===0){
         const c=pick([0xc9364c,0xe65c52,0xe98764]);let p=[u,h+.135,v];
         for(let m=0;m<3;m++){
           const a=m*TAU/3,dx=.087*Math.cos(a),dz=.087*Math.sin(a);
           face('bloom',p,[u+dx*.45-dz*.44,h+.173,v+dz*.45+dx*.44],[u+dx,h+.186,v+dz],[u+dx*.63+dz*.44,h+.149,v+dz*.63-dx*.44],c)
         }
       }
     }
   }else{
     for(let i=0;i<w*plan*3.8;i++)stalk(x+.43+rnd()*(w-.86),z+.47+rnd()*(d-.94),.137,.115+.155*rnd(),.163,tint(0x6b8534,.78+rnd()*.688),.83)
   }
   collision(x+w*.5,.214,z+d*.5,w-.075,.288,d-.056);
   if(benchside){
     const u=benchside<0?x-.338:xx+.338;
     let len=Math.min(3.36,d-.481);
     for(let v=z+3;v<zz-.96;v+=8.5){
       bench(u,v,len,benchside);
     }
   }
 }
 function bench(x,z,len,sgn=1){
   for(let v of [z-len*.42,z+len*.42])box('pave',x,.279,v,.666,.402,.264,0xb5b0a4);
   box('steel',x,.41,z,.374,.112,len-.11,0x404a46);
   for(let i=0;i<5;i++){
     box('wood',x+(i-2)*.131,.498,z,.115,.082,len,tint(0xb88857,.916+rnd()*.123));
   }
   dim(x,z,1.13,len+.42);
   collision(x,.299,z,.629,.477,len);
   const n=Math.floor(len/.735);
   for(let i=0;i<n;i++){
     seat(x,.548,z+len*((i+.5)/n-.5),sgn*PI*.5,'在庭院坐下');
     k.out.seating.at(-1).posture={floorY:k.elevation+y}
   }
 }
 function cypress(){
   const x=72.54,z=13.12;
   beam('bark',[x,.177,z],[x+.16,1.68,z],.073,0x9b7753,.76);
   support(x,z);
   for(let i=0;i<9;i++){
     const a=i*TAU/9,r=.56+rnd()*.911,h=2.09+1.413*rnd(),q=[x+r*Math.cos(a),h,z+r*Math.sin(a)];
     beam('bark',[x+.08,1.3+rnd()*.36,z],q,.039,0x7f6e56,.26);
     for(let j=0;j<3;j++)beam('bark',q,[q[0]+.41*Math.cos(a+j),h+.766+rnd()*.43,q[2]+.42*Math.sin(a+j)],.017,0x847157,.31)
   }
 }
 function fixture(x,z,h=3.31){
   beam('steel',[x,y,z],[x,h,z],.066,0x2f393b,.81);
   beam('steel',[x,h,z],[x,h+.105,z],.372,0x293237,1.02);
   beam('strip',[x,h-.036,z],[x,h-.005,z],.292,0xf4edcc);
   beam('steel',[x,y,z],[x,y+.176,z],.114,0x424943);
   collision(x,h*.5,z,.123,h,.123)
 }
 function central(){
   gardenBed(70.29,5.83,74.854,22.72,true);
   hedge(68.31,5.83,69.076,22.72,.331,0x315423);hedge(76.13,5.83,76.88,22.72,.339,0x345c21);
   cypress();
   for(let [x,z,xx,zz,side] of [
     [59,33.83,68.98,62.835,1],[76.71,33.83,86.346,62.835,-1],
     [59,77.18,68.73,86.66,1],[76.86,77.19,86.2,86.667,-1],
     [59.46,114.11,68.77,129.43,1],[76.84,114.11,86.13,128,-1],
     [56.54,152.6,66.23,166.71,1]
   ]){
     gardenBed(x,z,xx,zz,false,side);
     for(let v=z+3.18;v<zz-2.12;v+=7.66){
       const u=(x+xx)*.5+(rnd()-.5)*3.33;tree(u,v,5.94+rnd()*2.12,1.65+rnd()*.921,rnd()>.29)
     }
   }
   for(let u of [67.985,77.652])for(let z of [38.33,55.14,81.32,121.16])fixture(u,z);
   for(let v of [73.24,105.04,110.62]){
     for(let u of [61.88,82.42]){
       const w=1.21;
       floor('soil',u-w,v-w,u+w,v+w,.078,0x5c573a,1);
       for(let j=0;j<13;j++){
         box('steel',u-w*.97+j*w*.1615,.096,v,.056,.04,2.362,0x424e49)
       }
       tree(u,v,4.38+rnd()*1.1,1.613,true)
     }
   }
   spawn('理学院 · 内庭',[71.22,1.735,38.4],[72.3,3.56,87.84],'顺着中央步道南行，打开玻璃门进入理学院大厅。','地标')
 }
 function shelter(x,z,length){
   const span=2.83,n=Math.floor(length/3.259),h=2.613;
   for(let j=0;j<=n;j++){
     const v=z+length*j/n;
     box('steel',x+span*.41,h*.5,v,.105,h,.106,steel);
     box('steel',x+span*.41,.099,v,.27,.113,.274,0x53615c);
     beam('steel',[x+span*.411,h-.39,v],[x-.264,h+.047,v],.048,steel);
     beam('steel',[x-span*.5,h+.203,v],[x+span*.5,h,v],.057,steel);
     if(j<n){
       const v2=z+length*(j+1)/n;
       face('screen',[x-span*.5,h+.211,v2],[x+span*.5,h+.011,v2],[x+span*.5,h+.011,v],[x-span*.5,h+.211,v],0x75a29b)
     }
   }
   for(let j=0;j<3;j++){
     const u=x+span*(j*.5-.5);
     box('steel',u,h+.202-j*.101,z+length/2,.103,.108,length+.12,steel)
   }
   for(let t of [.23,.69,.97,1.71,1.894,2.074,2.247]){
     box('steel',x+span*.41,t,z+length/2,.064,t>1?.053:.067,length,0x445756)
   }
   for(let u of [x+.77,x-.188])box('steel',u,.127,z+length/2,.047,.057,length,steel);
   for(let i=0;i<length/.698;i++)for(let side of [-1,1]){
     let v=z+.329+i*.698+side*.048;
     beam('steel',[x-.21,.152,v],[x+.181,.349,v],.021,steel);
     beam('steel',[x+.181,.349,v],[x+.73,.147,v],.021,steel)
   }
   collision(x+span*.41,h*.5,z+length*.5,.117,h,length);
   collision(x,h+.119,z+length*.5,span,.138,length)
 }
 function west(){
   for(let [z,zz] of [[35.06,67.66],[73.84,104.67],[113.71,122.62],[133.28,143.7],[147.8,164.43]]){
     const x=8.411;
     if(zz-z>15){
       hedge(x+1.836,z,x+2.558,zz,.327,0x763931);
       for(let v=z+2.45;v<zz-2;v+=7.76)tree(12.174+rnd(),v,5.822+rnd()*1.16,1.731);
     }
     for(let v=z+2.75;v<zz-1.79;v+=8.29){
       tree(22.439+rnd()*1.75,v,5.49+rnd()*.789,1.84)
     }
   }
   for(let [z,len] of [[35.67,29.4],[149.3,16.17]]){
     pad(4.05,z-.69,10.19,z+len+.32,0xd1b280,.083);
     shelter(7.42,z,len)
   }
   for(let z of [82.11,102,135.76,156.16])fixture(11.74,z,3.46);
   for(let [x,z] of [[8.8,82.06],[8.6,95.27],[10.72,108.66],[8.71,132.56]]){
     const r=.467;
     block('soil',x-2.75,z-1.69,x+2.75,z+1.69,.005,.052,0x667632);
     for(let j=0;j<113;j++){
       const u=x+(rnd()-.5)*5.952,v=z+(rnd()-.5)*3.612;
       stalk(u,v,.037,.182+rnd()*.172,r*.447,pick([0x587329,0x5b6d21,0x7b3530,0x713831]))
     }
     tree(x,z,5.294,1.751)
   }
   const h=axis(25.04,77.683,25.04,81.449);
   h.box('steel',1.82,.927,0,.203,1.873,.167,steel,true);
   h.box('steel',1.82,1.607,.029,1.931,.805,.161,steel);
   const info=k.materials.sticker('庭院导视',431,185,(c,w,h)=>{
     c.fillStyle='#1e403e';c.fillRect(0,0,w,h);
     c.textAlign='left';c.textBaseline='middle';c.fillStyle='#f8f4d7';
     c.font='500 30px '+CN;
     c.fillText('↑    理学院内庭',26,39);c.fillText('→    理学院大厅',26,92);c.fillText('←    南科大中心',26,145)
   });
   h.side('sign',.895,2.747,1.213,2.0,.116,0xffffff,info)
 }
 pave();
 zone('理学院北广场及穿廊',21.55,2.1,253,()=>northArcade(k));
 zone('内庭与西侧庭园',56,94,262,()=>{central();west()})
}
