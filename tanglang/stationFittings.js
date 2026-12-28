import {linearSigns} from './railPanels.js';
// Coated steel channels and split fluorescent diffusers. Each repeated shape
// stays in one instanced batch per station, including the perforated returns.
import * as T from 'three';
import {stations} from './line.js';
import {frame} from '../gym/frame.js';
function tubeLine(f,s){
 const m=0x41484c,u=0xc1ced3;
 const t=s.platform-2.506;
 f.k.zone='S'+s.i+'-hall';
 for(const z of s.i?[-13.16,-9.02,-2.4,2.4,9.02,13.16]:[-6.97,-3.67,3.67,6.97]){
  for(const d of [-1,1]){
   f.ctr(0,t-.084,z+d*.278,140.69,.178,.091,u,'shaft');
   f.ctr(0,t+.111,z+d*.476,140.81,.046,.173,m,'shaft');
   for(let j=-17;j<=17;j++){
    const x=j*4;
    f.ctr(x,t-.059,z+d*.457,.098,.363,.081,m,'shaft');
   }
   for(let j=-17;j<18;j++){
    const x=j*4;
    f.ctr(x,t-.151,z+d*.123,3.33,.023,.104,0xf1f6ff,'fluoro');
   }
  }
  f.ctr(0,t-.15,z,140.65,.024,.046,m,'shaft');
  for(let j=-17;j<=17;j++){
   f.ctr(j*4,t-.173,z,1.1,.038,.462,0xb3c0c4,'shaft');
  }
 }
 f.k.zone='S'+s.i+'-train';
 for(let z of s.cx)for(const d of [-1,1]){
  for(let j=-17;j<=17;j++){
   const x=j*4.029,y=s.platform+3.983;
   f.ctr(x,y+.067,z+d*2.258,2.703,.084,.343,0xa1a4a7,'shaft');
   for(let v of [-.092,.092])f.ctr(x,y-.051,z+d*2.258+v,2.449,.033,.055,0xfff8ef,'fluoro');
  }
 }
}
function gates(f,s){
 const b=s.hall,k=f.k;
 k.zone='S'+s.i+'-hall';
 const field=0x172329,chrome=0xb9c1be,green=0x98ff71,red=0xff6558;
 for(let d of [-1,1]){
  const x=34.24*d,n=s.i?6:4;
  for(let i=-n;i<=n;i++){
   const z=i*1.566;
   f.ctr(x,b+.253,z,1.582,.406,.331,0x677275,'steel');
   for(let a of [-1,1]){
    const dx=x+a*.814,light=a===d?green:red;
    f.ctr(dx,b+.528,z,.033,.823,.295,0xa43333,'shaft');
    f.ctr(dx+a*.022,b+.613,z,.032,.298,.253,field,'steel');
    if(a===d){
     const u=dx+a*.044;
     for(let axis of [-1,1])f.beam(u,b+.616,z+axis*.055,u,b+.692,z,.011,light,'indicator','block');
     f.ctr(u,b+.632,z,.018,.112,.019,light,'indicator');
    }else{
     f.ctr(dx+a*.041,b+.647,z,.017,.031,.137,light,'indicator');
    }
    f.ctr(dx+a*.027,b+.337,z,.033,.096,.129,field,'steel');
    f.ctr(x+a*.565,b+1.026,z,.202,.016,.187,field,'steel');
    f.ctr(x+a*.565,b+1.036,z,.161,.013,.123,0x6cb6c9,'indicator');
    f.ctr(x+a*.719,b+1.023,z,.061,.029,.174,chrome,'shaft');
    f.ctr(x+a*.569,b+.922,z+.161*a,.201,.052,.015,green,'indicator');
   }
  }
 }
}
function signalGlow(k){
 // Red cut-out channel letters on the train shed. Boost the LED channel
 // separately from the backing panel and let the common bloom pass diffuse it.
 const m=k.mm.glowText;
 m.onBeforeCompile=s=>{
  s.uniforms.railNight=k.night;
  s.fragmentShader='uniform float railNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=vec3(1.105,.919,.879)+railNight*vec3(2.515,1.858,1.46);
   #include <opaque_fragment>
  `);
 };
 m.customProgramCacheKey=()=> 'rail red letters 1';
 k.mm.indicator=new T.MeshBasicMaterial({color:0xffffff});
 k.mm.indicator.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=1.95;
   #include <opaque_fragment>
  `);
 };
 k.mm.fluoro=new T.MeshStandardMaterial({roughness:.401,metalness:.159,emissive:0xfffbef,emissiveIntensity:3.81});
 k.mm.fluoro.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance*=diffuseColor.rgb;
  `);
 };
}
export function decorateStation(k){
 signalGlow(k);
 k.mm.concourse.normalScale.setScalar(.045);
 k.mm.concourse.roughness=.239;
 k.mm.concourse.metalness=.095;
 k.mm.stationDeck.normalScale.setScalar(.096);
 k.mm.stationDeck.roughness=.391;
 k.mm.stationDeck.metalness=.072;
 for(let s of stations){
  const q=frame(k,s.origin,s.angle);
  tubeLine(q,s);gates(q,s);ceilingFrame(q,s);linearSigns(q,s);
 }
}
function ceilingFrame(f,s){
 // Lighting on the outer aisle runs across the route to the exit.
 const {k}=f,t=s.platform-2.394;
 k.zone='S'+s.i+'-hall';
 const dark=0x1b1f24,bright=0xdce6e5;
 for(let d of [-1,1]){
  f.beam(-70.41,t+.16,d*1.07,70.41,t+.16,d*1.07,.062,dark,'shaft');
  f.beam(-70.41,t+.112,d*1.415,70.41,t+.112,d*1.415,.069,0x50332d,'shaft');
  f.ctr(0,t+.176,d*1.663,141.304,.116,.21,dark,'shaft');
  f.ctr(0,t+.05,d*(s.w-.656),141.304,.13,.189,0x5a6161,'shaft');
  for(let n=-13;n<=13;n++){
   const x=n*5.12;
   f.beam(x,t+.176,d*1.66,x,t-.212,d*1.66,.016,dark,'shaft');
   k.cyl(f.p(x,d*1.66),t-.274,.112,.126,0x918581,'shaft',false,false,'tube');
   k.cyl(f.p(x,d*1.66),t-.345,.092,.071,0xffefbb,'indicator',false,false,'tube');
  }
  if(s.i){
   for(let n=-26;n<=26;n++){
    const x=n*2.585,z=d*12.314;
    f.ctr(x,t-.177,z,.143,.172,7.385,bright,'shaft');
    for(let offset of [10.614,14.925])f.ctr(x,t-.275,d*offset,.082,.052,2.743,bright,'fluoro');
   }
  }
 }
}
