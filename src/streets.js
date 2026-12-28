import {northCorner} from './northCorner.js';
import {makeRoadStencils} from './surveyPaint.js';
import {pagedSurface} from './drawList.js';
import {D,T,V,H,PI,TAU,rad,signal as U,smooth,clamp,lerp,rng,col,point,edges,nearestEdge,dst,standard,lightDot,addBox,addSeat,landmarkGroup,spawn} from './base.js';
import {Batch,Soup,sign,paintTexture,billboard,block,CN,place} from './geom.js';
const ivory=0xe8e7df,amber=0xf4b445;
export function stripe(s,x,z,angle,w,d,c=ivory,h=.014){
 let a=point(x,z,angle,-w/2,-d/2),b=point(x,z,angle,-w/2,d/2),e=point(x,z,angle,w/2,d/2),f=point(x,z,angle,w/2,-d/2);
 let t=p=>[p[0],H(...p)+h,p[1]];
 s.quad(t(a),t(b),t(e),t(f),c,d/2,w/2)
}
export function darkTextured(m,repeat=1){
 let t=standard(m+' tint',0xffffff,.82,.035,{vertexColors:true,map:D.tex[m],side:T.DoubleSide});return t
}
export function local(a,x,z,y=H(x,z)){
 return function(u,v,h){let [xx,zz]=point(x,z,a,u,v);return [xx,y+h,zz]}
}
function axis(road){
 const nodes=road.pts,e=Array.from(edges(nodes,false));let len=0;
 for(let b of e){b.k=len;len+=b.l}
 function path(s,lateral=0){
  const q=e.find(b=>s<=b.k+b.l)||e.at(-1);
  let x=q.p[0]+(s-q.k)*q.dx-q.dz*lateral,z=q.p[1]+(s-q.k)*q.dz+q.dx*lateral;
  return {x,z,y:H(x,z),a:q.a}
 }
 return {path,len}
}
export function closestRoad(x,z,drive=true,all=false){
 let best=Infinity,info;
 for(let k of D.g.roads){
  if((drive&&k.mode!=='drive')||(!all&&!k.campus))continue;
  let t=nearestEdge(x,z,k.pts);
  if(t.d<best){
   let p=k.pts[t.i-1],q=k.pts[t.i];best=t.d;info={...t,road:k,a:Math.atan2(p[1]-q[1],q[0]-p[0])}
  }
 }
 return info
}
// The west bend stops at the granite apron on panorama 103.
function lynnCrossing(x,z){
 if(x< -206.4||x> -186.5||z<171||z>191)return false;
 const u=(x+203.1)*.75-(z-187.)*.66144,v=(x+203.1)*.66144+(z-187.)*.75;
 return u>-.63&&u<16.01&&v> -4.58&&v<5.17
}
// The planted side of the bend uses one continuous ochre guide on
// the asphalt. The generic double shoulder would run through the trees.
function lynnBend(x,z){
 return x< -199.652&&x> -215.578&&z>184.7&&z<205.311
}
function paintLane(s,path,len,t0,t1,w,dash=0,gap=0,lateral=0,c=ivory,h=.014){
 let list=[];
 let end=Math.min(len,t1,len-(path.tail||0)); t0=Math.max(t0,path.head||0);
 if(end<=t0+.12)return;
 let x=t0;
 do{
  let n=Math.max(1,Math.ceil(Math.min(end-x,dash||len)/1.84));
  let fin=Math.min(end,x+(dash||len));
  let L=null,R=null;
  for(let j=0;j<=n;j++){
   let run=x+(fin-x)*j/n,b=path(run,lateral);
   const bend=lynnBend(b.x,b.z);
   if(bend&&lateral>0){
     const u=Math.max(0,Math.min(1,(205.311-b.z)/4.992));
     const aim=w===.225?1.275:w===.078?2.404:lateral;
     b=path(run,lateral+(aim-lateral)*u)
   }
   let p=point(b.x,b.z,b.a,0,-w/2),q=point(b.x,b.z,b.a,0,w/2);
   let P=[p[0],H(...p)+h,p[1]],Q=[q[0],H(...q)+h,q[1]];
   if(j>0&&!(bend&&(dash>0||w===.225&&lateral<0))&&!lynnCrossing((P[0]+L[0])*.5,(P[2]+L[2])*.5)&&!(b.x> -199&&b.x< -130&&b.z>132&&b.z<184&&D.surface(b.x,b.z,1)==='pave')&&!(b.x>-215&&b.x<-150&&b.z>44&&b.z<121))s.quad(L,R,Q,P,c,.13,1);
   L=P;R=Q
  }x=fin+gap
 }while(x<end-.14&&dash)
}
export function crosswalk(s,x,z,a,breadth,length=3.3){
 let n=Math.max(4,Math.floor(breadth/.79)),d=breadth/n;
 for(let j=0;j<n;j++){let [u,v]=point(x,z,a,0,-breadth/2+(j+.5)*d);stripe(s,u,v,a,length,d*.51,ivory,.024)}
}
function guideArrow(s,x,z,a,dir=1,bend=0){
 let put=(u,v,aa,w,d)=>{let [X,Z]=point(x,z,a,u*dir,v*dir);stripe(s,X,Z,aa+a,w,d,ivory,.034)};
 put(0,0,0,3.32,.143);put(1.13,.24,.44,1.17,.176);put(1.13,-.24,-.44,1.17,.176);
 if(bend){put(-.27,bend*.31,-bend*.76,.99,.13);put(.21,bend*.692,0,.75,.112)}
}
export function handrail(b,p,q,height=1.10,kind='bridge',collider=true){
 let dx=q[0]-p[0],dz=q[2]-p[2],L=Math.hypot(dx,dz);if(L<.08)return;
 let h=height,a=Math.atan2(-dz,dx);
 let evalPoint=(t,y)=>[p[0]+dx*t,p[1]+(q[1]-p[1])*t+y,p[2]+dz*t];
 const metal=kind==='steel',wood=kind==='wood',foot=kind==='foot',canvas=kind==='glass';
 let post=metal?'steel':wood?'timber':foot?'aluminium':'darkMetal';
 let spacing=metal?1.8:wood?1.56:2.37;
 let n=Math.max(1,Math.ceil(L/spacing));
 for(let m=0;m<=n;m++){
  let [x,y,z]=evalPoint(m/n,0);
  b.box(post,x,y+h*.5,z,.076,h,.084,a,0xffffff,false,true);
 }
 if(wood){
  for(let f of [.21,.49,.76])b.beam('timber',evalPoint(0,h*f),evalPoint(1,h*f),.055,.065);
 }else if(canvas)b.beam('glass2',evalPoint(0,h*.51),evalPoint(1,h*.51),h*.84,.03);
 else if(metal){
  for(let f of [.21,.48,.77])b.rod('steel',evalPoint(0,h*f),evalPoint(1,h*f),.014,0xffffff,5);
 }else{
  let n=Math.ceil(L/(foot?.145:.197));
  for(let i=0;i<n;i++){
   let [x,y,z]=evalPoint((i+.55)/n,0);b.box(foot?'steel':'aluminium',x,y+h*.54,z,.024,h*.84,.036,a,0xc4cbc7,false,false)
  }
  b.beam(post,evalPoint(0,.098),evalPoint(1,.098),.064,.081);
 }
 b.beam(foot||wood?'timber':post,evalPoint(0,h),evalPoint(1,h),.071,.102,foot?0x9e6750:0xffffff);
 if(collider)addBox((p[0]+q[0])*.5,(p[1]+q[1])*.5+h*.5,(p[2]+q[2])*.5,L,h+.06,.123,a,{group:'rail'});
}
function bridge(b,s,r){
 if(D.modules?.bridges?.bridge(b,s,r))return;
 let half=r.w/2+r.side-.14;
 if(!r.campus||r.k.startsWith('1425706245'))return;
 const gate=r.k==='533170948',type=r.mode==='drive'?'bridge':r.t==='path'?'wood':'foot';
 for(let e of edges(r.pts,false)){
  if(e.l<1.1)continue;
  for(let sign of [-1,1]){
   let p=point(...e.p,e.a,0,sign*half),q=point(...e.q,e.a,0,sign*half);
   if(r.k==='918536122'&&sign===-1){
     if(e.i===1)q=point(q[0],q[1],e.a,-6.153,0);
     if(e.i===2)p=point(p[0],p[1],e.a,6.153,0)
   }
   const A=[p[0],H(...p)+.08,p[1]],B=[q[0],H(...q)+.08,q[1]];
   handrail(b,A,B,gate?1.18:1.09,type,true);
   b.beam('cement',A,B,.21,.25,0xb4b5b0);
   b.beam('cement',[A[0],A[1]-.54,A[2]],[B[0],B[1]-.54,B[2]],.97,.38,0xb4b5b0)
   if(gate){
    for(let i=0;i<4;i++){
     let t=(i+.4)/4;let x=lerp(A[0],B[0],t),z=lerp(A[2],B[2],t),y=lerp(A[1],B[1],t);
     b.box('ink',x,y+.23,z,.21,.23,.29,e.a);
     b.box('lamp',x,y+.24,z,.14,.135,.303,e.a)
    }
   }
  }
  if(e.l>12){
   let n=Math.max(1,Math.floor(e.l/15));
   for(let i=0;i<n;i++){
    let t=(i+.5)/n,x=lerp(e.p[0],e.q[0],t),z=lerp(e.p[1],e.q[1],t),y=H(x,z);
    b.box('cement',x,y-2.85,z,.95,5.37,half*1.58,e.a,0x99948b);
    b.box('cement',x,y-.61,z,1.5,.67,half*1.91,e.a)
   }
  }
 }
}
function roadPaint(parent){
 let p=new Soup(),guide=new Soup(),brick=new Soup(),edge=new Soup(),kbs=new Soup();
 let bridgeBatch=new Batch('亲水步道和桥栏',new T.Group(),390),random=rng(14);
 let crossingPoints=[];
 const intersections=new Map(),key=([x,z])=>Math.round(x*4)+','+Math.round(z*4);
 for(let r of D.g.roads)if(r.mode==='drive'){
  for(let p of r.pts){
   let k=key(p),q=intersections.get(k)||[];q.push(r);intersections.set(k,q)
  }
 }
 function trim(r,p){
  let cross=intersections.get(key(p));
  if(!cross||cross.length<3)return .3;
  return Math.max(...cross.filter(a=>a!==r).map(a=>a.w*.55+(a.side||0)*.66))+1.35
 }
 for(let r of D.g.roads){
  if(D.modules?.greenway&&/^142570624[25]$/.test(r.k.split("#")[0]))continue;
  if(r.k==="1360544286"||r.k==="533170966"||r.k==="925101952"||r.pts.length<2||/^63854490[2-5]$|^638544911$|^92741327[3-7]$/.test(r.k))continue;
  let {path,len}=axis(r);
  if(len<.03)continue;
  if(r.k==='918536631'||r.k==='918536630'||(Number(r.k)>=533171039&&Number(r.k)<=533171042))continue;
  if(r.bridge)bridge(bridgeBatch,p,r);
  if(r.k==='533171019'||D.modules?.bridges?.paints?.(r))continue;
  if(!r.campus||len<4.8)continue;
  if(r.mode==='drive'){
   if(r.k==='755562236'&&r.pts[0][0]>219)continue;
   if(r.k==='533170948'){
    for(let side of [-1,1]){
     paintLane(p,path,len,.1,len-.16,.146,0,0,.17*side,amber);
     paintLane(p,path,len,.12,len-.43,.101,0,0,6.21*side,ivory);
     paintLane(p,path,len,3,len-5,.13,2.2,2.5,3.28*side,ivory);
     for(let delta of [1.85,4.73]){
      let loc=path(side===1?11:len-12,side*delta);
      guideArrow(p,loc.x,loc.z,loc.a,side,delta>4?1:0)
     }
     let u=path(6.1,3.1*side);stripe(p,u.x,u.z,u.a,.29,6.13,ivory,.020)
    }
    continue
   }
   path.head=trim(r,r.pts[0]);path.tail=trim(r,r.pts.at(-1));
   if(['1050942951','1050942953','1360559477'].includes(r.k))continue;
   if(r.k==='533170947')path.tail=14.185;
   if(r.k==='995989159'||r.k==='1050942952'||r.k==='973194534'){
    let original=path.head;
    if(r.pts[0][0]>-65&&r.pts[0][0]<0)path.head=Math.max(original,15.75);
    if(r.pts.at(-1)[0]>-65&&r.pts.at(-1)[0]<0)path.tail=Math.max(path.tail,15.75)
   }
   if(r.k==='926524848'){
    // The 2022 cross-street photograph places both stop bars around the
    // driveway into Gate Two, outside the recently completed column plaza.
    const off=Math.hypot(141.048-r.pts[0][0],322.626-r.pts[0][1]);
    for(const [lo,hi] of [[1.26,off+19.49],[off+44.12,len-1.64]]){
     paintLane(p,path,len,lo,hi,.093,2.82,2.83,0,amber);
     for(const s of [-1,1])paintLane(p,path,len,lo,hi,.075,0,0,3.549*s,0xc9c6b1)
    }
    for(const s of [-1,1]){
     paintLane(guide,path,len,3.296,off+18.869,.179,0,0,4.585*s,0xd6ae4e,.035);
     paintLane(guide,path,len,off+43.45,len-3,.186,0,0,4.585*s,0xd6ae4e,.035);
    }
    continue
   }
   if(r.w>5.5&&!['med-ring','med-residence'].includes(r.k)){
    let y=(r.k==='533170960'||r.k==='533170991')?ivory:r.t==='unclassified'||r.t==='service'?amber:ivory;
    if(r.w>=8.9)for(let side of [-1,1])paintLane(p,path,len,.24,len-.24,.13,0,0,side*.21,amber);
    else if(r.t!=='secondary_link')paintLane(p,path,len,.65,len-.65,.104,2.82,2.83,0,y);
    if(r.w>=8.25){for(let side of [-1,1])paintLane(p,path,len,.14,len-.32,.114,1.93,2.17,r.w*.25*side,ivory)}
   }
   if(len>12&&r.w>4.3)for(let side of [-1,1]){
    let pos=r.w*.5-.20;
    paintLane(p,path,len,1.65,len-1.5,.078,0,0,pos*side,0xd5d2be);
    if(!r.bridge&&r.side>0&&len>24){
     const start=r.k==='533170991' && side>0?42.44:3;
     paintLane(guide,path,len,start,len-3,.225,0,0,(pos+1.03)*side,0xe1b764,.035)
    }
   }
   if(len>35&&r.w>5.9&&path.tail<10&&r.k!=='957570512'){
    let k=path(len-13,-r.w*.255);
    guideArrow(p,k.x,k.z,k.a,1)
   }
  }
  if(r.mode==='walk'&&r.k!=='918549012'&&r.w>2&&len>9&&!r.bridge&&!['916387698','921132970','533170964','916157970','916157971','916157972','916157973','916157974','927400197','927400200','1332678305','1332678306','1332678307','1019088580','1019088583','1010872607','918534489','1383436937','755562235','1383420586'].includes(r.k)){
   paintLane(guide,path,len,.7,len-.7,.21,0,0,-r.w*.31,0xd7b466,.034)
  }
  if(r.mode==='cycle'&&r.k!=='1213988785'&&len>12)paintLane(p,path,len,1,len-1,.094,1.56,1.68,0,ivory)
 }
 for(let q of D.g.poi.filter(q=>q.t==='crossing')){
  if(q.k==='9007446781'||q.k==='11247477856')continue; // Reprojected at Gate 1 on the measured surface
  let [x,z]=q.p,k=closestRoad(x,z);
  if(!k||k.d>7.2||crossingPoints.some(pt=>dst(pt,q.p)<5.2)||dst(q.p,[-60,461])<31)continue;
  crossingPoints.push(q.p);crosswalk(p,k.x,k.z,k.a,k.road.w-.23,Math.min(3.75,k.road.w*.6))
 }
 for(let t of D.modules?.bridges?.paints?.({k:'533170948'})?[]:[1.6,39.55]){
  let r=D.g.roads.find(r=>r.k==='533170948');if(!r)break;
  let j=axis(r).path(t);crosswalk(p,j.x,j.z,j.a,12.45,3.4)
 }
 // Resurfaced seam crossing Lixin Road outside the lakeside platform.
 for(let i=-4;i<4;i++){
  const x=-25.49+.7819*(i+.5)*.95,z=-412.35-.6235*(i+.5)*.95;
  stripe(p,x,z,.67323,.954,.7848,0x41434a,.008);
 }
 /* 1005. Reprojected on the inbound ramp in jiuhuaPath. */;
 crosswalk(p,16.077,-360.41,-.888,7.563,3.563);
 makeRoadStencils(parent,p,bridgeBatch,{crosswalk,stripe,guideArrow});
 // Wrap kerb faces around the actual road union, including each intersection radius.
 let cc=col(0xd0ccc0);
 const throughStreets=[[221.26,-233.53],[316.63,-266.23],[233.48,-175.96],[334.35,-222.38],[244.64,-345.30]];
 for(let line of D.g.kerbs){
  for(let a of edges(line,false)){
   if(a.l<.028)continue;
   let [x,z]=a.p,[xx,zz]=a.q,h=H(x,z),hh=H(xx,zz),n=Math.max(1,Math.ceil(a.l/1.23));
   for(let j=0;j<n;j++){
    let k=j/n,L=(j+1)/n,A=point(x,z,a.a,a.l*k+.008,-.089),B=point(x,z,a.a,a.l*k+.008,.089),C=point(x,z,a.a,a.l*L-.008,.089),E=point(x,z,a.a,a.l*L-.008,-.089);
    if(lynnCrossing((A[0]+C[0])*.5,(A[1]+C[1])*.5)||lynnBend(A[0],A[1])&&A[0]+A[1]>-14.51){random();continue}
    // The kerb from the service-road polygon runs along the centre of the
    // continuous brick surface between Chuangyuan 5 and 6 (panorama 410).
    if(A[0]>148&&A[0]<178&&A[1]>285&&A[1]<311){
     const x=(A[0]+C[0])*.5-141.048,z=(A[1]+C[1])*.5-322.626;
     const u=x*.62569-z*.78007,v=x*.78007+z*.62569;
     if(Math.abs(v)<5.66&&u>(v<0?24.36:28.68)&&u<(v<0?40.38:37.65))continue
    }
    if(A[0]>111.46&&A[0]<157.91&&Math.abs(A[1]+749.975-(A[0]-139.75)*.26271)<.39)continue;
    if(A[0]< -109&&A[0]> -141&&A[1]< -524&&A[1]> -560){
     const u=(A[0]+C[0])*.5+155.93,v=(A[1]+C[1])*.5+516.63;
     const dx=.981402*u-.191963*v,dz=.191963*u+.981402*v;
     if(dx<34.41&&dx>25.2&&dz>-21.19&&dz< -14.67)continue;
     // The entrance apron and the stairs share a continuous run of paving.
     if(dx>29.85&&dx<44.3&&dz> -21.19&&dz< -14.23)continue;
     if(dx>30&&dx<34.8&&dz>= -14.23&&dz< -5.97)continue;
     if(dx>35.3&&dx<43.7&&dz>= -14.23&&dz< -5.72)continue;
    }
    if(x>214&&x<343&&z<-168&&z>-352&&throughStreets.some(([u,v])=>Math.hypot((A[0]+C[0])*.5-u,(A[1]+C[1])*.5-v)<3.15))continue;
    let y=lerp(h,hh,k),y2=lerp(h,hh,L);
    let d=.083,vc=cc.clone().multiplyScalar(.85+.24*random());
    let P=[A[0],y+d,A[1]],Q=[B[0],y+d,B[1]],R=[C[0],y2+d,C[1]],S=[E[0],y2+d,E[1]];
    kbs.quad(P,Q,R,S,vc);
    kbs.quad(P,S,[E[0],y2-.094,E[1]],[A[0],y-.094,A[1]],vc);
    kbs.quad(R,Q,[B[0],y-.094,B[1]],[C[0],y2-.094,C[1]],vc)
   }
  }
 }
 // Street 899 on Lixing Rd. A short crossing on each of the two local arms.
 crosswalk(p,31.273,-745.575,1.33313,3.53,2.237);
 crosswalk(p,35.19,-740.069,-.21554,3.454,2.092);
 let mat=standard('roadpaint',0xffffff,.81,.012,{vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.75,polygonOffsetUnits:-2});
 let tiles=standard('curb',0xf7f2e9,.9,.014,{vertexColors:true,side:T.DoubleSide});
 parent.add(pagedSurface(p.toMesh(mat,false),79,810),pagedSurface(guide.toMesh(mat,false),83,761),pagedSurface(kbs.toMesh(tiles,false),74,664),bridgeBatch.flush());
 D.markings={paint:p.i.length/3,kerb:kbs.i.length/3};
}
export function bench(b,x,y,z,a,label='长椅'){
 const loc=local(a,x,z,y),steps=[-.178,-.058,.062,.182];
 for(let v of steps)b.box('white',...loc(0,v,.452),1.86,.055,.107,a,0x965934);
 for(let u of [-.685,.685]){
  b.box('darkMetal',...loc(u,0,.363),.064,.093,.499,a);
  for(let v of [-.144,.144])b.box('darkMetal',...loc(u,v,.185),.083,.37,.067,a);
  b.box('darkMetal',...loc(u,-.238,.635),.057,.56,.049,[.122,a,0]);
  b.box('darkMetal',...loc(u,0,.685),.045,.047,.431,a)
 }
 for(let v of [0,1,2])b.box('white',...loc(0,-.243-.019*v,.59+.115*v),1.86,.104,.039,[.115,a,0],0x865235);
 b.contact(x,y,z,2.59,1.14,a);
 addBox(...loc(0,0,.282),1.86,.566,.51,a,{group:'seat'});
 for(let u of [-.44,.44]){let p=loc(u,.045,.49);addSeat(...p,PI-a,label)}
}
export function bin(b,x,y,z,a){
 const l=local(a,x,z,y);b.box('darkMetal',x,y+.45,z,.89,.89,.46,a,0xb8bab7,true);
 for(let i of [-1,1]){
  b.box('tint',...l(i*.211,.231,.399),.39,.648,.023,a,i>0?0x206964:0x495853);
  b.box('ink',...l(i*.211,.238,.811),.308,.092,.033,a);
  b.box('chalk',...l(i*.211,.249,.557),.174,.069,.02,a);
 }
 b.box('steel',x,y+.933,z,.95,.084,.54,a);b.contact(x,y,z,1.6,.97,a)
}
function roadsidemodels(parent){
 let b=new Batch('照明与街道设施',new T.Group(),480),p=new Batch('站牌和路标'),tint=col(0x677070);
 // Station 1000, pairs of aged reflective bands on heavy, flared rubber
 // bases. Set off the kerb along the paved shopfront, clear of both paths.
 for(const [n,d] of [-3.09,-.85,1.27,3.39,5.7,8.05,10.43,12.71].entries()){
  const l=4.725+(.073*Math.sin(n*4.73));
  const x=-82.569-.602*d+.7985*l,z=-470.411-.7985*d-.602*l,y=H(x,z)+.054;
  const a=.34*n+1.825;
  b.box('tint',x,y,z,.363,.103,.361,a,0x2f3030,false,true);
  b.disk('white',x,y+.28,z,.139,.501,a,0x3d3e41,12,true,.335);
  for(const [offset,radius,mat,colr]of [[.158,.134,'white',0xc8c8b9],[.329,.101,'white',0xcccac0],[.438,.075,'white',0xe1e0cd]]){
   b.disk(mat,x,y+offset,z,radius,.083,a,colr,12,true,1-.0155/radius)
  }
  b.disk('tint',x,y+.568,z,.049,.077,a,0x2a2b2b,12,true,.73);
  D.colliders.push({center:[x,y+.274,z],cylinder:[.644,.142],group:'bollard'})
 }
 northCorner(b,p);
 let poles=new Soup(),panels=new Soup();
 let snap=rng(1874);
 const cool=standard('创知路灯',0xedf3fa,.43,.12,{emissive:0xd4ecff,emissiveIntensity:.11});
 const row=[0,13.7,27.4,41.1,54.8].map(d=>[-160.6+.78801*d,163.2+.61566*d,.9076,true]);
 // Opposing grey lamp standards on the river-side arm at the Gate 2 crossing.
 for(const [u,v] of [[28.278,-12.74],[36.388,-12.834],[27.738,-33.44],[35.884,-33.353]])
  row.push([...point(141.048,322.626,.89478,u,v),.89478+(u>32?PI:0),true]);
 D.updates.push(()=>{cool.emissiveIntensity=.09+(U.night.value+.133*U.sky.value)*11.4});
 for(let [x,z,a,plaza] of [...D.g.lights,...row]){
  const silver=plaza||(x< -141&&x> -216&&z>103&&z<205&&Math.abs(.777*(x+162)+.632*(z-142))<6.7);
  if(Math.hypot(x+313.73,z-108.27)<.65)continue;
  // Four tall white poles on the lower carriageway are part of the engineering campus.
  if(Math.hypot(x+421.02,z+230.66)<.44||Math.hypot(x+450.26,z+259.03)<.44)continue;
  if(Math.abs(x+252.42)<.2&&Math.abs(z-165.36)<.2)continue;
  // Tie the pole to its own location. A single new tree must not move
  // hundreds of lamps away from the corresponding shadow maps.
  const variant=rng(Math.imul(Math.round(100*x),2166136261)^Math.imul(Math.round(100*z),16777619));
  let y=H(x,z);let h=6.7+(variant()-.5)*.5;
  let l=local(a,x,z,y);
  b.disk('darkMetal',x,y+.39,z,.108,.84,0,0xb4bdbd,8,false,.75);
  b.disk('steel',x,y+h/2,z,.066,h,a,0x979fa0,7,true,.57);
  b.beam('steel',l(0,0,h-.21),l(.95,0,h),.066,.081,0x777f81);
  b.box('darkMetal',...l(1.09,0,h),.75,.093,.304,[0,a,.108],0xffffff,false,false);
  b.box(silver?'创知路灯':'lamp',...l(1.03,0,h-.042),.62,.026,.251,[0,a,.108],0xffffff,false,false);
  if(variant()<.76&&!plaza){
   b.box('tint',...l(-.11,0,h+.31),.984,.05,.583,[.16,a,.046],0x2d3b49,false,false);
   b.disk('steel',x,y+h+.091,z,.041,.429,a,0xffffff,5,false);
  }
  let L=l(1,0,h-.2);D.lights.push({x:L[0],y:L[1],z:L[2],intensity:silver?87:57,radius:silver?17:15,c:silver?0xdaf0ff:0xffdbab,aim:l(2.94,0,.1),cone:.026,inner:.524,pole:true});D.colliders.push({center:[x,y+1.7,z],cylinder:[3.42,.093],group:'lamp'})
 }
 let k=0;
 for(let q of D.g.poi){
  let [x,z]=q.p,y=H(x,z);if(q.t==='bench'){bench(b,x,y,z,snap()*TAU,'公园长椅');continue}
  if(q.t!=='bus_stop'||D.data['bus.json']&&q.p[0]<461&&q.p[0]>-508)continue;
  let road=closestRoad(x,z),r=road?.road;if(!r)continue;
  let signDir=(x-road.x)*Math.sin(road.a)+(z-road.z)*Math.cos(road.a)>0?1:-1;
  let a=road.a+(signDir>0?PI:0);
  let [u,v]=point(road.x,road.z,a,0,-r.w/2-1.58);if(Math.hypot(u-x,v-z)>9||D.surface(u,v,1)==='void')continue;
  let c=H(u,v),l=local(a,u,v,c);
  let label=(q.name||'校内巴士').replace(/公交站|站台|站$/g,'');
  b.box('darkMetal',...l(0,0,1.36),.924,2.74,.176,a,0xffffff,true);
  let front=sign(label,'SUSTech    /    CAMPUS BUS',{bg:'#1a645e',ratio:2.83,pixels:512,weight:600});
  p.label(front,...l(0,.1,2.37),.885,.321,a);
  b.box('chalk',...l(0,.09,1.44),.858,1.438,.021,a);
  b.box('tint',...l(-.184,.11,1.405),.008,1.13,.016,a,0x258478,false,false);
  for(let j=0;j<8;j++){
   b.box('tint',...l(-.186,.115,.94+.141*j),.058,.053,.015,a,j===3?0xf59641:0x1e6969,false,false);
   b.box('darkMetal',...l(.054,.112,.94+.141*j),.27+.09*snap(),.014,.015,a,0xffffff,false,false)
  }
  b.box('steel',...l(0,0,2.694),.967,.084,.23,a);
  b.box('lamp',...l(0,.116,2.62),.849,.063,.02,a);
  if(!r.bridge&&q.name&&k%3!==2){
   let [X,Z]=point(u,v,a,2.18,-.38);
   if(!['asphalt','void'].includes(D.surface(X,Z,1)))bench(b,X,H(X,Z),Z,a,label+'候车椅');
  }
  k++
 }
 parent.add(b.flush(),p.flush())
}
export function streets(parent){
 roadPaint(parent);roadsidemodels(parent)
}

