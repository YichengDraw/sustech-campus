// The road mesh supplies height and collision. Detail geometry follows the actual
// triangles, including the ramp of the low crossing and the avenue's crossfall.
import {D,H,PI,T,addBox,col,point,rng,standard,signal as U} from '../../src/base.js';
import {Soup,setObjectRange,paintTexture} from '../../src/geom.js';

export function span(b,r){
 const [x,z]=r.pts[0],end=r.pts.at(-1),L=Math.hypot(end[0]-x,end[1]-z);
 const a=Math.atan2(z-end[1],end[0]-x),center=point(x,z,a,L*.5,0);
 const xy=(u,v)=>point(x,z,a,u,v);
 const p=(u,v,h=0)=>{let [x,z]=xy(u,v);return [x,H(x,z)+h,z]};
 const level=(u,v,y)=>{let [x,z]=xy(u,v);return [x,y,z]};
 function beam(k,i,j,v,h,w,d,c,cast=true){b.beam(k,p(i,v,h),p(j,v,h),w,d,c,cast)}
 function block(i,j,v,h,height,depth,group='rail'){
   const n=Math.max(1,Math.ceil((j-i)/7));
   for(let t=0;t<n;t++)addBox(...p(i+(j-i)*(t+.5)/n,v,h), (j-i)/n+.01,height,depth,a,{group});
 }
 function detail(name,range=150){return setObjectRange(b.group,name,...center,range)}
 return {b,r,x,z,a,L,xy,p,level,beam,block,detail};
}

export function stone(key,dx,dz,shift=0){
 const name='大沙河 · '+key;
 if(D.mats[name])return D.mats[name];
 const m=standard(name,0xffffff,.78,.012,{map:D.tex.concrete,normalMap:D.tex.concreteN,
  normalScale:new T.Vector2(.105,.105),vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 // Local UVs are in metres. Integrate joints across the pixel footprint for
 // antialiasing at oblique angles, with a small per-paver colour variation.
 m.onBeforeCompile=shader=>{
   shader.uniforms.bond={value:new T.Vector3(dx,dz,shift)};
   shader.uniforms.riverWet=U.wet;
   shader.fragmentShader='uniform vec3 bond;uniform float riverWet;\n'+shader.fragmentShader
   .replace('#include <map_fragment>',`
     vec2 cell=vMapUv/bond.xy;
     vec2 aa=max(fwidth(cell),vec2(.001));
     cell.x+=mod(floor(cell.y),2.)*bond.z;
     vec2 g=abs(fract(cell+.5)-.5);
     vec2 grout=(1.-smoothstep(vec2(.0028)/bond.xy-aa*.43,vec2(.0028)/bond.xy+aa*.43,g))*min(vec2(1.),vec2(.26)/aa);
     vec2 ix=floor(cell);
     float grain=fract(52.9829189*fract(dot(ix,vec2(.06711056,.00583715))))-.5;
     vec3 aggregate=texture2D(map,vMapUv*vec2(.63,.69)).rgb;
     diffuseColor.rgb*=(vec3(.48)+aggregate*vec3(3.36,4.48,6.51))*(1.+.124*grain*(1.-smoothstep(.5,1.45,max(aa.x,aa.y))));
     diffuseColor.rgb*=1.-.39*max(grout.x,grout.y);
     diffuseColor.rgb*=1.-.27*riverWet;
    `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor-=.37*riverWet;');
 };
 m.customProgramCacheKey=()=>'river-masonry-v1';
 return m;
}

export function paving(m,i,j,left,right,h,c,mat,step=1.5,side=4){
 const {p,b}=m;
 const floor=new Soup(),n=Math.max(1,Math.ceil((j-i)/step)),k=Math.max(1,Math.ceil((right-left)/side));
 for(let f=0;f<n;f++)for(let t=0;t<k;t++){
   let s=i+(j-i)*f/n,e=i+(j-i)*(f+1)/n,l=left+(right-left)*t/k,r=left+(right-left)*(t+1)/k;
   floor.quad(p(s,r,h),p(e,r,h),p(e,l,h),p(s,l,h),c,e-s,r-l,s,-r);
 }
 const mesh=floor.toMesh(mat,false);b.group.add(mesh);return mesh;
}

export function leafPaint(){
 const mat=D.mats['大沙河 · 枝叶'];
 if(mat)return mat;
 // The left half of the atlas is a small leafy sprig. The right half is a
 // bract with a raised centre vein. Instances supply the actual colour.
 const tex=paintTexture('河畔叶片',384,192,(ctx,W,H)=>{
   const q=rng(1837);
   ctx.lineCap='round';
   function line(x,y,a,b,w,c){
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);
     ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
   }
   function blade(x,y,w,h,a){
     ctx.save();ctx.translate(x,y);ctx.rotate(a);
     const g=ctx.createLinearGradient(-w,0,w,0);
     g.addColorStop(0,'#c0c5b8');g.addColorStop(.48,'#e0e4dc');g.addColorStop(.52,'#f3f7eb');g.addColorStop(1,'#bec6b7');
     ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);
     ctx.bezierCurveTo(-w,-.22*h,-w,-.57*h,0,-h);ctx.bezierCurveTo(w,-.51*h,w,-.19*h,0,0);
     ctx.fill();
     line(0,1,0,-.87*h,1.53,'#f5f7dc');
     for(let i of [1,2,3,4])for(let k of [-1,1]){
       line(0,-h*i*.143,w*.561*k,-h*(.147*i+.144),.944,'#c2c4b880')
     }
     ctx.restore()
   }
   line(96,191,92,54,3.8,'#908c77');
   for(let i=0;i<4;i++)for(let s of [-1,1]){
     let x=95+i*.2,y=163-i*29,tipX=x+s*(31+q()*16),tipY=y-11-q()*17;
     line(x,y,tipX,tipY,2,'#b8b6a5');
     blade(tipX,tipY,17,43+q()*11,s*(.701+q()*.58));
     blade(x+s*23,y-9,13,32+q()*11,s*(.091+q()*.56));
   }
   blade(92,53,22,51,0);
   blade(288,191,89,188,0)
 });
 const m=standard('大沙河 · 枝叶',0xffffff,.788,.028,{vertexColors:true,map:tex,side:T.DoubleSide,alphaTest:.38});
 return m
}

function hedgePaint(){
 const tex=paintTexture('种植层',256,256,(c,W,H)=>{
   const q=rng(3425);
   c.fillStyle='#77796f';c.fillRect(0,0,W,H);
   for(let j=0;j<961;j++){
     let x=q()*W,y=q()*H,a=q()*PI*2;
     const k=Math.floor(101+145*q());
     c.fillStyle='rgb('+k+','+k+','+Math.floor(k*.929)+')';
     c.beginPath();c.ellipse(x,y,3.8+q()*3,7+q()*6,a,0,2*PI);
     c.fill();
   }
 });
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 return standard('河畔种植槽',0xffffff,.883,.015,{vertexColors:true,map:tex,side:T.DoubleSide})
}

// A dense silhouette survives the long views. Individual leaves and bracts are
// only needed from the deck, not from all over campus.
export function garden(m,tracks,seed,near=107){
 const {b,p,detail}=m,q=rng(seed);
 const rough=new Soup(),close=new Soup();
 function corr(f){return Math.cos(f*1.79)*.047+Math.sin(f*3.117)*.032}
 for(const {i,j,v,h,w=.4,d=.32,flower=0,rate=.5,scale=1,hang=0} of tracks){
   const n=Math.ceil((j-i)/.256);
   let prev;
   for(let t=0;t<=n;t++){
     const u=i+(j-i)*t/n,base=h+corr(u)*scale,half=w*(.41+q()*.15);
     const freq=Math.max(0,Math.min(1,rate+.26*Math.sin(2.5*u)+.19*Math.sin(4.27*u)));
     const bright=flower&&q()<freq;
     let row=[
      p(u,v-half*.83,base-d*.84),p(u,v-half,base-d*(.25+q()*.23)),
      p(u,v+(q()-.5)*half*.91,base+q()*.06),p(u,v+half,base-d*(.25+q()*.23)),
      p(u,v+half*.83,base-d*.84)
     ];
     if(prev)for(let k=0;k<4;k++){
       const leaf=k===1||k===2;
       let c=col(leaf?(bright&&q()<.54?0x55662b:0x50712b):0x345321).multiplyScalar(.52+q()*.47);
       rough.quad(prev[k],row[k],row[k+1],prev[k+1],c.multiplyScalar(1.648),(j-i)/n/.838,.253,u/.838,k*.253)
     }
     prev=row;
     const count=flower?12:8;
     // Occasional flowering sprays trail over the outside of the planter.
     const trailing=hang&&q()>.27,down=.213+q()*.425;
     for(let k=0;k<count+(trailing?8:0);k++){
       let side=q()<.5?-1:1,f=q()*(k%3?.97:1.25);
       let up=base+.014+q()*.076-d*.42*f*f;
       if(flower&&!hang&&bright)up+=.064*(.46+Math.cos(.565*u))*(k%3?.48:1);
       if(k>=count){
         side=hang;
         const frac=(k-count)/7;
         f=(w*.546+.02+.056*Math.sin(frac*2.81))/half;
         up=base-.072-frac*down;
       }
       let [X,Y,Z]=p(u+q()*.235-.117,v+f*half*side,up);
       let angle=q()*2*PI,S=Math.sin(angle),C=Math.cos(angle),r=.092*scale*(.62+q()*.71);
       let c=col(q()<.5?0x83a54b:0x53772d).multiplyScalar(.726+.884*q());
       // Root each short spray in the broad foliage mass. The same section
       // turns down on the occasional hanging stems outside the road rail.
       const edge=k>=count,dy=edge?-.11:.103;
       const Q=(w,t)=>[X+(C*t-S*w)*r,Y+t*dy,Z+(S*t+C*w)*r];
       close.quad(Q(-1.146,-.97),Q(1.146,-.97),Q(1.146,.89),Q(-1.146,.89),c,.494,1);
       if(flower&&q()<freq){
         let coral=col(flower).multiplyScalar(.57+q()*.82);
         for(let f=0;f<3;f++){
          angle+=2.0944;r=(.041+.036*q())*scale;
          S=Math.sin(angle)*r;C=Math.cos(angle)*r;
          const a=.029+q()*.017,b=.057+q()*.049,w=.613;
          close.quad([X+S*w,Y+a,Z-C*w],[X-S*w,Y+a,Z+C*w],
            [X+C-S*w,Y+b,Z+S+C*w],[X+C+S*w,Y+b,Z+S-C*w],coral,.494,1,.503,0);
         }
       }
     }
   }
 }
 if(rough.i.length)b.group.add(rough.toMesh(hedgePaint(),true));
 if(close.i.length)detail('河岸 · 花与叶',near).add(close.toMesh(leafPaint(),false));
}
