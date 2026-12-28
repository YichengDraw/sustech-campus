// Supplement the district's 3-D irradiance field with twelve metres of
// fluorescent baffles, the curved screen and the two museum-light strips.
// Coordinates are bounded by the interior itself before any extra lighting.
const header=`
 uniform vec3 essOrigin;
 uniform vec2 essTurns;
 uniform float essActive,essMaterial;
 float essLobe(vec2 p,vec2 size,float blur){
  vec2 d=max(abs(p)-size,vec2(0.));
  return blur/(blur+dot(d,d));
 }
 `;
const light=`
 if(essActive>.5){
  vec3 p=vHuiPos-essOrigin;
  p.xz=mat2(essTurns.x,essTurns.y,-essTurns.y,essTurns.x)*p.xz;
  bool chamber=p.x>-5.97&&p.x<5.97&&p.z>-3.576&&p.z<4.664;
  bool corridor=p.x>-6.062&&p.x<14.345&&p.z>=4.664&&p.z<7.878;
  if((chamber||corridor)&&p.y>-.021&&p.y<3.296){
   // Work in the room basis to measure visible luminaires in the local reflection.
   vec3 n=nWorld,eye=normalize(cameraPosition-vHuiPos);
   n.xz=mat2(essTurns.x,essTurns.y,-essTurns.y,essTurns.x)*n.xz;
   eye.xz=mat2(essTurns.x,essTurns.y,-essTurns.y,essTurns.x)*eye.xz;
   vec3 rv=reflect(-eye,n);
   vec3 under=p-vec3(.83,1.76,-.25);
   float radius=length(under);
   float energy=max(dot(-under/max(radius,.01),n),.0)/(radius*radius+.7);
   float edge=chamber?clamp(min(min(5.97-abs(p.x),p.z+3.576),.61)*2.2,.0,1.):clamp((1.61-abs(p.z-6.26))*2.8,.0,1.);
   float wall=1.-abs(n.y);
   float fade=(.61+.39*edge)*(.6+.4*smoothstep(.15,1.25,p.y));
   float doorWash=chamber?1.:smoothstep(-6.062,-5.481,p.x)*(1.-smoothstep(13.74,14.345,p.x));
   vec3 wash=vec3(.148,.463,.497)*energy;
   vec2 cell=chamber?vec2(3.96,2.7357):vec2(2.884,16.);
   vec2 centre=chamber?vec2(0.,.534):vec2(4.032,6.26);
   vec2 nearest=centre+round((p.xz-centre)/cell)*cell;
   vec3 top=vec3(nearest.x,3.041,nearest.y)-p;
   top.x-=clamp(top.x,-.817,.817);
   float dd=dot(top,top);
   float direct=max(dot(n,top),.0)*inversesqrt(dd+.02)*clamp(-.047+top.y*1.25,.0,1.);
   vec3 white=vec3(.925,.98,1.071);
   wash+=white*fade*((.137+.159*wall+.157*huiNight)+direct*1.157/(1.04+dd));
   if(p.y>2.958)wash+=vec3(.152,.163,.176)*abs(n.z+.612*n.x);
   if(corridor&&p.x>6.311&&p.x<13.498&&p.z<5.416&&p.y<2.259){
    vec3 b=vec3(9.9+round((p.x-9.9)/.6056667+.5)*.6056667-.302833, p.y>1.041?2.034:.919,5.134)-p;
    float k=max(dot(normalize(b),n),.0);
    float s=p.y>1.114||p.y<.949?1.:0.;
    float spot=(k+.36*s)*smoothstep(.009,.26,b.y)*.564/(.228+dot(b,b));
    wash+=vec3(.884,.964,1.084)*(.161+spot);
   }
   float visibilityF=.457+.543*visibility;
   totalEmissiveRadiance+=doorWash*wash*visibilityF*diffuseColor.rgb*essMaterial;
   if(essMaterial>=.54){
    float glossy=pow(max(.0,1.-abs(dot(eye,n))),3.);
    vec2 topRef=p.xz+rv.xz*max(0.,(3.042-p.y)/max(.01,rv.y));
    vec2 local=mod(topRef-centre+.5*cell,cell)-cell*.5;
    float blur=.0035+.037*max(.0,1.-rv.y);
    float fall=chamber?float(abs(topRef.x)<5.91&&topRef.y>-3.427&&topRef.y<4.875):
     float(topRef.x>-5.96&&topRef.x<14.041&&topRef.y>4.73&&topRef.y<7.83);
    float ceiling=essLobe(local,vec2(.887,.046),blur)*smoothstep(.05,.13,rv.y)*fall;
    float metal=step(.646,essMaterial);
    float glossPower=metal*(.048+.427*glossy)+(.047+.272*glossy)*(1.-metal);
    vec3 lightSpec=white*ceiling*(.888+2.467*glossy);
    if(chamber){
     float m=max(.0,dot(-under,rv));
     float disc2=dot(under,under)-m*m;
     lightSpec+=vec3(.332,.767,.705)*(1.-smoothstep(.427,.877,disc2))*smoothstep(.012,.534,m);
    }
    if(corridor&&p.z<5.42&&p.x>6.332){
     vec2 dim=p.xz+rv.xz*((p.y<1.02?.912:2.039)-p.y)/max(.01,rv.y);
     dim-=vec2(9.9,5.134);
     dim.x=mod(dim.x,.6056667)-.302833;
     lightSpec+=white*(.0035/(.0035+dot(dim,dim)))*smoothstep(.075,.18,rv.y)*3.091;
    }
    reflectedLight.indirectSpecular+=lightSpec*glossPower;
   }
  }
 }`;
export function exhibitionLighting(k){
 if(!k.gallery304||!k.bakedTextures)return;
 const {q,B}=k.gallery304;
 const frame={essOrigin:{value:[q.origin[0],B+k.ground,q.origin[1]]},essTurns:{value:[Math.cos(q.a),Math.sin(q.a)]},essActive:{value:0}};
 k.updaters.push(()=>{frame.essActive.value=k.zones.gallery304?.visible?1:0;});
 const scale={
  render:.526,cleanTile:.173,trim:.58,lining:.89,wood:.618,brushed:1.044,alum:.809,read:.46,printed:.64,
  caseDome:.566,cabinetGlass:.543,ore:1.063
 };
 for(let [name,weight]of Object.entries(scale)){
  const material=k.mm[name];if(!material)continue;
  const base=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(s,r){
   base.call(this,s,r);
   if(!s.fragmentShader.includes('vHuiPos'))return;
   Object.assign(s.uniforms,frame,{essMaterial:{value:weight}});
   s.fragmentShader=header+s.fragmentShader.replace('vec3 totalDiffuse =',light+'\n vec3 totalDiffuse =');
  };
  material.customProgramCacheKey=()=>key+'-exhibit-1';
 }
}
