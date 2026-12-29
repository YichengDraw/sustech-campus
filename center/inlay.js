// The two small four-legged ornaments, wire silhouette and round glazed
// pieces on the illuminated bookcase are visible in the library's photo 2.
// Their silhouettes and colours are fitted; pattern details are interpretive.
import * as T from 'three';
import {TAU,p3} from './kit.js';

export function ornament(k,foot,y,number){
 const pt=(x,z=0)=>[foot[0]+z,foot[1]-x];
 const P=(x,h,z=0)=>p3(pt(x,z),y+h);
 const rod=(a,b,r,c,m='desk')=>k.rod(a,b,r,c,m,r>.008?'disc':'tube');
 if(number===0){
  // Thin wire sculpture and its folded plinth, below the left horse.
  k.box(foot,y+.014,.153,.026,.204,0x545149,'alum');
  k.box(foot,y+.029,.133,.004,.185,0xc5bba6,'alum');
  const legs=[[.055,.032,.018],[-.051,.078,.021],[-.087,.148,.019],[-.043,.216,.008],[-.062,.292,.011]];
  for(let j=0;j<2;j++){
   const v=legs.map(([x,h,z],i)=>P(x+(j?Math.sin(i*2.2)*.019:0),h,j?z:-z));
   for(let i=1;i<v.length;i++)rod(v[i-1],v[i],.0031,0x635c51,'alum');
   for(let i=0;i<3;i++)rod(P(-.072,.206-i*.028,.015),P(.054,.215-i*.038,j?.032:-.018),.0031,0x534934,'alum');
  }
  for(let i=0;i<7;i++){
   const a=P(.025+i*.007,.086+i*.031,-.028);
   rod(a,P(.042+i*.008,.136+i*.028,.049),.0038,0x524331,'alum');
  }
  for(const t of [-1,1]){
   rod(P(-.073,.262),P(.035,.249,.02*t),.004,0x76756b,'alum');
   rod(P(-.073,.262),P(-.068,.364,.041*t),.0036,0x76756b,'alum');
   rod(P(-.068,.364,.041*t),P(.026,.328,.01*t),.0038,0x76756b,'alum');
  }
  return;
 }
 const enamel=number===1?[0x79483a,0x9c543b,0x417775,0x72362b,0xae8054]:[0x354368,0x273856,0x21646b,0x4d5074,0x688897];
 const bronze=0xba985e,body=enamel[0],dark=number===1?0x402b20:0x202b42;
 // Loft an oval barrel, a sloping neck and a rounded tapering muzzle
 // along the local centreline. Ring centres define the posture.
 function loft(profile,indices){
  const rings=profile.map(([x,h,r,d],i)=>{
   const [X,H]=profile[Math.min(profile.length-1,i+1)];
   const [A,B]=profile[Math.max(0,i-1)];
   const a=Math.atan2(H-B,X-A);
   return Array.from({length:12},(_,j)=>{
    const t=TAU*j/12,s=r*Math.sin(t);
    return P(x-Math.sin(a)*s,h+Math.cos(a)*s,d*Math.cos(t));
   });
  });
  for(let i=1;i<rings.length;i++){
   const r=rings[i-1],q=rings[i];
   for(let j=0;j<12;j++){
    const g=(j+1)%12,c=enamel[indices[i-1]||0];
    k.face([r[j],q[j],q[g],r[g]],c,'desk');
   }
  }
 }
 loft([[-.119,.161,.004,.004],[-.115,.163,.028,.027],[-.092,.165,.047,.041],[-.048,.164,.051,.04],[.01,.161,.05,.038],[.047,.164,.048,.044],[.073,.171,.037,.033],[.091,.175,.005,.004]],[1,4,0,1,0,2,4]);
 loft([[.041,.163,.036,.034],[.059,.199,.034,.03],[.072,.223,.031,.025],[.086,.246,.026,.021],[.106,.255,.021,.017],[.123,.246,.012,.012]],[0,2,3,2,1]);
 loft([[.085,.259,.009,.012],[.102,.259,.027,.023],[.122,.254,.023,.019],[.142,.238,.016,.014],[.161,.229,.013,.013],[.167,.229,.002,.002]],[4,0,1,0,3]);
 const ell=(x,h,z,w,d,r,c,m='desk')=>k.primitive('smooth',pt(x,z),y+h,d,r,w,c,m);
 for(const side of [-1,1]){
  const sign=number===1?side:-side;
  const tail=side>0?.011:-.007;
  for(const front of [false,true]){
   const z=(front?.027:.026)*side,x=front?.053:-.077;
   const upper=P(x,.152,z),knee=P(x+(front?.001:-.016)+tail,.09,z*1.15);
   const footx=x+(front?.009:-.024)+sign*(front?.026:-.029);
   const hoof=P(footx,.021,z*1.3);
   rod(upper,knee,.0121,front?enamel[1]:body);
   rod(knee,hoof,.0083,body);
   ell(x+(front?.001:-.016)+tail,.09,z*1.15,.022,.02,.021,enamel[1]);
   rod(P(footx-.002,.028,z*1.3),P(footx,.019,z*1.3),.0098,bronze,'alum');
   ell(footx+.002,.009,z*1.3,.029,.021,.018,dark);
  }
  ell(.113,.262,.022*side,.0078,.004,.0061,0x191a1c);
  rod(P(.104,.272,.013*side),P(.098,.3,.019*side),.0064,body);
  rod(P(.133,.259,.016*side),P(.146,.226,.016*side),.0028,bronze,'alum');
  rod(P(.144,.235,.016*side),P(.076,.215,.031*side),.0025,bronze,'alum');
  for(let i=0;i<5;i++)ell(-.074+i*.022,.16+Math.cos(i)*.014,side*.04,.012,.004,.023,enamel[(i+number)%5]);
  rod(P(-.035,.21,.026*side),P(-.023,.174,.046*side),.004,bronze,'alum');
  ell(-.022,.166,.045*side,.022,.006,.024,bronze,'alum');
  ell(-.022,.166,.049*side,.016,.004,.016,enamel[2]);
 }
 for(let i=0;i<6;i++)rod(P(.086-.009*i,.266-.009*i),P(.072-.009*i,.279-.011*i),.0062,dark);
 rod(P(-.102,.187),P(-.149,.172),.0124,dark);
 rod(P(-.147,.173),P(-.163,.137),.0103,dark);
 rod(P(-.163,.139),P(-.189,.101),.009,dark);
}
export function ceramicOrbs(k,p,y){
 if(!k.geos.galleryOrb)k.geos.galleryOrb=new T.SphereGeometry(.5,28,19);
 for(const [off,r,c] of [[-.291,.145,0x669093],[.002,.087,0x97915c],[.239,.126,0x324962]]){
  const q=[p[0]+off,p[1]];
  k.cyl(q,y+.016,r*.389,.029,0x8f7b5f,'alum',false,false,'disc');
  k.primitive('galleryOrb',q,y+.018+r,r*2,r*2,r*2,c,'desk');
  k.cyl(q,y+.017+r,r*1.003,.004,0xb79b70,'alum',false,false,'disc');
 }
}
