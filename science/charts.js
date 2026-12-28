// Geometry keys include the local origin of a static batch. Moving door panels and
// loose items are deliberately excluded from the wall and ceiling light maps.
export function surfaceKey(mesh,group){
 const a=mesh.geometry?.attributes.position;
 // Door leaves merged after light assignment carry DYNAMIC_DRAW positions.
 if(!a||a.usage===35048||mesh.isInstancedMesh||a.count%4!==0||mesh.geometry.index?.count!==a.count*1.5)return null;
 for(let p=mesh;p&&p!==group;p=p.parent){
    if(p.position.lengthSq()>.000001||p.quaternion.w<.999999||p.scale.x!==1||p.scale.y!==1||p.scale.z!==1)return null
 }
 const pt=a.array;
 return [mesh.material.name,a.count,Math.round(pt[0]*80),Math.round(pt[1]*80),Math.round(pt[2]*80),
     Math.round(pt[pt.length-3]*80),Math.round(pt[pt.length-2]*80),Math.round(pt[pt.length-1]*80)].join('|')
}

// CFI1 stores four independent six-bit channels. The light energies use a square-root
// transfer function to keep precision in deep shadow. A one-texel guard band around
// every rectangle separates charts even where a floor meets another side of a wall.
const before=`
 attribute vec2 cfPatch;
 varying vec2 cfCoord;
`;
const declarations=`
 varying vec2 cfCoord;
 uniform sampler2D cfSurface;
 uniform float cfHousing;
 uniform vec4 cfFactors;
 uniform vec3 cfFixture;
`;
const localTransport=`
 if(cfCoord.x>.00001){
    vec4 bands=texture2D(cfSurface,cfCoord);
    float opening=bands.r;
    vec3 energy=bands.gba*bands.gba*vec3(1.215067,1.712329,1.377410);
    float naturalSky=energy.r;
    float lamp=energy.g;
    float nightLamp=energy.b;
    float contact=.215+.785*pow(max(.0,opening),.916);
    float ambientLight=clamp(.127+cfFactors.x*sqrt(naturalSky),.103,1.172);
    vec3 irradianceBase=reflectedLight.indirectDiffuse;
    vec3 artificial=cfFixture*mix(vec3(1.),vec3(1.,.961,.899),sciNight);
    float roomFill=mix(.0079,.101,cfHousing)*(.52+.48*opening)*(1.-.419*sciNight);
    vec3 indoor=artificial*(cfFactors.y*lamp+roomFill)*scPower;
    indoor+=vec3(.236,.342,.421)*cfHousing*(1.-sciNight)*min(.497,naturalSky);
    vec3 outdoor=vec3(1.,.812,.644)*scPower*nightLamp*(.049+cfFactors.z*sciNight);
    vec3 excess=vec3(.0019,.0024,.0031)*sciNight;
    reflectedLight.indirectDiffuse=irradianceBase*ambientLight*contact;
    reflectedLight.directDiffuse*=.64+.36*contact;
    reflectedLight.indirectSpecular*=(.42+.47*ambientLight)*contact;
    reflectedLight.directSpecular*=.72+.28*contact;
    // Only the scattering component receives the two diffuse bounces. The surface
    // remains non-emissive, so contact shadow and material colour both modulate it.
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*(indoor+outdoor+excess)*(.419+.581*contact);
    totalEmissiveRadiance*=cfFactors.w*scPower;
 }else{
`;
function unpack(T,src){
 if(src?.byteLength<12||src?.[0]!==67||src?.[1]!==70||src?.[2]!==73||src?.[3]!==49)return;
 const header=new DataView(src.buffer,src.byteOffset,src.byteLength),n=header.getUint32(4,true);
 const {width,height,groups,projected={}}=JSON.parse(new TextDecoder().decode(src.subarray(8,n+8)));
 let raw=src.subarray(n+8),rgba=new Uint8Array(width*height*4);
 if(raw.length!==width*height*3)throw Error('建筑表面灯光数据尺寸不符');
 for(let i=0,j=0;i<raw.length;i+=3,j+=4){
    const w=raw[i]+(raw[i+1]<<8)+(raw[i+2]<<16);
    rgba[j]=((w&63)*255+31)/63;
    rgba[j+1]=(((w>>6)&63)*255+31)/63;
    rgba[j+2]=(((w>>12)&63)*255+31)/63;
    rgba[j+3]=((w>>18)*255+31)/63
 }
 const texture=new T.DataTexture(rgba,width,height);
 texture.name='墙面、地面与顶棚的漫反射照明';
 texture.magFilter=texture.minFilter=T.LinearFilter;texture.generateMipmaps=false;texture.needsUpdate=true;
 return {texture,width,height,groups,projected}
}
export function installLightMaps(k,out,src,settings={}){
 const {T,group}=k;
 const book=unpack(T,src);if(!book)return out;
 const {texture,width,height,groups}=book,matched=new Set(),receivers=new Set(),all=[];
 let faces=0;
 group.traverse(mesh=>{
    if(!mesh.isMesh)return;
    all.push(mesh);
    let id=surfaceKey(mesh,group),data=groups[id];
    if(!data)return;
    const g=mesh.geometry,p=new Float32Array(g.attributes.position.count*2);
    for(let i=0;i<data.length;i+=5){
       const base=data[i]*2,x=data[i+1],y=data[i+2];
       let l=(x+.5)/width,r=(x+data[i+3]-.5)/width,b=(y+.5)/height,t=(y+data[i+4]-.5)/height;
       p[base]=l;p[base+1]=b;p[base+2]=r;p[base+3]=b;p[base+4]=r;p[base+5]=t;p[base+6]=l;p[base+7]=t;
       faces++
    }
    const uv=book.projected[id];
    if(uv)for(let i=0;i<uv.length;i+=9){
       const base=uv[i]*2,x=p[base],y=p[base+1],dx=p[base+4]-x,dy=p[base+5]-y;
       for(let j=0;j<8;j+=2){
         p[base+j]=x+uv[i+j+1]*dx/65535;
         p[base+j+1]=y+uv[i+j+2]*dy/65535
       }
    }
    g.setAttribute('cfPatch',new T.BufferAttribute(p,2));
    matched.add(id);receivers.add(mesh.material)
 });
 for(const mesh of all){
    if(!receivers.has(mesh.material))continue;
    const g=mesh.geometry;
    if(!g.attributes.cfPatch)g.setAttribute('cfPatch',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
 }
 const ids=new Map(Object.entries(k.mat).map(([id,m])=>[m,id]));
 const exterior=new Set(['capMetal','capSteel','roofTile','pier','blade','brick','blockStone','steel','trim','soffit','pad','slate','paving','concrete','flag','forecourt','mainPave','matt','pave','raw','topping','pitch','zinc','shell','ribbedWing','goldRib','sealBay','backing','gardenStone','siding','fascia','wrap','moonrock','eve','lintel']);
 const fixture=new T.Vector3(...(settings.fixture??[1,.916,.805]));
 const controls=new T.Vector4(...(settings.factors??[1.722,.672,1.034,.054]));
 for(const m of receivers){
    if(settings.receive){settings.receive(m,texture,ids.get(m));continue}
    const old=m.onBeforeCompile,key=m.customProgramCacheKey(),inside=!exterior.has(ids.get(m));
    m.onBeforeCompile=(s,r)=>{
      old.call(m,s,r);
      const head='#include <aomap_fragment>';
      const marker='/*end-light-volume*/';
      if(!s.fragmentShader.includes(marker))return;
      Object.assign(s.uniforms,{cfSurface:{value:texture},cfFixture:{value:fixture},cfFactors:{value:controls},cfHousing:{value:inside?1:0}});
      s.vertexShader=before+s.vertexShader.replace('#include <project_vertex>','cfCoord=cfPatch;\n #include <project_vertex>');
      s.fragmentShader=declarations+s.fragmentShader.replace(head,head+'\n'+localTransport).replace(marker,marker+'\n }\n')
    };
    m.customProgramCacheKey=()=>key+'__surface1'
 }
 out.lightMaps={faces,matched:matched.size,missing:Object.keys(groups).filter(k=>!matched.has(k)),controls};
 const dispose=out.dispose;out.dispose=()=>{texture.dispose();dispose()};
 return out
}
