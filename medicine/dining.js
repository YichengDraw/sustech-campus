import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {axes,oriented,life,teal,ash,post} from './frame.js';
import {path,fillet,slab,side,around,circ,rect,surface,cut,middle} from './geometry.js';
import {group,mid,plane,glassBay,grille,column,wall,white,pearl,slats} from '../academic/fabric.js';
import {clock} from '../academic/av.js';
import {tree,lamp,edgeBench,localLight,tufts} from '../academic/landscape.js';
import {indoorBromeliads,pad,bottle} from '../engineering/furnishings.js';
import {pot,lampRail,loungeSeat,table,ringCeiling} from './furniture.js';
import {panes} from './envelope.js';

export const dining=axes('DF','医学院食堂',-67.922,-262.326,38.36,0,37.517,34.29);
export const contour=[[-1.356,-.49],[16.611,-1.271],[34.547,1.374],[37.452,25.339],[17.771,31.861],[.599,34.419]];
export const grid=path(contour,2.19,11);
export const gate=(i)=>{const e=grid.edges[i],u=i===2?e.byZ(16.815):e.byX(11.131);return {u,point:(d)=>e.at(u,d)}};
const y=life+.014,top=life+7.032,h=top-y,roof=life+8.313;
const oyster=0xe2e4e4,frame=0x343e44,steel=0x979e9e,cream=0xe8dfcc,wood=0xcc9f74;

function envelope(k,art,doors,far){
 const p=far?path(contour,2.179,5):grid;
 slab(k,p.at(.156),y,[],{id:far?'backing':'marble',h:.396,size:3.6,tint:0xdcdedb,wall:'backing',wallTint:0xd0d0ce,solid:!far});
 slab(k,p.at(.51),top+.287,[],{id:far?'backing':'roof',h:.31,size:4.993,tint:0xd1d3d4,wall:'backing',solid:!far});
 fillet(k,p,[[.603,top-.128,0xbabebe],[.657,top-.061,0xf2f3f4],[.657,top+.498,0xf0f2f2],[.596,top+.571,0xf3f5f5],[.114,top+.571,0xeaeceb],[.114,top+.266,0xb6b9b8]],'backing');
 const exterior=(f,opaque=false)=>{
  if(opaque){
    f.box('backing',f.L*.5,mid(y,top),0,f.L+.029,h,.248,0xe1e5e4,!far);
    return
  }
  if(far){f.side('backing',0,f.L,y,top,0,0x50616a);return}
  panes(k,f,y,top-.353,{real:true,cols:true,tint:0x83a9ab,frame,spacing:1.561,transom:.592,ledge:.109});
  f.box('backing',f.L*.5,top-.181,0,f.L+.013,.44,.206,0xe4e6e4);
  f.box('sealBay',f.L*.5,y+.071,0,f.L+.011,.134,.179,0x687574)
 };
 for(let e of p.edges){
    const opaque=e.i===0||e.i===1||e.i===5;
    const entrance=!far&&(e.i===2||e.i===4);
    const width=3.02,w=width*.5,u=entrance?gate(e.i).u:0,gaps=entrance?[[u-w,u+w]]:[];
    for(let [a,b]of cut(gaps,e.start,e.end))exterior(k.axis(...e.at(b),...e.at(a)),opaque);
    if(entrance){
       const f=k.axis(...e.at(u+w),...e.at(u-w)),label=e.i===2?'医学院食堂东门':'医学院食堂南门';
       const up=doors.pair(f,w,width,label,false,y,1);
       panes(k,f,up,top-.343,{real:true,solid:false,frame,cols:true,transom:.4});
       f.box('backing',w,top-.181,0,width,.414,.204,oyster);
       f.box('backing',w,y+3.353,1.066,6.264,.245,2.48,0xe6e7e7);
       f.box('backing',w,y+3.701,2.226,6.251,.737,.116,0xeceeee);
       f.box('strip',w,y+3.22,2.189,5.91,.032,.086,0xffe7b0);
       art.text(f,w,y+3.703,2.319,3.66,.442,'医学院食堂',teal,{n:389,m:71,depth:.054});
       for(let s of [-1,1]){
          f.box('sealBay',w+2.729*s,y+1.676,1.83,.114,3.368,.137,0x586366,true);
          f.box('glow',w+1.728*s,y+3.214,.853,.15,.029,.148,0xfff7dd)
       }
       f.box('gardenStone',w,y-.081,1.908,5.891,.144,3.827,0xe9e7df,true);
       f.box('carpet',w,y+.004,-1.344,4.377,.021,1.956,0x5a6769)
    }
    if(!far&&opaque){
      const f=k.axis(...e.at(e.end),...e.at(e.start));
      f.side('sealBay',0,f.L,y+.185,y+.342,.139,0xa7b1b1);
      for(let j=0;j<f.L;j+=1.389)f.side('sealBay',j,j+.009,y+.346,top-.071,.134,0x899692);
      for(let j=0;j<Math.floor(f.L/4.264);j++){
        const u=(j+.5)*4.264;
        f.box('steel',u,y+4.843,.124,2.646,.571,.099,0x929da0);
        f.side('slotted',u-1.246,u+1.246,y+4.608,y+5.098,.189,0x748184)
      }
    }
 }
 for(let [i,a]of p.rounds.entries()){
    for(let j=0;j<a.slices;j++){
       const u=a.arc[j],v=a.arc[j+1];
       const f=k.axis(v.x,v.z,u.x,u.z),opaque=i<3||i===5;
       if(opaque)exterior(f,true);
       else panes(k,f,y,top,{real:true,far,solid:!far,curved:true,mullions:j%5===0})
    }
 }
 for(let [x,z,w,d]of [[2.822,3.169,5.171,5.687],[31.323,5.147,4.398,4.711]]){
   k.box('backing',x,mid(top+.289,roof),z,w,roof-top-.287,d,oyster);
   k.box('backing',x,roof+.061,z,w+.112,.16,d+.153,0xf0f2f2);
   if(!far)for(let a of [-1,1])k.box('slotted',x,roof-.326,z+a*(d*.5+.084),w-.578,.565,.029,0x6d7777)
 }
 if(far)return;
 for(let e of p.edges){
   let f=k.axis(...e.at(e.end,.182),...e.at(e.start,.182)),n=Math.ceil(f.L/1.433);
   f.box('rail',.5*f.L,roof,.027,f.L,.054,.063,0x949b9c);
   f.box('rail',.5*f.L,roof-.475,.027,f.L,.033,.042,0x949b9c);
   for(let j=0;j<=n;j++)f.box('rail',f.L*j/n,roof-.393,.027,.037,.806,.051,0xa7abab)
 }
 for(let i=0;i<3;i++){
   k.box('steel',17.638,top+.391,6.233+i*.533,22.41,.177,.294,0xabb3b0)
 }
 for(let x of [6.31,16.823,27.31]){
   k.box('steel',x,top+.361,16.197,.364,.106,14.384,0xacaeae)
 }
 for(let [x,z]of [[5.312,10.53],[5.312,20.453],[5.312,29.621],[14.723,9.119],[14.723,20.453],[24.106,9.098],[24.106,20.453],[32.26,9.297],[32.26,20.453]]){
    column(k,x,z,y,top-.017,.271,0xdadfd9)
 }
}
function bowl(k,x,b,z,r=.091){
 const white=0xedede8,ink=0x3d6780;
 const a=(t,d,y)=>[x+d*r*Math.cos(t),b+y*r,z+d*r*Math.sin(t)];
 for(let i=0;i<18;i++){
   const u=i*TAU/18,v=(i+1)*TAU/18;
   const bands=[[.469,.041,white],[.514,.188,white],[.906,.544,white],[.949,.681,ink],[.963,.735,white],[.998,.851,white],[.924,.853,white],[.835,.597,white],[.512,.271,white]];
   for(let j=1;j<bands.length;j++){
     const [d0,h0,color]=bands[j-1],[d1,h1]=bands[j];
     k.face('bowl',a(v,d0,h0),a(u,d0,h0),a(u,d1,h1),a(v,d1,h1),color)
   }
 }
 k.beam('bowl',[x,b+.002,z],[x,b+.029,z],r*.53,white,1,18)
}
function pickup(k,x,h,z,kind){
 const K=k.root||k,mesh=new K.T.Group(),pos=k.world(x,h+(kind===0?.041:.017),z),yaw=k.worldYaw(0);
 const meta=kind===0?{cylinder:[.079,.091],size:[.182,.079,.182],name:'瓷碗',radius:.091,mass:.367,bounce:.063}:{size:[.427,.031,.297],name:'餐盘',radius:.192,mass:.49,bounce:.049};
 mesh.name=meta.name;mesh.position.fromArray(pos);mesh.rotation.y=yaw;
 K.out.loose.add(mesh);K.out.toys.push({mesh,pos,yaw,label:'拿起'+meta.name,friction:.727,drag:kind===0?.426:.137,...meta});
 K.under(mesh,()=>{
   if(kind===0)bowl(K,0,-.0395,0);
   else tray(K,0,-.0155,0,false)
 })
}
function tray(k,x,h,z,full=true){
 k.shape('trim','cushion',[x,h+.006,z],[.417,.016,.29],0x9ea6a5);
 for(let s of [-1,1]){
   k.shape('trim','box',[x+s*.204,h+.021,z],[.013,.024,.292],0x979fa4);
   k.shape('trim','box',[x,h+.021,z+s*.14],[.412,.024,.013],0x979fa4)
 }
 for(let t of [-.081,.029])k.shape('trim','box',[x+t,h+.021,z-.005],[.012,.017,.282],0xb6bdc1);
 if(!full)return;
 for(let d of [-.003,.019])k.shape('honey','box',[x+.062,h+.039,z+.093+d],[.241,.009,.009],0xb78354,.155);
 k.shape('bowl','cyl1',[x-.132,h+.08,z-.053],[.039,.114,.039],0xe6eaea)
}
function service(k,art){
 const f=k.axis(2.12,10.687,32.984,10.687);
 const F=f.L;
 f.box('eve',F*.5,y+3.487,-3.276,F,6.954,6.35,0xe5dfd4,true);
 f.box('backing',F*.5,y+1.177,.008,F,2.323,.106,0x485457);
 f.box('marble',F*.5,y+.469,.434,F,.916,.995,0xc6caca,true);
 f.box('trim',F*.5,y+.944,.55,F+.138,.093,1.271,0xc3c6c2,true);
 f.box('goldRib',F*.5,y+2.875,.303,F+.104,1.162,1.074,0xe6ac6b);
 f.box('eve',F*.5,y+3.671,.321,F+.424,.448,1.233,white);
 f.box('glow',F*.5,y+2.257,.568,F,.047,.106,0xffdfb8);
 f.box('trim',F*.5,y+1.248,.699,F,.043,.041,0x9fa7a8);
 const names=[['蒸点','DIM SUM'],['米饭','RICE'],['风味','LOCAL FOOD'],['面食','NOODLES'],['时蔬','VEGETABLES'],['饮品','DRINKS']];
 for(let j=0;j<6;j++){
   let x=(j+.5)*F/6,w=F/6;
   f.box('steel',x-w*.5,y+1.614,.439,.189,1.462,.75,0xcdd2d2);
   f.side('window',x-w*.5+.11,x+w*.5-.11,y+1.225,y+1.937,.703,0xb5d6d3);
   art.plate(f,x,y+2.865,.877,2.393,.704,...names[j],true,184,70);
   f.box('steel',x,y+1.188,.961,.06,.394,.072,0x495257);
   f.box('inside',x,y+1.361,.99,.348,.238,.084,0x252729);
   f.side('beacon',x-.135,x+.138,y+1.281,y+1.44,1.046,0x97c1c3);
   for(let t=-2;t<=2;t++){
     let u=x+t*.818;
     f.box('trim',u,y+1.009,.349,.781,.078,.542,0xb3bbbd);
     f.box('inside',u,y+1.054,.339,.672,.018,.391,0x777f7c);
     f.box('trim',u,y+1.082,.306,.657,.057,.382,0x9ca9aa);
     f.box('inside',u,y+1.128,.307,.157,.041,.032,0x3d4143)
   }
   let X=2.12+x;
   for(let s of [-1,1])for(let i=0;i<4;i++)k.beam('bowl',[X+s*1.806,y+.986+i*.038,11.623],[X+s*1.806,y+1.054+i*.038,11.623],.049,0xe8e8df,1.719,14)
 }
 f.box('steel',F,y+1.614,.443,.194,1.462,.75,0xcbd0d1);
 clock(k,f,F*.5,y+4.824,.827,.266);
 const wall=k.axis(.162,10.719,2.261,10.719);
 wall.box('backing',wall.L*.5,y+3.447,0,wall.L,6.881,.182,0xe8e5db,true);
 const a=k.axis(33.001,10.719,35.883,10.719);
 a.box('backing',a.L*.5,y+3.447,0,a.L,6.881,.182,0xebe1d2,true)
}
function furnishing(k,art,movables){
 const rows=[16.923,19.315,22.477,25.138,27.969];
 for(let j=0;j<5;j++){
    const z=rows[j];
    for(let [i,x]of [3.26,8.136,12.179,17.991,21.889,27.076,30.667].entries()){
      if(j===4&&i>=5||j===3&&i===6)continue;
      const top=table(k,x,y,z,2.048,.895,{col:j%2?0xe3b47a:0xd9af81,trestle:i%3===1});
      for(let s of [-1,1])for(let d of [-1,1]){
        const u=x+d*.497,v=z+s*.747,c=[0xbb7649,0x677976,0x586b76,0x8b734d][(i+2*j)%4];
        loungeSeat(k,u,y,v,s<0?PI:0,{color:c,frame:0x86817c,label:'食堂座位'})
      }
      if(i===3&&j===0){
          pickup(k,x+.529,top,z-.18,0);pickup(k,x-.521,top,z-.162,1);
          continue
      }
      if(i===5&&j===0){
         movables.tumbler(k,x+.611,top,z-.195,0x5c7f80);continue
      }
      if((i+3*j)%4===0){
         tray(k,x+.483,top,z+.179);
         if((i+j)%3===0)bowl(k,x+.147,top,z+.231)
      }
      if(i%2===0&&j%3===0)k.box('honey',x-.297,top+.083,z,.147,.154,.117,0xaa7656)
    }
 }
 for(let [x,z]of [[2.143,13.291],[23.545,14.234],[31.19,21.962],[6.198,30.767],[25.277,28.145]])pot(k,x,y,z,.396);
 indoorBromeliads(k,12.246,y,14.122,4.815,.578,false);
 for(let j=0;j<2;j++){
   const x=7.622+j*16.453;
   const f=k.axis(x-1.336,12.801,x+1.336,12.801);
   for(let s of [-1,1])f.box('rail',1.336+s*1.135,y+5.103,0,.018,3.775,.021,0x7b8383);
   art.plate(f,1.336,y+3.294,0,2.481,.43,j===0?'←  餐具回收':'取餐区','DINING HALL',true,229,61)
 }
 for(let z of [13.774,16.913,20.19,23.657,26.947]){
    const w=z>26?24.441:32.667;
    lampRail(k,2.44,z,w,z,top-.929,{w:.14,l:2.443,pitch:3.254,bar:true});
    for(let x=3.73;x<w;x+=5.99)k.box('rail',x,top-.482,z,.029,.934,.029,0x737c7c)
 }
 for(let x of [8.167,18.097,27.334]){
   for(let z of [16.712,22.641]){
     ringCeiling(k,x,top-2.167,z,1.113);
     for(let a of [0,TAU/3,TAU*2/3])k.box('rail',x+Math.cos(a)*1.113,top-1.068,z+Math.sin(a)*1.113,.021,2.087,.021,0x646970)
   }
 }
 for(let i=0;i<21;i++){
   let x=1.194+i*1.651,depth=20.923-Math.max(0,(x-17.5)*.31);
   k.box('honey',x,top-.264,10.52+depth*.5,.156,.465,depth,0xdab98b)
 }
 for(let x of [8.433,17.676,27.129])localLight(k,x,top-2.99,16.221,11.034,31.74,0xffebd0,x===17.676).baked=true;
 k.spawn('医学院 · 食堂',[14.773,y+1.65,24.724],[19.134,y+2.381,10.432],'食堂轮廓和高度来自相邻地块的公开图纸。餐位、窗口和示例菜品按用途估建，瓷碗、餐盘和水杯可以拿起。','餐厅')
}
export function canteen(K,art,doors,movables){
 art.standard('bowl','瓷餐具',.223,.096,false,{side:K.T.DoubleSide});
 const k=oriented(K,dining);
 k.zone('医学院 · 食堂',18,15,781,()=>envelope(k,art,doors,false));
 k.under(k.far,()=>envelope(k,art,doors,true));
 group(k,'医学院 · 餐厅装饰',[0,0,37,34],y,top,43,()=>{service(k,art);furnishing(k,art,movables)},5.238)
}
