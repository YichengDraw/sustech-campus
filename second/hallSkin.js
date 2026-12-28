import {P,pad,deck as d,upper as u,mezz as m,top as h,hallEast as E,linen,straw,ledge,soffit,slate,brick,ink,al,ochre} from './frame.js';
import {courtGallery} from './court.js';
import {louverFace,plantRoom} from './common.js';
const t=u-.28,b=h-.26,H=h+.619;
const iron=0x343c40, screen=0x5d4944, mahogany=0x642f35;
export function hallSkin(k){
 const {zone2,axis,box,wall,rect,poly,windows,sill,shade,logo,block,beam,rail,face,pillar}=k;
 // A corner curtain wall wraps from the southwest stair to the edge of the auditorium porch.
 const south=axis(0,41.835,E(42),41.835),west=axis(.29,0,.29,42);
 function lower(a,u0,u1,p=1.477){
  windows(a,u0,u1,d+.031,t-.046,0,p,.061,'glass',iron,[d+1.061,d+3.126],true,0x64878b,{face:1,lip:.191,efficiency:.69,outer:a===west?11:a===south?8:9});
  sill(a,u0,u1,t-.284,t+.019,0,0x385054,.048,'opaque',false);
  const n=Math.max(2,Math.round((u1-u0)/p));
  for(let i=0;i<n;i++)if(i%3===0){
   const m=(u1-u0)/n,o=u0+m*i;
   a.box('rail',o+m*.5,d+3.538,.077,m-.102,.021,.029,iron);
   a.box('rail',o+.146,d+3.169,-.084,.147,.032,.049,al)
  }
 }
 lower(south,.316,35.921);
 lower(west,29.937,41.835,1.32);
 lower(axis(35.919,41.856,35.919,38.908),.018,2.964,1.37);
 // One open return overlooking the west end of the campus.
 rail(.338,27.54,.338,29.90,d,d,1.064,0x444447);
 wall(.227,27.526,.227,29.914,d,d+.13,linen,.225);
 wall(.227,27.526,.227,29.914,d+3.029,t,linen,.225);
 wall(.243,29.927,.558,29.927,d,t,linen,.223);
 // Skirting, flashing and horizontal slots visible from the bike rack.
 sill(west,14.211,41.887,-.037,d-.028,.073,0xc5bfb2,.149,'stone');
 sill(south,.311,35.949,.028,d-.046,.023,0xc5beb3,.166,'stone');
 for(let [a,x,X]of [[west,14.223,41.881],[south,.311,35.949]]){
  a.box('edge',(x+X)/2,d-.027,.056,X-x,.095,.262,0xa8a190);
  for(let i=x+2.419;i<X;i+=2.421)a.box('edge',i,d*.5,.155,.008,d-.068,.014,0x99968e)
 }
 for(const [z,Z]of [[14.875,18.619],[20.154,24.202],[25.221,26.909]]){
  sill(west,z,Z,d+2.156,d+2.777,.047,ink,.254,'dark',false);
  shade(west,z,Z,d+2.14,d+2.778,.218,.211,false,0x817d70,.13,.093);
  for(let x=z;x<Z;x+=1.129)west.box('edge',x,d+2.469,.207,.035,.627,.158,0x787672)
 }
 for(let z of [15.288,24.52]){
  sill(west,z,z+.744,t-.492,t-.208,.121,0x182929,.122,'dark',false);
  shade(west,z,z+.744,t-.492,t-.208,.207,.059,false,slate,.05,.022)
 }
 // Inverted beams and the dark green pin letters over the two entrances.
 const east=axis(E(42),42,E(0),0),north=axis(E(0),0,0,0);
 // Width is measured along the angled fascia.
 sill(east,0,12.265,t-1.501,H,-.108,linen,.352,'lime');
 sill(east,12.265,30.54,t-.483,u+.095,-.097,linen,.298,'lime');
 sill(east,30.54,east.L,t-.753,H,-.112,linen,.361,'lime');
 sill(west,0,42,t-.862,u+.135,.068,linen,.39,'lime');
 sill(north,0,north.L,t-.54,u+.096,-.132,linen,.35,'lime');
 sill(south,.031,south.L,t-.319,u+.225,-.029,linen,.346,'lime');
 for(let a of [east,west,north,south])a.box('edge',a.L*.5,t-.053,.134,a.L,.035,.059,0xbfbcae);
 // On the edge at the south and east the concrete returns appear continuously white.
 // The tall west return drops to the wood deck behind the east sign.
 // Its southern end carries the dark base panel visible from 202204/117.
 wall(35.937,38.919,35.937,41.909,pad,t,0xe0dfd6,.221);
 wall(35.937,29.931,35.937,38.912,pad,d-.023,0xbdbfb7,.227,'stone');
 const pier=axis(36.069,41.919,36.069,40.405);
 pier.box('dark',.708,2.256,.035,1.434,4.423,.089,0x2c3939);
 pier.box('edge',.726,3.667,.095,1.316,.137,.047,0x9fa6a4);
 k.print(pier,.714,2.934,.096,1.146,.455,'二教','LECTURE HALL 2');
 for(let j=0;j<4;j++)pier.box('edge',.716,2.507-j*.066,.091,.647-j*.047,.016,.018,0xadb5ad);
 const poster=axis(36.073,32.027,36.073,30.15);
 poster.box('edge',.918,2.288,.071,1.73,1.161,.08,0x424f50);
 poster.box('paint',.918,2.287,.116,1.633,1.064,.026,0x992120);
 for(let j=0;j<12;j++)poster.box('edge',.872+Math.sin(j)*.036,2.661-j*.06,.132,1.072+Math.cos(j*1.97)*.217,.014,.006,0xe6bc92);
 logo(east,6.08,t-.703,.089,10.962,1.025,'第二教学楼','LECTURE HALL 2');
 logo(west,7.722,t-.364,.274,8.732,.686,'第二教学楼','LECTURE HALL 2');
 for(let [a,i,r]of [[east,0,12.19],[east,30.544,east.L]]){
  for(let y of [u+.036,u+2.508,u+4.976])a.box('edge',(i+r)*.5,y,.075,r-i,.009,.004,ledge);
  for(let j=i+2.974;j<r;j+=2.974)a.box('edge',j,(u+H)*.5,.077,.008,H-u,.005,ledge)
 }
 box('lime',.642,(t+pad)*.5,11.934,.608,t-pad,.804,linen,0,true);
 box('lime',.644,(t+pad)*.5,3.147,.606,t-pad,.808,linen,0,true);
 box('lime',36.327,(d+t)*.5,3.228,.679,t-d,.684,linen,0,true);
 for(let z of [3.279,11.579])pillar(E(z)-2.506,z,d,t,.346);
 for(let z of [15.074,20.958,26.581]){
  const f=pad+d*(29.94-z)/18.01;
  box('lime',E(z)-3.02,(f+t)*.5,z,.426,t-f,.55,straw,east.a, false)
 }
 // A deep grid of vertical and horizontal fins protects the clerestory windows.
 const glassWall=(a,L,R,shift=0,win='glass')=>{
  sill(a,L,R,u,u+.647,shift,straw,.18,'lime');
  windows(a,L,R,u+.624,b-.381,shift,1.478,.067,win,0x394443,[u+2.326,u+3.511,b-1.277],true,0x62797a);
  sill(a,L,R,b-.39,b+.069,shift,straw,.24,'lime');
 };
 // Stepped utility courts open to the sky along the northern roof edge.
 const inner=axis(0,2.905,E(2.905),2.905);
 for(let [x,X,utility]of [[.19,3.071,1],[3.071,11.939,0],[11.939,17.959,1],[17.959,23.888,0],[23.888,29.962,1],[29.962,35.92,0],[35.92,41.931,1],[41.931,E(2.905),0]]){
  if(utility){
   sill(inner,x,X,u,b,0,linen,.183,'lime');
   wall(X,.519,X,2.912,u,b,straw,.175);
   if(x>.45)wall(x,.519,x,2.912,u,b,straw,.165)
  }else glassWall(inner,x,X)
 }
 wall(.315,2.944,2.899,2.944,u,b,linen);
 wall(0,11.923,2.995,11.923,u,b,linen);
 louverFace(k,north,.013,north.L-.014,u+.139,H-.135,.031,true,mahogany,.235,.145,.452);
 louverFace(k,west,.015,11.941,u+.139,H-.143,.131,true,mahogany,.228,.145,.443);
 louverFace(k,south,.023,south.L-.04,u+.236,H-.141,.096,false,screen,.421,.195,.462);
 louverFace(k,east,12.259,30.547,u+.134,H-.164,-.033,false,screen,.406,.18,.467);
 sill(north,0,north.L,u,u+.192,-.17,0x443e3a,.326,'metal',true);
 sill(west,.04,11.934,u,u+.166,-.154,0x443e3a,.32,'metal',true);
 // Guard glazing behind the solar fins. Keep the high side galleries open.
 windows(south,.331,south.L-.055,u+.171,b-.184,-.388,1.523,.064,'glass',iron,[u+2.544,u+3.6,b-1.46]);
 windows(west,29.862,41.564,u+.139,b-.112,-.56,1.466,.061,'glass',iron,[u+2.419,u+3.597,b-1.296]);
 sill(west,11.943,29.889,u,H,-.037,linen,.315,'lime');
 // Adjoining the room is a 2.4 m loggia. The open deck by the stair turns into the roof slot.
 rail(E(14.131)-.395,14.131,E(11.937)-.395,11.937,u);
 rail(E(27.532)-.394,27.532,E(29.937)-.394,29.937,u);
 // Roof slabs bound the opening and both air handler courts.
 const roof=(coords,y=h)=>poly('stone',coords,y-.26,y,0xb7b3a3);
 const lid=(x,z,X,Z,y=h)=>rect('stone',x,z,X,Z,y,0xb7b3a3,true,.26);
 const end=12.143+(17.058-h-.563)/.1935;
 roof([[.086,2.897],[E(2.897),2.897],[E(14.275),14.275],[end,14.275],[end,11.932],[12.143,11.932],[12.143,14.275],[.086,14.275]]);
 courtGallery(k);
 roof([[.077,27.546],[E(27.546),27.546],[E(42),42],[.077,42]]);
 for(let [x,X] of [[.1,3],[11.92,17.961],[23.9,29.929],[35.915,41.958]])lid(x,.103,X,2.911);
 lid(7.354,14.255,12.114,27.546);
 lid(.078,14.278,7.354,27.546,h-1.655);
 roof([[35.923,14.27],[E(14.27)-3.078,14.27],[E(27.548)-3.078,27.548],[35.923,27.548]]);
 for(let [x,z,X,Z,l]of [[.17,2.9,E(2.9),2.9,h],[.15,.083,E(.083),.083,h],[.162,0,.162,42,h],[.13,41.943,E(42),41.943,h],[E(42)-.078,42,E(0)-.078,0,h],[.08,14.277,12.142,14.277,h],[12.116,14.212,12.116,27.624,h],[.08,27.556,12.132,27.556,h],[12.108,14.276,35.944,14.276,h],[12.108,27.541,35.939,27.541,h],[35.931,14.281,35.931,27.567,h],[7.354,14.264,7.354,27.57,h],[E(14.267)-3.14,14.26,E(27.553)-3.14,27.55,h]]){
   let a=axis(x,z,X,Z);
   if(z===14.276&&x===12.108)continue;
   sill(a,0,a.L,l-.153,H,0,linen,.219,'lime',false);
   a.box('edge',a.L*.5,H+.003,0,a.L+.076,.081,.292,0xbbbab1)
 }
 // Rooftop plant, vents and shallow standing seams.
 zone2('二教 · 屋顶',24,21,154,()=>{
  for(let i=0;i<2;i++)for(let j=0;j<4;j++)plantRoom(k,2.32+3.47*i,15.915+j*3.06,h-1.655,1.17,1.36,i*.16);
  for(let [x,X]of [[3.1,11.831],[17.942,23.924],[29.944,35.845],[41.988,46.738]])for(let i=x+.921;i<X-.551;i+=1.92)plantRoom(k,i,1.563,u,1.127,1.313);
  for(let z of [2.901,14.239,27.6,41.887]){
   for(let x=2.127;x<E(z);x+=6.041)box('edge',x,h+.016,z<20?(z===2.901?3.331:13.836):z<30?27.986:41.52,.282,.034,.233,0x676867)
  }
  for(let x of [5.943,11.952,17.947,23.929,29.974,35.955,41.943]){
   box('edge',x,h+.003,x>12&&x<end?7.273:8.526,.025,.009,x>12&&x<end?8.597:11.033,0x8b8979);
   if(x<41)box('edge',x,h+.003,34.778,.025,.009,14.09,0x8b8979)
  }
  for(let x of [11.771,36.179])for(let z of [14,27.942])beam('metal',[x,H,z],[x,H+1.376,z],.015,al);
  for(let z of [13.968,27.853])box('edge',23.976,H+.215,z,24.686,.025,.027,al)
 },u-1);
}

