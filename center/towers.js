import {C,cutsW} from './westCore.js';
import {northFront} from './northHall.js';
import {outerWall} from './southWalk.js';
import {lantern,services,utilities} from './roofs.js';
import {foldedLibrary,centreScreen} from './ceramic.js';
import * as T from 'three';
import {PI,TAU,rad,at,p3,edgeLoop,positive,distance,clamp,yaw,boxRing,shift} from './kit.js';
import {upper,lower,void4,liftOpening,skyVoid,roofY,datum} from './plan.js';
import {curtain,recLight,AL,CH,WOOD} from './parts.js';
const iron=0x455657,blue=0x9cb9c5;
const terraPalette=[0x99503f,0x9c513d,0xa95845,0xac5c45,0xa85941,0x9e5341];
function groundWalls(k){
 for(const [name,outline] of Object.entries(lower)){
  const lib=name==='yidan',south=name==='south',west=name==='west';
  const face=positive(outline)?-1:1;
  // Full-height perimeter glazing and low terracotta service bays, open to the courtyards.
  edgeLoop(outline,(a,b,i)=>{
   const L=distance(a,b);
   if(west&&i===8)return; // The measured museum frontage replaces this repeat.
   for(let level=0;level<2;level++){
    const y=level?5:datum;
    if(name==='north'&&level&&northFront(k,a,b,i))continue;
    if(south&&outerWall(k,a,b,i,y))continue;
    let doors=null;
    if(lib&&i===13)doors={width:2.76,t:(-194.5-a[0])/(b[0]-a[0]),sign:'一丹图书馆  YIDAN LIBRARY',label:level?'一丹图书馆平台门':'一丹图书馆正门'};
    if(lib&&i===0&&!level)doors={t:.39,width:2.6,fixed:true,sign:'24 小时学习区'};
    if(west&&i===2&&level)doors={width:1.733,t:.844,reverse:true,label:'西座北廊门',sign:'综合服务'};
    if(west&&i===3&&!level)doors={width:2.273,t:.462,label:'南科大中心西北门',sign:'综合服务'};
    if(west&&i===0&&level)doors={width:2.303,t:.722,reverse:true,label:'西座二楼平台门',sign:'文博中心'};
    if(west&&i===0&&!level)doors={width:2.75,t:.69,label:'南科大中心西门',sign:'南科大中心'};
    if(west&&i===5&&!level)doors={width:2.9,t:.53,fixed:true,sign:'综合服务'};
    if(south&&i===9&&level)doors={width:2.73,t:.322,fixed:true,sign:'学生事务大厅'};
    if(south&&i===0&&!level)doors={width:3.04,t:.49,label:'餐厅正门',sign:'中心餐厅  DINING'};
    if(south&&i===2&&!level)doors={width:3,t:.63,fixed:true,sign:'自选餐厅'};
    if(name==='north'&&i===4&&!level)doors={width:3.4,t:.52,fixed:true,sign:'学生活动'};
    if(name==='north'&&i===3&&!level)doors={width:2.6,t:.55,fixed:true};
    // The second-floor service desk faces a continuous glazed return,
    // with red fins outside the glass instead of full opaque bays.
    const deskBay=lib&&level&&(i===15||i<2);
    const ratio=deskBay?0:lib&&i<2?.31:lib&&i<=4?.56:lib?.14:south?.21:west?.32:.38;
    curtain(k,a,b,y,level?4.67:4.64,{ratio,face,pitch:1.58,vertical:!deskBay,doors,wallColor:lib?0x9f4e31:0xa75a3e,framing:deskBay?0x7b7872:0x45484a,glaze:lib&&level&&i>=4&&i<14?'centrePane':lib?'glass':south?'centrePane':'glaze',overhead:true});
    if(deskBay){
     // Grouped bronze fins and a low rail on the inside face. These
     // groups are lined up with the bays visible in library photo 3.
     const sets=i===15?[[.461,.839,9]]:i===0?[[.215,.255,3],[.806,.999,12]]:[[.471,.581,4]];
     const az=yaw(a,b);
     for(const [start,end,count] of sets){
      for(const h of [5.204,8.823])k.wall(at(a,b,start),at(a,b,end),h,.037,.103,0x9f948a,'alum',false,false,-face*.129);
      for(let j=0;j<count;j++){
       const u=start+(end-start)*j/(count-1);
       k.box(at(a,b,u,-face*.115),7.27,.069,4.203,.123,j%3?0x604337:0x674b3e,'wood',az,true);
       k.box(at(a,b,u,-face*.177),7.27,.038,4.197,.004,0x644638,'alum',az);
      }
     }
     k.wall(a,b,5.94,.043,.069,0xb1ada2,'alum',false,false,-face*.196);
     const bays=Math.round(L/1.58);
     for(let j=0;j<=bays;j++){
      k.box(at(a,b,j/bays,-face*.196),5.555,.038,.846,.038,0x9b968a,'alum',az);
     }
     if(i===15){
      // Opaque inset between the circulation side and the first fin.
      k.wall(a,at(a,b,.452),5.15,4.18,.118,0xe7dfd0,'read',false,false,-face*.083);
      k.wall(a,at(a,b,.452),5.009,.151,.132,0x97867a,'alum',false,false,-face*.083);
     }
    }
    if(level&&L>5)k.wall(a,b,4.79,.235,.235,0xd3d1c8,'alum');
   }
  });
 }
}
function topSurface(k,outline,roof,isLib){
 const voids=isLib?[skyVoid]:[];
 k.slab(outline,roof,.31,0xcdccc6,'roof',voids,{under:isLib?0xb79070:0xc4c4bc,edge:0xb5b8b6});
 edgeLoop(outline,(a,b)=>{
  k.rod(p3(a,roof(...a)+.155),p3(b,roof(...b)+.155),.057,AL);
  const n=Math.ceil(distance(a,b)/2.28);
  for(let i=0;i<n;i++){
   const pt=at(a,b,i/n);k.box(pt,roof(...pt)+.08,.043,.22,.045,AL,'alum');
  }
 });
 if(isLib)lantern(k,roof);
 else services(k,roof);
}
function machine(k,p,y,w=2.1,d=1.52,h=1.68){
 k.box(p,y+h/2,w,h,d,0xdadbd6,'alum',0,true);
 for(const side of [-1,1]){
  k.box([p[0]+side*(w/2+.007),p[1]],y+h*.52,.021,h*.71,d*.78,0x565c5e,'alum');
  for(let j=0;j<9;j++)k.box([p[0]+side*(w/2+.034),p[1]],y+h*(.21+.081*j),.035,.026,d*.8,0xb5bab6,'alum');
 }
 for(const offset of [-.23,.23]){
  const pos=[p[0]+offset*w,p[1]];
  k.cyl(pos,y+h+.035,Math.min(.2*w,d*.41),.076,0x4c5454,'alum',false,false,'disc');
  for(let l=-2;l<=2;l++)k.box([pos[0],pos[1]+l*.126],y+h+.093,w*.38,.023,.019,0x979c98,'alum');
 }
}
function northRoof(k){
 const poly=upper.north;
 edgeLoop(poly,(a,b)=>curtain(k,a,b,10,3.4,{pitch:1.42,ratio:0,glaze:'glaze',split:2.45,solid:true}));
 k.slab(poly,13.62,.26,0xc1c0b8,'roof');
 edgeLoop(poly,(a,b)=>k.wall(a,b,13.62,.53,.13,0xdddeda,'alum',true));
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)machine(k,[-233+j*3+i*1.18, -50-i*1.99],13.67,2.1,1.37,1.46);
 machine(k,[-214.7,-76.3],13.67,4.3,2.6,2.8);
 machine(k,[-217,-65.6],13.67,2.5,2.58,1.81);
 for(let j=0;j<4;j++)k.wall([-235,-48.8+j*.27],[-217,-72.8+j*.27],13.74,.16,.2,0x9da3a3,'alum');
}
export function towers(k){
 k.zone='shell';groundWalls(k);
 k.mm.towerGlass=k.mm.glaze.clone();
 k.mm.towerGlass.opacity=.724;
 // Study-room glazing is drawn after the tower shell. Keep the outer
 // surface in the depth buffer so the panes behind a deep window cannot
 // overwrite its reflection. Interior panes closer to the eye still pass.
 k.mm.towerGlass.depthWrite=true;
 k.mm.towerGlass.roughness=.091;
 k.mm.towerGlass.metalness=.618;
 k.mm.towerGlass.envMapIntensity=1.827;
 const westY=(x,z)=>26.10-.134*(z+22.38);
 for(const [name,roof] of [['yidan',roofY],['west',westY]]){
  const lib=name==='yidan',poly=upper[name];
  if(lib)foldedLibrary(k);
  else centreScreen(k,poly,roof);
  topSurface(k,poly,roof,lib);
  if(lib) {
   k.slab(poly,15,.34,0xe5e1d7,'floor',[void4,liftOpening],{under:0xd7d3c8,edge:0xc5bdb1});
  }else{
   k.slab(poly,14.5,.35,0xcbccd0,'floor',cutsW,{under:0xcccbc2});
   edgeLoop(poly,(a,b)=>{
    const side=positive(poly)?1:-1;
    const u=at(a,b,0,side*1.65),v=at(a,b,1,side*1.65);
    k.panel(u,v,Math.min(17.988,roof(...a)-.612),Math.min(17.988,roof(...b)-.612),roof(...a)-.55,roof(...b)-.55,0x605c51,'solid');
    k.wall(a,b,14.16,.3,.28,AL,'alum');
    for(let j=.05;j<1;j+=.125){
     const p=at(a,b,j,side*.75);recLight(k,p,14.13,1.8,.1,yaw(a,b));
    }
   });
  }
 }
 northRoof(k);utilities(k,machine,roofY);
}
