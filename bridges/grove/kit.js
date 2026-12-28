import {D,T,H,TAU,edges,rng,lerp,landmarkGroup,standard,addBox,lightDot,signal as U} from '../../src/base.js';
import {Batch,Soup} from '../../src/geom.js';

// Chainage increases along the road. Each corner uses the same bisector on
// both adjoining segments, including the bend along the edge of the library.
export function axis(points){
 let E=Array.from(edges(points,false)),L=0;
 function normal(e){return [-e.dz,e.dx]}
 for(let [i,e] of E.entries()){
  e.start=L;L+=e.l;e.end=L;
  e.left=i?E[i-1].right:normal(e);
  let f=E[i+1];
  if(!f)e.right=normal(e);
  else{
   let d=1+e.dx*f.dx+e.dz*f.dz;
   e.right=[-(e.dz+f.dz)/d,(e.dx+f.dx)/d]
  }
 }
 const seg=t=>E.find(q=>t<=q.end)||E[E.length-1];
 const at=(u,v=0)=>{
   let e=seg(u),t=(u-e.start)/e.l;
   return [e.p[0]+e.dx*e.l*t+v*lerp(e.left[0],e.right[0],t),
           e.p[1]+e.dz*e.l*t+v*lerp(e.left[1],e.right[1],t)]
 };
 const p=(u,v=0,h=0)=>{let [x,z]=at(u,v);return [x,H(x,z)+h,z]};
 return {E,L,p,at,angle:u=>seg(u).a}
}

// A single repeatable grit texture. Distances are in metres. Offset bands
// distinguish the staggered paving, narrow brick approaches, striped plaza
// and unjointed granite. Filtering accounts for oblique grazing angles.
const offset={tile:0,brick:256,band:512,plain:768,gray:1024};
function ashlar(){
 if(D.mats.grovePaving)return D.mats.grovePaving;
 const m=standard('grovePaving',0xffffff,.82,.01,{map:D.tex.concrete,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 m.onBeforeCompile=s=>{
   s.uniforms.groveRain=U.wet;
   s.fragmentShader='uniform float groveRain;\n'+s.fragmentShader;
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
     vec2 metres=vMapUv; 
     float which=floor((metres.x+94.)/256.);
     metres.x-=which*256.;
     vec2 grid=metres/vec2(.326,1.064);
     vec3 tone=vec3(1.);
     float edgeWidth=.0058;
     if(which<.5){
       grid.y+=.5*mod(floor(grid.x),2.);
     }else if(which<1.5||which>3.5){
       grid=metres/vec2(.106,.21);
       grid.y+=.5*mod(floor(grid.x),2.);
       vec2 brick=floor(grid);
       float brickwork=step(3.,mod(brick.x,7.))*step(1.,mod(brick.y+floor(brick.x/7.)*1.9,4.));
       tone=mix(vec3(.254,.245,.219),vec3(.426,.197,.147),brickwork);
       if(which>3.5)tone=mix(vec3(.364,.348,.311),vec3(.685,.672,.623),step(10.,mod(brick.x,15.)));
       edgeWidth=.005;
     }else if(which<2.5){
       grid=metres/vec2(.45,.9);
       tone=mix(vec3(.742,.754,.734),vec3(.96,.973,.95),step(2.,mod(floor(grid.x),4.)));
       grid.y+=.5*mod(floor(grid.x),2.);
     }
     vec2 pitch=which<.5?vec2(.326,1.064):(which<1.5||which>3.5?vec2(.106,.21):vec2(.45,.9));
     vec2 aa=max(fwidth(metres)/pitch,vec2(.00001));
     vec2 w=min(fract(grid),1.-fract(grid));
     vec2 edge=(1.-smoothstep(vec2(0.),edgeWidth/pitch+aa*.67,w))*(1.-smoothstep(vec2(.08),vec2(.65),aa));
     float joint=which>=2.5&&which<3.5?0.:max(edge.x,edge.y);
     vec2 ij=fract(floor(grid)*vec2(.20021,.30164));
     float v=fract(dot(ij,ij.yx+26.19));
     vec3 raw=texture2D(map,metres*vec2(.51,.78)).rgb;
     vec3 grit=texture2D(map,metres.yx*vec2(2.99,2.18)).rgb;
     float pebble=clamp(.524+2.18*raw.g+1.73*grit.g,.58,1.43);
     float stain=which>=2.5&&which<3.5?1.:.91+.156*v;
     vec2 island=fract(ij*vec2(8.014,3.17));
     float dust=texture2D(map,metres*.137+vec2(.713,.165)).r*1.473;
     float edgeDirt=1.-smoothstep(.004,.051+aa.x*.13,min(w.x*pitch.x,w.y*pitch.y));
     float gritSalt=clamp(.857+1.23*grit.r-.071*edgeDirt,.737,1.08);
     if(which<.5)tone*=mix(vec3(.945,.932,.914),vec3(1.006,1.018,1.028),island.x)*gritSalt*(.937+.16*dust);
     diffuseColor.rgb*=tone*stain*pebble*(1.-.528*joint)*(1.-.246*groveRain);
   `);
   s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.242,groveRain*.826);');
 };
 m.customProgramCacheKey=()=> 'SUSTechGrovePaving2';
 return m
}

export function section(b,r){
 const F=axis(r.pts),{L,at}=F,center=at(L*.5),q=rng(Number(r.k)&0xffff);
 const pavement=new Soup(),leaf=new Soup(),bud=new Soup(),sprigs=new Soup(),trim=new Batch('溪桥 · 金属件与端牌');
 const root=landmarkGroup(new T.Group(),...center,205);
 b.group.add(root);root.name='溪桥 '+(r.name||r.k);
 const detail=landmarkGroup(new T.Group(),...center,Math.max(49,L*.5+32));
 root.add(detail);
 function finish(mats){
   if(pavement.i.length){const a=pavement.toMesh(ashlar(),false,true);a.name='石板与引道';root.add(a)}
   if(sprigs.i.length){const a=sprigs.toMesh(mats.sprig,true,true);a.name="溪桥 · 花木";root.add(landmarkGroup(a,...center,105))}
   if(leaf.i.length){const a=leaf.toMesh(mats.leaf,false,true);a.name='溪岸叶片';root.add(landmarkGroup(a,...center,82))}
   if(bud.i.length){const a=bud.toMesh(mats.bud,false,true);a.name='龙吐珠与花丛';detail.add(a)}
   detail.add(trim.flush())
 }
 // Positive v is to the right when facing the +u direction. The winding
 // gives an upward-facing top (v x u) for both the visible and solid deck.
 function surface(point,u0,u1,v0,v1,style='tile',color=0xcecdc5,du=.82,dv=1.12,acrossWorldX=false) {
   const target=pavement;
   const n=Math.max(1,Math.ceil(Math.abs(u1-u0)/du)),m=Math.max(1,Math.ceil(Math.abs(v1-v0)/dv));
   for(let i=0;i<n;i++){
    let a=lerp(u0,u1,i/n),A=lerp(u0,u1,(i+1)/n);
    for(let j=0;j<m;j++){
     let z=lerp(v0,v1,j/m),Z=lerp(v0,v1,(j+1)/m);
     let k=typeof color==='function'?color(a,z):color;
     let q=target.p.length/3;
     const P=point(a,z),Q=point(a,Z),R=point(A,Z),S=point(A,z);
     target.quad(P,Q,R,S,k);
     let u=a+offset[style],U=A+offset[style],t=2*q;
     target.uv[t++]=u;target.uv[t++]=acrossWorldX?P[0]:z;
     target.uv[t++]=u;target.uv[t++]=acrossWorldX?Q[0]:Z;
     target.uv[t++]=U;target.uv[t++]=acrossWorldX?R[0]:Z;
     target.uv[t++]=U;target.uv[t++]=acrossWorldX?S[0]:z;
    }
   }
 }
 function railSolid(a,c,h=1.04,d=.106){
   let [x,y,z]=a,[X,Y,Z]=c;
   addBox((x+X)*.5,(y+Y+h)*.5,(z+Z)*.5,Math.hypot(X-x,Z-z)+.02,h+Math.abs(Y-y)+.046,d,Math.atan2(z-Z,X-x),{group:'rail'})
 }
 return {...F,b,r,q,pavement,leaf,bud,sprigs,trim,root,detail,surface,finish,railSolid}
}

// Warm, low louvred lights on the canal edge. Only a few contribute local
// light at once. Diffusers use the host material to follow the day/night cycle.
export function marker(k,x,z,h=.529){
 const {b,trim}=k,y=H(x,z),c=0x303c3f;
 b.box('tint',x,y+h*.34,z,.147,h*.69,.147,0,c);
 b.box('lamp',x,y+h*.816,z,.136,h*.307,.136,0,0xf5f3e6,false,false);
 b.box('tint',x,y+h*.977,z,.178,.032,.178,0,c);
 for(let i of [-1,1])for(let j of [-1,1])trim.box('tint',x+i*.066,y+h*.819,z+j*.066,.014,.167,.014,0,c,false,false);
 trim.box('tint',x,y+h*.796,z,.155,.013,.155,0,c,false,false);
 b.contact(x,y+.008,z,.59,.52,0);
 addBox(x,y+h*.5,z,.16,h,.16,0);
}
export function lamp(k,x,z,h=3.56){
 const {b,trim}=k,y=H(x,z),c=0x2f3b3b;
 b.disk('tint',x,y+h*.49,z,.047,h*.98,0,c,8);
 b.disk('tint',x,y+.171,z,.081,.34,0,c,8);
 b.disk('lamp',x,y+h-.145,z,.058,.265,0,0xf6e5c3,14,false,3.48);
 b.disk('tint',x,y+h+.012,z,.237,.055,0,c,14,true,.65);
 trim.disk('tint',x,y+.026,z,.132,.046,0,c,10);
 for(let a of [0,TAU/3,TAU*2/3])trim.rod('tint',[x,y+h-.286,z],[x+.202*Math.cos(a),y+h-.02,z+.202*Math.sin(a)],.009,c,5,1,false);
 b.contact(x,y,z,.71,.71,0);
 D.colliders.push({center:[x,y+h*.5,z],cylinder:[h,.073]});
 lightDot(x,y+h-.138,z,31,10.62,0xffdec1)
}
export function stormDrain(k,u,v){
 const {b,p,angle,trim}=k,a=angle(u);
 b.box('tint',...p(u,v,.032),.651,.028,.39,a,0x42453d,false,false);
 b.box('tint',...p(u,v,.045),.609,.016,.347,a,0x191d1a,false,false);
 for(let i=-7;i<=7;i++)trim.box('tint',...p(u+i*.04,v,.058),.017,.013,.348,a,0x62665f,false,false);
 trim.box('tint',...p(u,v,.056),.617,.013,.017,a,0x73746b,false,false)
}
export function bollard(k,x,z){
 const {b,trim}=k,y=H(x,z);
 b.disk('white',x,y+.294,z,.102,.585,0,0x96958e,12);
 b.disk('white',x,y+.593,z,.104,.036,0,0xb9bab0,12,true,.8);
 for(let i of [.303,.423]){
   trim.disk('tint',x,y+i,z,.106,.041,0,0x4d4e4e,12,false);
   trim.disk('tint',x,y+i,z,.107,.018,0,0xd9d7cc,12,false)
 }
 b.contact(x,y+.025,z,.492,.453,0);
 D.colliders.push({center:[x,y+.304,z],cylinder:[.602,.108]})
}
