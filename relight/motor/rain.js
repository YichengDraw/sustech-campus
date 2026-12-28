import {T,D,clamp,smooth,signal as U} from '../../src/base.js';
import {solid} from '../../src/parts.js';
import {movingGlass} from './droplets.js';

// The rain skin is mapped to the raked front pane in metres. For each
// point of a blade fan, compute the elapsed time since its last passage.
const vertexShader='varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const fragmentShader=String.raw`
 varying vec2 st;
 uniform float wet,night,clock,phase,period,sweep,run;
 float hash(vec2 q){
   vec3 p=fract(vec3(q.xyx)*vec3(.1031,.11369,.13787));
   p+=dot(p,p.yzx+19.19);
   return fract((p.x+p.y)*p.z);
 }
 float sinceSwipe(vec2 v){
   float d=length(v),a=atan(v.y,v.x);
   float edge=smoothstep(.125,.141,d)*(1.-smoothstep(.691,.696,d))*smoothstep(.038,.046,a)*(1.-smoothstep(1.667,1.678,a));
   float crossTime=acos(clamp(1.-2.*(a-.044)/1.629,-1.,1.))*.15915494*sweep;
   float age=min(mod(phase-crossTime+period,period),mod(phase-(sweep-crossTime)+period,period));
   return mix(5.,age,edge*run);
 }
 vec3 bead(vec2 p,float freq,float age,float n){
   vec2 id=floor(p*freq);vec2 off=fract(p*freq);
   float seed=hash(id+14.49*n);
   float rate=(.39+.86*wet)*(1.6+seed);
   float onset=hash(id+2.15)*2./rate;
   float strength=smoothstep(onset-.007,onset+.052,age);
   vec2 q=off-(.19+.62*vec2(hash(id+.16),hash(id+.61)));
   float r=mix(.034,.242,pow(seed,3.1));
   q.y*=.78+.21*hash(id+1.6);
   q.x+=q.y*.094*sin(seed*37.);
   float d=length(q),f=max(.018,fwidth(d));
   float c=(1.-smoothstep(r-f,r+f,d))*strength;
   return vec3(c,clamp(dot(q,vec2(.34,.88))/r,-1.,1.)*c,c*smoothstep(r*.59,r*.95,d));
 }
 void main(){
   vec2 panel=vec2((st.x-.5)*1.491,st.y*.914);
   float w=min(sinceSwipe(panel-vec2(-.606,.015)),sinceSwipe(panel-vec2(.012,.015)));
   float t=clock*.059;
   vec3 d=bead(panel,62.,w,1.)+bead(panel+vec2(.079,.218),129.,w,2.)*.48;
   vec2 drip=panel+vec2(.004*sin(panel.y*24.+t),t);
   d+=.63*bead(drip,37.,w*.42,3.);
   float edge=1.-smoothstep(.94,.976,abs(st.x-.5)*2.+.109*st.y);
   float streak=exp(-w*8.)*.143;
   float glass=clamp(d.x*.46+d.z*.22,0.,.89)+streak*.3;
   vec3 shade=mix(vec3(.017,.026,.029),vec3(.679,.743,.788),smoothstep(-.22,.63,d.y));
   shade=mix(shade,vec3(.29,.426,.504),streak);
   gl_FragColor=vec4(shade*(1.-.74*night),clamp(glass*edge*wet*.79,0.,.84));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }
`;
export function wipe(root,q,api){
  const plane=new T.Group();
  plane.rotation.x=.8871;plane.position.set(0,1.051,-1.212);root.add(plane);
  const optical=movingGlass(api,plane,q);
  const values=Object.fromEntries(['wet','clock','night','phase','period','sweep','run'].map(k=>[k,{value:0}]));
  const mat=new T.ShaderMaterial({uniforms:values,vertexShader,fragmentShader,transparent:true,depthWrite:false});
  const rain=new T.Mesh(new T.PlaneGeometry(1.491,.914),mat);
  rain.name='前挡风玻璃 · 水珠';rain.position.set(0,.457,.014);rain.visible=false;rain.renderOrder=3;plane.add(rain);
  const rubber=new T.MeshStandardMaterial({vertexColors:true,roughness:.507,metalness:.226});
  const blade=solid('胶条刮片',b=>{
    b.rod('white',[0,0,-.003],[.35,0,-.015],.0058,0x242b2e,8);
    b.rod('white',[.152,0,-.012],[.691,0,-.012],.0049,0x1c2528,10);
    b.rod('white',[.241,.004,-.029],[.421,.004,-.021],.0039,0x373f45,7);
    b.rod('white',[.421,.004,-.021],[.585,.004,-.013],.0037,0x41494c,7);
    b.box('white',.419,0,-.021,.079,.015,.02,0,0x242628);
    b.box('white',.415,0,-.008,.548,.009,.013,0,0x101519);
    b.rod('white',[0,0,-.029],[0,0,.003],.011,0x18232a,10)
  },rubber,false);
  const passenger=blade.clone();blade.position.set(-.606,.015,-.019);passenger.position.set(.012,.015,-.019);
  plane.add(blade,passenger);
  let phase=0,prior=-999,last=.044,previousSweep=1.28;
  const modes=['自动雨刷','慢速雨刷','快速雨刷','雨刷已关'];
  q.wiperMode=0;q.wiperCaption='';
  q.cycleWiper=()=>{
    q.wiperMode=(q.wiperMode+1)%4;
    q.wiperCaption=modes[q.wiperMode]
  };
  return {update(t,night,cabin,parked){
    const rate=U.rainRate.value,wet=smooth(.026,3.8,rate);
    const mode=q.wiperMode,speed=clamp(q.speed/16,0,1);
    q.wiperCaption=rate>.032||mode?modes[mode]:'';
    const sweep=mode===1?1.577:mode===2?.813:1.412-.56*smooth(4,45,rate);
    if(phase>previousSweep)phase=sweep+(phase-previousSweep);
    else phase*=sweep/previousSweep;
    previousSweep=sweep;
    const period=sweep+(mode===1?.62:mode===2?0:(1-smooth(.74,18,rate))*(2.114-.715*speed));
    const dt=clamp(t-prior,0,.15);prior=t;
    const run=!parked&&(mode===0?rate>.625:mode!==3);
    phase=run?(phase+dt)%period:phase>0&&phase<sweep?Math.min(sweep,phase+dt):0;
    const angle=.044+.8145*(1-Math.cos(Math.min(1,phase/sweep)*6.2831853));
    blade.rotation.z=passenger.rotation.z=angle;
    q.wiperSpeed=dt>0?clamp(Math.abs(angle-last)/dt*.22,0,1):0;q.wiperAngle=angle;
    const refraction=optical.update(cabin,last,angle,dt);
    last=angle;
    rain.visible=cabin&&wet>.002&&!refraction;
    if(rain.visible){
      values.phase.value=phase;values.sweep.value=sweep;values.period.value=period;
      values.wet.value=wet;values.run.value=Number(run);values.night.value=night;values.clock.value=t
    }
  },dispose(){
    optical.dispose();
    plane.removeFromParent();blade.geometry.dispose();rubber.dispose();rain.geometry.dispose();mat.dispose()
  }}
}

