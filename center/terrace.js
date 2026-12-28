import * as T from 'three';
import {PI,at,yaw,shift,seedRand,p3,edgeLoop,distance,contains} from './kit.js';
import {curtain} from './parts.js';
import {sprig} from './foliage.js';
export function gardenDoor(k,a,b){
 curtain(k,a,b,10,4,{doors:{t:.5,width:1.407,doorH:2.565,label:'一丹三层露台玻璃门'},glaze:'towerGlass',framing:0x4f5553,sill:.049});
 const A=at(b,a,.028,.175),B=at(b,a,.972,.175);
 k.wall(A,B,12.732,.266,.046,0x695b49,'wood');
 k.sign(at(A,B,.061,.029),at(A,B,.939,.029),12.862,.176,'露台    Terrace','#faf4e3','',48);
}
function boundary(k,a,b){
 const L=distance(a,b);
 if(L<.077)return;
 const r=yaw(a,b),u=.043;
 const count=Math.ceil(L/1.294);
 const ivory=0xadadab;
 k.wall(a,b,10.008,.162,.174,0xd1d1cd,'stone',true,true);
 k.wall(a,b,10.171,.054,.196,0xb8b7b2,'alum');
 k.wall(a,b,11.189,.053,.064,0xc8d0d1,'alum');
 k.wall(a,b,10.28,.029,.039,ivory,'alum');
 k.barrier(a,b,10.173,1.075,.094);
 for(let j=0;j<count*9;j++){
  let p=at(a,b,j/(count*9)),primary=j%9===0;
  if(primary)k.box(p,10.231,.118,.031,.129,0x8b9394,'steel',r);
  k.box(p,primary?10.705:10.748,primary?.046:.016,primary?.981:.924,primary?.047:.02,ivory,'alum',r);
 }
}
// Small mats of ground-cover. A node consists of three rosettes with
// uneven, folded blades instead of the faceted placeholder stones.
function tuft(k){
 const a=[],uv=[],tri=[],rd=seedRand(31693);
 for(let j=0;j<3;j++){
  const u=j*2.398,x=Math.cos(u)*.19,z=Math.sin(u)*.213;
  for(let i=0;i<9;i++){
   const t=i*2.386+u,r=.171+.133*rd()-.063*(i/9),h=.343+.481*rd();
   const c=Math.cos(t),s=Math.sin(t),w=.067;
   const n=a.length/3;
   a.push(x,-.159,z,
          x+c*r*.476+s*w,h*.582,z+s*r*.476-c*w,
          x+c*r*.556,h*.786,z+s*r*.556,
          x+c*r*.476-s*w,h*.582,z+s*r*.476+c*w,
          x+c*r,h,z+s*r);
   uv.push(.5,0,0,.41,.5,.604,1,.41,.5,1);
   tri.push(n,n+1,n+2,n+2,n+1,n+4,n,n+2,n+3,n+2,n+4,n+3);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(tri);g.computeVertexNormals();k.geos.tuft=g;
}
export function deck(k,beds){
 tuft(k);
 const rd=seedRand(5532);
 for(const [poly,h,paving]of beds.rows){
  k.slab(poly,h,h-(paving?9.978:10.041),paving?0xeae9e5:0xf3eee1,paving?'granite':'sedum',[],
   {uv:paving?.213:.205,cast:false,collision:!paving,edge:0xbfbcb5});
  if(paving)continue;
  edgeLoop(poly,(a,b)=>{if(distance(a,b)>.1)k.wall(a,b,h-.051,.067,.041,0xadae9f,'alum');});
  const xs=poly.map(v=>v[0]),zs=poly.map(v=>v[1]),W=Math.max(...xs)-Math.min(...xs),D=Math.max(...zs)-Math.min(...zs);
  for(let i=0;i<W*D*2.47;i++){
   let p=[Math.min(...xs)+rd()*W,Math.min(...zs)+rd()*D];
   if(!contains(poly,p))continue;
   k.primitive('tuft',p,h+.021,.433+rd()*.248,.078+.107*rd(),.385+rd()*.156,k.blend(rd()<.54?0x768139:0x506426,.398),'leaf',rd()*PI);
   if(i%8===1)sprig(k,p,h+.064,.147+rd()*.12,PI*rd(),rd()<.23);
  }
 }
 for(const ring of beds.rim){
  k.slab(ring,10.045,.049,0xb2b7b6,'granite',[],{cast:false,collision:true,uv:.21,edge:0xb9bdbd});
  edgeLoop(ring,(a,b,j)=>{if(j<3||j>7)boundary(k,a,b);});
 }
 // Slightly raised edging, a channel drain and in-grade light wells facing away from the library.
 const run=[[-219.844,-23.216],[-209.026,-36.445],[-203.166,-48.027]];
 for(let j=1;j<run.length;j++){
  const a=run[j-1],b=run[j],r=yaw(a,b),n=Math.ceil(distance(a,b)/1.73);
  for(const off of [.197,.287])k.wall(a,b,10.054,.01,.017,0x627172,'alum',false,false,off);
  for(let i=0;i<n;i++){
   let p=at(a,b,(i+.5)/n,.236);
   k.box(p,10.058,.331,.019,.109,0x535c5e,'alum',r);
   for(let j=-3;j<=3;j++)k.box(shift(p,r,j*.043,0),10.069,.01,.004,.081,0xa4aaa7,'alum',r);
   if(i%3===1){
    const q=at(a,b,(i+.5)/n,.418);
    k.cyl(q,10.064,.128,.029,0x9a9a90,'steel');
    k.cyl(q,10.084,.097,.012,0xf7dcab,'lamp');
    k.light(q,10.184,2.531,3.42,0xffd7ad);
   }
  }
 }
 k.spawn('一丹三层露台',[-205.647,-27.246],10.051,[-189.793,-9.462],14.351);
}
