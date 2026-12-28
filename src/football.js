import {T,D,V,PI,TAU,point,relative,standard,spawn,rng,clamp,signal as U,landmarkGroup,addBox} from './base.js';
import {Batch,Soup,paintTexture} from './geom.js';
import {frame,ink,gameBall,wireMat,fence} from './sportsKit.js';
import {bench} from './streets.js';

const white=0xf3f0e3;
function ballskin(){
 return paintTexture('footballLeather',768,384,(ctx,w,h)=>{
   // The pentagons and hexagons are the 12 vertices and 20 faces of an
   // icosahedron. Compare the dot products with their unit normals on the sphere.
   const ico=new T.IcosahedronGeometry(1,0),a=ico.attributes.position,points=[],faces=[],seen=new Set();
   for(let i=0;i<a.count;i+=3){
    let c=V();
    for(let j=0;j<3;j++){
     let v=V().fromBufferAttribute(a,i+j),key=v.toArray().toString();
     c.add(v);if(!seen.has(key)){points.push(v);seen.add(key)}
    }
    faces.push(c.normalize())
   }
   ico.dispose();
   let s=[...points,...faces],rand=rng(132),image=ctx.createImageData(w,h),d=image.data;
   for(let j=0,k=0;j<h;j++){
     let t=PI*j/h,y=Math.cos(t),r=Math.sin(t);
     for(let i=0;i<w;i++,k+=4){
      let x=r*Math.cos(TAU*i/w),z=r*Math.sin(TAU*i/w),o=-1,v=-2,n=-2;
      for(let b=0;b<s.length;b++){
       let p=s[b],q=x*p.x+y*p.y+z*p.z-(b<12?.026:0);
       if(q>v){n=v;v=q;o=b}else if(q>n)n=q
      }
      let val=(.95+rand()*.072)*(v-n<.0056?.41:v-n<.011?.83:1);
      let shade=o<12;
      d[k]=(shade?30:247)*val;d[k+1]=(shade?44:246)*val;d[k+2]=(shade?54:238)*val;d[k+3]=255
     }
   }
   ctx.putImageData(image,0,0)
 })
}
const regulation={key:'soccer',radius:.1107,mass:.435,bounce:.677,drag:.143,tex:ballskin};
function goal(root,f,s,goalWidth,goalHeight){
 const {b,L,x,y,z,l,a}=f,d=L*.5,r=goalWidth*.5,h=goalHeight,socket=h>2.39?.058:.049;
 const u=s*d,netBottom=h>2.39?2.111:1.49,netTop=h>2.39?.97:.798;
 const p=(v,y,t)=>l(u+s*t,v,y),g=new Soup();
 function panel(q,r,h,w){g.quad(...q,0xf8f6ed,w/.122,h/.122)}
 for(let side of [-1,1]){
  b.rod('white',p(side*r,0,0),p(side*r,h+.023,0),socket,white,12);
  b.rod('white',p(side*r,h,0),p(side*r,h,netTop),.031,0xbabbb6);
  b.rod('white',p(side*r,.051,0),p(side*r,.051,netBottom),.036,white);
  b.rod('white',p(side*r,.052,netBottom),p(side*r,h,netTop),.037,0xdddcdc);
  D.colliders.push({center:p(side*r,h*.5,0),cylinder:[h+.03,socket],friction:.433,group:'post'});
  panel([p(side*r,.022,0),p(side*r,.022,netBottom),p(side*r,h,netTop),p(side*r,h,0)],0,h,netBottom);
  addBox(...p(side*r,h*.5,netBottom*.48),netBottom*.97,h,.035,a,{group:'goal',friction:.95,restitution:.127,net:true})
 }
 b.rod('white',p(-r,h,0),p(r,h,0),socket,white,14);
 b.rod('white',p(-r,h,netTop),p(r,h,netTop),.028,0xc2c3c0);
 b.rod('white',p(-r,.062,netBottom),p(r,.062,netBottom),.036,0xc2c3c0);
 addBox(...p(0,h,0),socket*1.92,socket*1.92,goalWidth,a,{friction:.475,group:'post'});
 panel([p(-r,h,0),p(r,h,0),p(r,h,netTop),p(-r,h,netTop)],0,netTop,goalWidth);
 panel([p(-r,.022,netBottom),p(r,.022,netBottom),p(r,h,netTop),p(-r,h,netTop)],0,h,goalWidth);
 const back=g.toMesh(wireMat('goalNet',0xf5f2e8,.038,false),false);
 f.b.group.add(back);
 const q=new T.Quaternion().setFromEuler(new T.Euler(0,a,s*Math.atan2(netBottom-netTop,h),'YXZ'));
 addBox(...p(0,h*.5,(netTop+netBottom)*.5),.052,Math.hypot(netBottom-netTop,h),goalWidth,a,{quaternion:q,net:true,group:'goal',friction:.96,restitution:.184});
 addBox(...p(0,h,netTop*.5),netTop,.043,goalWidth,a,{net:true,friction:.99,restitution:.112});
 const lateral=point(0,0,a,s,0);
 let impulse=-10;D.updates.push((dt,t)=>{
  let elapsed=t-impulse;
  if(elapsed>1.12&&!back.position.x)return;
  let v=elapsed>1.12?0:.156*Math.exp(-4*elapsed)*Math.sin(elapsed*20);
  back.position.set(v*lateral[0],0,v*lateral[1])
 });
 return ()=>{impulse=U.time.value}
}
export function football(parent,spec){
 const big=spec.length>89,medium=!big&&spec.length>48;
 let key=spec.k;
 spec.length=big?105:medium?54.86:39.58;spec.width=big?68:medium?31.195:19.13;
 spec.name=big?'松禾体育场 · 足球场':medium?'教师公寓球场 · 足球场':'欣园五人制足球场';
 let group=new T.Group(),f=frame(spec,group,855),{x,z,y,L,W,a,l,b,fill,line,arc,box,spot,addSolid}=f;
 let u=L*.5,v=W*.5,gw=big?7.32:medium?5:3,gh=big?2.44:2.013,linewidth=big?.111:.081;
 const grass=standard('fieldTurf',0xffffff,.967,.03,{map:D.tex.meadow,normalMap:D.tex.meadowN,normalScale:new T.Vector2(.079,.079),vertexColors:true});
 grass.color.setRGB(2.16,2.14,3.985);
 const shade1=big?0x559175:0x45915f,shade2=big?0x488870:0x398455;
 let div=big?17:11;
 for(let i=0;i<div;i++){
   let p=(L+1.5)/div;
   fill(-u-.75+i*p,-v-.793,-u-.75+(i+1)*p,v+.793,i%2?shade1:shade2,.018,4.06)
 }
 if(!big){box(-u,-v,u,v,linewidth,ink,.036);line(0,-v,0,v,linewidth,ink,.036);
 arc(0,0,big?9.15:medium?5.5:3,0,TAU,linewidth,ink,.036);
 arc(0,0,.102,0,TAU,.193,ink,.036)}
 let nets=[];
 for(let s of [-1,1]){
   let side=big?20.16:medium?10.5:6.16,d=big?16.5:medium?8.01:6,theta=s>0?PI:0,spot=big?11:medium?7:6;
   if(!big){if(medium){
    box(s*(u-d),-side,s*u,side,linewidth,ink,.036);
    box(s*(u-d/3),-gw*.5-d/3,s*u,gw*.5+d/3,linewidth,ink,.036);
    let R=big?9.15:4,g=Math.acos((d-spot)/R);
    arc(s*(u-spot),0,R,theta-g,theta+g,linewidth,ink,.036);
   }else{
    let w=gw*.5;
    line(s*(u-6),-w,s*(u-6),w,linewidth,ink,.036);
    arc(s*u,s*w,6,theta-PI/2,theta,linewidth,ink,.036);arc(s*u,-s*w,6,theta,theta+PI/2,linewidth,ink,.036)
   }
   arc(s*(u-spot),0,.082,0,TAU,.16,ink,.036)}
   for(let j of [-1,1]){
    let start=s>0?j>0?PI:PI*.5:j>0?PI*1.5:0;
    if(!big)arc(u*s,v*j,.47,start,start+PI*.5,linewidth,ink,.036);
    if(big){
      b.disk('white',...l(u*s,v*j,.839),.025,1.653,0,0xf0f1e4,8);
      b.box('tint',...l(u*s+.211,v*j,1.476),.423,.306,.018,a,0xee643b,false,false)
    }
   }
   nets.push(goal(parent,f,s,gw,gh))
 }
 if(big){
  for(let i of [-1,1]){
   for(let j of [-1,1]){
    let p=l(i*(u+6.54),j*7.375,0);bench(b,...p,a+(i>0?-PI*.5:PI*.5),'替补席')
   }
  }
 }
 let penalty=u-(big?11:medium?8:7.093);
 let ball=gameBall(parent,regulation,l(penalty,0,.148),{game:'soccer',label:'踢球　·　R 复位',sport:'football',home:spec});
 spec.ball=ball;spec.nets=nets;spec.count=0;
 ball.kick=(p,tell)=>{
  let v=p.lookDirection().clone();v.y=Math.max(0,v.y);v.normalize();
  let footSpeed=(big?17.64:13.92)+Math.min(5.1,p.speed*.83),uplift=big?3.99:3.466;
  v.multiplyScalar(footSpeed);v.y+=uplift;
  let body=ball.body;
  let liftAxis=V(-Math.cos(p.yaw),0,-Math.sin(p.yaw));
  body.setLinvel(v,true);
  body.setAngvel(liftAxis.multiplyScalar(p.input.run?-21.5:15.2),true);
  ball.shot=true;p.recent=ball;D.sound?.bounce(13,ball.last,'kick');
 };
 ball.moved=(q,L,tell)=>{
  if(!ball.shot)return;
  let [t,v]=relative(x,z,a,q.x,q.z),[prev]=relative(x,z,a,L.x,L.z);
  let edge=u+ball.radius,s=Math.sign(t);
  if(Math.abs(t)>edge&&Math.abs(prev)<=edge&&Math.abs(v)<gw*.5-ball.radius&&q.y-y<gh-ball.radius){
    nets[s>0?1:0]();ball.shot=false;spec.count++;D.sound?.point();tell('进球！　'+spec.count+' 球 · R 复位')
  }
 };
 if(spec.k!=='755562215')spot(spec.name,penalty-1.143,.045,.026,u,0,1.283,'朝球门按 E 踢球，视角决定方向。按 R 可把球放回罚球点。');
 parent.add(f.finish('fieldTurf',big?'football':null))
}
