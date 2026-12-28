import {T,col,D,clamp,smooth,bytes} from './base.js';
// Ground irradiance at the campus, evaluated in the direct beam's
// horizontal frame. Model the first two cosine moments with two orthogonal
// hemispheres. Their sum on an up-facing surface equals E_sky.
const rgb=x=>[x.r,x.g,x.b];
export const beam={value:col(0)},ceiling={value:col(0)},floorLight={value:col(0)},edgeLight={value:col(0)};
export function daylight(scene,sun,ambient){
 const data=new Float32Array(bytes('canopy.bin'));
 const edge=new T.HemisphereLight(0xffffff,0,1);
 edge.name='侧向天光';scene.add(edge);
 const sums=new Float32Array(18);
 const sky=ceiling.value,under=floorLight.value,warm=edgeLight.value,dir=beam.value;
 const duskHigh=[.276,.401,.668],diffuseCloud=[.881,.933,.997],nightSky=rgb(col(0xb4c8e7)),nightBounce=rgb(col(0x5d6782));
 function evaluate(sx,sy,sz,haze,ng,rain,flash,moon){
  let p=clamp(.147+haze*.96+1.045*smooth(.25,.89,haze),0,1.9999);
  const t=clamp((.537+Math.sign(sy)*Math.sqrt(Math.abs(sy)))/1.537,0,1)*256;
  const e=Math.floor(p),a=Math.min(255,Math.floor(t)),dp=p-e,w=t-a;
  let k=18*(a+257*e),l=k+18*257;
  for(let j=0;j<18;j++,k++,l++){
   const x=data[k]+(data[k+18]-data[k])*w,y=data[l]+(data[l+18]-data[l])*w;
   sums[j]=x+(y-x)*dp;
  }
  const coverage=smooth(.03,.98,haze);
  const dayFactor=smooth(-.034,.23,sy),noon=Math.sqrt(Math.max(0,sy));
  const low=1-smooth(.045,.37,sy);
  const ext=4.12*(1-.974*coverage)*smooth(-.005,.009,sy);
  // The ground bounce uses a neutral masonry / greenery reflectance.
  // Dusk and the moon have their own low-luminance adaptation.
  for(let i=0;i<3;i++){
   let channel=i===0?'r':i===1?'g':'b';
   const Td=sums[15+i],direct=ext*Td*[1,.979,.946][i];
   dir[channel]=direct+moon*[.445,.617,1][i];
   const scatter=sums[i],diff=sums[i+3]-sums[i+6],across=sums[i+9];
   const white=diffuseCloud[i];
   const cirrus=(.226+.379*noon)*white;
   const diffuse=(scatter*4.79+across*1.09+cirrus)*[1.045,.987,.906][i]+duskHigh[i]*low*.678;
   const overcast=(.733+.97*noon-.239*rain)*white;
   let zen=diffuse+(overcast-diffuse)*coverage;
   zen*=.815+.185*dayFactor;
   sky[channel]=zen*(1-ng)+.34*ng*nightSky[i]+flash*1.56*white;
   const down=sky[channel]*.058+(direct*Math.max(0,sy)+sky[channel])*[.166,.158,.149][i];
   under[channel]=down*(1-ng)+.34*ng*nightBounce[i]+.019*(1-ng);
   warm[channel]=Math.min(under[channel]*.78,Math.max(0,diff)*2.56*(1-coverage)*(1-ng));
  }
  const power=Math.max(.00001,dir.r,dir.g,dir.b);
  sun.intensity=power;sun.color.copy(dir).multiplyScalar(1/power);
  ambient.intensity=1;
  ambient.color.copy(sky).sub(warm);ambient.groundColor.copy(under).sub(warm);
  edge.color.copy(warm).multiplyScalar(2);edge.intensity=1;
  edge.position.set(sx,.000001,sz).normalize();
  scene.environmentIntensity=.029*ng+(1-ng)*(.104+.096*noon+.018*coverage);
 }
 return {evaluate,edge,sums}
}
