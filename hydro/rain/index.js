import {precip,rainSource} from '../../src/shelter.js';
import {inside} from '../../src/base.js';

// Axisymmetric impulse response of fresh water. The profile of the initial
// downward velocity is a Gaussian depression with a compensating outer rim.
// Its Hankel transform is -V b^4 k² exp(-b² k² / 2) / 2.
const W=192,L=224,range=.168,life=.56;
const terminal=d=>Math.max(0,9.65-10.3*Math.exp(-.6*d));
function J1(x){
 if(x>10){
   const a=x-2.356194490192345,t=1/x;
   return Math.sqrt(2*t/Math.PI)*((1+15*t*t/128)*Math.cos(a)-(3*t/8-315*t*t*t/3072)*Math.sin(a))
 }
 let f=x*.5,out=f;
 for(let j=1;j<=20;j++){f*=-(x*x*.25)/(j*(j+1));out+=f;if(Math.abs(f)<1e-11)break}
 return out
}
function pulse(T){
 const table=new Float32Array(W*L*2),a=new Float64Array(W);
 const dk=10,nu=1.1e-6;
 for(let k=5;k<=1250;k+=dk){
   const omega=Math.sqrt(9.81*k+.000072*k*k*k);
   for(let i=0;i<W;i++)a[i]=J1(i*k*range/(W-1));
   for(let band=0;band<2;band++){
     const d=band?2.02:3.32,b=band?.0048:.0067;
     const energy=.5*1000*Math.PI*(d*.001)**3/6*terminal(d)**2;
     const V=Math.sqrt(.015*energy*32/(3*Math.PI**1.5*1000*b**3));
     const gain=-.5*V*b**4*k**4*Math.exp(-.5*b*b*k*k)*dk/omega;
     for(let j=0;j<L;j++){
       const t=j*life/(L-1),v=gain*Math.exp(-2*nu*k*k*t)*Math.sin(omega*t);
       for(let i=0,r=j*W*2+band;i<W;i++,r+=2)table[r]+=a[i]*v
     }
   }
 }
 const data=Uint16Array.from(table,T.DataUtils.toHalfFloat);
 const t=new T.DataTexture(data,W,L,T.RGFormat,T.HalfFloatType);
 t.name='雨滴 · 重力毛细波响应';t.generateMipmaps=false;
 t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;
 return t
}

// Marshall–Palmer rain rate bins. Scale the total volume flux to the rain gauge,
// then preserve representative impact energy when the visible events saturate.
function density(rate,out){
 if(rate<.05){out.set(0,0,0,0);return}
 const slope=4.1*rate**(-.21),flux=[0,0],energy=[0,0];let volume=0;
 for(let i=0;i<130;i++){
   const d=.025+i*.05,v=terminal(d),f=8000*Math.exp(-slope*d)*v*.05;
   volume+=f*Math.PI*d**3/6*.0036;
   if(d<1.45)continue;
   const j=d>=2.75?0:1;flux[j]+=f;energy[j]+=f*d**3*v*v
 }
 for(let i=0;i<2;i++){
   const d=i?2.02:3.32,areaTime=i?.101**2*.31:.184**2*life;
   const m=areaTime*rate/volume,p=-Math.expm1(-flux[i]*m);
   const gain=Math.sqrt(energy[i]*m/Math.max(1e-12,p*d**3*terminal(d)**2));
   // Subpixel drops cannot all be drawn separately. Compress the unresolved
   // energy smoothly so the strongest storms still increase normal variance.
   out.setComponent(i,p);out.setComponent(i+2,gain>1.24?1.24+.6*Math.log1p((gain-1.24)/.6):gain)
 }
}

const glsl=`
uniform sampler2D rdKernel;
uniform vec4 rdLevels;
uint rdHash(uint v){
 v^=v>>16u;v*=0x7feb352du;v^=v>>15u;v*=0x846ca68bu;return v^(v>>16u);
}
vec3 rdBand(vec2 x,float y,float t,vec2 wind,float speed,bool fine,float fp){
 float size=fine?.101:.184;
 float period=fine?.31:.56;
 float p=fine?rdLevels.y:rdLevels.x;
 if(p<.0001)return vec3(0.);
 float gain=fine?rdLevels.w:rdLevels.z;
 float maxRadius=fine?.095:.165;
 ivec2 base=ivec2(floor(x/size));
 vec3 sum=vec3(0.);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
   ivec2 id=base+ivec2(i,j);
   uint seed=rdHash(uint(id.x)*0x9e3779b1u ^ uint(id.y)*0x85ebca6bu ^ (fine?0x62a9d9edu:0x322ab7acu));
   float tick=t/period+float(seed&65535u)/65536.;
   uint rnd=rdHash(seed ^ (uint(floor(tick))*0x27d4eb2du));
   if(float(rnd>>20u)+.5>=p*4096.)continue;
   vec2 center=(vec2(id)+(vec2(uvec2(rnd,rnd>>10u)&uvec2(1023u))+.5)/1024.)*size;
   float age=fract(tick)*period;
   vec2 delta=x-center;
   float r2=dot(delta,delta);
   float limit=min(maxRadius,.023+age*.355);
   if(r2>limit*limit)continue;
   float shelter=rainAt(vec3(center.x,y,center.y));
   if(shelter<=.002)continue;
   vec2 d=delta-wind*(min(speed,18.)*.00115*age);
   float r=length(d);
   vec2 uv=vec2(.5/192.,.5/224.)+vec2(191./192.,223./224.)*vec2(r/.168,age/.56);
   vec2 response=texture2D(rdKernel,uv).rg;
   float amp=gain*(.72+.55*float(seed>>16u)/65535.);
   float fade=(1.-smoothstep(.70,1.,age/period))*(1.-smoothstep(.8,1.,sqrt(r2)/limit));
   vec2 unit=d/(r+.00001);
   float directional=1.+min(.29,speed*.027)*dot(wind,unit);
   float q=(fine?response.g:response.r)*amp*fade*directional;
   float flare=(1.-smoothstep(.014,.084,age))*(1.-smoothstep(.002,.010+min(fp,.003),abs(r-.003-.17*age)));
   sum+=vec3(unit*q,flare*amp*(fine?.28:.54))*shelter;
 }
 return sum;
}
vec3 rainStrike(vec3 P,float t,float footprint){
 if(wetFlux<.05||footprint>.034)return vec3(0.);
 float mask=rainAt(P);
 if(mask<.002)return vec3(0.);
 vec3 q=rdBand(P.xz,P.y,t,windSea.yz,windSea.x,false,footprint)*(1.-smoothstep(.006,.034,footprint));
 if(footprint<.014&&wetFlux>.14){
   q+=rdBand(P.xz,P.y,t,windSea.yz,windSea.x,true,footprint)*(1.-smoothstep(.004,.014,footprint));
 }
 q.xy*=mask;
 q.z=clamp(q.z*mask,0.,1.);
 return q;
}
`;

function hash(v){
 v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b);return (v^(v>>>16))>>>0
}
function spray({THREE:T,D,scene,camera,renderer,U},levels){
 const geometry=new T.BufferGeometry();
 const positions=new T.BufferAttribute(new Float32Array(1536*3),3).setUsage(T.DynamicDrawUsage);
 const tint=new T.BufferAttribute(new Float32Array(1536),1).setUsage(T.DynamicDrawUsage);
 geometry.setAttribute('position',positions);geometry.setAttribute('glint',tint);
 const lens={value:1};
 const mat=new T.ShaderMaterial({uniforms:{...precip,rdLens:lens,rdNight:U.night},transparent:true,depthWrite:false,
 vertexShader:rainSource+`
   uniform float rdLens;attribute float glint;varying float v;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    v=glint*rainAt(position);
    gl_PointSize=clamp(rdLens*glint/max(.1,-p.z),1.,3.5);
   }`,
 fragmentShader:`varying float v;uniform float rdNight;
   void main(){
     float a=1.-smoothstep(.17,.49,length(gl_PointCoord-.5));
     gl_FragColor=vec4(vec3(.81,.89,.97)*(1.-.72*rdNight),v*a*.76);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});
 const cloud=new T.Points(geometry,mat);cloud.frustumCulled=false;cloud.visible=false;cloud.renderOrder=16;
 cloud.name='雨滴 · 近场飞溅';scene.add(cloud);
 const extent=2.68,dir=U.windDir.value,view=new T.Vector2();
 return function update(t){
   cloud.visible=false;
   if(levels.x<.002)return;
   const {x,y,z}=camera.position;
   const nearby=D.waterMats.filter(({k})=>y>=k.y-.06&&y<k.y+3.69&&x>k.b.minx-extent&&x<k.b.maxx+extent&&z>k.b.minz-extent&&z<k.b.maxz+extent);
   if(!nearby.length)return;
   const wind=Math.min(18,U.wind10.value);
   let count=0;
   const i0=Math.floor(x/.184),j0=Math.floor(z/.184);
   for(let i=i0-15;i<=i0+15;i++)for(let j=j0-15;j<=j0+15;j++){
     const seed=hash(Math.imul(i,0x9e3779b1)^Math.imul(j,0x85ebca6b)^0x322ab7ac);
     const clock=Math.fround(Math.fround(Math.fround(t)/Math.fround(life))+(seed&65535)/65536);
     const age=(clock-Math.floor(clock))*life;
     if(age>.174||age<.005)continue;
     const rnd=hash(seed^Math.imul(Math.floor(clock),0x27d4eb2d));
     if((rnd>>>20)+.5>=levels.x*4096)continue;
     const a=(i+((rnd&1023)+.5)/1024)*.184,b=(j+(((rnd>>>10)&1023)+.5)/1024)*.184;
     const distance=Math.hypot(a-x,b-z);
     if(distance>extent)continue;
     const found=nearby.find(({k})=>a>=k.b.minx&&a<=k.b.maxx&&b>=k.b.minz&&b<=k.b.maxz&&inside(a,b,k.rings[0])&&!k.rings.slice(1).some(r=>inside(a,b,r)));
     if(!found)continue;
     const k=found.k,top=D.hydro?.sample(a,b,k,t)?.y??k.y;
     const fade=Math.min(1,(extent-distance)*1.83)*Math.min(1,k.y+3.69-y);
     for(let h=0;h<5;h++){
       const particle=hash(seed+17*h+rnd),fraction=(particle&255)/255;
       const up=h===0?.795+.082*fraction:.328+.391*fraction;
       const angle=(particle>>>8)*.000000375;
       const height=age*(up-4.905*age);
       if(height<0)continue;
       const radius=h===0?.002:.004+age*(.11+.154*fraction);
       positions.setXYZ(count,a+Math.cos(angle)*radius+dir.x*.035*wind*age*age,top+height,b+Math.sin(angle)*radius+dir.y*.035*wind*age*age);
       tint.setX(count++,fade*(.44+.32*fraction)*Math.min(1,height*171))
     }
   }
   if(!count)return;
   lens.value=renderer.getDrawingBufferSize(view).y*camera.projectionMatrix.elements[5]*.0015;
   cloud.visible=true;geometry.setDrawRange(0,count);
   for(const a of [positions,tint]){a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true}
 }
}
export function makeRain(args){
 const {THREE:T,U}=args,levels=new T.Vector4();
 let last=-1;
 const uniforms={rdKernel:{value:pulse(T)},rdLevels:{value:levels}};
 const beads=spray(args,levels);
 function update(dt,t){
   const R=U.rainRate.value;
   if(Math.abs(R-last)>.01){density(R,levels);last=R}
   beads(t)
 }
 return {glsl,uniforms,update}
}
