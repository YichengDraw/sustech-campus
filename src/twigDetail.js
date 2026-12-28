import {lamina,twigFlexion,leafLens} from './floraLamina.js';
import {dewLens,dewSites} from './floraDew.js';
import {bladeUV,botanicalDetail} from './floraBlade.js';
import {thinSheet} from './floraLight.js';
import {setCoverage} from './floraCoverage.js';
import {windCode} from './floraWind.js';
import {V,D,T,signal as U,smooth,clamp} from './base.js';
// The same specimen has a texture-space relief model and a close geometry
// model. Share all six guide vertices so the stem and its leaves stay put.
export const twigDistance={value:new T.Vector4(0,0,0,-1)};
export const twigLook={value:new T.Vector3(0,0,-1)};
export const twigFrame={value:new T.Vector2(.71,.85)};
const distanceMask=`
uniform vec4 twigDistance;
uniform vec3 twigLook;
uniform vec2 twigFrame;
varying float detailed;
float blendLeaf(vec3 center){
 vec3 ray=center-twigDistance.xyz;
 float d=length(ray),dir=dot(twigLook,ray)/max(.01,d);
 float centre=smoothstep(twigFrame.x,twigFrame.y,dir);
 float radius=d+1.86*max(0.,d-.93)*(1.-centre);
 float feather=clamp(.142*twigDistance.w,.47,1.246);
 return 1.-smoothstep(twigDistance.w-feather,twigDistance.w,radius);
}
`;
export const detailedHeader=distanceMask+'\nattribute vec3 clusterCenter;\n';
export const detailedVertex=`
 detailed=blendLeaf((instanceMatrix*vec4(clusterCenter,1.)).xyz);
 if(detailed>.99999){gl_Position=vec4(5.,5.,5.,1.);return;}
`;
export const shellTest=`
 if(detailed>.0001&&forestCoverage()<detailed)discard;
`;
const vertex=windCode+twigFlexion+distanceMask+`
attribute vec4 flex;
#ifdef LAMINA
  attribute vec3 closeShape;
  attribute vec2 closeWeight;
  varying vec3 leafMark;
#endif
attribute vec3 cluster;
attribute vec4 treeRoot;
`;
const shape=`
 #include <begin_vertex>
 detailed=blendLeaf(cluster);
 float refinement=0.;
 #ifdef LAMINA
   refinement=closeWeight.x;
   transformed+=refinement*closeShape;
   leafMark=vec3(refinement,closeWeight.y,fract(flex.z*.631));
 #endif
 float h=transformed.y;
 transformed=twigSpring(transformed,flex,refinement);
 vec3 p0=(instanceMatrix*vec4(transformed,1.)).xyz;
 transformed+=crownMotion(treeRoot,p0,1.,h,flex.z);
`;
function setup(material,depth=false,macro=false){
 material.defines={...material.defines,EXACT_SPROUT:1,...(macro?{LAMINA:1}:{})};
 const uniforms={twigDistance,twigLook,twigFrame,beat:U.time,speed:U.wind,airflow:U.windFlow,airDir:U.windDir};
 material.customProgramCacheKey=()=>(depth?'twigDepth04':'twigSurface04')+(macro?'HD':'');
 material.onBeforeCompile=g=>{
  setCoverage(g);
  Object.assign(g.uniforms,uniforms);
  g.vertexShader=vertex+g.vertexShader.replace('#include <begin_vertex>',shape);
  g.fragmentShader='varying float detailed;\n'+g.fragmentShader.replace('void main() {',`void main(){
    if(detailed<.9999&&forestCoverage()>=detailed)discard;
  `);
  if(depth)return;
  botanicalDetail(g);thinSheet(g);if(macro)leafLens(g);
 };
 return material
}
// The relief atlas has a transparent gutter below the base. The solid
// version must actually meet its branch. Move just the first ring of
// each stem onto its attachment point, preserving the splay of flowers.
// The 0, 144 and 216 degree vertices recover the centre of this ring.
function bindShoot(g){
 const p=g.attributes.position.array,tag=g.attributes.leafPanel.array,tone=g.attributes.color.array;
 for(let j=0;j<tag.length;j+=4){
   if(tag[j]||tag[j+1]||tag[j+2])continue;
   const i=(j>>2)*3;
   if(p[i+1]>.052)continue;
   const centre=a=>.447213595*p[i+a]+.2763932025*(p[i+a+3]+p[i+a+6]);
   const x=centre(0),y=centre(1),z=centre(2);
   if(x*x+z*z>2.5e-9||y>.041)continue;
   // At their thinnest, the older branches have a local radius of
   // 5.8 mm. The stock stem is usually 8–13 mm wide in radius. Blend
   // its base into the wood, with a little occlusion below the collar.
   for(let a=i;a<i+12;a+=3){
     p[a]=(p[a]-x)*.637;p[a+1]=(p[a+1]-y)*.637;p[a+2]=(p[a+2]-z)*.637;
     tone[a]*=.524;tone[a+1]*=.499;tone[a+2]*=.438
   }
 }
}
function decode(group){
 const sprites=D.data['twigs.bin'];
 if(!sprites)return [];
 let p=0;const view=new DataView(sprites.buffer,sprites.byteOffset,sprites.byteLength);
 const suites=[];
 let mat=setup(new T.MeshStandardMaterial({name:'叶片 · 嫩枝、果实与花被',roughness:.559,vertexColors:true,side:T.DoubleSide})),depth=setup(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),true);
 const hiMat=setup(new T.MeshStandardMaterial({name:'逆光叶脉与细枝',roughness:.552,vertexColors:true,side:T.DoubleSide}),false,true);
 const hiDepth=setup(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),true,true);
 for(let i=0;i<16;i++){
   const count=view.getUint32(p,true),n=view.getUint32(p+4,true);p+=8;
   if(!count){suites.push(null);continue}
   const g=new T.BufferGeometry(),pos=new Float32Array(3*count),norm=new Int8Array(3*count),base=new Float32Array(3*count),tone=new T.Color();
   for(let j=0;j<count;j++,p+=12){
     for(let k=0;k<3;k++){pos[3*j+k]=view.getInt16(p+2*k,true)/27900;norm[3*j+k]=view.getInt8(p+6+k)}
     tone.setRGB(sprites[p+9]/255,sprites[p+10]/255,sprites[p+11]/255,T.SRGBColorSpace).toArray(base,j*3)
   }
   let inds=new Uint32Array(sprites.buffer.slice(sprites.byteOffset+p,sprites.byteOffset+p+4*n));p+=4*n;
   g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(norm,3,true));
   g.setAttribute('color',new T.BufferAttribute(base,3));
   g.setIndex(new T.BufferAttribute(new Uint16Array(inds),1));
   bladeUV(g);bindShoot(g);
   const suit=(shape,macro=false)=>{
      const cap=macro?128:1024;
      const attribute=(key,n)=>{
          const a=new T.InstancedBufferAttribute(new Float32Array(cap*n),n);
          shape.setAttribute(key,a);return a
      };
      const root=attribute('treeRoot',4),flex=attribute('flex',4),cluster=attribute('cluster',3);
      const weight=macro?attribute('closeWeight',2):null;
      const o=new T.InstancedMesh(shape,macro?hiMat:mat,cap);
      o.name=(macro?'微距叶脉 · ':'叶脉与花蕊 · ')+(i+1);o.count=0;o.visible=false;o.frustumCulled=false;
      o.customDepthMaterial=macro?hiDepth:depth;o.castShadow=true;o.receiveShadow=true;group.add(o);
      return {o,root,flex,cluster,weight,cap,count:shape.index.count/3,sites:dewSites(shape,i),kind:i}
   };
   const set=suit(g);set.refine=()=>set.close??=suit(lamina(g,i),true);
   suites.push(set)
 }
 delete D.data['twigs.bin'];return suites
}
export function nearSprays(group,controls){
 const suites=decode(group),dew=dewLens(group);
 if(!suites.length)return ()=>{};
 const tint=new T.Color(),v=new T.Color(),a=V(),mat=new T.Matrix4(),object=new T.Matrix4(),b=V(),last=V(1e7,0,0);
 let lastDay=-1,level=-1,r0=-2,frameAspect=0;
 const fwd=V();
 const disable=__DEV__&&location.search.includes('simpleLeaves');
 return (camera,climate,repaint)=>{
  const q=climate.quality;
  let range=[.0,2.55,4.32,6.16][q]*Math.min(1.753,1.124*Math.sqrt(56*camera.zoom/camera.fov));
  if(disable)range=0;
  const eye=camera.position;
  camera.getWorldDirection(fwd);
  const changedDew=dew.begin(camera,climate);
  if(!changedDew&&!repaint&&level===q&&last.distanceToSquared(eye)<.049**2&&lastDay===climate.day&&Math.abs(r0-range)<.026&&frameAspect===camera.aspect&&fwd.dot(twigLook.value)>.999889)return;
  // Resolve the angular region actually seen in the lens first. A metre
  // around the camera is isotropic. The shadow and reflection cameras use
  // exactly the same assignment as the primary view.
  frameAspect=camera.aspect;
  const half=Math.atan(Math.tan(.5*camera.fov*Math.PI/180)*Math.hypot(camera.aspect,1)/camera.zoom);
  const start=Math.cos(half+.514),end=Math.cos(half+.074);
  twigLook.value.copy(fwd);
  twigFrame.value.set(start,end);
  last.copy(eye);lastDay=climate.day;level=q;r0=range;
  for(let s of suites)if(s){s.o.count=0;s.requested=0;if(s.close)s.close.o.count=0}
  dew.refresh(camera,climate);
  const ranked=[],priorities=[];
  const angle=Math.tan(camera.fov*Math.PI/360)/Math.max(.01,camera.zoom);
  const quality=q===3?1.:q>1?.653:.0;
  const closeLimit=quality*.43;
  if(range>0)for(let [o,type,phen,span=7]of controls){
    if(!o.count||!o.geometry.userData.sprays)continue;
    const data=o.geometry.userData.sprays,state=phen.value;
    for(let j=0;j<o.count;j++){
      o.getMatrixAt(j,mat);
      let el=mat.elements,r=Math.max(Math.hypot(el[0],el[2]),Math.abs(el[5]));
      if(Math.abs(el[13]+5*el[5]-eye.y)>Math.max(6.51,span)*r+range)continue;
      if((el[12]-eye.x)**2+(el[14]-eye.z)**2>(range+span*r)**2)continue;
      o.getColorAt(j,v);
      let src=null;
      for(let shoot of data){
        if(shoot.dry<state.z)continue;
        const tile=shoot.threshold<state.x?state.y:type;if(!suites[tile])continue;
        let d=a.copy(shoot.center).applyMatrix4(mat).distanceToSquared(eye);
        if(d>=range*range)continue;
        const dist=Math.sqrt(d);
        if(dist>.93){
           const m=(a.x-eye.x)*fwd.x+(a.y-eye.y)*fwd.y+(a.z-eye.z)*fwd.z;
           const weight=smooth(start,end,m/dist);
           d=(dist+1.86*(dist-.93)*(1.-weight))**2;
           if(d>=range*range)continue
        }
        if(!src)src={m:mat.clone(),tone:v.clone()};
        let spot=100.;
        if(closeLimit&&dist<13.7){
          const cosRay=((a.x-eye.x)*fwd.x+(a.y-eye.y)*fwd.y+(a.z-eye.z)*fwd.z)/Math.max(.0001,dist);
          const lens=dist*angle;
          if(cosRay>-.27&&lens<closeLimit+.41){
            const miss=dist*Math.sqrt(Math.max(0.,1.-cosRay*cosRay));
            const em=shoot.model.elements;
            const radius=.59*r*Math.hypot(em[4],em[5],em[6]);
            spot=lens+.237*miss+.701*Math.max(.0,miss-radius-.31-.741*lens)
          }
        }
        ranked.push({src,tile,d,shoot,spot})
      }
    }
  }
  ranked.sort((a,b)=>a.d-b.d);
  let faces=0,exact=0,max=[0,261000,744000,1410000][q];
  if(q===3&&camera.fov<42)max+=Math.round(1031000*smooth(42,19,camera.fov));
  let allowance=0,selected=0,highFaces=0,upgrades=0;
  for(const item of ranked){
    const s=suites[item.tile];
    if(allowance+s.count>max||s.requested>=s.cap){range=Math.min(range,Math.sqrt(item.d)-.004);break}
    s.requested++;allowance+=s.count;selected++;
    if(item.spot<closeLimit*1.733&&item.tile<8)priorities.push(item)
  }
  priorities.sort((a,b)=>a.spot-b.spot);
  let limit=closeLimit*1.733,used=0,highMax=q===3?1264000:367000;
  if(angle<.147&&q===3)highMax+=Math.round(1326000*(1.-smooth(.057,.147,angle)));
  for(const item of priorities){
    const s=suites[item.tile],hi=s.refine();
    used+=hi.count-s.count;
    if(used>highMax||hi.o.count>=hi.cap){limit=item.spot;break}
    hi.o.count++;
  }
  for(let s of suites)if(s?.close)s.close.o.count=0;
  for(let n=0;n<selected;n++){
    const {d,src,tile,shoot,spot}=ranked[n];
    const magnify=spot<limit?1.-smooth(.57*limit,limit,spot):0.;
    const full=magnify>.001&&tile<8;
    const s=full?suites[tile].refine():suites[tile],j=s.o.count;
    if(full){
       s.weight.setXY(j,magnify,tile);highFaces+=s.count;upgrades++
    }
    faces+=s.count;exact++;
    object.multiplyMatrices(src.m,shoot.model);
    tint.copy(src.tone).multiply(shoot.color);
    s.o.setMatrixAt(j,object);s.o.setColorAt(j,tint);
    b.copy(shoot.center).applyMatrix4(src.m);s.cluster.setXYZ(j,b.x,b.y,b.z);
    const e=src.m.elements;
    s.root.setXYZW(j,e[12],e[13],e[14],Math.hypot(e[4],e[5],e[6]));
    s.flex.setXYZW(j,shoot.bend,shoot.drop,shoot.threshold*31.8,shoot.twist);s.o.count++;dew.add(s,j,object,tint,Math.sqrt(d))
  }
  dew.finish();
  twigDistance.value.set(eye.x,eye.y,eye.z,range>0?range:-1.);
  for(let set of suites)if(set)for(let s of set.close?[set,set.close]:[set]){
    const o=s.o;o.visible=o.count>0;if(!o.count)continue;
    for(let attr of [o.instanceMatrix,o.instanceColor,s.root,s.flex,s.cluster,s.weight]){
      if(!attr)continue;
      attr.clearUpdateRanges();attr.addUpdateRange(0,o.count*attr.itemSize);attr.needsUpdate=true
    }
  }
  if(__DEV__)D.twigInfo={faces,exact,upgrades,highFaces,available:ranked.length,range,air:{wind:U.wind.value,dir:U.windDir.value.toArray(),flow:U.windFlow.value.toArray(),time:U.time.value}}
 }
}

