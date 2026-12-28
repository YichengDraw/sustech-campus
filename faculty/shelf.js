// Geometry comes from the two tiers of the front case. The copper and glass
// are part of the original case. uv.x selects a finish, uv.y holds visibility
// baked from the two strip lights and the geometry on the tray.
import {D} from '../src/base.js';
const shared='varying vec3 rollP, rollFront, rollBack, rollShape; varying vec2 rollData;\n';
const grain=`
 float rollHash(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.123,.143,.107));
   q+=dot(q,q.zyx+33.33);
   return fract((q.x+q.z)*q.y);
 }
 float rollNoise(vec2 v){
   vec2 f=fract(v),i=floor(v);f=f*f*(3.-2.*f);
   return mix(mix(rollHash(i),rollHash(i+vec2(1,0)),f.x),
       mix(rollHash(i+vec2(0,1)),rollHash(i+vec2(1)),f.x),f.y);
 }
`;
const detail=`
 vec4 lattice(vec4 i){
   vec4 q=fract(i);
   q*=q+31.32;
   return fract(q*(q+q));
 }
 float puffNoise(vec3 p){
   const vec3 dx=vec3(.10313,.13579,.15719);
   float h=dot(floor(p),dx);
   vec3 u=fract(p);
   u=u*u*(3.-2.*u);
   vec4 w=h+vec4(0.,dx.x,dx.y,dx.x+dx.y);
   vec4 n=mix(lattice(w),lattice(w+dx.z),u.z);
   return mix(mix(n.x,n.y,u.x),mix(n.z,n.w,u.x),u.y);
 }
`;
const finish=`
  float pastry=floor(rollData.x*255.+.5),lamp=rollData.y;
  vec2 p=rollP.xz+rollP.y*vec2(.565,.853);
  float fine=puffNoise(rollP*845.);
  float crumb=puffNoise(rollP*306.);
  float mottle=puffNoise(rollP*95.);
  float roast=puffNoise(rollP*31.);
  float grit=fine-.5+.71*(crumb-.5);
  float rough=.625,bump=.000113;
  vec2 top=rollShape.xy*2.-1.;
  float crown=rollShape.z;
  float drape=0.;
  float noiseLine=(mottle-.5)*.081+(crumb-.5)*.013;
  vec3 dough=diffuseColor.rgb;
  if(pastry<1.5){
    // Transparent, wrinkled baking paper above narrow honey-coloured slats.
    float line=rollP.x*21.3;
    float slat=rollHash(vec2(floor(line),0.));
    float seam=1.-smoothstep(.015,.046+fwidth(line),abs(fract(line)-.5));
    float fibre=rollNoise(p*vec2(1181.,32.6));
    float fold=rollNoise(p*vec2(211.,17.8)+mottle*.57);
    float wax=.164+.77*smoothstep(.277,.808,roast+.43*(fold-.5));
    dough=mix(vec3(.628,.324,.107)*(.77+.34*slat+.542*(fibre-.5))*(1.-.683*seam),vec3(.874,.777,.619),wax);
    dough*=(.731+.276*fold+.272*grit)*mix(.644,1.,smoothstep(.192,.712,lamp));
    rough=.45;bump=.000108;
  }else if(pastry==2.){
    // Speckled sugar cap over the round bun.
    dough*=vec3(1.012,1.114,.974)*(.969+.321*grit+.177*(mottle-.4));
    dough*=1.-.245*smoothstep(.694,.821,crumb-.14*(fine-.5));
    // Sugary topping, with thin toasted seams on the overhanging rim.
    float u=atan(top.y,top.x);
    float groove=pow(max(0.,cos(7.*u+1.45*crown+2.82*noiseLine)),5.);
    float foot=smoothstep(.216,.325,crown+.59*noiseLine);
    float crust=1.-.448*groove*(1.-smoothstep(.533,.873,crown));
    dough=mix(vec3(.895,.68,.314),dough*crust,foot);
    rough=.377+.36*grit;bump=.000189;
  }else if(pastry==4.){
    float flour=smoothstep(.311,.782,.462*roast+.285*mottle+.193*crumb+.16*fine);
    dough=mix(dough,vec3(.51,.473,.408),flour*flour*.463*smoothstep(.17,.965,fine));
    float score=abs(fract(1.39*top.x+.33*top.y+noiseLine+.137)-.5);
    dough*=1.-.702*(1.-smoothstep(.018,.062,score))*smoothstep(.532,.928,crown);
    dough*=.874+.402*grit;rough=.85;bump=.000186;
  }else if(pastry==6.){
    float holes=smoothstep(.704,.876,.61*crumb+.39*fine);
    dough*=(1.-.598*holes)*(.997+.215*grit+.13*(roast-.49));
    rough=.86;bump=.000159;
  }else if(pastry==7.||pastry==11.){
    // Small amber blisters coalesce into caramel streaks under the broiler.
    float skin=puffNoise(rollP*17.5+vec3(.17,.38,.91));
    float burn=.433*roast+.31*mottle+.172*crumb+.071*fine+.112*skin;
    float crust=smoothstep(.459,.711,burn);
    dough=mix(dough*vec3(1.181,1.349,1.124),vec3(.402,.117,.01),crust);
    dough=mix(dough,vec3(.053,.011,.002),smoothstep(.626,.732,burn));
    dough*=.909+.267*grit+.123*(mottle-.52);
    rough=.311+.29*crust;bump=.000134;
  }else if(pastry==3.||pastry==12.||pastry==13.){
    float seam=smoothstep(.525,.876,mottle+.38*(crumb-.5));
    dough*=vec3(1.044,1.151,1.145)*(.957+.339*grit+.37*(roast-.5));
    if(pastry==13.)dough=mix(dough,vec3(.74,.222,.056),.427*seam);
    if(pastry==3.||pastry==13.){
      // Stripes follow the baked surface parameterisation. Feathered edges
      // keep them attached when the loaf is seen from a shallow angle.
      float scatter=rollNoise(rollP.xz*5.377);
      float u=top.x-.213*top.y+.051*sin(5.2*top.y+roast)+.46*noiseLine+.321*(scatter-.45);
      float grid=pastry==3.?3.63:2.88;
      float line=abs(fract(u*grid+.519)-.5);
      float width=(.016+.038*roast+.019*(fine-.45))*(.64+.41*crown);
      float aa=fwidth(u)*grid*.59;
      drape=(1.-smoothstep(width-aa,width+aa+.009,line))*smoothstep(.298,.575,crown+5.*noiseLine+.223*(scatter-.5));
      drape*=1.-smoothstep(.597,.846,abs(top.x));
      vec3 sauce=pastry==3.?vec3(.199,.023,.005):vec3(.488,.179,.035);
      dough=mix(dough,sauce*(.82+.46*mottle),drape);
      float crease=1.-smoothstep(.019,.102,abs(fract(top.x*1.53+.293*top.y+.387+noiseLine)-.5));
      dough*=1.-crease*smoothstep(.624,.941,crown)*.217;
      if(pastry==3.){
       float split=abs(crown-.325-.035*sin(6.43*top.x+.57)-.59*noiseLine);
       dough*=1.-(1.-smoothstep(.012,.06,split))*.348;
       dough*=mix(vec3(.69,.573,.432),vec3(1.),smoothstep(.23,.54,crown+noiseLine));
       dough+=vec3(.078,.048,.022)*smoothstep(.95,.99,1.-split);
      }else{
       float joint=abs(fract(1.197*top.y+.178*cos(6.*top.x+scatter)+noiseLine*1.7)-.5);
       dough=mix(dough,vec3(.378,.094,.021),.558*(1.-smoothstep(.022,.096,joint))*smoothstep(.562,.774,crown));
      }
    }
    rough=.379+.174*grit-drape*.128;bump=.000177;
  }else{
    rough=.63;
  }
  float strength=.097+.838*lamp;
  diffuseColor.rgb=dough*strength;
`;
const strips=`
  vec3 eyeR=normalize(vViewPosition);
  float frontR=max(dot(normal,normalize(eyeR+normalize(rollFront))),0.);
  float backR=max(dot(normal,normalize(eyeR+normalize(rollBack))),0.);
  float polish=1.-rough;
  vec2 sparkle=pow(vec2(frontR,backR),vec2(27.+195.*polish));
  float specularR=dot(sparkle,vec2(.78,1.322))*(.043+2.23*polish*polish*polish);
  totalEmissiveRadiance+=lamp*(diffuseColor.rgb*vec3(.759,.657,.411)+vec3(1.,.911,.767)*specularR);
`;
const directions=`
 rollP=position;
 rollData=uv;
 rollShape=crumbShape;
 float high=position.y<1.?1.083:1.564;
 mat3 spin=mat3(modelViewMatrix);
 #ifdef USE_INSTANCING
 spin*=mat3(instanceMatrix);
 #endif
 rollFront=spin*vec3(-.148,high-position.y,.258-position.z);
 rollBack=spin*vec3(.086,high-position.y,-.043-position.z);
`;
const micro=`
 // Tangent-independent relief in display space. Reduce sheen at grazing angles
 // where the finest crumbs are smaller than one pixel.
 vec3 dxR=dFdx(-vViewPosition),dyR=dFdy(-vViewPosition);
 vec3 rX=cross(dyR,normal),rY=cross(normal,dxR);
 float detR=dot(dxR,rX);
 float reliefR=(grit*bump+.00019*drape)*(1.-smoothstep(.0016,.0041,max(length(dxR),length(dyR))));
 vec3 slopeR=dFdx(reliefR)*rX+dFdy(reliefR)*rY;
 normal=normalize(normal-sign(detR)*slopeR/max(1e-10,abs(detR)));
`;
export function stockShelf(k,c){
 const raw=D.data?.['faculty-loaves.bin'];
 if(!raw)return false;
 const {T}=k;
 const bytes=raw.byteOffset===0?raw:raw.slice();
 const n=new Uint32Array(bytes.buffer,0,2),v=n[0],tri=n[1];
 const g=new T.BufferGeometry();
 const p=new Int16Array(bytes.buffer,8,3*v);
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(p,n=>n*.00005),3));
 g.setAttribute('normal',new T.BufferAttribute(new Int8Array(bytes.buffer,8+6*v,3*v),3,true));
 const rgb=bytes.subarray(8+9*v,8+12*v);
 const lut=Float32Array.from({length:256},(_,j)=>j<11?j/3294.6:((j/255+.055)/1.055)**2.4);
 g.setAttribute('color',new T.BufferAttribute(Float32Array.from(rgb,n=>lut[n]),3));
 g.setAttribute('uv',new T.BufferAttribute(bytes.subarray(8+12*v,8+14*v),2,true));
 g.setAttribute('crumbShape',new T.BufferAttribute(bytes.subarray(8+14*v+6*tri),3,true));
 g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer,8+14*v,3*tri),1));
 const m=k.mat.shelfStock=new T.MeshStandardMaterial({name:'公寓 · 麦香屋新鲜面包',vertexColors:true,metalness:0,roughness:.52});
 m.customProgramCacheKey=()=>'faculty-loaves-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader=shared+'attribute vec3 crumbShape;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+directions);
  s.fragmentShader=shared+grain+detail+s.fragmentShader
   .replace('#include <color_fragment>','#include <color_fragment>\n'+finish)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=rough;')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+micro)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+strips);
 };
 c.shape(g,0,0,0,1,1,1,0xffffff,'shelfStock');
 return true
}
