import {D,H,PI,rng,addBox,point,spawn,lightDot,landmarkGroup} from '../../src/base.js';
import {Batch,sign} from '../../src/geom.js';
import {local} from '../../src/streets.js';
import {boom,bollard,reader} from '../kit.js';
import {marker,flowers} from './marker.js';
import {access,axis} from './access.js';
import {booth} from './booth.js';
import {canopy,verge} from './verge.js';

function fence(b,a,F){
 const v=5.719,r=rng(208);
 for(let [l,h] of [[-14.4,.387],[11.436,26.07]]){
  const count=Math.ceil((h-l)/3.12),step=(h-l)/count;
  for(let i=0;i<=count;i++){
   const u=l+i*step;
   b.box('white',...F(u,v,.89),.192,1.9,.219,a,0xb3b1a8);
   b.box('white',...F(u,v,1.842),.198,.033,.229,a,0xbcbab0);
   if(i===count)break;
   const n=Math.round((step-.21)/.146);
   for(let j=0;j<n;j++){
    let x=u+.099+(step-.198)*(j+.5)/n;
    b.box('tint',...F(x,v,.931),.045,1.716,.075,a,r()>.46?0xe4e7e4:0xd5d8d4,false,true)
   }
   for(let y of [.245,1.326])b.beam('tint',F(u,v-.045,y),F(u+step,v-.045,y),.061,.052,0xe1e2df);
   addBox(...F(u+step*.5,v,.923),step,1.837,.195,a);
  }
 }
}
function lane(b,n,a,F){
 const yellow=0xf4ae2b,arms=[];
 for(let s of [-1,1]){
  let x=5.7+s*3.51;
  arms.push(boom(b,F(x,1.83,.073),a,-s,3.471,{color:0xf3f3ed,stripe:0xc94139,base:yellow}));
  for(let v of [-.34,4.24])bollard(b,F(x,v,.066),{r:.083,h:.744});
 }
 reader(b,F(11.029,4.527,.032),a);
 // The green check light and the reading face stay out of the 1.8 m pedestrian path.
 const [x,y,z]=F(11.763,4.727),loc=local(a,x,z,y);
 b.disk('tint',...loc(0,0,1.962),.043,3.955,a,0xe3e3d8);
 b.box('darkMetal',...loc(0,0,.316),.207,.642,.197,a,0xffffff,true);
 b.beam('aluminium',loc(0,0,3.755),loc(-.785,0,3.755),.045,.05);
 n.box('tint',...loc(-.664,.031,3.628),.16,.149,.338,[.32,a+.19,0],0xe5e8e4);
 n.box('ink',...loc(-.642,.201,3.579),.129,.104,.02,[.32,a+.19,0]);
 b.box('lamp',...loc(-.386,-.022,3.703),.29,.057,.158,a);
 lightDot(...loc(-.462,.018,3.471),21,8.1,0xfff6dc);
 // White road plate and a circular traffic mirror like the one at node255.
 const pa=a+.31,u=axis(-44.8)+6.27;
 for(let s of [-1,1])b.disk('tint',...F(u+.463*s,-44.8-.148*s,.838),.024,1.663,pa,0xeff1ed,8);
 b.box('white',...F(u,-44.8,1.617),1.65,.524,.057,pa,0xf3f3eb,true);
 const P=F(u,-44.8,1.617);
 const signFace=sign('创 业 路','Chuangye Road',{color:'#192935',ratio:3.28,pixels:512,weight:500});
 for(let face of [pa,pa+PI]){
  const [X,Z]=point(P[0],P[2],face,0,.034);
  b.label(signFace,X,P[1],Z,1.551,.48,face)
 }
 const m=F(axis(-45.74)-6.38,-45.74);
 const p=local(a+.91,m[0],m[2],m[1]);
 b.disk('aluminium',...p(0,0,1.177),.043,2.428,a);
 b.oval('tint',...p(0,0,2.173),.415,.415,.079,a+.91,0xd45827,16);
 b.oval('glass',...p(0,.054,2.17),.393,.393,.075,a+.91,0xe9f6ff,16);
 addBox(...p(0,0,1.122),.128,2.34,.128,a);
 // The closest lamps follow the pedestrian edge of the side road.
 for(const [offset,v] of [[-5.67,-3.62],[5.99,-21.54],[-5.63,-38.19]]){
  const s=Math.sign(offset),[x,y,z]=F(axis(v)+offset,v);
  const f=local(a+Math.atan(.0124*Math.max(0,-6-v)),x,z,y);
  b.disk('steel',...f(0,0,2.529),.065,5.17,a,0xd2d7d7,10,true,.72);
  b.disk('darkMetal',...f(0,0,.266),.112,.557,a,0xadbdc5);
  b.beam('steel',f(0,0,4.92),f(-s*1.36,0,5.318),.068,.073,0xc5cbce);
  b.box('darkMetal',...f(-s*1.51,0,5.292),.728,.101,.269,a);
  b.box('lamp',...f(-s*1.51,0,5.233),.612,.035,.231,a,0xf8fdf1);
  addBox(...f(0,0,2.51),.154,5.1,.154,a);
  lightDot(...f(-s*1.61,0,4.965),56,15,0xffefd6);
 }
 // Small directional arrows against the stop line.
 for(let i of [-1,1]){
  let x=5.7+i*1.71,v=i>0?10.43:-10.63;
  b.beam('white',F(x,v+1.09*i,.045),F(x,v-1.09*i,.045),.012,.122,0xe7e5dc,false);
  for(let s of [-1,1])b.beam('white',F(x+s*.382,v-.259*i,.045),F(x,v-1.14*i,.045),.012,.132,0xe7e5dc,false)
 }
 return arms
}
function shade(F){
 const add=D.extraTrees??=[];
 for(let [u,v,h] of [[-6.4,-1.73,10.2],[-11.19,8.26,9.86],[16.93,3.595,9.59],[18.41,-5.7,9.35]]){
  const [x,,z]=F(u,v);
  if(!D.g.trees.some(([i,j])=>Math.hypot(x-i,z-j)<3.5))add.push([x,z,3,h,.88]);
 }
 for(let v of [-9.2,-18.4,-27.8,-37.14]){
  for(let side of [-1,1]){
   const [x,,z]=F(axis(v)+side*8.59,v);
   if(!D.g.trees.some(([u,w])=>Math.hypot(x-u,z-w)<5.34))add.push([x,z,side>0?1:3,side>0?9.6:8.73]);
  }
 }
}
export function southeast(parent){
 const a=.61,cx=199.88,cz=337.16;
 const F=(u,v,h=0)=>{let [x,z]=point(cx,cz,a,u,v);return [x,H(x,z)+h,z]};
 const b=new Batch('二号门 · 学苑大道入口'),n=new Batch('二号门 · 花带及门房细节');
 access(b,a,F);fence(b,a,F);marker(b,n,a,F);flowers(n,a,F);
 const arms=lane(b,n,a,F);booth(b,n,a,F,arms);shade(F);canopy(b,n,a,F);verge(n,a,F);
 parent.add(landmarkGroup(b.flush(),cx,cz,263),landmarkGroup(n.flush(),cx,cz,68));
 spawn('二号门',...F(1.48,12.66,1.674),...F(.017,4.786,1.652),'校门',{desc:'二号门位于学苑大道北侧，穿过栏杆旁的步道可到创业路。'})
}
