// Four sky corridors follow the actual end walls; no gap at skewed jambs.
import {A,B,D,W,bodies,floor,H,bandTone,plaster,metal} from './frame.js';
import {openings} from './stacks.js';
import {slab,side,middle} from './geometry.js';
import {panes} from './envelope.js';
import {group} from '../academic/fabric.js';
export function socket(axis,level,edge){
 const b=bodies.find(q=>q.t===axis),f=b.path.edges[edge];
 const o=openings(axis,level,f)[0];
 const pt=(s=0,d=0)=>axis.p(...f.at(o.u+s,b.offset[level]+d));
 return {...o,p:pt(),pt}
}
function ribbon(b,d,h,sign,n){
 const x=d.p[0]-b.p[0],z=d.p[1]-b.p[1],L=Math.hypot(x,z);
 const ax=z/L,az=-x/L;
 const calc=(o)=>{
   const r=o.pt(1),s=(r[0]-o.p[0])*ax+(r[1]-o.p[1])*az;
   return Math.sign(s)
 };
 const sn=calc(b),en=calc(d);
 const samples=(add=0)=>{
  const p=b.pt(sn*sign*(b.w*.5+add),-.25),q=d.pt(en*sign*(d.w*.5+add),-.25);
  return Array.from({length:n+1},(_,j)=>{
    const t=j/n;
    return [p[0]+(q[0]-p[0])*t+h*ax*4*t*(1-t),p[1]+(q[1]-p[1])*t+h*az*4*t*(1-t)]
  })
 };
 return samples
}
function lights(k,b,d,h,level,n){
 const y=floor(level),p=b.p,q=d.p,L=Math.hypot(q[0]-p[0],q[1]-p[1]);
 const c=(q[0]-p[0])/L,s=(q[1]-p[1])/L;
 for(let i=1;i<n;i++){
  const t=i/n,shift=h*4*t*(1-t),slope=4*h/L*(1-2*t),yaw=-Math.atan2(s-c*slope,c+s*slope);
  const x=p[0]+t*(q[0]-p[0])+s*shift,z=p[1]+t*(q[1]-p[1])-c*shift;
  k.box('glow',x,y+H-.508,z,.069,.036,2.867,0xffedd4,yaw);
  k.box('inside',x,y+H-.467,z,.139,.048,3.197,0x545e5c,yaw)
 }
}
function connector(k,art,spec,far){
 const [a,i,b,j,level,count,shift,n]=spec;
 const start=socket(a,level,i),end=socket(b,level,j);
 const R=ribbon(start,end,shift,1,n),L=ribbon(start,end,shift,-1,n);
 const area=add=>[...R(add),...L(add).reverse()];
 const point=(t,y)=>{const [x,z]=R()[t],[u,v]=L()[t];return [middle(x,u),y,middle(z,v)]};
 for(let q=0;q<=count;q++){
   const y=floor(level+q);
   const pad=area(.68);
   slab(k,pad,y-.018,[],{h:q===0?.517:.352,solid:q!==count&&!far,id:far?'backing':q===count?'roof':'marble',wall:'backing',
     ceiling:far?'backing':'plaster',wallTint:bandTone,tint:q===count?0xc7c6c5:0xe8e8e4});
   if(q===count){
     side(k,'backing',pad,y-.026,y+.373,bandTone);
     continue
   }
   for(let [road,sign]of [[R,1],[L,-1]]){
     const s=road(),w=road(.526);
     for(let t=0;t<n;t++){
       const p=t+(sign===1?1:0),u=t+(sign===1?0:1);
       const f=k.axis(...s[p],...s[u]),outer=k.axis(...w[p],...w[u]);
       if(far)f.side('backing',0,f.L,y-.05,y+H,0,0x415763);
       else{
         panes(k,f,y-.07,y+H-.22,{real:true,spacing:1.741,cols:true,tint:0x749392,frame:0x384b4e,transom:.682});
         f.box('rail',f.L*.5,y+.994,-.159,f.L+.012,.074,.082,0xa0b0b5);
         f.box('rail',.037,y+.52,-.159,.046,1.042,.056,0x7e8d94)
       }
       outer.side('backing',0,outer.L,y-1.037,y+.725,0,bandTone);
       outer.side('backing',0,outer.L,y+H-1.037,y+H+.672,0,bandTone);
       if(!far)for(let mark of [y,y+H]){
         outer.box('sealBay',outer.L*.5,mark-.213,.028,outer.L+.005,.072,.076,0xcdd3d3);
         outer.box('backing',outer.L*.5,mark-.161,.036,outer.L+.005,.062,.094,0xf4f5f4)
       }

       outer.side('backing',0,outer.L,y+H-1.046,y+H-.884,-.232,0xc0c6c9)
     }
   }
   if(!far)lights(k,start,end,shift,level+q,n)
 }
 if(!far){
  const y=floor(level)+1.65;
  if(a===D&&b===A)k.spawn('医学院 · 东连廊',point(4,y),point(n,y+.161),'从教学实验楼经过弧形连廊去行政楼，西侧能看到圆庭。','连廊');
  if(a===B&&b===A)k.spawn('医学院 · 南连廊',point(3,y),point(n-1,y+.081),'穿过圆弧形玻璃廊，在行政楼和西侧楼之间看向大沙河。','连廊')
 }
}
export const links=[
 [B,1,A,3,6,1,-2.579,14],
 [W,3,B,0,6,2,.141,9],
 [W,2,D,7,6,1,.862,11],
 [D,6,A,0,6,1,-1.035,10]
];
export function corridors(k,art,far=false){
 for(let spec of links)connector(k,art,spec,far)
}
