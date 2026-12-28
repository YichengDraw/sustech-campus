import {treeView,lensDir,lensCone,lensDistance} from './floraWind.js';
import {coverage,coverageInputs} from './floraCoverage.js';
import {directionVertex,directionFragment,rows,faces,views} from './floraAtlas.js';
import {D,T,V,col,signal as U} from './base.js';
import {province,horizonShadow} from './valley.js';
import {beam,ceiling,floorLight,edgeLight} from './daylight.js';
import {botanical,layerFor,seasons,pollen,selectFrond} from './foliage.js';

const cols=botanical.length+seasons.length,width=15.8;
function capture(plant,leafy,season,rank){
 let uniforms={source:{value:plant.mat.map},phen:{value:new T.Vector3(...season)},useMap:{value:plant.mat.map?1:0},foliar:{value:leafy?1:0},rank:{value:rank}};
 const m=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexColors:true,defines:plant.geo.hasAttribute('shoot')?{FLOWERING:1}:{},
 vertexShader:`
  uniform vec3 phen;
  #ifdef FLOWERING
  attribute vec4 shoot;
  #endif
  varying vec3 pigment,canopyNormal;
  varying float localDepth;
  varying vec2 uv0;
  void main(){
    `+selectFrond+`
    uv0=twigUV;
    vec4 eye=modelViewMatrix*vec4(position,1.);
    canopyNormal=normalize(normalMatrix*normal);
    pigment=color;
    localDepth=.5+(21.+eye.z)/15.8;
    gl_Position=projectionMatrix*eye;
  }
 `,
 fragmentShader:`
  uniform sampler2D source;
  uniform float useMap,foliar,rank;
  varying vec3 pigment,canopyNormal;
  varying float localDepth;
  varying vec2 uv0;
  layout(location=1) out highp vec4 crownShape;
  void main(){
   vec4 tint=useMap>.5?texture2D(source,uv0):vec4(1.);
   if(tint.a<.371)discard;
   vec3 n=normalize(canopyNormal);
   vec3 albedo=pigment*tint.rgb;
   // Albedo is square-root encoded. Normal and first surface distance
   // are independent of the light direction and time of day.
   gl_FragColor=vec4(sqrt(max(albedo,vec3(0.))),1.);
   crownShape=vec4(n*.499+.5,clamp(localDepth,0.,1.));
  }
 `});
 return new T.Mesh(plant.geo,m)
}
export function bakeGrove(renderer,models,ridge){
 const tile=Math.min(192,Math.floor(renderer.capabilities.maxTextureSize/Math.max(cols,rows)));
 const world=new T.Scene(),camera=new T.OrthographicCamera(-width/2,width/2,width/2,-width/2,.1,72);
 const rt=new T.WebGLRenderTarget(tile*cols,tile*rows,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,count:2,generateMipmaps:true});
 const old=renderer.getRenderTarget(),auto=renderer.autoClear,alpha=renderer.getClearAlpha(),sky=renderer.getClearColor(col(0)),shadow=renderer.shadowMap.autoUpdate;
 renderer.shadowMap.autoUpdate=false;renderer.setClearColor(0,0);renderer.autoClear=false;
 for(let tex of rt.textures)tex.generateMipmaps=false;
 renderer.setRenderTarget(rt);renderer.clear(true,true,true);

 for(let j=0;j<2;j++)for(let i=0;i<cols;i++){
  const base=botanical.length,t=i>=base?seasons[i-base]:i;
  const phase=i<base?[0,0,0]:pollen(t,[166,159,72,7,71,16][i-base]);
  let meshes=(j?ridge:models)[t].map((plant,k)=>capture(plant,k,phase,t));
  world.add(...meshes);
  for(let h=0;h<faces;h++){
    const [az,e]=views[h];
    camera.position.set(21*Math.sin(az)*Math.cos(e),5+21*Math.sin(e),21*Math.cos(az)*Math.cos(e));
    camera.lookAt(0,5,0);camera.updateMatrixWorld();
    rt.viewport.set(tile*i,tile*(h+j*faces),tile,tile);
    if(j===1&&i===cols-1&&h===faces-1)for(let tex of rt.textures)tex.generateMipmaps=true;
    renderer.setRenderTarget(rt);renderer.render(world,camera)
  }
  world.remove(...meshes);
  for(let o of meshes)o.material.dispose();
 }

 renderer.setRenderTarget(old);renderer.setClearColor(sky,alpha);renderer.autoClear=auto;renderer.shadowMap.autoUpdate=shadow;
 rt.texture.name='远景树冠 · 漫反射率';rt.textures[1].name='远景树冠 · 法线与深度';
 rt.columns=cols;rt.directions=views.length;rt.tile=tile;return rt
}
export const groveUV=`
 uniform vec2 phaseCard[${botanical.length}];
 vec2 choice(float kind){
   if(kind<.5)return phaseCard[0];
   if(kind<1.5)return phaseCard[1];
   if(kind<2.5)return phaseCard[2];
   if(kind<3.5)return phaseCard[3];
   if(kind<4.5)return phaseCard[4];
   if(kind<5.5)return phaseCard[5];
   if(kind<6.5)return phaseCard[6];
   if(kind<7.5)return phaseCard[7];
   if(kind<8.5)return phaseCard[8];
   if(kind<9.5)return phaseCard[9];
   if(kind<10.5)return phaseCard[10];
   if(kind<11.5)return phaseCard[11];
   if(kind<12.5)return phaseCard[12];
   if(kind<13.5)return phaseCard[13];
   return phaseCard[14];
 }
`;
// Relative solid angles of neighbouring crowns, integrated around the
// upper foliage. Stored as a diffuse loss plus its first angular moment.
function shelterField(trees){
 const n=trees.length,index=new Map(),next=new Int32Array(n),field=new Float32Array(n*3);
 const id=(x,z)=>Math.floor(x/17)+2048*Math.floor(z/17);
 for(let j=0;j<n;j++){
   const t=trees[j];if(t.t===5)continue;
   const bin=id(t.x,t.z);next[j]=index.get(bin)||0;index.set(bin,j+1)
 }
 for(let j=0;j<n;j++){
   const t=trees[j];if(t.t===5)continue;
   const bin=id(t.x,t.z),h=t.y+7.93*t.s;
   let x=0,z=0,tau=0;
   for(let iz=-2048;iz<=2048;iz+=2048)for(let ix=-1;ix<=1;ix++){
     let ptr=index.get(bin+iz+ix)||0;
     while(ptr){
       const q=trees[ptr-1];ptr=next[ptr-1];if(t===q)continue;
       const X=q.x-t.x,Z=q.z-t.z,d2=X*X+Z*Z;if(d2>=289||d2<.01)continue;
       const dy=q.y+7.107*q.s-h,R=(q.t===4||q.t===12||q.t===14?1.66:q.t===10?2.5:3.93)*q.s*q.scaleX;
       if(dy< -R-1.15)continue;
       const d=Math.sqrt(d2),omega=(1-d2/289)*R*R/(d2+dy*dy+R*R);
       const block=omega*Math.max(0,Math.min(1,.591+.56*dy/R));
       x+=block*X/d;z+=block*Z/d;tau+=block
     }
   }
   const slope=.8/(.73+tau);
   field[j*3]=x*slope;field[j*3+1]=z*slope;field[j*3+2]=1.-Math.exp(-tau*.594)
 }
 return new T.InstancedBufferAttribute(field,3)
}
export function groveViews(trees,atlas,parent,limit,climate,states){
 let geo=new T.InstancedBufferGeometry(),unit=new T.PlaneGeometry(1,1);
 geo.setAttribute('position',unit.attributes.position);geo.setAttribute('uv',unit.attributes.uv);geo.setIndex(unit.index);
 const count=trees.length;
 let p=new Float32Array(count*4),v=new Float32Array(count*4);
 for(let i=0;i<count;i++){
   let k=trees[i];p.set([k.x,k.y,k.z,k.s],4*i);
   v.set([k.t,k.copper?-k.value:k.value,k.variation,k.remote?-k.scaleX:k.scaleX],4*i)
 }
 geo.setAttribute('exposure',shelterField(trees));geo.setAttribute('tree',new T.InstancedBufferAttribute(p,4));geo.setAttribute('style',new T.InstancedBufferAttribute(v,4));geo.instanceCount=count;
 const phases=Array.from({length:botanical.length},(_,t)=>new T.Vector2(layerFor[t],0));
 const mat=new T.ShaderMaterial({uniforms:{...province,...coverageInputs,treeView,lensDir,lensCone,sBeam:beam,skyLight:ceiling,bounceLight:floorLight,sideLight:edgeLight,canopy:{value:atlas.texture},volume:{value:atlas.textures[1]},phaseCard:{value:phases},limit,night:U.night,sun:U.sun,cloudy:U.cloud,twilight:U.sky,haze:U.haze,fd:{value:.00019},beat:U.time,drift:U.windFlow,flow:U.windDir,air:U.wind},
 vertexShader:groveUV+lensDistance+directionVertex+`
   attribute vec4 tree,style;
   attribute vec3 exposure;
   varying vec4 forest;
   uniform float limit,beat,air;
   uniform vec2 flow,drift;
   varying vec3 vWorld;
   varying vec4 vBasis,vLocal,vInfo;

   void main(){
     vec3 center=tree.xyz+vec3(0.,5.*tree.w,0.);
     vec3 delta=cameraPosition-center;
     float dist=length(delta);
     vec3 rootEye=center-treeView.xyz;
     float rangeM=length(rootEye);
     float boundary=standLimit(rootEye,rangeM,style.x>4.5&&style.x<5.5);
     if(dist>3540.||rangeM<boundary*.822&&style.w>0.){
       gl_Position=vec4(4.,4.,4.,1.);return;
     }
     vec3 front=delta/max(dist,.01);
     vec3 span=dot(front.xz,front.xz)>.0000000001?normalize(vec3(front.z,0.,-front.x)):vec3(1.,0.,0.);
     vec3 rise=normalize(cross(front,span));
     vec2 seasonal=choice(style.x);
     float variant=fract(style.z*827.134+abs(style.y)*11.435);
     float kind=variant<seasonal.y?seasonal.x:style.x;
     vec2 axes=orientCrown(front,position.xy,kind,style);
     float size=tree.w*15.8;
     // Large branches sway with the same gusts as the close geometry.
     vec2 gust=tree.xz-drift*.81;
     float wave=dot(gust,vec2(.141,.059))+beat*1.179;
     float sway=.025*air+.052*sin(wave)+.025*sin(wave*.427);
     float elastic=smoothstep(1.241,10.28,5.+position.y*rise.y*15.8);
     vec2 side=vec2(-flow.y,flow.x);
     vec2 lateral=(flow*sway+side*.041*cos(wave*.81))*elastic;
     vec3 motion=vec3(lateral.x,-.0067*air*elastic,lateral.y)*air*tree.w;
     vec3 p=center+(span*position.x*axes.x+rise*position.y*axes.y)*size+motion;
     vBasis=vec4(span.xz,front.y,1.);
     forest=vec4(exposure,center.y);
     vWorld=p;
     vLocal=vec4(sign(style.y),abs(style.y),style.z,size);
     float fade=(style.w<0.?1.:smoothstep(.822*boundary,.985*boundary,rangeM))*(1.-smoothstep(2670.,3540.,dist));
     vInfo=vec4(fade,-(viewMatrix*vec4(center,1.)).z,kind,dist);
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }
 `,
 fragmentShader:coverage+horizonShadow+directionFragment+`
  uniform vec3 sBeam,skyLight,bounceLight,sideLight;
  varying vec4 forest;
  varying vec3 vWorld;
  varying vec4 vBasis,vLocal,vInfo;

  uniform float night,twilight,fd,cloudy;
  uniform vec3 haze,sun;
  uniform mat4 projectionMatrix;
  uniform sampler2D canopy,volume;
  void main(){
    vec4 t0=texture2D(canopy,crown0.xy),t1=texture2D(canopy,crown1.xy),t2=texture2D(canopy,crown2.xy);
    vec4 tex=t0*crown0.w+t1*crown1.w+t2*crown2.w;
    float noise=forestCoverage();
    float margin=.097*(1.-max(crown0.w,max(crown1.w,crown2.w)));
    if(tex.a<.148+.219*noise+margin||vInfo.x<noise)discard;
    vec4 data=shapeAt(volume,vec3(t0.a,t1.a,t2.a))/max(.025,tex.a);
    vec3 albedo=pow(max(vec3(.001),tex.rgb/max(.353,tex.a)),vec3(2.));
    vec3 side=vec3(vBasis.x,0.,vBasis.y);
    float d=sqrt(max(.00001,1.-vBasis.z*vBasis.z));
    vec3 front=vec3(-side.z*vBasis.w*d,vBasis.z,side.x*vBasis.w*d);
    vec3 top=cross(front,side)*vBasis.w;
    vec3 nrm=data.xyz*2.-1.;
    vec3 n=normalize(side*nrm.x+top*nrm.y+front*nrm.z+.077*vec3(0.,1.,0.));
    float relief=(clamp(data.w,.031,.969)-.5)*vLocal.w;
    vec3 pt=vWorld+front*relief;
    vec4 eye=viewMatrix*vec4(pt,1.);
    vec4 clip=projectionMatrix*eye;
    gl_FragDepth=clamp(.5+.5*clip.z/clip.w,.0,1.);
    float ao=mix(.538,1.,smoothstep(-.318,.274,data.w-.5+.158*n.y));
    float lit=1.;
    #ifdef REMOTE_SUN
      float range=max(abs(pt.x-210.)/945.,abs(pt.z+310.)/1050.);
      float blend=smoothstep(.786,1.074,range);
      vec3 hint=normalize(n+vec3(0.,.412,0.));
      lit=blend>.996?1.:mix(1.,farSun(pt+hint*.326+sun*.473,hint),cascade.z);
      if(blend>.003)
       lit=mix(lit,ridgeShadow(pt+sun*1.91+vec3(0.,.997,0.),hint),blend);
    #endif
    vec3 hemi=mix(bounceLight,skyLight,clamp(.49+.62*n.y,0.,1.));
    hemi+=sideLight*dot(n,normalize(vec3(sun.x,.0001,sun.z)));
    float transmission=pow(max(0.,-dot(front,sun)),3.);
    float frontlight=max(.0,dot(n,sun));
    float wrap=.089+.266*transmission*max(.0,-dot(n,sun));
    vec3 incoming=sBeam*(1.06*frontlight+wrap)*(.114+.886*lit)*.313;
    vec3 bounced=hemi*(.352+.109*max(.0,n.y));
    float surround=clamp(forest.z+.77*dot(forest.xy,n.xz),0.,1.);
    float lower=1.-smoothstep(.045,.41,(pt.y-forest.w)/vLocal.w);
    float occlusion=clamp(1.-surround*(.107+.433*lower),.416,1.);
    vec3 color=albedo*vLocal.y*(bounced*ao*occlusion+incoming*(.57+.43*ao));
    // Deep leaf groups see warmer transmitted light than the exposed crown.
    color*=mix(vec3(1.),vec3(.793,.823,.771),lower*(.258+.697*surround));
    // Continuous changes of soil and local exposure modulate neighbouring crowns.
    float region=.49*sin(pt.x*.067+pt.z*.054)+.32*cos(.158*pt.z-.053*pt.x)+.19*sin(.227*pt.x+.416*pt.z);
    color*=mix(vec3(.807,.923,.923),vec3(1.157,1.067,.96),.5+.498*region);
    color*=vec3(.916+.185*vLocal.z,1.,.92+.22*vLocal.z);
    if(vLocal.x<0.)color*=mix(vec3(1.),vec3(2.073,.799,.526),smoothstep(.0,.057,albedo.g-albedo.r));
    color=mix(color,albedo*vec3(.031,.044,.076)*(.696+.461*ao),night);
    float f=1.-exp(-fd*fd*vInfo.y*vInfo.y);
    gl_FragColor=vec4(mix(color,haze,f),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
 `});
 const o=new T.Mesh(geo,mat);o.frustumCulled=false;o.name='远处的山林与行道树';parent.add(o);
 atlas.sunUniforms=mat.uniforms;
 atlas.shadow=(common,uniforms)=>{
   mat.defines={REMOTE_SUN:1};Object.assign(mat.uniforms,uniforms);mat.fragmentShader=common+mat.fragmentShader;mat.needsUpdate=true;
 };
 let day=-5;
 const season=()=>{
  if(day===climate.day)return;
  day=climate.day;
  for(let t=0;t<botanical.length;t++){
   const a=pollen(t,day);
   states[t].value.fromArray(a);
   const maximum=t<10?pollen(t,[166,1,1,159,1,1,72,7,71,16][t])[0]:0;
   phases[t].y=maximum>0&&!(t===0&&a[1]===15)?Math.min(1,a[0]/maximum):0;
  }
 };
 season();D.updates.push(season);return o
}

