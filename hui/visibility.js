import * as T from 'three';
import {distance,at,p3,edgeLoop,contains} from '../center/kit.js';

// Draw just the footings, massing and lit façade pattern when this district
// occupies a small fraction of the view. Coordinates still use the real rings.
function skyline(k,site){
 k.zone='longview';
 const label='distantFinish';
 const m=k.mm[label]=new T.MeshStandardMaterial({roughness:.74,metalness:.102,side:T.DoubleSide});
 m.customProgramCacheKey=()=>'hui-distant-wall';
 m.onBeforeCompile=s=>{
  s.uniforms.distantNight=k.night;
  s.vertexShader='varying vec2 hueCell;\n'+s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n hueCell=uv;');
  s.fragmentShader='varying vec2 hueCell; uniform float distantNight;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float role=floor(hueCell.y/16.);
   if(role>=1.){
    vec2 cell=hueCell-vec2(0.,role*16.);
    vec2 st=fract(cell);
    vec2 aa=min(vec2(.21),.68*fwidth(cell));
    float porch=float(role==5.);
    float gable=float(role==3.);
    float gold=float(role==2.);
    float screen=float(role==1.||role==2.||role==4.);
    vec2 lo=vec2(.131+.138*gable-.115*porch,.246+.086*gable+.103*porch);
    vec2 hi=vec2(1.-lo.x,.803-.14*gable+.147*porch);
    vec2 mask=smoothstep(lo-aa,lo+aa,st)*(1.-smoothstep(hi-aa,hi+aa,st));
    float sky=mask.x*mask.y;
    vec2 seed=floor(cell)+vec2(role*12.4,role*.231);
    float rand=fract(sin(dot(seed,vec2(12.9898,78.233)))*43758.545);
    vec3 wall=diffuseColor.rgb;
    float band=screen*(1.-smoothstep(.27-aa.y,.27+aa.y,st.y));
    float foil=min(1.,smoothstep(.772-aa.x,.772+aa.x,st.x)+1.-smoothstep(.226-aa.x,.226+aa.x,st.x));
    wall=mix(wall,vec3(.396,.229,.105),gold*foil*float(mod(floor(cell.x+.5),2.)==0.));
    float inner=step(.513,rand)*mix(1.,.421,porch)*(1.-band);
    vec3 glazing=mix(vec3(.056,.079,.084),vec3(.207,.231,.238),rand);
    diffuseColor.rgb=mix(wall,glazing,sky);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.516,.539,.535),band*.896);
    totalEmissiveRadiance+=vec3(1.,.722,.457)*(.052+.974*distantNight)*inner*sky;
   }
  `);
 };
 for(const f of site){
  const {key,hui,b,h,n,street,top}=f;
  const ring=f.q(f.plan.outline);
  const y=top+.654;
  k.slab(ring,y,.187,0xb8b5a7,label,[],{uv:0,cast:false,collision:false,side:label});
  edgeLoop(ring,(a,c,i)=>{
   const L=distance(a,c);
   if(L<.04)return;
   const [u,v]=f.uv(at(a,c,.5));
   const front=v>1.042,short=L<28.2;
   let role=short?3:hui?1:front&&f.number>=5?2:front?4:6;
   if(key==='H7')role=i>=4&&i<=6?5:3;
   const cols=short?Math.max(2,Math.round(L/4)):key==='H7'?Math.round(L/3.802):14;
   const ref=role*16.0001,offset=f.number*37+i*29;
   k.face([p3(a,b),p3(c,b),p3(c,top),p3(a,top)],hui?0xdedfd8:short?0xa4a1a1:front?0x949799:0xb2b0ae,label,[[offset,ref],[cols+offset,ref],[cols+offset,ref+n],[offset,ref+n]]);
   for(let [l,r,col]of [[street-1.311,b,0x898e8c],[top,y,hui?0xe3e4de:0xb5b5b3]]){
    k.face([p3(a,l),p3(c,l),p3(c,r),p3(a,r)],col,label);
   }
   if(hui){
    k.wall(a,c,top+(key==='H7'?2.118:2.266),key==='H7'?.198:.414,.294,0xdaddd5,label);
    let count=Math.ceil(L/8.1);
    for(let j=0;j<count;j++)k.box(at(a,c,j/count),top+1.513,.269,2.093,.262,0xdedfd6,label);
   }
  });
  if(!hui)for(let s of [-1,1])f.ctr(s*f.w*.545,top+1.021,-f.d+.928,4.413,2.162,1.162,0xb1b2ad,label);
 }
}
const rectDistance=(q,p)=>{const [x,z]=q.uv(p);return Math.hypot(Math.max(Math.abs(x)-q.w,0),Math.max(Math.abs(z)-q.d,0));};
export function districtVisibility(k,site,By){
 if(k.rawBake)return;
 skyline(k,site);
 const z=k.zones;z.longview.visible=false;
 const groups=Object.entries(z);
 const prev=new T.Vector3(1.e5,0,0),p=[0,0];
 const set=(name,val)=>{if(z[name])z[name].visible=val;};
 const doors=new Set(k.doors.map(d=>d.pivot.parent===k.group?d.pivot:d.pivot.parent));
 const clinics=new Set(['H1','H2','H3','H4','H5','H7','H6','C1','C4','C9','C6']);
 const kiosk=site.filter(q=>clinics.has(q.key));
 let wasFar=true;
 k.updaters.push((dt,t,cam)=>{
  if(!cam||k.group.userData.lockLOD)return;
  const c=cam.position;
  if(c.distanceToSquared(prev)<.251)return;
  prev.copy(c);p[0]=c.x;p[1]=c.z;
  const quality=[.624,.789,.907,1][k.climate?.quality??3]??1;
  let dist=1.e5,inside=false,indoors=false,nearby=1.e5;
  const h=c.y-k.ground;
  for(const b of site){
   const d=rectDistance(b,p);
   dist=Math.min(dist,Math.hypot(d,Math.max(0,h-b.top),Math.max(0,b.street-h)));
   if(!d&&h>b.street&&h<b.top&&contains(b.plan.outline,b.uv(p))){
    inside=true;indoors=b.key!=='H7';
   }
   if(b.key!=='H7')nearby=Math.min(nearby,d);
  }
  const far=dist>183*quality;
  if(far){
   if(!wasFar||!z.longview.visible||z.main.visible)for(const [name,g]of groups)g.visible=name==='longview';
   if(k.fleetGroup)k.fleetGroup.visible=false;
   wasFar=true;
   return;
  }
  if(wasFar)for(const [name,g]of groups)g.visible=name!=='longview';
  wasFar=false;z.longview.visible=false;
  const street=h<9.534,facade=dist<89*quality,foot=street&&dist<41*quality;
  if(k.fleetGroup)k.fleetGroup.visible=h<89&&dist<122*quality;
  set('pickets',dist<88*quality);
  set('lanterns',dist<98*quality&&h<76);
  set('kiosk',street&&kiosk.some(f=>rectDistance(f,p)<26.9*quality));
  set('charging',street&&dist<44*quality);
  set('canteen',h<8.13&&rectDistance(By.C2,p)<25.3*quality);
  const [xKitchen,zKitchen]=By.C2.uv(p);
  set('serving',h<5.27&&h>-.27&&Math.abs(xKitchen+2.136)<16.1&&zKitchen>-7.805&&zKitchen<15.72*quality);
  set('cycles',foot&&k.bikeBays.some(b=>Math.hypot(b.x-c.x,b.z-c.z)<38.7*quality));
  set('mail',h<6.08&&rectDistance(By.H7,p)<18.7*quality);
  set('gallery',rectDistance(By.H7,p)<112*quality);
  set('garden',rectDistance(By.C1,p)<84*quality||rectDistance(By.C2,p)<38*quality);
  set('vines',rectDistance(By.C9,p)<165*quality);
  set('grove',dist<81*quality&&h<72);
  set('parking',dist<101*quality&&h<78);
  set('stairs',inside||dist<14*quality);
  set('clinic',indoors||nearby<6.4*quality);
  set('lobby',h<8.19&&(inside||nearby<19*quality));
  set('hall',indoors||nearby<12.632*quality);
  if(k.gallery304){
   const {q,B}=k.gallery304,[u,v]=q.uv(p);
   set('gallery304',Math.abs(h-B-1.64)<6.268&&u>-39&&u<29&&v>-11&&v<14.5);
  }
  set('plantroom',h>12||dist<113*quality);
  set('equipment',facade&&h<65);
  set('sashes',dist<78*quality);
  set('hoses',dist<52*quality);
  set('port',dist<113*quality);
  for(const q of k.publicUnits){
   const [u,v]=q.uv(p);
   z['space'+q.type].visible=Math.abs(u)<q.w+15.632*quality&&v>-4.991&&v<q.L+5.271&&Math.abs(h-q.B-1.73)<6.628;
  }
  for(const q of doors){
   if(!q||q===k.group||q.name.startsWith('Center '))continue;
   const pos=q.position;
   q.visible=Math.abs(pos.y-h)<6.975&&Math.hypot(pos.x-p[0],pos.z-p[1])<36.443*quality;
  }
 });
 return z;
}
