import {clippedRow} from '../src/pruned.js';
import {stopLeaves} from '../src/floraStop.js';
import {PI,TAU,at,distance,yaw,edgeLoop,p3,arc} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {parking} from '../lakeside/parking.js';
import {tuft} from '../lakeside/planting.js';
import {mark,yellow,road,paving,edge,tree,bed,lamp,ballplant,vending,stalls,drain,stripe,pave,blendPaving,arrow} from './street.js';
import {car} from './fleet.js';
import {windowBay} from './exterior.js';
import {sheet} from './finishes.js';
import {route} from './body.js';

const stone=0x949a97,white=0xe5e6e3;
function round(q,x,z,X,Z,r){
 const corners=[
  ...arc([x+r,z+r],r,180,270,7),...arc([X-r,z+r],r,270,360,7),
  ...arc([X-r,Z-r],r,0,90,7),...arc([x+r,Z-r],r,90,180,7)
 ];
 return q.q(corners);
}
function island(q,x,z,X,Z,r,b){
 const {k}=q;
 k.zone='grove';
 const p=round(q,x,z,X,Z,r);
 k.slab(p,b+.124,.249,0xa8bd7c,'lawn',[],{cast:false,uv:.399,edge:stone});
 const broad=round(q,x-.198,z-.198,X+.198,Z+.198,r+.198);
 edgeLoop(p,(a,c)=>k.wall(a,c,b-.027,.187,.121,0x989e94,'render'));
 edgeLoop(broad,(a,c)=>k.wall(a,c,b+.002,.009,.121,mark,'roadmark'));
}
function board(q,x,z,b,r=0){
 const {k}=q,f=frame(k,q.p(x,z),q.a+r);
 k.zone='lanterns';
 for(let s of [-1,1])f.posts(s*.592,0,b,b+2.46,.039,0x889395);
 f.ctr(0,b+1.832,0,1.153,1.604,.063,0x455b5e,'trim',0,true,true);
 f.ctr(0,b+1.404,.043,1.126,.698,.023,0x69a69c,'trim');
 f.sign(-.45,.048,.45,.048,b+2.263,.517,'P','#f3f4ef');
 f.sign(-.532,.062,.532,.062,b+1.818,.129,'慧 园 停 车 区');
 for(let i=0;i<7;i++)f.ctr(-.05,b+1.641-.079*i,.061,.689+.17*(i%2),.021,.013,0xd0ddd1,'trim');
}
// Steel back and painted edge of the yard sign seen edge-on in view 482.
function placard(q,b){
 const f=frame(q.k,q.p(42.421,12.734),q.a+PI*.409);
 q.k.zone='lanterns'
 f.posts(0,0,b,b+2.197,.034,0xa9aaa5,true);
 for(let h of [.926,1.912])f.ctr(0,b+h,-.048,.344,.042,.094,0x8a8983,'trim')
 f.ctr(0,b+1.512,-.099,.694,1.436,.043,0xf1ede6,'trim');
 f.ctr(0,b+1.512,-.124,.68,1.407,.013,0xb72329,'trim');
 for(let k of [-1,1])f.ctr(.335*k,b+1.512,-.096,.029,1.416,.08,0xb23132,'trim')
 f.ctr(0,b+1.512,-.134,.483,.11,.009,0xf8eee5,'trim');
}
function crossing(q,b){
 const {k,w,d}=q;
 const E=q.p(3.427,-16.675),F=q.p(21.761,11.236),G=q.p(-22.726,11.806),H=q.p(-23.066,-20.539);
 k.zone='aprons';
 const center=[E,F,G,H,q.p(-13.976,-21.468),q.p(-1.688,-21.271)];
 k.slab(center,b,.848,0x7d8387,'tar',[],{cast:false,uv:.316,edge:stone});
 const c=frame(k,E,yaw(E,F));
 const unit=frame(k,F,yaw(F,G)),n=frame(k,G,yaw(G,H));
 stalls(n,3.211,1.324,6.11,9,2.564,b,6811,{skip:[2,4,5,8]});
 stalls(unit,5.832,1.377,6.121,5,2.517,b,6812,{skip:[3]});
 stalls(unit,26.511,.939,5.763,3,2.563,b,6813,{skip:[0,1]});
 for(let x of [6.917,20.775,29.375])car(c,x,2.311,PI*.5,b,276+x);
 car(unit,23.28,2.233,-PI/2,b,321);
 parking(n,15.126,2.738,0,76,5,b+.014);
 vending(unit,35.437,.651,b);
 for(let x of [4.829,25.42]){
  bed(c,x-1.569,x+1.563,.773,b,1.019,{h:.544});
  lamp(c,x-1.142,.964,b+.077);
 }
 const u=unit.p(3.419,2.29);
 island(q,-11.811,-10.411,1.212,1.398,2.712,b);
 tree(q,-6.986,-4.831,b+.141,9.18,1,1.17,true);
 tree(q,-2.592,-.727,b+.137,6.321,0,.899);
 bed(q,-10.375,-4.93,-.269,b+.111,1.327,{h:.462});
 for(let x of [-9.87,-7.14,-4.625])ballplant(q,x,-.214,b+.131,.551);
 lamp(q,-10.497,-1.372,b+.133);
 lamp(q,.415,-6.336,b+.132);
 board(q,-4.77,-9.751,b+.141,PI);
 parking(q,-5.456,-8.634,PI,77,11,b+.143);
 // Join the courtyard to the drive. It falls gently eastwards.
 blendPaving(q,-20.511,-21.453,-10.864,-32.951,b,b-.692,'tar',0x7d8387,false);
 k.zone='aprons';
 k.slab(q.q([[-23.23,-21.71],[-23.23,-20.422],[-18.462,-20.53],[-17.81,-21.755]]),b-.002,.36,road,'tar',[],{cast:false,uv:.28});
 stripe(q,-13.908,6.838,-13.999,-20.54,b,.092,mark,3.406);
 stripe(q,-16.526,-17.39,-16.526,3.415,b,.094,mark,3.813);
 arrow(q,-14.485,4.27,b,1,.919);
 for(let x of [-14.294,3.39])drain(q,x,-4.334,b,.294);
 tree(q,-4.96,-17.313,b+.113,6.19,2,.931,true);
 island(q,-8.972,-20.297,-.497,-15.492,1.842,b);
 // The incoming driveway bends around the grass triangle in front of No.7.
 const apron=[[-12.961,-23.967],[-10.91,-25.407],[-6.591,-21.206],[-7.311,-17.983],[-9.237,-17.915],[-11.678,-19.652],[-12.744,-21.238],[-13.119,-22.359]];
 const grade=(x,z)=>b+.092+Math.min(0,(z+21.453)*.06)
 const border=apron.map(([x,z])=>q.p(x,z))
 k.slab(border,(x,z)=>grade(...q.uv([x,z])),.179,0x82a445,'lawn',[],{cast:false,uv:.543,edge:stone})
 for(let i=0;i<apron.length;i++){
  const [x,z]=apron[i],[u,v]=apron[(i+1)%apron.length]
  q.beam(x,grade(x,z),z,u,grade(u,v),v,.051,0xc3c9be,'render')
 }
 board(q,-11.241,-20.255,grade(-11.241,-20.255),2.692)
 lamp(q,-11.827,-22.215,grade(-11.827,-22.215),.876)
 tree(q,-12.517,-23.215,grade(-12.517,-23.215),7.769,4,.902,true)
 lamp(q,-7.862,-17.265,b+.121);
 for(let t of [0,.9])tree(q,4.333+8.44*t,-22.36-t*1.463,b-.744,9.42,4,1.079,true);
 k.spawn('慧园 · 收发室门前',c.p(17.258,5.935),b,c.p(16.466,-2.391),b+1.795);
 route(c,'收发室 · 从院落进入',[16.684,6.061,b],[[16.684,.053],[16.684,-1.28],[16.684,-3.18]],q.b);
 route(q,'慧园7栋 · 沿院路进入',[-15.232,-31.89,b-.67],[[-14.92,-22.264],[-14.217,-9.933],[-14.025,3.244],[-10.77,4.075],[-1.48,4.03]],b);
}
function palms(q,b){
 const {k}=q;
 const n=frame(k,q.p(-32.81,.122),q.a-PI/2);
 pave(n,-21.498,-.095,21.39,13.332,b,'tar',0x818788);
 pave(n,-20.642,.007,20.891,5.943,b+.012,'slabs',0x8e9b90,{u:.765});
 stripe(n,-18.96,6.141,20.018,6.141,b+.009,.111,yellow,3.34);
 for(let i=0;i<5;i++){
  const x=-18.483+i*7.815;
  stalls(n,x+.656,.681,5.596,2,2.816,b+.017,1346+i,{skip:i===1||i===2?[0]:[]});
  tree(n,x,4.904,b+.082,10.673+k.rand()*1.692,4,1.061);
  bed(n,x-.499,x+.502,4.889,b+.024,1.159,{h:.194});
  if(i%2===0)lamp(n,x-.122,3.635,b+.029);
 }
 parking(n,-9.45,1.432,0,78,4,b+.043);
 const a=frame(k,n.p(-20.988,.011),n.a-PI/2);
 // The end wall can be read while coming south down the central alley.
 a.ctr(-3.38,b+8.503,.184,1.117,1.763,.085,0x52575d,'trim');
 a.sign(-3.873,.23,-2.886,.23,b+8.799,.803,'7','#d6ddda');
 a.sign(-3.811,.23,-2.977,.23,b+8.16,.284,'慧园','#dce3de');
 const edge=frame(k,n.p(-21.714,5.128),n.a);
 island(edge,-10.181,-4.948,-.193,3.982,2.171,b);
 for(let i of [0,1])tree(edge,-7.672+i*4.237,-.741,b+.118,10.563+k.rand()*.76,4,1.131);
 for(let t of [-8.841,-5.776,-2.117])tree(edge,t,1.726,b+.131,5.296+1.377*k.rand(),2,.839);
 lamp(edge,-1.041,1.203,b+.131);
 board(edge,-8.342,1.676,b+.151);
 route(n,'慧园7栋北 · 棕榈车道',[-19.821,8.087,b],[[19.621,8.091]],b);
 n.spawn('慧园 · 棕榈车道',-18.581,8.23,b,3.061,6.903,b+4.142);
}
function southParking(q,y){
 const {k}=q;
 const start=52.858,end=62.348;
 const slope=-.0683;
 const grade=x=>y+(x-start)*slope;
 const Y=(x,z)=>grade(q.uv([x,z])[0]);
 k.zone='aprons';
 q.deck(start,-6.877,end,12.581,Y,0xa6a9a8,'slabs',1.923,[],{cast:false,uv:.432,edge:0x999c98});
 const front=(x,z,X,Z,dy,color=mark,m='roadmark')=>q.deck(x,z,X,Z,(a,v)=>Y(a,v)+dy,color,m,0,[],{cast:false,uv:.403,collision:false});
 front(57.414,-6.841,end-.019,11.24,.012,0xd0cac1,'pavers');
 for(let i=0;i<7;i++){
  const v=-6.217+2.506*i;
  front(57.352,v-.047,62.157,v+.047,.024);
  front(57.341,v-(i?.326:.041),57.436,v+.367,.025);
  if(i!==6&&i!==2){
   const a=59.809,j=136+i;
   car(q,a,v+1.252,PI*.5+.017*Math.sin(i),grade(a)+.028,j,{dx:slope});
  }
 }
 q.ctr(61.996,grade(61.996)+.182,1.951,.522,.356,16.842,0xb3b3ae,'render',0,false,true);
 const lane=frame(k,q.p(61.714,11.18),q.a+PI*.5);
 bed(lane,-.047,1.846,-.184,grade(61.714)+.074,1.412,{h:.631,c:0x6b9c3c});
 const island=frame(k,q.p(59.928,10.819),q.a);
 bed(island,-1.624,1.748,.317,grade(59.928)+.061,1.452,{h:.621,buds:false});
 for(let s of [-1,1])ballplant(island,.973*s,.328,grade(59.928+.973*s)+.021,.518,0x668535);
 tree(q,59.811,11.067,grade(59.811)+.104,7.152,0,.918);
 lamp(q,58.117,11.684,grade(58.117)+.045);
 board(q,58.451,11.273,grade(58.451)+.054,-.096);
 for(let v of [-5.622,1.197,8.374])tree(q,61.949,v,grade(61.949)+.192,7.923,1,1.158,true);
 // Edge fence over the difference in grade to Mingde Road.
 k.zone='pickets';
 const h=x=>x<=start?y:grade(x);
 for(const [x,X]of [[33.543,start],[start,end]]){
  const a=h(x),b=h(X),v=-6.686;
  q.rail(x,v,X,v,a,.981,{dy:b-a,color:0xd9deda});
  k.panel(q.p(x,v),q.p(X,v),a-2.126,b-2.126,a,b,0xb5b8b1,'render');
  k.panel(q.p(X,v),q.p(x,v),b-2.126,a-2.126,b,a,0xb5b8b1,'render');
  for(let t of [.132,.369,.558,.713])q.beam(x,a+t,v,X,b+t,v,.015,0xc1cbc8);
 }
 q.rail(end,-6.7,end,8.439,grade(end),1.039,{color:0xd9deda});
 for(let x of [41.2,48.379,52.879,59.94]){
  const a=h(x);
  q.ctr(x,a-.871,-6.837,.341,2.041,.288,0xaeafac,'render');
 }
 k.zone='aprons';
 // A clear driveway between the bus and last row of cars.
 const v=12.58,d=13.89;
 const xr=[52.848,54.118,55.719,57.329,58.545,60.981,62.333];
 const rz=[-.547,-.603,-.665,-.731,-.84,-.934,-.973];
 for(let i=0;i<xr.length-1;i++){
  const x=xr[i],X=xr[i+1];
  const top=(a,c)=>{
   const [u,t]=q.uv([a,c]),f=(u-x)/(X-x),end=rz[i]*(1-f)+rz[i+1]*f;
   return grade(u)+(t-v)/(d-v)*(end-grade(u));
  };
  q.deck(x,v,X,d,top,0xbabcba,'slabs',.133,[],{cast:false,uv:.412,edge:0x969993});
  const p=q.pt(x,top(...q.p(x,v+.563))+.009,v+.563),P=q.pt(X,top(...q.p(X,v+.563))+.009,v+.563);
  k.rod(p,P,.03,0x737974,'pole');
 }
 route(q,'慧园1栋 · 校巴车位到公路',[48.328,5.572,y],[[55.488,5.561],[55.546,13.373],[55.53,15.493]],-.594);
}
function annex(q,b){
 const {k,w,d}=q;
 const y=b-.045;
 southParking(q,y);
 k.zone='aprons';
 pave(q,29.722,-6.879,52.866,12.582,y,'slabs',0x989fa0,{u:.432,t:.871,hit:true});
 pave(q,39.619,-6.859,52.841,4.421,y+.014,'pavers',0xcbc4bc);
 const o=frame(k,q.p(32.585,11.313),q.a);
 k.zone='main';
 o.block(0,-17.741,6.544,0,y,y+3.915,white,'render',true,true);
 o.ctr(3.273,y+3.947,-8.861,6.689,.195,18.076,0xdfdfd9,'roof',0,true,true);
 o.ctr(3.317,y+4.081,-.019,6.764,.278,.188,white,'render');
 sheet(o,3.3,y+1.976,.017,6.528,3.828,'cleanTile',0x8dbbb2);
 o.sign(.251,.026,6.243,.026,y+3.12,.758,'FUTURE','#f7faf4');
 o.sign(.441,.028,6.118,.028,y+.754,.249,'材料科学与工程系','#274648');
 for(let i=0;i<22;i++){
  const a=i*6.329/22,A=(i+1)*6.329/22;
  o.beam(.102+a,y+1.846+Math.cos(a*2)*.292,.038,.102+A,y+1.846+Math.cos(A*2)*.292,.038,.023,0xc5e4d9,'pole');
 }
 const v=frame(k,q.p(39.131,2.864),q.a+PI*.5);
 v.ctr(0,y+3.002,.718,17.939,.154,1.678,0xe1e4e3,'render',0,true,true);
 v.ctr(0,y+4.159,.114,17.856,1.871,.361,white,'render',0,true);
 for(let i of [-7.494,-4.289,4.289,7.494])sheet(v,i,y+4.247,.306,3.054,1.234,'baffle',0xc0c7c6);
 for(let x of [-6.077,-2.154,1.347,5.696])windowBay(v,x,.168,y+1.658,1.641,1.352,2,{bar:true});
 v.ctr(7.543,y+1.219,.031,1.112,2.438,.081,0xa1aaa9,'trim');
 v.ctr(7.826,y+1.141,.098,.028,.273,.051,0x697570,'trim');
 // A 12.45 m bay is reserved for the shared campus shuttle model.
 for(let z of [6.894,10.601])stripe(q,39.259,z,52.599,z,y,.093,mark);
 stalls(q,41.413,-6.291,-1.331,4,2.53,y+.015,8744);
 for(let i of [-1,1])tree(q,38.528+i*3.971,11.627,y+.011,7.613,1,1.174);
 bed(q,41.613,42.867,11.736,y+.019,1.167,{h:0});
 bed(q,42.874,50.069,11.736,y+.019,1.167,{h:.379,c:0xb3c757});
 // Behind the red stop tag, the hedge turns upwards under the trunk.
 // The return is confined to the soil strip, clear of the bus bay.
 clippedRow(k,(u,d,h)=>q.pt(41.657+u,y+.122+h,11.74+d),1.222,1.08,u=>2.354-.358*u+.078*Math.sin(8*u),27321,0x62882f);
 stopLeaves(q,y+.061);
 lamp(q,50.371,11.571,y+.013);placard(q,y);
 for(let x of [40.347,51.739])tree(q,x,-6.64,y+.072,6.339,2,.926);
 route(q,'慧园1栋 · 校巴周边',[40.608,6.911,y],[[51.021,6.911],[51.071,10.654],[40.608,10.571],[40.608,6.911]],y);
 // A narrow north side passage remains accessible from the main gable.
 route(q,'慧园1栋 · 南口通道',[28.573,.03,q.b],[[32.139,0],[32.145,13.094],[33.427,14.885]],b);
}
export function courtyard(k,By){
 const f=By.H7,b=f.street+.018;
 crossing(f,b);palms(f,b-.011);annex(By.H1,b-.02);
}
