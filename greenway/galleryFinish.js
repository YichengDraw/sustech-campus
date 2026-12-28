// The gallery at the crest has horizontal boards, vertical battens and a
// small deck of individual ash planks. All dimensions here are in metres.
// Only face attributes change. Static illumination charts and navigation
// retain exactly the same vertices, indices, origins and material names.
function boardCorners(T,geo){
 const p=geo.getAttribute('position'),uv=geo.getAttribute('uv');
 if(!p||!uv||p.count%4)return 0;
 const joints=new Float32Array(p.count*4);
 const edge=(a,b)=>Math.hypot(p.getX(a)-p.getX(b),p.getY(a)-p.getY(b),p.getZ(a)-p.getZ(b));
 let count=0;
 for(let i=0;i<p.count;i+=4){
   const x=.5*(p.getX(i)+p.getX(i+2)),z=.5*(p.getZ(i)+p.getZ(i+2)),y=.5*(p.getY(i)+p.getY(i+2));
   if(x<648||x>663||z< -680||z> -662||y<44.55||y>49.57)continue;
   const w=edge(i,i+1),h=edge(i,i+3);
   if(Math.min(w,h)<.025)continue;
   joints.set([0,0,w,h,w,0,0,h,w,h,0,0,0,h,w,0],4*i);
   const a=Math.sin(x*18.599+z*5.897+y*13.341)*956.192;
   const b=Math.sin(x*12.167+z*15.012+y*8.743)*2083.61;
   const du=a-Math.floor(a),dv=b-Math.floor(b);
   for(let j=0;j<4;j++){
      const k=i+j;
      uv.setXY(k,uv.getX(k)+du,uv.getY(k)+dv)
   }
   count++;
 }
 if(count){
   uv.needsUpdate=true;
   geo.setAttribute('edgeSpace',new T.BufferAttribute(joints,4));
 }
 return count;
}
const surface=`
    // Each piece takes a different crop out of the shared oak texture.
    vec2 boardMin=min(stave.xy,stave.zw);
    float inset=min(boardMin.x,boardMin.y);
    float span=stave.x+stave.z;
    float woodHere=step(.012,span);
    float broad=max(fwidth(stave.x),fwidth(stave.y));
    float detail=woodHere*(1.-smoothstep(.006,.031,broad));
    float bevel=clamp(1.-inset/.0045,0.,1.);
    // Do not average a subpixel highlight into a line of sparkles.
    float edgeTurn=bevel*bevel*woodHere*(1.-smoothstep(.0012,.0044,broad));
    vec3 woodFine=texture2D(deckFibres,staveUV).rgb;
    float fibre=clamp(4.761*woodFine.r+.423*woodFine.g-.246,-.195,.323);
    diffuseColor.rgb*=vec3(1.)+detail*fibre*vec3(.334,.396,.445);
    diffuseColor.rgb*=1.-.076*edgeTurn;
`;
const bevel=`
    // Surface gradients of the real image and the rolled board edge.
    vec3 jx=dFdx(-vViewPosition),jy=dFdy(-vViewPosition);
    vec3 xx=cross(jy,normal),yy=cross(normal,jx);
    float j=dot(jx,xx);
    float relief=-.00082*edgeTurn+.00055*detail*fibre;
    vec3 smoothSlope=xx*dFdx(relief)+yy*dFdy(relief);
    normal=normalize(max(abs(j),.0000000001)*normal-sign(j)*smoothSlope);
`;
function boardModel(m,texture,kind){
 m.defaultAttributeValues={...m.defaultAttributeValues,edgeSpace:[0,0,0,0]};
 const old=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=(s,r)=>{
    old.call(m,s,r);
    s.uniforms.deckFibres={value:texture};
    s.vertexShader='attribute vec4 edgeSpace; varying vec4 stave; varying vec2 staveUV;\n'+s.vertexShader
     .replace('#include <project_vertex>',`
        #include <project_vertex>
        stave=edgeSpace;
        staveUV=${kind==='upright'?'uv':'uv.yx'}*vec2(1.765,.857);
     `);
    s.fragmentShader='varying vec4 stave; varying vec2 staveUV; uniform sampler2D deckFibres;\n'+s.fragmentShader
      .replace('#include <roughnessmap_fragment>',surface+`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(1.-edgeTurn*.097-detail*fibre*.296),.271,.978);
      `)
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+bevel);
 };
 m.customProgramCacheKey=()=>key+'__crest_joinery_'+kind;
}
export function galleryFinish(k){
 const {T,mat}=k,texture=k.materials.tex.wood;
 if(!texture)return;
 const mapping=new Map(['oak','upright','slats'].map(n=>[mat[n],n]));
 const used=new Set(),stats={};
 k.group.traverse(o=>{
   const id=mapping.get(o.material);
   if(!id||!o.isMesh||o.isInstancedMesh)return;
   const count=boardCorners(T,o.geometry);
   if(count){used.add(id);stats[id]=(stats[id]||0)+count}
 });
 for(const id of used)boardModel(mat[id],texture,id);
 k.out.galleryFinish=stats
}
