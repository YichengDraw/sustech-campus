import {PI,TAU} from '../science/kit.js';
import {axes,oriented,D,H,floor,WORLD,FL,platform,court,teal,ash,post} from './frame.js';
import {rect,path,surface,slab,fillet,middle} from './geometry.js';
import {group,glassBay,plane,mid,pearl,white,wall,grille,column,stoneStairs,slats,cutwall,shutters,closedDoor} from '../academic/fabric.js';
import {portal} from '../academic/corridors.js';
import {glassRail} from './trellis.js';
import {edgeBench,localLight} from '../academic/landscape.js';
import {study,table,counter,pot,loungeSeat,lampRail,ringCeiling} from './furniture.js';
import {seatBank} from './hall.js';
import {pad,bottle,seat,sound,dais,acoustic,machine,indoorBromeliads} from '../engineering/furnishings.js';
import {clock,officeChair,phones,tissue} from '../academic/av.js';

const theta=Math.atan2(-24.9,55.8)*180/Math.PI;
export const wing=axes('U','教学实验楼北翼',4,-54.7,theta,0,61.1,31.84);
export const lecture=axes('L','阶梯教室',...wing.p(37.08,21.22),theta-90,0,14.584,18.43);
const hf=H-.322,brown=0x9a6744,maple=0xc59162,steel=0x999e9e;
const h=H-.326;
function contours(k,art){
 const left=42.75,right=54.51,back=-25.25,front=-13.45;
 const y=FL,t=platform,hi=floor(3),steps=32,pitch=(front-back+.068)/steps;
 for(let z of [back,front])k.box("plaster",48.63,t-.171,z,11.811,.344,.058,0xe6e8e7);
 for(let x of [left,right])k.box("plaster",x,t-.171,-19.35,.046,.344,11.866,0xe6e8e7);
 for(let [a,b]of [
    [[left-.027,front],[left-.027,back]],[[right+.027,back],[right+.027,front]],[[left-.023,front+.033],[right+.023,front+.033]]
 ])glassRail(k,a,b,t,1.197,0x757f84);
 const dx=2.271;
 for(let s of [0,1]){
   const x=s?right-dx*.5:left+dx*.5;
   stoneStairs(k,[x,front+.044],[x,back-.024],dx,y,t,steps,{
     id:'honey',rail:[-.999,.999],side:0xa99981,riser:0xb88959,tile:0xe0bd8f,
     trim:0x8e7e67,guide:true,under:y-.011,railColor:0x4f6061
   });
   k.box('plaster',x,t-.217,back-.083,dx,.353,.121,pearl);
 }
 const x=left+dx,u=right-dx,delta=(front-back)/11;
 for(let j=0;j<11;j++){
   const z=front-j*delta,H=y+(j+1)*(t-y)/11;
   plane(k,x,z-delta,u,z,y-.011,H,0xb98758,'honey',true);
   k.box('honey',mid(x,u),H+.017,z-delta*.5,u-x,.033,delta,0xe5bd8d);
   k.box('inside',mid(x,u),H-.106,z+.005,u-x,.031,.018,0x996b47);
   k.box('strip',mid(x,u),H-.037,z+.016,u-x-.045,.018,.024,0xffdda2);
   if(j===10)continue;
   for(let i=0;i<6;i++){
    let a=x+(i+.56)*(u-x)/6;
    if((i*3+2*j)%5===1)continue;
    const tone=[0x8b4733,0x354e51,0x6f857a,0x946740][(i+j*2)%4];
    k.shape('fabric','cushion',[a,H+.062,z-.292],[.694,.068,.51],tone);
    k.seat(a,H+.089,z-.291,PI,'阶梯中庭');
    if((i+j*7)%11===2)pad(k,a-.47,H+.036,z-.761,0x314d55,.382)
   }
 }
 // The large treads support sitting. Keep the pedestrian envelope clear under and beside them.
 for(let [u,v]of [[41.721,-12.748],[55.372,-12.748],[41.721,-26.193],[55.372,-26.193]]){
    column(k,u,v,y,hi-.326,.289,0xf3f0e9)
 }
 for(let a of [39.641,57.879]){
   for(let v of [-23.984,-19.472,-14.983]){
     study(k,a,t,v,2,{style:0,details:v< -22,label:'中庭长桌'})
   }
 }
 for(let z of [-11.812,-7.786]){
   study(k,45.139,t,z,3,{style:1,label:'楼梯旁阅读位'});
   study(k,50.874,t,z,3,{style:0,label:'楼梯旁阅读位'})
 }
 const canopy=hi-.593;
 slats(k,[40.14,-26.78,56.943,-9.878],canopy,{wood:0xfffefa,w:.081,h:.139,step:.223,gapA:3.633,gapB:3.071,light:.148,sky:0xb9b9b4});
 for(let x of [39.713,57.626,61.319]){
   lampRail(k,x,-25.949,x,-5.261,canopy,{w:.096,l:2.317})
 }
 for(let x of [39.771,41.427,56.936,60.038])lampRail(k,x,-26.606,x,-6.031,t-.516,{bar:true,w:.063,l:2.025});
 for(let z of [-6.549,-9.43,-12.38])lampRail(k,25.803,z,55.03,z,t-.537,{w:.086,l:2.15});
 const f=k.axis(41.673,-13.419,55.253,-13.419);
 art.text(f,6.834,t-.158,.111,3.778,.282,'南方科技大学医学院',teal,{n:453,m:58,depth:.029});
 for(let u of [41.625,55.648])pot(k,u,y,-11.789,.459);
 pot(k,41.06,t,-12.114,.477);pot(k,56.382,t,-9.239,.404);
 localLight(k,48.275,hi-1.111,-16.94,12.13,32.85,0xffedcf,true).baked=true;
 localLight(k,47.137,t+.302,-17.555,12.187,25.98,0xffdfb6).baked=true;
 k.spawn('医学院 · 阶梯中庭',[56.13,y+1.65,-5.605],[48.296,y+3.623,-19.537],'教学楼南门内，宽座阶两侧可走到二层，阶梯和阅读桌按建筑师的交流空间意向布置。','中庭');
 k.spawn('医学院 · 二层阶梯',[43.926,t+1.65,-26.82],[49.131,t-2.174,-10.423],'向下望入首层，玻璃栏杆旁设有长桌和休息位。','中庭')
}
function lectureHall(K,art,doors,ctrl,movables){
 const k=oriented(K,lecture),y=FL,l=lecture.d,w=lecture.w*.5;
 const front=k.axis(-w,0,w,0),north=k.axis(w,0,w,l),back=k.axis(w,l,-w,l),south=k.axis(-w,l,-w,0);
 group(k,'医学院 · 北翼阶梯教室',[-w,0,w,l],y,y+H,38,()=>{
    const u=w+5.814;
    const top=doors.pair(front,u,2.135,'教学楼阶梯教室',true,y,1);
    cutwall(k,front,y,h,[[u-1.068,u+1.068,top-y]],0xdec4ac,.193,'honey');
    for(let [f,j]of [[north,0],[south,1],[back,2]]){
       f.box('plaster',f.L*.5,y+h*.5,0,f.L+.091,h,.192,0xeae7da,true);
       acoustic(k,f,.028,f.L-.028,y,h,.103,j===2?0xb58762:0xd6b28a);
       for(let x=1.573;x<f.L-.4;x+=3.169){
         f.box('inside',x,y+2.76,.155,.07,4.01,.037,0x64524a);
         f.box('glow',x,y+3.38,.183,.055,1.683,.019,0xffedd1)
       }
    }
    const exit=k.axis(w,0,-w,0);
    art.plate(exit,w-5.814,y+2.88,.132,1.658,.391,'阶梯教室','LECTURE THEATRE',true,243,78);
    for(let sign of [-1,1])front.box('steel',w+sign*3.802,y+2.368,.144,.043,3.512,.173,0x5d6361);
    front.box('inside',w,y+2.31,.117,8.62,3.975,.102,0x484b47);
    front.box('steel',w,y+.518,.271,8.866,.038,.228,0x989f9e);
    ctrl.monitor(front,w,y+2.36,6.025,.263);
    ctrl.attach(front,w+4.559,y+1.154,.138);
    clock(k,front,w-5.541,y+2.327,.611,.238);
    for(let x of [-5.696,5.696])sound(k,front,w+x,y+3.723,.32,.437,.648);
    for(let x of [-2.519,2.538])sound(k,back,w+x,y+3.744,.254,.491,.568);
    plane(k,-4.076,.201,4.076,2.586,y+.002,y+.216,0xd9b285,'honey',true);
    plane(k,-4.077,2.586,4.077,2.968,y+.002,y+.109,0xb58b69,'honey',true);
    k.box('trim',0,y+.209,2.583,8.103,.032,.047,0x8d765c);
    dais(k,2.185,y+.214,1.968,{...art,next:ctrl.next});k.collision(2.185,y+.887,1.968,.914,1.312,.473);
    table(k,-1.726,y+.213,1.974,2.604,.847,{trestle:true});
    machine(k,-1.312,y+.978,1.99,PI);pad(k,-2.204,y+.978,1.88,0x775945,.221);
    loungeSeat(k,-1.527,y+.214,1.072,PI,{label:'教室讲台',color:0x354454});
    // Eleven rows with an uninterrupted aisle from the entry to both rear corners.
    const pitch=1.203,start=4.956,increment=.121;
    for(let i=0;i<11;i++){
      const z=start+pitch*i,b=FL+.014+increment*i,zz=z-.861,d=z+.342;
      plane(k,-w+.134,zz,w-.134,d,y-.012,b,0x98a5b0,'carpet');
      for(let side of [-1,1]){
        const center=side*2.679;
        seatBank(k,center-3*.577,b,z,7,{pitch:.577,color:i%2?0x365966:0x395b65,wood:0xb78765,label:'阶梯教室'});
        const x=center-2.041,u=center+2.041,v=z-.501;
        k.box('honey',center,b+.731,v,4.099,.058,.381,0xd9ac79);
        k.box('honey',center,b+.775,v-.177,4.092,.041,.024,0xba8d60);
        k.box('panel',center,b+.413,v-.116,4.094,.576,.034,0xc29b77);
        k.collision(center,b+.391,v-.042,4.081,.717,.241);
        for(let q of [-1,0,1])k.box('steel',center+q*1.923,b+.364,v,.042,.728,.057,steel);
        if((i+(side+1)*2)%4===0)pad(k,center+.194,b+.763,v,0xb0825f,.043);
        if((i+(side+1)*3)%5===1)bottle(k,center-1.291,b+.763,v);
        if(i===0&&side===1)movables.book(k,3.879,b+.762,v,-.05,'人体与运动','#295864','医学讲堂');
        k.box('trim',side*5.887,b+.008,zz+.027,1.932,.015,.031,0xb2b9b8)
      }
      k.box('trim',0,b+.008,zz+.027,1.172,.015,.032,steel)
    }
    plane(k,-w+.134,start+10*pitch+.341,w-.134,l-.1,y+.014,y+.014+10*increment,0x9eabb0,'carpet');
    for(let x of [-6.101,-3.254,0,3.254,6.101])lampRail(k,x,.184,x,l-.213,y+4.286,{bar:true,l:1.942,pitch:2.636});
    for(let z of [2.891,7.283,11.619,16.228]){
      k.box('plaster',0,y+4.531,z,14.029,.236,.876,0xf1f3f0);
      k.box('inside',0,y+4.449,z-.4,13.927,.103,.084,0x7c8281)
    }
    for(let j=0;j<4;j++)grille(k,back,w-4.83+j*3.212,y+3.338,.182,2.072,.286);
    localLight(k,.043,y+4.038,2.807,9.053,28.462,0xffebcc).baked=true;
    localLight(k,-.037,y+4.183,12.852,10.148,29.55,0xffefdf).baked=true;
    k.spawn('医学院 · 阶梯教室',[.049,y+1.65+1.224,17.648],[-.424,y+1.899,.521],'教学楼北翼。教室按设计图中的阶梯房间估建，讲台右边可切换示意课件。','教室')
 },2.863)
}
function workshop(K,art,doors,ctrl,movables){
 const k=oriented(K,wing),y=FL,t=platform;
 group(k,'医学院 · 北翼教室和研讨间',[1.285,.81,60.1,30.167],y,t,39,()=>{
   // North-facing classrooms run beside the glass facade in the published first floor plan.
   let left=5.556;
   for(let j=0;j<3;j++){
     let right=left+16.863,z=10.312;
     wall(k,[left,.856],[left,z],y,h,.179,0xe8e3d8);
     const f=k.axis(left,z,right,z);
     portal(k,f,2.148,2.237,y,h,'北翼教室'+(j+1),doors,false,-1);
     art.plate(f,2.148,y+2.958,.101,1.559,.346,'教学教室','CLASSROOM',true,234,66);
     for(let x of [left+4.215,left+8.346,left+12.44]){
       for(let v of [3.305,7.616])study(k,x,y,v,3,{style:j,pitch:1.046,label:'分组讨论位',details:j===1})
     }
     const end=k.axis(right,1.738,right,9.334);
     end.box('trim',3.496,y+1.706,.156,5.912,1.739,.136,0x747d7b);
     end.box('plaster',3.496,y+1.706,.232,5.776,1.645,.026,0xe7ece6);
     end.box('steel',3.496,y+.865,.261,5.721,.031,.126,0xb0b4b8);
     for(let q=0;q<4;q++)end.box('inside',2.746+q*.543,y+.889,.297,.103,.022,.022,[0x445554,0x2d454d,0x904736,0x26303b][q]);
     for(let z of [2.418,5.59,8.745])lampRail(k,left+.453,z,right-.572,z,t-.511,{w:.147,l:1.897});
     if(j===2)wall(k,[right,.847],[right,10.398],y,h,.178,0xe8e3d8);
     left=right
   }
   lampRail(k,3.83,12.047,58.784,12.047,t-.629,{w:.12,l:2.071,bar:true});
   lampRail(k,3.337,17.571,3.343,41.267,t-.523,{w:.107,l:2.11});
   lampRail(k,10.973,13.972,10.94,29.162,t-.529,{w:.134,l:1.757});
   lampRail(k,34.073,14.217,34.148,28.283,t-.525,{w:.144,l:1.825});
   const x=15.696,u=31.619,z=14.182,v=25.448;
   const f=k.axis(u,v,x,v),rear=k.axis(x,z,u,z),face=k.axis(x,v,x,z);
   portal(k,k.axis(x,v,u,v),3.128,2.463,y,h,'医学研讨室',doors,false,-1);
   wall(k,[x,z],[u,z],y,h,.178,pearl);
   wall(k,[x,v],[x,z],y,h,.177,0xd9be9c,'honey');
   glassBay(k,k.axis(u,z,u,v),0,v-z,y,h);
   acoustic(k,face,0,v-z,y,h,.111,0xc8a883);
   ctrl.monitor(face,5.634,y+2.254,4.764,.25);ctrl.attach(face,8.711,y+1.157,.212);
   clock(k,rear,7.682,y+2.747,.624,.211);
   table(k,24.073,y,19.748,8.871,2.719,{height:.76,col:0xb9895a,trestle:true});
   k.box('panel',24.073,y+.769,19.748,7.211,.021,.651,0x77513a);
   k.box('inside',24.073,y+.783,19.748,6.182,.018,.123,0x524537);
   for(let i=0;i<7;i++){
     const u=20.318+i*1.251;
     for(let s of [-1,1]){
       const z=19.748+s*1.739;
       officeChair(k,u,y,z,s<0?PI:0,'研讨座位');
       if((i+s+2)%3===0)pad(k,u,y+.762,19.748+s*1.019,0x5d5b51);
       if(i%2===0)bottle(k,u-.337,y+.762,19.748+s*.729)
     }
   }
   phones(k,23.616,y+.798,19.777,1,1);tissue(k,25.759,y+.788,19.659);
   movables.tumbler(k,27.841,y+.761,20.835,0x678681);
   for(let [u,v]of [[16.752,15.314],[29.876,15.36],[30.121,24.434]])pot(k,u,y,v,.389);
   for(let z of [15.46,18.653,20.851,24.196])lampRail(k,x+.52,z,u-.517,z,platform-.492,{l:2.12,w:.112});
   art.plate(k.axis(x,v,u,v),3.114,y+3.02,.104,1.937,.438,'研讨室','SEMINAR ROOM',true,229,72);
   k.spawn('医学院 · 研讨室',[29.693,y+1.65,22.911],[16.026,y+1.672,19.782],'北翼教学区的示意研讨室。触碰显示屏左侧的小开关可换页。','研讨室')
 },2.949)
}
function teachingLobby(k,art){
 const y=FL,t=platform;
 for(let x of [26.527,29.482,32.256,35.228]){
    lampRail(k,x,-18.918,x,-6.383,t-.541,{w:.087,pitch:3.198})
 }
 const f=k.axis(31.063,-10.174,36.914,-10.174);
 f.box('marble',f.L*.5,y+2.484,0,f.L,4.955,.222,0xcbd5d3,true);
 art.text(f,2.946,y+2.601,.148,3.427,.564,'教学实验楼',teal,{n:366,m:63,depth:.036});
 art.text(f,2.955,y+2.101,.14,4.559,.215,'TEACHING BUILDING',0x455457,{n:355,m:36,depth:.025});
 counter(k,33.822,y,-8.217,4.547,{col:0xb98651});
 for(let x of [30.96,36.678])pot(k,x,y,-8.218);
 for(let x of [20.117,24.43])lampRail(k,x,-28.685,x,-18.676,t-.555,{bar:true});
 pot(k,25.621,y,-22.126);
 for(let [x,z,l]of [[25.528,-15.163,3.139],[26.279,-13.558,2.775],[38.626,-15.919,2.957]])edgeBench(k,x,z,l,y);
 for(let x of [25.529,30.46,34.22,37.891])lampRail(k,x,-18.936,x,-6.134,floor(3)-.59,{bar:true});
 for(let [x,z]of [[27.706,-13.819],[33.939,-9.752],[39.242,-9.754]])study(k,x,t,z,2,{style:1,details:false});
 for(let x of [26.17,37.24])pot(k,x,t,-8.085);
 art.plate(k.axis(39.375,-7.731,61.377,-7.731),16.141,y+3.591,.035,4.079,.612,'←   讲堂   ·   人体博物馆   →','LECTURE HALL      /      MUSEUM',true,461,82);
 for(let x of [54.317,56.704])k.box('rail',x,y+4.305,-7.756,.018,.947,.024,0x808881)
}
export function teaching(K,art,doors,controls,movables){
 group(K,'医学院 · 教学楼阶梯中庭',[26,-27,61,-3],FL,floor(3),49,()=>{
   contours(K,art);teachingLobby(K,art)
 },3.224);
 lectureHall(K,art,doors,controls[1],movables);
 workshop(K,art,doors,controls[3],movables)
}
