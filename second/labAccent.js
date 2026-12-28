// SUSTech public VR 16 (east portico) and 17 (north gallery). Visual
// joinery only. lab.js and labRooms.js own the sections and physics.
import {main,third,base,cz as Z,P,labEast as E} from './frame.js';
import {edge,stairEdge,porchColumns,portalZ,entryFlights,entrySteps,entryLanding,entryRails} from './labShell.js';

const steel=0x292d32,stainless=0x868984,black=0x191e22;
export function labAccent(k){
 portico(k);
 northGallery(k);
 serviceLights(k);
 stairTrim(k);
}

// Cladding and paired stainless uprights over the surveyed east flights.
function portico(k){
 const f=stairEdge(k),front=edge(k),ceiling=third-.289;
 const [out,inside,height]=entryLanding;
 // The finish beneath the projecting slab is plain plaster in VR 16_l.
 const y0=ceiling-.013,zN=-61.55,zS=-18.113;
 k.face('lime',[47.844,y0,zN],[E(zN),y0,zN],[E(zS),y0,zS],[47.844,y0,zS],
    0xdad7cf,k.uv(3.64,16.42));
 k.face('granite',f.at(-5.316,height+.003,out-.003),f.at(5.348,height+.003,out-.003),
   f.at(5.348,height+.003,inside+.003),f.at(-5.316,height+.003,inside+.003),0xebeae6,k.uv(4.448,(out-inside)/2.4,.124,0));
 for(const [low,high,y,Y] of entryFlights){
  const dh=(Y-y)/entrySteps,step=(low-high)/entrySteps;
  for(let j=0;j<entrySteps;j++){
   const top=y+(j+1)*dh,d=low-step*j;
   // The original slip strip projects 7 mm above the granite nosing.
   k.face('granite',f.at(-5.316,top+.002,d),f.at(5.348,top+.002,d),
    f.at(5.348,top+.002,d-step),f.at(-5.316,top+.002,d-step),0xebeae6,
    k.uv(4.448,step/2.4,.124,j*.25));
   f.side('granite',-5.316,5.348,top-dh,top,d+.002,0xd2d1cb,k.uv(4.448,dh/2.4,.124,j*.25));
   f.box('edge',.016,top-.018,d+.005,10.663,.012,.011,0xaaa497);
  }
  // Stone courses remain level across the slope and the landing.
  for(const sign of [-1,1])for(const wall of [-1,1]){
   const u=sign*5.457+wall*.17;
   const floor=p=>wall===sign?-.066:y+(Y-y)*p-.164;
   const top=p=>y+(Y-y)*p+.62;
   const pt=(p,h)=>f.at(u,h(p),low+(high-low)*p);
   const tex=(p,h)=>[(8.574-low+(low-high)*p)/2.4,h(p)/2.4];
   const [l,r]=wall===1?[0,1]:[1,0];
   k.face('granite',pt(l,floor),pt(r,floor),pt(r,top),pt(l,top),
    0xd7d4cc,[...tex(l,floor),...tex(r,floor),...tex(r,top),...tex(l,top)]);
  }
  for(const sign of [-1,1]){
    const u=sign*5.457,r=.636+.064*Math.hypot(1,(Y-y)/(low-high))+.003;
    k.face('granite',f.at(u-.181,y+r,low),f.at(u+.181,y+r,low),f.at(u+.181,Y+r,high),
      f.at(u-.181,Y+r,high),0xf5f1e8,k.uv(.151,(low-high)/2.4,.049,.017));
  }
 }
 for(const side of [-1,1]){
  const u=side*5.457,r=height+.703;
  k.face('granite',f.at(u-.181,r,out),f.at(u+.181,r,out),f.at(u+.181,r,inside),
    f.at(u-.181,r,inside),0xf5f1e8,k.uv(.151,(out-inside)/2.4,.049,.017));
  for(const wall of [-1,1]){
   const x=u+wall*.166,y=wall===side?-.066:1.475;
   const [l,r]=wall>0?[out,inside]:[inside,out];
   k.face('granite',f.at(x,y,l),f.at(x,y,r),f.at(x,2.18,r),f.at(x,2.18,l),
     0xd7d4cc,k.uv((l-r)/2.4,(2.18-y)/2.4,(8.574-l)/2.4,y/2.4));
  }
 }
 entranceMetal(k,f);
 // Recessed circular panel and narrow collars at the column heads.
 const [cx,,cz]=front.at(0,0,-4.231);
 k.beam('edge',[cx,ceiling-.136,cz],[cx,ceiling-.099,cz],2.062,0x888379,1,48);
 k.beam('paint',[cx,ceiling-.14,cz],[cx,ceiling-.137,cz],1.984,0xd2cfc3,1,48);
 for(const [x,,z] of porchColumns(k)){
  k.beam('edge',[x,ceiling-.101,z],[x,ceiling-.089,z],.734,0x504d48,1,26);
  k.beam('lime',[x,ceiling-.104,z],[x,ceiling-.083,z],.561,0xe8e4dc,1,26);
 }
 for(let i=-6;i<=6;i++)front.box('edge',3.446*i,10.167,.075,.011,2.44,.011,0xbebcb5);
 const l=(zS-portalZ)/front.s,r=(zN-portalZ)/front.s;
 front.box('edge',(l+r)/2,ceiling-.915,-.097,r-l-.044,.042,.041,0xc7c1b6);
 // Steel cover plates and upper mullion joints, outside the door sweeps.
 const entry=k.axis(47.843,Z+6.307,47.843,Z-6.307);
 for(const u of [3.607,5.407,7.207,9.007]){
  entry.box('rail',u,main+2.723,.117,.132,.187,.058,0x465655);
  entry.box('edge',u,main+4.55,.073,.108,.128,.046,0x667371);
 }
}

// On the landing the lower satin band, narrow grip and paired uprights
// are resolved independently in 16_l. Only the outer guard has infill.
function entranceMetal(k,f){
 const [middle,outside]=entryRails,[out,inside,height]=entryLanding;
 for(const [low,high,y,Y] of [...entryFlights,[out,inside,height,height]]){
  const length=low-high,rise=Y-y,angle=Math.atan2(rise,length);
  const at=(q,h)=>f.at(middle,y+rise*q+h,low-length*q);
  const strap=(u,h,w,t,colour)=>k.shape('rail','box',
   f.at(u,(y+Y)/2+h,(low+high)/2),[w,t,Math.hypot(length,rise)+.019],
   colour,f.a,angle);
  strap(middle,.849,.066,.069,stainless);
  strap(middle,.815,.061,.009,0x606764);
  strap(middle,1.071,.049,.033,0x717977);
  strap(outside,1.076,.067,.041,0x959c99);
  strap(outside,.745,.034,.029,0x464f4d);
  const count=rise?4:2;
  for(let i=0;i<=count;i++){
   const q=i/count,h=y+rise*q,d=low-length*q;
   if(!rise&&i!==1)continue;
   const n=entrySteps;
   // Pairs straddle the post centre and meet the projecting grip.
   for(const sign of [-1,1]){
    const v=d+sign*.054;
    const a=rise?y+Math.max(0,Math.min(n,1+Math.floor((low-v)/length*n)))*rise/n:y;
    const z=h+1.066-sign*.054*Math.tan(angle);
    f.box('metal',middle,(a+z)/2,v,.032,z-a+.036,.031,0x565d5b);
    f.box('rail',middle,a+.012,v,.068,.026,.071,0x797f7a);
   }
   f.box('edge',middle,h+.846,d,.079,.047,.147,0x777c75);
   f.box('rail',outside,h+.726,d,.049,.675,.043,0x474e4d);
   f.box('edge',outside+.038,h+.677,d,.177,.05,.055,0x646a65);
  }
  const n=Math.ceil(length/.123);
  for(let j=0;j<n;j++){
   const q=(j+.5)/n;
   f.box('rail',outside,y+rise*q+.889,low-length*q,.016,.362,.026,0x505852);
  }
  if(rise){
   const end=y<1?0:1;
   k.beam('rail',at(end,.852),at(end,1.069),.018,0x9c9d96,1,8);
  }
 }
}

// The rear view of VR 17 shows a recessed white cabinet, and below it a
// separate small red box set forward from the wall. The opening ends at X 39.10.
function northGallery(k){
 const z=Z-6.307+.11,f=k.axis(0,z,1,z),x=40.149,y=main+1.374;
 f.box('edge',x,y,.014,.744,1.109,.034,0x4a4944);
 f.box('metal',x,y,.039,.725,1.085,.025,0xb4b4ae);
 f.box('edge',x,y,.056,.666,1.04,.017,0x6a6961);
 f.box('paint',x,y,.069,.648,1.022,.011,0xeee7dd);
 k.print(f,x,y,.076,.647,1.019,'','','hydrant');
 k.print(f,x,y+.071,.08,.455,.204,'消火栓','FIRE HYDRANT','hydrant');
 k.print(f,x,y-.236,.08,.348,.13,'火警 119','','hydrant');
 // Small round red inspection emblem above the bilingual lettering.
 k.beam('paint',f.at(x,y+.284,.078),f.at(x,y+.284,.084),.052,0x8a3028,1,16);
 k.beam('paint',f.at(x,y+.284,.085),f.at(x,y+.284,.088),.039,0xddd0bc,1,16);
 f.box('paint',x,y+.282,.092,.014,.063,.01,0x8a3028);
 f.box('paint',x,y+.282,.092,.061,.014,.01,0x8a3028);
 f.box('rail',x-.278,y+.007,.086,.018,.129,.024,0x252e2e);
 for(const dh of [-.361,.361])f.box('rail',x+.333,y+dh,.069,.021,.112,.019,0x8a8985);
 for(const side of [-1,1])for(const dh of [-.511,.511])
  f.box('edge',x+side*.343,y+dh,.057,.017,.018,.021,steel);
 const box=x-.182;
 k.shadow(box,z+.216,main,.81,.633);
 f.box('paint',box,main+.36,.17,.447,.698,.284,0x982620);
 f.box('paint',box,main+.335,.322,.417,.607,.023,0xae2e25);
 f.box('edge',box,main+.713,.173,.478,.04,.329,0xde4538);
 f.box('rail',box,main+.78,.198,.167,.013,.024,0x682521);
 for(const side of [-1,1]){
  f.box('rail',box+side*.078,main+.751,.198,.012,.052,.024,0x8f2421);
  f.box('rail',box+side*.179,main+.022,.18,.051,.044,.255,0x402f2b);
 }
 k.print(f,box,main+.567,.335,.348,.091,'灭火器箱','','red');
 k.print(f,box,main+.119,.335,.319,.071,'火警 119','','red');
 f.box('rail',41.079,main+.34,.04,.449,.172,.058,0x25322c);
 k.print(f,41.079,main+.341,.071,.416,.14,'←  出口   EXIT','','exit');
 // A drain at the corner of the yellow pier is visible on the downward face.
 const x0=38.905,z0=-44.094;
 k.beam('edge',[x0,main+.001,z0],[x0,main+.006,z0],.065,0x827e74,1,14);
 for(let i=-2;i<=2;i++)k.box('rail',x0+i*.018,main+.007,z0,.007,.003,.091-Math.abs(i)*.014,black);
 // White light switch on the shadow face of the ochre pier in 17_l.
 k.box('edge',39.229,main+1.316,Z-4.409,.095,.101,.019,0xa6a395);
 k.box('paint',39.229,main+1.316,Z-4.419,.072,.077,.011,0xeeeae0);
 // 5.25 m gallery clearance below a 1.73 m deep upper floor (section E-05).
 const ceiling=main+5.25,outer=4.474,inner=6.211;
 for(const side of [-1,1]){
  const z0=Z+side*(outer+inner)/2;
  k.box('lime',31.82,ceiling+.781,z0,14.361,1.562,inner-outer,0xe0dfd7);
  k.box('edge',31.82,ceiling-.012,Z+side*6.117,14.354,.112,.185,0xb6b4aa);
  k.box('edge',31.82,ceiling-.021,Z+side*4.547,14.354,.056,.061,0xc6c3be);
  for(const x of [26.09,28.884,31.678,34.472,37.266]){
   const z=Z+side*5.372;
   k.beam('dark',[x,ceiling-.174,z],[x,ceiling+.006,z],.093,0x202227,1,14);
   k.beam('metal',[x,ceiling-.183,z],[x,ceiling-.166,z],.088,0x898882,1,14);
   k.beam('dark',[x,ceiling-.186,z],[x,ceiling-.179,z],.081,black,1,14);
   k.beam('soffitLamp',[x,ceiling-.189,z],[x,ceiling-.183,z],.059,0xe1d6c2,1,14);
   k.beam('edge',[x+.315,ceiling-.008,z],[x+.315,ceiling+.012,z],.027,0x9c948a,1,8);
  }
  k.box('edge',38.267,ceiling-.009,z0,.319,.032,.331,0xd4d1c5);
  for(let n=-5;n<=5;n++)k.box('rail',38.267+n*.023,ceiling-.027,z0,.009,.008,.256,0x726f65);
  for(const x of [26.101,29.226,32.352,35.477,38.603])
   k.box('edge',x,ceiling-.002,z0,.006,.008,1.519,0xb6b1a9);
 }
 // Fine control joint in the plaster beside the upper transoms.
 f.box('edge',34.794,main+3.137,.006,20.274,.012,.011,0x87857e);
 k.box('edge',28.824,main+3.137,Z+6.191,8.317,.012,.011,0x918e83);
}

// Alternating pairs of outward top-hung transoms on the orange service wall.
function serviceLights(k){
 const f=k.axis(24.643,Z+4.474,24.643,Z-4.474);
 // Preserve the fine horizontal reveals where the plaster crosses floor joints.
 for(const [level,overlap] of [[main,.271],[main+3.485,.012],[third,.303]]){
  f.side('lime',.01,8.938,level-overlap,level+.146,.106,0xc7653a,k.uv(3.6,.165));
  f.box('edge',4.474,level+.019,.132,8.933,.023,.008,0x9c4b31);
 }
 for(const [level,offset,width,ht] of [[base,1.661,1.434,.653],[main,1.696,1.33,.617],
   [main+3.485,1.696,1.33,.617],[third,1.964,1.354,.614]]){
  const isBase=level===base,lo=level+offset;
  // A second single sash appears in the front face of panorama 17. Only
  // its frosted exterior is reconstructed, leaving the wet-room wall intact.
  for(const bank of [0,1,2]){
   const north=bank===2,centre=bank===1;
   const u=centre?4.991:north?8.948-(isBase?2.031:level===third?1.932:1.913):8.948-(isBase?6.678:level===third?6.805:6.811);
   const w=centre?.981:north?width:(isBase||level===third?1.419:1.391);
   const h=centre?.642:north?ht:(isBase?.611:level===third?.648:.626);
   const y=centre?level+(isBase?1.364:1.544):lo+(north?0:isBase?.003:level===third?.004:.001);
   const pieces=north?2:1,open=isBase?.02:north?.126:.206;
   if(centre)f.box('dark',u,y+h*.5,.117,w+.045,h+.047,.045,black);
   f.box('metal',u,y+.011,.115,w+.06,.041,.148,0x5d5345);
   for(let j=0;j<pieces;j++){
    const c=u-w*.5+w/pieces*(j+.5),l=c-w/(2*pieces)+.022,r=c+w/(2*pieces)-.022;
    const top=y+h-.032,foot=y+.074;
    const depth=centre?.151:.107;
    const p=(q,s,d=0)=>f.at(q,top+(foot-top)*s,depth+open*s+d);
    if(centre||north){
     const tint=isBase?0x425054:centre?0xe5ebe8:0xc2cfce;
     k.face('paint',p(l,1,-.008),p(r,1,-.008),p(r,0,-.008),p(l,0,-.008),tint);
    }
    k.face('glass',p(l,1),p(r,1),p(r,0),p(l,0),0xdce6e7);
    for(const q of [l,r]){
     k.beam('rail',p(q,0),p(q,1),.023,0x303437,1,4);
     k.beam('metal',p(q,.74),f.at(q,foot+.021,.059),.009,0x777c7b,1,6);
    }
    f.box('rail',c,top,depth+.006,r-l,.055,.057,steel);
    f.box('rail',c,foot,depth+.003+open,r-l,.048,.053,steel);
   }
  }
 }
}

function stairTrim(k){
 const n=-1.691,s=1.709;
 const cap=(x,z,q,y,h,height=y===h?1.072:1.011)=>{
  const a=Math.atan2(h-y,Math.abs(q-z)),b=q>z?-P*.5:P*.5,len=Math.hypot(h-y,q-z);
  k.shape('rail','box',[x,(y+h)/2+height,Z+(z+q)/2],[len+.052,.078,.088],steel,b,0,a);
  k.shape('rail','box',[x,(y+h)/2+.107,Z+(z+q)/2],[len+.028,.054,.051],black,b,0,a);
  if(y===h&&height>1.05)for(const end of [z,q])k.box('rail',x,y+1.041,Z+end,.088,.132,.084,steel);
 };
 // The ground stair is a straight run one full flight west of the switchback.
 const stop=(base+main)*.5;
 const west=38.2035-.8255;
 cap(west,4.05,1.20,base,stop);
 cap(west,1.20,-1.37,stop,stop,1.011);
 cap(west,-1.37,-4.131,stop,main);
 cap(37.3775,-4.131,-4.497,main,main,1.011);
 cap(39.074,-3.668,n+.002,main,main);
 // The plaster cheek above the electrical-room wall follows the rising
 // stair and returns against the south pier. Faces are viewed from the west.
 const side=(z,y)=>[38.971,y,Z+z],leaf=0x93ad70;
 for(const [z,q,y,h] of [[-3.667,n,main+.07,main+.07],[n,s,main+.07,main+1.815],
    [s,4.371,main+1.815,main+1.815]]){
   k.face('lime',side(z,1.43),side(q,1.43),side(q,h),side(z,y),leaf,k.uv((q-z)/3.6,.85));
 }
 k.box('rail',37.349,main+1.054,Z-4.51,.14,.151,.091,steel);
 for(const [lo,hi] of [[main,main+3.49],[main+3.49,third]]){
  const mid=(lo+hi)/2;
  for(const sign of [-1,1]){
   cap(39.946+.8255*sign,n,s,lo,mid);
   cap(41.731+.8255*sign,s,n,mid,hi);
  }
  for(const x of [39.067,42.589])cap(x,s+.015,4.332,mid,mid);
  if(lo===main)for(const x of [39.071,42.53])cap(x,-4.32,n-.001,hi,hi);
  else cap(39.074,-4.301,n+.002,hi,hi);
 }
 // Blade ends and a flat cap visible in the near view of the light well.
 for(const y of [main,third])for(const side of [-1,1]){
  const z=Z+side*4.519;
  const right=y===main&&side===-1?37.333:38.993;
  k.box('rail',(24.6+right)/2,y+1.097,z,right-24.55,.075,.086,steel);
  k.box('rail',(24.6+right)/2,y+.108,z,right-24.585,.036,.053,steel);
 }
}
