// The shoulder, elbow and wrist bend separately. Hand feathers fan into a
// rounded tip. The feet start below water, then extend past the tail in flight.
import {T,TAU,clamp,lerp,smooth,rng} from '../src/base.js';
import {Sculpt,solid,section} from './swans/sculpt.js';

const {cos,sin,hypot,sqrt,pow}=Math;
const trunk=[
 [-.259,.306,.001,.001],[-.235,.304,.023,.013],[-.198,.301,.039,.022],
 [-.162,.299,.047,.039],[-.126,.297,.055,.057],[-.072,.296,.073,.076],
 [-.016,.303,.077,.082],[.027,.312,.072,.084],[.065,.322,.063,.075],
 [.089,.329,.053,.063],[.117,.34,.035,.048],[.133,.352,.014,.023],[.137,.357,.001,.001]
];
function chest(){
 const g=new Sculpt(),random=rng(1156);
 g.body(trunk,31,22,(x,y,z)=>{
   const shadow=smooth(-.96,.72,y);
   return [.79+.295*shadow,.81+.266*shadow,.88+.165*shadow]
 },{uv:1.8});
 // Overlapping tail blades, then the fine plumes resting on the keel and back.
 for(let i=-5;i<=5;i++){
   let n=i/5,l=.153-.027*n*n+.006*random();
   g.patch(7,4,(u,v)=>{
     let s=v*2-1,rad=.0132*pow(1-u*u*u*u,.51);
     g.point(-.119-u*l,.33-.034*u+.0037*sin(Math.PI*u)-.0131*n*n-.0026*s*s,
       n*(.028+.031*u)+s*rad,[.986-.089*v,.983-.071*v,1.-.069*v],u*.58,v*.09)
   },true)
 }
 for(let side of [-1,1]){
   for(let k=0;k<28;k++){
     let x=.021+random()*.062,z=side*(.005+random()*.041),y=.389-.011*Math.abs(z)/.045+random()*.006;
     let length=.147+.158*random(),h=.010+random()*.042,b=.0005+random()*.0021;
     g.patch(8,2,(u,v)=>{
       let s=2*v-1;
       g.point(x-u*length,y+.012*sin(Math.PI*u)-h*u*u-.022*u**4-.0003*s*s,
          z*(1+.34*u)+s*b*(1-u*u),0xfffdf9,u*.35,v*.015)
     },true)
   }
   for(let i=0;i<16;i++){
     let r=random(),x=.100+.013*r,z=side*(.033*random()),len=.059+.029*random();
     g.patch(5,2,(u,v)=>{
       g.point(x+.008*sin(Math.PI*u)-(.025+.013*r)*u*u,.342+.031*r-len*u,z*(1+.18*u)+.005*(v-.5)*(1.-u),
        i%3?0xfffef8:0xf8f9f4,u*.28,v*.027)
     },true)
   }
 }
 return g.finish()
}
function skull(){
 const g=new Sculpt();
 const head=[
  [-.047,-.004,.0001,.001],[-.043,-.002,.014,.013],[-.035,.001,.022,.023],
  [-.022,.004,.026,.029],[-.005,.004,.0285,.030],[.011,.004,.026,.0265],
  [.024,.001,.022,.020],[.035,-.002,.016,.014],[.047,-.003,.0064,.006],[.049,-.004,.001,.001]
 ];
 g.body(head,22,20,(x,y,z)=>y<-.53?0xedece0:0xfffef6,{uv:.64});
 for(let side of [-1,1]){
    g.ellipse(.023,.0003,side*.0193,.0218,.0097,.0028,0xb6a847,16,10,side*.296,-.144);
    g.ellipse(.031,-.0017,side*.0163,.0155,.0061,.0027,0xd6ad42,16,8,side*.314,-.143);
    g.ellipse(.0132,.0045,side*.0255,.008,.008,.0029,0x6c652a,18,9,side*.19);
    g.ellipse(.0135,.0047,side*.0264,.0068,.0068,.0032,0xe1c22d,22,10,side*.19);
    g.ellipse(.0139,.0047,side*.0279,.00461,.00461,.0027,0x141715,18,9,side*.19);
    g.ellipse(.0154,.0067,side*.0303,.00121,.00114,.00057,0xffffff,10,5,side*.19);
    // Two flattened occipital plumes with the quills tucked into the crown.
    g.patch(10,3,(u,v)=>{
      let w=sin(u*Math.PI)**.54;
      g.point(-.016-u*(.100+side*.009),.024+.004*w-.041*u*u+.002*v,
        side*(.011+.016*u-.002*u*u)+(v-.5)*.0067*w,0xfffef7,u*.22,v*.12)
    },true)
 }
 return g.finish()
}
function eyelid(){
 const g=new Sculpt();
 for(let d of [-1,1])g.patch(6,10,(u,v)=>{
   let az=(v-.5)*2.82,el=(u-.5)*2.82;
   let dx=.0084*cos(el)*sin(az);
   g.point(.0133+dx,.009*sin(el),d*(.0253+.00648*cos(el)*cos(az)-.18*dx),
     u<.18?0xbcb796:0xe3dfc5,u*.02,v*.04)
 },d<0);
 return g.finish()
}
function bill(lower){
 const g=new Sculpt();
 const color=(x,c,s)=>x>.147?0x987133:x<.039?0xdba02d:c>.6?0xe1a137:c<-.18?0xd5871a:0xfcb528;
 if(lower){
   g.body([[.020,-.006,.014,.0006],[.035,-.009,.014,.0067],[.061,-.009,.0105,.0051],[.101,-.008,.0057,.0038],[.145,-.007,.0014,.0012],[.155,-.0066,.0004,.0003]],
     20,10,(x,y)=>y>.4?0x7c4a11:x<.046?0xe8ac36:0xffc344);
 }else{
   g.body([[.022,.0001,.012,.002],[.031,.001,.016,.009],[.039,.001,.0144,.010],[.056,.001,.0118,.0074],[.092,-.001,.008,.005],[.133,-.003,.003,.0028],[.153,-.0048,.0014,.0014],[.16,-.0062,.0001,.0001]],
      24,12,(x,y,z)=>y<-.69?0x784b23:color(x,y,z));
   for(let d of [-1,1]){
     g.ellipse(.05,.0054,d*.0114,.0063,.0013,.001,0x896425,10,6,.177*d,-.056);
     g.ellipse(.037,-.0056,d*.0127,.024,.00079,.0009,0x995721,12,5,.189*d,-.041)
   }
 }
 return g.finish()
}
function shaft(g,start,end,r1,r2,color,n=9){
 let dir=end.clone().sub(start).normalize(),perp=new T.Vector3(0,0,1).cross(dir);
 if(perp.length()<.03)perp.set(0,1,0).cross(dir);
 perp.normalize();
 const lateral=dir.clone().cross(perp);
 g.patch(2,n,(u,v)=>{
   let a=v*TAU,r=lerp(r1,r2,u);
   const p=start.clone().lerp(end,u).addScaledVector(perp,r*cos(a)).addScaledVector(lateral,r*sin(a));
   g.point(p.x,p.y,p.z,color,u*.26,v*.06);
 },false,true);
}
function hindlimb(){
 const h=new Sculpt(),leg=new Sculpt(),foot=new Sculpt(),v=(...a)=>new T.Vector3(...a);
 // Long exposed tibiotarsus and tarsometatarsus. The visible rear joint is
 // the ankle. The knee stays hidden by the white flanks.
 h.body([[-.213,.0,.006,.006],[-.188,.0,.0065,.0068],[-.132,.0,.0074,.0072],[-.116,0,.0087,.0086],[-.092,0,.013,.0135],[-.059,0,.023,.023],[-.024,0,.024,.027],[0,0,.002,.002]],20,11,(x,y)=>x<-.107?0x343933:x<-.1?0xd3d4c6:0xedf0e7);
 h.ellipse(-.2105,0,0,.013,.0086,.0083,0x302f29,10,7);
 shaft(leg,v(0,0,0),v(-.174,0,0),.0056,.0042,0x292e2a);
 for(let i=0;i<9;i++){
   let x=-.009-i*.003;
   shaft(leg,v(x,0,0),v(x-.001,0,0),.00588,.00576,0x474942,7)
 }
 leg.ellipse(-.173,0,0,.0081,.0052,.0062,0x373b2d,10,7);
 for(let k=-1;k<=2;k++){
   let dx=k===2?-.036:k===0?.068:.051,dz=k===2?.002:k*.036;
   let a=v(0,0,0),b=v(dx*.529,-.006,dz*.533),c=v(dx,-.0071,dz),d=v(1.15*dx,-.012,1.13*dz);
   shaft(foot,a,b,.0038,.0026,0x454833,7);shaft(foot,b,c,.0027,.0019,0x393c2c,7);
   shaft(foot,c,d,.00191,.0002,0x26291e,6)
 }
 return {upper:h.finish(),lower:leg.finish(),claws:foot.finish()}
}
function neckMesh(mat){
 const sides=12,segments=32,v=new T.Vector3(),normal=new T.Vector3(),bin=new T.Vector3(),dir=new T.Vector3();
 const buf=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((segments+1)*sides*3),3).setUsage(T.DynamicDrawUsage);
 const n=new T.BufferAttribute(new Float32Array(p.array.length),3).setUsage(T.DynamicDrawUsage);
 let uv=[],rgb=[],idx=[];
 const points=Array.from({length:7},()=>new T.Vector3()),curve=new T.CatmullRomCurve3(points);
 const gauge=[.049,.034,.025,.021,.019,.0195,.019];
 for(let i=0;i<=segments;i++)for(let j=0;j<sides;j++){
   let k=sides*i+j,l=sides*i+(j+1)%sides;
   uv.push(i/segments*1.68,j/sides*.39);
   let a=.03*cos(j*TAU/sides)+.019*sin(6*i/segments);
   rgb.push(1.022+a,1.016+a,.987+a);
   if(i)idx.push(k-sides,l-sides,k,l-sides,l,k)
 }
 buf.setAttribute('position',p);buf.setAttribute('normal',n);buf.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 buf.setAttribute('color',new T.Float32BufferAttribute(rgb,3));buf.setIndex(idx);buf.boundingSphere=new T.Sphere(new T.Vector3(.2,.45,0),.65);
 const mesh=solid(buf,mat,'白鹭 · 颈羽');
 function pose(){
   for(let i=0;i<=segments;i++){
     let u=i/segments,prox=6*u,k=Math.min(5,~~prox),radius=lerp(gauge[k],gauge[k+1],prox-k);
     curve.getPoint(u,v);curve.getTangent(u,dir);
     normal.set(dir.y,-dir.x,0).normalize();bin.crossVectors(dir,normal).normalize();
     for(let j=0;j<sides;j++){
       let idx=i*sides+j,a=j*TAU/sides,c=cos(a),s=sin(a);
       let x=normal.x*c+bin.x*s,y=normal.y*c+bin.y*s,z=normal.z*c+bin.z*s;
       p.setXYZ(idx,v.x+x*radius,v.y+y*radius,v.z+z*radius);
       n.setXYZ(idx,x,y,z)
     }
   }
   p.needsUpdate=n.needsUpdate=true;
 }
 return {mesh,points,pose}
}


// One feather atlas in metres. The closed outline is fitted to the elliptical
// cross sections of the breast, including the overlap above the primaries.
function wingShape(){
 const g=new Sculpt(),fold=[],open=[],random=rng(6705);
 const leading=[.083,.042,.021,.029,.061,.088,.092,.078,.049,.003,-.048];
 const rear=[-.119,-.163,-.199,-.208,-.223,-.224,-.217,-.193,-.174,-.134,-.048];
 function sample(row,u){
   let n=clamp(10*u,0,10),k=Math.min(9,Math.floor(n));
   return lerp(row[k],row[k+1],n-k)
 }
 for(let side of [-1,1]){
   function vertex(u,v,layer,tint,tu,tv,bias=0){
     let r=.039+u*.656;
     let x=lerp(sample(leading,u),sample(rear,u),v)+bias;
     let camber=.028*sin(Math.PI*v)*(.73+.27*cos(Math.PI*u))-.017*v+.004*sin(u*6.4);
     let y=.017+camber+layer;
     let X=.044+.54*x-.313*u+.033*u*u;
     let [yc,rz,ry]=section(trunk,clamp(X,-.222,.103));
     let a=.344+clamp(v,-.11,1.15)*1.87-.24*u;
     let alt=.011+layer*1.35+.004*sin(u*Math.PI);
     let Y=yc+(ry+alt)*cos(a)+.008*pow(u,2.8)-.0025;
     let Z=(rz+alt)*sin(a)*side;
     g.point(X,Y,Z,tint,tu,tv);
     fold.push(X,Y,Z);open.push(x,y,side*r)
   }
   // A soft upper arm, primary and secondary remiges and two rows of coverts.
   g.patch(20,7,(u,v)=>vertex(.949*u,.65*v,-.0033,[.948,.953,.96],u*1.55,v*.73),side<0);
   g.patch(18,5,(u,v)=>vertex(.942*u,.61*v,-.026*sin(Math.PI*v),[.858,.883,.926],u*1.5,v*.63),side>0);
   for(let row=0;row<3;row++){
     let count=[22,19,17][row],len=[.86,.56,.36][row];
     for(let i=0;i<count;i++){
       let q=(i+.5)/count,outer=smooth(.5,1,q);
       let start=.121+random()*.022-row*.042,drift=outer*(.301-row*.076)+.012;
       let span=1.35*(1-.095*outer)/count;
       let tone=.94+random()*.074,extra=(random()-.5)*.051;
       g.patch(row===0?8:6,4,(s,b)=>{
         let along=2*b-1,tip=pow(s,3.8);
         let width=span*(.44+.56*pow(s,.46))*sqrt(Math.max(.00012,1.-s**17));
         let u=clamp(q-drift*(1-s)-along*width*.5,0,.9998);
         let v=start+(len+extra)*s-.031*tip*along*along;
         const dark=.964+.058*pow(Math.abs(along),.35)-.084*along*along+.043*sin(Math.PI*s);
         let color=[dark*tone,dark*tone*1.007,dark*tone*1.019];
         let rise=.001+.0028*row+.0016*(1-along*along)+.001*(1-b)-.006*tip;
         vertex(u,v,rise,color,s*(.41-.065*row),(b+.04*along)*.09+.015*i,-.015*tip*outer)
       },side<0)
     }
   }
 }
 const geom=g.finish();geom.boundingSphere=new T.Sphere(new T.Vector3(0,.34,0),.86);
 return {geom,fold:new Float32Array(fold),open:new Float32Array(open)}
}
function wingRig(w,mat){
 let g=w.geom.clone(),mesh=solid(g,mat,'白鹭 · 初级、次级飞羽与覆羽');
 let past=-1,pastPhase=-1;
 const pos=g.attributes.position.setUsage(T.DynamicDrawUsage);
 const normal=g.attributes.normal.setUsage(T.DynamicDrawUsage);
 function pose(spread,phase,glide){
   if(past===spread&&(!spread||Math.abs(phase-pastPhase)<.0001))return;
   past=spread;pastPhase=phase;
   if(spread===0){
     pos.array.set(w.fold);normal.array.set(w.geom.attributes.normal.array)
   }else{
     // Vertical phase lags behind the shoulder, flexing the wrist as it rises.
     let α=lerp(.238+.821*sin(phase),.195,glide);
     let β=lerp(.115+.995*sin(phase-.430),.06,glide);
     let γ=lerp(-.113+1.094*sin(phase-.911),-.048,glide);
     let c0=cos(α),s0=sin(α),c1=cos(β),s1=sin(β),c2=cos(γ),s2=sin(γ);
     const twist=cos(phase-.2)*(1-glide);
     let o=w.open,f=w.fold,p=pos.array;
     for(let j=0;j<p.length;j+=3){
       let x=o[j],y=o[j+1],z=Math.abs(o[j+2])-.039,side=Math.sign(o[j+2]);
       let a=Math.min(.171,z),b=clamp(z-.171,0,.204),c=Math.max(0,z-.375);
       let roll=twist*(.11+.59*c);
       let h=y+x*roll;
       let C=c>0?c2:b>0?c1:c0,S=c>0?s2:b>0?s1:s0;
       let X=x-y*roll+.037*c*twist;
       let Y=.345+a*s0+b*s1+c*s2+h*C;
       let Z=side*(.039+a*c0+b*c1+c*c2-h*S);
       // Open the joint in an arc, so the fingers remain outside the body.
       const bow=spread*(1-spread);
       p[j]=lerp(f[j],X,spread)-.047*bow;
       p[j+1]=lerp(f[j+1],Y,spread)+.189*bow;
       p[j+2]=lerp(f[j+2],Z,spread)+side*.066*bow;
     }
     g.computeVertexNormals();
   }
   pos.needsUpdate=normal.needsUpdate=true
 }
 return {mesh,pose}
}
export function egretParts(){
 return {chest:chest(),head:skull(),lid:eyelid(),maxilla:bill(false),mandible:bill(true),wings:wingShape(),...hindlimb()}
}
export function egretRig(parts,mats,scale=1){
 const obj=new T.Group(),body=new T.Group(),head=new T.Group();
 obj.name='白鹭';obj.scale.setScalar(scale);obj.add(body);
 const neck=neckMesh(mats.body),wing=wingRig(parts.wings,mats.body);
 const low=solid(parts.mandible,mats.head,'白鹭 · 下喙');
 const lid=solid(parts.lid,mats.head,'瞬膜',false);head.add(lid);
 body.add(solid(parts.chest,mats.body,'白鹭 · 背羽和尾羽'),head,neck.mesh,wing.mesh);
 head.add(solid(parts.head,mats.head,'白鹭 · 眼、冠羽与面部'),solid(parts.maxilla,mats.head,'白鹭 · 上喙'),low);
 const legs=[-1,1].map(d=>{
    let thigh=solid(parts.upper,mats.body,'上胫'),shin=solid(parts.lower,mats.feet,'跗跖'),toe=solid(parts.claws,mats.feet,'趾爪');
    thigh.position.set(-.028,.289,d*.029);shin.position.set(-.211,0,0);toe.position.set(-.174,0,0);
    thigh.add(shin);shin.add(toe);body.add(thigh);
    return {thigh,shin,toe,d}
 });
 // Coordinates use the water height for Y=0. The neck's lower bend comes
 // forward while the head spears down. Travelling egrets draw it into the chest.
 function pose({spread=0,phase=0,glide=0,reach=0,fold=0,look=0,nod=0,step=0,blink=0,bill=0,lean=0}){
   let air=spread,still=1-air,d=reach,k=fold;
   const bob=sin(phase-.92)*air*(1-glide);
   body.position.y=-.014*bob-.019*d-.013*k;
   body.rotation.z=.036*air-.061*d+.081*lean;
   let q=neck.points;
   let bend=(id,X,Y,fx,fy,dx,dy,tilt)=>{
     q[id].set(lerp(lerp(X,dx,d),fx,air),lerp(lerp(Y,dy,d),fy,air),.048*tilt*look*still*(1-d))
   };
   bend(0,.084,.34,.085,.33,.083,.333,0);
   bend(1,.14,.413-.028*k,.159,.340,.153,.37,.02);
   bend(2,.151,.493-.049*k,.17,.369,.228,.387,.064);
   bend(3,.111,.56-.08*k,.130,.416,.286,.347,.15);
   bend(4,.091+.012*k,.627-.104*k,.083,.421,.323,.282,.44);
   bend(5,.101+.013*k,.697-.113*k,.111,.455,.384,.213,.78);
   bend(6,.141+.022*k,.732-.113*k+.012*nod,.18,.462,.441,.131,1);
   neck.pose();head.position.copy(q.at(-1));
   head.rotation.set(.067*look,-look*(1-d),lerp(-.112+nod*.104-.343*k,-1.09,d)*(1.-air)+air*.015,'YXZ');
   low.rotation.z=-.195*bill;low.position.y=.004*bill;
   lid.visible=blink>.023;lid.scale.y=Math.max(.01,blink);lid.position.y=.0049+.0088*(1.-blink);
   wing.pose(air,phase,glide);
   for(let {thigh,shin,toe,d:side} of legs){
     const bias=side*.109,back=lerp(1.349+bias+.14*step-.105*d-.065*k,.184+.019*side,air);
     const fore=lerp(1.777+.11*side+.109*d+.086*k-.179*step,.055+.014*side,air);
     thigh.rotation.z=back;shin.rotation.z=fore-back;toe.rotation.z=-fore-air*(Math.PI-.098);
     toe.rotation.y=.14*side*(1-air)
   }
 }
 return {obj,body,head,neck,wing,pose,dispose(){neck.mesh.geometry.dispose();wing.mesh.geometry.dispose()}}
}
