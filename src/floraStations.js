import {gateChanges,gateRoots,newStakes,vergePlanting} from './floraGates.js';
import {eastBorder} from './floraVerge.js';
import {secondTree,mingde,southGarden,upperVines} from './floraEast.js';
import {southBend} from './floraBend.js';
import {lakeside,slopeOrchard} from './floraLakes.js';
import {palmAxis} from './floraPalms.js';
import {lakeGarden,guyWires} from './floraLane.js';
// Corrections from the public SUSTech panoramas. Positive IDs are 2022/04,
// negative IDs 2021/06. Roots already carrying paving, staking or root collars
// stay put. Heights, habit and single-view positions are estimates.
import {T,D,H,TAU,col,point,rng} from './base.js';
import {Batch} from './geom.js';
const grid=(x,z)=>Math.round(x*10)*100000+Math.round(z*10);
const readings=[
 // April 2022, 899. Keep the recessed colonnade and stair of Lychee 1
 // open to the intersection. Remove the duplicated district/terrain pair.
 [23.07,-749.31,899,-1],[22.023,-748.01,899,-1],
 [13.433,-750.24,899,10,4.11,.678],
 [29.167,-752.735,899,10,4.301,.59],
 // Looking up Lixin from 1000 the planted edge has fine young crowns.
 // The isolated mature tree is much further uphill at the fork at 688.
 [-84.15,-482.82,1000,10,3.23,.68],
 [-89.06,-489.33,1000,11,4.323,.732],
 [-94.49,-475.94,1000,10,3.614,.631],
 [-99.39,-482.45,1000,10,3.899,.651],
 [-104.43,-489.15,1000,10,4.122,.719],

 ...mingde,...gateChanges,
 // 202204 east, north and west verges. The existing guyed tree at
 // Station 957 remains attached to the anchor model in gateways/north.
 [-491.10,-550.02,957,-1,0,0],
 [-497.753,-549.493,957,0,6.15,.724],
 [-505.90,-549.18,957,0,6.308,.888],
 [276.10,-1171.65,856,10,3.946,.691],
 // Clear the sheltered spot on the south bend. The photographed crowns
 // sit either side of the roof, behind the waiting benches.
 [-477.27,327.23,31,1,8.308,1.104,-480.65,325.133],
 [-471.21,332.67,31,1,8.121,.967,-472.272,332.77],
 [-463.54,323.8,31,1,6.751,.908,-467.74,318.989],
 [-462.18,337.41,31,10,5.921,1.064],
 [-489.33,301.74,31,10,6.703,.997,-491.074,301.588],
 [-490.01,296.34,31,0,7.745,.874],
 [-350.96,30.76,55,1,11.934,1.052,-351.74,31.141],
 [-346.03,14.38,55,10,6.843,.964],
 [-358.06,26.85,55,0,7.044,.891],
 // North station 286 shows young, recently braced trees on the grass
 // next to the end of the bike path. Palms and red flowers are opposite.
 [442.15,9.42,286,10,6.882,.908,446.026,7.763],
 [449.90,5.67,286,10,5.706,.729,453.335,4.612],
 [457.57,2.18,286,10,6.553,.848,459.829,1.527],
 [449.33,19.59,286,4,11.012,.842,451.08,20.99],
 [456.79,16.06,286,4,10.418,.862,456.81,19.081],
 [463.70,13.05,286,0,8.246,.923,463.7,15.66],

 // 202204. The sign at 168 sits behind sparsely foliated young trees.
 // The stair at 126 has small trees below and a continuous hedge above.
 [-302.931,81.873,168,10,6.249,0.81],
 [-311.954, 94.728, 168, 10, 12.706, .92,-312.663,95.714],
 [-313.941, 97.56, 168, 11, 7.75, 0.715,-314.182,98.27],
 [-315.12, 99.24, 168, 10, 7.371, 0.752],
 [-267.27,194.16,126,-1,0,0],
 [-264.28,247.09,123,10,6.597,.861],
 [-268.83,255.25,123,10,7.114,.906],
 [-273.356,208.812,126,10,5.277,0.697],
 [-274.83,214.954,126,11,6.743,0.755],
 [-294.335,276.549,117,2,8.232,0.913],
 [-296.194,272.191,117,10,6.723,0.871],
 [-312.577,297.729,117,11,9.92,0.963],
 // Yidan's east bank, station 86. The smaller inland tree is owned by
 // the canal module. Both support frames follow the revised root centres.
 [-137.67,-16.96,86,10,6.841,.821,-137.67,-14.82],
 [-141.34,-15.90,86,2,8.33,1.11],
 [-141.87,-20.27,86,2,8.33,1.11,-141.34,-15.90],
 [-137.41,-8.81,86,1,7.79,.986],
 [-137.94,-25.11,86,11,7.356,.981],
 // 2022/04 912–916. East pavement of Mingde Road is open between the
 // stadium facade and the curb. Keep the opposite row, hedges and vines.
 [272.40,-494.41,913,-1],[271.56,-486.30,913,-1],[270.72,-478.20,913,-1],
 [270.52,-471.32,914,-1],[271.30,-463.21,914,-1],[272.08,-455.10,914,-1],
 [272.87,-446.98,915,-1],[276.14,-426.74,915,-1],[277.62,-418.73,916,-1],
 // 238 looks north from the gate. Keep the surveyed shore footings and
 // widen the layered crowns visible to the right of the bridge.
 [-41.649,460.777,238,1,10.48,1.271],[-33.56,455.938,238,2,8.224,1.42],
 [-30.465,437.982,238,1,8.666,1.283],
 [-48.31,434.11,238,1,7.884,1.115],
 // 202204 567 towards the sports centre. Reverse views 607–612 establish
 // the two groups of curved coconut palms and the intervening young trees.
 [-83.40,-185.44,611,10,5.812,.892],
 [-79.48,-192.59,611,10,5.843,1.039],
 [-75.34,-200.00,611,10,5.619,1.023],
 [-70.95,-206.87,567,-1],[-66.56,-213.74,567,-1],[-62.17,-220.61,567,-1],
 [-57.78,-227.48,609,10,5.814,.951],
 [-53.40,-234.34,609,10,6.307,.944],
 [-47.73,-241.46,609,10,5.617,.876],
 [-42.11,-247.37,608,-1],[-36.50,-253.28,608,-1],
 [-30.89,-259.19,607,-1],[-24.19,-265.59,607,-1],
 [-17.40,-270.10,607,12,5.381,1.024],[-10.61,-274.61,607,10,6.573,.873],
 [-17.55,-257.63,607,10,8.841,1.115],[-22.65,-252.90,608,10,7.883,1.153],
 // x, z, photo, replacement botanical form (-1 for open paving), h, spread.
 // Panoramas 1001, 688, 686. The large paved courts have tree pits only
 // behind the sight lines of the entrances. Keep their existing raised beds.
 [-66.02,-446.76,1001,-1],[-51.53,-450.28,1001,-1],[-69.53,-466.83,1001,-1],
 [-45.10,-460.35,1001,-1],[-37.21,-462.60,1001,-1],[-75.52,-472.35,1001,10,2.85,.631,-81.74,-479.74],
 [-102.23,-509.2,688,-1],[-97.96,-502.26,688,-1],[-93.96,-495.85,688,-1],
 [-90.873,-521.837,688,5,.657,.827],[-93.602,-534.878,688,5,.754,.945],
 [-83.31,-529.302,688,5,.782,1.043],[-74.658,-526.714,688,5,.817,.993],
 [-70.82,-527.487,688,5,.612,.914],[-63.915,-512.971,688,1,6.924,1.061],
 [-116.69,-537.75,686,-1],[-120.29,-545.06,686,-1],
 // 594–596. Replant the narrow row from two views and
 // remove the extra broad crown over the waterside paving.
 [-18.30,-413.28,595,-1],[-23.38,-419.65,595,-1],[-13.21,-406.91,595,-1],
 [-8.98,-412.84,595,-1],[-8.13,-400.54,596,-1],
 // 543. The line between the lake access and the road has several slim stems.
 [94.90,-327.40,543,1,5.612,.831],[86.66,-329.15,543,1,5.327,.913],
 [-317.75,451.31,230,-1],[-57.53,-455.8,1001,-1],
 [-296.03,475.75,-19,10,6.12,.764,-296.254,475.545],
 [-290.52,481.77,-19,11,4.67,.717,-290.795,481.518],
 [-302.079,475.742,-19,11,5.874,.843],[-304.742,478.791,-19,10,6.384,.971],
 [-289.555,496.711,-19,10,5.813,.913],[-287.237,493.098,-19,10,5.317,.735],
 [-403.637,295.141,184,10,5.676,.911],[-405.48,298.67,184,11,6.884,.949],
 [-312.34,457.41,230,-1],[-325.79,456.98,230,-1],
 [-63.53,-461.32,1001,-1],[-47.98,-468.62,1001,-1],
 [-141.781,-34.03,85,10,4.66,.56],[-153.831,-34.527,85,10,8.453,.616],
 [-153.696,-48.531,85,10,14.976,1.217],[-138.2,-33.25,85,10,5.84,.678],
 [-148.971,17.77,141,11,7.46,1.016],
 [-197.32,187.732,103,11,4.973,1.174],
 [-190.007,185.932,103,13,4.983,1.364],
 [-188.35,184.985,103,10,6.92,1.115],
 [-184.94,186.53,101,0,7.244,.968],
 [-146.627,263.832,-53,11,5.01,1.024],
 [-141.609,264.502,-53,11,4.884,1.154],
 [-132.47,266.205,-53,11,4.848,1.104],
 [-324.593,112.737,169,1,6.77,.981],
 [-315.999,101.342,169,11,5.868,1.085],
 [106.99,-336.46,543,1,4.874,1.056],
 [-103.714,-210.513,566,1,8.53,1.031],
 [-116.91,-200.62,566,10,4.69,.709],
 // The western lawn is occupied by a silver fan palm.
 [-125.07,-201.86,566,12,8.836,.842,-119.4,-193.8],
 [-26.101,152.474,397,10,5.78,.711],
 [-19.602,157.623,397,11,3.391,.629],
 [-13.102,162.772,397,10,5.816,.758],
 [-6.603,167.921,403,11,6.407,.784],
 [6.396,178.22,403,10,6.671,.902],
 [12.896,183.369,403,10,6.501,.817],
 [-37.325,233.406,405,-1],
 [-50.324,223.107,405,10,7.451,1.179,-52.678,224.936],
 [-30.826,238.555,405,10,6.477,1.178,-34.436,240.47]
];
const measured=new Map(readings.map(a=>[grid(...a),a]));
// x, z, photo, type, height, spread, support, optional finished pavement height.
const newRoots=[
 [37.337,-746.647,899,1,8.468,1.086],
 [38.302,-750.638,899,1,8.081,1.203],
 // 168. A belt of dark lower evergreen leaves is visible behind the
 // taller young trunks. The second species and its setback are estimates.
 [-313.313, 94.378, 168, 1, 6.402, 0.614],
 // Road 286. Full crowns inland of the royal palms, with a clipped
 // understory and strips of bedding flowers added in floraVerge.
 [448.953,23.363,286,1,9.246,.87],
 [454.576,20.913,286,1,7.951,.91],
 // South-east lawn of the second lecture complex. The public entrance
 // photograph shows a full dark-green crown overlapping the English sign.
 [...secondTree,117,1,10.254,.938],
 [-303.46,298.582,117,2,9.216,1.078],
 // April 2022, 123. Sparse young ash-like trees on the riverside verge
 // seen from the edge of the lawn and one guyed, fuller specimen.
 [-250.142,242.284,123,10,7.464,.953],
 [-256.025,243.747,123,2,8.321,.815,'stake'],
 [-259.798,242.581,123,10,6.117,1.085],
 [-259.961,245.482,123,10,5.885,.796],
 [-260.538,250.846,123,10,6.345,.866],
 [-256.834,247.441,123,10,6.872,.833],
 [-259.162,248.067,123,10,6.072,.886],
 // 520. A broad, copper-flushing crown at the pavement corner. Single
 // station projection, at grade relative to the campus grass strip.
 [373.132,-159.544,520,0,6.121,1.035,'stake'],
 [-71.817,-208.749,567,14,11.782,.962],[-68.293,-212.252,610,14,9.294,.958],
 [-65.324,-216.498,610,14,9.961,1.053],[-63.718,-219.347,610,14,9.398,1.011],
 [-61.720,-222.688,610,14,8.702,1.058],[-59.762,-225.258,610,14,7.414,.984],
 [-42.551,-248.139,608,12,5.183,1.113],[-41.842,-249.672,608,12,5.596,1.044],
 [-41.687,-251.149,608,12,6.151,1.017],[-39.046,-254.381,608,14,6.314,.915],
 [-35.456,-256.663,608,14,7.443,1.054],[-33.936,-258.641,608,14,7.127,.917],
 [-31.402,-260.52,607,14,6.672,.975],[-30.347,-262.082,607,14,7.156,.873],
 [-28.834,-263.457,607,14,7.641,1.073],[-28.138,-264.822,607,14,6.862,1.051],
 [-26.568,-265.816,607,12,5.624,.993],[-23.106,-267.651,607,12,5.471,1.047],
 // 688. The right hand lawn carries a high central tree and the smaller
 // shrubs and pruned saplings beside the fork in the walking route.
 [-81.43,-502.13,688,1,11.56,.955],[-84.835,-500.61,688,10,4.338,.964],
 [-77.62,-501.128,688,10,4.955,.834],[-76.14,-497.728,688,11,4.236,.775],
 [-128.042,-515.484,686,1,8.724,.923,'stake'],
 // Healthy crowns on the west gate. Positioned inside the two planting beds.
 [-210.367,205.234,105,10,8.122,1.089],[-208.623,206.047,105,10,7.73,.866],
 [-205.63,201.663,105,1,7.753,.921],[-206.418,205.252,105,10,6.652,1.113],[-212.067,214.162,105,1,8.83,1.041],
 [-210.27,217.97,105,1,9.034,1.128],
 [-81.21,417.97,347,0,4.711,1.172],
 [-78.41,416.29,347,0,5.614,1.142],
 [-76.18,414.83,347,0,5.882,1.16],
 // 628 and 141 cross the same two foreground stems.
 [-150.887,38.184,628,10,7.477,.958,'court'],
 [-149.21,27.829,141,10,7.464,.967,'court'],
 [-146.33,34.193,628,10,7.278,.813,'court'],
 [-68.36,199.59,373,10,7.667,1.052],
 [-46.97,235.06,405,10,4.993,1.461,'island',22.242],
 [-32.267,229.748,405,10,7.19,.924,null,22.205],
 [-44.655,220.208,405,10,7.374,.911,null,22.205],
 // 100 & 101, classified by the local paving edge and the shared entrance.
 [-171.393,185.436,101,1,7.345,.87],
 [-162.87,184.06,101,1,10.21,1.051],
 [-160.89,178.73,100,1,9.64,1.153],
 [-157.497,176.32,100,1,8.526,.951],
 [-26.58,-421.654,594,10,6.35,.811,'cord'],
 [-22.752,-416.853,594,10,6.88,.862,'cord'],
 [-18.923,-412.052,595,10,7.45,.954,'cord'],
 [-15.095,-407.251,595,10,6.71,.867,'cord'],
 [-11.267,-402.45,596,1,6.48,.917,'cord'],
 [90.931,-328.091,543,10,5.306,.902],[97.93,-327.119,543,11,4.503,.681],
 [117.897,-336.375,543,0,5.513,1.176],
 [-117.842,-196.321,566,10,5.226,.827,'stake'],
 [-123.24,-190.673,566,1,8.312,.845],
 [-129.648,-195.301,566,0,5.669,.87],
 [-138.53,-199.871,566,10,6.678,.831],
 [-129.34,-199.972,566,11,5.93,.818],
 [-104.393,-204.394,566,1,5.827,.741,'stake'],
 ...slopeOrchard,
 ...gateRoots,
 // 2019-07-23 5336×2998 campus aerial and 2022/04 stations 607,608.
 // The southeast bank is forest, without the continuous opening that the
 // automatic 3D paving setback left at the high retaining wall.
 [-11.412,-159.706,607,1,10.441,1.132],
 [4.325,-179.462,607,2,9.861,1.233],
 [6.117,-184.206,607,1,10.252,1.144],
 [13.406,-196.162,607,3,9.378,1.213],
 [16.105,-200.376,607,2,8.782,1.147],
 [18.544,-204.742,607,1,10.461,1.113],
 [20.984,-209.107,607,0,11.266,1.166],
 [24.632,-212.765,607,1,7.883,1.114],
 [26.036,-217.737,607,3,10.548,1.071],
 [28.31,-221.621,607,2,9.376,1.205],
 [30.509,-224.389,607,0,9.712,1.137],
 [39.887,-237.439,607,1,9.015,1.196],
 [41.698,-244.49,607,2,11.831,1.011],
 [44.224,-248.805,607,1,9.487,1.112],
 [-207.047,202.963,105,10,7.93,.943]
];
function fieldRecord(x,z,t,h,width){
 const hit=measured.get(grid(x,z));
 if(hit?.[2]===916&&H(264.83,-477.23)>=36.4)return;
 if(hit&&Math.abs(hit[0]-x)<.06&&Math.abs(hit[1]-z)<.06)return hit;
 if(t===5||t===4)return;
 const bank=lakeside(x,z,t,h,width);if(bank)return bank;
 // Trained young rows in the waterfront plaza and quadrangles. These locations
 // already use individual anchors, gratings, or braces in the corresponding site.
 if(x>=-194.1&&x<=-146.8&&z>256&&z<263.82&&h>5)
  return [x,z,-53,11,h*.715,width*1.21];
 if(x>-429&&x< -388&&z> -479&&z< -425&&h<8.14){
  const type=t===3?10:t===1&&h>5.7?11:10;
  return [x,z,-686,type,h*(t===3?.799:.972),width*(type===11?.954:.866)];
 }
 if(x> -102&&x<97&&z>75&&z<245){
   const u=.78382167*(x+48.861)+.62098599*(z-124.45);
   const v=.62098599*(x+48.861)-.78382167*(z-124.45);
   if(Math.abs(v+7.832)<.116)return [x,z,403,Math.sin(2.543*u)>0?10:11,h*.91,width*1.14];
   if(Math.abs(v+78.238)<.116)return [x,z,405,10,h*.984,width*1.13];
 }
}
function stakes(b,x,y,z,offset){
 const stakeY=y+1.91;
 for(let i=0;i<3;i++){
   let a=offset+i*TAU/3,c=Math.cos(a),s=Math.sin(a);
   let v=[x+c*.83,y-.044,z+s*.83],tip=[x+c*.067,stakeY,z+s*.067];
   b.rod('white',v,tip,.0377,0xcab497,8,.848);
   for(let k=0;k<3;k++){
     let f=.79+k*.041;
     b.rod('tint',[x+c*(.83-.763*f),y-.044+1.954*f,z+s*(.83-.763*f)],
      [x+c*(.83-.763*(f+.011)),y-.044+1.954*(f+.011),z+s*(.83-.763*(f+.011))],.039,0x575348,8)
   }
 }
 b.disk('tint',x,stakeY-.065,z,.135,.093,offset,0x675643,12)
}
function island(b,x,y,z){
 const a=-.6824237,w=1.697,d=3.78,r=rng(5509);
 b.box('tint',x,y+.017,z,w,.046,d,a,0x54462e);
 for(let sign of [-1,1]){
   let p=point(x,z,a,sign*(w*.5-.062),0);
   b.box('white',p[0],y+.029,p[1],.117,.086,d,a,0xb7ab92);
   p=point(x,z,a,0,sign*(d*.5-.062));
   b.box('white',p[0],y+.029,p[1],w-.23,.086,.117,a,0xb7ab92)
 }
 const greens=[0x788036,0x8a9346,0x737f36,0x86904e,0x6f752c];
 for(let i=0;i<81;i++){
   const u=(r()-.5)*1.185,v=(r()-.5)*3.181,p=point(x,z,a,u,v);
   if(Math.hypot(u,v)<.212)continue;
   const h=.073+r()*.078;
   b.oval('tint',p[0],y+.014+h*.638,p[1],.103+r()*.162,h,.109+r()*.141,a+r(),greens[Math.floor(r()*greens.length)],6,true)
 }
 stakes(b,x,y,z,.821)
}
export function photoPlanting(group){
 const g=new T.Group();group.add(g);
 const b=new Batch('现场树池与支撑',g,142);
 const records=D.plantingNotes=[];
 function revise(x,z,t,h,w,y){
   const rule=fieldRecord(x,z,t,h,w);
   if(!rule)return;
   const [,,key,to,size,spread,movedX,movedZ]=rule;
   records.push({key,x,z,from:t,to,size,spread,movedX,movedZ,river:key===238&&z>437?y+.048:undefined});
   return rule
 }
 function install(push,trees){
   lakeGarden(g,b);
   for(const [x,z] of [[-491.074,301.588],[446.026,7.763],[453.335,4.612],[-165.622,339.16],[-161.292,335.72],[232.428,-111.296]]){
      if(trees.some(t=>Math.hypot(t.x-x,t.z-z)<.053))stakes(b,x,H(x,z),z,x*.781)
   }
   // The five royal palms and the evergreen behind the inscription, station
   // 347. The collar follows the actual sweep of the stem, including nursery
   // yaw and unequal radial growth. Two straps pinch the rods over a wrap.
   for(let [x,z,sl] of [[-90.85,419.38,.477],[-88.47,417.27,.473],[-86.22,416.31,.466],[-84.12,415.8,.459],[-82.93,414.85,.467],[-72.5,416.45,.179]]){
     const k=trees.find(t=>Math.hypot(t.x-x,t.z-z)<.01);if(!k)continue;
     const royal=k.t===4;
     const az=k.variation*TAU,c=Math.cos(az),s=Math.sin(az),h=sl*10;
     const local=palmAxis(h,k.variation>=.21&&k.variation<=.74);
     const spread=.021*Math.sin(k.variation*58.731+4.61);
     const dx=local.x*k.s*k.scaleX*(1+spread),dz=local.z*k.s*k.scaleX*(1-spread);
     const u=x+(royal?dx*c+dz*s:0),v=z+(royal?-dx*s+dz*c:0);
     const top=k.y+h*k.s;
     const radius=(royal?.163+.024*Math.sin(h*.523):.242)*k.s*k.scaleX+.014;
     const reach=royal?1.858:1.325;
     for(let i=0;i<3;i++){
       const theta=TAU*i/3+.612+x*.113,rx=Math.cos(theta),rz=Math.sin(theta);
       const a=x+reach*rx,d=z+reach*rz;
       const start=[a,H(a,d)-.074,d],point=[u+radius*rx,top,v+radius*rz];
       b.rod('white',start,point,.0373,0xa49d91,8,.852);
       b.rod('tint',point,[point[0]-.012*rx,top+.137,point[2]-.012*rz],.043,0x816343,7);
       b.rod('tint',start,start.map((n,j)=>n*.91+point[j]*.09),.041,0x756a57,7)
     }
     b.disk('tint',u,top,v,radius,.167,0,0xa98760,16);
     for(let dh of [-.059,.053])b.disk('tint',u,top+dh,v,radius+.024,.03,.1,0x735040,16)
   }
   for(let [x,z,key,t,h,w,bed,finished] of newRoots){
     const y=finished??H(x,z);
     if(!Number.isFinite(y))continue;
     push(x,z,t,h,w,y-.047,true);
     records.push({key,x,z,from:null,to:t,size:h,spread:w,bed});
     if(bed==='cord')guyWires(b,x,z,h);
     if(bed==='largeSupport'||bed==='square')newStakes(b,x,y,z,bed,trees[trees.length-1]);
     if(bed==='stake')stakes(b,x,y,z,x*.7);
     if(bed==='island')island(b,x,y,z);
     if(bed==='court'){
       b.disk('tint',x,y+.008,z,.401,.027,0,0x63523e,22);
       b.disk('tint',x,y+.026,z,.348,.016,0,0x3b3426,22)
     }
     b.contact(x,y+.009,z,h*.295,h*.267,x-z)
   }
   // Broad, clipped planting bed beside the College 11 plaza. Its outline
   // matches the change in grade. Do not occupy the walking surface.
   const r=rng(110688);
   for(let j=0;j<24;j++)for(let i=0;i<2;i++){
     const x=-87.05+j*.468+r()*.135,z=-500.067-(x+87.05)*.444+i*.433+.094*r()+.315*Math.cos(j*.246);
     if(D.surface(x,z,1)!=='grass')continue;
     if(Math.hypot(x+81.43,z+502.13)<.511)continue;
     push(x,z,5,.518+.121*r(),1.361+.41*r(),H(x,z)-.05,false)
   }
   southBend(push,records);
   southGarden(g,b,push);
   upperVines(g,push);
   eastBorder(g,push);
   vergePlanting(b,push);
   b.flush()
 }
 return {revise,install}
}

