// Future Plaza. Coordinates are metres along the existing two college
// façades. The 421 panorama records the folded wall and five bare masts.
// The reverse of the retaining wall and the rear grade are inferred.
import {T,D,H,PI,TAU,col,standard,addBox,landmarkGroup,rng} from '../src/base.js';
import {Batch} from '../src/geom.js';
import {campusXY as P,plane as a} from '../src/college.js';
import glyph from '../src/letters.json';

const G=22.15,ac=Math.cos(a),as=Math.sin(a),rev=a+PI/2;
const at=(u,v,h)=>{let [x,z]=P(u,v);return [x,G+h,z]};
const rel=(x,z)=>[ac*(x+48.861)-as*(z-124.45),-as*(x+48.861)-ac*(z-124.45)];
const skin=0xeeeae1,steel=0xb2b4ad,warm=0xe3dccc,waist=0x817d74;
function veil(depth,h,w,slope){
 const sample=new T.BoxGeometry(w,1,depth);
 const pos=sample.getAttribute('position');
 for(let j=0;j<pos.count;j++){
  const span=h+slope*pos.getX(j);
  pos.setY(j,(pos.getY(j)+.5)*span);
 }
 pos.needsUpdate=true;
 sample.computeVertexNormals();
 return sample;
}
function hardscape(){
 const stone=standard('未来广场 · 火烧面花岗岩',0xffffff,.573,.022,{envMapIntensity:.664});
 stone.onBeforeCompile=q=>{
   q.vertexShader='varying vec2 cutUV;\n'+q.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'vec4 plinthPos=vec4(transformed,1.);',
   '#ifdef USE_INSTANCING','plinthPos=instanceMatrix*plinthPos;','#endif',
   'vec2 p420=(modelMatrix*plinthPos).xz-vec2(-48.861,124.45);',
   'cutUV=vec2(dot(p420,vec2(.783821666,.620985987)),dot(p420,vec2(.620985987,-.783821666)));'
   ].join('\n'));
   q.fragmentShader='varying vec2 cutUV;float plazaSeed(vec2 z){vec3 p=fract(vec3(z.xyx)*vec3(.1139,.1161,.1177));p+=dot(p,p.yxz+31.32);return fract((p.x+p.y)*p.z);}\n'+
   q.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 q421=cutUV/vec2(.63,1.26);q421.y+=.5*mod(floor(q421.x),2.);',
   'vec2 delta421=fract(q421);vec2 line421=min(delta421,1.-delta421)*vec2(.63,1.26);',
   'float grain421=plazaSeed(floor(q421))-.5;float f421=min(line421.x,line421.y);',
   'float w421=clamp(max(fwidth(cutUV.x),fwidth(cutUV.y))*.531,.0002,.09);',
   'float edge421=1.-smoothstep(.0031-w421,.0031+w421,f421);',
   'float fleck421=plazaSeed(floor(cutUV*196.))-.5;',
   'float visible421=clamp(.005/w421,0.,1.);',
   'diffuseColor.rgb*=1.+grain421*.109+fleck421*.59*visible421-.328*edge421*clamp(.013/w421,0.,1.);'
   ].join('\n')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor+=grain421*.087+fleck421*.193*visible421;');
 };
 stone.customProgramCacheKey=()=> 'flamedGranite_421A';
 return stone
}
function inscription(){
 const shapes=[];
 // The six characters keep the scale of the campus calligraphy. The wall
 // has a wider tracking than the gate sign. Each pin bed rises slightly.
 const centres=[-.4305,-.267,-.0915,.0995,.2715,.44];
 for(const [ring,...holes] of glyph.name.shapes){
  const x=ring.map(v=>v[0]),mid=(Math.max(...x)+Math.min(...x))*.5;
  const i=centres.reduce((k,b,j)=>Math.abs(b-mid)<Math.abs(centres[k]-mid)?j:k,0);
  function loop(path,points){
   for(const [j,p] of points.entries()){
    const u=(p[0]-centres[i])*3.191+(i-2.5)*1.297,y=(p[1]-.093)*3.019+(i-2.5)*.034;
    j?path.lineTo(u,y):path.moveTo(u,y);
   }
   path.closePath();return path
  }
  const part=loop(new T.Shape(),ring);
  for(const hole of holes)part.holes.push(loop(new T.Path(),hole));
  shapes.push(part)
 }
 return new T.ExtrudeGeometry(shapes,{depth:.055,curveSegments:1,steps:1,bevelEnabled:true,bevelThickness:.004,bevelSize:.0021,bevelSegments:2})
}
function turf(group){
 const V=-39.886,L=-57.697,R=-27.721,A=148.336,B=164.808;
 const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
 function grade(u,v){
  const base=v<V?1.511+.061*(v-V):1.511-.047*(v-V);
  return base*smooth((u-A)/(B-A))*Math.min(smooth((v-L)/4.75),smooth((R-v)/2.427))
 }
 const p=[],n=[],uv=[],I=[];const X=34,Y=52;
 for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++){
  const u=A+(B-A)*i/X,v=L+(R-L)*j/Y;
  const [x,y,z]=at(u,v,grade(u,v)-.015);
  p.push(x,y,z);uv.push(x,-z);
  const t=.99-.072*(((i*881+j*479)%823)/823);
  n.push(t,t,t);
  const k=i*(Y+1)+j,b=k+Y+1;
  if(i<X&&j<Y)I.push(k,b,b+1,k,b+1,k+1)
 }
 const geom=new T.BufferGeometry();
 for(const [k,v,s]of [['position',p,3],['color',n,3],['uv',uv,2]])geom.setAttribute(k,new T.Float32BufferAttribute(v,s));
 geom.setIndex(I);geom.computeVertexNormals();geom.computeBoundingSphere();
 const land=D.land.terrain.material.find(m=>m.name==='地表 / lawn');
 const mesh=new T.Mesh(geom,land||standard('草坡 · 校名石',0x6d763d,.86));
 mesh.name='校名石后坡';mesh.receiveShadow=true;group.add(mesh);D.colliders.push({mesh});
 (D.rainCuts??=[]).push({ring:[P(A,L),P(B,L),P(B,R),P(A,R)],height:(x,z)=>G+grade(...rel(x,z))})
}
export function eastTerrace(root){
 const centreU=166.373,centreV=-43.85;
 const group=landmarkGroup(new T.Group(),...P(centreU,centreV),461);
 const near=landmarkGroup(new T.Group(),...P(centreU,centreV),94);
 root.add(group);group.add(near);
 const b=new Batch('未来广场 · 升旗台与校名石',group),n=new Batch('不锈钢升降索、螺栓与立面拼缝',near);
 const pale=standard('旗台 · 细磨灰色石材',0xffffff,.439,.017);
 const brushed=standard('旗杆 · 拉丝不锈钢',0xe6e4d9,.314,.721,{envMapIntensity:1.03});
 const zinc=standard('校名 · 不锈钢拉丝字',0xf9f6e7,.276,.525,{envMapIntensity:.897});
 const block=(mat,u,v,y,d,w,h,c,solid=false,small=false,cast=true)=>(small?n:b).box(mat,...at(u,v,y),d,h,w,a,c,solid,cast);
 const rand=rng(421306);
 const stone=hardscape();
 const grade=.026,step=.1325,top=grade+4*step;
 function slab(u,v,U,V,y,h,c,solid=false){
  const m=solid?pale:stone;
  block(m,(u+U)*.5,(v+V)*.5,y-.5*h,U-u,V-v,h,c,solid,false,solid)
 }
 const apron=0xc4c3be;
 // The pedestrian area opens into the kerb. Keep the two roadside tree
 // openings clear of the platform and follow the bend of the service lane.
 slab(164.87,-61.545,174.119,-25.74,grade,.086,apron);
 slab(174.119,-53.774,179.998,-33.001,grade,.086,apron);
 slab(174.113,-61.545,174.437,-53.774,grade+.002,.086,0x99958d);
 slab(174.113,-33.001,174.437,-25.74,grade+.002,.086,0x99958d);
 slab(174.111,-53.774,174.439,-33.001,grade+.003,.027,0x8b8981);
 for(let j=0;j<3;j++)slab(174.152+.124*j,-53.773,174.167+.124*j,-33.002,grade+.005,.009,0x625f5d);
 slab(179.818,-53.774,179.997,-33.001,grade+.002,.047,0x918e86);
 for(const u of [168.587,170.706])slab(u,-61.533,u+.063,-25.761,grade+.002,.007,0x77776e);
 const back=164.919,start=165.497,front=167.081;
 const A=-56.276,B=-40.02,R=-27.514;
 const deck=0xc6c3b8;
 // Four continuous stone risers with non-slip strips. Each collider covers
 // one complete tread so the first-person step logic sees the true grade.
 slab(back,A,start,B,top,.617,deck,true);
 for(let i=0;i<4;i++){
  const end=front-i*.396,beg=end-.396,y=grade+(i+1)*step;
  slab(beg,A,end,B,y,.647,0xc6c6bb,true);
  block(pale,end+.005,(A+B)*.5,y-.052,.015,B-A,.104,0x93948e,false,true);
  for(let j=0;j<2;j++)block(pale,end-.042-.029*j,(A+B)*.5,y+.0016,.013,B-A-.018,.004,0x7b7a74,false,true,false);
  for(let j=1;j<11;j++)block(pale,(beg+end)*.5,A+(B-A)*j/11,y+.001,.389,.004,.004,0x736f67,false,true,false)
 }
 slab(back,B,front,R,top,.619,0xb7b5ac,true);
 for(let i=0;i<7;i++){
   const v=B+(i+.5)*(R-B)/7,span=(R-B)/7;
   block(pale,front+.009,v,.252,.026,span-.006,.466,rand()<.5?0x9c9d97:0x9b9a90,false,false);
   block(pale,front+.018,v,.52,.041,span-.003,.072,0xccc9bb);
   block(pale,front-.073,v,top+.0007,.176,span-.005,.004,0xd3cebf,false,true)
 }
 for(let i=0;i<12;i++)block(pale,(back+front)*.5,B+.363+i*1.051,top+.001,front-back-.028,.003,.004,0x7b7467,false,true,false);
 // A small, dark inset outlet in the front face.
 b.rod(pale,at(front+.021,-35.27,.266),at(front+.046,-35.27,.266),.083,0x716f64,17);
 b.rod(pale,at(front+.038,-35.27,.266),at(front+.061,-35.27,.266),.059,0x222723,17);
 const ridge=-39.886,hh=1.646;
 for(let [left,right,tilt]of [[A,ridge,.061],[ridge,R,-.047]]){
  const mid=(right+left)*.5,width=right-left,h=hh+tilt*(mid-ridge);
  const shape=veil(.488,h,width,tilt);
  b.put(shape,pale,...at(back-.159,mid,0),1,1,1,rev,0xb8b7af,true);
  const len=Math.hypot(width,tilt*width);
  b.put(new T.BoxGeometry(len,.057,.536),pale,...at(back-.159,mid,h+.004),1,1,1,[0,rev,Math.atan(tilt)],0xc3c1b8,true);
  const cnt=Math.ceil(width/1.571);
  for(let j=0;j<cnt;j++){
   const w=width/cnt,v=left+(j+.5)*w,y=hh+tilt*(v-ridge);
   addBox(...at(back-.159,v,y*.5),.488,y,w,a);
   if(j)block(pale,back+.085,v-w*.5,(y+top)*.5,.005,.005,Math.max(.05,y-top),0x86837b,false,true,false)
  }
 }
 const text=inscription();
 b.put(text,zinc,...at(back+.113,-44.653,1.029),1,1,1,rev,0xffffff,true);
 const dark=standard('校名 · 背板垫',0x41443f,.796,.029);
 n.put(text,dark,...at(back+.086,-44.638,1.007),1,1,.092,rev,0xffffff,false);
 for(let j=0;j<5;j++){
  const v=-39.095+j*2.524,u=166.421,h=j===2?14.133:13.218;
  const cyl=(m,r,y,l,c,ratio=1,small=false)=>(small?n:b).disk(m,...at(u,v,y),r,l,0,c,small?12:19,true,ratio);
  cyl(brushed,.072,top+h*.5,h,0xf9fafa,.554);
  cyl(brushed,.156,top+.032,.063,steel);
  cyl(brushed,.114,top+.113,.111,0xe2e1d5,.758);
  cyl(brushed,.082,top+.20,.068,steel,.936,true);
  cyl(brushed,.052,top+h+.025,.071,steel);
  b.oval(brushed,...at(u,v,top+h+.113),.089,.074,.089,0xdbceaa,13);
  D.colliders.push({center:at(u,v,top+h*.5),cylinder:[h,.078]});
  for(let i=0;i<6;i++){const t=i*TAU/6;n.disk(brushed,...at(u+.124*Math.cos(t),v+.124*Math.sin(t),top+.069),.012,.019,0,steel,6)}
  block(brushed,u+.073,v,top+1.097,.027,.036,.197,0x969b95,false,true);
  for(const r of [-1,1]){
    const low=at(u+.073,v+r*.012,top+1.038),high=at(u+.064,v+r*.007,top+h-.036);
    n.rod('white',low,high,.0035,0x9b998a,5,1,false);
    n.rod(brushed,high,at(u,v,top+h-.025),.011,steel,8);
    n.rod(brushed,at(u+.069,v,top+1.098),at(u+.106,v,top+1.098+r*.071),.008,steel,7)
  }
 }
 turf(group);
 (D.rainCuts??=[]).push({ring:[P(back,A),P(front,A),P(front,R),P(back,R)],height:(x,z)=>{
  const [u,v]=rel(x,z);return G+(v>B?top:grade+step*Math.min(4,1+Math.floor((front-u)/.396)))
 }});
 b.flush();n.flush()
}


// The 401 image is taken on the north edge of the lawn. Short dark reveals
// separate the recessed lighting strips from the satin aluminium soffit.
export function underGallery(root){
 const group=landmarkGroup(new T.Group(),...P(68.43,5.17),248);
 root.add(group);
 const b=new Batch('连廊 · 银灰吊顶和嵌入灯槽',group);
 const coat=standard('连廊 · 铝合金吊顶',0xffffff,.399,.225,{envMapIntensity:.873});
 const opal=standard('连廊 · 乳白灯罩',0xe3e4d9,.469,.046,{emissive:0xfaf6de,emissiveIntensity:.258});
 const cement=standard('连廊 · 白色柱面',0xedede9,.529,.042);
 const silver=standard('连廊 · 喷砂铝框',0xd6dad8,.312,.488);
 const seed=rng(40183);
 const part=(m,u,v,y,w,d,h,c,cast=false)=>b.box(m,...at(u,v,y),w,h,d,a,c,false,cast);
 const h=8.881,begin=55.18,end=81.652,V0=-.724,V1=12.146,L=V1-V0;
 const rail=[57.37,59.89,62.4,64.918,67.44,69.962,72.485,75.005,77.523,80.048];
 // Lay the infill between the luminous channels. A separate closure over
 // the old glazing joint keeps the two roof depths visually continuous.
 let previous=begin;
 for(const x of [...rail,end+.122]){
  const last=x>end,right=x-.122,span=right-previous,u=previous+span*.5;
  const n=Math.max(2,Math.round(span/.75));
  for(let i=0;i<n;i++){
   const c=seed()>.5?0x8b8c83:0x898a83,r=previous+(i+.5)*span/n;
   part(coat,r,(V1+V0)*.5,h-.021,span/n-.019,L-.013,.072,c);
   if(i)part(coat,r-.5*span/n,(V1+V0)*.5,h,.021,L-.018,.064,0x43443c)
  }
  for(let z=V0+1.621;z<V1-.274;z+=1.621)part(coat,u,z,h-.055,span-.002,.009,.007,0x484947);
  if(last)break;
  part(coat,x,(V1+V0)*.5,h-.023,.247,L-.008,.063,0x343a39);
  const start=.033,finish=11.55,len=finish-start,mid=(start+finish)*.5;
  for(const sign of [-1,1]){
   part(silver,x+sign*.105,mid,h-.057,.014,len+.026,.022,0xc1bdae);
   part(coat,x+sign*.094,mid,h-.052,.008,len,.018,0x383a35)
  }
  for(let j=0;j<6;j++){
   part(opal,x,start+len*(j+.5)/6,h-.055,.183,len/6-.013,.009,0xfdfcf8);
   part(silver,x,start+len*j/6,h-.062,.213,.011,.011,0xd9dad3)
  }
  part(silver,x,finish,h-.062,.213,.011,.011,0xd9dad3);
  previous=x+.122;
 }
 for(const v of [V0,V1]){
  part(coat,(begin+end)*.5,v,h-.027,end-begin,.108,.116,0x424a46);
  part(silver,(begin+end)*.5,v,h-.071,end-begin,.096,.014,0x75827f)
 }
 for(const u of [55.416,61.114,66.013,71.025,76.173,81.351])for(const v of [.652,12.073]){
  // Retain the radius of the occupied post; the extra surface replaces
  // the visibly faceted cylinder in close views. The built foot has a
  // small stone plinth, steel collar and an expansion ring.
  b.disk(cement,...at(u,v,4.469),.3173,8.756,a,0xf3f4ef,36,false);
  b.disk(coat,...at(u,v,8.796),.329,.066,a,0x69716e,32,false);
  b.disk(silver,...at(u,v,8.834),.365,.029,a,0x999e9b,32,false);
  b.disk(silver,...at(u,v,.1075),.324,.029,a,0xc5c3b8,32,false);
  b.disk(coat,...at(u,v,.054),.329,.083,a,0xaaa696,32,false);
  b.disk(coat,...at(u,v,.014),.348,.028,a,0x868476,28,false)
 }
 // A low, weathered red marker identifies the planted beds beside the
 // pavement. Keep clear of the central pedestrian route.
 for(const s of [-1,1]){
   const u=68.41+s*7.234, v=15.719;
   for(const q of [-1,1])part(silver,u+.253*q,v,.175,.022,.016,.31,0x83786a,true);
   b.box(coat,...at(u,v,.257),.732,.384,.028,[-.342,a,.0],0x9b402d,false,true);
 }
 b.flush();
}

