import {compactSources} from '../center/highlight.js';
import * as T from 'three';
import {PI,TAU,p3,distance,mix,at,seedRand,clamp} from '../center/kit.js';
import {texture} from './frame.js';

// Tops follow the skewed OSM roof. The lower corners follow the silhouette
// in the built photographs. This keeps the strong west overhang above the
// terrace and the steel roof pitched towards the hill.
export const roofY=x=>17.648+(x+43.04)*.1046;
const corners=[[-42.98,-19.32],[33.87,-32.37],[29.32,27.81],[-43.19,36.14]];
const rim=[[-38.27,9.987,-23.316],[31.69,18.174,-28.186],[28.334,19.301,28.127],[-38.456,11.353,35.791]];
const knee=[[-28.34,12.517,-24.931],[28.815,16.925,-25.668],[28.677,16.815,25.824],[-28.495,12.576,25.723]];
const dark=0x323b40,deep=0x263136,lintel=0x2c3337;
function diamond(c,w,h) {
 const rnd=seedRand(4411);
 c.fillStyle='#e7e8ea';c.fillRect(0,0,w,h);
 c.lineJoin='round';c.lineWidth=1.326;c.strokeStyle='rgba(47,53,61,.72)';
 const nx=4,ny=8;
 for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
  const x=w*(j-(i%2)*.5)/nx,y=h*i/ny;
  c.beginPath();c.moveTo(x-w/(nx*2),y);c.lineTo(x,y-h/ny);c.lineTo(x+w/(nx*2),y);c.lineTo(x,y+h/ny);c.closePath();
  c.fillStyle='rgba(98,102,109,'+rnd()*.091+')';c.fill();c.stroke();
 }
}
function clip(pts,i,z,positive){
 const result=[];
 for(let a=pts.at(-1),j=0;j<pts.length;a=pts[j++]){
  const b=pts[j],hit=(a[i]-z)*positive>=0,inside=(b[i]-z)*positive>=0;
  if(hit!==inside){const t=(z-a[i])/(b[i]-a[i]);result.push([mix(a[0],b[0],t),mix(a[1],b[1],t)]);}
  if(inside)result.push(b);
 }
 return result;
}
function panel(f,index,next,face=false){
 const {k}=f;
 const A=rim[index],B=rim[next],C=corners[next],D=corners[index];
 // Parameterize a ruled wall so each panel, the recessed diamonds and
 // raised lettering all sit in the same inclined plane.
 const coordinate=(u,v)=>{
  const x=mix(mix(A[0],B[0],u),mix(D[0],C[0],u),v),z=mix(mix(A[2],B[2],u),mix(D[1],C[1],u),v);
  return f.pt(x,mix(mix(A[1],B[1],u),roofY(mix(D[0],C[0],u)),v),z);
 };
 const X=[coordinate(0,0),coordinate(1,0),coordinate(1,1),coordinate(0,1)];
 const vector=(a,b)=>new T.Vector3(...b).sub(new T.Vector3(...a));
 const normal=vector(X[0],X[1]).cross(vector(X[0],X[3])).normalize();
 const pt=(u,v,h=0)=>new T.Vector3(...coordinate(u,v)).addScaledVector(normal,h).toArray();
 const n=face?16:Math.round(vector(X[0],X[1]).length()/3.16),m=face?16:14;
 // Rectified university gallery, November 2025. Row number down from the
 // top, first centre index and aperture sizes in the staggered joint grid.
 const apertures=[
  [4,4,'2'],[5,3,'3224'],[6,3,'3423333'],[7,2,'2524534342'],
  [8,3,'33444355342'],[9,3,'25434243322'],[10,4,'2434344334'],
  [11,4,'3342223'],[12,5,'2111']
 ];
 const byRow=new Map(apertures.map(([y,x,s])=>[y,[x,s]]));
 // A dark backing closes the narrow joints. Subdivision matches the panel
 // faces even where the four corners are not exactly coplanar.
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
  const u=j/n,v=i/m,U=(j+1)/n,V=(i+1)/m;
  const quad=[pt(u,v,-.076),pt(U,v,-.076),pt(U,V,-.076),pt(u,V,-.076)];
  k.face(quad,0x424b50,'alum',null,true);
  k.hit.collision(quad,[0,1,2,0,2,3]);
 }
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
  const v=i/m,u=(j-.5*(face?(1-i%2):i%2))/n;
  const dx=.489/n,dy=.982/m;
  const map=(r,h=0)=>[[u-dx*r,v],[u,v-dy*r],[u+dx*r,v],[u,v+dy*r]].map(([s,t])=>pt(s,t,h));
  let uv=[[u-dx,v],[u,v-dy],[u+dx,v],[u,v+dy]];
  uv=clip(clip(clip(clip(uv,0,0,1),0,1,-1),1,0,1),1,1,-1);
  if(uv.length<3)continue;
  // A small number of bays are ventilated instead of glazed.
  const line=byRow.get(m-i);
  const size=face&&line?Number(line[1][j-line[0]])||0:0;
  const radius=[0,.249,.327,.461,.542,.722][size];
  const shade=k.blend(face?0xa4b1bc:0xb2bac1,.031);
  if(size){
   const outer=map(1),mid=map(radius),inner=map(radius*.936,-.058);
   for(let q=0;q<4;q++){
    const w=(q+1)%4;
    k.face([outer[q],outer[w],mid[w],mid[q]],shade,'cladding');
    k.face([mid[q],mid[w],inner[w],inner[q]],q===2?0xa2a3a0:0x68696b,'cladding');
   }
   k.face(inner,0x344955,'mirror');
   if((m-i===6&&[3,6,7].includes(j))||(m-i===8&&[10,11].includes(j))){
    const [x0,x1,x2,x3]=inner;
    for(let q=-4;q<=4;q++){
     const t=Math.abs(q)*.194,apex=q>0?x3:x1;
     k.rod(x0.map((v,i)=>mix(v,apex[i],t)),x2.map((v,i)=>mix(v,apex[i],t)),.012,0x778590,'alum');
    }
   }
  }else{
   k.face(uv.map(([u,v])=>pt(u,v,.001)),shade,'cladding');
  }
 }
 if(face){
  const map=texture(1536,512,(c,w,h)=>{
   c.fillStyle='#fffdf6';c.textAlign='center';c.textBaseline='middle';
   c.font='600 236px "Noto Sans CJK SC","PingFang SC",sans-serif';
   for(let i=0;i<5;i++)c.fillText('润杨体育馆'[i],w*(i+.5)/5,161);
   c.font='600 109px Arial, sans-serif';
   const text='RUNYANG GYMNASIUM';
   for(let i=0;i<text.length;i++)c.fillText(text[i],w*(i+.5)/text.length,405);
  });
  k.mm.title=new T.MeshBasicMaterial({map,alphaTest:.31,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
  const uv=[[.828,.522],[.967,.522],[.967,.803],[.828,.803]];
  const titleUV=[[0,0],[1,0],[1,1],[0,1]];
  k.mm.titleShade=k.mm.title.clone();
  k.face(uv.map(([s,t])=>pt(s+.0009,t-.008,.016)),0x4a5056,'titleShade',titleUV);
  k.face(uv.map(([s,t])=>pt(s,t,.059)),0xecebe6,'title',titleUV);
 }
}
function overhang(f,i,j){
 const {k}=f;
 const q=[rim[i],knee[i],knee[j],rim[j]].map(([x,y,z])=>f.pt(x,y,z));
 const a=distance([rim[i][0],rim[i][2]],[rim[j][0],rim[j][2]])*.078;
 k.face(q,0xc7cbcb,'lozenge',[[0,0],[0,.82],[a,.82],[a,0]],true);
 k.hit.collision(q,[0,1,2,0,2,3]);
}
function underWest(f){
 const {k}=f,lower=rim[0],upper=rim[3],low=knee[0],up=knee[3];
 // Taper the outer soffit to both surveyed western arrises. The cut-out
 // for the 4F stair remains at the existing inboard level.
 const p=(x,z)=>{
  const a=clamp((z-lower[2])/(upper[2]-lower[2]),0,1);
  const b=clamp((z-low[2])/(up[2]-low[2]),0,1);
  const t=clamp((x-mix(lower[0],upper[0],a))/(mix(low[0],up[0],b)-mix(lower[0],upper[0],a)),0,1);
  return f.pt(x,mix(mix(lower[1],upper[1],a),mix(low[1],up[1],b),t),z);
 };
 function section(pts){
  const ps=pts.map(([x,z])=>p(x,z));
  k.face(ps,0xb5b3b1,'lozenge',pts.map(([x,z])=>[x*.113,z*.079]),true);
  k.hit.collision(ps,[0,1,2,0,2,3]);
 }
 // The diagonal access stair cuts a rectangular opening into the soffit.
 const x=-31.182,w=1.468;
 const edge=z=>mix(lower[0],upper[0],(z-lower[2])/(upper[2]-lower[2]));
 const inner=z=>mix(low[0],up[0],(z-low[2])/(up[2]-low[2]));
 section([[lower[0],lower[2]],[low[0],low[2]],[inner(-.182),-.182],[edge(-.182),-.182]]);
 section([[edge(-.182),-.182],[x-w,-.182],[x-w,12.35],[edge(12.35),12.35]]);
 section([[x+w,-.182],[inner(-.182),-.182],[inner(12.35),12.35],[x+w,12.35]]);
 section([[edge(12.35),12.35],[inner(12.35),12.35],[up[0],up[2]],[upper[0],upper[2]]]);
 for(const s of [-1,1]){
  const a=x+s*w,y=p(a,1)[1];
  f.wall(a,-.187,a,12.346,y,12.732,.126,0x7a7c7d,'alum',true,false);
 }
}
function deck(f){
 const {k}=f;
 const skylights=[];
 for(let i=-4;i<=4;i++)for(let j=-1;j<=1;j++){
  const x=-2.077+j*4.075+(i%2===0?.964:0),z=i*4.39;
  const ring=[[x-1.66,z],[x,z-1.434],[x+1.66,z],[x,z+1.434]];
  skylights.push(f.q(ring));
  const tip=f.pt(x+.193,roofY(x)+1.091,z-.21);
  for(let c=0;c<4;c++){
   const a=ring[c],b=ring[(c+1)%4],p=f.pt(a[0],roofY(a[0]),a[1]),q=f.pt(b[0],roofY(b[0]),b[1]);
   k.face([p,q,tip],c===0||c===1?0xb1c2ca:0xf4f5ee,c===0||c===1?'glass':'skylight');
   k.rod(p,q,.047,0x93999b,'alum');k.rod(p,tip,.036,0x8b9494,'alum');
   const u=p.slice();u[1]-=.308;const v=q.slice();v[1]-=.308;
   k.rod(u,v,.046,0x374346,'alum');
   k.hit.collision([p,q,tip],[0,1,2]);
  }
 }
 k.slab(f.q(corners),(x,z)=>roofY(f.uv([x,z])[0]),.248,0xc6c9cc,'lozenge',skylights,{edge:0x818989,under:0x323c42,uv:.084});
}
function truss(f){
 const {k}=f;
 const top=x=>roofY(x)-.45,bot=x=>roofY(x)-2.24-.009*(x+13);
 const xs=[-35.1,-27.949,-20.783,-14.083,-7.69,-1.147,5.388,12.281,19.23,26.132];
 for(let q=0;q<xs.length;q++){
  const x=xs[q],h=bot(x),t=top(x);
  for(const zz of [-1,1]){
   f.beam(x+zz*.358,t,-23.1,x+zz*.358,t,23.1,.099,dark);
   f.beam(x+zz*.334,h,-23.1,x+zz*.334,h,23.1,.115,lintel);
   for(let i=-10;i<10;i++){
    f.beam(x+zz*.358,t,i*2.302,x+zz*.334,h,(i+.5)*2.302,.053,dark);
    f.beam(x+zz*.358,t,(i+1)*2.302,x+zz*.334,h,(i+.5)*2.302,.054,dark);
   }
  }
  for(let i=-10;i<=10;i++){
   f.beam(x-.36,t,i*2.302,x+.36,t,i*2.302,.059,dark);
   f.beam(x-.34,h,i*2.302,x+.34,h,i*2.302,.056,dark);
  }
  f.ctr(x,h-.175,0,.879,.093,45.891,deep,'alum');
  for(const d of [-1,1]){
   f.beam(x+d*.414,h+.754,-21.82,x+d*.414,h+.754,21.82,.022,0x576066);
   for(let j=-7;j<=7;j++)f.beam(x+d*.414,h,j*3.068,x+d*.414,h+.754,j*3.068,.024,0x576066);
  }
 }
 for(let m=-11;m<=11;m++){
  const z=m*2.062;
  f.beam(-35.61,top(-35.61),z,27.64,top(27.64),z,.063,dark);
  if(m%3===0)f.beam(-34.98,bot(-34.98),z,27.5,bot(27.5),z,.119,lintel);
 }
 for(let i=2;i<xs.length-1;i++)for(let j=-4;j<4;j++){
  const x=xs[i],X=xs[i+1],z=j*5.473,Z=z+5.473;
  f.beam(x,bot(x),z,X,bot(X),Z,.031,0x2e353a);
  if((j+i)%2===0)f.beam(x,bot(x),Z,X,bot(X),z,.032,0x2a3235);
 }
 const emitters=[];
 // Recessed sports floodlights, pendant supports and daylight up-lights.
 for(let m=2;m<=9;m++)for(let j=-3;j<=3;j++){
  const x=xs[m],v=j*6.29,h=bot(x)-.785;
  for(const d of [-1,1]){
   f.beam(x+d*.238,h+.13,v,x+d*.238,h+.596,v,.037,0x687277);
   f.ctr(x+d*.207,h-.023,v,.386,.172,.533,0x252b2f,'alum');
   f.ctr(x+d*.207,h-.117,v,.308,.043,.381,0xe8f2ff,'lamp');
   for(const l of [-1,1])f.ctr(x+d*.207+l*.16,h-.139,v,.017,.027,.417,0x626565,'alum');
  }
  emitters.push(f.pt(x,h-.229,v));
  if(j%2===0&&m%2===1)k.light(f.p(x,v),h-.285,77,24.9,0xf0f7ff);
 }
 k.arenaBanks=emitters;
 compactSources(k,emitters,{radius:.0527,falloff:32,limit:75,power:1.13,tint:0xd3e3ff,star:.524});
}
export function roof(f){
 const {k}=f;
 k.mm.lozenge=new T.MeshStandardMaterial({map:texture(1024,1024,diamond,true,10),roughness:.423,metalness:.349,side:T.DoubleSide});
 k.mm.cladding=new T.MeshStandardMaterial({roughness:.383,metalness:.283,side:T.DoubleSide});
 k.mm.skylight=new T.MeshStandardMaterial({roughness:.32,metalness:.148,side:T.DoubleSide});
 k.zone='shell';
 deck(f);
 for(const [i,j]of [[0,3],[3,2],[2,1],[1,0]]){
  panel(f,i,j,i===0);
  if(i===0)underWest(f);else overhang(f,i,j);
 }
 k.zone='trusses';truss(f);
}
