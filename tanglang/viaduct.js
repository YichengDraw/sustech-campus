import * as T from 'three';
import {Panels} from './mesh.js';
import {clamp,PI,at,distance} from '../center/kit.js';
import {baseY,lines,stations,onTrack} from './line.js';
import {frame} from '../gym/frame.js';
const rail=0x5e4336,head=0xafb5b7,tie=0x706c61,silver=0xbabcb7,
      soffit=0x92918b,deck=0x777572,pale=0xdbdcd7,wire=0x303b3b;
function strip(k,list,profile,c,m='girder',cast=false){
 for(let j=0;j<profile.length-1;j++){
  const [za,ya,col]=profile[j],[zb,yb]=profile[j+1];
  let l=onTrack(list[0],0,ya,za),r=onTrack(list[0],0,yb,zb);
  for(let i=1;i<list.length;i++){
   const b=list[i],a=list[i-1];
   let v=onTrack(b,0,ya,za),w=onTrack(b,0,yb,zb);
   k.face([l,r,w,v],col??c,m,[[a.s*.18,0],[a.s*.18,1],[b.s*.18,1],[b.s*.18,0]],cast);
   l=v;r=w;
  }
 }
}
function clearance(t,li){return li.stops.some(s=>Math.abs(s-t.s)<73.2);}
function sections(li,start,end,spacing){
 const n=Math.ceil((end-start)/spacing),out=[];
 for(let i=0;i<=n;i++)out.push(li.at(start+(end-start)*i/n));
 return out;
}
function overheadPole(k,t,s,v){
 const r=(x,y,z)=>onTrack(t,x,y,z);
 function part(x,y,z,X,Y,Z,d,c){k.rod(r(x,y,z),r(X,Y,Z),d,c,'wire','tube');}
 const p=r(0,0,v);
 k.box([p[0],p[2]],p[1]+3.1,.28,6.55,.24,0x606860,'girder',t.angle);
 k.box([p[0],p[2]],p[1]+.16,.39,.54,.34,0x6c7773,'girder',t.angle);
 part(0,5.49,v,0,5.49,-v*.36,.049,0x7d8280);
 part(0,4.2,v,0,5.49,-v*.28,.041,0x676e69);
 part(0,5.485,.186*s,0,4.737,.186*s,.026,0x777d7a);
 part(0,4.773,.22*s,0,4.781,-.31*s,.026,0x67706b);
 part(0,6.1,v,0,5.49,0,.013,wire);
 for(let j=0;j<5;j++)part(0,5.49,v*(.89-j*.034),0,5.49,v*(.879-j*.034),.103,0xacc0b8);
}
function beamSegments(k,li,lo,hi){
 const points=sections(li,lo,hi,7.8),far=sections(li,lo,hi,24.1);
 k.zone='viaduct';
 // The edges of the prestressed box girder turn under both bearing pads.
 strip(k,far,[[-2.37,1.04],[-2.37,-.73,0xb4b4ad],[-1.56,-1.98,0x8e908e],[1.56,-1.98,0x979794],[2.37,-.73,0xc6c8bf],[2.37,1.04]],0xcaccc5,'girder',true);
 strip(k,far,[[-2.37,-.27],[2.37,-.27]],deck);
 const geom=far.map(t=>[onTrack(t,0,-.27,-2.37),onTrack(t,0,-.27,2.37)]);
 for(let i=1;i<geom.length;i++)k.hit.collision([...geom[i-1],...geom[i]],[0,1,3,0,3,2]);
 k.zone='rail';
 for(const dir of [-1,1]){
  const c=dir*.7175,q=dir*2.37;
  strip(k,points,[[q,1.04],[q-dir*.17,1.04,0xadb1ad],[q-dir*.17,-.25]],pale);
  strip(k,points,[[q+dir*.019,-.47],[q+dir*.019,-.4]],0x9a9991);
  strip(k,points,[[c-.066,-.256],[c-.039,-.023,head],[c+.039,-.023,0x785951],[c+.066,-.256]],rail);
  strip(k,points,[[c-.20,-.246],[c+.20,-.246]],0x957d6b);
 }
 // Shadow beneath the cable channel and the maintenance planking.
 strip(k,points,[[-1.94,-.22],[-1.57,-.22]],0x4e504b);
 strip(k,points,[[-2.02,.076],[-1.68,.076,0x6c6d62],[-1.68,-.18]],0x9c9f95);
 k.zone='fastener';
 for(let s=lo+.2;s<hi;s+=.681){
  const t=li.at(s);
  k.primitive('railPair',[t.x,t.z],t.y,1,1,1,0xffffff,'railSeat',t.angle);
 }
}
function wires(k,li,a,b){
 const n=Math.max(1,Math.ceil((b-a)/40.5)),dir=(li.i&1)?-1:1;
 for(let j=0;j<=n;j++){
  const t=li.at(a+(b-a)*j/n),s=(j%2===1?-1:1);
  if(j<n&&j>0){k.zone='mast';overheadPole(k,t,s,dir*2.17);}
  if(j===0)continue;
  const f=li.at(a+(b-a)*(j-1)/n);
  const W=(u,h=0)=>onTrack(li.at(f.s+(t.s-f.s)*u),0,5.49-.265*4*u*(1-u)+h,(u*2-1)*.186*s);
  k.zone='catenary';
  const start=onTrack(f,0,4.731,-s*.186),end=onTrack(t,0,4.731,s*.186);
  k.rod(start,end,.013,wire,'wire');
  let v=W(0);
  for(let i=1;i<=4;i++){
   const u=i/4,w=W(u);
   k.rod(v,w,.012,wire,'wire');
   if(i<4)k.rod(w,onTrack(li.at(f.s+(t.s-f.s)*u),0,4.731,(u*2-1)*.186*s),.008,wire,'wire');
   v=w;
  }
 }
}
function supports(k,li) {
 for(const s of li.piers){
  const t=li.at(s),p=[t.x,t.z],y=t.y;
  const bottom=k.H(...p)-baseY;
  if(y-bottom<2.72)continue;
  const h=y-bottom-1.92;
  k.zone='pier';
  k.box(p,y-2.13,1.86,.42,3.83,0xa2a6a2,'girder',t.angle,true);
  k.box(p,(y+bottom)/2-1.48,1.56,h+.71,2.02,0xc0c1bb,'girder',t.angle,true,true);
  k.zone='rail';
  k.box(p,y-2.49,1.81,.33,3.17,0xb4b4ac,'girder',t.angle);
  k.box(p,bottom-.07,1.84,.83,2.32,0x7f8179,'girder',t.angle);
  for(let z of [-1,1]){
   const q=onTrack(t,-.735,-2.43,z*1.11);
   k.cyl([q[0],q[2]],y-h*.5-2.43,.064,h,0x6a6e6a,'wire',false,false,'tube');
  }
 }
}
function trackAtStation(k,li,o){
 const pts=sections(li,o-74.06,o+74.06,12);
 k.zone='platformTrack';
 strip(k,pts,[[-2.101,-.26],[2.101,-.26]],0x625d5a);
 for(const dir of [-1,1]){
  const q=dir*.7175;
  strip(k,pts,[[q-.09,-.22],[q-.035,0,head],[q+.035,0,0x5e4037],[q+.09,-.22]],rail);
 }
 for(let s=o-73.6;s<o+73.6;s+=.63){
  const t=li.at(s);
  k.box([t.x,t.z],t.y-.181,.19,.125,2.09,tie,'girder',t.angle);
 }
 const t=li.at(o);
 k.box([t.x,t.z],t.y+4.73,148.18,.042,.042,wire,'girder',t.angle);
}
export function viaduct(k){
 k.mm.girder=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.835,metalness:.082});
 // One matrix per transverse pair keeps both fasteners on the exact rail
 // curves without four independent matrix arrays on startup.
 const railSeat=new Panels();
 for(const dir of [-1,1]){
  const v=dir*.7175;
  railSeat.box(0,-.195,v,.255,.111,.432,tie);
  railSeat.box(0,-.118,v+.121*dir,.142,.077,.123,0x513f36);
 }
 k.geos.railPair=railSeat.build();
 k.mm.railSeat=new T.MeshStandardMaterial({vertexColors:true,roughness:.835,metalness:.082});
 k.mm.wire=new T.MeshStandardMaterial({roughness:.646,metalness:.293});
 for(const li of lines){
  let start=li.start;
  for(const o of li.stops){
   if(o>li.end)continue;
   beamSegments(k,li,start,o-73.241);wires(k,li,start,o-73.241);
   trackAtStation(k,li,o);
   start=o+73.241;
  }
  if(start<li.end){beamSegments(k,li,start,li.end);wires(k,li,start,li.end);}
  supports(k,li);
 }
}
