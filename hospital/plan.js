// Local X runs along the long axis of the west wing. Z points towards Xueyuan Avenue.
// Corner points on Gerber's 4th-floor drawings are fitted to the surviving OSM corners.
export const yaw=.620, PI=Math.PI;
export const shift=(x,z,a,u,v)=>[x+u*Math.cos(a)+v*Math.sin(a),z+v*Math.cos(a)-u*Math.sin(a)];
export const frame=(x,z,a=0)=>({x,z,a,p:(u,v)=>shift(x,z,a,u,v)});
export const rect=(x,z,a,w,d)=>[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>shift(x,z,a,u,v));
export const area=r=>r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0)/2;
export const inside=([x,z],ring)=>{
 let b=false;
 for(let j=ring.length-1,i=0;i<ring.length;j=i++){
  let [p,q]=ring[i],[u,v]=ring[j];if((q>z)!=(v>z)&&x<(u-p)*(z-q)/(v-q)+p)b=!b;
 }return b
};
export function round(r,by=2.9,n=4){
 let out=[];
 for(let i=0;i<r.length;i++){
  const [x,z,d=by]=r[i], [a,b]=r[(i+r.length-1)%r.length],[c,e]=r[(i+1)%r.length];
  const l=Math.hypot(a-x,b-z),m=Math.hypot(c-x,e-z),t=Math.min(d,.47*l,.47*m);
  if(t<.18){out.push([x,z]);continue}
  for(let j=0;j<=n;j++){
   let u=(1-j/n)**2*t/l,v=(j/n)**2*t/m;
   out.push([x+(a-x)*u+(c-x)*v,z+(b-z)*u+(e-z)*v])
  }
 }
 return out;
}
export function* edge(r){
 for(let i=0;i<r.length;i++){
  let p=r[i],q=r[(i+1)%r.length],dx=q[0]-p[0],dz=q[1]-p[1],len=Math.hypot(dx,dz);
  if(len>.001)yield {...frame((p[0]+q[0])*.5,(p[1]+q[1])*.5,Math.atan2(-dz,dx)),len,i};
 }
}
export function nearest(r,p,min=0){
 let best=Infinity,e;
 for(let a of edge(r)){
  if(a.len<min)continue;
  let u=Math.max(-a.len/2+min/2,Math.min(a.len/2-min/2,(p[0]-a.x)*Math.cos(a.a)-(p[1]-a.z)*Math.sin(a.a)));
  let [x,z]=a.p(u,0),d=Math.hypot(x-p[0],z-p[1]);if(d<best){best=d;e={...frame(x,z,a.a),u,i:a.i,len:a.len}}
 }return e
}
function westUpper(){
 // Registered from the two symmetrical half plans; x = 612 and z = 227 mark the court axes.
 let r=[[-100,-46],[-79,-22.5,6],[-51,-22.5],[-51,-50.6],[-20.6,-50.6],[-20.6,-30.7],[20.6,-30.7],[20.6,-50.6],[51,-50.6],[51,-22.5],[79,-22.5,6],[101,-46],[123,-25],[99,-1,5],[130,31],[109,53],[79,22.5,6],[51,22.5],[51,50.6],[20.6,50.6],[20.6,30.7],[-20.6,30.7],[-20.6,50.6],[-51,50.6],[-51,22.5],[-79,22.5,6],[-109,53],[-130,31],[-99,-1,5],[-123,-25]];
 return round(r,2.95)
}
function eastUpper(){
 const r=[[430,74],[550,197,14],[704,261,23],[753,221],[828,296],[789,335,23],[831,386],[757,462],[636,333,17],[477,269,17],[436,313],[358,238],[397,193,25],[355,149]];
 return round(r.map(([x,z,c])=>[(x-594)*.289,(z-267)*.289,(c||11)*.289]),3,5)
}
export function buildPlan(features,west){
 const [,lo]=features, origin=west?[401,127]:[631,26],world=(u,v)=>shift(...origin,yaw,u,v),
 local=(x,z)=>shift(0,0,-yaw,x-origin[0],z-origin[1]);
 let r=lo.footprint.map(p=>local(...p));
 if(area(r)<0)r.reverse();
 // Preserve the two skewed faces that carry the inter-building link.
 if(west)r=[[-102,-48],[-81,-48],[-76,-43],[-57,-43],[-57,-54],[56,-54],[56,-42],[76,-41],[82,-48],[99,-48],[120,-27.5],[96,-1],[128.3,32],[104.5,55],[99,55],[90,46.5],[57,46.5],[57,54.8],[-57,54.8],[-57,46],[-92,46],[-102,54.5],[-107.5,54.5],[-130,30.6],[-98.5,-3.6],[-122.7,-28]];
 else r=[[-44,-55],[-39.5,-53],[41.3,-17.8,4.4],[65,6.45],[58.1,20,6],[68,33.7],[49.9,56.1],[43.8,53.2],[-40.1,19.2],[-68,-6.7],[-56.3,-21.3,4.5],[-69,-34.3]];
 const bottom=round(r,2.7),upper=west?westUpper():eastUpper();
 const court=west?round(rect(0,0,0,58,22),4,6):round(rect(0,0,-.391,18,7),1.55);
 const stairs=west?[frame(-35.75,-39),frame(35.75,39,PI)]:[frame(-48,-35,PI/4),frame(48,35,-PI*3/4)];
 const lift=west?frame(-35.8,-11):frame(16,6.7,-.39);
 const landing=nearest(bottom,west?[111,15]:[-61,-15],7);
 const gates=west?[[0,-54],[-99,1],[0,54.8],[106,9]]:[[54,-6],[-56,-15],[0,35],[1,-35]];
 const entrances=gates.map(p=>nearest(bottom,p,6.8));
 let floor=[0,5,9.5,14.24,18.89,23.54];
 const ground=lo.ground+.085;
 return {west,name:west?'西楼':'东楼',origin,world,local,ground,upper,bottom,court,stairs,lift,entrances,landing,floor};
}
