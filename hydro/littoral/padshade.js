// Measure direct sunlight at the air-water boundary, before rays refract.
// Borrow the actual leaf mesh and live instance buffers, including the radial
// cleft, creased rim, rollover, petal hinge and movement in contact with a swimmer.
const projectLeaf=`
uniform vec2 padCentre;
uniform vec3 padSun;
uniform float padDatum,padNight;
attribute vec3 corolla;
attribute vec4 immersion;
varying float tissue;
void main(){
 vec3 base=instanceMatrix[3].xyz,p=position;
 float phase=dot(base.xz,vec2(.77,.49));
 tissue=corolla.z;
 if(corolla.z<0.){
   float age=step(.76,-corolla.z);
   float rim=smoothstep(.093,.17,length(p.xz));
   float freckle=sin(phase*3.81+p.x*52.+p.z*39.)*sin(p.z*75.+phase*1.03-p.x*34.);
   float scar=smoothstep(.42,.96,freckle);
   p.xz*=1.+rim*(.03*freckle-scar*(.053+.19*age));
   p.y+=rim*freckle*(.0017+.005*age);
   vec3 radius=mat3(instanceMatrix)*vec3(p.x,0.,p.z);
   p.y+=clamp(dot(radius.xz*radius.xz,immersion.xy),-.0046,.0054)/max(.12,instanceMatrix[1].y);
 }else if(corolla.z>0.){
   float light=padSun.y-.08*padNight+.032*sin(dot(base.xz,vec2(2.3,1.4)));
   float angle=corolla.z*1.549*(1.-smoothstep(.043,.45,light));
   vec3 hinge=vec3(corolla.x,1.1,corolla.y)*.01;
   vec3 v=p-hinge,dir=normalize(vec3(corolla.x,0.,corolla.y));
   float u=dot(v,dir),c=cos(angle)-1.,s=sin(angle);
   p+=(u*c-v.y*s)*dir+vec3(0.,u*s+v.y*c,0.);
 }
 vec3 r=(instanceMatrix*vec4(p,1.)).xyz;
 float port=max(-.004,r.y-base.y-immersion.w);
 vec2 projected=r.xz-padSun.xz*(port/max(.084,padSun.y));
 gl_Position=vec4((projected-padCentre)*.2,abs(base.y-padDatum)>.205?2.:0.,1.);
}
`;
const intercept=`
varying float tissue;
void main(){
 // Petioles are already underwater. Effective optical thicknesses are estimates.
 if(abs(tissue)<.007)discard;
 vec3 cut=tissue>0.?vec3(.846,.834,.807):tissue<-.76?vec3(.881,.904,.951):vec3(.949,.864,.938);
 gl_FragColor=vec4(cut,1.);
}
`;
export function padShade(T,D,U){
 const screen=new T.Scene(),light=new T.OrthographicCamera(-1,1,1,-1,0,1);
 screen.background=new T.Color(0);
 const centre={value:new T.Vector2()},datum={value:0},map={value:null},cover={value:0};
 const mask=new T.ShaderMaterial({uniforms:{padSun:U.sun,padNight:U.night,padDatum:datum,padCentre:centre},
 vertexShader:projectLeaf,fragmentShader:intercept,side:T.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false});
 const copies=new Map(),properties={leafShade:map,leafCover:cover};
 let cache;
 const stats={near:0,pixels:0,passes:0};
 function paint(renderer,k,cx,cz,sx,sz,q){
  cover.value=0;stats.near=0;
  const layers=D.floraFloat?.layers;
  if(!layers||q<2||!api.enabled)return;
  centre.value.set(cx-sx*k.depth,cz-sz*k.depth);datum.value=k.y;
  let hits=0;
  for(const copy of copies.values())copy.visible=false;
  for(const {mesh,kind} of layers){
    if(kind==='litter'||!mesh.visible||!mesh.count)continue;
    const m=mesh.instanceMatrix.array;
    let num=0;
    for(let i=0;i<mesh.count;i++){
     const a=i*16;
     if(Math.abs(m[a+13]-k.y)<.205&&Math.abs(m[a+12]-centre.value.x)<5.32&&Math.abs(m[a+14]-centre.value.y)<5.32)num++;
    }
    if(!num)continue;
    hits+=num;
    let copy=copies.get(mesh);
    if(!copy){
     copy=new T.InstancedMesh(mesh.geometry,mask,1);
     copy.instanceMatrix=mesh.instanceMatrix;
     copy.frustumCulled=false;copies.set(mesh,copy);screen.add(copy)
    }
    copy.count=mesh.count;copy.visible=true;
  }
  if(!hits)return;
  const dim=q===2?352:640;
  if(!cache||cache.width!==dim){
   cache?.dispose();
   cache=new T.WebGLRenderTarget(dim,dim,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false,depthBuffer:false});
   cache.texture.name='睡莲 · 直射光遮蔽';map.value=cache.texture;
  }
  renderer.setRenderTarget(cache);renderer.render(screen,light);cover.value=1;
  stats.near=hits;stats.pixels=dim;stats.passes++;
 }
 const api={paint,enabled:true,properties};
 if(__DEV__)Object.assign(api,{stats,getTarget:()=>cache});
 return api;
}

