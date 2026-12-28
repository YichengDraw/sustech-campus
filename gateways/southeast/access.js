import {T,D,standard,col,rng,signal} from '../../src/base.js';
import {Soup} from '../../src/geom.js';

// u follows the fence eastward, v goes out to Xueyuan Avenue.
// The inner end arcs towards the public 2021 street-view intersection.
export const axis=v=>5.7-.0062*Math.max(0,-6-v)**2;
function surface(name,texture,color,gain,n){
 let m=standard(name,color,.83,.01,{map:D.tex[texture],normalMap:D.tex[texture+'N'],normalScale:new T.Vector2(n,n),vertexColors:true,roughnessMap:D.tex[texture+'R']});
 m.color.set(color).multiplyScalar(gain);
 m.customProgramCacheKey=()=>'gate2-'+texture;
 m.onBeforeCompile=s=>{
  s.uniforms.gateWet=signal.wet;
  s.fragmentShader='uniform float gateWet;\n'+s.fragmentShader;
  const patch=texture==='asphalt'?`
    vec2 u=vMapUv;
    vec2 v=mat2(.857,.515,-.515,.857)*u;
    // Rotated, incommensurate samples prevent a crack repeating across both lanes.
    vec3 grains=texture2D(map,v*1.14).rgb*.39+texture2D(map,vec2(-v.y,v.x)*.719).rgb*.32
               +texture2D(map,mat2(.386,-.922,.922,.386)*u*1.55).rgb*.29;
    float off=abs(3.58*u.y),drain=smoothstep(3.05,3.51,off);
    float worn=1.-smoothstep(.09,.469,abs(abs(off-1.73)-.834));
    float dust=texture2D(map,vec2(.166*u.x,.368*u.y)).r;
    diffuseColor.rgb*=grains*(.923+.59*dust+.084*worn-.171*drain)*(1.-.273*gateWet);
  `:`
    vec3 tile=texture2D(map,vMapUv).rgb;
    diffuseColor.rgb*=tile*(1.-.21*gateWet);
  `;
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',patch).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.22,gateWet);')
 };
 return m
}
export function access(b,a,F){
 const tarmac=new Soup(),walk=new Soup(),paint=new Soup(),stone=new Soup(),r=rng(573);
 const gray=0xd8d4c8,ivory=0xedeae1,orange=0xf4bd55;
 function start(s){let v=-51;for(let k=0;k<5;k++)v=-53.295-.29*(axis(v)+s);return v}
 const end=s=>15.84-.005*(axis(16)+s);
 function path(s,v,h=.018){return F(axis(v)+s,v,h)}
 function band(mesh,left,right,v0,v1,h,c,scale=1,fn=path){
  const n=Math.ceil((v1-v0)/1.22);
  for(let k=0;k<n;k++){
   const p=v0+k*(v1-v0)/n,q=v0+(k+1)*(v1-v0)/n;
   mesh.quad(fn(left,p,h),fn(left,q,h),fn(right,q,h),fn(right,p,h),c,(q-p)/scale,(right-left)/scale,p/scale,left/scale)
  }
 }
 // Short dropped kerbs meet the two public road meshes. Only these raised lips need extra physics.
 const ramps=new Soup();
 for(let [i,j,mesh,height,scale] of [[-5.29,-3.51,walk,.036,2.15],[-3.51,3.51,tarmac,.018,3.58],[3.51,5.65,walk,.036,2.15]]){
  const segments=Math.ceil((j-i)/1.34);
  for(let k=0;k<segments;k++){
   const left=i+k*(j-i)/segments,right=i+(k+1)*(j-i)/segments;
   band(mesh,left,right,-46,14.84,height,0xffffff,scale);
   function join(a0,b0,a1,b1,y0,y1,lip=false){
    const A=path(left,a0,y0),B=path(left,a1,y1),C=path(right,b1,y1),E=path(right,b0,y0);
    mesh.quad(A,B,C,E,0xffffff,(a1-a0)/scale,(right-left)/scale,a0/scale,left/scale);
    if(lip)ramps.quad(A,B,C,E)
   }
   const S=start(left),Q=start(right),U=end(left),V=end(right);
   join(S-.29,Q-.29,S-.13,Q-.13,.019,.111,true);
   join(S-.13,Q-.13,S+.13,Q+.13,.111,.111,true);
   join(S+.13,Q+.13,S+1.27,Q+1.27,.111,height,true);
   const m=Math.ceil((-46-S-1.27)/1.12);
   for(let l=0;l<m;l++){
    let z=(x,k)=>x+1.27+(-46-x-1.27)*k/m;
    join(z(S,l),z(Q,l),z(S,l+1),z(Q,l+1),height,height)
   }
   join(14.84,14.84,U-.14,V-.14,height,.113,true);
   join(U-.14,V-.14,U+.14,V+.14,.113,.113,true);
   join(U+.14,V+.14,U+.31,V+.31,.113,.019,true)
  }
 }
 D.colliders.push({mesh:ramps.toMesh('white',false,false)});
 // Pad for the service door, flush with the east walk.
 for(let i=0;i<4;i++)band(walk,11.35+.95*i,11.35+.95*(i+1),-1.82,4.33,.036,0xffffff,2.15,F);
 // Continue walking along the campus boundary towards the main plaza.
 for(let [l,q] of [[-14.22,.41],[11.35,28.5]]){
  const n=Math.ceil((q-l)/1.14);
  for(let i=0;i<n;i++){
   let u=l+i*(q-l)/n,w=l+(i+1)*(q-l)/n;
   band(walk,u,w,9.36,11.85,.032,0xffffff,2.15,F);
   band(paint,u,w,10.12,10.346,.044,0xaf863a,2.15,F)
  }
 }
 for(let side of [-1,1]){
  const y=3.505*side;
  band(paint,y-.245*side-.048,y-.245*side+.048,-46.73,13.96,.033,orange);
  for(let v=-46.9;v<14.3;v+=1.18){
   if(v>-6.6&&v<-3.4||v>8.35&&v<12.1)continue;
   let h=.094,c=col(gray).multiplyScalar(.84+.21*r()),w=y-.075,t=y+.075;
   const A=path(w,v,h),B=path(w,v+1.16,h),C=path(t,v+1.16,h),E=path(t,v,h);
   stone.quad(A,B,C,E,c);stone.quad(B,A,path(w,v),path(w,v+1.16),c);stone.quad(E,C,path(t,v+1.16),path(t,v),c);
   stone.quad(A,E,path(t,v),path(w,v),c);stone.quad(C,B,path(w,v+1.16),path(t,v+1.16),c)
  }
  band(paint,side*4.85-.103,side*4.85+.103,-47,-3,.049,0xb3863a);
 }
 for(let v=-46;v<-.1;v+=5.2)if(v< -8)band(paint,-.058,.058,v,v+2.56,.032,ivory);
 for(let k=0;k<9;k++)band(paint,-3.05+.716*k,-2.72+.716*k,-6.1,-3.55,.033,ivory);
 for(let v of [-7.12,6.61])band(paint,v>0?.28:-3.22,v>0?3.22:-.28,v,v+.245,.034,ivory);
 // Recessed, slotted drains at the crossing. Keep bars flush with the walkway.
 for(let s of [-3.89,3.89]){
  band(paint,s-.165,s+.165,-5.74,-3.8,.042,0x202d30);
  for(let k=0;k<26;k++)band(paint,s-.16,s+.16,-5.74+.075*k,-5.722+.075*k,.046,0x919792)
 }
 b.group.add(tarmac.toMesh(surface('二号门 · 支路','asphalt',0xadaaa8,1.18,.29),false),
  walk.toMesh(surface('二号门 · 浅色步道','slabs',0xeceef4,2.74,.34),false),
  stone.toMesh(standard('二号门 · 路缘',0xffffff,.78,0,{side:T.DoubleSide,vertexColors:true}),false),paint.toMesh('white',false))
}
