import * as T from 'three'
import {clamp,inflated,paint,pixel,variant} from './shared.js'

export const sun=new T.Vector3(.42,.804,.42).normalize()
const skyColour=new T.Color(0xc3d8e5)
const skyFns=/*glsl*/`
uniform vec3 sun;
uniform vec3 haze;
vec3 atmosphere(vec3 dir){
  // Increasing forward scatter towards the hazy Shenzhen skyline.
  float mu=max(0.,dot(dir,sun)), h=smoothstep(-.11,.86,dir.y);
  vec3 zenith=mix(vec3(.106,.305,.576),vec3(.189,.427,.665),1.-dir.y);
  vec3 sky=mix(haze*1.19,zenith,pow(h,.52));
  vec3 glow=vec3(1.,.879,.679);
  sky+=glow*(.07*pow(mu,4.)+.29*pow(mu,12.)+.37*pow(mu,96.)+3.1*pow(mu,1700.));
  return sky;
}
vec3 distanceFog(vec3 c,float d){
  float t=smoothstep(53.,422.,d);
  return mix(c,haze,min(1.,t*.92+.13*(1.-exp(-d*.010))));
}
vec3 shoulder(vec3 c){
  vec3 t=max(c-.65,vec3(0.));
  return min(c,vec3(.65))+.36*(1.-exp(-t/.36));
}
`
export function lighting(scene,renderer,quality=1){
  const hemi=new T.HemisphereLight(0xe5f2ff,0xc0ac90,1.55)
  const key=new T.DirectionalLight(0xffedcf,2.42)
  key.position.copy(sun).multiplyScalar(100)
  scene.fog=new T.Fog(skyColour,135,560)
  scene.background=skyColour
  scene.add(hemi,key)
  const white=pixel(255),black=pixel(0),grey=pixel(128)
  const weather={
    sun:{value:sun},haze:{value:skyColour},clock:{value:0},grain:{value:grey},
    banyan:{value:black},occlusion:{value:white},shadowMatrix:{value:new T.Matrix4()},
    shadowSize:{value:0},mirror:{value:black},mirrorMatrix:{value:new T.Matrix4()},mirrorHeight:{value:-100},
    library:{value:new T.Vector2()},floorLamp:{value:grey},floorWoven:{value:grey},reading:{value:0},
    panorama:{value:black},probeMix:{value:0},eye:{value:new T.Vector3()},detail:{value:1}
  }
  const sky=new T.Mesh(new T.SphereGeometry(1,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:weather,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }
    `,fragmentShader:skyFns+`
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        gl_FragColor=vec4(shoulder(atmosphere(d)),1.);
        #include <colorspace_fragment>
      }
    `
  }))
  sky.name='南方的天空'
  sky.renderOrder=30
  sky.frustumCulled=false
  scene.add(sky)
  function material(){
    return new T.ShaderMaterial({
      name:'浮雕、外墙及铺装',side:T.DoubleSide,
      uniforms:{...weather,treeShade:{value:black},signs:{value:white},usesSigns:{value:0},shelf:{value:new T.Vector2()}},
      vertexShader:buildingVertex,fragmentShader:skyFns+buildingFragment
    })
  }
  const tasks=[
    paint(variant('world/grain.webp',quality)).then(t=>{
      t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
      weather.grain.value=t
    }),
    paint(variant('green/roots.webp',quality)).then(t=>weather.banyan.value=t)
  ]
  return {white,black,weather,material,ready:Promise.allSettled(tasks)}
}

export async function loadRelief(scene){
  const data=new Int16Array(await inflated('world/hills.bin'))
  const [x0,z0,w,h,spacing,cx,cz,cw,ch,s]=data
  const h0=data.subarray(10,10+w*h),fine=data.subarray(10+w*h)
  for(let i=1;i<h0.length;i++)h0[i]+=h0[i-1]
  function interpolate(x,z,width,src){
    const i=x|0,j=z|0,o=j*width+i,a=x-i,b=z-j
    return (1-b)*(src[o]*(1-a)+src[o+1]*a)+b*(src[o+width]*(1-a)+src[o+width+1]*a)
  }
  function height(x,z){
    const i=(x-cx)/s,j=(z-cz)/s
    if(i>=0&&i<cw-1&&j>=0&&j<ch-1)return .01*interpolate(i,j,cw,fine)
    return .2*interpolate(clamp((x-x0)/spacing,0,w-1.01),clamp((z-z0)/spacing,0,h-1.01),w,h0)
  }
  const g=new T.PlaneGeometry((w-1)*spacing,(h-1)*spacing,w-1,h-1)
  g.rotateX(-Math.PI/2)
  g.translate(x0+(w-1)*spacing/2,0,z0+(h-1)*spacing/2)
  for(let i=0;i<w*h;i++)g.attributes.position.setY(i,.2*h0[i]-4.3)
  g.computeVertexNormals()
  // Shift the index window only after an 84 m move. Submitting the entire
  // relief drew more than 100,000 mostly invisible triangles per frame.
  const span=38
  const idx=new T.BufferAttribute(new Uint16Array(span*span*24),1).setUsage(T.DynamicDrawUsage)
  g.setIndex(idx)
  let lastI=-9000,lastJ=-9000
  height.follow=(x,z)=>{
    const i=Math.round((x-x0)/spacing),j=Math.round((z-z0)/spacing)
    if(Math.abs(i-lastI)<7&&Math.abs(j-lastJ)<7)return
    lastI=i;lastJ=j
    const right=Math.min(w-1,i+span),bottom=Math.min(h-1,j+span)
    let n=0
    for(let r=Math.max(0,j-span);r<bottom;r++){
      for(let c=Math.max(0,i-span);c<right;c++){
        const a=r*w+c
        idx.array[n++]=a
        idx.array[n++]=a+w
        idx.array[n++]=a+1
        idx.array[n++]=a+1
        idx.array[n++]=a+w
        idx.array[n++]=a+w+1
      }
    }
    idx.needsUpdate=true
    g.setDrawRange(0,n)
  }
  height.follow(-187.14,83.52)
  const far=new T.Mesh(g,new T.MeshLambertMaterial({color:0x60795c}))
  far.renderOrder=12
  far.name='远山'
  scene.add(far)
  return height
}

const buildingVertex=/*glsl*/`
attribute float style;
attribute vec4 detailData;
uniform vec3 eye;
varying vec3 vEye;
varying vec4 vTint;
varying vec2 vUV;
varying float vDirect;
flat varying int vKind;
flat varying int vGrain;
void main(){
  int flag=int(style);
  vKind=flag&31;
  vGrain=(flag>>5)&15;
  vDirect=float(flag>>9)/63.;
  int a=int(detailData.x),b=int(detailData.y);
  vec3 r=vec3(float(a&255),float((a>>8)&255),float(b&255))/206.;
  vTint=vec4(r*r,float((b>>8)&255)/255.);
  vUV=detailData.zw/(vKind==24?1024.:vKind==31?256.:32767.);
  vec4 p=modelMatrix*vec4(position,1.);
  vEye=p.xyz-eye;
  gl_Position=projectionMatrix*(viewMatrix*p);
}
`
const buildingFragment=/*glsl*/`
uniform vec3 eye;
uniform highp sampler2D treeShade, grain, signs, banyan, occlusion, mirror;
uniform highp sampler2D floorLamp,floorWoven,panorama;
uniform float reading,probeMix;
uniform vec2 shelf,library;
uniform mat4 shadowMatrix, mirrorMatrix;
uniform float usesSigns,clock,shadowSize,mirrorHeight,detail;
varying vec3 vEye;
varying vec4 vTint;
varying vec2 vUV;
varying float vDirect;
flat varying int vKind;
flat varying int vGrain;
float hash(vec2 a){
  vec3 z=fract(a.xyx*vec3(.1031,.103,.0973));
  z+=dot(z,z.yzx+33.33);
  return fract((z.x+z.y)*z.z);
}
float square(vec2 v){return max(abs(v.x),abs(v.y));}
float textureAt(vec2 p,int t){
  vec2 c=vec2(t&3,t>>2);
  vec2 q=(c+fract(p)*.97916+.01042)*.25;
  return textureGrad(grain,q,dFdx(p)*.24479,dFdy(p)*.24479).x*2.;
}
float shadowTap(vec2 coord,float dist){
  return smoothstep(-.00015,.00015,texture2D(occlusion,coord).x-dist);
}
float sunlit(vec3 p,vec3 n,float nl) {
  float value=clamp(vDirect*1.5-.25,0.,1.);
  if(shadowSize<=0.)return value;
  vec3 q=(shadowMatrix*vec4(p+n*.042,1.)).xyz*.5+.5;
  float border=square(q.xy-.5);
  if(border>.5)return value;
  float bias=.000091+.00027*(1.-nl);
  vec2 d=vec2(.403,.792)/shadowSize;
  float s=shadowTap(q.xy,q.z-bias)*2.;
  s+=shadowTap(q.xy+d.xy,q.z-bias)+shadowTap(q.xy-d.xy,q.z-bias);
  d.x=-d.x;
  s+=shadowTap(q.xy+d.yx,q.z-bias)+shadowTap(q.xy-d.yx,q.z-bias);
  return mix(s/6.,value,smoothstep(.42,.50,border));
}
vec3 reflection(vec3 d,vec3 p){
  vec3 s=atmosphere(d);
  float bend=.015*sin(29.*d.x+4.*p.z)+.031*sin(16.*d.z+2.*p.x);
  vec3 fallback=mix(vec3(.08,.129,.109)*(.86+.14*d.x),s,smoothstep(.018,.114,d.y+bend));
  if(probeMix<.001)return fallback;
  vec2 uv=vec2(atan(d.x,d.z)*.159154943+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989);
  vec3 probe=textureLod(panorama,uv,1.25).rgb;
  return mix(fallback,probe,probeMix*.90);
}
vec3 water(vec3 p,vec3 view,float dist){
  vec2 a=p.xz;
  float t=clock;
  vec2 slope=vec2(.016,.022)*cos(dot(a,vec2(3.1,4.2))-t*4.3);
  slope+=vec2(.019,-.011)*cos(dot(a,vec2(7.1,-4.3))-t*6.1);
  slope+=vec2(.014,.012)*sin(dot(a,vec2(15.4,13.7))+t*8.2);
  slope+=vec2(.006,.019)*cos(dot(a,vec2(27.1,47.7))-t*12.1);
  slope*=1.-.78*smoothstep(9.,104.,dist);
  vec3 n=normalize(vec3(slope.x,1.,slope.y)),r=reflect(-view,n);
  vec3 sky=reflection(r,p);
  if(abs(p.y-mirrorHeight)<.065){
    vec4 u=mirrorMatrix*vec4(p+vec3(slope.x,0.,slope.y)*clamp(.19*dist,.4,6.),1.);
    vec2 uv=.5+.5*u.xy/u.w;
    sky=mix(sky,texture2D(mirror,uv).rgb,1.-smoothstep(.456,.50,square(uv-.5)));
  }
  float f=.021+.979*pow(1.-max(.025,dot(n,view)),5.);
  vec3 c=mix(vec3(.013,.07,.056),vec3(.045,.173,.152),vTint.w*.6+.4*vDirect);
  return mix(c,sky,f*.88+.096)+vec3(1.,.923,.76)*pow(max(dot(r,sun),0.),690.)*3.;
}
void main(){
  vec3 p=vEye+eye, dpdx=dFdx(vEye),dpdy=dFdy(vEye);
  float dist=length(vEye);
  vec3 v=-vEye/max(.01,dist);
  vec3 n=normalize(cross(dpdx,dpdy));
  float nl=clamp(dot(n,sun),0.,1.);
  vec3 albedo=vTint.rgb;
  float ao=vTint.w;
  bool ground=vKind>=8&&vKind<=23;
  bool horizontal=n.y>.65;
  bool pane=vKind==2||vKind==27;
  bool inside=vKind>=25&&vKind<30&&vKind!=27;
  float opacity=1.;
  bool vegetation=vKind==5;
  float rough=.73;
  if(vKind==6||vKind==26||vegetation){
    if(usesSigns==0.)discard;
    vec4 icon=texture2D(signs,vUV);
    if(icon.a<(vegetation?.43:.265))discard;
    albedo*=icon.rgb;
    if(vegetation)nl=.37+abs(dot(n,sun))*.38;
  }
  if(vKind==30){
    bool one=p.z<114.;
    vec2 fuv=one?(p.xz+vec2(220.,41.))/vec2(54.,30.):(p.xz-vec2(-177.,203.))/vec2(30.,45.);
    vec3 strength=vec3(.45,.442,.455);
    if((one?reading>0.:reading<0.)&&square(fuv-.5)<.5){
      vec3 lum=texture2D(floorLamp,fuv).rgb*1.46552;
      strength=mix(strength,lum*lum,1.-smoothstep(.473,.50,square(fuv-.5)));
      vec2 uv=p.xz*(vGrain<2?.76:.274);
      vec2 pattern=(vec2(vGrain&1,vGrain>>1)+.01042+.97916*fract(uv))*.5;
      float yarn=textureGrad(floorWoven,pattern,dFdx(uv)*.48958,dFdy(uv)*.48958).r-.5;
      strength*=1.+clamp(yarn,-.37,.50)*(vGrain<2?1.45:.86);
      if(vGrain<2){
        vec2 cell=p.xz*2.;
        float q=hash(floor(cell));
        float edge=square(fract(cell)-.5);
        float factor=1.+.1*(q-.5)-(.16*smoothstep(.483,.5,edge));
        strength*=mix(1.,factor,1.-smoothstep(2.,7.,dist));
      }else{
        float fres=pow(1.-max(0.,dot(n,v)),5.);
        strength+=vec3(.109,.101,.12)+reflection(reflect(-v,n),p)*(.20+.33*fres);
      }
    }
    gl_FragColor=vec4(shoulder(distanceFog(albedo*strength,dist)),1.);
    #include <colorspace_fragment>
    return;
  }
  if(vKind==31){
    vec2 q=fract(vUV);
    float bay=hash(floor(vUV));
    pane=q.x>.081&&q.x<.919&&q.y>.189&&q.y<.877;
    if(pane){
      if(abs(q.x-.5)<.022||abs(q.y-.718)<.016){albedo*=.19;pane=false;}
      else albedo*=vec3(.664,.822,.873)*(.75+.5*bay);
    }else{
      if(q.y<.049||q.y>.948)albedo*=.52;
      albedo*=vec3(.853,.876,.88);
    }
  }
  if(vKind==24){
    vec2 module=fract(vUV);
    float top=module.y;
    pane=module.x>.116&&module.x<.886&&top>.228&&top<.87;
    if(pane){
      if(abs(module.x-.5)<.014||abs(top-.70)<.014){pane=false;albedo*=.23;}
      else albedo*=.69+.27*hash(floor(vUV));
    }else if(top<.044||top>.9)albedo*=.72;
  }
  if(dist<128.&&vKind!=6&&vKind!=26&&!pane&&!vegetation&&vKind!=4){
    vec2 axis=abs(n.y)>.63?p.xz:abs(n.x)>abs(n.z)?vec2(p.z,-p.y):vec2(p.x,-p.y);
    vec2 freq=vec2(.39);
    if(vGrain==0)freq=vec2(.279);
    if(vGrain==1)freq=vec2(.26);
    if(vGrain==2)freq=vec2(.281);
    if(vGrain==3)freq=vec2(.116);
    if(vGrain==4)freq=vec2(.324);
    if(vGrain==9||vGrain==14)freq=vec2(.52,.26);
    vec2 a=axis*freq;
    float g=textureAt(a,vGrain);
    float fade=1.-smoothstep(68.,128.,dist);
    float patina=textureAt(a*.17+vec2(.48,.18),13);
    albedo*=mix(1.,min(2.05,max(.12,g*g)),(ground?.88:.7)*fade);
    albedo*=mix(1.,patina,.36*fade);
    if(ground&&vKind>=8&&vKind<=10){
      albedo*=vec3(.84,1.17,.982)*(1.03+.28*(patina-1.));
    }
    if(vKind==11||vKind==14||vKind==23)rough=.52;
    if(vKind==12||vKind==16)rough=.92;
    if(vKind==3)rough=.4;
  }
  if(inside){
    vec3 c=albedo*1.06;
    if(vKind==29)c+=reflection(reflect(-v,n),p)*(.08+.14*pow(1.-max(0.,dot(n,v)),5.));
    if(vKind==28){
      if(abs(p.x+183.)<9.1&&abs(p.z+31.)<6.2&&p.y<26.9){
        vec3 panel=p-vec3(-184.966,23.458,-34.326);
        vec2 pitch=vec2(panel.z<panel.x?1.04483:1.02456,.387);
        vec2 q=vec2(max(panel.z,panel.x)-.356,panel.y-1.511);
        vec2 edge=abs(fract(q/pitch)-.5)*pitch;
        float fall=smoothstep(.302,.521,edge.x)*.22+smoothstep(.105,.187,edge.y)*.245;
        float scatter=.055*cos(panel.y*2.124+.916*q.x);
        c=vec3(.947,.872,.757)*(1.+scatter-fall);
      }else c=albedo*vec3(1.33,1.16,.995);
    }
    gl_FragColor=vec4(shoulder(distanceFog(c,dist)),1.);
    #include <colorspace_fragment>
    return;
  }
  float trees=0.;
  if((ground||horizontal||vegetation)&&dist<135.){
    vec2 st=(p.xz-shelf)/128.;
    vec2 bt=(p.xz+vec2(211.62,-46.31))/48.;
    float canopy=texture2D(treeShade,st).r;
    vec2 treeTex=texture2D(banyan,bt).rg;
    float hero=treeTex.r;
    albedo*=mix(vec3(1.),vec3(.46,.45,.41),treeTex.g*(1.-smoothstep(.46,.5,square(bt-.5))));
    trees=max(canopy*(1.-smoothstep(.488,.504,square(st-.5))),hero*(1.-smoothstep(.492,.5,square(bt-.5))));
    trees*=1.-smoothstep(94.,135.,dist);
  }
  float shade=nl>0.?sunlit(p,n,nl):0.;
  float vis=shade*(1.-trees*.95);
  vec3 sunlight=vec3(.956,.842,.664)*nl*vis;
  vec3 fill=mix(vec3(.247,.204,.176),vec3(.372,.464,.56),n.y*.5+.5);
  fill*=mix(.389,1.,ao)*(1.-.158*trees);
  vec3 c=albedo*(sunlight+fill);
  if(vKind==4){
    if(mirrorHeight< -300.)discard;
    c=water(p,v,dist);
  }
  else if(pane||vKind==1){
    vec3 r=reflect(-v,n);
    float f=pow(1.-max(0.,dot(n,v)),5.);
    vec3 refl=reflection(r,p);
    if(pane){
      vec3 glass=vec3(.61,.824,.904);
      vec3 inner=.045*albedo+vec3(.01,.021,.026);
      float level=.8+.14*hash(floor(vec2(dot(p.xz,n.zx),p.y)*.32));
      c=inner*(1.-f)+refl*glass*mix(.265,.83,f)*level*(.43+.57*ao);
      if(vKind==31)c=mix(c,vec3(.089,.141,.174)+albedo*.29,.48+.25*hash(floor(vUV)));
      if(vKind==27&&(p.z<55.?library.x:library.y)>.5){
        opacity=.21+.61*f;
        c=refl*glass*.73+vec3(.029,.048,.043);
      }
    }else c=mix(c,refl*(.22+.62*albedo),.16+.39*f);
    c+=vec3(1.,.942,.832)*pow(max(0.,dot(r,sun)),pane?186.:59.)*vis*.75;
  }
  else if(vKind==7)c+=albedo*.47;
  else if(!vegetation&&dist<86.){
    float spec=pow(max(0.,dot(normalize(sun+v),n)),mix(113.,8.,rough));
    c+=vec3(1.,.91,.78)*spec*vis*(.08-.06*rough);
  }
  gl_FragColor=vec4(shoulder(distanceFog(c,dist)),opacity);
  #include <colorspace_fragment>
}
`
