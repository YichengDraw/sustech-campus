import {local,chair,stool,sofa,lounge,garden,desk,journal,tea} from './tySeats.js';
import {bay} from './tyShelf.js';
import {mix} from '../center/kit.js';
const pi=Math.PI,white=0xf2eee7,brown=0x915839,wheat=0xd1a274,ink=0x2d3637;
export function shelf(t,x,z,y,a,n=3,rows=5,W=1.027,{both=false,front=.182,art=false,lit=false,color=0x77513c}={}){
 const {k,f,seed:r}=t;
 for(let i=0;i<n;i++){
  const g=local(f,x,z,a),u=W*(i+.5-n*.5);
  const H=bay(local(g,u,both?.168:0),r,y,W,rows,front,{color,side:i===n-1,art,lit});
  if(both)bay(local(g,u,-.168,pi),r,y,W,rows,front,{color,side:i===0,art,back:false,lit});
  if(i===0){
   g.ctr(0,y+H+.007,0,n*W+.041,.042,both?.756:.425,color,'tyWood',0,true);
   k.shadow(g.origin,y,n*W+1.379,both?1.441:.868,g.a);
  }
 }
}
export function counter(t,x,z,y,width,coffee=false){
 const {f,k,lamp}=t;
 const a=width*.5;
 f.ctr(x,y+.506,z,width,1.012,.777,coffee?0x604036:0x95634a,'tyWood',0,true,true);
 f.ctr(x,y+1.027,z,width+.088,.061,.971,0xe5d6be,'tyMatte');
 f.ctr(x,y+.138,z,width,.046,.793,0xffdb9b,'tyLamp');
 const n=Math.round(width/.079);
 for(let i=0;i<n;i++)f.ctr(x+width*((i+.5)/n-.5),y+.601,z+.409,width/n*.554,.795,.081,0xbc8963,'tyWood');
 for(let i=0;i<3;i++)lamp(x+width*((i+.5)/3-.5),y+.191,z+.588,.211);
 for(let i=0;i<2;i++){
  const u=x+.234*width-i*.966;
  f.ctr(u,y+1.069,z,.371,.032,.237,ink,'tyMetal');
  f.ctr(u,y+1.181,z,.059,.219,.064,ink,'tyMetal');
  f.ctr(u,y+1.354,z,.414,.294,.036,ink,'tyMetal');
  f.ctr(u,y+1.353,z-.02,.389,.272,.011,0x84aab8,'tyScreen');
 }
 if(coffee){
  const u=x-a+.792;
  f.ctr(u,y+1.255,z-.086,1.132,.358,.514,0x373c3c,'tyMetal');
  f.ctr(u,y+1.476,z,1.145,.162,.649,0xd6d6cc,'tyMetal');
  f.ctr(u,y+1.094,z,.977,.039,.649,0xc2c6c1,'tyMetal');
  for(let i=0;i<4;i++){
   const X=u-.35+.221*i;
   k.cyl(f.p(X,z),y+1.673,.089,.252,0xf0ede9,'tyMatte');
   k.cyl(f.p(X,z+.192),y+1.345,.045,.094,0xc3c6c4,'tyMetal');
   f.beam(X,y+1.329,z+.217,X+.017,y+1.31,z+.316,.017,ink,'tyMetal');
   tea(f,X,y+1.12,z+.247,false);
  }
  for(let n=0;n<3;n++)tea(f,x-.046+n*.177,y+1.062,z+.209,false);
 }
}
export function windowsill(t,x,X,y,z,step=.994){
 const {f,k}=t;
 const n=Math.max(1,Math.round((X-x)/step));
 f.ctr((x+X)/2,y+1.009,z,X-x,.068,.512,0xb48254,'tyWood',0,true,true);
 const count=Math.ceil((X-x)/2.391);
 for(let j=0;j<=count;j++){
  const u=mix(x+.157,X-.157,j/count);
  f.ctr(u,y+.512,z,.047,.997,.316,ink,'tyMetal');
  f.ctr(u,y+.988,z,.139,.073,.484,ink,'tyMetal');
 }
 for(let j=0;j<n;j++){
  const u=mix(x,X,(j+.5)/n);
  stool(f,u,z-.566,y,pi+.07*Math.sin(j));
  if(j%5===2)tea(f,u-.219,y+1.046,z-.095,false);
  if(j%7===4)journal(f,u,y+1.046,z);
 }
 k.shadow(f.p((x+X)/2,z),y,X-x+.677,1.457,f.a);
}
function frontHall(t){
 const {f,k,level,zone,lamp,route}=t,[,,y]=level;
 zone('书墙阅览桌',88);
 for(const [i,x] of [-15.428,-12.444,-9.461,-6.499].entries()){
  for(const [j,z] of [-4.707,-1.274,2.096].entries()){
   if(x>-7&&j<2)continue;
   const turn=(i===2&&j===2)||(i===0&&j===0);
   desk(t,x,z,y,{width:1.579,turn,prop:[3,0,2,4,1,5,0][(i*4+j)%7]});
  }
 }
 for(const [i,x] of [-.04,2.684,5.436].entries()){
  desk(t,x,-1.69,y,{width:1.642,faces:1,prop:[2,5,1][i],turn:i===2});
  desk(t,x,2.208,y,{width:1.624,prop:[1,0,2][i]});
 }
 // The feature wall is more than eight metres high. Keep a generous clear
 // foreground for the head-on reading view and the arc down its full length.
 f.ctr(-12.46,y+.003,-13.248,3.728,.006,2.382,0xe3c897,'tyCloth',.763);
 for(const [x,z,h]of [[-18.39,-4.832,2.26],[-17.736,-4.612,1.079],[-4.984,-.993,1.938],[-5.528,-1.728,.861],[-5.677,-.551,1.366],[-4.845,.043,1.21],[-5.621,.173,.789],[-.898,-1.444,1.763],[7.156,-1.192,2.02],[6.982,-.47,.863],[7.299,3.216,1.459],[6.933,3.571,.844]])garden(t,x,z,y,h);
 // Seating on the west side is tucked beneath the upper gallery.
 for(const x of [-20.997])shelf(t,x,-4.855,y,pi/2,18,5,1.011,{front:.622,lit:true});
 for(const x of [-13.718,-8.541])shelf(t,x,-20.895,y,0,4,4,1.057,{both:true,front:.288,color:0x86644b});
 sofa(f,-19.135,-3.312,y,-pi/2,2.043,0x83847f);
 sofa(f,-19.135,.235,y,-pi/2,2.031,0x466b61);
 sofa(f,-19.135,3.783,y,-pi/2,2.024,0x968373);
 for(const z of [-2.009,1.573,5.253])garden(t,-19.162,z,y,1.421);
 lounge(t,-18.714,8.424,y,pi);
 for(const [x,X]of [[-15.685,-5.314],[-.501,6.121],[29.275,34.77]])windowsill(t,x,X,y,10.449);
 lounge(t,3.261,-6.137,y);
 shelf(t,.237,-8.316,y,0,2,4,1.081,{lit:true,front:.81});
 shelf(t,5.872,-8.316,y,0,2,4,1.081,{lit:true,front:.841});
 garden(t,-.571,-7.331,y,1.392);
 garden(t,6.73,-7.312,y,1.819);
 f.ctr(3.201,y+1.593,-8.502,3.067,.761,.048,0x425e60,'tyMatte');
 f.sign(1.901,-8.464,4.489,-8.464,y+1.675,.268,'艺术与设计','#f2dac1');
 f.sign(2.061,-8.456,4.341,-8.456,y+1.429,.123,'ART AND DESIGN','#ead6b9');
 route('南窗横廊',17.881,6.426,y,[[-14.07,6.438],[-15.161,8.532]]);
 route('西侧图书区' ,-18.435,4.888,y,[[-17.566,-2.998],[-16.937,-6.219],[-15.761,-9.117],[-11.978,-13.497]]);
 route('书墙到窗边',-8.067,-16.724,y,[[-8.098,-6.448],[-8.055,6.351],[-9.551,8.827]]);
 route('书墙到内梯',-5.014,-12.37,y,[[-5.684,-3.534],[-7.996,-3.491],[-8.01,.561],[-6.044,.856],[-3.024,2.105]]);
 route('大厅进后廊',9.793,6.211,y,[[9.804,-11.992],[8.293,-14.65]]);
 route('光窗到街梯',2.623,.139,y,[[1.301,.116],[1.302,4.659],[21.078,4.907],[23.218,8.488]]);
}
function eastern(t){
 const {level,f,k,zone,lamp,route}=t,[,,y]=level;
 zone('服务与咖啡区',97);
 const z=-5.659;
 counter(t,15.342,z,y,6.676,true);
 k.action(f.p(17.707,z+.497),y+1.069,'看咖啡区提示',()=>'请在这里享用饮品。阅读结束后，把书放在回收台。');
 for(const x of [12.6,15.351,18.124]){
  f.beam(x,y+2.194,z,x,y+3.803,z,.008,ink,'tyMetal');
  k.cyl(f.p(x,z),y+2.192,.217,.185,0xbe9264,'tyMetal');
  k.cyl(f.p(x,z),y+2.091,.193,.028,0xffe2b5,'tyLamp');
  lamp(x,y+2.021,z+.163,.701);
 }
 f.ctr(15.393,y+1.867,-9.111,7.385,3.722,.163,0x996040,'tyWood',0,true,true);
 shelf(t,13.014,-8.756,y,0,2,5,1.047,{front:.518,lit:true});
 shelf(t,17.604,-8.756,y,0,2,5,1.047,{front:.411,lit:true});
 f.sign(13.147,-9.017,17.698,-9.017,y+2.631,.367,'咖啡与阅读','#f9efdc');
 for(const x of [12.217,18.66])garden(t,x,-4.133,y,1.721);
 for(const x of [23.743,26.593,29.46,32.281]){
  for(const z of [-8.668,-4.267]){
   desk(t,x,z,y,{width:1.59,prop:Math.floor(x+z+16)%6});
  }
 }
 garden(t,34.387,-2.817,y,1.627);
 for(const z of [2.363,6.179])lounge(t,32.731,z,y,-pi/2);
 for(const z of [.738,4.711,8.107])garden(t,34.511,z,y,1.491);
 shelf(t,35.294,3.443,y,-pi/2,9,6,1.016,{front:.578,lit:true});
 route('书吧咖啡区',20.602,7.959,y,[[20.597,-3.596],[15.628,-3.744]]);
 route('东侧临窗座',28.949,8.972,y,[[28.872,1.161],[29.024,-1.758],[33.817,-1.933]]);
 route('咖啡到安静区',20.557,-3.51,y,[[20.53,-1.106],[9.88,-1.093],[9.854,-4.833],[4.921,-4.852]]);
}
export function paperRooms(t){frontHall(t);eastern(t);}
