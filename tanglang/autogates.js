// Sliding glass screens at the M-deck footbridge landings. The guide track
// and fixed sidelights are static. The centre leaves move as two separate
// Rapier bodies using the same matrix update as other movable furniture.
import * as T from 'three';
import {D} from '../src/base.js';
const steel=0x536065,aluminum=0x929c9b,rubber=0x222c30,warm=0xe9e4d5;
export function autoGates(city,f,links,b,customLabel=null){
 const {k}=f;
 const sensors=[],pane=customLabel?'iPane':'galleryPane';
 for(const [i,u] of links.entries()){
  city.zone(customLabel||'商场联桥感应门'+i,f.p(u,.2),119);
  const v=.42,H=2.802,span=2.4,w=1.227;
  const leaves=[];
  const label=customLabel||'塘朗城 '+(i?'B':'A')+' 口自动门';
  const midY=b+H*.5;
  f.ctr(u,b+H+.233,v,span*2+.214,.465,.318,steel,'galleryFascia',0,true,true);
  f.ctr(u,b+H+.427,v,span*2+.368,.087,.448,aluminum,'galleryEdge');
  f.ctr(u,b+H+.038,v,span*2+.177,.066,.219,rubber,'galleryEdge');
  f.ctr(u,b+.013,v,span*2+.086,.026,.346,aluminum,'galleryFascia');
  f.ctr(u,b+.027,v,4.37,.013,.05,rubber,'galleryEdge');
  for(let side of [-1,1]){
   const x=u+1.826*side;
   f.ctr(x,midY,v-.151,1.239,H,.038,0x99b7bc,pane,0,false,true);
   f.ctr(x+.566*side,midY,v-.151,.091,H,.121,steel,'galleryEdge',0,true,true);
   f.ctr(x-.57*side,midY,v-.151,.066,H,.097,steel,'galleryEdge');
   for(const y of [.059,1.247,H-.064]){
    f.ctr(x,b+y,v-.151,1.161,y>1&&y<2?.053:.117,.082,y>1&&y<2?warm:aluminum,'galleryFascia');
   }
   f.ctr(u,b+H+.112,v+.198*side,.326,.098,.116,rubber,'galleryEdge');
   f.ctr(u,b+H+.116,v+.259*side,.049,.027,.019,0x63e3a3,'indicator');
   f.sign(x+.487,v-.194,x-.487,v-.194,b+1.433,.127,'自动门   AUTO','#fafbef','#48575a');
   f.sign(x-.487,v-.095,x+.487,v-.095,b+1.433,.127,'自动门   AUTO','#fafbef','#48575a');
   const z=v+.014;
   const start=u+side*.616;
   const pivot=new T.Group();
   pivot.position.fromArray(f.pt(start,midY,z));
   pivot.rotation.y=f.a;
   pivot.name=label+(side<0?' 左':' 右');k.getZone().add(pivot);
   const binding=k.bind(pivot,()=>{
    f.ctr(start,midY,z,w-.026,H-.064,.032,0x96b5bc,pane);
    for(const a of [-1,1]){
     f.ctr(start+a*(w*.5-.022),midY,z,.044,H,.083,steel,'galleryEdge');
     f.ctr(start+a*(w*.5-.057),midY,z,.017,H-.134,.066,rubber,'galleryEdge');
    }
    for(const y of [.067,H-.066])f.ctr(start,b+y,z,w,.134,.093,aluminum,'galleryFascia');
    for(const y of [1.146,1.292])f.ctr(start,b+y,z,w-.087,.026,.047,warm,'galleryTrim');
    for(const a of [-1,1]){
     // Double chevrons point in the direction of travel.
     f.beam(start-.179*side,b+1.167,z+.026*a,start-.091*side,b+1.221,z+.026*a,.009,light,'galleryTrim');
     f.beam(start-.179*side,b+1.267,z+.026*a,start-.091*side,b+1.221,z+.026*a,.009,light,'galleryTrim');
     f.ctr(start+.261*side,b+1.22,z+.026*a,.429,.059,.018,light,'galleryTrim');
    }
   });
   const body={pivot,offset:[0,0,0],size:[w,H,.091],active:false};
   k.kinematics.push(body);leaves.push({pivot,binding,body,start,z,side});
  }
  const [cx,cz]=f.p(u,v),y=b+k.ground,ca=Math.cos(f.a),sa=Math.sin(f.a);
  const speaker=new T.Vector3(cx,y+H,cz);
  let hold=0,opening=false,t=0;
  function step(dt,p){
   let seen=false;
   if(p&&p.y>=y-.49&&p.y<y+3.517){
    const x=p.x-cx,z=p.z-cz;
    const X=x*ca-z*sa,Z=x*sa+z*ca;
    seen=Math.abs(X)<2.737&&Math.abs(Z)<4.426;
   }
   if(!seen&&!t&&!opening)return false;
   hold=seen?1.128:Math.max(0,hold-dt);
   const request=hold>.0;
   if(request!==opening){
    opening=request;D.sound?.door?.(request,speaker);
   }
   const q=opening?Math.min(1,t+dt/.669):Math.max(0,t-dt/.944);
   if(t===q)return false;
   t=q;
   const shift=t*t*(3.-2.*t)*1.198;
   for(const leaf of leaves){
    const x=leaf.start+shift*leaf.side;
    const p=f.p(x,leaf.z);
    leaf.pivot.position.x=p[0];leaf.pivot.position.z=p[1];
    leaf.binding.dirty=leaf.body.active=true;
   }
   return true;
  }
  sensors.push({label,step,u,v,b,origin:[cx,y,cz],leaves,get progress(){return t;}});
 }
 k.updaters.push((dt,time,camera)=>{
  const p=D.player?.fly?null:D.player?.feet||camera?.position;
  for(const door of sensors)door.step(dt,p);
 });
 return sensors;
}
const light=0xfbf3db;
