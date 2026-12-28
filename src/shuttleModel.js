import {fitWipers} from './windscreen.js';
import {T,D,V,PI,TAU,clamp,standard,signal as U} from './base.js';
import {Batch,sign,paintTexture,CN} from './geom.js';
import {solid,rings,arcWire,groupOf} from './parts.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Local -Z is the front, +X the passenger doors. Dimensions are metres.
// The white body & ochre/green sweep follow the Xinyuan terminal panoramas.
export const busLength=8.70,busWidth=2.422,frontAxle=-2.175,rearAxle=2.175,wheelR=.462;
const white=0xeaece9,tire=0x191c21,rubber=0x181f25,black=0x10181b,zinc=0xaeb8ba,chrome=0xd0d3d0,navy=0x234356,amber=0xe9af28,green=0x006855,rose=0xc34136;
const panels=new Map(),driverDoor=-3.412,exitDoor=.587;
function metal(){return standard('shuttleEnamel',0xffffff,.296,.314,{vertexColors:true})}
function rounded(b,u,y,z,w,h,d,r,c,a=0,k=2){
 let geo=new RoundedBoxGeometry(w,h,d,k,r);
 b.put(geo,'white',u,y,z,1,1,1,a,c)
}
function tyre(){
 let m=standard('shuttleTyre',0xffffff,.556,.219,{vertexColors:true});
 return solid('校巴 · 轮组',b=>{
  let rod=(x,u,r,c,n=42,top=1)=>b.rod('white',[x,0,0],[u,0,0],r,c,n,top);
  let hoop=(x,r,t,c)=>rings(b,[x,0,0],r,t,c,[0,PI*.5,0],6,44);
  rod(-.104,.106,.445,tire,52);hoop(.088,.422,.04,tire);hoop(-.089,.422,.04,tire);
  for(let k of [-.075,-.021,.026,.076])hoop(k,.453,.009,0x212423);
  hoop(.111,.356,.006,0x303235);rod(.102,.114,.316,0x393e40);
  hoop(.124,.287,.021,chrome);rod(.113,.131,.277,zinc);
  rod(.131,.164,.204,0x757b80,42,.8);rod(.161,.172,.153,chrome);
  rod(.172,.188,.089,zinc,29,.845);hoop(.183,.08,.008,chrome);
  for(let i=0;i<10;i++){
   let a=i*PI/5,y=Math.sin(a),z=Math.cos(a);
   for(let [r,s,x,p,c] of [[.236,.029,.128,.135,0x2c3638],[.123,.019,.169,.187,0x545b61],[.123,.012,.186,.194,chrome]]){
    b.rod('white',[x,r*y,r*z],[p,r*y,r*z],s,c,r>.2?12:6)
   }
  }
 },m)
}
function sideArt(signSide){
 let key='busArt'+signSide;
 if(panels.has(key))return panels.get(key).clone();
 const W=3000,H=416;
 let tex=paintTexture(key,W,H,(g,w,h)=>{
  g.save();if(signSide===1){g.translate(w,0);g.scale(-1,1)}
  g.fillStyle='#eaedeb';g.fillRect(0,0,w,h);
  g.fillStyle='#d2d7d5';g.fillRect(0,h-34,w,27);
  function tail(top,end,color){
    g.fillStyle=color;g.beginPath();g.moveTo(top,0);g.bezierCurveTo(top-233,h*.51,end+193,h*.945,end,h);
    g.lineTo(w,h);g.lineTo(w,0);g.closePath();g.fill()
  }
  tail(2555,1080,'#f3c33c');tail(2634,1318,'#00665a');tail(2700,1430,'#fab829');tail(2810,2390,'#dfa124');
  g.fillStyle='#305954';g.fillRect(0,h-7,w,7);g.restore();
  function word(text,x,y,px,color,weight=600,max=1340){
   g.font=weight+' '+px+'px '+CN;g.textAlign='center';g.fillStyle=color;g.fillText(text,x,y,max)
  }
  let cx=signSide===1?.715*w:.413*w;
  word('南 方 科 技 大 学',cx,142,75,'#193f3e',600,735);
  word('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',cx,183,23,'#264942',600,747);
  for(let i of [-1,1]){
   g.fillStyle='#f0ae39';g.fillRect(i===1?w-158:54,h-95,93,23);
   g.fillStyle='#de6e14';g.fillRect(i===1?w-152:60,h-94,81,9)
  }
  for(let x of [573,991,1604,2031,2420,2755]){
   g.fillStyle='#34444a55';g.fillRect(x,209,2,h-237);
   g.fillStyle='#858f94';g.fillRect(x+14,239,42,9)
  }
  let q=signSide===1?.04*w:.94*w;
  for(let j=0;j<14;j++){g.fillStyle='#263438';g.fillRect(q-95,142+j*11,185,6)}
  word('纯电动',signSide===1?2513:470,290,36,'#237969',700,150);
 });
 let mat=standard(key,0xffffff,.351,.128,{map:tex,side:T.DoubleSide});
 let g=new T.Group(),parts=signSide>0?[[-4.206,-3.993],[-2.831,-.039],[1.213,4.173]]:[[-4.206,4.173]];
 for(let [z0,z1]of parts){
  let a=Math.min(-signSide*z0,-signSide*z1),b=Math.max(-signSide*z0,-signSide*z1),bottom=.259,cap=1.353;
  let s=new T.Shape();s.moveTo(a,bottom);
  for(let z of [frontAxle,rearAxle]){
    if(z-.537<a||z+.537>b)continue;
    s.lineTo(z-.538,bottom);s.lineTo(z-.538,wheelR);
    s.absarc(z,wheelR,.538,PI,0,true);s.lineTo(z+.538,bottom)
  }
  s.lineTo(b,bottom);s.lineTo(b,cap);s.lineTo(a,cap);s.closePath();
  let geo=new T.ShapeGeometry(s,25),p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+4.21)/8.42,(p.getY(i)-bottom)/(cap-bottom));
  let mesh=new T.Mesh(geo,mat);mesh.rotation.y=signSide*PI*.5;mesh.position.x=signSide*1.211;mesh.receiveShadow=mesh.castShadow=true;g.add(mesh)
 }
 panels.set(key,g);return g.clone()
}
function shell(slim=false){
 return solid('通勤巴士 · 车厢'+(slim?'远':''),b=>{
  const box=(x,y,z,w,h,d,c,a=0)=>b.box('white',x,y,z,w,h,d,a,c);
  const beam=(p,q,w,h,c)=>b.beam('white',p,q,w,h,c);
  const rod=(p,q,r,c,n=8)=>b.rod('white',p,q,r,c,n);
  // Roof and chassis
  rounded(b,0,2.983,0,2.417,.246,8.628,.115,white);
  rounded(b,0,3.15,.117,1.973,.239,4.812,.116,0xe4e5df);
  box(0,2.845,-.014,2.317,.108,8.423,0xbfc5c4);
  box(0,.397,0,2.318,.119,8.338,0x4d5150);
  box(0,.328,-.02,1.408,.192,7.346,0x2b3131);
  box(0,.176,0,.711,.071,5.37,0x141617);
  box(0,.715,3.25,2.317,.516,1.977,0x404549);
  for(let z of [frontAxle,rearAxle])rod([-1.034,.468,z],[1.034,.468,z],.116,tire,11);
  for(let side of [1,-1]){
   let x=side*1.156;
   box(x,2.785,0,.104,.23,8.243,black);
   box(x,2.891,0,.084,.031,8.256,zinc);
   if(slim){
    box(x,1.95,0,.085,1.47,8.395,0x283941);
    box(x,.855,0,.067,1.079,8.408,white);box(x*1.033,1.29,.59,.045,.163,7.05,0xd88624);
    for(let z of [frontAxle,rearAxle])rod([1.02*side,.46,z],[1.211*side,.46,z],.462,black,18);
   }
   let arr=side>0?[[-4.191,-3.993],[-2.831,-.039],[1.213,4.188]]:[[-4.191,4.188]];
   for(let [z1,z2]of arr){
     let j=(z2+z1)*.5,len=z2-z1;
     box(x,1.245,j,.094,.313,len,0xc9cecc);
     box(side*1.188,1.382,j,.052,.072,len,rubber);
     box(side*1.196,2.469,j,.031,.033,len,0x22292c);
     if(!slim)box(side*1.17,2.435,j,.028,.023,len,zinc)
   }
   for(let z of (side>0?[-4.135,-4.003,-2.836,-1.378,-.048,1.223,2.645,4.128]:[-4.135,-2.85,-1.455,-.124,1.257,2.657,4.128])){
    box(x,2.09,z,.116,1.422,.117,black);
    if(!slim){
     box(side*1.089,2.055,z,.029,1.26,.066,0xabb8bc);
     box(side*1.201,2.09,z,.021,1.361,.017,0x455153)
    }
   }
   for(let z of [frontAxle,rearAxle]){
    if(slim)continue;
    box(side*.932,.805,z,.44,.422,1.176,0x363942);
    box(side*.917,1.006,z,.485,.083,1.237,navy);
    for(let k of [-1,1]){
     box(x,.686,z+.57*k,.092,.826,.052,0x565c60);
     box(side*1.211,.361,z+k*.539,.024,.221,.021,0x35383a)
    }
    rings(b,[side*1.207,wheelR,z],.54,.018,0x343d41,[0,PI*.5,0],5,38,PI);
    rings(b,[side*1.176,wheelR,z],.506,.044,0x252525,[0,PI*.5,0],5,38,PI)
   }
   box(x,1.66,4.154,.139,2.54,.17,white);
   box(side*1.138,1.61,-4.105,.153,2.42,.21,black);
   beam([side*1.085,.93,-4.276],[side*1.079,2.799,-4.137],.085,.113,rubber);
   beam([side*1.139,.95,-4.206],[side*1.082,.898,-4.29],.149,.168,white);
  }
  // Front valance, lamp clusters and rake of the windscreen
  rounded(b,0,.521,-4.183,2.364,.494,.315,.099,white);
  rounded(b,0,.798,-4.178,2.327,.41,.277,.086,white);
  box(0,1.043,-4.192,2.211,.168,.145,black,[.076,0,0]);
  rounded(b,0,.421,-4.29,1.284,.223,.125,.052,0xaeb9b6);
  box(0,.342,-4.344,.827,.062,.023,0x69726f);
  box(0,2.677,-4.118,2.197,.364,.13,black);
  box(0,2.031,4.193,2.315,1.696,.147,black);
  rounded(b,0,.825,4.171,2.353,1.193,.261,.081,white);
  box(0,1.349,4.301,2.139,.049,.017,0x62686b);
  box(0,1.739,4.266,1.79,.719,.019,0x24363b);
  for(let s of [-1,1]){
   let A=[s*.634,.643,-4.343],B=[s*1.128,.704,-4.298];
   beam(A,B,.169,.022,0x586971);
   for(let j=0;j<3;j++){
    let w=.716+.146*j;
    rod([s*w,.655+.019*j,-4.313],[s*w,.655+.019*j,-4.354+.017*j],.063,chrome,15);
    rod([s*w,.655+.019*j,-4.354+.017*j],[s*w,.655+.019*j,-4.363+.017*j],.041,j===2?amber:0xf5f8ec,12)
   }
   box(s*.93,.431,-4.339,.237,.039,.026,0x84979f);
   box(s*1.017,1.009,4.308,.178,.674,.045,0x751d18);
   for(let j=0;j<3;j++)box(s*1.017,.804+j*.201,4.34,.153,.159,.024,[0xf0644b,0xe2ab48,0xcc3b35][j]);
   if(!slim){
    rod([s*1.123,2.678,-3.956],[s*1.47,2.677,-4.351],.027,black);
    rod([s*1.47,2.677,-4.351],[s*1.478,2.452,-4.376],.03,black);
    rounded(b,s*1.478,2.245,-4.39,.217,.538,.106,.044,black,s*-.3,1);
    box(s*1.468,2.252,-4.329,.162,.431,.013,0x929ea3,-s*.3);
    // Lower rub rail and amber clearance lights.
    box(s*1.021,2.899,-4.26,.116,.042,.024,amber);
    for(let j=0;j<12;j++)box(s*.795,3.264,-1.863+.332*j,.226,.031,.095,0x8a969b);
    for(let j=0;j<16;j++)box(s*1.141,3.036,-1.5+.257*j,.052,.085,.151,0xccceca)
   }
  }
  if(slim){box(0,1.708,-4.196,2.203,1.543,.085,0x25383f);box(0,2.668,-4.193,1.56,.195,.023,0xe49530)}
  else{
   for(let j=0;j<9;j++)box(0,.72+.051*j,4.306,1.413,.021,.015,0x727d81);
   for(let z of [-1.286,0,1.286]){
    b.disk('white',0,3.266,z,.451,.051,0x777e82,24);
    for(let i=0;i<5;i++)rings(b,[0,3.299,z],.081*(i+1),.0093,zinc,[PI*.5,0,0],4,24)
   }
   for(let z of [-3.275,3.089])rounded(b,0,3.112,z,.863,.111,.691,.049,0xb9c4c5)
  }
 },metal())
}

function inside(){
 const mat=standard('rideCabin',0xffffff,.642,.086,{vertexColors:true,envMapIntensity:.66});
 return solid('通勤巴士 · 扶手与座舱',b=>{
  const box=(x,y,z,w,h,d,c,a=0)=>b.box('white',x,y,z,w,h,d,a,c);
  const rod=(p,q,r=.018,c=amber,n=8)=>b.rod('white',p,q,r,c,n);
  const bar=(p,q,r,c)=>b.beam('white',p,q,r,r,c);
  const seat=(x,y,z,accent=0x27878c,driver=false)=>{
   let wd=driver?.51:.415;
   if(!driver){
    box(x,y+.205,z,.075,.387,.126,0x66737b);
    box(x,y+.035,z,.325,.041,.21,0x303e49)
   }
   let h=driver?.719:.635;
   rounded(b,x,y+.376,z,wd,.125,.43,.046,driver?0x39444e:accent,0,1);
   rounded(b,x,y+.66,z+.184,wd,h,.095,.041,driver?0x3c444c:0xbbd4d1,[-.128,0,0],1);
   rounded(b,x,y+.681,z+.137,wd-.029,h-.102,.045,.022,accent,[-.128,0,0],1);
   let s=y+.66+h*.5;
   rod([x-.143,s-.027,z+.213],[x-.143,s+.074,z+.234],.02,zinc);
   rod([x+.143,s-.027,z+.213],[x+.143,s+.074,z+.234],.02,zinc);
   rod([x-.147,s+.069,z+.234],[x+.147,s+.069,z+.234],.023,amber);
   box(x,y+.725,z+.249,wd*.721,.042,.017,0x8aa49f,[-.115,0,0])
  };
  // Wheel wells, rear riser and non-slip edging.
  box(0,.481,0,2.325,.06,8.254,0x717c7e);
  box(0,.661,2.695,1.394,.315,2.61,0x616c6c);
  box(0,.88,3.03,2.25,.242,2.166,0x677b81);
  for(let [z,h]of [[1.31,.659],[1.552,.799],[1.935,1.012]]){
   box(0,(.494+h)*.5,z,.898,h-.458,.287,navy);
   box(0,h,z,.911,.041,.291,0x7a8892);
   box(0,h+.023,z-.121,.912,.016,.046,amber)
  }
  for(let side of [-1,1]){
   let x=side*1.117;
   for(let [z,v]of (side>0?[[-2.83,-.042],[1.213,4.1]]:[[-4.032,4.1]])){
    box(x,.946,(z+v)*.5,.068,.858,v-z,0xa1b2b1);
    box(x*.97,1.375,(z+v)*.5,.105,.048,v-z,0x434b4e);
    box(x,.586,(z+v)*.5,.097,.117,v-z,0x4f5c5e)
   }
   rounded(b,.937*side,2.714,.06,.391,.197,7.991,.045,0xc7cfcf,0,1);
   for(let z=-3.62;z<4;z+=.551){
    box(.938*side,2.611,z,.168,.021,.376,0x647479);
    for(let j=0;j<3;j++)box((.891+j*.046)*side,2.597,z,.012,.017,.374,zinc)
   }
   rod([side*.471,2.469,-2.729],[side*.471,2.469,3.616],.022);
   for(let z of [-2.745,-1.334,.018,1.399,2.871]){
    if(side<0||z<-.69||z>=1.34){
     rod([side*.472,z>1?.943:.508,z],[side*.472,2.706,z],.022);
     rod([side*.473,2.469,z],[side*.938,2.469,z],.018);
     for(let y of [1.272,2.468])rod([side*.472,y-.056,z],[side*.472,y+.063,z],.026,chrome)
    }else rod([side*.472,2.467,z],[side*.472,2.706,z],.024,zinc)
   }
   for(let i=0;i<9;i++){
    let z=-2.487+i*.492,u=side*.472;
    box(u,2.321,z,.015,.306,.038,0x41626b);
    for(let k of [-1,1])rod([u,2.21,z],[u,2.087,z+k*.079],.015);
    rod([u,2.087,z-.081],[u,2.087,z+.081],.019);
    box(u,2.386,z,.033,.132,.057,0x2b4b55)
   }
   for(let z of [-2.27,-1.656])seat(.879*side,.992,z,0x277a87);
   for(let z of [-.908,-.257])seat(.858*side,.518,z,0x349999);
   if(side<0)for(let z of [.411,1.094])seat(-.849,.518,z,0xcc7c3f);
   for(let z of [2.371,3.053])for(let x of [.463,.915])seat(x*side,1.004,z,0x258189);
   for(let x of [.453,.907])seat(x*side,1.009,3.733,0x277785)
  }
  seat(0,1.01,3.733,0x277785);
  // Instrument binnacle, wheel, card reader, driver barrier and mirrors.
  seat(-.62,.742,-3.135,0x213446,true);
  rounded(b,-.586,.762,-3.891,1.05,.469,.465,.066,0x323f43);
  rounded(b,-.587,1.081,-3.831,.963,.219,.363,.053,0x1d2c30);
  rounded(b,.153,1.041,-4.031,.721,.123,.217,.041,0x2b393e);
  rod([-.614,.934,-3.748],[-.613,1.452,-3.628],.052,tire);
  rings(b,[-.614,1.474,-3.614],.206,.0177,black,[-.971,0,0],7,34);
  rod([-.801,1.468,-3.607],[-.427,1.468,-3.607],.022,black);
  rod([-.613,1.475,-3.615],[-.613,1.368,-3.453],.017,black);
  for(let i=0;i<3;i++){
   rod([-.785+i*.168,1.102,-3.65],[-.785+i*.168,1.121,-3.614],.059,0x53696f,16);
   rod([-.785+i*.168,1.123,-3.613],[-.785+i*.168,1.13,-3.589],.048,0xa4bdc8,16)
  }
  for(let j=0;j<6;j++)box(-.197,1.132,-3.721-.023*j,.072,.014,.017,j===4?rose:0x6e8c89);
  rod([.358,.514,-3.706],[.358,2.617,-3.706],.023);
  rounded(b,.393,1.302,-3.694,.174,.285,.167,.028,0x197767);
  box(.481,1.33,-3.695,.015,.102,.121,0x1a2426);
  rod([-.147,.512,-2.782],[-.147,2.598,-2.782],.024);
  rod([-1.075,1.525,-2.782],[-.148,1.525,-2.782],.024);
  box(-.607,.756,-2.761,.8,.511,.046,0x7f9292);
  box(-.362,2.46,-3.977,.48,.201,.038,rubber,[-.11,.082,0]);
  box(-.362,2.46,-3.956,.427,.148,.019,0x75959d,[-.11,.082,0]);
  for(let z of [driverDoor,exitDoor]){
   box(1.027,.381,z,.374,.132,1.24,rubber);
   box(1.047,.463,z,.343,.043,1.225,0x656f77);
   box(1.129,.493,z,.088,.023,1.206,amber);
   for(let side of [1,-1]){
    let zp=z+.677*side;
    rod([.982,.51,zp],[.982,2.596,zp],.02);
    rod([.982,1.582,zp],[.809,1.579,zp],.021)
   }
  }
  for(let z of [-2.67,1.35]){
   rod([1.057,1.312,z],[.55,1.312,z],.021);
   box(.812,.936,z,.516,.651,.026,0x639397);
   box(.613,1.26,z,.074,.168,.059,rose)
  }
  for(let z of [-3.416,-1.366,.61,2.854]){
   box(0,2.765,z,.389,.028,.951,0x78878e);
   box(0,2.721,z,.309,.057,.859,0xece9d9);
   for(let x of [-.286,.286])b.disk('white',x,2.762,z,.064,.057,0x707c7e,12)
  }
  box(0,2.504,-2.649,1.162,.324,.106,black);
  for(let x of [-.481,.481])rod([x,2.557,-2.65],[x,2.793,-2.65],.015,chrome);
  box(.47,2.21,-3.838,.611,.378,.067,black,[-.076,-.128,0]);
  box(.47,2.21,-3.798,.567,.322,.017,0x37555b,[-.076,-.128,0]);
  box(0,1.956,4.046,2.164,.924,.067,0xaac2be);
  box(0,2.332,4,.446,.187,.026,green)
 },mat)
}
function windows(){
 let mat=standard('busWindow',0x63828b,.11,.361,{transparent:true,opacity:.284,depthWrite:false,envMapIntensity:.911,forceSinglePass:true,side:T.DoubleSide,vertexColors:true});
 let mesh=solid('校巴 · 安全玻璃',b=>{
  for(let side of [-1,1]){
   for(let [a,c] of (side>0?[[-2.827,-.031],[1.214,4.101]]:[[-4.084,4.101]]))
    b.box('white',1.173*side,2.025,(a+c)*.5,.012,1.306,c-a,0)
  }
  b.box('white',0,1.793,-4.195,2.181,1.507,.011,[.079,0,0]);
  b.box('white',-.61,1.232,-2.778,.871,1.374,.008)
 },mat);mesh.castShadow=false;mesh.renderOrder=3;return mesh
}
function buildDoor(s){
 let leaf=groupOf(null,'双扇乘客门');
 leaf.add(solid('校巴 · 黑色胶框 '+s,b=>{
  let h=2.082;
  for(let a of [-1,1])b.box('white',0,1.553,a*.28,.047,h,.048,0,rubber);
  for(let y of [.561,1.419,2.54])b.box('white',0,y,0,.048,.108,.55,0,rubber);
  for(let y of [.71,.805,1.403])b.rod('white',[-.041,y,-.23],[-.041,y,.23],.013,amber,7);
  b.rod('white',[-.09,1.313,s*.199],[-.09,1.991,s*.199],.017,amber);
  for(let y of [1.314,1.994])b.rod('white',[-.09,y,s*.199],[0,y,s*.199],.016,zinc)
 },metal()));
 let pane=solid('校巴 · 门窗',b=>b.box('white',0,1.556,0,.012,1.934,.542),D.mats.busWindow);
 pane.castShadow=false;pane.renderOrder=3;leaf.add(pane);return leaf
}
function signage(line){
 if(!line)return standard('parkedCoachGlass',0x101714,.288,.30);
 const key='shuttleLED'+line;
 let tex=paintTexture(key,1152,153,(ctx,w,h)=>{
  ctx.fillStyle='#0c1214';ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#ff9735';ctx.textAlign='center';ctx.font='800 113px '+CN;
  ctx.fillText(line+' 路',121,119,220);
  ctx.font='700 83px '+CN;ctx.fillText('欣园总站　环线',693,87,775);
  ctx.font='600 37px Arial';ctx.fillText(line===1?'CLOCKWISE   •   XINYUAN LOOP':'COUNTERCLOCKWISE   •   XINYUAN LOOP',687,137,744);
  ctx.globalAlpha=.61;ctx.fillStyle='#080909';
  for(let k=0;k<w;k+=7)ctx.fillRect(k,0,2,h);
  for(let k=0;k<h;k+=7)ctx.fillRect(0,k,w,2)
 });
 return standard(key,0xffffff,.43,.04,{map:tex,emissive:0xffe4c8,emissiveMap:tex,emissiveIntensity:1.7})
}
export function destination(line,name,here){
 let bg='#0e1a1b',color='#f9ba55';
 return sign((here?'到达　':'下一站　')+name,line+' 路   /   '+(line===1?'顺时针':'逆时针')+'环线   •   SUSTech',{bg,color,ratio:4.24,pixels:512,illuminated:true})
}
const unitPlane=new T.PlaneGeometry(1,1);
function card(parent,m,x,y,z,w,h,yaw=0){
 let o=new T.Mesh(unitPlane,m);o.scale.set(w,h,1);o.position.set(x,y,z);o.rotation.y=yaw;parent.add(o);return o
}
export function coach(line,n,parked=false){
 let root=groupOf(null,'校园巴士 · '+line+' 路 '+(n+1)),car=groupOf(root,'悬架'),near=groupOf(car,'乘客舱'),far=shell(true),cab=inside(),wheels=[],doors=[];
 let glass=windows(),ext=shell(),wipers=fitWipers(near,n,parked);
 near.add(ext,cab,glass,sideArt(1),sideArt(-1));car.add(far);
 for(let side of [-1,1])for(let z of [frontAxle,rearAxle]){
  let frame=groupOf(root,'车桥',[side*1.039,wheelR,z]);
  let mesh=tyre();if(side<0)mesh.rotation.y=PI;frame.add(mesh);wheels.push({frame,mesh,z,side})
 }
 for(let z of [driverDoor,exitDoor])for(let s of [-1,1]){
  let mesh=buildDoor(s);near.add(mesh);doors.push({mesh,s,z})
 }
 let led=signage(parked?0:line);
 card(near,led,0,2.686,-4.198,1.873,.255,PI);
 card(near,led,0,2.429,4.275,1.546,.202);
 let screen=card(near,led,0,2.501,-2.586,1.111,.267);
 let badge=sign('南方科技大学','SUSTech',{bg:'#ebece9',color:'#19423f',pixels:384,ratio:5.28});
 card(near,badge,0,.808,-4.331,.895,.153,PI);
 let route=sign('校 园 巴 士　'+line+' 路','CAMPUS SHUTTLE',{bg:'#e5eeeb',color:'#103a38',pixels:384,ratio:4.21});
 card(near,route,.347,1.211,-4.251,.574,.137,PI);
 let tag=sign('南科  '+line+String(n+1).padStart(3,'0'),'',{bg:'#efbb47',color:'#191b1b',ratio:3.93,pixels:256});
 card(near,tag,0,.476,-4.367,.454,.119,PI);card(near,tag,0,.496,4.312,.454,.119);
 card(near,sign('安全出口','EMERGENCY EXIT',{bg:'#066451',color:'#ffffff',ratio:3,pixels:256}),0,2.342,3.983,.427,.15,PI);
 for(let z of [driverDoor,exitDoor]){
  let k=z===driverDoor?'前门上车':'后门下车';
  card(near,sign(k,'',{color:'#f3c74b',bg:'#13181d',ratio:4.6,weight:500,pixels:192}),1.217,2.649,z,.705,.14,PI/2)
 }
 let headlamps=solid('校巴 · 前照',b=>{
   for(let s of [-1,1])for(let j of [0,1]){
    b.rod('white',[s*(.714+.146*j),.655+.019*j,-4.359+.016*j],[s*(.714+.146*j),.655+.019*j,-4.371+.016*j],.041,0xfffce5,11)
   }
 },standard('busHeadlamp',0xffffee,.34,.07,{emissive:0xfff4d5,emissiveIntensity:2.9}));
 let tail=solid('校巴 · 刹车指示',b=>{
  for(let s of [-1,1])b.box('white',s*1.018,1.208,4.358,.14,.146,.02);
  b.box('white',0,2.831,4.279,.972,.067,.019)
 },standard('busStopLamp',0xb32013,.34,.07,{emissive:0xf9210b,emissiveIntensity:2.7}));
 near.add(headlamps,tail);
 let fade=D.mats.contact;
 let shadow=card(root,fade,0,.051,0,4.71,11.92);shadow.rotation.x=-PI*.5;shadow.renderOrder=1;
 function pose(bus,dist,dt=0){
  if(dist<129||bus.rider)wipers.advance(dt);
  // Three tests visibility with === false. A null occupant must not keep a stale near shell on screen.
  let detail=dist<129||!!bus.rider;
  near.visible=detail;far.visible=!detail;cab.visible=dist<80||!!bus.rider;
  headlamps.visible=!parked&&(U.night.value>.052||U.wet.value>.24);
  tail.visible=bus.accel<-.331||bus.dwell>0;
  let shake=Math.sin(bus.distance*1.916)*Math.min(.0047,bus.speed*.000698);
  car.position.y=shake;
  car.rotation.x=.0032*bus.accel;
  car.rotation.z=-.0087*bus.curve*bus.speed*bus.speed;
  for(let {mesh,frame,side,z}of wheels){
   frame.visible=detail;
   if(!detail)continue;
   frame.rotation.y=z<0?-Math.atan(4.35*bus.curve/(1-side*1.048*bus.curve)):0;
   mesh.rotation.order='XYZ';mesh.rotation.x=-bus.distance/wheelR
  }
  for(let {mesh,s,z} of doors){
   let a=bus.door;
   mesh.position.set(1.18+.144*Math.sin(a*PI*.78),0,z+s*(.301+.6*a));
  }
  if(bus.hud){
   let k=bus.dwell>0?bus.docked:bus.next;
   let target=bus.stops[k];
   if(target){
    let key=k+'/'+(bus.dwell>0);
    if(bus.hud!==key){bus.hud=key;screen.material=destination(bus.line,target.name,bus.dwell>0)}
   }
  }
 }
 return {root,car,near,cab,ext,doors,wheels,screen,pose,wipers}
}

