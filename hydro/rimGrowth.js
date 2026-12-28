// Planted margins placed against the actual water polygons, April 2022.
// The tree outlines are taken from 564 and 567. Individual twigs, leaves
// and flower clusters vary procedurally within each measured footprint.
import {T,D,H,PI,TAU,V,point,rng,standard,col,signal as U,addBox} from '../src/base.js';
import {Soup} from '../src/geom.js';
import {crownCard} from '../src/vegetation.js';
import {axis,tint,mesh} from '../bridges/lake/kit.js';
import {garden} from '../bridges/lake/garden.js';

function youngTips(){
 const m=standard('isletCalyx',0xffffff,.753,.002,
   {map:D.tex.ash,alphaTest:.42,side:T.DoubleSide,vertexColors:true});
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{leafMoment:U.time,stemWind:U.wind10,leafWind:U.windDir});
   s.vertexShader='uniform float leafMoment,stemWind;\nuniform vec2 leafWind;\n'+s.vertexShader
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      float flutter=sin(dot(position.xz,vec2(1.5,1.42))-1.23*leafMoment)+.43*cos(position.y*1.362+2.4*leafMoment);
      float energy=smoothstep(.1,4.2,stemWind);
      transformed.xz+=leafWind*(.019+.013*uv.y)*energy*flutter;
      transformed.y+=.014*uv.y*energy*sin(position.x*.846+position.z*.723+leafMoment*2.17);`);
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      vec4 colouredSpray=texture2D(map,vMapUv);
      float hueL=dot(colouredSpray.rgb,vec3(.21,.64,.15));
      diffuseColor.rgb*=clamp(.43+hueL*2.912,.46,1.38);
      diffuseColor.a*=colouredSpray.a;
   `);
 };
 m.customProgramCacheKey=()=> 'islet-flower-tips';
 return m;
}
function arbours(b,center,seed){
 const r=rng(seed),g=garden(b,center,seed+101,78,201),cards=new Soup(),wood=new Soup();
 const draw=(a,c,w,shade)=>{
  const o=V(...a),d=V(...c).sub(o),cross=V(d.z,0,-d.x);
  if(cross.lengthSq()<.001)cross.set(.84,0,.56);
  cross.normalize().multiplyScalar(w*.5);
  const side=V().crossVectors(cross,d).normalize().multiplyScalar(w*.5),q=V(...c);
  const A=o.clone().add(cross),B=o.clone().add(side),C=o.clone().sub(cross),E=o.clone().sub(side);
  const U=q.clone().add(cross.multiplyScalar(.62)),W=q.clone().add(side.multiplyScalar(.62));
  const X=q.clone().sub(cross),Y=q.clone().sub(side);
  for(const [a,b,c,d]of [[A,U,W,B],[B,W,X,C],[C,X,Y,E],[E,Y,U,A]]){
   wood.quad(a.toArray(),b.toArray(),c.toArray(),d.toArray(),shade)
  }
 };
 const orchid=(x,z,h,w,a,lean,palette,limbs=12,span=.88,crown=0)=>{
   let y=H(x,z)-.087;
   const key=(t,d,e,u=0)=>{const [X,Z]=point(x,z,a,t*lean+d,u);return [X,y+t*h+e,Z]};
   const trunk=t=>key(t,.037*Math.sin(t*9.3),0,.084*Math.sin(t*6.4));
   const woodTone=tint(0x674b31,.69+r()*.372);
   for(let i=0;i<6;i++)draw(trunk(i*.122),trunk((i+1)*.122),h*(.046-.0054*i),woodTone);
   for(let j=0;j<limbs;j++){
     const t=.14+.168*crown+(.558-.146*crown)*j/limbs,angle=j*2.399+.131*r(),u=trunk(t);
     const L=w*(.678+r()*.377),shade=palette[Math.floor(r()*palette.length)];
     const vertical=h*(.393+.316*r()),fall=h*(.157+r()*.358)*(1-.53*crown);
     const twig=(s,q=0,d=0)=>key(t,L*s*Math.cos(angle+q)+s*lean*.268,
      s*vertical-fall*Math.pow(s,3.94)+d,L*s*Math.sin(angle+q)*span);
     const core=trunk(.518);
     let last=u;
     for(let i=1;i<=5;i++){
       const s=i*.2,end=twig(s);
       draw(last,end,(.012+.031*(1.-s))*h*.51,woodTone);
       last=end;
       if(i<2)continue;
       for(let n=0;n<3;n++){
         const arm=twig(s+.062,n%2===0?.209:-.176,r()*.234);
         const tip=twig(s+.212,n%2===0?.387:-.258,r()*.511-.234);
         draw(end,arm,.019,woodTone);draw(arm,tip,.011,woodTone);
         for(let q=0;q<4;q++){
           const point=V(...tip).add(V(r()*.474-.237,r()*.556-.132,r()*.471-.235));
           const color=q===3?palette[0]:q===2?palette[1]:shade;
           crownCard(cards,V(...arm),point,.399+r()*.392,r()*PI-.5*PI,tint(color,.827+r()*.53),V(...core));
         }
         if(i>3&&r()<.617)g.mound(tip,.274,.224,.313,a,0x638241,11,palette[2],true)
       }
     }
   }
 };
 function border(line,rows,w,h,c,bloom=0,spacing=.42){
   let s=axis(line);
   for(let u=.112;u<s.length;u+=spacing){
    for(let i=0;i<rows;i++){
      const z=i*w*.814+(r()-.44)*.085,pt=s.xy(u+.168*r(),z);
      const [x,v]=pt;
      if(D.surface(x,v,2))continue;
      const y=H(x,v);
      const t=.841+r()*.269;
      g.mound([x,y+h*.335,v],w*.642,h*.67*t,w*.648,s.at(u).a,tint(c,t),13,bloom&&r()<.587?bloom:0,true)
    }
   }
 }
 function finish(){
   g.finish();
   mesh(b,cards,youngTips(),'临水树梢 · 花与新叶',true,136,center);
   mesh(b,wood,standard('riparianLimbs',0xffffff,.94,0,{vertexColors:true,side:T.DoubleSide}),'溪畔树枝',true,119,center);
 }
 return {orchid,border,g,r,finish};
}

const rose=[0x557337,0xa5644d,0xffdacf,0xff9878,0xf5c0a1,0xd8b5a2];
const white=[0x608142,0x90713e,0xf8e5c8,0xfac7b6,0xd2ad98,0x9e8d68];
const soil=(x,z,dy=0)=>[x,H(x,z)+dy,z];
function fixture(b,x,z,ang=0){
 const h=H(x,z),at=(u,v,t)=>{const [X,Z]=point(x,z,ang,u,v);return [X,t+h,Z]};
 b.disk('white',x,h+1.067,z,.036,2.16,0,0xd2d6cc,10,true);
 b.box('white',...at(0,0,2.091),.351,.094,.318,ang,0x93978d);
 b.box('white',...at(0,0,1.974),.132,.193,.133,ang,0xd6ddd4);
 b.box('lamp',...at(0,0,2.031),.298,.031,.26,ang,0xebe5d1);
}
export function southGrowth(b){
 const {orchid,border,g,r,finish}=arbours(b,[-94,-197],98761);
 orchid(-94.231,-181.733,4.199,1.467,-3.226,1.12,white,15);
 border([[-93.118,-177.346],[-92.577,-180.321],[-91.728,-182.885]],4,.613,.456,0x81a03c,0xca3741);
 border([[-94.226,-182.145],[-93.456,-183.721],[-92.899,-185.145]],2,.615,.577,0x568237);
 fixture(b,-93.411,-181.059,.313);
 // The opposite inlet has a low arch of pale red blossom silhouetted
 // against the palms. Long branches spread over the water from dry land.
 orchid(-70.668,-218.821,4.982,3.215,2.514,3.414,rose,22,.961,.461);
 orchid(-77.913,-211.488,4.451,2.418,2.846,1.887,rose,19,.964,.44);
 border([[-83.879,-204.713],[-83.078,-206.112],[-81.371,-208.347]],2,.737,.601,0x638c30);
 border([[-91.112,-191.736],[-89.76,-194.427],[-87.25,-198.06],[-86.394,-199.74]],3,.719,.535,0x719536,0xd12c48);
 border([[-87.394,-194.011],[-86.486,-196.457],[-85.438,-197.804]],2,.553,.428,0x56883f,0xe05247);
 border([[-90.497,-190.342],[-88.385,-193.238]],2,.551,.483,0x889f43,0xc34152);
 // Tall, loose grasses over the tongue in the immediate left foreground.
 for(let i=0;i<8;i++){
   const z=-202.082-.719*i,x=-103.921+(i<4?i*.215:.723);
   if(D.surface(x,z,2))continue;
   g.reeds(soil(x,z),.391,.663,.89+r()*.341,6,0x547b34)
 }
 border([[-112.872,-189.232],[-113.593,-189.719],[-114.616,-190.51],[-116.462,-191.838]],3,.792,.6,0x729637,0xdb5265);
 for(let i=0;i<6;i++){
   let x=-115.116+.093*Math.cos(i),z=-190.36+.061*Math.sin(i);
   const s=1.426-.187*i;
   g.mound(soil(x,z,.265+.39*i),s,.753,s*1.04,i*.25,0x517933,37)
 }
 orchid(-116.225,-191.035,4.14,1.72,.141,.453,[0x335128,0x658c34,0x709337,0x4e8a41],10);
 orchid(-114.998,-197.417,3.82,1.101,.621,.68,[0x315426,0x4d8932,0x6c8434,0x617c38],8);
 finish();
}


export function northGrowth(b,path){
 const {orchid,border,g,r,finish}=arbours(b,[39,-338],212551);
 const bed=[0x30451d,0x435721,0x384b23,0x436527];
 orchid(42.166,-323.561,6.257,3.011,.245,1.782,bed,21,.879,.992);
 orchid(44.993,-319.516,6.519,3.274,.225,.609,[0x53672e,0x5d742e,0x4d6b24,0x84a533],22,.944,.998);
 orchid(39.921,-320.816,5.254,2.536,2.136,1.423,rose,21,.928,.49);
 orchid(35.225,-316.387,4.993,2.76,1.062,.817,rose,16,.866,.56);
 border([[42.16,-319.882],[41.1,-320.862],[40.134,-321.192],[37.128,-318.275]],2,.597,.849,0x4a8238,0xc0484f);
 // The dark band on the right of photo 600 grows on the raised bank.
 // Its lower shoots trail down the blockwork to the spring water line.
 for(let i=0;i<23;i++){
   const z=-309.862-.548*i,x=18.832+.061*r(),h=H(x,z);
   g.mound([x,h+.271,z],.653,.796,.618,0,tint(0x375824,.854+r()*.289),18);
   g.mound([x+.391,h-.405,z],.452,.949,.603,0,tint(0x274825,.787+r()*.291),15);
   g.mound([x+.492,h-1.291,z],.327,.657+r()*.477,.476,0,tint(0x274124,.821+r()*.312),14);
   if(i%4===1)g.mound([x-.91,h+1.028,z+.477],.681,.821,.673,0,0x82613a,19);
 }
 const guard=path.xy(-2.016,-6.784);fixture(b,guard[0],guard[1],path.at(0).a);
 // Square service boxes on the grass, clear of the pedestrian lane.
 for(let [u,v,w,h,c] of [[-.429,-6.745,.911,1.106,0xbcc7cc],[1.528,-6.745,.602,.927,0xd8d8cf]]){
    const a=path.at(u).a,[x,z]=path.xy(u,v),y=H(x,z);
    const pt=(x0,z0,h)=>{const [X,Z]=point(x,z,a,x0,z0);return [X,y+h,Z]};
    b.box('white',...pt(0,0,.088),w+.126,.194,.795,a,0x888b86,true);
    b.box('white',...pt(0,0,h*.5+.16),w,h,.583,a,c,true);
    addBox(...pt(0,0,h*.5+.085),w+.045,h+.167,.697,a);
    b.box('white',...pt(0,0,h+.186),w+.094,.054,.672,a,0x95a8ae);
    b.box('steel',...pt(.052,.31,h*.52),.02,h*.8,.021,a,0x777c7b,false,false);
    b.box('tint',...pt(.108,.333,h*.547),.041,.11,.044,a,0x575d59,false,false);
    for(let i=0;i<9;i++)b.box('tint',...pt(-w*.183,.303,.391+.028*i),w*.281,.014,.032,a,0x657074,false,false);
 }
 for(let [u,d,h]of [[7.96,6.867,2.121],[9.18,6.121,2.847],[10.46,6.225,2.34],[15.17,6.911,2.021],[15.368,6.277,1.967],[16.266,6.147,2.715],[17.141,6.388,2.231]]){
   let [x,z]=path.xy(u,d),y=H(x,z);
   if(y<33.95&&D.surface(x,z,2)){
     // The plume roots tuck into the saturated strip below the rail.
     [x,z]=path.xy(u,5.913);y=H(x,z)
   }
   g.reeds([x,Math.max(33.897,y),z],.583,.657,h,24,r()>.5?0x71904a:0x84934a)
 }
 finish();
}

