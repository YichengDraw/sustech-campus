import {at,positive,distance,PI,p3,rad,yaw,edgeLoop,shift,frame,faceFrame,expand,shade,datum,A,B,id,cw,loop,blocks,resolve,fillet,lineFace,roundRect,ink,shadow,steel,metal,silver,bronze,honey,gold,glass,ash,beige} from './buildings.js';
const ivory=0xd5d4ce,sand=0xb49d84,brown=0x876f5f,basalt=0x515861,dusk=0x414752,iron=0x343e47;
const skin=(m,b,t,n,style,c,repeat,opt={})=>m[0].edge(m[1],m[2],b,t,n,style,c,{repeat,...opt});
const row=(city,f,l,r,z=0)=>[city,f.p(l,z),f.p(r,z)];
const grille=0x79848a;
// The two balustrades on the western face share a deep recess. Towers 2-4
// have a three-storey interruption, bounded by a continuous bronze wrap.
function gallery(s,i,main){
 const {city,k,n,ring,start:b,height:t,count,step,origin,unit,deck,near,detail}=s;
 const [a,z]=loop(ring,i),f=faceFrame(k,a,z),L=f.l,h=L/2;
 const broad=L>18,w=broad?3.62:Math.max(1.92,L*.174),l=-h+w,r=h-w;
 const idle=main?14:-10;
 const brass=main?0xab8e75:0x967d68;
 const pitch=Math.max(1,Math.round((r-l)/4.9));
 const recess=main?1.49:1.12;
 // Projecting piers flanking the window bays, and fully recessed glazing.
 skin(row(city,f,-h,l),b,t,count,22,basalt,1);
 skin(row(city,f,r,h),b,t,count,22,basalt,1);
 skin(row(city,f,l,r,-recess),b,t,count,7,iron,pitch);
 for(const x of [l,r]){
  const x0=x===l?x+.04:x-.04;
  city.box(f,x0,(t+b)*.5,-recess/2,.172,t-b,recess+.16,basalt);
 }
 city.box(f,-h+.17,(t+b)/2,.115,.374,t-b,.42,brass);
 city.box(f,h-.17,(t+b)/2,.115,.374,t-b,.42,brass);
 for(let j=1;j<pitch;j++)city.box(f,l+j*(r-l)/pitch,(t+b)/2,-.467,.18,t-b,1.31,0x8c9297);
 let rails=main?0xbfc1bc:0x9ca3a6;
 for(let q=0;q<count;q++){
  const y=b+q*step,refuge=q>=idle&&q<idle+3;
  const band=refuge?0x424852:rails;
  // Full depth slabs and undersides cast onto the balcony row.
  city.box(f,0,y+.064,-.535,L-.274,.267,1.674,band);
  city.box(f,0,y+.236,.238,L-.275,.087,.128,0x494d4f,0,near);
  if(refuge){
   city.box(f,0,y+.39,.149,L-.356,.257,.247,brown);
   city.box(f,0,y+step-.286,.18,L-.322,.37,.25,dusk);
   for(let m=1;m<14;m++)city.box(f,(r-l)*(m/14-.5),y+step/2,.108,.05,step-.7,.066,steel,0,detail);
   continue;
  }
  // Laminated glass and thin anodised handrail. A pale ceramic backing
  // covers only the knee height and leaves the upper metre transparent.
  city.box(f,0,y+.708,.084,r-l-.14,.84,.094,main?0xa4b6be:0x879ba4);
  city.box(f,0,y+1.211,.086,r-l-.109,.073,.122,ink,0,near);
  for(let m=1;m<(main?9:6);m++){
   const a=l+(r-l)*m/(main?9:6);
   city.box(f,a,y+.749,.141,.047,.91,.048,grille,0,detail);
  }
  for(let sgn of [-1,1])city.box(f,sgn*(L-w)/2,y+.344,.034,w-.15,.406,.106,basalt,0,near);
  if(main&&q%3===0){
   // Occasional sliding casement open by a few degrees at the top.
   const j=(q*7+unit)%3;
   const u=l+(r-l)*(.17+.32*j);
   const pane=(u,y,z)=>f.pt(u,y,z);
   detail.face([pane(u-.61,y+1.34,-1.118),pane(u+.57,y+1.34,-1.118),pane(u+.57,y+2.62,-1.46),pane(u-.61,y+2.62,-1.46)],0x2e414c);
   city.box(f,u-.02,y+1.348,-1.099,1.24,.066,.07,metal,0,detail);
  }
 }
 if(main){
  for(let [u,v]of [[0,idle],[idle+3,count]]){
   const y0=b+step*u-.21,y1=b+step*v+.248;
   fillet(city.plates,f,0,(y0+y1)*.5,.382,L+.16,y1-y0,1.343,.393,.828,brass);
   fillet(near,f,0,(y0+y1)*.5,.4,L-.64,y1-y0-.8,.919,.052,.167,0xd7b899);
  }
  for(const which of [-1,1]){
   // Two visible returns, each with a vertical bank of fluted screens.
   const p=which===-1?f.p(-h,-5.21):f.p(h,0),q=which===-1?f.p(-h,0):f.p(h,-5.21);
   const c=0x888f94;
   city.strip(p,q,deck+.24,t+.363,.325,c,.3);
   for(let j=0;j<16;j++)city.pier(p,q,(j+.5)/16,deck+.221,t+.255,.116,.168,0xc6cbd1,.308);
   for(const j of [0,1])city.pier(p,q,j,deck-.17,t+.648,.338,.576,brass,.01);
  }
 }
}
function narrow(s,i){
 const {city,k,n,ring,start:b,height:t,count,step,near,detail}=s,[a,z]=loop(ring,i),f=faceFrame(k,a,z),L=f.l,h=L/2;
 const long=L>8.9,shaft=n===31&&i===1;
 const mode=L<1.9?24:L<4.2?8:long?2:5;
 const slots=Math.max(1,Math.round(L/(n===31?2.19:3.16)));
 if(shaft){
  // North end of unit one. The yellow-clad gallery terminates beside a
  // pair of perforated circulation slots and a tall unbroken central core.
  const spans=[[0,.336,2,4],[.336,.397,12,1],[.397,.589,24,2],[.589,.684,12,1],[.684,1.,2,4]];
  for(const [u,v,m,w]of spans)skin(row(city,f,-h+L*u,-h+L*v),b,t,count,m,m===12?ink:steel,w);
  for(let q=0;q<count;q++)for(let r of [.366,.636])city.box(f,(r-.5)*L,b+q*step+.19,.035,L*(r<.5?.065:.101),.33,.137,0x737983);
  for(const j of [.013,.125,.23,.324,.391,.59,.681,.801,.906,.985])city.pier(a,z,j,b,t,.17,.168,metal,0,near);
  return;
 }
 const cap=n===32&&i===2||n===33&&i===2||n===36&&i===0;
 if(cap){
  skin(row(city,f,-h,h),b,t,count,24,0x59616a,3);
  for(let j=0;j<=count-9;j++)city.box(f,0,b+j*step+.103,.092,L+.025,.146,.229,0x927f6c);
  for(const x of [-h+.085,h-.085])city.box(f,x,(t+b)*.5,.135,.198,t-b,.31,steel);
  if(n===32){
   k.zone='长源题字';
   // Each character is an independent wall-mounted panel.
   [...'汉园茗院'].forEach((ch,j)=>{
    const y=t-4.81-j*4.51;
    f.sign(-2.39,.21,2.39,.21,y-.09,4.8,ch,'#262624');
    f.sign(-2.44,.29,2.44,.29,y+.048,4.8,ch,'#d8bc91');
   });
  }
  return;
 }
 skin(row(city,f,-h,h),b,t,count,mode,mode===8?0x3d464c:0x4e565c,slots);
 if(L<1.76)return;
 if(L>6.13){
  const sgn=i%2?1:-1;
  city.box(f,sgn*(h-.391),(t+b)*.5,.092,.793,t-b,.22,i%4?0x665c53:steel);
  for(let q=0;q<count;q++){
   const y=b+q*step;
   city.box(f,.0,y+.089,.067,L+.058,.133,.172,0x938579,0,near);
   city.box(f,.0,y+.89,.026,L-.14,.051,.066,ink,0,detail);
  }
  for(let j=1;j<slots;j++)city.pier(a,z,j/slots,b,t,.129,.117,shadow,0,near);
 }
}
// An open pergola, visible from above as two framed bays and transverse rods.
// Airport lights sit on the mechanical penthouse, separate from the grille.
function crown(s,i,j){
 const {k,n,ring,city,deck,start,height:t,top,near,south}=s;
 const [a,z]=loop(ring,i),f=faceFrame(k,a,z),L=f.l,h=L/2;
 const main=j===0&&[32,33,36].includes(n),r=main?5.48:Math.min(h-.52,5.56);
 const y=top-(main?0:j===0?.105:.592),d=main?7.83:6.1;
 const frameAt=(x,y,z,w,h,d,c,e=0,g)=>city.box(f,x,y,z,w,h,d,c,e,g);
 // End posts support both thin wings. Twin strips keep the cantilever open.
 for(let u of [-1,1]){
  frameAt(u*(r-1.16),(t+y)/2,-d*.55,.473,y-t,1.077,bronze);
  frameAt(u*(r-.21),y,-1.94,.427,.64,d,bronze);
  frameAt(u*(r-.56),y-.026,-1.94,.063,.307,d-.27,0xe4c9a1,0,near);
 }
 for(let v of [-d/2-1.94,d/2-1.94])frameAt(0,y,v,2*r,.64,.384,honey);
 for(let j=1;j<4;j++)frameAt((j-2)*r/2,y-.049,-1.94,.214,.291,d-.289,steel);
 for(let m=1;m<10;m++)frameAt(0,y+.077,d*(m/10-.5)-1.94,2*r-.532,.146,.223,0x969386);
 frameAt(0,y-.13,-d*.42,2*r-.56,.097,.222,0xdfae7a,-.323);
 if(main){
  // The short penthouse is set back between the paired outer screens.
  frameAt(0,t+1.214,-2.11,7.66,2.494,4.08,shadow);
  for(let j=-3;j<=3;j++)frameAt(j*1.103,t+1.32,-.036,.078,2.273,.145,metal,0,near);
  frameAt(0,t+2.62,-2.08,7.921,.177,4.463,0xb4b1ac);
  for(let side of [-1,1]){
   const p=f.p(side*h,-2.62),hood=frame(k,p,f.a+side*.182);
   const ym=y-.683;
   for(const x of [-2.2,2.2])city.box(hood,x,ym,-.54,.426,.621,6.041,0xae8f77);
   for(const zz of [-3.51,2.39])city.box(hood,0,ym,zz,4.789,.632,.365,0xb39a7b);
   for(let u=0;u<6;u++)city.box(hood,0,ym,.821*u-2.574,4.12,.126,.118,0x9e9f99);
   city.box(hood,0,(t+ym)/2,-1.42,.521,ym-t,1.39,metal);
   city.box(hood,side*.52,(t+ym)/2,-.42,.465,ym-t,1.249,bronze);
  }
 }
}
function lobby(s){
 const {k,city,f,origin,n,unit,ring,d,deck,start:b,near,detail,south}=s;
 const inset=expand(ring,-.673);
 city.wall(inset,deck-.14,b,1,23,shadow,{pitch:3.81,close:false});
 city.cap(ring,b+.006,0x474948,false);
 city.band(ring,b-.282,b+.16,.247,honey,.301);
 city.band(ring,b-.396,b-.283,.161,ink,.277,0,near);
 edgeLoop(ring,(a,z,i)=>{
  const L=distance(a,z);if(L<5.51)return;
  const f=faceFrame(k,a,z),h=L/2;
  for(let j=0;j<=Math.round(L/4.84);j++){
   const x=(L-.76)*(j/Math.round(L/4.84)-.5);
   city.box(f,x,(b+deck)*.5,-.341,.636,b-deck,.731,0x585752);
   city.box(f,x,b-.498,-.34,.708,.187,.892,0x67655f,0,near);
  }
 });
 const entrance=n===31?5:n===32?12:n===33?10:n===36?11:n===37?3:s.leaf[0];
 const [p,q]=loop(ring,entrance),a=faceFrame(k,p,q),w=Math.min(a.l-.67,8.5);
 const bay=3.11;
 city.box(a,.0,b-.397,.938,w,.497,2.91,0x71675c);
 city.box(a,.0,b-.197,.938,w+.12,.084,3.09,bronze);
 city.box(a,0,b-.691,1.13,w-.572,.082,2.09,0xffe3b4,-.842,near);
 for(let v of [-1,1]){
  city.box(a,v*(w*.5-.37),(b+deck)*.5,.557,.73,b-deck,2.233,0x5e5c55);
  k.solidBox(a.p(v*(w*.5-.37),.557),(b+deck)*.5,.73,b-deck,2.23,a.a);
 }
 const name=(south?'3':'1')+'栋'+unit+'单元';
 a.sign(-1.17,2.447,1.17,2.447,b-.38,.398,name,'#eed6b2');
 k.light(a.p(0,1.24),b-.913,19,7.8,0xffd4a1);
 k.shadow(a.p(0,1.078),deck+.005,w*1.37,5.607,a.a);
}
export function apartments(city){
 for(const r of blocks){
  const s=resolve(city,r);
  const {k,n,origin,f,ring,leaf,hub,start,height:t,count,step,top}=s;
  if(!s.d)continue;
  if(positive(ring))throw Error('Tower winding '+n);
  city.include(id(n),top,ring,origin);
  const group=n===31?'北端':n<36?'西北':n<=37?'西南':'南园';
  const p=n===31?[1121,-44]:n<36?[1066,-20]:n<=37?[1051,32]:[1136,183];
  s.near=city.near('长源 · '+group+'阳台',p,367);
  s.detail=city.near('长源 · '+group+'竖梃',p,183);
  k.zone='庭院入口';
  lobby(s);
  edgeLoop(ring,(a,z,i)=>{
   const j=leaf.indexOf(i);
   if((n===31||n===32||n===33||n===36)&&j>=1&&j!==2&&n!==31)narrow(s,i);
   else if(n!==31&&j!==-1)gallery(s,i,j===0&&[32,33,36].includes(n));
   else narrow(s,i);
  });
  city.cap(ring,t,0x888a86);
  city.band(ring,t-.359,t+.732,.216,0x727676,.121);
  city.band(ring,t+.713,t+.805,.259,0xabaead,.145);
  const wall=expand(ring,-1.04);
  city.band(wall,t+.016,t+.082,.57,0x6a6b65);
  city.roof(f,...hub,t,6.67,5.24,0x939696,2.927);
  const [x,z]=hub;
  for(let m=-2;m<=2;m++){
   city.box(f,x+m*.96,t+.16,z+3.13,.143,.213,1.89,metal,0,s.near);
   city.box(f,x+m*.96,t+.161,z-3.35,.15,.201,1.62,0x87877e,0,s.near);
  }
  for(const [j,i]of leaf.entries()){
   if(n===31&&j===2)continue;
   if([32,33].includes(n)&&j===3)continue;
   crown(s,i,j);
  }
 }
}
