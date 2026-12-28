// Project the standard 60 m straight and three curved lanes onto the
// roof slab. Positions use the designer's 5F plan in a 960 px drawing.
// Glazing curb and wire mesh sit above this actual walkable level.
import {T,p3,at,edgeLoop,distance,expand,cw,shade,seedRand,PI,bronze,silver,ink,metal} from './buildings.js';
import {terrace} from '../tanglang/highrise.js';
export const court=[[157,77],[218,13],[652,68],[576,286],[491,376]];
const inside=[[440,167],[481,122],[582,133],[539,253]];
const northService=[[141,77],[201,37],[214,124]];
const body=(f,pts,rad,n=5)=>cw(terrace(f.map(pts),rad,n));
function trackCanvas(){
 if(typeof document==='undefined')return null;
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1536;
 const ctx=canvas.getContext('2d');
 ctx.scale(2048/720,1536/540);ctx.translate(-65,-1);
 const line=(a,b,color,w=.426)=>{ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()};
 const path=(pts,fill,color,w=.534)=>{
  ctx.beginPath();for(const [i,v]of pts.entries()){
   if(v.length===6)ctx.bezierCurveTo(...v);
   else if(v.length===4)ctx.quadraticCurveTo(...v);
   else if(i)ctx.lineTo(...v);else ctx.moveTo(...v);
  }
  ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(color){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()}
 };
 const white='#efeee9';
 ctx.fillStyle='#979fa4';ctx.fillRect(0,0,950,615);
 ctx.save();ctx.translate(236,29);ctx.rotate(.122);
 const lane=[[77,11.23],[314,11.23],[361,11.23,378,49,368,86],[341,177],[328,223,274,236,232,207],[46,102],[1,78,16,11.23,77,11.23]];
 // Three paths share one centerline to keep the white marks concentric.
 path(lane,'#526b7c');
 path([[60,16],[238,16],[129,111],[66,88],[24,62,60,16]],'#319fbe');
 path([[133,112],[246,11],[299,11],[185,117],[167,137],[243,183],[291,188],[313,142],[337,14],[362,45],[330,169],[320,213,250,204]],'#3d5367');
 path([[134,107],[241,16],[248,16],[149,114],[145,124,154,129],[291,210],[272,218],[130,126],[124,120,134,107]],'#b1babc');
 path([[181,122],[255,47],[313,41],[329,48],[306,160],[294,174],[276,172]],'#41a2b4',white,.43);
 ctx.strokeStyle='#2082a8';ctx.lineWidth=22.03;ctx.lineJoin='round';ctx.stroke(new Path2D('M77 11.23 L314 11.23 C361 11.23 378 49 368 86 L341 177 C328 223 274 236 232 207 L46 102 C1 78 16 11.23 77 11.23 Z'));
 ctx.fillStyle='#2584ab';ctx.fillRect(-1.5,.22,410.45,21.99);
 // Trace offset lines from the same cubic centreline on both sides.
 let q=[[77,11.23]];
 for(let p of lane.slice(1)){
    if(p.length===2)q.push(p);
    else{
     let v=q.at(-1);
     for(let j=1;j<=46;j++){
      let r=j/46,s=1-r;
      q.push([0,1].map(i=>v[i]*s*s*s+3*s*s*r*p[i]+3*s*r*r*p[2+i]+r*r*r*p[4+i]));
     }
    }
 }
 q.pop();
 for(let i=0;i<=3;i++){
  const h=(i-1.5)*7.32;
  let points=q.map((v,j)=>{
   let a=q[(j+q.length-1)%q.length],b=q[(j+1)%q.length];
   let u=at(a,v,1,h),w=at(v,b,0,h);
   return [(u[0]+w[0])*.5,(u[1]+w[1])*.5];
  });
  path(points,null,white,.521);
  line([0,11.23+h],[409,11.23+h],white,.52);
 }
 ctx.font='bold 5.1px "Arial"';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=white;
 for(let x of [33.39,387.42]){
  line([x,.18],[x,22.25],white,.817);
  for(let i=0;i<3;i++)ctx.fillText(String(3-i),x-4.21,4.1+i*7.31);
 }
 path([[77,31],[95,31],[89,70],[66,55],[60,47,77,31]],'#526a7a',white,.754);
 ctx.restore();
 // Pigmented rubber has fine, irregular aggregate, visible only at roof eye height.
 const noise=seedRand(3982),im=ctx.getImageData(0,0,canvas.width,canvas.height);
 for(let i=0;i<im.data.length;i+=4){
    let t=noise()*.23+.872;
    im.data[i]*=t;im.data[i+1]*=t;im.data[i+2]*=t;
 }
 ctx.putImageData(im,0,0);
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;tex.name='长源小学 · 屋顶运动场跑道';
 return tex;
}
function meshFence(k){
 const c=document.createElement('canvas');c.width=c.height=128;
 const g=c.getContext('2d');g.fillStyle='#dededd';g.fillRect(1,0,3,128);g.fillRect(0,1,128,3);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapT=tex.wrapS=T.RepeatWrapping;tex.anisotropy=4;
 k.mm.schoolMesh=new T.MeshStandardMaterial({map:tex,transparent:true,opacity:.52,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,roughness:.52,metalness:.17});
}
function railing(s,p,y){
 const {city,k}=s;
 if(typeof document!=='undefined')meshFence(k);else k.mm.schoolMesh=k.mm.glass;
 let g=city.near('长源小学 · 防护网',s.origin,232);
 edgeLoop(p,(a,z,j)=>{
  let length=distance(a,z);if(length<.03)return;
  k.barrier(a,z,y,3.31);
  if(j%4===0||length>2.88){
   city.pier(a,z,0,y,y+3.338,.052,.074,0xc4c4bd,0,g);
  }
  let divisions=Math.max(1,Math.round(length/2.824));
  for(let i=1;i<divisions;i++)city.pier(a,z,i/divisions,y,y+3.338,.053,.073,0xc4c4bd,0,g);
  const high=y+3.24,low=y+.378;
  k.face([p3(a,low),p3(z,low),p3(z,high),p3(a,high)],0xe3e6e6,'schoolMesh',[[0,0],[length*9,0],[length*9,25.76],[0,25.76]]);
  city.strip(a,z,y+3.231,y+3.284,.08,0xb9bfbe,.027);
  city.strip(a,z,y+1.38,y+1.42,.071,0xb9bfbe,.022,0,g);
 });
}
export function athleticRoof(s){
 const {city,k,map,uv,origin,base}=s;const y=base+17.2;
 // Shared eaves and fascia wrap the angled wing and the front stair.
 const border=body(s,[[154,77],[227,7],[655,63],[576,290],[489,382]],6.82,8);
 const curb=expand(border,-.396),sport=expand(curb,-.164);
 k.zone='长源小学屋面';
 const surface=trackCanvas();
 k.mm.cyanCourt=new T.MeshStandardMaterial({map:surface,roughness:.847,metalness:.019,side:T.DoubleSide});
 const p=sport.map(q=>new T.Vector2(...q)),tri=T.ShapeUtils.triangulateShape(p,[]);
 const uvs=sport.map(q=>{
   const [x,z]=uv(q);
   return [(x-65)/720,1-(z-1)/540];
 });
 for(let [i,j,h]of tri)k.face([p3(sport[i],y+.011),p3(sport[h],y+.011),p3(sport[j],y+.011)],0xffffff,'cyanCourt',[uvs[i],uvs[h],uvs[j]],false);
 city.cap(border,y-.007,0xaab0a8,true,true);
 city.band(border,y-.651,y+.442,.453,0xe2e1d7,.18);city.band(border,y+.398,y+.47,.552,0xf1f0e9,.217);
 city.cap(border,y-.634,0xca884b,false,false);
 // Netting around only the accessible outer edge. The classroom tower
 // continues across the eastern side, so its own facade serves that edge.
 const fence=expand(border,-.147);
 railing(s,fence,y);
 const skylight=body(s,[[435,169],[479,129],[572,136],[537,251]],2.29,7);
 city.wall(skylight,y,y+3.176,1,24,0xbec5c7,{cap:0x425260,pitch:3.45});
 city.band(skylight,y+3.165,y+3.445,.164,0xcbd0cd);
 edgeLoop(skylight,(a,z)=>{
  let l=distance(a,z);
  if(l<3.5)return;
  let p=at(a,z,.096,.184),q=at(a,z,.904,.184);
  city.edge(p,q,y+.781,y+2.519,1,8,0x7e817a,{pitch:1.75,collision:false});
  city.strip(p,q,y+1.74,y+1.817,.129,0xa2a8a1);
 });
 const top=y+3.29;
 // Ribs follow the registration angle of the opening in the aerial image.
 for(const p of [[469,145,454,178],[488,138,470,191],[503,140,484,201],[518,141,498,212],[533,142,512,223],[548,144,526,233]]){
  const [a,b]=map([p.slice(0,2),p.slice(2)]);
  city.strip(a,b,top-.085,top+.108,.277,0xb7bfc1,.14);
 }
 const pole=map([[311,69]])[0];k.cyl(pole,y+.103,.55,.188,0xb9bab5,'alum',true);k.cyl(pole,y+5.6,.059,11.2,0xc5c7c3,'steel',true,true);
 const stair=body(s,northService,3.392,9);
 city.wall(stair,base+.182,y+3.813,6,24,0xdddeda,{pitch:4.245,cap:0xc9c8c3});
 city.band(stair,y+3.655,y+3.987,.231,0xd6d8d5);
 edgeLoop(expand(stair,.031),(a,z,j)=>{
  if(j>6&&j<17)city.edge(a,z,y+1.867,y+2.655,1,11,0x333b43,{pitch:1.618,collision:false});
 });
}
