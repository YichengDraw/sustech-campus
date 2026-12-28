// Box-projected environment probes for Three.js r188. All positions are in
// the map's absolute world coordinates. No per-frame captures or raycasts.
export function createRoomReflections({THREE:T,assets,layout}){
  const image=assets?.[layout.asset];
  if(!image||typeof document==='undefined'){
    return {apply:m=>m,setNight(){},dispose(){},ready:Promise.resolve(false)};
  }
  const night={value:0},tables=new Map(),bound=new Map();
  let resolveReady;
  const ready=new Promise(r=>{resolveReady=r;});
  const atlas=new T.TextureLoader().load(image,()=>resolveReady(true),undefined,()=>resolveReady(false));
  atlas.colorSpace=T.SRGBColorSpace;
  atlas.minFilter=T.LinearMipmapLinearFilter;
  atlas.magFilter=T.LinearFilter;
  const {boxes,columns,rows,cell}=layout;
  const getTable=ids=>{
    const key=ids.join(',');
    if(tables.has(key))return tables.get(key);
    const data=new Float32Array(ids.length*12);
    for(const [row,id] of ids.entries()){
      const {center,size,probe,yaw=0}=boxes[id],c=Math.cos(yaw),s=Math.sin(yaw);
      const x=probe[0]-center[0],z=probe[2]-center[2];
      data.set([...center,c, size[0]/2,size[1]/2,size[2]/2,s, c*x-s*z,probe[1]-center[1],s*x+c*z,id],12*row);
    }
    const texture=new T.DataTexture(data,3,ids.length,T.RGBAFormat,T.FloatType);
    texture.minFilter=texture.magFilter=T.NearestFilter;
    texture.needsUpdate=true;
    tables.set(key,texture);
    return texture;
  };
  const vertex=`
    vec4 rmPoint=vec4(transformed,1.);
    #ifdef USE_BATCHING
      rmPoint=batchingMatrix*rmPoint;
    #endif
    #ifdef USE_INSTANCING
      rmPoint=instanceMatrix*rmPoint;
    #endif
    vRoomPoint=(modelMatrix*rmPoint).xyz;
  `;
  const declarations=`
    varying vec3 vRoomPoint;
    uniform highp sampler2D rmRooms;
    uniform sampler2D rmMirror;
    uniform vec3 rmGrid;
    uniform vec4 rmProfile;
    uniform vec2 rmFade;
    uniform float rmNight;
    uniform int rmCount;
  `;
  const code=(mode)=>`
    {
      float rmD=length(vViewPosition);
      vec3 rmView=normalize(vViewPosition);
      if(rmD<rmFade.y ${mode==='floor'?'&&inverseTransformDirection(normal,viewMatrix).y>.70':''}){
        vec3 point=vRoomPoint;
        ${mode==='glass'?'point+=inverseTransformDirection(rmView,viewMatrix)*.143;':''}
        float best=1.e25,tile=0.,border=1.e10;
        vec3 localP=vec3(0.),spot=vec3(0.),extent=vec3(1.);
        mat2 turn=mat2(1.);
        for(int ri=0;ri<rmCount;ri++){
          vec4 frame=texelFetch(rmRooms,ivec2(0,ri),0);
          vec4 box=texelFetch(rmRooms,ivec2(1,ri),0);
          mat2 q=mat2(frame.w,box.w,-box.w,frame.w);
          vec3 rel=point-frame.xyz;
          rel.xz=q*rel.xz;
          vec3 outside=max(abs(rel)-box.xyz,vec3(0.));
          float edge=dot(outside,outside);
          if(edge>best||edge>rmFade.x*rmFade.x)continue;
          vec4 origin=texelFetch(rmRooms,ivec2(2,ri),0);
          vec3 gap=rel-origin.xyz;
          float cost=edge+.00162*dot(gap,gap);
          if(cost<best){
            best=cost;tile=origin.w;extent=box.xyz;
            localP=rel;spot=origin.xyz;turn=q;border=edge;
          }
        }
        if(border<rmFade.x*rmFade.x){
          vec3 ray=inverseTransformDirection(reflect(-rmView,normal),viewMatrix);
          ray.xz=turn*ray.xz;
          vec3 origin=clamp(localP,-extent+.035,extent-.035);
          vec3 t=(extent-sign(ray)*origin)/max(abs(ray),vec3(.00001));
          vec3 look=normalize(origin+ray*min(t.x,min(t.y,t.z))-spot);
          look.xz=transpose(turn)*look.xz;
          vec2 coord=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
          float incidence=clamp(abs(dot(rmView,normal)),0.,1.);
          float level=rmProfile.z+rmProfile.w*incidence;
          vec2 pad=vec2(.5,1.)*max(1.625,exp2(level+.35))/rmGrid.z;
          coord=clamp(coord,pad,1.-pad);
          vec2 uvA=(vec2(mod(tile,rmGrid.x),floor(tile/rmGrid.x))+coord)/rmGrid.xy;
          vec3 sampleA=textureLod(rmMirror,uvA,level).rgb;
          vec3 sampleB=textureLod(rmMirror,uvA+vec2(0.,.5),level).rgb;
          vec3 env=mix(sampleA,sampleB,rmNight)*2.;
          float weight=(1.-smoothstep(rmFade.y*.34,rmFade.y,rmD))*
            (1.-smoothstep(.13*rmFade.x*rmFade.x,rmFade.x*rmFade.x,border));
          float power=rmProfile.x+rmProfile.y*pow(1.-incidence,4.);
          reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,env*power,weight);
        }
      }
    }`;
  const defaults={
    glass:[.38,.42,.68,.76],
    metal:[.15,.18,2.35,.4],
    wood:[.047,.13,2.13,.61],
    floor:[.082,.24,1.52,.82]
  };
  function apply(material,{type='floor',rooms,reach=1.15,distance=59,strength,grazing,blur}={}){
    if(!material?.isMeshStandardMaterial||bound.has(material))return material;
    const ids=rooms??boxes.map((_,i)=>i);
    if(!ids.length)return material;
    const [p,q,b,d]=defaults[type]??defaults.floor;
    const profile=new T.Vector4(strength??p,grazing??q,blur??b,blur==null?d:0);
    const roomTexture=getTable(ids),previous=material.onBeforeCompile,key=material.customProgramCacheKey;
    const cache=key.call(material)+';room-probes-v1:'+type;
    const uniforms={
      rmRooms:{value:roomTexture},rmMirror:{value:atlas},rmNight:night,rmCount:{value:ids.length},
      rmGrid:{value:new T.Vector3(columns,rows*2,cell)},rmProfile:{value:profile},
      rmFade:{value:new T.Vector2(reach,distance)}
    };
    bound.set(material,[previous,key]);
    material.onBeforeCompile=function(shader,renderer){
      previous.call(this,shader,renderer);
      Object.assign(shader.uniforms,uniforms);
      const project='#include <project_vertex>';
      const anchor=shader.fragmentShader.includes('vec3 totalDiffuse =')?'vec3 totalDiffuse =':'#include <aomap_fragment>';
      if(!shader.vertexShader.includes(project)||!shader.fragmentShader.includes(anchor))throw new Error('A custom shader has replaced the projection or AO block. Apply room reflections before that material edit.');
      shader.vertexShader='varying vec3 vRoomPoint;\n'+shader.vertexShader.replace(project,project+'\n'+vertex);
      shader.fragmentShader=declarations+shader.fragmentShader.replace(anchor,code(type)+'\n'+anchor);
    };
    material.customProgramCacheKey=()=>cache;
    material.needsUpdate=true;
    return material;
  }
  function dispose(){
    for(const [m,[old,key]] of bound){
      m.onBeforeCompile=old;m.customProgramCacheKey=key;m.needsUpdate=true;
    }
    bound.clear();
    for(const v of tables.values())v.dispose();
    tables.clear();atlas.dispose();
  }
  return {apply,ready,dispose,setNight(f){night.value=Math.min(1,Math.max(0,f));}};
}

