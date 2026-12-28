import {coffeeTools} from './coffee.js';
// Public counter and studio fittings. The small displays are illustrative.
import * as T from 'three';
import {frame,surface,texture} from '../gym/frame.js';
import {PI,TAU,yaw,seedRand} from '../center/kit.js';
import {monitor,volume,table,chair,plant,lounge,shelf,coffee} from '../center/furniture.js';
import {leaflets} from './halls.js';
import {salon,cafe,lowCabinet} from './inside.js';
import {screen,ivory,iron,white} from './finishes.js';
import {book,espresso,podium,drone,printer,cup,packageBox} from './appliances.js';
const cream=0xe2d0ad,brass=0xc3a767,cherry=0xa64e3c,slate=0x384b49,hazel=0xc7a57e;
function kiosk(q,x,z,b,type=0){
 const {k}=q;
 const color=[0x29706c,0x40565c,0x4479a0][type];
 q.ctr(x,b+.885,z,.612,1.741,.41,0xdae0da,'alum',0,false,true);
 q.ctr(x,b+.09,z,.663,.152,.579,0x444e49,'rubber');
 q.ctr(x,b+1.318,z+.216,.549,.696,.042,0x1d2525,'alum');
 q.ctr(x,b+1.328,z+.239,.472,.571,.018,0xb7dadd,'line');
 q.ctr(x,b+1.476,z+.251,.462,.212,.012,color,'read');
 const title=['校园卡服务','自助借还','代收查询'][type];
 q.sign(x-.213,z+.259,x+.213,z+.259,b+1.496,.081,title,'#fcf6df');
 for(let i=0;i<4;i++)q.ctr(x+(i%2-.5)*.227,b+1.29-Math.floor(i/2)*.136,z+.254,.2,.113,.016,i%3?color:0xc29d5d,'read');
 q.ctr(x,b+.857,z+.236,.437,.136,.093,0x253333,'alum');
 q.ctr(x,b+.862,z+.284,.356,.024,.013,0x161f1e,'solid');
 q.ctr(x,b+.278,z+.221,.468,.097,.07,color,'alum');
 let state=0;
 const text=[['宿舍与校园卡事务可在学生事务中心咨询','失物招领区在服务台旁'],['阅览区设在窗边，书架分列两侧','自助台旁放着一本可拿起的样书'],['这间收发室位于湖畔 5 栋首层','湖畔信件和小件包裹在此分柜存放']][type];
 k.action(q.p(x,z+.248),b+1.317,'查看'+title+'指引',()=>text[(state++)%text.length],1.739);
}
function canopy(q,w=6.66,depth=1.966){
 const {k}=q;
 q.ctr(w/2,3.886,depth/2,w+.023,.096,depth,0x78979d,'glaze');
 for(let i=0;i<6;i++){
  const u=w*(i+.15)/5.3;
  q.ctr(u,3.821,depth/2,.074,.098,depth+.163,0x374747,'alum');
  q.ctr(u,3.771,depth-.297,.193,.124,.139,white,'lamp');
  q.beam(u,4.203,.019,u,3.908,depth-.259,.013,iron);
 }
 q.ctr(w/2,3.876,depth+.051,w+.096,.08,.075,0x2e4141,'steel');
}
export function registration(q){
 const {k,b,w,d}=q;
 canopy(q,w,1.866);
 // The 2022 handbook shows the orange dot-matrix panel, a white
 // "学生事务中心" vertical letter decal and yellow lobby furniture.
 k.mm.perfWindow=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.589,alphaTest:.45,
  map:texture(512,512,(c,w,h)=>{
   for(let i=0;i<46;i++)for(let j=0;j<46;j++){
    const x=(i+.5)*w/46,y=(j+.5)*h/46;
    const leaf=Math.hypot((i-18)/16,(j-9)/12)<1||Math.hypot((i-36)/10,(j-14)/9)<1;
    const stem=Math.abs(i-18-4*Math.sin(j*.123))<3.6;
    let r=leaf||stem?4.828:1.37;
    c.fillStyle=leaf||stem?'#ba6743':'#cf9365';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
   }
  })});
 screen(q,1.516,1.933,.082,2.903,3.755,white,'perfWindow');
 for(let i=0;i<4;i++){
  if(i<2)q.sign(5.487,.071,6.058,.071,2.106-.812*i,.721,'学生'[i],'#f9f2da');
  q.sign(6.095,.071,6.435,.071,2.316-.476*i,.339,'事务中心'[i],'#f9f2da');
 }
 q.sign(5.257,.083,6.548,.083,3.305,.516,'S U S T e c h','#f3c26a');
 q.ctr(3.57,b+1.698,-5.48,5.666,3.343,.102,0x567771,'read');
 q.sign(1.589,-5.412,5.344,-5.412,b+2.376,.416,'学生事务中心','#fff8df');
 q.sign(1.889,-5.408,5.001,-5.408,b+2.072,.138,'STUDENT AFFAIRS CENTER','#f3d6a5');
 lowCabinet(q,3.648,-3.896,b,4.313,.94,.816);
 for(const x of [2.651,4.652]){
  monitor(k,q.p(x,-3.909),b+.941,q.a+PI);
  chair(k,q.p(x,-4.764),b,q.a+PI,{col:0x5b6f6a,swivel:true,label:'在事务台就座'});
  q.ctr(x,b+1.027,-3.517,.324,.167,.013,0x276861,'alum');
 }
 q.sign(2.471,-3.501,2.819,-3.501,b+1.028,.077,'失物招领','#f7eed2');
 q.sign(4.461,-3.501,4.816,-3.501,b+1.028,.077,'咨询台','#f7eed2');
 kiosk(frame(k,q.p(.619,-3.347),q.a+PI/2),0,0,b,0);
 plant(k,q.p(.512,-4.868),b,1.216);
 for(let i=0;i<3;i++)chair(k,q.p(.618+.824*i,-1.073),b,q.a,{col:0xe4b85c,label:'在等候区坐下'});
 plant(k,q.p(6.054,-.651),b,.954);
 q.spawn('学生事务中心',5.898,-1.487,b,2.521,-4.771,b+1.324);
}
export function bistro(q){
 const {k,b,w,d}=q;
 const z=-d+.161;
 q.ctr(4.189,2.034,z,8.126,3.932,.082,0x3d5b51,'read');
 q.ctr(4.05,.716,z+.078,7.953,1.31,.089,0x925e40,'wood');
 q.sign(1.965,z+.059,4.505,z+.059,2.522,.493,'致仁咖啡','#f5e9c6');
 q.sign(1.993,z+.059,4.478,z+.059,2.127,.169,'Z H I R E N   C O F F E E','#edca9d');
 for(let i=0;i<2;i++){
  const x=5.592+i*1.161;
  q.ctr(x,2.356,z+.067,1.036,1.139,.049,0x233731,'read');
  q.sign(x-.429,z+.095,x+.429,z+.095,2.706,.111,i?'手冲与茶饮':'意式咖啡','#ffe9b7');
  for(let j=0;j<6;j++){
   const t=x-.19+k.rand()*.041;
   for(const a of [t,x+.324])q.ctr(a,2.504-j*.107,z+.101,a===t?.333+.117*k.rand():.072,.017,.009,0xf7e9c5,'read');
  }
 }
 lowCabinet(q,4.109,-7.126,b,6.284,.956);
 cafe(q,4.132,-5.175,b);coffeeTools(q);
 // Distinct counter seats, little two-tops, stems and warm pendants.
 for(const x of [1.581,4.109,6.486]){
  coffee(k,q.p(x,-1.827),b,.502,.731,0xcda77d);
  for(const s of [-1,1])chair(k,q.p(x,-1.827+s*.742),b,q.a+(s>0?0:PI),{col:0x4e695f,frame:0x66483a,label:'在咖啡桌旁坐下'});
  q.posts(x,-1.819,b+.768,b+.877,.046,0xe9d5b7,false);
  q.posts(x,-1.819,b+.878,b+.883,.04,0x674835,false);
 }
 shelf(k,q.p(11.973,-4.215),b,q.a-PI/2,5.487,{height:2.277,lit:true,bays:5});
 salon(q,9.822,-4.417,b,0x3c5b54,3);
 plant(k,q.p(10.323,-.675),b,1.798);
 plant(k,q.p(.623,-6.945),b,1.361);
 q.spawn('湖畔 1 栋 · 致仁咖啡',7.554,-2.078,b,3.237,-5.469,1.539);
}
export function office(q,reading=false,red=false){
 const {k,w,d,b,i}=q;
 const x=w/2,z=-d+.966;
 if(red){
  for(const s of [-1,1]){
   const t=i+s*1.169;
   q.ctr(t,b+1.319,.083,.224,1.992,.032,0x9c332b,'solid');
   const str=s>0?'致誠書院':'至誠致遠';
   for(let m=0;m<4;m++)q.sign(t-.118,.105,t+.118,.105,b+1.968-.374*m,.232,str[m],'#efd59b');
   plant(k,q.p(t+s*.445,.612),b,1.052);
  }
 }
 if(reading){
  shelf(k,q.p(x,-d+.457),b,q.a,w-.746,{height:2.154,lit:true,bays:5});
  table(k,q.p(x,-d*.561),b,q.a,3,{width:w-.25<4?w-1.357:3.194,lamps:true,props:.41,material:'desk',chairColor:[0x737c68,0xb38a65],label:'在书院阅览区就座'});
  shelf(k,q.p(i>x?.474:w-.472,-1.838),b,q.a+(i>x?1:-1)*PI/2,2.738,{height:1.452,bays:3});
 }else{
  const length=w-1.127;
  lowCabinet(q,x,-d+.476,b,length,.915,.576);
  q.ctr(x,b+2.129,-d+.136,length-.136,1.328,.092,red?0x824437:0x49665f,'read');
  q.sign(x-length*.403,-d+.193,x+length*.403,-d+.193,b+2.267,.407,q.label,'#f8e5bf');
  q.sign(x-length*.376,-d+.193,x+length*.376,-d+.193,b+1.972,.124,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','#ffe4bf');
  const inFront=-d+2.443,t=Math.max(2,Math.floor(w/2.37));
  table(k,q.p(x,inFront),b,q.a,t,{width:length-.085,sides:[-1],top:.763,lamps:false,screen:true,offset:.263,frame:0x65716c,material:'wood',chairColor:0x6c7a6c,label:'在书院长桌旁坐下',swivel:true});
  const y=i>x?1.224:w-1.213;
  chair(k,q.p(y,-1.084),b,q.a,{col:0xd9b582,label:'在书院会客处坐下'});
  chair(k,q.p(y+(i>x?.742:-.742),-1.084),b,q.a,{col:0x70928a,label:'在书院会客处坐下'});
 }
 plant(k,q.p(i>x?.448:w-.452,-.472),b,1.165);
}
export function makers(q){
 const {k,w,d,b}=q;
 q.ctr(w*.5,b+1.614,-d+.157,w-.466,3.221,.121,0x405658,'read');
 q.sign(.877,-d+.232,w-.886,-d+.232,b+2.574,.426,'创客空间','#f6e5bd');
 lowCabinet(q,w*.5,-d+.776,b,w-1.06,.934,1.002);
 for(let i=0;i<3;i++)printer(q,1.697+i*1.387,-d+.867,b+.967,i===0);
 for(const u of [1.445,4.534]){
  table(k,q.p(u,-d*.461),b,q.a+PI/2,2,{material:'desk',width:2.928,lamps:false,props:.28,sides:[u<3?-1:1],label:'在创客长桌旁坐下'});
  drone(q,u,-d*.513,b+.756,0x353532);
 }
 shelf(k,q.p(5.948,-d*.549),b,q.a-PI/2,4.866,{bays:4,height:1.678});
 plant(k,q.p(.649,-.562),b,.944);
 q.spawn('湖畔 3 栋 · 创客空间',3.145,-1.433,b,3.06,-7.362,1.217);
}
export function readingSpace(q){
 const {k,w,d,b}=q;
 shelf(k,q.p(3.653,-5.609),b,q.a,6.449,{lit:true,bays:7});
 shelf(k,q.p(10.439,-5.609),b,q.a,5.476,{lit:true,bays:6});
 shelf(k,q.p(2.235,-3.757),b,q.a,3.583,{lit:true,bays:4,height:1.376});
 const kioskSide=frame(k,q.p(5.928,-2.493),q.a+PI/2);
 kiosk(kioskSide,0,0,b,1);
 lowCabinet(q,4.877,-2.592,b,1.234,.879,.917);
 q.ctr(4.877,b+.861,-2.592,1.279,.036,.956,0xe4c9a3,'wood',0,false,true);
 book(q,4.862,-2.354,b+.881,0x335e6c);
 q.ctr(4.918,1.702,-2.884,1.438,.43,.076,0x395953,'read');
 q.sign(4.237,-2.836,5.596,-2.836,1.704,.176,'自 助 借 还','#f8dda8');
 for(const x of [4.396,5.439])q.posts(x,-2.891,b+.901,b+1.453,.018,slate,false);
 table(k,q.p(2.38,-1.473),b,q.a,3,{material:'wood',width:3.791,depth:.849,lamps:true,props:.446,chairColor:0x7b7762,label:'在自助图书区就座'});
 table(k,q.p(10.724,-3.562),b,q.a,4,{material:'wood',width:4.246,depth:1.268,lamps:true,props:.335,chairColor:0x617770,label:'在自助图书区就座'});
 q.sign(4.926,.091,9.553,.091,3.183,.319,'无人值守图书馆','#fff1c5');
 q.spawn('湖畔 4 栋 · 自助借还',7.49,-1.34,b,5.594,-4.823,1.411);
}
function parcelRack(q,x,z,w,n){
 const {k,b}=q;
 const d=.673;
 q.ctr(x,b+1.194,z-.351,w,2.382,.064,0xb7beb8,'alum');
 for(let i=0;i<=n;i++)q.ctr(x-w/2+w/n*i,b+1.187,z,.038,2.373,d,0x446571,'alum');
 for(let j=0;j<=5;j++)q.ctr(x,b+.09+j*.444,z,w+.035,.048,d,0xc1c8c3,'alum');
 for(let i=0;i<n;i++)for(let j=0;j<5;j++){
  if(k.rand()>.713)continue;
  const u=x-w/2+w/n*(i+.5),v=z-.033,h=.161+k.rand()*.191,sz=.218+k.rand()*.314;
  const y=b+.117+j*.444+h/2,dz=.31+k.rand()*.225;
  q.ctr(u,y,v,sz,h,dz,k.blend(0xba946b,.238),'read');
  q.ctr(u,y+.006,v,.066,h+.018,dz+.009,0xc3aa71,'alum');
  q.ctr(u+.064,y,v+dz/2,.131,.103,.009,0xf6f5ea,'read');
  for(let k=0;k<3;k++)q.ctr(u+.058,y+.028-.019*k,v+dz/2+.006,.086,.004,.003,0x454441,'solid');
 }
 q.k.solidBox(q.p(x,z),b+1.183,w,2.36,.698,q.a);
}
export function mailroom(q){
 const {k,w,d,b}=q;
 const side=frame(k,q.p(.517,-2.796),q.a+PI/2);side.b=b;
 const right=frame(k,q.p(w-.529,-2.796),q.a-PI/2);right.b=b;
 parcelRack(q,w/2,-5.624,w-.528,14);
 parcelRack(side,0,0,4.421,7);parcelRack(right,0,0,4.421,7);
 lowCabinet(q,3.904,-3.565,b,5.113,.966,.756);
 monitor(k,q.p(2.016,-3.515),b+.974,q.a+PI);
 q.ctr(5.322,b+.994,-3.473,1.098,.034,.651,0x5b6970,'rubber',0,false,true);
 packageBox(q,5.286,-3.479,b+1.012);
 kiosk(q,7.71,-3.66,b,2);
 for(let i=0;i<2;i++)chair(k,q.p(2.214+.718*i,-1.224),b,q.a,{label:'在收发室等候',col:0x728a93});
 q.spawn('湖畔 5 栋 · 收发室',6.483,-1.443,b,3.465,-4.652,1.506);
}
