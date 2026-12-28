import {N} from './lattice.js';
const TAU=Math.PI*2,MAX=1850,SECTORS=224,ROWS=10,SHEETS=3,G=9.81;
const common=`
 uniform float ipNight;
 uniform vec3 ipSun;
 vec3 ipLight(vec3 N,vec3 E,float bubbles){
   vec3 R=reflect(-E,N);
   float spec=pow(max(0.,dot(R,ipSun)),85.);
   float F=.02+.98*pow(1.-clamp(dot(N,E),0.,1.),5.);
   vec3 tint=mix(vec3(.12,.34,.39),vec3(.61,.88,.99),.5+.5*R.y);
   return (mix(tint,vec3(.94,1.,1.),bubbles)+F*.52+vec3(4.9,4.3,3.4)*spec)*
     mix(vec3(1.),vec3(.032,.064,.115),ipNight);
 }
`;
const dotVS=`
 attribute vec4 motion;
 uniform float ipHeight;
 varying vec3 eye;
 varying vec4 track;
 varying vec2 ipLens;
 void main(){
   vec4 p=viewMatrix*vec4(position,1.);
   vec3 v=(viewMatrix*vec4(motion.xyz,0.)).xyz;
   vec2 d=v.xy-v.z*p.xy/min(-.025,p.z);
   float len=length(d);
   // Integrate a moving droplet over a short exposure. Preserve its projected
   // area if either the minimum point size or its velocity increases coverage.
   float stretch=1.+min(2.74,.00125*len/max(.00025,motion.w));
   float size=motion.w*ipHeight*projectionMatrix[1][1]/max(.03,-p.z);
   float width=clamp(size*stretch,1.28,59.);
   vec2 fwd=len<.01?vec2(0.,1.):d/len;
   float weight=min(1.,size*size*stretch/(width*width));
   track=vec4(fwd,stretch,weight/sqrt(stretch));
   eye=cameraPosition-position;
   ipLens=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
   gl_PointSize=width;
   gl_Position=projectionMatrix*p;
 }`;
const projected=`
 uniform sampler2D ipBackground;
 uniform float ipActive,ipCloud;
 varying vec2 ipLens;
 // The environment is observed through two curved interfaces. Off-screen
 // rays see the water below, a dark bank, or the sunlit hemisphere.
 vec3 ipField(vec3 w){
   float a=smoothstep(.018,.57,w.y);
   vec3 sky=mix(vec3(.741,.879,1.011),vec3(.213,.498,.902),a);
   sky=mix(sky,vec3(.485,.524,.549),ipCloud*.844);
   vec3 surround=mix(vec3(.049,.116,.109),vec3(.076,.119,.071),smoothstep(-.57,-.014,w.y));
   vec3 env=mix(surround,sky,smoothstep(.046,.257,w.y));
   env*=mix(vec3(1.),vec3(.019,.032,.059),ipNight);
   vec3 v=mat3(viewMatrix)*w;
   vec2 uv=.5-.5*v.xy*ipLens/min(-.001,v.z);
   vec2 e=min(uv,1.-uv);
   float hit=smoothstep(.0,.062,min(e.x,e.y))*step(v.z,-.021);
   if(ipActive>.5&&hit>.0){
     vec3 scene=texture2D(ipBackground,clamp(uv,.002,.998)).rgb;
     env=mix(env,scene,hit*mix(.318,.958,smoothstep(-.28,.074,w.y)));
   }
   return env;
 }
`;
const dotFS=common+projected+`
 varying vec3 eye;
 varying vec4 track;
 void main(){
   vec2 p=(gl_PointCoord-.5)*vec2(2.,-2.);
   vec2 across=vec2(-track.y,track.x);
   vec2 q=p+across*(dot(p,across)*(track.z-1.));
   float d=dot(q,q),edge=min(.53,max(.021,.62*fwidth(d)));
   if(d>1.)discard;
   vec3 E=normalize(eye);
   vec3 right=normalize(cross(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),E));
   vec3 up=cross(E,right);
   float ci=sqrt(max(0.,1.-d));
   vec3 N=E*ci+q.x*right+q.y*up;
   const float n=1.333;
   vec3 within=refract(-E,N,1./n);
   float ct=-dot(within,N);
   vec3 back=normalize(N+2.*ct*within);
   vec3 through=refract(within,-back,n);
   vec3 reflected=reflect(-E,N);
   float s=(ci-n*ct)/(ci+n*ct),p0=(n*ci-ct)/(n*ci+ct);
   float f=.5*(s*s+p0*p0);
   float reflectance=(2.*f)/(1.+f);
   float glint=pow(max(0.,dot(reflected,ipSun)),344.);
   float core=pow(max(0.,dot(through,ipSun)),142.);
   vec3 c=mix(ipField(through),ipField(reflected),reflectance);
   vec3 sun=vec3(1.,.967,.886)*(1.-ipNight)*(1.-.913*ipCloud);
   c+=sun*(glint*4.8+core*1.47);
   // The focus plane remains on the surface. At the near limit the droplet
   // covers a broad blur circle with low local contrast.
   float focus=smoothstep(.062,.44,length(eye));
   float opacity=(1.-smoothstep(1.-edge,1.,d))*track.w;
   opacity*=mix(.142,.905,focus)*mix(.412,1.,clamp(.132+reflectance+1.47*d+glint+core,0.,1.));
   gl_FragColor=vec4(c,opacity);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;
const skinVS=`
 attribute vec3 crest;
 varying vec2 ipLens;
 varying vec3 coord,foam;
 void main(){
   coord=position;foam=crest;ipLens=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
   gl_Position=projectionMatrix*viewMatrix*vec4(coord,1.);
 }`;
const skinFS=common+projected+`
 varying vec3 coord,foam;
 void main(){
   vec3 N=normalize(cross(dFdx(coord),dFdy(coord)));
   vec3 fold=.15*vec3(sin(55.*foam.x+foam.y),cos(29.*foam.x+foam.y*8.),sin(72.*foam.x-foam.y*3.));
   N=normalize(N+fold);
   vec3 E=normalize(cameraPosition-coord);
   float streak=sin(foam.x*43.+foam.y*1.88)+sin(foam.x*25.-foam.y*3.);
   float lip=smoothstep(.877,1.,foam.y+.02*streak);
   float open=.52+.23*sin(foam.x*28.+2.*foam.y)+.15*cos(foam.x*63.-foam.y*11.)+.16*sin(foam.x*113.+foam.y*6.);
   float cover=1.-smoothstep(.32,.49,foam.y-foam.z+.42*open);
   float bubbles=clamp(.21+.13*streak+lip*.45,0.,1.);
   float mu=abs(dot(N,E));
   N=dot(N,E)<0.?-N:N;
   float F=.0204+.9796*pow(1.-mu,5.);
   float f=2.*F/(1.+F);
   float visibility=smoothstep(.051,.375,length(cameraPosition-coord));
   vec3 silver=ipField(reflect(-E,N));
   vec3 froth=ipLight(N,E,bubbles);
   float scatter=clamp(bubbles*mix(.625,1.,lip),0.,1.);
   // Behind the clear fraction both air/water refractions nearly cancel.
   // The projected image is already in the HDR buffer, so add only the
   // reflected and aerated components with their common coverage.
   float alpha=scatter+(1.-scatter)*f;
   vec3 c=mix(silver,froth,scatter/max(.0001,alpha));
   gl_FragColor=vec4(c,alpha*foam.z*cover*mix(.178,.824,visibility));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;
function batch(T,scene,uniforms,n,key,size,vs,fs,indices){
 const geo=new T.BufferGeometry();
 const pos=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
 const aux=new T.BufferAttribute(new Float32Array(n*size),size).setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',pos);geo.setAttribute(key,aux);
 if(indices)geo.setIndex(indices);
 const mat=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,depthWrite:false,transparent:true,side:T.DoubleSide,forceSinglePass:true});
 const m=indices?new T.Mesh(geo,mat):new T.Points(geo,mat);
 m.name=indices?'入水 · 水幕':'入水 · 飞沫';
 m.renderOrder=indices?5:6;m.frustumCulled=false;m.visible=false;scene.add(m);
 return {pos,aux,mesh:m,show(count){
   m.visible=count>0;
   if(!count)return;
   geo.setDrawRange(0,count);pos.needsUpdate=aux.needsUpdate=true
 }}
}
function level(e,x,z){
 const g=e.grid,u=Math.round((x-g.x)/g.dx),v=Math.round((z-g.z)/g.dx);
 if(u<0||u>=N||v<0||v>=N||!g.mask[u+N*v])return null;
 return g.h[u+N*v]+e.y
}
export function spray(T,scene,U,D,fluid){
 if(!scene)return {launch(){},update(){}};
 const ipHeight={value:800},uniforms={ipHeight,ipNight:U.night??{value:0},ipSun:U.sun??{value:new T.Vector3(.54,.73,.42)}};
 const frame=D.waterFrame;
 uniforms.ipBackground=frame?.coastColor??{value:null};
 uniforms.ipActive=frame?.coastActive??{value:0};
 uniforms.ipCloud=U.cloud??{value:0};
 const dots=batch(T,scene,uniforms,MAX,'motion',4,dotVS,dotFS);
 const view=new T.Vector2();
 dots.mesh.onBeforeRender=r=>{ipHeight.value=r.getDrawingBufferSize(view).y};
 const stride=(SECTORS+1)*ROWS,idx=[];
 for(let n=0;n<SHEETS;n++)for(let i=0;i<SECTORS;i++)for(let j=0;j<ROWS-1;j++){
   let a=n*stride+i*ROWS+j;idx.push(a,a+1,a+ROWS,a+ROWS,a+1,a+ROWS+1)
 }
 const skin=batch(T,scene,uniforms,stride*SHEETS,'crest',3,skinVS,skinFS,idx);
 const particles=[],sheets=[],returns=[];
 let seed=9197;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 function launch(hit,energy,speed,vx,vz,stroke){
   const e=hit;
   if(D.hydro?.sample)e.y=D.hydro.sample(e.x,e.z,e.k,e.t).y-fluid.sample(e.x,e.z,e.k,e.t).h;
   const R=e.radius,rate=Math.sqrt(energy),power=Math.min(speed,1.5+Math.sqrt(rate)*1.13,8.4);
   const count=Math.round(Math.min(560,22+48*Math.sqrt(rate)+15*rate));
   const bias=stroke?.26:.128,base=power*(stroke?.43:.55),start=random()*TAU;
   if(sheets.length===SHEETS)sheets.shift();
   if(speed>1.1&&rate>.9&&!stroke){
     // Sample a disturbed liquid rim. Breakup is seeded on the rim, so the
     // detached droplets inherit the local lip's velocity and direction.
     const rim=[];
     for(let j=0;j<SECTORS;j++){
       const angle=TAU*j/SECTORS+start,u=Math.cos(angle),v=Math.sin(angle);
       let a=.14*Math.cos(3*angle)+.107*Math.sin(7*angle+start)+.065*Math.sin(19*angle)+.046*Math.sin(32*angle+5*start);
       let local=(.38+.08*Math.sin(9*angle)+.081*Math.cos(17*angle)+.12*a);
       let b=.818+.104*Math.cos(angle*4.)+.046*Math.sin(angle*11)+a+.067*random();
       rim.push({u,v,a,local,b});
       if(random()<.47){
         const births=1+Math.floor(Math.max(0,b-.75)*7);
         for(let l=0;l<births&&particles.length<MAX;l++){
           const scale=1+random()*.295;
           particles.push({e,x:e.x+u*.74*R,y:e.y+.014,z:e.z+v*.74*R,size:(.0018+.0087*random()**2)*Math.min(1,R*6),
            vx:u*local*base*scale+bias*vx,vy:b*base*scale,vz:v*local*base*scale+bias*vz,
            stamp:e.t+.013*random()})
         }
       }
     }
     sheets.push({e,start,base,ux:bias*vx,uz:bias*vz,rim})
   }
   const draw=Math.min(count,MAX-particles.length);
   e.strikes=0;
   for(let i=0;i<draw;i++){
     const angle=start+TAU*(i+random())/count,u=Math.cos(angle),v=Math.sin(angle);
     const fast=random(),r=R*(.51+random()*.54),speed=power*(.168+.216*random()+.14*fast);
     const size=(.0012+Math.min(.0135,R*.069)*random()**2)*(.91-.27*fast);
     particles.push({e,x:e.x+u*r,y:e.y+.014,z:e.z+v*r,size,
       vx:speed*u+bias*vx,vy:base*(.38+fast+.46*random()),vz:speed*v+bias*vz,
       stamp:e.t+random()*.061})
   }
 }
 function update(t){
   if(!particles.length&&!sheets.length&&!skin.mesh.visible&&!dots.mesh.visible)return;
   const wind=D.hydro?.wind,windSpeed=(wind?.actual??0)*.52;
   const wx=(wind?.ux??0)*windSpeed,wz=(wind?.uz??0)*windSpeed;
   let n=0;
   for(let i=particles.length-1;i>=0;i--){
     const p=particles[i],e=p.e;
     if(e.frame!==t&&D.hydro?.sample){
       // Follow the background waterline once per splash, not per droplet.
       e.frame=t;e.y=D.hydro.sample(e.x,e.z,e.k,t).y-fluid.sample(e.x,e.z,e.k,t).h
     }
     let dt=t-p.stamp;
     if(dt<0)continue;
     // Quadratic aerodynamic drag with relative wind velocity. Use a stable
     // speed step with midpoint displacement, and include terrestrial gravity.
     const ox=p.x,oy=p.y,oz=p.z;
     while(dt>1e-6&&t-e.t<1.94){
       const u=Math.min(dt,1/120),x=p.vx-wx,z=p.vz-wz;
       const drag=1/(1+u*.000212*Math.hypot(x,p.vy,z)/p.size);
       const a=wx+x*drag,b=p.vy*drag-G*u,c=wz+z*drag;
       p.x+=(a+p.vx)*u*.5;p.y+=(b+p.vy)*u*.5;p.z+=(c+p.vz)*u*.5;
       p.vx=a;p.vy=b;p.vz=c;dt-=u
     }
     p.stamp=t;
     if(D.waveOnStone?.(p,ox,oy,oz,t)){
       particles[i]=particles[particles.length-1];particles.pop();continue
     }
     const h=level(e,p.x,p.z);
     if(h==null||t-e.t>=1.94||(p.vy<0&&p.y<h)){
       if(h!=null&&p.size>.0075&&e.strikes<9&&p.vy<-1.1){
         e.strikes++;
         returns.push(p)
       }
       particles[i]=particles[particles.length-1];particles.pop();continue
     }
     dots.pos.setXYZ(n,p.x,p.y,p.z);dots.aux.setXYZW(n++,p.vx,p.vy,p.vz,p.size)
   }
   for(const p of returns)p.e.grid.inject(p.x,p.z,.043,Math.min(.0041,-p.vy*p.size*.107));
   returns.length=0;dots.show(n);
   n=0;
   for(let i=sheets.length-1;i>=0;i--){
     const {e,base,ux,uz,rim}=sheets[i],age=t-e.t;
     // Thin sheets lose continuity before the falling tips re-enter.
     const fall=G*age/base;
     if(fall>1.27){sheets.splice(i,1);continue}
     for(let j=0;j<=SECTORS;j++){
       const theta=TAU*j/SECTORS,{u,v,a,local,b}=rim[j%SECTORS];
       const height=Math.max(0,age*base*(b-.5*fall));
       const ring=e.radius*(.74+.21*a)+base*age*(.148+a*.104);
       let x=e.x+ring*u+ux*age,z=e.z+ring*v+uz*age;
       const y=level(e,x,z);
       const alpha=y==null?0:Math.min(1,height/.061,age/.032,(1.27-fall)*1.57);
       for(let k=0;k<ROWS;k++){
         const l=k/(ROWS-1),idx=n*stride+j*ROWS+k;
         const radial=base*age*l*((local-.148-a*.104)*(.51+.49*l)+.027*Math.sin(l*4.+theta*18));
         skin.pos.setXYZ(idx,x+radial*u,(y??e.y)+l*height-.012,z+radial*v);
         skin.aux.setXYZ(idx,theta,l,alpha)
       }
     }
     n++
   }
   skin.show(n*(idx.length/SHEETS))
 }
 return {launch,update}
}
