// The sun moves along eleven samples of hour angle at each of three solar
// declinations. Each sample is a measured transfer through the same triangles
// as the sky field. Only the blend of the twelve basis vectors changes in time.
import {D,T,signal as U} from './base.js';
import {beam} from './daylight.js';

const LAT=22.6*Math.PI/180, S=Math.sin(LAT), C=Math.cos(LAT);
const fit=x=>Math.max(0,Math.min(1,x));
function movingCoefficients(data,controls){
 const matrices=Array.from({length:9},()=>new T.Matrix4()),prev=new T.Vector3();
 const update=()=>{
  const q=U.sun.value;
  if(prev.distanceToSquared(q)<.000000002)return;
  prev.copy(q);
  const dec=Math.asin(Math.max(-1,Math.min(1,S*q.y-C*q.z)));
  const hour=Math.atan2(-q.x,C*q.y+S*q.z);
  const y=2*fit(.5+.5*dec/(23.435*Math.PI/180)),a=Math.min(1,Math.floor(y));
  for(const m of matrices)m.elements.fill(0);
  for(let j=a;j<=a+1;j++){
   let d=(j-1)*23.435*Math.PI/180;
   let limit=Math.acos((Math.sin(4*Math.PI/180)-S*Math.sin(d))/(C*Math.cos(d)));
   let x=10*fit(.5+.5*hour/limit),k=Math.min(9,Math.floor(x));
   for(let i=k;i<k+2;i++){
    const w=(1-Math.abs(y-j))*(1-Math.abs(x-i));
    let index=144*(j*11+i);
    for(let color=0;color<3;color++)for(let term=0;term<4;term++)for(let block=0;block<3;block++){
     let m=matrices[3*color+block].elements;
     for(let u=0;u<4;u++)m[term+4*u]+=data[index++]*w;
    }
   }
  }
 };
 controls.matrices=matrices; D.updates.push(update);update();
}
export function readAnnual(n,W,L,addr){
 const store=D.data['incident.bin'];
 if(!store||(__DEV__&&location.search.includes('nobounce')))return null;
 delete D.data['incident.bin'];
 const header=new DataView(store.buffer,store.byteOffset,16);
 if(header.getUint32(0,true)!==0x31544c53||n!==header.getUint32(4,true))return null;
 let a=16;
 const basis=new Float32Array(store.slice(a,a+144*33*4).buffer);
 a+=144*33*4;
 const code=store.subarray(a,a+768);a+=768;
 for(let i=0;i<n;i++){
  if(addr[i]!==store[a++]||addr[i+n]!==store[a++]||addr[i+2*n]!==store[a++])return null;
 }
 const grid=Math.floor(W/5),depth=5*Math.ceil(n/(grid*grid)),plane=depth*W*W*4;
 const N=n*125,half=(N+1)>>1;
 const load=buf=>{
  for(let channel=0;channel<12;channel++){
   const base=4*W*W*L+(channel>>2)*plane+(channel&3),lookup=code.subarray(channel*64,channel*64+64);
   const offset=(channel>=4?4*N+(channel-4)*half:channel*N)+a;
   for(let i=0,j=0;i<n;i++){
    let z=(i/(grid*grid)|0),y=(i/grid|0)%grid,x=i%grid;
    let start=base+20*(x+W*(y+W*z));
    for(let y=0;y<5;y++)for(let z=0;z<5;z++){
     let k=start+4*W*(z+y*W);
     if(channel<4){
      for(let u=0;u<5;u++,j++,k+=4)buf[k]=lookup[store[offset+j]];
     }else{
      for(let u=0;u<5;u++,j++,k+=4)buf[k]=lookup[(store[offset+(j>>1)]>>((j&1)*4))&15];
     }
    }
   }
  }
 };
 const controls={enable:{value:1}};
 movingCoefficients(basis,controls);
 const uniforms={
    almanac:{value:controls.matrices},
    solarGain:controls.enable,solarRay:beam,solarY:U.sun,
    solarZ:{value:new T.Vector3(L,depth,grid)}
 };
 D.incident={...controls,n:n*125,grid};
 return {depth:depth*3,load,uniforms}
}

export const declarations=`
uniform mat4 almanac[9];
uniform vec3 solarZ,solarRay,solarY;
uniform float solarGain;
vec3 sunContribution(vec3 cGrid,vec3 cell,vec3 N){
 float width=courtTex.w/9.;
 float id=cell.x+width*(cell.y+width*cell.z);
 vec3 base=vec3(mod(id,solarZ.z),mod(floor(id/solarZ.z),solarZ.z),floor(id/(solarZ.z*solarZ.z)));
 vec3 loc=base*5.+cGrid*.5+.5+vec3(.0,.0,solarZ.x);
 vec3 d=vec3(0.,0.,solarZ.y);
 vec4 A=texture(courtyardSky,loc*courtTex.xxy)-vec4(0.,.5019607843,.5019607843,.5019607843);
 vec4 B=texture(courtyardSky,(loc+d)*courtTex.xxy)-.5019607843;
 vec4 C=texture(courtyardSky,(loc+2.*d)*courtTex.xxy)-.5019607843;
 vec4 r=almanac[0]*A+almanac[1]*B+almanac[2]*C;
 vec4 g=almanac[3]*A+almanac[4]*B+almanac[5]*C;
 vec4 b=almanac[6]*A+almanac[7]*B+almanac[8]*C;
 // Transform zeroth and first moments of the reflected energy to irradiance.
 vec3 E=max(vec3(.0),vec3(r.x,g.x,b.x));
 vec3 exitant=E+vec3(dot(N,r.yzw),dot(N,g.yzw),dot(N,b.yzw));
 return max(.045*E,exitant);
}
`;
// Daylight already includes the diffuse return of a typical outdoor surface.
// Replace that component by local transport. Preserve diffuse sky and lamps.
export const applySun=`
  if(solarGain>.001 && max(solarRay.r,max(solarRay.g,solarRay.b))>.052 && lcNight<.55){
   vec3 cg=(cP.xzy-vec3(-620.,-1380.,4.))*vec3(.8,.8,1.)+cN.xzy*.822;
   cg.z+=.579*(1.-smoothstep(.1,.633,abs(cN.y)));
   ivec3 ib=ivec3(floor(cg*.125));
   if(all(greaterThanEqual(ib,ivec3(0)))&&all(lessThan(ib,ivec3(168,208,20)))){
    int row=ib.x+168*(ib.y+208*ib.z),W=int(courtTex.w);
    vec4 sc=texelFetch(courtyardSky,ivec3(row%W,(row/W)%W,row/(W*W)),0);
    if(sc.a>.5){
     vec3 radianceFromSun=sunContribution(cg-vec3(ib)*8.,round(sc.xyz*255.),cN);
     vec3 regular=vec3(.166,.158,.149)*solarY.y*.5*(1.-cN.y)*cShade;
     float guard=mix(.42,1.,smoothstep(.013,.31,cV));
     vec3 delta=(radianceFromSun*guard-regular)*solarRay*BRDF_Lambert(material.diffuseColor);
     reflectedLight.indirectDiffuse+=solarGain*cPower*max(-.56*reflectedLight.indirectDiffuse,delta);
    }
   }
  }
`;
