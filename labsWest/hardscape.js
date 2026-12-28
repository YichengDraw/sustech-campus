import {parking} from './parking.js';
import {underCanopy} from './grounds.js';
import {D as town} from '../src/base.js';
import {A,B,C,D} from './frame.js';
const mix=(a,b,t)=>a+(b-a)*t,lerp=(p,q,t)=>p.map((v,i)=>mix(v,q[i],t));
function brickwork(K){
 let T=K.T,cv=document.createElement('canvas');cv.width=cv.height=768;
 const c=cv.getContext('2d');
 c.fillStyle='#615d55';c.fillRect(0,0,768,768);
 for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
   let x=(i+j%2*.5)*48,z=j*24;
   const clay=j%16<4,p=K.rnd(),v=(K.rnd()-.5)*19+(K.rnd()-.5)*17-(p<.04?13:0);
   let col=clay?[144,91,86]:p<.62?[123,121,116]:[110,107,104];
   c.fillStyle='rgb('+col.map(q=>Math.floor(q+v)).join(',')+')';c.fillRect(x+.73,z+.79,46.5,22.5);
   c.fillStyle='#ffffff25';c.fillRect(x+1,z+1,45,.85);c.fillRect(x+1,z+1,.9,21);
   c.fillStyle='#2d1d1824';c.fillRect(x+1,z+22,46,.84);c.fillRect(x+46,z+1,.92,21)
 }
 let pix=c.getImageData(0,0,768,768);
 for(let i=0;i<pix.data.length;i+=4){let v=(K.rnd()+K.rnd()-1)*27;for(let j=0;j<3;j++)pix.data[i+j]+=v}
 c.putImageData(pix,0,0);
 const tex=new T.CanvasTexture(cv);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 // Grout and slightly rounded fired edges in a separate bump channel.
 const height=document.createElement('canvas');height.width=height.height=768;
 const brush=height.getContext('2d');brush.fillStyle='#393939';brush.fillRect(0,0,768,768);
 for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
   brush.fillStyle='#babab9';brush.fillRect((i+j%2*.5)*48+.73,j*24+.79,46.5,22.5);
   brush.fillStyle='#dededd';brush.fillRect((i+j%2*.5)*48+1.33,j*24+1.39,45.1,21.2)
 }
 const relief=new T.CanvasTexture(height);relief.wrapS=relief.wrapT=T.RepeatWrapping;relief.anisotropy=5;
 K.dynamic.push(tex,relief);
 K.mat.lane=new T.MeshStandardMaterial({name:'创新广场 · 烧结砖交错铺装',map:tex,bumpMap:relief,bumpScale:.0054,vertexColors:true,roughness:.768});
 // Gentle local staining and roughness changes interrupt the repeating brick bond.
 K.mat.lane.customProgramCacheKey=()=> 'west_pavers';
 K.mat.lane.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader
     .replace('#include <map_fragment>',`#include <map_fragment>
       vec2 m=vMapUv*3.357;
       float worn=.46+.2*cos(m.y*.89+.82*sin(m.x*.4))+.16*sin(m.x*1.66+m.y*.56)+.13*sin(m.x*3.56+.851*sin(m.y));
       float fine=texture2D(map,vMapUv.yx*1.167).g;
       float stain=clamp(worn+.85*fine-.122,0.,1.);
       diffuseColor.rgb*=mix(vec3(.57,.54,.53),vec3(1.095,1.129,1.08),stain);
       diffuseColor.rgb+=vec3(.008,.007,.006);
     `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
       roughnessFactor=clamp(roughnessFactor-.12+.17*stain,.16,.95);
     `)
 };
}
function porchWay(K,t,p){
 // Pedestrian paths beneath the two upper galleries, visible behind the column signs.
 const side=(b,z)=>[b.p(71.836,z),b.p(b.w-.031,z)];
 paving(K,t,[side(t,t.d+.007),side(p,-.007)],{material:'porchStone',color:0xb9b8b3,h:.053,tile:4.17,ds:.784})
}
function inlet(K,x,z,angle=0){
 const point=(a,b,offset=0)=>{
   let [X,Z]=A.p(x+a*Math.cos(angle)+b*Math.sin(angle),z-a*Math.sin(angle)+b*Math.cos(angle));
   return [X,K.Y(X,Z)+.116+offset,Z]
 };
 const pad=(a,b,c,d,color,y)=>K.face('groundLine',point(a,d,y),point(c,d,y),point(c,b,y),point(a,b,y),color);
 pad(-.368,-.224,.368,.224,0x5c4f44,.002);
 pad(-.34,-.195,.34,.195,0x271f1c,.005);
 for(let s of [-1,1]){
   const m=s*.16;
   pad(m-.158,-.186,m+.158,.183,0x6b574a,.008);
   for(let i=0;i<7;i++){
     let a=-.164+i*.048;
     pad(m-.131,a,m+.128,a+.025,0x281f1a,.012)
   }
 }
}
// A strip can widen or bend at an entrance. Project each corner into the building plane,
// so the red brick courses keep the same width through every turn and over the graded land.
function paving(K,t,rows,{material='lane',color=0xecece7,h=.103,tile=3.357,ds=1.16}={}){
 for(let j=1;j<rows.length;j++){
   let [a,b]=rows[j-1],[c,d]=rows[j];
   let width=Math.max(Math.hypot(b[0]-a[0],b[1]-a[1]),Math.hypot(d[0]-c[0],d[1]-c[1]));
   let len=Math.max(Math.hypot(c[0]-a[0],c[1]-a[1]),Math.hypot(d[0]-b[0],d[1]-b[1]));
   let n=Math.max(1,Math.ceil(width/ds)),m=Math.max(1,Math.ceil(len/ds));
   let prev;
   for(let i=0;i<=m;i++){
     let L=lerp(a,c,i/m),R=lerp(b,d,i/m),row=[];
     for(let k=0;k<=n;k++){
       let [x,z]=lerp(L,R,k/n);
       const taper=material==='lane'?.055*Math.max(0,1-Math.min(k,n-k)*width/n/.988):0;
       row.push([x,K.Y(x,z)+h-taper,z])
     }
     if(i)for(let k=0;k<n;k++){
       let p=prev[k],q=prev[k+1],r=row[k+1],s=row[k];
       let det=(q[0]-p[0])*(s[2]-p[2])-(s[0]-p[0])*(q[2]-p[2]);
       if(Math.abs(det)<1e-9)continue;
       let order=det<0?[p,q,r,s]:[p,s,r,q];
       let uv=order.flatMap(([x,y,z])=>{let [u,v]=t.q(x,z);return [u/tile,-v/tile]});
       const covered=material==='lane'&&underCanopy(K,(p[0]+r[0])*.5,(p[2]+r[2])*.5);
       K.face(covered?'laneCover':material,...order,color,uv)
     }
     prev=row
   }
 }
}
function rim(K,t,corners,w=.19,h=.069,tone=0xbdbbb1){
 for(let i=1;i<corners.length;i++){
   const a=t.p(...corners[i-1]),b=t.p(...corners[i]);
   let f=K.axis(...a,...b),n=Math.max(1,Math.round(f.L/.866));
   const points=(j)=>{
     let p=f.at(j*f.L/n,0,-w*.5),q=f.at(j*f.L/n,0,w*.5);
     for(let a of [p,q])a[1]=K.Y(a[0],a[2])+h;
     return [p,q]
   };
   let [p,q]=points(0);
   for(let j=1;j<=n;j++){
     let [r,s]=points(j);
     K.face('groundLine',q,s,r,p,K.tint(tone,.83+.19*K.rnd()));
     for(let [a,b] of [[q,s],[r,p]])K.face('matt',[a[0],a[1]-.098,a[2]],[b[0],b[1]-.098,b[2]],b,a,0x918f87);
     p=r;q=s
   }
 }
}
function grass(K,near,far){
 let trim=65.49,outer=73.504,r=3.172;
 const corners=[],rows=[];
 for(let s of [-1,1]){
  let z0=s>0?far-r:near+r;
  for(let j=0;j<=10;j++){
    let theta=Math.PI*.05*(s>0?j:j-10);
    let z=z0+r*Math.sin(theta),x=outer-r+r*Math.cos(theta);
    corners.push([x,z]);rows.push([A.p(trim,z),A.p(x,z)])
  }
 }
 paving(K,A,rows,{material:'yard',color:0x9bb471,h:.128,tile:3.28,ds:.799});
 rim(K,A,[[trim,near],...corners,[trim,far]],.246,.148,0xbebbb4)
}
function guide(K,t,path,w=.311){
 // A longitudinal run of tactile pavers, rendered as a continuous ridged strip.
 for(let i=1;i<path.length;i++){
   let f=K.axis(...t.p(...path[i-1]),...t.p(...path[i])),n=Math.max(1,Math.round(f.L/.33)),step=f.L/n;
   let v=(x,d,h)=>{let p=f.at(x,0,d);p[1]=K.Y(p[0],p[2])+h;return p};
   for(let j=0;j<n;j++){
     let l=j*step+.003,r=l+step-.006;
     const [x,,z]=f.at((l+r)*.5,0,0);
     const mat=underCanopy(K,x,z)?'underLine':'groundLine';
     const stripe=(l,r,a,b,c,h)=>K.face(mat,v(l,b,h),v(r,b,h),v(r,a,h),v(l,a,h),c);
     stripe(l,r,-.5*w,.5*w,K.tint(0xd8b76e,.875+.152*K.rnd()),.12);
     for(let k=-1;k<=1;k++){
        let d=k*w*.292;
        stripe(l+.012,r-.012,d-.014,d+.014,0xe3c583,.128)
     }
   }
 }
}
function drain(K,t,from,to){
 let f=K.axis(...t.p(...from),...t.p(...to));
 let n=Math.round(f.L/.653),l=f.L/n;
 for(let j=0;j<n;j++){
   let p=(j+.5)*l,[x,_,z]=f.at(p,0),h=K.Y(x,z)+.108;
   const mat=underCanopy(K,x,z)?'underLine':'groundLine';
   f.box(mat,p,h,0,l-.006,.021,.294,0xb6b2a7);
   for(let k=0;k<6;k++){
     let u=p+l*((k+.5)/6-.5);
     K.face(mat,f.at(u-.015,h+.011,.086),f.at(u+.015,h+.011,.086),f.at(u+.015,h+.011,-.086),f.at(u-.015,h+.011,-.086),0x44423f)
   }
 }
}
export function tileBand(K){
 brickwork(K);
 K.mat.yard=K.mat.soil.clone();K.mat.yard.name='一科门前小草坪';
 K.mat.yard.map=town.tex?.meadow||null;
 const pair=t=>(z,l,r)=>[t.p(l,z),t.p(r,z)],a=pair(A),b=pair(B),c=pair(C),d=pair(D);
 // Ground floor western wall of Lecture Hall 1 follows two different structural grids.
 const east=z=>z<27.21?81.235+(z-1.67)*.39155:z<50.86?91.23-(z-27.21)*.01987:90.76+(z-50.86)*.15764;
 const front=(z,l=65.524)=>a(z,l,east(z)-.192);
 let south=[A.p(61.094,79.261),A.p(95.039,78.934)],turn=[A.p(59.59,83.723),A.p(87.993,82.804)];
 paving(K,A,[a(-18.975,68.283,76.567),a(-3.56,68.287,76.59),a(-.291,65.624,79.654),front(1.67),front(5.186),front(27.21),front(50.86),front(62.866),front(66.518),a(66.712,58.362,east(66.712)-.192),a(69.559,58.32,east(69.559)-.192),a(69.781,63.54,east(69.781)-.192),south,turn],{ds:.845});
 paving(K,B,[turn,[B.p(76.377,-.121),B.p(99.879,-.135)]]);
 paving(K,B,[b(-.126,82.173,99.879),b(5.419,82.173,99.354),b(15.76,82.203,98.888),b(37.746,82.176,90.154),c(.171,82.255,91.381)]);
 paving(K,C,[c(.171,82.255,91.381),c(37.619,82.247,90.763),d(.01,82.292,90.677)]);
 paving(K,D,[d(.01,82.292,90.677),d(38.226,82.311,90.195),d(48.827,82.118,90.032)]);
 for(let [l,r] of [[5.744,35.319],[45.211,62.719]])grass(K,l,r);
 for(let [t,points] of [[B,[[99.273,3.904],[98.89,15.76],[90.154,37.746],[87.098,52.318]]],[C,[[91.381,.171],[90.763,37.619],[90.548,63.241]]],[D,[[90.677,.01],[90.195,38.226],[90.032,48.827]]]])rim(K,t,points,.223,.086,0xd8d4c8);
 porchWay(K,B,C);porchWay(K,C,D);
 K.zone('一科门前雨水篦子',...A.p(77,44),65,()=>{
    inlet(K,68.134,41.732,-.056);inlet(K,81.296,41.918,.053)
 });
 K.zone('二科架空层停车线',...B.p(85,12),91,()=>parking(K));
 K.zone('红砖导向线与排水沟',-326,115,122,()=>{
   guide(K,A,[[74.216,-17.114],[74.216,42.161],[74.216,82.318]]);
   // The crossing at 169 is a flush stretcher course.
   guide(K,A,[[59.953,80.096],[89.44,80.096]]);
   drain(K,A,[81.018,1.773],[90.851,27.173]);
   drain(K,A,[90.876,27.169],[90.39,50.816]);
   drain(K,A,[90.39,50.874],[94.742,78.757]);
   drain(K,B,[82.381,.43],[82.381,37.618])
 });
 for(let t of [C,D])K.zone(t.label+'门廊排水',...t.p(t.w,19),97,()=>drain(K,t,[t.w+.234,.143],[t.w+.234,t.d-.157]));
}
