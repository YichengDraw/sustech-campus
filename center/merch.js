// Small items in the college showcase. These are newly designed samples.
import * as T from 'three';
import {PI,TAU,at,p3,shift} from './kit.js';
function profile(k){
 if(k.geos.mugOuter)return;
 const surface=pts=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),24);
 k.geos.mugOuter=surface([[0,.007],[.038,.007],[.042,.003],[.045,.003],[.047,.011],[.058,.019],[.061,.031],[.067,.14],[.066,.153],[.064,.158],[.062,.159]]);
 k.geos.mugInner=surface([[.062,.159],[.059,.157],[.058,.144],[.051,.04],[.047,.026],[.035,.021],[.001,.021]]);
 k.mm.cup=new T.MeshStandardMaterial({metalness:.061,roughness:.252,envMapIntensity:1.248});
}
function mug(k,f,x,z,base,c){
 const p=f.p(x,z);
 k.primitive('mugOuter',p,base,1,1,1,c,'cup',f.a);
 k.primitive('mugInner',p,base,1,1,1,0xf4ebe0,'cup',f.a);
 k.cyl(p,base+.028,.047,.002,0xe9e1db,'cup');
 const handle=t=>f.pt(x+.058+.053*Math.sin(t),base+.087+.044*Math.cos(t),z);
 for(let i=1;i<=12;i++)k.rod(handle((i-1)/12*PI),handle(i/12*PI),.0084,c,'cup');
 // A narrow ceramic slip follows the lip, including the back of the cup.
 for(let j=0;j<17;j++){
  const pt=(i,h,r)=>f.pt(x+r*Math.cos(i*TAU/17),base+h,z+r*Math.sin(i*TAU/17));
  k.rod(pt(j,.143,.067),pt(j+1,.143,.067),.0016,0xf1dfad,'steel');
 }
 f.sign(x+.041,z-.067,x-.041,z-.067,base+.078,.024,'SUSTech','#fff5dc');
 k.shadow(p,base,.32,.265);
}
function tote(k,f,x,z,b,c,txt){
 const a=f.a;
 const group=(u,v,w,l,r,h,t,material='textile')=>f.ctr(x+u,b+v,z+w,l,r,h,t,material);
 group(0,.159,0,.331,.312,.123,0xf0e9d3);
 group(0,.021,0,.333,.044,.126,c);
 group(0,.306,-.003,.343,.037,.125,c);
 group(0,.315,0,.293,.007,.101,0x665141);
 for(const u of [-1,1]){
  group(u*.158,.169,-.063,.004,.26,.006,0x977356);
  group(u*.173,.166,.002,.021,.303,.086,0xd9cbb4);
  for(const v of [-1,1])group(v*.096,.294,u*.067,.025,.064,.011,c);
  const pt=i=>f.pt(x-.096*Math.cos(i*PI/10),b+.316+.138*Math.sin(i*PI/10),z+u*(.063-.011*Math.sin(i*PI/10)));
  for(let i=1;i<=10;i++)k.rod(pt(i-1),pt(i),.0081,c,'textile');
 }
 group(0,.201,-.064,.253,.098,.007,c);
 f.sign(x+.113,z-.071,x-.113,z-.071,b+.202,.065,txt,'#f6eddc');
 f.sign(x+.093,z-.07,x-.093,z-.07,b+.116,.041,'SUSTech','#916249');
}
function notebook(k,f,x,z,b,c,i){
 const h=.286+.019*(i%3),depth=.206+.016*(i%2);
 f.ctr(x,b+h/2,z,.049,h,depth,0xd8d7c1,'desk');
 for(const s of [-1,1])f.ctr(x+s*.028,b+h/2,z,.007,h+.006,depth+.006,c,'desk');
 f.ctr(x,b+h/2,z-depth/2,.062,h+.007,.014,c,'desk');
 for(const t of [.056,.855])f.ctr(x,b+h*t,z-depth/2-.008,.061,.006,.005,0xc7a669,'steel');
 for(let j=0;j<4;j++)f.ctr(x,b+.153+.017*j,z-depth/2-.009,.027,.007,.005,j===3?0xfae8bb:0xc9b18a,'desk');
}
function penStand(k,f,p,z,b,c){
 const centre=f.p(p,z);
 k.cyl(centre,b+.061,.068,.128,0xead8bd,'desk');
 k.cyl(centre,b+.126,.064,.007,0x827765,'wood');
 for(let i=0;i<7;i++){
  const q=i*TAU/7,r=.036,p0=shift(centre,q,r,0),p1=shift(centre,q,r+.016*i/5,0);
  const y=b+.19+i*.007;
  k.rod(p3(p0,b+.082),p3(p1,y),.0069,i%2===0?c:0xd4b476,'desk');
  k.rod(p3(at(p0,p1,.959),y-.014),p3(p1,y),.0073,0xaba186,'steel');
 }
}
export function gifts(k,f,x,z,i,c,txt,zone='sscGifts'){
 profile(k);
 const prev=k.zone;k.zone=zone;
 const l=6.35;
 for(let j=0;j<5;j++)notebook(k,f,x-.441+.071*j,z-.021,l,[c,0xf0cbaa,0x364348,0xa8b993][j%4],i+j);
 mug(k,f,x+.263,z-.047,l,c);
 penStand(k,f,x+.024,z-.03,l,c);
 tote(k,f,x-.249,z-.056,6.987,c,txt);
 const h=7.131;
 const dims=[.169,.237,.154];
 for(let j=0;j<3;j++){
  const t=x+.133+j*.137,height=dims[j];
  f.ctr(t,6.987+height/2,z,.118,height,.133,j===1?c:0xe9d5b7,'desk');
  f.ctr(t,6.987+height-.029,z-.001,.121,.011,.137,0xc8ab75,'steel');
  f.ctr(t,6.987+height*.5,z-.071,.069,.047,.007,j===1?0xe8d594:c,'desk');
 }
 f.sign(x-.363+.103,z-.118,x-.363-.103,z-.118,5.877,.045,'SUSTech','#f8efd6');
 for(const j of [0,1,2]){
  const d=.052*j;f.ctr(x+.267,5.929+d,z-.044,.157,.067,.166,j===1?0xf1d5ae:c,'desk');
  f.ctr(x+.267,5.965+d,z-.044,.162,.009,.175,0xc2a371,'steel');
 }
 k.zone=prev;
}

export function merchantSamples(k){profile(k);return {mug,notebook,tote,penStand};}
