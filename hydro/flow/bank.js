import {outfall} from './drain.js'
// Keep ecology/banks.js's exact render/collision triangles. Detail attaches to
// their material or to barycentric points on the triangles. y and xz are metres.
const detail=`
float hfBankHash(vec2 q){
 vec3 a=fract(q.xyx*vec3(.1149,.1017,.0967));
 a+=dot(a,a.yzx+34.131);
 return fract((a.x+a.y)*a.z);
}
float hfBankNoise(vec2 p){
 vec2 f=fract(p),q=floor(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hfBankHash(q),hfBankHash(q+vec2(1.,0.)),f.x),
  mix(hfBankHash(q+vec2(0.,1.)),hfBankHash(q+1.),f.x),f.y);
}
// Irregular mortared facing on the short retaining toe. Return a smooth bevel,
// the variation of the block albedo, and the fraction of exposed mortar.
vec3 hfFacing(vec2 t,float grit){
 t.xy+=.032*vec2(hfBankNoise(t*6.),hfBankNoise(t*8.25+3.));
 t.y*=4.16;
 float row=floor(t.y);
 t.x=t.x*(1.52+.77*hfBankHash(vec2(row,.76)))+row*.413;
 vec2 id=floor(t),uv=fract(t);
 float seed=hfBankHash(id);
 vec2 a=min(uv,1.-uv);
 float d=min(a.x*.488,a.y*.239)+.013*grit;
 float w=max(.002,min(.016,.24*fwidth(t.y)));
 return vec3(smoothstep(.0,.028,d),seed,1.-smoothstep(.004-w,.011+w,d));
}
uniform float hfClock,hfRainPulse;
`
const bank=`
 #include <color_fragment>
 vec2 hfP=pWorld.xz;
 float hfH=pWorld.y-level;
 vec2 hfUV=hfP+vec2(.32,.19)*hfH;
 float hfL=hfBankNoise(hfUV*.296);
 float hfM=hfBankNoise(hfUV*1.74+.21*hfL);
 float hfS=hfBankNoise(hfUV*12.4+.62*hfM);
 float hfDry=.54*hfL+.29*hfM+.17*hfS;
 float hfUnder=1.-smoothstep(8.45,12.6,abs(hfP.x-771.));
 float hfDrought=smoothstep(.23,.827,hfDry+.114*(1.-smoothstep(35.,103.,abs(hfP.x-450.))));
 float hfWaterline=.044+.028*sin(hfP.x*2.12+hfP.y*2.53-hfClock*1.57)+shoreWet*.102;
 float hfBand=hfH-hfWaterline-.22*hfM-.108*hfS;
 float hfWet=1.-smoothstep(-.171,.111,hfBand);
 float hfGround=1.-smoothstep(.014,.42,hfBand-.45*hfUnder*hfDry);
 vec3 hfChips=texture2D(riverStones,hfUV*.967).rgb;
 vec3 hfMat=diffuseColor.rgb*mix(vec3(.824,.946,.929),vec3(1.517,.932,.767),hfDrought);
 hfMat=mix(hfMat,hfChips*vec3(.396,.314,.186),.234*hfDrought+.406*hfUnder);
 
 vec3 hfBankN=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 float hfSlopeShade=1.-smoothstep(.245,.813,hfBankN.y);
 // On the steeper bridge approaches, project grass in the vertical planes as well.
 // This keeps granularity in world metres even when the terrain runs nearly vertical.
 vec2 hfEastUV=pWorld.zy*vec2(.44,.51);
 vec2 hfSouthUV=pWorld.xy*vec2(.44,.51);
 vec3 hfTurf=mix(texture2D(map,hfEastUV).rgb,texture2D(map,hfSouthUV).rgb,
  smoothstep(-.27,.27,hfBankN.z-hfBankN.x));
 float hfJointNoise=hfBankNoise(vec2(hfP.x+.387*hfP.y,hfH*1.63)*1.23);
 vec3 hfColor=mix(vec3(.446,.823,.28),vec3(.986,.822,.322),hfDrought);
 hfMat=mix(hfMat,hfTurf*hfColor*(.719+.417*hfJointNoise),.78*hfSlopeShade);
 hfMat*=.793+.266*hfS+.192*hfM;
 float hfBare=hfSlopeShade*smoothstep(.476,.821,.25*hfM+.31*hfL+.17*hfS+.27*hfJointNoise)*(.52+.41*hfUnder);
 hfMat=mix(hfMat,hfChips*vec3(.541,.436,.307),hfBare);

 vec3 hfMud=mix(vec3(.091,.067,.046),hfChips*vec3(.7,.599,.456),smoothstep(.175,.775,hfDry));
 vec3 hfSoil=mix(hfMat,hfMud,hfGround);
 float hfBump=.009*hfS+.014*(hfChips.r-.23)*hfGround;
 float hfWall=0.;
 if(hfP.x>712.&&hfP.x<803.&&hfH<1.65){
  float hfWest=smoothstep(728.,736.,hfP.x)*(1.-smoothstep(782.,791.,hfP.x));
  float hfTop=.811+.23*hfUnder-.185*smoothstep(-41.,-37.,hfP.y)+.046*hfM;
  float hfEdge=hfH-hfTop;
  hfWall=hfWest*(1.-smoothstep(-.013,.027,hfEdge));
  vec3 hfBlock=hfFacing(vec2(hfP.x+.391*hfP.y,hfH),hfS-.5);
  float hfCap=smoothstep(-.117,-.101,hfEdge);
  float hfJoint=1.-smoothstep(.0,.011,abs(hfEdge+.109));
  vec3 hfStone=(.118+.169*hfBlock.y)*vec3(1.,.967,.913)*(.593+hfChips.r*1.87);
  hfStone=mix(hfStone,vec3(.27,.258,.24)*(.74+.62*hfS),hfBlock.z*.69);
  hfStone=mix(hfStone,vec3(.274,.231,.18)*(.74+.47*hfM+.167*hfS),hfCap);
  hfStone*=1.-.41*hfJoint;
  hfSoil=mix(hfSoil,hfStone,hfWall);
  hfBump+=hfWall*(.022*hfBlock.x*(1.-hfCap)+.017*hfCap-.01*hfJoint);
 }
 float hfScum=(1.-smoothstep(-.021,.31,abs(hfBand)))*smoothstep(.31,.73,hfDry);
 hfSoil=mix(hfSoil,hfSoil*vec3(.53,.739,.277),hfScum);
 diffuseColor.rgb=hfSoil*(1.-.45*hfWet-.166*shoreWet);
 vec2 hfD=pWorld.xz-vec2(753.,-54.2);
 vec2 hfG=vec2(dot(hfD,vec2(.9375,.348)),dot(hfD,vec2(.348,-.9375)));
 if(abs(hfG.x)<1.3&&hfG.y>-.69&&hfG.y<4.3){
  float apron=(1.-smoothstep(.94,1.023,abs(hfG.x)))*smoothstep(.218,.269,hfG.y)*(1.-smoothstep(3.749,3.862,hfG.y));
  float trench=1.-smoothstep(.022,.161,abs(abs(hfG.x)-.855));
  float stain=hfBankNoise(hfG*vec2(11.,.58)+.11*hfM);
  float mineral=hfBankNoise(hfG*vec2(85.,27.));
  float sheet=1.-smoothstep(.05,.7,abs(hfG.x+.075*hfM)+.143*hfS);
  float pulse=.5+.5*sin(26.*hfG.y+13.*hfClock+.643*hfS);
  float wet=clamp(.28*trench+.42*sheet+.56*hfRainPulse,0.,1.);
  vec3 cement=vec3(.286,.264,.221)*(.638+.227*hfS+.387*mineral)*(.923-.40*wet);
  cement*=1.-.26*trench-.226*stain;
  cement=mix(cement,vec3(.034,.071,.011),.46*trench*stain);
  cement+=hfRainPulse*sheet*(pulse*.037+.054);
  diffuseColor.rgb=mix(diffuseColor.rgb,cement,apron);
  hfWet=mix(hfWet,wet,apron);
  hfBump+=.019*apron;
 }
`
const bump=`
 #include <normal_fragment_maps>
 vec3 hfOffsetX=dFdx(-vViewPosition),hfOffsetY=dFdy(-vViewPosition);
 vec3 hfA=cross(hfOffsetY,normal),hfB=cross(normal,hfOffsetX);
 float hfDet=dot(hfOffsetX,hfA);
 vec3 hfSlope=sign(hfDet)*(dFdx(hfBump)*hfA+dFdy(hfBump)*hfB);
 normal=normalize(normal-hfSlope*mix(.31,.61,hfWall)/max(.000002,abs(hfDet)));
`
function soil(mat,U,release){
 const setup=mat.onBeforeCompile
 mat.onBeforeCompile=function(s,r){
  setup.call(this,s,r)
  if(!s.fragmentShader.includes('vec3 pWorld;'))return
  s.uniforms.hfClock=U.time;s.uniforms.hfRainPulse=release
  s.fragmentShader=detail+s.fragmentShader.replace('#include <color_fragment>',bank)
    .replace('#include <normal_fragment_maps>',bump)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.43,.79*hfWet+.18*shoreWet);')
 }
 mat.customProgramCacheKey=()=> '大沙河 · 泥滩与低砌坎'
 mat.needsUpdate=true
}
const sq=x=>x*x
function seedBank(T,geometry,level){
 let seed=721148
 const rand=()=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 const p=geometry.attributes.position.array,I=geometry.index.array
 const spots=[[],[],[]]
 for(let k=0;k<I.length;k+=3){
  const i=3*I[k],j=3*I[k+1],l=3*I[k+2]
  const x=p[i],z=p[i+2],h=p[i+1]-level
  if(x< -358||x>868)continue
  const a=p[j]-x,b=p[j+2]-z,c=p[j+1]-p[i+1]
  const u=p[l]-x,v=p[l+2]-z,w=p[l+1]-p[i+1]
  const high=h+Math.max(0,c,w),low=h+Math.min(0,c,w)
  const fourth=x>694&&x<844
  const third=x>389&&x<515&&z<57
  if(high<-.18||low>(fourth?3.5:third?4.93:.97))continue
  if(Math.abs(x+266)<37&&z>354)continue
  const area=Math.abs(a*v-b*u)*.5
  const count=Math.floor(rand()+area*(fourth?3.33:1.93))
  for(let s=0;s<count;s++){
   let e=rand(),f=rand()
   if(e+f>1){e=1-e;f=1-f}
   let X=x+a*e+u*f,Z=z+b*e+v*f,Y=h+c*e+w*f
   if(Y<-.134||Y>(fourth?3.26:third?4.72:.745))continue
   if(X>-65&&X<30&&Z>377&&Z<453&&Y>.186)continue
   const shade=Math.max(0,1-Math.abs(X-771)/12)
   const patch=.51+.256*Math.sin(.727*X+.417*Z)+.22*Math.cos(X*.73-Z*.63)+.169*Math.sin(Z*1.62-X*1.13)
   const step=X>734&&X<786&&Y<.95
   if(step&&Y>.123)continue
   if(Y<.36&&rand()<(step?.73:.514)){
    let scale=.032+rand()**2*(step?.153:.131)
    spots[0].push([X,Y+level-.266*scale,Z,scale,scale*(.41+.375*rand()),rand()*Math.PI*2,.55+.47*rand()])
   }else if(Y>-.047&&patch>.31+.42*shade+.163*rand()){
    if(third&&Y>.61&&rand()>.561)continue
    if(X>750&&X<758&&Z< -49)continue
    let grass=rand()>.106||!(fourth||third)||shade>.5||Y<.064
    const f=(.56+.44*patch)*(.314+.743*rand())*(fourth?.976:.891)
    spots[grass?1:2].push([X,Y+level-.027,Z,f,f*(.57+.28*rand()),rand()*Math.PI*2,.68+.385*rand()])
   }
  }
 }
 return spots
}
// Only upload a compact instance stream for the short reach around the camera.
function scatter(T,scene,mesh,spots,camera,climate){
 const batches=[],o=new T.Object3D(),tint=new T.Color()
 for(let [j,name]of ['滩石 · 近','水线野草 · 近','岸边芒穗 · 近'].entries()){
  const original=scene.getObjectByName(name)
  if(!original)continue
  const count=[965,1628,276][j]
  const item=new T.InstancedMesh(original.geometry,original.material,count)
  item.name='大沙河 · 坡脚'+name;item.visible=false;item.frustumCulled=false
  item.instanceMatrix.setUsage(T.DynamicDrawUsage)
  item.receiveShadow=true;mesh.parent.add(item)
  batches.push({item,count,j})
 }
 const old=new T.Vector3(1e8,0,0)
 let quality=-1
 return ()=>{
  const pt=camera.position
  const q=climate?.quality??1
  if(old.distanceToSquared(pt)<3&&quality===q)return
  old.copy(pt);quality=q
  for(let {item,count,j}of batches){
   let c=0
   const r2=sq((q===0?.52:1)*[32,43,48][j])
   const list=spots[j]
   for(let i=0;i<list.length;i++){
    const a=list[i]
    if(sq(a[0]-pt.x)+sq(a[1]-pt.y)+sq(a[2]-pt.z)>r2)continue
    o.position.set(a[0],a[1],a[2]);o.rotation.y=a[5]
    o.scale.set(a[3],a[4],a[3]*(j===0?.748:1))
    o.updateMatrix();item.setMatrixAt(c,o.matrix)
    tint.setHex([0xf7e7d8,0xc0cd8c,0xe2d5ac][j]).multiplyScalar(a[6])
    item.setColorAt(c,tint)
    if(++c>=count)break
   }
   item.visible=c>0;item.count=c
   if(c>0)for(let attr of [item.instanceMatrix,item.instanceColor]){
    attr.clearUpdateRanges();attr.addUpdateRange(0,c*attr.itemSize);attr.needsUpdate=true
   }
  }
 }
}
export function floodbank(T,scene,camera,climate,U,D,release){
 const mesh=scene.getObjectByName('大沙河 · 可步行草坡')
 if(!mesh||!camera)return ()=>{}
 soil(mesh.material,U,release)
 const chute=outfall(T,D,mesh,camera)
 const spots=seedBank(T,mesh.geometry,18.5)
 const update=scatter(T,scene,mesh,spots,camera,climate)
 return ()=>{chute();update()}
}
