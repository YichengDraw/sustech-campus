import {southParking} from './pondShuttle.js';
// Survey from the two northern walks and the western entrance of Lynn.
// Existing root centres are retained so the soil, grate, collision shape and
// reflected tree meet at the same point. Widths are single-view estimates.
import {T,D,TAU,V,H,col,rng,lerp,landmarkGroup} from './base.js';
import {youngForkAt,stem} from './floraLeader.js';
import {Batch,Soup} from './geom.js';
const Y=V(0,1,0);
export function pondHabit(k){
 if(k.t===5)return;
 const {x,z}=k;
 if(x> -199&&x< -152&&z>175&&z<190){
    // Reduce reflected skylight below the dense spreading canopy.
    k.value*=x< -183?(k.t===13?.981:.591):.601;
    if(Math.abs(x+197.32)<.04)k.lean=new T.Quaternion().setFromUnitVectors(Y,V(.062,1,.036).normalize());
 }
 if(x> -214&&x< -204&&z>199&&z<220)k.value*=k.t===1?.584:.789;
 if(x> -143&&x< -135&&z> -21&&z< -5)k.value*=.517;
 if(x> -126&&x< -79&&z>457&&z<480)k.value*=.562;
 if(x> -316&&x< -297&&z>277&&z<301)k.value*=.532;
 if(x> -101&&x< -70&&z>412&&z<425&&k.t!==4)k.value*=.586;
 if(Math.abs(x+149.21)<.04&&Math.abs(z-27.829)<.04)k.value*=.797;
 if(Math.abs(x+150.887)<.04&&Math.abs(z-38.184)<.04)k.value*=.699;
 if(Math.hypot(x+68.36,z-199.59)<.04)k.value*=.748;
}
// Bind climbing strands to the bent trunk computed by floraLeader. Each
// curve emerges from the root flare and merges back into the living bark.
function braided(b,k,r,scale){
 const az=k.variation*TAU,R=new T.Quaternion().setFromAxisAngle(Y,az);
 if(k.lean)R.premultiply(k.lean);
 const s=.098*Math.sin(k.variation*58.731+4.61);
 const whorl=k.variation>=.21&&k.variation<=.74;
 function axis(y){
   const p=youngForkAt(y/k.s,whorl);
   return p.multiply(V(k.s*k.scaleX*(1+s),k.s,k.s*k.scaleX*(1-s))).applyQuaternion(R).add(V(k.x,k.y,k.z))
 }
 const N=scale>.85?10:6,rad=k.scaleX*k.s*.143;
 const points=Array.from({length:11},(_,i)=>axis(.101+i*.192*scale));
 for(let j=0;j<N;j++){
   const angle=j*TAU/N+.535*r(),w=(.011+.024*r())*scale;
   const sweep=(j%3===0?-1:1)*(2.117+1.494*r());
   const main=[],rr=[];
   const reach=scale*(.17+.237*r());
   for(let i=0;i<11;i++){
     const t=i/10,a=angle+sweep*t+.263*Math.sin(i*.657+j);
     const radius=rad*(.976+.163*Math.sin(j*1.71+t*8.12))*(1.-.99*t**8)+reach*Math.exp(-i*1.39);
     const p=points[i].clone().add(V(radius*Math.cos(a),0,radius*Math.sin(a)));
     if(i===0)p.y=k.y-.017;
     main.push(p);rr.push(w*(.74+.32*r())*(1.097-.734*t)+.014*Math.exp(-i*.34))
   }
   const tone=col([0xc9bcaf,0xcfbda7,0xe8dbc5,0xdbccb4][j%4]).multiplyScalar(1.986);
   const tree=stem(b,main,rr,tone,22,6,true);
   if(j%2===0){
     const first=tree.getPoint(.096);
     const X=Math.cos(angle+.516),Z=Math.sin(angle+.516);
     const p=V(k.x+.939*reach*X,k.y+.093,k.z+.939*reach*Z);
     const end=V(k.x+reach*1.634*X,k.y-.035,k.z+reach*1.634*Z);
     stem(b,[first,p,end],[w*.866,w*.55,.007],tone,6,5)
   }
 }
}
function tripod(b,k){
 // Binding heights and toe spread from the overlapping views at 101/103.
 const h=1.724,r=.103,az=k.variation*TAU;
 const p=youngForkAt(h/k.s,k.variation>=.21&&k.variation<=.74);
 const tilt=new T.Quaternion().setFromAxisAngle(Y,az);
 const center=p.multiply(V(k.s*k.scaleX,k.s,k.s*k.scaleX)).applyQuaternion(tilt).add(V(k.x,k.y,k.z));
 const top=center.y;
 b.disk('tint',center.x,top,center.z,r+.024,.114,0,0x655546,14);
 for(let i=0;i<3;i++){
   const a=TAU*i/3+.911,x=Math.cos(a),z=Math.sin(a);
   const footX=k.x+1.18*x;
   const footZ=Math.max(184.909+.277*(footX+188.35),k.z+1.18*z);
   const q=[footX,k.y+.041,footZ],end=[center.x+r*x,top+.072,center.z+r*z];
   const along=t=>end.map((v,j)=>lerp(q[j],v,t));
   b.rod('aluminium',q,end,.025,0xadad9f,8);
   b.rod('tint',q,along(.061),.027,0x635e4e,8);
   for(let t of [.39,.47,.847,.884,.954])b.rod('tint',along(t),along(t+.014),.028,0x484644,8)
 }
}
function serviceBox(b,x,y,z){
 // White utility mast and two-colour bin on the planted side of the steps.
 b.disk('white',x,y+2.244,z,.047,4.51,0,0xe5e2dd,14,true,.77);
 b.disk('tint',x,y+.282,z,.095,.582,0,0xbdbcb4,12);
 b.disk('aluminium',x,y+.034,z,.178,.057,0,0x858883,10);
 b.box('tint',x+.092,y+2.473,z+.008,.161,.403,.241,0,0x9c998d);
 for(let h of [2.178,2.748])b.disk('tint',x,y+h,z,.054,.021,0,0x76746d,12);
 b.box('white',x-.121,y+4.361,z,.397,.098,.141,0,0xd0cfc9);
 b.disk('tint',x-.274,y+4.26,z,.082,.109,0,0x393b36,12);
 b.disk('tint',x-.274,y+4.208,z,.049,.027,0,0x1f2524,12);
 const u=x+.135,v=z-.334;
 b.box('tint',u,y+.044,v,.526,.094,.386,0,0x464742);
 for(const side of [-1,1]){
   const d=u+side*.143;
   b.box('tint',d,y+.389,v,.278,.667,.385,0,side>0?0x5a9098:0x8da367);
   b.box('white',d,y+.735,v,.291,.058,.411,0,0xb0b5b2);
   b.box('tint',d,y+.769,v-.038,.204,.013,.201,0,0x282e30);
   b.box('white',d,y+.476,v-.191,.121,.118,.006,0,0xc5cac1)
 }
 b.contact(u,y+.007,v,.839,.867);
 D.colliders.push({center:[x,y+2.218,z],cylinder:[4.435,.061],group:'utility'});
 D.colliders.push({center:[u,y+.383,v],size:[.576,.773,.419],group:'bin'})
}
function hatch(b,x,y,z,r){
 b.disk('tint',x,y,z,r+.032,.023,0,0xad8c55,48,false);
 b.disk('tint',x,y+.014,z,r,.014,0,0x474444,48,false);
 for(let j=-8;j<=8;j++){
  const s=j*r*.105,length=1.891*Math.sqrt(r*r-s*s);
  b.box('tint',x,y+.022,z+s,length,.003,.005,0,0x5d534c,false,false)
 }
 for(let k of [-1,1])b.box('tint',x+r*.771*k,y+.023,z,.027,.004,.093,0,0x232220,false,false)
}
export function pondAccents(own,trees){
 southParking(own);
 const g=new T.Group();own.add(g);landmarkGroup(g,-190,201,112);
 const b=new Batch('琳恩 · 北池灯、树牌与西桥榕根',g),r=rng(103105),roots=new Soup();
 const rootBark=D.mats.trunk.clone();rootBark.name='西桥 · 树皮';rootBark.vertexColors=true;rootBark.color.set(0xcac1ad);
 const lookup=(x,z)=>trees.find(t=>Math.abs(t.x-x)<.035&&Math.abs(t.z-z)<.035);
 for(const [x,z,scale] of [[-206.418,205.252,1],[-208.623,206.047,.477],[-210.367,205.234,.613],[-207.047,202.963,.473]]){
   const t=lookup(x,z);
   if(t&&t.t===10)braided(roots,t,r,scale)
 }
 if(roots.p.length){
   const mesh=b.mesh(roots.toGeo(),rootBark,true,true);mesh.name='西桥 · 贴生气根';
 }
  // Runnels break the turf at the foot of the west trees. Their last
 // few centimetres bury themselves in the varying height of the lawn.
 const rise=new Soup();
 for(const [x,z,L] of [[-206.418,205.252,1.339],[-210.367,205.234,.659],[-208.623,206.047,1.07],[-205.63,201.663,1.221],[-207.047,202.963,1.371]]){
   const tree=lookup(x,z);
   if(!tree)continue;
   for(let j=0;j<9;j++){
     const angle=j*.69813+.5*r(),reach=(.475+.735*r())*L,offset=r()-.5;
     const radial=t=>{const w=angle+offset*.521*t+.085*Math.sin(t*12.92+j);
       const a=x+reach*t*Math.cos(w),c=z+reach*t*Math.sin(w);
       return V(a,H(a,c)+.012+.041*Math.exp(-t*9.21)-.021*t+.014*Math.sin(t*12.3+j)-.071*t**6,c)
     };
     const path=Array.from({length:7},(_,k)=>radial(k/6));
     const radii=path.map((q,i)=>(.018*(1-i/6)+.057*Math.exp(-.917*i))*(.728+.531*r()));
     const color=col([0xe9dcc2,0xe8d9bd,0xcec3ae,0xc8bba8][j%4]).multiplyScalar(2.71);
     stem(rise,path,radii,color,16,7,false);
     if(j%3===0){
       let P=path[2],Q=path[4].clone().add(V(.142*Math.cos(angle+1.3),0,.142*Math.sin(angle+1.3)));
       stem(rise,[P,Q,Q.clone().add(V(.308*Math.cos(angle+.415),-.046,.308*Math.sin(angle+.415)))],[.019,.015,.003],color,9,6,false)
     }
   }
 }
 if(rise.p.length){
   const geo=rise.toGeo(),obj=b.mesh(geo,rootBark,true,true);
   obj.name='西桥草坡 · 露出草缝的树根';
 }

 // The short stone cap at the curb sits just above the walking surface.
 const X=-208.977,Z=204.015,Y0=H(X,Z),A0=-.598;
 b.box('white',X,Y0+.159,Z,.327,.323,1.284,A0,0xd8c4a5,true);
 b.box('white',X,Y0+.337,Z,.345,.039,1.301,A0,0xebdbc2);
 b.box('white',X,Y0+.292,Z,.336,.011,1.296,A0,0xa68e75);
 b.contact(X,Y0+.021,Z,.694,1.867,A0);

 // Fallen leaves have a dry, turned-over edge and a darker central vein.
 const chips=new Soup(),small=rng(105204);
 for(let j=0;j<358;j++){
    const x=-210.18+6.591*small(),z=202.21+5.784*small();
    if(x< -206.17-.62181*(z-197.35)+.22)continue;
    const y=H(x,z)+.031+.009*small();
    const theta=small()*TAU,u=Math.cos(theta),v=Math.sin(theta);
    const L=.014+.083*small()**2,w=(.134+.201*small())*L;
    const P=(a,b,h)=>[x+a*L*u+b*v*w,y+h*L,z+a*L*v-b*u*w];
    const C=col([0x90722c,0x74783b,0x876039,0xd5ae68,0xbab478,0x95785a][j%6]);
    chips.quad(P(0,0,-.059),P(.534,0,.054),P(1,0,-.062),P(.459,1,.133),C);
    chips.quad(P(1,0,-.062),P(.534,0,.054),P(0,0,-.059),P(.489,-1,.083),C.clone().multiplyScalar(.721));
 }
 const vellum=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.879});
 b.mesh(chips.toGeo(),vellum,false,true).name='西桥草坡 · 落叶';

 const tree=lookup(-190.007,185.932);
 const farther=lookup(-188.35,184.985);
 if(farther)tripod(b,farther);
 serviceBox(b,-174.318,H(-174.318,184.65)+.003,184.65);
 if(tree){
   const y=tree.y+.088;
   const f=.429,X=Math.cos(f),Z=Math.sin(f);
   b.disk('tint',tree.x,y+.775,tree.z,.110,.021,.08,0x8b8c7b,18);
   b.box('aluminium',tree.x-.102*X,y+.751,tree.z-.102*Z,.012,.122,.098,-f,0x78aba4);
   b.box('white',tree.x-.114*X,y+.759,tree.z-.114*Z,.007,.053,.067,-f,0xc3e2cd);
 }
 const side=lookup(-208.623,206.047);
 if(side){
   hatch(b,-208.36,side.y+.091,206.928,.283);
 }
 b.flush()
}
