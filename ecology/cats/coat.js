import {pawMotion} from './motion.js';
// All anatomical coordinates use millimetres in the neutral pose, +Z forward.
import packed from './forms.glb';

export function readForms(T) {
  // This compact local GLB has one quantized position stream and one index
  // stream per part. No textures, scene traversal or asynchronous URL loader.
  const view=new DataView(packed.buffer,packed.byteOffset,packed.byteLength);
  const n=view.getUint32(12,true), bin=28+n;
  const doc=JSON.parse(new TextDecoder().decode(packed.subarray(20,20+n)));
  const forms={};
  for(const part of doc.meshes){
    const {attributes,indices}=part.primitives[0];
    const v=doc.accessors[attributes.POSITION], i=doc.accessors[indices];
    const a=doc.bufferViews[v.bufferView], b=doc.bufferViews[i.bufferView];
    const pos=new Float32Array(v.count*3);
    for(let j=0;j<v.count;j++){
      const q=bin+a.byteOffset+a.byteStride*j;
      for(let k=0;k<3;k++)pos[3*j+k]=view.getInt16(q+2*k,true)*.01;
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(pos,3));
    g.setIndex(new T.BufferAttribute(new Uint16Array(packed.buffer,packed.byteOffset+bin+b.byteOffset,i.count),1));
    g.computeVertexNormals(); forms[part.name]=g;
  }
  return forms;
}

export function noiseMap(T) {
  const a=new Uint8Array(256*256*4);
  for(let i=0,k=9412561;i<a.length;i++){
    k=(Math.imul(1664525,k)+1013904223)>>>0;
    a[i]=(k>>>24);
  }
  const map=new T.DataTexture(a,256,256,T.RGBAFormat);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.magFilter=T.LinearFilter; map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true; map.needsUpdate=true;
  return map;
}

const coatSource=`
uniform sampler2D furNoise;
uniform float lineage,section;
varying vec3 furP;
varying vec3 furN;
float satCat(float t){return clamp(t,0.,1.);}
float spotCat(vec2 p,vec2 d,float r){return 1.-smoothstep(r-1.9,r+1.9,length(p-d));}
float stroke(float d,float w){return 1.-smoothstep(.28*w,w,abs(d));}
vec4 fluffAt(vec2 p){return texture2D(furNoise,p/256.);}
// Tail coordinates are fixed to the arc so the bands follow every flick.
vec3 tailCoat(vec3 p){
  vec3 tan=vec3(.509,.453,.356),dark=vec3(.165,.152,.127);
  if(lineage<.5){tan=vec3(.814,.571,.32);dark=vec3(.462,.255,.117);}
  else if(lineage>3.5){tan=vec3(.41,.378,.331);dark=vec3(.107,.103,.11);}
  else if(lineage>2.5){tan=vec3(.218,.192,.173);dark=vec3(.123,.112,.102);}
  else if(lineage>1.5){tan=vec3(.725,.604,.457);dark=vec3(.51,.362,.236);}
  vec2 q=vec2(64.*p.x,p.y*16.7+p.z*9.4);
  vec4 a=fluffAt(q*vec2(.46,.54)+p.zy*2.9)-.5;
  vec4 b=fluffAt(vec2(58.*p.x,p.z*28.)+a.xy)-.5;
  vec4 fine=fluffAt(vec2(139.*p.x,p.y*54.)+b.xy+q*.4)-.5;
  float band=sin(p.x*47.9+1.6*sin(6.*p.x)+1.2*p.z+.82*p.y+.83*a.g+.6*b.g);
  float pigment=max(smoothstep(.932,.96,p.x),smoothstep(-.61,.91,band));
  vec3 tone=mix(tan,dark,pigment*(.83+.23*b.a));
  if(lineage<.5)tone=mix(tone,vec3(.927,.916,.874),smoothstep(.86,.882,p.x+.034*b.g));
  return pow(tone*(1.+.24*b.y+.48*fine.y+.15*a.y),vec3(2.14));
}
vec3 catCoat(vec3 p,vec3 n){
  bool face=section<.5,orange=lineage<.5,lightCat=lineage>1.5&&lineage<2.5;
  bool tortie=lineage>2.5&&lineage<3.5;
  // Pelt wisps follow the muzzle, the crown, then the spine. Mipmaps suppress
  // residual fur shimmer when the camera pulls back.
  float x=p.x, y=p.y, z=p.z;
  vec3 blend=pow(abs(n),vec3(2.6));
  blend/=max(dot(blend,vec3(1.)),.0001);
  vec2 yz=vec2(z-.37*y,y+.37*z),xz=vec2(z,x),xy=vec2(y,x+.013*y*sin(.027*x));
  float legFur=0.;
  if(face){
    float cx=abs(x);
    // Follow the fur growing away from the bridge and out over the cheek.
    float turn=smoothstep(5.,28.,cx)*(1.-smoothstep(9.,27.,y));
    float a=turn*1.25,ca=cos(a),sa=sin(a);
    xy=vec2(y*ca+cx*sa,cx*ca-y*sa);
    xz=vec2(z-.21*y,x+.21*z);
    yz=vec2(z+.36*y,y-.36*z);
  }else{
    legFur=(1.-smoothstep(79.,153.,y))*smoothstep(43.,78.,abs(z));
    yz+=vec2(2.1*sin(z*.031),4.7*sin(z*.025+y*.019));
    xy.x+=3.1*sin(z*.063);
  }
  vec4 low=fluffAt((p.xy+vec2(.35,-.29)*p.z)*.104)-.5;
  vec2 a=face?vec2(.401,1.7):vec2(.155,1.03);
  vec4 medium=blend.x*fluffAt(yz*a+low.xz)+blend.y*fluffAt(xz*a+low.yx)+blend.z*fluffAt(xy*a+low.zy)-.5;
  vec2 b=a*vec2(1.67,2.103);
  vec4 high=blend.x*fluffAt(yz*b+medium.zw)+blend.y*fluffAt(xz*b+medium.yz)+blend.z*fluffAt(xy*b+medium.xy)-.5;
  if(legFur>.01){
    vec2 leg=vec2(y,z-.08*y);
    float w=legFur*blend.x;
    medium=mix(medium,fluffAt(leg*a+low.xz)-.5,w);
    high=mix(high,fluffAt(leg*b+medium.yz)-.5,w);
  }
  vec4 shortHair=fluffAt((p.xy+p.z*vec2(.915,-.584))*3.42+high.ra*1.87)-.5;
  vec4 mottled=fluffAt((p.xz+vec2(-.61,.19)*p.y)*.047+medium.xy*.21)-.5;
  p+=high.xyz*1.2+medium.xyz*2.1+low.xyz*2.17;
  x=p.x; y=p.y; z=p.z;
  float u=abs(x);
  vec3 tan=vec3(.563,.515,.392),dark=vec3(.148,.138,.123),cream=vec3(.92,.903,.858);
  if(orange){tan=vec3(.811,.565,.33);dark=vec3(.538,.318,.171);}
  if(lightCat){tan=vec3(.732,.617,.459); dark=vec3(.315,.227,.162);}
  if(lineage>3.5&&lineage<4.5){tan=vec3(.409,.381,.333);dark=vec3(.103,.098,.10);}
  float white=0., stripe=0., soften=.0;
  // Separate rings on the feet and bands on the torso.
  if(!face){
    float flank=z*.188+y*.054+1.82*sin(y*.031+z*.024)+1.7*sin(z*.055+x*.019)
                   +low.g*.94+medium.x*.66+2.68*mottled.z+1.04*mottled.r;
    float shoulder=sin(flank)+.44*sin(flank*2.24+.626*mottled.z)+.22*low.b;
    float legs=(1.-smoothstep(54.,128.,y))*smoothstep(32.,75.,abs(z));
    float ankle=sin(y*.204+sin(z*.09+x*.022)*1.14+low.a*1.19+.77*mottled.b);
    float wear=.574+.75*mottled.r+.45*mottled.a+.37*low.x+.28*medium.y;
    wear*=.81+.32*smoothstep(.0,.41,mottled.y+.4*low.z)+.12*sin(y*.042);
    float rib=mix(.51,.99,smoothstep(91.,211.,y));
    stripe=mix(smoothstep(-.37,.86,shoulder)*rib*wear+.103,
               smoothstep(.17,.91,ankle)*(.64+.37*mottled.a+.18*low.g),legs);
    float bib=smoothstep(123.,194.,z-.21*u+low.g*12.);
    stripe*=1.-.71*bib;
    float belly=(1.-smoothstep(94.,162.,y))*(1.-smoothstep(24.,75.,u))*smoothstep(-.24,.76,-n.y);
    soften=.5*bib+.47*belly;
    float spine=smoothstep(159.,242.,y);
    stripe=max(stripe,(.52+.31*low.b)*stroke(u,26.)*spine);
    stripe=max(stripe,(.42+.16*mottled.r)*stroke(u-22.,8.)*spine);
    stripe*=mix(1.,.48,(1.-smoothstep(63.,147.,y))*stroke(x,35.));
    stripe*=1.-.71*(1.-smoothstep(21.,53.,y));
    if(lightCat)stripe*=.28;
    if(orange){
      // The white saddle has three discrete islands and a lower right-hand patch.
      float a=length(vec2((x-24.)*.807,(z+71.)*.67)),b=length(vec2((x-5.)*.775,(z-37.)*.926));
      float c=length(vec2((x+39.)*1.1,(z+23.)*1.25)),d=length(vec2((x-17.),(z-134.)*.99));
      white=1.-(1.-smoothstep(0.,5.,min(min(a-36.,b-35.),min(c-13.,d-18.))+low.x*7.+mottled.g*13.))
                  *smoothstep(65.,91.,y+low.a*11.)*smoothstep(-.31,.18,n.y);
      stripe*=.51;

    }else{
      if(lightCat)white=max(.5*bib,.37*(1.-smoothstep(16.,33.,y)));
      if(!lightCat){
        float neck=y-218.-.0051*x*x-1.74*sin(x*.11)-1.95*low.g;
        stripe=max(stripe,(.694+.36*low.x)*max(stroke(neck,7.),.76*stroke(neck-16.,6.))*smoothstep(125.,159.,z));
        soften*=1.-.79*stripe;
      }
    }
  }else{
    // Crown chevrons, paired cheek lines, the dark tear duct and lighter brows.
    float f=smoothstep(7.,29.,z);
    float eye=length(vec2((u-22.)*.81,y-5.7-.17*(u-22.)));
    float bridge=stroke(u-5.7-.14*(y-15.)+.72*sin(y*.41)+.6*mottled.g,3.07)*smoothstep(6.,16.,y);
    float m=stroke(y-18.-abs(u-6.)*1.15,2.6)*stroke(u,13.)*.78;
    if(lineage>.5&&lineage<1.5){
      float crown=length(vec2(x*1.37,y-26.1));
      m=max(m,max(stroke(crown-7.6,3.31)*.754,stroke(crown,3.83)*.97));
    }
    float cap=max(max(bridge,m),stroke(u-16.-.24*(y-20.)+low.r*2.,3.52)*smoothstep(14.,22.,y));
    cap=max(cap,stroke(u-26.-.48*(y-21.),3.6)*smoothstep(18.,32.,y));
    float eyeLine=(1.-smoothstep(7.15,9.37,eye))*f;
    float cheek=stroke(y-5.9-.071*(u-31.)-.016*(u-31.)*(u-31.),2.4)*smoothstep(24.,31.,u);
    cheek=max(cheek,stroke(y+5.5-.25*(u-31.)+1.84*sin(u*.155),3.51)*smoothstep(21.,32.,u));
    cheek=max(cheek,stroke(y+14.7-.18*(u-30.)+1.74*mottled.x,3.25)*smoothstep(26.,36.,u));
    cheek*=.81+.52*mottled.g+.28*low.x;
    float nose=stroke(y-1.34*(u-14.),1.83)*smoothstep(4.,13.,u)*(1.-smoothstep(15.,23.,u));
    stripe=mix(.54*smoothstep(.29,.86,sin(.26*x+.015*y*z+low.a)),max(max(cap,eyeLine),max(nose,cheek)),f);
    stripe*=.79+.22*medium.r+.29*mottled.g;
    if(lightCat)stripe*=.64;
    float snout=stroke(u-10.-.16*y,2.37)*smoothstep(-19.,-8.,y)*(1.-smoothstep(0.,7.,y));
    stripe=max(stripe,.51*snout);
    stripe=max(eyeLine*.93,stripe);
    soften=f*max(.32*stroke(eye-10.4,3.51),.43*stroke(y-15.-.29*(u-20.),4.06));
    soften=max(soften,stroke(u,9.5)*f*.21);
    if(orange)stripe*=.71;
    float chin=(1.-smoothstep(-25.,-11.,y+.148*u))*smoothstep(22.,47.,z);
    white=satCat(chin*.85+(1.-smoothstep(-31.,-21.,y))*smoothstep(14.,34.,z));
    if(orange){
      white=max(white,f*(1.-smoothstep(-9.1,-5.,y+4.*sin(u*.106)+low.r*4.)));
      white=max(white,smoothstep(.6,4.2,8.1-.27*y-u+low.y*3.)*f);
      white=max(white,(1.-smoothstep(-26.,-14.,y))*smoothstep(24.,39.,u));
    }
    white*=1.-eyeLine;
  }
  vec3 c=mix(tan,dark,satCat(stripe*.99));
  c=mix(c,cream,soften);
  c=mix(c,cream,white);
  if(tortie){
    float mottling=low.r+.57*low.g+.37*medium.x+.1*high.y;
    float warm=smoothstep(.183,.53,mottling+.164*sin(.076*z+.052*x));
    if(face){
      float side=smoothstep(-.9,1.5,4.67-abs(x+3.-.085*y)+mottling*5.8);
      float eyeBlaze=spotCat(p.xy,vec2(-21.,16.),10.)+.73*spotCat(p.xy,vec2(15.,21.),5.);
      float blaze=1.-smoothstep(-.48,.84,abs(x+5.+.1*y)+18.*mottling-8.);
      warm=max(warm*.69,smoothstep(.21,.89,side+eyeBlaze+1.19*mottling+.49*smoothstep(3.,23.,-x)+.38*blaze)*smoothstep(13.,38.,z));
    }
    c=mix(vec3(.223,.202,.186),vec3(.794,.552,.343),warm);
    c*=1.-.29*stripe;
  }
  float variance=orange ? .68+(.37-.35*white):1.;
  float grain=1.+variance*(.128*low.x+.251*medium.y+.437*high.z+.328*shortHair.x+.076*mottled.x);
  if(face){
    float lip=stroke(y+33.3+3.2*smoothstep(0.,7.,u)-1.43*smoothstep(14.,19.,u),1.05);
    grain*=1.-.445*lip*smoothstep(43.,52.,z)*(1.-smoothstep(11.,19.,u));
  }
  if(!orange&&!tortie){
    grain*=.95+.12*low.z+.16*medium.z+.37*high.x;
    c=mix(c,cream,satCat((.56*high.x+.58*medium.a+.4*shortHair.r-.26)*.475));
  }
  float ambient=face?mix(.85,1.,smoothstep(-45.,5.,y)):mix(.76,1.,smoothstep(1.,51.,y));
  return pow(max(c*grain*ambient,vec3(.006)),vec3(2.14));
}
`;
// The depth pass and the pads use the same deformation as the body.
const advance=`    #include <begin_vertex>
    if (section>.5 && section<1.5) {
      float w=smoothstep(42.,143.,position.y);
      transformed.x += .022*position.x*stride.z*w;
      transformed.y += (stride.z+stride.w)*w;
      if (stride.y>.001){
        float fore=step(0.,position.z);
        float leg=(1.-smoothstep(34.,169.,position.y))*smoothstep(21.,74.,abs(position.z));
        // Keep the belly between the fore and hind limbs while they swing.
        leg*=mix(1.,smoothstep(5.,41.,abs(position.x)),smoothstep(68.,131.,position.y));
        vec2 paw=pawMotion(stride.x,fore,step(0.,position.x));
        float knee=1.-smoothstep(.0,51.,abs(position.y-90.));
        transformed.z+=leg*paw.x*stride.y+(1.-2.*fore)*knee*leg*paw.y*.36*stride.y;
        transformed.y+=leg*paw.y*stride.y;
        transformed.x+=leg*sign(position.x)*stride.y*.153*paw.y;
        transformed.x+=.96*sin(6.28318531*stride.x)*stride.y*w;
      }
    }`;
function skin(shader,drive,section,coated){
  shader.uniforms.stride=drive;
  shader.uniforms.section={value:section};
  let at='';
  if(coated){
    at=section===2?'furP=vec3(uv.x,cos(uv.y),sin(uv.y));':'furP=position;';
    at+='furN=normal;';
  }
  const vary=coated?'varying vec3 furP; varying vec3 furN;':'';
  shader.vertexShader=pawMotion+vary+' uniform vec4 stride; uniform float section;\n'+
    shader.vertexShader.replace('#include <begin_vertex>',advance+at);
}
export function deform(material,drive){
  material.onBeforeCompile=s=>skin(s,drive,1,false);
  material.customProgramCacheKey=()=> 'eco-cat-gait';
  return material;
}
export function coat(T,map,lineage,section,drive) {
  const material=new T.MeshStandardMaterial({name:'校猫 · 短毛',roughness:.89,metalness:0});
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{furNoise:{value:map},lineage:{value:lineage}});
    skin(s,drive,section,true);
    const pigment=section===2?'tailCoat(furP)':'catCoat(furP,normalize(furN))';
    s.fragmentShader=coatSource+s.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb*='+pigment+';');
  };
  material.customProgramCacheKey=()=> section===2?'eco-cat-tail':'eco-cat-coat';
  return material;
}
