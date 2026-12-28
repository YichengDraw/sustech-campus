import {PI,TAU,rand} from '../science/kit.js';
import {oriented,life} from './frame.js';
import {westHouse} from './housing.js';
import {grid,dining} from './dining.js';
import {group,plane,mid,grille,stoneStairs,white} from '../academic/fabric.js';
import {tree,grass,tufts,pole,lamp,edgeBench,localLight} from '../academic/landscape.js';
import {path,fillet,surface,around,slab,side,rect,circ} from './geometry.js';
import {wheels,walker,bars} from './fitness.js';

const y=life-.043,stone=0xe0e2d8,steel=0x818d8a,hedge=0x577942;
const plan=[[-34.221,-16.231],[-28.746,-50.718],[18.126,-47.219],[32.25,-44.24],[43.58,-45.84],[53.947,-41.611],[89.63,-39.218],[89.442,16.031],[66.194,19.747],[42.175,20.96],[-2.614,16.865],[-4.631,-6.144],[-31.719,-10.221]];
export function gardens(k,vs,r,y,trees=[],clips=[],shrubs=false,far=false){
 const v=path(vs,r,far?3:9);
 slab(k,v.at(0),y+.097,[],{h:.121,id:far?'backing':'shrub',tint:0x456421,wall:'backing',wallTint:0xbec4b4,solid:!far,size:2.722});
 if(far)return;
 fillet(k,v,[[.129,y+.001,0xd0d2c7],[.129,y+.089,0xe2e4e1],[.091,y+.123,0xe2e4dc],[-.146,y+.122,0xe0e1d6],[-.146,y+.086,0xb8bdb0]],'backing');
 fillet(k,v,[[-.147,y+.123,0x6e7b24],[-.747,y+.123,0x76782a]],'shrub');
 for(let [x,z,h,t=2,m=1]of trees){
   surface(k,'soil',circ(.689,12,x,z),y+.119,0x52412f);
   tree(k,x,z,h,t,m,y+.092,true,true);
   for(let j=0;j<3;j++){
    const a=j*TAU/3+.324;
    grass(k,x+.743*Math.cos(a),y+.101,z+.743*Math.sin(a),4,0x557e48)
   }
 }
 for(let [e,c=0x456a32,h=.421,m=.646]of clips){
   const g=v.edges[e],l=g.end-g.start;
   if(l<.19)continue;
   const f=k.axis(...g.at(g.start,-m),...g.at(g.end,-m));
   f.box('shrub',f.L*.5,y+.087+h*.375,0,f.L,h*.85,.612,c);
   const n=Math.ceil(f.L/.769);
   for(let j=0;j<n;j++){
     const [x,z]=g.at(g.start+l*(j+.5)/n,-m);
     k.shape('shrub','shrub',[x,y+.095+h*.684,z],[1.04,h*.673,.764],k.tint(c,.8+.38*k.rnd()),k.rnd()*.482)
   }
 }
 if(shrubs){
   for(let j=0;j<v.edges.length;j++){
     const e=v.edges[j],n=Math.max(1,Math.floor((e.end-e.start)/2.464));
     for(let i=0;i<n;i++){
        const [x,z]=e.at(e.start+(e.end-e.start)*(i+.5)/n,-.817);
        tufts(k,x,y+.107,z,1.718,.449+k.rnd()*.302,1.448,k.pick([0x6a8034,0x627e33,0x456a3e,0x719d46,0x9f6644]),3)
     }
   }
 }
}
function canopy(k,x,z,u,v,far,width=2.961,height=3.812){
 const f=k.axis(x,z,u,v),L=f.L,t=y+height;
 f.box('backing',.5*L,t,0,L+.105,.289,width,0xe2e6e6);
 f.box('backing',.5*L,t+.181,0,L,.113,width+.031,0xf1f3f5);
 let n=Math.max(1,Math.ceil(L/7.347));
 for(let i=0;i<=n;i++){
   let q=.171+(L-.342)*i/n;
   f.box('sealBay',q,y+height*.5,-width*.39,.194,height,.194,0xa7acaa,!far);
   if(far)continue;
   f.box('sealBay',q,t-.197,0,.111,.088,width-.044,0x7f8788);
   f.box('steel',q,y+.133,-width*.39,.246,.266,.247,steel);
   if(i<n)f.box('strip',q+L/n*.49,t-.153,0,Math.min(2.481,L/n-.24),.032,.065,0xfff0dc)
 }
}
function grounds(k,art,far){
 const p=path(plan,1.82,far?4:8);
 slab(k,p.at(0),y,[],{id:far?'backing':'gardenStone',size:4.8,h:.297,tint:0xe2e1dc,solid:!far,wallTint:0xc5c7bd});
 const lawn=(p,r,t,c,s)=>gardens(k,p,r,y,t,c,s,far);
 lawn([[13.23,-20.986],[21.213,-21.415],[36.824,-18.289],[36.888,-8.04],[15.33,-8.233]],1.384,
  [[18.698,-16.452,5.71,1,.834],[23.681,-11.263,5.373,2,.834],[31.283,-13.294,6.84,1,.927],[32.947,-17.029,5.981,2,.849]],
  [[0],[1],[2,0x657a3e,.234],[3,0x3f6b44,.375],[3,0x7c9247,.237,1.379]],false);
 if(!far){
   // The low trimmed L returned around the nearest grass plot in the built photo.
   const rim=path([[13.23,-20.986],[21.213,-21.415],[36.824,-18.289],[36.888,-8.04],[15.33,-8.233]],1.384,11);
   const seed=rand(4103), b=Object.create(k);
   b.rnd=seed;b.stemSeed=rand(7841);
   fillet(b,rim,[[-.968,y+.137,0xefe9d1],[-1.123,y+.147,0xfffee9],[-1.135,y+.099,0xc7c2ad]],'stone');
   for(let i=0;i<=4;i++){
     const line=rim.edges[i],n=Math.ceil((line.end-line.start)/.541);
     let last=null;
     for(let j=0;j<=n;j++){
       const [x,z]=line.at(line.start+(line.end-line.start)*j/n,-.703);
       const h=(i==1?.521:.372)+.045*Math.cos(z*1.105);
       if(last)b.beam('shrub',last,[x,y+.149,z],.255,0x364714,1.01,8);
       last=[x,y+.149,z];
       tufts(b,x,y+.117,z,.643,h,.67,seed()>.78?0x809731:0x5d7a31,2)
     }
     const arc=rim.rounds[i].arc;
     for(let j=0;j<arc.length;j+=3){
       const q=arc[j];
       tufts(b,q.x-.665*q.fx,y+.116,q.z-.665*q.fz,.786,.37,.788,0x5d7433,2)
     }
   }
 }
 lawn([[17.724,-36.362],[30.591,-34.321],[36.712,-31.739],[36.197,-23.586],[16.322,-26.482],[12.38,-32.875]],2.518,
   [[20.62,-31.139,6.72,2],[28.156,-29.722,5.814,2,.875],[33.402,-28.557,4.896,1,.838]],[[0],[2],[3]],true);
 lawn([[49.121,-27.449],[64.311,-28.626],[77.556,-27.864],[80.777,-22.403],[76.017,-17.844],[49.396,-18.35]],2.786,
   [[52.214,-24.302,8.284,2,1.073],[60.217,-23.087,6.44,1,.92],[68.281,-22.821,7.631,2,1.13],[75.648,-23.18,5.86,1,.944]],[[1],[2],[4,0x446336,.333],[4,0x778b43,.227,1.286]],false);
 lawn([[69.359,-13.31],[80.428,-15.278],[85.246,-11.721],[85.115,-6.211],[69.287,-5.913]],1.449,
   [[73.212,-10.819,6.817,2],[78.439,-10.115,7.993,1],[82.722,-9.539,5.664,2]],[[3],[4]],true);
 lawn([[-4.785,-14.263],[6.254,-15.246],[9.614,-7.459],[1.231,-6.932]],1.123,[[1.193,-10.891,6.529,2],[5.721,-10.493,5.538,2]],[[0],[2]],true);
 lawn([[16.01,20.978],[34.489,20.671],[35.644,23.142],[34.315,25.734],[13.19,23.489]],1.739,[[20.651,22.242,5.549],[30.24,23.379,6.778]],[[0]],true);
 for(let p of [[.171,-1.118,36.353,-1.118],[48.29,-.262,84.265,-.23],[52.853,-32.877,89.687,-32.761],[-.11,-55.782,34.613,-42.411],[5.547,-39.337,32.04,-39.371]]){
   canopy(k,...p,far,2.78,3.511)
 }
 if(far)return;
 for(let j=0;j<3;j++){
   const d=j*2.426;
   k.floor('gardenStone',39.433+d,-40.62,39.564+d,18.902,y+.011,0x999d97,4.8)
 }
 for(let [x,z,u,v]of [[.093,-4.367,35.841,-4.367],[48.337,-3.821,86.8,-3.72],[51.628,-29.811,89.193,-29.752],[9.104,-24.22,35.118,-20.914]]){
   const f=k.axis(x,z,u,v);
   f.box('steel',f.L*.5,y+.013,0,f.L,.014,.191,0x6d7471);
   for(let j=0;j<f.L;j+=.139)f.side('sealBay',j,j+.094,y+.015,y+.032,.101,0x8c918e)
 }
 for(let [x,z]of [[13.218,-18.821],[14.751,-7.423],[37.826,-7.887],[37.317,-18.397],[17.286,-26.363],[35.989,-32.697],[48.75,-18.438],[64.123,-16.921],[77.333,-17.724],[84.457,-5.378]])lamp(k,x,z,y,.515);
 for(let [x,z]of [[10.873,-7.971],[36.739,-20.681],[46.859,-29.66],[46.951,-6.186],[-4.097,-7.418],[62.84,-29.32],[80.946,-15.139],[34.147,17.585]])pole(k,x,z,y,3.91);
 for(let [x,z,l,a]of [[15.371,-7.236,3.141,0],[20.079,-7.228,3.376,0],[28.94,-7.217,3.146,0],[35.021,-7.174,2.68,0],[49.923,-17.365,3.95,0],[53.542,-29.637,3.62,PI],[29.611,-24.032,3.509,.143],[13.251,-17.16,3.485,1.67]])edgeBench(k,x,z,l,y,a,0xad7653);
 const mat=path(rect(50.119,-13.644,65.912,-6.921),1.376,8);
 slab(k,mat.at(0),y+.061,[],{id:'fitMat',tint:0xa56550,h:.061,wallTint:0xa86b47});
 for(let x of [53.612,58.278,62.881])surface(k,'fitMat',circ(1.721,29,x,-10.997),y+.065,0xc38359);
 wheels(k,53.612,y+.071,-11.274);walker(k,58.278,y+.071,-10.982);bars(k,62.878,y+.071,-10.924);
 const sign=k.axis(49.291,-10.083,50.166,-10.082);
 sign.box('steel',.438,y+.678,0,.881,1.387,.111,0x4c615d,true);
 art.plate(sign,.438,y+1.173,.071,.779,.287,'健身角','OUTDOOR FITNESS',true,201,67);
 art.plate(sign,.438,y+.771,.071,.786,.217,'食堂   ←','DINING HALL',true,192,58);
 k.spawn('医学院 · 林荫庭院',[43.714,y+1.65,-5.936],[20.39,y+2.782,-20.619],'四栋公寓之间的林荫步道和内院。往西可到食堂，东侧步道有可互动的健身设备。','庭院');
 k.spawn('医学院 · 健身角',[56.925,y+1.65,-5.491],[57.037,y+1.004,-11.431],'靠近肩轮和漫步机可施力推动，松手后逐渐停下。设备类型和位置参考园区功能估计。','休闲')
}
export function quadrangle(K,art){
 const k=oriented(K,westHouse);
 const map=art.tex('运动场地弹性铺胶',512,512,(p,w,h)=>{
    const image=p.createImageData(w,h),rng=rand(301);
    for(let i=0;i<image.data.length;i+=4){
      const c=221+rng()*26+(rng()-.5)*34-(rng()<.084?48:0);
      image.data.set([c,c,c,255],i)
    }
    p.putImageData(image,0,0)
 });
 const rubber=art.standard('fitMat','橡胶铺面',.88,.017,false,{map,bumpMap:map,bumpScale:.016});
 rubber.userData.units=[2.897,2.897];
 k.zone('医学院 · 公寓花园',37,-13,399,()=>grounds(k,art,false));
 k.under(k.far,()=>grounds(k,art,true))
}
