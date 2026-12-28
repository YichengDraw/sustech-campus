// Folds of the same width at a ridge as at its eave on the two pitched slopes.
// The three courtyard sectors use tapered pans instead. Colours and dimensions
// of the metalwork are inferred, not measured from the timber-screen photographs.
import {wideBeam} from './course.js';

export function coatedRoof(k){
 const {surface,tex}=k.materials;
 const roof=surface('coat','深褐氟碳覆层屋面',.441,.344,[1,1,1],{normalMap:tex.concreteN,normalScale:new k.T.Vector2(.024,.021)});
 roof.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 seamUv;\n'+s.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\nseamUv=uv;');
    s.fragmentShader='varying vec2 seamUv;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      // Narrow bands are progressively integrated over the pixel footprint.
      float sw=max(.0008,fwidth(seamUv.x));
      float sub=1.-smoothstep(.15,.59,sw);
      float sideDist=min(seamUv.x,1.-seamUv.x);
      float groove=(1.-smoothstep(.013,.072+sw,sideDist))*sub;
      float lower=1.-smoothstep(.015,.217,seamUv.y);
      float stain=0.;
      #ifdef USE_NORMALMAP
        float part=dot(vColor.rgb,vec3(16.7,3.89,8.7));
        vec2 t=vec2(seamUv.x*.98+part,seamUv.y*.304+part*.43);
        stain=clamp(dot(texture2D(normalMap,t).xy-vec2(.5),vec2(1.41,.964)),-.38,.44);
      #endif
      diffuseColor.rgb*=1.-groove*.127-lower*.084+stain*.181;
      roughnessFactor=clamp(roughnessFactor+.074*stain+.027*lower-.039*groove,.15,.81);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      // Shallow roll forming and the small crown of a long sheet create a
      // changing line highlight as the camera looks across the roof.
      vec3 ddx=dFdx(-vViewPosition),ddy=dFdy(-vViewPosition);
      vec3 tu=cross(ddy,normal)*dFdx(seamUv.x)+cross(normal,ddx)*dFdy(seamUv.x);
      float bend=.014*sin(6.2831853*seamUv.x)+.0054*sin(12.56637*seamUv.x+.286*seamUv.y);
      normal=normalize(normal-(tu*inversesqrt(max(1.e-15,dot(tu,tu))))*(bend*sub+groove*(seamUv.x-.5)*.107));
    `)
 };
 roof.customProgramCacheKey=()=> 'greenway_coat_2';
 surface('hem','肋条与滴水折边',.384,.394);
}

// A clipped pan may be a triangle or a polygon. Keep the winding of all
// faces so both real-time shadows and the irradiance pass see a closed roof.
export function pan(k,p,poly,uv,tint){
 const n=poly.length;
 for(let i=1;i<n-1;i++){
    const [a,b,c]=[poly[0],poly[i],poly[i+1]];
    const side=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
    if(Math.abs(side)<1e-7)continue;
    const F=side<0?[a,b,c,c]:[a,c,b,b];
    k.face('coat',...F.map(([x,z])=>p(x,z)),tint,F.flatMap(([x,z])=>uv(x,z)))
 }
}

// A folded lock, with both sloping shoulders and a flattened cap. This uses
// one batch per site and avoids hundreds of separate extruded mesh instances.
export function seam(k,A,B,base=0x78675a,w=.037){
 const dx=B[0]-A[0],dz=B[2]-A[2],L=Math.hypot(dx,dz);
 if(L<.026)return;
 const across=(a,u,v)=>[a[0]-dz/L*u*w,a[1]+v*w,a[2]+dx/L*u*w];
 const parts=[[-.42,-.06],[-.223,.187],[-.196,.962],[-.116,1.068],[.208,1.068],[.22,.209],[.451,-.055]];
 let prev=parts[0],j=0;
 for(let x of parts.slice(1)){
    k.face('hem',across(A,...prev),across(A,...x),across(B,...x),across(B,...prev),k.tint(base,[.71,.89,1.21,1.153,.927,.697][j++]));
    prev=x
 }
}

export function gutter(k,h,points,slope,columns){
 const width=.192,tint=0x665345;
 for(let [a,b]of points){
    const f=h.ax(...a,...b),L=f.L;
    if(L<.072)continue;
    const y0=h.g+slope(...a)-.057,y1=h.g+slope(...b)-.057;
    // The folded outer lip catches rain below the standing seams, with the
    // dark slot continuous between adjacent fascia boards.
    for(let [d,y,w,t,color]of [[.094,-.049,.137,.076,0x382d25],[.169,-.048,.019,.115,tint],[.182,.008,.053,.019,0x947868],[.112,-.135,.073,.038,0x745844]]){
      wideBeam(k,'hem',f.at(0,y0+y,d),f.at(L,y1+y,d),w,t,color)
    }
    const n=Math.max(1,Math.round(L/1.295));
    for(let i=0;i<n;i++){
       let s=(i+.5)/n,y=(1-s)*y0+s*y1;
       f.box('hem',L*s,y-.121,width*.643,.038,.027,.159,0x38302a);
       f.box('hem',L*s,y-.053,width*.951,.038,.149,.023,0x6d5543)
    }
 }
 // Downpipes remain in the column shadow. The exposed diameter is 102 mm.
 for(let [u,v,x,z] of columns){
   const p=(y)=>h.p(u,v,y),y=slope(x,z)-.181;
   const a=p(y-.593),b=h.p(x,z,y-.144);
   k.beam('hem',p(.164),a,.051,tint,1,12);
   k.beam('hem',a,b,.051,tint,1,12);k.beam('hem',b,h.p(x,z,y+.099),.051,tint,1,12);
   k.beam('hem',p(.008),p(.372),.063,0x513e2f,1,12);
   for(let t of [.382,1.183,2.764,y-.622])k.beam('hem',p(t-.021),p(t+.021),.058,0x826854,1,12);
   k.beam('hem',h.p(x,z,y+.074),h.p(x,z,y-.099),.091,0x443931,.65,12)
 }
}
