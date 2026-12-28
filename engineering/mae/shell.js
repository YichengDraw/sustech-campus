import {PI,TAU,rand} from '../../science/kit.js';
import {cutwall,ivory,steel,section,mid} from '../common.js';
import {ground as Y,top as H,milk,satin,graphite,panel,canvas} from './hardware.js';

export const rooms={
 water:[54.8,.35,70.54,14.06],
 solid:[70.7,.35,86.5,14.06],
 visual:[90.6,.35,105,8.15],
 panorama:[90.6,8.31,105,15.67],
 flight:[109.3,.35,123.85,10.85]
};
export const name={water:'流体力学教学实验室',solid:'固体力学教学实验室',visual:'可视化平台',panorama:'VR 教学实验室',flight:'航空航天教学实验室'};
const en={water:'FLUID MECHANICS',solid:'SOLID MECHANICS',visual:'VISUALIZATION LAB',panorama:'VIRTUAL REALITY',flight:'FLIGHT SIMULATOR'};
// The annotation inside the room is documentary. No room numbers are inferred.
const inside=0xeceae4,graph=0x6f7372,black=0x272a2c,duct=0x5c5c5d;
export const entries={water:[66.183,14.14],solid:[82.438,14.14],visual:[105.08,4.238],panorama:[90.52,12.027],flight:[109.22,8.974]};
function gateway(env,a,b,c,d,id){
 const {k,ink,doors}=env;
 const f=k.axis(a,b,c,d);
 if(!id){cutwall(k,f,.076,H-.076,[],inside,.16);return;}
 const [x,z]=entries[id],u=Math.hypot(x-a,z-b),w=id==='flight'?1.963:1.814;
 const doorH=2.53;
 cutwall(k,f,.076,H-.076,[[u-w/2,u+w/2,doorH]],inside,.16);
 doors.pair(f,u,w,name[id],true,.078,1);
 const s=u>f.L*.5?-1:1;
 const y=1.569,plaque=ink.tag(name[id],en[id]);
 const p=u+s*(w*.5+.626);
 f.box('rail',p,y,.105,.956,.239,.053,satin);
 f.side('maeLabels',p-.462,p+.462,y-.104,y+.104,.134,0xffffff,plaque);
 f.box('seatBase',u,2.938,.113,.446,.166,.054,0x256256);
 f.side('maeLabels',u-.209,u+.209,2.864,3.01,.143,0xffffff,ink.add('exit',143,50,(c,w,h)=>{
   c.fillStyle='#245843';c.fillRect(0,0,w,h);
   c.fillStyle='#d6fddc';c.font='600 24px "Noto Sans CJK SC",sans-serif';c.fillText('安全出口',24,35);
 }));
 f.box('inside',u+1.117*s,1.196,.096,.124,.146,.037,0x9b9e9b);
 f.box('inside',u+1.117*s,1.197,.127,.093,.11,.032,0x36413f);
 f.box('beacon',u+1.117*s,1.225,.149,.062,.008,.007,0xaee0dd);
}
function partition(k){
 const length=14.526,z=8.23,y0=Y,y1=3.275;
 const f=k.axis(90.536,z,105.062,z);
 f.box('plaster',length/2,(H+y1)*.5,0,length,H-y1,.16,ivory,true);
 f.box('inside',length/2,y1-.102,0,length,.205,.167,0xe4e4df);
 f.box('seatBase',length/2,y1-.211,0,length,.039,.146,0x616667);
 f.box('trim',length/2,Y+.035,0,length,.069,.104,0x8f9494);
 for(let i=0;i<=12;i++){
  if(i===0||i===12)f.box('trim',length*i/12,1.582,0,.058,2.94,.123,0x697276);
  else f.box('rail',length*i/12,1.582,0,.013,2.94,.036,0x939a97);
  if(i<12){
   f.side('window',length*i/12+.008,length*(i+1)/12-.008,Y+.065,y1-.192,0,0x9caeb2);
   f.box('inside',length*(i+.52)/12,1.185,0,.929,.014,.023,0xd0d7d5);
  }
 }
 f.solid(length/2,(y1+Y)/2,0,length,y1-Y,.093);
 for(let x of [2.441,8.52,12.424])for(let t of [-1,1]){
  f.box('inside',x,3.243,t*.104,.989,.204,.057,0x404849);
  for(let i=-2;i<=2;i++)f.box('trim',x,3.249+i*.033,t*.136,.977,.009,.016,0x979d9e);
 }
 const trim=0xa77146;
 for(let end of [.074,1.063]){
  f.box('honey',end,1.63,0,.092,3.068,.15,trim);
  f.box('honey',end,1.614,.086,.042,3.009,.027,0xba9669);
 }
 f.box('honey',.568,3.068,0,1.094,.108,.149,trim);
}
function terazzo(k){
 const random=rand(168727),n=512;
 const {ctx:c,mat}=canvas(k,'maeStone',n,n,{repeat:true});
 const a=c.createImageData(n,n);
 for(let t=0;t<n*n;t++){
   let s=(random()+random()+random()-1.5)*5.4;
   const j=t<<2;
   a.data[j]=238+s;a.data[j+1]=235+s;a.data[j+2]=230+s;a.data[j+3]=255;
 }
 c.putImageData(a,0,0);
 for(let i=0;i<5929;i++){
  let x=random()*n,y=random()*n,z=.32+random()*1.738;
  c.fillStyle=random()>.44?'rgba(116,125,129,.30)':'rgba(255,244,236,.66)';
  c.beginPath();c.ellipse(x,y,z,z*(.238+random()*.641),random()*PI,0,TAU);c.fill();
 }
 c.fillStyle='rgba(60,63,66,.89)';c.fillRect(0,0,n,2.86);c.fillRect(0,0,2.86,n);
 c.fillStyle='rgba(255,255,255,.68)';c.fillRect(0,2.86,n,1.4);c.fillRect(2.86,0,1.4,n);
 mat.roughness=.303;mat.metalness=.027;mat.name='力航实验室细石砖';
}
function tile(k,r,zone){
 const [x,z,u,v]=r;
 const carpet=zone==='visual'||zone==='panorama';
 if(carpet)k.floor('carpet',x-.018,z-.015,u+.018,v+.015,Y,zone==='visual'?0xb5babd:0x97afc7,1.218,1.184);
 else k.floor('maeStone',x-.018,z-.015,u+.018,v+.017,Y,0xf7f7f6,.98,.98);
 k.collision((x+u)*.5,Y-.022,(z+v)*.5,u-x,.044,v-z);
}
function diffusers(k,x,z,ceiling,soft){
 k.box('trim',x,ceiling-.009,z,.629,.053,.638,soft?0xb8b7b1:duct);
 k.box('inside',x,ceiling-.038,z,.571,.035,.58,soft?0x777677:black);
 for(let i=0;i<11;i++)k.box('inside',x+(i-5)*.046,ceiling-.064,z,.023,.018,.536,soft?satin:0x444747);
 k.box('inside',x,ceiling-.079,z,.549,.023,.026,soft?satin:0x474848);
}
function track(k,x,start,end,h=3.706){
 const span=end-start,n=Math.floor(span/2.72);
 k.box('seatBase',x,h+.057,(end+start)/2,.231,.087,span,black);
 for(let d of [-1,1])k.box('trim',x+d*.115,h+.044,(end+start)/2,.018,.071,span+.024,0xd2d1c8);
 for(let j=0;j<=n;j++){
  const u=start+span*j/n;
  k.box('trim',x,(h+H)*.5,u,.013,H-h,.015,0x666667);
  if(j<n){
   let z=start+span*(j+.48)/n;
   k.box('inside',x,h+.043,z,.218,.112,1.601,0xbab9b3);
   k.box('glow',x,h-.022,z,.195,.031,1.554,0xffffff);
  }
 }
}
function openCeiling(k,r,id){
 const [x,z,X,Z]=r,midX=mid(x,X),midZ=mid(z,Z),len=X-x,span=Z-z;
 const t=id==='flight'?4.197:4.143;
 k.box('hall',midX,H-.034,midZ,len,.066,span,0x38383a);
 for(let s of [-1,1])k.box('inside',midX+t*s*.765,5.291,midZ,.488,.868,span,0x47474a);
 for(let j=0;j<4;j++){
  const v=z+.88+(span-1.76)*j/3;
  k.box('inside',midX,5.596,v,len,.372,.249,0x494841);
  k.box('seatBase',midX,4.763,v,len,.273,.536,duct);
  for(let d of [-1,1]){
   let u=midX+len*.224*d;
   k.box('inside',u,4.473,v,1.682,.421,.872,0x676769);
   diffusers(k,u,v,4.251,false);
   for(let s of [-1,1]){
    k.box('trim',u+s*.868,4.964,v,.015,1.256,.018,0x7d7a77);
    k.box('trim',u+s*.667,4.193,v,.081,.021,1.053,graph);
   }
  }
  for(let i=0;i<6;i++)k.box('trim',x+(i+.5)*len/6,4.762,v,.041,.286,.553,0x838280);
 }
 for(let side of [-1,1]){
  const u=midX+side*.24;
  k.beam('trim',[u,5.061,z+.091],[u,5.061,Z-.156],.116,0x6f6b65);
  for(let i=0;i<6;i++){
   let v=z+(i+.52)*span/6;
   k.beam('trim',[u,5.061,v-.042],[u,5.061,v+.043],.127,0x858383);
  }
 }
 for(let j=0;j<5;j++)track(k,x+len*(j+.53)/5,z+.173,Z-.308,id==='flight'?3.773:3.846);
 for(let side of [-1,1]){
  const u=side===-1?x+.194:X-.194;
  k.box('plaster',u,t-.071,midZ,.48,.173,span,inside);
  k.box('inside',u,(H+t)*.5,midZ,.44,H-t,span,0x313334);
 }
 for(let side of [-1,1]){
  const v=side===-1?z+.147:Z-.147;
  k.box('plaster',midX,t-.071,v,len,.192,.403,inside);
  k.box('inside',midX,(H+t)*.5,v,len,H-t,.312,0x313334);
 }
}
function blinds(k,id){
 const [x,z,X,Z]=rooms[id];
 let centres=[];
 if(id==='flight')centres=[112.41,120.72];
 if(id==='visual')centres=[92.70,95.75,98.81,101.99];
 if(id==='water'||id==='solid')for(let i=4;i<=14;i++){
  const u=98.806-3.052*i;if(u>x&&u<X)centres.push(u);
 }
 for(let [j,u] of centres.entries()){
  const width=id==='flight'?1.67:1.654,hi=id==='visual'?3.273:4.016;
  const low=({flight:[.654,3.662],visual:[.601,.626,.602,.631],solid:[2.761,3.226,3.117],water:[1.006,.613,1.38]})[id][j%(id==='flight'?2:id==='visual'?4:3)];
  const left=Math.max(x,u-width*.5),right=Math.min(X,u+width*.5),len=right-left;
  k.box('inside',mid(left,right),hi+.037,.403,len+.027,.094,.083,0xc7c4bb);
  k.box('fabric',mid(left,right),mid(hi,low),.399,len,hi-low,.021,0xe6e3d8);
  k.box('trim',mid(left,right),low,.399,len+.018,.027,.047,0xb2b2ae);
  k.box('inside',right-.029,hi-.667,.442,.004,1.336,.005,0x998f82);
 }
}
function ceiling(k,r,id){
 const [x,z,X,Z]=r,len=X-x,span=Z-z,midX=mid(x,X),midZ=mid(z,Z);
 const V=3.348;
 k.box('hall',midX,mid(V+.143,H-.043),midZ,len,H-.186-V,span,0x595856,0,true);
 for(let i=0,n=Math.round(span/.159);i<n;i++){
  const t=z+span*(i+.5)/n;
  k.box('inside',midX,V+.057,t,len,.159,.063,0xdeddd8);
 }
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
  const t=x+(i+.5)*len/5,u=z+(j+.5)*span/3;
  k.box('trim',t,V-.028,u,.224,.048,1.49,0xb9b6b3);
  k.box('glow',t,V-.057,u,.17,.026,1.37,0xecf3f1);
  if(i<4&&j===1)diffusers(k,t+len*.1,u+.817,V-.028,true);
 }
}
export function shell(env){
 const {k}=env;
 terazzo(k);
 // Wall thickness .16 m. Floor finish is 20 mm above the adjoining corridor.
 for(let x of [54.72,70.62,86.58])gateway(env,x,.341,x,14.141);
 gateway(env,54.641,14.14,70.62,14.14,'water');gateway(env,70.62,14.14,86.659,14.14,'solid');
 gateway(env,90.52,.331,90.52,8.23);gateway(env,90.52,8.23,90.52,15.75,'panorama');
 gateway(env,105.08,8.23,105.08,.331,'visual');gateway(env,105.08,15.749,105.08,8.23);
 gateway(env,90.46,15.75,105.181,15.75);
 gateway(env,109.22,.331,109.22,10.93,'flight');gateway(env,109.174,10.93,123.917,10.93);
 partition(k);
 for(let [id,r]of Object.entries(rooms)){
  section(k,name[id]+' · 室内',r,0,H,49,()=>{
   tile(k,r,id);
   if(['flight','water','solid'].includes(id))openCeiling(k,r,id);
   else ceiling(k,r,id);
   if(id!=='panorama')blinds(k,id);
  });
 }
}

