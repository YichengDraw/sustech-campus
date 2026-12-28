// Outside the survey: image-grounded land cover, actual low-detail building outlines
// and heights (GBA + OSM), not part of the interior navigation dataset.
import {D,H,T,V,signal as U,rng,bytes,smooth,clamp} from './base.js';
import {pagedSurface} from './drawList.js';
import {skylineRay} from './airlight.js';
import {province,horizonShadow} from './valley.js';
import {beam,ceiling,floorLight,edgeLight} from './daylight.js';
export function urbanAtlas(){
 if(D.tex.district&&D.data['landclass.bin']){
  let t=D.tex.landclass=new T.DataTexture(D.data['landclass.bin'],1696,1696);
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
  D.tex.district.wrapS=D.tex.district.wrapT=T.ClampToEdgeWrapping;
  delete D.data['landclass.bin']
 }
}
const area=`
 vec2 territory=clamp(worldP.xz/16960.+.5,vec2(.001),vec2(.999));
 vec4 mask=texture2D(classes,territory);
 vec3 landColor=texture2D(landTone,vec2(territory.x,1.-territory.y)).rgb;
 float fringe=smoothstep(.015,.245,mask.a);
 float illumination=clamp((mask.a*255.-64.)/191.,0.,1.);
 landColor=mix(landColor,vec3(.067,.073,.081),mask.r*.64);
 landColor=mix(landColor,vec3(.027,.046,.053),mask.b*.73);
 float topo=1.28+mask.g*.57;
`;
export function feather(s,far,vegetation){
 if(!D.tex.landclass||!far&&!vegetation)return;
 Object.assign(s.uniforms,{classes:{value:D.tex.landclass},landTone:{value:D.tex.district},cityNight:U.night,cityGlow:U.sky});
 if(far){
   s.vertexShader='varying vec3 worldP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n worldP=position;');
   Object.assign(s.uniforms,province,{ridgeAir:U.haze,ridgeOvercast:U.cloud});
   s.fragmentShader=skylineRay+'uniform vec3 ridgeAir; uniform float ridgeOvercast;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`// At the last meters the MSAA colour resolve and the depth sample may represent either side of the skyline.
    vec3 dRidge=worldP-cameraPosition;
    float rimFade=smoothstep(5590.,7610.,length(dRidge));
    if(rimFade>.0001)outgoingLight=mix(outgoingLight,horizonColour(normalize(dRidge),ridgeAir,bearingRay,cityNight,ridgeOvercast),rimFade);
    #include <opaque_fragment>`);
   s.fragmentShader=horizonShadow+'varying vec3 worldP;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      reflectedLight.directDiffuse*=ridgeShadow(worldP,geometryNormal*mat3(viewMatrix));`)
 }
 s.fragmentShader='uniform sampler2D landTone,classes;uniform float cityNight,cityGlow;\n'+s.fragmentShader;
 const tint=far?`diffuseColor.rgb=landColor*topo*mix(.81,1.24,texture2D(map,vMapUv).g);`:`
   float cf=fringe*smoothstep(32.,258.,length(cameraPosition-worldP));
   float lac=smoothstep(.17,.72,mask.b);
   diffuseColor.rgb=mix(diffuseColor.rgb,landColor*topo*(.81+.51*detailTex.g),cf*mix(.97,.74,mask.g)+lac*(1.-cf)*fringe*.89);
 `;
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+area+tint);
 s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   float roadShine=(cityNight+.13*cityGlow)*illumination*fringe*smoothstep(55.,392.,length(cameraPosition-worldP));
   totalEmissiveRadiance+=vec3(.84,.517,.247)*roadShine*(.068+.45*illumination);
 `)
}
const cityFog=skylineRay+`
uniform vec3 air;
uniform float fd,night,dusk,cloudy;
float fadeAir(float d){
 float k=fd*mix(.958,.859,night);
 return 1.-exp2(-1.44269*k*k*d*d);
}
`;
const vertex=`
attribute vec3 aParcel;
varying vec3 parcel,wp;
varying float zView;
void main(){
 wp=position;
 parcel=aParcel;
 vec4 eye=modelViewMatrix*vec4(position,1.);
 zView=-eye.z;
 gl_Position=projectionMatrix*eye;
}
`;
const fragment=horizonShadow+cityFog+`
uniform vec3 solarBeam,incident,returned,lobe;
uniform vec3 sun;
varying vec3 parcel,wp;
varying float zView;
float hash2(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
void main(){
 vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
 float ls=max(0.,dot(sun,n));
 vec3 rowData=parcel;
 vec2 cell=rowData.xy;
 float roof=step(.71,abs(n.y));
 float id=rowData.z;
 float glassy=smoothstep(.73,.77,id);
 vec3 coat=mix(vec3(.38,.367,.341),vec3(.529,.533,.548),fract(id*13.237));
 vec3 base=mix(coat,vec3(.108,.182,.254),glassy*.85);
 vec2 v=fract(cell);
 vec2 border=min(v,1.-v);
 vec2 scale=fwidth(cell);
 float fill=smoothstep(.089,.127,min(border.x,border.y));
 fill=mix(fill,.59,smoothstep(.27,.72,max(scale.x,scale.y)));
 vec3 frame=mix(base,vec3(.111,.162,.201),fill*.84);
 vec3 cladding=mix(frame,mix(vec3(.227,.253,.272),coat,.25+id*.38),roof);
 vec3 sky=mix(returned,incident,n.y*.5+.5)+lobe*dot(n,normalize(vec3(sun.x,.0001,sun.z)));
 vec3 ray=solarBeam*ls*ridgeShadow(wp,n);
 float open=smoothstep(-1.,4.,cell.y);
 vec3 shaded=cladding*(sky*.389+ray*.31831)*(.64+.33*open);
 float sel=hash2(floor(cell)+id*320.);
 float h=hash2(vec2(floor(cell.y),id*617.91));
 float lit=step(mix(.725,.957,h),sel)*fill;
 float mean=.037+.052*h;
 lit=mix(lit,mean,smoothstep(.65,1.95,max(scale.x,scale.y)));
 vec3 temp=mix(vec3(1.,.61,.29),vec3(.61,.85,1.),fract(h*3.211+id*2.));
 float windowAngle=clamp(dot(n,normalize(cameraPosition-wp)),.0,1.);
 float tau=(.32+.68*windowAngle)*(.136+.259*h)*(.55+.65*hash2(floor(cell)+18.32));
 shaded+=temp*tau*lit*(night+.11*dusk)*(1.-roof);
 float fog=fadeAir(zView);
 vec3 baseAir=mix(shaded,air,fog);
 if(zView>5500.)baseAir=mix(baseAir,horizonColour(normalize(wp-cameraPosition),air,sun,night,cloudy),smoothstep(5500.,7600.,zView));
 gl_FragColor=vec4(baseAir,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;
function ground(x,z,y){
 const limit=Math.max(-1108-x,x-1588,-1748-z,z-1060);
 return limit<0?y+(H(x,z)+.052-y)*(1.-smooth(-37,0,limit)):y
}
export function highrises(parent,climate){
 if(!D.data['cityform.bin'])return;
 const raw=new DataView(bytes('cityform.bin')),total=raw.getUint32(0,true),nv=raw.getUint32(4,true);
 const pos=new Float32Array(nv*15),part=new Float32Array(nv*15),index=new Uint32Array(nv*9);let at=0,idx=0,off=8;
 function vert(x,y,z,u,v,k){
  pos[at]=x;part[at++]=u;pos[at]=y;part[at++]=v;pos[at]=z;part[at++]=k
 }
 const xs=[],zs=[],rng1=rng(2392);
 for(let j=0;j<total;j++){
  let x=raw.getFloat32(off,true),z=raw.getFloat32(off+4,true),height=raw.getFloat32(off+8,true),n=raw.getUint16(off+12,true),base=ground(x,z,raw.getInt16(off+14,true)*.1);
  let nr=raw.getUint8(off+17),top=base+height,bottom=base-Math.max(3.6,Math.min(18,height*.23));
  let floors=Math.max(1,Math.round(height/(height>86?3.23:3.42))),pitch=height/floors;
  off+=18;const start=at/3,seed=rng1();
  for(let i=0;i<n;i++){
    xs[i]=x+raw.getInt16(off,true)*.02;zs[i]=z+raw.getInt16(off+2,true)*.02;off+=4;
    vert(xs[i],top,zs[i],0,floors,seed)
  }
  for(let i=0;i<nr*3;i++)index[idx++]=start+raw.getUint8(off++);
  let phase=0;
  for(let a=0,b=n-1;a<n;b=a++){
   const ax=xs[b],az=zs[b],bx=xs[a],bz=zs[a],count=Math.max(1,Math.round(Math.hypot(ax-bx,az-bz)/(2.92+.35*seed)));
   const i=at/3,lo=(bottom-base)/pitch;
   vert(ax,bottom,az,phase,lo,seed);vert(bx,bottom,bz,phase+count,lo,seed);
   vert(bx,top,bz,phase+count,floors,seed);vert(ax,top,az,phase,floors,seed);
   phase+=count;
   index[idx++]=i;index[idx++]=i+1;index[idx++]=i+2;
   index[idx++]=i;index[idx++]=i+2;index[idx++]=i+3
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(pos,3));
 g.setAttribute('aParcel',new T.BufferAttribute(part,3));
 g.setIndex(new T.BufferAttribute(index.subarray(0,idx),1));
 let fog={value:climate.scene.fog.density};
 const m=new T.ShaderMaterial({name:'山外的深圳',vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide,uniforms:{
  ...province,solarBeam:beam,incident:ceiling,returned:floorLight,lobe:edgeLight,
  air:U.haze,fd:fog,sun:U.sun,cloudy:U.cloud,night:U.night,dusk:U.sky
 }});
 const o=new T.Mesh(g,m);o.name='深圳周边建筑轮廓';
 D.district=g;parent.add(pagedSurface(o,355,6355));delete D.data['cityform.bin'];
 D.updates.push(()=>fog.value=climate.scene.fog.density);
 D.contextBuildings=total
}
export function groveRing(){
 if(!D.data['outergroves.bin'])return [];
 let data=new Float32Array(bytes('outergroves.bin')),r=rng(193743),p=[];
 for(let i=0;i<data.length;i+=4){
  let x=data[i],z=data[i+2];
  if(x*x+z*z>2690*2690)continue;
  p.push({remote:true,x,y:data[i+1],z,s:.69+r()*.79,t:data[i+3],variation:r(),scaleX:1.13+r()*.32,value:.77+r()*.24})
 }
 delete D.data['outergroves.bin'];
 if(D.data['backhill.bin']){
  const p0=p.length,a=new Int16Array(bytes('backhill.bin'));
  for(let i=0;i<a.length;i+=4){
   let s=(a[i+3]>>4)/128,x=a[i]*.1,z=a[i+1]*.1;
   p.push({remote:true,x,y:a[i+2]*.04,z,t:a[i+3]&15,s,variation:r(),scaleX:1.09+r()*.39,value:.69+r()*.27})
  }
  D.hillTreeCount=p.length-p0;
  delete D.data['backhill.bin']
 }
 return p
}

// Radiance of compact sources that are smaller than a pixel on distant roads.
// The actual source center is still depth-tested, including in reflections.
export function pinlights(parent,climate){
 let pts=[],radiance=[],rgb=new T.Color();
 const add=(x,y,z,c,s)=>{pts.push(x,y,z);radiance.push(c.r,c.g,c.b,s)};
 if(D.data['citylights.bin']){
  let buf=new Float32Array(bytes('citylights.bin'));
  for(let i=0;i<buf.length;i+=4){
   const x=buf[i],z=buf[i+2];
   let y=ground(x,z,buf[i+1]-8.8)+8.8;
   add(x,y,z,rgb.set(i%28<6?0xffe8c3:0xffba67),-buf[i+3])
  }
  delete D.data['citylights.bin']
 }
 for(let q of D.lights){
  if(q.noHalo||q.baked||q.live||q.dynamic||q.radius<5||q.intensity<3||q.control||q.switchable||!Number.isFinite(q.intensity))continue;
  const {x,y,z}=q;if(!isFinite(x+y+z))continue;
  add(x,y,z,rgb.set(q.c??0xffdfab),Math.min(2.1,Math.sqrt(q.intensity/57)))
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 g.setAttribute('lumen',new T.Float32BufferAttribute(radiance,4));
 const fd={value:climate.scene.fog.density},m=new T.ShaderMaterial({name:'路灯光斑',transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{fd,night:U.night,cloudy:U.cloud,dusk:U.sky},
 vertexShader:`
  attribute vec4 lumen;
  uniform float fd,night,dusk,cloudy;
  varying vec3 energy;varying float peak;
  void main(){
   vec4 eye=modelViewMatrix*vec4(position,1.);
   float d=length(eye.xyz);
   gl_Position=projectionMatrix*eye;
   float farLamp=step(lumen.a,0.);
   float w=abs(lumen.a);
   float k=fd*d;
   float h=smoothstep(15.,64.,d);
   float trans=exp(-k*k*(.855-.14*cloudy));
   gl_PointSize=clamp((2.3+5.5*w)*(1.+.22*cloudy)*min(1.7,213./max(32.,d)),2.38,16.5);
   float area=mix(1.,.51,farLamp);
   float strength=(.61+5.7*w)*min(1.,136000./max(d*d,2000.));
   energy=lumen.rgb*(h*area*strength*trans*(night+.22*dusk));
   peak=mix(21.,7.,smoothstep(154.,625.,d));
  }
 `,fragmentShader:`
  varying vec3 energy;varying float peak;
  void main(){
   vec2 p=2.*gl_PointCoord-1.;
   float r=dot(p,p);if(r>1.)discard;
   gl_FragColor=vec4(energy*(exp(-peak*r)+.102*exp(-r*4.)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }
 `});
 const lamps=new T.Points(g,m);lamps.name='沿路灯火';lamps.frustumCulled=false;parent.add(lamps);
 D.updates.push(()=>{fd.value=climate.scene.fog.density;lamps.visible=U.night.value+.22*U.sky.value>.003})
}
