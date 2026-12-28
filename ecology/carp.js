// Normalized body stations: distance from the snout, section height, half-height,
// half-width. The pectoral and caudal fins are independent ruled surfaces.
import {T,TAU,lerp,clamp,signal as U} from '../src/base.js';
const profile=[
 [0,-.013,.008,.016],[.015,-.011,.017,.023],[.034,-.005,.028,.031],
 [.064,.001,.044,.046],[.112,.004,.059,.057],[.163,.006,.077,.066],
 [.21,.009,.090,.071],[.272,.009,.106,.076],[.34,.008,.111,.076],
 [.41,.009,.108,.069],[.48,.010,.101,.061],[.55,.009,.087,.048],
 [.62,.008,.071,.038],[.68,.007,.054,.028],[.745,.008,.038,.021],
 [.792,.008,.030,.015],[.837,.007,.025,.010],[.858,.006,.018,.003]
];
function sample(s){
 let i=1;while(i<profile.length-1&&profile[i][0]<s)i++;
 let a=profile[i-1],b=profile[i],t=clamp((s-a[0])/(b[0]-a[0]),0,1);
 return [lerp(a[1],b[1],t),lerp(a[2],b[2],t),lerp(a[3],b[3],t)];
}
export function carpGeometry(){
 const pos=[],attr=[],idx=[];
 const v=(s,y,z,kind=0,u=0,f=0)=>{
   let j=pos.length/3;pos.push(.414-s,y,z);attr.push(kind,u,f);return j;
 };
 function grid(n,m,fn){
   let start=pos.length/3;
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
     fn(i/n,j/m);
     if(!i||!j)continue;
     let a=start+(i-1)*(m+1)+j-1,b=a+m+1;
     idx.push(a,b,a+1,a+1,b,b+1)
   }
 }
 grid(34,20,(u,t)=>{
   let s=.858*u,[y,h,w]=sample(s),a=t*TAU;
   v(s,y+Math.cos(a)*h,Math.sin(a)*w,0,t,0)
 });
 for(let side of [-1,1]){
   // Golden iris and raised dark lens.
   for(let [k,s,y,z,r] of [[3,.098,.021,.053,.0122],[4,.095,.023,.061,.0076],[5,.0916,.026,.0665,.0029]]){
     grid(6,10,(u,t)=>{
       let r0=Math.sin(u*Math.PI)*r;
       v(s+r0*Math.sin(t*TAU),y+Math.cos(u*Math.PI)*r,(z+r0*Math.cos(t*TAU))*side,k,t,0);
     });
   }
   // Pectorals, ventral pair, and barbels below the mouth.
   for(let [near,back,height,width,reach,drop] of [[.182,.318,-.016,.053,.117,.029],[.502,.606,-.041,.029,.066,.016]]){
     grid(6,14,(u,f)=>{
       let a=f*1.58+.04,r=reach*(.53+.52*Math.sin(f*2.33+.46))*u;
       v(lerp(near,back,f*.48)+r*Math.sin(a),height-drop*u+.014*Math.sin(f*3.14)*u,
         side*(width-.009*f+r*Math.cos(a)),1,u,f)
     });
   }
   grid(7,4,(u,t)=>v(.01+u*.055,-.021-.018*u+.0019*Math.sin(TAU*t),side*(.017+.031*u+.002*Math.cos(TAU*t)),2,t,0))
 }
 for(const [s0,s1,h,sign] of [[.299,.667,.078,1],[.589,.744,.043,-1]]){
   grid(19,3,(u,t)=>{
     let s=lerp(s0,s1,u),[yc,r]=sample(s);
     v(s+t*(1-u)*.078,yc+sign*(.922*r+t*h*(1-u*.71)*Math.pow(Math.sin(Math.PI*u),.44)),.0018*Math.sin(18*u),6,t,u)
   });
 }
 // Paired lobes taper to unequal tips around a notch at the fork.
 grid(9,24,(u,t)=>{
   let f=2*t-1,extent=.132+.07*Math.pow(Math.abs(f),1.45);
   v(.786+u*extent,.008+f*(.025+.102*u*(1+.065*f))*(1-.18*u*u),.0028*Math.cos(f*12)*u,7,u,t);
 });
 // Underslung mouth with separate lip and opening.
 grid(6,10,(u,t)=>v(.003+.005*Math.sin(TAU*t)*Math.sin(Math.PI*u),-.013+.011*Math.cos(Math.PI*u),.018*Math.cos(TAU*t)*Math.sin(Math.PI*u),8,t,0));
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('anatomy',new T.Float32BufferAttribute(attr,3));g.setIndex(idx);g.computeVertexNormals();
 return g;
}
const v=`
 attribute vec3 anatomy;
 uniform vec3 lensEye;
 uniform float passMap, lakeY;
 attribute vec4 locationSize, headingPhase, pattern;
 varying vec3 vN,vBody,vFeatures;
 varying vec4 vPattern;
 varying vec3 vWorld;
 void main(){
   vec3 p=position;
   float s=.414-p.x,bend=headingPhase.w,phase=headingPhase.z;
   float amp=.006+.147*s*s*s;
   float phaseAt=phase-6.85*s;
   float swing=amp*sin(phaseAt)+bend*(.32-s)*(.32-s)*.36;
   float slope=.441*s*s*sin(phaseAt)-6.85*amp*cos(phaseAt)+.72*bend*(s-.32);
   if(anatomy.x>.5&&anatomy.x<1.5){
     p.y+=anatomy.y*.035*cos(phase*1.44-.5*anatomy.z);
     p.z*=1.+anatomy.y*(.144*sin(phase*1.44)-.095);
   }
   vBody=p;vPattern=pattern;vFeatures=anatomy;
   p.x+=slope*p.z*.62;
   p.z+=swing;
   p.y+=.005*sin(phase*.67-s*3.);
   vec2 fw=headingPhase.xy,lt=vec2(-fw.y,fw.x);
   vec3 w=locationSize.xyz+vec3((fw*p.x+lt*p.z).x,p.y,(fw*p.x+lt*p.z).y)*locationSize.w;
   vec3 n=normal;n.x+=slope*n.z;n=normalize(n);
   vN=vec3((fw*n.x+lt*n.z).x,n.y,(fw*n.x+lt*n.z).y);
   vWorld=w;
   if(passMap>.5){
     // Map each vertex to its own ray exit point. This keeps fine fin tips
     // continuous when the viewer and the fish are at very different angles.
     vec2 uv=w.xz;
     for(int j=0;j<3;j++){
       vec2 d=lensEye.xz-uv;
       float h=max(.04,lensEye.y-lakeY);
       uv=w.xz+.75019*max(.0,lakeY-w.y)*d*inversesqrt(h*h+.437215*dot(d,d));
     }
     w.xz=uv;
   }
   gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }
`;
const f=`
 uniform float passMap, lakeY, dusk, cloud, tick;
 uniform vec3 sun,lensEye;
 varying vec3 vN,vBody,vFeatures;
 varying vec4 vPattern;
 varying vec3 vWorld;
 float rnd(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
 }
 float valueNoise(vec2 p){
   vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
   return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),f.x),
     mix(rnd(i+vec2(0.,1.)),rnd(i+vec2(1.,1.)),f.x),f.y);
 }
 void main(){
   float s=.414-vBody.x,kind=vFeatures.x,key=vPattern.y;
   vec3 n=normalize(vN);n*=gl_FrontFacing?1.:-1.;
   vec3 eye=normalize((passMap>.5?lensEye:cameraPosition)-vWorld),L=normalize(sun);
   vec3 snow=vec3(.90,.825,.694),vermilion=vec3(1.,.087,.013),ink=vec3(.016,.017,.022),gold=vec3(1.,.505,.044);
   vec3 natural=vec3(.17,.165,.092);
   vec2 p=vec2(s,vBody.z+.26*vBody.y)*vec2(9.3,11.2)+vPattern.z*17.;
   float band=valueNoise(p*.78)+.25*valueNoise(p*1.89)+.08*valueNoise(p*6.34);
   float blot=valueNoise(p*1.54+114.)+.27*valueNoise(p*3.41);
   float orange=smoothstep(.65,.699,band),black=smoothstep(.778,.834,blot);
   vec3 body=mix(snow,vermilion,orange);
   if(key<.5)body=mix(body,ink,black);
   else if(key<1.5)body=mix(snow,vermilion,smoothstep(.502,.55,band));
   else if(key<2.5)body=mix(gold,vec3(1.,.78,.208),band*.7);
   else if(key<3.5)body=mix(ink,vermilion,smoothstep(.74,.80,band));
   else if(key<4.5)body=mix(snow,vermilion,1.-smoothstep(.045,.055,length(vec2(s-.137,vBody.z)*vec2(.8,1.23))));
   else if(key<5.5)body=mix(ink,snow,smoothstep(.57,.63,band));
   else if(key<6.5)body=mix(vec3(.977,.123,.014),gold,smoothstep(.63,.92,band));
   else body=natural*(.53+.8*band);
   body*=vPattern.x;
   body=mix(body,snow*.79,smoothstep(.025,.106,-vBody.y)*.83);
   if(kind<.5){
     // Alternating offset scallops run around the flank; gill cover on the head.
     vec2 tile=vec2(s*35.,vFeatures.y*20.);
     tile.x+=step(1.,mod(floor(tile.y),2.))*.5;
     vec2 local=fract(tile)-.5;
     float seam=abs(local.x-.184+.84*local.y*local.y);
     float scale=smoothstep(.176,.238,s)*(1.-smoothstep(.72,.828,s));
     body*=1.+scale*(.13*(rnd(floor(tile)+vPattern.z)-.4)-.22*(1.-smoothstep(.01,.115,seam)));
     float oper=abs(s+.073*abs(vBody.y*10.)-.189);
     body*=1.-.36*exp(-344.*oper)*smoothstep(.019,.052,abs(vBody.z));
     float lateral=1.-smoothstep(.001,.006,abs(vBody.y-.003*sin(s*11.)));
     body*=1.-.25*lateral*scale;
   }else if(kind>2.5&&kind<3.5)body=vec3(.832,.547,.157);
   else if(kind>3.5&&kind<4.5)body=vec3(.004,.003,.002);
   else if(kind>4.5&&kind<5.5)body=vec3(1.29);
   else if(kind>7.5)body=vec3(.66,.226,.141);
   else{
     float rays=pow(.5+.5*cos(vFeatures.z*102.),4.);
     body=mix(body,key<6.5?snow:natural,.32+.32*vFeatures.y)*(.77+.27*rays);
   }
   float lit=.396+.48*max(0.,dot(n,L))*(1.-cloud*.72)+.212*max(n.y,0.);
   vec3 c=body*lit+.086*pow(max(0.,dot(n,normalize(eye+L))),34.)*vec3(1.,.92,.75);
   if(passMap>.5){
     gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),clamp(1.01+vWorld.y-lakeY,.11,.998));
   }else{
     float path=length(cameraPosition-vWorld);
     float sunNet=.54+.28*sin(vWorld.x*17.+tick*1.63)+.18*sin(vWorld.z*19.-tick);
     c=mix(c*(.76+.35*sunNet),vec3(.036,.121,.097),1.-exp(-path*.49));
     gl_FragColor=vec4(c*(1.-.93*dusk),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }
 }
`;
// One reusable dorsal image, populated from exactly the mesh and tail pose
// encountered by the swimmer, depths encoded in A. Only the closest school is drawn.
export function shoalPass(quality){
 const scene=new T.Scene(),size=quality===0?736:quality>=2?1664:1280;
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,6);
 camera.up.set(0,0,-1);
 let target=null,prev=-100,owner=null;
 const oldColor=new T.Color();
 const base=carpGeometry();
 function make(x,z,y,span,count){
   const g=new T.InstancedBufferGeometry();
   g.setIndex(base.index);
   for(let k of Object.keys(base.attributes))g.setAttribute(k,base.attributes[k]);
   const perInstance=()=>new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage);
   const loc=perInstance(),phase=perInstance(),pattern=perInstance();
   g.setAttribute('locationSize',loc);g.setAttribute('headingPhase',phase);g.setAttribute('pattern',pattern);
   g.instanceCount=count;
   const uniforms={passMap:{value:0},lakeY:{value:y},lensEye:{value:new T.Vector3()},dusk:U.night,cloud:U.cloud,sun:U.sun,tick:U.time};
   const mat=new T.ShaderMaterial({name:'水下 · 锦鲤与小鱼',uniforms,vertexShader:v,fragmentShader:f,side:T.DoubleSide});
   let mesh=new T.Mesh(g,mat),copy=new T.Mesh(g,mat);
   mesh.frustumCulled=copy.frustumCulled=false;mesh.visible=false;mesh.name='水下的鱼群';
   function capture(r,dt,t,distance,eye){
     let interval=distance<8?(quality===0?.032:.015):distance<16?.04:.083;
     if(owner===copy&&target&&t-prev<interval)return target.texture;
     if(!target){
       target=new T.WebGLRenderTarget(size,size,{depthBuffer:true,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});
       target.texture.name='鱼鳞色彩与水深';
     }
     camera.left=camera.bottom=-.5*span;camera.right=camera.top=.5*span;
     camera.position.set(x,y+2,z);camera.lookAt(x,y,z);camera.updateProjectionMatrix();
     if(owner!==copy){
       if(owner)scene.remove(owner);
       scene.add(copy);owner=copy;
     }
     let output=r.getRenderTarget(),alpha=r.getClearAlpha(),clear=r.autoClear;
     r.getClearColor(oldColor);
     r.autoClear=true;r.setClearColor(0,0);
     uniforms.passMap.value=1;uniforms.lensEye.value.copy(eye);
     r.setRenderTarget(target);r.render(scene,camera);
     r.setRenderTarget(output);r.setClearColor(oldColor,alpha);r.autoClear=clear;
     uniforms.passMap.value=0;prev=t;
     return target.texture;
   }
   return {mesh,phase,loc,pattern,capture};
 }
 return {make,dispose(){target?.dispose();base.dispose()}}
}

