import {T,D,H,col,PI,standard,point,signal as U} from '../../src/base.js';
import {Batch,Soup} from '../../src/geom.js';
import {cx,cz,xy,uv,az,floorPt} from './axis.js';

// In the 2023 photographs the axial court is unbroken pale stone on either
// side of the asphalt crossing. The perimeter follows the two road bearings.
const strips=[
 [[-8.20,-61.84],[8.20,-61.84],[8.29,-33.56],[-8.29,-33.14]],
 [[-12.55,-23.73],[12.55,-24.06],[12.55,31.13],[-12.55,24.31]],
 [[-16.1,-7],[-12.55,-7],[-12.55,24.31],[-16.1,23.34]],
 [[12.55,-7],[16.1,-7],[16.1,32.09],[12.55,31.13]],
 [[-16.10,23.34],[16.10,32.09],[16.10,36.691],[-16.1,27.936]],
 [[16.10,31.124],[17.213,31.452],[16.544,33.851],[16.1,33.72]]
];
export function contains(u,v){
 if(u > 16.10)return u<17.22&&v>31.122&&v<33.867;
 if(u < -16.1||v>36.70||v< -61.84)return false;
 if(v<-33.35-u*.0254)return Math.abs(u)<8.20+.0032*(v+61.84);
 return v > -23.895-u*.0132 && v<32.317+.2719*u && (v>-7||Math.abs(u)<12.55)
}
// Clip a terrain triangle against a convex piece of the court. Preserve actual
// world height at the cut; no plate collider and no ledge at the cross street.
function clip(poly,ring){
 for(let j=0;j<ring.length;j++){
  const [x,z]=ring[j],[x1,z1]=ring[(j+1)%ring.length],dx=x1-x,dz=z1-z;
  const side=([u,v])=>dx*(v-z)-dz*(u-x);
  if(!poly.length)break;
  let out=[],a=poly.at(-1),s=side(a);
  for(let b of poly){
   let t=side(b);
   if((t>=0)!==(s>=0)){
    let f=s/(s-t);out.push([a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2])])
   }
   if(t>=0)out.push(b);s=t;a=b
  }
  poly=out
 }
 return poly
}
function stoneGeo(){
 const {verts,indices}=D.land,g=new T.BufferGeometry(),position=[],uvArr=[],index=[],white=[];
 const lookup=i=>[...uv(verts[i],verts[i+2]),verts[i+1]];
 for(let i=0;i<indices.length;i+=3){
  const A=indices[i]*3,B=indices[i+1]*3,C=indices[i+2]*3;
  if(Math.abs(verts[A]-cx)>88||Math.abs(verts[A+2]-cz)>88)continue;
  const a=lookup(A),b=lookup(B),c=lookup(C);
  if(Math.max(a[0],b[0],c[0])<-16.1||Math.min(a[0],b[0],c[0])>17.22||Math.min(a[1],b[1],c[1])>36.71||Math.max(a[1],b[1],c[1])<-61.84)continue;
  for(let ring of strips){
   const poly=clip([a,b,c],ring);if(poly.length<3)continue;
   const start=position.length/3;
   for(let [u,v,y] of poly){
    let [x,z]=xy(u,v);position.push(x,y+.011,z);white.push(1,1,1);uvArr.push(u,-v);
   }
   for(let j=2;j<poly.length;j++)index.push(start,start+j-1,start+j)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(position,3));g.setAttribute('color',new T.Float32BufferAttribute(white,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uvArr,2));g.setIndex(index);g.computeVertexNormals();return g
}
function stoneMat(){
 const pavement=D.land.terrain.material.find(m=>m.name==='地表 / pave');
 const mat=pavement.clone();mat.name='主校门 · 灰花岗岩';mat.normalScale.set(.053,.053);
 mat.polygonOffset=true;mat.polygonOffsetFactor=-1;mat.polygonOffsetUnits=-1;
 mat.customProgramCacheKey=()=> 'sustechGatewayCourt';
 mat.onBeforeCompile=(s,r)=>{
  pavement.onBeforeCompile(s,r);s.uniforms.cutStone={value:D.tex.granite};
  s.fragmentShader='uniform sampler2D cutStone;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('float pools=0.;',`
   vec2 court=mat2(.63577382,.7718754,-.7718754,.63577382)*(worldP.xz-vec2(158.36590,346.26782));
   float off=abs(court.x);
   vec2 moduleSize=vec2(.595,1.19);
   float baseFactor=.428;
   if(off>7.14){baseFactor=.513;moduleSize=vec2(.595,.595);}
   if(court.y< -27.){
    baseFactor=.565;moduleSize=vec2(.74,.74);
    if(abs(off-1.765)<.142||abs(off-6.971)<.136){baseFactor=.249;moduleSize=vec2(.745,.375);}
   }else{
    if(abs(off-7.14)<.094||abs(off-12.48)<.085)baseFactor=.236;
    if(off<7.08) court.y+=mod(floor(court.x/moduleSize.x+.5),2.)*.595;
   }
   if(court.y>26.77+.272*court.x){
    moduleSize=vec2(.399,.798);
    baseFactor=.362;
    vec2 edge=mat2(.9635,-.267,.267,.9635)*court;
    if(abs(edge.y-29.716)<.115)baseFactor=.294;
   }
   vec2 units=court/moduleSize;
   vec2 dd=max(vec2(.0005),fwidth(units));
   vec2 line=1.-smoothstep(vec2(0.),vec2(.0048)/moduleSize+.54*dd,abs(fract(units+.5)-.5));
   vec2 id=fract(floor(units)*vec2(.11753,.17735));
   float ran=fract(dot(id,id.yx+vec2(16.9867,15.082)));
   float joint=max(line.x,line.y)*(1.-smoothstep(.11,.48,max(dd.x,dd.y)));
   vec3 stoneTex=texture2D(cutStone,court*.43).rgb;
   vec3 grain=texture2D(sandStone,court*vec2(-1.63,2.24)).rgb;
   vec3 graniteBase=vec3(.998,.997,.978)*baseFactor*(.88+.192*ran-.396*joint)*(.321+2.35*stoneTex.g+1.91*grain.g);
   vec2 pillar=vec2(max(0.,abs(off-8.11)-1.257),max(0.,abs(court.y)-1.227));
   vec2 house=vec2(max(0.,abs(off-14.83)-1.45),max(0.,abs(court.y)-2.12));
   float contact=1.-.34*exp(-2.5*min(length(pillar),length(house)));
   diffuseColor.rgb*=contact*graniteBase/max(albedo*vec3(2.18,2.24,2.04),vec3(.004));
   float pools=0.;`);
 };
 return mat
}
export function walkway(group){
 let paving=new T.Mesh(stoneGeo(),stoneMat());paving.receiveShadow=true;
 paving.name='主校门广场 · 二号桥南侧铺地';group.add(paving);
 let result=[];
 for(let line of D.g.kerbs){
  let run=[];
  for(let i=1;i<line.length;i++){
   const p=line[i-1],q=line[i],x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5;
   let [u,v]=uv(x,z),remove=Math.abs(u)<8.75&&v> -62.11&&v<32.32+u*.272;
   if(remove){if(run.length>1)result.push(run);run=[];continue}
   if(!run.length)run.push(p);run.push(q)
  }
  if(run.length>1)result.push(run)
 }
 D.g.kerbs=result;
 let ground=D.surface;
 D.surface=(x,z,mode=0)=>mode===1&&x>93&&x<201&&z>287&&z<391&&contains(...uv(x,z))?'pave':ground(x,z,mode)
}
