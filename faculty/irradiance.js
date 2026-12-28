import {signal} from '../src/base.js';
import {sites} from './frame.js';
import {lightScene} from '../science/lighting.js';
// One world-aligned volume per room group packs into one 3D texture. The
// extended north wing contains the staff canteen and bakery in a single field.
export const NX=112,NY=20;
const regions=[
 ['T1',''],['T2','district.x > -31.'],
 ['T3','district.y > 33. && district.x < -45.53'],
 ['T4','district.y > 33. && district.x > -20.77'],
 ['FC','district.y > 33. && district.x >= -45.53 && district.x <= -20.77'],
 ['T5','district.y > 83. && district.x < -34.'],
 ['T6','district.y > 83. && district.x >= -34.'],
 ['G1','district.y > 133. && district.x < -33.'],
 ['G2','district.y > 133. && district.x >= -33.']
];
const dimensions=regions.map(([key,test])=>{
  const b=sites[key];
  return [b.base,key==='T2'?160:112,-15.12,b.floor-.578,-15.12,.27,.27,.27,b.floor-.09,test]
});
let n=0;
export const grids=dimensions.map(([f,nz,bx,by,bz,dx,dy,dz,base,test])=>{
  let start=n;n+=nz;
  return {x:f.x,z:f.z,c:Math.cos(f.a),s:Math.sin(f.a),nz,start,bx,by,bz,dx,dy,dz,base,test}
});
export const NZ=n;
const num=k=>k.toFixed(8);
const shift=grids.slice().reverse().map(({x,z,c,s,nz,start,bx,by,bz,dx,dy,dz,test,base},id)=>
 (test?'if ('+test+')':'')+'{\n'+
  'vec2 rel=qAc.xz-vec2('+num(x)+','+num(z)+');\n'+
  'vec3 site=vec3(dot(rel,vec2('+num(c)+','+num(-s)+')),qAc.y,dot(rel,vec2('+num(s)+','+num(c)+')));\n'+
  'scUVW=(site-vec3('+[bx,by,bz].map(num)+'))/vec3('+[dx*NX,dy*NY,dz*nz].map(num)+');\n'+
  'fcRoom='+String(grids.length-1-id)+';\n'+
  'mat2 spin=mat2('+[c,s,-s,c].map(num)+');\n'+
  'fcPoint=vec3(spin*(sciP.xz-vec2('+[x,z].map(num)+')),sciP.y-'+num(base+.09)+').xzy;\n'+
  'fcN=vec3(spin*scN.xz,scN.y).xzy;\n'+
  'sliceAc=('+num(start)+'+clamp(scUVW.z,.004,.996)*'+num(nz)+')/'+num(NZ)+';\n'+
 '}').join(' else ');
export const fieldCoords=`
 vec3 qAc=sciP+scN*.203+vec3(0.,.053*(1.-abs(scN.y)),0.);
 vec2 district=mat2(.9563048,.2923717,-.2923717,.9563048)*(qAc.xz-vec2(279.43,-335.01));
 vec3 scUVW;float sliceAc;int fcRoom;vec3 fcPoint,fcN;
 ${shift}
 vec4 fcSample=texture(scGI,vec3(clamp(scUVW.xy,vec2(.00448),vec2(.99552)),sliceAc));
 vec3 ipLight=fcSample.rgb;
 ipLight.z=ipLight.z*mix(1.736,1.84,sciNight)+max(0.,.49-ipLight.y)*.458;
 // Local counter lights and the warm wall wash over the wheat sign.
 if(district.y<-.8&&district.x>-16.&&district.x< -4.){
   vec2 face=mat2(.999941,.010822,-.010822,.999941)*district;
   vec2 d=vec2(face.y+6.071,qAc.y-37.238);
   float sign=exp(-dot(d,d)*1.716-abs(face.x+10.881)*2.634);
   vec2 b=vec2(face.x+7.616,face.y+8.475);
   float interior=exp(-dot(b*vec2(.91,.748),b*vec2(.91,.748))-pow(abs(qAc.y-35.722),2.)*1.516);
   vec2 edge=vec2(face.y+6.109,qAc.y-36.66);
   float diodes=exp(-dot(edge,edge)*1.142-abs(face.x+10.658)*9.);
   ipLight.z+=sign*2.512+diodes*.819+interior*.933;
 }

`;


// Diffuse contribution of the nearest window, evaluated in the room frame.
// Shadow and sky visibility come from the same irradiance field as the lamps.
// The daylight term follows the campus sun and cloud controls, never a fixed hour.
const glazing=`
 uniform vec3 facSun;
 uniform float facCloud,facDusk;
 float daylightFac(float n){
   return (1.-n)*(1.-.772*facDusk)*(.755+.245*facSun.y)*(1.-.315*facCloud);
 }
 float apertureFac(float d,float n){
   float facing=.294+max(0.,n)*.706;
   return facing/(1.+.142*d+.081*d*d);
 }
`;
const bounce=`
 if(scLocalWeight>.001&&fcPoint.y>-.012&&fcPoint.y<3.76){
   float x=fcPoint.x,y=fcPoint.y,z=fcPoint.z;
   float aperture=0.,source=0.,cove=0.;
   float up=max(0.,fcN.y);
   float daylight=daylightFac(sciNight);
   if(fcRoom==1&&abs(x)<10.61&&z> -11.78&&z<22.88){
     if(z< -4.91&&x< -5.51){
       aperture=.694*apertureFac(10.58+x,-fcN.x);
     }else{
       float post=abs(fract((z+4.802)/6.944)-.5);
       float gap=.71+.29*smoothstep(.021,.1,post);
       aperture=1.57*apertureFac(10.55-x,fcN.x)*gap+.745*apertureFac(x+10.56,-fcN.x);
       aperture+=.82*apertureFac(z+11.68,-fcN.z)*smoothstep(1.91,5.13,x);
       // The four slim downlights meet at the head of each square column.
       float u=min(abs(x-3.173),abs(x+5.777));
       float v=min(min(abs(z-5.41),abs(z+5.091)),abs(z-13.224));
       float column=max(u,v);
       float fall=max(0.,3.27-y);
       cove=(1.-smoothstep(.353,.663,column))*smoothstep(1.026,3.264,y)*
          (1.-smoothstep(3.283,3.329,y))*(1.46/(.923+fall*fall*2.61));
       float farEnd=abs(z+11.35);
       source=.181*max(0.,fcN.z)*smoothstep(.015,1.031,y)/(1.+farEnd*farEnd);
     }
   }else if(fcRoom==4&&abs(x)<11.25&&abs(z)<11.05){
     aperture=apertureFac(11.19-abs(x),sign(x)*fcN.x)+.82*apertureFac(10.97-z,fcN.z);
   }else if(fcRoom==7||fcRoom==8){
     float wing=fcRoom==7? -1.:1.,edge=fcRoom==7?12.63:11.28;
     float rear=fcRoom==7?11.43:10.81;
     if(abs(x)<edge+.36&&z> -rear-.03&&z<rear-1.19){
       aperture=.849*apertureFac(z+rear,-fcN.z);
       if(wing*x>1.48)aperture+=1.195*apertureFac(edge-wing*x,wing*fcN.x);
       if(fcRoom==7){
         // Linear coves on either side of the suspended tea-room boxes.
         vec2 offset=vec2(abs(x+7.334)-2.58,y-3.396);
         source=exp(-dot(offset,offset)*11.5)*1.73;
       }else if(x> -2.22){
         vec2 bar=vec2(4.511-x,-10.806-z);
         if(bar.x>6.13){
           // Inclined heads over the coursed stone, plus the warm shelf backs.
           float bias=mod(bar.y+12.081,1.823)-.9115;
           float fall=max(0.,3.059-y),radius=.102+.361*fall;
           float ellipse=(bias*bias+.236*(fall-.635)*(fall-.635))/(radius*radius);
           float spots=exp(-ellipse)*1.497/(1.+.367*fall*fall);
           float shelf=.482+.604*pow(fract((y-.769)/.655),3.);
           float region=smoothstep(6.179,6.477,bar.x);
           source=region*mix(spots,shelf*smoothstep(.746,.831,y),1.-smoothstep(-13.23,-12.84,bar.y));
         }else if(bar.y< -12.545){
           vec2 spot=vec2(mod(bar.x-.617,1.194)-.597,abs(bar.y+14.37)-.787);
           float fall=max(.0,2.944-y);
           float width=.157+fall*.398;
           source=.916*exp(-dot(spot,spot)/(width*width))*max(.127,up)*
             (1.-smoothstep(2.912,2.985,y))*(1.-smoothstep(2.71,3.461,abs(bar.x-1.214)));
           if(bar.y< -18.63){
             float bias=mod(bar.x+2.564,1.628)-.814;
             float fall=max(.0,3.06-y);
             float width=.156+fall*.375;
             source=1.26*exp(-bias*bias/(width*width))/(1.+.36*fall*fall)*smoothstep(.11,.382,fall);
           }
         }
       }
     }
   }else if(fcRoom==0||fcRoom==2){
     float w=fcRoom==0?13.66:12.28;
     if(x> -w&&x<.565&&abs(z)<12.38){
       float door=fcRoom==0? -3.74:-1.727;
       float front=1.-smoothstep(1.35,3.77,abs(z-door));
       float shop=fcRoom==2?1.-smoothstep(1.54,2.39,abs(z-5.09)):1.;
       aperture=apertureFac(w+x,-fcN.x)*(.883*front+.873*shop);
     }
   }else if(abs(x)<13.24&&z>.481&&z<12.84){
     aperture=apertureFac(12.58-z,fcN.z);
   }
   // A recessed downlight does not shine up through its own ceiling.
   float lid=scLocalWeight*smoothstep(.35,.9,scInside)*smoothstep(2.831,3.257,y)*max(0.,-fcN.y);
   reflectedLight.directDiffuse*=1.-.866*lid;
   reflectedLight.directSpecular*=1.-.962*lid;
   vec3 reflected=diffuseColor.rgb*scAccess*scLocalWeight;
   float open=.42+.65*scSky+.213*up;
   vec3 sky=mix(vec3(.958,1.013,1.085),vec3(1.,.777,.524),facDusk);
   totalEmissiveRadiance+=reflected*(sky*aperture*open*daylight+
     vec3(1.,.813,.601)*source+vec3(1.,.866,.73)*cove);
 }
`;
const receivers=new Set(['stucco','wire','inside','timber','tile','parquet','fabric','velvet','fitting','cedar','counter','lacquer','sheer']);

export function illuminate(k,args,mirror=null){
 const raw=args.data?.['faculty-light.bin'];
 const end=40+NX*NY*NZ*2;
 let temp=raw?.byteLength===end+NX*NY*NZ/2?raw.subarray(end):null;
 const data=temp?raw.subarray(0,end):raw;
 lightScene(k,data,{origin:[0,0,0],c:1,s:0,grids,key:temp?'facultyTint':'facultyLight1',enclosed:['stucco','tile','parquet','timber','fitting','wire','velvet','cedar','pastry','lacquer','counter'],fieldCoords},mirror);
 // The second ray pass records the chromatic bias of nearby walls and wood.
 // Reuse the alpha channel of the irradiance volume so this costs no extra texture read.
 if(data?.byteLength)for(const [key,m] of Object.entries(k.mat)){
   if(!m.isMeshStandardMaterial)continue;
   const old=m.onBeforeCompile;
   m.onBeforeCompile=(s,r)=>{
     old.call(m,s,r);
     const gi=s.uniforms.scGI?.value;
     if(!gi)return;
     if(receivers.has(key)){
       Object.assign(s.uniforms,{facSun:signal.sun,facCloud:signal.cloud,facDusk:signal.sky});
       s.fragmentShader=glazing+s.fragmentShader.replace('*(ipLamp+ipBounce)*scAccess*scLocalWeight;',
         '*(ipLamp+ipBounce)*scAccess*scLocalWeight;'+bounce)
     }
     if(temp){
       const bytes=gi.image.data;
       for(let i=0,j=3;i<temp.length;i++,j+=8){
         bytes[j]=(temp[i]&15)*18;bytes[j+4]=(temp[i]>>4)*18
       }
       gi.needsUpdate=true;temp=null
     }
     s.fragmentShader=s.fragmentShader.replace('diffuseColor.rgb*scCCT*',
       'diffuseColor.rgb*scCCT*(vec3(1.)+vec3(.462,-.069,-.532)*(fcSample.a-.49411765))*')
   }
 }
 // Older hosts still use point lights. Keep just a weak fill there. Hosts
 // with the campus light atlas skip baked lamps altogether.
 if(data?.byteLength)for(let bulb of k.out.lights)if(bulb.baked&&bulb.live)bulb.intensity*=.118;
}
