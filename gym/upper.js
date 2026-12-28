import * as T from 'three';
import {at,mix,p3,PI,shift,clamp} from '../center/kit.js';
import {grade,platform,track,steel,amber,graphite,frame,surface,texture} from './frame.js';
import {liftRect} from './terrace.js';
import {roofY} from './roof.js';

const lane=0xefad30,line=0xffdf97,grey=0x5c6869;
const top=9.55;
function side(f,s){
 const {k}=f;
 const left=-20.923,right=26.425;
 const v=22.239*s,V=24.631*s,outer=s*26.484;
 const ramp=(x,z)=>mix(platform,top,clamp((f.uv([x,z])[0]-left)/(right-left),0,1));
 // The two gently inclined concourses connect seating entries at different
 // heights and overlook the stairwells through a welded wire screen.
 f.deck(left,v,right,V,ramp,0xb5b5ae,'slabs',.251,[],{edge:0x857e74});
 f.handrail(left,V,right,V,platform,{height:1.093,dy:top-platform});
 f.rail(left,v,right,v,platform,.949,{dy:top-platform,color:0x9b9d97});
 for(let i=0;i<16;i++){
  const u=mix(left,right,(i+.5)/16),y=mix(platform,top,(i+.5)/16);
  f.ctr(u,y-.667,(v+V)*.5,.152,.823,2.659,0x8c8e89,'stone');
  f.ctr(u,track-.558,22.5*s,2.711,.051,.079,0xffe2b9,'lamp');
  if(i%4===1)k.light(f.p(u,23.61*s),track-.707,12.1,10.4,0xffdcaa);
 }
 const lo=-20.876,center=28.57*s;
 f.deck(-26.9,s>0?26.51:-30.112,-20.763,s>0?30.112:-26.51,platform,0xc8c5bb,'slabs',.384,[],{collision:false,cast:false});
 f.stairs(-5.81,center,lo,center,2.838,grade,platform,{count:43,landing:[14,29],side:0x9fa3a0,stone:0xafaead});
 // A lower glazed foyer is open to the playing area at both ends.
 const doorPos=s>0?1.504:5.414;
 const a=-5.16,b=28.982;
 f.gate(a,outer,b,outer,grade,6.384,{pitch:1.559,doors:{t:(doorPos-a)/(b-a),width:3.184,label:'运动员出入口',fixed:true},glaze:'glaze',split:3.038,sill:.27});
 f.gate(-20.912,outer,-5.16,outer,grade,6.384,{pitch:1.557,glaze:'glaze',sill:.292});
 const fixed=[-20.93,-15.04,-9.155,-3.27,2.624,8.513,14.399,20.365,26.399,29.242];
 const edgeZ=x=>s*(s>0?24.843+Math.max(0,1-Math.abs(x+5)/27)*2.138:24.604+Math.max(0,1-Math.abs(x-4.378)/27)*2.471);
 for(let j=0;j<fixed.length-1;j++){
  const u=fixed[j],U=fixed[j+1],z=edgeZ(u),Z=edgeZ(U);
  const t=x=>12.517+(x+28.347)*.073;
  f.gate(u,z,U,Z,6.401,t(u)-6.31,{pitch:1.426,glaze:'glaze',split:3.72,sill:.114});
  const A=f.p(u,z),B=f.p(U,Z);
  k.panel(A,B,t(u)-.075,t(U)-.075,t(u)+1.719,t(U)+1.713,0x738080,'glaze');
  f.wall(u,z,U,Z,6.369,6.609,.326,0x8b9392,'alum',false,false);
  if((s<0&&j<=2)||(s>0&&j>=5)){
   const y=ramp(...A);
   f.wall(u,z-.102*s,U,Z-.102*s,6.483,y+2.867,.174,0xe87c27,'solid',false,true);
  }
 }
 // Dividing piers below each upper ramp leave an open transverse route.
 for(let i=0;i<=5;i++){
  const u=left+2.21+i*8.473;
  f.posts(u,24.192*s,grade,ramp(...f.p(u,24.192*s))-.217,.287,0xb4b7b6);
 }
 for(let j=0;j<9;j++){
  const u=-18.783+j*5.382;
  f.ctr(u,5.896,23.819*s,.158,.075,1.31,0xfff0d7,'lamp');
 }
 f.handrail(-20.918,26.68*s,-20.918,24.612*s,platform,{height:1.043});
 f.handrail(-20.918,30.07*s,-20.918,32.39*s,platform,{height:1.045});
}
// The rising southern passage in the original site and gallery drawings.
// The retaining structures turn the corner and return onto the existing
// east exit. Both endpoints use the levels already used by those doors.
function southWalk(f){
 const {k}=f;
 const start=-36.427,west=-20.901,edge=35.217,finish=8.935;
 const apron=[start,-32.961,-31.37,-27.818,-20.926,-17.411,4.625,finish];
 const low=[8.625,10.05,11.04,track];
 const stone=0xb9b9af;
 const rail=(x,z,X,Z,Y,dy=0)=>f.handrail(x,z,X,Z,Y,{dy,height:1.126,color:0xabb2b4});
 const inner=x=>31.407-.043*(x-start),outer=x=>inner(x)+3.031;
 const crest=inner(finish);
 // Free-standing concrete columns keep the original grade approach clear
 // along the glazing and under the extension of the main landing.
 f.deck(west,30.104,4.433,edge,platform,0x9a9e9e,'slabs',.414,[],{edge:0xabadab,under:0x949a9e});
 rail(west,30.129,4.39,30.129,platform);
 rail(4.39,30.129,4.39,35.163,platform);
 rail(-37.685,35.203,start,35.203,platform);
 rail(start,outer(start)-.047,start,35.209,platform);
 f.ctr((4.433+west)*.5,platform-.566,edge-.011,4.433-west,.153,.049,0x8b9498,'alum');
 for(let x of [-19.747,-13.189,-6.813]){
  for(let z of [30.724,34.639]){
   f.posts(x,z,-.081,platform-.31,.231,0xb1b8b7);
   f.ctr(x,platform-.431,z,.831,.172,.831,0x969e98,'stone');
   k.shadow(f.p(x,z),.024,2.39,2.39,f.a);
  }
  f.ctr(x,platform-.568,32.616,.277,.408,4.907,0xb6b6b7,'solid');
 }
 // Services are enclosed behind a ribbed metal screen, set back from the
 // public doors. Low running lights are recessed between the vertical fins.
 const corner=33.375;
 f.block(4.427,27.74,corner,35.168,-.08,platform-.02,0x525b63,'alum');
 f.block(29.383,13.066,corner,27.744,-.08,top-.287,0x576066,'alum');
 for(let j=0;j<47;j++){
  const x=4.562+j*.623;
  f.ctr(x,platform*.5,35.172,.060,platform-.03,.057,0x404949,'alum');
  if(j%5===0)f.ctr(x+.294,.668,35.185,.207,.073,.043,0xffd9a7,'lamp');
 }
 for(let j=0;j<37;j++){
  const z=13.222+j*.59,h=(z<27.781?top-.363:platform-.029);
  f.ctr(corner+.004,h*.5,z,.043,h,.054,0x444e56,'alum');
 }
 // Oblique steps are drawn between two tapering retaining walls. Collision
 // uses the two ends of each separate run, so every landing stays level.
 const offset=(a,b,x)=>[(b-x)/(b-a),(x-a)/(b-a)];
 const ramp=(a,b,u,v)=> (x,z)=>{
  const t=offset(a,b,f.uv([x,z])[0]);return u*t[0]+v*t[1];
 };
 const color=0x626b70,curb=0xc3c5be;
 const patch=(a,b,C,D)=>f.q([[a,C(a)],[b,C(b)],[b,D(b)],[a,D(a)]]);
 for(let j=0;j<7;j++){
  const a=apron[j],b=apron[j+1],run=j%2===0;
  const level=apronIndex=>apronIndex===0?platform:low[Math.floor((apronIndex-1)*.5)];
  const y=level(j),t=level(j+1),rise=t-y;
  const left=x=>inner(x)-.042,right=x=>outer(x)+.042;
  if(run){
   const n=[9,0,9,0,6,0,11][j];
   for(let q=0;q<n;q++){
    const l=mix(a,b,q/n),r=mix(a,b,(q+1)/n),h=y+(q+1)*rise/n;
    k.slab(patch(l,r,inner,outer),h,.271,0x85847f,'precast',[],{edge:0x747371,side:'precast',collision:false});
    k.slab(patch(l+.008,l+.048,inner,outer),h+.002,.012,0xbebbb0,'alum',[],{cast:false,collision:false});
   }
   k.slab(patch(a,b,left,right),ramp(a,b,y-.196,t-.196),.255,0x9c9f9c,'stone',[],{collision:false,edge:0x797d7f,under:0x737779});
   const surf=[f.pt(a,y+.016,inner(a)),f.pt(a,y+.016,outer(a)),f.pt(b,t+.016,outer(b)),f.pt(b,t+.016,inner(b))];
   k.hit.collision(surf,[0,1,2,0,2,3]);
   k.hit.collision(surf.map(([x,h,z])=>[x,h-.466,z]),[2,1,0,3,2,0]);
  }else{
   k.slab(patch(a,b,left,right),y,.439,stone,'slabs',[],{edge:0xbebcb8});
  }
  // A low concrete curb surrounds both sides of every flight.
  for(let dir of [-1,1]){
   const z=dir<0?left:right;
   k.slab(patch(a,b,x=>z(x)-.071,x=>z(x)+.071),ramp(a,b,y+.179,t+.179),.635,curb,'precast',[],{side:'precast',edge:0xced1ce});
   rail(a,z(a),b,z(b),y+.112,rise);
   if(!run){
    f.ctr((a+b)*.5,y+.047,z((a+b)*.5)-dir*.109,.287,.066,.061,0xffdcaf,'lamp');
   }
  }
  // Stepped side cladding and planted ledges follow each change of slope.
  k.slab(patch(a,b,x=>right(x)+.071,()=>35.166),ramp(a,b,y+.154,t+.154),.514,0xb9bbb7,'precast',[],{edge:0xc0c0b7,side:'precast',collision:false});
  k.panel(f.p(a,35.166),f.p(b,35.166),platform-.429,platform-.429,y-.347,t-.347,color,'alum',true);
  // Keep the opening from the club mezzanine to the third-floor deck.
  if(j!==3)k.panel(f.p(a,left(a)),f.p(b,left(b)),platform-.419,platform-.419,y-.322,t-.322,color,'alum',true);
  else k.panel(f.p(a,left(a)),f.p(b,left(b)),y-.546,t-.546,y-.322,t-.322,color,'alum',false);
  if(j===0){
   const x=start-.003;
   k.panel(f.p(x,right(x)),f.p(x,35.183),platform-.305,platform-.305,platform+.171,platform+.171,curb,'precast');
  }
  const rails=Math.ceil((b-a)/.518);
  for(let q=0;q<rails;q++){
   const u=q/rails,x=mix(a,b,u),h=mix(y,t,u)-platform+.094;
   f.ctr(x,platform-.417+h*.5,35.177,.052,h,.08,0x3f474d,'alum');
  }
  k.slab(patch(a,b,x=>right(x)+.138,()=>35.024),ramp(a,b,y+.177,t+.177),.054,0x3b352e,'solid',[],{collision:false,cast:false});
  const n=Math.round((b-a)*4.7);
  for(let q=0;q<n;q++){
   const frac=(q+.5)/n,x=mix(a,b,frac),h=mix(y,t,frac)+.282;
   for(let z=right(x)+.385;z<34.977;z+=.445){
    const u=x+.042*Math.sin(q*1.31+z);
    k.primitive('smooth',f.p(u,z),h-.061,.277,.178,.41,0x2a4527,'leaf',f.a+.775);
    k.primitive('brush',f.p(u,z),h+.084,.651,.462,.361,0xeefbc8,'twining',f.a+.29*Math.cos(q*3.711));
   }
  }
  if(j===1||j===3){
   for(const z of [inner(b)+.421,outer(b)-.284]){
    f.posts(b,z,platform-.211,level(j+1)-.465,.219,0x9ca39e);
   }
  }
 }
 for(let x of [-16.737,-11.919,-6.877,-1.196,3.905]){
  for(const z of [inner(x)+.204,outer(x)-.199])f.posts(x,z,platform-.376,low[2]-.396,.24,0x959da3);
  f.ctr(x,low[2]-.645,inner(x)+1.511,.356,.455,4.298,0x555c60,'stone');
 }
 f.ctr(4.386,8.18,32.249,.087,2.171,5.867,color,'alum');
 // The upper landing overlooks the east side and then descends to the
 // door. It preserves the existing full-length escape stair to grade.
 f.deck(finish,crest,corner,35.165,track,0xbbb8b1,'slabs',.381,[],{edge:0xcbc9c3});
 f.block(finish,crest,corner,35.161,platform-.016,track-.378,0x626b73,'alum');
 for(let j=0;j<40;j++){
  const x=finish+.101+j*.608;
  f.ctr(x,(track+platform-.39)*.5,35.169,.047,track-platform-.377,.063,0x414a54,'alum');
 }
 rail(finish,outer(finish)+.024,finish,35.156,track);
 rail(finish,35.156,corner,35.156,track);
 rail(corner,35.156,corner,crest,track);
 rail(finish,crest,29.355,crest,track);
 f.deck(29.355,13.037,corner,18.915,top,stone,'slabs',.352);
 rail(29.424,13.06,29.424,18.899,top);
 rail(33.33,13.06,33.33,18.899,top);
 f.stairs(31.373,18.911,31.373,crest,3.989,top,track,{count:21,landing:[10],stone:0x8d8a84,side:0xbdc0ba});
 k.panel(f.p(corner,18.921),f.p(corner,crest),top-.353,top-.353,top-.214,track-.239,color,'alum');
 f.deck(29.355,18.918,corner,crest,top-.231,0x656a6c,'solid',.092,[],{cast:false,collision:false});
 f.ctr(27.78,track+.048,31.783,2.329,.096,3.135,0x75746b,'stone',0,true,true);
 f.ctr(27.78,track+.183,31.783,2.195,.233,3.015,0x848582,'stone',0,true,true);
 f.ctr(27.78,track+.296,31.783,2.041,.028,2.876,0x44362e,'solid');
 for(let i=0;i<17;i++){
  const p=f.p(27.005+(i%3)*.756,30.613+Math.floor(i/3)*.473),h=.611+.245*Math.cos(i*.36);
  k.primitive('smooth',p,track+.301+h*.5,.768,h*.72,.805,0x445c23,'leaf',i*.81);
  k.primitive('brush',p,track+.462+h*.57,.967,h+.381,.956,0xffffff,'hedge',i*2.098);
 }
}
function east(f){
 const {k}=f;
 // Upper spectator lobby abuts the former hillside retaining wall.
 f.wall(29.19,-26.387,29.19,26.418,-.162,top,.238,0x858582,'stone');
 for(let i=-8;i<=8;i++)f.ctr(29.32,4.705,i*3.132,.203,9.47,.082,0x9fa3a3,'alum');
 f.gate(29.219,-24.84,29.219,24.84,top,track-top-.107,{pitch:1.56,split:2.624,glaze:'glaze',doors:{label:'山侧出口',t:.716,width:2.742,fixed:true}});
 f.gate(29.176,-25.27,29.176,25.27,track,9.009,{pitch:1.569,split:4.052,glaze:'glaze',sill:.197,framing:grey});
 f.wall(29.168,-25.334,29.168,25.334,21.65,23.968,.158,0x384448,'alum',false,false);
 // East overlook and its outside stair. Keep the landing behind the roof edge.
 f.deck(29.217,8.415,33.392,13.068,top,0xadb3b4,'slabs',.359);
 f.handrail(29.21,13.048,29.421,13.048,top);
 f.handrail(33.363,13.029,33.363,8.437,top);
 f.handrail(29.21,8.445,29.98,8.445,top);
 f.stairs(31.577,-10.886,31.577,8.46,2.964,grade,top,{count:58,landing:[15,29,44],stone:0xa4aaa5});
 for(const z of [-6.352,-1.67,3.284,8.328]){
  const h=top*(z+10.886)/19.346-.278;
  f.posts(31.58,z,.018,h,.205,0x969995);
 }
 for(const s of [-1,1]){
  f.handrail(26.483,24.761*s,29.186,24.761*s,top);
  f.gate(26.461,24.991*s,29.19,24.991*s,top,3.204,{pitch:1.36,glaze:'glaze'});
 }
}
function overheadWay(f){
 const {k}=f;
 k.zone='runner';
 // Continuous running surface. The side galleries lie outside the clear
 // span of the court, while the long sides overlook it from above.
 f.deck(-36.49,-24.14,-17.48,24.14,track,lane,'sport',.285,[f.rect(-32.555,-.164,-29.816,12.044),liftRect(f)],{edge:0x465052,under:0x656c70});
 f.deck(26.415,-24.14,29.125,24.14,track,lane,'sport',.321,[],{edge:0x505c5d,under:0x5b6565});
 for(const s of [-1,1]){
  f.deck(-17.495,s>0?22.161:-24.135,26.443,s>0?24.135:-22.161,track,lane,'sport',.308,[],{edge:0xd0cdbf,under:0xe4ded1});
  f.handrail(-17.496,s*22.175,26.424,s*22.175,track,{height:1.12});
  f.handrail(-19.667,s*24.116,29.102,s*24.116,track,{height:1.087});
  f.ctr(4.537,track+.004,23.851*s,46.712,.008,.064,line,'paint');
  for(const x of [-15.49,-4.22,7.78,20.81])f.ctr(x,track+.005,s*23.161,.047,.009,1.318,0xffc453,'paint');
 }
 f.rail(-36.451,-24.116,-19.666,-24.116,track);
 f.rail(-36.451,24.116,-19.666,24.116,track);
 f.handrail(26.516,-22.147,26.516,22.147,track,{color:0x475357});
 f.handrail(28.837,-24.146,28.837,24.146,track,{color:0x475357});
 f.handrail(-17.547,-22.135,-17.547,22.135,track,{color:0x4e5b60});
 for(const x of [-19.609,-17.76,26.714,28.61])f.ctr(x,track+.004,0,.064,.008,44.142,line,'paint');
 for(let i=-7;i<=7;i++){
  const z=i*3.016;
  f.ctr(27.692,18.863,z,3.214,.264,.162,0x303a40,'alum');
  f.ctr(27.692,18.705,z,.154,.043,.067,0xeae6d7,'lamp');
  if(i%3===0)k.light(f.p(27.692,z),18.532,12.67,8.6,0xf6e7d3);
 }
 // Angled full-height glazing separates the hanging gym from the match.
 for(let i=0;i<28;i++){
  const z=-21.904+i*1.564,Z=z+1.564;
  const points=[f.pt(-17.51,track,z),f.pt(-17.51,track,Z),f.pt(-17.97,18.103,Z),f.pt(-17.97,18.103,z)];
  k.face(points,0x89a19f,'glaze');
  f.beam(-17.478,track,z,-17.955,18.116,z,.048,0x354044,'alum');
 }
 f.ctr(-17.486,track+.087,-.01,.186,.203,43.902,0x4a5254,'alum');
 f.ctr(-17.934,18.105,-.01,.209,.239,43.902,0x354041,'alum');
 // Guards at the outdoor stair opening and the narrow upper landing.
 f.handrail(-32.586,-.158,-32.586,12.077,track);
 f.handrail(-29.787,-.158,-29.787,12.077,track);
 f.handrail(-32.592,12.073,-29.764,12.073,track);
 f.spawn('润杨体育馆 · 空中跑道',27.649,18.026,track,23.73,3.116,12.92);
}
export function upper(f){
 f.k.zone='sideway';side(f,-1);side(f,1);east(f);southWalk(f);overheadWay(f);
}
