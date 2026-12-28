import {washers} from './services.js';
import {blossom,shrubs} from './foliage.js';
import * as T from 'three';
import {PI,TAU} from '../../center/kit.js';
import {parking} from '../../lakeside/parking.js';
import {child,group,tree,ivory,iron,steel,jade,ink,pave} from './model.js';
import {plant,monitor,table,shelf} from '../../center/furniture.js';

// The visitor may pick the last bicycle in each group in the main player.
export function bikes(f,x,z,a,id,n,y){
 const {k}=f,zone=k.zone;
 if(!k.geos.coil)k.geos.coil=new T.TorusGeometry(.457,.046,5,21).rotateY(PI/2);
 parking(f,x,z,a,id,n,y,true);k.zone=zone;
}
export function hedge(f,x,z,y,w,d,h=.45,col=0x526b31,n=1){
 shrubs(f,x,z,y,w,d,h,col,n);
}
export function bed(f,x,z,y,w,d,{trees=[],clr=0x637b35,deep=.285,flowers=false,edge=0xb2afa1}={}){
 const {k}=f;
 f.ctr(x,y+deep/2,z,w,deep,d,edge,'stone',0,true,true);
 f.ctr(x,y+deep+.023,z,w+.038,.057,d+.03,0xd6d2c4,'stone');
 f.ctr(x,y+deep+.065,z,w-.19,.038,d-.189,0x574636,'stone');
 hedge(f,x,z,y+deep+.058,w-.242,d-.242,.334,clr);
 for(let i=0;i<trees.length;i++){
  const [dx,dz,h,type,width]=trees[i];tree(f,x+dx,z+dz,y+deep,h,type,width);
 }
 if(flowers){
  const n=Math.ceil((w+d)*3.16);
  for(let i=0;i<n;i++){
   const u=x+(k.rand()-.5)*(w-.28),v=z+(k.rand()-.5)*(d-.28);
   blossom(f,u,v,y+deep+.264,.82+k.rand()*.354,i%3?0xde4970:0xe58294);
  }
 }
}
export function bench(f,x,z,y,w=2.32,a=0,label='庭院长椅'){
 const q=child(f,x,z,a),{k}=q;
 for(const s of [-1,1]){
  q.ctr(s*(w/2-.245),y+.206,0,.111,.425,.473,iron,'alum');
  q.ctr(s*(w/2-.245),y+.521,.206,.071,.597,.069,iron,'alum');
  q.ctr(s*(w/2-.245),y+.039,0,.21,.081,.517,ink,'alum');
 }
 for(let i=0;i<4;i++)q.ctr(0,y+.438,(i-1.5)*.126,w,.057,.116,0xb9895d,'wood');
 for(let i=0;i<3;i++)q.ctr(0,y+.606+i*.104,.175,w,.09,.043,0xac7b52,'wood');
 k.solidBox(q.origin,y+.216,w,.431,.467,q.a);
 k.solidBox(q.p(0,.214),y+.61,w,.445,.101,q.a);
 const n=Math.max(2,Math.round(w/.798));
 for(let i=0;i<n;i++)k.seat(q.p(((i+.5)/n-.5)*w,-.029),y,-q.a,label,.466);
 k.shadow(q.origin,y,w+.33,.926,q.a);
}
export function bins(f,x,z,y,a=0){
 const q=child(f,x,z,a),{k}=q;
 for(const [i,[c,t]]of [[0xc2553e,'有害垃圾'],[0x45826a,'厨余垃圾'],[0x2b6084,'可回收物'],[0x42474b,'其他垃圾']].entries()){
  const u=(i-1.5)*.608;
  q.ctr(u,y+.472,0,.516,.846,.555,c,'read');
  q.ctr(u,y+.938,0,.556,.111,.604,c,'read');
  q.ctr(u,y+.933,.304,.246,.057,.065,0x444c48,'read');
  q.sign(u-.214,.286,u+.214,.286,y+.573,.091,t,'#faf5df');
  q.sign(u-.104,.286,u+.104,.286,y+.717,.142,i===2?'♻':'◆','#f6f3ee');
  q.ctr(u,y+.086,.265,.279,.034,.111,steel,'alum');
 }
 k.solidBox(q.origin,y+.469,2.368,.934,.603,q.a);
}
export function bulletin(f,x,z,y,a=0,w=2.66){
 const q=child(f,x,z,a);
 const blue=0x78a1ae;
 for(let s of [-1,1])q.ctr(s*(w*.5-.087),y+.981,0,.047,1.974,.088,0x575958,'alum');
 q.ctr(0,y+1.47,0,w,1.018,.093,blue,'alum');
 q.ctr(0,y+1.452,.057,w-.113,.941,.018,0xcee0df,'solid');
 q.ctr(0,y+1.874,.07,w-.151,.128,.012,0x377679,'solid');
 q.sign(-.56,.08,.56,.08,y+1.875,.122,'校园公告栏');
 const n=Math.floor((w-.21)/.368);
 for(let i=0;i<n;i++){
  const u=(i+.5-n/2)*.368;
  q.ctr(u,y+1.435,.078,.319,.598,.015,[0xeeeae3,0xe3b4a1,0x89b6bb,0xe2d5a6,0xaac7d8][i%5],'solid');
  q.ctr(u,y+1.664,.088,.239,.038,.012,i%2?0xa54d34:0x305c69,'solid');
  for(let j=0;j<6;j++)q.ctr(u,y+1.592-j*.061,.086,.176+.065*((j+1)%3)*.5,.016,.012,0x717978,'solid');
 }
 q.k.solidBox(q.origin,y+1.061,w,2.15,.148,q.a);
 q.ctr(0,y+2.055,.042,w+.16,.051,.358,blue,'alum');
}
export function fireplug(f,x,z,y){
 const {k}=f,p=f.p(x,z);
 k.cyl(p,y+.392,.084,.734,0xd34439,'alum',false,true,'tube');
 for(let h of [.088,.429,.676])k.cyl(p,y+h,.114,.061,0x9e362a,'alum');
 k.primitive('smooth',p,y+.772,.183,.166,.186,0xde4739,'alum');
 f.beam(x-.197,y+.548,z,x+.197,y+.548,z,.061,0xbb3124);
 for(let s of [-1,1])f.beam(x+s*.155,y+.548,z,x+s*.204,y+.548,z,.081,0xe4ddc0);
}
export function ceilingGrid(f,x,z,X,Z,y,nx,nz){
 const {k}=f;
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const u=x+(X-x)*(i+.5)/nx,v=z+(Z-z)*(j+.5)/nz;
  f.ctr(u,y-.057,v,1.237,.114,.341,0xdeddd2,'read');
  f.ctr(u,y-.116,v,1.173,.017,.308,0xfff1cd,'lamp');
  k.light(f.p(u,v),y-.284,14,6.1,0xffe9c8);
 }
}
export function merchandise(f,x,z,y,width,angle,wall=false){
 const q=child(f,x,z,angle),{k}=q,w=width,d=wall?.461:.783;
 const colors=[0xce4931,0x357763,0xe1b65b,0x697a93,0xeeeee7,0xa8592b,0x425370,0x97743f,0x9c3b56];
 q.ctr(0,y+.144,0,w,.266,d,0x596766,'read');
 q.ctr(0,y+.983,wall?-d*.5:0,w,1.686,.067,0x6f7a76,'read');
 for(let i=0;i<5;i++){
  const h=y+.272+i*.319;
  q.ctr(0,h,0,w,.034,d+.029,0xe6e2d5,'read');
  for(let s of wall?[1]:[-1,1]){
   q.ctr(0,h-.014,s*(d/2+.018),w,.062,.024,0x508278,'read');
   let color=0,n=Math.floor((w-.07)/.154);
   for(let j=0;j<n;j++){
    if(j%4===0)color=colors[Math.floor(k.rand()*colors.length)];
    if(k.rand()<.098)continue;
    const u=w*((j+.5)/n-.5),H=.212+.073*k.rand();
    q.ctr(u,h+.02+H*.5,s*(d*.5-.137),.142,H,.221,k.blend(color,.178),'read');
    q.ctr(u,h+.022+H*.64,s*(d*.5-.023),.112,.046,.008,j%4?0xf3e7c8:0xb4b090,'read');
    if(j%4===1)q.ctr(u,h-.016,s*(d*.5+.038),.096,.044,.004,0xfae8ba,'read');
   }
  }
 }
 k.solidBox(q.origin,y+.896,w,1.794,d,q.a);
}
export function register(f,x,z,y,a=0){
 const q=child(f,x,z,a),{k}=q;
 q.ctr(0,y+.472,0,1.922,.941,.753,0x517b6a,'read',0,false,true);
 q.ctr(0,y+.974,0,2.011,.073,.817,0xede4ce,'desk');
 q.ctr(0,y+.892,.382,1.932,.088,.033,0xeaa154,'read');
 monitor(k,q.p(-.47,.044),y+1.012,q.a+PI,true);
 q.ctr(.452,y+1.104,.24,.256,.18,.218,0xe4e0d9,'read');
 q.ctr(.452,y+1.227,.26,.207,.122,.044,0x35474f,'read');
 q.ctr(.452,y+1.227,.288,.183,.098,.019,0x8bd6c0,'line');
 q.sign(.22,.39,.682,.39,y+.686,.219,'收银台');
}
export function laundry(f,x,z,y,n,angle=0){
 const q=child(f,x,z,angle),{k}=q;
 for(let i=0;i<n;i++){
  const u=.793*(i-(n-1)/2);
  q.ctr(u,y+.54,0,.714,1.065,.714,0xe0dfd9,'read');
  q.ctr(u,y+.964,.357,.697,.175,.031,0xc3c8c4,'alum');
  q.ctr(u+.122,y+.948,.383,.19,.09,.021,0x253132,'read');
  q.ctr(u+.122,y+.949,.397,.117,.028,.012,0x569584,'line');
  for(let [r,v,c]of [[.274,.341,0x808787],[.233,.371,0x293031],[.193,.39,0x42606a]]){
   k.primitive('round',q.p(u,v),y+.531,r*2,.068,r*2,c,'alum',new T.Quaternion().setFromEuler(new T.Euler(PI*.5,q.a,0,'YXZ')));
  }
  q.ctr(u+.228,y+.53,.391,.055,.117,.056,0xb3b3a6,'alum');
 }
 k.solidBox(q.origin,y+.528,.794*n,1.057,.757,q.a);
 washers(q,y,n);
 q.sign(-1.17,.014,1.17,.014,y+1.596,.316,'洗衣房','#294f60');
}

