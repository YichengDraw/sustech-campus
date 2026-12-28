import {PI,yaw,at,clamp,edgeLoop,p3} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {doorPair} from '../center/parts.js';
import plans from './plans.json';
import {sheet,ivory,clay,frameSteel} from './finishes.js';
export const axis=1.57,thick=.212;
export function route(q,name,start,path,y){
 const put=([x,z,b])=>[...q.p(x,z),b];
 q.k.visits.push([name,put(start),path.map(put),y??start[2]]);
}
const publicRooms={
 C1:[[3,-15.51,3.45,'303 设计工作坊','design'],[6,-13.45,4.89,'619 会议室','multipurpose']],
 C5:[[1,-8.16,4.634,'104 会议室','prism']],
 C6:[[4,-7.174,3.39,'414 会议室','forum']],
 C8:[[4,-8.698,5.419,'406 会议室','fit']],
 C10:[[6,-17.23,2.708,'609 会议室','tree']],
 C7:[[4,11.311,23.155,'412 报告厅','flow'],[6,-11.83,-1.83,'612 会议室','robot']],
 C9:[[3,-12.12,.41,'海洋系会议室','marine'],[4,-15.21,.212,'401 会议室','orbit']],
 H1:[[2,6.47,13.36,'自助打印','print']],
 H2:[[3,5.20,18.45,'301 会议室','air']],
 H3:[[4,5.42,22.81,'415 报告厅','stat']],
 H4:[[3,4.42,19.12,'301 会议室','life']],
 H5:[[3,-17.51,-4.21,'301 会议室','mee']]
};
const tenants={
 H1:['材料科学与工程系','Materials Science & Engineering'],
 H2:['南科大环境学院','School of Environmental Science & Engineering'],
 H3:['统计与数据科学系','Statistics and Data Science'],
 H4:['生命科学学院','School of Life Sciences'],
 H5:['机械与能源工程系','Mechanical and Energy Engineering'],
 H6:['慧园 6 栋','Wisdom Park'],
 H7:['收发室','Mail Room'],
 C1:['粤港澳大湾区学创空间','Guangdong–Hong Kong–Macao Greater Bay MakerSpace'],
 C2:['创园教工餐厅','Chuang Yuan Staff Cafeteria'],
 C4:['创园 4 栋','Innovation Park'],
 C5:['深圳格拉布斯研究院','Shenzhen Grubbs Institute'],
 C6:['创园 6 栋','Innovation Park'],
 C7:['南方科技大学机器人研究院','Institute of Robotics'],
 C8:['创园 8 栋','Innovation Park'],
 C9:['海洋科学与工程系','Ocean Science and Engineering'],
 C10:['计算机科学与工程系','Computer Science & Engineering']
};
export function blocks(k,features){
 const plan=plans.map(p=>{
  const {key,a,w:width,d:depth}=p,number=+key.slice(1),hui=key[0]==='H';
  const f=frame(k,p.center,a);
  const feature=features?.find(v=>String(v.k??v.id).replace(/^way\//,'')===p.k);
  const street=(feature?.ground??p.ground)-k.ground+.039;
  const h=key==='H7'?3.17:hui?4.035:key==='C4'?4.076:number<4?3.691:3.882;
  const n=key==='H7'?7:hui?5:key==='C4'?3:6;
  const b=street+(key==='H7'?.15:hui?.425:number>=5?.223:.134);
  const w=width*.5,d=depth*.5,st=key==='C2'?w-2.76:0;
  const lift=['H1','H3','C1','C7'].includes(key);
  // Long façades face east/west at Wisdom Park, north/south at Innovation Park.
  const entry=hui?w-2.056:key==='C1'?-11.78:key==='C2'?2.15:key==='C4'?12.931:(number>=8?1:-1)*(w-7.246);
  const entries=hui?[[-entry,1],[entry,1],[-entry,-1],[entry,-1]]:[[entry,1]];
  if(key==='C1')entries.push([8.874,1],[-11.78,-1]);
  if(key==='H1'||key==='H2')entries.splice(2,2);
  const rooms=(publicRooms[key]||[]).map(([level,l,r,label,type])=>({level,l,r,label,type,door:r-1.78,base:b+(level-1)*h}));
  return Object.assign(f,{k,plan:p,key,number,hui,name:p.name,tenant:tenants[key],street,b,h,n,w,d,st,top:b+n*h,lift,entries,entry,rooms});
 });
 return plan;
}
function trimEdges(f){
 const {k,w,d,b,street,n,h,top,hui,key}=f;
 k.zone='main';
 const c=hui?0xeff0eb:key==='C1'?0xbcc2ca:0xacaaab;
 const ring=key==='C4'?f.q(f.plan.outline):f.rect(-w,-d,w,d);
 k.slab(ring,b,.27,0xe6e4dc,'cleanTile',[],{uv:.302,edge:0x909592,under:0x909592});
 if(key==='C4'){
  edgeLoop(ring,(a,b)=>k.wall(a,b,street-1.796,1.767,.24,0x9c9d97,'render',false,true));
 }else{
  for(let s of [-1,1]){
   f.ctr(0,street-.873,s*(d-.18),w*2,2*.873+b-street,.314,0x969892,'render',0,false,true);
   f.ctr(s*(w-.18),street-.873,0,.314,2*.873+b-street,2*d-.711,0x969892,'render',0,false,true);
  }
 }
 k.slab(ring,top,.247,0xb8b8af,'roof',[],{edge:c,under:0xebece7,soffit:'ceiling'});
 edgeLoop(ring,(a,b)=>{k.wall(a,b,top,.654,.237,c,'render',true,true);k.wall(a,b,top+.65,.077,.27,0xbdbfbf,'trim');});
 if(hui){
  for(let t of [-1,1]){
   for(let s of [-1,1]){
    const x=t*(w-.203),z=s*(d-.201);
    f.ctr(x,top+1.361,z,.41,2.72,.421,c,'render',0,true);
    f.ctr(x,top+2.434,z*.49,.41,.416,d,c,'render',0,true);
   }
   f.ctr(0,top+2.434,t*(d-.201),2*w-.74,.416,.403,c,'render',0,true);
   for(let i=-3;i<=3;i++)f.ctr(i*(w*.25),top+1.364,t*(d-.201),.26,2.08,.361,c,'render');
   const sx=t*(w-2.87);
   f.ctr(sx,top+1.262,3.522,5.708,2.682,9.73,c,'render',0,true,true);
   f.ctr(sx,top+2.687,3.522,5.902,.176,9.816,0xc2c5bf,'render',0,true,true);
   for(const tt of [-1,1])f.ctr(t*(w-.013),top+1.365,3.74+tt*1.48,.105,1.52,1.472,0x69797a,'pane');
  }
 }
 k.zone='plantroom';
 if(!hui){
  const l=key==='C4'?13:w*.566;
  for(let s of [-1,1]){
   f.ctr(s*l,top+1.009,-d+.762,4.67,2.012,1.25,c,'render',0,true,true);
   f.ctr(s*l,top+2.032,-d+.762,4.96,.115,1.59,0xc6c7c3,'trim');
  }
 }
 const count=Math.floor((w*2-9)/4.12);
 for(let i=0;i<count;i++){
  const x=(i-(count-1)/2)*4.12,z=d*.611;
  f.ctr(x,top+.64,z,1.096,1.28,.821,0xb3bfbc,'trim',0,true,true);
  sheet(f,x,top+.655,z+.42,.983,.967,'baffle',0xd2d8d8);
  f.ctr(x,top+1.346,z,1.178,.126,.91,0xd3d7cf,'trim');
  k.cyl(f.p(x,z),top+1.436,.358,.08,0x535956,'alum');
  f.ctr(x,top+.42,z-.655,.282,.37,.526,0xa4adac,'alum');
 }
 f.ctr(0,top+.377,d*.611-1.067,4.121*count,.354,.433,0xbfc1bb,'alum',0,false,true);
 for(let u=-1;u<2;u++)f.ctr(w*.381+u*1.508,top+.972,-d*.348,1.42,1.956,1.52,0x949f9a,'trim',0,true,true);
}
function staircase(f){
 const {k,b,h,n,st,top,lift}=f;
 const c=st,w=1.646,x=c-w*.54,X=c+w*.54,d0=-axis,d1=d0-3.527,d2=d1-1.641;
 const gap=f.rect(c-1.823,d2-.033,c+1.823,d0);
 const holes=[gap];
 if(lift){
  const xl=-4.456,z=-axis-1.421;
  holes.push(f.rect(xl-1.446,z-1.421,xl+1.446,z+1.421));
  const [a,d]=f.p(xl,z);
  k.lifts.push({x:a,z:d,yaw:f.a,width:2.892,depth:2.842,levels:Array.from({length:n},(_,i)=>k.ground+b+i*h),label:f.name+' 电梯'});
 }
 const ring=f.key==='C4'?f.q(f.plan.outline):f.rect(-f.w,-f.d,f.w,f.d);
 k.zone='stairs';
 f.wall(c-1.876,d2-.132,c+1.876,d2-.132,b,top,.169,0xdfe1dc,'render',true,true);
 for(const t of [-1,1])f.ctr(c+1.913*t,(b+top)/2,(d0+d2)/2,.159,top-b,d0-d2+.22,0xecebe6,'render',0,true,true);
 for(let i=0;i<n;i++){
  const y=b+h*i,Y=y+h/2;
  k.zone='main';
  if(i)k.slab(ring,y,thick,0xe0dfd8,'cleanTile',holes,{uv:.313,under:0xeeeae4,edge:0xcaccc7,soffit:'ceiling'});
  k.zone='stairs';
  if(i===n-1){
   f.rail(c-1.782,d0-.026,c+.008,d0-.026,y,1.114,{dense:false});continue;
  }
  f.deck(c-1.833,d2-.022,c+1.833,d1+.012,Y,0xc6c8c3,'slabs',.184,[],{cast:false});
  for(let j=0;j<2;j++){
   const u=j?X:x,from=j?d1:d0,to=j?d0:d1,base=j?Y:y;
   f.stairs(u,from,u,to,w+.043,base,base+h/2,{count:12,edge:false,depth:.164,stone:0xbabeb9,stairsMat:'render'});
   f.rail(u+(j?-1:1)*w*.474,from,u+(j?-1:1)*w*.474,to,base,1.088,{dy:h/2,dense:false,collide:true});
   f.beam(u+(j?1:-1)*w*.486,base+.882,from,u+(j?1:-1)*w*.486,base+h/2+.882,to,.027,0x956749,'wood');
  }
  f.ctr(c,Y+1.341,d2-.01,1.587,.776,.047,0x657d74,'trim');
  f.sign(c-.739,d2+.019,c+.739,d2+.019,Y+1.378,.421,(i+1)+'F  ↑  '+(i+2)+'F');
  f.ctr(c,Y+1.76,d2+.086,.717,.047,.171,0xffffff,'lamp');
  k.light(f.p(c,d2+.35),Y+1.99,13,6.1,0xffe6c5);
  const start=[x,d0+.81,y],path=[[x,d1-.849],[X,d1-.849],[X,d0+.77]];
  if(i===0){
   const through=path.slice();
   for(let j=1;j<n-1;j++)through.push([x,d0+.773],...path);
   route(f,f.name+' · 首层登顶',start,through,b+(n-1)*h);
   route(f,f.name+' · 顶层下楼',[X,d0+.77,b+(n-1)*h],[...through.slice(0,-1).reverse(),start],b);
  }
 }
}
function innerWall(f,x,z,X,Z,y,Y,d=.164,c=0xe1e1d9){
 if(Math.hypot(X-x,Z-z)<.018)return;
 f.wall(x,z,X,Z,y,Y,d,c,'render',false,true);
 f.wall(x,z,X,Z,y,y+.113,d+.025,0x766f67,'trim',false,false);
}
function closedDoor(q,x,y,z,s,w=1.166){
 // The access-controlled room beyond is intentionally not modelled.
 q.ctr(x,y+1.142,z,w,2.283,.109,0x626964,'trim');
 q.ctr(x,y+1.11,z+.055*s,w-.11,2.217,.033,0xc1b399,'wood');
 q.ctr(x-.219*s,y+1.537,z+.074*s,.293,.638,.024,0x687975,'pane');
 q.ctr(x+s*.307,y+1.037,z+s*.114,.207,.043,.09,0xa4abaa,'alum');
 q.ctr(x+.861*s,y+1.616,z+.064*s,.439,.148,.037,0x4d635f,'trim');
}
function corridor(f,level,y){
 const {k,h,d,hui,key,st,lift,entries,name}=f;
 const w=key==='C4'?17.817:f.w;
 const Y=y+h-thick,ground=level===1;
 if(key==='C2'&&ground){
  innerWall(f,w-5.23,-d+.166,w-5.23,d-.153,y,Y);
  return;
 }
 const publicRoom=f.rooms.find(r=>r.level===level);
 k.zone='hall';
 for(const s of [-1,1]){
  const z=s*(axis+.084);
  const cuts=[];
  if(s<0){
   cuts.push([st-1.842,st+1.842]);
   if(key==='C9'&&level===3)cuts.push([4.61,16.57]);
   if(lift)cuts.push([-5.921,-2.991]);
  }
  if(ground)for(const [x,t]of entries)if(s===t){
   const r=Math.min(hui?1.676:2.561,w-Math.abs(x)-.219);
   cuts.push([x-r,x+r]);
   for(const u of [x-r,x+r])innerWall(f,u,z,u,s*(d-.166),y,Y);
   k.zone='lobby';
   const p=(axis+d)/2;
   for(let i=0;i<3;i++){
    const v=z+s*(i+.5)*(d-axis)/3;
    f.ctr(x,Y-.082,v,1.169,.036,.32,0xf5efce,'lamp');
   }
   k.light(f.p(x,s*p),Y-.334,27,8,0xffe3be);
   f.ctr(x,y+h-.643,s*2.44,2.18,.384,.081,0x36514e,'trim');
   f.sign(x-s,s*2.486,x+s,s*2.486,y+h-.632,.224,key==='C1'?'创园 1 栋':hui?'慧园  '+f.number+'  栋':'创园  '+f.number+'  栋');
   k.zone='hall';
  }
  if(s>0&&publicRoom){
   const {l,r,door:x,label}=publicRoom;
   cuts.push([l,r]);
   for(const u of [l,r])if(publicRoom.type!=='flow'||u===l)innerWall(f,u,z,u,d-.16,y,Y);
   innerWall(f,l,z,x-1.017,z,y,Y);
   innerWall(f,x+1.017,z,r,z,y,Y);
   innerWall(f,x-1.017,z,x+1.017,z,y+2.284,Y);
   f.ctr(x,y+2.323,z,2.134,.091,.212,0x637371,'trim');
   doorPair(k,f.p(x-1.017,z),f.p(x+1.017,z),y,label,2.238,-1.597);
   f.ctr(x-1.985,y+1.641,z-.104,1.649,.416,.064,0x365953,'trim');
   f.sign(x-1.218,z-.145,x-2.746,z-.145,y+1.641,.256,label);
   f.ctr(x,y+2.717,z-.155,.534,.227,.083,0x3b564c,'trim');
   f.sign(x+.26,z-.201,x-.26,z-.201,y+2.717,.16,'安全出口','#baf6cb');
  }
  cuts.push([w-.176,w-.176]);cuts.sort((a,b)=>a[0]-b[0]);
  let left=-w+.176;
  for(let [l,r]of cuts){
   if(l>left+.03){
    innerWall(f,left,z,l,z,y,Y);
    const n=Math.floor((l-left)/5.108);
    k.zone='clinic';
    for(let i=0;i<n;i++){
     const x=left+(i+.49)*(l-left)/n;
     if(key==='C9'&&level===3&&x>4.32)continue;
     closedDoor(f,x,y,z-s*.115,-s);
    }
    k.zone='hall';
   }
   left=Math.max(left,r);
  }
 }
 const nc=Math.ceil(w/2.72);
 for(let i=0;i<nc;i++){
  const x=(i+.5-nc*.5)*w*2/nc;
  if(key==='C9'&&level===3&&x>4.03)continue;
  f.ctr(x,Y-.086,0,1.183,.053,.32,0xf4efdd,'lamp');
  if(i%2===0)k.light(f.p(x,0),Y-.468,24.64,9.68,0xffebd1);
 }
 f.ctr(st+2.551,y+1.514,-axis+.085,.627,.637,.062,0x3a645a,'trim');
 f.sign(st+2.282,-axis+.12,st+2.809,-axis+.12,y+1.514,.377,level+'F');
 if(!ground&&level===f.n&&f.key!=='C2')route(f,name+' · 末层长廊',[-w+1.28,0,y],[[w-1.275,0]]);
}
export function core(f){
 trimEdges(f);staircase(f);
 for(let i=0;i<f.n;i++)corridor(f,i+1,f.b+i*f.h);
}
