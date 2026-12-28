import {crown,moon,crescents,timber,evenly,quadCollision,girderProfile,wideBeam} from './course.js';

const flange=0xa7acae, web=0x909fa7, inside=0x535b60;
function gutter(k,r,a,b,side,edge){
 const panel=r.k===moon&&(edge(a)*side>2.002||edge(b)*side>2.002);
 const wood=panel&&r.k===moon;
 const inner=u=>1.666*side, kerb=u=>edge(u)-side*.208;
 const strip=(id,x,z,y0,y1,col,s=1.51)=>{
    if(side===1)girderProfile(k,r,id,a,b,x,z,y0,y1,col,s);
    else girderProfile(k,r,id,a,b,z,x,y1,y0,col,s)
 };
 strip(wood?'planks':panel?'paint':'deck',kerb,inner,0,0,
   wood?0xc78b70:panel?0xab573c:0xcdced1,wood?1.92:2.8);
 strip('paver',edge,kerb,.006,.006,0xc9c4bd,1.76);
 strip('web',edge,edge,-.086,.006,0xc0c4c5);
 strip('web',edge,u=>edge(u)-side*.123,-.091,-.091,0x71838b);
 strip('web',u=>edge(u)-side*.121,edge,-.157,-.092,flange);
 // In wider viewing bays the cantilever projects from the same box girder.
 strip('web',u=>side*1.43,u=>edge(u)-side*.117,-.237,-.156,web);
 strip('web',u=>side*1.261,u=>side*1.431,-.781,-.236,web);
 strip('web',u=>side*1.298,u=>side*1.298,-.816,-.775,flange)
}
export function deck(k,r){
 const shell=quadCollision(k);
 const steps=evenly(0,r.L,.998);
 if(r.k===crown)steps.push(timber.a,timber.b),steps.sort((a,b)=>a-b);
 const edgeA=u=>r.edge(u,1),edgeB=u=>r.edge(u,-1);
 
 for(let i=1;i<steps.length;i++){
   const a=steps[i-1],b=steps[i],railY=r.k===moon&&a>134.89&&b<287.24?1.348:1.422,v=1+.016*Math.sin((a+b)*.31)+.013*Math.cos((a+b)*.511);
   const dark=k.tint(0xe0e0df,.83*v),bright=k.tint(0xf8f8fb,v);
   // Distance-based UVs avoid stretching when the path bends. The two tone
   // bands fade towards the drains and become less pronounced in direct sun.
   girderProfile(k,r,'deck',a,b,1.666,0,0,0,[dark,dark,bright,bright],2.8);
   girderProfile(k,r,'deck',a,b,0,-1.666,0,0,[bright,bright,dark,dark],2.8);
   gutter(k,r,a,b,-1,edgeB);gutter(k,r,a,b,1,edgeA);
   girderProfile(k,r,'web',a,b,-1.298,1.298,-.816,-.816,0x717f88);
   let p=(d,s,h=0,u=0)=>r.at(d,r.edge(d,s)-s*u,h);
   shell.quad(p(a,1),p(b,1),p(b,-1),p(a,-1));
   shell.quad(r.at(a,-1.3,-.816),r.at(b,-1.3,-.816),r.at(b,1.3,-.816),r.at(a,1.3,-.816));
   for(const s of [-1,1]){
     if(r.k===crown&&s===1&&a>=timber.a&&b<=timber.b)continue;
     // Give each rail a top edge, inside face and outside face. This keeps
     // loose objects on the viaduct and prevents walking through the railing.
     const A=(d,h,u=.086)=>p(d,s,h,u);
     const face=(v0,v1,v2,v3)=>s===1?shell.quad(v3,v2,v1,v0):shell.quad(v0,v1,v2,v3);
     face(A(a,-.019),A(b,-.019),A(b,railY),A(a,railY));
     face(A(a,railY),A(b,railY),A(b,railY,.013),A(a,railY,.013));
     face(A(a,railY,.013),A(b,railY,.013),A(b,-.139,.013),A(a,-.139,.013));
     face(r.at(a,s*1.27,-.81),r.at(b,s*1.27,-.81),A(b,-.126,.013),A(a,-.126,.013))
   }
 }
 for(let d of [0,r.L]){
   const {yaw}=r.basis(d);
   k.box('wall',...r.at(d,0,-.606),.73,1.118,3.823,0xd2d2c6,yaw);
   k.box('web',...r.at(d,0,-.044),.236,.075,3.804,0x80878c,yaw);
   k.box('joints',...r.at(d,0,.0015),.042,.004,3.804,0x474747,yaw)
 }
 shell.commit()
}
function pier(k,r,d,i){
 const {yaw,y}=r.basis(d),left=r.edge(d,-1),right=r.edge(d,1),u=(left+right)*.353;
 const W=right-left,extra=W>4, [x,,z]=r.at(d,u);
 let base=k.H(x,z),span=y-base;
 if(span<1.68)return;
 const spanX=r.k===moon?1.085:.929,head=-.972;
 // On the shallow slopes the seating plate and the fork both have to fit
 // between a low concrete pad and the underside of the steel box.
 const pad=Math.min(.588,Math.max(.112,.28*(span-1.65)));
 const arm=Math.max(.283,Math.min(2.64+Number(extra)*.69,span*.44,span+head-pad-.319));
 const foot=-span+pad,bottom=-span-.323,joint=head-arm;
 const tone=r.k===moon?0x889496:(i%5===3?0x87837f:0x778790);
 const at=(v,h,l=0)=>r.at(d+l,u+v,h);
 k.box('wall',...at(0,foot-.535),1.672,1.188,1.849,0xe2dcd1,yaw,true);
 k.box('web',...at(0,foot-.011),1.184,.092,1.185,0x7b858a,yaw);
 k.beam('web',at(0,foot-.101),at(0,joint+.166),spanX*.489,tone,1,14);
 const p=at(0,(bottom+joint)*.5);
 k.out.colliders.push({center:p,cylinder:[joint-bottom+.321,spanX*.499]});
 for(let s of [-1,1]){
   const end=extra?Math.min(2.14,(W*.5)-.96):1.176;
   k.beam('web',at(0,joint),at(s*end,head-.041),spanX*.399,tone,.849,12);
   k.box('web',...at(s*end,head-.013),.886,.188,.824,0x5d696c,yaw);
   k.box('joints',...at(s*end,-.85),.61,.065,.573,0x383937,yaw);
   k.box('web',...at(s*end,-.814),.781,.057,.736,0x707a7b,yaw)
 }
 k.box('web',...at(0,-.681),.731,.524,W-.266,0x818e95,yaw);
 k.box('web',...at(0,-.888),.844,.069,W-.223,0x666f75,yaw);
 k.nearby(x,z,'fix',()=>{
    for(let q of [-1,1])for(let s of [-1,1]){
      k.shape('rivets','cyl1_6',at(.458*q,foot+.048,s*.442),[.051,.057,.051],0x677379)
    }
    const dials=[foot+.325,joint-.412];
    for(let h of dials)if(h<joint-.169&&h>foot)k.beam('web',at(0,h-.016),at(0,h+.014),spanX*.495,0x859297,1,14)
 });
 k.out.bridgePiers.push({k:r.k,d,x,z,base,span})
}
export function support(k,r){
 // No foundation is placed on either carriageway below the first viaduct.
 const stations=r.k===crown?[
   18.42,41.35,64.35,87.61,110.57,133.86,157.63,181.39,205.16,228.96,251.74,
   280.24,298.9,321.15,353.08,376.91,400.71,424.53,448.26,472.07,495.84,
   519.55,543.33,567.11,590.96,614.74,638.53,662.32,683.29,704.16,720.02
 ]:[20.03,41.23,62.64,84.8,106.34,128.22,150.25,171.71,193.67,215.54,235.79,
    256.09,276.38,297.97,319.63,341.26,362.86,384.45,405.87,423.66];
 stations.forEach((d,j)=>pier(k,r,d,j));
 // Transverse diaphragms are visible below the overhang, in particular at the
 // two viewing platforms. The expansion ribs are narrower between bearings.
 for(let d=2.14;d<r.L-1;d+=4.61){
   const {x,z,yaw}=r.basis(d);
   k.nearby(x,z,'metal',()=>{
    for(let s of [-1,1]){
     let u=r.edge(d,s);
     wideBeam(k,'web',r.at(d,u-s*.09,-.171),r.at(d,1.34*s,-.543),.092,.109,0x818f97)
    }
   })
 }
}
