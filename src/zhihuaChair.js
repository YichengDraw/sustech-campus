// 106 的浅灰教学椅。座面从翻边到中部是一整张弧面，背框、扶手
// 和脚轮沿各自的模具截面放样。1 号机位能看到正面，反打能看清张网压条。
import {T,D,PI,TAU,col,standard} from './base.js';
import {paintTexture} from './geom.js';

const templates=new Map();
const ring8=[[-.75,-1],[.75,-1],[1,-.56],[1,.56],[.75,1],[-.75,1],[-1,.56],[-1,-.56]];
const ring6=[[-1,-.36],[-.59,-1],[.59,-1],[1,-.36],[.83,1],[-.83,1]];
const samples=(n,f)=>Array.from({length:n},(_,i)=>f(i/n,i));
const mix=(a,b,t)=>a+(b-a)*t;
const sat=x=>Math.max(0,Math.min(1,x));
// Indexed strips keep the normal continuous around a fillet. The sharp breaks
// at mould joins get separate rings, never a hard face through the seat.
class Loft{
 constructor(){this.pos=[];this.index=[];this.uv=[];this.rgb=[]}
 skin(m,n,at,c,closed=true,end=false){
  const start=this.pos.length/3,K=closed?n:n+1;
  const paint=typeof c==='function'?c:()=>c;
  const idx=(i,j)=>start+j*K+i%K;
  for(let j=0;j<=m;j++)for(let i=0;i<K;i++){
   const s=i/n,t=j/m,p=at(s,t,i,j),C=paint(s,t,i,j);
   const base=col(C[0]??C),k=C[1]??1;
   this.pos.push(...p);
   this.rgb.push(k*base.r,k*base.g,k*base.b);
   this.uv.push(s,t);
  }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const a=idx(i,j),b=idx(i+1,j),d=idx(i,j+1),e=idx(i+1,j+1);
   this.index.push(a,b,e,a,e,d)
  }
  if(end)for(let j of [0,m])for(let i=2;i<n;i++){
   const a=idx(0,j),b=idx(i-1,j),d=idx(i,j);
   if(j)this.index.push(a,b,d);else this.index.push(a,d,b)
  }
 }
 lathe(x,y,z,profile,n,c){
  this.skin(profile.length-1,n,(s,t,i,j)=>{
   const [h,r]=profile[j];return [x+r*Math.cos(s*TAU),y+h,z+r*Math.sin(s*TAU)]
  },(s,t,i,j)=>profile[j][2]??c,true,true)
 }
 mesh(name){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
  g.setIndex(this.index);g.computeVertexNormals();g.computeBoundingSphere();g.name=name;
  return g;
 }
}
function upholstery(b){
 // Compressed foam, rolled front edge, seam tape under the stitching.
 const profile=[
 [.35,.383,.31],[.849,.379,.42],[.961,.387,.7],[.982,.391,.57],
 [.982,.395,.48],[.993,.397,.95],[1,.416,1],[.989,.433,1.08],
 [.947,.446,1.04],[.81,.453,1],[.49,.458,1],[.12,.457,1]
 ];
 const colour=0x756f78;
 b.skin(profile.length-1,24,(s,t,i,j)=>{
  const a=s*TAU,cs=Math.cos(a),sn=Math.sin(a),[p,y]=profile[j];
  const u=p*Math.sign(cs)*Math.pow(Math.abs(cs),.425),v=p*Math.sign(sn)*Math.pow(Math.abs(sn),.447);
  const depression=.014*u*u+.006*v*v-.006*v;
  return [.222*u*(1-.055*v),y+depression*(j<6?.43:1),.211*v-.017]
 },(s,t,i,j)=>[colour,profile[j][2]],true,true);
}
function base(b,teacher){
 const delta=teacher?.184:0;
 const steel=teacher?0xede8e6:0xaaa9ae;
 b.lathe(0,0,0,[[.069,.031,0x443e43],[.133,.031],[.135,.039],[.156,.037],[.165,.024,0x6a666e],
  [.273+delta,.024,0x79777d],[.274+delta,.039,0x49464c],[.377+delta,.041],[.397+delta,.095]],12,0x85818a);
 const radius=teacher?.308:.253;
 for(let i=0;i<5;i++){
  const a=TAU*(i+.29)/5,cs=Math.cos(a),sn=Math.sin(a);
  const at=(u,v,h)=>[u*cs-v*sn,h,u*sn+v*cs];
  const foot=[[.018,.137,.028,.018],[.074,.133,.022,.013],[radius*.78,.099,.016,.01],[radius,.09,.016,.012],[radius+.011,.088,.014,.008]];
  b.skin(foot.length-1,ring6.length,(s,t,k,j)=>{
   const [u,h,w,r]=foot[j],[v,y]=ring6[k];return at(u,v*w,h+r*y)
  },steel,true,true);
  const x=radius*cs,z=radius*sn;
  b.lathe(x,0,z,[[.047,.011],[.075,.011],[.0753,.015],[.09,.015]],7,0x5d595d);
  // Twin wheel, recessed hub, axle follows the offset of the wheel bracket.
  const tyre=[[-.024,.012,0x5b5353],[-.024,.027],[-.021,.032],[-.005,.032],[-.003,.021],[.003,.021],[.005,.032],[.021,.032],[.024,.026],[.024,.012,0x60595a]];
  const d=a+1.5+.43*Math.sin(a*7.33),u=Math.cos(d),v=Math.sin(d);
  b.skin(tyre.length-1,8,(s,t,k,j)=>{
   const [w,r]=tyre[j],f=r*Math.cos(s*TAU)+.009;
   return [x+u*w+v*f,.042+r*Math.sin(s*TAU),z+v*w-u*f]
  },(s,t,k,j)=>tyre[j][2]??0x39373c,true,true)
 }
 if(teacher){
  b.skin(24,7,(s,t)=>{
   const r=.257+.013*Math.sin(s*TAU);return [Math.sin(t*TAU)*r,.277+.012*Math.cos(s*TAU),Math.cos(t*TAU)*r]
  },0x4d4a50);
  for(let i=0;i<3;i++){
   const a=i*TAU/3;
   b.skin(1,6,(s,t)=>[t*.253*Math.sin(a)+.007*Math.cos(a)*Math.sin(s*TAU),.276+.009*Math.cos(s*TAU),t*.253*Math.cos(a)-.007*Math.sin(a)*Math.sin(s*TAU)],0x4d4950)
  }
 }
 return delta
}
function swivel(type){
 const b=new Loft(),net=new Loft();
 const low=type==='rear',teacher=type==='rostrum';
 upholstery(b);
 const frame=teacher?0xc4c1c8:0xaaa6a5;
 const top=low?.852:1.011,lumbar=.566;
 // A slightly concave back spans both side rails. Local chair forward is -Z.
 const P=(u,v,dr=0,depth=0,yr=0)=>{
  const cap=sat((v-.928)/.072)*sat((Math.abs(u)-.906)/.094);
  const hh=mix(lumbar,top,v)-.013*(1-u*u)*(.57+.43*v)-.008*cap;
  const width=.191+.022*v-.008*Math.sin(v*PI*1.26)-cap*.006;
  const z=.197+.071*v-.041*Math.sin(v*PI)-(.029+.012*v)*(u*u);
  return [u*(width+dr),hh+yr,z+depth]
 };
 net.skin(11,10,(s,t)=>P(2*s-1,t,.002,-.0005),(s,t)=>{
  // The frame shades the reverse face along both sides of the weave.
  const edge=Math.min(1,9*Math.min(s,1-s)+.5,.53+7*t,.74+9*(1-t));
  return [teacher?0x9f9eae:low?0xd1cbd7:0xa39daf,edge]
 },false);
 for(let side of [-1,1]){
  b.skin(12,ring8.length,(s,t,k,j)=>{
   const [x,z]=ring8[k];
   return P(side,t,.012+.014*x-.003*t,.004+(.012-.003*t)*z)
  },(s,t,k)=>[frame,[.78,.78,1.09,1,.984,.92,.64,.64][k]],true,true);
  // The outer side rail blends from the shoulder into a curved arm pad.
  // At its front end there is still clearance under the desk compartment.
  const rail=[
   [.176,.396,.093,.021,.017],[.193,.42,.158,.022,.017],
   [.202,.464,.178,.021,.018],[.205,.544,.177,.02,.017],
   [.21,.581,.158,.02,.014],[.222,.606,.139,.019,.012],
   [.241,.621,.118,.019,.011],[.246,.623,.085,.021,.010],
   [.246,.621,.055,.021,.01],[.246,.607,.017,.021,.01],
   [.246,.58,-.01,.021,.01],[.246,.575,-.048,.021,.01],
   [.246,.574,-.131,.022,.01],[.246,.573,-.159,.019,.009],
   [.246,.573,-.165,.013,.006]];
  b.skin(rail.length-1,ring8.length,(s,t,k,j)=>{
   const [X,Y,Z,w,h]=rail[j],[dx,ds]=ring8[k];
   const p=rail[Math.max(0,j-1)],q=rail[Math.min(rail.length-1,j+1)];
   const r=Math.hypot(q[1]-p[1],q[2]-p[2]),ny=(p[2]-q[2])/r,nz=(q[1]-p[1])/r;
   return [side*(X+dx*w),Y+ny*ds*h,Z+nz*ds*h]
  },(s,t,k)=>[frame,[.63,.64,.88,.996,1,1,.88,.72][k]],true,true);
  const link=[[.178,.39,-.036],[.223,.417,-.03],[.245,.469,-.028],[.246,.574,-.017]];
  b.skin(link.length-1,ring6.length,(s,t,k,j)=>{
   const [x,y,z]=link[j],[u,v]=ring6[k];return [side*(x+.014*u),y,z+.023*v]
  },[frame,.79],true,true)
 }
 // Continuous upper piped welt and curved lower crossbar, as seen from behind.
 for(let side of [0,1]){
  const contour=side?
   [[-.009,-.007],[-.003,-.009],[.009,-.01],[.014,-.007],[.016,0],[.016,.009],[.011,.016],[.008,.015],[.008,.01],[.004,.01],[.004,.014],[-.009,.012]]:
   [[-.047,-.009],[-.048,.009],[-.042,.016],[-.008,.017],[.003,.014],[.006,.006],[.004,-.01],[-.041,-.016]];
  b.skin(14,contour.length,(s,t,k)=>{
   const [dy,dz]=contour[k],u=2*t-1;
   return P(u,side,.028,dz,dy)
  },(s,t,k)=>[frame,side&&(k===8||k===9)?.53:1],true,true)
 }
 const unit=b.pos.length,delta=base(b,teacher);
 if(delta){
  for(let i=1;i<net.pos.length;i+=3)net.pos[i]+=delta;
  for(let i=1;i<unit;i+=3)b.pos[i]+=delta;
 }
 return [b.mesh('智华 · 模压教椅'),net.mesh('智华 · 张网')]
}
function greyNet(){
 const key='智华 · 银灰针织';
 if(D.mats[key])return D.mats[key];
 const tex=paintTexture(key,256,256,(c,w)=>{
  // Eight doubled, slubbed weft courses in one tile. Full mip coverage
  // prevents the regular black flecks of binary cutouts in the film.
  c.fillStyle='#b8b4ba';c.fillRect(0,0,w,w);
  for(let i=0;i<8;i++){
   const y=i*32;
   const g=c.createLinearGradient(0,y,0,y+32);
   for(const [f,color]of [[0,'#6b6871'],[.11,'#a59cae'],[.31,'#fbfafc'],[.52,'#f7f5f7'],[.78,'#dedbe2'],[.94,'#9b97a9'],[1,'#807c88']])g.addColorStop(f,color);
   c.fillStyle=g;c.fillRect(0,y,w,32);
   for(let k=0;k<16;k++){
    const x=k*16+8*(i%2);
    c.fillStyle='rgba(47,44,52,.125)';c.fillRect(x,y,3.5,32);
    c.fillStyle='rgba(255,255,255,.19)';c.fillRect(x+4,y,2.5,32)
   }
  }
 });
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.repeat.set(14.33,7.021);tex.anisotropy=8;
 return standard(key,0xffffff,.77,.008,{map:tex,vertexColors:true,side:T.DoubleSide});
}
export function tierChair(B,x,y,z,a,scale=1,type='front'){
 let items=templates.get(type);
 if(!items){items=swivel(type);templates.set(type,items)}
 const [frame,net]=items;
 B.put(frame,'equipment',x,y,z,scale,1,scale,a,0xffffff,false);
 B.put(net,greyNet(),x,y,z,scale,1,scale,a,0xffffff,false)
}
