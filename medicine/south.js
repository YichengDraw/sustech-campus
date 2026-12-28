import {cycad} from './patio.js';
import {PI,TAU,rand} from '../science/kit.js';
import {court,FL,skyCourt as platform,H,bodies,A,B,D,W,core,oriented,ash,post,teal} from './frame.js';
import {path,circ,rect,edge,subdivide,surface,slab,side,around,fillet,inside,middle} from './geometry.js';
import {stoneStairs,group,plane,pearl,white} from '../academic/fabric.js';
import {incline} from '../academic/corridors.js';
import {tree,pole,edgeBench,lamp,localLight,tufts,grass,border} from '../academic/landscape.js';
import {shapeExclusions,exterior,glassRail} from './trellis.js';
import {plate} from './podium.js';
const porcelain=0xeeeae1,smoke=0x909798,iron=0x808984,granite=0xddd8ce,brass=0xb58048;
export function tileMix(art){
 const rng=rand(9189);
 const stone=art.tex('荔枝面芝麻白',768,768,(p,w,h)=>{
   p.fillStyle='#a3a6a5';p.fillRect(0,0,w,h);
   for(let j=0;j<12;j++)for(let i=-1;i<6;i++){
     const x=128*i+(j%2)*64,y=j*64+1,g=Math.floor(216+29*rng());
     p.fillStyle='rgb('+g+','+(g+1)+','+g+')';p.fillRect(x,y,127,63);
     p.fillStyle='rgba(255,255,255,.593)';p.fillRect(x,y,127,1.16);p.fillRect(x,y,1.74,62);
     p.fillStyle='rgba(72,64,44,.17)';p.fillRect(x+126.87,y,.91,62)
   }
   const a=p.getImageData(0,0,w,h);
   for(let j=0;j<a.data.length;j+=4){
     const q=(rng()+rng()+rng()-1.5)*17-(rng()<.022?48:0);
     for(let i=0;i<3;i++)a.data[j+i]+=q
   }
   p.putImageData(a,0,0)
 });
 const mat=art.standard('gardenStone','细凿面芝麻白',.672,.036,false,{map:stone,bumpMap:stone,bumpScale:.0116});
 mat.userData.units=[4.8,4.8]
}
function stair(k,dir){
 const x=4.647*dir,rail=[-2.168,2.168],width=4.66,landing=1.893;
 let v=88.7,y=court;
 for(let i=0;i<3;i++){
   const dh=(i===1?10:11)*H/32,g=(i===1?10:11)*.458;
   stoneStairs(k,[x,v],[x,v-g],width,y,y+dh,i===1?10:11,{id:'gardenStone',rail,guide:true,side:granite,riser:0xcecec6,tile:0xfcfbf6,trim:smoke,under:court-.35});
   v-=g;y+=dh;
   if(i<2){
     plane(k,x-width*.5,v-landing,x+width*.5,v,court-.04,y+.019,0xf5f5f2,'gardenStone',true,4.8);
     for(let r of rail){
       k.box('rail',x+r,y+.981,v-landing*.5,.076,.061,landing+.23,0x949a9d);
       k.box('rail',x+r,y+.57,v-landing*.5,.04,.031,landing+.18,0x949a9d);
       k.collision(x+r,y+.534,v-landing*.5,.038,1.08,landing+.03)
     }
     v-=landing
   }
 }
 for(let [z,h]of [[89.096,court+.018],[69.72,FL]]){
   for(let i=0;i<22;i++)for(let j=0;j<4;j++){
     const u=x-1.936+i*.185,w=z+j*.083;
     k.beam('sealBay',[u,h+.004,w],[u,h+.022,w],.028,0xbdb295,.813,6)
   }
 }
}
function centralBed(k,far){
 const lo=court,h=FL,top=70.26,end=88.74;
 const y=z=>lo+.665+(h-lo)*(end-z)/(end-top);
 const V=rect(-2.328,top,2.328,end);
 const rim=far?'backing':'stone',cover=far?'backing':'shrub';
 side(k,rim,V,lo-.014,(x,z)=>y(z)+.197,0xc4c5bc,false,2.277);
 surface(k,cover,V,(x,z)=>y(z)+.178,0x62833c,[],{size:1.759});
 if(far)return;
 k.collision(0,(lo+h)/2+.397,79.489,4.619,h-lo+1.619,end-top);
 for(let s of [-1,1]){
   const a=[2.268*s,y(top)+.243,top],b=[2.268*s,y(end)+.243,end];
   k.beam('trim',a,b,.093,0x8f9392,1,8)
 }
 for(let j=0;j<5;j++){
   const h=lo+.034+j*.152;
   k.box('gardenStone',0,h,end+.009,4.636,.147,.093,0xc2c5bc);
   for(let s of [-1,1])k.box('sealBay',s*(1.149+(j%2)*.445),h,end+.061,.011,.147,.012,0x747a71)
 }
 k.box('gardenStone',0,lo+.841,end+.047,4.712,.166,.236,0xdee0d7);
 k.box('sealBay',0,lo+.741,end+.073,4.577,.039,.063,0x74777a);
 k.zone('医学院 · 南门植带',0,79.4,71,()=>{
    for(let i=0;i<8;i++){
      const z=top+2.027+i*2.179;
      for(let s of [-1,1])cycad(k,s*(1.155+.212*Math.cos(i*2.52)),y(z)+.181,z,.518+.115*Math.sin(i*3.97),i%3===0?0x739548:0x819f46,9);
    }
    for(let i=0;i<39;i++){
      let x=(i%13-6)*.316,z=end-.347-Math.floor(i/13)*.341;
      grass(k,x,y(z)+.179,z,8,0x93aa3e);
    }
 });
 for(let i=0;i<18;i++){
   const z=top+.561+(i/17)*(end-top-1.107);
   for(let j of [-1,0,1]){
    const co= j===0?(i%5<2?0x94564a:0x8c673f):(i%3?0x74943f:0x69893c);
    tufts(k,1.443*j,y(z)+.167,z,1.517,.456+(j===0?.212:0),1.265,co,4)
   }
 }
}
function raisedEntry(k,art,far){
 const rim=[[-54.1,57.72],[-17.26,47.57],[15.92,48.34],[42.21,62.74],[39.75,70.67],[13.721,60.74],[9.82,61.18],[7.189,67.51],[7.112,70.443],[-7.112,70.443],[-7.22,66.91],[-9.68,62.613],[-12.94,62.78],[-48.79,77.61],[-54.1,76.26]];
 const p=path(rim,1.117,far?3:8).at(0);
 plate(k,p,shapeExclusions(1,-.221),FL-.023,{id:far?'backing':'gardenStone',size:4.8,tint:0xe8e5dc,h:1.26,solid:!far,wall:'goldRib',wallTint:0xe9aa68,ceiling:'backing'});
 const wall=[[-30.08,45.813],[-11.83,47],[12.442,47],[32.16,56.71],[29.6,60.666],[8.618,56.16],[6.115,62.16],[6.111,69.447],[-6.11,69.447],[-6.12,61.233],[-10.62,59.711],[-27.08,66.182]];
 exterior(k,wall,0,(a,b)=>{
   const f=k.axis(...b,...a);
   f.box('backing',f.L*.5,court+2.089,0,f.L+.14,4.184,.261,0xbdc0bd,!far)
 });
 centralBed(k,far);
 if(far){
   slab(k,rect(-7.144,70.294,7.144,88.756),(x,z)=>court+(88.756-z)/18.452*H,[],{h:0,id:'backing',tint:0xdddcd4,solid:false});
   return
 }
 exterior(k,p,1,(a,b)=>{
   if((a[1]>70.2&&b[1]>70.2&&Math.abs(a[0])<=7.4&&Math.abs(b[0])<=7.4)||Math.min(a[1],b[1])<53.1)return;
   glassRail(k,a,b,FL)
 });
 for(let s of [-1,1])stair(k,s);
 for(let x of [-8.193,-2.709,2.917,8.32]){
   k.beam('plaster',[x,FL-.108,54.495],[x,platform-.061,54.495],.285,0xe1e1e1,1,20);
   k.out.colliders.push({center:k.world(x,FL+H,54.495),cylinder:[2*H,.3]});
   k.beam('steel',[x,FL-.108,54.495],[x,FL+.197,54.495],.304,0x8b9698,1,20)
 }
 const canopy=path([[-12.043,50.05],[11.885,50.05],[10.84,56.078],[-11.13,56.078]],1.871,10);
 slab(k,canopy.at(0),platform-.019,[],{id:'roof',tint:0xd2d2d2,h:.485,solid:true,wall:'backing',wallTint:0xe7e8e8,ceiling:'eve'});
 fillet(k,canopy,[[.065,platform-.483,0xd8dade],[.147,platform-.421,0xf5f7f7],[.147,platform+.372,0xf4f5f7],[.066,platform+.447,white],[-.102,platform+.447,white]]);
 for(let j=0;j<14;j++)for(let z of [53.484,55.291]){
   const x=-10.13+j*1.541;
   k.beam('sealBay',[x,platform-.512,z],[x,platform-.482,z],.108,0x535855,1,10);
   k.beam('strip',[x,platform-.518,z],[x,platform-.497,z],.084,0xfff0da,1,10)
 }
 localLight(k,0,platform-.734,54.632,14.54,51.412,0xffe0b2,true);
 const f=k.axis(-10.5,56.254,10.52,56.254);
 art.text(f,10.5,platform-.055,.019,7.218,.693,'南方科技大学医学院',teal,{n:625,m:72,bold:680,depth:.085});
 k.spawn('医学院 · 南门台阶',[4.58,court+1.65,91.715],[-1.369,18.692,47.882],'从南广场登台阶，经行政楼与西侧楼之间进入公共大厅。','入口')
}
function plaza(k,art,far){
 const y=court-.053;
 const shape=[[-58.8,10.35],[-32.66,12.53],[-7.487,19.9],[24.3,12],[67.913,20.15],[67.48,37.39],[54.55,61.16],[37.47,89.247],[24.68,94.39],[-20.2,97.483],[-51.7,90.586],[-58.89,86.294]];
 const base=path(shape,4.959,far?3:9);
 const vacancies=shapeExclusions(0,-.538).concat([rect(-32,10.31,33.924,46.79)]);
 plate(k,base.at(0),vacancies,y,{id:far?'backing':'gardenStone',size:4.8,h:.821,tint:0xe7e4de,wall:'backing',cover:false,solid:!far});
 raisedEntry(k,art,far);
 if(far)return;
 const pl=path([[ -11.44,93.525],[6.2,93.944],[1.482,102.943],[-10.517,102.943]],.332,4);
 slab(k,pl.at(0),y+.014,[],{id:'gardenStone',h:.857,tint:0xdedfd8,size:4.8});
 stoneStairs(k,[-7.93,109.673],[-6.813,106.553],8.523,-2.832,-1.132,10,{rail:[-4.134,4.134],id:'gardenStone',riser:0xc9c6c3,tile:0xeceae2,guide:true,under:-3.44});
 stoneStairs(k,[-6.813,106.553],[-5.27,102.767],8.523,-1.132,y+.013,8,{rail:[-4.134,4.134],id:'gardenStone',riser:0xc9c6c3,tile:0xeceae2,guide:true});
 for(let s of [-1,1]){
   const x=s>0?33.1:-46.54,z=s>0?62.583:66.373,ang=s>0?.249:-1.113;
   for(let j=0;j<5;j++){
    const r=10.324+j*3.314,theta=s===1?2.109:2.414;
    const pts=(q)=>Array.from({length:46},(_,i)=>[x+(r+q)*Math.cos(ang+theta*i/45),z+(r+q)*Math.sin(ang+theta*i/45)]);
    surface(k,'gardenStone',[...pts(.346),...pts(0).reverse()],y+.016,0xb4b5b3,[],{size:4.8})
   }
 }
 // Bands of dark paving and the planted alleys leave a clear central flight.
 for(let j=0;j<4;j++){
  const z=88.81+j*1.371;
  k.floor('gardenStone',-18.493,z,18.832,z+.079,y+.022,0xa5a5a0,4.8)
 }
 for(let [x,z,w,d]of [[-34.55,86.77,30.84,4.842],[-19.65,83.51,16.723,3.168],[28.07,85.157,17.853,4.778],[23.27,78.44,17.997,3.176]]){
   const r=path(rect(x-w*.5,z-d*.5,x+w*.5,z+d*.5),.973,7);
   slab(k,r.at(0),y+.276,[],{h:.318,id:'shrub',tint:0x779847,wall:'stone',wallTint:0xd5d2c6,size:1.876});
   fillet(k,r,[[.026,y+.203,granite],[.026,y+.371,0xc2bebf],[-.143,y+.371,0xe4dfd3],[-.143,y+.28,granite]],'backing');
   for(let j=0;j<Math.floor(w/6);j++){
    const u=x+(j+.5)*w/Math.floor(w/6)-w*.5;
    tree(k,u,z,4.85+k.rnd()*1.97,j%3===0?2:1,1.017,y+.233,true,true);
    tuftField(k,u,z,y+.291,1.94,1.511);
   }
 }
 for(let [x,z]of [[-35.471,78.094],[-12.773,89.233],[12.841,88.39],[44.964,64.56],[-51.608,78.66],[48.9,35.203]])pole(k,x,z,y,4.11);
 for(let [x,z]of [[-18.7,86.17],[-23,90.271],[19.4,80.844],[23.8,80.844],[-38.77,90.272],[-32.88,90.273]])edgeBench(k,x,z,3.451,y);
 for(let [x,z]of [[-7.935,87.881],[7.935,87.923],[-10.201,94.276],[7.844,94.553],[-49.429,79.121]])lamp(k,x,z,y,.712);
 const f=k.axis(-9.647,93.24,-12.651,92.71);
 f.box('backing',1.426,y+1.137,0,.914,2.264,.18,0x324450,true);
 f.box('goldRib',1.426,y+2.271,0,.914,.166,.18,0xd79a5d);
 art.plate(f,1.426,y+1.85,.11,.822,.394,'医学院','SCHOOL OF MEDICINE',true);
 art.plate(f,1.426,y+1.27,.11,.822,.276,'主入口   ↑','ENTRANCE',true);
 art.plate(f,1.426,y+.94,.11,.822,.276,'教学楼   →','TEACHING',true);
}
export function tuftField(k,x,z,y,w,d){
 for(let j=0;j<5;j++){
   const p=x+(k.rnd()-.5)*w,q=z+(k.rnd()-.5)*d;
   if(k.rnd()>.35)tufts(k,p,y,q,.815,.381,.714,0x63923d,2);
   grass(k,p,y,q,5,0x668b39)
 }
}
export function entrance(k,art,far=false){
 plaza(k,art,far);
 if(far)return;
 for(let x of [-25.18,-20.13,13.92,19.76]){
  for(let z of [69.78,76.111]){
   const t=Math.abs(x)*.334+57;
   if(z<t)continue;
   lamp(k,x,z,court-.051,.477)
  }
 }
}
