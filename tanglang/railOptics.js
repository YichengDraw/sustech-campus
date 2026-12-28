// World-space fixture response. The long ceiling luminaires switch banks
// between the island and split stations. The photometric falloff complements
// the baked visibility and diffuse lamp radiation in illumination.js.
export const railSurface=`
 vec3 railMetric=(railUVW-.5)*(eastMetro?vec3(155.9952,21.167,28.08):vec3(155.9952,21.289,41.4));
 railMetric.y+=eastMetro?10.3205:10.2995;
 float railDepth=abs(railMetric.z);
 float railWindow=eastMetro?10.01:16.51;
 float railShops=eastMetro?7.22:7.04;
 float railBankZ=eastMetro?abs(railMetric.z):abs(railDepth-5.82);
 float railTube=abs(railBankZ-2.258);
 float railDesk=eastMetro?min(abs(railDepth-6.97),abs(railDepth-3.67)):
 min(abs(railDepth-13.16),min(abs(railDepth-9.02),abs(railDepth-2.4)));
 float railSide=1.-smoothstep(railWindow-.14,railWindow+.63,railDepth);
 float railEast=1.-smoothstep(69.,74.1,abs(railMetric.x));
 float railHall=railEast*railSide*smoothstep(railShops-.28,railShops+.19,railMetric.y)*(1.-smoothstep(11.89,12.26,railMetric.y));
 float railStop=railEast*smoothstep(12.29,13.95,railMetric.y)*(1.-smoothstep(19.03,20.2,railMetric.y));
 float railTop=max(0.,-nMetro.y);
 float railFoot=max(0.,nMetro.y);
 float dzDesk=railMetric.y-11.27,dzTube=railMetric.y-17.95;
 float broad=1./(1.+.337*railDesk*railDesk+.079*dzDesk*dzDesk);
 float tube=1./(1.+.216*railTube*railTube+.078*dzTube*dzTube);
 float sideWash=pow(max(0.,1.-abs(railDepth-railWindow)*.107),2.);
 vec3 cHall=mix(vec3(1.025,.966,.922),vec3(.887,1.,1.044),smoothstep(.0,.97,sideWash));
 float ceilingFactor=1.-.328*railTop;
 vec3 lampWash=cHall*railHall*(.063+.512*broad+.36*sideWash*(1.-railNight)*(.61+hemRail))*ceilingFactor;
 lampWash+=railStop*vec3(1.,.962,.89)*(.042+tube*(.473+.076*railNight))*(1.-.234*railTop);
 float railShelf=smoothstep(railWindow-1.64,railWindow-.67,railDepth)*(1.-smoothstep(railWindow+.15,railWindow+.86,railDepth));
 float railNeon=railShelf*railNight/(1.+.288*railMetric.x*railMetric.x+3.698*pow(abs(railMetric.y-12.864),2.));
 lampWash+=vec3(1.74,.113,.071)*railNeon;
 float accent=1.-smoothstep(.2,1.15,abs(railMetric.y-17.893));
 lampWash+=vec3(1.,.966,.918)*.328*accent*tube*railStop;
 float railFeel=1.+railNight*(.21*railHall+.289*railStop);
 totalEmissiveRadiance+=diffuseColor.rgb*railDiffuse*occRail*maskRail*lampWash*railFeel;
`;
export const hallSheet=`
 // Each cross-baffle and the split diffuser are visible in the reflection.
 if(railBoundary<.5&&nMetro.y>.78){
  vec3 rMetro=reflect(normalize(vMetro-cameraPosition),nMetro);
  float lumenY=eastMetro?33.495:44.047;
  vec3 hitMetro=vMetro+rMetro*max(0.,lumenY-vMetro.y)/max(.034,rMetro.y);
  vec3 projected=eastMetro?(railSpace0*vec4(hitMetro,1.)).xyz:(railSpace1*vec4(hitMetro,1.)).xyz;
  float zStrip=abs(projected.z-.5)*(eastMetro?28.08:41.4);
  float lightDistance=eastMetro?min(abs(zStrip-6.97),abs(zStrip-3.67)):min(abs(zStrip-13.16),min(abs(zStrip-9.02),abs(zStrip-2.4)));
  float widthL=.16+.28*(1.-rMetro.y);
  float len=abs(fract((projected.x-.5)*38.9988+.5)-.5);
  float lightShape=(1.-smoothstep(.061,widthL,lightDistance))*(1.-smoothstep(.411,.462,abs(projected.x-.5)));
  float litSpots=1.-smoothstep(.04,.189,len);
  float ceilingGlow=lightShape*smoothstep(.046,.32,rMetro.y)*(1.-litSpots*.617);
  float blurSpot=1./(1.+6.84*lightDistance*lightDistance);
  totalEmissiveRadiance+=vec3(.934,.949,1.)*(.153+.039*railNight)*(ceilingGlow+.28*blurSpot);
 }
`;
export const platformSheet=`
 if(railBoundary<.5&&nMetro.y>.812){
  vec3 rMetro=reflect(normalize(vMetro-cameraPosition),nMetro);
  float lumenY=eastMetro?40.089:50.639;
  vec3 hitMetro=vMetro+rMetro*max(0.,lumenY-vMetro.y)/max(.034,rMetro.y);
  vec3 projected=eastMetro?(railSpace0*vec4(hitMetro,1.)).xyz:(railSpace1*vec4(hitMetro,1.)).xyz;
  float zStrip=abs(projected.z-.5)*(eastMetro?28.08:41.4);
  float lightDistance=abs((eastMetro?zStrip:abs(zStrip-5.82))-2.258);
  float d=abs(fract((projected.x-.5)*38.717+.5)-.5);
  float strip=1.-smoothstep(.068,.65,lightDistance);
  float mask=(1.-smoothstep(.184,.49,d))*(1.-smoothstep(.413,.478,abs(projected.x-.5)));
  totalEmissiveRadiance+=vec3(1.,.92,.879)*.112*strip*smoothstep(.16,.38,rMetro.y)*mask;
 }
`;
export const glassFinish=`
 float edgeRail=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),3.14);
 float roomE=eastMetro?29.42:39.79;
 float facade=smoothstep(roomE+.2,roomE+.64,vMetro.y)*(1.-smoothstep(roomE+4.33,roomE+4.91,vMetro.y));
 diffuseColor.a=mix(diffuseColor.a*(.837-.399*facade*railNight),.787,.035+edgeRail*.785);
 outgoingLight+=vec3(.08,.119,.137)*edgeRail;
 #include <opaque_fragment>
`;

export const joints=`
 if(railBoundary<.5&&nMetro.y>.87){
  vec2 slabP=(railUVW.xz-.5)*vec2(155.9952,eastMetro?28.08:41.4);
  vec2 seam=abs(fract(slabP/.797+.5)-.5)*.797;
  float seamD=min(seam.x,seam.y);
  float footprint=clamp(fwidth(seamD),.001,.135);
  float grout=1.-smoothstep(.0014-footprint*.46,.0031+footprint*.49,seamD);
  vec2 slabFloor=floor(slabP/.797);
  float spot=fract(sin(dot(slabFloor,vec2(13.2584,71.841)))*8734.55);
  float stripe=abs(slabP.y)-(eastMetro?5.56:10.41);
  float stripDark=(1.-smoothstep(.151,.178,abs(stripe)))*(1.-smoothstep(.1,.7,abs(vMetro.y-(eastMetro?29.42:39.79))));
  float grain=(.969+.068*spot)*(1.-.37*grout*(1.-smoothstep(.004,.064,footprint)))*(1.-.512*stripDark);
  reflectedLight.indirectDiffuse*=grain;reflectedLight.directDiffuse*=grain;totalEmissiveRadiance*=grain;
  reflectedLight.indirectSpecular*=.987-.21*grout;
 }
`;
