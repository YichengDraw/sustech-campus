import {T,V,D,H,PI,TAU,rad,col,vec,signal as U,standard,rng,inside,point,edges,clamp,smooth,lerp,addBox,spawn,lightDot,landmarkGroup} from './base.js';
import {Batch,Soup,sign,block,place,paintTexture} from './geom.js';
import {bench,bin,local} from './streets.js';
import {crownCard,leaves} from './vegetation.js';
import {sprig,leavesGeo,leaflet,canopyMaterial} from './foliage.js';
import {treeMaterial} from './floraWind.js';
import {letters} from './entrance.js';
const centre=[-182.62,75.31];
const lawn=[[-197.95,75.21],[-175.43,62.19],[-169.63,77.12],[-197.83,85.15]];
const up=V(0,1,0);
const az=(a,l,y)=>V(Math.cos(a)*l,y,Math.sin(a)*l);
const barkTone=0xbcb5a4;
function oldTree(parent){
 const [x,z]=centre,y=H(x,z),root=new T.Group(),r=rng(71387);
 root.name='大榕树 · 盘根与气根';parent.add(root);const modern=!!(D.tex.foliage&&D.tex.foliageField)&&!(__DEV__&&location.search.includes('oldTree'));
 const shootShape=rng(1175324),leafTone=rng(5281191);
 const sockets=[];
 const V0=V(0,0,0),J=()=>2*r()-1;
 const stems=new Soup(),fibres=new Soup(),leaf=new Soup(),crown=V(0,9.6,0),earth=new Batch('树盘 · 枯叶和苔痕');
 const bark=new T.MeshStandardMaterial({name:'榕树皮',map:D.tex.bark,bumpMap:D.tex.bark,bumpScale:.031,roughness:.968,vertexColors:true,side:T.DoubleSide});
 const treeskin=col(barkTone),moss=col(0x72764d);
 const brown=col(0x8a6946);
 function pipe(path,R0,R1,n,c,knots=0,phase=TAU*r(),step=0){
   let curve=new T.CatmullRomCurve3(path),last=null,side=null,dy=0,loss=0;
   const sections=step||Math.max(4,Math.round((path.length-1)*(R0>.32?7.6:R0>.15?4:2.25))),s=R0<.119?fibres:stems;
   if(R0>.32)n=Math.max(n,17);
   for(let i=0;i<=sections;i++){
    const t=i/sections,o=curve.getPoint(t),d=curve.getTangent(t);
    let q=side;
    if(!q)q=V().crossVectors(d,Math.abs(d.y)>.75?V(1,0,0):up);
    q.addScaledVector(d,-q.dot(d)).normalize();side=q;
    let tangent=V().crossVectors(d,q).normalize();
    let radius=lerp(R0,R1,t**.73)*(1+knots*.086*Math.sin(phase+t*11.5));
    dy=i?o.distanceTo(last.o):0;loss+=dy;
    let first=s.p.length/3;
    for(let j=0;j<=n;j++){
     let a=TAU*j/n;
     const bulge=(Math.cos(a*3+phase+t*2.3)*.092+Math.sin(a*6.0-t*1.8)*.097+.055*Math.cos(9*a+phase+3*t))*knots;
     let u=q.clone().multiplyScalar(Math.cos(a)).addScaledVector(tangent,Math.sin(a));
     let v=o.clone().addScaledVector(u,radius*(1+bulge));
     s.p.push(v.x,v.y,v.z);
     const px=c.clone().lerp(moss,.27*smooth(1.95,0,v.y)*(.5+.5*Math.cos(a*4+phase))+.15*smooth(.32,1,u.y))
         .multiplyScalar((.72+.281*smooth(-1,7.5,o.y))*(.93+bulge*.87));
     s.c.push(px.r,px.g,px.b);s.n.push(u.x,u.y,u.z);s.uv.push(j/n*Math.max(.11,TAU*R0*.613)+phase,loss*.423);
     if(j&&i){let m=first+j,k=m-1-n;s.i.push(k-1,k,m,k-1,m,m-1)}
    }
    last={o}
   }
   return curve
 }
 // Root flares flow out onto the lawn. Younger strands merge into the older columns.
 pipe([V(0,-.49,0),V(.031,1.47,.025),V(.197,3.28,-.115),V(-.485,5.89,-.18),V(.147,8.93,.22),V(-.32,10.813,.643)],1.553,.31,23,treeskin,1.24);
 for(let i=0;i<34;i++){
  let a=i*2.399963,r0=.1+r()*.3,L=2.543+r()**2*4.94,dep=.94+r()*.62,turn=J()*.31;
  let P=[az(a+turn,r0*1.5,3.48+r()*1.58),az(a+turn*.34,dep,1.66),az(a,dep+.51,.514),az(a+turn*.19,dep+.9,.147),az(a+turn*.52,L*.74,.036),az(a+turn,L,-.091)];
  let branch=pipe(P,r0+.076,.025,r0>.29?11:7,treeskin.clone().multiplyScalar(.79+r()*.4),.77);
  let A=branch.getPoint(.7);
  pipe([A,A.clone().add(az(a+.26,.47,.012)),az(a+.387,L*.92,.041),az(a+.235,L+.47,-.184)],r0*.29,.011,5,brown,.54);
  if(i%4===0){
   let u=az(a,1.66,0);D.colliders.push({center:[x+u.x,y+.214,z+u.z],cylinder:[.682,.411]})
  }
 }
 D.colliders.push({center:[x,y+1.88,z],cylinder:[4.51,1.52]});
 for(let i=0;i<57;i++){
  let a=i*2.4+.075*J(),bend=J()*.87,start=1.83+.31*J(),h=2.27+4*r();
  pipe([az(a,start+.19,-.25),az(a+bend*.22,start,.67),az(a+bend*.53,start*.83,h*.533),az(a+bend*.7,1.21,h*.838),az(a+bend,1.06,h)],.051+r()**2*.209,.06+r()*.224,6,treeskin.clone().multiplyScalar(.7+.57*r()),.71)
 }
 function foliage(end,a,thick,radius,rotate,center){
   const c=col(thick?0x9dab66:0x8fa571).multiplyScalar(.63+.45*smooth(3,14,end.y)+.26*r());
   let offset=az(a,1.4,-.63).add(end);
   const core=center||crown;
   for(let j=0;j<(thick?15:10);j++){
    let dir=a+J()*2.006,phi=j*2.4+rotate,rad=radius*(.49+.63*r());
    let palm=V(Math.cos(phi)*rad*.67,J()*.505*radius,Math.sin(phi)*rad*.67);
    let start=end.clone().addScaledVector(palm,.39);
    let tip=start.clone().add(az(dir,.44+r(),.54+J()*.68).addScaledVector(palm,.53).normalize().multiplyScalar(rad*1.14));
    let color=c.clone().multiplyScalar(.71+r()*.47+.18*smooth(9,15,end.y));
     const oldWidth=rad*(1.02+r()*.21),twist=J()*1.57;
     if(!modern){crownCard(leaf,start,tip,oldWidth,twist,color,core);continue}
     // Full growth appears on the light-facing side of a branch. Smaller
     // drooping tips and a ragged lower skirt leave slots of open sky.
     if(j>9+(thick?2:-2))continue;
     const gap=Math.hypot(end.x,end.z);
     const outer=smooth(5.31,15.61,gap),rise=smooth(5.46,15.428,end.y);
     const tilt=.697*rise-.398*outer;
     const u=tip.sub(start),q=.623+.367*shootShape();
     start.sub(end).multiplyScalar(.513+.54*q).add(end);
     start.y-=.11*outer;
     const under=j%4===0;
     u.y+=tilt-(under?.837:.142);
     const span=rad*(.862+.071*rise+.245*shootShape());
     u.normalize().multiplyScalar(span);
     const goal=u.clone().add(start);
     const mix=leafTone(),ao=.349+.372*rise+.213*outer;
     const exposure=ao*(.812+.363*leafTone())*(under?.87:1.);
     const hue=col(0xffffff).setRGB(.909+.164*mix,.979+.061*mix,.686+.149*(1.-mix)).multiplyScalar(exposure);
     const local=end.clone().lerp(core,.237);
     sprig(leaf,start,goal,span*(.711+.287*shootShape()),twist,hue,local,1,shootShape);
     sockets.push([end,start])
   }
 }
 function pendant(x0,girth,grounded){
   let L=grounded?x0.y+.11:Math.min(x0.y-2.122,.65+r()*4),a=r()*TAU;
   if(L<.22)return;
   let n=grounded?5:2+Math.floor(r()*3);
   for(let j=0;j<n;j++){
    let radius=girth*(j===0?1:.13+r()*.39),length=grounded?L:L*(.64+.32*r());
    let P=[x0];
    for(let t=1;t<=4;t++){let b=t/4;P.push(x0.clone().add(az(a+b*.44+j*2.53,(.022+girth*.985)*(.54+.81*r()),-length*b)))}
    pipe(P,radius,radius*(grounded?1.52:.16),j===0?6:3,treeskin.clone().multiplyScalar(.64+.33*r()),.37,TAU*r(),5)
   }
   if(grounded&&girth>.085)D.colliders.push({center:[x+x0.x,y+x0.y*.485,z+x0.z],cylinder:[x0.y,girth*1.36]})
 }
 // A relatively low, sprawling crown. Scaffold boughs fork on multiple scales.
 for(let i=0;i<25;i++){
   let a=i*2.39996+J()*.21,s=i/25,t=i%2?1:-1;
   let L=lerp(14.6,3.27,s**1.49)*(.89+r()*.214),Y=5.28+s*10.45+J()*.99;
   let p0=az(a-.72*t,.32,1.399+s*3.97);
   let p1=az(a-.164*t,L*.165,3.377+s*3.469);
   let p2=az(a+.12*t,L*.427,Y*.72+J()*.642);
   let p3=az(a-.102*t,L*.757,Y*.8+J()*.32);
   let p4=az(a,L,Y);
   let branch=pipe([p0,p1,p2,p3,p4],.689-s*.391,.054,12,treeskin,.97);
   if(i<11){
    pendant(branch.getPoint(i%4===0?.62:.27+.135*r()),i%3===0?.17:.092,i!==2);
    for(let j=0;j<4;j++)pendant(branch.getPoint(.31+.54*r()),.021+r()*.041,false)
   }
   for(let b=0;b<10;b++){
    let t=.39+.067*b,A=branch.getPoint(Math.min(1,t)),sign=b%2?-1:1;
    let a1=a+sign*(.46+r()*.924),L1=.89+(1.26+r()*2.11)*(1.22-.49*t);
    let B=A.clone().add(az(a1-.24*sign,L1*.452,.56+J()*.942));
    let C=B.clone().add(az(a1+.136,L1*.548,.71+J()*.791));
    if(C.y>16.27)C.y=16.27;
    let arm=pipe([A,B,C],.066+.105*(1-t),.026,7,treeskin,.81,TAU*r(),9);
    if(i<11&&b<9&&r()<.48)pendant(arm.getPoint(.5+.5*r()),.013+r()*.014,false);
    let core=C.clone().lerp(crown,.43);
    for(let k=0;k<4;k++){
     let u=.34+k*.217,A1=arm.getPoint(u),a2=a1+1.36*J(),C1=A1.clone().add(az(a2,.58+r()*.74,.21+J()*.936));
     pipe([A1,C1],.034,.006,4,treeskin,.0,a2,1);
     foliage(C1,a2,k%2===0,1.36+r()*.705,r()*6.283,core);
    }
   }
 }
 if(modern){
   for(const [from,to] of sockets){
     if(from.distanceToSquared(to)>.005)pipe([from,to],.011,.004,3,brown,.045,.12+to.x,1)
   }
 }
 const transform=new T.Matrix4().makeTranslation(x,y,z);
 function windMesh(geo,surface,depth,shade=true){
   const object=new T.InstancedMesh(geo,surface,1);
   object.setMatrixAt(0,transform);object.setColorAt(0,col(0xffffff));
   object.castShadow=shade;object.receiveShadow=true;
   if(depth)object.customDepthMaterial=depth;
   root.add(object);return object
 }
 const surface=modern?treeMaterial({landmark:true}):bark;
 surface.name='大榕树 · 浅灰褐树皮和湿苔';
 const depth=modern?treeMaterial({landmark:true,depth:true}):null;
 windMesh(stems.toGeo(),surface,depth);
 const roots=windMesh(fibres.toGeo(),surface,depth,modern);
 landmarkGroup(roots,x,z,173);
 if(modern){
   const evergreen={value:V(0,0,0)};
   const gallery=windMesh(leavesGeo(leaf),canopyMaterial(1,evergreen,false,true),canopyMaterial(1,evergreen,true,true));
   gallery.name='大榕树 · 榕叶、垂梢与细枝';
   (D.featureCanopies??=[]).push([gallery,leaflet[1],evergreen,24])
 }else windMesh(leaf.toGeo(),leaves('ash'));
 // Dappled shade, dry leaves, figs and the stump overhang.
 for(let j=0;j<625;j++){
  let s=1.66+(r()**1.63)*10.17,a=TAU*r(),X=x+s*Math.cos(a),Z=z+s*Math.sin(a);
  if(!inside(X,Z,lawn))continue;
  let v=H(X,Z),c=col([0x97824b,0x815330,0xb0924c,0xa48452,0x837039][j%5]).multiplyScalar(.73+.64*r());
  if(j%6===2)earth.oval('tint',X,v+.017,Z,.014,.016,.013,0,0x8f4a2c,4,false);
  else earth.oval('tint',X,v+.013,Z,.017+r()*.017,.004,.034+r()*.037,[.066*J(),a,.19*J()],c,4,false);
 }
 earth.contact(x,y,z,13.19,10.93,.16);earth.contact(x,y,z,7.4,6.6,-.62);
 parent.add(landmarkGroup(earth.flush(),x,z,68));
 landmarkGroup(root,x,z,850)
}
function perimeter(root){
 const [x,z]=centre,Y=H(x,z),B=new Batch('榕树草坪 · 护索');
 const signPos=[-194.17,77.235],a=-1.998;
 for(let e of edges(lawn)){
   const n=Math.max(1,Math.round(e.l/1.83)),len=e.l/n;
   let last=null;
   for(let j=0;j<n;j++){
     let X=e.p[0]+e.dx*j*len,Z=e.p[1]+e.dz*j*len,h=H(X,Z);
     B.disk('tint',X,h+.326,Z,.024,.676,0,0x7f4e33,8,true,.91);
     for(let v of [.117,.29,.493,.605])B.disk('brass',X,h+v,Z,.029,.018,0,0xdfc29f,7,false);
     B.oval('tint',X,h+.682,Z,.031,.042,.031,0,0xa27246,6,false);
     for(let v of [.627,.302]){
      let prev;
      for(let k=0;k<=9;k++){
       let t=k/9,xx=X+e.dx*t*len,zz=Z+e.dz*t*len;
       let at=[xx,H(xx,zz)+v-.182*(4*t*(1-t)),zz];
       if(prev)B.rod('tint',prev,at,.012,0xc8b98b,4,1,false);
       prev=at
      }
     }
   }
   addBox(e.x,H(e.x,e.z)+.316,e.z,e.l,.626,.05,e.a)
 }
 // The free-standing line of characters faces the intersection on 卓越路.
 let l=local(a,...signPos,Y),label=letters('motto',5.248,...l(0,.235,.152),a,'校训橙',.095);label.scale.y=.975;
 B.group.add(label);
 let crest=letters('emblem',.836,...l(.294,.021,1.146),a,'校训橙',.075);B.group.add(crest);
 B.box('white',...l(0,0,.27),5.61,.54,.47,a,0xf0ece6,true);
 B.label(sign('V I R T U E      T R U T H      A D V A N C E','',{ratio:15.737,color:'#c54628',weight:750,pixels:1536}),...l(0,.238,.291),5.37,.34,a);
 for(let j=-4;j<=4;j++)B.box('darkMetal',...l(j*.568,-.06,.719),.045,.59,.049,a);
 for(let [x,z] of [[-198.3,72.42],[-177.6,62.2],[-196,88.65],[-168.67,78.41]]){
   let y=H(x,z);B.disk('darkMetal',x,y+.27,z,.083,.53,0,0x819084,10);
   B.disk('lamp',x,y+.49,z,.086,.057,0,0xffffff,10,false);lightDot(x,y+.61,z,3.8,3,0xffdaae)
 }
 root.add(landmarkGroup(B.flush(),x,z,238));
 D.sensors.push({pos:l(.387,.18,.98),reach:3.1,label:'大榕树 · 校训',action:()=> '明德求是，日新自强'});
 const [X,Z]=[-204.55,78.08];
 spawn('榕树下的校训',X,H(X,Z)+1.66,Z,-190,25.52,75.85,'地标',{desc:'南科大中心旁的榕树草地'})
}
export function banyan(root){
 oldTree(root);perimeter(root);
 const r=rng(1629);
 for(let[x,z,h]of [[-170,91,8],[-182,93,6],[-189,105,8.4],[-179,110,7.73],[-164,112,6.9],[-187,117,6.4],[-172,122,7.5],[-158,62,7.78],[-155,70,7],[-152,81,8.53],[-148,59,7.24],[-138,66,8.65]]){
  D.extraTrees.push([x,z,Math.floor(4*r()),h,1+r()*.13]);
 }
}

