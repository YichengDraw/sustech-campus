// Yidan, north reading room. Positions and the repeated strip fixtures are
// based on the ground-floor library photo. Keep real table places clear.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,shift} from './kit.js';

export function readingWay(k,p,h,r){
 const P=(x,z=0)=>shift(p,r,x,z);
 // Inside the opaque bay, a thin plaster return hides the exterior
 // terracotta backing. A dark stain-resistant lining runs up to chair height.
 const centre=-187.391;
 k.box([centre,-12.224],2.287,1.562,4.440,.008,0xe4dfd8,'read');
 k.box([centre,-12.234],.559,1.521,.996,.013,0x6d6564,'textile');
 k.box([centre,-12.234],1.059,1.535,.013,.018,0x999690,'alum');
 k.box([centre,-12.244],.108,1.542,.10,.015,0x444443,'alum');
 for(const s of [-1,1])k.box([centre+.777*s,-12.229],2.26,.014,4.4,.022,0xaca8a2,'alum');
 // Black folded channel, two clear ends and reverse-printed acrylic. Viewed
 // from either side the arrows still point to the same rooms.
 const edge=0x3a3433,cream=0xe3cda9,red=0xbc4936;
 const rail=(x,y,w,b,d=.038,c=edge)=>k.box(P(x),h+y,w,b,d,c,'alum',r);
 const mark=(a,b,c,d,w,col=edge)=>{
  const u=P(-a),v=P(-c);
  k.rod([u[0],h+b,u[1]],[v[0],h+d,v[1]],w,col,'alum','round');
 };
 for(const s of [-1,1]){
  rail(0,s*.179,2.159,.018);
  rail(s*1.071,0,.017,.347);
  rail(s*.703,0,.013,.348,.026);
  k.box(P(s*.72),h+.663,.013,.954,.014,0x473d37,'alum',r);
  k.cyl(P(s*.72),4.375,.024,.011,0x68645f,'alum');
  k.cyl(P(s*.72),h+.198,.017,.034,0x574838,'alum');
 }
 k.box(p,h,1.402,.339,.019,cream,'desk',r);
 for(const side of [-1,1]){
  const label=(x,y,w,ht,t)=>{
   const a=P(-x-side*w*.5,.013*side),b=P(-x+side*w*.5,.013*side);
   k.sign(a,b,h+y,ht,t,'#51413a','',54);
  };
  label(-.443,.049,.293,.074,'密集书库');
  label(-.443,-.028,.302,.045,'Closed Stacks');
  label(-.136,.049,.168,.074,'中庭');
  label(-.136,-.028,.162,.045,'Atrium');
  label(.442,.049,.245,.074,'自习区');
  label(.442,-.028,.256,.045,'Study Area');
  for(const [x,y]of [[-.695,-.126],[.697,.126]]){
   k.box(P(-x,.019*side),h+y,.27,.061,.013,red,'read',r);
   k.box(P(-x,.026*side),h+y-.022,.204,.005,.001,0xce7147,'read',r);
  }
  k.box(P(-.117,.014*side),h,.004,.217,.003,0x886e59,'alum',r);
 }
 // The double-line arrows are part of the frame.
 mark(-.991,.002,-.748,.002,.0134);
 mark(-1.025,.002,-.876,.145,.0124);
 mark(-1.025,.002,-.876,-.141,.0124);
 mark(-.977,.002,-.873,.098,.0068,red);
 mark(-.977,.002,-.873,-.093,.0068,red);
 mark(.775,-.096,.999,.126,.0114);
 mark(.858,.129,1.001,.129,.0124);
 mark(1.001,.129,1.001,-.017,.0124);
 mark(.847,-.071,.964,.046,.0061,red);
}
export function trackLight(k,p,y,lit){
 const [x,z]=p,a=Math.round((x+193.9)/2.52),b=Math.round((z+21.92)/2.54);
 const rows=k.northLights??=[0,0,0,0];
 k.box(p,y-.093,.124,.037,2.54,0x38383b,'alum');
 k.box(p,y-.112,.085,.009,2.538,0x211d1d,'read');
 if(lit){
  k.box(p,y-.115,.077,.015,1.566,0xfbf8f1,'lamp');
  for(const s of [-1,1])k.box([x,z+.789*s],y-.114,.083,.011,.017,0x85837a,'alum');
  rows[b]|=1<<a;
 }
}
export function deskRail(k,p,y,rot,w){
 // Anti-glare channel. Only the recessed underside emits. A continuous
 // return hides the diodes at a normal seated eye height.
 const P=x=>shift(p,rot,x,0);
 if(!k.geos.guideLamp){
  k.geos.guideLamp=new RoundedBoxGeometry(w-.069,.052,.103,1,.0043);
  k.geos.guideBase=new RoundedBoxGeometry(.107,.038,.101,1,.0054);
 }
 const length=w-.089,bright=0xf3f1ec;
 k.primitive('guideLamp',p,y+.493,1,1,1,bright,'desk',rot);
 k.box(p,y+.466,length,.0028,.086,0x686966,'alum',rot);
 k.box(p,y+.4643,length-.026,.0048,.074,0xfff3dc,'lamp',rot);
 for(const side of [-1,1]){
  k.box(P(side*(w-.066)*.5),y+.492,.005,.047,.099,0xc1c6c6,'alum',rot);
  k.box(shift(p,rot,0,side*.048),y+.4651,length,.012,.007,0xd2d2cb,'alum',rot);
 }
 for(let s of [-1,0,1]){
  const q=P(s*(w-.2)*.5),tone=s?0xe7e7e5:0xccd1d3;
  k.box(q,y+.243,s?.026:.017,.469,.041,tone,'desk',rot);
  k.box(q,y+.456,.047,.026,.062,0xc5c6c5,'alum',rot);
  k.primitive('guideBase',q,y+.020,1,1,1,0xe2e2df,'desk',rot);
  k.box(q,y+.001,.106,.0019,.099,0x503d32,'read',rot);
  k.box(shift(q,rot,.029,0),y+.0393,.012,.0014,.041,0x464340,'read',rot);
  for(const u of [-1,1])k.cyl(shift(q,rot,-.029,u*.023),y+.0392,.0034,.00094,0x6e6e6b,'alum');
  k.shadow(q,y-.0107,.215,.186,rot)
 }
}
function pencilCase(k,q,y,r,tone){
 if(!k.geos.studyCase){
  k.geos.studyCase=new RoundedBoxGeometry(.207,.047,.081,2,.0209);
  k.geos.studyZip=new RoundedBoxGeometry(.196,.004,.062,1,.0013)
 }
 k.primitive('studyCase',q,y+.024,1,1,1,tone,'textile',r);
 k.primitive('studyZip',q,y+.038,1,1,1,0x463f3e,'read',r);
 k.box(q,y+.048,.169,.0016,.004,0x373631,'read',r);
 k.box(shift(q,r,.051,0),y+.05,.031,.0027,.005,0xc8c4b0,'alum',r-.22);
 k.shadow(q,y-.011,.318,.169,r)
}
function fileBox(k,p,y,r,tint){
 const q=(x,z)=>shift(p,r,x,z);
 for(let s of [-1,1]){
  k.box(q(0,s*.059),y+.063,.253,.126,.004,tint,'desk',r);
  k.box(q(s*.121,0),y+.062,.006,.124,.116,tint,'desk',r);
 }
 k.box(p,y+.014,.247,.028,.112,0x544d46,'read',r);
 for(let i=0;i<5;i++){
  const colour=[0x87adad,0xe7dbca,0xdbc4a7,0x40424d,0x9b6755][i];
  const h=.148+.021*(i%3),N=q(.001*Math.sin(i*7),-.044+.021*i);
  k.box(N,y+.029+h*.5,.176,h,.018,colour,'read',r);
  k.box(N,y+.033+h,.167,.003,.016,0xe7decc,'desk',r);
  k.box(q(.046-.039*i,-.044+.021*i),y+.04+h,.031,.011,.003,colour,'read',r);
 }
 k.shadow(p,y-.011,.369,.227,r);
}
function takeout(k,p,y,r,col){
 const top=y+.121;
 if(!k.geos.yidanCup)k.geos.yidanCup=new T.CylinderGeometry(.043,.032,.121,26);
 k.primitive('yidanCup',p,y+.061,1,1,1,col,'desk',r);
 for(const [h,radius,H,c] of [[.001,.044,.009,0xf8f5e9],[.007,.041,.005,0xd5ccba],[.011,.037,.005,0xf1e9d8]]){
  k.cyl(p,top+h,radius,H,c,'desk');
 }
 k.box(shift(p,r,.003,.028),top+.0136,.014,.001,.0036,0x56473f,'read',r);
 k.shadow(p,y-.011,.117,.134,r);
}
function lead(k,p,y,r){
 // A loose USB lead on the tabletop between the computer and power rail.
 if(!k.geos.studyLead){
  const points=[[-.161,.01,-.029],[-.193,.003,-.029],[-.235,.0025,-.106],[-.285,.0025,-.128],[-.336,.0026,-.073],[-.381,.002,-.019],[-.45,.002,-.093],[-.489,.004,-.239]];
  k.geos.studyLead=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),34,.00161,6,false)
 }
 k.primitive('studyLead',p,y,1,1,1,0x303335,'read',r);
 k.box(shift(p,r,-.172,-.029),y+.011,.019,.006,.009,0x212323,'alum',r);
 const end=shift(p,r,-.489,-.246);
 k.box(end,y+.004,.009,.006,.022,0xb2b2ae,'alum',r)
}
export function occupiedTables(k,y){
 const near=(a,side,b,d=.303)=>[-190.62+3.298*a+side*d,-15.953+b];
 const {computer,flask,notes,looseCopy}=k.stationery;
 const left=-PI*.5,right=PI*.5;
 // Objects are between the seating centres. Preserve the clear reading
 // rectangle at each playable chair, including the open book by the glass.
 for(const [i,s,b,a,mat] of [[0,-1,-1.459,.067,0xb6b7b9],[1,-1,.192,.012,0x363940],[1,1,1.423,-.138,0xbeb7ab],[2,-1,-.303,-.031,0x7a7f86],[3,-1,-1.527,-.141,0x3e4444],[3,1,.386,.122,0xbabfc1],[4,-1,-.038,-.059,0x5f676e]]){
  const p=near(i,s,b,.317),r=(s<0?left:right)+a;
  computer(k,p,y,r,mat);
  if(i===2)lead(k,p,y,r);
 }
 for(const [i,s,b,a,h]of [[0,1,-1.523,-.083,.048],[0,-1,-.323,.103,.022],[1,-1,1.542,-.097,.051],[2,1,.174,.077,.038],[4,-1,1.44,.147,.062]]){
  const p=near(i,s,b,.279),r=(s<0?left:right)+a;
  looseCopy(k,p,y,r,0xe9dec8,.178,.247,.026);
  if(h>.03)looseCopy(k,shift(p,r,.023,-.013),y+.026,r-.084,0x96553c,.172,.231,h-.026);
 }
 takeout(k,near(0,-1,-.579,.144),y,.123,0xb78152);
 takeout(k,near(1,1,-.383,.221),y,-.145,0xc4a782);
 flask(k,near(1,-1,1.766,.163),y,0,0x749fa7);
 flask(k,near(3,1,-.598,.178),y,0,0x474343);
 notes(k,near(1,1,-1.423),y,right-.066);
 notes(k,near(2,-1,1.43),y,left+.036);
 fileBox(k,near(0,1,.066,.195),y,right+.009,0xbfb6ab);
 fileBox(k,near(1,-1,-.421,.14),y,left-.049,0x445765);
 fileBox(k,near(3,1,1.511,.208),y,right+.042,0xe4d1ae);
 pencilCase(k,near(0,-1,.256,.416),y,left-.413,0x607572);
 pencilCase(k,near(1,1,-.212,.354),y,right+.151,0x743f37);
 pencilCase(k,near(2,1,1.535,.253),y,right+.654,0x35393e)
}

