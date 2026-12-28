import {TAU,PI,rand} from '../science/kit.js';
import {circ,side,surface} from './geometry.js';

// Continuous rolled lips under the laminated glass. The lower and upper
// panels of each floor have a folded aluminium cover at the floor edge.
export function spandrel(k,r,level,terrace,far){
 const y=level,n=far?44:132;
 const a=r-.223,b=r+.181;
 const top=terrace?.319:.568;
 const profile=far?[[b,-1.187],[a,-1.187],[a,top],[b,top]]:
   [[b,-1.115,0x4f5957],[b,-1.158,0x394342],[r+.015,-1.191,0x959c9c],[a+.025,-1.191,0xc6ccca],
    [a,-1.124,0xffffff],[a,-.434,0xffffff],[a-.067,-.399,0xa5acad],[a-.077,-.328,0xe7eae6],
    [a-.026,-.296,0xffffff],[a,-.282,0xffffff],[a,top-.094,0xf5f6f4],[a-.026,top-.074,0xe9eeed],
    [a-.026,top-.021,0xe9eae9],[a+.001,top,0xffffff],[b,top,0xedeeea]];
 const point=(i,q)=>[Math.cos(i*TAU/n)*q[0],y+q[1],Math.sin(i*TAU/n)*q[0]];
 for(let j=1;j<profile.length;j++){
   const p=profile[j-1],q=profile[j],t=p[2]??0xf4f6f3;
   let a=point(0,p),b=point(0,q);
   for(let i=1;i<=n;i++){
     const c=point(i,p),d=point(i,q);
     k.face('backing',a,c,d,b,t);
     a=c;b=d
   }
 }
 if(far)return;
 for(let j=0;j<44;j++){
  const theta=j*TAU/44,p=Math.cos(theta),q=Math.sin(theta);
  const h=y+(top-1.134)*.5;
  k.box('sealBay',p*(a-.0023),h,q*(a-.0023),.006,top+1.119,.007,0xc8cbca,PI/2-theta)
 }
 for(let [start,end]of [[-.281,top-.098],[-1.106,-.431]]){
   // Light catches the two arrises independently of the flat covers.
   side(k,'backing',circ(a-.003,n),y+start-.007,y+start+.009,0xdee0e0,true)
 }
}
export function jamb(k,angle,r,low,high,floor){
 const position=(d,y)=>[Math.cos(angle)*(r+d),y,Math.sin(angle)*(r+d)];
 const right=PI/2-angle;
 const h=high-low,m=.5*(low+high);
 k.box('sealBay',...position(.045,m),.104,h,.214,0x29373a,right);
 k.box('sealBay',...position(.164,m),.091,h,.028,0x526267,right);
 k.box('sealBay',...position(-.081,m),.075,h,.063,0x40535a,right);
 // The pressure plate and the two thin gaskets meet at the bottom shoe.
 k.box('sealBay',...position(.038,low+.072),.128,.144,.224,0x465357,right)
}
export function cap(k,f,base,top,upper){
 for(let [y,h,t]of [[base+.055,.109,0x283639],[base+.12,.034,0x65706e],[top-.091,.158,0x293639],[top-.206,.074,0x394748]]){
   f.box('sealBay',f.L*.5,y,-.024,f.L+.023,h,.118,t)
 }
 // A narrow upper opening light is visible above the second gallery windows.
 if(upper)f.box('sealBay',f.L*.5,top-.646,-.019,f.L+.019,.054,.085,0x3b4546)
}
// Set individual radial pavers into a common mortar bed. At the water channel,
// the narrow ring and drain slots remain distinct at standing eye height.
export function pavers(k,y,start,end,rows,segments,inside=true){
 const point=(r,t,h)=>[r*Math.cos(t),h,r*Math.sin(t)];
 const dr=(end-start)/rows,dt=TAU/segments,rng=rand(inside?9361:4187);
 const c=inside?0xd2d6d4:0xe8e5da;
 surface(k,'backing',circ(end,segments*2),y,inside?0x909291:0xbbbbb9,[circ(start,segments*2)]);
 for(let j=0;j<rows;j++){
   const r0=start+j*dr+.005,r1=r0+dr-.01;
   const h=y+.0048;
   for(let i=0;i<segments;i++){
     const u=(i+(j%2)*.5)*dt,t=u+.004/r0,v=u+dt-.004/r0;
     const tint=k.tint(c,.901+.143*rng()+(j%3)*.012);
     const a=point(r0,t,h),b=point(r0,v,h),p=point(r1,v,h),q=point(r1,t,h);
     const w=.165+rng()*.6,s=.089+rng()*.73;
     k.face('gardenStone',a,b,p,q,tint,[w,s,w+.136,s,w+.136,s+.064,w,s+.064])
   }
 }
 const r=inside?10.892:end-.031;
 surface(k,'sealBay',circ(r+.046,segments*2),y+.011,0x777e7e,[circ(r-.046,segments*2)]);
 for(let j=0;j<segments*2;j++){
   const t=j*dt*.5;
   k.box('sealBay',...point(r,t,y+.014),.126,.005,.026,0x40494b,PI/2-t)
 }
}
