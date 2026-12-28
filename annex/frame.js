// Centre-line reference on the east side of Chuangye Road. All dimensions in metres.
import {PI} from '../science/kit.js';
export const frame={x:226.653,z:219.916,a:-39.047*PI/180,name:'二号门北侧 · 医院附楼与临建'};
export const {x:X,z:Z,a:Turn}=frame,C=Math.cos(Turn),S=Math.sin(Turn);
export const project=(u,v)=>[X+C*u+S*v,Z-S*u+C*v];
export const inverse=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C];
export const ground=21.75;
export const A=[.357,5.619,10.369];
export const B=[.089,3.175,6.261,9.347];
export const atrium=[18.565,-27.119,25.835,-20.525];
export const lift=[14.996,-20.123,2.627,2.732];
export const stairA={x:9.675,z:-18.711,width:1.742,run:4.445,landing:1.704,dir:-1};
export const stairN={x:11.544,z:25.324,width:1.449,run:3.016,landing:1.46,dir:1};
export const stairS={x:11.544,z:68.736,width:1.449,run:3.016,landing:1.46,dir:-1};
export const courtyard=[15.168,32.56,30.094,61.666];
export const upper=[7.4,-39.43,37.3,-8.4];
export const railGrey=0xa8b0ad,ivory=0xece8da,ink=0x33434a,teal=0x326667,white=0xefeeea;
export const hazard=0xb74436,amber=0xeebc37;
export const rect=([x,z,X,Z])=>[[x,Z],[X,Z],[X,z],[x,z]];
export const hole=a=>rect(a).reverse();
export const stairHole=t=>[t.x-.027,t.dir<0?t.z-t.run-t.landing:t.z,t.x+2*t.width+.027,t.dir<0?t.z:t.z+t.run+t.landing];
export const elevatorHole=([x,z,w,d])=>[x-w/2-.018,z-d/2-.018,x+w/2+.018,z+d/2+.018];
function corner(p,q,r,dist,n){
 const a=Math.hypot(p[0]-q[0],p[1]-q[1]),b=Math.hypot(r[0]-q[0],r[1]-q[1]);
 const l=[(p[0]-q[0])/a,(p[1]-q[1])/a],h=[(r[0]-q[0])/b,(r[1]-q[1])/b];
 const angle=Math.acos(l[0]*h[0]+l[1]*h[1]),leg=dist/Math.tan(angle/2);
 const u=[q[0]+leg*l[0],q[1]+leg*l[1]];
 const center=[u[0]-l[1]*dist,u[1]+l[0]*dist];
 const start=Math.atan2(u[1]-center[1],u[0]-center[0]);
 return Array.from({length:n+1},(_,i)=>{
   let t=start-(PI-angle)*i/n;
   return [center[0]+dist*Math.cos(t),center[1]+dist*Math.sin(t)]
 })
}
// Chamfer at the north-east corner is retained from the mapped polygon.
export function wing(offset=0,n=6){
 const [x,z,X,Z]=upper;
 const r=[[x-offset,Z+offset],[X+offset,Z+offset],[X+offset,-32.59-.416*offset],
          [30.5+.416*offset,z-offset],[x-offset,z-offset]];
 return r.flatMap((p,i)=>corner(r[(i+4)%5],p,r[(i+1)%5],(i===2||i===3?2.29:3.407)+offset,i===2||i===3?Math.ceil(n/2):n));
}
export const ringB=[[5.52,80.26],[29.895,80.26],[29.895,61.666],[15.168,61.666],[15.168,32.56],[29.895,32.56],[29.895,13.74],[15.168,13.74],[15.168,.012],[5.52,.012]];
