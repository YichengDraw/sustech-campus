import * as T from 'three';
import {liftRect} from './terrace.js';
import {PI,TAU,mix,at,p3,shift} from '../center/kit.js';
import {runyangPlay,bank,scoreboard} from './courts.js';
import {grade,platform,track,amber,steel,columnV,aisle,texture,surface} from './frame.js';
import {row} from './seats.js';

const paint=0xd2d1cb;
const sections=[[-20.53,-7.93],[-6.45,6.45],[7.93,20.53]];
const aisles=[[-21.2,1.34],[-7.19,1.48],[7.19,1.48],[21.2,1.34]];
const seats=[0xc54f31,0xe16929,0xe2a320,0xc94922,0xe9a225,0xd96d31,0xe09927,0xc1512e,0xe39b24];
const pillar=z=>Math.abs(z-Math.round(z/8.8)*8.8)<.66;
function movingAisle(f,x,z,X,y,Y,w){
 const {k,a,p}=f;
 const count=36,step=(Y-y)/count,run=(X-x)/count;
 for(let i=0;i<count;i++){
  f.ctr(x+(i+.5)*run,y+(i+.5)*step-.114,z,Math.abs(run)+.025,step+.228,w,0xa6a8a6,'stone');
  f.ctr(x+(i+.008)*run,y+(i+1)*step-.023,z,.027,.041,w-.04,0x6b7375,'alum');
 }
 const pitch=Math.atan((Y-y)/(X-x));
 const m=new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeRotationZ(pitch));
 const rot=new T.Quaternion().setFromRotationMatrix(m);
 k.solidBox(p((x+X)*.5,(z)),(y+Y)*.5-.142,Math.hypot(X-x,Y-y)+.08,.238,w,rot);
}
function retractable(f,state){
 const {k}=f,y=grade;
 state.westOpen=bank(k,'westOpen',false);
 state.westClosed=bank(k,'westClosed',true);
 state.westOpen.construct(()=>{
  const x=-11.754,w=.916;
  for(const [v,V]of sections){
   for(let j=0;j<10;j++){
    const top=.744+j*.6934,X=x-j*w;
    f.ctr(X-w/2,(top+grade)/2,(v+V)/2,w,top-grade,V-v,0xc9955c,'wood',0,false,true);
    f.ctr(X-.017,top-.037,(v+V)*.5,.036,.071,V-v,0xbab5a6,'alum');
    row(f,X-.577,v+.041,V-.041,top,1,[...seats.slice(j),...seats.slice(0,j)],'润杨体育馆 · 西看台',.534,false,j===9?pillar:null);
   }
  }
  for(const [v,w]of aisles)movingAisle(f,x,v,-20.908,y,platform,w);
 });
 state.westClosed.construct(()=>{
  for(const [v,V]of sections){
   f.block(-20.947,v,-19.782,V,y,7.17,0xb67b4a,'wood',false,true);
   for(let j=0;j<10;j++){
    const t=.548+j*.668;
    f.ctr(-19.734,t,(v+V)*.5,.114,.104,V-v,0xe0c897,'alum');
    f.ctr(-19.692,t-.109,(v+V)*.5,.034,.058,V-v,0x3f4240,'steel');
    const n=Math.round((V-v)/.536);
    for(let i=0;i<n;i++){
     const z=v+(i+.5)*(V-v)/n,c=seats[(i+j)%seats.length];
     f.ctr(-19.742,t+.213,z,.161,.189,.475,c,'chair');
     f.ctr(-19.726,t+.334,z,.151,.04,.38,0x704832,'alum');
    }
   }
   for(const z of [v,V])f.ctr(-19.692,3.625,z,.138,7,.105,0xdedbd2,'alum');
  }
  for(const [z,w]of aisles){
   f.block(-20.96,z-.5*w,-19.899,z+.5*w,y,platform,0x717577,'stone',false,true);
   for(let j=0;j<24;j++)f.ctr(-19.83,.25+j*.29,z,.172,.145,w-.061,0xb9bdbe,'alum');
  }
  f.handrail(-20.87,-21.815,-20.87,21.815,platform,{height:1.12});
 });
}
function tiers(f){
 const {k}=f,y=grade,x=11.792,walk=4.013,upper=9.55;
 k.zone='eastStand';
 for(const [z,Z]of sections){
  const mid=(z+Z)*.5;
  for(const [start,end,n,base,top]of [[x,16.83,5,.807,3.493],[18.46,26.41,9,4.592,9.113]]){
   const width=(end-start)/n;
   for(let j=0;j<n;j++){
    const h=mix(base,top,j/(n-1)),X=start+j*width;
    const bot=h-.56-(top-base)/(n-1);
    f.block(X,z,X+width,Z,Math.max(.04,bot),h,0xa0a6a6,'stone',false,true);
    f.ctr(X+.018,h-.032,mid,.053,.054,Z-z,0xe1d6bc,'alum');
    const c=j+(mid>0?2:0);
    row(f,X+width*.615,z+.051,Z-.051,h,-1,[...seats.slice(c),...seats.slice(0,c)],'润杨体育馆 · 东看台',.525,false,n===9&&j===8?pillar:null);
   }
  }
  f.handrail(16.95,z+.056,16.95,Z-.056,walk,{height:.922});
  for(let zz=z;zz<Z-.3;zz+=2.5)f.ctr(16.889,walk-.312,Math.min(zz+.7,Z-.25),.092,.288,.301,0x535c60,'alum');
  f.wall(x,z,x,Z,.01,.679,.184,0x676763,'alum',false,true);
 }
 f.deck(16.81,-21.879,18.485,21.879,walk,0xb4b5b2,'stone',.42);
 for(const [z,w]of aisles){
  aisle(f,x,z,16.858,y,walk,w-.028,21);
  aisle(f,18.421,z,26.43,walk,upper,w-.028,29);
 }
 f.deck(26.36,-24.88,29.244,24.88,upper,0xd4d2cc,'stone',.35);
 f.wall(26.92,-22,26.92,22,-.08,upper-.3,.27,0xaaa8a3);
 // Side screens below the bleachers close the storage volume.
 for(const s of [-1,1]){
  const z=s*21.89;
  for(const [a,b,l,h]of [[x,16.83,.79,4.01],[16.83,18.49,4.01,4.14],[18.49,26.93,4.52,upper]]){
   k.panel(f.p(a,z),f.p(b,z),.037,.037,l,h,0x898e8b,'roof');
   k.barrier(f.p(a,z),f.p(b,z),.032,.7,.18);
  }
 }
 for(const v of [-17.6,-8.8,0,8.8,17.6]){
  f.posts(26.175,v,9.245,21.1,.316,0xa1aaa9);
 }
 f.beam(26.11,10.588,-21.936,26.11,10.588,21.936,.038,0x9ca6a0);
 f.spawn('润杨体育馆 · 东看台',17.682,2.812,walk,-12.38,-.32,4.4);
}
function acoustic(c,w,h){
 const rnd=seed(444);
 c.fillStyle='#efeeec';c.fillRect(0,0,w,h);
 for(let i=0;i<w;i+=4)for(let j=0;j<h;j+=8){
  c.fillStyle='rgba(67,74,75,'+(.099+.165*rnd())+')';
  c.fillRect(i,j+((i%8)?4:0),1.27,1.24);
 }
 for(let i=0;i<2;i++){
  for(let j=0;j<4;j++){
   const x=i*w/2,y=j*h/4;
   c.fillStyle='rgba(69,75,78,'+(.023+.084*rnd())+')';c.fillRect(x,y,w/2,h/4);
   c.fillStyle='rgba(66,73,75,.31)';c.fillRect(x,y,w/2,.96);c.fillRect(x,y,.75,h/4);
  }
 }
}
function seed(s){return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);}
function wallVents(f,d){
 const z=d*21.805;
 for(let j=0;j<3;j++)for(let i=0;i<16;i++){
  const x=-18.405+2.904*i;
  if(j===2&&i>2&&i<13||j===1&&i===7||j===1&&i===8)continue;
  const y=11.92+j*1.697;
  f.beam(x,y,z+d*.141,x,y,z-d*.086,.227,0xabaead,'alum','round');
  f.beam(x,y,z-d*.089,x,y,z-d*.213,.177,0xe0dfda,'alum','round');
  f.beam(x,y,z-d*.213,x,y,z-d*.25,.102,0x32383a,'alum','round');
 }
}
function sideWall(f,sign){
 const {k}=f,z=sign*22.02;
 const gx=sign>0?-8:5.4;
 const wallMat=0x999a95;
 for(const [m,n]of [[-21.04,gx-1.56],[gx+1.56,26.7]]){
  f.wall(m,z,n,z,-.026,2.861,.255,wallMat,'solid',false,true);
  for(let i=m+.92;i<n;i+=.92)f.ctr(i,1.454,z-.132*sign,.012,2.767,.013,0x747571,'alum');
  f.wall(m,z,n,z,.057,.202,.279,0x7d7774,'rubber',false,false);
 }
 f.wall(gx-1.56,z,gx+1.56,z,2.761,2.879,.32,0x4d5456,'alum',false,true);
 for(const s of [-1,1])f.ctr(gx+s*1.544,1.421,z,.126,2.816,.318,0x565b58,'alum');
 f.sign(gx+sign*.506,z-sign*.187,gx-sign*.506,z-sign*.187,2.814,.173,'安全出口','#e6f4dc','#245b49');
 const wall=(x,X,y,Y)=>{
  if(Y<=y)return;
  f.wall(x,z,X,z,y,Y,.218,0xb1b3b4,'solid',true,true);
  const a=f.p(x,z-.118*sign),b=f.p(X,z-.118*sign);
  k.face([p3(a,y),p3(b,y),p3(b,Y),p3(a,Y)],0xc0c5c8,'acoustic',[[x/4,y/4],[X/4,y/4],[X/4,Y/4],[x/4,Y/4]]);
 };
 wall(-21.108,26.619,2.865,track-.165);
 wall(-21.108,-19.68,track-.17,17.744);
 wall(-17.498,26.04,track-.17,18.441);
 wall(-19.72,-17.46,track+2.974,18.441);
 // Follow the underside of the roof. A regular strip of louvres runs
 // below the top chord, adjoining the exposed truss.
 const h=x=>17.84+(x+21.06)*.103;
 const p=f.p(-21.035,z),q=f.p(26.74,z);
 k.panel(p,q,17.722,17.722,h(-21.03)+1.46,h(26.74)+1.46,0x969da0,'acoustic',true);
 k.barrier(p,q,17.66,.88,.186);
 f.wall(-21.076,z,26.646,z,2.856,2.906,.265,0x696d6c,'alum',false,false);
 for(let i=0;i<43;i++)f.ctr(-20.57+i*1.098,16.854,z-.142*sign,.94,.126,.168,0x484e4f,'alum');
 wallVents(f,sign);
 k.light(f.p(gx,z-sign*1.06),3.547,5.68,7.23,0xfff4e0);
}
// The lobby curtain leans toward the stands, leaving the splayed
// supports inside the hall. A box return behind the inclined panels
// keeps every existing threshold and the two moving leaves vertical.
function slopingCurtain(f,A,B,width,entry){
 const {k}=f,center=(A+B)*.5,Y=platform,t=5.281,X=-26.934;
 const top=h=>X-h*.3052;
 const p=(z,h)=>f.pt(top(h),Y+h,z);
 const mullion=0x303b42,cap=0x48555e;
 const doorTop=2.64,from=center-width*.5,to=center+width*.5;
 function panes(a,b,base,close=false){
  const count=Math.max(1,Math.round((b-a)/1.482));
  const n=(b-a)/count;
  const splits=base<.01?[.093,2.751,t]:[base,t];
  for(let j=0;j<count;j++){
   const z=a+n*j,l=z+n;
   for(let q=0;q<splits.length-1;q++){
    const s=splits[q],u=splits[q+1];
    k.face([p(z,s),p(l,s),p(l,u),p(z,u)],(j+q)%4===2?0x749cae:0x80a7b7,'glaze',[[0,0],[n*.378,0],[n*.378,u-s],[0,u-s]]);
   }
  }
  const lean=Math.atan(.3052),rise=t-base,h=(t+base)*.5;
  for(let j=0;j<=count;j++){
   const z=a+j*n,frame=new T.Quaternion().setFromEuler(new T.Euler(0,f.a,lean,'YXZ'));
   k.box(f.p(top(h),z),Y+h,.079,rise*Math.hypot(1,.3052),.061,mullion,'alum',frame);
  }
  for(const H of splits)f.ctr(top(H),Y+H,(a+b)*.5,.095,.064,b-a+.017,H===t?cap:mullion,'alum');
  if(close){
   f.ctr(X-.034,Y+.049,(a+b)*.5,.144,.098,b-a,mullion,'alum');
   const verts=[p(a,base),p(b,base),p(b,t),p(a,t)];
   k.hit.collision(verts,[0,1,2,0,2,3]);
  }
 }
 // The return panels are triangular. Fill the reveals up to the head of
 // each doorway and cap the beam against the glass.
 function end(z,h,c){
  const verts=[f.pt(X,Y,z),f.pt(X,Y+h,z),p(z,h)];
  k.face(verts,c,'alum',[[0,0],[0,h],[h*.305,0]]);
  k.hit.collision(verts,[0,1,2]);
  f.ctr(X,Y+h*.5,z,.124,h,.067,mullion,'alum');
 }
 panes(A,from,0,true);panes(to,B,0,true);panes(from,to,doorTop+.074);
 end(from,doorTop+.094,cap);end(to,doorTop+.094,cap);
 if(A< -24)end(A,t,cap);
 if(B>24){
  // The folded corner in the south elevation frames the public stair.
  const z=27.67,Z=29.141;
  panes(B,z,0,true);end(z,t,cap);
  for(let j=0;j<8;j++){
   const u=mix(z,Z,j/7);
   f.ctr(X-.06,Y+2.373,u,.451,4.723,.084,0x272e37,'alum',-.35);
   f.ctr(X-.287,Y+2.373,u-.069,.023,4.709,.066,0x738997,'alum',-.35);
  }
  f.ctr(X-.073,Y+4.761,(z+Z)*.5,.53,.114,Z-z+.209,cap,'alum');
  f.ctr(X-.033,Y+.045,(z+Z)*.5,.492,.089,Z-z+.175,mullion,'alum',0,true);
  k.barrier(f.p(X,z),f.p(X,Z),Y,4.741,.351);
 }
 const dx=X-top(doorTop);
 f.ctr(X-dx*.5,Y+doorTop+.044,center,dx+.145,.136,width+.121,cap,'alum',0,true,true);
 f.ctr(top(doorTop)-.084,Y+doorTop+.066,center,.074,.149,width+.146,0x2b383d,'alum');
 f.ctr(top(t),Y+t+.016,(A+B)*.5,.198,.124,B-A+.104,cap,'alum');
 if(entry){
  f.gate(X,from,X,to,Y,doorTop,{doors:{label:'主场馆玻璃门',width},glaze:'glaze'});
  const x=top(doorTop)-.125;
  f.ctr(x,Y+doorTop+.113,center,.083,.351,width+.106,0x2c393e,'alum');
  f.sign(x-.045,center-1.611,x-.045,center+1.611,Y+doorTop+.104,.234,'润杨体育馆   主场馆','#e4f0ed');
  f.ctr(X-.522,Y+doorTop-.027,center,.061,.014,2.658,0xffefd8,'lamp');
 }
}
function concourse(f){
 const {k}=f;
 k.zone='gallery';
 f.deck(-27.1,-24.49,-20.89,24.49,platform,0xbebdb6,'tile',.42,[liftRect(f)]);
 f.wall(-21.126,-22,-21.126,22,0,platform-.342,.264,0x98938a);
 for(const i of [-2,-1,0,1,2]){
  const v=i*8.8;
  columnV(f,-20.612,platform,v,-18.238,18.224,v,.396,0xbcc0bc);
  columnV(f,-26.454,platform,v,-28.23,17.232,v,.381,0xb2b7b5);
 }
 for(const x of [-25.13,-24.885,-24.55,-22.503,-22.03,-21.822]){
  const r=x<-24?.067:.12;
  f.beam(x,12.231,-22.025,x,12.231,x<-23?18.426:22.025,r,0xa5a8a6);
 }
 f.ctr(-23.456,12.076,-1.9,.892,.372,40.017,0xa6aaaa,'alum');
 for(let j=-6;j<=5;j++){
  const v=j*3.52;
  f.ctr(-23.978,12.38,v,6.02,.531,.202,0xc5c7c4,'alum');
  f.ctr(-23.348,11.823,v,.631,.125,.688,0x555d5e,'alum');
  f.ctr(-25.94,11.949,v,.143,.041,1.75,0xfff0db,'lamp');
  if(j%2===0)k.light(f.p(-23.422,v),11.39,13.5,10.59,0xffe6cb);
  for(let i=-3;i<=3;i++)f.ctr(-23.348+i*.075,11.753,v,.021,.017,.659,0xe0e2df,'alum');
 }
 const openings=[[-24.49,-17.71],[-17.71,17.71],[17.71,24.49]];
 for(let j=0;j<openings.length;j++){
  const [v,V]=openings[j];
  slopingCurtain(f,v,V,j===1?4.178:2.87,j===1);
 }
 // Above the shared lobby, bridge the sloping roof into the opaque west wing.
 for(const sign of [-1,1]){
  const z=22*sign;
  f.ctr(-25.94,9.813,z,1.781,5.119,.116,0xe57d24,'solid');
 }
 f.spawn('润杨体育馆 · 共享大厅',-23.817,-12.6,platform,7.85,3.983,5.3);
}
export function arena(f){
 const {k}=f;
 k.mm.acoustic=new T.MeshStandardMaterial({map:texture(512,512,acoustic),roughness:.89,metalness:.043,side:T.DoubleSide});
 k.zone='arena';
 f.deck(-21.188,-22.05,27.089,22.05,grade-.011,0xc98f51,'floor',.168,[],{cast:false});
 const state=runyangPlay(f,grade);
 k.mode=state;
 retractable(f,state);tiers(f);k.zone='arena';
 sideWall(f,1);sideWall(f,-1);scoreboard(f);concourse(f);
 f.spawn('润杨体育馆 · 主场',9.224,20.452,grade,-6.9,-4.707,4.09);
 f.spawn('润杨体育馆 · 切换场地',7.744,19.977,grade,8.74,21.711,1.55);
}
