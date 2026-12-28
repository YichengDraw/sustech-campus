// One full grid stores short-range geometric visibility, sky and lamp power.
// A second grid at half resolution stores flux moments and first-bounce light.
// The two halves of its depth axis are sky and luminaires, respectively.
export function fluxTexture(T,raw,w,h,d,textures){
  const n=w*h*d;
  const bytes=new Uint8Array(raw.buffer,raw.byteOffset+40+2*n,n);
  const tex=new T.Data3DTexture(bytes,w/2,h/2,d);
  tex.type=T.UnsignedByteType;tex.format=T.RGBAFormat;
  tex.minFilter=tex.magFilter=T.LinearFilter;
  tex.wrapR=tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
  tex.unpackAlignment=1;tex.needsUpdate=true;textures.add(tex);
  return tex;
}
const tone={
  // Direct and bounced flux weights are fitted separately to the gallery,
  // foyer, reading stair, and open residential corridors in our references.
  lynn:{lamp:.777,back:1.16,sky:4.42,wall:2.693,fill:.094,warm:[1.057,.995,.947],bounce:[1.071,.985,.887]},
  hanyong:{lamp:.858,back:1.074,sky:3.73,wall:2.14,fill:.088,warm:[1.244,.921,.671],bounce:[1.146,.911,.729]},
  hall:{lamp:.742,back:1.126,sky:2.98,wall:1.86,fill:.112,warm:[1.174,.922,.699],bounce:[1.112,.933,.816]},
  life:{lamp:.781,back:1.052,sky:3.619,wall:1.981,fill:.092,warm:[1.124,.969,.85],bounce:[1.108,.948,.79]}
};
export function transportGLSL(id,windows=false){
 const p=tone[id];
 const vec=a=>'vec3('+a.map(x=>x.toFixed(4)).join(',')+')';
 const life=id==='life';
 const readingRoom=windows&&(id==='lynn'||id==='hanyong');
 return `
   // Lift the hemispherical integral into a diffuse response oriented with
   // each rendered surface, even on movable objects. Fixed luminaires and
   // changing daylight use independent directional fields.
   vec3 lUVW=clamp(uvw,vec3(.002,.003,.002),vec3(.998,.997,.998));
   vec4 lSkyFlux=texture(roomFlux,vec3(lUVW.xy,lUVW.z*.5));
   vec4 lArtFlux=texture(roomFlux,vec3(lUVW.xy,lUVW.z*.5+.5));
   float volume=${life?'lifeWeight':'1.0-smoothstep(.475,.496,ex)'};
   float lBase=energy.r;
   float lOcc=mix(1.,.182+.818*smoothstep(.133,.996,lBase),volume);
   float lOpen=energy.g*energy.g;
   float lInterior=volume*(1.-smoothstep(.281,.836,lOpen));
   vec3 lN=${id}N;
   float lSunAngle=dot(lN,lSkyFlux.xyz*1.9921875-1.);
   float lLightAngle=dot(lN,lArtFlux.xyz*1.9921875-1.);
   float lSkyDirect=pow(lOpen,.891)*max(.062,.55+1.501*lSunAngle);
   float lSkyBounce=lSkyFlux.a*lSkyFlux.a;
   float lLightDirect=energy.b*energy.b*max(.067,.511+1.387*lLightAngle);
   float lLightBounce=lArtFlux.a*lArtFlux.a*(1.+.233*max(0.,-lN.y));
   float lNight=${id}Night;
   float lDayScale=(1.-lNight)*.892;
   #if NUM_DIR_LIGHTS > 0
     vec3 lSun=directionalLights[0].color;
     lDayScale*=(.724+.149*dot(lSun,vec3(.32,.56,.12)));
   #endif
   vec3 lLamp=mix(${vec(p.warm)},${vec(p.warm.map((v,i)=>v*[1.04,.94,.838][i]))},lNight);
   vec3 lBack=${vec(p.bounce)};
   vec3 lSkyColor=mix(vec3(.791,.931,1.191),vec3(.451,.615,1.017),lNight);
   ${readingRoom?`
   // The direction of the open sky at a point comes from the baked first
   // moment. A low, clear horizon adds light from the solar azimuth, while
   // bays on the opposite facade continue to see cooler overhead sky.
   vec3 lAxis=${id==='hanyong'?'hanyongFrame*':''}readingSun;
   vec3 lMoment=lSkyFlux.xyz*1.9921875-1.;
   float lSide=dot(lAxis.xz,lMoment.xz)*inversesqrt(.036+dot(lMoment.xz,lMoment.xz));
   float lLowSun=(1.-smoothstep(.073,.476,lAxis.y))*(1.-readingCloud*.938);
   float lExposure=smoothstep(-.439,.877,lSide);
   float lGilt=lLowSun*lExposure*(1.-smoothstep(.069,.835,lNight));
   float lCloudy=1.-.294*readingCloud;
   vec3 lDuskSky=mix(vec3(.503,.683,1.197),vec3(1.811,.941,.492),lGilt);
   lSkyColor=mix(lSkyColor,lDuskSky,lLowSun);
   lDayScale*=lCloudy*(1.+.386*lGilt);
   lBack*=mix(vec3(1.),vec3(1.096,.995,.889),lNight*.638);
   lLamp*=mix(vec3(1.),vec3(1.081,.94,.884),lLowSun*(1.-lNight));
   `:''}
   vec3 lWindow=(lSkyDirect*${p.sky}*(1.-.334*smoothstep(.176,.702,lOpen))*lSkyColor+lSkyBounce*${p.wall}*lBack)*lDayScale;
   ${readingRoom?`
   // Only the lit half of a room receives the long, low-angle bounce.
   // Keep the separate beam shadow map intact and retain blue shadow hues.
   vec3 lGroundLight=vec3(1.842,.877,.389)*(.197+.919*max(0.,dot(lN,lAxis)));
   lWindow+=lDayScale*(lSkyDirect*.696+lSkyBounce*1.318)*lGroundLight*lGilt;
   `:''}
   vec3 lLuminaire=(lLamp*(lLightDirect*${p.lamp})+lBack*(lLightBounce*${p.back}))*(.945+.086*lNight);
   ${readingRoom?`
   lLuminaire*=.984+.05*lNight;
   lLuminaire*=mix(vec3(1.),vec3(1.031,.919,.814),lNight*clamp(lLightBounce*2.4,0.,1.));
   `:''}
   // Remaining interreflections are a low-contrast room-coloured fill.
   vec3 lAmbient=lBack*(${p.fill}+${id}Fill*.113+.065*max(0.,-lN.y))*(.83+.17*lDayScale);
   float lMat=${id}Response;
   float lArtificial=volume*(1.-smoothstep(.508,.918,lOpen));
   vec3 lEnergy=(lWindow+lAmbient)*lInterior+lLuminaire*lArtificial;
   reflectedLight.indirectDiffuse*=lOcc*mix(1.,.104,lInterior);
   reflectedLight.indirectSpecular*=mix(.24,1.,lOcc)*mix(1.,.211,lInterior);
   reflectedLight.directDiffuse*=mix(.41,1.,lOcc)*mix(1.,1.214,lInterior);
   reflectedLight.directSpecular*=mix(.55,1.,lOcc);
   totalEmissiveRadiance+=diffuseColor.rgb*lEnergy*lOcc*lMat;
   // The first moments also provide a stable centre for the broad glint
   // of a window or strip luminaire. The floor is glossier than the ceiling
   // only when its roughness and apparent source size warrant it.
   float smoothSurface=clamp(1.-roughnessFactor,.0,.94);
   if(smoothSurface>.133 && lInterior>.041){
     vec3 vDir=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
     ${id==='hall'||id==='hanyong'?'vDir='+id+'Frame*vDir;':''}
     vec3 skyVector=lSkyFlux.xyz*1.9921875-1.;
     vec3 artVector=lArtFlux.xyz*1.9921875-1.;
     vec3 skyHalf=normalize(vDir+normalize(skyVector+vec3(.01)));
     vec3 artHalf=normalize(vDir+normalize(artVector+vec3(.01)));
     float gloss=smoothSurface*smoothSurface;
     float windowSpec=pow(clamp(dot(lN,skyHalf),0.,1.),11.+67.*gloss)*lSkyDirect*lDayScale;
     float lampSpec=pow(clamp(dot(lN,artHalf),0.,1.),17.+116.*gloss)*lLightDirect;
     float grazing=1.-clamp(dot(vDir,lN),0.,1.);
     float reflectivity=gloss*(.238+1.06*grazing*grazing*grazing)*lOcc;
     reflectedLight.directSpecular+=reflectivity*lInterior*(lSkyColor*windowSpec*1.68+lLamp*lampSpec*.84);
   }
 `;
}
