import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Maple with a matte varnish. The grain runs uninterrupted along a plank;
// small rifts follow the same curve rather than being scattered on its face.
let commonMap;
function grain(ctx){
 const {canvas,map}=ctx;
 if(commonMap)return commonMap;
 const width=1536,height=896,c=canvas(width,height);
 if(!c)return;
 let seed=37124;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)>>>0)/4294967296;
 const grain=(x,y)=>y+2.5*Math.cos(x*.017+y*.061)+1.8*Math.sin(x*.0087+y*.13)+
          9*Math.sin(x*.0041-y*.017)+13*Math.sin(y*.047+x*.003)*Math.sin(x*.002+5.4);
 for(const [index,col]of ['#b98b64','#c29469','#be8a61','#bf8e65','#c28f5e'].entries()){
   c.fillStyle=col;c.fillRect(0,index*190,width,190);
   c.fillStyle='#673a263c';c.fillRect(0,index*190,width,1);
   c.fillStyle='#fae3c839';c.fillRect(0,index*190+1,width,1);
 }
 for(let i=-21;i<height+21;i++){
   const y=i+random()*.81;
   c.beginPath();c.moveTo(0,grain(0,y));
   for(let j=0;j<=width;j+=12)c.lineTo(j,grain(j,y)+random()*.85);
   c.lineWidth=.42+random()*1.82;
   c.strokeStyle=random()<.3?'#fbecc529':random()<.28?'#9850203b':'#73301b16';
   c.stroke();
 }
 for(let j=0;j<13146;j++){
   const x=random()*width,v=random()*height,y=grain(x,v),l=1+random()**3*31;
   c.strokeStyle=random()<.18?'#efc6a056':'#5c351c2c';
   c.beginPath();c.moveTo(x,y);c.lineTo(x+l,grain(x+l,v));c.lineWidth=.53+random()*.74;c.stroke();
 }
 for(let i=0;i<182;i++){
   const x=random()*width,y=random()*height,l=7+random()**3*111;
   c.strokeStyle='#f3dfbc32';
   c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y+(.5-random())*l);c.lineWidth=.38+random()*.42;c.stroke();
 }
 const tex=map(c);tex.anisotropy=8;tex.addEventListener('dispose',()=>{commonMap=null});
 return commonMap=tex;
}
export function worktop(ctx,emitter,G,y){
 const mat=readingSurface(ctx,emitter,{map:grain(ctx),roughness:.471},'wood');
 G(new RoundedBoxGeometry(1.184,.026,.698,3,.0057),mat,'枫木桌板',0,y-.013,0);
}
export function readingLight(T){
 return {knob:{value:1},angle:{value:0},openAmount:{value:0},hasVolume:{value:0},
    tip:{value:new T.Vector4(0,0,0,0)},wrist:{value:new T.Vector3()}};
}

const tableShade=`
    // Surface distances to the lamp, rocker, pencil holder and brass plate.
    vec2 woodPoint=readingLocal.xz;
    float occ=deskContact(length(woodPoint-vec2(-.459,-.197))-.103,.028,.65)
             *deskContact(length(woodPoint-vec2(-.472,.093))-.046,.014,.56)
             *deskContact(length(woodPoint-vec2( .464,.093))-.058,.038,.77)
             *deskContact(deskRect(woodPoint-vec2(.35,-.263),vec2(.21,.066)),.023,.69);
    // Intersect a ray to the LED with the tilting support. Penumbra width
    // grows with the distance from the table to the underside of the tray.
    float rear=cos(readingAngle)*.354;
    float lift=tan(readingAngle);
    float ht=.013+clamp(.216-woodPoint.y,0.,rear)*lift;
    vec2 ctr=vec2(0.,.216-rear*.5),ext=vec2(.255,rear*.5);
    float edgeDistance=deskRect(woodPoint-ctr,ext);
    float deskCastT=ht/max(.037,.574+lift*(-.233-woodPoint.y));
    vec2 rayPoint=mix(woodPoint,vec2(-.163,-.233),deskCastT);
    float w=.002+.16*deskCastT;
    deskLight*=smoothstep(-w,w,deskRect(rayPoint-ctr,ext));
    occ*=deskContact(edgeDistance,.008+.67*ht,.84-.29*smoothstep(.009,.108,ht));
    // Slightly darker edge where the handle and endgrain meet.
    float topFace=smoothstep(.008,.012,readingLocal.y);
    deskLight*=mix(.35,occ,topFace);
    incoming*=mix(.77,occ,topFace);
`;
const matShade=`
    vec2 padPoint=vec2(readingLocal.x,-readingLocal.y-.003);
    float rightEdge=deskRect(padPoint-vec2(.102,0.),vec2(.102,.1384));
    float leftEdge=deskRect(padPoint-vec2(-.102,0.),vec2(.102,.1384));
    float touch=deskContact(rightEdge,.009,.71);
    float gap=1.-smoothstep(.67,1.,readingOpen);
    touch*=deskContact(leftEdge,.009+gap*.072,.69*(1.-gap));
    touch= mix(1.,touch,readingLoaded);
    incoming*=touch;
    deskLight*=touch;
`;
// Evaluate the area source in linear light, after the corresponding
// library's daylight and artificial-light probes have been evaluated.
export function readingSurface(ctx,origin,options,part='paper'){
 const {T,materials,lightMaterial,knob,angle,hasVolume,openAmount,tip,wrist}=ctx;
 const led=part==='led';
 const mat=new T.MeshStandardMaterial({roughness:.72,side:T.FrontSide,...options});
 lightMaterial(mat,led?'screen':'inside',led?0:.215,led?0:.354);
 const before=mat.onBeforeCompile,key=mat.customProgramCacheKey;
 mat.customProgramCacheKey=()=>key.call(mat)+'-reading2-'+part;
 mat.onBeforeCompile=(s,r)=>{
   before.call(mat,s,r);
   s.uniforms.readingKnob=knob;
   s.fragmentShader='uniform float readingKnob;\n'+s.fragmentShader;
   if(led){
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
       'outgoingLight=vec3(.046,.043,.039)+readingKnob*vec3(4.85,4.19,2.86);\n#include <opaque_fragment>');
   }else{
     Object.assign(s.uniforms,{readingEmitter:{value:origin},readingAngle:angle,readingOpen:openAmount,
       readingLoaded:hasVolume,readingFinger:tip,readingWrist:wrist});
     const header='varying vec3 readingXYZ; varying vec3 readingLocal;\n';
     s.vertexShader=header+s.vertexShader.replace('#include <project_vertex>',
      'readingLocal=position;readingXYZ=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
     s.fragmentShader=header+`
       uniform vec3 readingEmitter,readingWrist;
       uniform vec4 readingFinger;
       uniform float readingAngle,readingOpen,readingLoaded;
       float deskRect(vec2 p,vec2 b){
        vec2 delta=abs(p)-b;
        return length(max(delta,0.))+min(max(delta.x,delta.y),0.);
       }
       float deskContact(float d,float penumbra,float amount){
        return 1.-amount*exp(-max(0.,d)/penumbra);
       }
     `+s.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 incoming=outgoingLight;
       vec3 toLamp=readingEmitter-readingXYZ;
       float d2Lamp=dot(toLamp,toLamp);
       vec3 rayLamp=normalize(toLamp);
       vec3 readN=inverseTransformDirection(normal,viewMatrix);
       float beam=smoothstep(.36,.96,rayLamp.y);
       float deskLight=readingKnob*max(0.,dot(rayLamp,readN))*beam/(7.87*d2Lamp+.83);
       ${part==='wood'?tableShade:part==='pad'?matShade:''}
       if(readingFinger.w>0.){
         vec3 segment=readingWrist-readingFinger.xyz,start=readingXYZ-readingFinger.xyz;
         float u=clamp(dot(start,segment)/(dot(segment,segment)+.00001),0.,1.);
         float radius=.012+.032*smoothstep(0.,.7,u);
         float gap=length(start-u*segment)-radius;
         incoming*=mix(1.,deskContact(gap,.029,.61),readingFinger.w);
         deskLight*=mix(1.,smoothstep(-.003,.011,gap),readingFinger.w);
       }
       outgoingLight=incoming+vec3(1.,.835,.618)*deskLight*1.614*diffuseColor.rgb;
       #include <opaque_fragment>`);
   }
 };
 materials.add(mat);return mat;
}
