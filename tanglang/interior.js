// Static world-space outlines are reused between frames. A glass wall can
// open onto the city, so only the camera's containing volume is supplied.
import {frame} from '../gym/frame.js';
import {stations} from './line.js';
import {townFrame,levels} from './town.js';
export function interiorQuery(k,office){
 const mall=townFrame(null);
 const gallery=mall.rect(-156.42,-.06,72.64,68.196);
 const hall=stations.map(s=>{
  const f=frame(null,s.origin,s.angle);
  return {s,f,ring:f.rect(-72.07,-s.w,72.07,s.w)};
 });
 const courts=office.plans.map(s=>{
  const f=frame(null,s.origin,s.angle);
  const first=s.id==='A3';
  const ring=first?f.q([[-12.38,0],[13.46,0],[13.46,-14.69],[20.99,-14.69],[20.99,-18.38],[13.46,-18.38],[13.46,-26.79],[-12.38,-26.79]]):f.q([[-20.37,-1.21],[-14.46,-.17],[-10.81,-.09],[14.77,-.09],[14.77,-17.66],[4.19,-17.66],[4.19,-9.97],[-20.37,-9.97]]);
  return {s,f,ring,first,zone:'CITY-'+s.id+(first?' · 门厅':' · 书吧')};
 });
 function locate(x,y,z){
  const b=y-k.ground;
  if(z>275&&z<645){
   for(const {s,f,ring,first}of courts){
    const h=b-s.base;if(h<.053||h>(first?46.553:4.972))continue;
    if(Math.abs(x-s.origin[0])>41.6||Math.abs(z-s.origin[1])>41.6)continue;
    const [u,v]=f.uv([x,z]);
    if(first){
     if(u>-12.153&&u<13.261&&v>-26.61&&v<(h<4.922?-.196:-2.581))return ring;
     if(u>=13.261&&u<20.84&&v>-18.288&&v<-14.816)return ring;
    }else{
     if(u>-20.216&&u<14.615&&v>-9.792&&v<Math.min(-.226,(u+14.321)*.178-.162))return ring;
     if(u>4.353&&u<14.64&&v>-17.496&&v<=-9.791)return ring;
    }
   }
  }
  if(z>490&&b>.133&&b<levels[4]-.312){
   const [u,v]=mall.uv([x,z]);
   if(b>=levels[0]-.22){
    if(u>-149.621&&u<66.041&&v>10.652&&v<34.923)return gallery;
    if(v>.298&&v<11.08&&(Math.abs(u+38.089)<2.719||Math.abs(u-48.343)<2.719)&&b<11.233)return gallery;
   }else if(v>.423&&v<38.444&&(Math.abs(u+70.177)<3.419||Math.abs(u-2.198)<2.578))return gallery;
  }
  for(const {s,f,ring}of hall){
   if(b<s.hall+.059||b>s.platform-2.117||Math.abs(x-s.origin[0])>76||Math.abs(z-s.origin[1])>76)continue;
   const [u,v]=f.uv([x,z]);if(Math.abs(u)<71.883&&Math.abs(v)<s.w-.333)return ring;
  }
  return null;
 }
 k.updaters.push((dt,t,cam)=>{
  const {x,y,z}=cam.position;
  for(const {s,f,first,zone}of courts){
   const root=k.zones[zone];if(!root)continue;
   const dx=x-s.origin[0],dz=z-s.origin[1],r2=dx*dx+dz*dz;
   if(r2>12544){root.visible=false;continue;}
   const h=y-k.ground-s.base,[u,v]=f.uv([x,z]);
   const inside=h>-.298&&h<(first?46.884:5.316)&&u>(first?-13.4:-21.7)&&u<(first?21.3:15.2)&&v>(first?-28.1:-18.81)&&v<.833;
   const windows=v>-.661&&h>-1.65&&h<16+.32*v;
   const skylight=first&&h>=45.5&&Math.abs(u)<48.9&&v>-58&&v<39.8;
   root.visible=inside||windows||skylight;
  }
 });
 return locate;
}
