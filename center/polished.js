// A single live oblique camera is shared with desktops, station halls
// and retail bridges. Blur falls towards grazing angles on satin finishes.
import {D} from '../src/base.js';
import {planar,polishedWall} from '../src/lacquer.js';
const header=`
 uniform mat4 marbleClip;
 uniform float marbleY,marbleSize;
 uniform highp sampler2D marbleView;
`;
export function coatFloor(m,world,normal,{f0=.043,sharp=.00126,rough=.0036,contrast=.842}={}){
 if(!m)return;
 const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
  old.call(this,s,r);
  Object.assign(s.uniforms,{marbleClip:planar.view,marbleY:planar.plane,marbleSize:planar.diam,marbleView:planar.tex});
  const line='vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;';
  s.fragmentShader=header+s.fragmentShader.replace(line,line+`
  if(abs(${world}.y-marbleY)<.023&&${normal}.y>.86){
   vec4 marbleCoord=marbleClip*vec4(${world},1.);
   vec2 marbleUV=marbleCoord.xy/max(marbleCoord.w,.0001)*.5+.5;
   vec2 marbleTrim=smoothstep(vec2(.003),vec2(.081),min(marbleUV,1.-marbleUV));
   float marbleMask=marbleTrim.x*marbleTrim.y*step(.001,marbleCoord.w)*(1.-smoothstep(33.,55.,length(vViewPosition)));
   vec3 marbleLook=normalize(cameraPosition-${world});
   float refCos=clamp(dot(${normal},marbleLook),0.,1.);
   float marbleFreq=clamp(log2(marbleSize*(${sharp}+${rough}*refCos)),.15,3.66);
   vec3 marbleRadiance=textureLod(marbleView,clamp(marbleUV,.002,.998),marbleFreq).rgb;
   // Schlick at the dielectric boundary. Fresnel weights exchange energy
   // with the diffuse return, including the volume's stationary luminaires.
   float surfaceF=${f0}+(1.-${f0})*pow(1.-refCos,5.);
   vec3 body=totalDiffuse+reflectedLight.directSpecular+totalEmissiveRadiance;
   vec3 polishedBody=mix(body,marbleRadiance,surfaceF);
   outgoingLight=mix(outgoingLight,polishedBody,marbleMask*${contrast});
  }
  `);
 };
 m.customProgramCacheKey=()=>cache+'-glaze2-'+[f0,sharp,rough,contrast].join('_');
}
// Rectangles use local X/Z. The local floor level is relative to k.ground.
// The camera may stand on a step or jump, but ceilings stop the next room.
export function polishPlanes(k,areas){
 let camera,enabled=true;
 const rects=areas.map(([x,z,a,tiles])=>({x,z,c:Math.cos(a),s:Math.sin(a),tiles}));
 const prior=D.polishedFloor,active={p:{y:0}};
 k.updaters.push((dt,t,cam)=>{camera=cam;});
 const select=(p,q)=>{
  if(q<2||!enabled||camera?.matrixWorld.elements[9]<-.671)return null;
  for(const {x,z,c,s,tiles}of rects){
   const dx=p.x-x,dz=p.z-z;
   const u=dx*c-dz*s,v=dx*s+dz*c;
   for(const [x0,x1,z0,z1,h,high=3.66]of tiles){
    const delta=p.y-h-k.ground;
    if(delta>.051&&delta<high&&u>x0&&u<x1&&v>z0&&v<z1){
     active.p.y=h+k.ground;return active;
    }
   }
  }
 };
 const hook=(p,q)=>select(p,q)??prior?.(p,q);
 D.polishedFloor=hook;
 return {dispose(){enabled=false;if(D.polishedFloor===hook)D.polishedFloor=prior;}};
}

// Pairs are the left and right edges of the optically active face, in X/Z.
// The pass falls back to the parallax probe outside the mirror's footprint.
export function coatMirrors(k,m,world,normal,edges){
 if(!m||!k.bakedTextures||k.rawBake)return;
 const clear=edges.map(([a,b,y,Y,r])=>polishedWall(a,b,k.ground+y,k.ground+Y,r));
 const previous=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
  previous.call(this,s,r);
  Object.assign(s.uniforms,{silverClip:planar.view,silverSheet:planar.wall,silverMap:planar.tex});
  const line='vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;';
  s.fragmentShader='uniform mat4 silverClip; uniform vec4 silverSheet; uniform highp sampler2D silverMap;\n'+s.fragmentShader.replace(line,line+`
   float silverHeight=dot(silverSheet,vec4(${world},1.));
   if(abs(silverHeight)<.009&&dot(${normal},silverSheet.xyz)>.971){
    vec4 projected=silverClip*vec4(${world},1.);
    vec2 st=projected.xy/max(.0001,projected.w)*.5+.5;
    vec2 mask=smoothstep(vec2(.002),vec2(.031),min(st,1.-st));
    vec3 reflected=textureLod(silverMap,clamp(st,.001,.999),.34).rgb;
    // Two passes through ordinary soda-lime glass and a silvered back.
    float angle=abs(dot(normalize(cameraPosition-${world}),silverSheet.xyz));
    vec3 silver=mix(vec3(.918,.955,.921),vec3(.844,.889,.865),angle);
    outgoingLight=mix(outgoingLight,silver*reflected+reflectedLight.directSpecular*.064,mask.x*mask.y*step(.001,projected.w)*.989);
   }`);
 };
 m.customProgramCacheKey=()=>key+'-silver-1';
 return ()=>{for(const fn of clear)fn();};
}
