// World-space bridge shadows for the existing water pass. Register full-width
// rectangles during construction; neither meshes nor render passes are added.
// The shader source is identical on all sheets. Only nearby spans are sent to
// a given water body, and empty sheets bypass the projection entirely.
import {D,H,T,clamp,inside,nearestEdge,signal as U} from '../../src/base.js';

const LIMIT=16;
const header=`
 uniform int bridgeCount;
 uniform vec4 bridgeAxis[${LIMIT}],bridgeSize[${LIMIT}],bridgeExtent;
 uniform float bridgeCloud;
`;
const body=`
 if(bridgeCount>0 && all(greaterThanEqual(vWorld.xz,bridgeExtent.xy)) && all(lessThanEqual(vWorld.xz,bridgeExtent.zw))){
   vec2 solar=sunDir.xz/max(.31,sunDir.y);
   float direct=(1.-bridgeCloud*.6)*smoothstep(.0,.186,sunDir.y);
   float occlusion=0.;
   for(int idx=0;idx<${LIMIT};idx++){
     if(idx>=bridgeCount)break;
     vec4 axisB=bridgeAxis[idx],sizeB=bridgeSize[idx];
     vec2 deltaB=vWorld.xz-axisB.xy;
     if(dot(deltaB,deltaB)>dot(sizeB.xy+vec2(8.8),sizeB.xy+vec2(8.8)))continue;
     mat2 localB=mat2(axisB.z,-axisB.w,axisB.w,axisB.z);
     vec2 deckB=localB*deltaB;
     vec2 shiftB=localB*clamp(sizeB.z*solar,vec2(-5.7),vec2(5.7));
     vec2 offsetB=abs(deckB+shiftB)-sizeB.xy;
     vec2 nearB=abs(deckB)-sizeB.xy;
     float widthB=min(sizeB.y*.45,1.73);
     float skyBeneath=1.-smoothstep(-widthB,.93+sizeB.z*.286,max(nearB.x,nearB.y));
     float shadeB=1.-smoothstep(-.22,.471+.166*sizeB.z,max(offsetB.x,offsetB.y));
     occlusion=max(occlusion,(.352*skyBeneath+.337*direct*shadeB)*sizeB.w);
   }
   occlusion*=1.-night*.564;
   rgb=mix(rgb,vec3(.009,.024,.022)*(1.-.843*night),min(.86,occlusion));
 }
`;

const bound=new WeakSet();
function attach(mats){
 if(bound.has(mats))return;
 const before='float fog=1.-exp(-dis*dis*farFog*farFog);';
 for(let {material} of mats){
   const src=material.fragmentShader;
   if(!src.includes(before)||material.uniforms.bridgeCount)continue;
   const vectors=()=>({value:Array.from({length:LIMIT},()=>new T.Vector4())});
   Object.assign(material.uniforms,{
     bridgeCount:{value:0},bridgeAxis:vectors(),bridgeSize:vectors(),
     bridgeExtent:{value:new T.Vector4(1e5,1e5,-1e5,-1e5)},bridgeCloud:U.cloud
   });
   // Keep the ecology module's normal, fish and reflection hooks unchanged.
   material.fragmentShader=header+src.replace(before,body+before);
   material.needsUpdate=true;
 }
 bound.add(mats);
}

function nearby(k,A,B,L,pad){
 const b=k.b;
 if(b&&(Math.max(A[0],B[0])+pad<b.minx||Math.min(A[0],B[0])-pad>b.maxx||
        Math.max(A[1],B[1])+pad<b.minz||Math.min(A[1],B[1])-pad>b.maxz))return false;
 const ring=k.rings[0],n=Math.ceil(L/6);
 for(let j=0;j<=n;j++){
   const f=j/n,x=A[0]+(B[0]-A[0])*f,z=A[1]+(B[1]-A[1])*f;
   if(inside(x,z,ring)||nearestEdge(x,z,ring).d<=pad)return true;
 }
 return false;
}

// Coordinates are [x,z] pairs in metres. All heights use clearance from the
// water surface to the underside. When omitted it is inferred per water body.
export function shadeDeck(A,B,width,clearance,strength=1){
 const sheets=D.waterMats;
 if(!sheets?.length||!(width>0&&strength>0))return 0;
 const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz);
 if(L<.08)return 0;
 const x=(A[0]+B[0])*.5,z=(A[1]+B[1])*.5,w=width*.5;
 const pad=w+7.82;
 attach(sheets);
 let count=0;
 for(let {k,material} of sheets){
   if(k.type==='pool'||!nearby(k,A,B,L,pad))continue;
   const u=material.uniforms;
   if(!u.bridgeCount)continue;
   let h=clamp(clearance??(H(x,z)-k.y-.5),.24,6.74);
   let idx=u.bridgeCount.value,slot=-1;
   for(let j=0;j<idx;j++){
     const q=u.bridgeAxis.value[j];
     if(Math.abs(q.x-x)+Math.abs(q.y-z)<.014&&Math.abs(q.z*dx/L+q.w*dz/L)>.9999){
       slot=j;break
     }
   }
   if(slot===-1){
    if(idx>=LIMIT)continue;
    slot=u.bridgeCount.value++;
   }
   u.bridgeAxis.value[slot].set(x,z,dx/L,dz/L);
   u.bridgeSize.value[slot].set(L*.5+.11,w,h,strength);
   let e=u.bridgeExtent.value;
   e.set(Math.min(e.x,A[0]-pad,B[0]-pad),Math.min(e.y,A[1]-pad,B[1]-pad),
     Math.max(e.z,A[0]+pad,B[0]+pad),Math.max(e.w,A[1]+pad,B[1]+pad));
   count++;
 }
 return count;
}

export function shadeRoad(r,width=r.w+2*(r.side||0),clearance,strength=1){
 const P=r.pts;
 let count=0;
 for(let i=1;i<P.length;i++)count+=shadeDeck(P[i-1],P[i],width,clearance,strength);
 return count
}
