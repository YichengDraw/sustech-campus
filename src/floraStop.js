// Clipped hedge on the platform at the Huiyuan shuttle stop, 2021/06.
import * as T from 'three';
import {seedRand} from '../center/kit.js';
export function stopLeaves(q,y){
 const {k}=q,r=seedRand(48277),up=new T.Vector3(0,1,0),across=new T.Vector3(1,0,0);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([
  0,0,-.5,-.453,.043,-.164,-.431,.092,.189,0,.231,.55,
  .431,.092,.189,.453,.043,-.164,0,-.071,.025],3));
 g.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);
 g.computeVertexNormals();k.geos.newShoot=g;
 const root=new T.Quaternion(),twist=new T.Quaternion();
 // Stagger the foliage along the sheared faces. The shaded interior is
 // smaller than the leaf envelope, so the sides never become a solid row.
 for(let j=0;j<38;j++){
   const center=41.725+j*.221,base=k.blend(j<6?0x64863e:0xb0c658,.081);
   const h=j<6?1.187+.093*r():.587+.021*r();
   const w=11.737;
   function leaf(u,l,v,yaw,tilt,light){
     root.setFromAxisAngle(up,q.a+yaw);
     root.multiply(twist.setFromAxisAngle(across,tilt));
     root.multiply(twist.setFromAxisAngle(up,r()*6.283));
     k.primitive('newShoot',q.p(u,w+v),y+l,.049+r()*.044,.057,.062+.067*r(),
       base.clone().multiplyScalar((.654+.769*r())*light),'leaf',root);
   }
   for(let sign of [-1,1]){
     // Tufts and individual offshoots make short gaps dark at close range.
     const pos=q.p(center,w+sign*.225);
     k.primitive('smooth',pos,y+h*.546,.42,h*.789,.517,
       base.clone().multiplyScalar(.341+.161*r()),'leaf',q.a+r()*.27);
     k.primitive('thicket',pos,y+h*.569,.426,h*.788,.531,
       base.clone().multiplyScalar(.809+.233*r()),'shrub',q.a+r()*.39);
     const count=j<6?176:86;
     for(let i=0;i<count;i++){
       const u=center+.278*(r()-.5),l=.103+(h-.09)*((i+r())/count);
       leaf(u,l,sign*(.466+r()*.086),0,sign*(.706+.965*r()),.664+.31*l/h);
     }
   }
   for(let i=0;i<111;i++)
     leaf(center+.252*(r()-.5),h+.036*(.5-r()),1.036*(r()-.5),0,1.117*(r()-.5),1.072);
   if(j===0||j===5||j===37){
     const sign=j===0?-1:1;
     for(let i=0;i<(j===37?307:642);i++){
       const l=(j===5?.542:.105),v=1.031*(r()-.5);
       leaf(center+sign*(.058+.08*r()),l+r()*(h-l),v,sign*1.5708,.743+.926*r(),.711);
     }
   }
 }
}
