import {kernel} from './kernel.js';
const wm=new WebAssembly.Module(Buffer.from(kernel,'base64'));
const w=new WebAssembly.Instance(wm,{env:Math}).exports;
w.init();
const lengths=[0,1,2].map(i=>w.length(i));
const bands=[0,1,2].map(i=>new Float32Array(w.memory.buffer,w.raw(i),65536));
const compute=(t,dt)=>{for(let i=0;i<3;i++)w.stepBand(i,t,dt)};
const st=performance.now();w.drive(2.4,.829,-.559,85,1);
for(let j=0;j<8;j++)compute(j/60,1/60);
let t=performance.now(),dur=[];
for(let j=8;j<96;j++){
 compute(j/60,1/60);let q=performance.now();dur.push(q-t);t=q;
}
dur.sort((a,b)=>a-b);
const drive=t;
for(let i=0;i<30;i++)w.drive(i+1,.829,-.559,85,1);
const out={lengths,bandModes:[0,1,2].map(i=>w.size(i)*2),steppingMs:[dur[4],dur[44],dur[83]],setWindMs:(performance.now()-drive)/30};
let result=[];
for(const u of [0,.9,2.4,4.4,6.7,9.35,12.3,15.5,18.95,22.6,26.45,30.5,34.8]){
 w.drive(u,.829037572555,-.559192903471,85,1);
 let energy=0,ex=0,ez=0,peak=0,slope=0,mean=0,err=0,rms=0;
 let n=12;
 for(let j=0;j<n;j++){
  const time=.127+23.74*j;compute(time,0);
  for(let b of bands)for(let i=0;i<b.length;i+=4){
   energy+=b[i]*b[i];
   mean+=b[i];peak=Math.max(peak,Math.abs(b[i]));
   slope+=b[i+1]**2+b[i+2]**2;
   ex-=b[i+1]*b[i+3];ez-=b[i+2]*b[i+3];
  }
 }
 const ref=[0,1,2].map(i=>w.moment(i,0)).reduce((a,b)=>a+b);
 const frames=[];
 for(let dt of [-.00025,0,.00025]){compute(117+dt,0);frames.push(bands.map(b=>b.slice()))}
 for(let j=0;j<3;j++)for(let i=0;i<65536;i+=4){
  let v=(frames[2][j][i]-frames[0][j][i])*2000;
  err+=(v-frames[1][j][i+3])**2;rms+=frames[1][j][i+3]**2;
 }
 const cells=16384*n;
 result.push({u,hsMM:4000*Math.sqrt(energy/cells),expectedMM:4000*Math.sqrt(ref),rmsSlope:Math.sqrt(slope/cells),velRelError:Math.sqrt(err/(rms||1)),dirError:u?Math.atan2(.5591929*ex+.8290376*ez,.8290376*ex-.5591929*ez)*180/Math.PI:0,average:mean/cells});
}
console.log(JSON.stringify({...out,result},null,1));
