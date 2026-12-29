import {pondHabit,pondAccents} from './pondDetails.js';
import {eastReturns} from './floraEast.js';
import {specimen} from './floraStand.js';
import {coconut,cocoAxis} from './floraCoconut.js';
import {hedge} from "./floraHedge.js";
import {royalPalm} from './floraPalms.js';
import {connectHills} from './floraHills.js';
import {coverageClock} from './floraCoverage.js';
import {treeMaterial,treeView,clearBand,visibilityBand} from './floraWind.js';
import {grown} from './floraGrove.js';
import {nursery} from './floraNursery.js';
import {photoPlanting} from './floraStations.js';
import {sward} from './sward.js';
import {T,D,H,V,PI,TAU,clamp,smooth,col,lerp,rng,signal as U,standard,point,addBox,landmarkGroup,inside} from './base.js';
import {nearSprays} from './twigDetail.js';
import {leaflet,woodland,sprig,canopyMaterial,leavesGeo,form,botanical} from './foliage.js';
import {bakeGrove,groveViews} from './deepGrove.js';
import {groveRing} from './skyline.js';
import {Batch,Soup} from './geom.js';
const vc=v=>[v.x,v.y,v.z],Y=V(0,1,0);
function fork(a,b,ty,tx=0,tz=0){return a.clone().lerp(b,ty).add(V(tx,0,tz))}
function taper(s,v1,v2,r1,r2,n,c,uv=0){
 let d=v2.clone().sub(v1),l=d.length();if(l<.0001)return;
 d.multiplyScalar(1/l);let p=V().crossVectors(d,Math.abs(d.y)>.9?V(1,0,0):Y).normalize(),q=V().crossVectors(d,p);
 let n1,n2,h1,h2;
 for(let i=0;i<=n;i++){
  let a=TAU*i/n,k=p.clone().multiplyScalar(Math.cos(a)).addScaledVector(q,Math.sin(a));
  let g=v1.clone().addScaledVector(k,r1),f=v2.clone().addScaledVector(k,r2);
  if(i){
   s.quad(vc(n1),vc(g),vc(f),vc(n2),c,.96/n,l*.76,(i-1)*.96/n,uv);
   let j=s.n.length-12;
   for(let u of [h1,k,k,h1]){s.n[j++]=u.x;s.n[j++]=u.y;s.n[j++]=u.z}
  }
  n1=g;n2=f;h1=k
 }
}
export function crownCard(s,base,tip,width,twist,color,core){
 let d=tip.clone().sub(base).normalize();
 let q=V().crossVectors(d,Math.abs(d.y)>.94?V(1,0,0):Y).normalize().applyAxisAngle(d,twist).multiplyScalar(.5*width);
 let A=base.clone().sub(q),B=base.clone().add(q),C=tip.clone().add(q),E=tip.clone().sub(q);
 s.quad(vc(A),vc(B),vc(C),vc(E),color);
 let k=s.n.length-12;
 for(let a of [A,B,C,E]){
  let normal=a.clone().sub(core);normal.y=normal.y*.55+.85;normal.normalize();
  s.n[k++]=normal.x;s.n[k++]=normal.y;s.n[k++]=normal.z;
 }
}
function broadleaf(t,modern=false,ridge=false){
 const species=t,twigR=rng(643321+245*t);if(modern&&t>5)t=[0,0,1,3][t-6];
 let shrub=t===5;
 let r=rng(8113+t*79+(ridge?61847:0)),bark=new Soup(),leaf=new Soup(),amount=shrub?13:[11,12,10,13][t];
 let trunkColor=col(shrub?0x685e4a:0x837561),crownColor=col([0xb2cd8f,0xb9c390,0x99b290,0xabbc82,0xb6d687,0xbbcf88][t]);
 if(modern)crownColor.setRGB(1.074,1.013,.943);
 let h=shrub?1.34:[3.45,2.87,2.52,2.9][t];
 let a=V(0,-.25,0),b=V(.09,h*.32,-.043),c=V(-.058,h*.71,.024),d=V(.085,h,.016);
 let w=shrub?.15:[.166,.21,.28,.204][t];
 taper(bark,a,b,w*1.45,w*1.08,9,trunkColor);taper(bark,b,c,w*1.08,w,9,trunkColor);taper(bark,c,d,w,w*.91,9,trunkColor);
 for(let j=0;j<6&&!shrub;j++){
  let ph=j*TAU/6+r()*.52;
  taper(bark,V(.026,.58,0),V(Math.cos(ph)*w*3,-.113,Math.sin(ph)*w*3),w*.68,w*.23,5,trunkColor)
 }
 if(modern&&species===1){
   for(let j=0;j<9;j++){
     let ang=j*2.4,root=V(Math.sin(ang)*.62,-.07,Math.cos(ang)*.62);
     taper(bark,root,fork(a,b,.61,.061*Math.sin(ang),.06*Math.cos(ang)),.071,.17,6,trunkColor)
   }
 }
 let f0=shrub?V(0,4,0):V(0,6.0,0);
 for(let j=0;j<amount;j++){
  let u=j/(amount-1),theta=j*2.399963+r()*.63;
  let br=shrub?4.57:[3.29,3.55,4.24,3.18][t];
  let R=(.83+.29*r())*br*(1-.66*u**2.82);
  let endHeight=(shrub?3.2:4.38)+(shrub?5.75:4.82)*u**.9+(r()-.48)*1.08;
  if(modern){
   if(species===3)endHeight=lerp(5.93,9.28,u**.61)+(endHeight-6.)*.18;
   if(species===6||species===7)endHeight+=.364*u;
   if(species===8)R*=.839;
   if(species===0)endHeight-=.338*(1.-u);
   if(ridge){
     // Longer branches toward the open slope and a less level upper tier.
     const space=.79+.236*Math.cos(theta+.76*t)+.098*Math.sin(theta*3.4+t);
     R*=space;
     endHeight+=.62*(space-.75)+(u-.32)*.97+.46*Math.sin(1.26*theta+u);
   }
  }
  let root=j<2?c:d;
  let p=V(Math.cos(theta)*R*.53,lerp(root.y,endHeight,.46)+r()*.5,Math.sin(theta)*R*.53);
  let q=V(R*Math.cos(theta),endHeight,R*Math.sin(theta));
  let C=trunkColor.clone().multiplyScalar(.78+.44*r());
  taper(bark,root,p,w*(.46+.13*r()),w*.36,6,C);
  taper(bark,p,q,w*.37,.025,5,C);
  if(modern&&species===1&&j%3===0){
   let uv=fork(p,q,.39);
   for(let m=0;m<4;m++){
    let a=uv.clone().add(V(.1*twigR(),0,.17*twigR()));
    taper(bark,a,a.clone().add(V(-.06,-.4-twigR()*1.64,0)),.011,.0014,4,C)
   }
  }
  let leafSize=[1.78,1.65,1.8,1.96,1,2.62][t];
  if(ridge)leafSize*=.922;
  if(modern)leafSize*=[.979,1.047,1.012,1.012,1,1,.992,.942,.942,.876][species];
  for(let k=0;k<5;k++){
   let f=(k+.21)/5;
   let at=k<2?fork(root,p,f*1.4+.2):fork(p,q,(f-.35)*1.41);
   let ang=theta+(k%2===0?1:-1)*(.51+r()*1.33),extra=.82+r()*.42;
   let target=at.clone().add(V(Math.cos(ang)*extra,(shrub?.45:.65)+r()*.7,Math.sin(ang)*extra));
   if(k===4)target=q.clone().add(V(.15,.41,.06));
   taper(bark,at,target,.035,.008,4,C);
   for(let h=0;h<(shrub?6:8);h++){
    let az=ang+h*2.399963+.3*r(),s=r()*1.3+.56;
    let base=fork(at,target,.35+.82*r());
    let v=V(Math.cos(az)*s,(r()-.32)*1.7+(.19+.54*u),Math.sin(az)*s).normalize();
    if(h===0)v.y=Math.max(v.y,.45);
    let len=leafSize*(.61+.63*r());
    let tip=base.clone().addScaledVector(v,len);
    let color=crownColor.clone().multiplyScalar((shrub?.61:.52)+.55*smooth(3,9,tip.y)+r()*.33);
    if(modern){
     const weight=.57+.42*smooth(3,10,tip.y);
     color.multiplyScalar(.84*weight+.12);
     sprig(leaf,base,tip,len*(.688+.336*r()),(r()-.5)*PI,color,f0,species,twigR)
    }else{
     if(t===3&&r()<.069)color.setRGB(1.39,.49,.32);
     crownCard(leaf,base,tip,len*(.89+.29*r()),(r()-.5)*PI,color,f0);
    }
   }
  }
 }
 return {bark:bark.toGeo(),leaves:leavesGeo(leaf),key:['ash','oak','aspen','ash','ash','oak'][t]}
}
function palm(){
 let r=rng(9916),s=new Soup(),f=new Soup(),p=V(0,-.12,0);
 for(let i=1;i<=13;i++){
  let q=V(.27*Math.sin(i*.21),.612*i,i*.021);
  let b=i<3?.206:.148;
  taper(s,p,q,b+.031,b,9,col(i>11?0x839060:0xaaa288),i*.314);
  taper(s,q.clone().add(V(0,-.048,0)),q,b+.03,b+.028,9,col(0x786c56));p=q
 }
 const top=p.clone();
 for(let j=0;j<19;j++){
  let angle=j*2.399+.51*r(),u=j/19,R=2.8+.85*r()-u*.4;
  let lateral=V(Math.cos(angle),0,Math.sin(angle)),side=V(-lateral.z,0,lateral.x);
  let tint=col(0x597839).multiplyScalar(.67+r()*.39+.5*u),bend=1.2+r()*.6;
  function C(t){return top.clone().addScaledVector(lateral,R*t).add(V(0,u*.31+.07+Math.sin(PI*t*.9)*bend+t*(-2.36+3.7*u),0))}
  let last=top;
  const count=22;
  for(let l=1;l<=count;l++){
   let t=l/count,a=C(t),v=C(t-1/count);
   if(l%4===0||l===count){taper(s,last,a,.046*(1.11-t),.017*(1.2-t),4,col(0xa59b56));last=a}
   for(let sign of [-1,1]){
    let w=(.13+.65*Math.sin(t**.75*PI))*(.86+r()*.23);
    let b=v.clone().addScaledVector(lateral,.28+.2*r()).addScaledVector(side,w*sign).add(V(0,-w*(.58+r()*.31),0));
    let c=b.clone().addScaledVector(lateral,.055+.045*r());
    let mid=fork(v,b,.52,0,0);mid.y+=.102;
    let mid2=fork(a,c,.52);mid2.y+=.123;
    let c1=tint.clone().multiplyScalar(.68+.44*r());
    f.quad(vc(v),vc(a),vc(mid2),vc(mid),c1);f.quad(vc(mid),vc(mid2),vc(c),vc(b),c1)
   }
  }
 }
 return {bark:s.toGeo(),leaves:f.toGeo(),key:null}
}
export function leaves(tex){
 const m=new T.MeshLambertMaterial({name:'树冠 / '+tex,map:tex?D.tex[tex]:null,color:0xffffff,side:T.DoubleSide,alphaTest:tex?.34:0,vertexColors:true,forceSinglePass:true});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{windTime:U.time,windSpeed:U.wind,treeWind:U.windDir,drift:U.windFlow});
  s.vertexShader='uniform float windTime,windSpeed;uniform vec2 treeWind,drift;\n'+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  #ifdef USE_INSTANCING
   vec3 wpos=instanceMatrix[3].xyz;
   vec3 windLocal=vec3(treeWind.x,0.,treeWind.y)*mat3(instanceMatrix);
   vec2 force=windLocal.xz/max(.001,length(windLocal.xz));
   vec2 side=vec2(-force.y,force.x);
   vec2 gust=wpos.xz-drift*.79;
   float phase=dot(gust,vec2(.113,.063))+windTime*1.053;
   float whipping=sin(3.741*phase+position.x*.821+position.z*.615)+.28*sin(phase*11.3+position.y*4.);
   float wt=windSpeed*smoothstep(.7,10.4,position.y);
   transformed.xz+=(force*(.032*windSpeed+.052*sin(phase)+.025*sin(phase*.427)+.014*whipping)+side*.043*cos(phase*.81))*wt;
   transformed.y+=(whipping*.014-.009*windSpeed)*wt;
  #endif`);
  if(tex)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n if(!gl_FrontFacing) normal=-normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.11;\n#include <opaque_fragment>');
 };
 m.customProgramCacheKey=()=>tex?'canopy':'palm';return m
}
function models(modern,states,ridge=false){
 let barkmat=new T.MeshLambertMaterial({name:'树皮',map:D.tex.bark,vertexColors:true,side:T.DoubleSide});
 const parts=[];
 const wood=modern?treeMaterial():barkmat,twig=modern?treeMaterial({hedge:true}):barkmat;
 const palmBark=modern?treeMaterial({royal:true}):barkmat;
 const shade=modern?treeMaterial({depth:true}):null,lowShade=modern?treeMaterial({hedge:true,depth:true}):null;
 for(let k=0;k<(modern?botanical.length:6);k++){
  let a=k===14?coconut(ridge,taper):k===4?(modern?royalPalm(ridge,taper):palm()):modern&&k===5?hedge(ridge,taper):k>=10?nursery(k,ridge,taper):modern&&k!==5?grown(k,ridge,taper):broadleaf(k,modern,ridge&&k!==5);
  const shoots=modern&&k!==4&&k!==12&&k!==14?{geo:a.leaves,mat:canopyMaterial(k,states[k]),depth:canopyMaterial(k,states[k],true)}:modern?
    {geo:a.leaves,mat:treeMaterial({frond:true}),depth:treeMaterial({frond:true,depth:true})}:
    {geo:a.leaves,mat:leaves(a.key)};
  parts.push([{geo:a.bark,mat:k===5?twig:k===4||k===12?palmBark:wood,depth:k===5?lowShade:shade},shoots]);
 }
 return parts
}
const TILE=352,COLS=6,ROWS=4,DEPTH=13.5;
function atlasBake(r,models){
 // Bake actual local geometry into oriented far views. Only the distant canopy
 // uses cards; the trunks, branches and fronds close to the player are meshes.
 let s=new T.Scene(),cam=new T.OrthographicCamera(-DEPTH/2,DEPTH/2,DEPTH/2,-DEPTH/2,.2,70);
 let rt=new T.WebGLRenderTarget(TILE*COLS,TILE*ROWS,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});
 let sun=new T.DirectionalLight(0xffedbf,2.83);sun.position.set(5.5,9.1,3.9);
 let hem=new T.HemisphereLight(0xdbefff,0xb3a682,1.8);s.add(hem,sun);
 let prev=r.getRenderTarget(),auto=r.autoClear,color=r.getClearColor(col(0)),alpha=r.getClearAlpha(),previous=r.shadowMap.autoUpdate;
 r.shadowMap.autoUpdate=false;r.setClearColor(0,0);r.autoClear=false;rt.texture.generateMipmaps=false;
 r.setRenderTarget(rt);r.clear(true,true,true);
 for(let i=0;i<COLS;i++){
  let a=models[i].map(u=>new T.Mesh(u.geo,u.mat));s.add(...a);
  for(let j=0;j<ROWS;j++){
   const yaw=[-.52,1.34,.42,2.11][j],el=[0,.17,.63,1.24][j];
   cam.position.set(Math.sin(yaw)*Math.cos(el)*21,5+Math.sin(el)*21,Math.cos(yaw)*Math.cos(el)*21);
   cam.lookAt(0,5,0);cam.updateMatrixWorld();
   rt.viewport.set(TILE*i,TILE*j,TILE,TILE);r.setRenderTarget(rt);
   if(i===COLS-1&&j===ROWS-1)rt.texture.generateMipmaps=true;
   r.render(s,cam)
  }
  s.remove(...a)
 }
 r.shadowMap.autoUpdate=previous;r.setRenderTarget(prev);r.setClearColor(color,alpha);r.autoClear=auto;
 rt.texture.name='林冠远景';return rt
}
function distant(trees,atlas,parent,cutoff){
 let n=trees.length,geom=new T.InstancedBufferGeometry(),plane=new T.PlaneGeometry(1,1);
 geom.setAttribute('position',plane.attributes.position);geom.setAttribute('uv',plane.attributes.uv);geom.setIndex(plane.index);
 let base=new Float32Array(n*4),data=new Float32Array(n*4);
 for(let i=0;i<n;i++){
  const {x,z,y,t,s,value,variation,scaleX}=trees[i];
  base.set([x,y,z,s],4*i);data.set([t,value,variation,scaleX],4*i)
 }
 geom.setAttribute('aTree',new T.InstancedBufferAttribute(base,4));geom.setAttribute('aTint',new T.InstancedBufferAttribute(data,4));geom.instanceCount=n;
 let mat=new T.ShaderMaterial({uniforms:{canopy:{value:atlas.texture},ct:{value:0},sun:U.sun,night:U.night,twilight:U.sky,cloudy:U.cloud,haze:U.haze,fd:{value:.0011},cutoff},
 vertexShader:`
  attribute vec4 aTree,aTint;
  varying vec2 vUv;varying float fade,dist,tint;
  uniform float cutoff,ct;
  void main(){
   vec3 center=aTree.xyz+vec3(0.,5.*aTree.w,0.);
   vec3 toEye=cameraPosition-center;
   float d=length(toEye);
   vec3 side=normalize(vec3(toEye.z,0.,-toEye.x)+vec3(1.e-5));
   vec3 top=normalize(cross(toEye,side));
   vec3 p=center+(side*position.x*aTint.w+top*position.y)*13.5*aTree.w;
   float angle=toEye.y/max(d,.01);
   float row=angle>.84?3.:(angle>.355?2.:floor(aTint.z*2.));
   vec2 q=vec2(aTint.z<.48?1.-uv.x:uv.x,uv.y);
   vUv=(q*.992+.004+vec2(aTint.x,row))/vec2(6.,4.);
   tint=aTint.y;
   dist=-(viewMatrix*vec4(center,1.)).z;
   float r=aTint.x>4.5?min(cutoff*.59,68.):cutoff;
   if(d<r||d>2980.){gl_Position=vec4(5.,5.,5.,1.);return;}
   fade=1.-smoothstep(2010.,2980.,d);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
 fragmentShader:`
  varying vec2 vUv;varying float fade,dist,tint;
  uniform float night,twilight,fd,cloudy;
  uniform vec3 haze;uniform sampler2D canopy;
  void main(){
   vec4 tex=texture2D(canopy,vUv);
   if(tex.a*fade<.275)discard;
   float f=1.-exp(-fd*fd*dist*dist);
   vec3 c=tex.rgb/max(.54,tex.a)*tint*.75;
   c*=mix(vec3(1.),vec3(1.03,.74,.58),twilight)*(1.-.32*cloudy);
   c=mix(c,c*vec3(.119,.143,.258),night);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(haze,1.)).rgb,f);
  }`});
 let o=new T.Mesh(geom,mat);o.name='远处的山林与行道树';o.frustumCulled=false;parent.add(o);return o
}
function localTreeModels(parts,group,trees,cutoff,climate,states){
 const split=parts.length===2*botanical.length;
 let caches=parts.map((arr,index)=>arr.map(({geo,mat,depth})=>{
  const i=index%botanical.length;
  let o=new T.InstancedMesh(geo,mat,i===5?1640:i>=10?224:1270);
  if(depth)o.customDepthMaterial=depth;
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.castShadow=true;o.receiveShadow=true;
  o.name=(i===4||i===12||i===14?'棕榈':i===5?'灌木':'阔叶')+' · '+mat.name;
  o.frustumCulled=false;group.add(o);return o
 }));
 let M=new T.Matrix4(),S=V(),A=new T.Quaternion(),P=V(),C=col(0xffffff),last=V(-1000,-10000,-1000);
 let batches=new Map(),unit=70;
 for(let k of trees){
  k.groupId=k.t+((split&&k.variation>=.21&&k.variation<=.74)?botanical.length:0);
  let id=(Math.floor(k.x/unit)+60)*100+Math.floor(k.z/unit)+60;
  if(!batches.has(id))batches.set(id,[]);batches.get(id).push(k)
 }
 const controls=caches.map((item,t)=>[item[1],leaflet[t%botanical.length],states[t%botanical.length]]);
 controls.push(...(D.featureCanopies||[]));
 const detail=split||parts.length===botanical.length?nearSprays(group,controls):null;
 // Pack trees in view at the head of each instance stream. The shadow,
 // mirror and overhead passes still see the entire stand, behind us too.
 const frustum=new T.Frustum(),frame=new T.Matrix4(),rot=new T.Quaternion();
 const band=new T.Sphere(V(),1),front=[],rest=[],limits=new Float32Array(parts.length);
 const stats=D.canopyView={all:0,visible:0,enabled:true,dropped:0,limit:0};
 const ray=V(0,0,-1);let zoom=1;
 let owner,field=-1,aspect=-1,previous=-1;
 for(let [id,pieces] of parts.entries()){
   let r2=0;
   for(let {geo}of pieces){
     let a=geo.attributes.position;
     for(let k=0;k<a.count;k++)r2=Math.max(r2,a.getX(k)**2+(a.getY(k)-5)**2+a.getZ(k)**2)
   }
   limits[id]=Math.sqrt(r2)+1.15;
   for(let o of caches[id]){
    o.onBeforeRender=(r,scene,c)=>{
     if(c!==owner||!stats.enabled)return;
     o.userData.full=o.count;o.count=o.userData.front
    };
    o.onAfterRender=(r,scene,c)=>{
     if(c===owner&&stats.enabled)o.count=o.userData.full
    }
   }
 }
 function add(k){
   P.set(k.x,k.y,k.z);A.setFromAxisAngle(Y,k.variation*TAU);
   if(k.lean)A.premultiply(k.lean);
   // Elliptical spread, with independent yaw from the direction of light.
   const spread=(k.t===4||k.t===12||k.t===14?.021:k.t===5?.061:.098)*Math.sin(k.variation*58.731+4.61);
   S.set(k.s*k.scaleX*(1+spread),k.s,k.s*k.scaleX*(1-spread));M.compose(P,A,S);
   C.setRGB(k.value*(.91+.21*k.variation),k.value,k.value*(.83+.25*k.variation));
   for(let o of caches[k.groupId]){
    if(o.count>=o.instanceMatrix.count){stats.dropped++;continue}
    let c=o.count++;o.setMatrixAt(c,M);
    if(k.copper&&o===caches[k.groupId][1]){
       C.r*=2.073;C.g*=.799;C.b*=.526
    }
    o.setColorAt(c,C)
   }
 }
 return function(dt,elapsed,cam){
  const quality=climate.quality,p=cam.position;
  coverageClock();
  const core=[47,84,125,158][quality];
  treeView.value.set(p.x,p.y,p.z,core);
  if(last.distanceToSquared(p)<.18&&previous===quality&&owner===cam&&Math.abs(rot.dot(cam.quaternion))>.99976&&field===cam.fov&&aspect===cam.aspect&&zoom===cam.zoom){detail?.(cam,climate,false);return}
  const r=split?clearBand(ray,core,quality,cam):core;
  stats.limit=r;stats.dropped=0;zoom=cam.zoom;
  cutoff.value=core;last.copy(p);previous=quality;
  owner=cam;field=cam.fov;aspect=cam.aspect;rot.copy(cam.quaternion);
  front.length=rest.length=0;
  frustum.setFromProjectionMatrix(frame.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  for(let a of caches)for(let o of a)o.count=0;
  let v0=Math.floor((p.x-r)/unit),v1=Math.floor((p.x+r)/unit);
  let j0=Math.floor((p.z-r)/unit),j1=Math.floor((p.z+r)/unit);
  for(let i=v0;i<=v1;i++)for(let j=j0;j<=j1;j++){
   let b=batches.get((i+60)*100+j+60);if(!b)continue;
   for(let k of b){
    let y=k.y+k.s*5,d=(k.x-p.x)**2+(k.z-p.z)**2+(y-p.y)**2;
    if(d>(r+.61)**2)continue;
    const distance=Math.sqrt(d);
    const limit=r>core?visibilityBand(p,ray,k.x,y,k.z,distance,k.t===5):k.t===5?Math.min(.59*r,68):r;
    if(distance>limit+.61)continue;
    band.center.set(k.x,y,k.z);
    band.radius=limits[k.groupId]*k.s*Math.max(1,1.097*k.scaleX)+.77+.054*distance;
    (frustum.intersectsSphere(band)?front:rest).push(k)
   }
  }
  stats.all=rest.length+front.length;stats.visible=front.length;
  for(let k of front)add(k);
  for(let a of caches)for(let o of a)o.userData.front=o.count;
  for(let k of rest)add(k);
  detail?.(cam,climate,true);
  for(let b of caches)for(let m of b){
   m.visible=!!m.count;
   if(m.count)for(let a of [m.instanceMatrix,m.instanceColor]){
    a.clearUpdateRanges();a.addUpdateRange(0,m.count*a.itemSize);a.needsUpdate=true
   }
  }
 }
}
export function buildTrees(group,renderer,climate){
 const modern=!!(D.tex.foliage&&D.tex.foliageField)&&!(__DEV__&&location.search.includes('oldTree'));
 const states=Array.from({length:botanical.length},()=>({value:new T.Vector3()}));
 const first=models(modern,states),second=modern?models(true,states,true):[];
 // Near and distant trees share their original specimen, including its
 // branches, aerial roots, silhouette and seasonal sprays.
 const atlas=modern?bakeGrove(renderer,first,second):atlasBake(renderer,first);
 const parts=first.concat(second),trees=[],r=rng(171);
 let own=new T.Group();own.name='校园植被';group.add(own);
 const planting=modern?photoPlanting(own):null;
 function push(x,z,t,h,width=1,y=H(x,z)-.055,solid=true){
  const change=planting&&t!==5?planting.revise(x,z,t,h,width,y):null;
  if(change){
    // Keep the deterministic RNG stream of every following, unrelated tree.
    if(change[3]<0){r();r();r();return}
    t=change[3];h=change[4];width=change[5];
    if(change[6]!==undefined){x=change[6];z=change[7];y=(change[8]??(change[2]===405?22.205:H(x,z)))-.055}
  }
  if(modern&&t===5&&x< -270&&z>190&&z<210){
    const clip=eastReturns(x,z,y,h,width);
    if(clip)[h,width,y]=clip
  }
  if(!isFinite(y))return;
  // Preserve independent specimen forms when another building contributes
  // a new planting ahead of this one in the global creation order.
  const pinned=modern&&t!==5&&specimen(x,z);
  if(pinned){r();r();r()}
  const draw=pinned||r;
  let k={x,z,t,y,s:h*.1,scaleX:(.87+draw()*.28)*width,value:.88+draw()*.34,variation:draw()};
  if(modern)form(t,k);
  if(t===0&&Math.abs(x-373.132)<.009&&Math.abs(z+159.544)<.009)k.copper=true;
  // In the 105 west-gate photograph the nearest tree inclines toward the
  // bridge. The lean starts at its contact point and carries all attached
  // branches, twig details and the moving shadow.
  if(modern&&t===10&&x> -211&&x< -206&&z>204&&z<207){
    let slope=x< -209?.145:x< -207?.061:.123;
    k.lean=new T.Quaternion().setFromUnitVectors(Y,V(-.739*slope,1,.674*slope).normalize())
  }
  if(modern&&t===10&&Math.hypot(x+137.67,z+14.82)<.039)
    k.lean=new T.Quaternion().setFromUnitVectors(Y,V(-.023,1,-.097).normalize());
  if(modern)pondHabit(k);
  trees.push(k);
  if(solid&&t!==5&&x>-610&&x<948&&z<575&&z>-1390){
    const radius=t>=10?(t===12?.337:t===13?.162:.145)*k.scaleX:t===4?.16:.19;
    if(t===14){
       // Follow the slant of the strand, including the flared root.
       const a=k.variation*TAU,c=Math.cos(a),s=Math.sin(a);
       for(let i=0;i<5;i++){
          const u=(i+.5)*.738,center=cocoAxis(u,k.variation>=.21&&k.variation<=.74);
          const sc=k.s*k.scaleX,r0=.144+.127*Math.exp(-1.843*u)+.046*Math.cos(.855*u);
          const X=x+(c*center.x+s*center.z)*sc,Z=z+(c*center.z-s*center.x)*sc;
          D.colliders.push({center:[X,y+u*k.s,Z],cylinder:[.75*k.s,r0*sc],group:'tree'})
       }
    }else if(k.lean){
       const axis=Y.clone().applyQuaternion(k.lean);
       for(let i=0;i<5;i++){
          const f=(i+.5)*h*.07;
          D.colliders.push({center:[x+axis.x*f,y+axis.y*f,z+axis.z*f],cylinder:[h*.072,radius*h*.1],group:'tree'})
       }
    }else D.colliders.push({center:[x,y+h*.175,z],cylinder:[h*.35,radius*h*.1],group:'tree'})
  }
 }
 for(let [x,z,t,h] of D.g.trees){
  // Public panorama 738 and the below-grade entrance. The curb and
  // sloping planter carry their own trees, independent of the auto row.
  if(modern&&x< -308&&x> -320&&z< -515&&z> -526&&(
    Math.hypot(x+317.13,z+523.90)<.05||Math.hypot(x+318.64,z+516.23)<.05||
    Math.hypot(x+309.05,z+524.96)<.05)){r();r();r();continue}
  // Photographed paths, 2022/04 panoramas 566–567 and 543. Keep the curb clear.
  if(Math.hypot(x+111.93,z+201.57)<.16){push(-116.91,-200.62,1,4.734,.77);continue}
  if(Math.hypot(x+125.07,z+201.86)<.16){push(x,z,4,9.92,1.12);continue}
  if(Math.hypot(x-106.99,z+336.46)<.16){push(x,z,2,4.2,.97);continue}
  // Main gate field of view. Retain the two planting beds, trimmed below the emblem.
  if(Math.hypot(x+43.17,z-521.34)<.74||Math.hypot(x+49.58,z-526.48)<.74){push(x,z,5,.941,1.37,undefined,false);continue}
  if(x> -174&&x< -154.8&&z>155&&z<177.1||Math.hypot(x+183.44,z-152.43)<1.25||Math.hypot(x+172.2,z-162.19)<.2||Math.hypot(x+166.94,z-155.97)<.2||Math.hypot(x+162.77,z-173.38)<.2||Math.hypot(x+171.41,z-175.64)<.2)continue;
  push(x,z,modern?woodland(x,z,t,h):t,h)
 }
 for(let [x,z,h] of D.g.shrubs)if(!(x> -173.9&&x< -154.8&&z>160&&z<177.1)){
   const bike=modern&&Math.hypot(x+173.4,z-177.82)<.09;
   push(bike?-172.11:x,bike?185.19:z,5,h,1.69)
 }
 // The royal palms directly behind the university name stone.
 for(let [x,z,h] of [[-90.85,419.38,13.33],[-88.47,417.27,13.82],[-86.22,416.31,14.09],[-84.12,415.8,13.98],[-82.93,414.85,12.8]])push(x,z,4,h,.852);
 for(let [x,z,h] of [[-72.5,416.45,11.777],[-103,418.4,4.21],[-69,414.21,4.518],[-74,413.1,4.61],[-65,415.1,3.871],[-88.1,408.5,2.591],[-94.87,413,2.554]])push(x,z,1,h,.759);
 for(let k=0;k<16;k++){
  let [x,z]=point(-82.1,421.4,.425,(r()-.5)*23.7,-2.5-r()*3);
  push(x,z,5,1.45+r(),1.4);
 }
 // Pairs of canopy trees alongside the entry approach. Keep the main lettering clear.
 for(let w of [-1,1]){
  for(let i=0;i<16;i++){
   let x=-49+(i+1)*9*w,z=496-(i+1)*4.4*w; if(D.surface(x,z,1)==='grass')push(x,z,Math.floor(3*r()),7+r()*3);
  }
 }
 if(D.extraTrees)for(let a of D.extraTrees)push(...a);
 planting?.install(push,trees);
 if(D.gateShrubs)for(let a of D.gateShrubs)push(...a);
 if(D.zhiShrubs)for(let a of D.zhiShrubs)push(...a);
 if(modern)pondAccents(own,trees);
 let cutoff={value:85};
 const canopy=modern?connectHills(trees,groveRing()):trees.concat(groveRing());D.forestBand=canopy;
 if(modern){D.botanical=botanical;D.forestReport=trees.reduce((memo,o)=>{let k=botanical[o.t];memo[k]=(memo[k]||0)+1;return memo},{})}
 let far=modern?groveViews(canopy,atlas,own,cutoff,climate,states):distant(canopy,atlas,own,cutoff),move=localTreeModels(parts,own,modern?canopy:trees,cutoff,climate,states);
 D.updates.push((dt,t,camera)=>{far.material.uniforms.fd.value=climate.scene.fog.density;move(dt,t,camera)});
 D.trees=trees;D.treeParts=parts;D.atlas=atlas;sward(own,climate);return own
}

