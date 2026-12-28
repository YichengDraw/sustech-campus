import * as T from 'three';
import {signal} from '../../src/base.js';

// Baked probes supply occlusion and lamp energy. Reconstruct the directional
// component lost in the scalar field from this room's openings and fixtures.
// Work in each hall's plan coordinates, including the reflected viewing ray.
const hallVars=`
 vec4 roomFrame=hallAxes;
 mat2 roomTurn=mat2(roomFrame.z,roomFrame.w,-roomFrame.w,roomFrame.z);
 vec2 roomPos=roomTurn*(vLakePos.xz-roomFrame.xy);
 vec3 roomEye=normalize(cameraPosition-vLakePos);
 vec3 roomN=inverseTransformDirection(normal,viewMatrix);
 vec2 roomFace=roomTurn*roomN.xz;
 float roomDay=(1.-lakeNight)*(.39+.61*smoothstep(.0,.52,hallSun.y))*(1.-.26*hallCloud);
 float roomOpen=.42+.58*visibility;
`;
const joyLight=`
 float roomH=vLakePos.y-hallBase;
 float paneDist=max(.19,9.018-roomPos.y);
 float doorDist=max(.19,19.415+roomPos.x);
 float sideLight=1./(1.+.114*paneDist*paneDist);
 float endLight=1./(1.+.108*doorDist*doorDist);
 float sideFactor=.63+.48*roomFace.y+.23*roomN.y;
 float endFactor=.65-.44*roomFace.x+.21*roomN.y;
 // Daylight seen through the gap between the actual piers. The
 // occlusion spreads and softens with distance from the window wall.
 float xw=roomPos.x;
 float jamb=min(min(abs(xw+14.61),abs(xw+8.65)),min(abs(xw+2.541),abs(xw-3.56)));
 jamb=min(jamb,min(abs(xw-9.66),abs(xw-14.56)));
 float penumbra=smoothstep(.295,.706+.303*paneDist,jamb);
 float spill=1.-(.554-.09*min(5.,paneDist))*(1.-penumbra);
 float stallGlow=1./(1.+.168*(roomPos.y-2.07)*(roomPos.y-2.07));
 vec3 roomFill=(vec3(.683,.739,.829)*sideLight*sideFactor*spill+
                vec3(.621,.765,.741)*endLight*endFactor)*roomDay*roomOpen;
 roomFill+=vec3(.29,.203,.09)*stallGlow*(.42+.58*roomDay)*roomOpen;
`;
const lycheeLight=`
 float roomUpper=step(hallBase+4.18,vLakePos.y);
 float roomH=vLakePos.y-hallBase-4.197*roomUpper;
 float paneDist=max(.19,12.08-abs(roomPos.y));
 float doorDist=max(.19,27.465-roomPos.x);
 float jambSouth=min(abs(roomPos.x-6.913)-3.414,abs(roomPos.x-14.25)-2.99);
 float jamb=max(0.,mix(abs(roomPos.x-6.977)-4.446,jambSouth,step(0.,roomPos.y)));
 float sideLight=1./(1.+.133*paneDist*paneDist+.091*(1.-roomUpper)*jamb*jamb);
 float endLight=1./(1.+.136*doorDist*doorDist);
 float sideFactor=.52+.48*roomFace.y*sign(roomPos.y)+.19*roomN.y;
 float endFactor=.52+.48*roomFace.x+.17*roomN.y;
 float paneFlow=sideLight*sideFactor+endLight*endFactor;
 vec3 roomFill=vec3(.521,.663,.861)*paneFlow*roomDay*roomOpen;
`;
const reflection=`
 vec3 reflectedEye=reflect(-roomEye,normalize(mix(vec3(0.,1.,0.),roomN,.213)));
 vec2 roomRay=roomTurn*reflectedEye.xz;
 float roomSlope=max(.021,reflectedEye.y);
 float glazeMask=smoothstep(.023,.112,roomSlope)*smoothstep(.731,.95,roomN.y);
 float incidence=(1.-roomSlope)*(1.-roomSlope);
`;
// Blurred images of a finite window row and the east end glass doors on
// the glazed floor. The exterior frame and the side piers occlude the sky.
const joyGlints=`
 float windowT=paneDist/max(.021,roomRay.y);
 float paneY=roomH+windowT*roomSlope;
 float paneX=roomPos.x+roomRay.x*windowT;
 float paneMask=smoothstep(.039,.18,roomRay.y)*(1.-smoothstep(18.24,19.56,abs(paneX)));
 paneMask*=smoothstep(.37,1.19,paneY)*(1.-smoothstep(2.81,3.699,paneY));
 float pier=smoothstep(.017,.175,abs(fract((paneX+2.541)/6.1+.5)-.5));
 float endT=doorDist/max(.021,-roomRay.x);
 float doorZ=roomPos.y+roomRay.y*endT;
 float doorY=roomH+endT*roomSlope;
 float doorMask=smoothstep(.034,.19,-roomRay.x)*(1.-smoothstep(2.73,3.88,abs(doorZ-4.681)));
 doorMask*=smoothstep(-.118,.663,doorY)*(1.-smoothstep(2.595,3.44,doorY));
 vec2 lampHit=roomPos+roomRay*(2.916-roomH)/roomSlope;
 float lampX=abs(fract((lampHit.x+.0185)/4.451625+.5)-.5)*4.451625;
 float lampY=min(abs(lampHit.y-2.92956),abs(lampHit.y-6.756));
 float glint=(1.-smoothstep(.104,.682+.942*incidence,length(vec2(lampX,lampY))))*(1.-smoothstep(17.77,19.08,abs(lampHit.x)));
 float skyImage=roomDay*(paneMask*(.23+.77*pier)+doorMask*.84);
 // The slatted screen softens the window image. Only the lit gaps
 // between the side piers contribute to the floor and table reflections.
 vec3 sheen=vec3(.564,.695,.893)*skyImage*(.175+.94*incidence)+vec3(.338,.283,.204)*glint;
`;
// Lychee has long diffuse strips, two rows of window bays upstairs and only
// the glazed entrances downstairs. The centres match diningCeiling().
const lycheeGlints=`
 vec2 lampHit=roomPos+roomRay*(3.458-.188*roomUpper-roomH)/roomSlope;
 vec2 pitch=vec2(4.2324,4.7144);
 vec2 tubeDist=abs(fract((lampHit+vec2(15.191,11.781))/pitch)-.5)*pitch;
 float glint=1.-smoothstep(.021,.77+incidence*.916,length(max(tubeDist-vec2(.651,.096),0.)));
 glint*=1.-smoothstep(10.33,11.86,abs(lampHit.y));
 glint*=1.-smoothstep(19.79,21.28,abs(lampHit.x-5.971));
 float windowT=(12.08-sign(roomRay.y)*roomPos.y)/max(.011,abs(roomRay.y));
 float paneY=roomH+windowT*roomSlope;
 float paneX=roomPos.x+roomRay.x*windowT;
 float paneMask=smoothstep(.037,.191,abs(roomRay.y))*(1.-smoothstep(24.51,27.17,abs(paneX)));
 paneMask*=smoothstep(-.16+.6*roomUpper,.663+.498*roomUpper,paneY)*(1.-smoothstep(2.229,2.955,paneY));
 float upperBay=smoothstep(.019,.226,abs(fract(paneX/3.868)-.5));
 float doorMask=1.-smoothstep(2.735,4.722,abs(paneX-6.977));
 if(roomRay.y>0.)doorMask=max(doorMask,1.-smoothstep(2.151,3.378,abs(paneX-14.25)));
 float skyImage=roomDay*paneMask*mix(doorMask,upperBay,roomUpper);
 vec3 sheen=vec3(.458,.563,.728)*skyImage*(.18+.86*incidence)+vec3(.207,.203,.197)*glint;
`;
const joyFloor=`
 float floorMask=smoothstep(.22,1.02,roomPos.y)*(1.-smoothstep(8.916,9.144,roomPos.y));
 vec3 floorLight=outgoingLight*vec3(.412,.387,.349)+diffuseColor.rgb*(roomFill*.412+vec3(.052,.047,.038));
 float tableRow=min(abs(roomPos.y-4.395),abs(roomPos.y-7.439));
 float tableCol=roomPos.x< -10.?abs(roomPos.x+15.67):abs(fract((roomPos.x-.121)/2.777+.5)-.5)*2.777;
 float shaded=(1.-smoothstep(.497,1.135,tableCol))*(1.-smoothstep(.266,.993,tableRow));
 shaded*=1.-smoothstep(14.86,15.427,roomPos.x);
 floorLight*=1.-.321*shaded;
 floorLight+=glazeMask*sheen*(1.-.7*shaded)*roomOpen;
 outgoingLight=mix(outgoingLight,floorLight,floorMask);
`;
const lycheeFloor=`
 outgoingLight*=vec3(.645,.609,.612);
 outgoingLight+=diffuseColor.rgb*roomFill*.524+sheen*glazeMask*roomOpen*.377;
`;
const furniture=`
 float shadowBelow=mix(.799,1.,smoothstep(-.767,.153,roomN.y));
 float returnLight=smoothstep(1.53,2.797,roomH)*(1.-smoothstep(2.929,3.639,roomH));
 outgoingLight*=shadowBelow*mix(vec3(.53,.507,.501),vec3(.782,.792,.836),returnLight);
 outgoingLight+=diffuseColor.rgb*roomFill;
 float top=smoothstep(2.914,3.526,roomH);
 outgoingLight+=top*diffuseColor.rgb*(.046+roomDay*.169);

`;
const tableGlints=`
 outgoingLight+=sheen*glazeMask*.618;
 outgoingLight+=diffuseColor.rgb*vec3(.094,.078,.065)*smoothstep(.31,.958,roomN.y);
`;
// The grid appears deeper at grazing angles. A ray that reaches the back
// of a cell sees a dark recess. Sidewalls receive light from the strips.
const grid=`
 vec2 slot=fract(vMapUv*2.91);
 vec2 rayStep=roomTurn*roomEye.xz*(.223/max(.123,abs(roomEye.y)));
 vec2 off=slot-rayStep;
 vec2 aa=min(vec2(.431),fwidth(vMapUv*2.91));
 vec2 border=smoothstep(vec2(.019)-aa,.077+aa,abs(slot-.5)-.396);
 float trim=max(border.x,border.y);
 vec2 hit=smoothstep(vec2(.401)-aa,.486+aa,abs(off-.5));
 float flank=max(hit.x,hit.y);
 vec2 tubes=abs(fract((roomPos+vec2(15.191,11.781))/vec2(4.2324,4.7144))-.5)*vec2(4.2324,4.7144);
 tubes=max(tubes-vec2(.62,.033),0.);
 float proximity=1./(1.+5.74*dot(tubes,tubes));
 float diffuse=mix(.017,.069,flank)*(.851+.097*hit.x+.154*hit.y);
 diffuse=mix(diffuse,.194,trim);
 float blur=smoothstep(.25,.87,length(fwidth(vMapUv*2.91)));
 diffuse=mix(diffuse,.091,blur);
 vec3 gridTint=mix(vec3(1.,.879,.769),vec3(.683,.822,1.),.181+.721*proximity);
 outgoingLight=gridTint*diffuse*(.495+.184*roomDay+.068*visibility+.41*proximity);
 outgoingLight+=vec3(.034,.056,.083)*proximity+roomFill*.051;
`;
function roomMaterials(k,f,joy){
 const axes=new T.Vector4(...f.origin,Math.cos(f.a),Math.sin(f.a));
 const cache=new Map(),base=k.ground+(joy?3.151:.646);
 const zones=joy?['XIndoor','XBlock']:['LFoodLow','LFoodHigh','LCanteen'];
 for(const zone of zones)for(const mesh of k.zones[zone].children){
  // Kit merges small batches into a vertex-coloured clone, retaining the
  // original material key in each mesh name for both shapes and instances.
  const prev=mesh.material,kind=mesh.name.split('-').at(-2);
  if(kind==='canopyFilm')k.updaters.push((dt,t,camera,night)=>{prev.opacity=.818-.649*night});
  if(zone==='XBlock'&&kind==='glass'&&prev?.isMeshStandardMaterial){
   if(!cache.has(prev)){
    const mat=prev.clone(),before=prev.onBeforeCompile;
    mat.onBeforeCompile=s=>{
     before(s);
     s.uniforms.roomWindow={value:axes};
     s.fragmentShader='uniform vec4 roomWindow;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      mat2 turn=mat2(roomWindow.z,roomWindow.w,-roomWindow.w,roomWindow.z);
      vec2 panel=turn*(vLakePos.xz-roomWindow.xy),eye=turn*(cameraPosition.xz-roomWindow.xy);
      float endwall=(1.-smoothstep(.123,.413,abs(panel.x+19.415)))*smoothstep(-19.452,-18.73,eye.x);
      float sidewalk=(1.-smoothstep(.153,.38,abs(panel.y-9.018)))*(1.-smoothstep(8.673,9.179,eye.y));
      float lateral=max(sidewalk*.493,endwall);
      outgoingLight+=vec3(.399,.612,.824)*lateral*(1.-lakeNight);
      #include <opaque_fragment>`);
    };
    mat.customProgramCacheKey=()=>'lake-bake-window-X-entry';
    cache.set(prev,mat);
   }
   mesh.material=cache.get(prev);
   continue
  }
  if(zone==='XBlock'&&kind!=='porcelain'||zone==='LCanteen'&&kind!=='interior')continue;
  if(!prev?.isMeshStandardMaterial||prev.transparent||!prev.customProgramCacheKey().startsWith('lake-bake'))continue;
  if(!cache.has(prev)){
   const mat=prev.clone(),before=prev.onBeforeCompile;
   const floor=kind==='porcelain'||kind==='interior',table=kind==='desk',ceiling=kind==='screenCeil';
   const response=ceiling?'grid':floor?'floor':table?'table':'wall';
   const body=hallVars+(joy?joyLight:lycheeLight)+(floor||table?reflection+(joy?joyGlints:lycheeGlints):'')+
    (ceiling?grid:floor?joy?joyFloor:lycheeFloor:furniture+(table?tableGlints:''));
   mat.onBeforeCompile=s=>{
    before(s);
    Object.assign(s.uniforms,{hallAxes:{value:axes},hallBase:{value:base},hallCloud:signal.cloud,hallSun:signal.sun});
    s.fragmentShader='uniform vec4 hallAxes; uniform float hallBase,hallCloud; uniform vec3 hallSun;\n'+s.fragmentShader.replace('#include <opaque_fragment>',body+'\n#include <opaque_fragment>');
   };
   const key=prev.customProgramCacheKey()+'-canteen-'+(joy?'x':'l')+response;
   mat.customProgramCacheKey=()=>key;
   cache.set(prev,mat);
  }
  mesh.material=cache.get(prev);
 }
}
export function hallDaylight(k,highland,lychee){
 if(k.rawBake||!k.bakedTextures)return;
 roomMaterials(k,highland,true);
 roomMaterials(k,lychee,false);
}
