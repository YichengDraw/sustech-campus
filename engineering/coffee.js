import {G,level} from './frame.js';
import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {steel,ivory,mid,section,slats,glazing,lampArray} from './common.js';
const white=0xf8f6ee,blue=0x1c4a97,gray=0xb9b9b4,dark=0x232d32;
function chalk(k,key,w,h,text,sub,invert=false){
 return k.materials.sticker('工学院咖啡 '+key,w,h,(c,u,v)=>{
   const bg=invert?'#fff5e6':'#143f8b',fg=invert?'#264d97':'#fcfaf8';
   c.fillStyle=bg;c.fillRect(0,0,u,v);c.textAlign='center';c.textBaseline='middle';
   c.font='650 '+Math.round(v*.398)+'px '+CN;c.fillStyle=fg;
   c.fillText(text,u*.5,v*.348,u*.919);
   c.font='500 '+Math.round(v*.191)+'px '+CN;
   c.fillText(sub,u*.5,v*.76,u*.903)
 })
}
function counter(k,art,P){
 const {axis,box,beam,block,face}=k;
 const x=10.823,a=142.216,b=149.479,d=b-a,t=.996;
 block('inside',10.225,a,11.394,b,G,t,0xefecdd,true);
 block('marble',10.178,a-.052,11.461,b+.052,t-.062,t+.004,white);
 box('inside',11.402,.18,mid(a,b),.052,.162,d,0x5b5e5d);
 for(let j=0;j<96;j++)box('honey',11.398,.591,b-d*(j+.5)/96,.04,.626,.051,0xf4dab5);
 box('glow',11.425,.918,mid(a,b),.024,.027,d,0xffebbf);
 const f=axis(11.452,b,11.452,a);
 const order=chalk(k,'取餐',290,96,'取餐处','PICK UP');
 f.side('sign',1.609,2.566,.397,.718,.004,0xffffff,order);
 const tx=11.099;
 for(let j=0;j<3;j++){
    const z=147.08+.277*j;
    P.cup(tx,t+.004,z,j*.469)
 }
 for(let j=0;j<2;j++){
   const z=145.208+j*.593;
   box('trim',tx,1.128,z,.267,.216,.25,0x737775);
   k.shape('inside','box',[tx,1.347,z],[.061,.297,.393],0x212b30,0,0,.183);
   const u=b-z,st=chalk(k,'点单',229,148,'自助点单','ORDER',true);
   f.side('sign',u-.17,u+.17,1.216,1.446,-.29,0xffffff,st)
 }
 // Refrigerated display, with glass side panels and two shelves.
 box('window',11.322,1.361,143.461,.026,.686,2.041,0xadc2c4);
 box('trim',10.953,1.709,143.461,.822,.064,2.083,0x898e8a);
 box('glow',11.161,1.662,143.461,.058,.032,1.883,0xffedcf);
 for(let z of [142.461,144.464]){
   box('window',10.941,1.344,z,.784,.674,.031,0x9ebbbd);
   for(let x of [10.594,11.341])box('trim',x,1.344,z,.039,.691,.042,0x59605d)
 }
 for(let i=0;i<2;i++){
   const y=1.031+i*.329;
   box('inside',10.931,y,143.468,.774,.046,2.002,ivory);
   for(let j=0;j<6;j++){
     const z=142.686+j*.308;
     for(let q=0;q<2;q++){
       const x=10.873+q*.22;
       if(i===0){
         box('honey',x,y+.061,z,.153,.074,.123,0xd78c44);
         box('inside',x,y+.109,z,.142,.034,.114,0xfbedde);
         k.shape('bloom','sphere',[x,y+.133,z],[.042,.041,.046],0xb72d20)
       }else{
         beam('honey',[x,y+.024,z],[x,y+.078,z],.066,0xe8aa58,1.08,12);
         beam('inside',[x,y+.069,z],[x,y+.098,z],.06,0x8b4729,1.11,12)
       }
     }
   }
 }
 k.collision(10.956,1.357,143.461,.82,.689,2.039);
 // Slim blue lightbox over the pickup counter and the menu panels on the back wall.
 const h=3.459;
 f.box('inside',d/2,h,-.235,d,.775,.564,blue);
 f.side('sign',1.631,d-1.631,h-.312,h+.312,.05,0xffffff,chalk(k,'门楣',560,112,'瑞幸咖啡','luckin coffee'));
 for(let i of [0,d]){
   const side=i>0?-1:1,x0=x-side*.26;
   const plate=axis(x0,i>0?a-.02:b+.02,x0+.52*side,i>0?a-.02:b+.02);
   plate.side('sign',0,.52,h-.246,h+.246,0,0xffffff,chalk(k,'侧面',136,128,'咖啡','COFFEE'))
 }
 for(let z of [a+.7,mid(a,b),b-.702]){
   box('trim',11.19,4.211,z,.034,.849,.036,0x858782)
 }
 for(let i=0;i<3;i++){
   const z=144.101+i*1.648,f=axis(7.015,z+.801,7.015,z-.801);
   f.box('inside',.801,2.372,.018,1.611,.958,.128,dark);
   const label=['美式咖啡','生椰拿铁','橙汁气泡饮'][i],en=['AMERICANO','COCONUT LATTE','ORANGE SODA'][i];
   f.side('sign',.054,1.548,1.951,2.793,.093,0xffffff,chalk(k,label,255,155,label,en,i!==1))
 }
}
function machines(k){
 const {axis,box,beam,shape}=k;
 box('inside',7.38,.543,145.954,.994,.891,7.354,0xd6d5c9,0,true);
 box('marble',7.405,1.014,145.953,1.036,.096,7.471,white);
 for(let i=0;i<10;i++){
   const z=142.692+.721*i;
   box('inside',7.886,.568,z,.026,.763,.687,0xeeeee4);
   box('trim',7.915,.743,z+.251,.047,.154,.019,steel)
 }
 for(let i=0;i<2;i++){
   const z=143.728+2.68*i;
   box('inside',7.359,1.413,z,.522,.698,1.217,0x323737);
   box('trim',7.611,1.659,z,.442,.28,1.226,0xcaccc9);
   box('inside',7.839,1.668,z,.024,.162,.911,0x202629);
   box('trim',7.612,1.116,z,.541,.117,1.144,0x8d9696);
   for(let m of [-1,1]){
     const u=z+m*.248;
     beam('rail',[7.764,1.538,u],[7.764,1.451,u],.081,steel,1,12);
     beam('inside',[7.761,1.456,u],[7.967,1.449,u],.021,dark);
     beam('inside',[7.761,1.18,u],[7.761,1.333,u],.058,0xe5dbce,1.2,12);
     beam('inside',[7.49,1.797,u],[7.49,1.968,u],.112,dark,1.209,12);
     for(let q=0;q<4;q++)box('beacon',7.851,1.685,u+.058*q-.079,.013,.018,.018,q===2?0xcb4441:0x63c8af)
   }
   for(let j=0;j<7;j++){
     const v=z+1.073+.118*j;
     beam('inside',[7.678,1.062,v],[7.678,1.447,v],.051,i===0?0x1d4e9b:0xe4ddcf,1.126,12);
     for(let k=0;k<6;k++)beam('inside',[7.678,1.263+.027*k,v],[7.678,1.271+.027*k,v],.059,0xe3e5d9,1,12)
   }
 }
}
function seating(k,art,doors){
 const {box,beam,seat}=k;
 for(const z of [143.221,148.405]){
   const x=13.285;
   beam('inside',[x,G,z],[x,G+.042,z],.256,0x53605f,1,18);
   beam('rail',[x,G+.037,z],[x,G+.738,z],.053,steel,1,12);
   beam('honey',[x,G+.704,z],[x,G+.755,z],.429,0xf0d4ae,1,28);
   k.out.colliders.push({center:k.world(x,G+.378,z),cylinder:[.756,.411]});
   for(let d of [1,-1]){
      const v=z+.674*d;
      k.shape('honey','cushion',[x,G+.435,v],[.445,.085,.449],0xe5c096);
      k.shape('fabric','cushion',[x,G+.702,v+.185*d],[.452,.084,.413],0x295291,0,PI*.5-.091*d);
      for(let a of [1,-1])for(let b of [1,-1])beam('honey',[x+a*.172,G,v+b*.176],[x+a*.146,G+.412,v+b*.136],.026,0xd0a771,.912);
      k.collision(x,G+.423,v,.414,.847,.429);
      k.seat(x,G+.489,v,d>0?0:PI,'咖啡桌座位')
   }
 }
 doors.consolePlant(14.107,141.088,1.491,G,.855);
 doors.consolePlant(14.413,150.773,1.677,G,.869);
}
export function coffee(k,art,doors,P){
 const {axis,box,block}=k;
 block('plaster',6.649,142.114,7.021,149.612,G,4.561,0xeadbc8,true);
 for(let z of [142.122,149.621]){
   box('honey',8.649,1.657,z,3.384,3.112,.136,0xe6cda5,0,true);
   box('glow',8.651,3.224,z,3.383,.049,.073,0xfff6ea)
 }
 // The counter is set around the mapped campus cafe, on the west of the open hall.
 section(k,'南楼一层咖啡店',[6.51,140.91,14.73,150.815],G,4.542,24.981,()=>{
   machines(k);counter(k,art,P);seating(k,art,doors)
 });
 k.spawn('工学院南楼咖啡店',[15.628,1.748,148.39],[10.738,1.973,145.367],
   '取餐台上的杯子可以拿起，旁边有两张小圆桌。店铺陈设按一层位置估建。','室内');
}
