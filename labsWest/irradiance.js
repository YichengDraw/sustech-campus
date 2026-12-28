import {A,B,C,D} from './frame.js';
// Four oriented probe lattices with boundaries in the courts. All elevations are relative to 22.15 m.
export const NX=192,NY=68;
const dimensions=[
 [A,174,-4.8,-.875,-4.862,.392,.419,.441,-.065,''],
 [B,104,-4.2,-.875,-4.24,.477,.408,.452,-.065,'sciP.z > 105.36+.521*(sciP.x+392.)'],
 [C,104,-4.2,-.875,-4.24,.477,.408,.452,-.065,'sciP.z > 164.56+.238*(sciP.x+449.)'],
 [D,104,-4.2,-.875,-4.24,.477,.408,.452,-.065,'sciP.z > 236.61+.072*(sciP.x+464.)']
];
let n=0;
export const grids=dimensions.map(([f,nz,bx,by,bz,dx,dy,dz,base,test])=>{
  let start=n;n+=nz;
  return {x:f.x,z:f.z,c:Math.cos(f.a),s:Math.sin(f.a),nz,start,bx,by,bz,dx,dy,dz,base,test}
});
export const NZ=n;
const num=k=>k.toFixed(8);
const shift=grids.slice().reverse().map(({x,z,c,s,nz,start,bx,by,bz,dx,dy,dz,test})=>
 (test?'if ('+test+')':'')+'{\n'+
  'vec2 rel=qAc.xz-vec2('+num(x)+','+num(z)+');\n'+
  'site=vec3(dot(rel,vec2('+num(c)+','+num(-s)+')),qAc.y,dot(rel,vec2('+num(s)+','+num(c)+')));\n'+
  'scUVW=(site-vec3('+[bx,by,bz].map(num)+'))/vec3('+[dx*NX,dy*NY,dz*nz].map(num)+');\n'+
  'sliceAc=('+num(start)+'+clamp(scUVW.z,.004,.996)*'+num(nz)+')/'+num(NZ)+';\n'+
 '}').join(' else ');
export const fieldCoords=`
 vec3 qAc=sciP+scN*.217+vec3(0.,.053*(1.-abs(scN.y)),0.);
 vec3 scUVW,site;float sliceAc;
 ${shift}
 vec3 ipLight=texture(scGI,vec3(clamp(scUVW.xy,vec2(.003),vec2(.997)),sliceAc)).rgb;
 // The shared sky hemisphere lights the roofless streets. Under a deep arcade
 // the remaining daylight arrives through the front and the two open ends.
 bool firstAc=sliceAc<${num(grids[1].start/NZ)};
 float eastAc=firstAc?65.48:82.217;
 float southAc=firstAc?66.39:37.855;
 float eaveAc=firstAc?5.79:4.77;
 float wallAc=firstAc?61.13:(sliceAc<${num(grids[2].start/NZ)}?77.9:70.33);
 float distanceAc=min(min(site.z,southAc-site.z),eastAc-site.x);
 float soffitAc=(1.-smoothstep(eaveAc-.37,eaveAc+.17,site.y))*smoothstep(wallAc-4.11,wallAc-.39,site.x);
 float shelterAc=soffitAc*smoothstep(-.35,3.61,distanceAc+.419*max(site.y,0.));
 // At the street edge the outer face of the fascia still sees the sky.
 // The timber screen below the soffit sits at +4.57 to +4.72 m.
 float apronDayAc=firstAc?0.:1.-sciNight;
 shelterAc*=1.-apronDayAc*.905*(1.-smoothstep(-.12,1.15,distanceAc));
 float arcadeAc=shelterAc*apronDayAc;
 float skyAc=mix(1.,.118+.12*ipLight.y,shelterAc*(1.-.772*sciNight));
 skyAc*=1.-arcadeAc*.437;
 reflectedLight.indirectDiffuse*=skyAc;
 reflectedLight.indirectSpecular*=skyAc;
 reflectedLight.directDiffuse*=(.47+.53*skyAc)*(1.-arcadeAc*.187);
 reflectedLight.directSpecular*=.73+.27*skyAc;
 totalEmissiveRadiance*=.37+.63*skyAc;
 ipLight.z*=.471+.529*skyAc;
 // Dust and splash at the bottom of exposed panels. Leave the interior finish intact.
 float footAc=(1.-smoothstep(.063,.411,site.y))*smoothstep(.15,.74,1.-abs(scN.y));
 reflectedLight.indirectDiffuse*=1.-footAc*.408;
 reflectedLight.directDiffuse*=1.-footAc*.286;
`;
