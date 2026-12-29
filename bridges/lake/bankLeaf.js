// A contact print of individual leaves and four types of young shoots.
// Areas are packed into a single texture so opposite banks share a draw state.
// Larger leaves use physically folded facets. Wind and shade share world
// coordinates at stem junctions, including when looking in the water.
import {T,D,rng,signal as U,standard} from '../../src/base.js';
import {paintTexture} from '../../src/geom.js';
import {thinSheet} from '../../src/floraLight.js';
import {mesh,tint} from './kit.js';
const {sin,cos,abs}=Math;
const tone=(l,a=1)=>'rgba('+[l,l,l,a].join(',')+')';
function leafPrint(){
 return paintTexture('Yingxin green and bracts',1024,1024,(c,W,H)=>{
  const r=rng(34708),w=W/4;
  function ovate(x,y,L,d,a,colour,mode=0){
   c.save();c.translate(x,y);c.rotate(a);c.scale(d,L);
   const half=mode?.92:.81,tip=(r()-.5)*(mode?.33:.21);
   c.beginPath();c.moveTo(0,0);
   c.bezierCurveTo(-half*(.28+.321*r()),-.082,-.832,-.562,tip,-.985);
   c.bezierCurveTo(.208,-.782,.37,-.701,.454,-.529);
   c.bezierCurveTo(.613,-.218,.168,-.036,0,0);
   c.closePath();
   let g=c.createLinearGradient(-.46,0,.51,0);
   for(let [p,x] of [[0,-6],[.315,4],[.487,11],[.53,-22],[.739,-8],[1,1]])g.addColorStop(p,tone(Math.max(0,Math.min(255,colour+x))));
   c.fillStyle=g;c.fill();
   if(L>28){
    c.clip();
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.026,-.59,tip,-.965);
    c.strokeStyle=tone(255,mode?.622:.46);c.lineWidth=.014;c.stroke();
    const N=L>114?7:4;
    for(let i=0;i<N;i++){
     for(let left of [-1,1]){
       let t=.114+i*.695/N+r()*.044;
       let q=tip*t*t+.036*t*(1-t);
       c.beginPath();c.moveTo(q,-t);
       c.bezierCurveTo(q+left*.13,-t-.067,q+left*.436,-t-.083,q+left*.458,-t-.265);
       c.strokeStyle=tone(i%3?255:233,.313);c.lineWidth=.005+r()*.009;c.stroke();
       if(mode&&L>120){
        for(let j=0;j<3;j++){
         let ax=left*(.047+.136*j),ay=t+.023+.033*j;
         c.beginPath();c.moveTo(q+ax,-ay);
         c.quadraticCurveTo(q+ax+left*.076,-ay-.095,q+ax+left*.157,-ay-.138);
         c.strokeStyle=tone(165,.368);c.lineWidth=.0047;c.stroke();
        }
       }
     }
    }
   }
   c.restore();
  }
  for(let i=0;i<16;i++){
   c.save();c.translate((i%4)*w,Math.floor(i/4)*w);
   if(i>=8){
    const flower=i>=12, tilt=(i%2?1:-1)*.018;
    ovate(128,252,246,215+(i%4)*3,tilt,242,flower?1:0);
    c.restore();continue
   }
   if(i===7){
    // The meadow blades are fine and slightly yellow on the dry side.
    for(let j=0;j<206;j++){
      let x=128+(r()-.5)*137,spread=(r()-.5)*181;
      let apex=38+r()*141+Math.abs(x-128)*.39;
      let y=231+r()*21;
      let ex=Math.max(6,Math.min(249,x+spread*.926));
      let w=1.224+r()*2.474;
      c.fillStyle=tone(169+r()*71);
      c.beginPath();c.moveTo(x-w*.7,y);
      c.quadraticCurveTo(x+spread*.072,apex+19,ex,apex);
      c.quadraticCurveTo(x+spread*.119+w*.31,apex+16,x+w*.52,y);
      c.closePath();c.fill()
    }
    c.restore();continue
   }
   // Broad leaves, then finer leaflets on low shrubs. The stalks are
   // deliberately visible against backlight between contiguous leaflets.
   const narrow=i>=4,swing=(r()-.5)*56;
   const main=t=>[128+swing*t+12*sin(7*t+i)*t,246-194*t];
   function branch(A,B,R=2.21){
    c.beginPath();c.moveTo(...A);c.lineTo(...B);
    c.lineWidth=R;c.strokeStyle=tone(149);c.stroke();
   }
   for(let j=0;j<12;j++)branch(main(j/12),main((j+1)/12),3.6-j*.18);
   for(let j=0;j<8;j++){
     let t=.096+j*.11,side=(j+i)%2===0?-1:1;
     let p=main(t),dx=(.67+.28*r())*(80-abs(t-.395)*71)*side;
     let dy=-.826*(34+r()*28),next=[p[0]+dx,p[1]+dy];
     branch(p,next);
     const N=narrow?6:4;
     for(let k=0;k<N;k++){
      let u=.34+.636*k/(N-1);
      let a=Math.atan2(dx,-dy)+(k%2?-1:1)*(.59+.46*r());
      if(k===N-1)a=.32*side;
      let x=p[0]+dx*u,y=p[1]+dy*u;
      let L=(narrow?18:27)*(.81+.59*r());
      if(x+L*sin(a)<13||x+L*sin(a)>243)a=-a;
      if(y-L*cos(a)<10)L=.76*y;
      ovate(x,y,L,L*(narrow?.356:.561),a,167+49*t+r()*39)
     }
   }
   ovate(...main(.946),36,24,.13+r()*.273,247);
   c.restore()
  }
  const p=c.getImageData(0,0,W,H),d=p.data;
  for(let j=0;j<d.length;j+=4)if(d[j+3]>150){
   let v=(r()-.5)*16;
   d[j]+=v;d[j+1]+=v;d[j+2]+=v;
  }
  c.putImageData(p,0,0);
 });
}

const windVert='uniform float yxTime,yxSpeed;uniform vec2 yxWind;\n';
const windMove='\
#include <begin_vertex>\n\
float yxW=smoothstep(.16,4.51,yxSpeed);\n\
float yxF=dot(position.xz,vec2(.81,.711))-.91*yxTime;\n\
float yxA=sin(yxF)+.349*sin(3.11*yxF+position.y*.78);\n\
float yxB=sin(4.71*yxF+position.y*1.017+yxTime);\n\
float yxL=.013*yxW+.031*smoothstep(3.,22.,yxSpeed);\n\
transformed.xz+=yxWind*yxL*(.91+yxA+.18*yxB);\n\
transformed.y+=yxL*(.36*yxB+.21*yxA);\n';
export function windMaterial(m,depth){
 m.onBeforeCompile=g=>{
   Object.assign(g.uniforms,{yxTime:U.time,yxWind:U.windDir,yxSpeed:U.wind10});
   g.vertexShader=windVert+g.vertexShader.replace('#include <begin_vertex>',windMove);
   if(!depth){
    thinSheet(g,m.map?'clamp(.541-texture2D(map,vMapUv).g,-.371,.406)':'0.',1.37);
   }
 };
 m.customProgramCacheKey=()=>depth?'yingxinShade':m.map?'yingxinLeaves':'yingxinReed';
 return m
}
export function finishPlant(b,s,title,center,range=94,cast=true){
 if(!s.i.length)return;
 let m=D.mats['lakeAnnual'];
 if(!m)m=windMaterial(standard('lakeAnnual',0xffffff,.735,0,{map:leafPrint(),alphaTest:.347,side:T.DoubleSide,vertexColors:true}),false);
 const o=mesh(b,s,m,title,cast,range,center);
 if(cast)o.customDepthMaterial=D.mats['lakeAnnualD']??=(windMaterial(new T.MeshDepthMaterial({
  depthPacking:T.RGBADepthPacking,side:T.DoubleSide,map:m.map,alphaTest:.376
 }),true));
 return o
}

// Blend the normal over each clump but leave the veins and creased bracts
// in actual measured leaf space. No billboards face the active camera.
export function patch(s,P,Q,width,roll,slot,c,h=.83){
 const dx=Q[0]-P[0],dy=Q[1]-P[1],dz=Q[2]-P[2],L=Math.hypot(dx,dy,dz);
 const X=dx/L,Y=dy/L,Z=dz/L;
 let u=Z,w=-X,K=Math.hypot(u,w);
 if(K<.00001){u=1;w=0;K=1}
 u/=K;w/=K;
 const f=cos(roll),r=sin(roll),a=(f*u+r*Y*w)*width*.5,m=r*(Z*u-X*w)*width*.5,d=(f*w-r*Y*u)*width*.5;
 const B=[P[0]+a,P[1]+m,P[2]+d],A=[P[0]-a,P[1]-m,P[2]-d];
 const C=[Q[0]+a,Q[1]+m,Q[2]+d],E=[Q[0]-a,Q[1]-m,Q[2]-d];
 const k=slot%4,j=Math.floor(slot/4);
 s.quad(A,B,C,E,c,.247,.247,.25*k+.0015,1-(j+1)*.25+.0015);
 let t=s.n.length-12;
 const ny=Y*.481+h;
 for(let b=0;b<4;b++){
  const sign=b===0||b===3?-.456:.456;
  const x=X+sign*a/width,y=ny+sign*m/width,z=Z+sign*d/width;
  const q=1/(Math.sqrt(x*x+y*y+z*z)||1);
  s.n[t++]=x*q;s.n[t++]=y*q;s.n[t++]=z*q
 }
}

// A single blade or folded involucral bract. The shared ridge remains
// attached to the petiole and ends at a point even in grazing sunlight.
export function blade(s,P,L,W,a,incline,roll,slot,c,fold=.16){
 const ax=cos(a)*cos(incline),az=-sin(a)*cos(incline),ay=sin(incline);
 const wx=sin(a)*cos(roll)-cos(a)*sin(incline)*sin(roll);
 const wy=cos(incline)*sin(roll);
 const wz=cos(a)*cos(roll)+sin(a)*sin(incline)*sin(roll);
 const nx=wy*az-wz*ay,ny=wz*ax-wx*az,nz=wx*ay-wy*ax;
 const x=P[0],y=P[1],z=P[2],u=(slot%4)*.25+.002,v=.752-Math.floor(slot/4)*.25;
 const at=(t,k,q)=>[x+t*L*ax+k*W*wx+q*W*nx,y+t*L*ay+k*W*wy+q*W*ny,z+t*L*az+k*W*wz+q*W*nz];
 const A=at(0,-.5,-fold*.23),B=at(1,-.5,-.246),C=at(1,0,-.135),F=at(1,.5,-.114);
 if(slot>=12){
   const curve=.104+.071*sin(P[0]*4.321+P[2]*2.344+a);
   const shoulder=at(.541,0,fold+curve),edge=at(.541,.5,curve-.006),fringe=at(.541,-.5,curve);
   const foot=at(0,.5,-fold*.23);
   const lit=tint(c,1.073);
   s.quad(A,P,shoulder,fringe,tint(c,.886),.123,.133,u,v);
   s.quad(P,foot,edge,shoulder,c,.123,.133,u+.123,v);
   s.quad(fringe,shoulder,C,B,c,.123,.113,u,v+.133);
   s.quad(shoulder,edge,F,C,lit,.123,.113,u+.123,v+.133);
   return
 }
 const E=at(0,.5,-fold*.23);
 s.quad(A,P,C,B,tint(c,.918),.123,.246,u,v);
 s.quad(P,E,F,C,c,.123,.246,u+.123,v);
}
