// A high-backed four-foot swivel chair at the book terrace. X is the seat
// width. Z increases towards the headrest. The two moulds share a rolled lip.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PI,shift} from './kit.js';
const V=(...p)=>new T.Vector3(...p);
function bucket(inside){
 const curve=[
  [-.372,.392,.283,.026,.053],[-.383,.437,.326,.036,.056],[-.354,.466,.352,.055,.043],
  [-.286,.46,.361,.082,.013],[-.125,.433,.373,.141,-.013],[.015,.411,.383,.196,-.054],
  [.13,.407,.382,.192,-.14],[.197,.429,.383,.157,-.206],[.229,.474,.384,.124,-.205],
  [.256,.556,.388,.088,-.202],[.282,.682,.388,.053,-.169],[.321,.807,.392,.034,-.139],
  [.367,.946,.382,.019,-.113],[.391,1.029,.369,-.007,-.091],[.387,1.064,.336,-.009,-.069],
  [.398,1.075,.289,-.012,-.054]
 ];
 // Subdivide just the rolled cushion lip and the tight shoulder turn.
 const controls=[];
 for(let i=0;i<curve.length;i++){
  controls.push(curve[i]);
  if(i<3||i===5||i===6||i===7){
   const a=curve[Math.max(0,i-1)],c=curve[i+1],d=curve[i+2];
   controls.push(curve[i].map((b,j)=>(9*(b+c[j])-a[j]-d[j])/16));
  }
 }
 const grid=[],cols=17,rows=controls.length;
 for(let layer=0;layer<=1;layer++)for(let j=0;j<rows;j++){
  const [z,y,R,lift,dz]=controls[j];
  const prev=controls[Math.max(j-1,0)],next=controls[Math.min(j+1,rows-1)];
  const normal=V(0,next[0]-prev[0],prev[1]-next[1]).normalize();
  for(let i=0;i<cols;i++){
   const t=-1+2*i/(cols-1),S=t*t;
   const small=inside?.94:1;
   const taper=Math.sqrt(Math.max(0,1-S*S*S*S));
   const base=inside?.029*taper+.012:.021;
   const nose=.641+.359*T.MathUtils.smoothstep(j,0,5);
   const f=inside?(layer===0?base*1.4*nose:-.013):-.012-layer*.031;
   const blend=j===0||j===rows-1?.49:1;
   const move=.011*(1-T.MathUtils.smoothstep(j,1,9))-.018*T.MathUtils.smoothstep(j,16,21);
   grid.push(V(R*small*t,y+lift*(.56*S+.44*S**4)+(inside?move:0),z+dz*(.77*S+.23*S**3)).addScaledVector(normal,blend*f))
  }
 }
 const xyz=[],uv=[],idx=[],offset=rows*cols;
 for(let i=0;i<grid.length;i++){xyz.push(...grid[i].toArray());uv.push(i%cols/(cols-1),Math.floor(i/cols)%rows/(rows-1))}
 function close(a,b){idx.push(a,b,a+offset,b,b+offset,a+offset)}
 for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
  const a=j*cols+i,b=a+1,d=a+cols,c=d+1;
  idx.push(a,d,c,c,b,a,a+offset,b+offset,c+offset,c+offset,d+offset,a+offset);
  if(j===0)close(a,b);if(j===rows-2)close(c,d);
  if(i===0)close(d,a);if(i===cols-2)close(b,c)
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(idx);geo.computeVertexNormals();
 const seam=[];
 if(inside){
  for(let j=0;j<rows;j++)seam.push(grid[j*cols]);
  for(let i=1;i<cols;i++)seam.push(grid[(rows-1)*cols+i]);
  for(let j=rows-2;j>=0;j--)seam.push(grid[j*cols+cols-1]);
  for(let i=cols-2;i>0;i--)seam.push(grid[i]);
 }
 return {geo,seam}
}
function assemble(k){
 k.geos.tubShell=bucket(false).geo;
 const {geo,seam}=bucket(true);
 k.geos.tubFoam=geo;
 k.geos.tubBead=new T.TubeGeometry(new T.CatmullRomCurve3(seam,true),79,.0041,4,true);
 const rods=[],feet=[];
 function rod(a,b,r0,r1=r0,segments=9){
  const d=b.clone().sub(a),unit=d.clone().normalize();
  const g=new T.CylinderGeometry(r1,r0,d.length(),segments);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),unit));
  g.translate(...a.lerp(b,.5).toArray());rods.push(g)
 }
 rod(V(0,.071,0),V(0,.257,0),.042,.037,16);
 rod(V(0,.195,0),V(0,.317,0),.027,.027,14);
 rod(V(0,.301,0),V(0,.382,0),.092,.111,18);
 for(let i=0;i<4;i++){
  let angle=.23+PI/2*i;
  const pt=(r,y)=>V(Math.cos(angle)*r,y,Math.sin(angle)*r);
  rod(pt(0,.121),pt(.341,.053),.022,.014);
  rod(pt(.342,.053),pt(.35,.018),.016,.013);
  rod(pt(.35,.02),pt(.35,.009),.027);feet.push(rods.pop());
  rod(pt(.35,.033),pt(.35,.021),.019,.022)
 }
 // Bent polished returns meet the lower shell at a boss under either arm.
 // Only the small feet touching the carpet are moulded from rubber.
 const struts=[];
 for(const side of [-1,1]){
  const bend=[
   [.062,.342,-.034],[.157,.345,-.103],[.276,.363,-.151],[.337,.37,-.207],[.355,.39,-.263],
   [.361,.432,-.287],[.367,.485,-.283],[.377,.536,-.257],
   [.387,.563,-.21],[.392,.572,-.146],[.391,.573,-.073],
   [.379,.558,-.017],[.353,.525,.016]
  ].map(([x,y,z])=>V(x*side,y,z));
  struts.push(new T.TubeGeometry(new T.CatmullRomCurve3(bend),26,.0114,8,false));
  const lug=new T.CylinderGeometry(.026,.027,.041,12).rotateZ(PI/2);
  lug.translate(.361*side,.533,.007);struts.push(lug);
 }
 k.geos.tubRail=mergeGeometries(struts);struts.forEach(g=>g.dispose());
 k.mm.tubMetal=k.mm.alum.clone();
 k.mm.tubMetal.roughness=.213;k.mm.tubMetal.metalness=.546;
 k.geos.tubFeet=mergeGeometries(feet);feet.forEach(g=>g.dispose());
 k.geos.tubStand=mergeGeometries(rods);rods.forEach(g=>g.dispose())
}
export function club(k,p,y,rot,col,label){
 if(!k.geos.tubStand)assemble(k);
 const part=(id,c,m)=>k.primitive(id,p,y,1,1,1,c,m,rot);
 const tint=new T.Color(col).multiplyScalar(.628);
 part('tubStand',0xd5d9d8,'tubMetal');part('tubRail',0xd1d7d9,'tubMetal');
 part('tubFeet',0x313337,'rubber');part('tubShell',0xc5ccc9,'desk');
 part('tubFoam',col,'textile');part('tubBead',tint,'textile');
 k.shadow(p,y,1.43,1.53,rot);
 k.solidBox(p,y+.364,.764,.728,.711,rot);k.seat(p,y,-rot,label,.453)
}
