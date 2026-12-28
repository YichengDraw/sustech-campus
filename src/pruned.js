// A clipped privet hedge as a surveyed strip. Heights are measured from
// finished soil and point() returns world x/z with y in the kit's datum.
import {T,D,V,PI,standard,rng} from './base.js';
import {Soup,paintTexture} from './geom.js';
import {mesh} from '../bridges/lake/kit.js';
import {crownCard,leaves} from './vegetation.js';

function interior(){
 const tex=paintTexture('privetInner',512,512,(c,w,h)=>{
  const r=rng(863511);
  c.fillStyle='#4c4e3a';c.fillRect(0,0,w,h);
  // Shadowed leaflets progress into lighter flushes at the clipped face.
  // Repeat only leaves spanning the map's border.
  for(let j=0;j<4438;j++){
    const x=r()*w,y=r()*h,size=5.24+r()*7.93,a=r()*PI*2,s=Math.sin(a),t=Math.cos(a);
    const v=(.47+.53*r())*(.63+.447*(j/4438)),dark=j%8===0?.49:.81;
    for(let i=0;i<=(x<18||x>w-18);i++)for(let k=0;k<=(y<18||y>h-18);k++){
     c.setTransform(t,s,-s,t,x+(x<18?w:-w)*i,y+(y<18?h:-h)*k);
     c.beginPath();c.ellipse(0,1.7,size,size*.501,0,0,PI*2);
     c.fillStyle='rgba(24,26,16,.58)';c.fill();
     c.beginPath();c.moveTo(-size,0);c.quadraticCurveTo(-size*.35,-size,size,0);
     c.quadraticCurveTo(size*.14,size*.859,-size,0);c.fillStyle='rgb('+~~(230*v)+','+~~(248*v)+','+~~(217*v)+')';c.fill();
     c.beginPath();c.moveTo(-size,0);c.quadraticCurveTo(size*.14,size*.859,size,0);
     c.fillStyle='rgb('+~~(228*v*dark)+','+~~(246*v*dark)+','+~~(216*v*dark)+')';c.fill()
    }
  }
  c.setTransform(1,0,0,1,0,0);
 });
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 return standard('privetInner',0xffffff,.82,0,{map:tex,bumpMap:tex,bumpScale:.009,vertexColors:true,side:T.DoubleSide})
}

export function clippedRow(k,point,length,width,height,seed=1330,tone=0x92af4b){
 const r=rng(seed),m=interior(),sheet=leaves('ash'),tip=leaves('oak'),color=new T.Color(tone);
 const sections=Math.ceil(length/11.8),span=length/sections;
 const levels=[[-.70,.037],[-.939,.26],[-.966,.66],[-.891,.865],[-.751,.954],[-.475,.996],[0,1],[.475,.996],[.751,.954],[.891,.865],[.966,.66],[.939,.26],[.70,.037]];
 function at(z,x,f){
   let w=(.5*width+.013*Math.sin(3.41*z)+.009*Math.cos(11.56*z-x*6.8))*x;
   let h=height(z,x)*f*(.984+.016*Math.sin(z*4.2+2*x)+.01*Math.cos(z*24.1+3.74*x));
   return point(z,w,h)
 }
 const side=levels.map(([x,y])=>.2+y*.77+.173*(1-Math.abs(x)));
 for(let l=0;l<sections;l++){
   const stem=new Soup(),twigs=new Soup(),flush=new Soup(),N=Math.ceil(span/.176),mid=at(span*(l+.5),0,0);
   let prev;
   for(let i=0;i<=N;i++){
     let z=span*(l+i/N);
     const row=levels.map(([w,h])=>at(z,w,h));
     if(prev)for(let s=1;s<levels.length;s++){
       const low=prev[s-1],high=prev[s],b=row[s-1],a=row[s];
       let t=.924+.08*Math.cos(.87*z)+.149*r();
       const y=.19*s;
       stem.quad(low,high,a,b,color.clone().multiplyScalar(1.13*t),.191,span/N/1.12,y,z/1.12-span/N/1.12);
       const c=stem.c;
       for(let j=0;j<12;j++)c[c.length-12+j]*=side[(j<3||j>=9)?s-1:s]
     }
     if((i===0&&l===0)||(i===N&&l===sections-1))
       for(let j=1;j<levels.length;j++)stem.tri(row[j-1],row[j],point(z,0,.066),color);
     prev=row;
   }
   const num=Math.ceil(span*(width+2*height(span*(l+.5),0))*77);
   for(let i=0;i<num;i++){
      const z=(l+r())*span,a=height(z,0);
      const u=r()<width/(width+2*a),dir=r()<.5?-1:1;
      const w=u?(r()-.5)*1.68:dir*(.899+.087*r()),v=u?.944+.042*r():.138+.776*r();
      const len=(.16+.137*r())*Math.min(1,.52+a*.71),dx=u?(.5-r())*.108:dir*len*(.21+r()*.35);
      const P=V(...at(z,w,v)),side=V(...point(z,1,0)).sub(V(...point(z,0,0))).normalize();
      let along=V(side.z,0,-side.x);
      const t=r()*PI*2,f=along.multiplyScalar(.58*len*Math.sin(t)).addScaledVector(side,dx),jitter=.185*r();
      const p=P.clone().addScaledVector(f,-.77),q=P.clone().addScaledVector(f,.36+jitter);
      p.y-=len*(.456+.216*r());q.y+=len*(u?.269:.471)*r();
      const dip=v*.67+.29,young=i%5===2;
      const C=color.clone().lerp(new T.Color(young?0xffef9c:0xfaffcd),.58).multiplyScalar(dip*(.974+.946*r()));
      const core=p.clone().addScaledVector(side,-w*1.33);core.y-=.141;
      crownCard(young?flush:twigs,p,q,len*(.899+.214*r()),PI*(r()-.5),C,core)
   }
   const pos=[mid[0],mid[2]];
   mesh(k,stem,m,'修剪绿篱 · 内叶',true,163,pos);
   mesh(k,twigs,sheet,'绿篱 · 侧枝',true,76,pos);
   mesh(k,flush,tip,'绿篱 · 新梢',false,45,pos)
 }
}
