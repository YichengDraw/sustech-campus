// VR 17, north gallery of the Core Labs. Leave the geometry, chart UVs and
// direct sunlight in place. All dimensions below are in the local frame.
function castFinish(T){
 // A tile of irregular render aggregate. RG store height gradients, B the
 // fine pits. Filtered mip levels let the roughness disappear at distance.
 const size=256,mask=size-1,n=size*size,h=new Float32Array(n);
 let state=173891;
 const rnd=()=>((state=Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
 for(let i=0;i<n;i++)h[i]=(rnd()-.5)*.29;
 for(let j=0;j<4930;j++){
   const x=rnd()*size,y=rnd()*size,r=.68+2.44*rnd()**1.82,a=.41+rnd()*.95;
   for(let v=Math.floor(y-r);v<=y+r;v++)for(let u=Math.floor(x-r);u<=x+r;u++){
     const z=1-((x-u)**2+(y-v)**2)/(r*r);
     if(z>0)h[(u&mask)+(v&mask)*size]+=a*Math.sqrt(z)
   }
 }
 const rgba=new Uint8ClampedArray(n*4);
 for(let i=0;i<n;i++){
   const x=i&mask,y=i-x;
   rgba[i*4]=127.5+97*(h[y+((x-1)&mask)]-h[y+((x+1)&mask)]);
   rgba[i*4+1]=127.5+97*(h[(i-size)&(n-1)]-h[(i+size)&(n-1)]);
   rgba[i*4+2]=127.5+(rnd()-.5)*163-69*(h[i]-.51);
   rgba[i*4+3]=255
 }
 const tex=new T.DataTexture(new Uint8Array(rgba.buffer),size,size);
 tex.name='检测中心 · 粗粒面层';tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex
}
const plaster=`
 // Lime render on the pier and landings; paint on the sloping stringers.
 bool lfLeaf=vColor.g>vColor.r*1.16&&vColor.g>vColor.b*1.70&&lf.x>37.19;
 bool lfPier=lf.x>38.85&&vColor.r>1.7*vColor.g&&vColor.g>4.*vColor.b;
 bool lfCore=abs(lf.x-24.68)<.16&&vColor.r>2.6*vColor.g;
 bool lfWall=abs(abs(lf.z)-6.20)<.18&&lf.x>23.8&&lf.x<47.73;
 float lfUp=max(0.,lfN.y);
 float lfFace=smoothstep(-.71,-.14,lfN.y);
 vec2 lfUV=abs(lfN.x)>.64?lf.zy:(abs(lfN.z)>.64?lf.xy:lf.xz);
 vec3 lfG=texture2D(lfBump,lfUV*1.34).rgb-.5;
 float lfS=texture2D(lfBump,lfUV*vec2(.527,.074)).b-.5;
 float lfStrength=.025;
 if(lf.z< -6.39&&lf.x>37.22&&lf.x<39.30){
   diffuseColor.rgb*=mix(.47,1.21,smoothstep(-8.25,-6.37,lf.z));
 }else if(lfLeaf){
   vec3 lfBand=vec3(2.85,2.91,3.75)+vec3(.52,.52,.49)*lfUp;
   float lfInner=smoothstep(39.37,40.56,lf.x)*(1.-smoothstep(42.05,42.64,lf.x));
   diffuseColor.rgb*=mix(vec3(.91,.96,.91),lfBand,lfFace)*mix(1.,.228,lfInner);
   diffuseColor.rgb*=1.+lfS*.241;
   lfStrength=.386;
   // Narrow shadow roll at the joint between the green wall and stone.
   if(lf.x<39.13)diffuseColor.rgb*=1.-.13*(1.-smoothstep(.014,.114,abs(lf.z+3.667)));
 }else if(lfPier){
   float lfRise=smoothstep(4.36,6.71,lf.y);
   float lfSky=max(-lfN.x,0.)*smoothstep(-4.47,-4.355,lf.z);
   lfSky*=.89+.11*(1.-smoothstep(-3.85,-3.66,lf.z));
   diffuseColor.rgb*=mix(vec3(.438,.39,.33),vec3(2.08,2.04,2.43)+lfRise*vec3(1.33,1.79,4.72),lfSky);
   lfStrength=.709;
 }else if(lfCore){
   float lfSky=smoothstep(.22,14.,lf.y);
   diffuseColor.rgb*=mix(vec3(1.98,1.73,2.04),vec3(4.29,4.11,6.61),lfSky);
   diffuseColor.rgb*=1.+.17*lfS;
   lfStrength=.17;
 }else if(lfWall){
   float lfBay=smoothstep(23.94,27.45,lf.x)*(1.-smoothstep(38.7,42.6,lf.x));
   lfBay*=smoothstep(1.87,3.34,lf.y);
   float lfCove=1.-smoothstep(5.62,8.47,lf.y)+smoothstep(9.03,10.66,lf.y);
   diffuseColor.rgb*=mix(vec3(.276,.239,.236),vec3(1.66,1.68,1.94),lfBay*(.22+.78*lfCove));
   lfStrength=.203;
 }else if(abs(abs(lf.z)-4.49)<.14&&lf.x<39.2){
   bool lfLip=lfN.y>.9&&lf.z<0.&&lf.x>37.29&&lf.y<3.138;
   diffuseColor.rgb*=lfLip?vec3(.646,.791,.925):mix(vec3(.62),vec3(1.57,1.62,1.68),lfFace);
   diffuseColor.rgb*=1.+lfS*.151;
 }
 diffuseColor.rgb*=max(.42,1.+lfStrength*(lfG.y-.47*lfG.x+.42*lfG.z));
 lfGrain=lfStrength*lfG.xy;
`;
const floorFinish=`
 bool lfNorth=lfN.y>-.12&&lf.z< -6.30&&abs(lf.x-38.259)<.86;
 if(lfN.y>.72||lfNorth){
   vec3 lfGr=texture2D(lfBump,lf.xz*.72).rgb-.5;
   vec3 lfCool=vec3(.802,.977,1.147);
   bool lfStep=abs(vColor.r-.319)<.006&&lf.x>37.29&&lf.x<42.74;
   if(lfNorth){
     // Stair to the quiet north mezzanine, fading into the stair enclosure.
     lfCool*=mix(.575,2.19,smoothstep(-8.61,-7.14,lf.z));
   }else if(lfStep){
     lfCool*=lf.x<39.09?vec3(2.43,2.49,2.46):vec3(1.36);
   }else{
     float lfE=smoothstep(37.68,41.26,lf.x)*smoothstep(2.9,5.12,-lf.z);
     float lfDoor=1.-smoothstep(43.17,48.01,lf.x);
     lfCool*=1.-.70*lfE*lfDoor;
     // Reflect the east portal onto the polished strip of the north hall.
     // Project the reflected ray to the window plane and soften frame shadows
     // using the level/width of the three real glass panels from lab.js.
     if(lfE>0.&&abs(lf.y-3.1)<.017){
       vec3 ray=normalize(sciP-scLocalOf(cameraPosition-scRoot));
       ray.y=-ray.y;
       ray.yz+=lfGr.xy*.104;
       vec3 hit=lf+ray*clamp((47.843-lf.x)/max(ray.x,.035),0.,29.);
       vec2 aperture=smoothstep(vec2(-6.32,3.13),vec2(-5.17,3.67),hit.zy)*
                     (1.-smoothstep(vec2(-3.25,9.01),vec2(-2.54,9.84),hit.zy));
       float post=abs(fract((hit.z+6.233)/1.178+.5)-.5);
       float bar=min(abs(hit.y-4.287),abs(hit.y-5.732));
       float mullion=(.674+.326*smoothstep(0.,.154,post))*(.761+.239*smoothstep(.02,.224,bar));
       float grazing=clamp(1.-ray.y,0.,1.);
       lfSpec=aperture.x*aperture.y*lfE*mullion*(1.-sciNight)*smoothstep(.49,.89,ray.x)*(.021+.252*grazing*grazing*grazing*grazing);
     }
     lfCool*=1.+.11*smoothstep(.34,4.3,37.62-lf.x);
   }
   float lfSkirt=1.-.15*smoothstep(5.855,6.22,abs(lf.z));
   float lfPatch=texture2D(lfBump,lf.xz*.083).b-.5;
   diffuseColor.rgb*=lfCool*lfSkirt*(1.+lfGr.z*.072+lfPatch*.081);
   lfGrain=lfGr.xy*.051;
 }
`;
const trim=`
 if(lf.x>39.08&&lf.x<42.68&&abs(lf.z)<1.74&&vColor.b>.46){
   diffuseColor.rgb*=vec3(.60,.67,.76);
 }else if(lf.x>37.31&&lf.x<39.08){
   if(abs(lf.z)<4.14&&lf.y<3.12&&vColor.b>.46)diffuseColor.rgb*=vec3(.441,.537,.653);
   if(lf.z< -6.30&&lf.z> -11.89&&lf.y<6.61)diffuseColor.rgb*=vec3(.778,.92,1.101)*(.51+.49*smoothstep(-8.74,-7.28,lf.z));
 }
`;
const bars=`
 if(abs(lf.z)<4.63&&lf.x>24.93&&lf.x<42.69&&vColor.b<.143){
   float cap=smoothstep(.69,.89,lfN.y);
   vec2 uv=abs(lfN.z)>.64?lf.xy:lf.xz;
   vec3 grain=texture2D(lfBump,uv*vec2(.83,2.51)).rgb-.5;
   diffuseColor.rgb*=mix(vec3(.23,.192,.161),vec3(6.27,5.23,4.19)+vec3(4.66,4.66,4.66)*smoothstep(2.89,3.79,lf.y)*(1.-smoothstep(37.35,39.22,lf.x)),cap);
   diffuseColor.rgb*=1.+grain.b*(.08+.298*cap);
   lfGrain=grain.xy*.076;
   lfSteel=mix(.64,.32,cap);
 }
`;
export function installLabFinish(k){
 const bump=castFinish(k.T);
 for(const [key,body] of Object.entries({lime:plaster,paint:plaster,stone:floorFinish,edge:trim,rail:bars,metal:bars})){
  const m=k.mat[key],old=m.onBeforeCompile,cache=m.customProgramCacheKey();
  m.onBeforeCompile=(s,r)=>{
   old.call(m,s,r);
   if(!s.fragmentShader.includes('varying vec3 sciP;'))return;
   s.uniforms.lfBump={value:bump};
   const code=`
    vec3 lf=sciP-vec3(0.,0.,-39.56);
    vec3 lfN=scLocalOf(inverseTransformDirection(normalize(vNormal),viewMatrix));
    vec2 lfGrain=vec2(0.);
    float lfSteel=0.;
    float lfSpec=0.;
    if(lf.x>23.53&&lf.x<47.84&&lf.z<6.43&&lf.y>-.11&&lf.y<17.13&&
        (lf.z> -6.43||(abs(lf.x-38.259)<1.05&&lf.z> -12.09))){
      vec3 lfOriginal=diffuseColor.rgb;
      ${body}
      float lfWeight=smoothstep(23.53,24.62,lf.x)*(1.-smoothstep(45.08,47.84,lf.x));
      lfWeight*=1.-smoothstep(8.05,11.23,-lf.z);
      lfWeight*=1.-.45*sciNight;
      diffuseColor.rgb=mix(lfOriginal,diffuseColor.rgb,lfWeight);
      lfGrain*=lfWeight;lfSpec*=lfWeight;
    }
   `;
   const normal=`
    if(dot(lfGrain,lfGrain)>0.){
     vec3 lfT=abs(lfN.x)>.64?vec3(0.,0.,1.):vec3(1.,0.,0.);
     vec3 lfB=abs(lfN.y)>.64?vec3(0.,0.,1.):vec3(0.,1.,0.);
     vec3 lfV=lfT*lfGrain.x+lfB*lfGrain.y;
     lfV.xz=vec2(dot(lfV.xz,scAxis),dot(lfV.xz,vec2(-scAxis.y,scAxis.x)));
     normal=normalize(normal+mat3(viewMatrix)*lfV);
    }
   `;
   s.fragmentShader='uniform sampler2D lfBump;\n'+s.fragmentShader
     .replace('#include <color_fragment>','#include <color_fragment>\n'+code)
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(lfSteel>0.)roughnessFactor=lfSteel;')
     .replace('#include <opaque_fragment>','if(lfSteel>.5)outgoingLight*=.67;outgoingLight+=vec3(.822,.957,1.)*lfSpec;\n#include <opaque_fragment>')
     .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal)
  };
  m.customProgramCacheKey=()=>cache+':core-finish-4:'+key;
 }
 const dispose=k.out.dispose;
 k.out.dispose=()=>{bump.dispose();dispose()}
}
