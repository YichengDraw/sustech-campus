// Virtual recording room and edit suite, SUSTech-2017-110.
import {P,deck as d,upper as u,linen,straw,soffit,slate,ink,al,ochre} from './frame.js';
import {turn,chair,desk,notes,board,shelving,spots} from './common.js';
import {lerp} from './fabric.js';
const half=P*.5,F=u-.28;

// The 2018 MOOC Centre photographs (CHER, printed p.96) document the rig,
// colour and furniture. Camera controls and dimensions are approximations.
// The preview frustums start just in front of the three physical lenses.
const black=0x1b1d20,iron=0x353a3d,rubber=0x111316,alloy=0x959c9c,lock=0xa6432b;
function cameraRig(k,x,z,a,number,compact=false){
 const f=turn(k,x,z,a),s=compact?.748:1,h=compact?1.37:1.463;
 const p=(x,y,z)=>f.at(s*x,d+h+s*y,s*z);
 const box=(x,y,z,w,l,t,c,id='edge')=>f.box(id,s*x,d+h+s*y,s*z,s*w,s*l,s*t,c);
 const cyl=(u,v,r,c,n=8)=>k.beam('edge',p(...u),p(...v),s*r,c,1,n);
 const plate=(y,H,r,c)=>cyl([0,y,0],[0,H,0],r,c,16);
 const pole=(u,v,r,c)=>k.beam('edge',u,v,s*r,c);
 const apex=h-.295*s;
 // Two-stage legs with spreaders, twin upper tubes, lever locks and rubber shoes.
 for(let i=0;i<3;i++){
  const t=i*2*P/3,X=Math.sin(t),Z=Math.cos(t),radius=compact?(i?.331:.262):.483;
  const leg=(r,off=0)=>{let l=lerp(radius,s*.068,r);return f.at(l*X+off*Z*s,d+lerp(.048*s,apex,r),l*Z-off*X*s)};
  const foot=f.at(X*radius,d+.004,Z*radius);
  pole(foot,leg(.015),.035,rubber);
  pole(leg(.011),leg(.454),.016,alloy);
  pole(leg(.39),leg(.882),.024,iron);
  for(let side of [-1,1])pole(leg(.607,.025*side),leg(1,.025*side),.013,black);
  for(let r of [.055,.388,.603,.926]){
   pole(leg(r-.016),leg(r+.014),r<.6?.029:.042,black);
   if(r>.3&&r<.7)pole(leg(r,-.042),leg(r,.043),.012,r<.5?lock:alloy)
  }
  pole(leg(.264),f.at(0,d+apex*.313),.011,slate);
  pole(leg(.249),leg(.279),.024,black);
  pole(leg(.997,-.042),leg(.997,.042),.021,iron);
  pole(leg(.997,.042),leg(.997,.047),.012,alloy);
  if(!compact)k.shadow(foot[0],foot[2],d,.149,.149)
 }
 pole(f.at(0,d+apex*.292),f.at(0,d+apex*.341),.042,black);
 // Bowl, pan ring, tilt bearings, quick-release plate and rear pan bar.
 for(let [y,H,r,c]of [[-.321,-.269,.08,iron],[-.269,-.249,.067,black],[-.249,-.238,.073,lock],[-.238,-.212,.074,iron],[-.212,-.196,.067,rubber]])plate(y,H,r,c);
 box(0,-.171,0,.121,.077,.119,black);
 cyl([-.08,-.167,0],[.08,-.167,0],.052,iron,16);
 for(let j of [-1,1]){
  cyl([j*.08,-.167,0],[j*.093,-.167,0],.035,rubber,16);
  cyl([j*.093,-.167,0],[j*.097,-.167,0],.019,alloy);
  box(j*.099,-.167,0,.007,.011,.037,iron)
 }
 box(0,-.119,0,.113,.028,.216,slate);
 box(0,-.098,.009,.109,.015,.253,black);
 box(.066,-.119,.052,.025,.014,.071,lock);
 const bar=number===1?1:-1;
 cyl([bar*.075,-.163,0],[bar*.139,-.195,-.119],.012,iron);
 cyl([bar*.139,-.195,-.119],[bar*.18,-.255,-.368],.009,alloy);
 cyl([bar*.164,-.231,-.269],[bar*.187,-.265,-.397],.019,rubber);
 // A cast body with chamfered shoulders and a rear battery pack.
 const profile=[[-.09,-.064],[-.068,-.09],[.066,-.09],[.09,-.066],[.09,.061],[.066,.081],[-.064,.081],[-.09,.056]];
 for(let i=0;i<8;i++){
  let [u,v]=profile[i],[U,V]=profile[(i+1)%8];
  k.face('edge',p(u,v,-.154),p(U,V,-.154),p(U,V,.091),p(u,v,.091),i%2?iron:0x282d30);
  for(let Z of [-.154,.091]){
   const m=p(0,0,Z),n=p(u,v,Z),o=p(U,V,Z);
   k.face('edge',m,...(Z>0?[n,o,o]:[o,n,n]),black)
  }
 }
 box(0,-.004,-.165,.147,.142,.023,rubber);
 box(0,-.002,-.204,.116,.134,.067,iron);
 box(0,.01,-.24,.091,.067,.005,black);
 for(let i=0;i<5;i++)box((i-2)*.013,.023,-.243,.008,.013,.002,i>2?slate:0x98ca92);
 for(let j of [-1,1]){
  box(j*.092,-.019,-.024,.007,.078,.193,black);
  for(let i=0;i<8;i++)box(j*.092,.039,-.117+i*.009,.005,.027,.004,rubber);
  for(let i=0;i<3;i++){
   const z=-.092+i*.048;
   cyl([j*.095,-.029,z],[j*.104,-.029,z],.014,slate);
   cyl([j*.104,-.029,z],[j*.107,-.029,z],.01,black);
   box(j*.108,-.023,z,.002,.007,.002,linen);
   box(j*.098,-.001,z,.006,.009,.022,i===2?lock:alloy)
  }
  box(j*.097,-.018,.046,.006,.052,.031,slate);
  for(let i=0;i<3;i++)box(j*.102,-.034+i*.016,.046,.005,.009,.022,i===1?0x91723f:black);
  // Camera ID is legible on both flanks, including the 05 tracking shot.
  box(j*.092,.044,.048,.005,.041,.046,linen);
  const id=['bc','abged','abgcd'][number-1];
  for(let m of id){
   let b='afgbecd'.indexOf(m),r=[0,1,2,1,3,3,4][b],q=[0,-1,0,1,-1,1,0][b];
   box(j*.095,.044+(2-r)*.007,.048-j*q*.009,.002,q?.014:.003,q?.003:.021,black)
  }
 }
 // Lens mount, zoom / focus grips, witness markings, glass and a flared hood.
 for(let [z,Z,r,c]of [[.088,.107,.077,slate],[.107,.114,.072,alloy],[.114,.148,.067,black],[.148,.159,.068,iron],[.159,.199,.072,rubber],[.199,.204,.073,lock],[.204,.219,.069,slate],[.219,.262,.074,black],[.262,.272,.076,iron],[.272,.277,.068,rubber]]){
  cyl([0,0,z],[0,0,Z],r,c,16)
 }
 for(let i=0;i<16;i++){
  const t=P*i/8;
  const ring=(z,r)=>p(Math.cos(t)*r,Math.sin(t)*r,z);
  if(!compact)for(let [z,Z,r]of [[.164,.194,.072],[.221,.259,.074]])k.beam('edge',ring(z,r),ring(Z,r),.0022,iron);
  k.beam('edge',ring(.205,.069),ring(i%4?.212:.218,.069),.0014,i%4?alloy:0xf3db86)
 }
 for(let [z,Z,r,c]of [[.277,.28,.056,0x304553],[.28,.281,.044,0x1c2430],[.281,.282,.032,0x151e1f]])k.beam('opaque',p(0,0,z),p(0,0,Z),r*s,c,1,16);
 box(0,0,.264,.151,.145,.006,black);
 box(.021,.023,.283,.015,.006,.001,0x758da2,'opaque');
 box(.031,.023,.283,.003,.006,.001,0x55667c,'opaque');
 for(let i=0;i<4;i++){
  let edge=(j,t)=>p((j%4<2?1:-1)*(.075+t*.032),(j%4===1||j%4===2?1:-1)*(.074+t*.011),.266+t*.086);
  const A=edge(i,0),B=edge(i+1,0),C=edge(i+1,1),D=edge(i,1);
  k.face('edge',A,B,C,D,iron);k.face('edge',D,C,B,A,rubber);
  pole(C,D,.004,black)
 }
 // Bridge handle, top tally, tiltable rear finder, pivot and signal cable.
 for(let z of [-.106,.038])box(0,.106,z,.034,.056,.035,iron);
 box(0,.133,-.047,.046,.026,.222,black);
 box(0,.134,.066,.037,.019,.009,number===1?0xb93929:0x7eb99e,number===1?'edge':'signal');
 cyl([0,.127,-.069],[0,.174,-.069],.014,iron);
 box(0,.203,-.075,.166,.106,.029,black);
 box(0,.203,-.059,.138,.082,.007,iron);
 for(let i=0;i<6;i++)box(0,.18+i*.009,-.054,.098,.004,.004,black);
 for(let j of [-1,1])box(j*.081,.204,-.108,.005,.108,.044,iron);
 box(0,.256,-.108,.166,.006,.044,black);
 box(0,.204,-.091,.146,.082,.002,0x24343d,'opaque');
 box(.054,.23,-.093,.007,.004,.001,0xb74930);
 box(0,.204,-.093,.014,.001,.001,alloy);
 box(0,.204,-.093,.001,.014,.001,alloy);
 for(let j of [-1,1]){
  box(.061*j,.204,-.093,.001,.064,.001,alloy);
  box(0,.204+j*.032,-.093,.122,.001,.001,alloy)
 }
 const cable=[[.079,.191,-.071],[.108,.169,-.077],[.115,.109,-.108],[.099,.074,-.151],[.069,.054,-.178],[.069,.042,-.157]];
 for(let i=1;i<cable.length;i++)cyl(cable[i-1],cable[i],.0035,rubber);
 cyl([.069,.042,-.151],[.069,.042,-.173],.008,alloy);
 if(!compact){
  k.shadow(x,z,d,1.164,1.139);k.collision(x,d+.643,z,.419,1.283,.419)
 }
}

// The rig appears at the top of both 2018 MOOC Centre photographs (CHER,
// printed p.96). Track lengths and fixture positions are estimated. The
// blackout ceiling is screened with a square metal mesh and recessed lamps.
function lightingGrid(k,xs,zs){
 const {box,beam}=k;
 const x0=12.129,x1=26.367,z0=30.103,z1=38.753,cx=(x0+x1)*.5,cz=(z0+z1)*.5;
 const frame=0x626c70;
 for(let i=0;i<=115;i++){
   const x=lerp(x0,x1,i/115);
   box('edge',x,d+3.792,cz,i%5?.009:.018,.022,z1-z0,i%5?0x616968:0x535a5e)
 }
 for(let j=0;j<=70;j++){
   const z=lerp(z0,z1,j/70);
   box('edge',cx,d+3.796,z,x1-x0,.017,j%5?.009:.018,j%5?0x616968:0x535a5e)
 }
 // White circular work lights recessed between the dark tracks.
 for(let x of [15.064,18.293,21.512,24.728])for(let z of [31.912,34.184,36.611]){
   if(x<16&&z>36.5)continue;
   const disc=(l,h,r,c,mat='edge')=>beam(mat,[x,d+l,z],[x,d+h,z],r,c,1,16);
   disc(3.756,3.785,.218,iron);
   disc(3.747,3.758,.201,0x78817f);
   disc(3.744,3.749,.178,0xeef4f5,'glow')
 }
 for(let x of xs){
   box('metal',x,d+3.686,cz,.044,.086,z1-z0,iron);
   for(let s of [-1,1])box('edge',x,d+3.686+s*.045,cz,.121,.014,z1-z0,frame);
   for(let z of zs){
     box('edge',x,d+3.763,z,.083,.139,.083,iron);
     box('edge',x,d+3.631,z,.175,.026,.148,black)
   }
 }
 for(let z of zs){
   box('metal',cx,d+3.574,z,x1-x0,.085,.036,iron);
   for(let s of [-1,1])box('edge',cx,d+3.574+s*.041,z,x1-x0,.015,.116,frame)
 }
 // Cable trays and edge returns of the side-wall tracks.
 for(let z of [30.19,38.663]){
   box('metal',cx,d+3.568,z,x1-x0,.097,.051,iron);
   for(let i=0;i<3;i++)box('edge',cx,d+3.513-i*.035,z,x1-x0,.021,.033,0x606967);
   for(let x of xs)box('edge',x,d+3.492,z,.047,.141,.045,black)
 }
}
// Both pairs of opposing arms meet at each hinge, unlike a hanging chain.
function pantograph(k,f,h){
 const top=d+3.442,l=h+.204;
 const steps=Math.max(2,Math.round((top-l)/.126)),a=.102,inc=(l-top)/steps;
 f.box('edge',0,d+3.503,0,.312,.052,.141,iron);
 f.box('edge',0,d+3.461,0,.239,.042,.074,black);
 f.box('edge',0,l-.018,0,.237,.035,.09,iron);
 for(let i=0;i<steps;i++){
   const y=top+(i+.5)*inc;
   for(let j of [-1,1])for(let s of [-1,1]){
     const t=.049*j+.0095*s;
     // Thin, flat scissor arms with a dark face and brighter folded edge.
     const A=f.at(-a*s,y-.5*inc,t),B=f.at(a*s,y+.5*inc,t);
     const C=f.at(a*s,y+.5*inc+.023,t),D=f.at(-a*s,y-.5*inc+.023,t);
     k.face('edge',A,B,C,D,0x42484b);
     k.face('edge',D,C,B,A,0x373d43)
   }
   f.box('edge',0,y+.011,0,.023,.023,.137,0x7b8180)
 }
 for(let side of [-1,1])for(let i=0;i<=steps;i++){
   const y=top+i*inc+.011;
   f.box('edge',side*a,y,0,.019,.019,.139,0x595d60)
 }
}
// Painted equipment numbers on the photographed yokes. Each character is
// batched with the black metal work to avoid another texture or draw call.
function rigTag(k,f,x,y,z,n){
 const edge=(u,v,w,h)=>k.face('edge',f.at(u,y+v,z),f.at(u+w,y+v,z),f.at(u+w,y+v+h,z),f.at(u,y+v+h,z),0xecece5);
 f.box('edge',x,y,z-.012,.144,.094,.022,0x191e22);
 const digits={1:'bc',2:'abdeg',4:'bcfg',5:'acdfg',7:'abc',8:'abcdefg'};
 for(let i=0;i<2;i++){
   const l=x-.048+.054*i;
   for(let s of digits[String(n)[i]]){
    const a='adg'.indexOf(s);
    if(a>=0)edge(l+.004,[.026,-.033,-.004][a],.029,.007);
    else edge(l+('bc'.includes(s)?.03:0),'bf'.includes(s)?-.001:-.03,.007,.03)
   }
 }
}
function studioLights(k){
 const frameTone=0x596265;
 const xs=[13.548,16.638,19.856,23.067,25.849],zs=[30.971,33.062,35.313,37.937];
 lightingGrid(k,xs,zs);
 // Row, travel along rail, height of pivot, subject on stage, reference
 // number when readable. 'pin' is a narrow fresnel instead of a soft panel.
 const fixtures=[
   [0,14.312,2.985,12.469,31.537],[0,16.541,2.703,14.282,32.162,52],
   [0,19.331,2.921,19.314,32.273,48],[0,21.701,2.756,20.921,31.659,47],
   [0,24.771,2.896,19.854,32.364,0,true],
   [1,14.179,3.058,12.285,32.955],[1,15.068,2.811,15.905,33.481,0,true],
   [1,16.963,2.896,19.367,31.52],[1,19.607,2.631,20.157,31.257,51],
   [1,22.214,2.785,20.394,31.402],[1,24.672,3.005,21.371,34.747],
   [2,14.138,3.069,12.389,34.761],[2,15.15,2.718,13.546,33.579,0,true],
   [2,17.891,2.698,19.308,37.196],[2,20.753,2.771,19.635,37.212],
   [2,23.265,2.884,24.433,34.92],[2,25.681,3.052,23.482,34.272,0,true],
   [3,17.693,2.747,15.518,35.126,0,true],[3,20.349,2.806,19.332,37.482],
   [3,22.778,2.753,21.401,37.137],[3,25.243,2.996,21.345,36.631,0,true]
 ];
 for(const [row,x,cy,tx,tz,id,pin] of fixtures){
   const z=zs[row],h=d+cy;
   // Aim fixtures independently at the backdrop, lectern or interview seats.
   const yaw=Math.atan2(tx-x,tz-z),pitch=-Math.min(1.083,Math.atan2(Math.hypot(tx-x,tz-z),cy-1.253));
   const c=Math.cos(pitch),s=Math.sin(pitch),f=turn(k,x,z,yaw);
   const at=(u,y,t)=>f.at(u,h+y*c-t*s,y*s+t*c);
   const body=(x,y,z,w,l,r,C)=>k.shape('edge','box',at(x,y,z),[w,l,r],C,yaw,pitch);
   const lift=turn(k,x,z);
   pantograph(k,lift,h+.043);
   const width=pin?.154:.339;
   f.box('edge',0,h+.227,0,2*width+.027,.029,.045,0x25292a);
   for(let j of [-1,1]){
     f.box('edge',j*width,h+.106,0,.027,.231,.043,iron);
     k.beam('edge',at(j*(width-.035),0,0),at(j*(width+.032),0,0),.026,frameTone);
     k.beam('edge',at(j*(width+.029),0,0),at(j*(width+.041),0,0),.017,black)
   }
   if(id)rigTag(k,turn(k,x,z,half),0,h+.284,.129,id);
   // Flexible tails hang in a loop and terminate at the ballast.
   const path=[lift.at(.139,d+3.494,.058),f.at(width+.035,h+.408,-.027),f.at(width+.053,h+.222,-.124),f.at(width+.024,h+.109,-.211),at(width-.117,.107,-.052)];
   for(let i=1;i<path.length;i++)k.beam('edge',path[i-1],path[i],.0068,0x161a1e);
   if(pin){
     const tube=(l,r,R,C,key='edge')=>k.beam(key,at(0,l,0),at(0,r,0),R,C,1,key==='glow'?16:12);
     tube(-.112,.129,.114,0x30373b);
     tube(-.128,-.104,.123,0x535960);
     tube(-.133,-.128,.093,0xfaf8f3,'glow');
     for(let n=0;n<4;n++)tube(-.062+.042*n,-.054+.042*n,.119,black);
     body(0,.148,0,.123,.037,.137,black)
   }else{
     body(0,0,0,.614,.121,.364,0x262a2c);
     body(0,.076,0,.422,.049,.211,iron);
     body(.067,.102,-.018,.112,.004,.045,0x7c8381);
     for(let u of [-.176,.155])for(let j=0;j<5;j++)body(u,.102,.079-j*.025,.046,.005,.011,0x171a1c);
     for(let j of [-1,1])body(0,-.062,j*.17,.613,.014,.018,frameTone);
     // A closed diffuser gives one complete six-face fitting to the light
     // volume exporter. Its tilted underside also feeds the area-light bake.
     const panel=y=>[at(-.283,y,-.155),at(.283,y,-.155),at(.283,y,.155),at(-.283,y,.155)];
     const low=panel(-.063),high=panel(-.06255),white=0xf4f7f8;
     k.face('glow',...low,white);k.face('glow',...high.slice().reverse(),white);
     for(let n=0;n<4;n++){
       let m=(n+1)%4;
       k.face('glow',low[n],high[n],high[m],low[m],white)
     }
   }
   for(let l=0;l<4;l++){
     const corner=(m,t)=>at((m%4<2?1:-1)*((pin?.121:.297)+t*.089),-(pin?.131:.064)-.136*t,(m%4===1||m%4===2?1:-1)*((pin?.121:.17)+t*.082));
     const A=corner(l,0),B=corner(l+1,0),C=corner(l+1,1),D=corner(l,1);
     k.face('edge',A,B,C,D,black);k.face('edge',D,C,B,A,0x434a4e)
   }
 }
}

function cyclorama(k){
 const floor=d+.102,x0=12.201,z0=30.259,z1=36.558,r=.537,B=0x40c96b;
 const mat=k.mat.chroma=k.mat.inside.clone();
 mat.name='二教 · 演播室绿幕';mat.roughness=.94;mat.emissive.setHex(0x267d43);
 k.rect('chroma',12.12,30.142,16.096,36.631,floor,0x53c872,true,.097);
 k.wall(x0,z0+r,x0,z1-r,floor+r,d+3.615,B,.042,'chroma',false);
 const arc=i=>i*half/12;
 for(let i=0;i<12;i++){
  const pt=(t,z)=>[x0+r-Math.cos(t)*r,floor+r-Math.sin(t)*r,z],a=arc(i),b=arc(i+1);
  k.face('chroma',pt(b,z1-r),pt(b,z0+r),pt(a,z0+r),pt(a,z1-r),B);
  for(let [z,s]of [[z0,1],[z1,-1]]){
   const f=(t,v=0)=>[x0+r-Math.cos(t)*Math.cos(v)*r,floor+r-Math.sin(v)*r,z+s*r*(1-Math.sin(t)*Math.cos(v))];
   const quad=(p,q,u,v)=>s>0?k.face('chroma',p,q,u,v,B):k.face('chroma',v,u,q,p,B);
   const top=t=>[f(t)[0],d+3.615,f(t)[2]],edge=t=>[16.018,...f(half,t).slice(1)];
   quad(f(a),f(b),top(b),top(a));
   quad(f(half,a),f(half,b),edge(b),edge(a));
   for(let j=0;j<12;j++)quad(f(a,arc(j)),f(a,arc(j+1)),f(b,arc(j+1)),f(b,arc(j)))
  }
 }
 for(let z of [z0,z1]){
  k.wall(x0+r,z,16.018,z,floor+r,d+3.615,B,.042,'chroma',false);
  for(let j=0;j<12;j++){
   const s=z===z0?1:-1;
   const curve=t=>[16.023,floor+r-r*Math.sin(t),z+s*r*(1-Math.cos(t))];
   const C=[16.023,floor,z],A=curve(arc(j)),D=curve(arc(j+1));
   k.face('chroma',C,...(s>0?[A,D,D]:[D,A,A]),B)
  }
 }
}

// A short seminar seating bank leaves the broadcast cameras, both doors
// and the recording walkthrough clear. Slotted shell and chrome sled frame.
function audience(k){
 for(let i=0;i<2;i++)for(let j=0;j<4;j++){
  const x=22.933+i*.923+.029*Math.sin(j*5+i),z=31.714+j*.702+.041*i,a=half+.042*Math.sin(i+4*j);
  const f=turn(k,x,z,a),at=(u,y,t)=>f.at(u,d+y,t);
  const wire=(p,q)=>k.beam('edge',p,q,.009,alloy);
  for(let s of [-1,1]){
   const c=s*.221;
   wire(at(c,.015,.268),at(c,.015,-.215));
   wire(at(c,.015,-.215),at(c,.404,-.182));
   wire(at(c,.404,-.182),at(c,.404,.19));
   wire(at(c,.404,.19),at(c,.015,.268));
   wire(at(c,.39,.19),at(c*.951,.63,.226))
  }
  for(let q of [-1,1])wire(at(-.224,.404,q*.159),at(.224,.404,q*.159));
  k.shape('fabric','cushion',at(0,.438,0),[.454,.06,.436],j%2?0xd53c31:0xca332e,a);
  const curve=(t,v)=>at(t*(.221-v*.011),.459+.422*v+.022*t*t,.224+.061*v-.044*t*t);
  const strip=(u,U,v,V,w,W)=>{
   const A=curve(u,v),B=curve(U,V),C=curve(U,W),D=curve(u,w);
   k.face('edge',A,B,C,D,0xd3d2ce);k.face('edge',D,C,B,A,linen)
  }
  for(let n=-6;n<6;n++){
   const u=n/6,U=(n+1)/6;
   if(n>=-2&&n<2){
    const cut=t=>.048*Math.sqrt(Math.max(0,1-9*t*t));
    strip(u,U,0,0,.913-cut(u),.913-cut(U));strip(u,U,.913+cut(u),.913+cut(U),1,1)
   }else strip(u,U,0,0,1,1)
  }
  f.solid(0,d+.36,.066,.45,.751,.44);
  k.seat(x,d+.468,z,-a,'演播室旁听席');k.shadow(x,z,d,.732,.675,a)
 }
}
// A confidence monitor faces the presenter. The wheeled return screen faces the class.
function studioMonitors(k){
 const f=turn(k,17.621,32.624,-half);
 k.screen(f,0,d+1.411,0,.521,.293,3);
 f.box('edge',0,d+1.367,-.041,.184,.093,.044,iron);
 f.box('edge',0,d+1.204,-.032,.524,.027,.286,black);
 k.beam('edge',f.at(0,d+.114,-.042),f.at(0,d+1.381,-.042),.022,iron);
 for(let i=0;i<3;i++){
  const t=i*P*2/3,U=.311*Math.sin(t),Z=.311*Math.cos(t);
  k.beam('edge',f.at(U,d+.018,Z),f.at(0,d+.512,-.042),.014,iron);
  k.beam('edge',f.at(U*.724,d+.157,Z*.724-.012),f.at(0,d+.228,-.042),.007,slate)
 }
 f.solid(0,d+.653,0,.332,1.308,.311);
 k.shadow(17.621,32.624,d,.81,.793);
 const m=turn(k,17.883,31.163,half+.179);
 k.screen(m,0,d+1.367,0,1.369,.77,0);
 m.box('edge',0,d+.954,-.019,1.408,.031,.083,slate);
 for(let side of [-1,1]){
  m.box('edge',.328*side,d+.638,-.065,.054,1.13,.047,black);
  m.box('edge',.328*side,d+.081,-.014,.081,.055,.641,iron);
  for(let j of [-1,1])k.beam('edge',m.at(.328*side-.018,d+.034,.253*j),m.at(.328*side+.018,d+.034,.253*j),.034,black)
 }
 m.box('edge',0,d+.768,-.024,.726,.03,.327,slate);
 m.box('edge',0,d+.239,-.062,.684,.063,.039,iron);
 m.solid(0,d+.736,-.024,1.392,1.431,.27);k.shadow(17.883,31.163,d,1.379,.781,half)
}


// The host desk follows one circular arc, including the recessed toe kick,
// the thin inlay, and the overhanging writing surface.
function hostDesk(k){
 const p=(t,r,y)=>[20.25+Math.sin(t)*r,d+y,30.397+Math.cos(t)*r];
 const strip=(a,b,v,w,c)=>{
  const [r,y]=v,[R,Y]=w;
  k.face('edge',p(a,r,y),p(b,r,y),p(b,R,Y),p(a,R,Y),c)
 };
 const shell=[[1.53,.006],[1.917,.006],[1.917,.071],[1.981,.083],[1.996,.548],[2.003,.552],[2.005,.583],[1.996,.587],[2.003,.804],[2.061,.815],[2.067,.862],[2.057,.875],[1.434,.875],[1.425,.866],[1.425,.815],[1.53,.803]];
 const colors=[iron,0x45494b,0x989892,0xc8c9c7,al,0x28767d,al,0xcdcece,0x979696,linen,straw,linen,straw,linen,al,0xb0ada9];
 const N=28,theta=.782;
 for(let n=0;n<N;n++){
  let a=theta*(n*2/N-1),b=theta*((n+1)*2/N-1);
  for(let i=0;i<shell.length;i++)strip(a,b,shell[i],shell[(i+1)%shell.length],colors[i]);
 }
 for(let j of [-1,1]){
  const t=theta*j;
  for(let i=0;i<shell.length;i++){
   const A=p(t,...shell[i]),B=p(t,...shell[(i+1)%shell.length]),C=p(t,1.73,.431);
   k.face('edge',C,...(j>0?[B,A,A]:[A,B,B]),0xd4d4d2)
  }
  const f=turn(k,20.25+j*.578,32.018,-j*.289);
  f.box('edge',.069,d+.88,0,.209,.008,.247,linen);
  for(let i=0;i<6;i++)f.box('edge',.048,d+.885,-.048+i*.021,.12,.001,.003,0x808588);
  f.box('edge',-.125,d+.886,.064,.092,.021,.115,iron);
  const a=f.at(-.125,d+.895,.064),b=f.at(-.125,d+1.036,.046),c=f.at(-.1,d+1.112,-.085);
  k.beam('edge',a,b,.005,black);k.beam('edge',b,c,.005,black);
  k.beam('edge',c,f.at(-.095,d+1.126,-.109),.012,rubber);
 }
}


function mixDesk(k,f,y){
 const m=k.mat.fader=k.mat.edge.clone();
 m.name='二教 · 导播调音台';
 m.map=k.materials.make('调音台刻度',896,480,(g,W,H)=>{
  g.fillStyle='#44484b';g.fillRect(0,0,W,H);
  g.textAlign='center';g.font='bold 17px sans-serif';
  for(let i=0;i<10;i++){
   const p=94+78*i;
   g.fillStyle='#34373a';g.fillRect(p-36,54,72,398);
   g.fillStyle='#d5d7d3';g.fillText('CH '+(i+1),p,31);
   for(let j=0;j<=20;j++){
    const Y=78+j*14;
    g.fillStyle='#c2c5c3';g.fillRect(p-26,Y,j%4?8:13,2);
    g.fillStyle=j>8?'#74b79a':j>2?'#e7ab56':'#bb6250';
    g.fillRect(p+18,Y,8,8)
   }
   g.fillStyle='#e3e4df';g.fillText('ON',p,442)
  }
 },false);
 f.box('edge',0,y+1.547,-.208,.715,.131,.053,rubber);
 f.box('edge',0,y+1.474,-.208,.286,.056,.051,iron);
 for(let i=-1;i<=1;i++){
  const w=i*.904;
  f.box('edge',w,y+.977,-.257,.084,.411,.074,slate);
  f.box('edge',w,y+.762,-.264,.329,.021,.217,iron);
  f.box('dark',w,y+1.221,-.21,.841,.493,.064,0x181d20);
  f.box('edge',w,y+.997,-.176,.827,.006,.004,slate);
  f.box('signal',w+.351,y+.984,-.176,.012,.004,.003,0x92a698);
  if(i)k.screen(f,w,y+1.222,-.189,.794,.445,i===1?0:3,false);
  f.box('edge',w,y+.776,.191,.712,.048,.379,iron);
  for(let j of [-1,1])f.box('edge',w+j*.352,y+.779,.191,.019,.054,.378,black);
  const p=(u,z)=>f.at(w+u,y+.801,z);
  k.face('fader',p(-.356,.38),p(.356,.38),p(.356,.002),p(-.356,.002));
  for(let j=0;j<10;j++){
   const u=w-.281+j*.062,t=.113+k.rnd()*.153;
   f.box('dark',u,y+.802,.171,.011,.006,.24,rubber);
   f.box('edge',u,y+.814,t,.034,.021,.042,j===9?0x9e4138:0xb9b8af);
   f.box('edge',u,y+.825,t,.033,.002,.004,black);
   f.box('edge',u,y+.806,.32,.036,.012,.029,rubber);
   f.box((j+2*i)%4?'signal':'edge',u,y+.813,.32,.029,.008,.022,(j+2*i)%4?0x4c9d84:0x586467);
   k.beam('edge',f.at(u,y+.8,.038),f.at(u,y+.823,.038),.014,black);
   f.box('edge',u,y+.824,.035,.002,.001,.012,j===9?lock:linen)
  }
 }
}

// The MOOC Centre photograph (CHER 2018, printed p. 96) shows a grey
// acoustic door with a light surround, exit sign and twin emergency heads.
// This model retains the walkable opening, two coupled hinges and the existing latch height.
function soundDoor(k,doors){
 const {T}=k,f=turn(k,16.115,37.77,half);
 const cover=0xc6c7bc,seal=0x343d40,metal=0x969e9f;
 // The fixed compression stops stay inside the original 78 mm jambs.
 for(const side of [-1,1]){
  for(const j of [-1,1]){
   f.box('edge',j*.746,d+1.213,side*.13,.081,2.421,.029,cover);
   f.box('edge',j*.69,d+1.201,side*.108,.033,2.395,.03,seal);
   f.box('edge',j*.783,d+1.213,side*.135,.004,2.421,.024,metal)
  }
  f.box('edge',0,d+2.43,side*.13,1.573,.073,.029,cover);
  f.box('edge',0,d+2.392,side*.11,1.385,.027,.028,seal)
 }
 for(const door of doors){
  const x=Math.abs(door.offset[0]),w=door.size[0],hand=Math.sign(door.offset[0]);
  const plate=(u,...args)=>k.box('edge',hand*u,...args);
  k.under(door.pivot,()=>{
   for(const side of [-1,1]){
    // Both seals, the pull plate and its lock cylinder rotate with the leaf.
    for(const j of [-1,1]){
     plate(x+j*(x-.033),1.253,side*.035,.047,2.232,.005,seal);
     plate(x+j*(x-.061),1.253,side*.036,.009,2.232,.006,metal);
     plate(x,1.254+j*1.088,side*.035,w-.111,.053,.005,seal)
    }
    plate(x,2.308,side*.036,w-.122,.01,.006,metal);
    plate(x,.083,side*.044,w-.033,.131,.004,0x626c6f);
    plate(w-.123,1.05,side*.04,.093,.269,.008,0x40494b);
    plate(w-.123,.979,side*.073,.027,.034,.006,al);
    plate(w-.123,.979,side*.077,.005,.02,.003,seal)
   }
  });
 }
 // Separate power supply. The sign stays legible with the studio lights off.
 const y=d+3.017;
 f.box('edge',.18,y,.151,.411,.164,.058,0x393f3f);
 const map=k.materials.make('演播室疏散指示',384,132,(c,w,h)=>{
  c.fillStyle='#04703e';c.fillRect(0,0,w,h);
  c.lineWidth=3;c.strokeStyle=c.fillStyle='#c6ffcc';c.strokeRect(5,5,w-10,h-10);
  c.fillRect(36,26,43,80);c.fillRect(20,103,94,5);
  c.fillStyle='#04703e';c.fillRect(49,48,30,58);
  c.strokeStyle=c.fillStyle='#ceffd2';
  c.beginPath();c.arc(83,39,9,0,P*2);c.fill();
  c.lineWidth=8;c.lineCap='round';c.lineJoin='round';
  for(const pts of [[[53,67],[63,52],[77,53],[89,65],[104,65]],[[77,53],[65,75],[83,79],[93,99]],[[65,75],[58,94],[44,94]]]){
   c.beginPath();for(const [i,p] of pts.entries())i?c.lineTo(...p):c.moveTo(...p);c.stroke()
  }
  c.textAlign='center';c.font='bold 53px "PingFang SC","Noto Sans CJK SC",sans-serif';
  c.fillText('安全出口',246,69,224);c.font='bold 32px Arial,sans-serif';c.fillText('E X I T',246,111)
 },false);
 k.mat.studioExit=new T.MeshBasicMaterial({name:'二教 · 演播室疏散灯',toneMapped:false,map});
 f.side('studioExit',-.014,.374,y-.067,y+.067,.181);
 f.box('edge',.572,y,.154,.314,.149,.068,0xc5c8c3);
 f.box('edge',.572,y,.189,.275,.114,.004,0xb1b7b7);
 f.box('edge',.572,y,.192,.169,.016,.004,0x889899);
 f.box('edge',.69,y-.033,.192,.009,.009,.005,0x3d9e73);
 for(const j of [-1,1]){
  const a=.572+j*.089;
  const p=(x,h,z)=>f.at(a+j*x,y+h,z);
  k.beam('edge',p(0,.066,.155),p(.006,.158,.177),.009,metal);
  k.beam('edge',p(0,.16,.157),p(.014,.148,.21),.058,0xa0abab,1,12);
  k.beam('edge',p(.014,.148,.21),p(.016,.146,.217),.049,0x50595d,1,12);
  k.beam('edge',p(.016,.146,.217),p(.018,.144,.223),.043,0xd7dbd7,1,12)
 }
}

export function studio(k){
 const {T,world,axis,wall,rect,box,shape,zone2,partition,plant,beam,lamp,shadow,seat,interact,print}=k;
 // The northern sound door opens to the courtyard. The two southern doors connect to the glazed loggia.
 const acoustic={dir:-1,tall:2.347,color:0x775b4d,sub:'MOOC STUDIO'};
 partition(11.945,29.934,35.942,29.934,d,F,[[2.43,1.357,'',{pane:true,y:2.539,h:.831}],[10.673,3.684,'',{pane:true,y:2.692,h:.88}],[13.355,1.573,'慕课演播室',acoustic],[17.902,4.031,'',{pane:true,y:2.697,h:.815}]],ochre);
 partition(11.946,38.911,35.926,38.911,d,F,[[1.837,1.428,'隔声门厅',{color:0x7c6353}],[16.187,1.078,'慕课控制室',{sub:'CONTROL ROOM',color:0x825e49}],[21.821,3.188,'',{pane:true,y:1.633,h:.737}]],straw);
 partition(26.505,30.014,26.505,38.849,d,F,[[2.78,3.827,'',{pane:'clear',y:1.184,h:1.673,pitch:1.98}],[6.123,1.11,'控制室',{dir:1,color:0x715449}]],0x9f9184,'panel',.275);
 partition(30.725,30.003,30.725,38.842,d,F,[[3.481,1.029,'慕课一室',{dir:1,thin:true}],[5.332,1.043,'慕课二室',{dir:1,thin:true}]],straw);
 wall(30.734,34.442,35.934,34.442,d,F,straw);
 wall(11.975,36.768,16.118,36.768,d,F,0x968176,.246,'panel');
 partition(16.115,36.747,16.115,38.854,d,F,[[1.023,1.461,'隔声内门',{color:0x85939b,tag:false,thin:true,single:false}]],0x586264,'panel',.246);
 const stage=zone2('二教 · 虚拟演播室',19.943,34.375,23,()=>{
  k.rect('carpet',12.114,30.064,26.381,38.779,d+.005,0x668bb5,false,.005);
  soundDoor(k,k.out.doors.slice(-2));
  cyclorama(k);
  for(let z of [30.078,38.796]){
   let x=z<35?16.387:16.298;
   box('edge',x+3.431,d+1.798,z+(z<35?-.03:.03),7.442,3.35,.021,0x373b3d);
   for(let j=0;j<13;j++){
    const q=x+.572*j;
    box('fabric',q,d+1.798,z,.55,3.348,.088,j%3?0x696f6e:0x666967);
    box('edge',q,d+.844,z,.574,.025,.096,0x505457)
   }
  }
  rect('panel',12.114,30.086,26.383,38.773,d+3.966,0x454443,false,.146);
  studioLights(k);
  audience(k);studioMonitors(k);
  hostDesk(k);
  k.collision(20.132,d+.442,31.971,2.431,.878,.713);
  for(let x of [19.419,20.639])chair(k,x,31.071,d,P,{roller:true,color:0x2b3339,solid:true,label:'主持席'});
  for(let [x,z,a]of [[19.308,37.316,2.327],[21.644,37.271,-2.324]]){
   chair(k,x,z,d,a,{w:.76,color:0x6a8278,soft:true,solid:true,label:'访谈座椅'});
   const g=turn(k,x,z,a);
   for(let s of [-1,1])shape('fabric','cushion',g.at(s*.392,d+.399),[.162,.58,.579],0x637e73,a)
  }
  beam('honey',[20.491,d+.451,37.149],[20.491,d+.521,37.149],.442,0xbf9263,1,24);
  beam('metal',[20.491,d,37.149],[20.491,d+.445,37.149],.059,slate);
  plant(22.313,37.467,d,1.072);
  cameraRig(k,17.981,33.488,-half,3);
  cameraRig(k,20.093,35.511,P,1);
  cameraRig(k,21.581,34.165,-.334,2);
  lamp(14.382,37.801,d+3.756,.882);
  for(let i=0;i<2;i++){
   const f=turn(k,23.667,30.733+i*7.321,i?P:0);
   f.box('metal',0,d+.065,0,.976,.063,.618,slate);
   for(let s of [-1,1])f.box('edge',s*.514,d+1.139,0,.023,2.22,.023,ink);
   f.box('fabric',0,d+1.424,0,1.006,1.687,.057,0x647f8a);
   print(f,0,d+1.673,.038,.941,.657,'南方科技大学','SUSTech','name')
  }
 },d-.47,F+.145);
 const controller=zone2('二教 · 录制控制区',30.515,34.43,17,()=>{
  const y=d+.135;
  rect('tile',26.651,30.102,30.625,35.514,y,0xc7c0b5,true,.135);
  desk(k,27.50,32.711,y,3.464,.929,half,0x545251,{frame:slate,mat:'inside',modesty:0x313433});
  for(let z of [31.854,32.909,33.917])chair(k,28.482,z,y,half,{roller:true,solid:true,color:0x262e34,label:'导播座位'});
  // Three monitor arms, keycaps, mixing faders and status lamps.
  const f=turn(k,27.502,32.804,half);
  mixDesk(k,f,y);
  for(let j=0;j<2;j++){
   rect('inside',30.838,30.091+j*4.44,35.804,34.321+j*4.44,d+3.819,0x867a71,false,.16);
   const z=32.124+j*4.38;
   board(k,35.726,z,d+1.792,-half,3.108,1.893,j===1?0x2b594a:0xcfcec1);
   k.lampRows(30.879,z-1.76,35.61,z+1.765,d+3.643,2,2);
   desk(k,34.034,z,d,1.328,.664,-half,0xc4aa83,{modesty:0x466465});
   notes(k,34.026,d+.768,z-.187,half);
   chair(k,34.811,z,d,-half,{roller:true,solid:true,label:'录课工位'});
   cameraRig(k,31.389,z,half,j+1,true);
   plant(35.461,z-1.473,d,1.308)
  }
  k.lampRows(26.66,30.092,30.573,38.802,F-.021,2,3);
  shelving(k,27.045,37.88,d,1.447,1.771,.525,half,{boxes:true})
 },d-.376,F+.185);
 studioFeed(k,stage,controller);
 k.spawn('慕课演播室',[24.838,d+1.61,35.463],[16.766,d+1.387,33.111],'摄影机对着绿幕、主持台和访谈区。穿过隔声门可在导播台切换机位。','教学')
}
// A small second camera renders only the set. It shares geometry, materials and the baked light grid.
// The screen never requests a media stream or writes any recording.
function studioFeed(k,set,controller){
 const {T}=k;
 const camera=new T.PerspectiveCamera(43,16/9,.024,24);
 const panel=new T.Mesh(new T.PlaneGeometry(.797,.447),new T.MeshBasicMaterial({color:0x243849,toneMapped:false}));
 panel.rotation.y=P/2;panel.position.set(27.332,d+1.357,32.804);
 controller.add(panel);
 const targets=[
  [[20.093,d+1.464,35.112],[20.124,d+1.31,31.885],'主持台'],
  [[21.431,d+1.465,34.582],[20.561,d+.857,37.371],'访谈区'],
  [[17.536,d+1.464,33.488],[12.373,d+1.213,33.467],'绿幕']
 ];
 let rig=-1,renderer,source,scene,target,dirty=false,elapsed=0;
 panel.onBeforeRender=(r,s)=>{renderer=r;source=s};
 const indicator=k.materials.make('导播台',448,64,()=>{},false);
 const label=new T.Mesh(new T.PlaneGeometry(.665,.095),new T.MeshBasicMaterial({map:indicator,toneMapped:false}));
 label.rotation.y=P/2;label.position.set(27.332,d+1.682,32.804);controller.add(label);
 function update(){
  const c=indicator.image.getContext('2d');c.fillStyle=rig<0?'#1d302f':'#a82b20';c.fillRect(0,0,448,64);
  c.fillStyle='#fffef2';c.font='bold 36px "PingFang SC","Noto Sans CJK SC",sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(rig<0?'导播台    STANDBY':'预览   0'+(rig+1)+'    /    '+targets[rig][2],224,31);indicator.needsUpdate=true
 }
 update();
 k.interact([27.835,d+1.281,32.815],()=>rig===2?'关闭导播预览':'导播台 · '+targets[rig+1][2],()=>{
  rig=rig===2?-1:rig+1;dirty=rig>=0;update();
  if(rig<0){panel.material.color.set(0x243849);panel.material.map=null;panel.material.needsUpdate=true;return '导播台待机'}
  let [p,t,name]=targets[rig];
  camera.fov=rig===1?32:43;camera.updateProjectionMatrix();
  camera.position.fromArray(k.world(...p));camera.lookAt(...k.world(...t));
  return '导播预览 0'+(rig+1)+'  ·  '+name
 },2.475);
 k.fx.push((dt,t,x,y,z)=>{
  if(rig<0||!renderer||!controller.visible||Math.hypot(x-27.75,z-32.824)>5.13||y>F)return;
  elapsed+=dt;if(!dirty&&elapsed<.328)return;dirty=false;elapsed=0;
  if(!scene){
   target=new T.WebGLRenderTarget(640,360,{samples:2});target.texture.name='二教导播';
   scene=new T.Scene();scene.background=new T.Color(0x8b8b84);scene.environment=source.environment;
   scene.environmentIntensity=source.environmentIntensity;
   const lights=new T.HemisphereLight(0xfffaf0,0xc4b79f,1.85),fill=new T.DirectionalLight(0xffede5,1.41);
   fill.position.set(1,1.6,1);scene.add(lights,fill);
   const shell=new T.Group();shell.position.copy(k.group.position);shell.rotation.copy(k.group.rotation);
   const copy=set.clone(true);copy.visible=true;shell.add(copy);scene.add(shell)
  }
  if(!panel.material.map){panel.material.map=target.texture;panel.material.color.set(0xffffff);panel.material.needsUpdate=true}
  const r=renderer,prev=r.getRenderTarget(),shadows=r.shadowMap.autoUpdate;
  r.shadowMap.autoUpdate=false;r.setRenderTarget(target);r.clear();r.render(scene,camera);r.setRenderTarget(prev);r.shadowMap.autoUpdate=shadows;
 });
 const prev=k.materials.dispose;
 k.materials.dispose=()=>{prev();panel.material.dispose();label.material.dispose();target?.dispose();scene?.traverse(o=>{if(o.isInstancedMesh)o.dispose()})}
}

