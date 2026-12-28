import {youngForkAt} from './floraLeader.js';
// Position corrections from April 2022 (positive numbers) and June 2021
// (negative). A roadside green strip or an existing planter constrains the
// recovered depth. Heights are estimates taken from the trees' angular size.
import {D,H,point,rng,TAU} from './base.js';
export const gateChanges=[
 // 358. A young tree with three galvanized props is on the near lawn.
 // The opposite line starts beyond the flower box and the crossing.
 [-171.58,345.81,358,-1,0,0],
 [-165.85,340.02,358,11,6.218,.917,-165.622,339.16],
 [-160.11,334.23,358,10,6.716,1.052,-161.292,335.72],
 [-172.83,330.25,358,11,6.885,.721],
 [-163.87,325.26,358,10,5.837,.783,-163.87,325.261,22.33],
 // Deep shade behind the garage, and lower, feathered palms nearer the ramp.
 [-8.85,-353.93,1005,4,7.889,1.084],[-15.10,-347.86,1005,14,8.213,1.021],
 // The green strip at 458 is backed by a low spreading canopy to the south;
 // only narrow, guyed crowns on the side facing the playing field.
 [236.95,-109.53,458,10,6.989,.981,232.428,-111.296],
 [228.95,-111.10,458,10,6.328,.834],
 [233.87,-99.64,458,10,4.578,.788,231.115,-98.63],
 [231.054,-98.583,458,1,7.013,1.174,227.838,-101.588],
 [223.778,-97.839,458,2,5.94,1.259],
 // Arrival avenue at stop 254. Keep both carriageways and sightlines clear.
 [136.403,313.081,254,11,7.649,1.038],
 [144.02,309.01,254,1,9.328,1.242],
 // Tiled inside corner, branch to the service apron and the opposite grove.
 [149.14,302.65,254,11,6.13,.973,147.04,299.68],
 [154.25,296.3,254,11,7.46,.891,145.52,294.84],
 [159.36,289.96,254,2,9.155,1.127,159.91,284.84],
 [141.24,277.06,254,0,7.65,1.062,145.23,274.84],
 [159.65,309.37,254,1,8.567,1.018,157.55,312.63],
 [153.104,322.938,254,1,8.347,.951,151.721,321.163],
 [159.90,321.24,254,0,8.253,1.041],
 // Station -257. Low orchard trees are tiered behind the raised verge.
 // The frame contains a gap of sky above and between the three saplings.
 [235.64,-469.92,-257,0,7.07,.983],
 [231.31,-468.12,-257,1,6.717,.988],
 [229.3,-474.94,-257,0,7.16,1.073],
 [247.08,-470.35,-257,0,4.477,.938],
 [240.09,-470.22,-257,1,6.574,.951],
 [240.03,-465.45,-257,0,7.263,.979],
 [240.06,-476.58,-257,0,6.882,1.067],
 [246.15,-478.83,-257,0,7.306,.947],
 [244.80,-462.59,-257,0,6.151,1.033],
 [243.07,-484.48,-257,0,7.148,1.136],
 // The technology garden has its own well and stake geometry. Hold the
 // existing roots and change only the stature and juvenile crown.
 [95.371,-742.841,-389,1,6.495,.591],
 [96.686,-747.816,-389,1,6.179,.747],
 [98.00,-752.79,-389,2,7.347,.778],
 [103.429,-743.14,-389,0,7.561,.769],
 [105.403,-750.611,-389,1,8.577,.816],
 [195.071,-730.083,-420,10,4.343,.708],
 [189.524,-732.726,-420,10,5.36,1.115],
 [183.651,-734.531,-420,11,5.375,.843],
 // The back row in hui/service rises from the terrain, behind a 2.9 m
 // freestanding wall. The wall lip is above the true ground elevation.
 [203.145,-731.593,-420,0,9.284,.875,203.14547,-731.59264],
 [196.974,-733.996,-420,1,9.667,.807,196.97427,-733.99634],
 [178.461,-741.207,-420,1,9.218,.914,178.46067,-741.20744],
 [190.803,-736.4,-420,11,7.736,.926,190.80307,-736.40004],
 [184.632,-738.804,-420,10,7.621,.883,184.63187,-738.80374],
 [106.511,-728.702,-328,1,4.522,.935],
 [100.797,-733.178,-328,1,7.341,.898],
 [105.671,-800.769,-400,11,4.869,1.013],
 [119.15,-802.66,-400,1,7.438,1.027],
 [122.32,-794.04,-400,11,6.116,.897]
];
export const gateRoots=[
 [-172.183,343.756,358,10,9.041,1.337,'largeSupport'],
 // 1013 is the tiled approach to the SUSTech centre. The pale saplings
 // in square beds stand one bay apart, beside the raised crossing.
 [-271.15,50.72,1013,11,5.898,.759,'square'],
 [-264.379,52.713,1013,10,7.852,.643,'square'],
 // Three young trunks behind the planted hedge. The taller orchard starts
 // across the cycle lane and natural light spills through from the west.
 [258.362,-467.982,-257,10,3.413,.759],
 [258.143,-472.978,-257,10,3.967,.812],
 [251.971,-469.842,-257,0,3.74,.937],
 [250.956,-472.27,-257,0,3.08,.967],
 [251.507,-477.161,-257,1,3.971,.959],
 [252.664,-464.113,-257,0,4.711,1.097],
 // High green wall behind the crossing at the end of the narrower lane.
 [110.705,-802.581,-400,2,11.131,.665],
 [108.837,-798.884,-400,11,5.143,1.017],
 // Gate 4. This is the median between the entry and exit, not the lanes.
 [772.018,37.598,-542,14,6.246,.935],
 [771.06,39.327,-542,14,7.381,.941],
 [770.413,40.895,-542,1,8.351,.991],
 [769.694,36.86,-542,0,7.248,.953],
 // North end of the lower garage, immediately above the water level.
 [-30.571,-362.312,1005,1,6.932,1.174],
 [-33.783,-364.178,1005,0,8.458,1.2],
 [-38.656,-363.739,1005,1,8.823,1.138],
 [-42.64,-364.681,1005,1,7.582,1.084],
 [234.493,-111.284,458,10,6.224,.778,'stake'],
 [230.041,-112.385,458,11,5.885,.928,'stake'],
 [217.582,-100.534,458,1,6.881,1.117],
 [141.61,311.459,254,1,8.881,1.134],
 [156.718,316.22,254,0,8.612,1.198]
];
function shadeBox(b,x,y,z,w,d,yaw){
 b.box('tint',x,y+.009,z,w,.036,d,yaw,0x4a3522);
 for(let s of [-1,1]){
   let q=point(x,z,yaw,0,(d-.102)*.5*s);
   b.box('tint',q[0],y+.014,q[1],w,.046,.102,yaw,0xb6b19f);
   q=point(x,z,yaw,(w-.102)*.5*s,0);
   b.box('tint',q[0],y+.014,q[1],.102,.046,d-.204,yaw,0xaaa69b)
 }
}
export function newStakes(b,x,y,z,bed,tree){
 // Sleeve and lashings, with the steel splints set into the same plane
 // as the turf. The bell at the buried end is another 2 cm wider.
 const tall=bed==='largeSupport',span=tall?.727:.567;
 const top=tall?2.214:1.947,slant=tall?.631:.185;
 const v=tree.variation,aspect=.098*Math.sin(v*58.731+4.61),size=tree.s*tree.scaleX;
 const variant=v>=.21&&v<=.74,high=(y+top-tree.y)/tree.s;
 const parasol=rng(81333+11*137+(variant?751:0))()*TAU;
 const centre=tree.t===10?youngForkAt(high,variant):{x:.111*Math.cos(parasol-.27),z:.111*Math.sin(parasol-.27)};
 const shift=point(x,z,v*TAU,centre.x*size*(1+aspect),centre.z*size*(1-aspect));
 const [cx,cz]=shift;
 const rad=.009+size*(.139+Math.abs(aspect)*.123);
 const rod=tall?.025:.0161;
 for(let j=0;j<3;j++){
   const t=j*TAU/3+slant,dx=Math.cos(t),dz=Math.sin(t);
   const u=x+dx*span,v=z+dz*span;
   const pt=[u,tall?H(u,v)-.065:y-.032,v],tip=[cx+dx*rad*.864,y+top,cz+dz*rad*.864];
   b.rod('tint',pt,tip,rod,0x8f9391,10,.941);
   for(const [s,h,c] of [[.009,.083,0x737164],[.893,.043,0x696254],[.981,.021,0x44372b]]){
     const q=f=>pt.map((p,i)=>p+f*(tip[i]-p));
     b.rod('tint',q(s),q(s+h),rod*1.137,c,9)
   }
 }
 b.disk('tint',cx,y+top-.036,cz,rad,.148,slant,0x866844,16);
 for(let h of [-.087,-.053,.014])b.disk('tint',cx,y+top+h,cz,rad+.006,.017,slant,0x4b4137,16);
 if(!tall)shadeBox(b,x,y,z,1.758,1.416,-.437)
}
export function vergePlanting(b,push){
 const r=rng(5421013);
 function shrub(x,z,h,w,y=H(x,z)){push(x,z,5,h,w,y-.044,false)}
 for(const [x,z,,,,,bed] of gateRoots){
   if(bed!=='square')continue;
   const y=H(x,z);
   for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
     if(!i&&!j)continue;
     const [u,v]=point(x,z,-.437,i*.303+(r()-.5)*.039,j*.454);
     shrub(u,v,.359+r()*.104,1.317+.25*r(),y)
   }
 }
 for(let j=0;j<17;j++){
   const x=769.47+.196*j;
   for(let k=0;k<3;k++){
     const z=34.612+.557*k+.143*r()-.077*j;
     if(D.surface(x,z,1)!=='grass')continue;
     shrub(x,z,k===0?.519+.14*r():1.687+.271*r(),k===0?1.34:.948)
   }
 }
 for(let i=0;i<42;i++){
   const x=216.73+.433*i,z=-102.975+.183*(x-216.73)+.235*r();
   if(D.surface(x,z,1)==='grass')shrub(x,z,.473+.137*r(),1.62+r()*.271)
 }
}
