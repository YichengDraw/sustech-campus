// Six open counters along the two north kitchen blocks in the architect's
// plan, followed by the western quick-service bay. Vendor locations, queues
// and all back-counter fittings are an interpretation of their photos.
import * as T from 'three';
import {PI,TAU,seedRand,shift} from './kit.js';
import {datum as B} from './plan.js';
import {frame} from '../gym/frame.js';
import {chair} from './furniture.js';
import {windows,card,art} from './foodArt.js';

const steel=0xb8b6af,metal=0xc1c2bf,dark=0x303233,china=0xfffaf1;
const serviceX=[-241.7755,-237.7065,-233.6375,-229.5685,-219.6935,-215.6245];

function bay(k,origin,a=0){
 const F=frame(k,origin,a),{p,ctr}=F;
 F.b=(x,y,z,w,h,d,col=steel,m='alum',hit=false)=>ctr(x,B+y,z,w,h,d,col,m,0,false,hit);
 F.t=(x,y,z,r,h,col=steel,m='alum',hit=false,shape='round')=>k.cyl(p(x,z),y+B,r,h,col,m,false,hit,shape);
 F.stroke=(x,y,z,X,Y,Z,r=.01,col=metal,m='steel')=>F.beam(x,B+y,z,X,B+Y,Z,r,col,m);
 return F;
}
// Brushed-steel lane coplanar with the countertop. Since the lip is above
// the lip of the tray it can arrest a strong push without a scripted stop.
function lane(F,x,z,index){
 const {k,a,pt,p,b}=F;
 k.colliders.push({center:pt(x,k.ground+B+.9135,z+.044),yaw:a,size:[.533,.029,1.365],friction:.161,restitution:.002});
 b(x,.9135,z+.044,.533,.029,1.365,0xced0ce,'steel');
 for(const s of [-1,1]){
  b(x+s*.264,.931,z+.043,.01,.012,1.362,0xc3c8cf,'steel');
  b(x+s*.236,.9289,z+.069,.0017,.0016,1.321,0x6f747a);
 }
 b(x,.942,z+.715,.511,.033,.019,0xa1a9a8,'alum',true);
 const [label,meal,eng,dish]=windows[index];
 const [u,v]=p(x,z-1.029),fy=k.ground+B;
 const cook={x:u,y:fy,z:v,yaw:a,role:'cook',type:[1,4,0,2,5,1,5][index],desk:.929};
 (k.foodStaff??=[]).push(cook);
 (k.foodOrders??=[]).push({
  dish,cook,yaw:a,label,meal,eng,base:pt(x,fy,z),serving:pt(x,fy+.928,z+.433),
  target:pt(x,fy+1.111,z+.638),queue:p(x,z+1.742),origin:p(x,z-1.029)
 });
}
// A stainless milk pitcher, pan and ladle, cold cupboard, vent hood, and
// tiled splash wall are visible in gaps around the serving staff.
function steelBench(F,id,base=-3.54){
 const {k,p,b,t,stroke}=F;
 b(0,.436,base,3.828,.819,.933,0x909898,'alum',true);
 b(0,.874,base,3.929,.066,.977,0xaaaead,'steel');
 b(0,1.446,base-.484,3.891,1.224,.048,0x9c9e9b,'steel');
 b(0,2.129,base,3.953,.318,1.428,metal,'steel');
 b(0,2.091,base+.726,3.971,.217,.035,0xd3d3d0,'alum');
 b(0,1.973,base+.412,3.569,.043,.114,0xfff4e5,'lamp');
 for(let m=-5;m<=5;m++)b(m*.31,1.962,base,.259,.04,.482,0x5c6060,'alum');
 for(let j=0;j<5;j++){
  const x=(j-2)*.748;
  b(x,.411,base+.48,.732,.738,.039,metal,'steel');
  b(x,.651,base+.527,.362,.034,.043,0x747a7b,'alum');
  b(x,.723,base+.501,.443,.016,.017,0xc8c7be,'alum');
 }
 for(const u of [-1.1,-.458,.277]){
  const v=base+.134;
  if(id===1||id===5){
   t(u,1.066,v,.251,.321,0xadb4b2,'steel');
   t(u,1.239,v,.265,.026,0xe1ddd4,'alum');
   t(u,1.252,v,.232,.01,0x85745e,'desk');
   for(const s of [-1,1])b(u+s*.264,1.169,v,.102,.039,.106,0x535356,'rubber');
   stroke(u,1.209,v,u+.065,1.517,v-.052,.017);
  }else{
   t(u,.935,v,.241,.07,dark,'steel');
   k.primitive('smooth',p(u,v),1.028+B,.548,.238,.513,0x424343,'alum');
   t(u,1.065,v,.272,.066,0x242526,'alum',false,'disc');
   t(u,1.097,v,.233,.018,id===0?0xc68b39:0x996335,'desk',false,'round');
   stroke(u+.134,1.051,v+.159,u+.234,1.112,v+.317,.018,steel);
   stroke(u+.234,1.112,v+.317,u+.319,1.159,v+.462,.022,0x71462b,'wood');
  }
 }
 const u=1.357;
 b(u,1.453,base,.762,1.087,.924,0x888d8a,'alum');
 for(let j=0;j<2;j++){
  b(u,1.159+j*.477,base+.467,.74,.461,.029,0xb3b5b0,'steel');
  b(u+.264,1.159+j*.477,base+.493,.025,.253,.043,dark);
 }
 for(let i=-4;i<=4;i++)b(u+.071*i,1.938,base+.469,.036,.053,.009,0x5a5c58,'alum');
}
// The thin wisps disappear into the canopy. World positions give each
// pot a phase offset and all windows share one transparent draw call.
function steam(F,x,y,z,r,h){
 const {k,p,pt}=F;if(k.rawBake)return;
 if(!k.mm.brothSteam){
  let time={value:0};
  k.updaters.push((dt,t)=>{time.value=t;});
  k.mm.brothSteam=new T.ShaderMaterial({
   uniforms:{now:time},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`varying vec2 fuv; varying float phase;
    void main(){fuv=uv;phase=position.x*.13;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 fuv; varying float phase;uniform float now;
    void main(){
     float v=fuv.y,t=now*1.81+phase;
     float q=(v*9.-t)*1.54;
     float sway=.084*sin(v*6.24-t)+.051*sin(q+sin(q*.55));
     float alpha=exp(-pow(abs((fuv.x-.5+sway)/(.16+.087*v)),2.));
     float w=.035+.024*sin(q)+.02*sin(v*6.-t*1.27+fuv.x*13.);
     gl_FragColor=vec4(.943,.933,.894,(.062+w)*alpha*smoothstep(0.,.15,v)*(1.-smoothstep(.28,.97,v)));
     #include <colorspace_fragment>
    }`
  });
 }
 k.face([pt(x-r,B+y,z),pt(x+r,B+y,z),pt(x+r,B+y+h,z),pt(x-r,B+y+h,z)],0xffffff,'brothSteam',[[0,0],[1,0],[1,1],[0,1]]);
}
function hotWells(F,i){
 const {b,k,p,t}=F,r=seedRand(87396+i);
 const colours=[
  [0xffdb65,0xb83d1f,0xe58627,0xd55319],
  [0x9c4824,0x773923,0xaa592c,0x58923a],
  [0x64436d,0x994a36,0x913316,0x51591d],
  [0xc16f36,0xc35c28,0xa33116,0xdcd690],
  [0x863e1e,0xb36326,0xa54d2d,0xd9893d],
  [0xf2d6a9,0xf7e6c3,0xebc392,0xc3bd90],
  [0x437729,0x3d7224,0x92a139,0xb6c94f],
  [0xffdf7e,0xfae59f,0xfff4c6,0xedbe69]
 ];
 for(let j=0;j<5;j++){
  const x=-1.618+j*.418,v=-.047;
  b(x,.964,v,.409,.134,.619,0x888c8a,'steel');
  b(x,1.031,v,.417,.039,.633,metal,'steel');
  b(x,1.049,v,.361,.028,.574,0x676963,'alum');
  const palette=colours[j===0?6:j===4?7:i];
  for(let n=0;n<20;n++){
   const u=x+(n%4-1.5)*.078+(r()-.5)*.025,d=v+(Math.floor(n/4)-2)*.099+(r()-.5)*.045;
   k.primitive(i===5?'smooth':'globe',p(u,d),B+1.075+r()*.014,.104,.047+.022*r(),.108,palette[~~(r()*4)],'read',2*r());
  }
  if(j===1||j===4)steam(F,x,1.085,v,.233,.575);
  b(x+.126,1.104,v-.165,.036,.012,.129,metal,'steel');
  F.stroke(x+.123,1.106,v-.171,x+.087,1.16,v-.419,.013,metal);
  k.primitive('smooth',p(x+.124,v-.105),B+1.107,.069,.014,.098,0xb1bab9,'steel');
 }
 for(const s of [-1,1]){
  const x=1.547;
  t(x,1.019,s*.163,.138,.159,0xd5cdb8,'read');
  for(let j=0;j<4;j++)t(x,1.091-j*.031,s*.163,.145,.012,china,'read');
 }
}
function terminal(F,x,z,id){
 const {b,sign}=F;
 b(x,1.021,z,.154,.216,.121,dark);
 b(x,1.183,z,.281,.231,.132,0x262f36,'rubber');
 b(x,1.185,z+.073,.256,.19,.023,0x1f5664,'read');
 b(x,1.065,z+.069,.221,.021,.026,0x202627,'rubber');
 b(x,1.322,z+.012,.072,.012,.021,0xadce42,'line');
 sign(x-.066,z+.087,x+.066,z+.087,B+1.221,.053,'取餐','#fff7d8');
 sign(x-.039,z+.087,x+.039,z+.087,B+1.156,.056,String(id+1).padStart(2,'0'),'#ffc05b');
}
function queue(F,x,z){
 const {k,p,t,b}=F;
 for(const v of [z,z+1.81]){
  t(x,.019,v,.153,.038,0xbebbb1,'steel',false,'disc');
  t(x,.047,v,.093,.037,metal,'steel');
  t(x,.418,v,.027,.804,0x93928b,'mirror');
  t(x,.834,v,.035,.132,dark,'rubber');
  t(x,.901,v,.031,.018,metal,'steel');
  k.shadow(p(x,v),B,.626,.587,F.a);
 }
 b(x,.811,z+.905,.013,.068,1.795,0xfff8eb,'read');
 b(x,.789,z+.905,.017,.011,1.795,0xa6352a,'rubber');
 k.solidBox(p(x,z+.905),B+.451,.082,.903,1.919,F.a);
}
function counter(F,id){
 const {k,p,b,t,sign,ctr}=F;
 const width=4.069,half=width*.5,track=.856;
 b(0,.411,0,width-.016,.815,1.055,0xb3a589,'desk',true);
 b(0,.12,.535,width-.009,.208,.039,0x7d7e79);
 b(0,.85,.037,width-.004,.109,1.363,metal,'alum',true);
 b(0,.424,.552,width-.292,.592,.051,id===5?0xb94b27:0xad9071,'wood');
 for(let n=-12;n<=12;n++)b(n*.146,.424,.582,.009,.581,.015,0x82624b,'alum');
 // The hand-off lane has a softer contact than the adjoining steel.
 for(const [a,c]of [[-half+.01,track-.267],[track+.267,half-.01]]){
  b((a+c)*.5,.916,.048,c-a,.023,1.345,metal,'steel',true);
  b((a+c)*.5,.932,.714,c-a,.015,.035,0x999c98,'alum');
 }
 lane(F,track,0,id);
 for(const side of [-1,1]){
  const x=side*(half-.068);
  b(x,1.723,-.093,.137,3.444,.672,0xece8e3,'read',true);
  b(x,1.776,.259,.127,.935,.051,0xcdcbc6,'alum');
  if(side===-1||id===3||id===5)b(x+side*.058,1.689,.291,.116,3.329,.026,0xe7e8e7,'read');
 }
 b(0,2.228,.092,width,.099,.565,metal,'alum');
 b(0,2.168,.198,width-.317,.027,.136,0xffede2,'lamp');
 b(0,2.682,.041,width-.327,.832,.41,0xf4f0e6,'read');
 b(0,3.276,.046,width,.386,.342,0xe9e7e4,'read');
 b(0,2.677,.26,width-.48,.661,.023,0x65271e,'desk');
 card(F,0,B+2.677,.276,width-.491,.64,'dish',id,true);
 const pass=track+.485;
 for(const [a,c]of [[-half+.176,track-.472],[pass,half-.176]]){
  b((a+c)*.5,1.754,.215,c-a,.844,.016,0xcedcdf,'glass');
  for(const x of [a,c])b(x,1.563,.214,.028,1.262,.036,steel,'steel');
  b((a+c)*.5,1.33,.207,c-a,.026,.057,metal,'steel');
 }
 for(const u of [-1.219,-.233]){
  b(u,1.928,.244,.354,.481,.033,0xe9eae9,'alum');
  card(F,u,B+1.928,.263,.326,.453,'sheet',id,false);
 }
 terminal(F,1.457,.501,id);hotWells(F,id);steelBench(F,id);
 k.light(p(.375,.226),B+1.964,4.673,3.991,0xffefd8);
 k.light(p(-.433,-1.783),B+2.548,5.341,4.68,0xfff6e7);
 steam(F,-.444,1.183,-3.408,.397,.819);
 queue(F,track-.928,1.148);
 if(id===3||id===5)queue(F,track+.892,1.148);
}
export function booths(k){
 k.zone='mealBooths';art(k);
 for(const [id,x]of serviceX.entries())counter(bay(k,[x,41.069]),id);
 k.spawn('中心餐厅 · 风味窗口',[-215.748,44.963],B,[-215.129,41.113],1.512);
 k.zone='commons';
}

// Match GAO page 21. Black ceramic wall, set-back oak service bar, red
// frame and black-and-white chairs are scaled from the published photograph.
function quickOrder(F){
 const {k,p,b,t,sign,stroke}=F;
 const z=-4.747,x=.578;
 b(0,.386,z,7.32,.77,.931,0x7a7971,'steel',true);
 b(0,.435,z+.481,7.267,.695,.062,0xa3a092,'read');
 b(0,.084,z+.479,7.323,.124,.081,0x323535,'alum');
 for(let n=-72;n<=72;n++)b(.049*n,.426,z+.522,.012,.663,.024,0x73736d,'alum');
 b(0,.841,z+.047,7.453,.125,1.353,0xd6b887,'wood',true);
 for(const [l,r]of [[-3.72,x-.267],[x+.267,3.72]]){
  b((l+r)*.5,.913,z+.045,r-l,.028,1.346,0xcab083,'desk',true);
 }
 b(0,.782,z+.69,7.298,.016,.016,0xffd6aa,'lamp');
 lane(F,x,z,6);
 terminal(F,x+.613,z+.433,6);
 b(1.975,.585,z+.663,.872,.963,.082,0x1d1d20,'rubber');
 card(F,1.975,B+.69,z+.708,.84,.486,'coffee',0,true);
 sign(1.694,z+.711,2.263,z+.711,B+.297,.079,'鸡柳薯条套餐','#fffde3');
 b(2.343,1.158,z-.063,1.162,.48,.652,0x22252a,'rubber');
 b(2.343,1.429,z+.118,1.043,.176,.269,0x2d3334,'alum');
 for(let i=0;i<5;i++){
  const x=1.942+i*.201;
  b(x,1.218,z+.264,.139,.302,.066,i===3?0xc6332f:0xad2934,'read');
  t(x,1.026,z+.263,.026,.074,dark,'rubber');
  t(x,.979,z+.446,.033,.114,0xfae9d0,'read');
  t(x,1.042,z+.446,.039,.013,0xeeeeee,'read');
 }
 b(-1.723,1.137,z-.118,2.991,.377,.571,0xdee5de,'glass');
 b(-1.723,1.347,z-.118,3.087,.061,.643,0x6b6a62,'alum');
 for(let j=-3;j<=3;j++)b(-1.723+j*.467,1.132,z+.164,.03,.439,.037,0x737371,'steel');
 for(let j=-4;j<=4;j++){
  b(-1.723+j*.296,1.045,z-.11,.243,.156,.314,(j&2)?0xd24438:0xfff4dc,'read');
  b(-1.723+j*.296,1.132,z-.11,.251,.033,.321,0xfcf1d9,'read');
 }
 b(0,2.363,z-.086,7.69,.943,.472,0x212126,'alum');
 for(let i=0;i<4;i++){
  const x=(i-1.5)*1.312+.318;
  b(x,2.342,z+.19,1.306,.794,.137,dark,'rubber');
  card(F,x,B+2.342,z+.262,1.269,.757,'menu',i);
 }
 b(-2.928,2.362,z+.162,1.058,.741,.12,0x19191c,'rubber');
 sign(-3.245,z+.228,-2.581,z+.228,B+2.468,.157,'取餐','#fff6de');
 sign(-3.192,z+.228,-2.661,z+.228,B+2.229,.111,'PICK UP','#edece3');
 b(0,1.49,-7.396,7.981,2.996,.162,0xe5e1d8,'read',true);
 b(0,.491,-6.791,6.76,.968,.846,0xa2a59c,'steel',true);
 b(0,.918,-6.742,6.88,.089,.946,0xc4c4bf,'alum');
 for(let j=-3;j<=3;j++){
  const x=.911*j;
  b(x,.476,-6.331,.874,.808,.066,0xbcbdb4,'steel');
  b(x,.772,-6.276,.308,.061,.056,dark,'alum');
  b(x,1.454,-6.744,.832,.991,.781,j>1?0xbe2d2a:0xbbbcb4,'alum');
  b(x,1.467,-6.323,.772,.636,.078,j===-2?0xb2aea1:0x2b2a25,'rubber');
  if(j>0)for(let r=0;r<3;r++)b(x,1.239+.237*r,-6.272,.683,.046,.127,0xded6ba,'alum');
 }
 b(-3.718,1.312,-5.798,.518,2.647,2.764,0x212124,'rubber');
 for(let n=0;n<12;n++)b(-3.454,n*.201+.127,-5.824,.02,.006,2.66,0x858481,'alum');
 for(let n=0;n<13;n++)b(-3.454,1.289,-4.569-n*.201,.02,2.439,.007,0x6b6b68,'alum');
 k.light(p(-1.67,-5.922),B+2.26,7.1,5.021,0xfff2de);
 k.light(p(.622,-4.351),B+1.933,8.4,5.063,0xffebbd);
}
function canopy(F){
 const {p,b,k,t,stroke,sign}=F;
 b(0,2.979,-3.606,8.108,.268,7.712,0xf2eee8,'read');
 for(let i=-6;i<=6;i++)b(i*.617,2.837,-3.685,.014,.012,7.238,0xc5c3bc);
 for(const z of [-1.252,-3.546,-5.89]){
  b(.037,2.827,z,6.954,.039,.241,0xc4c0b1,'alum');
  b(.037,2.801,z,6.886,.026,.212,0xfffbf3,'lamp');
 }
 // A concealed amber strip washes up the charcoal fins.
 b(0,3.009,.097,7.921,.91,.203,0x494743,'alum');
 for(let i=-32;i<=32;i++){
  b(i*.122,3.08,.244,.047,.727,.108,i%2?0x767266:0x686458,'alum');
 }
 b(0,2.638,.276,7.731,.027,.059,0xffda90,'lamp');
 b(0,2.559,.237,7.927,.142,.358,0xb82426,'desk');
 b(0,2.489,.065,7.862,.012,.125,0x87201f,'alum');
 for(let side of [-1,1]){
  b(side*3.674,1.251,.055,.58,2.521,.284,0xba2228,'desk',true);
  b(side*3.415,1.251,.145,.062,2.521,.162,0xd82926,'alum');
  b(side*3.963,1.249,-2.183,.079,2.526,4.542,0xe6dfd6,'read');
  b(side*3.583,.077,.222,.752,.154,.101,0x565353,'alum');
 }
 b(-2.832,1.238,.049,1.157,2.483,.219,0x212125,'rubber',true);
 card(F,-2.832,B+1.222,.163,1.145,2.418,'drinks',0,true);
 k.primitive('disc',p(-2.426,.485),B+2.512,.921,.186,.921,0x851824,'alum',new T.Quaternion().setFromEuler(new T.Euler(PI/2,F.a,0,'YXZ')));
 card(F,-2.426,B+2.512,.582,.929,.929,'disk',0);
 b(-3.823,2.236,.566,.082,.087,.693,dark,'steel');
 b(-3.823,2.236,.985,.151,.564,.522,0x242629,'rubber');
 for(const s of [-1,1]){
  b(-3.823+s*.079,2.236,.985,.011,.526,.491,china,'lamp');
  const z=.985+.121*s,signX=-3.823+.087*s;
  sign(signX,z,signX,z-.242*s,B+2.236,.41,'K','#bb1d2d');
 }
 b(3.425,1.448,.243,.412,.634,.084,dark,'rubber');
 b(3.425,1.448,.292,.374,.601,.024,0xb72e25,'read');
 sign(3.267,.311,3.583,.311,B+1.545,.096,'取餐','#fff7dd');
 sign(3.314,.311,3.536,.311,B+1.382,.114,'07','#ffe484');
 k.light(p(-2.127,.716),B+2.327,4.83,3.36,0xffe2ac);
}
function ashTable(F,x,z){
 const {k,p,a,ctr,b}=F;
 b(x,.727,z,1.422,.046,.779,0xe8d7b6,'wood');
 b(x,.693,z,1.414,.026,.762,0x343438,'rubber');
 for(let u of [-.63,.63]){
  b(x+u,.363,z,.069,.698,.611,0x262729,'alum');
  b(x+u,.028,z,.108,.053,.717,0x171b1c,'rubber');
 }
 k.solidBox(p(x,z),B+.375,1.422,.75,.779,a);
 k.shadow(p(x,z),B,2.279,1.784,a);
 for(const s of [-1,1])for(const d of [-.356,.356]){
  const rot=a+(s===1?0:PI),color=s*d<0?0x24272a:0xe8e5de;
  const pt=p(x+d,z+s*.696);
  chair(k,pt,B,rot,{col:color,frame:0x333437,label:'在西式快餐区就座',scale:.971});
  const seat=k.seating.at(-1);
  const floorY=k.ground+B;
  seat.posture={floorY,kneeY:floorY+.651,deskY:floorY+.75,deskEdge:.3065};
  seat.separateAudience=true;
 }
}
export function quickService(k){
 k.zone='mealBooths';
 const F=bay(k,[-209.506,41.127]);
 quickOrder(F);canopy(F);
 for(const s of [-1,1]){
  ashTable(F,s*2.879,-1.635);
  ashTable(F,s*2.559,1.701);
 }
 F.spawn('中心餐厅 · 肯德基',.067,3.833,B,.041,-4.655,1.494);
 k.light(F.p(.122,-2.226),B+2.356,8.38,4.638,0xfff2db);
 k.zone='commons';
}
