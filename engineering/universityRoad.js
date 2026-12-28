// South of Gate 5, on the university side of the cycleway. 202204 centres
// 957, 965, 967 (three outward faces). Ground heights are read per support.
// The fence beyond the bend is left open before the historic cycleway narrows.
import {rand} from '../science/kit.js';

const edge=[[-25.60463,-44.61733],[-26.646,-25.9],[-27.257,-6.111],
 [-27.751,21.47],[-27.493,43.72],[-27.165,83.63],[-26.887,108.6],
 [-26.776,126.68],[-26.438,142.92],[-26.038,166.59],[-25.87,175.73],
 [-25.236,184.11],[-24.266,189.74],[-22.821,196.435],[-20.016,205.14],
 [-17.798,210.67],[-14.613,216.834],[-10.298,224.26],[-5.771,231.16],[.329,239.6]];

function finishes(k){
 const {T,mat}=k;
 // Cast gully lids. One tile, a shadow reveal around each slot and a narrow
 // highlight at its lip. The texture has mip maps to avoid crawling in motion.
 const cv=document.createElement('canvas');cv.width=256;cv.height=192;
 const g=cv.getContext('2d'),r=rand(916717);
 g.fillStyle='#77786e';g.fillRect(0,0,256,192);
 g.fillStyle='#e4e2d6';g.fillRect(3,5,250,180);
 g.fillStyle='#c2c6bd';g.fillRect(6,8,245,174);
 for(let j=0;j<2600;j++){
   g.fillStyle=r()>.5?'rgba(95,91,81,.15)':'rgba(255,252,244,.26)';
   const w=1+r()*2;g.fillRect(5+245*r(),9+171*r(),w,w)
 }
 function stroke(u,z0,z1,w,ink){
    g.strokeStyle=ink;g.lineWidth=w;g.lineCap='round';
    g.beginPath();g.moveTo(u,z0);g.lineTo(u,z1);g.stroke()
 }
 for(let j=0;j<8;j++){
   let u=22+j*30.2;
   stroke(u+.7,43,154,15,'#e7e6dc');
   stroke(u,39,151,14,'#74786e');
   stroke(u,40,148,11,'#383b32');
   stroke(u-.4,40,124,9,'#242721')
 }
 for(let x of [24,232])for(let y of [17,173]){
    g.fillStyle='#777b72';g.beginPath();g.arc(x,y,4,0,Math.PI*2);g.fill();
    g.fillStyle='#dedbd3';g.fillRect(x-2,y-3,3,3)
 }
 const drain=new T.CanvasTexture(cv);drain.colorSpace=T.SRGBColorSpace;
 drain.wrapS=drain.wrapT=T.RepeatWrapping;drain.anisotropy=4;
 for(const [id,name,rough,metal,map]of [['edgeMortar','大学路 · 灰浆柱与压顶',.876,.004,null],
    ['edgePale','大学路 · 象牙白方通',.423,.287,null],['edgeCover','大学路 · 预制沟盖板',.809,.032,drain]]){
    const m=mat[id]=new T.MeshStandardMaterial({name,vertexColors:true,roughness:rough,metalness:metal,map});
    m.userData.cast=!map;
 }
 mat.edgeCover.addEventListener('dispose',()=>drain.dispose())
}
const mix=(a,b,u)=>a+(b-a)*u;
function rail(k,f,u,v,groupIndex,last){
 const next=groupIndex===0,stop=groupIndex===last;
 const ground=(u,d)=>{const [x,,z]=f.at(u,0,d);return k.Y(x,z)};
 const height=(p)=>{
   const y=ground(p,0);
   return y+.503+Math.min(.41,Math.max(0,ground(p,-2.43)-y)*.789)
 };
 const h0=height(u),h1=height(v),base0=ground(u,0),base1=ground(v,0);
 const bottom=Math.min(base0,base1)-.251,hi=Math.max(h0,h1)+1.495;
 f.solid((u+v)/2,(bottom+hi)/2,0,v-u+.01,hi-bottom,.219);
 k.out.colliders.at(-1).edgeWall=true;
 // The precast plinth follows the grade on both faces.
 const face=(d,a,b)=>f.at(a,b,d);
 function strip(d,e,y,z,y2,z2,color){
   k.face('edgeMortar',face(d,u,y),face(d,v,z),face(e,v,z2),face(e,u,y2),color)
 }
 strip(.122,.122,base0-.311,base1-.311,h0,h1,[0x66635b,0x67635d,0x95918a,0x97938a]);
 strip(-.122,-.122,h0,h1,base0-.311,base1-.311,[0xa49f95,0x9f9b95,0x6b6b5b,0x69685f]);
 strip(.148,-.148,h0+.038,h1+.038,h0+.038,h1+.038,0xbab8ab);
 strip(-.148,-.148,h0+.038,h1+.038,h0-.052,h1-.052,0xa09c94);
 strip(.148,.148,h0-.052,h1-.052,h0+.038,h1+.038,0x99968e);
 function post(a,h){
   const floor=ground(a,0)-.207,H=h+1.672;
   f.box('edgeMortar',a,(floor+H)/2,0,.259,H-floor,.324,0x938f86);
   f.box('edgeMortar',a,H-.012,0,.298,.051,.348,0xc3c3b8);
   f.box('edgeMortar',a,H-.049,0,.277,.026,.339,0x807f73);
   f.box('edgeMortar',a,H+.032,0,.241,.049,.303,0xadaaa0)
 }
 if(!next)post(u,h0);
 if(stop)post(v,h1);
 for(const y of [.154,1.401]){
   const lo=h0+y,up=h1+y;
   k.beam('edgePale',f.at(u,lo,.029),f.at(v,up,.029),.024,0xc2c5b9,1,6);
 }
 const gap=v-u-.272,blades=Math.max(3,Math.round(gap/.142));
 for(let i=0;i<blades;i++){
   let x=u+.136+gap*(i+.5)/blades,y=mix(h0,h1,(x-u)/(v-u));
   f.box('edgePale',x,y+.796,-.016,.046,1.491,.048,i%4===0?0xe8ebe5:0xe1e4de)
 }
 // Seat the drain against the grassy slope rather than floating it over one end.
 const start=.212,finish=.717;
 if(groupIndex<2)return;
 const N=Math.max(4,Math.round((v-u)/.649));
 for(let i=0;i<N;i++){
   const a=mix(u,v,i/N),b=mix(u,v,(i+1)/N);
   const q=(x,d)=>f.at(x,ground(x,-d)+.033,-d);
   const shade=i%5===0?0xdcded4:0xf1efe6;
   k.face('edgeCover',q(a,start),q(b,start),q(b,finish),q(a,finish),shade);
 }
}
const rows=[
 [-25.316,48.38,5.86],[-25.442,57.37,6.26],[-25.378,66.44,5.65],
 [-25.221,75.55,6.13],[-25.133,84.47,6.32],[-25.117,93.39,5.92],
 [-25.084,102.58,6.05],[-24.968,111.64,6.46],[-24.75,137.51,5.95],
 [-24.513,146.793,6.442],[-24.324,156.137,6.183],[-24.274,165.658,7.32],
 [-24.185,174.944,6.258],[-23.808,184.213,6.39],[-22.15,193.03,6.14],[-19.822,201.061,6.366]
];
function saplings(k){
 const r=rand(48642);
 for(let i=0;i<rows.length;i++){
   const [x,z,H]=rows[i],y=k.Y(x,z),high=y+1.618+r()*.2;
   k.planting(x,z,i===11?0:i%3===2?2:1,H,i===11?.891:.755+r()*.129,y-.053);
   const f=k.axis(x,z,x+1,z+(i>12?-.18:0));
   for(const [a,b]of [[-.169,-1.188],[-.224,1.24],[.767,.07]]){
      const [u,,v]=f.at(a,0,b),g=k.Y(u,v),head=f.at(.053*a,high,b*.068);
      k.beam('edgePale',[u,g-.152,v],head,.023,0x999785,.89,6);
      k.beam('edgePale',[u,g-.054,v],[u,g+.139,v],.033,0x67695d,.825,6)
   }
   k.beam('edgeMortar',[x,high-.094,z],[x,high+.041,z],.111,0x625442,1,9);
   for(const t of [-.082,.023])k.beam('edgePale',[x,high+t,z],[x,high+t+.019,z],.115,0x4a4c44,1,9)
 }
}
export function universityRoad(k){
 finishes(k);
 const links=[];
 for(let j=1;j<edge.length;j++){
   const f=k.axis(...edge[j-1],...edge[j]);
   const n=Math.max(1,Math.round(f.L/3.878));
   for(let i=0;i<n;i++)links.push([f,f.L*i/n,f.L*(i+1)/n])
 }
 for(let j=0;j<links.length;j+=13){
   const [f,u,v]=links[Math.min(j+6,links.length-1)];
   const [x,,z]=f.at((u+v)/2,0);
   k.zone('大学路 · 栏杆和排水沟',x,z,475,()=>{
      for(let l=j;l<Math.min(links.length,j+13);l++)rail(k,...links[l],l,links.length-1);
   })
 }
 k.zone('大学路 · 支撑木',-25,125,226,()=>saplings(k));
}
