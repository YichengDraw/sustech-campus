import {landscape} from './screenPaint.js';
// Registered from the public 2F diagram. 202 follows the library's description
// of a contemporary Chinese guest room; fittings and finishes are interpretive.
import * as T from 'three';
import {PI,at,yaw,shift,p3,distance} from './kit.js';
import {frame} from '../gym/frame.js';
import {curtain,partition} from './parts.js';
import {chair,notice,table,coffee,plant,volume} from './furniture.js';
const cream=0xe6ddd0,almond=0xece4d6,nut=0x77503c,espresso=0x562f1c;
export function walnutDoor(k,a,b,y,label,swing=1,height=2.435,col=0x8a553b){
 const w=distance(a,b),h=height-.042,rot=yaw(a,b),turn=new T.Group();
 const p=(x,d=0)=>shift(a,rot,x,d);
 turn.position.set(a[0],y+.02,a[1]);turn.rotation.y=rot;
 k.getZone().add(turn);
 const link=k.bind(turn,()=>{
  k.box(p(w*.5),y+h*.5+.019,w-.023,h,.059,col,'walnut',rot);
  k.box(p(w*.5),y+h*.5+.019,w-.039,h-.032,.064,col,'walnut',rot);
  for(const f of [-1,1]){
   const u=w-.148;
   k.rod(p3(p(u,f*.028),y+1.033),p3(p(u,f*.047),y+1.033),.037,0xcaccc8,'steel');
   k.rod(p3(p(u,f*.033),y+1.033),p3(p(u,f*.092),y+1.033),.014,0x969c9d,'alum');
   k.rod(p3(p(u+.011,f*.091),y+1.033),p3(p(u-.119,f*.091),y+1.033),.016,0xcbd2cc,'steel');
   k.rod(p3(p(u,f*.033),y+.922),p3(p(u,f*.051),y+.922),.029,0xd3d6d5,'steel');
   k.box(p(u,f*.052),y+.922,.004,.023,.005,0x413932,'read',rot);
   if(label==='311 讨论间门'||label==='312 讨论间门'){
    // The brushed closer sits over the handle and travels with each door.
    const x=w-.151;
    k.box(p(x,f*.053),y+h-.017,.239,.059,.047,0xd4d6d3,'alum',rot);
    k.box(p(x,f*.077),y+h-.036,.226,.004,.007,0x969d9f,'alum',rot);
    k.box(p(x-.073,f*.085),y+h-.017,.018,.022,.021,0xbec0be,'alum',rot);
    for(const side of [-1,1])k.box(p(x+side*.098,f*.079),y+h-.015,.007,.008,.005,0x828688,'alum',rot);
   }else k.box(p(.171,f*.051),y+h-.017,.224,.053,.041,0xc2c4bd,'alum',rot);
  }
 });
 let old=rot;
 k.updaters.push(()=>{if(turn.rotation.y!==old){old=turn.rotation.y;link.dirty=true;}});
 for(const t of [-.016,w+.016])k.box(p(t),y+height*.5,.058,height,.139,0xe3e3de,'alum',rot);
 for(const l of [.251,1.012,h-.32])k.cyl(p(.015,-swing*.036),y+l,.011,.127,0xdddcd3,'steel');
 k.box(p(w/2),y+height+.016,w+.086,.068,.136,0xd9dcd9,'alum',rot);
 k.doors.push({pivot:turn,label,angle:swing*1.583,size:[w-.025,h,.067],offset:[w*.5,h/2,0]});
}
function couch(k,p,rot,n){
 const L=n*.782+.292,loc=(x,z)=>shift(p,rot,x,z);
 k.box(p,5.253,L,.166,.812,nut,'wood',rot,false,true);
 k.shadow(p,5,L+.75,1.485,rot);
 const black=0x473427,linen=0xd9cab5;
 for(const s of [-1,1]){
  const x=s*(L*.5-.063);
  for(const d of [-.328,.342])k.box(loc(x,d),5+.352,.079,.698,.081,black,'wood',rot);
  k.box(loc(x,0),5.657,.126,.075,.877,nut,'wood',rot);
  k.box(loc(x,0),5.601,.036,.034,.795,black,'wood',rot);
  k.box(loc(x,0),5.403,.036,.033,.795,black,'wood',rot);
  for(const z of [-.19,0,.19])k.box(loc(x,z),5.501,.036,.189,.028,black,'wood',rot);
 }
 k.box(loc(0,.371),5.649,L-.132,.651,.075,nut,'wood',rot,false,true);
 k.box(loc(0,.387),5.981,L-.043,.069,.085,black,'wood',rot);
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*.782,q=loc(x,0);
  k.box(q,5.393,.774,.166,.738,linen,'textile',rot);
  k.primitive('smooth',loc(x,-.041),5.471,.786,.054,.693,linen,'textile',rot);
  k.box(loc(x,.249),5.703,.749,.511,.168,linen,'textile',rot);
  if(j%2===0){
   const r=new T.Quaternion().setFromEuler(new T.Euler(.257,rot,j===0?.095:-.095,'YXZ'));
   k.primitive('smooth',loc(x,.138),5.619,.446,.406,.178,j===0?0x5d7776:0x996749,'textile',r);
  }
  k.seat(q,5,-rot,'在接待室入座',.471);
 }
}
function tea(k,p){
 const U=(x,z)=>shift(p,0,x,z),a=0xf3e8ce,c=0x557d74;
 for(const x of [-.834,.834])for(const z of [-.382,.382]){
  k.box(U(x,z),5.221,.065,.442,.065,nut,'wood');
  k.box(U(x,z),5.053,.076,.105,.076,espresso,'wood');
 }
 k.shadow(p,5,2.61,1.51);
 k.box(p,5.411,1.746,.115,.856,espresso,'wood');
 k.box(p,5.484,1.846,.077,.936,nut,'wood',0,false,true);
 k.solidBox(p,5.242,1.761,.486,.859);
 k.box(p,5.535,.967,.031,.576,0xb59264,'wood');
 for(let i=-6;i<=6;i++)k.box(U(0,i*.039),5.558,.908,.018,.034,0xb58954,'wood');
 for(let j=0;j<4;j++){
  const q=U(-.332+j*.193,-.131);
  k.cyl(q,5.576,.077,.015,a,'desk');
  k.cyl(q,5.592,.046,.031,c,'desk');
  k.cyl(q,5.611,.048,.036,a,'desk');
  k.cyl(q,5.629,.043,.002,0x9a6636,'desk');
 }
 const q=U(.026,.084);
 k.primitive('smooth',q,5.661,.262,.211,.239,a,'desk');
 k.cyl(q,5.745,.085,.024,c,'desk');
 k.cyl(q,5.759,.076,.015,a,'desk');
 k.cyl(q,5.775,.023,.026,c,'desk');
 k.primitive('circle',U(-.105,.082),5.674,.128,.14,.11,a,'desk');
 k.rod(p3(U(.102,.082),5.641),p3(U(.237,.085),5.741),.024,a,'desk');
 k.rod(p3(U(.192,.082),5.712),p3(U(.235,.085),5.741),.017,c,'desk');
 volume(k,U(.632,.064),5.547,.163,0x327271,.197,.269,.041);
 k.action(p,5.623,'查看接待室',()=> '202 接待室采用新中式陈设，用于接待来访嘉宾。');
}
function guest(k){
 const x=-173.61,n=-43.375,s=-35.353,X=-166.882;
 const w=(a,b)=>partition(k,a,b,5,4.269,cream,.126);
 w([x,n],[x,-40.155]);w([x,-38.974],[x,s]);w([x,s],[X,s]);
 k.wall([x,-40.155],[x,-38.974],7.436,1.837,.129,cream,'read');
 walnutDoor(k,[x,-40.155],[x,-38.974],5,'202 接待室门');
 notice(k,[x-.117,-38.624],[x-.117,-37.736],6.627,'202  接待室',{h:.207,bg:'#e4d5ba',txt:'#4f3724'});
 const centre=[-170.047,-39.561];
 for(const z of [-42.027,-37.065])couch(k,[-170.007,z],z<-39?PI:0,3);
 couch(k,[-167.736,-39.545],PI/2,1);tea(k,centre);
 for(const z of [-42.267,-36.796]){
  coffee(k,[-171.915,z],5,.383,.617,nut);
  const t=[-171.915,z];
  k.cyl(t,5.682,.161,.061,espresso,'wood');
  k.cyl(t,5.885,.036,.395,0xbd9668,'alum');
  k.cyl(t,6.082,.223,.369,0xefdbba,'read');
  for(const y of [5.898,6.253])k.cyl(t,y,.224,.026,espresso,'wood');
  k.cyl(t,5.876,.195,.008,0xffe8c4,'lamp');
  k.light(t,5.85,4.51,4.515,0xf9dfb3);
 }
 for(const z of [n+.061,s-.07]){
  const d=z<-39?1:-1;
  k.box([-170.13,z],7.009,5.588,2.996,.09,0xa58361,'wood');
  k.box([-170.13,z+.057*d],7.133,4.438,2.179,.074,almond,'read');
  landscape(k,[-170.13-d*2.119,z+.101*d],[-170.13+d*2.119,z+.101*d],6.136,1.978,d);
  for(const x of [-172.286,-167.974])k.box([x,z+.112*d],7.138,.053,2.17,.047,nut,'wood');
  for(const y of [6.104,8.152])k.box([-170.13,z+.112*d],y,4.32,.051,.046,nut,'wood');
  for(const x of [-172.44,-167.837]){
   for(let j=0;j<4;j++)k.box([x+.077*j,z+.152*d],7.069,.037,2.849,.051,nut,'wood');
  }
  k.box([-170.13,z+.085*d],8.276,4.537,.018,.038,0xffdfad,'lamp');
 }
 for(let t=0;t<2;t++){
  const s=t===0?-42.778:-36.11;
  for(let j=0;j<24;j++){
   const z=s+(t===0?1:-1)*j*.024;
   k.box([-167.202+.046*Math.cos(j*.899),z],7.151,.092,4.216,.056,j%3?0xb49982:0x8b776b,'textile');
  }
 }
 plant(k,[-167.672,-36.15],5,1.793);
 k.light(centre,8.778,17,7.132,0xffd4a2);
 k.spawn('一丹二层接待室',[-172.838,-38.842],5,[-169.677,-39.545],6.151);
}
function boardroom(k,display){
 const f=frame(k,[-187.067,-76.178],-.436),{p,ctr}=f;
 const w=10.037,d=6.341;
 f.wall(0,d,w,d,5,9.291,.134,cream,'read');
 f.wall(w,0,w,4.18,5,9.291,.142,cream,'read');
 f.wall(w,5.434,w,d,5,9.291,.142,cream,'read');
 f.wall(w,4.18,w,5.434,7.431,9.291,.142,cream,'read',false,false);
 walnutDoor(k,p(w,5.434),p(w,4.18),5,'204 会议室门',1,2.433);
 notice(k,p(w+.11,3.972),p(w+.11,2.89),6.65,'204  会议室',{h:.234,bg:'#e5d5bd',txt:'#49311f'});
 const pos=p(5.013,3.172);
 table(k,pos,5,f.a,7,{width:6.496,depth:1.569,lamps:false,props:0,chairColor:0x4d7174,swivel:true,label:'在会议桌边就座'});
 for(let i=0;i<7;i++)for(const side of [-1,1]){
  const t=2.227+i*.929;
  ctr(t,5.775,3.17+side*.189,.161,.043,.174,0x303236,'alum');
  f.beam(t,5.78,3.17+side*.193,t,5.982,3.17+side*.258,.009,0x424847);
  f.beam(t,5.982,3.17+side*.258,t,6.007,3.17+side*.332,.019,0x383e3d);
 }
 for(let j=0;j<7;j++){
  const x=1.134+j*1.253;
  ctr(x,6.921,d-.092,1.231,3.812,.072,0xb49371,'wood',0,false,false);
  ctr(x,6.987,d-.165,.991,2.365,.081,0xe0ceb6,'textile',0,false,false);
  ctr(x,6.161,d-.218,.617,.037,.049,0xa97944,'alum');
 }
 for(let j=0;j<12;j++){
  const x=.86+j*.749;
  ctr(x,7.598,.096,.722,1.21,.088,0xc0b799,'textile');
  ctr(x,6.991,.094,.75,.035,.104,0x6d6152,'wood');
 }
 f.wall(.145,.08,.145,d-.101,5,9.268,.091,0xa47a5b,'wood',false,false);
 display(k,p(.261,4.743),p(.261,1.599),6.023,1.766,'204 会议投影',0xcfcfc8);
 for(const z of [1.283,5.273])for(const x of [2.678,7.351]){
  ctr(x,9.07,z,3.847,.097,.182,0x4c504e,'alum');
  ctr(x,9.009,z,3.767,.039,.128,0xfff0cf,'lamp');
  k.light(p(x,z),8.978,8.134,7.056);
 }
 for(let i=0;i<3;i++)ctr(5.02,8.759+i*.177, .16,9.86,.154,.05,0xb7aa98,'textile');
 k.spawn('一丹二层会议室',p(8.985,5.584),5,p(2.541,3.018),6.446);
}
export function guests(k,enclosure,display){
 guest(k);boardroom(k,display);
 const office=[[-175.921,-70.717],[-166.85,-66.548],[-166.853,-43.451],[-175.921,-43.451]];
 enclosure(k,office,5,4.283,0xe2d6c4,{2:{sign:'201  办公区',t:.858,width:1.458}});
 // The service block follows the angled facade, facing a through corridor.
 const core=[[-189.983,-70.118],[-181.065,-65.97],[-185.822,-59.542],[-193.838,-61.274]];
 enclosure(k,core,5,4.29,0xd9d2be,{1:{sign:'楼梯间',width:1.382,t:.466}});
}
