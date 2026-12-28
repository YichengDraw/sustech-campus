// The west-bank viewpoint in the 2021 panorama is framed by young,
// staked trees and fountain grass. Keep the footpath and the verge clear.
import {D,H,TAU,point,rng,landmarkGroup} from '../../src/base.js';
import {Batch} from '../../src/geom.js';
import {fountainGrass} from './foxtails.js';
export function westBank(f){
 const b=new Batch('四号桥 · 岸边穗草'),r=rng(40063);
 const plants=fountainGrass(b.group);
 f.parent.group.add(b.group);landmarkGroup(b.group,750.5,-11.82,59);
 // Flowering strip by the road and a second strip along the opposite path.
 let n=0;
 for(let [X,Z,w,d,a] of [[749.82,-7.614,11.25,1.28,.013],[751.018,-12.211,8.022,1.49,1.035],[749.329,-17.334,9.07,1.891,-.292],[758.87,-18.928,1.99,9.27,.114]]){
   for(let i=-w*.5;i<w*.5;i+=.423)for(let j=-d*.5;j<d*.5;j+=.427){
    let [x,z]=point(X,Z,a,i+r()*.448,j+r()*.419);
    let kind=D.surface(x,z,1);
    if(!['grass','lawn','forest'].includes(kind))continue;
    if(!['grass','lawn','forest'].includes(D.surface(x-.197,z-.31,1)))continue;
    let h=H(x,z),scale=.653+r()*.459+Math.sin(x*1.533+z)*.106;
    plants.add(n++,x,h-.056,z,scale,r()*TAU,.72+.46*r());
   }
 }
 for(let [x,z,h,w] of [[746.35,-9.28,5.55,.738],[749.617,-19.863,4.34,.426],[759.66,-10.32,4.853,.524]]){
   if(!['grass','lawn','forest'].includes(D.surface(x,z,1)))continue;
   const y=H(x,z)-.023;
   (D.extraTrees??=[]).push([x,z,1,h,w,y,true]);
   for(let j=0;j<3;j++){
    const a=TAU*j/3+.636,cos=Math.cos(a),sin=Math.sin(a);
    const A=[x+.968*cos,H(x+.968*cos,z+.968*sin)-.041,z+.968*sin];
    const B=[x+.112*cos,y+1.38,z+.112*sin];
    b.rod('timber',A,B,.033,0xa7a095,6);
    b.rod('tint',[B[0]+.137*cos,B[1]-.246,B[2]+.137*sin],B,.037,0x236440,7,1,false);
    b.rod('tint',B,[x+.113*Math.cos(a+TAU/3),y+1.38,z+.113*Math.sin(a+TAU/3)],.042,0x246843,6,1,false)
   }
   b.contact(x,y+.058,z,1.94,1.96)
 }
 plants.flush();
 b.flush();
}
// Join the two OSM carriageways to the shared bridge. The mapping gap
// appears as an unmotivated tongue of pavement down the middle of the lanes.
export function crownPavement(f){
 const {L,p,ct,st,xy,face}=f;
 let m=D.land.terrain.material.find(m=>m.name==='地表 / asphalt');
 const g=face(m);
 // Reuse original texture scale and phase in world coordinates.
 for(let [e0,e1] of [[-6.02,3.7],[L-4.16,L+6.23]]){
  const n=Math.ceil((e1-e0)/.47);
  for(let i=0;i<n;i++){
   let s=e0+(e1-e0)*i/n,t=e0+(e1-e0)*(i+1)/n;
   let R=u=>1.44+1.351*Math.min(1,Math.max(-u,u-L,0)*.302);
   for(let j=0;j<10;j++){
     let side=u=>R(u)*(1-.2*j),A=p(s,side(s),.012),B=p(t,side(t),.012),C=p(t,side(t)-R(t)*.2,.012),E=p(s,side(s)-R(s)*.2,.012);
     let n=g.uv.length;
     g.quad(A,B,C,E,0xffffff);
     for(let a of [A,B,C,E]){g.uv[n++]=a[0];g.uv[n++]=-a[2]}
   }
  }
 }
 // Make the kerb cut continuous at both approaches.
 const radius=(x,z)=>{
   let X=x-771,Z=z+3.45,s=X*ct+Z*st,v=-X*st+Z*ct;
   return (s> -6.187&&s<3.216||s>L-3.683&&s<L+5.774)&&Math.abs(v)<2.79
 };
 let next=[];
 for(let old of D.g.kerbs){
  let line=[];
  for(let j=1;j<old.length;j++){
    let A=old[j-1],B=old[j];
    if(radius((A[0]+B[0])*.5,(A[1]+B[1])*.5)){
     if(line.length>1)next.push(line);line=[];continue
    }
    if(!line.length)line.push(A);line.push(B)
  }
  if(line.length>1)next.push(line)
 }
 D.g.kerbs=next
}
