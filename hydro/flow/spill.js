// Existing upper pieces are in metres, with UV.y following the stone face.
// Attach distances to the two free edges, and arclength at the foot of the nappe.
function describe(T,mesh,broad){
 const geo=mesh.geometry,uv=geo.attributes.uv
 const data=[]
 const n=broad?uv.count:20
 for(let i=0;i<uv.count;i+=n){
  const lo=uv.getX(i),hi=uv.getX(i+1),end=broad?2.54:uv.getY(i+n-2)
  for(let j=i;j<i+n;j++)data.push(uv.getX(j)-lo,end,hi-uv.getX(j))
 }
 geo.setAttribute('margin',new T.Float32BufferAttribute(data,3))
}
// The eight timber headers stand above the upstream water surface. Feed the
// small jets through recessed openings rather than climbing the dry top lip.
function timber(T,ports,scene,material){
 const v=[],uv=[],m=[],idx=[],wall=[],faces=[],color=[]
 function panel(a,b,c,d,k){
  const i=wall.length/3
  wall.push(...a,...b,...c,...d)
  faces.push(i,i+1,i+2,i,i+2,i+3)
  for(let j=0;j<4;j++)color.push(k*.9,k,k*.976)
 }
 for(let [x,z,nx,nz,width,h,b,kind]of ports){
  if(kind!==1)continue
  const r=width*.5
  const point=(u,y,d)=>[x+nz*u+nx*d,y,z-nx*u+nz*d]
  function line(u0,u1,y0,y1,d,k){
   panel(point(u0,y0,d),point(u1,y0,d),point(u1,y1,d),point(u0,y1,d),k)
  }
  line(-r-.044,r+.044,h-.181,h+.006,.059,.005)
  for(const s of [-1,1]){
   const side=s*(r+.012)
   line(side-.016,side+.016,h-.18,h+.023,.076,.106)
   panel(point(side,h+.017,.058),point(side,h+.017,.076),point(side,h-.183,.076),point(side,h-.183,.058),.058)
  }
  for(const y of [h+.011,h-.177]){
   line(-r-.029,r+.029,y-.011,y+.011,.078,.076)
   panel(point(-r-.029,y+.011,.053),point(r+.029,y+.011,.053),point(r+.029,y+.011,.078),point(-r-.029,y+.011,.078),.186)
  }
  const steps=15,slices=26,start=h-.038,speed=.86,flight=Math.sqrt(2*(start-b+.021)/9.81)
  for(let j=0;j<=steps;j++){
   const fraction=j/steps,t=flight*fraction
   for(let a=0;a<=slices;a++){
    let u=width*a/slices-r
    const sag=(.018*Math.sin(8.3*u+x)+.009*Math.sin(26*u+z))*fraction
    const i=v.length/3
    v.push(...point(u*(1.-.031*fraction),start-4.905*t*t,.077+speed*t+sag))
    uv.push(u+x,t*2.56)
    m.push(r+u,flight*2.56,r-u)
    const next=i+slices+1
    if(a<slices&&j<steps)idx.push(i,i+1,next,next,i+1,next+1)
   }
  }
 }
 const mount=(xyz,tri,m,name)=>{
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setIndex(tri)
  const o=new T.Mesh(geo,m)
  scene.add(o);o.name=name
  return o
 }
 const sheet=mount(v,idx,material,'木槛 · 跌水')
 sheet.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 sheet.geometry.setAttribute('margin',new T.Float32BufferAttribute(m,3))
 sheet.renderOrder=2
 const slot=mount(wall,faces,new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.29,side:T.DoubleSide}),'木槛 · 出水唇')
 slot.geometry.setAttribute('color',new T.Float32BufferAttribute(color,3))
 slot.geometry.computeVertexNormals();slot.receiveShadow=true
 return [sheet,slot]
}
function curtains(T,uniforms,wide,wood){
 return new T.ShaderMaterial({
  name:wide?'大沙河 · 逐级跌水':wood?'木槛 · 水帘':'花园 · 白水',
  uniforms,defines:{BROAD:+wide,TIMBER:+wood},side:T.DoubleSide,forceSinglePass:true,
  transparent:true,depthWrite:false,
  vertexShader:`
   uniform float tick,release;
   uniform vec2 gust;
   attribute vec3 margin;
   varying vec2 st;varying vec3 m;
   varying vec3 world;
   void main(){
    vec3 p=position;
    #if TIMBER == 1
     float s=uv.y/max(.1,margin.y);
     float wave=.009*sin(uv.x*32.1+uv.y*6.2-tick*15.)+.013*sin(uv.x*9.1+uv.y*3.7-tick*9.);
     p.z+=s*(.088*release+wave);
     p.x-=s*.21*(.088*release+wave);
     // Approximate air drag on a 3 cm sheet, with a short fetch behind the lip.
     float flight=uv.y/2.56;
     p.xz+=gust*length(gust)*flight*flight*.0042;
    #endif
    st=uv;m=margin;world=p;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 st;varying vec3 m;
   varying vec3 world;
   uniform float phase,night,release,sunlight,flash,visibility;
   uniform vec3 haze,sunDir;
   uniform sampler2D ripple;
   float arcHash(vec2 p){
    vec3 v=fract(p.xyx*vec3(.1031,.11369,.13787));
    v+=dot(v,v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
   }
   float arcNoise(vec2 p){
    vec2 o=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(arcHash(o),arcHash(o+vec2(1.,0.)),f.x),
     mix(arcHash(o+vec2(.0,1.)),arcHash(o+vec2(1.)),f.x),f.y)-.5;
   }
   void main(){
    float u=st.x,v=st.y;
    float distanceEye=distance(cameraPosition,world);
    float tangent=clamp(1.-distanceEye/95.,0.,1.);
    float fall=max(.01,m.y);
    float progress=clamp(v/fall,0.,1.);
    // Wide streaks absorb the smaller ripples. UV.y is flight time on timber jets.
    float y=v;
    #if BROAD == 0 && TIMBER == 0
     y=sqrt(.07+v)*1.63;
    #endif
    mat2 rotate=mat2(.624,.781,-.781,.624);
    float move=y-2.17*phase;
    float dr=arcNoise(vec2(u*6.83+.066*phase,.82*move));
    vec2 a=texture2D(ripple,rotate*vec2(.118*u+.012*phase,.049*move)+.027*dr).rg-.5;
    vec2 b=texture2D(ripple,rotate*vec2(.316*u-.006*phase,.085*move)+.072*a).rg-.5;
    vec2 c=texture2D(ripple,rotate*vec2(.917*u+.05*a.x,.278*move)+.06*b).rg-.5;
    float strand=arcNoise(vec2(u*18.75+.76*dr+.028*phase,move*1.48));
    float vein=.53+.57*dr+.51*strand+.66*a.x+.69*b.y+.58*c.x;
    float noise=.44*b.x+.4*a.y+.26*c.y;
    #if BROAD == 1
     float divide=.57+.23*sin(1.67*u+.31)+.12*cos(u*3.4)+.123*sin(u*.57)+noise;
     float stream=smoothstep(.15,.78,divide+.252*release);
     float tail=1.-smoothstep(2.60,3.91,v+1.14*a.y);
     float ridge=1.-smoothstep(.015,.146,abs(fract((v-.196)*2.5+.5+.31*a.y)-.5)*.4);
     float churn=.23+.37*progress+.18*ridge+.23*noise;
     float cover=mix(.25,1.,stream)*smoothstep(.015,.69,min(m.x,m.z))*tail;
    #else
     float edge=smoothstep(.003,.078,min(m.x,m.z)+.059*a.x+.053*b.y);
     float stream=smoothstep(.295,.785,vein+.234*release);
     float churn=.116+.194*progress+.42*smoothstep(.59,1.04,progress+.61*a.y)+.38*noise+.169*stream+.225*strand;
     float cover=edge*(.29+.71*stream);
    #endif
    float bubbles=clamp(churn+.68*b.y+.36*c.y+.074*release,0.,1.);
    vec3 n=normalize(cross(dFdx(world),dFdy(world)));
    #if TIMBER == 1
     // Smooth the sheet normal through the ballistic arc.
     vec3 ideal=normalize(vec3(-.205*st.y*3.832,.86,st.y*3.832));
     n=normalize(mix(n,faceforward(ideal,-n,ideal),.5));
    #endif
    vec3 eye=normalize(cameraPosition-world);
    n=normalize(n+vec3(1.54*a.x+.52*c.x,1.32*b.y,.56*c.y));
    float fres=pow(1.-min(1.,abs(dot(eye,n))),4.);
    float shine=pow(max(0.,dot(reflect(-eye,n),sunDir)),32.)*sunlight;
    vec3 body=mix(vec3(.079,.196,.182),vec3(.37,.55,.6),fres);
    vec3 froth=vec3(.79,.88,.846)*(.93+.26*b.y+.21*c.x);
    vec3 col=mix(body,froth,bubbles)+vec3(1.3,1.17,1.)*shine*.62;
    col*=mix(.72,1.,sunlight)*(1.-.91*night);
    col+=flash*vec3(.12,.15,.21);
    col=mix(haze,col,exp(-.00000147*distanceEye*distanceEye-2.2*distanceEye/visibility));
    float opacity=clamp(.45+.51*bubbles+.17*fres+.09*release+.11*tangent*c.x,.14,.99);
    gl_FragColor=vec4(col,opacity*cover);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
}
function spray(T,uniforms,scene,ports,broad){
 const start=[],burst=[]
 let seed=712459
 const r=()=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 for(const [x,z,nx,nz,w,up,b,kind]of ports){
  if((kind===2)!==broad)continue
  const v0=kind===2?3.93:kind===0?.265:.077+.86*Math.sqrt(2*(up-b-.017)/9.81)
  const count=Math.ceil(w*(broad?64:49))
  for(let i=0;i<count;i++){
   const u=(r()-.5)*w*.976
   const v=v0+(r()-.23)*(broad?.406:.128)
   start.push(x+nx*v+nz*u,b+.014,z+nz*v-nx*u)
   const strength=.33+.155*r(),vy=.374+strength*Math.sqrt(19.62*(up-b))*r()**1.72
   const forward=.146+r()*.66,side=(r()-.5)*1.22
   burst.push(nx*forward+nz*side,vy,nz*forward-nx*side,r())
  }
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(start,3))
 geom.setAttribute('burst',new T.Float32BufferAttribute(burst,4))
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec4 burst;
   uniform float phase,release;
   uniform vec2 gust;
   varying float strength;
   void main(){
    float ttl=2.*burst.y/9.81;
    float life=fract(phase/ttl+burst.w);
    float t=life*ttl;
    vec3 p=position+burst.xyz*t;
    p.y-=4.905*t*t;
    p.xz+=gust*t*t*.106;
    vec4 pt=modelViewMatrix*vec4(p,1.);
    float dist=-pt.z;
    gl_PointSize=clamp(8.1*projectionMatrix[1][1]*(1.+.32*release)*(.61+burst.w)/max(.8,dist),1.,4.);
    gl_Position=projectionMatrix*pt;
    strength=(1.-smoothstep(12.,38.,dist))*(.42+.21*release)*sin(3.14159*life);
   }`,
  fragmentShader:`
   varying float strength;
   uniform float night;
   void main(){
    float disk=1.-smoothstep(.08,.5,length(gl_PointCoord-.5));
    gl_FragColor=vec4(vec3(.82,.919,.90)*(1.-.91*night),disk*strength);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const obj=new T.Points(geom,mat)
 obj.name=broad?'大沙河 · 飞沫':'花园 · 飞沫'
 obj.renderOrder=3
 scene.add(obj)
 return obj
}
// Installed on first update, after the bridge group has built the two sheet meshes.
export function spillways(T,scene,D,U,release,ports,camera){
 const main=scene.getObjectByName('大沙河 · 跌水'),upper=scene.getObjectByName('上游水花')
 if(!main&&!upper)return ()=>{}
 const uniforms={tick:U.time,phase:{value:0},gust:{value:new T.Vector2()},release,night:U.night,haze:U.haze,
  ripple:{value:D.tex.concreteN},sunDir:U.sun,sunlight:{value:1},flash:U.lightning??{value:0},visibility:U.airVis??{value:15000}}
 function install(mesh,broad){
  if(!mesh)return
  describe(T,mesh,broad)
  mesh.material.dispose()
  mesh.material=curtains(T,uniforms,broad,false)
  mesh.renderOrder=2
 }
 install(main,true);install(upper,false)
 const lower=upper?timber(T,ports,scene,curtains(T,uniforms,false,true)):[]
 const r=main?spray(T,uniforms,scene,ports,true):null,g=upper?spray(T,uniforms,scene,ports,false):null
 return dt=>{
  uniforms.phase.value+=dt*(1.+.17*release.value)
  uniforms.sunlight.value=1.-.74*(U.cloud?.value??0)
  const wind=D.hydro?.wind
  if(wind)uniforms.gust.value.set(wind.ux,wind.uz).multiplyScalar(Math.min(wind.actual,14.))
  if(!camera)return
  const {x,y,z}=camera.position
  if(r)r.visible=(x+267)**2+(z-402)**2+(y-19)**2<63**2
  if(g)g.visible=(x+136)**2+(z+132)**2+(y-26)**2<102**2
  const near=(x+140)**2+(z+96)**2+(y-26)**2<116**2
  for(let o of lower)o.visible=near
 }
}
