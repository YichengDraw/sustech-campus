import {T,D,V,clamp,smooth,signal as U} from './base.js';
// Dynamic receivers sample the same directional fields as the walls. A
// character crosses a probe boundary more slowly than the drawing rate, so
// cache three interpolated points per pose, rather than binding each room's
// texture individually for every pedestrian.
const volumes=[];
const rot=(x,z,c,s)=>[x*c+z*s,-x*s+z*c];
const tmp=new Float32Array(12);
// The LLP1 volumes share the static room's switch plates. The projector's
// diffuse spill survives a switch to projection mode. Evaluate the circuit
// at each sample, since the lifting hand and torso may straddle a doorway.
let probeVersion=0;
function roomLevel(circuit,x,y,z){
 const u=circuit?.uniforms;
 if(!u?.scDimming.value)return 1;
 let level=1;
 for(let i=0;i<u.scSwitchLevels.value.length;i++){
   const mode=u.scSwitchLevels.value[i],r=u.scSwitchLimits.value[i];
   if(mode.x>.999||y<r.z-.105||y>r.w+.103)continue;
   const a=u.scSwitchAxes.value[i],dx=x-a.x,dz=z-a.y;
   const lateral=dx*a.z-dz*a.w,d=dx*a.w+dz*a.z;
   const edge=Math.max(-d,d-r.y,Math.abs(lateral)-r.x-mode.y*d,r.z-y,y-r.w);
   if(edge>.103)continue;
   const panel=u.scDisplays.value[i];
   let spill=0;
   if(panel&&panel.w){
      const r2=(panel.x-x)**2+(panel.y-y)**2+(panel.z-z)**2;
      spill=.169*panel.w**2/(.584*panel.w**2+r2)
   }
   level=Math.min(level,1-(1-mode.x)*(1-spill)*(1-smooth(.012,.103,edge)))
 }
 return level
}
function register(raw,off,x0,y0,z0,angle,key,regions,field){
 const v=new DataView(raw.buffer,raw.byteOffset+off,raw.byteLength-off);
 const u=i=>v.getUint32(i,true),f=i=>v.getFloat32(i,true);
 const w=u(4),h=u(8),d=u(12),n=w*h*d,kind=u(0);
 const src=off+40;
 const scalar=kind===0x31504c4c,affine=kind===0x33504c4c,dir=kind===0x32504c4c,base=kind===0x3249475a;
 if((!scalar&&!affine&&!dir&&!base)||raw.length<src+(scalar?2:base?2.5:3)*n)return raw.length;
 if(field?.circuit)field.circuit.invalidate=()=>++probeVersion;
 let c=Math.cos(angle),s=Math.sin(angle);
 const scale=V(1/f(28),1/f(32),1/f(36)),origin=V(f(16),f(20),f(24));
 const fx=key==='lynn'?1.16:key==='hall'?1.126:key==='hanyong'?1.074:1;
 const ratio=key==='lynn'?.777:key==='hall'?.742:key==='hanyong'?.858:1;
 function read(a,b,l,vol){
   const W=vol?w/2:w,H=vol?h/2:h,G=vol?d/2:d;
   const tx=clamp(a*(vol?.5:1)-.5,0,W-1.0001),ty=clamp(b*(vol?.5:1)-.5,0,H-1.0001),tz=clamp(l*(vol?.5:1)-.5,0,G-1.0001);
   const i=tx|0,j=ty|0,k=tz|0,A=tx-i,B=ty-j,C=tz-k;
   for(let z=0;z<2;z++)for(let y=0;y<2;y++)for(let x=0;x<2;x++){
    const m=i+x+W*(j+y+H*(k+z)),t=(x?A:1-A)*(y?B:1-B)*(z?C:1-C);
    if(vol){
      const sky=src+n*2+4*m,lit=sky+n/2;
      for(let q=0;q<3;q++){
       tmp[4+q]+=t*(raw[lit+q]/128-1);
       tmp[8+q]+=t*(raw[sky+q]/128-1)
      }
      tmp[7]+=t*raw[lit+3]/255;tmp[11]+=t*raw[sky+3]/255
    }else if(affine){
      tmp[0]+=t*raw[src+m*3]/255;tmp[1]+=t*raw[src+m*3+1]/255;tmp[2]+=t*raw[src+m*3+2]/255
    }else{
      let bits=raw[src+2*m]|(raw[src+2*m+1]<<8);
      tmp[0]+=t*(bits&(base?31:63))/(base?31:63);tmp[1]+=t*((bits>>(base?5:6))&31)/31;
      tmp[2]+=t*(bits>>(base?10:11))/(base?63:31);
      if(scalar){
        // Analytic gradient of the same trilinear cell. The horizontal
        // change in sky reach supplies the window side of the moving figure.
        const gx=(x?1:-1)*(y?B:1-B)*(z?C:1-C),gy=(x?A:1-A)*(y?1:-1)*(z?C:1-C),gz=(x?A:1-A)*(y?B:1-B)*(z?1:-1);
        const sky=((bits>>6)&31)/31,lamp=(bits>>11)/31;
        tmp[4]+=gx*lamp;tmp[5]+=gy*lamp;tmp[6]+=gz*lamp;
        tmp[8]+=gx*sky;tmp[9]+=gy*sky;tmp[10]+=gz*sky
      }
    }
   }
 }
 let blocks=regions?.map((r,i)=>({...r,c:Math.cos(r.yaw),s:Math.sin(r.yaw),i}));
 function sample(X,Y,Z,out,O){
   const dx=X-x0,dz=Z-z0;
   let a=(c*dx-s*dz-origin.x)*scale.x,b=(Y-y0-origin.y)*scale.y,l=(s*dx+c*dz-origin.z)*scale.z;
   let mixWeight=1,lo=0,hi=d,axis=0,cc=c,ss=s;
   const localX=c*dx-s*dz,localZ=s*dx+c*dz,localY=Y-y0;
   if(field?.warp){
     const p=field.warp(localX,localY,localZ,d);
     a=p[0];b=p[1];l=p[2];lo=p[3];hi=p[4];axis=p[5];
     if(p.length>6){cc=c*p[6]-s*p[7];ss=s*p[6]+c*p[7]}
   }
   if(blocks?.length){
     mixWeight=0;
     for(let r of blocks){
       if(Y<=r.lo||Y>=r.roof+.218||Math.abs(X-r.x)>r.w+r.d||Math.abs(Z-r.z)>r.d+r.w)continue;
       let t=Y;
       if(r.step&&t>r.repeat+r.step-.039)t=r.repeat-.039+(t-r.repeat+.039)%r.step;
       const u=((X-r.x)*r.c-(Z-r.z)*r.s)/r.w,v=(t-r.lo)/(r.hi-r.lo),j=((X-r.x)*r.s+(Z-r.z)*r.c)/r.d;
       const weight=1-smooth(.448,.498,Math.max(Math.abs(u),Math.abs(j),Math.abs(v-.5)*.948));
       if(weight>mixWeight){
         mixWeight=weight;
         a=(u+.5)*w;b=v*h;l=(r.i+.5+clamp(j,-.493,.493))*d/blocks.length;
         if(weight>.999)break
       }
     }
     if(mixWeight===0)return false
   }
   const edge=Math.min(a,w-a,b,h-b,l-lo,hi-l);
   if(edge<=0)return false;
   tmp.fill(0);read(a,b,scalar?clamp(l,lo+.5,hi-.501):l,false);if(dir)read(a,b,l,true);
   const inside=(1-smooth(.31,.929,dir?tmp[1]*tmp[1]:tmp[1]))*smooth(.04,1.05,edge);
   if(inside<.012)return false;
   if(scalar){
     const gain=roomLevel(field?.circuit,localX,localY,localZ);
     const sky=tmp[1],lamp=key==='faculty'?tmp[2]*1.736+Math.max(0,.49-tmp[1])*.458:tmp[2];
     // Axis order differs for the east gallery and the thin teaching floors.
     for(const q of [4,8]){
       const i=tmp[q],j=tmp[q+1],k=tmp[q+2];
       let gx=axis===1?j:i,gy=axis?k:j,gz=axis===1?i:axis===2?j:k;
       const strength=q===4?1.26:2.21;
       const weight=strength/(1+strength*Math.hypot(gx,gy,gz)*1.933);
       out[O+q]=(gx*cc+gz*ss)*weight;
       out[O+q+1]=clamp((q===4?.286:.137)+gy*weight,-.106,.512);
       out[O+q+2]=(gz*cc-gx*ss)*weight
     }
     out[O]=inside;out[O+1]=.29+.735*smooth(.077,.897,tmp[0]);
     out[O+2]=lamp*.874*gain;out[O+3]=sky*.8;
     out[O+7]=(.104+.061*(1-smooth(.19,.62,sky)))*gain+.014;
     out[O+11]=.073+.168*smooth(.062,.623,sky);
     return true
   }
   const ao=.29+.71*smooth(.06,.933,tmp[0]);
   const lamp=dir?tmp[2]**2*ratio:tmp[2]*.97;
   const [lx,lz]=rot(tmp[4],tmp[6],c,s),[sx,sz]=rot(tmp[8],tmp[10],c,s);
   const day=dir?Math.pow(tmp[1],1.782)*3.5:tmp[1]*.507;
   const back=(dir?fx*tmp[7]**2+.103:base?.116:.104)+(key==='platform'?.091:0);
   out[O]=inside*mixWeight;out[O+1]=ao;out[O+2]=lamp;out[O+3]=day;
   out[O+4]=lx;out[O+5]=dir?tmp[5]:.472;out[O+6]=lz;out[O+7]=back;
   out[O+8]=sx;out[O+9]=tmp[9];out[O+10]=sz;
   out[O+11]=dir?2.417*tmp[11]**2:.054;
   return true
 }
 volumes.unshift({key,sample});
 return src+n*(scalar?2:base?2.5:3)
}
export function interiorReceivers(){
 volumes.length=0;
 for(let l of D.landmarks||[]){
  const {name,group,where}=l,local=['library','hall','hanyong'].includes(name);
  if(l.result.actorField){
    const field=l.result.actorField;
    register(field.source(),0,...field.origin,field.angle,name,null,field);
    continue
  }
  if(name==='collegeLife'&&l.result.probeRegions?.length&&D.data?.['life-light.bin'])register(D.data['life-light.bin'],0,0,0,0,0,'life',l.result.probeRegions);
  if(l.result.lightBases?.length){
   const data=D.data?.[name+'-light.bin'];let p=0;
   if(data)for(const [index,base] of l.result.lightBases.entries()){
     if(p+40>data.length)break;
     p=register(data,p,...base,(name==='tanglang'&&index<2)?'platform':name)
   }
   continue
  }
  if(!local&&!['center','gym','hui','lakeside','gardens'].includes(name))continue;
  const key=name==='library'?'lynn':name,raw=D.data?.[key+'-light.bin'];
  if(!raw)continue;
  const base=local?group.position:V(0,where[0]?.y||0,0);
  for(let ptr=0;ptr+40<=raw.length;){
    ptr=register(raw,ptr,base.x,base.y,base.z,local?group.rotation.y:0,key);
    if(local)break
  }
 }
 D.peopleProbe=(x,y,z)=>{let q=new Float32Array(12);let field=lookup(x,y,z,q,0);return {field,values:[...q]}};
}
export function addRoomField(key,basis,raw){register(raw,0,...basis,key)}
function lookup(x,y,z,arr,j){
 for(const v of volumes)if(v.sample(x,y,z,arr,j))return v.key;
 arr.fill(0,j,j+12);return ''
}
export function sampleOutfit(a,buf,o,transform){
 if(a.probeVersion===probeVersion&&a.probeSlot===a.id&&a.probeX!=null&&Math.abs(a.x-a.probeX)+Math.abs(a.y-a.probeY)+Math.abs(a.z-a.probeZ)<.126&&a.ageMark===buf[o+36])return;
 a.probeVersion=probeVersion;a.probeX=a.x;a.probeY=a.y;a.probeZ=a.z;a.probeSlot=a.id;
 a.ageMark=++mark;buf[o+36]=a.ageMark;
 if(transform){
   for(let k=0;k<3;k++)buf.set([.87,.869,.257,.246,0,.63,0,.107,.15,0,.53,.031],o+12*k);
   return
 }
 const seated=a.activity==='read'||a.activity==='sit';
 const x=a.x+Math.sin(a.yaw||0)*.097,z=a.z+Math.cos(a.yaw||0)*.097;
 for(let k=0;k<3;k++){
   const h=(seated?[-.186,.353,.744]:[.465,1.022,1.547])[k];
   lookup(x,a.y+h*(a.scale||1),z,buf,o+12*k)
 }
}
let mark=0;
export const characterLighting=`
 #include <aomap_fragment>
 if(clBeam.x>.001){
   vec3 cn=inverseTransformDirection(normal,viewMatrix);
   float on=clBeam.x;
   float oc=clBeam.y;
   float lift=max(.124,.574+1.374*dot(cn,clLamp.xyz));
   float skyA=max(.084,.541+1.373*dot(cn,clSky.xyz));
   float bounced=clLamp.w*(1.+.21*max(0.,-cn.y));
   vec3 warmth=mix(vec3(1.135,.977,.828),vec3(1.245,.952,.695),clNight);
   vec3 col=warmth*(lift*clBeam.z+bounced);
   float daylight=1.-clNight;
   col+=daylight*(vec3(.79,.941,1.125)*(skyA*clBeam.w)+vec3(1.05,.987,.919)*clSky.w);
   col/=1.+.177*max(0.,dot(col,vec3(.22,.685,.095))-.72);
   float sheen=pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+normalize(mat3(viewMatrix)*(clLamp.xyz+vec3(0.,.029,0.)))))),14.);
   reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,(col*diffuseColor.rgb+.127*reflectedLight.indirectDiffuse)*oc,on);
   reflectedLight.indirectSpecular*=mix(1.,.298*oc,on);
   reflectedLight.indirectSpecular+=clBeam.z*sheen*.038*warmth*oc*on;
 }
`;
// Sleeves and bare hands move independently of the actor's skeleton.
export function movingLight(material,at){
 const c={clBeam:{value:new T.Vector4()},clLamp:{value:new T.Vector4()},clSky:{value:new T.Vector4()},clNight:U.night},p=new Float32Array(12);
 const apply=material.onBeforeCompile,cache=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>cache+'-bodyLamp3';
 material.onBeforeCompile=(s,r)=>{
  apply.call(material,s,r);Object.assign(s.uniforms,c);
  s.fragmentShader='uniform vec4 clBeam,clLamp,clSky;uniform float clNight;\n'+s.fragmentShader.replace('#include <aomap_fragment>',characterLighting)
 };
 D.updates.push(()=>{
   const v=at();if(!v)return;
   lookup(v.x,v.y,v.z,p,0);
   c.clBeam.value.fromArray(p);c.clLamp.value.fromArray(p,4);c.clSky.value.fromArray(p,8)
 })
}
