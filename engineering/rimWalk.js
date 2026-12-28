// Outer path of the south wing. Centreline measured at the stonework, not
// at the lower GIS road. The section pinches at the rounded west corner.
// Keep the road's measured grade. Support the level garden with a retaining
// wall and join both existing crossings at their own heights.
import {Scurve,Souter} from './geometry.js';
import {rand} from '../science/kit.js';
import {G} from './frame.js';

const z0=136.55,arc=20.96*.6803,first=-55.01-arc;
const h=G+.004;        // Threshold raised slightly above the entrance slab.
const A=first+18.73,B=first+24.26, C=39.637,D=44.746;
// Match the red cycle crossing and the adjoining stone flight. The intermediate
// landing is kept clear for a person moving in either direction.
const apron=13.461, stair=5.183;
const blend=(a,b,t)=>a+(b-a)*t;
const length=(p,q)=>Math.hypot(p[0]-q[0],p[2]-q[2]);
const atHeight=([x,,z],y)=>[x,y,z];
const aisle=[
 [first,11.905],[first+5.47,14.214],[first+14.67,14.276],[first+30.02,14.201],
 [first+38.84,14.121],[first+46.13,13.125],
 [-arc,10.667],[0,9.265],[7.3,10.542],[18.94,11.261],
 [42.275,11.768],[91.68,13.29],[107.34,13.758],[118.91,13.66],[132.62,12.578]
];
function width(s){
 for(let i=1;i<aisle.length;i++){
   const [u,v]=aisle[i],[x,y]=aisle[i-1];
   if(s<=u)return blend(y,v,(s-x)/(u-x))
 }
 return aisle.at(-1)[1]
}
function profile(k){
 const sw=k.axis(...Souter[2],...Souter[3]),end=k.axis(...Souter[3],...Souter[4]);
 const corner=sw.L, angle=sw.s*end.c-sw.c*end.s,dot=sw.c*end.c+sw.s*end.s;
 const taper=4.584/width(corner);
 function point(s,d,y=h){
   if(s<=-arc)return [-d,y,z0+(s-first)];
   if(s<0){
     const t=1+s/arc,[x,z]=Scurve(t),theta=.6803*t;
     return [x-d*Math.cos(theta),y,z+d*Math.sin(theta)]
   }
   if(s<corner-.0001)return sw.at(s,y,d);
   if(s<=corner+.0001)return sw.at(corner+d*(taper-dot)/angle,y,d);
   return end.at(s-corner,y,d*taper)
 }
 return {point,corner,sw,end}
}
// Continuous UVs across turns. A small tangent-space inset makes the parallel
// ridges on the yellow strip read at foot level without thin triangle shimmer.
function finishes(k){
 const {mat}=k;
 const t=mat.cycle=mat.sand.clone();
 t.name='工学院 · 细粒沥青';
 t.roughness=.827;t.normalScale.set(.332,.332);
 const g=mat.clay=mat.sand.clone();
 g.name='工学院 · 陶土步道';g.roughness=.787;g.normalScale.set(.197,.197);
 const b=mat.routeTile=mat.northFlagstone.clone();
 b.name='工学院 · 纵向导盲条';b.roughness=.686;
 const original=b.onBeforeCompile;
 b.onBeforeCompile=function(s,renderer){
    original.call(this,s,renderer);
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
       #include <map_fragment>
       vec2 tStep=vMapUv*2.87;
       float aa=max(.00021,fwidth(tStep.y));
       float rib=abs(fract(tStep.y/.068)-.5);
       float relief=(1.-smoothstep(.001,.017,aa));
       float ramp=1.-smoothstep(.162,.27+aa*2.,rib);
       float tileEdge=1.-smoothstep(.004,.017+fwidth(tStep.x),abs(fract(tStep.x/.326)-.5));
       diffuseColor.rgb*=1.+(.21*ramp-.125-.24*tileEdge)*relief;
    `)
 };
 b.customProgramCacheKey=()=> 'engGuideRidges';
}
function retaining(k,A,B,style=0){
 const f=k.axis(A[0],A[2],B[0],B[2]),l=f.L;
 if(l<.01)return;
 const y=(u)=>{const [x,,z]=f.at(u,0);return k.Y(x,z)};
 const base=Math.min(-.29,y(0),y(l),y(l*.5))-.294;
 const hi=style===1?.108:.351;
 const rail=style!==1 && (style===2||style===3||base<-.995);
 const crest=rail?1.214:hi;
 // Face seams, reveals and a projecting sill cast an uninterrupted cap shadow.
 const n=Math.max(1,Math.round(l/2.831));
 for(let i=0;i<n;i++){
   const u=l*(i+.5)/n;
   f.box('pier',u,(hi+base)/2,-.039,l/n+.003,hi-base,.213,i%3===0?0xc5c7be:0xd0d0cb);
   f.box('matt',l*i/n,(hi+base)/2,.056,.059,hi-base,.034,0x979889);
   if(rail){
     f.box('matt',l*i/n,.732,-.029,.137,.998,.187,0xc9c6bb);
     f.box('trim',l*i/n,1.23,-.028,.183,.059,.218,0xd2d3cf);
   }
 }
 f.solid(l*.5,(base+crest)*.5,-.029,l+.02,crest-base,.161);
 f.box('matt',l*.5,hi,-.026,l+.019,.087,.317,0xddded8);
 if(rail){
   f.box('steel',l*.5,.481,-.033,l,.031,.055,0x777e7b);
   f.box('steel',l*.5,1.179,-.033,l+.06,.047,.076,0x696f6d);
   const posts=Math.ceil(l/.122);
   for(let j=0;j<posts;j++)f.box('steel',l*(j+.5)/posts,.826,-.033,.017,.702,.027,0x535e60)
 }
 k.under(k.far,()=>f.box('matt',l*.5,(base+hi)*.5,-.025,l+.02,hi-base,.2,0xc4c4be))
}
function walkSurface(k,frame){
 const {point:p,corner}=frame;
 const join=first+29.38;
 // Coordinates of planted strips, white entrance aprons and the red pad at the end.
 const breaks=[first+6.74,first+16.79,A,B,join,first+34.81,first+44.035,first+49.928,first+53.366,
  2.67,10.07,24.83,37.54,C,D,46.052,56.71,67,74.91,84,98.33,101.91,107.549,
  111.608,121.17,129.415,corner,corner+1.395,corner+4.74,corner+9.53,corner+14.17,corner+18.65,
  ...aisle.slice(0,-1).map(q=>q[0]),...Array.from({length:13},(_,i)=>-arc+i*arc/13)];
 const P=[...new Set(breaks)].sort((a,b)=>a-b);
 const ward=(s,limit)=>{
   const w=width(s),extra=s<-arc?Math.max(0,w-12.172):0;
   const inner=w-5.847-.462*extra,black=w-3.249-.17*extra,t=w-1.377+.046*extra;
   const strip=[0,.283,inner,inner+.104,black,black+.097,t,t+.374,w-.178,w];
   return strip.map(d=>Math.min(d,limit))
 };
 const cl=0xb76b58,granite=0xe2e0da;
 const base=[
     ['pier',0xcabeb1],['lawn',0xa2c686],['pave',0xdad8d0],
     ['cycle',0x56555c],['pave',0xa8a89e],['clay',0xea9c82],
     ['routeTile',0xffd487],['clay',0xe69c85],['pave',0xcac8be]
 ];
 const low=[0xbdb4a5,0x687533,0xb4b9ae,0x313037,0xb4ac98,cl,0xdfad6b,cl,0xbebdb4];
 function band(start,finish,i,d0,d1,e0,e1,mode){
   if(d1-d0<.001&&e1-e0<.001)return;
   let a=p(start,d0),b=p(start,d1),c=p(finish,e1),d=p(finish,e0);
   let [id,color]=base[i],far=low[i];
   if(i===1&&mode==='entrance'){id='gardenWalk';color=k.tint(0xf7faff,1.486);far=granite}
   if(i===1&&mode==='red'){id='brickRoad';color=0xf18e67;far=cl}
   if(start>=corner-.001&&i>2&&i<8){id='cycle';color=0x545257;far=0x313037}
   if(id==='cycle'||id==='clay'){
      const dim=(id==='clay'&&start<-arc?1.27:.968)+.031*Math.cos(.31*start);
      color=k.tint(color,dim)
   }
   const D=id==='gardenWalk'?2.451:id==='brickRoad'?1.966:id==='lawn'?4.165:2.87;
   const uv=id==='gardenWalk'?[a,b,c,d].flatMap(t=>[t[0]/D,-t[2]/D]):[start,d0,start,d1,finish,e1,finish,e0].map(x=>x/D);
   if(length(a,b)<.001){a=b;b=c;c=d}
   else if(length(d,c)<.001)d=c;
   k.face(id,a,b,c,d,color,uv);
   k.under(k.far,()=>k.face('matt',a,b,c,d,far))
 }
 for(let n=1;n<P.length;n++){
   const s=P[n-1],t=P[n],m=(s+t)*.5;
   const gap=m>A&&m<B||m>C&&m<D;
   const limit=gap?(m<0?apron:stair):100;
   const a=ward(s,limit),b=ward(t,limit);
   const q=m-first;
   const entry=q>16.79&&q<29.38||q>49.928&&q<53.366||m>37.54&&m<46.052||m>101.91&&m<107.549;
   const kind=entry?'entrance':m>111.608&&m<corner?'red':'garden';
   for(let i=0;i<a.length-1;i++)band(s,t,i,a[i],a[i+1],b[i],b[i+1],kind);
   const ring=[p(s,0),p(s,a.at(-1)),p(t,b.at(-1)),p(t,0)];
   k.ramp(...[ring[0][0],ring[0][2],ring[3][0],ring[3][2]],1,h,h,ring);
   if(!gap){
     const quiet=m<first+44.035||m>corner+1.395;
     retaining(k,ring[1],ring[2],quiet?1:2)
   }
   if(n===1)retaining(k,ring[0],p(first,width(first)-5.847),1);
   if(n===P.length-1)retaining(k,p(t,width(t)-5.847),ring[3],1)
 }
}


function slope(k,p,a,b,start,stop,lower,upper,id,tint){
 const low=p(a,start,lower),high=p(a,stop,upper);
 const ring=[p(b,start,lower),low,high,p(b,stop,upper)];
 k.face(id,...ring,tint,[0,0,(b-a)/2.84,0,(b-a)/2.84,(stop-start)/2.84,0,(stop-start)/2.84]);
 k.under(k.far,()=>k.face('matt',...ring,0xb8b7b2));
 k.ramp(low[0],low[2],high[0],high[2],b-a,lower,upper,ring)
}
function westAccess(k,{point:p}){
 const end=14.523,bottom=k.Y(-end,z0+(A+B)*.5-first)+.043;
 // A dropped kerb, flush with the red path. Keep the black crossing and the
 // tactile strip level. The outermost band alone slopes towards the roadway.
 slope(k,p,A,B,apron,end,h,bottom,'clay',k.tint(0xe69c85,1.27));
 for(const s of [A,B]){
   const t=width(s);
   const a=p(s,apron,h),b=p(s,t,blend(h,bottom,(t-apron)/(end-apron)));
   const l=p(s,apron,h-.31),r=p(s,t,h-.31);
   if(s===A)k.face('pier',a,b,r,l,0xd2d0c6);
   else k.face('pier',b,a,l,r,0xd2d0c6)
 }
}
function southAccess(k,{point:p,sw}){
 const mid=(C+D)/2,clear=D-C;
 const landing=13.296;
 const pos=p(mid,landing);
 const foot=k.Y(pos[0],pos[2])+.139;
 const tread=.379,rise=(h-foot)/19;
 const first=stair+9*tread,last=landing-10*tread;
 const rest=h-rise*9;
 const rail=0xadb1af;
 function flight(a,b,v,w,n){
    const run=(b-a)/n;
    for(let j=0;j<n;j++){
       const d=a+(j+.5)*run,y=v-(j+.5)*rise;
       sw.box('pier',mid,y-.173,d,clear,.274,run+.002,0xbabbb6);
       sw.box('pave',mid,y-.031,d+.006,clear+.022,.066,run+.014,0xe4e1d9);
       sw.box('seal',mid,y+.005,d+run*.5-.047,clear-.021,.006,.031,j===0||j===n-1?0x977941:0x71706d);
    }
    // A continuous walking surface follows the centre height of each tread.
    const r=[p(D,a,v+.023),p(C,a,v+.023),p(C,b,w+.023),p(D,b,w+.023)];
    const u=p(mid,a),z=p(mid,b);
    k.ramp(u[0],u[2],z[0],z[2],clear,v+.023,w+.023,r);
    k.under(k.far,()=>k.face('matt',...r,0xb4b1ac))
 }
 flight(stair,first,h,rest,9);flight(last,landing,rest,foot,10);
 sw.box('pave',mid,rest-.091,(first+last)*.5,clear,.182,last-first+.009,0xe0ded8,true);
 sw.box('pave',mid,foot-.056,landing+.272,clear+.011,.112,.566,0xd0cdc5,true);
 const spans=[[stair,h],[first,rest],[last,rest],[landing,foot]];
 for(let s of [C,D]){
   const out=s===C?-1:1;
   for(let j=0;j<spans.length-1;j++){
     const [a,y]=spans[j],[b,t]=spans[j+1],high=(s,u)=>p(s,u[0],u[1]+.966);
     const outer=s+.067*out;
     const q=(side,dy)=>[p(side,a,y+dy),p(side,b,t+dy)];
     let [l,r]=q(outer-.171,.105),[u,v]=q(outer+.171,.105);
     k.face('matt',u,l,r,v,0xd6d4cc);
     k.face('pier',atHeight(l,foot-.52),atHeight(r,foot-.52),r,l,0xb4b1ad);
     k.face('pier',atHeight(v,foot-.52),atHeight(u,foot-.52),u,v,0xc7c4bf);
     k.beam('steel',high(outer,spans[j]),high(outer,spans[j+1]),.029,rail,1,10);
     const count=Math.ceil((b-a)/.896);
     for(let i=0;i<count;i++){
       const d=blend(a,b,i/count),m=blend(y,t,i/count);
       k.beam('steel',p(outer,d,m+.072),p(outer,d,m+.97),.022,rail);
       k.beam('steel',p(outer,d,m+.098),p(outer,d,m+.152),.053,0x878d86)
     }
     sw.solid(outer,(foot+y+.79)*.5,(a+b)*.5,.236,y+.99-foot+.21,b-a+.01)
   }
   k.beam('steel',p(s+.067*out,landing,foot),p(s+.067*out,landing,foot+.966),.023,rail);
   // Close the triangular sides of the raised walk up to the fixed guard.
   const end=width(s),xm=s+.158*out;
   sw.box('pier',xm,(h+foot-.27)*.5,(stair+end)*.5,.159,h-foot+.278,end-stair,0xd0cfc6);
   sw.box('matt',xm,h+.039,(stair+end)*.5,.225,.131,end-stair+.008,0xdad8d1);
   sw.solid(xm,h+.491,(stair+end)*.5,.147,1.087,end-stair);
   k.beam('steel',p(xm,stair,h+1.112),p(xm,end,h+1.112),.03,0x9ba09e);
   const n=Math.floor((end-stair)/.126);
   for(let i=0;i<n;i++){
     const d=blend(stair,end,(i+.5)/n);
     sw.box('steel',xm,h+.606,d,.022,1.021,.023,0x757b78)
   }
 }
}
// Taper to the public crossings at both ends. The west run weaves around
// the existing wayfinding blade and its raised planting bed.
function terminals(k,{point:p,corner,end}){
 const width0=width(first),span=width(corner);
 function join(rows){
   for(let i=1;i<rows.length;i++){
     const [A,B]=rows[i-1],[D,C]=rows[i];
     const R=[A,B,C,D],uv=R.flatMap(v=>[v[0]/2.9,v[2]/2.9]);
     k.face('cycle',...R,0x504f52,uv);
     k.ramp(A[0],A[2],C[0],C[2],2.4,A[1],C[1],R);
     for(let [a,b]of [[D,A],[B,C]]){
       const g=k.axis(a[0],a[2],b[0],b[2]);
       const c=atHeight(a,a[1]-.35),d=atHeight(b,b[1]-.35);
       k.face('pier',c,d,b,a,0xb9b7b0);
       const l=g.L;
       const shoulder=(p,y,d)=>g.at(p,y,d);
       k.face('pave',shoulder(0,a[1]+.004,.004),shoulder(l,b[1]+.004,.004),
                   shoulder(l,b[1]+.004,-.144),shoulder(0,a[1]+.004,-.144),0xdedbd3);
     }
   }
 }
 const z=131.146,y=k.Y(-11.648,z)+.078;
 join([[[-10.186,y,z],[-12.918,y,z]],[[-10.27,-.005,133.195],[-12.93,-.005,133.195]],
   [[-9.15,.011,134.445],[-12.545,.011,134.445]],[[-6.946,.061,135.613],[-12.085,.061,135.613]],
   [p(first,width0-5.847),p(first,width0)]]);
 join([[p(corner+18.65,span-5.847),p(corner+18.65,span)],
       [end.at(19.622,.014,2.203),end.at(19.622,.013,4.584)]])
}
// Four narrow white poles from the award photograph, on the outside of
// the lower roadway. Indexing by wall distance also survives re-grading.
function avenue(k,{sw}){
 const white=0xe9e8e3;
 for(const [s,d] of [[33.55,23.45],[64.91,24.79],[97.55,25.64],[124.22,25.67]]){
    const [x,,z]=sw.at(s,0,d),y=k.Y(x,z);
    const p=(h,dx=0,dz=0)=>sw.at(s+dx,y+h,d-dz);
    k.beam('trim',p(-.121),p(12.513),.124,white,.52,12);
    k.beam('trim',p(-.073),p(.491),.162,0xc8c8c5,.86,12);
    k.beam('matt',p(.446),p(.501),.149,0x929d9a,.94,12);
    k.beam('trim',p(12.469),p(12.592),.068,0xe8ebeb,.81,12);
    k.beam('trim',p(12.103),p(12.368,0,1.748),.061,white,.766,10);
    k.beam('trim',p(11.139),p(11.391,0,.633),.049,white,.89,10);
    k.beam('trim',p(11.391,0,.633),p(12.337,0,1.528),.046,white,.93,10);
    for(const h of [11.14,12.105])k.beam('trim',p(h-.07),p(h+.077),.083,0xdedfdc,1,12);
    sw.box('trim',s,y+12.357,d-1.958,.357,.124,.838,white);
    sw.box('matt',s,y+12.444,d-1.94,.291,.057,.629,0xb9c0c1);
    sw.box('strip',s,y+12.281,d-2.024,.298,.045,.608,0xffffff);
    k.out.colliders.push({center:k.world(...p(6.204)),cylinder:[12.51,.124]});
    k.item(...p(12.068,0,2.011),162,23.56,0xfff0d6);
    Object.assign(k.out.lights.at(-1),{aim:k.world(...p(.115,0,5.528)),cone:.244,inner:.749,pole:true})
 }
}
function planting(k,{point:p,corner,end}){
 const rnd=rand(1419);
 function cornerTree(x,z,r,scale=.9){
   const high=Math.min(2.064,r*.438);
   k.planting(x,z,rnd()<.4?1:2,r,scale,h-.063);
   for(let i=0;i<3;i++){
     const a=i*Math.PI*2/3+.62+.5*rnd(),dx=Math.sin(a),dz=Math.cos(a);
     k.beam('bark',[x+.811*dx,h-.019,z+.811*dz],[x+.058*dx,h+high,z+.058*dz],.023,0xa38261,1,6);
   }
   k.beam('bark',[x,h+high-.061,z],[x,h+high+.031,z],.086,0x654d33,1,8)
 }
 for(const [u,v,H] of [[first+3.1,3.72,4.94],[first+11.48,4.91,4.38],[first+32.513,2.72,3.164],[first+41.68,4.49,4.001],
   [first+47.061,2.61,3.822],[first+54.736,3.25,4.041],[109.32,5.173,3.87]]){
    const [x,,z]=p(u,v);cornerTree(x,z,H,H===3.164?.645:.836)
 }
 for(const u of [-9.82,-6.76,-3.48,-.33,3.66,7.59,11.437,15.17]){
   const [x,,z]=end.at(u,h,1.317+.275*rnd());cornerTree(x,z,3.737+rnd()*2.162,.87)
 }
 for(let [from,to] of [[first+1,first+16.08],[first+30.6,first+49.11],[first+54.108,36.91],[46.477,101.348],[108.174,111.12]]){
   for(let s=from;s<to;s+=1.073+.796*rnd()){
      const edge=width(s)-5.847-(s<-arc?.462*Math.max(0,width(s)-12.172):0);
      const [x,,z]=p(s,edge-.92-.819*rnd());
      k.planting(x,z,5,.478+.382*rnd(),1.34+rnd()*.67,h-.01,false);
      if(rnd()>.621){
       const [a,,b]=p(s+.348,.96+.86*rnd());
       k.planting(a,b,5,.763+.477*rnd(),1.11+.67*rnd(),h-.014,false)
      }
   }
 }
}
function lowBeds(k,{point:p}){
 const ranges=[[first+1.64,first+16.181],[first+30.12,first+48.971],
  [first+54.148,36.941],[46.43,101.328]];
 const fresh=[0x889947,0x577240,0x8b9b5b,0x859840,0x6e8948,0x698430];
 const dark=[0x304929,0x41502c,0x32452b,0x445c2e,0x454e2f];
 const rnd=rand(711349);
 const petal=k.mat.floret=k.mat.matt.clone();
 petal.name='工学院 · 西厅花带';petal.side=k.T.DoubleSide;petal.userData.cast=false;
 petal.roughness=.677;petal.metalness=.004;
 const flowerSeed=rand(6659);
 // Small red flower heads rise through the dark leaves near the western entrance.
 // Keep their geometry local. Individual florets are too fine for the drone view.
 function spray(x,z,y,w,col){
   const a=flowerSeed()*6.28318,az=Math.cos(a),ax=Math.sin(a);
   const tilt=.348+.815*flowerSeed(),s=Math.sin(tilt),c=Math.cos(tilt);
   const pt=(u,v,t)=>[x+az*u+ax*(s*t-c*v),y+c*t+s*v,z-ax*u+az*(s*t-c*v)];
   const edge=(t,d,r)=>pt(Math.cos(t)*d,Math.sin(t)*d,r);
   const dark=k.tint(col,.61),pale=k.tint(col,1.163),node=pt(0,0,0);
   for(let i=0;i<5;i++){
     const f=a+i*1.256637;
     k.face('floret',node,edge(f-.559,w*.724,w*.325),edge(f,w,w*.469),edge(f+.72,w*.666,w*.257),[dark,col,pale,col])
   }
   k.face('floret',pt(-.084*w,0,.05*w),pt(.084*w,0,.05*w),pt(.119*w,.13*w,.87*w),pt(-.119*w,.13*w,.87*w),0xf1bd63)
 }
 const choose=bank=>bank[Math.floor(rnd()*bank.length)];
 function clump(x,z,H,c,row){
   for(let j=0;j<11;j++){
     const a=j*2.39996+.17*rnd(),crown=rnd()*.52+.25;
     const u=Math.sin(a),v=Math.cos(a),r=Math.sqrt(rnd())*.256;
     const R=r+crown*.285,d=H*(.763+.41*rnd()),left=.095+.123*rnd();
     const q=[x+u*r,z+v*r],edge=(f,y,w)=>[q[0]+v*w+f*u,y,q[1]-u*w+f*v];
     const yy=h-.047,shade=k.tint(c,.45+rnd()*.377);
     k.face('leaf',edge(0,yy,-left*.686),edge(0,yy,left*.686),
       edge(R-r,yy+d,left),edge(R-r,yy+d,-left),[shade,shade,c,c]);
   }
   if(!row||rnd()>.48)return;
   for(let i=0;i<3;i++){
     const a=rnd()*6.2832,l=.045+.068*rnd(),u=l*Math.cos(a),v=l*Math.sin(a);
     const y=h+H*(.741+.132*rnd()),w=.033+.032*rnd();
     const color=rnd()<.737?0xc93429:0xe15637;
     spray(x+u,z+v,y,w,color);
   }
 }
 for(let i=0;i<ranges.length;i++){
   const [from,to]=ranges[i],mid=p((from+to)*.5,3);
   k.zone('西南绿带 · 低矮叶丛',mid[0],mid[2],(to-from)*.51+68,()=>{
     for(let u=from;u<to;u+=.29+.09*rnd()){
       const w=width(u)-5.847-(u<-arc?.462*Math.max(0,width(u)-12.172):0),near=u<first+50,hot=near&&(u>first+11&&u<first+17||u>first+29&&u<first+38);
       const cols=hot?5:near?4:3,phase=.576*Math.sin(u*.39)+.37*Math.cos(u*1.615);
       if(!near&&phase<-.37)continue;
       for(let j=0;j<cols;j++){
         const v=w-.535-.292*j-.12*rnd();
         const q=p(u+.087*rnd(),v);
         const d=.844+.157*Math.sin(u*4.117)+phase*.19;
         const H=(.282+.253*rnd()+.15*j)*d;
         clump(q[0],q[2],H,choose(j===0||hot?fresh:dark),hot&&j>1)
       }
     }
   })
 }
}
export function rimWalk(k){
 const frame=profile(k);finishes(k);
 k.zone('工学院 · 西侧上层步道',36,230,1015,()=>{
   walkSurface(k,frame);
   terminals(k,frame);
   avenue(k,frame);
   westAccess(k,frame);
   southAccess(k,frame);
   planting(k,frame);
   lowBeds(k,frame)
 })
}
