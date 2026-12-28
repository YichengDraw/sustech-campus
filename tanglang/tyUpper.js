// Shenzhen News' April 2021 and the national reading platform's August 2022
// photographs show stepped rainbow seating, a white oval luminous ceiling,
// a movable display board, and picture books following the curve.
import * as T from 'three';
import {texture} from '../gym/frame.js';
import {shelf,windowsill,counter} from './tyRoom.js';
import {bay,rng} from './tyShelf.js';
import {local,sofa,lounge,garden,desk,journal} from './tySeats.js';
const pi=Math.PI;
const rainbow=[0xe9b242,0xeb9c55,0xd65641,0xb492c6,0x8cbedf,0xdfbb56,0xffedc4,0xb9ce81,0xe02e39,0xf19879,0xad79a5,0x588eae];
const colors=['#dd733c','#97bf62','#f8cd3c','#ee6351','#78bbd1','#a888c3','#68a38d','#aa5739'];
function banner(c,w,h){
 const r=rng(3822);
 c.fillStyle='#fff5dd';c.fillRect(0,0,w,h);
 const N=36,M=5,W=w/N,H=h/M;
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  if(i>7&&i<29&&j>=1&&j<=3)continue;
  const x=i*W,y=j*H;
  c.save();c.beginPath();c.rect(x,y,W-.8,H-.7);c.clip();
  c.fillStyle=['#e5c092','#8ec8cb','#edc3c5','#a0b68f','#e8e1d2'][Math.floor(r()*5)];c.fillRect(x,y,W,H);
  c.fillStyle=colors[Math.floor(r()*8)];
  c.beginPath();c.arc(x+W*r(),y+H*r()*.61,H*(.17+r()*.19),0,pi*2);c.fill();
  for(let n=0;n<3;n++){
   c.fillStyle=colors[Math.floor(r()*8)];
   c.beginPath();c.moveTo(x+W*(r()-.5),y+H);c.lineTo(x+W*r(),y+H*r());c.lineTo(x+W*r(),y+H);c.fill();
  }
  const style=(i*7+Math.floor(r()*7))%6;
  if(style===0){
   c.fillStyle='#fcf2ce';c.fillRect(x+W*.311,y+H*.53,W*.316,H*.34);
   c.fillStyle='#744834';c.fillRect(x+W*.411,y+H*.673,W*.103,H*.21);
   c.fillStyle=colors[i%8];c.beginPath();c.moveTo(x+W*.19,y+H*.54);c.lineTo(x+W*.46,y+H*.258);c.lineTo(x+W*.745,y+H*.54);c.fill();
  }else if(style===1){
   c.fillStyle='#4e4433';c.fillRect(x+W*.3,y+H*.124,W*.078,H*.724);
   for(let m=0;m<12;m++){
    c.fillStyle=colors[(i+m)%8];c.beginPath();c.ellipse(x+W*(.15+r()*.49),y+H*r()*.481,W*.13,H*.089,r()*pi,0,pi*2);c.fill();
   }
  }else if(style===2){
   c.fillStyle='#35748e';c.fillRect(x,y+H*.688,W,H*.369);
   c.fillStyle='#465861';c.beginPath();c.moveTo(x+W*.061,y+H*.608);c.lineTo(x+W*.787,y+H*.608);c.lineTo(x+W*.59,y+H*.737);c.lineTo(x+W*.214,y+H*.737);c.fill();
   c.fillStyle='#f9f0d9';c.beginPath();c.moveTo(x+W*.214,y+H*.571);c.lineTo(x+W*.516,y+H*.127);c.lineTo(x+W*.513,y+H*.578);c.fill();
  }else if(style===3){
   for(let n=0;n<5;n++){c.fillStyle=colors[(n+2*i)%8];const dy=H*r()*.672;c.fillRect(x+n*W*.218,y+dy,W*.217,H-dy);}
  }else{
   c.fillStyle='#f8e0be';c.beginPath();c.arc(x+W*.473,y+H*.429,W*.25,0,pi*2);c.fill();
   c.fillStyle='#372d27';for(const side of [-1,1]){c.beginPath();c.arc(x+W*(.473+.089*side),y+H*.423,2.21,0,2*pi);c.fill();}
   c.strokeStyle='#9a452a';c.lineWidth=1.14;c.beginPath();c.arc(x+W*.482,y+H*.44,W*.093,.31,pi-.31);c.stroke();
  }
  c.restore();
 }
 c.font='700 77px sans-serif';c.textAlign='center';c.textBaseline='middle';
 const title='ART MAKES THE WORLD CLOSER';
 for(let j=0;j<title.length;j++){
  c.save();c.fillStyle=colors[(j+3)%8];c.translate(w*.512+w*.0211*(j-(title.length-1)/2),h*(.389+r()*.06));
  c.rotate((r()-.5)*.28);c.fillText(title[j],0,0,42);c.restore();
 }
 c.fillStyle='#443f3e';c.font='500 49px serif';
 c.fillText('让 艺 术 回 归 孩 童 的 初 心',w*.515,h*.668);
}
function nook(t){
 const {f,k,level,lamp,zone,route,seed:r}=t,[,,,y,top]=level;
 zone('儿童绘本区',91);
 const x=27.214,z=-14.148,R=6.134,N=17,sweep=2.873,a0=-sweep/2,da=sweep/N;
 const q=(a,r)=>[x+Math.sin(a)*r,z-Math.cos(a)*r];
 const g=(a,d)=>local(f,...q(a,d),-a);
 const flat=(a,d,h)=>f.pt(q(a,d)[0],h,q(a,d)[1]);
 const width=2*R*Math.tan(da/2),steps=[3.315,4.164,5.009,5.939];
 const cream=0xeadfcf;
 const mat=texture(2048,384,banner);
 k.mm.tyBanner=new T.MeshStandardMaterial({map:mat,roughness:.718,emissive:0xffecd2,emissiveMap:mat,emissiveIntensity:.305,side:T.DoubleSide});
 // A continuous circular mat rests flush against the lowest step.
 const pad=Array.from({length:48},(_,i)=>f.p(...q(2*pi*i/48,3.552)));
 k.slab(pad,y+.008,.008,0xdad2c4,'tyCloth',[],{collision:false,cast:false,uv:.419});
 for(let i=0;i<N;i++){
  const a=a0+i*da,b=a+da,m=(a+b)*.5,fr=g(m,R);
  fr.ctr(0,y+2.053,-.257,width+.038,4.095,.213,0x6f422d,'tyWood',0,true,true);
  for(let j=0;j<3;j++){
   const v=steps[j],V=steps[j+1],h=y+(j+1)*.173;
   const ring=[[a,v],[b,v],[b,V],[a,V]].map(([t,u])=>f.p(...q(t,u)));
   k.slab(ring,h,h-y+.002,rainbow[(i+2*j)%rainbow.length],'tyCloth',[],{uv:.772,edge:0x865b3e,side:'tyWood',under:0x805c43});
   if(j>0){
    const closure=local(f,...q(m,v*Math.cos(da*.5)),-m);
    closure.ctr(0,h-.089,0,2*v*Math.sin(da*.5),.169,.019,0x835434,'tyWood');
   }
   if(j===2&&i%2===1){
    k.seat(f.p(...q(m,v+.169)),y,pi+m-f.a,'桃源之光 · 彩色阶梯',.529);
    k.seating.at(-1).hallCrowd=()=>false;
   }
  }
  bay(fr,r,y+.523,width+.006,4,.723,{art:false,lit:false,step:.345,hit:false,side:i===N-1,color:0x754630});
  const low=y+2.083,H=y+3.861;
  const left=fr.pt(-width*.499,low,.192),right=fr.pt(width*.499,low,.192);
  k.face([left,right,[right[0],H,right[2]],[left[0],H,left[2]]],0xffffff,'tyBanner',[[i/N,0],[(i+1)/N,0],[(i+1)/N,1],[i/N,1]]);
  fr.ctr(0,H+.054,.178,width+.01,.068,.077,0xffde9f,'tyLamp');
  if(i%2===0)lamp(q(m,R-.497)[0],H-.138,q(m,R-.497)[1],.671);
 }
 // The low semicircle is open at both ends, keeping a level route to the
 // story area. The small wheels and legs cast contact shadows on the mat.
 const br=local(f,x+.237,z+.776,-.209);
 for(const s of [-1,1]){
  br.ctr(s*.691,y+.935,0,.038,1.677,.047,0x202828,'tyMetal');
  br.ctr(s*.691,y+.066,0,.051,.038,.576,0x2b3031,'tyMetal');
  for(const d of [-.25,.25])br.beam(s*.691-.013,y+.037,d,s*.691+.013,y+.037,d,.037,0x212527,'tyMetal','round');
 }
 br.ctr(0,y+1.191,0,1.401,1.145,.054,0x343834,'tyMetal',0,false,true);
 br.ctr(0,y+1.194,0,1.339,1.083,.066,0xf2ede0,'tyMatte');
 br.ctr(0,y+.397,0,1.358,.039,.037,0x292822,'tyMetal');
 br.ctr(0,y+.032,0,1.403,.064,.043,0x2f3637,'tyMetal',0,false,true);
 for(let i=0;i<5;i++){
  br.ctr(-.474+i*.234,y+1.298,-.039,.159,.366,.013,rainbow[i+1],'tyMatte');
  br.ctr(-.474+i*.234,y+1.357,-.048,.113,.167,.017,0xfaf0d3,'tyMatte');
 }
 br.sign(.414,-.052,-.414,-.052,y+.921,.106,'今天读什么？','#375861');
 br.sign(-.43,.052,.43,.052,y+1.223,.137,'绘本故事会','#375861');
 k.action(br.origin,y+1.15,'看看今天的绘本题目',()=>'今天的故事 · 一粒种子怎样越过小山？',1.873);
 // Thin luminous discs in a dropped ceiling, observed in the opening photos.
 for(const [u,v,w]of [[27.31,-14.924,4.807],[21.372,-12.933,2.675],[30.41,-10.212,2.862]]){
  const p=f.p(u,v);
  k.cyl(p,top-.437,w*.512,.171,0xeee9df,'tyMatte',false,false,'disc');
  k.cyl(p,top-.529,w*.482,.039,0xfff8f1,'tyMilk',false,false,'disc');
  for(let i=0;i<7;i++){
   const a=i*pi*2/7;
   lamp(u+.295*w*Math.cos(a),top-.663,v+.294*w*Math.sin(a),.738);
  }
 }
 // The secondary straight run of low seats at the west end of the room.
 for(let i=0;i<4;i++){
  const u=19.276-.556*i;
  f.deck(u-.564,-19.423,u+.003,-13.666,y+.172*(i+1),rainbow[i+1],'tyCloth',.172*(i+1)+.002,[],{side:'tyWood',edge:0x865739});
  if(i===3)for(let j=0;j<5;j++){
   k.seat(f.p(u-.254,-18.793+j*1.163),y,pi/2-f.a,'桃源之光 · 彩色直阶',.698);
   k.seating.at(-1).hallCrowd=()=>false;
  }
 }
 f.wall(16.922,-19.59,16.922,-13.414,y,y+2.413,.211,cream,'tyMatte');
 f.wall(16.949,-19.5,19.177,-19.5,y,y+1.907,.165,cream,'tyMatte');
 f.wall(16.949,-13.603,19.177,-13.603,y,y+1.902,.165,cream,'tyMatte');
 route('绘本三级上',x-.836,z+.056,y,[[x-.95,z-2.495],[x-1.677,z-5.134]],y+.52);
 route('绘本三级下',x+1.591,z-5.211,y+.52,[[x+.848,z-2.026],[x+1.352,z+.79]],y);
 route('绘本西边阶座',20.91,-16.47,y,[[17.285,-16.472]],y+.688);
 route('亲子区到前厅',26.441,-11.904,y,[[21.102,-11.835],[20.777,-3.281],[20.722,5.694]]);
 f.spawn('桃源之光 · 亲子阅读区',24.041,-10.053,y,27.226,y+1.619,-18.121);
}
function stacks(t){
 const {k,f,zone,level,route,lamp}=t,[,,,y]=level;
 zone('南山图书馆服务点',108);
 counter(t,15.182,-4.647,y,6.926);
 f.ctr(15.112,y+1.764,-7.868,7.224,3.532,.279,0xc7a475,'tyWood',0,true,true);
 f.ctr(15.124,y+2.233,-7.617,4.931,.882,.271,0x31514f,'tyMatte');
 f.sign(12.892,-7.468,17.329,-7.468,y+2.278,.319,'南山图书馆','#fff2de');
 f.sign(13.673,-7.468,16.547,-7.468,y+1.995,.128,'桃源之光服务点','#f8f3e8');
 for(const x of [12.644,17.535]){
  shelf(t,x,-7.312,y,2*Math.PI,2,3,.954,{front:.717,lit:true});
  garden(t,x,-3.449,y,1.284);
 }
 k.action(f.p(15.383,-4.131),y+1.083,'了解图书馆服务点',()=>'书馆四楼提供图书借阅服务，绘本和故事会在北侧的彩色阶梯区。');
 // Keep the aisle to the kids’ area and the stair landing open.
 for(let i=0;i<3;i++){
  shelf(t,30.426,-9.248+2.79*i,y,0,5,4,1.055,{both:true,front:.284});
  shelf(t,24.728,-9.248+2.79*i,y,0,3,4,1.026,{both:true,front:.386});
 }
 for(const x of [31.561])for(const [i,z]of [1.062,4.134,7.208].entries()){
  desk(t,x,z,y,{n:2,width:2.188,prop:i+1,turn:i===0});
 }
 shelf(t,35.329,3.984,y,-pi/2,11,5,.989,{front:.473,lit:true});
 for(const u of [29.803,33.32])garden(t,u,8.491,y,1.638);
 // North gallery past the book wall. Three groups of seats and low stacks
 // give the long, shallow service point a view towards the transit line.
 for(const x of [11.296,14.685]){
  for(let i=0;i<2;i++){
   shelf(t,x,-19.714+4.837*i,y,pi/2,3,5,1.035,{both:true,front:.376});
  }
 }
 for(const z of [-21.425,-13.153,-4.536,3.194])garden(t,8.642,z,y,1.595);
 for(const [u,z]of [[-.892,-22.819],[-11.88,-22.819]])shelf(t,u,z,y,0,8,4,1.063,{front:.615,lit:true});
 for(const [x,X]of [[-16.287,-5.326],[-.324,6.388]])windowsill(t,x,X,y,10.385,1.097);
 for(const z of [-17.419,-12.891,-8.446,-3.989,.469,4.912])sofa(f,-20.813,z,y,-pi/2,1.819,0x63827a,'楼上长廊');
 for(const z of [-19.412,-15.073,-10.722,-6.277,-1.753,2.718,7.219])garden(t,-20.697,z,y,1.331);
 route('四层书架通道',28.937,8.933,y,[[28.947,.796],[28.637,-1.671],[27.073,-2.043],[27.068,-10.86]]);
 route('四层客梯到绘本',13.114,4.771,y,[[20.642,5.324],[20.622,-11.659],[26.521,-11.594]]);
 route('书墙顶到服务台',8.938,-10.227,y,[[10.278,-10.156],[10.273,-2.656],[15.367,-2.686],[15.401,-3.641]]);
 route('沿楼上回廊一圈',8.977,-10.644,y,[[9.63,-21.971],[6.117,-22.196],[-19.662,-22.141],[-19.743,9.253],[9.731,9.17],[9.731,-10.056]]);
 route('从服务台进北书区',15.089,-3.517,y,[[20.446,-3.057],[20.507,-11.599],[13.143,-11.62],[13.111,-21.722]]);
 f.spawn('南山图书馆 · 桃源之光服务点',20.443,.178,y,15.122,y+1.716,-6.622);
}
export function loft(t){nook(t);stacks(t);}
