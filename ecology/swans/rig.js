import * as T from 'three';
import {clamp,lerp,smooth,rad,TAU} from '../../src/base.js';
import {Sculpt,tone,solid,foldedBody,headShape,shoulder} from './sculpt.js';
const c=Math.cos,s=Math.sin;

// A constant-length chain allows the bird to reach forward for surface
// plants without scaling its throat. Head, eye line and bill follow the tip.
const relax=[90, 99, 105, 105, 101, 98, 96, 91, 81, 63, 41, 17];
const tasting=[90, 67, 41, 12, -12, -28, -38, -50, -55, -64, -68, -73];
const tall=[90, 95, 96, 96, 95, 91, 89, 86, 84, 80, 61, 31];
const reach=[90, 94, 89, 84, 78, 72, 68, 55, 46, 32, 17, 5];
const radius=[0.066, 0.045, 0.035, 0.031, 0.029, 0.027, 0.026, 0.025, 0.024, 0.023, 0.024, 0.025];
const sample=(arr,u)=>{const t=u*(arr.length-1),k=Math.min(arr.length-2,t|0);return lerp(arr[k],arr[k+1],t-k)};
export function neckRig(head,mat,low){
  const m=low?13:34,n=low?12:28;
  const b=new Sculpt(),ns=new Float32Array((m+1)*7),ring=new Float32Array((n+1)*2);
  for(let j=0;j<=n;j++){ring[2*j]=c(TAU*j/n);ring[2*j+1]=s(TAU*j/n)}
  b.patch(m,n,(u,v,i,j)=>{
    if(!j){
      const k=i*7;
      ns[k]=sample(relax,u)*rad; ns[k+1]=sample(tasting,u)*rad;
      ns[k+2]=sample(tall,u)*rad;ns[k+3]=sample(reach,u)*rad;
      ns[k+4]=sample(radius,u);ns[k+5]=u;ns[k+6]=smooth(0,.36,u);
    }
    const phase=v*TAU;
    let color=tone(0x2c3138,.86+.15*c(phase)+.15*c(phase*2+.2)+.045*s(phase*5+u*13)+.12*smooth(.68,.98,u)+.19*(1-smooth(0,.22,u)));
    b.point(u,v,0,color,u*6,v*2)
  });
  const geo=b.finish();
  const pos=geo.attributes.position,nrm=geo.attributes.normal;
  pos.setUsage(T.DynamicDrawUsage);nrm.setUsage(T.DynamicDrawUsage);
  geo.boundingSphere=new T.Sphere(new T.Vector3(.32,.34,0),.78);
  const mesh=solid(geo,mat,'黑天鹅 · 颈羽');
  function pose(t,dip,attention,gaze,flow){
    let {x,y}=shoulder,z=0;
    const length=.49/m,tilt=.038*c(1.22*t)+.014*s(2.8*t);
    // The yaw is gradually distributed over the cervical chain.
    let ax=0,ay=0,az=0;
    for(let i=0;i<=m;i++){
      const k=i*7,r=ns[k+4],u=ns[k+5];
      const heading=gaze*(.14*ns[k+6]+.49*u*u)+.06*s(t*.78+3*u)*u;
      let a=lerp(ns[k],ns[k+3],flow);
      a=lerp(lerp(a,ns[k+1],dip),ns[k+2],attention)+tilt*(ns[k+6]*.2+u);
      const ca=c(a),sa=s(a),cb=c(heading),sb=s(heading);
      let dx=ca*cb,dy=sa,dz=-ca*sb;
      if(i){x+=(ax+dx)*length*.5;y+=(ay+dy)*length*.5;z+=(az+dz)*length*.5}
      ax=dx;ay=dy;az=dz;
      for(let j=0;j<=n;j++){
        const cs=ring[j*2],sn=ring[j*2+1],f=i*(n+1)+j;
        const nx=sn*sb-cs*sa*cb,ny=cs*ca,nz=sn*cb+cs*sa*sb;
        const R=r*(1+.006*ns[k+6]*s(i*1.76+j*2.1));
        pos.setXYZ(f,x+nx*R,y+ny*R,z+nz*R);
        let ease=(1-ns[k+6])*.52;
        nrm.setXYZ(f,nx+ease*dx,ny+ease*dy,nz+ease*dz);
      }
    }
    pos.needsUpdate=true;nrm.needsUpdate=true;
    head.position.set(x+ax*.006,y+ay*.001,z+az*.006);
    head.rotation.set(.028*s(t*1.76)+attention*.112*s(t*3),gaze,-.185+tilt*1.34-.49*dip+.16*attention,'YZX');
  }
  return {mesh,pose}
}

function foot(webColor,toeColor){
  const a=new Sculpt();
  a.ellipse(-.028,-.025,0,.064,.013,.012,webColor,9,7,0,.54);
  for(let j=0;j<3;j++){
    let theta=(j-1)*.49;
    a.ellipse(-.064-c(theta)*.047,-.049,s(theta)*.047,.055,.004,.005,toeColor,8,6,theta,.093);
  }
  a.patch(5,12,(u,v)=>{
    let angle=(v-.5)*.98,r=(.085+.009*c(v*4*Math.PI))*u;
    a.point(-.064-c(angle)*r,-.046-.008*u-.006*s(v*2*Math.PI)**2,s(angle)*r,webColor);
  });
  return a.finish()
}

export function swanParts(){
  const high=headShape(false),low=headShape(true);
  return {body:foldedBody(),face:high.base,bill:high.bill,farBody:foldedBody(true),farFace:low.base,foot:foot(0x39383a,0x4d4b4d)}
}

export function swanRig(parts,m,scale){
  const root=new T.Group(),bird=new T.Group(),head=new T.Group();
  root.name='心湖 · 黑天鹅';root.add(bird);bird.scale.setScalar(scale);
  const body=solid(parts.body,m.body,'黑天鹅 · 卷羽');
  const far=solid(parts.farBody,m.low,'黑天鹅 · 折翼');
  const face=solid(parts.face,m.body,'黑天鹅 · 头');
  const bill=solid(parts.bill,m.head,'黑天鹅 · 红喙');
  const farFace=solid(parts.farFace,m.low,'黑天鹅 · 远景头部');
  const neck=neckRig(head,m.body,false),farNeck=neckRig(head,m.low,true);
  const feet=[-1,1].map(sign=>{
    const f=solid(parts.foot,m.feet,'黑天鹅 · 蹼',false);
    f.position.set(-.079,-.096,.101*sign);bird.add(f);return f
  });
  bird.add(body,far,neck.mesh,farNeck.mesh,head);head.add(face,bill,farFace);
  const tip=new T.Object3D();tip.position.set(.147,-.014,0);head.add(tip);
  function pose(t,distance,dip,attention,gaze,speed,turn){
    const near=distance<17;
    body.visible=face.visible=bill.visible=neck.mesh.visible=near;
    far.visible=farFace.visible=farNeck.mesh.visible=!near;
    const stroke=t*5.34,flow=clamp(.28*(speed-.16)+.071+.17*s(t*.39),0,.62);
    bird.position.y=.004*s(t*2.65)+.0016*c(stroke*2)-.004*dip;
    bird.rotation.x=.013*s(t*2.5)+clamp(-turn*.039,-.043,.043);
    bird.rotation.z=.009*s(t*1.87)-.033*dip+.008*attention;
    (near?neck:farNeck).pose(t,dip,attention,gaze,flow);
    for(let i=0;i<2;i++){
      const f=feet[i];f.visible=distance<9;
      if(!f.visible)continue;
      let ph=stroke+i*Math.PI;
      f.rotation.set(.17*c(ph),(.63+.14*c(ph))*(i===0?-1:1),.37+.52*s(ph)+.16*speed);
    }
  }
  return {root,pose,tip}
}
