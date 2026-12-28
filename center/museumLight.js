import {shade} from './museumShadow.js';
import {acquire,transfer} from './museumSamples.js';
import * as T from 'three';
import {seedRand} from './kit.js';
export function galleryMaterials(k,G){
 const wall=k.mm.museumWall=k.mm.solid.clone(),metal=k.mm.museumMetal=k.mm.alum.clone();
 Object.assign(wall,{roughness:.833,metalness:.016,envMapIntensity:.298});
 Object.assign(metal,{roughness:.485,metalness:.213,envMapIntensity:.431});
 k.mm.museumArt=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.259,metalness:.218,envMapIntensity:.396});
 const m=k.mm.museumStone=k.mm.tile.clone();
 m.color.setRGB(1.692,1.631,1.674);
 Object.assign(m,{roughness:.701,metalness:.064,envMapIntensity:.225,map:null,normalMap:null});
 if(k.rawBake||typeof document==='undefined')return;
 const c=document.createElement('canvas');c.width=c.height=512;
 const ctx=c.getContext('2d'),img=ctx.createImageData(512,512),r=seedRand(239);
 for(let i=0;i<512*512;i++){
  const x=i%512,z=Math.floor(i/512);
  const sub=4*Math.sin(x*.049+Math.sin(z*.061))+2.5*Math.cos(x*.073-z*.17)+1.11*Math.cos(x*.252+z*.43);
  const q=229+sub+(r()-.5)*38+(r()-.5)*17;
  img.data[i*4]=q;img.data[i*4+1]=q-.5;img.data[i*4+2]=q-.7;img.data[i*4+3]=255;
 }
 ctx.putImageData(img,0,0);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=5;
 m.map=map;m.bumpMap=map;m.bumpScale=.00101;
}
export function lightExhibition(k){
 if(!k.bakedTextures||!k.museum)return;
 const G=k.museum,n=G.lamps.length;
 const P=[],V=[],direct=acquire(k);
 if(G.shadow)k.bakedTextures.push(G.shadow);
 for(const [x,y,z,r,energy,cut,exp,w,dx,dy,dz,b]of G.lamps){
  P.push(new T.Vector4(x,y,z,energy));V.push(new T.Vector4(dx,dy,dz,exp));
 }
 const split=G.lamps.findIndex(v=>v[11]>4),U={mPower:{value:P},mFactor:{value:V},mScreen:G.photo,mGround:{value:k.ground},mCasters:{value:G.shadow}};
 const header='uniform vec4 mPower['+n+'],mFactor['+n+'];uniform float mScreen,mGround;\n';
 const lights=`
   vec3 mp=vCWorld-vec3(0.,mGround,0.);
   if(mp.z<44.98&&mp.z>18.72&&mp.y>0.01&&mp.y<9.67&&mp.x>-277.55&&mp.x< -263.56){
    bool up=mp.y>4.9;
    float height=mp.y-(up?5.:.058);
    float outside=smoothstep(34.72,38.41,mp.z);
    float projection=up?clamp(mScreen,0.,1.):0.;
    float wash=.92+.22*projection;
    vec3 litWall=vec3(0.),ray=mix(vec3(1.,.914,.82),vec3(.858,.942,1.),.57);
    vec3 gleam=vec3(0.);
    vec3 toEye=normalize(cameraPosition-vCWorld);
    float mOcc=1.;
    bool mCached=false;
    // receiver-integral
    if(!mCached)for(int idx=(up?${split}:0);idx<(up?${n}:${split});idx++){
      vec4 beam=mPower[idx],dir=mFactor[idx];
      vec3 delta=beam.xyz-mp;
      float d2=dot(delta,delta);
      if(d2>57.||delta.y<.033)continue;
      vec3 l=delta*inversesqrt(d2+.0000004);
      float hit=max(dot(cN,l),0.),f=dot(-l,dir.xyz);
      if(f<.57||hit<.001)continue;
      float e=beam.w*exp(-dir.w*max(.0,1.-f))*(1.-d2/72.)/(.34+d2);
      litWall+=ray*hit*e;
      #ifdef MUSEUM_SPECULAR
        vec3 h=normalize(l+toEye);
        gleam+=vec3(1.,.943,.874)*pow(max(0.,dot(cN,h)),61.)*.246*hit*e;
      #endif
    }
    // moving-art
    float inner=(.271+outside*.689)*mOcc;
    float base=(up?.135:.192)*(1.-outside)*(.9+.113*max(0.,cN.y));
    float occlusion=(.586+.414*vis)*mOcc;
    vec3 screen=vec3(.054,.117,.183)*projection*exp(-max(.0,mp.z-21.4)*.213)*(1.-smoothstep(1.1,4.3,abs(mp.x+269.1)));
    vec3 indirect=base*vec3(.957,.949,1.)+screen;
    float power=(up?.794:.921)*wash;
    totalEmissiveRadiance=totalEmissiveRadiance*inner+diffuseColor.rgb*occlusion*(indirect+litWall*power)+gleam;
    reflectedLight.indirectDiffuse*=inner;
    reflectedLight.indirectSpecular*=inner;
   }
 `;
 for(const key of ['museumWall','museumMetal','museumStone','museumArt','galleryPrint']){
  const m=k.mm[key],prior=m.onBeforeCompile,cache=m.customProgramCacheKey(),spec=['museumMetal','museumArt'].includes(key);
  const ids=direct?transfer(key):'';
  m.onBeforeCompile=(s,r)=>{
   prior.call(m,s,r);if(!s.fragmentShader.includes('vec3 cN='))return;
   Object.assign(s.uniforms,U);if(ids)s.uniforms.mDirect={value:direct};
   s.fragmentShader=header+(ids?'uniform sampler2D mDirect;uniform sampler2D mCasters;\n':'')+(spec?'#define MUSEUM_SPECULAR\n':'')+s.fragmentShader.replace('vec3 totalDiffuse =',lights.replace('// receiver-integral',ids).replace('// moving-art',ids?shade:'')+'\nvec3 totalDiffuse =');
  };
  m.customProgramCacheKey=()=>cache+'-museum'+spec+n+(ids?key:'');
 }
}

