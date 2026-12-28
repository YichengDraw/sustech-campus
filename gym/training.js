import {sprig} from '../center/foliage.js';
import {compactSources} from '../center/highlight.js';
// Comprehensive training building and student activity centre. The published
// concept image sets the facade and red link, while the allocation of uses to
// specific floors is an interpretation of the university's completion note.
import * as T from 'three';
import {PI,TAU,at,mix,p3,shift,distance,yaw,seedRand} from '../center/kit.js';
import {grade,platform,frame,practiceCenter,runCenter,steel,graphite,amber,surface,texture} from './frame.js';
import {court} from './courts.js';
import {row} from './seats.js';
export const floor2=4.53,floor3=8.965;
export const tY=u=>21.71-u*.1029;
const red=0xb3362e,metal=0x99a8af,dark=0x41515b,side=0x758990;
const shaft=f=>f.rect(-28.622,12.907,-25.902,15.723);
const atrium=f=>f.rect(-30.224,-19.875,-18.56,3.151);
const cut1=f=>f.rect(-23.958,11.783,-13.058,14.878);
const cut2=f=>f.rect(-23.958,15.739,-13.059,18.847);
const plan=f=>f.q([[-32.94,-21.814],[32.982,-21.614],[32.946,18.312],[-33.002,25.092]]);
function floors(f){
 const {k}=f;
 k.slab(plan(f),grade,.162,0xede5d6,'slabs',[],{cast:false,edge:0xb5b5af});
 k.slab(plan(f),floor2,.291,0xdfddd3,'slabs',[shaft(f),atrium(f),cut1(f)],{edge:metal,under:0xd7d9d6});
 k.slab(plan(f),floor3,.325,0xe0d7c6,'slabs',[shaft(f),atrium(f),cut2(f)],{edge:metal,under:0xd0d3d3});
 // The two stair flights reset on the east side of the central lobby.
 f.stairs(-23.889,13.329,-13.039,13.329,2.958,grade,floor2,{count:27,landing:[14],stone:0xc9c8c1,side:0x798384});
 f.stairs(-13.021,17.291,-23.961,17.291,2.943,floor2,floor3,{count:27,landing:[13],stone:0xc9c7be,side:0x7f8b8d});
 for(const v of [11.77,14.896])f.handrail(-23.951,v,-13.04,v,floor2);
 f.handrail(-23.954,11.762,-23.954,14.901,floor2);
 for(const v of [15.726,18.859])f.handrail(-23.967,v,-13.052,v,floor3);
 f.handrail(-13.039,15.727,-13.039,18.859,floor3);
 const [x,z]=f.p(-27.262,14.315);
 k.lifts.push({x,z,yaw:PI,width:2.72,depth:2.816,levels:[grade,floor2,floor3].map(y=>k.ground+y),label:'综合训练馆电梯'});
 for(const b of [floor2,floor3]){
  f.handrail(-30.241,-19.88,-30.241,3.163,b);
  f.handrail(-30.241,3.171,-18.55,3.171,b);
  f.handrail(-30.244,-19.895,-18.56,-19.895,b);
  f.rail(-18.551,-19.893,-18.551,3.182,b,1.16);
 }
 // Frame only at the edges of the clear-span training court.
 for(const u of [-30.182,-17.137,-8.991,.232,9.558,18.82,28.086]){
  for(const v of [-19.108,4.343,19.478]){
   const top=v===4.343?floor3-.298:16.29;
   if(u< -16&&v>16||v>tY(u)-1.36||u< -25&&v< -16)continue;
   f.posts(u,v,grade,top,.304,0xc1c7c5);
  }
 }
 f.spawn('综合训练馆 · 一层大厅',-27.954,8.666,grade,-20.694,12.455,2.555);
}
function roof(f){
 const {k}=f;
 const b=17.58,t=20.612;
 const inner=f.rect(-15.816,-19.273,30.364,15.034);
 k.slab(plan(f),b,.42,0xc9cbd0,'roof',[inner],{edge:metal,under:0x73828a});
 const ring=[[-15.781,-19.241],[30.334,-19.241],[30.334,15.018],[-15.781,15.018]];
 for(let i=0;i<4;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%4];
  f.wall(x,z,X,Z,b-.114,t,.211,0x849198,'sheet',true,true);
  const n=Math.round(Math.hypot(x-X,z-Z)/1.46);
  for(let j=0;j<n;j++)f.ctr(mix(x,X,j/n),18.978,mix(z,Z,j/n),.161,3.089,.17,metal,'alum');
 }
 const top=(x,z)=>t-(z-practiceCenter[1]+19.315)*.0114;
 f.deck(-15.956,-19.417,30.489,15.171,top,0xd4d7d7,'roof',.333,[],{edge:0xb3bcbc,under:0x788286});
 for(let i=0;i<75;i++){
  const u=-15.766+i*.623;
  f.beam(u,20.627,-19.366,u,20.239,15.184,.024,0xabb8bd);
 }
 for(const d of [-1,1]){
  f.ctr(6.644,17.945,d===1?15.591:-19.863,45.86,.652,.467,0x9ea8ac,'alum');
  f.wall(d<0?-32.982:32.934,-21.616,d<0?-32.982:32.934,d<0?25.004:18.31,b-.083,b+.297,.177,metal);
 }
 for(let j=0;j<4;j++){
  f.ctr(-21.437+j*1.645,18.082,-11.431,1.397,1.007,3.843,0x879398,'alum',0,true,true);
  for(let i=0;i<2;i++){
   const x=-21.437+j*1.645,z=-12.343+i*1.773;
   k.cyl(f.p(x,z),18.608,.554,.043,0x49585d,'alum');
   for(let t=0;t<6;t++)f.ctr(x,18.641,z,.988,.022,.025,0x919b9e,'alum',PI*t/6);
  }
 }
}
// Along the access road, only the first bays wrap the mirrored west
// corner. The rest is a screened service wall with horizontal louvres.
function serviceWall(f){
 const {k}=f;
 const west=-32.942,glass=-22.323,east=32.966;
 const z=x=>mix(-21.828,-21.603,(x-west)/(east-west));
 const bar=(x,X,u,v,c,m='stone',offset=0,d=.163)=>f.wall(x,z(x)-offset,X,z(X)-offset,u,v,d,c,m,false,false);
 const intervals=[[grade,floor2],[floor2,floor3],[floor3,13.254],[13.254,18.826]];
 k.barrier(f.p(west,z(west)),f.p(east,z(east)),grade,18.826-grade,.146);
 for(const [j,[b,t]]of intervals.entries()){
  const band=0x878b92;
  // Reflective wrap-around bays at the corner.
  f.gate(west,z(west),glass,z(glass),b,t-b,{pitch:1.782,glaze:'glaze',framing:0x273c48,sill:.062,split:(t-b)*.5,solid:false});
  const low=b+(j===0?1.02:1.16),high=t-.893;
  for(let i=0;i<11;i++){
   const x=mix(glass,east,i/11),X=mix(glass,east,(i+1)/11);
   const inside=i<7,vent=i%3===1;
   const mask=j===0?.616:i===0?.253:.42;
   const exposed=j<3 || !inside;
   if(inside||j<2){
    bar(x,X,b,low,band);
    bar(x,X,high,t,band);
    bar(x,x+mask,low,high,band);bar(X-mask,X,low,high,band);
   }
   if(exposed){
    const a=inside||j<2?x+mask:x+.038,A=inside||j<2?X-mask:X-.038;
    const l=inside||j<2?low:b+.042,h=inside||j<2?high:t-.057;
    k.panel(f.p(a,z(a)),f.p(A,z(A)),l,l,h,h,0x8299ae,'glaze');
    for(const X of [a,(a+A)*.5,A])bar(X-.029,X+.029,l,h,0x263539,'alum',0,.11);
    if(vent&&j<3){
     bar(a,A,l,h,0x1d2b34,'alum',.075,.075);
     for(let m=0;m<12;m++){
      const y=mix(l,h,(m+.5)/12);
      bar(a,A,y-.024,y+.024,0x5d6e75,'alum',.153,.105);
     }
    }
   }else bar(x,X,low,high,band);
   bar(x,x+.019,b,t,0x606773,'alum',.087,.01);
  }
  bar(glass,east,t-.062,t+.011,0x455564,'alum',.066,.153);
 }
 bar(west,east,18.793,18.862,0x2a3d4d,'alum',0,.219);
}
function practiceWest(f){
 const {k}=f;
 const first=-21.828,last=25.082;
 const x=z=>mix(-32.942,-33.026,(z-first)/(last-first));
 const band=(A,B,y,Y,col,dx=0,d=.092)=>f.wall(x(A)+dx,A,x(B)+dx,B,y,Y,d,col,'alum',false,false);
 const panels=27;
 const zones=[
  [grade,floor2-.038,{t:.6111,width:4.221,label:'训练馆入口',fixed:false}],
  [floor2,floor3-.048,{t:.166,width:2.181,label:'连桥入口',fixed:true}],
  [floor3,11.972],[11.972,15.182],[15.182,18.826]
 ];
 for(const [y,t,door]of zones){
  const h=t-y;
  const pitch=(last-first)/panels;
  if(door){
   f.gate(x(first),first,x(last),last,y,h,{pitch,split:h*.507,glaze:'glaze',framing:0x334953,sill:.076,doors:door,overhead:false});
  }else{
   k.barrier(f.p(x(first),first),f.p(x(last),last),y,h,.143);
   for(let j=0;j<panels;j++){
    const z=mix(first,last,j/panels),Z=mix(first,last,(j+1)/panels);
    k.panel(f.p(x(z),z),f.p(x(Z),Z),y,y,t,t,k.blend(0x90afc2,.066),'glaze');
    band(z-.024,z+.024,y,t,0x263945,-.026,.117);
   }
   band(last-.024,last+.024,y,t,0x263945,-.026,.117);
  }
  band(first,last,t-.043,t+.013,0x2b3c47,-.057,.113);
 }
 for(const [y,mid,w]of [[3.372,6.838,6.534],[floor2+3.168,-14.048,4.403]]){
  const depth=y>4?1.505:2.264;
  f.ctr(-32.956-depth*.5,y,mid,depth,.063,w,0x758699,'glaze');
  for(let i=-2;i<=2;i++) f.ctr(-32.973-depth*.5,y-.057,mid+i*w*.247,depth+.038,.083,.082,0x2a3a42,'steel');
  for(const d of [-.47,.47])f.beam(-32.937-depth,y+.021,mid+d*w,-32.98,y+.677,mid+d*w,.022,0x5c6669);
 }
}


function canopy(f){
 const {k}=f;
 const edges=[[[-32.942,-21.828],[-33.026,25.082]],[[-33.026,25.082],[32.945,18.308]],[[32.945,18.308],[32.966,-21.603]],[[32.966,-21.603],[-32.942,-21.828]]];
 for(let i=0;i<4;i++){
  if(i===0){practiceWest(f);continue}
  if(i===3){serviceWall(f);continue}
  const [[x,z],[X,Z]]=edges[i];
  const a=f.p(x,z),b=f.p(X,Z),L=distance(a,b),ang=yaw(a,b);
  f.wall(x,z,X,Z,17.525,18.832,.107,0x506674,'alum',false,false);
  f.wall(x,z,X,Z,18.805,18.873,.231,0x314552,'alum',false,false);
  const pitch=2.078,N=Math.round(L/pitch);
  for(const y of [floor2-.186,floor3-.208,13.288,17.477]){
   f.wall(x,z,X,Z,y-.151,y+.151,.318,0x7d8e97,'alum',false,false);
   f.wall(x,z,X,Z,y+.129,y+.183,.37,0xb1bdc2,'alum',false,false);
  }
  for(let j=0;j<=N;j++){
   const p=at(a,b,j/N),l=at(a,b,j/N,.254);
   const pass=(i===1&&Math.abs(j/N-.219)<.034||i===2&&Math.abs(j/N-.327)<.044)?3.19:0;
   k.box(p,8.794+pass*.5,.085,17.396-pass,.216,0x74868f,'alum',ang);
   k.box(l,11.237,.077,12.748,.447,0xa6b5bc,'alum',ang-.081);
   if(j%2===0){
    const r=at(a,b,j/N,.424);
    k.box(r,11.252,.04,12.651,.142,0x909fa2,'alum',ang+.15);
   }
  }
  function wall(y,h,door,open=false){
   const glaze=y>8?'glaze':'glass';
   f.gate(x,z,X,Z,y,h,{pitch:L/N,split:h*.51,glaze,framing:0x586a73,sill:.127,doors:door?{...door,fixed:open}:null});
  }
  const entry=i===1?{t:.219,width:3.618,label:'南门'}:i===2?{t:.327,width:3.241,label:'东门'}:null;
  wall(grade,floor2-grade-.241,entry,true);
  wall(floor2,floor3-floor2-.28,null,true);
  wall(floor3,8.307,null);
  for(let j=0;j<N;j++)if((i===1||i===2)&&j%5===1){
   const p=at(a,b,(j+.5)/N,-.143);
   k.box(p,7.625,L/N-.08,2.068,.098,0x64787f,'alum',ang);
  }
 }
 f.ctr(-33.093,4.143,6.846,.292,.568,6.422,0x334953,'alum');
 f.sign(-33.258,3.897,-33.258,9.815,4.194,.443,'综合训练馆','#f6edd9');
 f.spawn('综合训练馆 · 西入口',-41.41,9.217,0,-33.025,6.924,3.682);
}
function bridge(f){
 const {k}=f,link=frame(k,runCenter,.0252);
 // Southern exit and landing form one level with the main event gallery.
 // The measured red edge folds into the flank of the glass building.
 const hook=x=>f.uv(link.p(x,35.243));
 const a=hook(-41.134),b=hook(-37.695);
 const west=-37.014,east=-33.271,center=-35.136,base=-20.717,edge=-15.927,landing=-12.214;
 const outer=[a,[-31.085,-31.172],[west,-22.296],[west,base]];
 const inner=[b,[-25.964,-28.893],[east,-22.15],[east,base]];
 const deck=[...outer,...inner.slice().reverse()];
 k.slab(f.q(deck),platform,.367,0x996457,'stone',[],{edge:0x7b3431,under:0x4b5055});
 k.mm.bridge=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.429,metalness:.082});
 // Folded aluminium edge casings. Top and bottom planes meet at a
 // shallow ridge. Interleaving with the steel reveal leaves fine joints.
 function edging(s,e,y,Y,out=1,depth=.864,head=1.196,fold=1){
  const A=f.p(...s),B=f.p(...e),L=distance(A,B),count=Math.max(1,Math.round(L/1.126));
  const rr=(u,v,d=0)=>p3(at(A,B,u,out*(.078+d)),mix(y,Y,u)-depth+v*(head+depth));
  const p=(t,o)=>at(A,B,t,out*o);
  k.slab([p(0,-.068),p(1,-.068),p(1,.077),p(0,.077)],(x,z)=>{
   const t=((x-A[0])*(B[0]-A[0])+(z-A[1])*(B[1]-A[1]))/(L*L);
   return mix(y,Y,t)+head-.007;
  },head+depth-.012,0xa7352b,'bridge',[],{edge:0x922a24,side:'bridge',under:0x643633});
  for(let i=0;i<count;i++){
   const t=(i+.0038)/count,u=(i+.9962)/count;
   const q=v=>fold===0?v:fold===2?1-v:Math.abs(2*v-1);
   const seam=v=>rr(v,q(v),.062);
   const panel=(t,u)=>{
    k.face([rr(t,0),rr(u,0),seam(u),seam(t)],0xc13329,'bridge');
    k.face([seam(t),seam(u),rr(u,1),rr(t,1)],0xd24a41,'bridge');
   };
   if(t<.5&&u>.5){panel(t,.5);panel(.5,u)}else panel(t,u);
  }
  k.rod(rr(0,1),rr(1,1),.017,0x94221c,'alum');
  // A slim folded return covers the joint where two sheet edges meet.
  for(const t of [0,1]){
   const P=p(t,.011);
   k.box(P,mix(y,Y,t)+(head-depth)*.5,.105,head+depth,.169,0xc73d36,'bridge',yaw(A,B));
  }
 }
 for(const [side,dir]of [[outer,1],[inner,-1]])for(let j=1;j<side.length;j++)
  edging(side[j-1],side[j],platform,platform,dir,.873,1.171,j===3?2:j===2?1:0);
 // A full-width landing returns onto the existing second-floor entrance.
 f.deck(west-.055,edge,east+.35,landing,floor2,0xaca7a1,'stone',.315,[],{edge:red,under:0x545052});
 const start=-23.509;
 for(const [x,X,z,Z,Y,y,n] of [[west,center,start,edge,grade,floor2,26],[center,east,edge,base,floor2,platform,16]]){
  const mid=(x+X)*.5;
  f.stairs(mid,z,mid,Z,X-x-.13,Y,y,{count:n,edge:false,stone:0x938b80,stairsMat:'stone',depth:.282});
  const top=(w,r)=>Y-.224+(y-Y)*(r-practiceCenter[1]-z)/(Z-z);
  f.deck(x+.074,Math.min(z,Z),X-.074,Math.max(z,Z),top,0x525455,'alum',.287,[],{edge:0x4a4c50,under:0x3d4043,collision:false});
  for(const [u,d]of [[x,1],[X,-1]]){
   if(u!==center)edging([u,z],[u,Z],Y,y,d*Math.sign(Z-z),.572,1.079,0);
   else{
    f.rail(u,z,u,Z,Y,1.062,{dy:y-Y,color:0x52595e});
    f.beam(u,Y-.093,z,u,y-.093,Z,.135,0x454752,'alum');
   }
  }
 }
 edging([west,base],[west,edge],platform,floor2,1,.873,1.171,0);
 f.handrail(west+.047,base,center,base,platform,{height:1.119,color:0x424c50});
 f.beam(west+.073,platform-.349,base,west+.073,floor2-.393,edge,.103,0x353c41,'alum');
 f.beam(west+.065,platform-.347,base,center-.09,platform-.347,base,.128,0x393a3e,'alum');
 edging([west,edge],[west,landing],floor2,floor2,1,.698,1.171,2);
 edging([west,landing],[east+.349,landing],floor2,floor2,1,.698,1.171,0);
 // Bearings are set against the building corners to leave the approach clear.
 for(const [x,z,h]of [[-33.149,-12.607,floor2],[-33.237,-22.489,platform],[-28.438,-30.335,platform]]){
  f.posts(x,z,.014,h-.246,.174,0x373c3a);
  f.ctr(x,h-.443,z,.625,.296,.624,0x495252,'alum');
 }
 f.spawn('综合训练馆 · 红色连桥',-31.527,-27.634,platform,-36.061,-15.097,6.463);
}


// Mobile training goal stored against the hedge, clear of the marked lanes.
// Both uprights rest on the apron. The rear cross tie carries rubber rollers.
function sideline(f){
 const {k}=f,rng=seedRand(455641),g=.037;
 for(const [z0,z1]of [[-11.885,-4.341],[-4.272,2.798]]){
  const x=-33.553,len=z1-z0,mid=(z0+z1)*.5;
  f.ctr(x,.114,mid,.592,.151,len,0x64594d,'stone',0,true);
  f.ctr(x,.189,mid,.567,.042,len-.046,0x302722,'solid');
  for(const a of [-1,1]){
   f.ctr(x+a*.289,.197,mid,.045,.055,len,0x938679,'stone');
   f.ctr(x,.197,mid+a*(len*.5-.023),.592,.055,.044,0x8a796c,'stone');
  }
  k.solidBox(f.p(x,mid),g+.213,.602,.426,len);
  for(let j=0;j<len/.251;j++){
   const z=z0+.137+j*.251;
   for(const a of [-1,1]){
    const p=f.p(x+.123*a+rng()*.075,z-.04+rng()*.086),y=.361+rng()*.069;
    const color=[0x4f651e,0x334c1c,0x50632b,0x42571f][Math.floor(rng()*4)];
    k.primitive('smooth',p,y,.304,.332,.379,color,'leaf',rng()*.7);
    k.primitive('brush',f.p(x+a*.255,z),y+.045,.526,.565+rng()*.086,.612,0xedeeb8,'hedge',new T.Quaternion().setFromEuler(new T.Euler(-.212-rng()*.88,a*PI*.5+(rng()-.5)*.671,.147,'YXZ')));
    sprig(k,p,y+.147,.078+rng()*.091,rng()*TAU);
    sprig(k,f.p(x+.271*a,z),y+.097,.113+rng()*.067,rng()*TAU);
   }
  }
  k.shadow(f.p(x,mid),.04,1.534,len+.907,f.a);
 }
 const white=0xeae7de,x=-35.132,X=-34.128,z=-8.126,h=1.573,w=1.941;
 const y=g+.034,t=y+h,back=X-.279;
 const cable=(p,q,R=.0072)=>k.rod(p,q,R,0xcccbc0,'solid');
 const panel=(a,b,c,d,u,v,U,V)=>k.face([a,b,c,d],0xc8cabb,'mesh',[[u,v],[U,v],[U,V],[u,V]]);
 for(const s of [-1,1]){
  const a=z+s*w;
  f.posts(x,a,g,t+.034,.034,white,false);
  f.beam(x,y,a,X,y,a,.028,white);
  f.beam(x,t-.018,a,back,t-.018,a,.019,white);
  f.beam(back,t-.018,a,X,y,a,.019,white);
  f.beam(x+.138,y,a,X-.162,y+.784,a,.014,white);
  for(const e of [x+.038,X-.048])f.ctr(e,g+.013,a,.112,.026,.084,0x303339,'rubber');
  f.beam(X,g+.069,a-.026,X,g+.069,a+.026,.068,0x2d3230,'rubber','round');
  f.beam(X,g+.069,a-.033,X,g+.069,a+.033,.035,0x888984,'alum','round');
  panel(f.pt(x,y,a),f.pt(X,y,a),f.pt(back,t-.018,a),f.pt(x,t-.018,a),0,0,.903,.826);
  k.barrier(f.p(x-.026,a),f.p(X,a),g,h+.069,.071);
 }
 f.beam(x,t,z-w-.028,x,t,z+w+.028,.034,white,'alum','round');
 f.beam(X,y,z-w,X,y,z+w,.025,white);
 const point=(u,v)=>{
  const sag=4*u*(1-u);
  return f.pt(mix(X,back,v)+sag*v*(1-v)*.231,mix(y,t-.018-.182*sag,v),z+(2*u-1)*w);
 };
 for(let i=0;i<10;i++){
  const a=i*.1,b=(i+1)*.1;
  cable(point(a,1),point(b,1));
  panel(f.pt(x,t-.022,z-w+2*w*a),f.pt(x,t-.022,z-w+2*w*b),point(b,1),point(a,1),4*a,0,4*b,.332);
  for(let j=0;j<4;j++){
   const l=j*.25,r=l+.25;
   panel(point(a,l),point(b,l),point(b,r),point(a,r),4*a,l*.826,4*b,r*.826);
  }
 }
 k.barrier(f.p(X-.198,z-w),f.p(X-.198,z+w),g,h,.178);
 k.solidBox(f.p(x,z),t,.084,.086,w*2);
}


function forecourt(f){
 const {k}=f;
 const ring=[[-42.417,-21.963],[-33.021,-21.963],[-33.037,25.056],[32.937,18.282],[32.937,22.715],[-42.414,30.372]];
 k.slab(f.q(ring),.037,.153,0xbfbcb5,'slabs',[],{cast:false,edge:0xadaba4});
 for(const v of [3.884,12.022,21.139]){
  f.ctr(-40.413,.308,v,.717,.479,4.512,0x969896,'stone',0,true,true);
  for(let j=0;j<7;j++)f.ctr(-40.689+j*.093,.578,v,.084,.061,4.49,0x845a43,'wood');
  for(let j=0;j<6;j++)k.seat(f.p(-40.562,v-1.826+j*.732),.037,-PI*.5,'训练馆入口长椅',.572);
 }
}
function trainingLights(f){
 const {k}=f;
 k.zone='trainCourt';
 const sources=[];
 for(let q=0;q<8;q++){
  const x=-14.483+q*6.071,t=19.788,h=18.064;
  for(const d of [-1,1]){
   f.beam(x+d*.234,h,-19.088,x+d*.234,h,14.695,.099,graphite);
   f.beam(x+d*.234,t,-19.088,x+d*.234,t,14.695,.094,graphite);
   for(let j=0;j<12;j++){
    const z=-19.08+j*2.816;
    f.beam(x+d*.234,h,z,x+d*.234,t,z+1.408,.054,0x58636a);
    f.beam(x+d*.234,t,z+1.408,x+d*.234,h,z+2.816,.051,0x58636a);
   }
  }
  for(let j=0;j<6;j++){
   const z=-17.107+j*5.977;
   f.ctr(x,17.83,z,.727,.22,.643,0x424e55,'alum');
   f.ctr(x,17.694,z,.498,.067,.431,0xebf4ff,'lamp');sources.push(f.pt(x,17.622,z));
   if(q%2===1&&j%2===1)k.light(f.p(x,z),17.482,37,14.92,0xeff7ff);
  }
 }
 k.trainingBanks=sources;
 compactSources(k,sources,{radius:.0444,falloff:26,limit:52,power:.896,tint:0xd7e8ff,star:.33});
 for(let j=0;j<12;j++){
  const z=-18.964+j*3.062;
  f.beam(-15.57,19.611,z,30.248,19.611,z,.07,0x516067);
 }
}
function trainingCourt(f){
 const {k}=f;
 k.zone='trainCourt';
 const b=floor3;
 // The basketball equipment is supplied by the same campus system as the
 // outdoor courts. Its support clearance extends beyond the painted ends.
 court(frame(k,f.p(5.409,-3.483),f.a),b+.016,'综合训练馆 · 篮球场',{length:41.486,width:23.476});
 f.ctr(5.409,b+.004,-3.483,41.472,.016,23.461,0xc5a47b,'floor',0,false,true);
 for(const d of [-1,1]){
  const z=d===1?9.557:-17.517;
  for(const u of [-8.365,5.42,19.131]){
   f.ctr(u,b+.229,z,7.816,.429,.483,0x707d82,'alum',0,false,true);
   for(let i=0;i<12;i++){
    const x=u-3.571+i*.649;
    f.ctr(x,b+.479,z,.599,.067,.51,0xcf813e,'wood');
    k.seat(f.p(x,z),b,d===1?0:PI,'训练馆场边长椅',.496);
   }
  }
 }
 for(const u of [-16.54,27.477]){
  f.wall(u,-17.703,u,9.2,b,b+1.971,.223,0x1c5d65,'sport',false,true);
  for(let i=0;i<23;i++)f.ctr(u+.115,b+.982,-17.667+i*1.217,.015,1.85,.019,0x153e46,'rubber');
  for(let j=0;j<3;j++){
   f.ctr(u,14.04,-13.399+j*9.838,.418,3.031,6.081,0x46545c,'alum');
   const x=u+(u<0?.213:-.213),z=-13.399+j*9.838,v=u<0?1:-1;
   f.sign(x,z+v*2.557,x,z-v*2.557,14.121,.935,['南方科技大学','SUSTech','综合训练馆'][j],'#f4ede0','#334a56');
   f.sign(x,z+v*2.416,x,z-v*2.416,13.355,.281,'BASKETBALL  ·  TRAINING','#d4c29e');
   f.beam(u,15.54,z-2.711,u,17.851,z-2.711,.016,0x7d919d);
   f.beam(u,15.54,z+2.711,u,17.851,z+2.711,.016,0x7d919d);
  }
 }
 trainingLights(f);
 f.spawn('综合训练馆 · 篮球场',-11.23,7.352,b+.016,8.627,-4.21,b+2.112);
}
export function training(k){
 const f=frame(k,practiceCenter,0);
 k.zone='train';
 floors(f);roof(f);canopy(f);bridge(f);forecourt(f);sideline(f);trainingCourt(f);
 return f;
}
