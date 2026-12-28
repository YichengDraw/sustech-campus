// South edge of Xin Lake, SUSTech panorama stations 594 & 595 (April 2022).
// The dated installation is shown as photographed; depth is inferred.
import {T,D,PI,standard,addBox} from '../../src/base.js';
import {Batch,Soup,paintTexture,CN} from '../../src/geom.js';

export function anniversary(scene,origin,a){
 const body=new Soup(),b=new Batch('心湖 · 2021 纪念立体字',new T.Group());
 const [X,Y,Z]=origin,c=Math.cos(a),s=Math.sin(a),m=.022219;
 function pos(x,y,z){return [X+c*x+s*z,Y+y,Z-s*x+c*z]}
 const pt=(x,y,z)=>pos((x-99)*m,(366-y)*m+.052,z);
 const cyan=0x0cbecc,teal=0x08aeba,yellow=0xf2df34,gold=0xf8aa30,tangerine=0xf58d26;
 const paint=standard('xinLakeLetter',0xffffff,.364,.091,{vertexColors:true});
 const box=(x,y,w,h,d,z,color)=>{
  b.box('tint',...pt(x+w*.5,y+h*.5,z),w*m,h*m,d,a,color)
 };
 const line=(a,b,d,z,color)=>{
  const n=new T.Shape();n.moveTo(a[0]*m,-a[1]*m);for(const v of a.slice(2))n.lineTo(v[0]*m,-v[1]*m);
  if(b){
    const hole=new T.Path();hole.moveTo(b[0]*m,-b[1]*m);
    for(const v of b.slice(2))hole.lineTo(v[0]*m,-v[1]*m);
    n.holes.push(hole)
  }
  put(n,d,z,color)
 };
 function put(path,d,z,color){
  const geom=new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:true,bevelSegments:2,steps:1,curveSegments:9,bevelSize:.007,bevelThickness:.008});
  const a=geom.attributes.position;
  const world=i=>pos(a.getX(i)-99*m,a.getY(i)+366*m+.052,z+a.getZ(i)-.5*d);
  for(let i=0;i<a.count;i+=3)body.tri(world(i),world(i+1),world(i+2),color);
  geom.dispose()
 }
 const path=(series,shape=new T.Shape())=>{
   shape.moveTo(series[0]*m,-series[1]*m);
   for(let p of series.slice(2)){
    let q=p.map((v,i)=>v*m*(i%2===0?1:-1));
    if(q.length===2)shape.lineTo(...q);
    if(q.length===4)shape.quadraticCurveTo(...q);
    if(q.length===6)shape.bezierCurveTo(...q)
   }
   return shape;
 };
 const form=(outside,inside,d,z,color)=>{
  const n=path(outside);
  if(inside)n.holes.push(path(inside,new T.Path()));
  put(n,d,z,color)
 };
 const S=(x,y,r,d,z,color)=>{
  const p=[32,7,[28,3,23,1,17,1],[6,1,1,6,1,16],[1,31,23,32,23,42],
    [23,46,18,49,14,49],[8,49,5,46,2,43],[-1,52],[5,57,10,58,17,58],
    [26,58,33,52,33,42],[33,27,11,27,11,16],[11,9,20,8,29,15],[32,7]];
  form(p.map((v,i)=>i<2?v*r+(i?y:x):v.map((q,j)=>q*r+(j%2?y:x))),null,d,z,color);
 };
 // Interlocked S, U and S with a cyan open rectangular silhouette.
 S(-14,299,1.12,.272,.072,teal);
 form([31,294,[48,294],[48,341],[48,352,66,352,66,341],[66,294],[78,294],[78,341],[78,373,31,372,31,341],[31,294]],null,.19,-.167,tangerine);
 S(77,298,.94,.198,-.134,yellow);
 line([47,280,[111,280],[111,364],[47,364],[47,280]],[54,288,[54,355],[104,355],[104,288],[54,288]],.224,.097,cyan);
 // Raised beacon and the warm centre of the torch.
 box(115,264,18,100,.246,-.072,0xffda23);
 form([120,275,[98,270,101,245,122,237],[116,247,120,248],[127,242,134,237,142,235],
        [135,243,133,248,136,252],[142,250,144,247,144,247],[148,265,140,275,120,275]],null,.2,-.017,tangerine);
 form([111,269,[111,254,124,245,130,243],[126,251,122,256,119,264],[131,260,135,256,139,252],[136,264,131,270,111,269]],null,.055,.1,0xffc638);
 box(122,290,46,9,.238,.017,0xffca24);
 box(143,297,10,67,.207,-.031,gold);
 form([150,343,[122,343],[122,354,133,359,146,349],[150,358],[141,369,122,368,115,355],
       [103,331,118,307,137,316],[148,319,151,331,150,343]],
      [122,334,[139,334],[139,319,123,318,122,334]],.206,.175,gold);
 form([174,314,[160,310,151,322,151,339],[151,353,158,366,175,363],[175,353],[157,358,158,320,174,324],[174,314]],null,.182,.038,cyan);
 form([174,280,[182,280],[182,319],[191,309,204,312,205,329],[205,365],[197,365],[197,331],
       [197,318,182,319,182,332],[182,365],[174,365],[174,280]],null,.21,.097,cyan);
 // White numerals are individual cut letters sitting ahead of the orange arc.
 form([-3,361,[0,347,14,331,33,332],[33,361],[-3,361]],null,.144,.20,0xfba02e);
 const white=0xfffdf1;
 for(let x of [3,17]){
  form([x,350,[x,344,x+8,344,x+8,350],[x+8,353],[x+3,360],[x+8,360],[x+8,363],[x,363],[x,360],
      [x+5,352],[x+6,347,x+3,346,x+2,351],[x,350]],null,.06,.321,white)
 }
 form([11,350,[11,343,17,343,17,350],[17,358],[17,365,11,365,11,358],[11,350]],
      [13,350,[13,358],[13,361,15,361,15,358],[15,350],[15,347,13,347,13,350]],.057,.32,white);
 line([25,349,[28,345],[30,345],[30,363],[28,363],[28,350],[25,352],[25,349]],null,.059,.321,white);
 const crest=body.toMesh(paint,true,true);crest.name='心湖 · 彩色火炬';b.group.add(crest);
 const W=5.033;
 b.box('concrete',...pos(0,.032,.023),W,.062,.872,a,0xcbd1d2);
 b.contact(...pos(0,.044,.02),W*1.36,.448,a);
 addBox(...pos(-1.838,.814,.042),1.31,1.625,.647,a);
 addBox(...pos(.065,.97,.032),2.581,1.933,.568,a);
 addBox(...pos(1.903,.979,.023),1.23,1.949,.527,a);
 addBox(...pos(.58,2.366,-.017),.814,1.17,.245,a);
 b.flush();scene.add(b.group);return b.group
}

// The left tile of north-facing station 594 shows the grade warning,
// four Chinese glyphs and two lines of Latin script. Wording inferred.
export function gradeWarning(group,[x,y,z],yaw){
 const tex=paintTexture('xinGrade',256,448,(g,w,h)=>{
  g.fillStyle='#e9edf1';g.fillRect(0,0,w,h);g.strokeStyle='#576468';g.lineWidth=4;
  g.strokeRect(7,7,w-14,h-14);
  g.save();g.translate(w/2,134);
  g.beginPath();g.moveTo(0,-89);g.lineTo(81,61);g.lineTo(-81,61);g.closePath();
  g.lineWidth=13;g.strokeStyle='#202923';g.lineJoin='round';g.fillStyle='#ffbf13';g.fill();g.stroke();
  g.fillStyle='#202923';g.beginPath();g.moveTo(-73,59);g.lineTo(52,9);g.lineTo(75,61);g.fill();
  g.rotate(-.38);
  g.fillRect(-33,-5,64,16);g.beginPath();g.moveTo(-28,-5);g.lineTo(-14,-19);g.lineTo(9,-19);g.lineTo(23,-5);g.fill();
  for(let d of [-17,18]){g.beginPath();g.arc(d,12,6,0,7);g.fill()}
  g.restore();
  g.fillStyle='#26343a';g.font='bold 49px '+CN;g.textAlign='center';
  g.fillText('陡坡慢行',128,288);
  g.font='600 24px Arial,sans-serif';
  g.fillText('Steep Slope',128,347);g.fillText('Please Slow Down',128,390,231);
 });
 const mat=standard('xinGradeFace',0xffffff,.369,.15,{map:tex});
 group.disk('steel',x,y+1.268,z,.034,2.546,0,0xe9eeef,12);
 group.disk('steel',x,y+.083,z,.057,.162,0,0xcecfd0,12);
 const px=t=>x+Math.sin(yaw)*t,pz=t=>z+Math.cos(yaw)*t;
 for(const dy of [1.963,2.373])group.box('steel',px(.019),y+dy,pz(.019),.39,.032,.027,yaw);
 group.box('tint',px(.057),y+2.155,pz(.057),.478,.819,.025,yaw,0xbfc3c3);
 group.label(mat,px(.072),y+2.155,pz(.072),.476,.814,yaw);
 addBox(x,y+1.246,z,.082,2.49,.082,yaw)
}

