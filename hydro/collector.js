// The thermal collector outline, pipe route and two horizontal vessels
// are traced in pool metres from the orthorectified July 2019 aerial.
// Collector tilt, joints, depth and the supports are visual estimates.
import {T,D,PI,standard,addBox} from '../src/base.js';
import {laneCoords} from './racing.js';

function roofSurface(){
 const membrane=standard('poolRoof',0xffffff,.721,.03,{vertexColors:true});
 membrane.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 wingP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wingP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='varying vec3 wingP;\n'+laneCoords+s.fragmentShader.replace('#include <color_fragment>',`
    vec2 wing=poolSpace(wingP.xz);
    vec2 slab=(wing+vec2(.23,.052))*vec2(.385,.875);
    vec2 f=max(vec2(.0002),fwidth(slab));
    vec2 d=abs(fract(slab+.5)-.5);
    vec2 seam=1.-smoothstep(vec2(.001)-f*.41,vec2(.003)+f*.58,d);
    seam*=1.-smoothstep(.01,.067,f);
    float panel=fract(dot(floor(slab),vec2(.5673,.1131)));
    float chalk=texture2D(map,wing*.143).r;
    float stripe=1.-smoothstep(.03,.145,abs(wing.y+21.53+wing.x*.128+chalk*.273));
    diffuseColor.rgb=vec3(.124,.188,.196)*(.813+.391*chalk+.087*panel-.294*max(seam.x,seam.y));
    diffuseColor.rgb+=vec3(.07,.071,.085)*stripe*chalk;
   `);
 };
 membrane.map=D.tex.concrete;
 membrane.customProgramCacheKey=()=> 'pool-solar-roof';
 const glass=standard('solarTube',0xffffff,.212,.45,{envMapIntensity:.631});
 glass.onBeforeCompile=s=>{
  s.fragmentShader='varying vec2 heatUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float sine=cos(40.*3.14159265*heatUV.y);
   float show=1.-smoothstep(.007,.037,fwidth(heatUV.y));
   diffuseColor.rgb*=1.+show*(.25*sine+.194*sine*sine);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor+=.038*show*sine;');
  s.vertexShader='varying vec2 heatUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n heatUV=uv;');
 };
 glass.customProgramCacheKey=()=> 'vacuum-absorber';
}

export function heatField({k,ground},ring,h){
 const {b,trim}=k,{a,P}=D.pool;
 const J=(u,v,y)=>k.pos(P(u,v),h+y);
 roofSurface();
 k.floor([ring],h,'poolRoof',{depth:.36,finish:0xffffff,rim:0xdad4c9});
 const pipe=(x,z,y,X,Z,Y,r=.044,c=0xe8e6d0)=>b.rod('aluminium',J(x,z,y),J(X,Z,Y),r,c,10,1,false);
 const strip=(x,z,X,Z,y)=>trim.rod('steel',J(x,z,y),J(X,Z,y),.042,0xa6aa9b,6,1,false);
 function field(x,start,end,n,row){
   const width=2.048,slope=.241,along=(end-start)/n,plate=width/Math.cos(slope);
   const mid=(start+end)*.5;
   addBox(...J(x,mid,.446),width+.012,.855,end-start,a);
   b.contact(...J(x,mid,0),2.89,(end-start)*1.36,a);
   for(let d of [-1,1]){
    let u=x+d*width*.5;
    const y=.524+d*Math.tan(slope)*width*.5;
    b.box('steel',...J(u,mid,y),.046,.096,end-start+.11,a,0xa9b3ad);
    b.box('white',...J(u,mid,y+.061),.046,.021,end-start+.115,a,0xb5bdb7,false,false);
    strip(u,start,u,end,.043);
    for(let t=0;t<=n;t+=2){
      trim.box('aluminium',...J(u,start+t*along,y*.516),.039,y-.026,.042,a);
    }
   }
   for(let j=0;j<n;j++){
    let z=start+(j+.5)*along;
    const shade=[0x403743,0x3c3b4d,0x3b3341,0x342f42,0x413443];
    b.box('solarTube',...J(x,z,.556),plate-.027,.085,along-.028,[0,a,slope],shade[(row+j*3)%5]);
    for(let s1 of [-1,1]){
     if(!j||s1>0)trim.box('aluminium',...J(x,z+s1*along*.5,.557),plate+.048,.091,.026,[0,a,slope])
    }
   }
   for(let i=0;i<2;i++){
    const z=start+(i+.5)*(end-start)*.5;
    trim.box('steel',...J(x,z,.423),plate,.063,.053,[0,a,slope]);
   }
 }
 const rows=[
  [-29.011,-27.91,-23.278,4],[-26.462,-27.91,-23.278,4],
  [-23.935,-27.802,-20.539,7],[-21.412,-27.802,-20.539,7],
  [-18.888,-26.621,-17.575,8],[-16.382,-25.596,-17.575,7],[-13.864,-25.596,-17.575,7],
  [-11.342,-24.513,-17.575,6],[-8.807,-24.513,-17.575,6],
  [-6.274,-23.39,-17.575,5],[-3.761,-23.39,-17.575,5]
 ];
 for(let i=0;i<rows.length;i++){
  const [x,start,end,n]=rows[i];
  field(x,start,end,n,i);
  if(i+1<rows.length){
   let next=rows[i+1][1];
   pipe(x-1.14,start-.114,.567,x+1.421,start-.114,.567,.044);
   pipe(x+1.421,start-.114,.567,x+1.421,next-.211,.567,.044)
  }
  if(i>3)pipe(x-1.217,end+.123,.244,x+1.347,end+.123,.244,.055)
 }
 pipe(-30.215,-23.181,.195,-25.071,-23.181,.195);
 pipe(-25.061,-23.181,.195,-25.061,-19.371,.195);
 pipe(-25.061,-19.377,.195,-20.067,-19.377,.195);
 pipe(-20.067,-19.377,.195,-20.067,-17.452,.195);
 pipe(-20.073,-17.455,.195,-17.358,-17.455,.195);
 for(let u of [-29.139,-26.432]){
  const v=-20.023;
  b.contact(...J(u,v,0),2.43,4.425,a);
  b.rod('aluminium',J(u,v-1.475,.967),J(u,v+1.475,.967),.797,0xd8dad1,28);
  for(let d of [-1,1]){
    b.oval('aluminium',...J(u,v+d*1.475,.967),.799,.799,.21,a,0xe3e6e3,18);
    trim.rod('white',J(u,v+d*1.475,.967),J(u,v+d*1.715,.967),.081,0xd1d4d3,12);
    for(let v2 of [.939,1.441]){
     trim.rod('steel',J(u,v+d*v2-.022,.967),J(u,v+d*v2+.023,.967),.806,0xbfc5c5,26,1,false)
    }
    trim.box('steel',...J(u,v+d*.945,.183),1.109,.348,.082,a,0x9badaf);
  }
  addBox(...J(u,v,.873),1.601,1.747,3.314,a);
  pipe(u,v-1.702,.967,u,-22.251,.967,.073);
  pipe(u,-22.251,.967,u,-22.251,1.854,.071);
  pipe(u,v,1.611,u,v,1.881,.071)
 }
 pipe(-29.139,-22.251,1.854,-26.432,-22.251,1.854,.076);
 pipe(-29.139,-20.023,1.881,-26.432,-20.023,1.881,.068);
 pipe(-27.785,-22.251,1.854,-27.785,-22.251,.328,.064);
 pipe(-27.785,-22.251,.328,-25.059,-22.251,.328,.059);
 for(let u of [-23.452,-22.057]){
  b.box('tint',...J(u,-18.676,.104),.899,.186,1.536,a,0x8a8b86);
  b.rod('darkMetal',J(u,-19.133,.47),J(u,-18.103,.47),.347,0xadc2b5,14);
  pipe(u,-19.371,.195,u,-19.05,.47,.087)
 }
}

