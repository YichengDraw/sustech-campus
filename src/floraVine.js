// A wall-attached climber. Each terminal spray has a woody peduncle and
// folded leaves. The supporting mat is visible through openings between them.
import {T,V,D,PI,signal as U,standard,rng,smooth,clamp,col} from './base.js';
import {Soup} from './geom.js';
import {thinSheet} from './floraLight.js';
import {setCoverage} from './floraCoverage.js';
import {treeView} from './floraWind.js';

const age=[0x667d38,0x44582c,0x557338,0x3c5029,0x627839,0x68863f,0x53632f,0x689442,0x425927,0x3d6729,0x5b7831,0x699948,0x638338,0x907e44];
const tipHeader=`
 uniform float timeIvy,windIvy;
 uniform vec2 alongIvy;
 uniform vec4 treeView;
 attribute vec4 holdfast;
 varying vec3 leafIvy;
 varying float fuzzIvy;
`;
const sway=`
 #include <begin_vertex>
 vec3 pin=holdfast.xyz;
 float flex=holdfast.w;
 float phase=dot(pin,vec3(.781,1.187,.831));
 float sway=sin(phase+timeIvy*2.129)+.31*sin(phase*3.841+timeIvy*6.117);
 vec2 outWind=vec2(-alongIvy.y,alongIvy.x);
 transformed.xz+=windIvy*flex*(alongIvy*(.00171*sway+.00101*windIvy)+outWind*.00047*sway);
 transformed.y+=windIvy*flex*.001881*sin(timeIvy*3.67+phase*1.331);
 leafIvy=vec3(uv,fract(dot(pin,vec3(.3912,3.163,.416))));
 fuzzIvy=smoothstep(41.,76.,length(treeView.xyz-pin));
`;
function bending(s,depth){
 setCoverage(s);
 Object.assign(s.uniforms,{timeIvy:U.time,windIvy:U.wind,alongIvy:U.windDir,treeView});
 s.vertexShader=tipHeader+s.vertexShader.replace('#include <begin_vertex>',sway);
 s.fragmentShader='varying vec3 leafIvy; varying float fuzzIvy;\n'+s.fragmentShader
  .replace('#include <clipping_planes_fragment>',`
     #include <clipping_planes_fragment>
     if(fuzzIvy>.0001&&forestCoverage()<fuzzIvy)discard;
  `);
 if(depth)return;
 thinSheet(s,'leafIvy.z*2.-1.',.87);
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  float u=leafIvy.x, v=leafIvy.y, seed=leafIvy.z;
  float r=abs(u),xw=fwidth(u),yw=fwidth(v);
  if(r<=1.001){
    float ry=smoothstep(.016,.138,v)*(1.-smoothstep(.84,1.,v));
    float detail=1.-smoothstep(.01,.19,.42*xw+yw);
    float ridge=(1.-smoothstep(0.,.039+xw*.291,r))*ry;
    float vein=(v-.249*pow(r+.0002,.817)+.023*sin(8.17*v))*(5.46+.335*seed);
    vein+=.142*sign(u);
    float side=abs(fract(.5+vein)-.5);
    float network=(1.-smoothstep(.0,.055+2.12*yw,side))*ry*(1.-r*r);
    float rim=smoothstep(.847,1.,r);
    float dapples=sin(69.*u+41.*v+seed)*sin(v*93.+seed)+sin(61.*u-37.*v+seed);
    float ageSpot=length(vec2(u*.727-seed+.5,v-fract(5.21*seed)));
    float scar=step(.842,seed)*(1.-smoothstep(.018,.073,ageSpot));
    diffuseColor.rgb*=1.+.083*rim+.121*(v-.5)+detail*(.019*dapples+.35*ridge+.192*network);
    diffuseColor.rgb+=vec3(.021,.019,.003)*(ridge+network*.64)*detail;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.178,.078,.013),scar*.91);
  }
 `)
}
function surface(){
 let m=D.mats.creeperTips;
 if(m)return m;
 m=standard('creeperTips',0xffffff,.598,0,{side:T.DoubleSide,vertexColors:true});
 m.name='垂藤 · 末梢与托叶';
 m.onBeforeCompile=s=>bending(s,false);m.customProgramCacheKey=()=> 'vine-tips-01';
 const depth=m.leafShadow=new T.MeshDepthMaterial({side:T.DoubleSide,depthPacking:T.RGBADepthPacking});
 depth.onBeforeCompile=s=>bending(s,true);depth.customProgramCacheKey=()=> 'vine-depth-01';
 return m
}
function basis(pos){
 const a=pos(0,0,0);
 return [V(...pos(1,0,0)).sub(V(...a)).normalize(),V(...pos(0,0,1)).sub(V(...a)).normalize()]
}
const Y=V(0,1,0);
export function tendrils(k,pos,phase,extent){
 const [east,face]=basis(pos), soup=new Soup(),controls=[],r=rng(Math.round(phase*77187));
 const world=(u,v,d)=>V(...pos(u,v,d));
 const route=(a,b,f)=>a.clone().lerp(b,f);
 function put(p,ray,hue,u,v,pin,amount){
   soup.p.push(p.x,p.y,p.z);soup.n.push(ray.x,ray.y,ray.z);
   soup.c.push(hue.r,hue.g,hue.b);soup.uv.push(u,v);
   controls.push(pin.x,pin.y,pin.z,amount)
 }
 function blade(base,pin,dir,size,attachment,shade){
   const theta=dir*(.237+r()*.895),ang=.119+.715*r();
   const e=Math.cos(theta),t=Math.sin(theta);
   const axis=east.clone().multiplyScalar(t).addScaledVector(Y,-e);
   const width=east.clone().multiplyScalar(e).addScaledVector(Y,t);
   const forward=axis.clone().multiplyScalar(Math.cos(ang)).addScaledVector(face,Math.sin(ang)).normalize();
   const normal=V().crossVectors(forward,width).normalize();
   const roll=(r()-.5)*1.072;
   width.applyAxisAngle(forward,roll);normal.applyAxisAngle(forward,roll);
   const gap=.149+.158*r(),fold=.095+.066*r(),diff=.817+.287*r();
   const color=col(age[Math.floor(r()**1.19*age.length)]).multiplyScalar(shade*(.751+.407*r()));
   const first=soup.p.length/3;
   // A single pointed lamina, with two rounded shoulders near the stem and
   // lighter green at the youngest terminal point. Match the UVs to its veins.
   let row=0;
   for(const [v,h] of [[0,.023],[.116,.26],[.277,.391],[.467,.377],[.712,.204],[.87,.097],[1,.005]]){
     for(let i=-1;i<=1;i++){
       const wing=Math.abs(i),b=diff*h*size*i,q=v-.097*wing*Math.exp(-6.*v);
       const depth=.471*gap*Math.sin(q*3.111)-q*q*gap*.51-fold*wing*h;
       const p=base.clone().addScaledVector(forward,size*q).addScaledVector(width,b).addScaledVector(normal,depth*size);
       const ray=normal.clone().addScaledVector(forward,.38*(v-.37)).addScaledVector(width,i*.31).normalize();
       const tint=color.clone().multiplyScalar((.794+.236*v)*(1.-.061*wing));
       put(p,ray,tint,i,v,pin,attachment*(.011+v*v));
       if(row&&i> -1){
         const id=first+row*3+i+1;
         soup.i.push(id-4,id-1,id,id-4,id,id-3)
       }
     }
     row++;
   }
 }
 function tendon(a,b,width=.0021){
   const side=east.clone().multiplyScalar(width),hue=col(0x725533);
   const offset=soup.p.length/3;
   put(a.clone().sub(side),face,hue,2,0,a,.0);
   put(b.clone().sub(side),face,hue,2,1,a,.0);
   put(b.clone().add(side),face,hue,2,1,a,.0);
   put(a.clone().add(side),face,hue,2,0,a,.0);
   soup.i.push(offset,offset+1,offset+2,offset,offset+2,offset+3)
 }
 function spray(x,t,rest,d,length,w,cover,shade=1){
   const groups=1+(r()<.293?1:0);
   for(let j=0;j<groups;j++){
     const centre=clamp(x+(j-.5)*w*.39+.061*(r()-.5),0,extent);
     const end=clamp(rest+(r()-.5)*.47*w,0,extent);
     const spread=(r()-.5)*.155,L=Math.min(t-.045,length*(.741+.436*r()));
     const count=Math.min(22,Math.ceil(L/.082)+1);
     if(count<2)continue;
     const a=world(centre,t,Math.min(cover,.174)),b=world(end,t-L,Math.max(.122,d+.043*r()));
     const drift=face.clone().multiplyScalar(.057+.064*r()).addScaledVector(east,spread);
     let last=a;
     for(let i=1;i<=count;i++){
       const f=i/count,p=route(a,b,f).addScaledVector(drift,Math.sin(PI*f));
       const side=(i+j)%2?1:-1;
       const node=p.clone().addScaledVector(east,side*(.006+.012*r())).addScaledVector(face,.018*r());
       tendon(last,p,.0026-.0013*f);tendon(p,node,.0013);
       const young=.921+.104*f+.045*r();
       blade(node,p,side,(.087+.081*r())*(1.-Math.max(0,f-.73)),.37+.61*f,shade*young);
       last=p
     }
   }
 }
 function finish(){
    if(!soup.i.length)return;
    const g=soup.toGeo();
    g.setAttribute('holdfast',new T.Float32BufferAttribute(controls,4));
    const m=surface(),o=new T.Mesh(g,m);
    o.name='风雨操场 · 贴墙攀援枝';o.receiveShadow=o.castShadow=true;
    o.customDepthMaterial=m.leafShadow;
    k.trim.group.add(o)
 }
 return {spray,finish}
}

// Same translucent material as the wall springs. The holdfast is shared
// by all vertices of one stem, from its soil contact to the outer petals.
export function flowerSpray(parent,soup,holdfasts,name){
 if(!soup.i.length)return;
 const g=soup.toGeo();
 g.setAttribute('holdfast',new T.Float32BufferAttribute(holdfasts,4));
 const m=surface(),o=new T.Mesh(g,m);
 o.name=name;o.castShadow=o.receiveShadow=true;
 o.customDepthMaterial=m.leafShadow;
 parent.add(o)
}
