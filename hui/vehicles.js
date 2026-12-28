// Original parametric vehicle bodies. All dimensions are in metres. The body
// origin is on the pavement, nose along -Z. The four wheels pivot about local X.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const PI=Math.PI,TAU=PI*2;
const RUBBER=0x191d20,TRIM=0x283033,CHROME=0xc7cecd,BRIGHT=0xecf4ec,GLASS=0x58747d;
const prototypeCache=new Map(),finishes=new Map();
const lerp=(a,b,t)=>a+(b-a)*t,pt=(a,b,t)=>a.map((c,i)=>lerp(c,b[i],t));
function material(key,c=0xffffff) {
 const variant=key+(key==='paint'?c:'');
 if(finishes.has(variant))return finishes.get(variant);
 const options={
  paint:{roughness:.212,metalness:.579,envMapIntensity:1.64},
  body:{roughness:.59,metalness:.179},
  detail:{roughness:.52,metalness:.129},
  chrome:{roughness:.233,metalness:.744,envMapIntensity:1.48},
  window:{roughness:.097,metalness:.418,transparent:true,opacity:.629,depthWrite:false,envMapIntensity:1.86,side:T.DoubleSide,forceSinglePass:true},
  tint:{roughness:.197,metalness:.591,envMapIntensity:1.216,side:T.DoubleSide},
  cabin:{roughness:.864,metalness:.054},
  tyre:{roughness:.883,metalness:.032},
  rim:{roughness:.329,metalness:.61},
  lens:{roughness:.196,metalness:.26,envMapIntensity:1.219},
  lights:{roughness:.239,metalness:.242,emissive:0xd6ebff,emissiveIntensity:.19},
  brake:{roughness:.192,metalness:.238,emissive:0xc7170e,emissiveIntensity:.084}
 };
 const m=new T.MeshStandardMaterial({vertexColors:true,color:c,...options[key]});
 m.name='Car '+key;m.userData.carPart=key;finishes.set(variant,m);return m;
}
function custom(verts,indices){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));g.setIndex(indices);
 g.computeVertexNormals();return g;
}
function loft(rows,endCaps=true){
 const nx=rows[0].length,tri=[],p=rows.flat();
 for(let z=0;z<rows.length-1;z++)for(let j=0;j<nx;j++){
  const a=z*nx+j,b=z*nx+(j+1)%nx;
  tri.push(a,b,b+nx,a,b+nx,a+nx);
 }
 if(endCaps){
  for(let j=0;j<2;j++){
   const row=rows[j?rows.length-1:0],offset=j?nx*(rows.length-1):0;
   const center=row.reduce((sum,v)=>sum.map((a,k)=>a+v[k]/row.length),[0,0,0]);
   const c=p.length;p.push(center);
   // Separate caps keep the paint normals continuous around the shoulders.
   const index=p.length;p.push(...row);
   for(let i=0;i<nx;i++){
    const a=index+i,b=index+(i+1)%nx;
    if(j)tri.push(c,a,b);else tri.push(c,b,a);
   }
  }
 }
 return custom(p,tri);
}
function band(rows,flip=false){
 const tri=[];
 for(let j=0;j<rows.length-1;j++){
  const a=j*2,b=a+1,c=a+3,d=a+2;
  if(flip)tri.push(a,c,b,a,d,c);else tri.push(a,b,c,a,c,d);
 }
 return custom(rows.flat(),tri);
}
class Collection {
 constructor(detail){this.parts={};this.detail=detail;}
 put(key,g,col=0xffffff){
  g.deleteAttribute('uv');
  if(!g.index){const n=g.attributes.position.count;const ids=new Uint16Array(n);for(let i=0;i<n;i++)ids[i]=i;g.setIndex(new T.BufferAttribute(ids,1));}
  const n=g.attributes.position.count,c=new T.Color(col),t=new Float32Array(n*3);
  for(let i=0;i<n;i++)c.toArray(t,i*3);
  g.setAttribute('color',new T.BufferAttribute(t,3));
  (this.parts[key]??=[]).push(g);return g;
 }
 box(key,x,y,z,w,h,d,col=0xffffff,ry=0,rx=0,rz=0,r=0){
  const g=r>0&&this.detail>1?new RoundedBoxGeometry(w,h,d,1,Math.min(r,w*.49,h*.49,d*.49)):new T.BoxGeometry(w,h,d);
  if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);
  return this.put(key,g.translate(x,y,z),col);
 }
 line(key,a,b,r,col=0xffffff,sides=6){
  const v=new T.Vector3(...b).sub(new T.Vector3(...a)),len=v.length();
  if(len<.001)return;
  const g=new T.CylinderGeometry(r,r,len,sides,1,true).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())).translate(...pt(a,b,.5));
  return this.put(key,g,col);
 }
 path(key,p,r,c=0xffffff,n=6){for(let j=0;j<p.length-1;j++)this.line(key,p[j],p[j+1],r,c,n);}
 finish(target){
  for(const [key,list]of Object.entries(this.parts)){
   const g=mergeGeometries(list);list.forEach(p=>p.dispose());g.computeBoundingSphere();
   const obj=new T.Mesh(g,material(key));obj.name=key;obj.castShadow=key==='paint'||key==='body'||key==='tyre';
   obj.receiveShadow=!['window','lights'].includes(key);if(key==='window')obj.renderOrder=1;
   target.add(obj);
  }
 }
}
function config(type){
 const tall=type==='suv';
 return {
  type,tall,length:tall?4.708:4.622,width:tall?1.901:1.826,height:tall?1.738:1.472,
  radius:tall?.347:.321,rim:tall?.235:.216,track:tall?1.638:1.584,
  front:tall?-1.418:-1.369,rear:tall?1.411:1.348,
  x:tall?1.038:1,y:tall?1.123:1
 };
}
function sample(rows,z){
 for(let i=0;i<rows.length-1;i++){
  const l=rows[i],r=rows[i+1];
  if(z<=r[0])return pt(l,r,Math.max(0,(z-l[0])/(r[0]-l[0])));
 }
 return rows.at(-1).slice();
}
function shell(b,cfg){
 const {front,rear,tall,radius:R,x:X,y:Y}=cfg,detail=b.detail;
 const L=cfg.length/2,arc=R+.044;
 const body=[
  [-L,.549,.693],[-L+.026,.676,.712],[-L+.074,.775,.749],[-L+.19,.849,.794],
  [-1.862,.898,.862],[front,.903,.911],[-1.044,.9,.925],[-.515,.899,.917],[.471,.902,.944],
  [rear,.913,.979],[1.719,.901,.977],[L-.267,.85,.959],[L-.092,.786,.912],[L-.022,.66,.883],[L,.53,.867]
 ];
 const stations=body.map(r=>r[0]);
 for(const x of [front,rear])for(let t of [-1.05,-1,-.923,-.707,-.382,0,.382,.707,.923,1,1.05])stations.push(x+t*arc);
 const rows=[];
 for(let z of [...new Set(stations)].sort((a,b)=>a-b)){
  const [,half,h]=sample(body,z),dx=Math.min(Math.abs(front-z),Math.abs(rear-z));
  let bottom=dx<arc+.002?R+Math.sqrt(Math.max(0,arc*arc-dx*dx)):.137*Y;
  if(Math.abs(z)>L-.387)bottom+=Math.max(0,Math.abs(z)-L+.387)*.242;
  const w=half*X,H=h*Y;
  const p=[[0,bottom,z],[w*.841,bottom,z],[w*.973,bottom+.037,z],[w*.993,lerp(bottom,H,.329),z],
   [w,lerp(bottom,H,.667),z],[w*.981,H-.081,z],[w*.926,H-.029,z],[w*.757,H,z],[0,H+.014,z]];
  rows.push([...p,...p.slice(1,-1).reverse().map(([v,y,t])=>[-v,y,t])]);
 }
 b.put('paint',loft(rows));
 b.box('body',0,.223*Y,.034,1.435*X,.115,cfg.length-.61,RUBBER);
 if(detail){
  for(const s of [-1,1]){
   b.box('body',s*.895*X,.197*Y,0,.042,.102,1.915,RUBBER);
   b.box('chrome',s*.907*X,.226*Y,-.01,.018,.029,1.884,0xa2adaa);
   for(const a of [front,rear]){
    const p=[];
    for(let j=0;j<=12;j++){
     const angle=j*PI/12,z=a+Math.cos(angle)*arc;
     const y=R+Math.sin(angle)*arc+.024;
     const [,w]=sample(body,z);
     p.push([s*w*.98*X,y,z]);
    }
    b.path(tall?'body':'paint',p,tall?.039:.021,tall?TRIM:0xffffff,5);
    b.line('body',[s*.728*X,R,a],[s*.831*X,R,a],R+.005,RUBBER,18);
   }
   const zpath=[-1.011,-.573,.017,.571,1.108,1.61];
   b.path('paint',zpath.map(z=>[s*sample(body,z)[1]*.996*X,(sample(body,z)[2]-.142)*Y,z]),.012,0xffffff);
   b.path('chrome',zpath.map(z=>[s*sample(body,z)[1]*.926*X,(sample(body,z)[2]-.022)*Y,z]),.009,0x9ea8a7);
   if(detail>1){
    for(let z of [-.911,.083,1.06]){
     const [,w,h]=sample(body,z);
     const r=s<0?-1:1;
     b.path('detail',[[s*.879*X,.247*Y,z-.024],[s*w*.992*X,.434*Y,z],[s*w*1.002*X,(h-.235)*Y,z+.011],[s*w*.985*X,(h-.083)*Y,z],[s*w*.931*X,(h-.018)*Y,z-.012]],.0049,0x373c3b,4);
    }
    for(let z of [-.094,.812]){
     const [,w,h]=sample(body,z);
     b.box('body',s*(w+.003)*X,(h-.151)*Y,z,.019,.05,.208,TRIM,0,0,0,.009);
     b.box('chrome',s*(w+.017)*X,(h-.142)*Y,z,.026,.033,.184,CHROME,0,0,0,.121);
    }
   }
  }
 }
}
function top(b,cfg){
 const {x:X,y:Y,tall}=cfg,D=b.detail;
 const t=tall?1.678:1.429,w=tall?.705:.671;
 // Lower edge and cant rail stations. An independent glass skin allows
 // the cabin to sit behind the seals without coincident reflective faces.
 const points=[
  [-1.218,.869*Y,.784*X,.756*X,.934*Y],
  [-1.081,.891*Y,.813*X,.745*X,tall?1.167:1.059],
  [-.496,.891*Y,.811*X,w+.036,t-.041],
  [-.351,.898*Y,.816*X,w,t-.005],
  [.024,.918*Y,.824*X,w*.989,t+.004],
  [.206,.918*Y,.822*X,w*.997,t+.002],
  [.714,.936*Y,.832*X,w,t-.017],
  [tall?1.314:.889,.944*Y,.829*X,w+.012,t-.052],
  [tall?1.573:1.076,.951*Y,.815*X,w+.018,tall?t-.069:t-.13],
  [tall?1.857:1.477,.94*Y,.793*X,w+.061,tall?1.497:1.094],
  [tall?2.021:1.64,.937*Y,.748*X,w+.044,tall?1.124:1.006]
 ];
 const o=tall?8:7,glaze=D>1?'window':'tint';
 const edge=(p,s,u=0)=>[s*p[2],p[1]+u,p[0]],rail=(p,s,u=0)=>[s*p[3],p[4]+u,p[0]];
 const roof=[];
 for(let i=2;i<=o;i++){
  const [z,yl,xl,x,y]=points[i];
  roof.push([[-x-.022,y-.045,z],[-x-.024,y-.011,z],[-x+.025,y+.025,z],[0,y+.045,z],[x-.025,y+.025,z],[x+.024,y-.011,z],[x+.022,y-.045,z]]);
 }
 b.put('paint',loft(roof.map(r=>r.reverse())));
 for(let s of [-1,1]){
  b.put(glaze,band(points.map(p=>[edge(p,s),rail(p,s)]),s<0),GLASS);
  const sealPoints=points.map(p=>[edge(p,s,.012),[s*p[2],p[1]-.063,p[0]]]);
  b.put('body',band(sealPoints,s>0),TRIM);
  b.path('paint',points.slice(0,4).map(p=>rail(p,s)),.044);
  b.path('paint',points.slice(o-1).map(p=>rail(p,s)),tall?.072:.069);
  b.path('body',points.map(p=>edge(p,s,.025)),.023,RUBBER);
  b.path('body',points.slice(2,o+1).map(p=>rail(p,s,-.042)),.024,TRIM);
  b.path('paint',points.slice(2,o+1).map(p=>rail(p,s)),.023);
  const pillar=(n,width,k='body',colour=0x202424)=>{
   const p=points[n],P=sample(points,p[0]+width);
   b.put(k,band([p,P].map(r=>[[s*(r[2]+.013),r[1],r[0]],[s*(r[3]+.015),r[4],r[0]]]),s<0),colour);
  };
  pillar(4,.117);
  pillar(7,tall?.142:.137,tall?'body':'paint',tall?TRIM:0xffffff);
  if(tall)pillar(8,.106,'paint',0xffffff);
  if(D>1){
   b.path('chrome',points.slice(1,-1).map(p=>edge(p,s,.053)),.009,0xc7cfcc);
   b.path('chrome',points.slice(2,o+1).map(p=>rail(p,s,-.011)),.008,0xb9c3c0);
   b.line('detail',edge(points[6],s),rail(points[6],s),.016,TRIM);
  }
  if(D){
   const x=s*.972*X,y=.961*Y;
   b.line('body',[s*.791*X,.89*Y,-.91],[x,y+.019,-.827],.038,TRIM);
   b.box('paint',x,y+.042,-.825,.218,.123,.142,0xffffff,0,0,-s*.146,.046);
   b.box('body',x,y+.016,-.808,.225,.077,.138,TRIM,0,0,-s*.096,.027);
   b.box('chrome',x,y+.048,-.742,.179,.081,.016,0x789399,s*.117,0,-s*.136,.01);
  }
 }
 function shield(rows,back){
  const seq=rows.map(p=>[rail(p,-1),rail(p,1)]);
  b.put(glaze,band(seq,true),GLASS);
  b.line('body',...seq[0],.026,RUBBER);b.line('body',...seq.at(-1),.026,RUBBER);
 }
 shield(points.slice(0,3),false);shield(points.slice(o),true);
 if(tall){
  b.box('paint',0,1.077,2.004,1.516,.136,.135,0xffffff,0,0,0,.048);
  for(let s of [-1,1])b.path('chrome',[[s*.574,1.665,-.472],[s*.574,1.749,-.304],[s*.573,1.762,.61],[s*.589,1.699,1.506]],.027,0x9fa9aa);
 }else if(D>1){
  b.box('tint',0,t+.049,.042,1.134,.013,.586,0x374749);
  b.line('body',[0,t+.03,.641],[0,t+.131,.723],.028,TRIM);
 }
}
function glasshouse(b,cfg){
 const {x:X,y:Y,tall}=cfg;
 if(b.detail<2)return;
 b.box('cabin',0,.912*Y,.152,1.591,.088,1.984,0x343c3b);
 b.box('cabin',0,.974*Y,1.077,1.463,.095,.825,0x38403e);
 const seat=tall?0x4d4943:0x343839,seatTop=tall?1.396:1.253;
 const front=cfg.front;
 for(let s of [-1,1]){
  const x=s*.406*X;
  b.box('cabin',x,.708*Y,-.437,.468,.134,.533,seat,0,0,0,.064);
  b.box('cabin',x,.939*Y,-.125,.527,.589,.159,seat,0,.148,0,.096);
  b.box('cabin',x,seatTop,-.076,.276,.194,.139,seat,0,.17,0,.064);
  for(let t of [-1,1])b.box('cabin',x+t*.215,.976*Y,-.161,.074,.399,.169,0x252b2b,0,.121,0,.039);
  b.box('cabin',x,seatTop-.051,1.072,.242,.196,.141,seat,0,.196,0,.052);
 }
 b.box('cabin',0,1.01*Y,1.006,1.396,.368,.177,seat,0,.189,0,.082);
 b.box('cabin',0,.917*Y,-.897,1.423,.163,.361,0x292e2e,0,0,0,.071);
 b.box('detail',0,1.059*Y,-.849,.281,.167,.051,0x202224,0,.169,0,.016);
 b.box('tint',0,1.059*Y,-.822,.253,.132,.018,0x598a94,0,.168);
 b.put('cabin',new T.TorusGeometry(.164,.021,6,20).rotateX(.515).translate(-.411,1.007*Y,-.655),0x171d1d);
 b.box('detail',-.411,1.015*Y,-.66,.259,.069,.052,0x242625,0,.52);
 b.box('cabin',-.411,.989*Y,-.681,.054,.137,.038,0x28292a,0,.537);
 b.box('cabin',0,1.244*Y,-.57,.217,.078,.041,0x262627,0,0,0,.018);
 b.line('cabin',[0,1.247*Y,-.565],[0,1.347*Y,-.515],.012,RUBBER);
 for(let s of [-1,1])b.path('detail',[[s*.79,.92*Y,-.943],[s*.736,1.072*Y,-.816],[s*.542,1.253*Y,-.611]],.013,0x151919,5);
}
function ends(b,cfg){
 const {x:X,y:Y,tall}=cfg,detail=b.detail,L=cfg.length/2;
 const nose=-L;
 const grille=0x212528,metal=0xb9c5c4,wl=tall?.626:.579,gr=tall?.442:.341;
 b.box('body',0,.432*Y,nose-.027,wl*2,gr,.071,grille,0,0,0,.056);
 b.box('body',0,.233*Y,nose-.023,1.15,.062,.077,0x15191b,0,0,0,.024);
 if(!detail){
  b.box('lens',0,.709*Y,nose+.023,1.391,.057,.043,0xb5c5c4);
  b.box('brake',0,.747*Y,L+.019,1.486,.097,.051,0xb52723);
  return;
 }
 for(let s of [-1,1]){
  const v=-s*.413;
  b.box('body',s*.694*X,.392*Y,nose+.041,.223,.197,.086,0x222727,v,0,0,.046);
  b.box('chrome',s*.7*X,.382*Y,nose+.001,.17,.039,.054,CHROME,v,0,0,.016);
  const rows=[[.394,.639,-.054],[.617,.642,-.014],[.771,.68,.048],[.849,.711,.169]].map(([x,y,z],i)=>{
   const upper=[s*x*X,(y+.067)*Y,nose+z],lower=[s*x*X,(y-(i<2?.061:.032))*Y,nose+z-.007];
   return [lower,upper];
  });
  b.put('chrome',band(rows,s<0),0x485252);
  b.line('body',rows[0][0],rows[0][1],.014,RUBBER);
  b.path('body',rows.map(r=>[r[1][0],r[1][1]+.017,r[1][2]+.01]),.018,TRIM);
  b.path('lens',rows.map(r=>[r[0][0],r[0][1]+.027,r[0][2]-.004]),.013,0xb6c2c3);
  b.path('lights',rows.map(r=>[r[1][0],r[1][1]+.012,r[1][2]-.008]),.016,0xf1efea);
  b.path('body',rows.map(r=>[r[0][0],r[0][1],r[0][2]+.009]),.009,RUBBER);
  if(detail>1){
   for(let j=0;j<2;j++){
    const x=s*(.524+j*.108)*X,y=.672*Y,z=nose-.037+j*.027;
    b.line('detail',[x,y,z],[x,y,z-.023],.049,0x495652,12);
    b.line('lights',[x,y,z-.021],[x,y,z-.032],.03,0xe1eceb,12);
   }
   b.path('detail',[[s*.625*X,.76*Y,nose+.214],[s*.618*X,.859*Y,-1.81],[s*.731*X,.896*Y,-1.43],[s*.764*X,.932*Y,-1.26]],.0059,TRIM,4);
   b.line('chrome',[s*.613*X,.877*Y,-1.082],[s*.084,.94*Y,-1.165],.008,RUBBER);
  }
  const rear=[[.293,.742,.028],[.601,.751,.014],[.762,.731,-.046],[.837,.703,-.154]].map(([x,y,z])=>[[s*x*X,y*Y,L+z],[s*x*X,(y+.108)*Y,L+z-.003]]);
  b.put('brake',band(rear,s>0),0xb22523);
  b.path('brake',rear.map(r=>[r[1][0],r[1][1],r[1][2]+.01]),.021,0xd13427);
  b.path('lens',rear.slice(0,3).map(r=>[r[0][0],r[0][1]+.024,r[0][2]+.012]),.012,0xeee7c7);
  b.box('body',s*.583,.25*Y,L-.026,.274,.116,.128,0x272c2e,s*.25,0,0,.054);
  b.box('chrome',s*.585,.251*Y,L+.021,.212,.066,.048,0xbfc0bd,s*.29,0,0,.023);
  b.box('brake',s*.647,.434*Y,L-.012,.201,.037,.043,0xba2722,s*.309,0,0,.012);
 }
 if(detail>1){
  b.box('body',0,.653*Y,nose-.061,.868,.075,.034,TRIM);
  b.box('chrome',0,.691*Y,nose-.064,.849,.015,.034,CHROME);
  b.box('body',0,.34*Y,nose+.01,1.428,.082,.048,TRIM);
  b.box('chrome',0,.213*Y,nose-.008,1.287,.032,.083,0x7b8989);
  if(tall){
   for(let j=-10;j<=10;j++)b.box('chrome',j*.056,.43*Y,nose-.066,.013,.379,.018,0x75817f);
  }else for(let j=-2;j<=2;j++)b.box('chrome',0,.435*Y+j*.057,nose-.068,1.08-.031*Math.abs(j),.013,.018,0x75817f);
 }
 b.box('chrome',0,.607*Y,nose-.067,.75,.026,.019,metal);
 b.box('body',0,.291*Y,L+.01,1.159,.133,.083,TRIM,0,0,0,.043);
 b.box('chrome',0,.715*Y,L+.018,1.043,.032,.024,metal);
 for(let s of [-1,1]){
  const z=s<0?nose-.085:L+.043,y=(s<0?.424:.58)*Y;
  b.box('body',0,y,z,.475,.161,.025,RUBBER);
  b.box('detail',0,y,z+s*.014,.442,.134,.014,tall?0x75bb8d:0x326391);
  for(let i=0;i<7;i++)b.box('detail',i*.052-.156,y,z+s*.024,.019,.047,.006,0xb3c3c1);
 }
}
function lowBody(b,cfg){
 const {x,y,front,rear,radius:R}=cfg,l=cfg.length*.5;
 const zs=[-l,-l+.167,front-.353,front,front+.353,.016,rear-.357,rear,rear+.357,l-.149,l];
 const rows=zs.map(z=>{
  const Y=(z<-l+.1?.711:z<front?.824:z>l-.12?.859:.93)*y;
  const W=(Math.abs(z)>l-.08?.632:Math.abs(z)>l-.217?.83:.903)*x;
  const a=Math.min(Math.abs(z-front),Math.abs(z-rear));
  const b=a<.177?R*2+.021:.189;
  return [[-W*.971,b,z],[W*.971,b,z],[W,Y-.12,z],[W*.838,Y,z],[-W*.838,Y,z],[-W,Y-.12,z]];
 });
 b.put('paint',loft(rows));
 const ht=cfg.height-.059,deck=cfg.tall?1.579:.821,end=cfg.tall?1.99:1.51;
 const cabin=[[-1.241,.934*y,.945*y,.772],[-.43,.933*y,ht,.683],[deck,.931*y,ht-.031,.689],[end,.923*y,.954*y,.763]];
 b.put('tint',loft(cabin.map(([z,b,t,w])=>[[-.809*x,b,z],[.809*x,b,z],[w*x,t,z],[-w*x,t,z]])),0x475b5d);
 b.box('paint',0,ht+.003,(deck-.43)*.5,1.384*x,.059,deck+.487,0xffffff,0,.014);
 b.box('body',0,.446*y,-l-.016,1.114,.287,.082,TRIM);
 b.box('lens',0,.65*y,-l-.031,1.327,.079,.027,0xced8dc);
 b.box('brake',0,.759*y,l+.018,1.279,.099,.027,0xbc3a31);
 for(let s of [-1,1])b.box('body',s*.813*x,1.117*y,.08,.043,.408,.095,RUBBER);
}
function tyre(cfg,side,detail){
 const {radius:R,rim:r}=cfg,spokes=cfg.tall?6:5;
 const b=new Collection(detail),o=new T.Group();
 if(!detail){
  b.put('tyre',new T.CylinderGeometry(R,R,.204,12,1,false).rotateZ(PI*.5),0x171a1b);
  b.put('rim',new T.CircleGeometry(r,10).rotateY(side*PI*.5).translate(side*.103,0,0),0x9ca6a5);
  b.finish(o);return o;
 }
 const profile=[[r-.023,-.099],[r+.044,-.11],[R-.033,-.107],[R-.004,-.081],[R,.061],[R-.015,.096],[R-.034,.104],[r+.009,.11],[r-.013,.09],[r-.016,-.09]];
 const tyre=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),detail===0?12:detail===1?16:24).rotateZ(-PI/2*side);
 b.put('tyre',tyre,0x181c1f);
 b.put('rim',new T.CylinderGeometry(r,r,.171,detail<2?14:22,1,false).rotateZ(PI/2),detail?0x4c5354:0x9ea6a2);
 if(detail){
  const x=.091*side;
  b.put('rim',new T.TorusGeometry(r-.009,.013,4,detail===1?16:22).rotateY(PI/2).translate(x,0,0),0xb1b7b5);
  b.put('rim',new T.CylinderGeometry(.061,.061,.033,11,1,false).rotateZ(PI/2).translate(x+.007*side,0,0),0xb1b5b3);
  for(let j=0;j<spokes;j++){
   const a=j*TAU/spokes;
   const d=(u,t,dx)=>[x+side*dx,Math.cos(a+t)*u,Math.sin(a+t)*u];
   const rows=[.046,r-.02].map((u,i)=>[d(u,i?.042:-.32,.016),d(u,i?.247:.41,.016)]);
   b.put('rim',band(rows,side===1),0xcaCFcd);
   if(detail>1){
    b.line('rim',d(.066,.135,.014),d(r-.021,-.139,.012),.009,0xbbc4c4);
    b.put('rim',new T.CylinderGeometry(.008,.008,.009,6).rotateZ(PI/2).translate(...d(.036,0,.026)),0x394446);
   }
  }
  if(detail>1)for(let d of [.021,.052])b.put('tyre',new T.TorusGeometry(R-d,.004,4,24).rotateY(PI/2).translate(side*.108,0,0),0x25292a);
 }
 b.finish(o);return o;
}
function template(type,detail){
 const id=type+':'+detail;
 if(prototypeCache.has(id))return prototypeCache.get(id);
 const cfg=config(type),car=new T.Group(),body=new T.Group(),b=new Collection(detail);
 car.name=cfg.tall?'紧凑型 SUV':'四门轿车';body.name='bodywork';car.add(body);
 if(detail){shell(b,cfg);top(b,cfg);glasshouse(b,cfg);ends(b,cfg);}else lowBody(b,cfg);b.finish(body);
 for(let side of [-1,1]){
  const base=tyre(cfg,side,detail);
  for(let f of ['F','R']){
   const wheel=base.clone();wheel.name='wheel'+f+(side<0?'L':'R');
   wheel.position.set(side*cfg.track*.5,cfg.radius,f==='F'?cfg.front:cfg.rear);
   car.add(wheel);
  }
 }
 car.userData={...cfg,detail,car:true};prototypeCache.set(id,car);return car;
}
// Shared meshes and paint swatches are intentionally reused. Keep the
// returned transform nodes independent for steering, rolling, and lighting.
export function makeCar(type='sedan',color=0xe8e9e7,detail=2){
 const kind=type===1||['SUV','suv','crossover'].includes(type)?'suv':'sedan';
 const d=detail===true?2:detail===false?0:Math.max(0,Math.min(2,Math.round(detail)));
 const car=template(kind,d).clone(),c=color?.isColor?color.getHex():new T.Color(color).getHex();
 car.userData.paint=c;
 car.getObjectByName('paint').material=material('paint',c);
 return car;
}
export {Collection as VehicleParts,material as vehicleFinish};
