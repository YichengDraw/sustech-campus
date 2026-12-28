import {T,D,V,col,TAU,rng,smooth,lerp} from '../src/base.js';
import {Soup} from '../src/geom.js';
import {crownCard,leaves} from '../src/vegetation.js';

// Panos 393/394: a dense low crown tilts away from the two doors.
// The roots and tree well below the rail are inferred. Local y is the terrace.
export function yardTree(S){
 const F=S.old.move(-8.78,2.68),r=rng(394067),jitter=()=>r()*2-1;
 const az=(a,l,h)=>V(Math.cos(a)*l,h,Math.sin(a)*l);
 const group=(parent,label)=>{
    const obj=new T.Group();
    obj.name='避世楼 · '+label;obj.position.fromArray(F.at(0,0));obj.rotation.y=F.a;
    parent.add(obj);return obj
 };
 const tree=group(S.group,'屋侧常绿树'),detail=group(S.extra,'树盘和末梢'),distant=group(S.group,'庭树远景');
 const stem=new Soup(),fine=new Soup(),mass=new Soup(),sprays=new Soup(),farStem=new Soup(),farLeaf=new Soup();
 const wood=col(0xb7ae9b),lichen=col(0x777858),up=V(0,1,0);
 // Parallel transport the section around each elbow so the ridges and grain remain continuous.
 function pipe(dst,path,rad,n,steps,phase,flare=false){
   const spline=new T.CatmullRomCurve3(path);
   let last,side,s=0;
   for(let i=0;i<=steps;i++){
     const t=i/steps,p=spline.getPoint(t),d=spline.getTangent(t);
     if(last)s+=p.distanceTo(last);last=p;
     if(!side)side=V().crossVectors(d,Math.abs(d.y)>.85?V(1,0,0):up);
     side.addScaledVector(d,-d.dot(side)).normalize();
     const tng=V().crossVectors(d,side),base=dst.p.length/3;
     const k=t*(rad.length-1),ix=Math.min(rad.length-2,Math.floor(k)),radius=lerp(rad[ix],rad[ix+1],k-ix);
     for(let a=0;a<=n;a++){
       const phi=a*TAU/n,angle=phi+phase;
       const rib=.083*Math.sin(angle*3+p.y*.96)+.052*Math.cos(angle*5-p.y*1.58)+.033*Math.sin(phi*9+phase+t);
       // Short, asymmetric buttresses grown from the trunk itself, disappearing below grade.
       const toes=flare?Math.max(0,Math.sin(5*phi+.71*Math.sin(2*phi)+.77*p.y))**3*smooth(.85,0,p.y):0;
       const norm=side.clone().multiplyScalar(Math.cos(phi)).addScaledVector(tng,Math.sin(phi));
       const v=p.clone().addScaledVector(norm,radius*(1+rib)+toes*(.18+.072*Math.cos(3*phi)));
       const tint=wood.clone().lerp(lichen,.4*smooth(1.18,0,v.y)+.12*Math.max(0,norm.y))
          .multiplyScalar((.81+rib*1.38+.045*Math.cos(angle*2)+.21*smooth(.12,2.4,v.y))*(1-.21*smooth(.41,0,v.y)));
       if(flare)norm.y+=.49*smooth(.8,.01,p.y)+toes*.28;
       norm.normalize();
       dst.p.push(v.x,v.y,v.z);dst.n.push(norm.x,norm.y,norm.z);
       dst.uv.push(a/n*Math.max(.12,TAU*rad[0]*.86)+phase,s*.54+phase);
       dst.c.push(tint.r,tint.g,tint.b);
       if(a&&i){const A=base+a,B=A-n-1;dst.i.push(B-1,B,A,B-1,A,A-1)}
     }
   }
   return spline
 }
 function leader(pts,w,flare=false){
   const path=pts.map(a=>V(...a)),q=r()*TAU;
   pipe(farStem,path,w,5,4,q);
   return pipe(stem,path,w,flare?34:13,(pts.length-1)*3,q,flare)
 }
 const trunk=leader([[.048,-.125,-.04],[.018,.128,-.025],[-.007,.315,.012],[-.098,.605,.013],[-.292,1.08,.067],[-.44,1.44,.009],[-.529,1.95,-.046],[-.88,2.724,-.192],[-.904,3.47,-.359],[-1.25,4.273,-.21],[-1.443,5.385,.049],[-1.112,6.61,.26]],
  [.491,.422,.356,.306,.273,.29,.235,.211,.183,.144,.097,.048],true);
 const west=leader([trunk.getPoint(.365).toArray(),[-.81,1.46,.18],[-1.283,1.748,.304],[-1.898,2.334,.325],[-2.241,3.214,.631],[-2.825,4.252,.916],[-2.984,5.51,.72]],
  [.201,.173,.146,.133,.105,.073,.033]);
 const rear=leader([trunk.getPoint(.468).toArray(),[-.471,2.454,-.568],[-.521,3.315,-1.127],[-.345,4.14,-1.582],[-.716,5.241,-1.788],[-.609,6.477,-1.958]],
  [.172,.168,.123,.094,.061,.027]);
 const front=leader([trunk.getPoint(.502).toArray(),[-.28,2.7,.515],[-.164,3.25,.746],[.203,3.874,.972],[.393,4.682,1.517],[.023,5.79,1.772]],
  [.155,.124,.116,.095,.058,.028]);
 for(const [x,z,y,h,w] of [[-.073,0,.412,.891,.364],[-.32,.046,1.218,.82,.313],[-.523,-.031,1.976,.879,.25],[-.825,-.17,2.913,1.16,.229],[-.903,.17,1.571,.384,.217],[-1.244,.31,1.799,.42,.19],[-1.591,.316,2.044,.429,.165],[-1.911,.352,2.397,.54,.139]]){
   S.colliders.push({center:F.at(x,z,y),cylinder:[h,w]})
 }
 // Three partly buried feeder roots. The tips and lateral forks descend into the soil.
 for(const [a,b,l] of [[2.79,.34,1.058],[1.172,-.43,.847],[5.128,.22,.944]]){
   const p=pipe(fine,[az(a,.131,.504),az(a-.052,.314,.218),az(a+b*.16,.552,.109),az(a+b*.69,l*.82,.055),az(a+b,l,.002)],
     [.161,.122,.072,.036,.005],11,12,a);
   pipe(fine,[p.getPoint(.65),az(a-b*.14,.763,.052),az(a-b*.39,l*.935,-.008)],[.035,.018,.003],5,4,a)
 }
 // Scaffold boughs grouped in three uneven tiers. Keep the lower limbs clear of the tiled eaves.
 const branches=[
   [west,.537,-4.186,4.291,.398],[west,.726,-3.862,4.405,2.116],[west,.59,-3.824,4.665,-1.124],
   [front,.586,-1.341,4.337,2.786],[front,.7,.541,4.631,2.708],[front,.67,1.401,4.718,.259],
   [rear,.638,.748,4.932,-2.224],[rear,.673,-1.976,4.849,-2.727],
   [west,.828,-4.193,5.706,-.385],[west,.903,-3.276,5.949,1.524],[front,.888,-1.513,5.989,2.667],
   [front,.827,.719,5.961,1.435],[trunk,.744,1.041,6.024,-.348],[rear,.83,-2.853,5.932,-1.865],
   [rear,.943,-.798,6.214,-2.473],[trunk,.791,-2.822,6.733,.175],[trunk,.853,-1.413,6.975,1.385],
   [trunk,.876,-.196,6.876,-.375],[trunk,.931,-1.964,7.174,-.932]
 ];
 const center=V(-1.448,5.375,0);
 for(let [root,t,x,y,z] of branches){
   const start=root.getPoint(t),tip=V(x,y,z),a=Math.atan2(z-start.z,x-start.x);
   const bend=(u,d,h)=>start.clone().lerp(tip,u).add(az(a+Math.PI*.5,d,h));
   const arm=pipe(stem,[start,bend(.36,.183*jitter(),.252*jitter()),bend(.76,.263*jitter(),.046),tip],[.089,.058,.033,.016],7,6,a);
   for(let j=0;j<6;j++){
     const at=arm.getPoint(.402+.119*j),b=a+(j%2?-1:1)*(.66+r()*.947);
     const end=at.clone().add(az(b,.458+r()*.473,.177+r()*.527));
     if(end.x>.395)end.y=Math.max(end.y,5.037);
     const twig=pipe(fine,[at,at.clone().lerp(end,.61).add(az(b+.971,.137,-.071)),end],[.029,.018,.004],4,2,b);
     const core=end.clone().lerp(center,.44),baseColor=col(j%3===0?0x87a77b:0x96ae84)
       .multiplyScalar(.49+.575*smooth(3.74,8.33,end.y)+.158*r());
     for(let k=0;k<3;k++){
       const base=twig.getPoint(.462+k*.265),dir=b+(k-1)*1.489;
       const bud=base.clone().add(az(dir,.228+.25*r(),.21+.23*jitter()));
       if(k!==2)pipe(fine,[base,bud],[.012,.002],4,1,dir);
       for(let n=0;n<7;n++){
          const phi=dir+n*2.399963+.376*jitter(),len=.682+.573*r(),twist=jitter()*1.52;
          const d=az(phi,.472+.373*r(),.133+.674*jitter()).normalize();
          const q=base.clone().lerp(bud,.62+r()*.44),e=q.clone().addScaledVector(d,len);
          const c=baseColor.clone().multiplyScalar(.79+.338*r()+.12*d.y);
          crownCard(n>4?sprays:mass,q,e,len*(.923+.173*r()),twist,c,core);
          if(n===k)crownCard(farLeaf,q,e.clone().addScaledVector(d,.405),len*1.91,twist,c,core);
       }
     }
   }
 }
 // Lift entire leaf clusters near the ridge, retaining the original leaf shape and normals.
 for(const dst of [mass,sprays,farLeaf]){
   for(let i=0;i<dst.p.length;i+=12){
     let offset=0;
     for(let j=i;j<i+12;j+=3){
       const x=dst.p[j],y=dst.p[j+1],z=dst.p[j+2];
       if(x>1.08&&z>-4.12&&z<2.57)offset=Math.max(offset,4.234-.296*Math.abs(z+.775)-y)
     }
     if(offset)for(let j=i+1;j<i+12;j+=3)dst.p[j]+=offset
   }
 }
 const bark=new T.MeshStandardMaterial({name:'庭树 · 灰褐树皮',map:D.tex.bark,roughness:.977,vertexColors:true,side:T.DoubleSide});
 const green=leaves('oak');
 function canopy(parent,s,shadow){
   // Use the campus canopy shader so wind amplitude and phase follow local weather.
   const mesh=new T.InstancedMesh(s.toGeo(),green,1);
   mesh.setMatrixAt(0,new T.Matrix4());mesh.castShadow=shadow;mesh.receiveShadow=true;parent.add(mesh)
 }
 tree.add(stem.toMesh(bark));detail.add(fine.toMesh(bark,false));distant.add(farStem.toMesh(bark,false));
 canopy(tree,mass,true);canopy(detail,sprays,false);canopy(distant,farLeaf,false);
 treeWell(S,F,detail,r);
 distant.visible=false;
 S.updates.push((dt,t,camera)=>{
   const p=camera.position;
   const far=(p.x-F.x)**2+(p.y-F.y-5)**2+(p.z-F.z)**2>168**2;
   tree.visible=!far;distant.visible=far
 });
}

function treeWell(S,F,detail,r){
 const s=new Soup(),grit=new Soup();
 const rad=a=>1.196+.047*Math.sin(4*a)-.074*Math.cos(a)-.041*Math.sin(3*a);
 const height=(d,a)=>.018+.138*smooth(1.096,.147,d)+.012*Math.sin(3*a+d)*Math.cos(7*a)*smooth(1.2,.73,d);
 const edge=(d,a,h)=>[Math.cos(a)*d,h,Math.sin(a)*d];
 const n=51;
 // A low patch of soil between the paved bands with an uneven, mossed edge.
 for(let k=0;k<10;k++){
   for(let i=0;i<=n;i++){
     const j=s.p.length/3,a=TAU*i/n,d=rad(a)*(.13+.097*k),h=height(d,a);
     const [x,y,z]=edge(d,a,h);
     const color=col(0xb48c66).lerp(col(0x87854a),smooth(.61,1.06,d)*(.59+.31*Math.cos(a*4.03)))
        .multiplyScalar((.463+smooth(.27,.739,d)*.611)*(.683+r()*.637));
     s.p.push(x,y,z);s.n.push(x*.127,1,z*.127);s.c.push(color.r,color.g,color.b);s.uv.push(x*.962,z*.962);
     if(k&&i)s.i.push(j-n-2,j-n-1,j,j-n-2,j,j-1)
   }
 }
 // Former masonry edging lies almost flush with the terrace.
 for(let i=0;i<26;i++){
   const a=TAU*i/26,b=TAU*(i+1)/26-.0065,h=.033+.013*r();
   const ring=(angle,d,y)=>edge(rad(angle)+d,angle,y);
   const c=col(0xc2b9a4).multiplyScalar(1.196+.467*r());
   const A=ring(a,-.019,h),B=ring(b,-.019,h),C=ring(b,.066,h),E=ring(a,.066,h);
   s.quad(A,B,C,E,c,.26,.077,a,.7);
   s.quad(E,C,ring(b,.071,-.014),ring(a,.071,-.014),c,.26,.069,a,.916);
   s.quad(B,A,ring(a,-.022,.009),ring(b,-.022,.009),c,.26,.017,a,.717)
 }
 detail.add(s.toMesh('concrete',false));
 const palette=[0x765331,0x755321,0x8b6835,0xab8544,0x8b762e,0xb89151,0x665630,0x925438];
 for(let i=0;i<197;i++){
   const a=r()*TAU,d=i<143?.38+r()*(rad(a)-.45):rad(a)+.168+.629*r()**1.85;
   let x=d*Math.cos(a),z=d*Math.sin(a);
   if(x>1.248||z>1.92)continue;
   const y=(i<143?height(d,a):0)+.011,L=.029+r()*.052,phi=TAU*r();
   const m=Math.cos(phi)*L,v=Math.sin(phi)*L,c=col(palette[i%palette.length]).multiplyScalar(.683+.622*r());
   const tip=[x+m,y+.012*r(),z+v],base=[x-m,y-.002,z-v],q=[x,y+.011,z];
   for(const side of [-1,1]){
      const w=side*(.297+.138*r()),u=v*w,g=-m*w;
      const l=[x-.43*m+u,y+.002,z-.43*v+g],b=[x+.271*m+u*.934,y+.006*r(),z+.271*v+g*.934];
      if(side>0)c.multiplyScalar(.798);
      grit.tri(base,l,q,c);grit.tri(l,b,q,c);grit.tri(q,b,tip,c)
   }
 }
 // Pebbles and flecks of loose earth, in the same draw as the leaf litter.
 for(let i=0;i<113;i++){
   const a=TAU*r(),d=.443+(rad(a)-.491)*r(),x=d*Math.cos(a),z=d*Math.sin(a),y=height(d,a);
   const L=.005+.014*r(),c=col(i%3?0x795339:0x867059).multiplyScalar(.41+r());
   const q=[x,y+.009+L*.573,z],A=[x-L,y,z-L*.5],B=[x+L*.7,y,z-L],C=[x+L*.45,y,z+L];
   grit.tri(A,q,B,c);grit.tri(B,q,C,c);grit.tri(C,q,A,c.multiplyScalar(.762))
 }
 // New shoots between the roots; each blade has a dark, folded underside.
 for(let i=0;i<31;i++){
   const a=.79+4.723*r(),d=.63+.416*r(),x=d*Math.cos(a),z=d*Math.sin(a),y=height(d,a)-.01;
   for(let k=0;k<6;k++){
      const u=k*2.4+r(),dx=Math.cos(u),dz=Math.sin(u),L=.043+r()*.131;
      const A=[x,y,z],B=[x+dx*.052+dz*.013,y+L*.69,z+dz*.052-dx*.013],
            C=[x+dx*L,y+L*.814,z+dz*L],E=[x+dx*.044-dz*.011,y+L*.712,z+dz*.044+dx*.011];
      const c=col(k%2?0x63752a:0x80933c).multiplyScalar(.586+r()*.532);
      grit.tri(A,C,B,c);grit.tri(A,C,E,c.multiplyScalar(.814))
   }
 }
 detail.add(grit.toMesh(new T.MeshLambertMaterial({name:'树盘 · 叶和草芽',vertexColors:true,side:T.DoubleSide}),false));
 S.n.contact(...F.at(-.218,.021,-.011),3.8,3.218,F.a-.17);
 S.n.contact(...F.at(-.372,.11,-.008),5.452,4.93,F.a+.684)
}
