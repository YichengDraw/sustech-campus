// 2022/04 walk 595 and 596. In this reach the planting strip is between
// the single yellow line and the tactile path. Keep the actual slope, including
// the small rise from the curb to the open square on the lake side.
import {T,D,H,rng,TAU} from './base.js';

const length=Math.hypot(26.461,33.181),tx=26.461/length,tz=33.181/length;
const put=(s,u)=>[-31.159+s*tx+u*tz,-419.466+s*tz-u*tx];
const local=(x,z)=>[(x+31.159)*tx+(z+419.466)*tz,(x+31.159)*tz-(z+419.466)*tx];
export function lanePatch(x,z){
 if(x< -30||x>3||z< -425||z> -386)return false;
 const [s,u]=local(x,z);
 return s>.34&&s<37.33&&u>3.957&&u<7.292
}
// Keep blades off the paved embankment around the 2021 anniversary sign.
const square=[[-25.944,-424.719],[-10.746,-405.659],[-2.636,-412.126],
 [-18.49,-423.86],[-22.376,-427.564]];
// A concave corner at (-18.49,-423.86) follows the bank, so use crossings
// and a 14 cm grass-free border along each segment.
export function lakeApron(x,z){
 if(x< -26.09||x> -2.47||z< -427.71||z> -405.5)return false;
 let inside=false;
 for(let i=0;i<square.length;i++){
   const a=square[i],b=square[(i+1)%square.length];
   const X=x-a[0],Z=z-a[1],u=b[0]-a[0],v=b[1]-a[1];
   const t=Math.max(0,Math.min(1,(X*u+Z*v)/(u*u+v*v)));
   if((X-u*t)**2+(Z-v*t)**2<.0196)return true;
   if((a[1]>z)!==(b[1]>z)&&X<u*Z/v)inside=!inside
 }
 return inside
}
export function lakeGarden(g,b){
 const material=D.land?.terrain.material.find(m=>m.name==='地表 / grass');if(!material)return;
 const pos=[],tones=[],uv=[],idx=[],r=rng(5950412),count=112;
 const offs=[3.888,4.333,4.886,5.327,5.421,5.916,6.43,6.92,7.358],n=offs.length;
 for(let j=0;j<=count;j++){
   const s=.238+j*37.122/count;
   for(let i=0;i<n;i++){
     const [x,z]=put(s,offs[i]),y=H(x,z);
     const c=.984+.133*r()-.072*Math.cos(.73*s);
     pos.push(x,y+.013,z);uv.push(x,-z);tones.push(c,c,c);
     if(i&&j){const a=j*n+i;idx.push(a-n-1,a-1,a,a-n-1,a,a-n)}
   }
 }
 const graph=new T.BufferGeometry();
 for(let [key,values,stride] of [['position',pos,3],['uv',uv,2],['color',tones,3]])
  graph.setAttribute(key,new T.Float32BufferAttribute(values,stride));
 graph.setIndex(idx);graph.computeVertexNormals();
 const soil=new T.Mesh(graph,material);soil.name='立心路 · 心湖树带';soil.receiveShadow=true;g.add(soil);
 // Flush stone units follow the existing vehicle kerb and the pedestrian edge.
 const angle=-Math.atan2(tz,tx);
 for(const u of [3.887,7.327])for(let j=0;j<54;j++){
   const s=.227+(j+.5)*.688,[x,z]=put(s,u),y=H(x,z),c=Math.floor(r()*4);
   b.box('white',x,y+.011,z,.685,.058,.087,angle,[0x928b7f,0x9b948b,0xa39d8f,0x9c978d][c])
 }
}
export function guyWires(b,x,z,h){
 const y=H(x,z),contact=y+Math.min(h*.371,2.313);
 // Three restrained rods meet just beneath a bound stem collar.
 for(let j=0;j<3;j++){
   const a=j*TAU/3+(x< -20?.05:.74),u=Math.cos(a),v=Math.sin(a);
   const reach=x< -25?1.095:1.85,side=v<0?.893:1.062;
   const [sx,sz]=[x+tx*u*reach+tz*v*side,z+tz*u*reach-tx*v*side];
   const fx=x+(tx*u+tz*v)*.092,fz=z+(tz*u-tx*v)*.092;
   const start=[sx,H(sx,sz)-.041,sz],end=[fx,contact,fz];
   b.rod('tint',start,end,.0231,0x65756b,8,.89);
   b.rod('white',start,start.map((w,i)=>w*.879+end[i]*.121),.0247,0x776348,6);
   b.rod('tint',end,[fx+(x-fx)*.613,contact+.193,fz+(z-fz)*.613],.0267,0x393835,7)
 }
 b.disk('tint',x,contact-.016,z,.127,.164,0,0x554c42,14);
 for(const dh of [-.077,-.012,.047])b.disk('tint',x,contact+dh,z,.134,.020,0,0x312c25,14)
}
