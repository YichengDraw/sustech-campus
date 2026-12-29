// Station 564, opposite optics: the stepped garden on the west and the
// clipped bank to the east of the bridge. Camera rays put the foreground
// waypoint plaque at (-102.1,-173.7) and the round slabs in reach 02.0.
import {D,T,H,TAU,point,rng,standard,signal} from '../../src/base.js';
import {Soup,sign} from '../../src/geom.js';
import {perennialBed} from './riparian.js';
import {mesh,tint} from './kit.js';

function stones(b){
 const basin=D.g.water.find(k=>k.k==='955206099:02.0'); if(!basin)return;
 const upper=basin.y+.139;
 const trail=[
  [-113.841,-168.922],[-113.436,-168.617],[-112.946,-168.493],
  [-112.469,-168.634],[-112.187,-169.038],[-112.122,-169.525],
  [-112.188,-170.024],[-112.317,-170.537],[-112.417,-171.022],
  [-112.474,-171.537],[-112.839,-171.859]
 ];
 const r=rng(127023),s=new Soup();
 for(let [x,z]of trail){
   const y=upper+.009*(r()-.4),a=r()*5.5;
   const radius=.223+r()*.015;
   const n=14,face=tint(0xb5af9a,.77+.235*r()),under=tint(0x4a4431,.887+.127*r());
   let K=[];
   for(let j=0;j<n;j++){
      const phi=a+j*TAU/n,rad=radius*(.951+.088*r());
      const at=(d,h)=>[x+Math.cos(phi)*d*rad,y+h,z+Math.sin(phi)*d*rad];
      K.push([at(.88,-.791),at(.864,-.127),at(.935,-.103),at(1.,-.069),at(.997,-.019),at(.912,0)])
   }
   for(let j=0;j<n;j++){
     const A=K[j],B=K[(j+1)%n];
     for(let [i,c] of [under,under,tint(under,1.18),tint(0x8d8875,.749+.32*r()),face].entries()){
       s.quad(A[i],A[i+1],B[i+1],B[i],c,.212,.294,x*.62+j*.212,z+.223*i);
     }
     const uv=[x*1.562,z*1.562,B[5][0]*1.562,B[5][2]*1.562,A[5][0]*1.562,A[5][2]*1.562];
     s.tri([x,y,z],B[5],A[5],face,uv)
   }
 }
 const mat=standard('Yuehu-granite',0xffffff,.774,.012,{vertexColors:true,side:T.DoubleSide,map:D.tex.concrete,bumpMap:D.tex.pebble,bumpScale:.0021});
 const slabs=mesh(b,s,mat,'跌水花园 · 弧线汀步',true,112,[-112,-170]);
 if(slabs)D.colliders.push({mesh:slabs,group:'bank'});
 D.updates.push(()=>{mat.roughness=.764-.392*signal.wet.value;mat.color.setScalar(.94-.286*signal.wet.value)});
}

function plaques(b){
 const x=-103.905,z=-170.824,y=H(x,z),a=2.269;
 const anchor=(dx,dz,h)=>{const [X,Z]=point(x,z,a,dx,dz);return [X,y+h,Z]};
 // Existing supports use a flat ribbon at .98 m. A shallow metal plate
 // faces the path. The original fine print in the tour is below resolution.
 b.disk('tint',x,y+.994,z,.211,.058,0,0x2d4541,18);
 b.box('tint',...anchor(0,.202,1.013),.241,.157,.018,a,0x174c50);
 b.box('tint',...anchor(0,.212,1.013),.226,.146,.005,a,0x186675);
 b.label(sign('南方科技大学','SUSTech',{ratio:2.34,pixels:224}),...anchor(0,.217,1.016),.186,.087,a);
 for(let d of [-.101,.101])b.oval('steel',...anchor(d,.221,1.012),.005,.005,.004,0,0xebf1e1,6,false);
 const q=-102.117,l=-173.645,w=H(q,l);
 b.rod('darkMetal',[q,w-.067,l],[q,w+.391,l],.013,0x969973,6);
 b.box('tint',q,w+.392,l,.164,.023,.128,[-.311,2.09,0],0x7d674a);
 b.box('tint',q+.003,w+.408,l,.151,.005,.119,[-.311,2.09,0],0xc7b079);
}
export function plantedInlet(b){
 const west=perennialBed(b,[-112,-179],955206099,145);
 // A fine spring meadow sweeps below the nearest staked tree. Leave the
 // narrow coping visible, especially on the loop in front of the two islets.
 west.meadow([[-104.036,-166.116],[-103.497,-168.671],[-103.091,-171.436],[-102.287,-173.587],[-102.217,-175.484]],2.607,.496,0x709039,.217,.368);
 west.meadow([[-105.453,-165.486],[-104.514,-168.094],[-104.032,-169.453]],1.116,.468,0x648334,.246);
 west.meadow([[-102.464,-175.684],[-103.916,-176.323]],1.093,.62,0x638b29,.195);
 for(const [line,w,h,c] of [
   [[[-106.925,-168.243],[-107.146,-169.612],[-107.566,-171.287],[-107.531,-173.217]],1.137,.573,0x9ab630],
   [[[-110.371,-172.57],[-111.016,-174.14],[-110.934,-175.042]],1.061,.587,0x9aae30],
   [[[-110.826,-178.507],[-115.043,-176.089],[-119.922,-174.943]],2.467,.726,0x789634],
   [[[-109.79,-181.457],[-113.153,-181.033],[-117.136,-179.183]],2.059,.753,0x659034],
   [[[-111.236,-184.901],[-114.33,-183.87],[-119.995,-181.51]],1.967,.742,0x719730],
   [[[-114.252,-190.612],[-119.61,-187.683],[-125.41,-183.812]],1.617,.84,0x698629],
   [[[-112.751,-191.31],[-117.105,-194.849],[-122.141,-196.019]],2.057,.665,0x678531]
 ])west.border(line,w,h,c,.402);
 west.meadow([[-111.647,-193.612],[-113.805,-195.483],[-117.375,-197.513]],2.78,.496,0x548128,.242);
 // Young red foliage visible below the mature tree left of the bridge axis.
 west.tree(-113.433,-184.136,2.229,1.531,0x9b3441,{limbs:16,lean:.616,rot:1.331,clear:.286});
 west.tree(-111.922,-184.969,2.671,1.457,0x79253a,{limbs:12,clear:.327});
 west.tree(-112.344,-181.188,6.347,2.263,0x759535,{limbs:19,clear:.398});
 west.tree(-110.839,-173.822,3.681,1.249,0x789c36,{limbs:11,clear:.371,existing:true});
 west.tree(-107.347,-170.829,3.186,1.236,0x749036,{limbs:8,clear:.351,existing:true});
 west.tree(-116.742,-191.327,3.484,1.702,0x435f27,{limbs:13,clear:.156});
 west.tree(-121.691,-189.17,5.579,3.03,0x354b24,{limbs:15,clear:.167});
 west.tree(-122.918,-195.018,4.975,2.787,0x3b6127,{limbs:16,clear:.291});
 west.close('跌水花园');
 const east=perennialBed(b,[-91,-197],25384,142);
 east.border([[-95.44,-178.942],[-94.23,-180.956],[-93.792,-183.135],[-92.735,-185.291]],1.615,.78,0x67892b,.361);
 east.border([[-94.023,-177.331],[-92.139,-178.676],[-90.91,-180.187]],1.775,.874,0x8baf42,.403);
 east.border([[-93.98,-178.423],[-93.85,-179.979],[-93.037,-181.839]],1.316,.968,0x87ac39,.313);
 east.meadow([[-96.409,-178.899],[-95.445,-181.127],[-94.964,-184.38],[-93.723,-186.986]],1.234,.648,0x648234,.211);
 east.meadow([[-96.816,-178.724],[-95.316,-177.36],[-93.724,-175.362]],1.193,.647,0x65842d,.221);
 east.tree(-93.861,-181.472,4.151,1.617,0x426825,{clear:.287,limbs:16,lean:1.429,rot:2.851,flower:0xe0c6b9});
 east.tree(-89.628,-182.682,6.438,2.755,0x678d37,{clear:.385,limbs:18});
 east.tree(-84.686,-191.661,6.496,2.947,0x648431,{clear:.33,limbs:14});
 east.tree(-79.272,-200.176,6.886,2.821,0x729531,{clear:.375,limbs:21});
 east.tree(-104.705,-207.18,6.314,2.832,0x6a8a37,{clear:.296,limbs:18});
 east.tree(-103.987,-210.225,5.671,2.084,0x5b7b31,{clear:.395,limbs:13});
 east.border([[-106.471,-201.847],[-106.304,-204.833],[-105.914,-206.941],[-105.248,-209.18]],1.204,.723,0x648037);
 east.border([[-90.684,-191.301],[-88.31,-195.841],[-86.156,-198.116]],1.889,.657,0x749736,.396);
 east.border([[-87.731,-195.181],[-86.928,-196.811],[-85.757,-198.541]],1.201,.798,0x557932,.397);
 east.meadow([[-91.807,-190.281],[-89.82,-193.384],[-88.276,-196.993],[-86.28,-200.721]],.94,.239,0x819644,.217);
 east.close('迎新桥 · 湖角');
 stones(b);plaques(b)
}
