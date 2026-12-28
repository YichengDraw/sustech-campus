import {D,T,PI,rng,clamp} from './base.js';
import {Soup} from './geom.js';

// The central landing is laid in running bond. The side walks have the
// same small granite pavers set in herringbone. A recessed bed and a 2 mm
// chamfer carry the joints into the normal field as well as the albedo.
function settMaterial(running){
 const N=768,G=32,Q=N/G,r=rng(running?15923:9375),col=new Uint8Array(N*N*4),bump=new Uint8Array(N*N*4);
 const levels=new Float32Array(N*N),stone=[];
 for(let i=0;i<G*G;i++){
  let old=r(),red=old<(running?.087:.023),l=(running?81:67)+(r()+r()-1)*14;
  stone.push([l+(red?10:0),l-(red?10:-1),l-(red?11:-5),r()-.5])
 }
 let i=0;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++,i++){
  const Y=y+.5,j=y>>5,X=x+.5+(running?(j%2)*Q:0),k=Math.floor(X/Q),cell=(k+j)%4;
  const h=running||(cell<=1),u=X%Q+(h?(running?k%2:cell)*Q:0),v=Y%Q+(h?0:(cell-2)*Q);
  const id=((j-(v>=Q?1:0)+G)%G)*G+((k-(u>=Q?1:0)+G)%G);
  const [R,G0,B,d]=stone[id],q=r(),grain=(q+r()+r()-1.5)*20;
  const fade=clamp(Math.min(u,(h?2:1)*Q-u,v,(h?1:2)*Q-v)+q*.57-.403,0,3);
  const t=clamp((fade-.21)*.98,0,1);
  const w=clamp(fade*.56,0,1);
  const edge=.5+.46*t+.085*(1-Math.abs(w-.58));
  const aged=3.2*Math.cos(6*PI*(x-y)/N)+1.56*Math.sin(18*PI*x/N)+.96*Math.cos(32*PI*y/N);
  const s=grain+aged+(r()>.995?33:0)-(r()>.996?29:0);
  col[4*i]=clamp(R*edge+s,0,248);
  col[4*i+1]=clamp(G0*edge+s,0,248);
  col[4*i+2]=clamp(B*edge+s,0,248);
  col[4*i+3]=255;
  levels[i]=.748*w+.242*t+d*.449+grain*.012;
 }
 const sample=(x,y)=>levels[((y+N)%N)*N+(x+N)%N];
 for(let j=0;j<N;j++)for(let k=0;k<N;k++){
  const a=4*(j*N+k),u=(sample(k-1,j)-sample(k+1,j))*.61,v=(sample(k,j-1)-sample(k,j+1))*.61,f=126/Math.hypot(u,v,1);
  bump[a]=128+u*f;bump[a+1]=128+v*f;bump[a+2]=128+f;bump[a+3]=255;
 }
 const tex=(data,rgb)=>{
  const m=new T.DataTexture(data,N,N);
  if(rgb)m.colorSpace=T.SRGBColorSpace;
  m.generateMipmaps=true;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.anisotropy=8;m.wrapS=m.wrapT=T.RepeatWrapping;m.needsUpdate=true;
  return m
 };
 return new T.MeshStandardMaterial({name:running?'九华苑 · 旧灰红砖':'九华苑 · 人字铺步道',map:tex(col,true),normalMap:tex(bump,false),normalScale:new T.Vector2(.83,.83),roughness:.81,vertexColors:true})
}

// Clip the detailed surface against the existing topographic triangles.
// Heights and road traffic remain those of the shared terrain.
export function courtStones({b,detail,R,pt,a}){
 const o=R(0,0),cs=Math.cos(a),sn=Math.sin(a),P=D.land.verts,I=D.land.indices;
 const list=new Set();
 for(let u=-6;u<=6.1;u+=6)for(let v=-3;v<36;v+=5)for(let n of D.surface(...R(u,v),3)||[])if(n<I.length)list.add(n);
 const triangles=[];
 for(let n of list){
  let vs=[];
  for(let k=n;k<n+3;k++){
   let i=I[k]*3,x=P[i]-o[0],z=P[i+2]-o[1];
   vs.push([cs*x-sn*z,sn*x+cs*z,P[i+1]])
  }
  if(!(vs.every(p=>p[0]>6.25)||vs.every(p=>p[0]<-6.25)||vs.every(p=>p[1]<-3.8)||vs.every(p=>p[1]>34)))triangles.push(vs)
 }
 function edge(V,f){
  const W=[];let p=V.at(-1);if(!p)return W;
  let h=f(p);
  for(let q of V){
   let k=f(q);
   if((h<0)!==(k<0))W.push(p.map((u,j)=>u+(q[j]-u)*h/(h-k)));
   if(k>=0)W.push(q);
   h=k;p=q
  }
  return W
 }
 const mid=new Soup(),walk=new Soup(),paint=new Soup(),slope=new Soup();
 function pave(soup,l,r,t,T0,y,tint=0xffffff,w=3.264,turn=false){
  for(let q of triangles){
   q=edge(q,p=>p[0]-l);q=edge(q,p=>r-p[0]);q=edge(q,p=>p[1]-(typeof t==='function'?t(p[0]):t));q=edge(q,p=>(typeof T0==='function'?T0(p[0]):T0)-p[1]);
   let p=q[0];if(!p)continue;
   for(let i=2;i<q.length;i++){
    const z=[p,q[i-1],q[i]];
    const area=(p[0]-z[1][0])*(p[1]-z[2][1])-(p[1]-z[1][1])*(p[0]-z[2][0]);
    if(Math.abs(area)<1e-8)continue;
    if(area>0)z.reverse();
    const count=soup.c.length;
    soup.tri(...z.map(([u,v,h])=>pt(u,v,h+y)),tint,z.flatMap(([u,v])=>turn?[v/w,u/w]:[u/w,-v/w]));
    if(soup===mid||soup===walk)for(let j=0;j<3;j++){
     let [u,v,h]=z[j],d=Math.abs(u),S=Math.max(.57,.932+.143*Math.sin(u*1.25+v*.337)*Math.cos(v*1.92)-.234*Math.exp(-Math.abs(d-(soup===mid?2.84:3.72))*1.5)-.313*Math.exp(-Math.abs(d-5.843)*2.83));
     for(let k=0;k<3;k++)soup.c[count+3*j+k]*=S
    }
   }
  }
 }
 // Kerb line follows the slight northeast bend of the road.
 let toe=u=>3.79-.018*u;
 pave(mid,-3.626,3.103,toe,10.188,.009);
 for(let s of [-1,1]){
  let u=s<0?-3.626:3.103;
  pave(walk,Math.min(u,s*5.984),Math.max(u,s*5.984),toe,10.188,.009);
  pave(walk,s<0?-5.984:3.035,s<0?-3.035:5.984,10.188,23.824,.009);
  pave(walk,s<0?-5.984:3.035,s<0?-3.035:5.984,23.824,24.845,.009)
 }
 pave(walk,-6.561,-5.984,5.443,u=>5.693+Math.max(0,(u+6.561)*7.987),.012);
 // A shallow corner of redder pavers skirts the rounded kerb.
 const roll=(l,r,v,V)=>{
  const arc=u=>v+(V-v)*(u-l)/(r-l);
  pave(walk,l,r,arc,toe,.013,0xffb9b4);
  pave(paint,l,r,u=>arc(u)-.095,arc,.019,0x888987)
 };
 for(let j=0;j<10;j++){
  let l=j?(-4.053+j*.0487):-5.984,r=-4.053+(j+1)*.0487;
  const y=u=>3.471+.357*Math.pow(clamp((u+4.0043)/.4383,0,1),2.43);
  roll(l,r,y(l),y(r))
 }
 pave(slope,-2.728,2.728,10.188,32.995,.006,0xc5c9cf,3.81);
 detail.group.add(mid.toMesh(settMaterial(true),false),walk.toMesh(settMaterial(false),false));
 const concrete=new T.MeshStandardMaterial({name:'九华苑 · 车道压纹水泥',color:new T.Color(1.296,1.857,2.295),map:D.tex.concrete,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.47,.47),vertexColors:true,roughness:.867});
 detail.group.add(slope.toMesh(concrete,false));
 // The 2022 panorama shows the bars following the descent, between
 // the road and a pale transverse coping strip on the entrance side.
 for(let j=0;j<9;j++){
  let u=-3.153+j*.814;
  pave(paint,u-.196,u+.196,-.034,3.531,.022,0xbabec5)
 }
 pave(paint,-3.56,-3.426,-.032,3.523,.023,0xd1a457);
 pave(paint,-3.968,3.809,u=>toe(u)-.048,u=>toe(u)+.187,.02,0x909598);
 pave(paint,-.045,.045,10.705,23.474,.024,0xe1e1d9);
 b.group.add(paint.toMesh('white',false))
}

