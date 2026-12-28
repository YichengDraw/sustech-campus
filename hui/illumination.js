import {field,markBaked} from '../center/lightTexture.js';
const prefix=`
 varying vec3 vHuiPos;
 uniform highp sampler3D s1, s2, s3;
 uniform vec3 o1,o2,o3,v1,v2,v3;
 uniform float huiNight, huiMat;
`;
const energy=`
 #include <aomap_fragment>
 vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
 vec3 pWorld=vHuiPos+nWorld*.277+vec3(0.,.051*(1.-abs(nWorld.y)),0.);
 vec3 qa=(pWorld-o1)*v1,qb=(pWorld-o2)*v2,qc=(pWorld-o3)*v3;
 vec3 neutral=vec3(.98,.95,0.);
 vec3 probe=neutral;
 float ma=max(abs(qa.x-.5),abs(qa.z-.5));
 float mb=max(abs(qb.x-.5),abs(qb.z-.5));
 float mc=max(abs(qc.x-.5),abs(qc.z-.5));
 if(ma<.501){
  probe=mix(texture(s1,qa).rgb,neutral,max(smoothstep(.961,1.024,qa.y),smoothstep(.478,.501,ma)));
 }
 if(mb<.501){
  probe=mix(texture(s2,qb).rgb,probe,max(smoothstep(.957,1.02,qb.y),smoothstep(.481,.5,mb)));
 }
 if(mc<.501){
  probe=mix(texture(s3,qc).rgb,probe,max(smoothstep(.961,1.002,qc.y),smoothstep(.478,.501,mc)));
 }
 float visibility=.32+.68*smoothstep(.044,.921,probe.r);
 float hemi=smoothstep(.121,.802,probe.g);
 float sky=.387+.695*hemi;
 float lamp=pow(probe.b,1.135)*(.946+.184*nWorld.y)*(.899+.318*huiNight);
 float bounce=(1.-hemi)*(.113+.063*max(0.,-nWorld.y)+.011*huiNight);
 reflectedLight.indirectDiffuse*=visibility*sky;
 reflectedLight.indirectSpecular*=mix(.202,1.,visibility)*(.39+.61*hemi);
 reflectedLight.directDiffuse*=mix(.614,1.,visibility);
 reflectedLight.directSpecular*=mix(.799,1.,visibility);
 float interior=1.-smoothstep(.23,.78,probe.g);
 vec3 tint=mix(vec3(1.,.922,.839),vec3(1.,.806,.633),.31+.26*huiNight-.397*interior);
 totalEmissiveRadiance+=diffuseColor.rgb*tint*visibility*huiMat*(lamp+bounce);
`;
const glare=`
 float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),3.5);
 diffuseColor.a=mix(.763*diffuseColor.a,.82,.074+rim*.9);
 outgoingLight+=vec3(.043,.067,.096)*rim;
 #include <opaque_fragment>
`;
export function illuminate(k,data){
 const raw=data?.['hui-light.bin'];if(!raw?.byteLength)return;
 const a=field(raw,0,k.ground);if(!a)return;
 const b=field(raw,a.next,k.ground);if(!b)return;
 const c=field(raw,b.next,k.ground);if(!c)return;
 k.bakedTextures=[a.t,b.t,c.t];
 markBaked(k.lights,[a,b,c],l=>l.radius!==13.75);
 const uniforms={huiNight:k.night};
 for(const [i,m]of [a,b,c].entries()){
  uniforms['s'+(i+1)]={value:m.t};
  uniforms['o'+(i+1)]={value:m.origin};
  uniforms['v'+(i+1)]={value:m.inv};
 }
 for(const [name,m]of Object.entries(k.mm)){
  if(!m.isMeshStandardMaterial||['lamp','office','line','leaf','lawn','shrub','trailing','garden','hedge','thicket','silhouette','pv','warmPane','litShade','ac','ironwork'].includes(name))continue;
  const glazed=name==='glaze'||name==='glass';
  const response=glazed?.176:({alum:.479,brushed:.381,steel:.46,mirror:.319,pane:.18,louver:.571,stucco:.873,render:.95,tar:.731,pavers:.84,cleanTile:1.02,trim:.69,pole:.536,ceiling:.933,textile:1.11,desk:1.15,read:1.18,floor:1.11,wood:1.07})[name]??1;
  const gain={value:response};
  const base=name==='stucco'?m.onBeforeCompile:null;
  m.onBeforeCompile=s=>{
   if(base)base(s);
   Object.assign(s.uniforms,uniforms,{huiMat:gain});
   s.vertexShader='varying vec3 vHuiPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 huiPos=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     huiPos=instanceMatrix*huiPos;
    #endif
    vHuiPos=(modelMatrix*huiPos).xyz;
   `);
   s.fragmentShader=prefix+s.fragmentShader.replace('#include <aomap_fragment>',energy);
   if(glazed)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',glare);
  };
  m.customProgramCacheKey=()=>glazed?'hui-bake-window':base?'hui-bake-plaster':'hui-bake';
 }
}
