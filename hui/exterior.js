import * as T from 'three';
import {frame,texture} from '../gym/frame.js';
import {PI,TAU,yaw,distance,at,edgeLoop,clamp,seedRand} from '../center/kit.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {tuft} from '../lakeside/planting.js';
import {sheet,clay,ivory,frameSteel} from './finishes.js';
import {route} from './body.js';
const ash=0xadb2b4,maroon=0x91444a,black=0x2b3535,glass=0x677579;
export function windowBay(q,x,z,y,w,h,n=3,{open=false,bar=false,bands=false,awning=0,tint=0x718588}={}){
 const {k}=q,old=k.zone;
 k.zone=open?'port':'fenestra';
 if(open){
  sheet(q,x,y,z-.137,w+.004,h,'glaze',0xb2cdd0);
 }else{
  const c=k.blend(tint,.318);
  sheet(q,x,y,z-.137,w+.004,h,'office',c);
 }
 k.zone='sashes';
 k.primitive('sash'+n,q.p(x,z-.086),y,w,h,1,k.blend(frameSteel,.17),'trim',q.a);
 if(bar)sheet(q,x,y,z+.013,w-.028,h-.082,'fence',0xc2cdcf);
 if(awning>0){
  q.ctr(x,y+h/2+.086,z+awning*.47,w+.19,.106,awning,0xafb5b6,'trim');
  for(let t of [-1,1])q.beam(x+t*w*.464,y+h/2+.461,z,x+t*w*.464,y+h/2+.13,z+awning*.934,.023,0x6f7677);
 }
 if(bands)q.ctr(x,y+h*.373,z-.053,w+.011,.071,.093,0x505957,'trim');
 k.zone=old;
}
export function condenser(q,x,z,y,kind=1,brackets=true){
 const {k}=q,old=k.zone,n=Math.max(1,kind);
 k.zone='equipment';
 q.ctr(x,y+n*.332,z+.255,.969,n*.669,.412,k.blend(0xe1ddd0,.12),'trim');
 for(let i=0;i<n;i++)sheet(q,x,y+.331+i*.657,z+.466,.945,.637,'vent');
 if(brackets){
  k.zone='hoses';
  for(let s of [-1,1]){
   q.ctr(x+.343*s,y-.035,z+.216,.053,.053,.476,0x69706d,'trim');
   q.beam(x+.343*s,y-.274,z-.073,x+.343*s,y-.041,z+.381,.022,0x6d7473,'alum');
  }
  q.beam(x+.481,y+.22,z+.33,x+.58,y+.21,z+.33,.036,0xc3cec9);
  q.beam(x+.571,y+.211,z+.33,x+.634,y+.417,z-.098,.035,0xc3cec9);
 }
 k.zone=old;
}
function covering(q,l,r,b,h=.993,style='perforated',front=.687,colour=0xd4d9db){
 const {k}=q,old=k.zone;
 const step=style==='perforated'?1.875:1.719,n=Math.ceil((r-l)/step),w=(r-l)/n;
 k.zone='ribbon';
 q.ctr((l+r)/2,b-.078,front*.49-.028,r-l+.098,.134,front+.147,0xb1b6b8,'trim',0,true);
 q.ctr((l+r)/2,b+h-.024,front,r-l+.035,.051,.046,0xd9dfdc,'trim');
 for(let i=0;i<n;i++){
  const x=l+(i+.5)*w;
  sheet(q,x,b+h/2,front,w+.003,h,style,k.blend(colour,.097));
 }
 k.zone='equipment';
 for(let i=0;i<=n;i++){
  q.ctr(l+i*w,b+h/2,front-.031,.038,h,.069,0x7b8686,'trim');
  if(i%2)q.beam(l+i*w,b-.147,front-.064,l+i*w,b-.437,-.098,.032,0x717977);
 }
 k.zone=old;
}
function namePlate(q,x,y,h,f){
 const {k}=q;
 k.zone='port';
 q.ctr(x,y,.069,h*.574,h,.079,0x755e5b,'trim');
 q.ctr(x,y,.117,h*.531,h*.942,.024,0x867775,'trim');
 for(const t of [-1,1]){
  q.ctr(x+t*h*.256,y,.136,.023,h*.899,.01,0xe4e1db,'trim');
  q.ctr(x,y+t*h*.442,.136,h*.508,.027,.011,0xe4e1db,'trim');
 }
 q.ctr(x,y-.014*h,.134,.437*h,.025,.01,0xe1ddd8,'trim');
 q.sign(x-.222*h,.141,x+.222*h,.141,y+.206*h,.449*h,String(f.number));
 q.sign(x-.239*h,.14,x+.239*h,.14,y-.167*h,.224*h,f.hui?'慧园':'创园');
 q.sign(x-.255*h,.14,x+.255*h,.14,y-.329*h,.082*h,f.hui?'WISDOM PARK':'INNOVATION PARK');
}
export function vertical(q,x,z,y,text,size=.237,colour='#252d31'){
 [...text].forEach((c,i)=>q.sign(x-size*.58,z,x+size*.58,z,y-(i+.5)*size*1.058,size*1.132,c,colour));
}
export function badge(q,x,z,y,s=1){
 const {k}=q;
 const disc=(y1,depth,r,c,d)=>k.primitive('disc',q.p(x,z+depth),y1,r*2*s,d,r*2*s,c,'trim',new T.Quaternion().setFromEuler(new T.Euler(PI/2,q.a,0,'YXZ')));
 disc(y,.019,.264,0xdddbcc,.04);disc(y,.049,.222,0xeeeded,.017);
 disc(y+.033*s,.068,.123,0xe87035,.018);
 q.ctr(x,y-.101*s,z+.083,.178*s,.046*s,.02,0xe87035,'trim');
 q.ctr(x,y-.137*s,z+.082,.116*s,.027*s,.02,0xe87035,'trim');
 for(let j=-1;j<2;j++)q.ctr(x+.065*j*s,y+.026*s,z+.087,.019*s,.147*s,.018,0xffe7bf,'trim');
}
// The entrances on either side of the downhill drive share a plan, with
// the wall returning on opposite sides. Depths below are from the glass line.
function piercedWall(q,dir,y,top,width,colour){
 const {k}=q,u=dir*width*.5;
 const inside=frame(k,q.p(u,0),q.a-dir*PI/2);
 const depth=.308,end=1.786;
 const row=(z,Z,l,h,c=colour)=>inside.block(dir*z,-depth,dir*Z,0,l,h,c,'render',true,false);
 let lo=y;
 for(let i=0;i<4;i++){
  const bottom=y+[.661,1.022,1.549,2.151][i],head=bottom+(i<2?.219:.401);
  row(-.01,end,lo,bottom);
  for(const [a,b] of [[-.01,.254],[.673,i<2?end:.863],[1.278,end]]){
   row(a,b,bottom,head);
   if(i<2&&a>.5)break;
  }
  // Opaque backs are recessed so the reveal catches raking sunlight.
  for(const z of i<2?[.464]:[.464,1.071]){
   inside.ctr(dir*z,(head+bottom)/2,-depth+.019,.426,head-bottom,.038,0xb0b1ad,'render');
   inside.ctr(dir*z,bottom+.01,-.137,.426,.019,.279,0xbdbeb8,'render');
  }
  lo=head;
 }
 row(-.01,end,lo,top);
 k.solidBox(q.p(u+dir*depth*.5,(end-.01)*.5),(y+top)*.5,depth,top-y,end+.01,q.a);
 inside.ctr(.77*dir,y+1.686,.017,.139,.402,.033,0x9b342e,'trim');
 inside.ctr(.77*dir,y+1.794,.039,.078,.014,.01,0xddd8b9,'trim');
 for(let i=0;i<3;i++)inside.ctr(.77*dir,y+1.701-.065*i,.039,.044,.009,.01,0xe7cfaa,'trim');
}
function printPanel(q,x,y,z,w,h,id,plate=false){
 const dx=w*.5,dy=h*.5,cols=plate?4:8;
 const u=id%cols/cols,v=1-(plate?.5:0)-Math.floor(id/cols)*.25,eps=.003;
 const uv=[[u+eps,v-.25+eps],[u+1/cols-eps,v-.25+eps],[u+1/cols-eps,v-eps],[u+eps,v-eps]];
 q.k.face([q.pt(x-dx,y-dy,z),q.pt(x+dx,y-dy,z),q.pt(x+dx,y+dy,z),q.pt(x-dx,y+dy,z)],0xffffff,plate?'engraved':'folio',uv);
}
function vestibuleCases(q,b){
 const {k}=q,side=frame(k,q.p(-2.475,-.756),q.a+PI/2);
 const box=(u,y,z,w,...rest)=>side.ctr(.858*u,y,z,.858*w,...rest);
 // Top-fed cabinet lighting falls off towards the bottom of each display.
 const back=k.mm.c8Opal=k.mm.caseGlow.clone();
 back.emissiveIntensity=2.43;
 back.emissiveMap=back.map=texture(16,128,c=>{
  const tint=c.createLinearGradient(0,0,0,128);
  for(const [t,v] of [[0,'#ffffff'],[.16,'#e5eee5'],[.51,'#a8b6a6'],[1,'#89978b']])tint.addColorStop(t,v);
  c.fillStyle=tint;c.fillRect(0,0,16,128);
 });
 k.mm.c8Lamp=new T.MeshStandardMaterial({emissive:0x2946ef,emissiveIntensity:1.78});
 // Two pairs of display recesses and narrow strip lights beside the lobby.
 // Keep the entire width occupied by the doors clear of the display cases.
 box(1.915,b+1.546,.054,3.793,3.092,.107,0xc1c7c3,'render');
 box(1.915,b+.323,.157,3.791,.644,.199,0xc2c6c4,'trim');
 box(1.915,b+.054,.269,3.798,.108,.024,0x333633,'trim');
 for(let x of [.045,1.915,3.786])box(x,b+1.522,.179,.133,1.771,.241,0xc3c6c3,'render');
 for(let y of [.68,1.439,2.199])box(1.915,b+y,.186,3.827,.112,.236,0xc9ccc8,'trim');
 for(let i=0;i<4;i++){
  const u=.98+1.87*(i%2),y=b+.74+.76*(i>>1);
  box(u,y+.312,.12,1.734,.636,.023,0xbbcdca,'c8Opal');
  box(u,y+.617,.213,1.634,.036,.129,0xe2fff7,'lamp');
  for(let j=0;j<4;j++){
   const x=u+(j-1.5)*.388,h=.242+.041*((j+i*2)%3);
   const book=frame(k,side.p(x*.858,.201),side.a+.121*(j-1.5));
   book.ctr(0,y+h/2,0,.231,h,.022,0xf6efde,'caseGlow');
   printPanel(book,0,y+h/2,.012,.204,h-.033,i*4+j);
   box(x,y+.013,.201,.256,.025,.096,0x77705e,'trim');
  }
 }
 box(1.915,b+2.667,.178,3.791,.84,.236,0xc2c6c4,'render');
 // The October 2020 opening photographs show a ceiling rose, a perforated
 // light wall and a tiled screen beside the displays. Keep the centre aisle
 // and the corridor behind it open, including the original axial walk path.
 k.zone='lobby';
 q.deck(-2.446,-7.061,2.446,-.16,b+.007,0x9ca29f,'cleanTile',.006,[],{uv:.31,cast:false,collision:false});
 q.ctr(0,b+3.117,-3.677,4.985,.083,7.123,0xdeddd7,'render');
 for(const u of [-1.935,1.935])for(const v of [-.794,-3.434,-5.957])
  k.cyl(q.p(u,v),b+3.069,.072,.021,0xf7f6df,'lamp',false,false,'disc');
 const rose=q.p(0,-2.387);
 for(const [y,r,c]of [[3.063,1.508,0xb8b4a9],[3.048,1.452,0xe3e6fa],[3.036,1.424,0xd8d8d5],[3.019,.81,0xaea99e]])
  k.cyl(rose,b+y,r,.019,c,'trim',false,false,'disc');
 for(let i=0;i<121;i++){
  const t=i*2.39996,r=.767*Math.sqrt((i+.5)/121),h=.136+.215*(1-r*r)+.055*Math.cos(i*3.142);
  const p=q.p(Math.sin(t)*r,-2.387+Math.cos(t)*r);
  k.cyl(p,b+3.01-h*.5,.012,h,0xe6e3da,i%4?'trim':'caseGlow',false,false,'tube');
 }
 const right=frame(k,q.p(2.475,0),q.a-PI*.5);
 right.ctr(-2.414,b+1.481,.021,3.388,2.687,.094,0xd6d5d3,'render');
 for(let i=0;i<27;i++)for(let j=0;j<10;j++)
  sheet(right,-.868-.119*i,b+1.134+.113*j,.074,.029,.029,'caseGlow',0xe6eefa);
 q.ctr(1.459,b+1.536,-4.179,2.074,3.104,.138,0xb4b4b1,'render',0,true,true);
 q.ctr(1.456,b+1.546,-4.079,1.955,1.058,.071,0xc5c6bd,'trim');
 for(let i=-1;i<=1;i++)for(const j of [-1,1])
  q.ctr(1.456+i*.622,b+1.546+j*.241,-4.022,.617,.476,.047,0x131c22,'pane');
 q.ctr(1.456,b+.072,-4.074,1.882,.039,.091,0x3944cd,'c8Lamp');
 k.zone='port';
}
function facadePlaques(q,b,dir,title,count,subtitles=[]){
 const u=dir*3.247;
 q.ctr(u,b+1.551,.16,.429,2.006,.055,0xb4a275,'trim');
 q.ctr(u,b+1.551,.197,.396,1.968,.024,0xc9b98c,'trim');
 vertical(q,u,.218,b+2.439,title.replaceAll(' ',''),Math.min(.189,1.689/title.length),'#463f32');
 for(let i=0;i<count;i++){
  const archive=count===6,stats=title==='生物医学统计中心';
  const x=dir*(3.933+(archive?.722*(i%2):.777*(i>>1)));
  const h=b+2.219-(archive?.484*(i>>1):(i%2)*.521);
  const c=[0xb8af96,0xb6b3a7,0xb9a16f,0xc4b498,0xa49b80,0xa9a696][i];
  q.ctr(x,h,.165,.705,.459,.057,0x82786a,'trim');
  q.ctr(x,h,.199,.675,.436,.022,c,'trim');
  if(archive||stats){
   printPanel(q,x,h,.211,.675,.436,stats?6+i:i,true);
   continue;
  }
  for(let j of [-1,1]){
   q.ctr(x+j*.313,h,.213,.007,.394,.006,0x877863,'trim');
   q.ctr(x,h+j*.196,.213,.626,.006,.006,0x877863,'trim');
  }
  if(subtitles[i])q.sign(x-.285,.219,x+.285,.219,h+.087,.081,subtitles[i],'#292b2d');
  else q.ctr(x,h+.073,.217,.397,.021,.006,0x635f51,'trim');
  q.ctr(x,h,.217,.538,.012,.006,0x746d5d,'trim');
  q.ctr(x,h-.125,.217,.215,.02,.006,0x867860,'trim');
 }
}
// Front entrances in the two inner lanes, June 2021. The darker pockets
// under these canopies have cross beams instead of a perforated return wall.
function departmentWall(q,b,x,name,en){
 badge(q,x,.139,b+2.368,.96);
 q.sign(x-1.386,.178,x+1.386,.178,b+1.877,.268,name,'#1b272c');
 q.sign(x-1.381,.179,x+1.381,.179,b+1.663,.108,en,'#263338');
}
function notices(q,b,x,materials){
 const plates=materials?[0xbbb3a2,0xbfb6a6,0x404448,0xb8b0a2,0xb5afa4]:[0x9e8143,0xb39653,0x7b3f36,0xb99b60];
 for(let i=0;i<plates.length;i++){
  const u=x,y=b+2.499-.373*i;
  q.ctr(u,y,.16,.686,.357,.036,0x766f61,'trim');
  q.ctr(u,y,.184,.668,.337,.017,plates[i],'trim');
  if(i!==2){
   q.ctr(u,y+.035,.198,.425,.019,.008,0x605647,'trim');
   q.ctr(u,y-.036,.198,.345,.011,.008,0x645a48,'trim');
   for(let a of [-1,1])for(let d of [-1,1])q.ctr(u+.293*a,y+.131*d,.198,.011,.011,.009,0x716657,'trim');
  }else if(!materials){
   q.sign(u-.298,.2,u+.298,.2,y,.108,'禁止吸烟','#f4e8cc');
  }
 }
}
function displayGallery(q,b){
 const {k}=q,side=frame(k,q.p(2.473,-.284),q.a-PI/2);
 k.zone='lobby';
 const x=-3.286,h=b+1.363;
 side.ctr(x,h,.066,6.404,2.586,.148,0x27373a,'trim',0,false,true);
 side.ctr(x,h-1.129,.141,6.408,.161,.052,0x396776,'trim');
 sheet(side,x,h+.055,.157,6.348,2.277,'science');
 for(let i=-3;i<=3;i++){
  const u=x+1.058*i;
  side.ctr(u,h+.061,.17,.034,2.361,.049,0x192c34,'trim');
  if(i===3)break;
  side.ctr(u+.529,h+1.208,.229,.249,.061,.173,0x34444c,'trim');
  side.ctr(u+.529,h+1.173,.248,.218,.018,.14,0xe5f8ff,'lamp');
 }
 // Hinged yellow board at the edge of the display, outside the clear route.
 const sign=frame(k,q.p(1.833,-1.801),q.a-.177);
 for(let t of [-1,1]){
  const a=new T.Quaternion().setFromEuler(new T.Euler(-t*.231,sign.a,0,'YXZ'));
  k.box(sign.p(0,t*.077),b+.338,.356,.606,.023,0xe7aa24,'trim',a);
  for(let s of [-1,1])sign.beam(s*.155,b,t*.164,s*.155,b+.655,0,.024,0xd6a227,'trim');
 }
 sign.ctr(0,b+.643,0,.38,.033,.074,0xefa919,'trim');
 sign.ctr(0,b+.534,.046,.161,.044,.018,0x534939,'trim');
 sign.sign(-.166,.11,.166,.11,b+.294,.087,'小心地滑','#5a3d27');
 k.solidBox(sign.p(0,0),b+.324,.366,.649,.308,sign.a);
 k.zone='port';
}
function facultyPorch(q,wall,b,head,depth,key){
 const {k}=q;
 if(key==='C6'){
  badge(q,-1.343,depth+.013,head+.255,.813);
  q.sign(-1.017,depth+.058,1.761,depth+.058,head+.324,.294,'材料科学与工程系','#162d3a');
  q.sign(-1.018,depth+.055,1.759,depth+.055,head+.118,.109,'Department of Materials Science and Engineering','#182737');
  q.sign(-.758,.145,.758,.145,b+3.025,.198,'南方科技大学','#e3e6ed');
  q.sign(-1.765,.147,1.765,.147,b+2.807,.226,'新兴氧化物材料与器件研究所','#f6f5f0');
  departmentWall(wall,b,-5.534,'思想政治教育与研究中心','Research Center for Ideological and Political Education');
  notices(wall,b,-3.337,true);
  wall.ctr(-4.111,b+2.472,.176,.674,.377,.049,0xc09a59,'trim');
  wall.ctr(-4.111,b+2.472,.204,.476,.021,.006,0x605647,'trim');
  wall.sign(-6.082,.174,-4.986,.174,b+1.498,.116,'南方科技大学','#1f262a');
  for(let u of [-6.469,-4.598])wall.ctr(u,b+1.509,.159,.769,.012,.011,0x3e4341,'trim');
 }else if(key==='C7'){
  const rot=new T.Quaternion().setFromEuler(new T.Euler(PI/2,q.a,0,'YXZ'));
  k.primitive('disc',q.p(-1.246,depth+.023),head+.264,.431,.036,.431,0xb67457,'trim',rot);
  k.primitive('disc',q.p(-1.246,depth+.048),head+.264,.402,.022,.402,0xede8dc,'trim',rot);
  k.primitive('disc',q.p(-1.246,depth+.069),head+.343,.072,.019,.072,0xc25b28,'trim',rot);
  q.sign(-1.417,depth+.081,-1.075,depth+.081,head+.217,.147,'SIR','#bf502f');
  q.sign(-.911,depth+.06,1.139,depth+.06,head+.33,.321,'机器人研究院','#1c3443');
  q.sign(-.903,depth+.06,1.142,depth+.06,head+.121,.111,'SUSTECH INSTITUTE OF ROBOTICS','#142933');
  departmentWall(wall,b,-5.276,'力学与航空航天工程系','Department of Mechanics and Aerospace Engineering');
  notices(wall,b,-3.332,false);
  for(let [x,y,z,w,h]of [[-6.964,2.183,.197,1.281,2.788],[-6.587,2.902,.213,2.033,1.103],[-5.879,3.037,.226,1.692,.788],[-4.612,3.104,.198,1.044,.671]]){
   sheet(wall,x,b+y,z,w,h,'ivyStrands',0x719e51);
  }
  // The red paper ornaments hang on the right-hand glass sidelight.
  for(let x of [1.231,1.553,2.132,2.457]){
   q.ctr(x,b+1.794,-.091,.009,.673,.009,0xab472b,'trim');
   for(let [y,w]of [[1.921,.124],[1.682,.061],[1.548,.044]]){
    k.face([[0,-1],[1,0],[0,1],[-1,0]].map(([u,t])=>q.pt(x+u*w,b+y+w*t,-.081)),0xa5351f,'trim');
   }
   q.sign(x-.079,-.073,x+.079,-.073,b+1.929,.113,'福','#dea039');
  }
 }else if(key==='C9'){
  // The easternmost group of characters is hidden by the tree in 412 / 415.
  for(const [x,s]of [[-1.685,'仰望星空'],[1.17,'脚踏实地']]){
   for(let i=0;i<4;i++){
    const u=x+(i-1.5)*.502;
    q.sign(u-.255,depth+.018,u+.255,depth+.018,head+.224,.434,s[i],'#7a7a7e');
    q.sign(u-.282,depth+.061,u+.228,depth+.061,head+.253,.434,s[i],'#162046');
   }
  }
  const rot=new T.Quaternion().setFromEuler(new T.Euler(PI/2,q.a,0,'YXZ'));
  for(const [y,title,en,c]of [[2.215,'海洋科学与工程系','Department of Ocean Science and Engineering',0x368691],[1.616,'地球与空间科学系','Department of Earth and Space Sciences',0x213854]]){
   k.primitive('disc',wall.p(4.179,.16),b+y,.421,.04,.421,c,'trim',rot);
   if(y>2){
    for(let i=0;i<3;i++)wall.ctr(4.179,b+y-.088+i*.038,.188,.291-i*.032,.016,.012,0xd7f1ed,'trim');
   }else wall.beam(3.937,b+y-.125,.193,4.428,b+y+.112,.193,.022,0xbf8a36,'trim');
   wall.sign(4.543,.18,6.826,.18,b+y+.056,.247,title,'#18232d');
   wall.sign(4.511,.179,6.851,.179,b+y-.14,.097,en,'#243638');
  }
  wall.ctr(3.358,b+2.191,.161,.732,.345,.056,0x7b3b34,'trim');
  wall.sign(3.063,.209,3.653,.209,b+2.196,.112,'禁止吸烟','#f0e5d9');
  displayGallery(q,b);
 }
}
// Two notices occupy the fixed pane at the right of the Grubbs entrance.
// Print both faces independently so the message reads from inside as well.
function paneNotices(q,b){
 const {k}=q,x=1.701,z=-.129;
 const plate=(y,colour)=>q.ctr(x,b+y,z,.218,.25,.013,colour,'trim');
 plate(1.772,0xeeeadd);
 plate(1.505,0x357e79);
 for(const s of [-1,1]){
  const v=z+.012*s;
  const text=(h,height,value,tone,w=.198)=>q.sign(x-s*w*.5,v,x+s*w*.5,v,b+h,height,value,tone);
  const point=(u,h)=>q.pt(x+s*u,b+h,v);
  k.face([point(-.056,1.766),point(.056,1.766),point(0,1.869)],0xd69022,'trim');
  q.ctr(x,b+1.823,v+.004*s,.009,.041,.005,0x453a31,'trim');
  q.ctr(x,b+1.786,v+.005*s,.011,.009,.005,0x453a31,'trim');
  text(1.727,.062,'小心玻璃','#233941');
  text(1.679,.023,'CAUTION  GLASS','#384650');
  text(1.537,.061,'随手关门','#f3fcf6');
  text(1.479,.023,'PLEASE CLOSE','#f5f5e7');
  text(1.452,.023,'THE DOOR','#f5f5e7');
  for(let sign of [-1,1]){
   const center=sign*2.422,strip=-.104+.008*s;
   q.sign(center-.241*s,strip,center+.241*s,strip,b+1.291,.041,'SUSTech','#c3d7e6');
  }
 }
}
function researchPorch(f,facade,x,w){
 const {k,b,street,key,tenant:[title,en]}=f;
 const q=frame(k,facade.p(x,0),facade.a), institute=key==='C5',computing=key==='C10';
 const beams=computing||key==='C6'||key==='C7'||key==='C9';
 const dir=f.number<8?-1:1,head=b+3.367,outer=7.237,inner=w*.5+.312;
 const span=outer+inner,mid=dir*(outer-inner)*.5,depth=computing?1.864:1.792;
 const wing=frame(k,q.p(0,.131),q.a);
 const wall=beams?0xb1aeaa:key==='C8'?0x596170:0xe6e7e1,low=street-.018;
 q.ctr(mid,head+.259,depth*.5-.038,span,.518,depth+.076,computing?wall:0xe6e7e1,'fascia',0,true,true);
 q.ctr(mid,head-.014,depth*.5,span-.025,.029,depth,0xc6c5bc,'render');
 q.ctr(mid,head+.518,depth-.054,span,.028,.128,0xb6b5ae,'trim');
 q.ctr(mid,head-.035,depth-.074,span,.027,.038,0xb4b4af,'render');
 q.ctr(dir*(outer+w*.5)/2,(head+low)/2,.12,outer-w*.5,head-low,.289,wall,'render',0,true);
 // The overdoor is lower than the fascia. A deep charcoal recess is
 // distinctive at the computer science entrance, cream plaster at 5 and 8.
 const lintel=beams?0x36363a:institute?0xc8c6b9:0xbfb6a2;
 q.ctr(0,(b+2.523+head)/2,.023,w,head-b-2.523,.197,lintel,'render',0,true);
 q.ctr(0,b+2.528,.048,w,.048,.177,beams?0x2f3033:0x8b897e,'trim');
 if(beams){
  for(let u of [-inner+.107,.041,w*.5+.107,outer-.11])
   q.ctr(dir*u,head-.111,depth*.5,.211,.222,depth-.033,0xd0d0c9,'render',0,true);
  if(!computing){
   const end=-dir*(w*.5+.145);
   q.ctr(end,b+1.614,.014,.322,3.233,.254,0x484747,'render',0,true);
   q.ctr(end,b+1.67,.157,.16,.341,.021,0x9c422a,'trim');
   q.ctr(end,b+1.72,.171,.089,.023,.009,0xcf9b65,'trim');
   facultyPorch(q,wing,b,head,depth,key);
  }
 }
 if(computing){
  const lab='深圳市高机能材料增材制造重点实验室';
  q.sign(-3.027,depth+.012,3.127,depth+.012,head+.235,.461,lab,'#777979');
  q.sign(-3.051,depth+.061,3.103,depth+.061,head+.263,.461,lab,'#242d3c');
  // Horizontal joints and the lab plaques on the right-hand bay at node 400.
  for(let i=1;i<=5;i++)wing.ctr(5.187,b+.576*i,.138,3.898,.009,.006,0x96938d,'trim');
  facadePlaques(wing,b,1,lab,2,['深圳市重点实验室',title]);
  badge(wing,5.643,.139,b+2.372,1.064);
  wing.sign(4.392,.175,6.894,.175,b+1.922,.293,title,'#1e252a');
  wing.sign(4.381,.174,6.905,.174,b+1.697,.112,'Department of Computer Science and Engineering','#242931');
  wing.sign(5.146,.172,6.14,.172,b+1.535,.132,'南方科技大学','#292a2a');
  for(const u of [4.77,6.517])wing.ctr(u,b+1.539,.167,.732,.009,.017,0x494944,'trim');
 }else if(!beams){
  piercedWall(q,-dir,low,head,w,key==='C8'?0xdedfdc:wall);
  if(institute){
   badge(q,-1.139,depth+.012,head+.277,.858);
   q.ctr(-.786,head+.249,depth+.019,.017,.312,.034,0x6c777c,'trim');
   q.sign(-.652,depth+.042,1.808,depth+.042,head+.338,.263,title,'#213753');
   q.sign(-.647,depth+.042,1.808,depth+.042,head+.125,.147,en,'#20324b');
   facadePlaques(wing,b,dir,title,6);
   paneNotices(q,b);
  }else{
   badge(q,-1.726,.129,b+3.00,.755);
   // The 2021 statistics admissions notice locates the department in 8.
   q.sign(-1.365,.153,1.741,.153,b+3.057,.27,'统计与数据科学系','#373831');
   q.sign(-1.369,.153,1.748,.153,b+2.848,.129,'Department of Statistics and Data Science','#323431');
   facadePlaques(wing,b,dir,'生物医学统计中心',2);
   vestibuleCases(q,b);
  }
 }
 for(let u of [-1.771,1.771]){
  k.cyl(q.p(u,.626),head-.032,.088,.029,0x62635e,'trim',false,false,'disc');
  k.cyl(q.p(u,.626),head-.049,.061,.014,0xe9e8cf,'lamp',false,false,'disc');
 }
 // Granite lip, two treads, and an entrance mat on top of the landing.
 q.ctr(0,b+.004,1.117,w-.023,.009,2.246,0xc9cac7,'cleanTile');
 q.ctr(0,b+.011,.01,w,.021,.193,0x666c6a,'trim');
 for(let z of [2.156,2.203])q.ctr(0,b+.011,z,w-.064,.006,.021,0x626362,'trim');
 if(beams){
  for(let z of [.364,1.298,2.148])q.ctr(0,b+.012,z,w-.039,.006,.177,0x858b8b,'cleanTile');
 }else{
  q.ctr(0,b+.02,1.039,institute?w-.176:2.268,.02,1.786,institute?0x712831:0x9d192a,'textile');
  if(!institute)q.ctr(0,b+.037,.648,1.621,.018,.911,0x282c2f,'textile');
 }
 k.shadow(q.p(0,.218),b+.027,w+.473,1.349,q.a);
 k.light(q.p(0,1.21),head-.551,15.02,7.7);
}
// Cane stems and several whorls of drooping lanceolate leaves per shoot.
// Keep the larger ones against the piers, outside the swing of both doors.
function entrancePlant(q,x,b,side){
 const {k}=q,z=.423,r=seedRand(side<0?4237:4231),p=q.p(x,z);
 k.cyl(p,b+.128,.259,.242,0x716555,'trim',false,false,'round');
 k.cyl(p,b+.253,.283,.056,0x8b7c67,'trim',false,false,'round');
 k.cyl(p,b+.281,.261,.019,0x40362b,'trim',false,false,'round');
 k.solidBox(p,b+.31,.504,.621,.508,q.a);
 k.shadow(p,b,.998,.983,q.a);
 if(side<0){
  for(let i=0;i<29;i++){
   const a=i*TAU/29,u=x+Math.sin(a)*.333,v=z+Math.cos(a)*.333;
   q.ctr(u,b+.118,v,.043,.217,.029,0xe0ddcf,'trim',a);
   q.ctr(u,b+.081,v,.079,.026,.017,0xd5d1c7,'trim',a);
  }
 }
 const shades=[0x34603d,0x4d6d43,0x40583b,0x417044,0x59743f,0x486638];
 for(let i=0;i<8;i++){
  const a=TAU*i/8,h=[1.75,1.183,.837,1.257,.623,.518,1.358,.708][i];
  const u=x+Math.sin(a)*(i?.259:.022),v=z+Math.cos(a)*(i?.173:.017);
  const y=b+h;
  q.beam(x+.071*Math.sin(a),b+.242,z+.032*Math.cos(a),u,y,v,i<3?.024:.014,0x625240,'pole');
  for(let j=0;j<27;j++){
   const t=j/27,angle=j*2.399+a;
   const l=(.179+.289*r())*(1-.299*t);
   const turn=new T.Quaternion().setFromEuler(new T.Euler(.463+.832*(1-t)-.916*t+.431*(.5-r()),angle,.305*(r()-.5),'YXZ'));
   const leafY=y-(1-t)*Math.min(.401,h*.412),col=shades[Math.floor(r()*shades.length)];
   k.primitive('blade',q.p(u+.018*Math.sin(angle),v+.018*Math.cos(angle)),leafY,l*(.269+.181*r()),l*.867,l,col,'leaf',turn);
  }
 }
}
// Glass leaf hardware follows the existing hinge, labels and swept collider.
function fullHeightPull(door){
 const [frame,pane]=door.pivot.children,[w,h]=door.size;
 const dir=Math.sign(pane.position.x),parts=[];
 const box=(x,y,z,W,H,D)=>parts.push(new T.BoxGeometry(W,H,D).translate(dir*x,y,z));
 box(w+.008,h*.5,0,.009,h-.084,.017);
 box(w/2,.024,0,w,.048,.061);
 box(w/2,h-.018,0,w,.036,.054);
 for(let x of [.082,w-.082])for(let y of [.074,h-.066])box(x,y,0,.127,.064,.041);
 for(let s of [-1,1]){
  const x=w-.098;
  for(let y of [.442,h-.414])box(x,y,s*.054,.028,.032,.108);
  parts.push(new T.CylinderGeometry(.016,.016,h-.486,10).translate(dir*x,h/2,s*.107));
 }
 // The pull rods use brushed stainless steel. Keep the pivot, stops and
 // darker edge hardware in one draw by tinting the existing vertex stream.
 for(const g of parts){
  const n=g.attributes.position.count,c=new T.Color(g.type==='CylinderGeometry'?0xd1d2cd:0x646963);
  const rgb=new Float32Array(n*3);
  for(let i=0;i<n;i++)c.toArray(rgb,3*i);
  g.setAttribute('color',new T.BufferAttribute(rgb,3));
 }
 frame.geometry.dispose();frame.geometry=mergeGeometries(parts);
 for(let part of parts)part.dispose();
 frame.material.vertexColors=true;frame.material.color.setHex(0xffffff);
 frame.material.metalness=.608;frame.material.roughness=.243;
 pane.geometry.dispose();pane.geometry=new T.PlaneGeometry(w+.003,h-.081);
 pane.position.x+=dir*.006;
 pane.position.y=h*.5+.004;
 pane.material.side=T.DoubleSide;
}
function portico(f,q,x,side,w){
 const {k,b,h,hui,key,name,street,tenant:[title,en]}=f;
 k.zone='port';
 const food=key==='C2',lab=key==='C1',general=f.number>=5&&!hui;
 const ly=b+h-.202,dh=hui?2.424:2.49;
 const keyDoor=!hui&&(!lab||x<0&&side>0);
 const opal=key==='C8',bright=opal||key==='C9',rail=opal||key==='C5'||key==='C10';
 const frame=food?0x2c2b2a:general?0x414644:0x5b6868;
 const inlet=food?.801:0;
 if(food)q.ctr(x-w/2+inlet*.5,b+1.613,-.072,inlet,3.228,.32,0xbfae9f,'render',0,true,true);
 q.gate(x-w/2+inlet,-.129,x+w/2,-.129,b,(general?2.574:Math.min(h-.376,3.142)),{pitch:1.19,sill:.047,split:2.385,framing:frame,doors:{doorH:dh,width:hui?1.427:food?1.868:2.053,fixed:!keyDoor,label:food?'教工餐厅玻璃门':name+' 玻璃门'}});
 q.ctr(x,(Math.min(h-.376,3.142)+h)*.5+b,-.153,w+.011,h-Math.min(h-.376,3.142)+.004,.293,hui?ivory:0xaca7a3,'render',0,true);
 if(keyDoor&&(general||food)){
   // The canteen wall has a second, clearer glazing strip at the same depth.
   // The shader uses the first match, so resolve its doors before that strip.
   (k.silvered??=[]).unshift([q.p(x-w*.5,-.129),q.p(x+w*.5,-.129),k.ground+b,k.ground+b+3.132,33.84,food?.047:opal?.207:bright?.226:.089,.539,food?.063:opal?.105:bright?.081:.091,.115]);
   for(const door of k.doors.slice(-2)){
     const glass=door.pivot.children[1]?.material;
     if(glass?.transparent)(k.silverDoors??=[]).push(glass);
   }
   // Portal rail with the narrow blue eye-level strip observed on the campus.
   const bottom=dh*.518;
   if(rail)for(let dir of [-1,1]){
     let x1=x+dir*w*.497,x2=x+dir*1.056;
     q.ctr((x1+x2)*.5,b+bottom,-.104,Math.abs(x2-x1),opal?.118:.066,.009,opal?0xc3ceca:0x406191,'trim');
     if(!opal)q.ctr((x1+x2)*.5,b+bottom+.052,-.104,Math.abs(x2-x1),.012,.009,0xb4c3c4,'trim');
   }
   for(let door of k.doors.slice(-2)){
     const pane=door.pivot.children[1];
     if(food)continue;
     if(general)fullHeightPull(door);
     if(!pane?.isMesh||!rail)continue;
     const w=pane.geometry.parameters.width;
     const band=new T.Mesh(new T.BoxGeometry(w,opal?.118:.066,.017),new T.MeshStandardMaterial({color:opal?0xc3ceca:0x406191,roughness:.318,metalness:.13}));
     band.position.y=bottom-dh*.5;
     pane.add(band);
   }
 }
 const platform=hui?1.417:food?1.128:general?2.321:.998;
 const steps=hui?3:general?2:0,walkWidth=hui?3.054:w+.251;
 q.ctr(x,b-.132,platform*.455,walkWidth,.262,platform+.13,0xc6c7c1,'render',0,false,true);
 if(steps)q.stairs(x,platform+steps*.307,x,platform-.005,walkWidth,street+.014,b,{count:steps,edge:false,stone:0xc3c6c2,stairsMat:'render',depth:.176});
 if(hui){
  const can=b+2.683;
  q.ctr(x,can,.44,2.124,.177,.993,0x923344,'trim',0,true);
  q.ctr(x,can+.127,.438,2.126,.193,.613,0xa33745,'trim');
  q.ctr(x,can+.268,.218,2.129,.165,.461,0xb4374a,'trim');
  q.ctr(x,can-.103,.46,.732,.048,.166,0xffe4bc,'lamp');
  q.ctr(x,can-.136,1.012,2.119,.151,.054,0x772736,'trim');
  for(let t of [-1,1])q.ctr(x+t*1.038,can-.057,.432,.026,.174,1.1,0x772736,'trim');
  const t=x<0?1:-1;
  q.ctr(x+t*1.357,b+1.828,.045,.518,.712,.069,0x9e8254,'trim');
  q.sign(x+t*1.357-.219,.083,x+t*1.357+.219,.083,b+1.951,.091,'南方科技大学','#37352f');
  if((side>0&&x>0)||(side<0&&x<0)){
   const n=title.length,sz=Math.min(.473,5.326/n);
   badge(q,x,.032,b+4.217+sz*1.054*n,1.574);
   vertical(q,x-.139,.035,b+3.681+sz*1.054*n,title,sz,'#2e3b43');
   vertical(q,x+.446,.034,b+3.71+sz*1.054*n,'SUSTech',.211,'#a94431');
  }
  k.light(q.p(x,.586),can-.24,9.06,5.62);
 }else if(general){
  researchPorch(f,q,x,w);
 }else if(food){
  q.ctr(x+.398,b+.008,.524,2.582,.016,1.073,0x333436,'textile');
  for(let j of [-1,1]){
   q.ctr(x+j*(w*.5+.223),b+1.753,.036,.842,3.592,.256,0xbfaa9a,'render');
   entrancePlant(q,x+(j<0?-1.469:2.002),b,j);
  }
  // A dark powder-coated door and paired Chinese / rotated English title.
  for(const leaf of k.doors.slice(-2)){
   if(leaf.label!=='教工餐厅玻璃门')continue;
   const [frame,glass]=leaf.pivot.children;
   frame.material.color.setHex(0x252429);frame.material.metalness=.395;
   glass.material.opacity=.202;glass.material.color.setHex(0xbbc7c9);
  }
  badge(q,x+w*.5+.291,.186,b+2.618,.764);
  const u=x+w*.5+.459,a=b+2.369,A=b+.842;
  const uv=k.atlas.label(en,'#26333b','',41);
  k.face([q.pt(u-.057,a,.196),q.pt(u-.057,A,.196),q.pt(u+.057,A,.196),q.pt(u+.057,a,.196)],0xffffff,'sign',uv);
  vertical(q,x+w*.5+.236,.19,b+2.436,'创园教工餐厅',.259,'#1e1f22');
  q.sign(x-1.324,-.043,x-.601,-.043,b+1.958,.163,'创园教工餐厅','#ede9dc');
  q.sign(x-1.326,-.043,x-.594,-.043,b+1.767,.071,en,'#e7e5dd');
  q.sign(x-1.329,-.043,x-.591,-.043,b+1.491,.102,'开放时间','#e7e5dd');
 }else if(lab&&side>0&&x>0){
  badge(q,x+3.32,.02,b+2.76,.937);
  q.sign(x+3.607,.037,x+6.573,.037,b+2.804,.347,'SUSTech | SDIM','#24344c');
  q.sign(x+2.483,.037,x+9.31,.037,b+2.182,.481,title,'#263246');
  q.sign(x+2.61,.037,x+9.18,.037,b+1.673,.187,en,'#263246');
  for(let j=0;j<8;j++){
   const a=x-2.943-(j%4)*1.028;
   q.ctr(a,b+1.687-Math.floor(j/4)*.682,.074,.929,.594,.052,j===0?0xb99b65:0xb6ac97,'trim');
   for(let t=0;t<3;t++)q.ctr(a,b+1.782-Math.floor(j/4)*.682-.096*t,.102,.531+t*.038,.023,.011,0x6a6965,'trim');
  }
 }
 if(!hui||side>0||x>0){
  const edge=platform+steps*.307+.274;
  route(q,name+' · '+(side<0?'背面 ':'正面 ')+x.toFixed(1),[x,edge,street+.016],[[x,.367],[x,-1.05],[x,-f.d+.266]],b);
 }
}
// The east elevation at 202204/843 is behind a white planter fence. A
// burgundy hood and a small panel occupy the penultimate window bay.
function serviceHood(f,q,x,y,w){
 const {k}=f,p=q.pt,base=y-.303;
 k.zone='port';
 let c=0xded9cb;
 q.ctr(x,y+1.956,-.114,w+.003,3.946,.226,0xe7e8e6,'render',0,true);
 q.ctr(x,y+.135,.188,1.98,.839,.57,0xd9d9cf,'render');
 q.ctr(x,base+1.34,.037,1.662,2.691,.092,0xacaeab,'trim');
 for(let s of [-1,1]){
  const a=x+s*.394;
  q.ctr(a,base+1.35,.099,.772,2.612,.04,c,'render');
  q.ctr(x+s*.077,base+1.31,.146,.028,.307,.043,0x81827e,'trim');
  q.ctr(x+s*.862,base+2.329,.718,.026,.034,1.377,0x717679,'trim');
  q.beam(x+s*.861,base+3.237,.062,x+s*.861,base+2.45,1.266,.016,0x74212d);
  const u=x+s*1.151;
  k.face([p(u,base+2.321,.036),p(u,base+2.31,1.469),p(u,base+3.333,.034)],0x83262c,'render',null,true)
 }
 for(let s of [-1,1]){
   k.face([[0,-1],[1,0],[0,1],[-1,0]].map(([u,t])=>p(x+s*.371+u*.221,base+1.629+.221*t,.137)),0xb6392d,'trim');
   q.sign(x+s*.371-.126,.143,x+s*.371+.126,.143,base+1.635,.238,'福','#f3cc79');
 }
 for(let j=0;j<2;j++)q.ctr(x-.388,base+2.178-j*.134,.132,.451,.079,.019,j===1?0xe2dabd:0xab4837,'trim');
 k.face([p(x-1.168,base+3.361,.031),p(x-1.168,base+2.558,1.451),p(x+1.168,base+2.558,1.451),p(x+1.168,base+3.361,.031)],0xac3547,'render',null,true);
 q.ctr(x,base+2.426,1.462,2.345,.294,.045,0x942533,'render',0,true);
 for(let i=-2;i<=2;i++)q.beam(x+i*.499,base+3.366,.04,x+i*.499,base+2.571,1.459,.012,0x84333d);
 q.ctr(x,base+3.561,-.004,w-.167,.424,.091,0x3b5054,'trim');
 q.ctr(x,base+2.27,1.476,2.36,.027,.042,0x982535,'render');
 for(const s of [-1,1]){
   const u=x+1.154*s;
   q.ctr(u,base+2.331,.741,.023,.044,1.479,0x882632,'trim');
   q.beam(u,base+3.37,.031,u,base+2.565,1.469,.025,0xa23246)
 }
 for(let i=-2;i<3;i++)q.ctr(x+i*.404,base+3.486,.048,.028,.327,.058,0xa9aeac,'trim');
 for(const s of [-1,1])q.ctr(x+s*.897,base+1.719,.071,.035,1.872,.121,0xe8e8e2,'render');
 const u=x+1.212;
 q.ctr(u,y+1.656,.064,.744,1.646,.037,0xbec1bb,'trim');
 q.ctr(u,y+1.659,.091,.642,1.568,.038,0x694c5b,'trim');
 for(let j=0;j<7;j++)q.ctr(u,y+2.179-j*.082,.113,.327+.117*Math.cos(j),.024,.012,0xe0c2b9,'trim');
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)q.ctr(u-.186+i*.18,y+1.468-j*.136,.116,.142,.091,.013,(i+j)%2?0x614254:0x916774,'trim');
 k.zone='main';
}
// Blue blinds below the continuous perforated gallery in Wisdom Park.
// Seen through the glazing, each fold presents two slightly different normals.
function blueBlind(q,x,y,w,h){
 const {k}=q,folds=22,dx=w/folds;
 k.zone='port';
 for(let i=0;i<folds;i++){
  const u=x-w*.5+i*dx,sel=i%5,tint=[0x26348c,0x243583,0x25348a,0x19286d,0x273689][sel];
  for(let j of [0,1]){
   const a=u+j*dx*.5,b=a+dx*.5,z=-.282+j*.074,Z=-.208-j*.074;
   k.face([q.pt(a,y,z),q.pt(b,y,Z),q.pt(b,y+h,Z),q.pt(a,y+h,z)],tint,'textile');
  }
 }
 q.ctr(x,y+.058,-.194,w,.016,.022,0x333860,'trim');
 q.ctr(x,y+h-.042,-.199,w,.046,.022,0x666771,'trim');
}
function laneServices(f,q,front){
 const {b,k,h}=f;
 k.zone='hoses';
 if(front){
  const x=19.627;
  for(let j of [0,1]){
   const u=x+j*1.103;
   q.ctr(u,b+.028,.357,.983,.701,.451,0x31594d,'trim');
   q.ctr(u,b+.393,.354,1.015,.041,.49,0x446559,'trim');
   sheet(q,u,b+.028,.587,.948,.633,'vent',0x537160);
   q.beam(u+.231,b+.36,.381,u+.231,b+.628,.091,.026,0x859587,'trim');
   q.beam(u+.231,b+.628,.091,u+.231,b+2.873,.091,.023,0xadb6a9,'trim');
  }
 }else{
  q.ctr(-17.961,b+.213,.341,.977,.683,.471,0xdfdfd8,'trim');
  sheet(q,-17.961,b+.21,.585,.972,.651,'vent');
  const x=-18.746;
  q.posts(x,.17,b+.178,b+h+.512,.038,0xbfc5bc,false);
  for(let h of [.51,1.49,2.791,3.382])q.posts(x,.17,b+h,b+h+.041,.049,0x7a8381,false);
  for(let i=0;i<2;i++){
   const point=t=>[x-.441+.738*t,b+3.065-.307*Math.sin(t*PI)+i*.067,.148+i*.019];
   for(let i=0;i<10;i++)q.beam(...point(i/10),...point((i+1)/10),.017,0x24292b,'rubber');
  }
  q.posts(-11.23,.301,b+2.771,f.top+.109,.069,0x323437,false);
  q.beam(-11.23,b+2.771,.307,-11.23,b+2.632,.036,.068,0x373b3c,'trim','round');
 }
}
function aperture(f,q,width,y,level,side,ends=false,wings=false){
 const {k,b,h,hui,key,number}=f;
 const lab=key==='C1',food=key==='C2',garage=key==='C4',ground=level===0,commercial=!hui&&!lab&&!food&&!garage;
 const front=side>0;
 const palm=key==='C6'&&front;
 const h5=key==='H5'&&!front&&ground&&!ends;
 const h3=key==='H3'&&front&&ground&&!ends;
 if(h5)(k.silvered??=[]).push([q.p(-width+3.441,-.137),q.p(-11.731,-.137),k.ground+y+.563,k.ground+y+3.481,26.7,.649,.802,.127,.102]);
 const outdoor=ground&&!ends&&!wings&&((garage||key==='H2')&&!front||food&&front||palm);
 if(outdoor){
   // At the charging row the security grille is on the room side of the glass.
   // Glass is continuous except for the raised inset of the main doors.
   (k.silvered??=[]).push([q.p(-width,-.123),q.p(width,-.123),k.ground+y+.63,k.ground+y+3.481,21.5,garage?.194:palm?.239:.586,.755,garage?.631:palm?.457:.17,.103]);
   if(!k.mm.outsideLeaf){
     const skin=k.mm.outsideLeaf=k.mm.glaze.clone();
     skin.roughness=.159;skin.opacity=.195;skin.metalness=.18;
   }
 }
 const cuts=[],g=garage||food,bleach=hui?0xe6e7e4:lab?0xabb4bc:0xb6b5b4;
 const colour=hui?0xe8ebe7:lab?front?0xb2b7be:0xabb0b4:g?[0x8d8986,0x626569,0xa29c98,0x828288,0x9f9288,0xada39c][level]:front?level?0x8c898a:0x585d61:level%2?0x75767b:0xb0acad;
 const c=garage&&!front&&ground&&!ends?0xa9a792:ends&&!hui?(lab?(level%2?0xa5a9af:0xc6c8c7):level%2?0x77797f:0xbebbb9):colour;
 k.zone='main';
 if(ground&&!ends&&!wings){
  for(const [x,s]of f.entries)if(s===side){
   const a=side*x,w=hui?1.81:commercial?5.83:lab?3.478:food?4.422:4.672;
   cuts.push({x:a,l:a-w/2,r:a+w/2,w,door:true});
  }
 }
 if(ends&&!wings&&ground&&!garage&&(hui||food&&side>0||commercial&&side<0&&number>=8)){
  cuts.push({x:0,l:-1.409,r:1.409,w:2.818,gable:true});
 }
 if(garage&&front&&!ends&&!wings&&ground){
  for(let a of [-11.741,-3.76,4.528])cuts.push({l:a-3.139,r:a+3.139,x:a,w:6.278,shutter:true});
 }
 if(lab&&front&&!ends&&ground)cuts.push({l:-21.893,r:-16.796,x:-19.345,w:5.097,shutter:true});
 if(food&&front&&ground&&!ends&&!wings){
  // The grille immediately adjoins the lettering on the staff canteen pier.
  cuts.push({x:6.069,l:5.222,r:6.916,w:1.694,n:2,sy:1.047,wh:2.041,visible:false,j:101,staff:true})
  cuts.push({x:9.061,l:8.115,r:10.007,w:1.892,n:2,sy:1.026,wh:1.967,visible:true,j:102})
 }
 const w=width;
 const endGap=ends?1.18:hui?3.508:commercial?3.456:food?.377:1.45;
 let count=ends?Math.round(w*.521):hui?14:commercial?14:lab?14:Math.max(1,Math.round((2*w-endGap*2)/3.862));
 const room=f.rooms.find(r=>r.level===level+1);
 if(wings)count=Math.max(1,Math.round((2*w-.781)/4.237));
 const pitch=2*(w-endGap)/count;
 for(let j=0;j<count;j++){
  const x=(j+.5-count*.5)*pitch;
  let ww=ends?Math.max(.842,pitch*.475):pitch*(hui?.839:commercial&&front?.808:.739);
  let a=x;
  if(ends&&hui){
   if(j===2||j===3)continue;
   a=(j%2?1.409:-1.409)+(j>=3?4.907:-4.907);ww=1.254;
  }
  if(commercial&&front&&!ends){
   a+=pitch*.067*(j%2?-1:1);ww=pitch*.696;
  }
  const l=a-ww*.5,r=a+ww*.5;
  if(l<-w+.032||r>w-.032||ww<.751||cuts.some(o=>l<o.r+.133&&r>o.l-.133))continue;
  if(lab&&!ends&&front&&ground&&a>-1.9)continue;
  if(ends&&commercial&&level===1&&r>w-2.605)continue;
  const visible=(ends&&front&&room?.type==='flow'&&a<-.916)||(!ends&&front&&room&&a>room.l-.45&&a<room.r+.45)||food&&ground&&a<f.w-5.251||ends&&level>0&&Math.abs(a)<1.14;
  const highVent=!ends&&ground&&((!front&&key==='H3'&&j!==1&&j!==11)||(!front&&key==='H4'&&j>9));
  const wh=h3&&j>=11?1.021:highVent?.537:ends?1.511:hui?(ground?2.439:2.252):commercial?2.139:lab?1.98:2.048;
  const sy=h3&&j>=11?1.729:highVent?2.741:hui&&ground?.803:ends?1.083:.845;
  cuts.push({l,r,x:a,w:ww,n:ends?2:hui?4:3,sy,wh,visible,j});
 }
 if(front&&room&&(room.type==='flow'||room.type==='multipurpose'))room[ends?'endCuts':'outerCuts']=cuts;
 cuts.sort((a,b)=>a.l-b.l);
 for(const z of cuts){
  if(z.door)portico(f,q,z.x,side,z.w);
  else if(z.gable){
   k.zone='port';
   q.gate(z.l,-.145,z.r,-.145,y,h-.254,{pitch:1.04,framing:frameSteel,doors:{doorH:2.437,width:1.876,fixed:true}});
   const step=hui?.92:.426;
   q.ctr(0,y-.172,.594,3.277,.344,1.471,0xc7cac6,'render',0,false,true);
   if(hui)q.stairs(0,1.309+step,0,1.309,3.22,f.street+.021,y,{count:3,edge:false,stairsMat:'render'});
   q.ctr(0,y+2.913,.578,3.681,.138,1.517,0xc7ccc8,'trim',0,true);
   if(!hui||!(f.key==='H1'&&side>0))route(q,f.name+' · 山墙 '+side,[0,1.526+step,f.street+.021],[[0,0],[0,-2.62]],y);
  }else if(z.shutter){
   const ht=h-.411;
   k.zone='port';q.ctr(z.x,y+h*.5,-.147,z.w,h,.233,lab?0xa68e6d:0x676b6b,'trim',0,true,true);
   sheet(q,z.x,y+ht/2,.008,z.w,ht,'baffle',lab?0xbfa680:0xa7b2b6);
   q.ctr(z.x,y+ht,.083,z.w+.24,.268,.39,0x545b5e,'trim',0,true);
   for(const s of [-1,1])q.ctr(z.x+z.w*.496*s,y+ht/2,.058,.067,ht,.113,0x464d4e,'trim');
  }else{
   const {x,sy,wh,n,l,r,j}=z;
   if(key==='H2'&&!ends&&!front&&ground&&j===1){
    serviceHood(f,q,x,y,r-l);continue
   }
   k.zone='main';
   q.ctr(x,y+sy/2,-.127,r-l,sy,.253,c,'render',0,true);
   q.ctr(x,y+(sy+wh+h)/2,-.127,r-l,h-sy-wh,.253,c,'render',0,true);
   if(h5&&(j===1||j===2))blueBlind(q,x,y+sy,r-l,wh);
   if(h5&&j===3){
    q.ctr(x,y+1.26,-.082,r-l,2.519,.171,0xe0e2df,'render');
    q.ctr(l+.437,y+1.176,.021,.819,2.341,.044,0x818786,'trim');
    sheet(q,l+.436,y+1.182,.048,.728,2.176,'baffle',0x666c69);
    windowBay(q,x,0,y+2.936,r-l,.569,3,{tint:0x434e73});
    continue;
   }
   windowBay(q,x,0,y+sy+wh/2,r-l,wh,h3&&j>=11?3:n,{open:z.visible||h5&&j<3,bar:!z.staff&&(food||commercial&&!front&&level<=1),bands:false,tint:z.staff?0x595d59:commercial&&front?0x85979e:0x667979});
   if(key==='H2'&&!front&&!ends&&ground&&j<6){
    // Four slim ivory glazing beads in the office windows under the long balcony.
    q.ctr(x,y+sy+wh*.788,.006,r-l,.049,.036,0xdfe1d8,'render');
    for(let i=1;i<4;i++)q.ctr(l+i*(r-l)*.25,y+sy+wh*.507,-.013,.024,.984*wh,.034,0xdae0dc,'render')
   }
   if(z.staff || (garage&&!front&&ground&&!ends)){
    const a=y+sy+.038,h=wh*(z.staff?.721:.814)-.049,N=Math.round((r-l)/(z.staff?.131:.159))
    for(let j=0;j<=N;j++){
     const u=l+.039+(r-l-.078)*j/N
     q.ctr(u,a+h*.5,garage?-.128:.016,.012,h,garage?.011:.016,0x898b85,'trim')
    }
    for(let v of z.staff?[0,.249,.497,.746,1]:[0,.157,.893,1])q.ctr(x,a+h*v,garage?-.124:.023,r-l-.043,.013,garage?.011:.018,0x80817e,'trim')
    if(garage){
     q.ctr(x,y+sy+wh+.193,.023,r-l+.074,.377,.051,0xd4c9a8,'render');
     q.ctr(x,y+sy-.129,.021,r-l+.073,.251,.046,0xd1c9b5,'render');
    }
   }
   if(outdoor&&!z.visible)sheet(q,x,y+sy+wh*.5,-.115,r-l-.026,wh-.016,'outsideLeaf',0x839897);
   if(!front&&!ends&&level>0&&j%2===0&&!hui){
    const xx=x+(r-l)/2+.409;
    condenser(q,xx,.059,y+.379,lab&&j%4===0?2:1);
    if(lab&&j%4===2)condenser(q,x-.947,.053,y+.23);
   }
   if(key==='H3'&&front&&!ends&&ground){
    const ww=(r-l)*.913,cy=y+.289;
    q.ctr(x,cy,.011,ww,.384,.029,0x373e3b,'trim')
    for(let j=0;j<4;j++)q.ctr(x+(j-1.5)*ww/4,cy,.025,ww*.226,.284,.015,0x27343b,'trim')
    q.ctr(x,cy-.201,.041,ww+.067,.044,.107,0xaab2af,'render')
   }
   if(key==='H2'&&!front&&!ends&&level===1&&j<5)condenser(q,x+.816,.083,y+.028,1,false);
   if(hui&&!ends&&level>0&&j%3!==0)condenser(q,x,.081,y+.036,1,false);
   if(hui&&!ends&&ground&&wh>1.2){
    k.zone='port';
    q.ctr(x,y+2.83,.016,r-l,.138,.074,ivory,'trim');
   }
  }
 }
 let previous=-w,hit=-w;
 k.zone='main';
 for(const o of [...cuts,{l:w,r:w,stop:true}]){
  if(o.l>previous+.004)q.ctr((previous+o.l)*.5,y+h*.5,-.126,o.l-previous+.004,h,.253,c,'render',0,true);
  previous=o.r;
  if(o.door||o.gable||o.stop){
   if(o.l-hit>.014)q.k.solidBox(q.p((hit+o.l)/2,-.136),y+h/2,o.l-hit,h,.267,q.a);
   hit=o.r;
  }
 }
 if(ends||wings)return;
 if(level>0&&(hui||front&&commercial||lab&&front||garage&&front))covering(q,-w+endGap,w-endGap,y+.018,hui?1.181:lab?1.217:garage?.979:1.015,lab?'fence':'perforated',hui?.888:lab?1.191:.774,lab?0x93b2b1:0xd2d8dd);
 if((hui||lab)&&ground&&front)namePlate(q,(hui?1:-1)*(w-2.177),b+h*1.831,1.729,f);
 if(!front&&level===1&&commercial)namePlate(q,w-1.738,b+h*1.975,1.768,f);
}
// The shaded palm walk has a continuous pipe under the aluminium ledge.
// The first branch turns back inside the covered plant area near the end.
function palmPipe(f,q){
 const {k,b,w}=f,start=f.entry+6.719,end=w-3.293,y=b+3.162,z=.431;
 k.zone='hoses';
 q.beam(start,y,z,end,y,z,.151,0xc5b68e,'trim','round');
 const count=10;
 for(let j=0;j<=count;j++){
  const u=start+(end-start)*j/count;
  q.beam(u-.026,y,z,u+.026,y,z,.159,0xa99f7f,'trim','round');
  if(j%2===1){
   q.ctr(u,y-.207,.022,.047,.432,.051,0x393530,'trim');
   q.ctr(u,y-.171,.272,.047,.049,.558,0x423e39,'trim');
   q.beam(u,y-.41,.021,u,y-.171,.432,.022,0x38342f,'trim');
  }
 }
 // Bend the run through two elbows towards the return openings.
 for(const [x,d]of [[start,-1],[end,1]]){
  let u=x,v=z;
  for(let i=1;i<=6;i++){
   const a=i*PI/12,U=x+d*.293*Math.sin(a),V=z-.293*(1-Math.cos(a));
   q.beam(u,y,v,U,y,V,.153,0xbeb590,'trim','round');
   k.primitive('smooth',q.p(U,V),y,.302,.302,.302,0xbeb590,'trim');
   u=U;v=V;
  }
  q.beam(u,y,v,u,y,-.17,.152,0xbeb590,'trim','round');
 }
 for(const x of [start-1.716,end-3.15]){
  q.beam(x,y+.529,.537,x,y+.16,.537,.113,0xd2ccb1,'trim','round');
  q.beam(x,y+.171,.548,x,y+.022,.384,.115,0xd2ccb1,'trim','round');
  q.beam(x,y+.023,.388,x,y+.023,-.161,.112,0xd2ccb1,'trim','round');
 }
}
// Rear service rise across from the palms, with three separate condensers.
function exhaust(f,q){
 const {k,b,top}=f;
 k.zone='hoses';
 for(let x of [-17.229,-16.145,-15.061]){
  const y=b+2.539;
  q.ctr(x,y+.316,.323,1.017,.631,.465,0xd4d4c8,'trim',0,true);
  sheet(q,x,y+.311,.567,.991,.602,'vent');
  for(const u of [x-.325,x+.325]){
   q.ctr(u,y-.04,.307,.048,.049,.616,0x747b76,'trim');
   q.beam(u,y-.33,.009,u,y-.061,.482,.022,0x777d76,'trim');
  }
  q.beam(x+.411,y+.123,.362,x+.443,y-.108,.079,.034,0x969587,'trim');
 }
 for(const [u,lo,width] of [[-16.019,5.478,.658],[-13.623,4.826,.417]]){
  const y=b+lo;
  q.ctr(u,(top+y)/2+.144,.616,width,top-y+.312,.461,0xaeb6b7,'steel',0,true);
  q.ctr(u,y,.367,width,.422,.753,0xb5bebd,'steel',0,true);
  const rise=new T.Quaternion().setFromEuler(new T.Euler(.781,q.a,0,'YXZ'));
  k.box(q.p(u,.722),y+.095,width,.431,.466,0xabb5b6,'steel',rise);
  for(let h=y+.33;h<top-.03;h+=1.121){
   q.ctr(u,h,.613,width+.038,.051,.506,0x798484,'trim');
   q.ctr(u,h+.023,.609,width+.047,.016,.517,0xbfc6c4,'trim');
   q.ctr(u-width*.41,h,.209,.062,.06,.399,0x747a7a,'trim');
  }
  for(let s of [-1,1])q.ctr(u+width*.47*s,(top+y)/2,.854,.015,top-y,.023,0xc2cbcd,'trim');
 }
}
function trim(f,q,w,s){
 const {k,b,h,n,hui,key,number,top}=f;
 const lab=key==='C1',commercial=!hui&&number>=5,garage=key==='C4',food=key==='C2',front=s>0;
 if(hui){
  k.zone='ribbon';
  q.ctr(0,top-.557,.46,w*2-6.476,.16,1.236,0x909799,'trim',0,true);
  for(let j=-7;j<=7;j++){
   const x=j*(w-3.508)/7;
   q.ctr(x,b+(top-b)*.5,.093,.223,top-b,.171,0xe0e2de,'render',0,true);
   if(front&&j%2===0&&Math.abs(j)<7){
    k.zone='fins';
    const high=(n-1)*h;
    for(let i=1;i<n;i++)sheet(q,x,b+h*(i+.5),1.151,1.676,h,'baffle',0xaf5842);
    for(let t of [-1,1])q.ctr(x+t*.831,b+h+high/2,1.11,.079,high,.117,0x985341,'trim',0,true);
    for(let i=1;i<n;i++)q.ctr(x,b+i*h+.016,1.024,1.697,.136,.373,0x994733,'trim');
    k.zone='ribbon';
   }
   if(j%2)q.ctr(x,top-.231,.262,.107,.528,.114,0x6b7774,'trim');
  }
  if((front&&key==='H3')||(!front&&key==='H5'))laneServices(f,q,front);
  if(!front&&key==='H3'){
   k.zone='equipment';
   const duct=0x9ea6a5;
   for(let j of [-5,-1,4]){
    const x=j*(w-3.508)/7;
    for(let [y0,y1,r]of [[1.041,2.382,x-.716],[2.309,2.555,x-.299],[2.477,top-b+.591,x+.074]]){
     if(y1<3)q.ctr(r,b+(y0+y1)/2,.302,.446,y1-y0,.461,duct,'trim',0,true);
     else q.ctr(r,b+(y0+y1)/2,.746,.464,y1-y0,.479,duct,'trim',0,true);
    }
    q.ctr(x-.382,b+2.35,.374,.846,.479,.463,duct,'trim');
    q.ctr(x+.075,b+2.503,.445,.492,.574,1.061,duct,'trim');
    q.ctr(x-.713,b+1.043,.284,.479,.489,.786,duct,'trim');
    for(let t=0;t<16;t++)q.ctr(x+.074,b+2.813+t*1.217,.746,.501,.042,.516,0x727c79,'trim');
   }
   for(let j of [1,11]){
    const x=(j-6.5)*(w-3.508)/7;
    q.ctr(x,b+1.271,.052,1.601,2.542,.126,0xbfc0b7,'render');
    q.ctr(x,b+1.23,.118,.023,2.461,.031,0x7c7b71,'trim');
    q.ctr(x+.124,b+1.126,.145,.041,.289,.062,0x62685f,'trim');
    q.ctr(x,b+2.702,.133,1.91,.092,.413,0xabafad,'trim',0,true);
    for(let t of [-1,1])q.ctr(x+t*.367,b+1.83,.124,.431,.139,.015,0x60807f,'trim');
   }
  }
  q.ctr(0,top+.019,.389,2*w-6.523,.094,.726,0x687877,'trim',0,true);
  return;
 }
 if(front&&key==='C6')palmPipe(f,q);
 if(!front&&key==='C5')exhaust(f,q);
 if(front&&commercial){
  k.zone='ribbon';
  const run=w-3.456;
  for(let i=-3;i<=3;i++){
   const x=i*run/3.5;
   q.ctr(x,b+h+(n-1)*h*.5,.046,1.349,(n-1)*h,.115,0xaa7744,'render');
   for(const t of [-1,1])q.ctr(x+t*.424,b+h+(n-1)*h*.5,.197,.047,(n-1)*h,.057,0xe3c587,'trim');
   for(let j=1;j<n;j++)q.ctr(x,b+(j+.511)*h,.112,1.366,.058,.102,0x8b6a46,'trim');
  }
  for(const t of [-1,1]){
   const x=t*(w-1.553);
   q.ctr(x,b+(n+.104)*h/2,.069,3.079,(n+.104)*h,.226,0xa7a1a0,'render',0,true);
   for(let j=1;j<n;j++)if(!(j===2&&t===(number>=8?1:-1)))windowBay(q,x,.333,b+j*h+1.723,1.146,.674,2,{bar:true});
  }
  namePlate(frame(k,q.p(0,.168),q.a),(number>=8?1:-1)*(w-(key==='C10'?.937:2.113)),b+h*(key==='C10'?2.112:2.54),1.751,f);
 }
 if(front&&lab){
  k.zone='garden';
  for(let j=1;j<n;j++)for(let i=-10;i<=10;i++){
   if((i+3*j)%6===1)continue;
   const x=i*2.109;
   q.ctr(x,b+j*h+1.163,1.008,1.593,.183,.339,0x6d6259,'render');
   tuft(k,q.p(x,1.099),b+j*h+1.206,1.559,.437,.479,0x759758,q.a);
   const d=.441+k.rand()*.813;
   sheet(q,x,b+j*h+1.27-d*.413,1.276,1.602,d,'trailing',0x73974b);
   if(i%3===0)for(let u=0;u<4;u++)k.primitive('globe',q.p(x+(k.rand()-.5)*1.51,1.259),b+j*h+1.372+k.rand()*.173,.175,.129,.173,0xcf4f75,'leaf');
  }
 }
 if(food||!front||garage){
  k.zone='hoses';
  for(let i=0;i<5;i++){
   const x=(i-2)*(w-1.324)/2;
   if(food&&front&&(Math.abs(x-f.entry)<2.741||i===3))continue;
   q.posts(x,.119,b+.048,top+.14,.059,0xbdc1bc,false);
   for(let j=0;j<n;j++){
    q.posts(x,.119,b+j*h+1.144,b+j*h+1.189,.074,0x78817f,false);
    q.beam(x,b+j*h+1.872,.117,x+.422,b+j*h+1.872,.117,.041,0xbabfb9);
   }
  }
  if((lab||food)&&!front)for(let i=0;i<4;i++){
   const x=(i-1.5)*w*.463;
   q.ctr(x,b+(top-b+1.34)*.5,.29,.413,top-b+1.34,.451,0x939d9d,'trim');
   for(let j=0;j<n;j++)q.ctr(x,b+j*h+1.944,.326,.471,.086,.477,0x697278,'trim');
  }
 }
}
// Node 389 faces the short return at the north end of Innovation Park 8.
// The pale and graphite panels continue behind a shallow service canopy.
function alleyReturn(f,q){
 const {k,d,b}=f,y=b-.249;
 k.zone='main';
 const colours=[0x4e5964,0x777d87,0xb0b5b8,0xc7ccd0];
 const rows=[[0,2,0,1,0,1,0,2],[2,0,2,1,0,2,1,0],[1,0,1,0,2,0,2,1],[0,2,1,2,0,1,0,2]];
 let low=y;
 for(const [j,row] of rows.entries()){
  const high=y+[2.512,6.381,10.263,14.145][j];
  for(let i=0;i<row.length;i++){
   const l=i*1.348-.568,r=i===7?d:l+1.348;
   q.ctr((l+r)/2,(low+high)/2,.012,r-l-.008,high-low-.009,.055,colours[row[i]],'render');
  }
  low=high;
 }
 k.zone='port';
 q.ctr(3.524,y+1.196,.067,1.177,2.341,.081,0x3e484d,'trim');
 q.ctr(3.524,y+1.181,.122,1.063,2.258,.041,0xb4b5ab,'trim');
 q.ctr(3.174,y+1.027,.171,.064,.144,.048,0x5b6160,'alum');
 q.ctr(3.583,y+2.476,.652,2.589,.156,1.378,0x494f56,'trim',0,true);
 for(let u of [2.82,4.346])q.ctr(u,y+2.358,.524,.047,.097,1.015,0x5b6466,'trim');
}
export function envelope(f){
 const {k,b,w,d,h,n,key,hui}=f;
 const garage=key==='C4';
 for(const t of [1,-1]){
  const q=frame(k,f.p(0,d*t),f.a+(t>0?0:PI)),L=garage&&t>0?17.86:w;
  for(let i=0;i<n;i++)aperture(f,q,L,b+i*h,i,t);
  trim(f,q,L,t);
  if(!garage){
   const g=frame(k,f.p(t*w,0),f.a+t*PI/2);
   for(let i=0;i<n;i++)aperture(f,g,d,b+i*h,i,t,true);
   if(t>0&&key==='C8')alleyReturn(f,g);
   if(hui){
    k.zone='port';
    const title=f.key==='H2'&&t>0?'南科大环境学院':f.tenant[0];
    badge(g,-8.67,.056,b+2.476,1.29);
    g.sign(-8.213,.083,-3.497,.083,b+2.584,.489,title,'#2b3942');
    g.sign(-8.213,.084,-3.497,.084,b+2.157,.229,'SUSTech  |  '+f.tenant[1],'#243a45');
    if(f.key==='H2')g.sign(2.937,.069,7.34,.069,b+2.279,.476,'创新创业学院','#14696a');
    namePlate(g,d-2.186,b+2*h+1.763,1.769,f);
   }else if(!f.hui&&f.number>=5)namePlate(g,d-1.774,b+1.826*h,1.688,f);
  }
 }
 if(garage){
  const ring=f.q(f.plan.outline);
  edgeLoop(ring,(a,z,i)=>{
   if(i===3||i===7)return;
   const g=frame(k,at(a,z,.5),yaw(a,z));
   for(let j=0;j<n;j++)aperture(f,g,distance(a,z)/2,b+j*h,j,1,true,true);
  });
 }
}
