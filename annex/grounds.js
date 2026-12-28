import {thresholds} from './paths.js';
// The public announcement locates temporary buildings on both sides of Gate 2.
// These service yards, sheds and planters reconstruct a plausible working setting.
import {PI,TAU,rand} from '../science/kit.js';
import {B,A,teal,railGrey,ink,hazard,amber,white} from './frame.js';
import {stripLight} from './shellkit.js';
import {delivered,liftCart,cone,bench,trough,paintPail,wetPaint} from './equipment.js';
import {near,shadow} from './details.js';

const steel=0xaeb6b4,blue=0x295868,wheat=0xe2d4ba;
const low=.032,high=.275;
function fence(k,x,z,X,Z,y=low,h=2.051,poster=false){
 const f=k.axis(x,z,X,Z),N=Math.ceil(f.L/2.836),w=f.L/N;
 for(let j=0;j<=N;j++){
   const u=j*w;
   f.box('fascia',u,y+h*.5,0,.109,h+.107,.104,blue);
   f.box('trim',u,y+h+.073,0,.114,.055,.118,steel);
   f.box('raw',u,y+.087,0,.239,.178,.342,0x918a7c);
   if(j===N)continue;
   f.box('siding',u+w/2,y+h/2,0,w-.074,h-.044,.052,j%6===0?0xd4dddd:0xe7e6df);
   f.box('fascia',u+w/2,y+.231,0,w-.024,.396,.061,0x3d6e7e);
   if(poster&&j%4===2){
     let a=u+w*.5;
     k.art.place(f,a,y+1.221,Math.min(w-.371,1.736),.401,'文明施工','CONSTRUCTION SITE',1,.069);
   }
 }
 f.box('fascia',f.L/2,y+h-.035,0,f.L+.152,.071,.112,blue);
 f.box('trim',f.L/2,y+.517,0,f.L,.052,.067,steel);
 f.solid(f.L*.5,y+h/2,0,f.L+.133,h,.157)
}
function bollard(k,x,y,z){
 const {beam}=k;
 beam('trim',[x,y,z],[x,y+.062,z],.141,ink,1,12);
 beam('fascia',[x,y+.056,z],[x,y+.742,z],.081,0x3e595f,1,12);
 for(let h of [.468,.626])beam('trim',[x,y+h,z],[x,y+h+.063,z],.085,amber,1,12);
 beam('trim',[x,y+.74,z],[x,y+.773,z],.083,steel,.66,12);
 k.collision(x,y+.376,z,.176,.758,.174);
 shadow(k,x,y,z,.512,.517)
}
function constructionLight(k,x,y,z,a=0){
 const {box,beam,axis}=k;
 const f=axis(x,z,x+Math.cos(a),z-Math.sin(a));
 for(let i of [-1,1]){
   f.box('trim',0,y+.106,i*.44,1.201,.093,.123,ink);
   f.box('trim',i*.46,y+.111,0,.103,.102,1.12,ink);
   for(let s of [-1,1]){
     f.box('trim',i*.464,y+.052,s*.48,.133,.1,.151,railGrey);
     beam('trim',f.at(i*.46,y+.15,s*.44),f.at(0,y+1.425,0),.029,amber);
   }
 }
 f.box('fascia',0,y+.466,0,.816,.754,.73,0x224f56);
 f.box('trim',0,y+.484,.378,.59,.448,.043,steel);
 for(let i=0;i<7;i++)f.box('trim',-.244+i*.081,y+.467,.41,.035,.332,.022,ink);
 f.box('trim',0,y+2.761,0,.082,5.257,.085,amber);
 f.box('trim',0,y+5.273,0,1.52,.058,.07,ink);
 for(let i of [-1,1]){
   const [u,v,q]=f.at(i*.476,y+5.189,.119);
   k.shape('trim','box',[u,v,q],[.74,.499,.178],ink,a,.571,0);
   k.shape('glow','box',f.at(i*.476,y+5.129,.203),[.654,.418,.028],white,a,.571,0);
   f.box('trim',i*.478,y+4.93,-.066,.067,.555,.068,steel);
 }
 f.solid(0,y+.552,0,1.083,1.131,1.081);
 for(const dir of [-1,1])k.pole(...f.at(dir*.476,y+5.023,.404),31.817,16.714,0xe3e9ff,
   f.at(dir*2.083,y+.219,7.65),.544,.86)
}
function ramp(k,x,z,X,Z,width,h,y){
 const f=k.axis(x,z,X,Z),a=f.at(0,h,-width/2),b=f.at(0,h,width/2),c=f.at(f.L,y,width/2),d=f.at(f.L,y,-width/2);
 k.face('tread',a,b,c,d,0xa8a59c,k.uv(width/1.34,f.L/1.34));
 for(let s of [-1,1]){
   k.face('raw',f.at(0,h,s*width/2),f.at(f.L,h,s*width/2),f.at(f.L,y,s*width/2),f.at(0,h,s*width/2),0x938f83);
   let o=s*(width/2-.061);
   k.beam('trim',f.at(0,h+.01,o),f.at(f.L,y+.008,o),.023,0xe1b641);
 }
 k.ramp(x,z,X,Z,width,h,y)
}
function vestibule(k){
 const {box,beam}=k;
 ramp(k,22.211,-6.751,22.211,-8.423,3.68,high+.005,A[0]+.003);
 ramp(k,6.044,-15.51,7.42,-15.51,3.144,high+.004,A[0]+.003);
 ramp(k,10.18,81.431,10.18,80.231,3.114,low+.009,B[0]+.008);
 ramp(k,4.459,46.935,5.542,46.935,2.745,low+.009,B[0]+.008);
 ramp(k,16.523,46.935,15.144,46.935,2.71,low+.009,B[0]+.008);
 ramp(k,31.318,71.104,29.881,71.104,2.72,low+.009,B[0]+.008);
 for(let x of [19.947,24.539])bollard(k,x,high,-6.42);
 for(let x of [7.813,12.435])bollard(k,x,low,82.141);
 for(let z of [44.942,48.969])bollard(k,4.703,low,z);
 for(let z of [69.161,72.919])bollard(k,31.682,low,z)
}
function scooter(k,x,y,z,a=.12,body=0x456773,basket=true){
 const {shape,beam}=k;
 const f=k.axis(x,z,x+Math.cos(a),z-Math.sin(a));
 for(let s of [-1,1]){
   let v=.516*s;
   let center=f.at(0,y+.229,v);
   shape('trim','ring',center,[.435,.435,2.831],0x303331,a+PI/2);
   shape('trim','ring',center,[.397,.397,2.51],0x303331,a+PI/2);
   shape('trim','ring',center,[.351,.351,1.76],steel,a+PI/2);
   beam('trim',f.at(-.046,y+.23,v),f.at(.046,y+.23,v),s<0?.099:.044,ink,1,10);
   for(let i=0;i<9;i++){
     let r=i*PI/9;
     beam('trim',f.at(0,y+.23+.168*Math.cos(r),v+.168*Math.sin(r)),f.at(0,y+.23-.168*Math.cos(r),v-.168*Math.sin(r)),.004,0x8e969a,1,5)
   }
   for(let sign of [-1,1])beam('trim',f.at(sign*.053,y+.226,v),f.at(sign*.053,y+(s>0?.783:.488),s>0?.36:-.192),.021,steel)
 }
 f.box('fascia',0,y+.237,.044,.301,.093,.664,body);
 f.box('trim',0,y+.49,-.211,.344,.446,.299,body);
 shape('fabric','cushion',f.at(0,y+.764,-.214),[.35,.108,.441],0x352c27,a);
 shape('trim','cushion',f.at(0,y+.513,-.515),[.256,.127,.464],body,a);
 beam('trim',f.at(0,y+.586,.434),f.at(0,y+1.094,.283),.041,ink);
 f.box('trim',0,y+1.064,.294,.683,.042,.06,ink);
 for(let i of [-1,1]){
   f.box('trim',i*.307,y+1.069,.289,.139,.053,.048,0x303638);
   f.box('trim',i*.166,y+.457,-.249,.031,.029,.176,0x3a4242)
 }
 if(basket){
   f.box('trim',0,y+.93,.592,.416,.049,.323,ink);
   for(let i of [-1,1]){
     for(let j=0;j<5;j++){
       f.box('trim',i*.203,y+.971+.048*j,.591,.015,.012,.319,ink);
       f.box('trim',0,y+.971+.048*j,.591+.146*i,.404,.011,.014,ink)
     }
     for(let t of [-1,1])f.box('trim',i*.203,y+1.05,.597+.152*t,.018,.241,.02,ink)
   }
 }
 f.solid(0,y+.433,.052,.488,.891,1.447);
 shadow(k,x,y,z,.896,1.946)
}
function depot(k){
 const {box,axis,beam,art}=k;
 let y=low;
 const x=18.777,z=4.336,w=9.601,d=3.248;
 for(let j=0;j<4;j++){
   let u=x-4.601+3.069*j;
   if(u<15)u=15.624;
   for(let s of [-1,1]){
     let v=z+d*.448*s;
     box('trim',u,y+1.357,v,.086,2.713,.093,blue,0,true);
     box('trim',u,y+.093,v,.22,.186,.243,steel);
     beam('trim',[u,y+2.243,v],[u,y+2.668,v-.921*s],.033,steel)
   }
   box('trim',u,y+2.688,z,.107,.097,d+.061,blue)
 }
 box('siding',x+.673,y+2.782,z,w-1.009,.123,d+.257,0x426d7a);
 for(let s of [-1,1])box('fascia',x+.679,y+2.747,z+s*d*.5,w-1.004,.108,.09,blue);
 for(let i=0;i<6;i++){
   let u=16.499+i*1.211;
   box('trim',u-.508,y+.009,z,.054,.013,2.415,white);
   box('trim',u,y+.015,z+1.191,.993,.019,.051,white);
   if(i!==2)scooter(k,u,y,z-.094,PI+.046*(i%3-1),[0x7d3b32,0x315c67,0xc2b697,0x3d4641,0x60768b,0x77665b][i],i%2===1);
 }
 for(let x of [17.667,21.947])stripLight(k,x,y+2.625,4.363,1.71);
 art.place(axis(15.143,6.067,23.793,6.067),4.27,y+2.547,2.043,.336,'非机动车停放处','BIKE PARKING',1,.062);
 trough(k,23.224,y,1.524,9.657,.85,59,true);
 delivered(k,27.837,y,5.312,14);
 delivered(k,27.813,y,6.748,17);
 const h=delivered(k,27.852,y,8.166,9);
 for(let i=0;i<5;i++)paintPail(k,27.001+.411*i,h,8.141,i===2?teal:0x965d4b);
 cone(k,25.517,y,6.66);cone(k,29.475,y,9.766);
}
function signpost(k,x,y,z,a=0){
 const f=k.axis(x,z,x+Math.cos(a),z-Math.sin(a));
 f.box('trim',0,y+.123,0,1.726,.239,.68,ink,true);
 f.box('fascia',0,y+1.211,0,1.326,2.13,.193,blue,true);
 f.box('woodBoard',0,y+1.234,.096,1.242,1.872,.032,0xac8257);
 k.art.place(f,0,y+1.953,1.173,.304,'施工展示室','EXHIBITION',0,.142);
 for(let [j,label] of ['1F   施工模型','2F   讨论室','3F   资料室'].entries()){
    k.art.place(f,0,y+1.456-.354*j,1.141,.261,label,'',4,.141)
 }
 f.box('glow',0,y+2.219,.126,1.216,.017,.091,white);
 shadow(k,x,y,z,2.341,1.19)
}
function pergola(k){
 const {box,beam,axis,art}=k;
 const x=21.046,z=38.128,w=8.857,d=4.173,y=low;
 for(let s of [-1,0,1]){
   const u=x+s*(w/2-.239);
   for(let t of [-1,1]){
     const v=z+t*(d/2-.17);
     box('fascia',u,y+1.584,v,.137,3.158,.137,ink,0,true);
     box('raw',u,y+.145,v,.299,.291,.301,0x9a9890);
     for(let b of [-1,1])if(b!==s)beam('trim',[u,y+2.172,v],[u+b*.745,y+3.046,v],.041,steel);
     beam('trim',[u,y+2.286,v],[u,y+2.947,v-t*.771],.047,steel)
   }
   box('fascia',u,y+3.111,z,.121,.169,d+.252,blue)
 }
 for(let t of [-1,1])box('fascia',x,y+3.036,z+t*(d/2-.172),w,.167,.12,blue);
 box('siding',x,y+3.277,z,w+.429,.149,d+.261,0x5a8597);
 for(let i=0;i<24;i++){
    box('woodBoard',x+(i-11.5)*w/24,y+3.146,z,.075,.123,d+.228,0xc1a37f)
 }
 for(let i of [-1,1]){
   let u=x+i*2.033;
   stripLight(k,u,y+3.033,z,1.832);k.pole(u,y+2.821,z,18.926,7.61,0xffeacb,[u,y,z-.731],.151,.685,true);
   bench(k,u,y,z-1.189,5,PI,true);
   shadow(k,u,y,z,5.178,5.67)
 }
 art.place(axis(x-1,z+2,x+1,z+2),1,y+2.896,2.239,.393,'临时休息区','SITE   /   REST AREA',0,.19);
 trough(k,21.352,y,34.791,7.927,.934);
 trough(k,27.392,y,40.005,1.193,5.812);
 for(let u of [25.551,29.632])bench(k,u,low,55.636,6,0,true);
 for(let u of [25.49,29.62])trough(k,u,y,56.499,3.764,.821,Math.floor(u));
 for(let t of [42.201,52.093,58.041])trough(k,16.413,y,t,.954,3.284,Math.floor(t));
 for(let u of [18.495,22.294,26.116])trough(k,u,y,60.566,3.413,.875,Math.floor(u));
 const f=axis(29.598,48.191,29.598,51.991);
 for(let t of [.113,3.414]){
   f.box('trim',t,y+1.159,0,.104,2.311,.109,ink);
   f.box('raw',t,y+.088,0,.343,.176,.413,0x939081)
 }
 f.box('fascia',1.793,y+1.471,-.012,3.632,1.626,.105,0x325e61);
 k.art.place(f,1.797,y+1.924,3.093,.424,'共建绿色校园','SUSTAINABLE CAMPUS',2,.111);
 for(let j=0;j<3;j++)k.art.place(f,.71+j*1.109,y+1.181,.961,.543,['节水','节电','分类回收'][j],'',4,.109);
 f.solid(1.793,y+1.112,0,3.638,2.239,.161);
 box('trim',22.643,low+.011,47.024,13.79,.018,.061,amber);
 for(let i=0;i<3;i++)box('trim',22.648,low+.012,46.584-i*.274,.093,.016,.192,white);
}
function canopyPlantings(k){
 const {world}=k;
 const trees=k.out.extraTrees=[];
 for(let [x,z,t,h,bed=true] of [[30.376,3.777,1,5.23],[30.713,35.907,3,6.388],[30.898,44.737,2,7.442],
    [20.016,52.458,1,6.17],[22.84,57.968,0,4.714],[30.147,58.187,2,4.841],[26.214,83.524,1,5.264],
    [18.362,83.556,3,5.976],[32.398,77.427,3,6.11],[13.236,-6.241,2,5.114]]){
   let base=z<0?high:low,r=1.101,y=base+.139;
   for(let s of [-1,1]){
     k.box('tread',x+s*r*.5,base+.078,z,.131,.154,r+.129,0xb9b09e);
     k.box('tread',x,base+.078,z+s*r*.5,r-.12,.156,.128,0xb9b09e)
   }
   k.box('soil',x,y-.029,z,r-.116,.047,r-.116,0x443b29);
   let [u,v,w]=world(x,y-.053,z);
   trees.push([u,w,t,h,.846,v,true]);
   for(let i=0;i<3;i++){
     let a=i*2*PI/3+.117;
     k.beam('bark',[x+Math.cos(a)*.497,y-.016,z+Math.sin(a)*.486],[x,y+1.179,z],.021,0x927451);
   }
   shadow(k,x,base,z,1.98,1.96);
 }
}
function station(k){
 const {box,axis,art}=k,y=low;
 for(let a of [[4.181,85.384,7.494,85.384],[13.883,85.384,34.211,85.384],[34.211,85.384,34.211,75.036],
    [34.211,67.295,34.211,49.096],[34.211,44.315,34.211,10.717],[34.211,8.687,34.211,-1.414],
    [34.211,-1.414,20.629,-1.414],[16.378,-1.414,4.293,-1.414]]){
    fence(k,...a,y,2.016,a[1]===85.384&&a[2]>30);
 }
 // Along Chuangye Road a low kerb leaves the main crossing clear.
 for(let [z,Z] of [[.521,44.694],[49.304,79.789]]){
   let f=axis(4.071,z,4.071,Z);
   f.box('tread',f.L/2,y+.079,0,f.L,.158,.152,0xaaa69a);
   for(let t=1;t<f.L;t+=3.35){
     f.box('trim',t,y+.154,0,1.617,.023,.156,0xe3c45c);
     f.box('trim',t,y+.074,.081,1.619,.143,.023,0xd5b748)
   }
 }
 signpost(k,14.416,y,82.773,-.263);
 for(let x of [15.789,22.031,28.989])trough(k,x,y,81.328,4.31,.818,Math.floor(x));
 trough(k,6.612,y,82.56,.954,3.382);
 for(let [a,b] of [[32.936,36.07],[32.936,44.167],[32.936,68.327],[32.936,74.04],[13.845,85.082],[7.337,85.432]])cone(k,a,y,b);
 constructionLight(k,33.337,y,55.801,-PI/2);
 constructionLight(k,32.222,y,10.823,-PI/2);
 const f=axis(30.523,61.803,30.523,80.11);
 f.box('trim',8.725,y+.016,-.228,17.866,.021,.052,0xeee5b2);
 for(let z of [64.041,66.162,74.736])delivered(k,31.864,y,z,9);
 liftCart(k,25.783,y,12.131,-.117);
 for(let i=0;i<10;i++){
   let z=5.743+i*5.977;
   box('trim',33.116,y+.009,z,.073,.017,2.151,0xede6bc)
 }
}
function annexeSite(k){
 const y=high;
 for(let q of [[5.211,-5.511,18.921,-5.511],[27.132,-5.511,41.951,-5.511],[41.951,-5.511,41.951,-21.465],
    [41.951,-29.52,41.951,-43.96],[41.951,-43.96,22.318,-43.96],[15.093,-43.96,5.211,-43.96],
    [5.211,-43.96,5.211,-19.166],[5.211,-12.062,5.211,-5.511]]){
   fence(k,...q,y,2.062,q[1]===-5.511||q[0]===5.211)
 }
 for(let z of [-12.529,-18.655,-28.736,-36.208])delivered(k,40.106,y,z,12,PI/2);
 for(let i=0;i<3;i++)delivered(k,33.712-i*2.281,y,-41.362,9,0,true);
 for(let x of [5.811,38.709])constructionLight(k,x,y,-41.336,x<30?1.11:-.694);
 cone(k,6.096,y,-12.235);cone(k,6.067,y,-18.656);
 cone(k,26.238,y,-6.094);cone(k,17.822,y,-6.108);
 wetPaint(k,25.617,y,-7.148,.191);
 liftCart(k,35.287,y,-7.128,.118);
 trough(k,15.891,y,-6.183,3.044,.641,158,true);
 trough(k,29.861,y,-6.281,4.541,.687,31,true);
}
function roofs(k){
 const {box,beam}=k,y=B[3];
 for(let t of [1,2,3]){
   const z=t===1?5.751:t===2?30.085:63.612;
   const n=t===1?2:4;
   for(let i=0;i<n;i++){
     const x=8.033+i*4.681;
     box('raw',x,y+.123,z,1.304,.241,1.523,0xaeaaa3);
     box('trim',x,y+.454,z,.979,.442,1.236,0xb0bdbc);
     box('trim',x,y+.687,z,.823,.068,1.114,0x586465);
     for(let j=0;j<9;j++)box('trim',x,y+.736,z+(j-4)*.118,.868,.026,.057,0xc0c4bb);
     beam('trim',[x,y+.367,z+.391],[x,y+.366,z+1.463],.071,0x859696);
     beam('trim',[x,y+.367,z+1.463],[x,y-.012,z+1.464],.071,0x859696)
   }
 }
 for(let v of [12.928,21.964,30.611,39.761,48.918,59.611,69.617,76.715]){
   beam('trim',[6.662,y+.04,v],[6.662,y+.637,v],.136,0xb4bbb6);
   beam('trim',[6.662,y+.63,v],[6.662,y+.752,v],.207,0x79807e)
 }
 box('trim',6.719,y+.069,40.675,.265,.113,77.516,0xa9aba2)
}
export function grounds(k){
 k.zone('二号门临建 · 院落',19.313,41.623,123,()=>{
   station(k);vestibule(k);canopyPlantings(k);thresholds(k)
 });
 k.zone('附楼 · 室外施工围挡',22.491,-23.641,82,()=>annexeSite(k));
 near(k,'临建 · 停车棚',[15,1,31,11.31],0,5.151,37,()=>depot(k));
 near(k,'临建 · 休息区',[15,32,33,61.84],0,5.622,43,()=>pergola(k));
 k.zone('临建 · 屋面通风',16.489,39.781,1429,()=>roofs(k));
 k.spawn('二号门 · 临时休息区',[23.474,1.694,43.403],[20.465,1.698,37.247],
   '从东院可走到临时休息棚，也可穿过大厅走到创业路。设施和布置按临建场景估建。','景观')
}
