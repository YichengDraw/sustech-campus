import {arcadeGlass} from '../library/arcade-glass.js';
import {createPaneWater} from '../library/beads.js';
import {paperSite as studyPaper} from '../src/writer.js';
import {D as campusData,rng as classRng} from '../src/base.js';
import {signal as roomWeather} from '../src/base.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {addReadingDesk} from '../library/reading-desk.js';
import {connectBorrowingPads} from '../library/account.js';
import {seatGeometry} from '../library/posture.js';
import {tailor} from '../library/sleeve.js';
import {brushedMetal,glassPulls} from '../library/pull.js';
import {editions,jacket,bookbind,shelfWorkshop} from '../library/binding.js';
import {addPrinter} from '../library/printer.js';
import {fluxTexture,transportGLSL} from '../library/transport/runtime.js';
/**
 * 涵泳图书馆 | Hanyong Library · SUSTech
 * The reading stair, west arcade and student residence walkways.
 * Two public floor plans, student induction workshop, campus panoramas and
 * school publications at lib.sustech.edu.cn/980/list.htm and /gsfm/list.htm.
 * See SOURCES.md for provenance. Generated materials and the digitized Song handscroll.
 * Y is up, X east, Z south. Elevations measure metres above the lobby floor.
 */
export function buildHanyong({ THREE: T, footprint, height, ground = 39.8, assets, data, features=[], H, climate } = {}) {
  if (!T) throw new Error('buildHanyong requires THREE');
  const ring=footprint?.length?footprint:[[-319.78,-509.372],[-311.988,-467.609],[-298.737,-470.056],[-306.529,-511.82]];
  const baseX=ring.reduce((sum,p)=>sum+p[0],0)/ring.length;
  const baseZ=ring.reduce((sum,p)=>sum+p[1],0)/ring.length;
  const next=ring.findIndex((p,i)=>Math.abs(ring[(i+1)%ring.length][1]-p[1])>30);
  const aa=ring[Math.max(next,0)],bb=ring[(next+1)%ring.length];
  const yaw0=Math.atan((bb[0]-aa[0])/(bb[1]-aa[1]));
  const cc=Math.cos(yaw0),ss=Math.sin(yaw0);
  const lightData=data?.['hanyong-light.bin'];
  const group = new T.Group();
  const postures=seatGeometry(ground);
  group.name = '涵泳图书馆 · Hanyong Library';
  group.position.set(baseX, ground, baseZ);group.rotation.y=yaw0;
  group.userData.kind = 'hanyong-library';
  const PI = Math.PI, TAU = 2 * PI;
  const F1=.056,F2=5.096,ROOF=10.728,GRADE=-.055,LOW=4.478,HIGH=10.018;
  const CARPET = '#a4a3a0', PAVING = '#686867', PAINT = '#f5f3ee', STEEL = '#bfc2c0';
  const TERRACOTTA = '#e5976a', OAK = '#debb8e', BRONZE = '#938676', CHARCOAL = '#46494b';
  let seed = 109661; // deterministic layout, independent from campus weather
  const random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) >>> 0) / 4294967296;
  const rand = (a = 0, b = 1) => a + (b - a) * random();
  const pick = a => a[(a.length * random()) | 0];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const delta = (a, b) => [b[0] - a[0], b[1] - a[1]];
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mix2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const unit = (a, b) => { const w = len(a,b) || 1; return [(b[0]-a[0])/w, (b[1]-a[1])/w]; };
  const offset = (p, n, w) => [p[0] + n[0] * w, p[1] + n[1] * w];
  const left = (u) => [-u[1], u[0]];
  const to3 = (p, y) => [p[0], y, p[1]];
  const rot = (a, b) => -Math.atan2(b[1] - a[1], b[0] - a[0]);
  const local = (x, z, yaw, u, v) => [x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)];
  const world = a => [baseX+cc*a[0]+ss*a[2], ground+a[1], baseZ-ss*a[0]+cc*a[2]];
  const rect = (x0, z0, x1, z1) => [[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const worldCoord = (x,z) => [cc*(x-baseX)-ss*(z-baseZ),ss*(x-baseX)+cc*(z-baseZ)];
  const colorCache = new Map();
  function color(c) {
    if (c?.isColor) return c;
    if (!colorCache.has(c)) colorCache.set(c, new T.Color(c));
    return colorCache.get(c);
  }
  function tint(c, k) { return color(c).clone().multiplyScalar(k); }
  const spawns = [], doors = [], colliders = [], refs = [], materials = new Set(), textures = new Set();
  const interact = [], seating = [];
  const nights = [];
  const spawn = (name, pos, target) => spawns.push({name, pos:world(pos), target:world(target)});
  const zones = Object.create(null);
  let zone = 'shell';
  function getZone(key) {
    if (zones[key]) return zones[key];
    const node = new T.Group();
    node.name = 'Hanyong ' + key;
    group.add(node);
    return zones[key] = node;
  }
  function inZone(key, fn) { const current=zone; zone=key; const value=fn(); zone=current;return value; }

  // Parallax-corrected day and evening captures of the installed campus.
  const probeRooms=[
    [[-5.13,2.07,-7.089],[-27.3,-.04,-21.3],[-2.942,4.517,20.952],"p.x < -2.938"],
    [[12.611,2.038,-18.448],[5.87,.056,-23.421],[18.939,4.449,-16.028],"p.z < -16.055"],
    [[6.774,2.051,-11.709],[3.638,.056,-15.925],[11.876,4.452,-10.138],"p.z < -10.129"],
    [[-1.192,2.12,.779],[-2.923,.056,-10.135],[.591,4.453,9.417],"p.x < .64 && p.z < 9.41"],
    [[4.066,2.208,-7.609],[-2.925,.056,-10.104],[18.912,4.445,-5.068],"p.z < -5.171"],
    [[11.091,2.12,10.599],[-2.921,.056,9.404],[18.917,4.467,14.333],"p.z > 9.39"],
    [[13.133,2.21,-2.797],[7.938,.056,-5.168],[18.895,4.459,.742],"p.x > 7.415"],
    [[3.262,3.441,-.661],[.664,.057,-5.441],[7.447,10.019,5.99],"true"],
    [[-8.038,6.501,-1.907],[-45.3,-.07,-21.288],[-6.281,11.008,21.041],"p.x < -6.288"],
    [[-3.443,6.922,-8.189],[-6.308,5.095,-11.69],[-2.457,10.016,-5.399],"p.x < -2.431 && p.z < -5.479"],
    [[2.572,6.886,-9.479],[-2.426,5.096,-11.731],[7.776,10.021,-6.038],"p.z < -6.044"],
    [[-1.199,6.794,2.075],[-6.303,5.096,-5.462],[.638,10.021,14.29],"p.x < .667"],
    [[14.688,6.871,10.462],[12.321,5.091,6.964],[19.101,11.062,14.488],"p.x > 12.337 && p.z > 6.96"],
    [[10.42,6.943,-2.044],[7.442,5.096,-6.01],[18.969,10.00,4.678],"p.x > 7.442 && p.z < 6.968"],
    [[10.91,6.982,10.467],[7.441,5.085,6.961],[12.368,10.07,14.296],"p.x > 7.442"],
    [[4.142,6.996,5.067],[.674,.058,-5.46],[7.443,10.016,14.291],"true"]
  ];
  group.userData.probeRooms=probeRooms;
  function probeSelection(first,last){
    const vec=d=>'vec3('+d.map(s=>s.toFixed(3)).join(',')+')';
    return probeRooms.slice(first,last).map(([p,a,b,cond],i)=>
      (i>0?'else ':'')+(cond==='true'?'':'if ('+cond+')')+' { spot='+vec(p)+'; roomA='+vec(a)+'; roomB='+vec(b)+'; tile='+(first+i)+'.; }'
    ).join('\n');
  }
  let mirrorAtlas=null;
  const mirrorSource=assets?.['hanyong-reflections.webp'];
  if (mirrorSource && typeof document!=='undefined') {
    mirrorAtlas=new T.TextureLoader().load(mirrorSource);
    mirrorAtlas.colorSpace=T.SRGBColorSpace;
    mirrorAtlas.minFilter=T.LinearMipmapLinearFilter;
    mirrorAtlas.magFilter=T.LinearFilter;
    textures.add(mirrorAtlas);
  }
  function reflectionCode(glass) {
    const viewCondition=glass?'true':'hanyongN.y>.78';
    const plane=glass?'p+=hanyongFrame*inverseTransformDirection(normalize(vViewPosition),viewMatrix)*.115;':'';
    const mip=glass?'1.12':'1.80+.69*incidence';
    const strength=glass?'(.456+.45*fresnel)':'(.081+.229*fresnel)';
    return `
    if (${viewCondition}) {
      vec3 p=vHanyongProbe+hanyongLocalBound;
      ${plane}
      vec3 spot,roomA,roomB;
      float tile;
      if (p.y<5.044) {
        ${probeSelection(0,8)}
      } else {
        ${probeSelection(8,16)}
      }
      vec3 view=normalize(vViewPosition);
      float incidence=abs(dot(view,normal));
      float fresnel=pow(1.-incidence,4.);
      vec3 ray=hanyongFrame*inverseTransformDirection(reflect(-view,normal),viewMatrix);
      vec3 origin=clamp(p,roomA+.035,roomB-.035);
      vec3 t=(mix(roomA,roomB,step(vec3(0.),ray))-origin)/(abs(ray)+.00001)*sign(ray);
      vec3 look=normalize(origin+ray*min(t.x,min(t.y,t.z))-spot);
      vec2 coord=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
      coord=clamp(coord,vec2(.009,.019),vec2(.991,.981));
      vec2 uvA=(vec2(mod(tile,4.),floor(tile*.25))+coord)*vec2(.25,.125);
      float level=${mip};
      vec3 indoor=mix(textureLod(hanyongMirror,uvA,level).rgb,textureLod(hanyongMirror,uvA+vec2(0.,.5),level).rgb,hanyongNight)*2.0;
      float roomWeight=1.-smoothstep(34.,63.,length(vViewPosition));
      roomWeight*=(1.-smoothstep(10.07,10.40,p.y))*(1.-smoothstep(14.28,14.79,p.z));
      roomWeight*=smoothstep(-7.04,-6.37,p.x)*(1.-smoothstep(18.89,19.20,p.x));
      roomWeight*=smoothstep(-23.61,-23.22,p.z);
      reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,indoor*${strength}*mix(.55,1.,lOcc),roomWeight);
    }
    `;
  }

  const windowRain=createPaneWater({T,group,mirrorAtlas,probeRooms,label:'涵泳'});

  // Compact 6/5/5 samples, baked from this geometry offline. The three fields
  // encode short-range visibility, diffuse sky access and the contribution of
  // the recessed ceiling lights. Hardware interpolation is done in room space.
  function decodeProbeMap(raw) {
    if (!raw?.buffer || raw.byteLength<40) return null;
    const v=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
    const magic=v.getUint32(0,true),transfer=magic===0x32504c4c;
    if(!transfer&&magic!==0x31504c4c)return null;
    const w=v.getUint32(4,true),h=v.getUint32(8,true),d=v.getUint32(12,true);
    const n=w*h*d;
    if(raw.byteLength!==40+(transfer?3:2)*n)return null;
    const rgba=new Uint8Array(n*4);
    for (let i=0,p=0;i<n;i++,p+=4) {
      const q=v.getUint16(40+i*2,true);
      rgba[p]=(q&63)*255/63+.5;
      rgba[p+1]=((q>>6)&31)*255/31+.5;
      rgba[p+2]=(q>>11)*255/31+.5;
      rgba[p+3]=255;
    }
    const map=new T.Data3DTexture(rgba,w,h,d);
    map.type=T.UnsignedByteType;map.format=T.RGBAFormat;
    map.minFilter=map.magFilter=T.LinearFilter;
    map.wrapR=map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
    map.unpackAlignment=1;map.needsUpdate=true;
    textures.add(map);
    const p=i=>v.getFloat32(i,true);
    return {
      ...(transfer?{roomFlux:{value:fluxTexture(T,raw,w,h,d,textures)}}:{}),hanyongProbe:{value:map},
      hanyongMin:{value:V(p(16),p(20),p(24))},
      hanyongBase:{value:group.position},
      hanyongFrame:{value:new T.Matrix3().set(cc,0,-ss, 0,1,0, ss,0,cc)},
      hanyongInv:{value:V(1/(p(28)*w),1/(p(32)*h),1/(p(36)*d))},
    };
  }
  const probeFields=decodeProbeMap(lightData??data?.['hanyong-light.bin']);
  const projectorPower={value:0};
  const curtainLight={value:new T.Vector2(4.26,4.26)};
  const projectionVertex=`
    #include <project_vertex>
    vec4 lp=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      lp=instanceMatrix*lp;
    #endif
    vHanyongProbe=hanyongFrame*((modelMatrix*lp).xyz-hanyongBase)-hanyongMin;
  `;
  const directional=!!probeFields?.roomFlux;
  const projectionFragment=`
    #include <aomap_fragment>
    vec3 hanyongN=hanyongFrame*inverseTransformDirection(normal,viewMatrix);
    vec3 uvw=(vHanyongProbe+hanyongN*.241+vec3(0.,.142*(1.-abs(hanyongN.y)),0.))*hanyongInv;
    vec3 energy=texture(hanyongProbe,clamp(uvw,vec3(.001),vec3(.999))).rgb;
    // A roll-up shade clips the apparent sky aperture. Evaluate its
    // horizontal and vertical penumbra from the fragment to both bays.
    vec3 courtyardPoint=vHanyongProbe+hyOrigin;
    if(courtyardPoint.x>10.&&courtyardPoint.x<18.66&&courtyardPoint.y<4.43&&
       courtyardPoint.z>-5.15&&courtyardPoint.z<.75){
      float slope=18.675-courtyardPoint.x;
      float pen=.054+.432*slope;
      vec2 band=abs(courtyardPoint.z+vec2(2.12333,3.29667));
      vec2 vis=(1.-smoothstep(vec2(.519),vec2(.55+pen),band))
        *smoothstep(hyScreen-pen,hyScreen+pen,vec2(courtyardPoint.y+slope*.39))
        *clamp((4.325-hyScreen)/1.263,0.,1.);
      energy.g*=1.-.467*max(vis.x,vis.y)/(1.+.36*slope);
    }
    // Beyond the ends of the bridge, recover the outdoor sky.
    float ex=max(max(abs(uvw.x-.5),abs(uvw.z-.5)),abs(uvw.y-.5));
    energy=mix(energy,vec3(.94,.9,0.),smoothstep(.482,.527,ex));
${directional?transportGLSL('hanyong',true):`
    float lOcc=.236+.764*smoothstep(.071,.961,energy.r);
    float lSky=smoothstep(.122,.81,energy.g);
    float lIndoor=1.-smoothstep(.37,.80,energy.g);
    float lDay=.293+.783*lSky;
    float lLamp=energy.b*(.553+.203*hanyongN.y)*(.91+.19*hanyongNight);
    float lBounce=(.091+hanyongFill*.291+max(0.,-hanyongN.y)*.074)*lIndoor;
    vec3 lTint=mix(vec3(1.094,.958,.805),vec3(1.087,.836,.635),hanyongNight);
    reflectedLight.indirectDiffuse*=lOcc*lDay;
    reflectedLight.indirectSpecular*=mix(.21,1.,lOcc)*(.55+.45*lSky);
    reflectedLight.directDiffuse*=mix(.42,1.,lOcc);
    reflectedLight.directSpecular*=mix(.7,1.,lOcc);
    totalEmissiveRadiance+=diffuseColor.rgb*lTint*(lLamp+lBounce)*lOcc*hanyongResponse;
` }
    // East classroom and the open stair. Approximate the contribution of
    // the high clerestory landing on shelves inside the interior exposure.
    // The two window apertures respond to the actual roll-down shade.
    if(courtyardPoint.z> -9.1&&courtyardPoint.z<14.62&&courtyardPoint.x>-.23&&courtyardPoint.x<19.03){
     vec3 hyP=courtyardPoint;
     float hyStairCourt=smoothstep(-.195,.797,hyP.x)*(1.-smoothstep(7.221,7.889,hyP.x))*
       smoothstep(-8.922,-5.977,hyP.z)*(1.-smoothstep(5.818,11.51,hyP.z));
     float hyLanding=smoothstep(-1.236,5.48,hyP.z)*smoothstep(2.61,6.57,hyP.y);
     float hyOpen=smoothstep(.186,.731,energy.r);
     vec3 hyUp=normalize(vec3(3.91,8.114,7.896)-hyP);
     vec3 hyBaffle=vec3(.932,.915,.89)*
       (.114+.394*hyLanding+.357*max(dot(hyUp,hanyongN),.0));
     float hyTop=max(hyLanding,smoothstep(4.387,8.165,hyP.y));
     hyBaffle+=vec3(.31,.36,.42)*hyTop;
     float hyTable=smoothstep(7.921,9.14,hyP.x)*(1.-smoothstep(.088,.786,hyP.z))*
       smoothstep(-5.217,-4.162,hyP.z)*(1.-smoothstep(4.48,4.59,hyP.y));
     float hyGap=max(18.911-hyP.x,0.);
     float hyShades=clamp((hyScreen.x+hyScreen.y)/8.54,0.,1.);
     float hyGate=(.733+.651*hyShades)/(1.+.141*hyGap+.041*hyGap*hyGap);
     vec3 hyLight=normalize(vec3(19.924,3.419,-2.454)-hyP);
     float hyDot=clamp(.284+.814*dot(hyLight,hanyongN),.0,1.);
     vec3 hyDesk=vec3(.918,.978,1.112)*hyGate*(.158+hyDot);

     // Clerestory bounce reaching the two long uprights. The lower side
     // receives warm return from the timber steps and case lighting.
     float hyDx=min(abs(hyP.x-.652),abs(hyP.x-7.431));
     float hyWest=.267+.733*exp(-.784*hyDx*hyDx);
     float hyRise=smoothstep(-5.521,-3.549,hyP.z)*(1.-smoothstep(5.197,7.26,hyP.z));
     float hyBand=hyWest*hyRise*smoothstep(-.105,.436,hyP.y)*(1.-smoothstep(4.316,5.783,hyP.y));
     float hyShine=max(.0,1.-abs(hyP.y-3.413)*.386);
     vec3 hyLambert=vec3(.614,.77,.966)*hyTop*(.296+.211*hyOpen)
        +vec3(1.146,.837,.559)*hyBand*(.287+.343*hyShine+.142*max(.0,hanyongN.y));
     vec3 hyFacing=vec3(1.04,.846,.683)*hyWest*(.112+.269*hyRise);
     vec3 hyReach=hyLambert*hyStairCourt+hyFacing*hyRise*
       smoothstep(.013,.347,hyP.x)*(1.-smoothstep(7.588,7.914,hyP.x))*(1.-smoothstep(4.551,6.883,hyP.y));
     reflectedLight.indirectDiffuse+=diffuseColor.rgb*hanyongResponse*hyReach*(1.-hanyongNight)*0.936;

     // Daylight descending from glazing on the east. A weaker diffuse
     // shoulder continues onto the full-height bookcases and their returns.
     float hyBoard=smoothstep(8.317,9.355,hyP.x)*(1.-smoothstep(.177,.717,hyP.z))*
       smoothstep(-5.776,-5.439,hyP.z)*(1.-smoothstep(4.389,4.564,hyP.y));
     float hyWall=smoothstep(.046,1.483,hyP.y)*(.52+.48*smoothstep(.24,.839,abs(hanyongN.x)+.47*abs(hanyongN.z)));
     float hyEdge=smoothstep(10.112,18.031,hyP.x);
     vec3 hyIndirect=vec3(1.127,.969,.827)*(.101+.824*hyWall+.136*hyEdge);
     hyIndirect+=vec3(.75,.829,.954)*hyEdge*(.169+.36*hyDot);
     reflectedLight.indirectDiffuse+=diffuseColor.rgb*hanyongResponse*hyBoard*hyIndirect*(1.-hanyongNight)*0.951;
     vec3 hyCombined=hyStairCourt*hyBaffle+hyTable*hyDesk;
     reflectedLight.indirectDiffuse+=diffuseColor.rgb*hyCombined*hanyongResponse*
       (1.-hanyongNight)*(.176+.824*hyOpen);
     if(hyTable>.02&&hanyongN.y>.643){
       vec3 hyV=hanyongFrame*inverseTransformDirection(normalize(vViewPosition),viewMatrix);
       float hyReflect=max(.0,dot(normalize(hyV+hyLight),hanyongN));
       float hyPane=pow(hyReflect,17.3)*(.837+.163*hyOpen);
       reflectedLight.indirectSpecular+=hyPane*hyTable*hyGate*vec3(.257,.291,.334)*
          (1.-hanyongNight)*(1.-roughnessFactor);
     }
     // Warm vertical faces below the seats receive less direct skylight
     // than the horizontal boards. The high windows wash the last steps,
     // the curved paper frieze and the white soffit above the landing.
     float hyDay=(1.-hanyongNight)*(.892+.108*hyOpen);
     if(hyP.x<8.34&&hyP.z<14.45){
       float stairSpan=smoothstep(-.21,.616,hyP.x)*(1.-smoothstep(7.818,8.306,hyP.x))*
         smoothstep(-6.933,-5.664,hyP.z)*(1.-smoothstep(12.328,14.388,hyP.z));
       float tierMass=stairSpan*(1.-smoothstep(.216,.617,hyP.y-.501*hyP.z-2.428))*
         smoothstep(-4.494,-4.123,hyP.z)*(1.-smoothstep(5.364,5.983,hyP.z));
       float riser=tierMass*(1.-smoothstep(.046,.332,abs(hanyongN.y)))*max(.0,-hanyongN.z);
       float run=tierMass*max(.0,hanyongN.y);
       vec3 wood=mix(vec3(1.),vec3(1.012,.912,.849),riser*.84+run*.379);
       totalEmissiveRadiance*=wood;
       reflectedLight.indirectDiffuse*=wood;
       float high=stairSpan*smoothstep(4.053,7.49,hyP.y)*hyDay;
       // Keep pendant silhouettes distinct against the plaster ceiling.
       float soffitSky=stairSpan*smoothstep(9.581,9.965,hyP.y)*max(.0,-hanyongN.y)*hyDay;
       float skyGain=1.-soffitSky*.51;
       reflectedLight.indirectDiffuse*=skyGain;
       totalEmissiveRadiance*=skyGain;
       float north=high*smoothstep(-2.71,12.29,hyP.z);
       vec3 blue=vec3(.739,.942,1.116)*north*(.609+.574*max(.0,-hanyongN.y));
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*hanyongResponse*(blue+high*vec3(.178,.218,.266))*skyGain;
       float front=smoothstep(6.671,7.22,hyP.x)*(1.-smoothstep(7.42,7.59,hyP.x))*
         smoothstep(-6.319,-5.92,hyP.z)*(1.-smoothstep(-4.134,-3.672,hyP.z))*
         (1.-smoothstep(3.36,3.88,hyP.y));
       float beam=exp(-.72*(hyP.z+5.148)*(hyP.z+5.148))*(.351+.649*smoothstep(.025,2.689,hyP.y));
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*front*beam*vec3(.829,.474,.186)*(.246+.754*hyDay);
       float soffitWood=smoothstep(-6.981,-6.64,hyP.z)*(1.-smoothstep(-4.47,-3.811,hyP.z))*
        smoothstep(3.63,3.717,hyP.y)*(1.-smoothstep(3.86,3.947,hyP.y))*stairSpan;
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.261,.17,.087)*soffitWood*(.66+.34*hyDay);
       float frieze=stairSpan*smoothstep(3.768,3.892,hyP.y)*(1.-smoothstep(5.552,5.737,hyP.y))*
         smoothstep(.652,.939,abs(hanyongN.x));
       reflectedLight.indirectDiffuse+=vec3(.163,.108,.105)*frieze*hyDay;
       float rail=smoothstep(.238,.652,hyP.x)*(1.-smoothstep(.733,1.023,hyP.x))*
         smoothstep(-4.603,-4.01,hyP.z)*(1.-smoothstep(-1.03,-.17,hyP.z));
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*rail*vec3(.238,.159,.106)*hyDay;
     }
     // Keep the amber end of the table legible against the brushed maple.
     // A reflected window is projected onto the floor in room coordinates.
     // As each shade rolls down its own reflection falls away with it.
     if(hyP.x>7.487&&hyP.z> -9.05&&hyP.z<1.056&&hyP.y<4.579){
       float study=smoothstep(7.487,8.923,hyP.x)*smoothstep(-9.052,-7.771,hyP.z)*(1.-smoothstep(.54,1.056,hyP.z));
       float planks=study*(1.-smoothstep(.062,.105,hyP.y))*smoothstep(.736,.887,hanyongN.y);
       float side=smoothstep(10.235,18.174,hyP.x);
       vec3 stain=mix(vec3(.641,.391,.224),vec3(.891,.793,.747),side);
       stain=mix(vec3(.88,.72,.552),stain,hyDay);
       vec3 finish=mix(vec3(1.),stain,planks);
       totalEmissiveRadiance*=finish;
       reflectedLight.indirectDiffuse*=finish;
       reflectedLight.directDiffuse*=finish;
       reflectedLight.indirectSpecular*=mix(vec3(1.),vec3(.76,.64,.51),planks*(1.-side));
       if(planks>.02){
         vec3 eyeRay=hanyongFrame*inverseTransformDirection(normalize(vViewPosition),viewMatrix);
         vec3 refl=reflect(-eyeRay,hanyongN);
         float t=(18.915-hyP.x)/max(refl.x,.04);
         vec2 gate=hyP.yz+t*refl.yz;
         float blur=clamp(.092+.066*t,.12,1.18);
         float frame=smoothstep(.08-blur,.08+blur,gate.x)*(1.-smoothstep(4.29-blur,4.29+blur,gate.x))*
           smoothstep(-6.23-blur,-6.23+blur,gate.y)*(1.-smoothstep(.81-blur,.81+blur,gate.y));
         vec2 sideDist=abs(gate.y+vec2(2.12333,3.29667));
         vec2 closed=(1.-smoothstep(vec2(.569-blur),vec2(.569+blur),sideDist))*
            smoothstep(hyScreen-blur,hyScreen+blur,vec2(gate.x));
         float transmission=(1.-.493*max(closed.x,closed.y))*smoothstep(.09,.41,refl.x);
         float grazing=.442+.815*pow(1.-max(.0,dot(eyeRay,hanyongN)),3.);
         reflectedLight.indirectSpecular+=vec3(.253,.293,.331)*grazing*frame*transmission*planks*hyDay*side;
       }
       // The low white shells pick up the warm shadow of the table.
       float shell=study*smoothstep(11.114,11.584,hyP.x)*(1.-smoothstep(14.578,14.984,hyP.x))*
         smoothstep(.416,.5,hyP.y)*(1.-smoothstep(.689,.807,hyP.y))*
         smoothstep(-3.37,-3.017,hyP.z)*(1.-smoothstep(-.913,-.626,hyP.z));
       float down=1.-smoothstep(.031,.87,hanyongN.y);
       vec3 drift=mix(vec3(1.),vec3(.727,.591,.473),shell*down*hyDay);
       totalEmissiveRadiance*=drift;
       reflectedLight.indirectDiffuse*=drift;
       float studWall=study*smoothstep(-7.913,-5.908,hyP.z)*(1.-smoothstep(-4.971,-4.544,hyP.z));
       float upright=smoothstep(.351,.856,abs(hanyongN.x)+abs(hanyongN.z));
       float stripe=exp(-1.071*(hyP.y-2.226)*(hyP.y-2.226));
       vec3 bounce=vec3(.352,.264,.193)*upright*(.293+.707*stripe);
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*studWall*bounce*(.34+.66*hyDay);
       float passage=study*smoothstep(-8.73,-6.859,hyP.z)*(1.-smoothstep(-5.347,-4.823,hyP.z));
       float soffit=passage*smoothstep(3.241,4.244,hyP.y);
       float edgeWall=passage*smoothstep(.075,.907,hyP.y)*(1.-smoothstep(2.626,4.227,hyP.y));
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.776,.592,.358)*(.26+.74*hyDay)*(soffit+.59*edgeWall);
       float shadeCeil=study*smoothstep(2.217,4.246,hyP.y)*side;
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.193,.239,.263)*hyDay*shadeCeil;
     }
    }
    // The near face of the south court carries the upper canopy, fascia
    // and staircase. Hold the sky trough under all three and keep a thin
    // strip of brighter reflected pavement at the front of each pier.
    if(courtyardPoint.z>14.034&&courtyardPoint.z<21.331&&courtyardPoint.x> -6.857&&courtyardPoint.x<19.24){
      vec3 p=courtyardPoint;
      float arcade=(1.-smoothstep(4.337,5.178,p.y))*(1.-smoothstep(19.559,21.255,p.z));
      float narrow=smoothstep(.72,.92,-hanyongN.y);
      float overhang=(1.-smoothstep(6.772,10.108,p.y))*smoothstep(19.061,20.251,p.z);
      float rightCorner=smoothstep(5.136,7.806,p.x)*(1.-smoothstep(18.32,20.641,p.z));
      float occl=clamp(arcade*.443+narrow*(.257+.084*rightCorner)+overhang*.284,.0,.884);
      float bottom=1.-smoothstep(.009,.136,p.y);
      float shadow=clamp((1.-occl)*(.931-.254*bottom),.203,1.);
      reflectedLight.indirectDiffuse*=shadow;
      reflectedLight.indirectSpecular*=mix(.392,1.,shadow);
      totalEmissiveRadiance*=mix(shadow,.872,hanyongNight*.886);
      reflectedLight.directDiffuse*=mix(.461,1.,shadow);
      // Diffuse lift from the stone footpath and the sunlit north strip,
      // on the sheltered soffit and the sides of the stair stringers.
      float stepBounce=(1.-smoothstep(4.34,5.26,p.y))*smoothstep(15.59,18.113,p.z);
      vec3 litLeaf=diffuseColor.rgb*(vec3(.083,.077,.061)*stepBounce+.047*vec3(.73,.92,1.)*narrow);
      reflectedLight.indirectDiffuse+=(1.-hanyongNight)*litLeaf;
      totalEmissiveRadiance+=diffuseColor.rgb*(1.-hanyongNight)*(.021+.036*narrow);
    }
    if(courtyardPoint.z> -16.13&&courtyardPoint.z<14.3&&courtyardPoint.x> -6.632&&courtyardPoint.x< -2.91&&courtyardPoint.y<4.51){
      float occl=(.509+.369*smoothstep(4.818,6.527,-courtyardPoint.x))*(1.-.449*smoothstep(.43,.968,-hanyongN.y));
      float rim=mix(.562,.96,smoothstep(.039,.177,courtyardPoint.y));
      reflectedLight.indirectDiffuse*=rim*occl;
      reflectedLight.indirectSpecular*=mix(.5,1.,occl);
      totalEmissiveRadiance*=mix(occl,.984,hanyongNight*.741);
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.035,.04,.044)*(1.-hanyongNight);
      if(courtyardPoint.y<.12)reflectedLight.indirectDiffuse*=.717;
      reflectedLight.directDiffuse*=mix(.527,1.,occl);
    }
    // Narrow high luminance rectangle. Give a chair facing the screen
    // its cooler light and catch the reflected spill on the wood veneer.
    if(courtyardPoint.x>3.675&&courtyardPoint.x<11.826&&courtyardPoint.z< -10.193&&
       courtyardPoint.z> -16.005&&courtyardPoint.y<4.465&&courtyardPoint.y>.054){
      vec3 reach=vec3(8.192,2.317,-15.828)-courtyardPoint;
      vec3 bound=vec3(sign(reach.xy)*max(abs(reach.xy)-vec2(1.89,1.069),vec2(0.)),reach.z);
      float dist2=dot(bound,bound);
      float projected=max(.0,dot(hanyongN,reach)*inversesqrt(dot(reach,reach)+.6));
      float w=hyProject*(.056+.53*projected)/(1.+1.16*dist2);
      totalEmissiveRadiance*=1.-.128*hyProject;
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.703,.86,1.06)*w;
    }
  `;
  const hanyongNight={value:0};
  nights.push(t=>{hanyongNight.value=t;});
  function lightMaterial(m,key,bounce,night) {
    const gain={value:bounce};
    const opaqueLight=['light','screen','slot'].includes(key);
    const useMap=!!probeFields&&!opaqueLight;
    const windowed=['glass','courtGlass','skin'].includes(key);
    const polished=!!(useMap&&mirrorAtlas&&['latch','floor','tiles','glass','courtGlass','parquet'].includes(key));
    const fillResponse={value:key==='latch'?.167:windowed?.38:key==='metal'||key==='aluminium'?.69:key==='panel'?.77:1};
    m.onBeforeCompile=s=>{
      s.uniforms.hanyongFill=gain;
      s.fragmentShader='uniform float hanyongFill;\n'+s.fragmentShader;
      if(useMap) {
        if(directional){
          s.uniforms.readingSun=roomWeather.sun;s.uniforms.readingCloud=roomWeather.cloud;
          s.fragmentShader='uniform vec3 readingSun; uniform float readingCloud;\n'+s.fragmentShader;
        }
        Object.assign(s.uniforms,probeFields,{hanyongResponse:fillResponse,hanyongNight,hyProject:projectorPower,hyScreen:curtainLight,hyOrigin:probeFields.hanyongMin});
        s.vertexShader='uniform mat3 hanyongFrame;\nuniform vec3 hanyongBase;\nuniform vec3 hanyongMin;\nvarying vec3 vHanyongProbe;\n'+s.vertexShader.replace('#include <project_vertex>',projectionVertex);
        let extra='';
        if(polished){
          s.uniforms.hanyongMirror={value:mirrorAtlas};
          s.uniforms.hanyongLocalBound={value:probeFields.hanyongMin.value};
          extra='uniform sampler2D hanyongMirror;\nuniform vec3 hanyongLocalBound;\n';
        }
        s.fragmentShader=extra+(directional?'uniform highp sampler3D roomFlux;\n':'')+'uniform vec3 hyOrigin; uniform vec3 hanyongBase; uniform vec2 hyScreen; uniform float hyProject;\nuniform mat3 hanyongFrame;\nuniform highp sampler3D hanyongProbe;\nuniform float hanyongNight;\nuniform float hanyongResponse;\nuniform vec3 hanyongInv;\nvarying vec3 vHanyongProbe;\n'+
          s.fragmentShader.replace('#include <aomap_fragment>',projectionFragment+(polished?reflectionCode(windowed||key==='latch'):''));
      } else {
        s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * hanyongFill;');
      }
      if(windowed&&useMap)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        float edge=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
        diffuseColor.a=mix(diffuseColor.a*.69,.74,edge);
        outgoingLight+=vec3(.035,.055,.083)*edge;
        if(courtyardPoint.x>18.734&&courtyardPoint.x<19.116&&courtyardPoint.y<4.48&&courtyardPoint.z> -6.31&&courtyardPoint.z<.902){
          vec3 hyEye=hanyongFrame*(cameraPosition-hanyongBase);
          float hyInterior=(1.-smoothstep(18.754,18.926,hyEye.x))*(1.-hanyongNight);
          float hySouth=smoothstep(.1,3.48,courtyardPoint.y);
          outgoingLight+=hyInterior*vec3(.342,.449,.512)*(.482+hySouth);
          diffuseColor.a=mix(diffuseColor.a,.21,hyInterior);
        }


        {
          vec3 fp=vHanyongProbe+hyOrigin;
          vec3 cp=hanyongFrame*(cameraPosition-hanyongBase);
          float clearDay=(1.-hanyongNight)*smoothstep(-3.17,-2.798,cp.x)*(1.-smoothstep(18.8,18.999,cp.x))*(1.-smoothstep(14.21,14.39,cp.z))*smoothstep(-15.76,-11.61,cp.z);
          float eastRise=smoothstep(.006,3.945,fp.y);
          bool meetingTurn=fp.x>18.71&&fp.x<19.132&&fp.y<4.48&&fp.z> -6.345&&fp.z<.912;
          bool upperStair=fp.x>.967&&fp.x<7.897&&fp.y>4.198&&fp.y<9.406&&fp.z>14.056&&fp.z<14.547;
          if(fp.x> -3.028&&fp.x< -2.817&&fp.z> -7.14&&fp.z<1.53&&fp.y<4.471){
            float wash=clearDay*smoothstep(-7.129,-4.437,fp.z)*(1.-smoothstep(-.289,1.521,fp.z));
            outgoingLight+=vec3(.497,.643,.795)*wash*(.507+.493*eastRise);
            diffuseColor.a=mix(diffuseColor.a,.257,wash);
          }
          if(meetingTurn||upperStair){
            float fy=meetingTurn?eastRise:smoothstep(4.4,8.17,fp.y);
            float ff=(.391+.686*fy)*clearDay;
            float lv=meetingTurn?(1.327+2.176*eastRise):3.135;
            outgoingLight+=vec3(.879,1.028,1.112)*ff*lv;
            diffuseColor.a=mix(diffuseColor.a,meetingTurn?(.173+.152*eastRise):.453,clearDay);
          }
        }
        // The upright safety glazing on the stair reflects the amber
        // timber wall across the aisle. Its exposed edge remains green.
        if(courtyardPoint.x>-.57&&courtyardPoint.x<.662&&courtyardPoint.z>-4.152&&courtyardPoint.z<-.717&&courtyardPoint.y<2.858){
          float view=clamp(1.-abs(dot(normalize(vViewPosition),normal)),0.,1.);
          outgoingLight+=vec3(.163,.127,.078)*(.674+.326*view)*(1.-.598*hanyongNight);
          diffuseColor.a=mix(diffuseColor.a,.356,1.-.63*view);
        }
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=> (directional?'transfer3-':'grid-')+'hy_volume_v2_'+(useMap?1:0)+(windowed?1:0)+(polished?1:0)+(key==='latch'?1:0);
    if(night!==bounce)nights.push(t=>{gain.value=lerp(bounce,night,t);});
  }

  // All drawing coordinates use physical repeating lengths, except packed
  // atlases for labels and the book spines.
  function canvas(w,h) {
    if (typeof document === 'undefined' && typeof OffscreenCanvas === 'undefined') return null;
    const el = typeof document !== 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(w,h);
    el.width=w; el.height=h;
    return el.getContext('2d');
  }
  function map(ctx, periodX = 0, periodY = 0, alpha = false) {
    if (!ctx) return null;
    const tex = new T.CanvasTexture(ctx.canvas);
    if (periodX && periodY) {
      tex.wrapS=tex.wrapT=T.RepeatWrapping;
      tex.repeat.set(1/periodX, 1/periodY);
    }
    if (!alpha) tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    textures.add(tex);
    return tex;
  }
  function paintRect(c, col, x, y, w, h) { c.fillStyle=col; c.fillRect(x,y,w,h); }
  function line(c, col, x0,y0,x1,y1,width=1) {
    c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
  }
  function dot(c, col, x,y,r) { c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill(); }
  function noise(ctx, amount, salt=293) {
    const {width:w,height:h}=ctx.canvas, pixels=ctx.getImageData(0,0,w,h), d=pixels.data;
    let s=salt;
    for (let i=0;i<d.length;i+=4) {
      s=Math.imul(s,1664525)+1013904223>>>0;
      const dv=(s/4294967296-.5)*amount;
      d[i]+=dv; d[i+1]+=dv; d[i+2]+=dv;
    }
    ctx.putImageData(pixels,0,0);
  }
  function surfaceMap(kind) {
    const n=kind==='mesh'?128:(kind==='ivy'?256:512), c=canvas(n,n);
    if (!c) return null;
    const base=seed;
    seed=1191+kind.length;
    let period=[4.8,4.8];
    if (kind==='panel') {
      // Vertical fibre-cement rainscreen boards with butt joints and four
      // fasteners per course. Tiled offsets carry across adjoining panels.
      const cols=[0,61,131,164,231,289,341,412,481,512];
      paintRect(c,'#584a47',0,0,n,n);
      for (let i=0;i<cols.length-1;i++) {
        const x=cols[i], w=cols[i+1]-x;
        let y=0;
        while(y<n) {
          let h=pick([94,112,145,176,197,219,255]);
          if (n-y<h+63) h=n-y;
          const v=rand(232,255)|0;
          paintRect(c,'rgb('+v+','+(v-3)+','+(v-6)+')',x+.55,y+.5,w-1.05,h-1.05);
          line(c,'#fff8',x+.7,y+.7,x+w-.5,y+.7,.7);
          line(c,'#775d4930',x+1,y+1,x+1,y+h,1.5);
          for(let a of [x+2.4,x+w-2.4])for(let b of [y+3.2,y+h-3.2]) {
            dot(c,'#fff9',a,b+.45,.85);dot(c,'#715d52',a,b,.74);
          }
          y+=h;
        }
      }
      noise(c,13); period=[3.8,3.8];
    } else if(kind==='floor'||kind==='carpet'||kind==='ceiling') {
      const fabric=kind==='carpet', side=fabric?64:128;
      paintRect(c,fabric?'#aea9a0':'#b9b7b1',0,0,n,n);
      for(let x=0;x<n;x+=side)for(let y=0;y<n;y+=side) {
        const v=rand(237,253)|0;
        paintRect(c,'rgb('+v+','+v+','+v+')',x,y,side-(fabric?.55:.9),side-(fabric?.55:.9));
        if(fabric)for(let j=0;j<side;j++) {
          const hv=((x/side+y/side)%2)===1;
          paintRect(c,'rgba(44,36,35,'+rand(.013,.104)+')',hv?x:x+j,hv?y+j:y,hv?side:1,hv?1:side);
        }
      }
      noise(c,fabric?39:kind==='floor'?10:5);
      period=fabric?[4,4]:[3.6,3.6];
    } else if(kind==='wood') {
      const plankW=32;
      for(let x=0;x<n;x+=plankW) {
        const hue=rand(-16,6);
        paintRect(c,'rgb(249,'+(248+hue)+','+(237+hue)+')',x,0,plankW,n);
        for(let i=0;i<27;i++) {
          let a=rand(x,x+plankW), b=rand(-90,n);
          line(c,'rgba(78,42,14,'+rand(.022,.10)+')',a,b,a+rand(-.7,.7),b+rand(16,147),rand(.5,1.7));
        }
        line(c,'#86694847',x,0,x,n,.8);
      }
      noise(c,12); period=[1.65,2.4];
    } else if(kind==='mesh') {
      c.clearRect(0,0,n,n);
      // Dark edge and silver top surface keep the folded steel grating
      // readable at grazing angles without thousands of individual bars.
      for(let i=0;i<n;i+=32) {
        paintRect(c,'#7f8384',i,0,5.5,n);
        paintRect(c,'#f5f5ee',i+1,0,3.5,n);
        paintRect(c,'#85878a',0,i,n,6);
        paintRect(c,'#f9f9f1',0,i,n,3.8);
      }
      period=[.152,.152];
    } else if(kind==='pebbles') {
      paintRect(c,'#7b7976',0,0,n,n);
      for(let i=0;i<5300;i++) {
        const x=rand(0,n), y=rand(0,n), r=rand(2.3,7), ry=rand(.54,1)*r;
        const v=rand(173,255)|0;
        c.save();c.translate(x,y);c.rotate(rand(0,PI));c.scale(r,ry);
        const gd=c.createRadialGradient(-.28,-.29,.05,0,0,1);
        gd.addColorStop(0,'rgb('+v+','+(v-1)+','+(v-5)+')');gd.addColorStop(.7,'rgb('+(v-18)+','+(v-21)+','+(v-27)+')');gd.addColorStop(1,'#77746f');
        dot(c,gd,0,0,1);c.restore();
      }
      noise(c,10);period=[1.9,1.9];
    } else if(kind==='acoustic') {
      paintRect(c,'#dddcd9',0,0,n,n);
      for(let i=0;i<n;i+=6)for(let j=0;j<n;j+=6) {
        dot(c,'#777977',i+(j%12===0?0:3),j,1.7);
      }
      for(let i=0;i<n;i+=256){
        paintRect(c,'#afafb0',i,0,1.4,n);
        paintRect(c,'#afafb0',0,i,n,1.4);
        paintRect(c,'#eeeeec',i+1.7,0,1.4,n);
      }
      period=[2.4,2.4];
    } else if(kind==='ivy') {
      const g=c.createLinearGradient(0,0,n,0);
      g.addColorStop(0,'#b8cf78');g.addColorStop(.5,'#ebf6b7');g.addColorStop(.51,'#c7d484');g.addColorStop(1,'#f0f4a2');
      c.fillStyle=g;
      c.beginPath();c.moveTo(128,251);
      c.bezierCurveTo(76,220,-16,76,128,7); c.bezierCurveTo(260,60,206,211,128,251);
      c.fill();line(c,'#ecffc1',128,250,128,18,1.4);
      for(let i=0;i<12;i++)for(let dir of [-1,1]) {
        const y=224-i*15;
        line(c,'#eeffcf99',128,y,128+dir*Math.sin((i+2)/15*PI)*47,y-31,1);
      }
      period=[0,0];
    } else if(kind==='shadow') {
      const g=c.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);
      g.addColorStop(0,'rgba(0,0,0,.8)');
      g.addColorStop(.45,'rgba(0,0,0,.45)'); g.addColorStop(1,'rgba(0,0,0,0)');
      paintRect(c,g,0,0,n,n);period=[0,0];
    }
    seed=base;
    return map(c,...period);
  }
  const mat = {};
  function standard(key, parameters={}, bounce=.07, night=bounce) {
    const m = new T.MeshStandardMaterial({name:'Hanyong · '+key, vertexColors:true, roughness:.67, metalness:0, ...parameters});
    lightMaterial(m,key,bounce,night);
    m.side = parameters.side ?? T.DoubleSide;
    materials.add(m); mat[key]=m; return m;
  }
  const steel = standard('aluminium',{roughness:.42,metalness:.28},.035,.065);
  standard('stone',{roughness:.74},.04,.08);
  standard('metal',{roughness:.39,metalness:.35},.12,.22);
  standard('inside',{roughness:.62},.26,.42);
  standard('paper',{roughness:.9},.28,.4);
  standard('panel',{roughness:.76,map:surfaceMap('panel')},.14,.33);
  standard('floor',{roughness:.46,map:surfaceMap('floor')},.11,.22);
  standard('tiles',{roughness:.35,map:mat.floor.map},.19,.34);
  standard('carpet',{roughness:.97,map:surfaceMap('carpet')},.25,.35);
  standard('oak',{roughness:.6,map:surfaceMap('wood')},.21,.35);
  standard('mesh',{roughness:.5,map:surfaceMap('mesh'),metalness:.24,alphaTest:.015,transparent:true,depthWrite:false,forceSinglePass:true},.09,.18);
  standard('ceiling',{roughness:.81,map:surfaceMap('ceiling')},.28,.41);
  standard('acoustic',{roughness:.77,map:surfaceMap('acoustic')},.26,.39);
  standard('pebbles',{roughness:.79,map:surfaceMap('pebbles')},.12,.14);
  standard('green',{roughness:.66},.15,.15);
  standard('leaf',{roughness:.65,map:surfaceMap('ivy'),alphaTest:.5},.13,.19);
  for(const [key,alpha,metal,rough] of [['skin',.47,.42,.18],['glass',.23,.23,.13],['courtGlass',.35,.43,.13]]) {
    const m=standard(key,{roughness:rough,metalness:metal,opacity:alpha,transparent:true,depthWrite:false},.045,.17);
    m.forceSinglePass=true;
  }
  standard('light',{roughness:1},1.35,2.25);
  standard('screen',{roughness:.28},.75,1.0);
  const shadowMat=mat.ao=new T.MeshBasicMaterial({name:'Hanyong · contact shade',color:0xffffff,vertexColors:true,map:surfaceMap('shadow'),transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide});
  shadowMat.forceSinglePass=true;materials.add(shadowMat);

  const MARBLE='#e2ddd3', POST='#c9c5bb', SEALED='#4d555a', IRON='#374246', CREAM='#faf5e8';
  const MAPLE='#e5b681', SAND='#e7cea4', BEECH='#d5945d', WARM='#da975c', FROST='#a1bec5';
  function imageMap(file,linear=false) {
    if(!assets?.[file]||typeof document==='undefined')return null;
    const tex=new T.TextureLoader().load(assets[file]);
    tex.anisotropy=8;
    if(!linear)tex.colorSpace=T.SRGBColorSpace;
    textures.add(tex);return tex;
  }
  function joineryMap(kind){
    const n=kind==='maple'?1024:512,c=canvas(n,n);
    if(!c)return null;
    const prev=seed;let period=[3.6,3.6];
    if(kind==='maple'){
      // Staggered slip-matched veneer and pale, feathery grain lines.
      paintRect(c,'#bfaa8c',0,0,n,n);
      for(let x=0;x<n;x+=64){
        let j=0;
        for(let y=-rand(80,450);y<n;){
          const h=Math.round(rand(295,590)),v=rand(232,254)|0;
          paintRect(c,'rgb('+v+','+(v-2)+','+(v-rand(2,9))+')',x+.3,y+.3,63.35,h-.65);
          for(let i=0;i<33;i++){
            const xx=x+rand(1,62),yy=y+rand(-12,h),q=rand(9,117),d=rand(-1.5,1.5);
            c.strokeStyle='rgba(110,61,26,'+rand(.015,.085)+')';
            c.lineWidth=rand(.46,2.1);c.beginPath();c.moveTo(xx,yy);
            c.bezierCurveTo(xx+d,yy+.31*q,xx-d*.5,yy+.83*q,xx+d,yy+q);
            c.stroke();
          }
          if(j%3===0){
            const xx=x+rand(15,44),yy=y+rand(50,h-40);
            for(let i=0;i<7;i++){
              c.strokeStyle='rgba(133,87,52,'+rand(.02,.09)+')';c.lineWidth=.85;
              c.beginPath();c.ellipse(xx,yy,1+i,12+i*6,.012,0,TAU);c.stroke();
            }
          }
          line(c,'#fff8',x+.68,y+.8,x+.68,y+h-.7,.62);
          j++;y+=h;
        }
      }
      noise(c,8);period=[2.16,2.16];
    } else if(kind==='travertine'){
      paintRect(c,'#8f8b84',0,0,n,n);
      for(let x=0;x<n;x+=128)for(let y=0;y<n;y+=128){
        const t=rand(241,255)|0;
        paintRect(c,'rgb('+t+','+t+','+(t-3)+')',x+.75,y+.65,126.68,126.68);
        line(c,'#ffffff',x+1.28,y+1.28,x+126,y+1.28,.98);
        line(c,'#6f605250',x+1.32,y+126.8,x+126,y+126.8,.72);
        for(let k=0;k<94;k++){
          const xx=rand(x+1,x+115),yy=rand(y+1,y+126);
          line(c,'rgba(108,84,60,'+rand(.014,.084)+')',xx,yy,xx+rand(.45,8.7),yy+rand(-.4,.4),rand(.4,1.7));
        }
      }
      noise(c,12);period=[3.48,2.90];
    } else if(kind==='pavers'){
      paintRect(c,'#89857d',0,0,n,n);
      for(let x=0;x<n;x+=32)for(let y=-64*(x%64?1:0);y<n;y+=128){
        const t=rand(183,254)|0;
        paintRect(c,'rgb('+t+','+t+','+(t+3)+')',x+.75,y+.65,30.65,126.65);
        line(c,'#eee8',x+1.38,y+1.3,x+1.38,y+126,.86);
      }
      noise(c,32);period=[1.6,1.6];
    } else if(kind==='frost'){
      for(let y=0;y<n;y++){
        const t=y/n;
        const alpha=.055+.76*clamp((t-.3)*16)*clamp((.928-t)*15);
        paintRect(c,'rgba(245,249,250,'+alpha+')',0,y,n,1);
      }
      noise(c,4);period=[0,0];
    } else if(kind==='fabric'){
      paintRect(c,'#f4f4ee',0,0,n,n);
      for(let i=0;i<n;i+=4){
        line(c,'#77665570',i,0,i,n,1.2);
        line(c,'#594d433e',0,i,n,i,1.5);
      }
      noise(c,20);period=[1,1];
    }
    seed=prev;
    return map(c,...period);
  }
  const mapleTex=joineryMap('maple'), stoneTex=joineryMap('travertine'), pavers=joineryMap('pavers');
  standard('parquet',{map:mapleTex,roughness:.327,bumpMap:mapleTex,bumpScale:.004},.28,.39);
  standard('clad',{map:stoneTex,bumpMap:stoneTex,bumpScale:.004,roughness:.69},.07,.14);
  standard('paving',{map:pavers,bumpMap:pavers,bumpScale:.0054,roughness:.78},.068,.09);
  standard('cloth',{map:joineryMap('fabric'),roughness:.86},.285,.38);
  standard('frost',{map:joineryMap('frost'),roughness:.44,transparent:true,depthWrite:false,forceSinglePass:true},.15,.22);
  const scrollMap=imageMap('hanyong-scroll.webp');
  standard('scroll',{map:scrollMap,roughness:.79},.46,.56);
  standard('slot',{roughness:.455},2.12,2.33);
  standard('vision',{roughness:.22,metalness:.37},.035,.22);
  function ringPendant(x,ceilingH,z,r=.5,drop=.79,fixture='#ad905d') {
    const h=ceilingH-drop;
    function template(name,depth){
      if(protos.has(name))return;
      const pts=[new T.Vector2(.926,-depth/2),new T.Vector2(1,-depth/2),new T.Vector2(1,depth/2),new T.Vector2(.926,depth/2),new T.Vector2(.926,-depth/2)];
      const g=new T.LatheGeometry(pts,44);
      g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
      protos.set(name,g);
    }
    template('pendant',1);
    const study=ceilingH===LOW&&x>10.89&&x<17.87&&z> -2.19&&z< -1.21;
    if(study){
      stamp('pendant','metal','#a6834c',x,h+.024,z,r*1.003,.011,r*1.003);
      stamp('pendant','inside','#d8af77',x,h-.019,z,r*1.006,.009,r*1.006);
      cylinder(x,ceilingH-.044,z,.064,.016,'metal','#8b7757',false,18);
      for(let j=0;j<3;j++){
        const a=j*TAU/3;
        cylinder(x+.98*r*Math.cos(a),h+.036,z+.98*r*Math.sin(a),.008,.031,'metal','#9a7a44',false,8);
      }
    }
    stamp('pendant','metal',fixture,x,h,z,r,.037,r);
    stamp('pendant','light',tint('#fff6e4',study?3.619:2.449),x,h-.025,z,r*.997,.016,r*.997);
    cylinder(x,ceilingH-.019,z,.086,.036,'metal',fixture,false,16);
    for(let j=0;j<3;j++){
      const u=Math.cos(j*TAU/3),v=Math.sin(j*TAU/3);
      bar([x+.055*u,ceilingH-.02,z+.055*v],[x+r*.982*u,h+.02,z+r*.982*v],.0024,'metal','#877c68',5);
    }
  }
  function spot(x,h,z,d=.103){
    cylinder(x,h-.006,z,d*.57,.014,'metal','#776f62',false,12);
    cylinder(x,h-.014,z,d*.49,.006,'light','#fff4df',false,12);
  }
  function vents(a,b,h,w=.132){
    const u=unit(a,b),v=left(u),n=Math.round(len(a,b)/.77);
    strip(a,b,h-.009,h+.01,w,'metal','#564d48');
    for(const k of [-.43,-.16,.16,.43])strip(offset(a,v,k*w),offset(b,v,k*w),h-.016,h-.01,.016,'metal','#d2cdc4');
    for(let i=1;i<n;i++) {
      const p=mix2(a,b,i/n);
      strip(offset(p,v,-w/2),offset(p,v,w/2),h-.016,h-.01,.017,'metal',STEEL);
    }
  }

  // Render batches are grouped by zone & material. Physics uses one simplified
  // upright mesh per building and a separate hinge for each operable leaf.
  const buckets=new Map(), stock=new Map(), protos=new Map();
  const collision={p:[],i:[]}, proxyStats={groups:0,triangles:0,instances:0};
  const IDENTITY_UV=[[0,0],[1,0],[1,1],[0,1]];
  function batch(key) {
    const id=zone+'|'+key;
    let b=buckets.get(id);
    if(!b){b={zone,key,p:[],n:[],c:[],u:[],i:[]};buckets.set(id,b);}
    return b;
  }
  function normal(a,b,c) {
    const ax=b[0]-a[0], ay=b[1]-a[1], az=b[2]-a[2], bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
    const x=ay*bz-az*by, y=az*bx-ax*bz, z=ax*by-ay*bx;
    const d=Math.hypot(x,y,z)||1;
    return [x/d,y/d,z/d];
  }
  function emit(b,p,n,c,uv,k) {
    b.p.push(p[0],p[1],p[2]); b.n.push(n[0],n[1],n[2]);
    b.c.push(c.r*k,c.g*k,c.b*k); b.u.push(uv[0],uv[1]);
  }
  function quad(key, col, a,b,c,d, uv=IDENTITY_UV, gain=null) {
    if (!key) return;
    const q=batch(key), k=q.p.length/3, color0=color(col), n=normal(a,b,c);
    emit(q,a,n,color0,uv[0],gain?gain[0]:1);
    emit(q,b,n,color0,uv[1],gain?gain[1]:1);
    emit(q,c,n,color0,uv[2],gain?gain[2]:1);
    emit(q,d,n,color0,uv[3],gain?gain[3]:1);
    q.i.push(k,k+1,k+2,k,k+2,k+3);
  }
  function tri(key,col,a,b,c,uv=IDENTITY_UV,gain=null) {
    const q=batch(key), k=q.p.length/3, color0=color(col), n=normal(a,b,c);
    emit(q,a,n,color0,uv[0],gain?gain[0]:1);
    emit(q,b,n,color0,uv[1],gain?gain[1]:1);
    emit(q,c,n,color0,uv[2],gain?gain[2]:1);
    q.i.push(k,k+1,k+2);
  }
  function cquad(a,b,c,d,upward=false) {
    const q=collision,k=q.p.length/3;
    q.p.push(...a,...b,...c,...d);
    if(upward && normal(a,b,c)[1]<0) q.i.push(k,k+2,k+1,k,k+3,k+2);
    else q.i.push(k,k+1,k+2,k,k+2,k+3);
  }
  function physicsBlock(shape, y0, y1) {
    const p=collision.p,ii=collision.i, k=p.length/3, n=shape.length;
    let A=shape;
    // CCW in the architectural x,z plan means a downward face in Three.
    if(T.ShapeUtils.isClockWise(shape.map(p=>new T.Vector2(...p)))) A=[...shape].reverse();
    for(const y of [y0,y1])for(const a of A)p.push(a[0],y,a[1]);
    for(let j=1;j<n-1;j++)ii.push(k,k+j,k+j+1,k+n,k+n+j+1,k+n+j);
    for(let j=0;j<n;j++){
      const a=k+j,b=k+(j+1)%n;
      ii.push(a,a+n,b+n,a,b+n,b);
    }
  }
  function collider(x,y,z,w,h,d,yaw=0) {
    const pts=rect(-w*.5,-d*.5,w*.5,d*.5).map(a=>local(x,z,yaw,...a));
    physicsBlock(pts,y-h*.5,y+h*.5);
  }
  function cwall(a,b,y0,y1,width=.12) {
    if(len(a,b)<.001)return;
    const n=left(unit(a,b)), w=width*.5;
    physicsBlock([offset(a,n,-w),offset(b,n,-w),offset(b,n,w),offset(a,n,w)],y0,y1);
  }
  function localForm(a,b,w) {
    const n=left(unit(a,b)),d=w*.5;
    return [offset(a,n,-d),offset(b,n,-d),offset(b,n,d),offset(a,n,d)];
  }
  function flat(points,y,key,col,holes=[],solid=false,downward=false,uvScale=1) {
    if(points.length<3)return;
    const outer=points.map(p=>new T.Vector2(...p));
    const inner=holes.map(h=>h.map(p=>new T.Vector2(...p)));
    const faces=T.ShapeUtils.triangulateShape(outer,inner);
    const verts=outer.concat(...inner);
    const q=key?batch(key):null,k=key?q.p.length/3:0,ci=collision.p.length/3;
    const normal=[0,downward?-1:1,0],rgb=color(col);
    for (const v of verts) {
      const p=[v.x,y,v.y];
      if(q)emit(q,p,normal,rgb,[v.x*uvScale,v.y*uvScale],1);
      if(solid)collision.p.push(...p);
    }
    for (const [a,b,c] of faces) {
      const v=verts[a],w=verts[b],t=verts[c];
      const reverse=(((w.x-v.x)*(t.y-v.y)-(w.y-v.y)*(t.x-v.x))>0)!==downward;
      const l=reverse?c:b,r=reverse?b:c;
      if(q)q.i.push(k+a,k+l,k+r);
      if(solid)collision.i.push(ci+a,ci+l,ci+r);
    }
  }
  function sheet(a,b,y0,y1,key,col,uv=null,gain=null) {
    const W=len(a,b), H=y1-y0;
    if(W<.0001||Math.abs(H)<.0001)return;
    quad(key,col,to3(a,y0),to3(b,y0),to3(b,y1),to3(a,y1),uv??[[0,0],[W,0],[W,H],[0,H]],gain);
  }
  function rim(poly,y0,y1,key,col) {
    for(let i=0;i<poly.length;i++)sheet(poly[i],poly[(i+1)%poly.length],y0,y1,key,col);
  }
  function slab(poly,y,thick,top,col,bottom='ceiling',under=PAINT,holes=[],solid=true,side='stone',edge='#c7c6c3') {
    flat(poly,y,top,col,holes,solid);
    if(thick>0){
      flat(poly,y-thick,bottom,under,holes,false,true);
      for(const loop of [poly,...holes]){
        rim(loop,y-thick,y,side,edge);
        if(solid)for(let i=0;i<loop.length;i++) {
          const a=loop[i],b=loop[(i+1)%loop.length];
          cquad(to3(a,y-thick),to3(a,y),to3(b,y),to3(b,y-thick));
        }
      }
    }
  }
  const matrix=new T.Matrix4(),S=new T.Vector3(),P=new T.Vector3(),Q=new T.Quaternion(),E=new T.Euler();
  function stamp(proto,key,col,x,y,z,w,h,d,yaw=0,pitch=0,roll=0) {
    const id=zone+'|'+proto+'|'+key;
    let b=stock.get(id);
    if(!b){ b={proto,key,zone,m:[],c:[]};stock.set(id,b); }
    if(yaw?.isQuaternion)Q.copy(yaw);
    else Q.setFromEuler(E.set(pitch,yaw,roll,'YXZ'));
    matrix.compose(P.set(x,y,z),Q,S.set(w,h,d));
    const rgb=color(col);
    b.m.push(...matrix.elements);b.c.push(rgb.r,rgb.g,rgb.b);
  }
  function box(x,y,z,w,h,d,key,col,yaw=0,solid=false,pitch=0,roll=0) {
    if(w<=0||h<=0||d<=0)return;
    stamp('box',key,col,x,y,z,w,h,d,yaw,pitch,roll);
    if(solid)collider(x,y,z,w,h,d,yaw);
  }
  function cylinder(x,y,z,r,h,key,col,solid=false,segments=12) {
    stamp('cyl'+segments,key,col,x,y,z,r,h,r);
    if(solid)collider(x,y,z,2*r,h,2*r);
  }
  function bar(a,b,r,key,col,segments=7) {
    const q=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const D=q.length(); if(D<.0005)return;
    const ori=new T.Quaternion().setFromUnitVectors(V(0,1,0),q.multiplyScalar(1/D));
    stamp('cyl'+segments,key,col,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r,D,r,ori);
  }
  function beam(a,b,h,w,key,col) {
    const q=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]), D=q.length(); if(D<.0005)return;
    const u=-Math.atan2(q.z,q.x), roll=Math.asin(clamp(q.y/D,-1,1));
    stamp('box',key,col,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,D,h,w,u,0,roll);
  }
  function strip(a,b,y0,y1,width,key,col,solid=false) {
    const mid=mix2(a,b,.5); box(mid[0],(y0+y1)*.5,mid[1],len(a,b),y1-y0,width,key,col,rot(a,b),solid);
  }
  function wall(a,b,y0,y1,width,key,col,solid=true,{trim=false,gain=[.68,.68,1,1]}={}) {
    const D=len(a,b);
    if(D<.001)return;
    const p=localForm(a,b,width);
    for(let i=0;i<4;i++)sheet(p[i],p[(i+1)%4],y0,y1,key,col,null,gain);
    quad(key,col,...p.map(q=>to3(q,y1)),[[0,0],[D,0],[D,width],[0,width]]);
    quad(key,col,...p.map(q=>to3(q,y0)),[[0,0],[D,0],[D,width],[0,width]]);
    if(trim)strip(a,b,y0+.01,y0+.085,width+.022,'metal','#777472');
    if(solid)physicsBlock(p,y0,y1);
  }
  function shadow(x,y,z,w,d,yaw=0,density=.72) {
    const pts=rect(-w*.5,-d*.5,w*.5,d*.5).map(q=>to3(local(x,z,yaw,...q),y+.009));
    quad('ao',tint('#555555',1-density),...pts);
  }
  function roundColumn(x,z,y0,y1,r=.34,key='inside',col=PAINT,solid=true) {
    const count=20;
    for(let i=0;i<count;i++) {
      const a=i/count*TAU,b=(i+1)/count*TAU;
      const p=[x+Math.cos(a)*r,z+Math.sin(a)*r],q=[x+Math.cos(b)*r,z+Math.sin(b)*r];
      const u=r*TAU/count*i, w=r*TAU/count, h=y1-y0;
      sheet(p,q,y0,y1,key,col,[[u,0],[u+w,0],[u+w,h],[u,h]],[.68,.68,1,1]);
    }
    cylinder(x,y0+.038,z,r+.015,.076,'metal','#9c9c98',false,18);
    if(solid)collider(x,(y0+y1)*.5,z,1.92*r,y1-y0,1.92*r);
    shadow(x,y0,z,r*5.3,r*5.3);
  }
  function protoGeo(proto) {
    if(protos.has(proto))return protos.get(proto);
    let geo;
    if(proto==='box')geo=new T.BoxGeometry(1,1,1);
    else if(proto.startsWith('cyl'))geo=new T.CylinderGeometry(1,1,1,Number(proto.slice(3)));
    else if(proto==='ball')geo=new T.SphereGeometry(1,10,6);
    else if(proto==='seat')geo=seatGeo(false);
    else if(proto==='back')geo=seatGeo(true);
    else throw Error('Unknown HANYONG geometry '+proto);
    if(!geo.attributes.color)geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
    protos.set(proto,geo);return geo;
  }
  function finishBatches(){
    const shadowsOff=new Set(['courtHedge','leaf','glass','courtGlass','skin','mesh','ao','light','screen','paper','label','library','green']);
    function add(m,zn,key,nt) {
      m.name='Hanyong '+zn+' / '+key;
      m.castShadow=!shadowsOff.has(key) && !['detail','seating','bookstacks','reading','computers'].includes(zn);
      m.receiveShadow=key!=='ao' && key!=='light' && key!=='screen';
      if(key==='ao')m.renderOrder=1;
      else if(key==='skin')m.renderOrder=4;
      else if(key==='shadeGlass'||key==='glass'||key==='courtGlass')m.renderOrder=3;
      if(m.material.transparent)m.castShadow=false;
      getZone(zn).add(m);proxyStats.groups++;proxyStats.triangles+=nt;
    }
    // Fold small runs into an existing static batch. Large arrays remain
    // instanced to keep upload sizes down, especially chairs and brise-soleil.
    const vertex=new T.Vector3(),norm=new T.Vector3(),normalMatrix=new T.Matrix3();
    for(const [id,b] of stock){
      const n=b.m.length/16;
      if(n>96||b.proto.startsWith('panel'))continue;
      const g=protoGeo(b.proto),attr=g.attributes;
      const index=g.index?.array,count=index?.length??attr.position.count;
      if(n*count>5700)continue;
      const save=zone;zone=b.zone;
      const q=batch(b.key);zone=save;
      for(let j=0;j<n;j++){
        matrix.fromArray(b.m,j*16);normalMatrix.getNormalMatrix(matrix);
        const base=q.p.length/3;
        for(let t=0;t<attr.position.count;t++){
          vertex.fromBufferAttribute(attr.position,t).applyMatrix4(matrix);
          norm.fromBufferAttribute(attr.normal,t).applyNormalMatrix(normalMatrix);
          q.p.push(vertex.x,vertex.y,vertex.z);q.n.push(norm.x,norm.y,norm.z);
          q.u.push(attr.uv.getX(t),attr.uv.getY(t));
          q.c.push(b.c[3*j]*attr.color.getX(t),b.c[3*j+1]*attr.color.getY(t),b.c[3*j+2]*attr.color.getZ(t));
        }
        for(let i=0;i<count;i++)q.i.push(base+(index?index[i]:i));
      }
      stock.delete(id);
    }
    for(const b of buckets.values()){
      if(!b.i.length)continue;
      if(!mat[b.key])throw new Error('Undefined Hanyong material '+b.key);
      const geo=new T.BufferGeometry();
      for(const [attr,k,d] of [['position','p',3],['normal','n',3],['uv','u',2],['color','c',3]]){
        geo.setAttribute(attr,new T.Float32BufferAttribute(b[k],d)); b[k]=null;
      }
      geo.setIndex(b.i);geo.computeBoundingSphere();
      add(new T.Mesh(geo,mat[b.key]),b.zone,b.key,b.i.length/3);b.i=null;
    }
    for(const b of stock.values()){
      if(!mat[b.key])throw new Error('Undefined Hanyong material '+b.key);
      const n=b.m.length/16, g=protoGeo(b.proto), m=new T.InstancedMesh(g,mat[b.key],n);
      m.instanceMatrix.array.set(b.m);
      m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(b.c),3);
      m.computeBoundingSphere();
      add(m,b.zone,b.key,(g.index?.count??g.attributes.position.count)*n/3);
      b.m=null;b.c=null;proxyStats.instances+=n;
    }
    buckets.clear();stock.clear();
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(collision.p,3));geo.setIndex(collision.i);
    geo.computeBoundingBox(); geo.computeBoundingSphere();
    const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));
    mesh.name='Hanyong Library · collision'; mesh.visible=false;
    mesh.position.copy(group.position);mesh.rotation.y=yaw0;mesh.updateMatrixWorld(true);
    colliders.push({mesh});
    proxyStats.collisionTriangles=collision.i.length/3;
    group.userData.hanyongStatistics=proxyStats;
    collision.p.length=0;collision.i.length=0;
    group.updateMatrixWorld(true);
  }

  // A local bilingual signage atlas. Static lettering is drawn once so there
  // is no dependency on a web font or on a network request at runtime.
  const atlas=canvas(2048,2048),labels=new Map(),atlasSize=2048;
  const cjk='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei","Arial Unicode MS",sans-serif';
  let labelX=3,labelY=3,labelRow=0;
  const labelMat=standard('label',{map:map(atlas),side:T.FrontSide,roughness:.63,alphaTest:.39},.28,.5);
  function decal(id,w,h,draw) {
    if(labels.has(id))return labels.get(id);
    w=Math.round(w);h=Math.round(h);
    if(labelX+w+3>atlasSize){labelX=3;labelY+=labelRow+5;labelRow=0;}
    if(labelY+h+2>atlasSize)throw Error('Hanyong sign atlas full at '+id);
    if(atlas){
      atlas.save(); atlas.translate(labelX,labelY); atlas.beginPath();atlas.rect(0,0,w,h);atlas.clip();
      draw(atlas,w,h);atlas.restore();
    }
    const l=(labelX+.45)/atlasSize,r=(labelX+w-.45)/atlasSize;
    const bot=1-(labelY+h-.45)/atlasSize,top=1-(labelY+.45)/atlasSize;
    labelX+=w+5;labelRow=Math.max(labelRow,h);
    const uv=[[l,bot],[r,bot],[r,top],[l,top]];
    labels.set(id,uv);return uv;
  }
  function textUV(text,aspect,bg,weight,px,ink='#ffffff',sub='') {
    const w=clamp(Math.round(aspect*px),36,1000),h=px;
    const cache='t'+[text,bg,px,weight,sub,Math.round(aspect*3),ink].join('|');
    return decal(cache,w,h,(c,s,t)=>{
      if(bg)paintRect(c,bg,0,0,s,t);
      c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=ink;
      c.font=weight+' '+Math.round(t*(sub?.56:bg?.66:.84))+'px '+cjk;
      c.fillText(text,s*.5,t*(sub?.335:.49),s*(bg?.92:.988));
      if(sub) {
        c.font='500 '+Math.round(t*.20)+'px '+cjk;
        c.fillText(sub,s*.5,t*.80,s*.95);
      }
    });
  }
  function atlasPlane(x,y,z,w,h,yaw,uv,col='#ffffff',key='label') {
    sheet(local(x,z,yaw,-w*.5,0),local(x,z,yaw,w*.5,0),y-h*.5,y+h*.5,key,col,uv);
  }
  function textAt(text,x,y,z,w,h,yaw=0,col='#ffffff',settings={}) {
    const {bg=null,weight=600,px=54,sub='',depth=0,ink='#ffffff'}=settings;
    const uv=textUV(text,w/h,bg,weight,px,ink,sub);
    if(depth>0){
      const dir=[Math.sin(yaw),Math.cos(yaw)];
      const p=offset([x,z],dir,-depth);
      atlasPlane(p[0],y-.029,p[1],w,h,yaw,uv,'#614739');
      const b=offset([x,z],dir,-depth*.34);
      atlasPlane(b[0],y-.009,b[1],w,h,yaw,uv,'#7c736b');
    }
    atlasPlane(x,y,z,w,h,yaw,uv,col);
  }

  function flagRailing(a,b,yA,yB=yA,h=1.09,{solid=true,posts=true,rail=true}={}) {
    const L=len(a,b); if(L<.02)return;
    const bottom=.035;
    quad('mesh','#d0d3d4',to3(a,yA+bottom),to3(b,yB+bottom),to3(b,yB+h),to3(a,yA+h),
      [[0,yA+bottom],[L,yB+bottom],[L,yB+h],[0,yA+h]],[.76,.76,1,1]);
    if(rail)beam(to3(a,yA+h),to3(b,yB+h),.045,.055,'metal','#c4c9cc');
    beam(to3(a,yA+.038),to3(b,yB+.038),.067,.041,'metal','#9d9fa1');
    if(posts){
      const count=Math.max(1,Math.round(L/1.8));
      for(let i=0;i<=count;i++){
        const p=mix2(a,b,i/count), y=lerp(yA,yB,i/count);
        box(p[0],y+h*.5,p[1],.04,h,.048,'metal','#b7bdbf',rot(a,b));
      }
    }
    if(solid){
      const n=left(unit(a,b)),p=offset(a,n,-.033),q=offset(b,n,-.033),r=offset(b,n,.033),s=offset(a,n,.033);
      cquad(to3(p,yA-.06),to3(p,yA+h),to3(q,yB+h),to3(q,yB-.06));
      cquad(to3(r,yB-.06),to3(r,yB+h),to3(s,yA+h),to3(s,yA-.06));
      cquad(to3(p,yA+h),to3(q,yB+h),to3(r,yB+h),to3(s,yA+h),true);
    }
  }
  const railRun=(points,y,h=1.09)=>{for(let i=1;i<points.length;i++)flagRailing(points[i-1],points[i],y,y,h);};
  function walkBand(a,b,yA,yB,w,opts={}) {
    const {widthEnd=w,depth=.28,rails=3,key='floor',col=PAVING,edgeKey='stone',edgeCol='#ccccca',treads=0,check=true}=opts;
    const dx=unit(a,b),n=left(dx),L=len(a,b);
    function floorPt(t,s) { return offset(mix2(a,b,t),n,s*lerp(w,widthEnd,t)*.5); }
    const al=floorPt(0,-1),ar=floorPt(0,1),bl=floorPt(1,-1),br=floorPt(1,1);
    if(check)cquad(to3(al,yA),to3(bl,yB),to3(br,yB),to3(ar,yA),true);
    if(!treads) {
      quad(key,col,to3(al,yA),to3(bl,yB),to3(br,yB),to3(ar,yA),[[0,0],[L,0],[L,widthEnd],[0,w]]);
    } else {
      for(let i=0;i<treads;i++) {
        const t0=i/treads,t1=(i+1)/treads,l0=floorPt(t0,-1),r0=floorPt(t0,1),l1=floorPt(t1,-1),r1=floorPt(t1,1);
        const y0=lerp(yA,yB,t0),y=lerp(yA,yB,t1);
        const us=[[0,0],[L/treads,0],[L/treads,w],[0,w]];
        quad(key,tint(col,.89+.1*(i%2)),to3(l0,y),to3(l1,y),to3(r1,y),to3(r0,y),us,[1,.72,.72,1]);
        sheet(l0,r0,y0,y,edgeKey,tint(col,.72),null,[.55,.55,.97,.97]);
        strip(l0,r0,y-.014,y+.002,.032,'metal','#b7b0a2');
        tri(edgeKey,edgeCol,to3(l0,y0),to3(l1,y),to3(l0,y));
        tri(edgeKey,edgeCol,to3(r0,y0),to3(r1,y),to3(r0,y));
      }
    }
    for(const [a0,a1] of [[al,bl],[ar,br]]){
      quad(edgeKey,edgeCol,to3(a0,yA-depth),to3(a1,yB-depth),to3(a1,yB),to3(a0,yA),[[0,0],[L,0],[L,depth],[0,depth]],[.65,.65,1,1]);
    }
    quad(edgeKey,tint(edgeCol,.74),to3(al,yA-depth),to3(bl,yB-depth),to3(br,yB-depth),to3(ar,yA-depth),[[0,0],[L,0],[L,widthEnd],[0,w]]);
    sheet(al,ar,yA-depth,yA,edgeKey,edgeCol);sheet(bl,br,yB-depth,yB,edgeKey,edgeCol);
    if(rails&1)flagRailing(al,bl,yA,yB);
    if(rails&2)flagRailing(ar,br,yA,yB);
  }
  function stairRun(a,b,yA,yB,w,nsteps,flights=2,landing=.95,opts={}) {
    const L=len(a,b), totalSlope=L-(flights-1)*landing;
    let u=0,done=0;
    for(let k=0;k<flights;k++) {
      const next=Math.round(nsteps*(k+1)/flights), t=next-done;
      const x=u+t/nsteps*totalSlope;
      const y0=lerp(yA,yB,done/nsteps),y1=lerp(yA,yB,next/nsteps);
      walkBand(mix2(a,b,u/L),mix2(a,b,x/L),y0,y1,w,{depth:.25,col:'#9e9c98',...opts,treads:t});
      if(k<flights-1)walkBand(mix2(a,b,x/L),mix2(a,b,(x+landing)/L),y1,y1,w,{depth:.25,col:'#9e9c98',...opts});
      done=next;u=x+landing;
    }
  }
  function glassPartition(a,b,y0,y1,opts={}) {
    const {spacing=1.62, rows=1, key='glass',col='#95b9c4',steelCol='#8e9496', solid=true, thick=.067, kick=.08}=opts;
    const D=len(a,b), n=Math.max(1,Math.round(D/spacing));
    if(D<.01 || y1-y0<.01)return;
    if(key==='courtGlass'&&Math.abs(a[1]+11.674)<.015&&Math.abs(b[1]+11.674)<.015){
      windowRain.wall(a,b,y0+kick,y1,{bays:n,bars:Array.from({length:rows-1},(_,i)=>lerp(y0,y1,(i+1)/rows)),stile:thick,bar:.057,lip:.126,cover:.261,efficiency:.624});
    }
    sheet(a,b,y0,y1,key,col,null,[.77,.77,1,1]);
    if(solid)cwall(a,b,y0,y1,.10);
    for(let i=0;i<=n;i++){
      const p=mix2(a,b,i/n);
      box(p[0],(y0+y1)*.5,p[1],thick,y1-y0,thick*1.41,'metal',steelCol,rot(a,b));
    }
    if(kick>0)strip(a,b,y0,y0+kick,thick*1.65,'metal',steelCol);
    for(let i=1;i<=rows;i++){
      const h=lerp(y0,y1,i/rows);
      strip(a,b,h-.04,h+.016,thick*1.64,'metal',steelCol);
    }
  }
  const pullMetal=brushedMetal(T,materials,lightMaterial);
  const doorMats={}; const doorGeos={};
  function hingePair(a,b,y,h,label,options={}) {
    const L=len(a,b),mid=mix2(a,b,.5),yaw=rot(a,b),holder=new T.Group();
    holder.position.set(mid[0],y,mid[1]);holder.rotation.y=yaw;holder.name=label;
    group.add(holder);
    const leafWidth=L*.5-.019;
    function getDoorMaterial(glass) {
      const key=glass?'glass':label==='涵泳图书馆大门'?'anodized':'aluminium';
      if(!doorMats[key]){
        const m=new T.MeshStandardMaterial(glass?{
          color:'#8cafba',metalness:.142,roughness:.126,transparent:true,opacity:.294,depthWrite:false
        }:{color:key==='anodized'?'#414240':'#a4aaac',metalness:.57,roughness:.25});
        m.name='Hanyong · door '+key; doorMats[key]=m;materials.add(m);
        lightMaterial(m,glass?'glass':'metal',glass?.081:.211,glass?.199:.304);
      }
      return doorMats[key];
    }
    const cube=protoGeo('box');
    for(const direction of [1,-1]){
      const pivot=new T.Group();
      pivot.name=label+(direction===1?' · 左扇':' · 右扇');
      holder.add(pivot);
      pivot.position.x=-direction*L*.5;
      const center=direction*leafWidth*.5;
      const pane=new T.Mesh(cube,getDoorMaterial(true));
      pane.scale.set(leafWidth-.041,h-.016,.023);pane.position.set(center,h*.5,0);pane.renderOrder=3;pivot.add(pane);
      const elements=[];
      const add=(x,y,z,w,h,d)=>elements.push([x,y,z,w,h,d]);
      const style=label==='涵泳图书馆大门'?'hy':label==='琳恩图书馆正门'?'ly':'room';
      for(const x of [direction*.014,direction*(leafWidth-.014)])add(x,h*.5,0,style==='hy'?.021:.033,h,.046);
      for(const dy of [.062,h-.043])add(center,dy,0,leafWidth,dy<1?.102:.08,.047);
      glassPulls(T,pivot,protoGeo('cyl16'),pullMetal,direction,leafWidth,h,style,add);
      if(style==='room')add(center,1.195,0,leafWidth,.026,.029);
      if(style==='hy'){
        add(.19*direction,h-.112,0,.286,.051,.059);
        add(.34*direction,h-.144,0,.34,.013,.029);
      }
      const frame=new T.InstancedMesh(cube,getDoorMaterial(false),elements.length);
      for(let i=0;i<elements.length;i++){
        const [x,y,z,w,hh,d]=elements[i];matrix.makeScale(w,hh,d);matrix.setPosition(x,y,z);
        frame.setMatrixAt(i,matrix);
      }
      frame.castShadow=true;frame.receiveShadow=true;pivot.add(frame);
      doors.push({pivot,angle:direction*(options.angle??PI*.473),size:[leafWidth,h,.068],offset:[center,h*.5,0],label});
    }
    const [left,right]=doors.slice(-2);left.mate=right;right.mate=left;
  }
  function glassDoor(a,b,y0,y1,center,width,label,opts={}) {
    const D=len(a,b),l=mix2(a,b,(center-width*.5)/D),r=mix2(a,b,(center+width*.5)/D);
    const h=opts.height??2.5;
    glassPartition(a,l,y0,y1,opts);glassPartition(r,b,y0,y1,opts);
    if(y1-y0>h+.03)glassPartition(l,r,y0+h,y1,{...opts,rows:1,kick:.044,solid:false});
    if(opts.skipLeaf)return;
    if(label)hingePair(l,r,y0,h,label,opts);
    else {
      // Recessed open doorway, with the two glazed sliding leaves stacked
      // beside the opening rather than occupying the clear passage.
      const u=unit(a,b),n=left(u);
      for(const [p,sgn] of [[l,-1],[r,1]]) {
        const p0=offset(p,n,.064),p1=offset(p0,u,sgn*width*.49);
        sheet(p0,p1,y0+.01,y0+h,'glass','#a2bdbe');
        box(p0[0],y0+h*.5,p0[1],.024,h,.027,'metal',STEEL);
      }
    }
  }

  // Classroom closures. Each panel uses its own hinge, actor collision
  // and pull, and sweeps in the same coordinate system as the main doors.
  function roomLeaf(a,b,y,h,label,options={}){
    const {out=false,side=1,wood=false}=options;
    const direction=side,span=len(a,b),mid=mix2(a,b,.5),yaw=rot(a,b);
    const rebate=wood?.041:.021,leaf=span-2*rebate,d=wood?.045:.017;
    const holder=new T.Group(),pivot=new T.Group();
    holder.name=label+' · 门框';holder.position.set(mid[0],y,mid[1]);holder.rotation.y=yaw;
    holder.add(pivot);group.add(holder);pivot.name=label;
    pivot.position.x=-direction*leaf*.5;
    const center=direction*leaf*.5,cube=protoGeo('box');
    const metal='#9b9e9d',rim='#3d4144',fittings=[];
    const add=(x,hh,z,w,h,d,col=metal)=>fittings.push([x,hh,z,w,h,d,col]);
    function panel(key,dep,top,height,u=0){
      const material=doorMats[key];
      const pane=new T.Mesh(cube,material);
      pane.name=label+' · '+key;
      pane.scale.set(leaf-.009,height,dep);pane.position.set(center,top+height*.5,u);
      pane.renderOrder=key==='clear'?4:key==='privacy'?5:0;
      pane.castShadow=wood;pane.receiveShadow=true;
      pivot.add(pane);return pane;
    }
    function coating(key,opts,mode,L,N){
      if(doorMats[key])return;
      const m=new T.MeshStandardMaterial({name:'涵泳 · 室内门 / '+key,...opts});
      materials.add(m);lightMaterial(m,mode,L,N);doorMats[key]=m;
    }
    coating('edge',{color:'#ffffff',metalness:.637,roughness:.268},'metal',.149,.322);
    if(wood){
      coating('leaf',{color:'#ce9b65',map:mat.oak.map,roughness:.543},'oak',.213,.386);
      panel('leaf',d,.012,h-.054);
      const bolt=direction*(leaf-.101);
      for(const s of [-1,1]){
        add(bolt,1.011,s*.031,.046,.162,.024,'#9a9996');
        add(bolt,1.043,s*.059,.031,.026,.063,'#c3c3bf');
        add(bolt-.062*direction,1.043,s*.086,.156,.026,.024,'#cecac0');
        add(bolt,.981,s*.044,.02,.02,.005,'#505658');
        add(center,.094,s*(d/2+.002),leaf-.037,.128,.004,'#91887c');
      }
      for(const t of [.19,1.021,h-.165])add(0,t,out?d*.5:-d*.5,.028,.102,.036,'#b8b8b0');
      for(let i=1;i<=3;i++)add(i*direction*leaf*.25,h*.5,0,.002,h-.065,d+.002,'#8a624c');
    } else {
      coating('clear',{color:'#bed0d4',metalness:.101,roughness:.107,transparent:true,opacity:.181,depthWrite:false},'glass',.098,.154);
      coating('privacy',{color:'#b8cbcc',metalness:.052,roughness:.491,transparent:true,opacity:.806,depthWrite:false},'frost',.337,.436);
      panel('clear',d,.012,h-.019);
      panel('privacy',d+.0015,.017,(options.frost??1.124)-.017);
      for(const x of [direction*.005,direction*(leaf-.005)])add(x,h*.5,0,.009,h-.012,.021,rim);
      for(const dy of [.018,h-.018])add(center,dy,0,leaf,.029,.027,rim);
      glassPulls(T,pivot,protoGeo('cyl16'),pullMetal,direction,leaf,h,'room',add);
      add(direction*(leaf-.062),1.042,.002,.119,.078,.048,'#55575b');
    }
    const frame=new T.InstancedMesh(cube,doorMats.edge,fittings.length);
    frame.castShadow=frame.receiveShadow=true;
    for(let i=0;i<fittings.length;i++){
      const [u,v,w,l,h,d,col]=fittings[i];
      matrix.makeScale(l,h,d);matrix.setPosition(u,v,w);frame.setMatrixAt(i,matrix);
      frame.setColorAt(i,color(col));
    }
    pivot.add(frame);
    const leafBody={pivot,label,size:[leaf,h-.012,wood?.077:.048],
      offset:[center,h*.5+.006,0],angle:direction*(out?-1.547:1.547)};
    doors.push(leafBody);return leafBody;
  }
  function studyGlass(a,b,y,h,position,width,num,settings={}){
    const u=unit(a,b),n=left(u),yaw=rot(a,b),frost=settings.frost??1.142;
    const height=2.629,head=height+.002,steel='#383e3f';
    const p=t=>offset(a,u,t),s=p(position-width*.5),e=p(position+width*.5);
    const tint='#bed2d3';
    function pane(a,b,top){
      if(len(a,b)<.025)return;
      glassPartition(a,b,y+top,h,{spacing:1.19,steelCol:steel,col:'#bbd0d4',solid:top===0,thick:.022,kick:top===0?.021:.014});
      if(top===0){
        sheet(offset(a,n,.006),offset(b,n,.006),y+.015,y+frost,'frost',tint,[[0,.128],[1,.128],[1,.623],[0,.623]]);
      }
      sheet(offset(a,n,.005),offset(b,n,.005),y+head,h-.017,'frost','#cee2de',[[0,.21],[1,.21],[1,.62],[0,.62]]);
    }
    pane(a,s,0);pane(e,b,0);pane(s,e,head);
    const label=num+' 讨论间玻璃门';
    const door=roomLeaf(s,e,y,height,label,{frost});
    const sign=p(position-width*.5-.259);
    const point=(du,hh,out)=>[sign[0]+u[0]*du+n[0]*out,y+hh,sign[1]+u[1]*du+n[1]*out];
    box(...point(0,1.913,.024),.359,.153,.046,'metal','#4e4542',yaw);
    box(...point(0,1.913,.048),.352,.147,.005,'inside','#b58d5b',yaw);
    const plaque=decal('讨论间 '+num,378,155,(c,w,h)=>{
      paintRect(c,'#cc9a67',0,0,w,h);
      for(let i=0;i<70;i++){
        const t=(Math.sin(i*2237)*.5+.5)*h;
        line(c,i%2?'#8a582036':'#dea66843',0,t,w,t,.72);
      }
      paintRect(c,'#963932',1,39,121,72);
      c.textAlign='center';c.textBaseline='middle';c.font='600 49px '+cjk;c.fillStyle='#ffefdf';
      c.fillText(num,62,77,112);c.fillStyle='#392a25';c.font='600 47px '+cjk;c.fillText('讨  论  间',248,64,215);
      c.font='500 17px '+cjk;c.fillText('Group Study Room',247,109,212);
      noise(c,10,431221);
    });
    atlasPlane(...point(0,1.913,.0514),.351,.146,yaw,plaque,'#fffefe');
    studyTablet({n,u,point,num,door,yaw,y});
  }

  // A local group-study rehearsal. The real PAD, schedule and room signs
  // are based on library publications. No campus credentials are needed.
  const seminarRooms=new Map();
  let studySession=null;
  const minuteOfDay=()=>Math.floor((climate?.hour??14.5)*60)%1440;
  const hhmm=t=>[Math.floor((t%1440)/60),t%60].map(n=>('0'+n).slice(-2)).join(':');
  const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
  const accessCards={};
  function demoCredential(){
    if(!accessCards.geometry){
      const X=.04283,Y=.02687,r=.0033,s=new T.Shape();
      s.moveTo(-X+r,-Y);s.lineTo(X-r,-Y);s.quadraticCurveTo(X,-Y,X,-Y+r);
      s.lineTo(X,Y-r);s.quadraticCurveTo(X,Y,X-r,Y);s.lineTo(-X+r,Y);
      s.quadraticCurveTo(-X,Y,-X,Y-r);s.lineTo(-X,-Y+r);s.quadraticCurveTo(-X,-Y,-X+r,-Y);
      const geo=accessCards.geometry=new T.ExtrudeGeometry(s,{depth:.00137,bevelEnabled:true,bevelThickness:.00012,bevelSize:.00014,bevelSegments:2,curveSegments:4});
      geo.translate(0,0,-.000685);
      const pos=geo.getAttribute('position'),uv=geo.getAttribute('uv');
      for(let i=0;i<uv.count;i++)uv.setXY(i,.5+pos.getX(i)/.086,.5+pos.getY(i)/.054);
      const face=canvas(443,278);
      if(face){
        paintRect(face,'#fff8ee',0,0,443,278);
        paintRect(face,'#214354',0,0,443,71);
        face.font='600 29px '+cjk;face.fillStyle='#fdf8ef';face.fillText('南方科技大学图书馆',24,48);
        face.font='500 24px '+cjk;face.fillStyle='#213a43';face.fillText('读者证    ·    漫游演示',112,142);
        face.font='500 19px sans-serif';face.fillText('LIBRARY CARD',112,172);
        for(let j=0;j<68;j++)paintRect(face,'#25394a',112+j*4,191,j%3===0?3:j%4===2?1:2,42);
        paintRect(face,'#bbb096',24,123,63,48);paintRect(face,'#e0cfad',27,126,57,42);
        for(let j=1;j<4;j++)line(face,'#928368',27,126+11*j,84,126+11*j,1.46);
        paintRect(face,'#b76235',0,258,443,20);noise(face,13,92155);
      }
      const m=accessCards.material=new T.MeshStandardMaterial({map:map(face),roughness:.295,metalness:.065});
      lightMaterial(m,'plastic',.195,.375);materials.add(m);
    }
    const mesh=new T.Mesh(accessCards.geometry,accessCards.material);
    mesh.name='涵泳讨论间 · 漫游读者证';mesh.visible=false;
    const guide=new T.Object3D();guide.rotation.x=PI/2;guide.position.x=.004;guide.shoulder=V(0,0,0);
    fabric.bind(guide);mesh.add(guide);getZone('detail').add(mesh);
    const item={mesh:guide,handGuide:guide,size:[.086,.0016,.054],grasp:{kind:'sheet',two:false},name:'读者证'};
    return {mesh,guide,item};
  }
  function studyTablet({n,u,point,num,door,yaw,y}){
    const pos=world(point(0,1.527,.082)),base=V(...pos);
    const ctx=canvas(360,560),texture=map(ctx);
    const illumination=new T.MeshBasicMaterial({map:texture,color:0xd6dede,toneMapped:false});
    const state={num,door,pos,seats:[],visitors:[],board:null,phase:0,last:null};
    materials.add(illumination);seminarRooms.set(num,state);
    if(texture){texture.generateMipmaps=false;texture.minFilter=T.LinearFilter}
    const plane=new T.Mesh(new T.PlaneGeometry(.167,.26),illumination);
    plane.position.set(...point(0,1.538,.082));plane.rotation.y=yaw;
    plane.name=num+' · 门外预约屏';getZone('reading').add(plane);
    box(...point(0,1.521,.023),.142,.192,.031,'metal','#717472',yaw);
    box(...point(0,1.521,.055),.208,.337,.039,'metal','#43474b',yaw);
    box(...point(0,1.521,.077),.202,.33,.008,'inside','#22282e',yaw);
    box(...point(0,1.381,.083),.068,.009,.001,'metal','#475156',yaw);
    box(...point(0,1.675,.083),.016,.005,.001,'inside','#141b1e',yaw);
    for(let i=0;i<3;i++){
      const a=point(.011+i*.008,1.376,.084),b=point(.011+i*.008,1.364,.084);
      bar(a,b,.0016,'metal','#cacbc2',6);
    }
    // The reader and its rear cable channel are mounted to a thin
    // aluminium profile. Only the small black glass front projects out.
    box(...point(0,1.27,.015),.018,2.5,.026,'metal','#595e60',yaw);
    const display=()=>{
      if(!ctx)return;
      const m=minuteOfDay(),k=state.phase,key=m+'|'+k;
      if(key===state.last)return;state.last=key;
      const accent=['#1b6b77','#b57540','#47799f','#8a4843'][k];
      const draw=(s,x,Y,font,fill,max=313,weight=500)=>{
        ctx.font=weight+' '+font+'px '+cjk;ctx.fillStyle=fill;ctx.fillText(s,x,Y,max);
      };
      const ink='#213741',fog='#52666f';
      ctx.textAlign='left';ctx.textBaseline='middle';
      paintRect(ctx,'#ebf3f6',0,0,360,560);
      paintRect(ctx,'#163247',0,0,360,191);
      for(let j=0;j<13;j++){
        ctx.strokeStyle='#97bbce38';ctx.lineWidth=1;
        ctx.beginPath();ctx.ellipse(302,133,117,22+j*3,.41+j*.145,0,TAU);ctx.stroke();
      }
      draw('南方科技大学图书馆',20,25,16,'#eff8ff');
      draw(hhmm(m),278,25,17,'#eef6f9');
      line(ctx,'#7395a8',20,49,340,49,1);
      draw(String(num),20,114,79,'#fff',166,600);
      draw('讨论间',197,98,26,'#ebf3f7');
      draw('Group Study Room',197,129,15,'#c6dce6',152);
      paintRect(ctx,'#ffffff',16,171,328,136);
      dot(ctx,accent,41,205,7);
      draw(['空闲','等待签到','正在读卡','使用中'][k],59,204,23,accent,237,650);
      draw(k?hhmm(state.start)+'  –  '+hhmm(state.start+30):'30 分钟    ·    3 至 5 人',30,252,22,ink);
      draw(['可在屏前体验预约','请在 15 分钟内刷卡','请稍候','读者证已签到'][k],30,284,15,fog);
      draw('讨论间设备',24,344,19,ink);
      draw('互动一体机   /   电子白板',24,380,17,fog);
      line(ctx,'#c4d3de',24,404,336,404,1.5);
      draw('演示场次只在本次漫游中生效',24,431,16,'#576c73');
      paintRect(ctx,accent,19,460,322,69);
      ctx.textAlign='center';
      draw(['按 E 模拟预约','请感应漫游读者证','感应中','按 E 结束讨论'][k],180,495,23,'#fff',294,570);
      texture.needsUpdate=true;
    };
    function collect(p,on){
      const walkers=campusData.walkers;
      if(!walkers?.readers)return;
      const readers=walkers.readers;
      if(on){
        // Two demo partners use vacant chairs. Seats occupied by a
        // visitor, including the player's own, always take precedence.
        for(const idx of [2,1,3,0]){
          const place=state.seats[idx];
          if(!place||place===p?.seat||place.occupied||readers.some(v=>v.place===place))continue;
          const {x,y,z,a}=place,gen=classRng(num*392817+idx*4711);
          const companion={x,y,z,place,yaw:PI-a,id:-1,key:612483+num*10+idx,active:0,seed:gen(),
            reading:false,standing:false,activity:'sit',type:[5,2,0,3,4][Math.floor(gen()*5)],
            width:.966+gen()*.067,scale:.902+gen()*.043};
          state.visitors.push(companion);readers.push(companion);
          if(state.visitors.length===2)break;
        }
      }else{
        for(const v of state.visitors){const j=readers.indexOf(v);if(j>=0)readers.splice(j,1)}
        state.visitors.length=0;
      }
      if(p?.feet)walkers.choose(p.feet);
    }
    let age=0,credential=null,visitor=null;
    function release(){
      if(!credential)return;
      credential.mesh.visible=false;
      if(visitor?.autoCard===credential.item)visitor.autoCard=null;
      visitor=null;
    }
    function close(p){
      release();collect(p,false);state.phase=0;display();
      if(studySession===state)studySession=null;
    }
    function pose(t,cam){
      const {mesh,guide}=credential;
      const dx=Math.cos(visitor.yaw),dz=Math.sin(visitor.yaw);
      const right=V(.181*dx,-.185,.181*dz),w=V(...world(point(.015,1.419,.121)));
      const approach=V(.092*dx+.319*dz,-.278,.092*dz-.319*dx);
      const eye=cam.position;
      const A=approach.add(eye).lerp(w,t);
      A.y+=.044*Math.sin(t*PI);
      const [x,z]=worldCoord(A.x,A.z);
      mesh.position.set(x,A.y-ground,z);
      mesh.rotation.set(-.63*(1-t),yaw-.477+.063*t,.216*(1-t),'YXZ');
      mesh.visible=true;
      // The fingertips settle as the generic sheet grip closes.
      guide.position.z=-.000284*(1-ease((age-.014)/.12));
      const S=V(.181,-.185,-.018).applyQuaternion(cam.quaternion);
      const K=V(.119,-.011,-.019).applyQuaternion(mesh.quaternion).applyAxisAngle(V(0,1,0),yaw0);
      const arm=K.add(A).sub(eye).sub(right),L=Math.max(.01,arm.length());
      const more=Math.max(0,L-.495);
      guide.shoulder.copy(right).sub(S).addScaledVector(arm,Math.min(.273,more*more/(more+.023))/L);
    }
    const valid=p=>{
      const feet=p?.feet;
      if(!feet||p.held||p.game||p.bus||p.bike||Math.abs(feet.y+1.527-pos[1])>.33)return false;
      const x=feet.x-base.x,z=feet.z-base.z,head=yaw0+yaw;
      return x*Math.sin(head)+z*Math.cos(head)>.001;
    };
    const near=p=>{
      if(!valid(p))return false;
      const S=p.feet.clone().add(V(.181*Math.cos(p.yaw),p.eye-.185,.181*Math.sin(p.yaw)));
      const W=V(.119,-.011,-.019).applyAxisAngle(V(0,1,0),yaw0+yaw-.414).add(V(...world(point(.015,1.419,.121))));
      return W.distanceTo(S)<.773&&Math.hypot(p.feet.x-pos[0],p.feet.z-pos[2])<.847;
    };
    interact.push({pos,reach:1.917,study:state,
      when:p=>valid(p)&&p.lookDirection&&p.lookDirection().dot(V(...pos).sub(p.feet).sub(V(0,p.eye,0)).normalize())>.976,
      label:()=>[num+' 讨论间 · 模拟预约',num+' 讨论间 · 感应读者证','正在感应读者证',num+' 讨论间 · 结束讨论'][state.phase],
      action(p){
        if(state.phase===3){close(p);return num+' 讨论已结束，座位已释放。'}
        if(state.phase===2)return;
        if(state.phase===1){
          if(!near(p))return '请走近门旁屏幕，再按 E 感应读者证。';
          credential??=demoCredential();
          visitor=p;p.autoCard=credential.item;age=0;state.phase=2;display();
          return '感应读者证中。';
        }
        if(studySession)studySession.close(p);
        studySession=state;state.start=minuteOfDay();state.phase=1;collect(p,true);display();
        return '已模拟预约 '+num+' 讨论间。请走近门旁屏幕，按 E 刷卡签到。';
      }
    });
    state.close=close;state.draw=display;
    state.move=(dt,cam,p)=>{
      if(state.phase&&((minuteOfDay()-state.start+1440)%1440>=(state.phase===3?30:15))){close(p);return}
      if(visitor){
        if(!near(visitor)||visitor.autoCard!==credential.item||visitor.seat){
          release();if(state.phase===2)state.phase=1;
        }else{
          age+=dt;
          const travel=ease(age/.419)*(1-ease((age-.696)/.422));
          pose(travel,cam);
          if(age>.492&&state.phase===2){
            state.phase=3;
            if(!door.open)visitor.world?.toggle(door);
          }
          if(age>=1.12)release();
        }
      }
      if(cam.position.distanceToSquared(base)<177)display();
    };
    display();
  }

  function seminarBoard(num,x,y,z){
    const room=seminarRooms.get(num);
    room.seats=seating.slice(-4);
    const w=1.559,h=.877,b=y+1.493;
    const shade='#282f35',base='#555961',white='#dbe2e1';
    box(x,b,z,1.657,.993,.075,'metal',base);
    box(x,b+.004,z+.037,1.644,.966,.023,'inside',shade);
    box(x,b,z+.053,w,h,.012,'screen',white);
    box(x,b-.473,z+.06,1.652,.041,.026,'metal','#404347');
    for(const s of [-1,1]){
      for(let j=0;j<18;j++){
        box(x+s*(.771-.009*j),b-.471,z+.074,.005,.009,.003,'inside','#252829');
      }
      box(x+s*.281,b-.535,z+.021,.051,.112,.032,'metal','#646965');
      box(x+s*.281,b-.535,z+.044,.035,.013,.028,'inside','#1e272a');
    }
    box(x+.58,b-.474,z+.075,.021,.006,.004,'screen','#91c8bc');
    box(x,b+.5,z+.018,.116,.034,.053,'inside',shade);
    box(x,b+.499,z+.047,.014,.014,.007,'glass','#374953');
    box(x,b-.551,z+.092,1.229,.027,.134,'metal','#939694');
    for(let i=0;i<2;i++){
      const a=[x+i*.202-.541,b-.528,z+.118],c=[a[0]+.149,a[1],a[2]];
      bar(a,c,.009,'inside',shade,10);
      bar([c[0]-.012,c[1],c[2]],c,.0093,'inside',i?'#b6472c':'#377a96',10);
    }
    const panel=new T.Group();panel.name=num+' · 互动一体机';getZone('reading').add(panel);
    const idle=canvas(960,540);
    if(idle){
      const grad=idle.createLinearGradient(0,0,960,540);
      grad.addColorStop(0,'#1e3d52');grad.addColorStop(1,'#337d8c');
      paintRect(idle,grad,0,0,960,540);
      idle.strokeStyle='#a4d3d44f';idle.lineWidth=1.67;
      for(let k=0;k<24;k++){
        idle.beginPath();idle.ellipse(757,245,142,267-k*6,.117*k,0,TAU);idle.stroke();
      }
      line(idle,'#87aeb04a',54,103,907,103,2);
      idle.fillStyle='#edf7f4';idle.textAlign='left';
      idle.font='500 27px '+cjk;idle.fillText('南方科技大学图书馆    /    涵泳',54,72);
      idle.font='500 61px '+cjk;idle.fillText(num+'  讨论间',54,258);
      idle.font='500 23px '+cjk;idle.fillText('GROUP STUDY ROOM',57,309);
      paintRect(idle,'#17435a',51,403,336,78);
      idle.fillStyle='#f0f6f8';idle.font='500 28px '+cjk;idle.fillText('按 E 开始使用白板',78,452);
      noise(idle,8,31715);
    }
    const m=new T.MeshBasicMaterial({color:0xe7e9e9,map:map(idle),toneMapped:false});
    materials.add(m);
    const welcome=new T.Mesh(new T.PlaneGeometry(w,h),m);
    welcome.position.set(x,b,z+.061);panel.add(welcome);
    const store={wall:panel,tag:'涵泳 '+num,a:0,l:(x,z,y)=>[x,y,z],
      board:{x,y:b,z:z+.064,width:w,height:h,chalk:false}};
    const pos=world([x,b,z+.064]);
    room.board=store;room.display=welcome;
    interact.push({pos,whiteboard:room,reach:2.917,label:num+' 讨论间 · 使用白板',
      when(p){
        const [px,pz]=worldCoord(p.feet.x,p.feet.z);
        return Math.abs(px-x)<1.732&&pz>z+.073&&pz<z+3.003;
      },
      action(){
        campusData.ui?.writeBoard?.(store);
        const ink=store.board.ink;
        if(!ink)return;
        textures.add(ink.map);welcome.visible=false;
        if(panel.children[1])panel.children[1].renderOrder=2;
      }});
  }

  // Supporting piers, floor-to-ceiling transoms, blinds and framed doors.
  function pier(x,z,bottom,top,w=.61,d=.61,col=MARBLE){
    const poly=rect(x-w*.5,z-d*.5,x+w*.5,z+d*.5);
    rim(poly,bottom,top,'clad',col);
    flat(poly,top,'stone',col);
    if(top-bottom>.8){
      box(x,bottom+.055,z,w+.024,.11,d+.024,'stone','#938f87');
      box(x,top-.021,z,w+.018,.042,d+.018,'stone',tint(col,.72));
    }
    collider(x,(top+bottom)*.5,z,w,top-bottom,d);
  }
  function facade(a,b,y0,y1,opt={}){
    const {bays=Math.max(1,Math.round(len(a,b)/1.112)),bars=[1.12,3.09,3.72],depth=.125,
      stile=.065,pane='courtGlass',sill=.124,fin=0,privacy=0,opening=false,blind=0,solid=true,col=SEALED,glaze='#7e9fac'}=opt;
    const d=len(a,b),u=unit(a,b),n=left(u),yaw=rot(a,b);if(d<=0)return;
    const pos=(i,v=0)=>offset(offset(a,u,d*i/bays),n,v);
    const h0=y0+sill;
    if((pane==='courtGlass'||pane==='shadeGlass')&&!(Math.abs(a[0]-7.507)<.02&&Math.abs(b[0]-7.507)<.02)){
      const lowerWest=y0<4.5&&a[0]<-2.9&&b[0]<-2.9&&Math.abs(a[0]-b[0])<.02;
      const east=y0<4.5&&a[0]>18.67&&b[0]>18.67;
      windowRain.wall(a,b,h0,y1,{bays,bars:bars.map(t=>y0+t),stile,bar:.059,
        lip:.112,cover:lowerWest?3.37:east?.52:.37,efficiency:lowerWest?.276:.612});
    }
    sheet(a,b,h0,y1,pane,glaze,null,[.82,.82,1,1]);
    if(sill>0)strip(a,b,y0,h0,depth+.036,'metal',col);
    if(solid)cwall(a,b,y0,y1,.10);
    for(const h of [...bars,y1-y0-.038]){
      if(y0+h>h0&&y0+h<y1)strip(a,b,y0+h-.029,y0+h+.029,depth,'metal',col);
    }
    for(let i=0;i<=bays;i++){
      const p=pos(i);
      box(p[0],(y0+y1)/2,p[1],stile,y1-y0,depth+.043,'metal',col,yaw);
      if(fin){
        const q=pos(i,.5*fin);
        box(q[0],(y0+y1)/2,q[1],stile+.021,y1-y0,depth+fin,'metal',tint(col,1.28),yaw);
        const c=pos(i,fin+.5*depth);
        box(c[0],(y0+y1)/2,c[1],stile+.008,y1-y0,.018,'aluminium','#7a7d7b',yaw);
      }
      if(i===bays)break;
      if(privacy>0){
        sheet(pos(i,-.025),pos(i+1,-.025),y0,y0+privacy,'frost','#bccdd0',IDENTITY_UV);
      }
      if(opening>0&&i%opening===0) {
        const hh=opt.study?1.107:Math.min(2.21,y1-y0-.3),ho=opt.study?2.176:Math.min(3.11,y1-y0-.076);
        for(let a of [hh,ho])strip(pos(i),pos(i+1),y0+a-.018,y0+a+.018,depth+.026,'metal',col);
        for(let t of [i+.058,i+.942]){
          const q=pos(t);
          box(q[0],y0+(hh+ho)*.5,q[1],.028,ho-hh,depth+.028,'metal',col,yaw);
        }
        const handle=pos(i+.5,-depth*.6);
        box(handle[0],y0+hh-.024,handle[1],.15,.036,.053,'metal',CHARCOAL,yaw);
      }
      if(blind>0&&random()<blind){
        const drop=pick([.8,1.3,1.8,2.8,3.61]),v=-depth*.5-.108;
        if(opt.power)continue;
        const p0=pos(i+.009,v),p1=pos(i+.991,v);
        sheet(p0,p1,y1-drop,y1-.056,'cloth','#e7e4dc',IDENTITY_UV,[.82,.82,.94,.94]);
        strip(p0,p1,y1-drop-.011,y1-drop+.02,.025,'aluminium','#afa89b');
        bar(to3(p0,y1-.042),to3(p1,y1-.042),.052,'metal','#c4c0bc',10);
      }
    }
  }
  function wallDoor(a,b,y0,y1,center,width,opts={}){
    const {h=2.47,key='oak',col=MAPLE,w=.138,open=true,sign='',sub='',flank=1,shade='#685e55'}=opts;
    const u=unit(a,b),n=left(u),p=offset(a,u,center-width*.5),q=offset(a,u,center+width*.5),yaw=rot(a,b);
    if(center-width*.5>.01)wall(a,p,y0,y1,w,key,col,true,{trim:true});
    if(len(a,b)-center-width*.5>.01)wall(q,b,y0,y1,w,key,col,true,{trim:true});
    wall(p,q,y0+h,y1,w,key,col,false);
    for(const r of [p,q])box(r[0],y0+h*.5,r[1],.068,h,w+.046,'metal',shade,yaw);
    strip(p,q,y0+h-.051,y0+h+.021,w+.046,'metal',shade);
    if(opts.move)roomLeaf(p,q,y0,h,opts.move,{wood:true,side:opts.side??1,out:opts.out??false});
    if(!open){
      wall(p,q,y0,y0+h-.04,w-.026,'oak',tint(col,.864),true,{gain:[.86,.86,1,1]});
      const m=offset(q,u,-.156),r=offset(m,n,w*.5+.023);
      box(r[0],y0+1.025,r[1],.082,.251,.025,'metal',STEEL,yaw);
      const s=offset(r,n,.055);
      box(s[0],y0+1.038,s[1],.188,.034,.054,'metal',STEEL,yaw);
    }
    if(sign){
      const r=offset(mix2(p,q,.5),n,w*.5+.018);
      textAt(sign,r[0],y0+h+.222,r[1],Math.max(width*.86,1.05),.258,yaw,'#ffffff',{bg:'#857363',sub,px:51});
    }
  }
  function frostedRoom(a,b,y,h,position,width,sign,opts={}){
    const room=Number.parseInt(sign);
    if(room)return studyGlass(a,b,y,h,position,width,room,opts);
    const {label='',frost=.97,sub='',s=1.12,def=IRON}=opts;
    glassDoor(a,b,y,h,position,width,label,{spacing:s,steelCol:def,col:'#789ca6',height:2.65,kick:.052,rows:1,thick:.034,skipLeaf:opts.single});
    if(opts.single)roomLeaf(mix2(a,b,(position-width*.5)/len(a,b)),mix2(a,b,(position+width*.5)/len(a,b)),y,2.65,opts.single,{frost});
    const u=unit(a,b),n=left(u),yaw=rot(a,b);
    const l=offset(a,u,position-width*.5),r=offset(a,u,position+width*.5);
    for(const [p,q] of [[a,l],[r,b]]) {
      if(len(p,q)<.12)continue;
      sheet(offset(p,n,.011),offset(q,n,.011),y+.016,y+frost,'frost','#cfe0e0',[[0,.11],[1,.11],[1,.65],[0,.65]]);
      strip(p,q,y+frost-.036,y+frost,.028,'metal','#c2c8c8');
      sheet(p,q,y+2.593,y+2.921,'inside','#e6dbcb');
    }
    if(sign){
      const c=offset(mix2(l,r,.5),n,.065);
      box(c[0],y+2.783,c[1],Math.max(1.04,width*.96),.252,.093,'inside','#98734d',yaw);
      const p=offset(c,n,.048);
      textAt(sign,p[0],y+2.783,p[1],Math.max(.95,width*.92),.214,yaw,'#ffffff',{sub,px:50});
    }
  }
  function guard(a,b,y0,y1,h=1.05,key='metal',col=SEALED,opt={}){
    const {step=.121,topW=.053,postSpacing=1.39,solid=true,wood=false}=opt;
    const n=Math.max(1,Math.round(len(a,b)/postSpacing)),v=left(unit(a,b)),yaw=rot(a,b);
    const ny=topW*.57;
    beam(to3(a,y0+h),to3(b,y1+h),.046,topW,key,col);
    beam(to3(a,y0+.092),to3(b,y1+.092),.041,.041,key,col);
    for(let i=0;i<=n;i++){
      const p=mix2(a,b,i/n),y=lerp(y0,y1,i/n);
      box(p[0],y+(h-.038)*.5,p[1],.048,h+.025,.055,key,col,yaw);
      if(i===n)continue;
      const k=Math.round(len(a,b)/n/step);
      for(let j=1;j<k;j++){
        const t=(i+j/k)/n,r=mix2(a,b,t),yy=lerp(y0,y1,t);
        box(r[0],yy+(h+.086)*.5,r[1],.018,h-.073,.024,key,col,yaw);
      }
    }
    if(solid){
      for(const sign of [-1,1]){
        const A=offset(a,v,ny*sign),B=offset(b,v,ny*sign);
        cquad(to3(A,y0-.07),to3(A,y0+h),to3(B,y1+h),to3(B,y1-.07));
      }
      cquad(to3(offset(a,v,-ny),y0+h),to3(offset(a,v,ny),y0+h),to3(offset(b,v,ny),y1+h),to3(offset(b,v,-ny),y1+h),true);
    }
  }

  // The two public levels share a podium with Residence 7, which explains
  // the apparent mismatch between the rectangular roof outline and the plan.
  const OUTER=[[-2.995,-16.09],[5.84,-16.09],[5.84,-23.49],[26.93,-23.49],[26.93,-10.12],[18.98,-10.12],[18.98,14.37],[-2.995,14.37]];
  const UPPER=rect(-6.47,-11.77,18.98,14.37);
  const ELEV=rect(9.46,4.67,11.91,6.91),LIFT_P=world([10.685,F1,5.79]);
  const lifts=[{x:LIFT_P[0],z:LIFT_P[2],yaw:yaw0+PI,width:2.45,depth:2.24,levels:[ground+F1,ground+F2],
    label:'涵泳图书馆电梯',floorNames:['1F 阶梯阅览区','2F 安静学习区']}];
  const stairWest=.67,stairEast=7.43,stairStart=-4.09,stairEnd=5.96;
  const parapet=[[stairWest,stairEnd],[stairWest,-3.924]];
  for(let j=1;j<=15;j++){
    const t=PI+j*PI/30;
    parapet.push([2.092+1.422*Math.cos(t),-3.924+1.422*Math.sin(t)]);
  }
  parapet.push([stairEast,-6.018],[stairEast,stairEnd]);
  inZone('shell',()=>{
    slab(OUTER,F1,.38,'parquet','#eac08e','stone',POST,[ELEV]);
    slab(UPPER,F2,F2-LOW,'carpet','#b6b0a9','inside',PAINT,[parapet,ELEV]);
    slab([[-2.995,-11.77],[-2.995,-16.09],[5.84,-16.09],[5.84,-23.49],[26.93,-23.49],[26.93,-10.12],[18.98,-10.12],[18.98,-11.77]],F2,F2-LOW,'floor','#aaaba9','inside',PAINT);
    slab([[-6.47,-11.77],[18.98,-11.77],[18.98,7.021],[12.39,7.021],[12.39,14.37],[-6.47,14.37]],ROOF,ROOF-HIGH,'floor','#adaca6','inside',PAINT);
    slab(rect(-6.47,-16.09,-2.995,-11.77),F2,F2-LOW,'floor','#acaca8','inside',PAINT);
    // Recessed west curtain wall. Double doors open onto the covered arcade.
    const front= -2.94, topFrost=3.66;
    const shade=mat.shadeGlass=mat.courtGlass.clone();
    shade.name='Hanyong · drop behind fins';
    materials.add(shade); lightMaterial(shade,'courtGlass',.039,.148);
    facade([front,-11.77],[front,-9.564],F1,LOW,{bays:2,privacy:topFrost,opening:3});
    facade([front,-7.135],[front,14.3],F1,LOW,{bays:19,privacy:topFrost,opening:4});
    hingePair([front,-9.564],[front,-7.135],F1,2.527,'涵泳图书馆大门',{angle:-1.482});
    strip([front,-9.564],[front,-7.135],F1+2.52,F1+3.025,.20,'oak','#a65e3c',true);
    facade([front,-9.564],[front,-7.135],F1+3.024,LOW,{bays:2,bars:[.68],sill:.035});
    textAt('涵 泳 图 书 馆',front-.141,F1+2.768,-8.349,2.014,.304,-PI/2,'#312f2a',{depth:.033,px:97,weight:700});
    facade([-6.31,-11.72],[-6.31,14.33],F2,HIGH,{bays:24,bars:[1.08,3.07,3.81],fin:.26,opening:3,blind:.26,power:true,study:true});
    facade([-2.94,14.31],[11.95,14.31],F1,LOW,{bays:13,bars:[1.1,3.04,3.72],blind:.35,opening:4,pane:'shadeGlass'});
    wall([11.95,14.31],[13.02,14.31],F1,LOW,.24,'clad',MARBLE);
    facade([13.02,14.31],[18.91,14.31],F1,LOW,{bays:5,opening:4,blind:.31,pane:'shadeGlass'});
    facade([-6.28,14.29],[11.977,14.29],F2,HIGH,{bays:16,opening:3,fin:.177,blind:.14,pane:'shadeGlass'});
    facade([12.35,6.97],[18.95,6.97],F2,HIGH,{bays:6,opening:3,privacy:2.7});
    // North outlook, high-level outdoor terrace and winter garden entrance.
    glassDoor([6.8,-11.674],[-6.328,-11.674],F2,HIGH,8.186,2.13,'北露台玻璃门',{spacing:1.126,steelCol:SEALED,rows:2,key:'courtGlass',height:2.73});
    wall([6.8,-11.68],[18.95,-11.68],F2,HIGH,.18,'clad',MARBLE);
    wall([18.91,-11.68],[18.91,6.93],F2,HIGH,.19,'clad',MARBLE);
    wall([18.91,-10.12],[18.91,-6.23],F1,LOW,.18,'clad',MARBLE);
    facade([18.915,.81],[18.915,-6.23],F1,LOW,{bays:6,opening:3,blind:.37,power:true});
    wall([18.91,.81],[18.91,8.97],F1,LOW,.18,'clad',MARBLE);
    facade([18.914,14.29],[18.914,8.97],F1,LOW,{bays:5,opening:3,blind:.16});
    // One-storey service and faculty wing behind the north terrace.
    wall([-2.94,-11.77],[-2.94,-16.041],F1,LOW,.152,'clad',MARBLE);
    facade([.476,-16.03],[-2.94,-16.03],F1,LOW,{bays:3,privacy:2.69});
    wall([.476,-16.049],[5.88,-16.049],F1,LOW,.159,'clad',MARBLE);
    wall([5.908,-16.03],[5.908,-23.42],F1,LOW,.156,'clad',MARBLE);
    facade([18.992,-23.416],[5.908,-23.416],F1,LOW,{bays:11,opening:3,blind:.42});
    wall([18.992,-23.416],[26.89,-23.416],F1,LOW,.168,'clad',MARBLE);
    wall([26.89,-23.416],[26.89,-10.19],F1,LOW,.165,'clad',MARBLE);
    wall([18.96,-10.19],[26.89,-10.19],F1,LOW,.146,'clad',MARBLE);
    wall([-6.47,-16.04],[5.91,-16.04],F2,F2+1.164,.14,'clad',MARBLE);
    wall([-6.47,-16.04],[-6.47,-11.75],F2,F2+1.164,.14,'clad',MARBLE);
    wall([5.92,-16.04],[5.92,-11.75],F2,F2+1.164,.14,'clad',MARBLE);
    for(const [a,b] of [[[-6.5,-11.77],[-6.5,14.4]],[[-6.51,14.4],[19.03,14.4]],[[19.03,14.4],[19.03,6.93]],[[-6.51,-11.75],[7.41,-11.75]]]){
      wall(a,b,ROOF-.73,ROOF+.468,.231,'clad',MARBLE);
      strip(a,b,ROOF+.464,ROOF+.526,.253,'metal','#a4a49d');
    }
    for(const [a,b] of [[[-6.49,-16.12],[-6.49,20.97]],[[-6.49,14.41],[12.46,14.41]],[[-6.48,-16.09],[6.11,-16.09]]]){
      wall(a,b,LOW-.074,F2+.23,.214,'clad',MARBLE,false);
    }
    for(const z of [-11.723,-4.085,1.305,7.805,14.305]){
      pier(-5.71,z,-.22,LOW,.534,.568);
      wall([-6.39,z],[-2.954,z],LOW-.188,LOW,.437,'stone','#dfdcd3',false);
    }
    for(const z of [-11.7,-5.18,1.314,7.803,14.304]) {
      if(z>10)continue;
      if(z>6)continue;
      for(const x of [7.57,18.773]){
        if(x<9&&z>-6&&z<6)continue;
        pier(x,z,x<9?F2:F1,HIGH,.492,.488,'#f3ebdf');
      }
    }
    for(const x of [.564,7.427,12.39,18.77]){
      if(x===18.77)continue;
      pier(x,14.24,F1,HIGH,.38,.38,PAINT);
    }
    for(const [a,b] of [[[7.53,7.21],[7.53,-11.72]],[[7.53,7.21],[18.98,7.21]]]){
      strip(a,b,HIGH-.18,HIGH,.366,'inside','#eeeadd');
    }
  });

  // The chairs use a small filleted-ring mesh instead of a cube. All identical
  // frames and cushions share geometry and draw calls.
  function seatGeo(back=false) {
    const positions=[],indices=[],uv=[],colors=[];
    const ring=[[-.38,-.50],[.38,-.5],[.5,-.38],[.5,.38],[.38,.5],[-.38,.5],[-.5,.38],[-.5,-.38]];
    for (const [y,k,f] of [[-.5,.87,.67],[-.22,1,.86],[.26,1,.96],[.5,.90,1]]){
      for (const [x,z] of ring) {
        const dx=x*k*(back?.98+.04*z:1),dz=z*k;
        positions.push(dx,y+(back?.11*(1-x*x*4):.01*(x*x+z*z)),dz);
        uv.push(x+.5,z+.5);colors.push(f,f,f);
      }
    }
    for(let r=0;r<3;r++)for(let i=0;i<8;i++) {
      const a=8*r+i,b=8*r+(i+1)%8;
      indices.push(a,a+8,b+8,a,b+8,b);
    }
    for(let i=1;i<7;i++)indices.push(0,i,i+1,24,25+i,24+i);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3)); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g;
  }
  function seatMarker(x,y,z,yaw,label,floor,manual) {
    const p=world([x,y,z]); seating.push({x:p[0],y:p[1],z:p[2],a:-yaw-yaw0,label,scope:getZone(zone)});
    return postures.mark(seating.at(-1),x,z,yaw,floor,manual);
  }
  function chair(x,y,z,yaw=0,options={}) {
    const {cushion='#81868a',frame='#cca779',type='desk',label='坐在阅览椅上',mark=true,solid=true}=options;
    const lounge=type==='lounge',stool=type==='stool',slim=type==='lecture',side=type==='pc';
    const p=(dx,dz)=>local(x,z,yaw,dx,dz);
    const width=lounge?.738:stool?.56:slim?.412:.451,deep=lounge?.642:stool?.57:.449;
    const height=stool?.412:lounge?.439:.456;
    if(stool) {
      stamp('ball','inside',cushion,x,y+.267,z,.291,.207,.291,yaw);
      for(let a of [0,2.09,4.18])box(x+Math.cos(a)*.172,y+.063,z+Math.sin(a)*.172,.023,.126,.032,'metal','#72736e',a);
    } else {
      stamp('seat','inside',cushion,x,y+height-.057,z,width,.105,deep,yaw,.011);
      const b=p(0,deep*.459);
      stamp('back','inside',cushion,b[0],y+height+(lounge?.158:.164),b[1],width*.962,lounge?.156:.08,lounge?.464:slim?.31:.409,yaw,-PI/2+(lounge?.26:.111));
      if(lounge) {
        for(const dir of [-1,1]){
          const t=p(dir*width*.47,.008);
          stamp('seat','inside',cushion,t[0],y+.472,t[1],.118,.269,.624,yaw,.145,dir*-.49);
        }
        cylinder(x,y+.195,z,.031,.3,'metal','#787472',false,8);
        for(let a=0;a<4;a++) {
          const b=p(.299*Math.cos(a*PI*.5+.78),.299*Math.sin(a*PI*.5+.78));
          beam([x,y+.067,z],[b[0],y+.014,b[1]],.023,.037,'metal','#8a8780');
        }
      } else if(slim) {
        for(const dir of [-1,1]) {
          const t=p(.166*dir,0);box(t[0],y+.214,t[1],.044,.43,.058,'metal','#5b5752',yaw);
        }
      } else {
        const key=side?'metal':'inside';
        box(x,y+.386,z,width*.91,.051,deep*.91,key,frame,yaw);
        for(const dx of [-.195,.195]) {
          const a=p(dx,-.186),b=p(dx,.182);
          box(a[0],y+.19,a[1],.033,.389,.036,key,frame,yaw);
          box(b[0],y+.312,b[1],.031,.635,.041,key,frame,yaw,-.045);
          if(side){
            const p0=p(dx,-.027);
            box(p0[0],y+.609,p0[1],.032,.025,.387,key,frame,yaw);
          }
        }
      }
    }
    shadow(x,y,z,width*1.79,deep*1.95,yaw);
    if(mark)seatMarker(x,y+height,z,yaw,label,y);
    if(solid)collider(x,y+.344,z,width*.985,.686,deep*1.08,yaw);
  }
  function table(x,y,z,yaw,w,d=1.31,{color:coat='#f2f2ef',wood=false,ports=true,screen=false,solid=true,leg='#e9e9e3'}={}) {
    postures.rectangle(x,z,yaw,w,d,y+.636,y+.7565);
    const p=(u,v)=>local(x,z,yaw,u,v);
    box(x,y+.725,z,w,.063,d,wood?'oak':'inside',coat,yaw);
    box(x,y+.66,z,w-.069,.048,d-.08,'metal',leg,yaw);
    for(const dir of [-1,1])for(const side of [-1,1]){
      const q=p(dir*(w/2-.072),side*(d/2-.066));
      box(q[0],y+.329,q[1],.066,.662,.066,'metal',leg,yaw);
      box(q[0],y+.011,q[1],.068,.02,.069,'metal','#5a5b58',yaw);
    }
    if(ports) {
      const n=Math.max(1,Math.floor(w/1.5));
      for(let k=0;k<n;k++){
        const q=p(((k+.5)/n-.5)*w,d*.116);
        box(q[0],y+.758,q[1],.225,.007,.108,'metal','#666968',yaw);
        const r=p(((k+.5)/n-.5)*w-.025,d*.116);
        box(r[0],y+.763,r[1],.157,.006,.10,'metal','#c2c2be',yaw);
      }
    }
    if(screen){
      box(x,y+.927,z,w-.045,.34,.03,'inside','#dee0de',yaw);
      for(const a of [-1,1]){
        const q=p(a*(w*.5-.058),0);box(q[0],y+.942,q[1],.032,.39,.058,'metal','#a2a9ab',yaw);
      }
    }
    if(solid)collider(x,y+.378,z,w,.756,d,yaw);
    shadow(x,y,z,w*1.31,d*1.61,yaw,.85);
  }
  function station(x,y,z,cols=2,yaw=0,options={}) {
    const {mode='desk',both=true,step=.93,divider=false,side=1,props=true}=options;
    const p=(u,v)=>local(x,z,yaw,u,v);
    const d=both?1.29:.695,w=step*cols,dist=d*.5+.189;
    table(x,y,z,yaw,w,d,{screen:divider,ports:mode!=='pc',...options});
    const pc=mode==='pc';
    for(let n=0;n<cols;n++)for(const s of both?[-1,1]:[side]){
      const u=((n+.5)/cols-.5)*w,q=p(u,dist*s+rand(-.045,.077));
      const a=yaw+(s<0?PI:0);
      chair(q[0],y,q[1],a+rand(-.032,.032),{type:pc?'pc':'desk',cushion:pc?'#c3b799':pick(['#79828a','#777e83','#727b82','#868c92']),frame:pc?'#939899':'#d2b183',label:pc?'坐在电脑前':'坐在阅览椅上'});
      if(pc){
        const M=p(u,s*(both?.227:-.067));desktop(M[0],y+.76,M[1],a);
      } else if(props&&random()<.114) {
        const A=p(u,s*(both?.31:.03));
        deskBook(A[0],y+.757,A[1],a+rand(-.32,.32));
      }
    }
  }
  function desktop(x,y,z,yaw) {
    const p=(dx,dz)=>local(x,z,yaw,dx,dz);
    box(x,y+.016,z,.255,.032,.137,'metal','#45494a',yaw);
    box(x,y+.154,z,.05,.277,.053,'metal','#595e5f',yaw);
    box(x,y+.318,z,.512,.326,.048,'inside','#30373c',yaw);
    const sc=p(0,.026),KB=p(-.015,.246),M=p(.232,.247);
    const uv=decal('catalog',334,195,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#163c4c');g.addColorStop(1,'#237676');
      paintRect(c,g,0,0,w,h);paintRect(c,'#ffffffed',0,0,w,25);
      c.fillStyle='#1b514b';c.font='600 10px '+cjk;c.fillText('南方科技大学图书馆    SUSTech Library',10,16);
      c.textAlign='center';c.fillStyle='#fff';c.font='500 15px '+cjk;c.fillText('馆 藏 检 索',w*.5,84);
      paintRect(c,'#f7f7f7',41,99,199,18);paintRect(c,'#fa905b',240,99,51,18);
      c.font='500 10px '+cjk;c.fillText('检索',265,112);
      line(c,'#83c3cf',82,143,249,143,.8);
    });
    atlasPlane(sc[0],y+.322,sc[1],.474,.281,yaw,uv);
    box(KB[0],y+.015,KB[1],.359,.022,.129,'inside','#46494b',yaw);
    stamp('ball','inside','#585756',M[0],y+.018,M[1],.033,.022,.061,yaw);
  }
  function roundStation(x,y,z,n=4,r=.78,options={}) {
    postures.round(x,z,r,y+.694,y+.754);
    cylinder(x,y+.724,z,r,.06,'inside','#fbfaf6',false,24);
    cylinder(x,y+.349,z,.054,.70,'metal','#626363',false,9);
    cylinder(x,y+.016,z,r*.51,.033,'metal','#959791',false,12);
    shadow(x,y,z,r*2.68,r*2.68);
    collider(x,y+.377,z,r*1.77,.754,r*1.77);
    for(let i=0;i<n;i++) {
      const a=TAU*i/n+(options.angle??.71);
      chair(x+Math.sin(a)*(r+.19),y,z+Math.cos(a)*(r+.19),a,options);
    }
  }
  const coverWords=editions.map(b=>b[0]);
  function coverUV(i) {
    const n=i%coverWords.length;
    return decal('cover'+n,103,143,(c,w,h)=>jacket(c,w,h,n));
  }
  function deskBook(x,y,z,yaw) {
    const k=Math.floor(random()*coverWords.length);
    box(x,y+.013,z,.181,.026,.246,'inside','#e9e3d4',yaw);
    const pts=rect(-.095,-.13,.095,.13).map(q=>to3(local(x,z,yaw,...q),y+.028));
    quad('label','#fffefa',pts[3],pts[2],pts[1],pts[0],coverUV(k));
  }
  function tradeBook(x,y,z,w,h,yaw,k,pitch=.115) {
    const uv=coverUV(k),depth=.022;
    const lp=(u,v,top)=>to3(local(x,z,yaw,u,v-(top?pitch*h:0)),y+(top?h:0));
    const a=lp(-w*.5,0,0),b=lp(w*.5,0,0),c=lp(w*.5,0,1),d=lp(-w*.5,0,1);
    const top0=lp(-w*.5,-depth,1),top1=lp(w*.5,-depth,1);
    quad('label','#fffefb',a,b,c,d,uv);
    quad('paper','#eee6d6',d,c,top1,top0);
    quad('paper','#eee6d6',a,lp(-w*.5,-depth,0),top0,d);
    quad('paper','#eee6d6',b,lp(w*.5,-depth,0),top1,c);
  }
  const stacks=shelfWorkshop({T,canvas,map,standard,group,sheet});

  // Display joinery made of full-height ash uprights, differing bays and
  // mixed open, lit and enclosed compartments. a→b defines the front face.
  function niches(a,b,y0,y1,opts={}){
    const {depth=.325,bays=Math.max(1,Math.round(len(a,b)/1.01)),rows=Math.max(1,Math.round((y1-y0)/.454)),
      lit=true,cut=null,col=MAPLE,mode='stair',solid=true,back=true}=opts;
    const D=len(a,b),L=D/bays,h=(y1-y0-.075)/rows,ang=rot(a,b),u=unit(a,b),n=left(u);
    const p=(x,v=0)=>offset(offset(a,u,x),n,v);
    const mid=p(D/2,-depth/2),full=mode==='hall',archive=mode==='archive';
    const windowShelf=full&&a[1]===-5.081;
    // Alternating taller bays in the reading stair are lit from just
    // behind the lips. Preserve ordinary, shallow shelves between them.
    const stepped=cut?(a[0]>4?[{1:1,4:3},{2:1},{4:3},{3:2},{5:3},{6:2},{7:1}]:[null,null,null,null,{7:1},{6:2},{5:2}]):null;
    const highlight=mode==='hall'&&a[1]===-5.081?(a[0]===7.986?0:a[0]===12.332?5:-1):-1;
    if(solid&&highlight<0)collider(mid[0],(y0+y1)/2,mid[1],D,y1-y0,depth,ang);
    if(solid&&highlight>=0)displayCut(mid[0],y0,mid[1],ang,D,y1-y0,depth,L*.5-D*.5,y0+.0785+3*h,h-.031);
    if(back)sheet(p(0,-depth+.01),p(D,-depth+.01),y0,y1,'oak',tint(col,.66),null,[.73,.73,1,1]);
    strip(p(0,-depth*.51),p(D,-depth*.51),y0,y0+.074,depth*.9,'inside',tint(col,.66));
    for(let j=0;j<=bays;j++){
      const q=p(L*j,-depth/2);
      const height=windowShelf&&bays>1&&j>0&&j<bays?y0+.063+(rows-3)*h:y1;
      box(q[0],(y0+height)/2,q[1],j===0||j===bays?.052:.026,height-y0,depth+.012,'oak',col,ang);
    }
    for(let i=0;i<bays;i++){
      const x=i*L,tw=rand(.68,.99),classy=archive||(full&&i%3===2);
      const cp=p(x+L/2,-depth/2);
      const cutY=cut?cut(cp[1]):y0;
      let skip=0;
      for(let k=0;k<=rows;k++){
        const y=y0+.063+k*h;
        if(y+h<cutY-.34&&k<rows)continue;
        if(skip){skip--;continue;}
        const wide=windowShelf&&k>=rows-3;
        if(wide){
          if(i===0){
            box(mid[0],y,mid[1],D-.04,.031,depth,'oak',col,ang);
            if(k<rows){
              const f=[.693,.298,.529][k-rows+3],q=p(f*D,-depth/2);
              box(q[0],y+h*.5,q[1],.028,h-.012,depth,'oak',col,ang);
            }
          }
        }else box(cp[0],y,cp[1],L-.021,.031,depth,'oak',col,ang);
        if(k===rows)break;
        const block=(i*7+k*3)%11;
        const tiers=stepped?stepped[i]?.[k]:2;
        const large=lit&&(stepped?tiers:k+1<rows&&k>=2&&k<=rows-2&&((!full&&block===2)||(full&&block===5)));
        if(large){
          skip+=tiers-1;
          const m=p(x+.5*L,-.085),top=y+tiers*h;
          box(m[0],top-.029,m[1],L-.049,.027,.058,'slot','#fff2da',ang);
          // The concrete backing is 87 mm deep. Keeping the luminous
          // liner in front of it also lets it be seen at grazing angles.
          const aa=p(x+.017,-depth+.045),bb=p(x+L-.017,-depth+.045);
          sheet(aa,bb,y+.016,top-.016,'slot',stepped?'#ffcf8b':'#ffecbc',null,stepped?[.348,.348,1.237,1.237]:[.493,.493,1.138,1.138]);
          if(stepped){
            const q=p(x+L*.5,-.123);
            box(q[0],top-.052,q[1],L-.112,.009,.022,'light','#fff1b8',ang);
            const h0=p(x+L*.5,-.096);
            box(h0[0],y+.021,h0[1],L-.035,.011,.183,'oak','#efbc87',ang);
          }
          if(stepped){
            const lid=p(x+.5*L,-.036);
            box(lid[0],top-.029,lid[1],L-.048,.03,.045,'oak','#e6b382',ang);
            const J=[p(x+.016,-.012),p(x+L-.016,-.012)];
            const side=[aa,bb];
            for(let t=0;t<2;t++){
              const ab=offset(J[t],u,(t?-1:1)*.003),cd=offset(side[t],u,(t?-1:1)*.003);
              sheet(ab,cd,y+.016,top-.016,'slot','#efb273',null,[.166,.334,.714,.37]);
            }
          }
          if(full&&i%2===1){
            const q=p(x+L*.72,-.162);
            cylinder(q[0],y+.138,q[1],.087,.243,'inside','#e8e0ce',false,14);
            cylinder(q[0],y+.258,q[1],.071,.032,'inside','#a38b6e',false,14);
            for(let l=0;l<6;l++){
              const q0=[q[0],y+.241,q[1]],q1=[q[0]+rand(-.11,.11),y+rand(.39,.54),q[1]+rand(-.102,.11)];
              bar(q0,q1,.003,'green','#647259',6);
              stamp('ball','green','#85a46d',q1[0],q1[1],q1[2],.04,.073,.022,rand(-1,1),rand(-1,1),rand(-1,1));
            }
          }
          continue;
        }
        if(full&&k>=rows-3&&random()<.89){
          const nPart=1+Math.floor(rand(1,3));
          if(wide)continue;
          for(let j=1;j<nPart;j++){
            const d=p(x+L*j/nPart,-depth/2);
            box(d[0],y+h/2,d[1],.025,h-.018,depth,'oak',col,ang);
          }
          continue;
        }
        if((full||archive)&&k<3&&block%4!==0) {
          const count=Math.round((L-.04)/.051);
          const start=block%3===0?.17:.026,end=(block%4===2?.29:.01);
          const amt=Math.max(1,Math.round((L-start-end)/.051)),fit=(L-start-end)/amt;
          const shade=pick(['#c4c1b5','#b9b5a8','#b9aa91','#a8866c','#b1aea4']);
          for(let j=0;j<amt;j++){
            const q=p(x+start+(j+.5)*fit,rand(-.16,-.134)),size=h-.051;
            box(q[0],y+.016+size*.5,q[1],fit-.002,size,.232,'inside',tint(shade,rand(.925,1.036)),ang);
            if(full&&a[1]===-5.081){
              if(j%4===0||k===2){
                const face=offset(q,n,.117);
                box(face[0],y+.183,face[1],fit-.012,.052,.0025,'inside','#e8dfc8',ang);
                for(let t=0;t<3;t++){
                  const mark=offset(q,n,.1189);
                  box(mark[0],y+.174+t*.011,mark[1],fit-.023,.002,.0015,'inside','#7f7467',ang);
                }
              }
            }
          }
          continue;
        }
        if(i===0&&k===3&&highlight>=0){
          const z=x+L/2,c=p(z,.026);
          stacks.add(p(x+.039,-.061),p(z-.135,-.061),y+.017,y+h*.79,color('#f9f0e4'),2);
          stacks.add(p(z+.135,-.061),p(x+L-.058,-.061),y+.017,y+h*.79,color('#f9f0e4'),3);
          cradle(c[0],y+.0155,c[1],ang,highlight);
          continue;
        }
        if(full&&block%8===1)continue;
        const run=(full&&block%5===0)||archive?0:1;
        if(!run){
          const d=pick([.037,.11]),count=Math.floor((L-d*2)/.041),w=(L-d*2)/count;
          const bookColor=pick(['#43566f','#254065','#653128','#202c40','#77654b','#e7ddc8']);
          for(let l=0;l<count;l++){
            const s=x+d+(l+.5)*w,dd=rand(-.158,-.148),q=p(s,dd),h0=h*.818;
            box(q[0],y+.017+h0/2,q[1],w-.0018,h0,.23,'inside',tint(bookColor,rand(.82,1.14)),ang);
            if(full&&a[1]===-5.081){
              for(const t of [.377,.423,.469,.515,.561]){
                const q0=p(s,dd+.118);
                box(q0[0],y+.017+h0*t,q0[1],w*.382,.009,.004,'inside','#cebe95',ang);
              }
            }
            for(const t of [.3,.76]){
              const e=p(s,dd+.118);
              box(e[0],y+.017+h0*t,e[1],w*.81,.012,.005,'inside','#dbbc7f',ang);
            }
          }
          continue;
        }
        const row=(random()*16)|0,shift=rand(.005,.63);
        const gap=pick([.024,.024,.024,.102,.174]);
        const aa=p(x+.025,-rand(.043,.076)),bb=p(x+L-gap,-rand(.043,.067));
        const H=h*rand(.84,.97),center=mix2(aa,bb,.5),q=offset(center,n,-.106);
        const tint0=pick(['#8b735a','#8c7059','#a9a493','#928979']);
        const hue=tint('#fff9ec',rand(.944,1.08));
        box(q[0],y+.018+H*.332,q[1],len(aa,bb)-.024,H*.66,.194,'inside',tint0,ang);
        stacks.add(aa,bb,y+.017,y+H,hue,row);
        if(gap>.164){
          const q=p(x+L-.106,-.06);
          tradeBook(q[0],y+.017,q[1],.139,h*.654,ang,(i+k)%12,.16);
        }
      }
    }
    shadow(mid[0],y0,mid[1],D*1.07,depth*2.75,ang,.66);
  }
  function oakSoffit(z0,z1,x0,x1,y=LOW,spacing=.117,slats='z'){
    const w=x1-x0,d=z1-z0;
    box(x0+w/2,y-.028,z0+d/2,w,.06,d,'inside','#302820');
    const longitudinal=slats==='z',count=Math.round((longitudinal?w:d)/spacing);
    for(let i=0;i<count;i++) {
      const x=longitudinal?x0+(i+.5)*w/count:x0+w*.5,z=longitudinal?z0+d*.5:z0+(i+.5)*d/count;
      box(x,y-.097,z,longitudinal?.053:w,.096,longitudinal?d:.053,'oak',tint(BEECH,rand(.92,1.08)));
    }
    const nx=Math.max(1,Math.floor(w/1.64)),nz=Math.max(1,Math.floor(d/1.69));
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
      const x=x0+(i+.5)*w/nx,z=z0+(j+.5)*d/nz;
      box(x,y-.153,z,.164,.019,.164,'metal','#59544f');
      spot(x,y-.166,z,.102);
    }
  }

  // The southeast corner of the stair overlooks the low lounge. A slatted
  // fascia meets the handscroll on the same rounded edge as the slab above.
  function stairFace(x0,x1,z0,bend,railY,railEndY,glassX){
    const inset=x=>x<2.092?-3.924-Math.sqrt(Math.max(0,1.422**2-(x-2.092)**2)):-5.346-.672*(x-2.092)/(7.43-2.092);
    const span=(x1-x0)/83;
    for(let i=0;i<83;i++){
      const x=x0+(i+.5)*span,A=-7.209,B=inset(x)-.052,d=B-A;
      box(x,3.833,(A+B)/2,span+.0001,.047,d,'inside','#211919');
      box(x,3.78,(A+B)/2,span*.637,.079,d,'oak',i%5===1?'#d49358':'#d79c63');
      box(x,3.748,(A+B)/2,span*.635,.02,d-.002,'inside',i%5===1?'#cf925b':'#dea36c');
    }
    for(const x of [1.276,3.584,5.893,7.025]){
      const z=-6.133;
      box(x,3.739,z,.183,.009,.171,'metal','#382f28');
      box(x,3.731,z,.145,.008,.132,'metal','#e1d5ba');
      cylinder(x,3.724,z,.055,.009,'metal','#6b5948',false,16);
      cylinder(x,3.719,z,.041,.008,'light','#fff6dd',false,18);
    }
    // Brackets, laminated edge and rubber gaskets on the open end.
    // The inclined rail turns over a short glass return at the end of
    // the planter niche. A continuous gasket sits just below the timber.
    const footX=-.482,under=bend-.018,railZ=bend-.041;
    sheet([footX,under],[glassX,under],F1+.082,railEndY,'glass','#9dbcad');
    box((footX+glassX)/2,railEndY,railZ,glassX-footX+.081,.063,.087,'oak','#d7a677');
    box((footX+glassX)/2,railEndY-.037,railZ,glassX-footX+.076,.014,.031,'metal','#786244');
    box(footX,railEndY*.5+.019,under,.017,railEndY-.041,.017,'metal','#83a294');
    box(glassX-.02,1.276,bend-.012,.015,2.416,.026,'metal','#91aa97');
    box(glassX+.003,F1+.062,bend-.041,.138,.124,.149,'metal','#ac9271');
    cwall([footX,under],[glassX,under],F1,railEndY,.038);
    for(const sign of [-1,1]){
      beam([glassX+sign*.013,railY-.06,z0],[glassX+sign*.013,railEndY-.06,bend],
        .008,.004,'metal','#889789');
    }
    const lip=[glassX+.037,railY-.031,z0],tail=[glassX+.037,railEndY-.031,bend];
    beam(lip,tail,.021,.007,'metal','#6f5137');
    for(let i=0;i<4;i++){
      const t=i/3,z=lerp(z0,bend,t),y=lerp(railY,railEndY,t);
      const foot=i===3?F1+1.54:F1+.021;
      for(const q of [-1,1]){
       box(glassX+.013*q,(foot+y)*.5,z,.005,Math.max(.07,y-foot-.022),.019,'glass','#85b7ac');
       box(glassX+.011*q,y-.124,z,.018,.122,.043,'aluminium','#beafa2');
       for(const h of [y-.092,y-.152]){
        bar([glassX+.018*q,h,z],[glassX+.027*q,h,z],.009,'metal','#7d7864',10);
       }
      }
    }
    // The sign is mounted outside the adjacent veneer skin. It has a
    // recessed face and mitred dark edge, with a narrow shadow line below.
    const x=7.313,z=-4.911,h=2.317;
    box(x+.015,h,z,.036,.892,.599,'metal','#493427');
    box(x-.006,h,z,.009,.865,.561,'oak','#eebc86');
    const uv=decal('hy-stair-location',174,274,(c,w,h)=>{
      c.fillStyle='#422f25';c.textAlign='right';c.textBaseline='middle';
      const directions=[['报告厅','Lecture Room'],['协作学习区','Collaborative Study'],['休闲阅览区','Leisure Reading']];
      for(let i=0;i<3;i++){
        const b=37+52*i;
        c.font='500 16px '+cjk;c.fillText(directions[i][0],165,b,118);
        c.font='500 8px sans-serif';c.fillText(directions[i][1],165,b+17,121);
        c.save();c.translate(19,b);c.rotate([PI,0,-PI/2][i]);
        line(c,'#433026',-12,0,11,0,2.5);
        line(c,'#433026',11,0,1,10,2.5);line(c,'#433026',11,0,1,-10,2.5);
        c.restore();
      }
      c.font='500 15px '+cjk;c.fillText('卫生间',165,201);
      for(const d of [0,1]){
        const x=125+d*29;
        c.beginPath();c.arc(x,217,3,0,TAU);c.fill();
        c.beginPath();c.moveTo(x-3.9,222);c.lineTo(x+3.9,222);
        c.lineTo(x+(d?7:4),236);c.lineTo(x-(d?7:4),236);c.fill();
        line(c,'#422f25',x-2.3,235,x-2.3,246,2.6);
        line(c,'#422f25',x+2.3,235,x+2.3,246,2.6);
      }
      line(c,'#422f25',139.5,214,139.5,246,1);
    });
    atlasPlane(x-.012,h,z,.525,.815,-PI/2,uv);
    for(const side of [-1,1]){
      box(x-.011,h,z+.291*side,.028,.895,.024,'metal','#4a392a');
      box(x-.011,h+.436*side,z,.028,.024,.566,'metal','#463425');
      box(x-.018,h,z+.279*side,.016,.851,.003,'metal','#74533c');
      for(const u of [-1,1]){
        stamp('cyl8','metal','#a98666',x-.027,h+.422*u,z+.288*side,.0044,.004,.0044,0,0,PI/2);
      }
    }
    sheet([x-.021,z-.278],[x-.021,z+.278],h-.425,h+.425,'glass','#dec6b6');
    // Raised red flowers sit above the lower cluster of broad leaves.
    box(.019,F1+.81,-1.046,.466,1.62,.427,'oak','#deb276',0,true);
    box(.019,F1+1.638,-1.046,.493,.037,.462,'inside','#efe1c8');
    stairPlanter(.019,F1+1.657,-1.046,.168,.519,true);
    box(.688,3.243,-.371,.064,.244,.641,'metal','#2d3931');
    box(.727,3.243,-.371,.022,.213,.609,'slot','#30a879');
    textAt('阅读区',.742,3.243,-.371,.44,.128,PI/2,'#e8fff0',{px:37,weight:500});
  }

  // The loose cushions have a rounded lip and an inset seam. All three
  // shapes share a folded fabric profile; positions use the seating grid.
  function stairPad(name,round=false,long=false){
    const verts=[],tex=[],rgb=[],ix=[],N=round?40:32;
    const settings=[
      [.004,.863,.361],[.006,.928,.454],[.012,.969,.565],[.021,.991,.699],
      [.034,.998,.862],[.041,1.002,.949],[.043,1.003,.787],[.045,.996,.506],
      [.047,1.001,.795],[.053,1,.903],[.063,.976,.964],
      [.069,.935,1.028],[.074,.82,1.046],[.077,.592,1.034],[.078,.296,1.017]
    ];
    function ring(j,t){
      const [y,k,g]=settings[j];
      const a=t*TAU/N;
      const arc=round?a:Math.floor(t/8)*PI/2+t%8*PI/14;
      const baseU=round?0:long?.462:.422;
      const baseV=round?0:.423;
      const u=(Math.sign(Math.cos(a+PI/N))*baseU+(.5-baseU)*Math.cos(arc));
      const v=(Math.sign(Math.sin(a+PI/N))*baseV+(.5-baseV)*Math.sin(arc));
      const x=u*(long?1+(k-1)*.436:k),z=v*k;
      const ripple=.00066*Math.sin(6*arc+.42)*Math.cos(a*3)+.00062*Math.cos(8*x+11*z);
      const r=1-.123*Math.max(0,-4*v-1.55);
      verts.push(x,y+ripple*(1.13-k*.26),z);
      tex.push((long?1.225:.548)*x+y,.563*z+y);
      rgb.push(g*r,g*r,g*r);
      if(j){
        const m=j*N+t,b=j*N+(t+1)%N;
        ix.push(m-N,m,b,b,b-N,m-N);
      }
    }
    for(let j=0;j<settings.length;j++)for(let k=0;k<N;k++)ring(j,k);
    for(const top of [false,true]){
      const p=verts.length/3,v=top?1.006:.356;
      verts.push(0,top?.0775:.004,0);tex.push(top?.078:.004,top?.078:.004);rgb.push(v,v,v);
      const offset=top?(settings.length-1)*N:0;
      for(let j=0;j<N;j++){
        const a=offset+j,b=offset+(j+1)%N;
        if(top)ix.push(p,b,a);else ix.push(p,a,b);
      }
    }
    const g=new T.BufferGeometry();
    for(const [n,a,k]of [['position',verts,3],['uv',tex,2],['color',rgb,3]])g.setAttribute(n,new T.Float32BufferAttribute(a,k));
    g.setIndex(ix);g.computeVertexNormals();protos.set(name,g);
  }
  function stairShadow(x,z,face,y,w,a,round){
    // The front of a cushion projects over the riser. Crop the soft contact
    // shadow at the board edge and continue a smaller patch on the face.
    const width=w*(round?1.27:1.19),depth=.691,cap=clamp((face-z)/depth,-.5,.5);
    const p=(u,v)=>{
      const q=local(x,z,a,u*width,v*depth);
      return [q[0],y+.0028,Math.max(face+.002,q[1])];
    };
    quad('ao','#181410',p(-.5,cap-.034),p(.5,cap-.034),p(.5,.5),p(-.5,.5),
      [[0,.5+cap],[1,.5+cap],[1,1],[0,1]]);
    const span=w*(round?.619:.734);
    sheet([x-span,face-.021],[x+span,face-.021],y-.253,y-.002,'ao','#111018',[[0,0],[1,0],[1,.43],[0,.43]]);
  }
  // Potted broad-leaved plants behind the reading-stair balustrade. The
  // folds are part of each leaf so its highlight follows the camera.
  function stairPlanter(x,y,z,r,scale,bloom=false){
    const pot=scale*.432,base=y+pot;
    cylinder(x,y+.018,z,r*.763,.036,'metal','#bba898',false,24);
    const rings=[[.021,.754],[pot*.41,.874],[pot-.009,.997],[pot+.022,1.036],[pot+.042,.997]];
    const pt=(i,[h,R])=>[x+r*R*Math.sin(i*TAU/28),y+h,z+r*R*Math.cos(i*TAU/28)];
    for(let i=0;i<28;i++)for(let j=1;j<rings.length;j++){
      const a=rings[j-1],b=rings[j];
      quad('inside',j===3?'#d8c7b2':'#eee7d7',pt(i,a),pt(i+1,a),pt(i+1,b),pt(i,b),IDENTITY_UV,[.831,.831,1,1]);
    }
    cylinder(x,base+.025,z,r*.963,.019,'stone','#513a25',false,24);
    const n=bloom?20:27;
    for(let i=0;i<21;i++){
      const a=i*2.399946,off=r*(.21+.621*(i%5)*.25),size=r*(.035+.025*Math.abs(Math.sin(i*6.42)));
      stamp('ball','stone',i%2?'#735039':'#856044',x+Math.cos(a)*off,base+.034,z+Math.sin(a)*off,size,.007,size*.72,a);
    }
    for(let k=0;k<n;k++){
      const a=2.39996*k+.685,sy=Math.sin(a),cx=Math.cos(a);
      const range=scale*(.733+.183*Math.sin(k*1.791));
      const reach=range*(.22+.449*k/n),tip=scale*(1.01-.663*k/n+.085*Math.sin(k*2.419)),tilt=k%3===2?-.287:.23;
      const root=[x+sy*r*.21,base+.036,z+cx*r*.21];
      const mid=[x+reach*sy*.33,base+tip*.647,z+reach*cx*.33];
      const foot=[x+reach*sy*.474,base+tip*.801,z+reach*cx*.474];
      bar(root,mid,.0075*scale,'green','#558535',6);
      bar(mid,foot,.0061*scale,'green','#648544',6);
      // A pair of curled laminae share a vein. Estimate continuous
      // normals in leaf coordinates to smooth the folded edges.
      const point=(f,s)=>{
        const t=clamp(f),stem=reach*(.474+.691*t),roll=Math.sin(PI*t);
        const edge=scale*(bloom?.071:.113)*Math.pow(Math.max(0,roll),.713)*(.927+.107*Math.sin(k*4.89));
        const width=s*(edge+.00057)*(1+.037*Math.sin(k+15.8*t));
        const turn=.023*scale*Math.sin(1.973*k)*t*roll;
        const fold=scale*(.108*roll-.041*s*s*roll+.005*Math.abs(s)*roll);
        const h=tip*(.801+.153*t-.146*t*t)+fold+width*(tilt+.103*Math.sin(8.18*t));
        return [x+sy*stem+(width+turn)*cx,base+h,z+cx*stem-(width+turn)*sy];
      };
      const col=['#386534','#73a43b','#305927','#548635','#638541'][k%5];
      const out=batch('green'),start=out.p.length/3,ny=10,nx=4;
      for(let row=0;row<=ny;row++)for(let j=0;j<=nx;j++){
        const t=row/ny,s=j/2-1,p=point(t,s),a=point(t-.023,s),b=point(t+.023,s);
        const d=point(t,s+.019);
        const n=normal(a,b,[a[0]+d[0]-p[0],a[1]+d[1]-p[1],a[2]+d[2]-p[2]]);
        const vein=j===2?color(tint(col,1.425)):color(col);
        const rough=.685+.376*Math.sin(PI*t*.949)-.087*s+.023*Math.sin(row*2.307);
        emit(out,p,n,vein,[t,s*.5+.5],rough);
        if(j&&row){
          const d=start+row*(nx+1)+j,c=d-1,b=d-(nx+1),a=b-1;
          out.i.push(a,c,d,a,d,b);
        }
      }
      if(k%2===1){
        for(const s of [-1,1])for(let j=0;j<3;j++){
          const t=.261+.177*j;
          const q0=point(t,0),q1=point(t+.105,s*.73);
          q0[1]+=.001;q1[1]+=.001;
          bar(q0,q1,.00092*scale,'green','#91aa62',4);
        }
      }
    }
    if(bloom)for(let k=0;k<5;k++){
      const a=TAU*k*.381,b=scale*(1.088+.061*k),q=[x+r*.723*Math.sin(a),base+b,z+r*.724*Math.cos(a)];
      bar([x,base,z],q,.0049,'green','#658438',6);
      for(let j=0;j<6;j++){
        const ang=a+j*TAU/6,d=.061*scale;
        stamp('ball','inside',j%2===0?'#9f1740':'#bf2244',q[0]+Math.sin(ang)*d,q[1],q[2]+Math.cos(ang)*d,
          .026*scale,.081*scale,.032*scale,ang,.789);
      }
      stamp('ball','green','#df9d2f',...q,.015,.014,.015);
    }
    shadow(x,y,z,r*4.6,r*4.6);
    collider(x,y+pot*.513,z,r*1.932,pot*1.026,r*1.932);
  }
  const BENCHES=15, tread=(stairEnd-stairStart)/BENCHES, riser=(F2-F1)/BENCHES;
  function readingSteps(){
    const x0=stairWest,x1=stairEast,z0=stairStart,z1=stairEnd;
    stairPad('square-cushion');stairPad('long-cushion',false,true);stairPad('round-cushion',true);
    const padPalette=['#afba24','#226974','#216b70','#c6b093','#c8bdad','#344855'];
    const padLayout=[
      [[2.76,.567,1],[4.07,1.361,3],[5.72,.555,0]],
      [[2.98,.586,3,1],[4.02,.601,1,1],[5.05,.611,2,1]], [],
      [[3.3,.599,1],[4.62,.564,3,1],[6.17,.672,2]],
      [[2.63,.627,1],[4.88,1.341,3]],
      [[3.56,.566,3,1],[4.39,.623,1],[5.27,.561,2]],
      [[3.41,.62,1],[5.02,.67,1],[6.73,.53,3]],
      [[1.19,.56,0],[2.91,.62,0],[4.47,.61,5]],
      [[1.70,.55,0],[3.52,.65,1],[5.72,.59,3,1]],
      [[1.24,.51,0],[2.68,.57,5],[4.72,.67,0]],
      [[1.59,.56,3],[3.24,.57,0],[4.39,.54,1],[5.78,.45,1,1]],
      [[1.88,.56,0],[3.13,.55,1],[4.58,.64,5]],
      [[1.50,.54,3],[3.73,.56,2],[5.49,.63,1]],
      [[2.69,.59,0],[3.71,.62,3],[4.7,.54,5]],
      [[2.41,.57,3],[4.07,.58,0]]
    ];
    for(let i=0;i<BENCHES;i++){
      const za=z0+tread*i,zb=za+tread,ya=F1+riser*i,yb=ya+riser;
      const xStep=i<7?1.08:5.961,passage=1.099;
      const L=xStep,R=xStep+passage;
      const warm=tint('#d78e54',pick([.967,.985,1.009,1.046]));
      for(const [a,b] of [[x0,L],[R,x1],[L,R]]){
        const landing=a===L&&b===R;
        for(let k=0;k<(landing?2:1);k++){
          const y=landing?ya+(k+1)*riser/2:yb;
          const minY=landing?ya+k*riser/2:ya;
          const z=landing?za+k*tread/2:za,backZ=landing?z+tread/2:zb;
          const face=landing?'inside':'oak';
          const shade=landing?'#fff3e4':warm;
          const count=landing?1:Math.max(1,Math.round((b-a)/1.12));
          let p0x=a;
          for(let j=0;j<count;j++){
            const p1x=j===count-1?b:lerp(a,b,(j+1+.237*Math.sin(i*4+j*7.253))/count);
            const tintAmt=landing?1:.991+.041*Math.sin(.87+i*17+j*6.044);
            const off=.442*(i+j);
            sheet([p0x,z],[p1x,z],minY,y-.015,face,tint(shade,tintAmt),[[minY,p0x+off],[minY,p1x+off],[y,p1x+off],[y,p0x+off]],[.765,.765,1.036,1.036]);
            if(p1x<b-.012)box(p1x,(y+minY)/2,z-.0007,.0022,y-minY-.022,.0015,'inside',tint(warm,.677));
            p0x=p1x;
          }
          const p0=[a,y,z],p1=[b,y,z],p2=[b,y,backZ],p3=[a,y,backZ];
          const U=[[z,a],[z,b],[backZ,b],[backZ,a]];
          quad('parquet',tint('#f6b97e',1.123),p3,p2,p1,p0,[U[3],U[2],U[1],U[0]],[.75,.75,1,1]);
          // A pale maple nosing with a fine dark reveal; the vertical
          // faces of the two smaller steps remain painted cream.
          strip([a,z-.005],[b,z-.005],y-.029,y-.0005,.029,'inside',tint(warm,landing?1.201:1.018));
          strip([a,z-.017],[b,z-.017],y-.008,y+.0007,.009,'inside','#e8a96e');
          if(!landing&&b-a>1){
            for(const t of [.333,.671]){
              const zz=lerp(z,backZ,t);
              strip([a+.001,zz],[b-.001,zz],y+.00036,y+.001,.0021,'inside','#c9874d');
            }
          }
          strip([a,z-.001],[b,z-.001],y-.0275,y-.024,.031,'inside','#a16b43');
          if(landing&&k===0)for(const edge of [a,b])sheet([edge,z],[edge,backZ],y,yb,'inside',warm);
        }
      }
      if(i<=5)sheet([x0,za],[x0,zb],F1,yb,'oak',tint(warm,.86));
      for(const [x,w,c,round] of padLayout[i]){
        const z=za+tread*(i<3?.309:.378),ang=rand(-.043,.043)+(i===0&&c===0?.083:0),col=padPalette[c];
        const name=round?'round-cushion':w>1?'long-cushion':'square-cushion';
        const d=round?w:i<3?.592:.566;
        stamp(name,'cloth',col,x,yb,z,w,1,d,ang);
        stairShadow(x,z,za,yb,w,ang,round);
        seatMarker(x,yb+.076,z,ang,'阶梯阅览区坐垫',ya,false);
      }
    }
    // Continuous collision surface over the bench treads, with the first
    // half-rise averaged into the floor to keep the gait smooth in both directions.
    const lo=z0-.145,hi=z1-.201;
    cquad([x0,F1,lo],[x0,F2,hi],[x1,F2,hi],[x1,F1,lo],true);
    cquad([x0,F2,hi],[x0,F2,z1],[x1,F2,z1],[x1,F2,hi],true);
    const bend=stairStart+5*tread;
    const glassX=x0-.039,railY=F1+.999,railEndY=F1+5*riser+1.041;
    for(let i=0;i<3;i++){
      const t=i/3,l=(i+1)/3,z=lerp(z0,bend,t),q=lerp(z0,bend,l);
      const yA=lerp(railY,railEndY,t),yB=lerp(railY,railEndY,l);
      quad('glass','#a2b69e',[glassX,F1+.05,z],[glassX,F1+.05,q],[glassX,yB,q],[glassX,yA,z]);
      bar([glassX,F1+.025,z],[glassX,yA,z],.013,'metal','#b5a487',6);
    }
    beam([glassX,railY,z0],[glassX,railEndY,bend],.079,.085,'oak','#d79859');
    box(glassX,railY/2,z0,.113,railY,.116,'oak','#d58f5c');
    box(glassX,F1+.047,z0,.119,.092,.123,'metal','#a48259');
    box(glassX,railY-.019,z0,.117,.059,.122,'oak','#e0a06d');
    cwall([glassX,z0],[glassX,bend],F1,railEndY,.067);
    strip([glassX,z0],[glassX,bend],F1,F1+.089,.091,'oak',MAPLE);
    const cut=z=>F1+riser*Math.max(0,(z-z0)/tread);
    niches([x1+.018,-4.141],[x1+.018,5.809],F1,3.786,{depth:.362,bays:10,rows:9,cut});
    niches([x0-.018,5.85],[x0-.018,bend+.162],F1,3.786,{depth:.361,bays:7,rows:9,cut});
    wall([x1+.447,-6.126],[x1+.447,5.965],F1,LOW,.174,'oak',MAPLE);
    wall([x0-.467,bend],[x0-.467,5.965],F1,LOW,.18,'oak',MAPLE);
    wall([x1+.185,-6.14],[x1+.185,-4.143],F1,LOW,.367,'oak','#ce8c54');
    box(x1-.008,F1+.058,-5.141,.018,.117,1.987,'metal','#674d37');
    for(let yy=1.098;yy<3.776;yy+=1.25){
     box(x1-.001,yy,-5.141,.006,.005,1.972,'inside','#8f623e');
    }
    box(x1-.001,2.173,-5.229,.006,4.159,.004,'inside','#996344');
    wall([x0-.217,bend],[x0-.217,bend+.156],F1,3.77,.397,'oak',MAPLE);
    // A rounded corner on the west side continues the long painted frieze
    // without a visible UV break. Its 21.3:1 aspect ratio follows the scroll.
    const L=parapet.reduce((prev,a,i)=>i?prev+len(parapet[i-1],a):prev,0);
    let dist=0;
    for(let i=1;i<parapet.length;i++){
      const a=parapet[i-1],b=parapet[i],d=len(a,b),u=unit(a,b),v=left(u);
      const yA=3.772,yB=5.628,top=i===parapet.length-1?5.721:6.232;
      const us=.036+.928*dist/L,ue=.036+.928*(dist+d)/L;
      const p=offset(a,v,.017),q=offset(b,v,.017);
      wall(offset(a,v,-.063),offset(b,v,-.063),yA,top,.126,'oak',MAPLE,true,{gain:[.94,.94,1,1]});
      sheet(p,q,yA+.019,yB,'scroll',scrollMap?'#f7ebe7':'#cba679',[[us,0],[ue,0],[ue,1],[us,1]]);
      strip(p,q,yA-.025,yA+.018,.073,'metal','#655340');
      strip(p,q,yB-.013,yB+.024,.036,'oak','#cba372');
      strip(p,q,top,top+.048,.185,'oak','#e0bb88');
      dist+=d;
    }
    // The eastern study room looks in through a dark framed clerestory.
    wall([7.576,-6.008],[7.576,5.98],8.76,HIGH,.252,'inside',PAINT,false);
    wall([7.576,-6.005],[7.576,-5.53],F2,8.771,.222,'inside',PAINT);
    wall([7.576,5.434],[7.576,5.975],F2,8.771,.225,'inside',PAINT);
    for(const [a,b] of [[-5.523,-.4],[.169,5.433]]){
      facade([7.507,a],[7.507,b],5.664,8.77,{bays:5,bars:[2.026],sill:.086,col:'#333b41',glaze:'#6a8a9a'});
    }
    wall([7.576,-.416],[7.576,.175],F2,8.771,.222,'inside',PAINT);
    stairFace(x0,x1,z0,bend,railY,railEndY,glassX);
    flat(rect(.04,-6.911,7.895,stairStart+.07),F1+.006,'carpet','#726557');
    stairPlanter(-.137,F1,-2.577,.338,1.122);
    // The stairs and adjoining reading rooms use separate furniture layouts.
    seed=2521954856;
  }

  function arcLeaf(center,baseYaw,strength,width,length,lean,col) {
    const [x,y,z]=center,q=(u,v,t)=>to3(local(x,z,baseYaw,u*width,v*length),y+t);
    const a=q(-.5,.02,.01),b=q(.5,.02,0),c=q(.442,1,lean),d=q(-.442,1,lean+strength);
    quad('leaf',col,a,b,c,d,IDENTITY_UV,[.62,.62,.97,1]);
  }
  function planter(x,y,z,r=.326,n=21) {
    cylinder(x,y+.205,z,r,.405,'inside','#d2d1c7',true,14);
    cylinder(x,y+.423,z,r*1.06,.049,'metal','#cecfc4',false,14);
    cylinder(x,y+.452,z,r*.969,.027,'stone','#544438',false,14);
    shadow(x,y,z,r*4.6,r*4.6);
    for(let i=0;i<n;i++){
      const a=i*2.399,scale=rand(.57,1.25);
      arcLeaf([x,y+.471,z],a,.06,r*.79,r*scale*1.78,rand(.20,.84),pick(['#598535','#527a31','#759934','#426e20']));
    }
  }

  // A slouched nylon backpack and an open cotton tote by the collaborative
  // table. Lofted fabric panels share the detail batch and take their light
  // from the same radiance volume as the chair frames.
  function carryalls(){
    const weave=canvas(512,512);
    if(weave){
      paintRect(weave,'#e8e3da',0,0,512,512);
      for(let i=-512;i<=512;i+=4){
        line(weave,'#27221446',i,0,i+512,512,.973);
        line(weave,'#fffefb8f',i+.92,0,i+512.92,512,1.27);
        line(weave,'#483c2d28',i,512,i+512,0,1.43);
      }
      for(let i=0;i<512;i+=32){
        line(weave,'#42362953',i,0,i,512,.94);line(weave,'#fff7df9a',i+1,0,i+1,512,.86);
        line(weave,'#42362953',0,i,512,i,.94);line(weave,'#fff7df9a',0,i+1,512,i+1,.86);
      }
      noise(weave,27,1969);
    }
    const ripstop=map(weave,.162,.162);
    standard('canvasBag',{map:ripstop,roughness:.836,bumpMap:ripstop,bumpScale:.0027},.19,.32);
    function cloth(cols,rows,point,key,base,uv,brightness,tex){
      const q=batch(key),start=q.p.length/3,dt=cols+1;
      const sample=(i,j)=>point(clamp(i/cols),clamp(j/rows));
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        const k=i/cols,t=j/rows,pt=sample(i,j);
        const A=V().fromArray(sample(i+1,j)).sub(V().fromArray(sample(i-1,j)));
        const B=V().fromArray(sample(i,j+1)).sub(V().fromArray(sample(i,j-1)));
        const n=B.cross(A).normalize();
        emit(q,pt,n.toArray(),color(typeof base==='function'?base(k,t):base),tex?tex(k,t):[k*uv[0],t*uv[1]],brightness?brightness(k,t):1);
        if(i<cols&&j<rows){const a=start+j*dt+i;q.i.push(a,a+dt,a+dt+1,a,a+dt+1,a+1);}
      }
    }
    const wrap=(t,k=3.5)=>Math.sign(t)*Math.pow(Math.abs(t),2/k);
    // Cross sections rise in Y, with independent centres and radii at each seam.
    function skin(frame,sections,fold,color0,rings=40,exponent=3.66){
      const M=sections.length-1;
      const fn=(f,t)=>{
        const i=Math.min(M-1,Math.floor(M*t)),u=M*t-i;
        const [y,a,b,dx,dz]=sections[i].map((v,k)=>lerp(v,sections[i+1][k],u));
        const phi=TAU*f,s=wrap(Math.sin(phi),exponent),r=wrap(Math.cos(phi),exponent);
        const point=[dx+a*r,y,dz+b*s];
        fold?.(point,r,s,t,phi);
        return frame(...point);
      };
      cloth(rings,M*2,fn,'canvasBag',color0,[.874,sections.at(-1)[0]],(f,t)=>.64+.36*easeIn(t/.242));
      return fn;
    }
    function easeIn(k){k=clamp(k);return k*k*(3-2*k)}
    const path=(pts,n=18)=>new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal').getPoints(n).map(q=>q.toArray());
    function cord(points,r,shade,key='canvasBag',seg=6){
      for(let i=1;i<points.length;i++)bar(points[i-1],points[i],r,key,shade,seg);
    }
    function strap(points,width,thick,shade,side,stitches){
      const dir=V(...side).normalize();
      const vs=path(points,20);
      const edge=(v,t)=>V(...v).addScaledVector(dir,width*t).toArray();
      for(let j=1;j<vs.length;j++){
        const a=vs[j-1],b=vs[j];
        quad('canvasBag',shade,edge(a,-.5),edge(a,.5),edge(b,.5),edge(b,-.5),[[0,j*.023],[width,j*.023],[width,(j-1)*.023],[0,(j-1)*.023]]);
        if(thick>0)for(const t of [-.465,.465])bar(edge(a,t),edge(b,t),thick,'canvasBag',stitches,5);
      }
    }
    let base=F1;
    function rig(x,z,yaw,resting=false){
      // The red bag rests on its padded back. Flatten the straps against
      // the floor while keeping the loose flap and the zip uppermost.
      const fn=resting?((u,h,v)=>{
        const dh=v<-.083?-.083+(v+.083)*.168:v;
        const squash=.093+.857*dh+.003*Math.sin(12*u+5*h);
        return to3(local(x,z,yaw,u*1.144+.016*Math.sin(h*11),.183-h*1.24),base+Math.max(.003,squash));
      }):((u,h,v)=>to3(local(x,z,yaw,u,v),base+h));
      fn.block=(u,h,v,w,H,d,k,c,a=0,roll=0)=>{
        const q=fn(u,h,v);
        if(resting){
          const orient=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,yaw,0,'YXZ'));
          orient.multiply(new T.Quaternion().setFromEuler(new T.Euler(0,a,roll,'YXZ')));
          stamp('box',k,c,...q,w,H,d,orient);
        }else box(...q,w,H,d,k,c,yaw+a,false,0,roll);
      };
      fn.side=[Math.cos(yaw),0,-Math.sin(yaw)];
      fn.fwd=[Math.sin(yaw),0,Math.cos(yaw)];
      return fn;
    }
    const onFloor=(x,z,yaw,w,h,d)=>{
      collider(x,base+h*.47,z,w,h*.937,d,yaw);
      shadow(x,base+.0009,z,w*1.94,d*2.29,yaw,.913);
      shadow(x,base+.0015,z,w*1.26,d*1.22,yaw,.93);
    };
    function backpack(x,z,yaw,colour='#872f3a',resting=false){
      const q=rig(x,z,yaw,resting);
      const body=colour,trim='#29343c',rim='#292935',zip='#555458';
      const fold=(p,r,s,t,a)=>{
        const sag=Math.sin(PI*t),d=.0065*sag;
        p[0]+=d*r*Math.sin(9*a+8*t);
        p[1]+=.006*sag*Math.sin(4*a+7*t)-.017*sag*r;
        p[2]+=d*(.78*Math.sin(11*a-10*t)+.52*s*Math.cos(a*7+21*t));
      };
      const sack=skin(q,[[.004,.102,.052,0,0],[.009,.154,.083,0,0],[.042,.172,.095,0,-.009],
       [.083,.178,.092,-.006,-.001],[.115,.181,.082,-.008,-.013],[.18,.168,.085,-.011,-.023],
       [.24,.156,.077,-.024,-.034],[.275,.137,.069,-.031,-.031],
       [.303,.097,.054,-.039,-.029],[.315,.063,.034,-.043,-.029],[.318,.001,.001,-.044,-.028]],
       fold,(u,t)=>t<(resting?.112:.267)?trim:body);
      function closeBase(surface,count,centre,cloth){
        for(let i=0;i<count;i++){
          const a=surface(i/count,0),b=surface((i+1)/count,0);
          tri('canvasBag',cloth,centre,a,b,[[.5,.5],[.5+.5*Math.cos(i*TAU/count),.5+.5*Math.sin(i*TAU/count)],
            [.5+.5*Math.cos((i+1)*TAU/count),.5+.5*Math.sin((i+1)*TAU/count)]],[.837,.94,.952]);
        }
      }
      closeBase(sack,40,q(0,.002,0),trim);
      const band=(f,g,n=41)=>Array.from({length:n},(_,j)=>f(j/(n-1),g));
      cord(band(sack,.243),.0032,rim);
      cord(band(sack,.451),.0017,tint(body,.91));
      for(const u of [.025,.476,.511,.983]){
        cord(Array.from({length:19},(_,k)=>sack(u,.23+.76*k/18)),.0042,trim);
      }
      const pouch=skin(q,[[.021,.081,.012,.004,.077],[.032,.123,.029,0,.078],
        [.087,.144,.044,.002,.084],[.154,.137,.037,-.002,.077],[.177,.13,.032,-.004,.067],
        [.206,.116,.032,-.009,.064],[.225,.081,.02,-.009,.054],[.226,.001,.001,-.009,.054]],
        (p,r,s,t,phi)=>{p[1]+=.009*Math.sin(2.2*phi)*t;p[2]+=.005*r*Math.sin(phi*4+11*t);},
        (u,t)=>t<(resting?.087:.234)?'#242c35':t>.741?body:tint(body,.821),30);
      closeBase(pouch,30,q(.004,.021,.077),tint(body,.676));
      cord(band(pouch,.689,32),.0049,rim);cord(band(pouch,.714,32),.0026,zip);
      const top=q(.059,.184,.106),bottom=q(.038,.121,.132);
      cord([top,q(.044,.153,.124),bottom],.004,'#313039');
      q.block(.058,.181,.108,.015,.017,.009,'metal','#a48864',-.16,.41);
      q.block(-.039,.113,.133,.076,.042,.004,'canvasBag','#333a45',-.05,-.09);
      q.block(-.033,.112,.137,.041,.011,.003,'canvasBag','#bf6253',-.05,-.09);
      for(const [s,a] of [[1,.004],[-1,-.014]]){
        const strapPts=[q(s*.072-.025,.264,-.092),q(s*.112+a,.228,-.173),q(s*.149+a,.112,-.207),
           q(s*.133,.014,-.185),q(s*.139,.019,-.125),q(s*.141,.061,-.071)];
        strap(strapPts,.057,.0031,trim,q.side,'#48454b');
        q.block(s*.135,.053,-.104,.057,.043,.014,'metal',rim,.08,.065*s);
        q.block(s*.121-.016,.118,-.078,.026,.026,.02,'canvasBag',trim,.0,.15*s);
      }
      const handle=path([q(-.093,.301,-.048),q(-.089,.338,-.059),q(-.043,.357,-.048),q(.014,.337,-.054),q(.025,.289,-.053)],15);
      cord(handle,.0108,trim,'canvasBag',8);
      const tail=path([q(-.127,.064,.072),q(-.156,.016,.111),q(-.121,.006,.184),q(-.034,.007,.16),q(.013,.004,.189)],12);
      cord(tail,.0052,tint(body,.83));cord(tail.map(a=>[a[0]+.008,a[1],a[2]]),.0038,rim);
      if(resting){
        bar(q(.144,.062,-.02),q(.144,.258,-.02),.035,'metal','#597877',20);
        bar(q(.144,.258,-.02),q(.144,.269,-.02),.034,'metal','#aba9a1',20);
        bar(q(.144,.269,-.02),q(.144,.287,-.02),.027,'inside','#26383b',18);
        const web=path([q(-.12,.096,-.082),q(-.192,.081,-.088),q(-.224,.179,-.127),
          q(-.188,.294,-.096),q(-.034,.336,-.071),q(.011,.266,-.073)],21);
        strap(web,.032,.0029,'#35343a',q.side,'#7b6558');
        q.block(-.183,.292,-.085,.039,.036,.01,'metal','#686156',.24,.196);
        for(let j=1;j<=5;j++)bar(q(.153,.063+j*.016,-.047),q(.184,.078+j*.016,.013),.0053,'cloth','#29303c',5);
        onFloor(x,z,yaw,.366,.205,.398);
        return;
      }
      const bottle=q(.144,.161,-.02);
      cylinder(...bottle,.035,.198,'metal',base===F1?'#459498':z<-1?'#846b5e':z>6?'#acb7c3':'#5b5371',false,21);
      cylinder(...q(.144,.262,-.02),.034,.012,'metal','#aba9a1',false,21);
      cylinder(...q(.144,.277,-.02),.028,.023,'inside','#2b4851',false,21);
      for(let j=1;j<=5;j++)bar(q(.153,.063+j*.016,-.047),q(.184,.078+j*.016,.013),.0053,'cloth','#29303c',5);
      onFloor(x,z,yaw,.337,.308,.229);
    }
    function tote(x,z,yaw){
      const q=rig(x,z,yaw);
      const bag=skin(q,[[.004,.109,.047,0,0],[.014,.137,.059,-.001,-.002],[.057,.139,.065,-.004,-.002],
       [.122,.142,.057,-.002,.002],[.201,.145,.07,.004,.003],[.271,.144,.057,.009,.006],
       [.314,.147,.055,.006,.009],[.331,.151,.051,.007,.009]],
       (p,r,s,t,a)=>{
        p[1]-=.015*(1-r*r)*Math.pow(t,2);
        p[0]+=.004*r*t*Math.sin(7*a+t*7);
        p[2]+=.0084*s*Math.sin(r*10+t*2.8)*Math.cos(2.7*t)+.0041*Math.sin(8*a+2*t);
       },(u,t)=>t>.907?'#bcb599':'#e4d7bb',42,4.1);
      const edge=t=>Array.from({length:49},(_,k)=>bag(k/48,t));
      cord(edge(.985),.0028,'#baa78a');cord(edge(.93),.0014,'#e5cc98');
      q.block(0,.139,0,.223,.229,.082,'inside','#7b6650');
      for(const [dx,y1,v,c,tilt] of [[-.025,.322,-.019,'#a45940',.064],[.018,.278,.022,'#34737a',-.063],[-.03,.297,.001,'#2d4b63',.107]]){
        q.block(dx,y1-.098,v,.183,.204,.017,'canvasBag',c,.01,tilt);
        q.block(dx-.006,y1+.004,v,.171,.003,.012,'paper','#ddd8be',.01,tilt);
      }
      for(const sign of [-1,1]){
        const arc=path([q(-.062,.303,.048*sign),q(-.061,.409,.041*sign),
          q(-.033,.453,.024*sign),q(.029,.447,.018*sign),q(.061,.402,.032*sign),q(.075,.298,.048*sign)],17);
        cord(arc,.0069,'#b79574');
        for(const xx of [-.061,.075])q.block(xx,.297,.058*sign,.022,.046,.004,'canvasBag','#ac8062');
      }
      const c=canvas(384,438);
      if(c){
        paintRect(c,'#ece0c8',0,0,384,438);
        for(let j=0;j<4;j++)for(let i=0;i<4;i++){
          const x=50+i*94,y=52+j*96;
          const col=['#804a3d','#344e69','#c2a27c','#bf6144','#7a7762'][(j*4+i)%5];
          c.fillStyle=col;
          c.beginPath();c.moveTo(x-35,y-28);c.lineTo(x,y-43);c.lineTo(x+36,y-26);c.lineTo(x,y-9);c.closePath();c.fill();
          c.fillStyle=i%2===0?'#a1957e':'#826449';
          c.beginPath();c.moveTo(x-35,y-22);c.lineTo(x-3,y-5);c.lineTo(x-3,y+33);c.lineTo(x-34,y+16);c.closePath();c.fill();
          for(let s=0;s<7;s++)line(c,col,x+4,y-4+s*6,x+36,y-21+s*6,2.7);
        }
        c.font='600 19px sans-serif';c.fillStyle='#624e3a';c.fillText('SPACE      FORM      COLOUR',51,421);
        noise(c,27,812);
      }
      const print=map(c);
      standard('studyPrint',{map:print,roughness:.783,bumpMap:ripstop,bumpScale:.0016},.185,.212);
      // Print on the same triangles as the sack. Independent grids can
      // cross over one another at the valleys between folds.
      cloth(9,7,(u,t)=>{
        const pt=bag((6+u*9)/42,(3+t*7)/14);
        return pt.map((v,i)=>v+q.fwd[i]*.00062);
      },'studyPrint','#fff9ed',[1,1],null,
        (u,t)=>[.5+.5*wrap(Math.cos(TAU*(6+9*u)/42),4.1)/wrap(Math.cos(TAU*6/42),4.1),t]);
      onFloor(x,z,yaw,.282,.327,.131);
    }
    backpack(11.547,-.977,-.409,'#982139',true);
    tote(11.396,-2.276,-1.784);
    base=F2;
    backpack(-1.377,-3.702,1.44,'#2c3746');
    backpack(-1.42,2.607,1.819,'#54524c');
    backpack(-1.385,9.145,1.237,'#3d484b');
  }

  // Photograph on p.12 of the campus reader guide: open mesh, silver
  // steel tubing, grey seat pads and the occasional coral mesh panel.
  function flexBack(){
    const knit=canvas(384,384);
    if(knit){
      knit.clearRect(0,0,384,384);
      for(let j=0;j<32;j++){
        const y=j*12+1;
        line(knit,'#c6c5c3',0,y,384,y,3.1);
        line(knit,'#fffefb',0,y+1.7,384,y+1.7,1.9);
        line(knit,'#f3f1ed',y+2,0,y+2,384,2.9);
        for(let i=0;i<32;i++){
          const x=12*i+2;
          line(knit,(i+j)%2===1?'#fafafa':'#91918f',x,y-.3,x+1.3,y+3.1,1.7);
        }
      }
    }
    const thread=map(knit,.097,.084);
    if(thread)thread.anisotropy=8;
    standard('flexibleBack',{map:thread,transparent:true,opacity:.976,depthWrite:false,roughness:.791,
       side:T.DoubleSide,forceSinglePass:true},.166,.244);
    const pt=(u,v)=>[u*(.1985+.014*v),.494+.411*v+.014*u*u,.183+.065*v-.042*u*u+.007*Math.cos(v*PI*2)];
    const P=[],UV=[],colors=[],idx=[];
    const nx=9,ny=7,n=nx+1;
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const u=2*i/nx-1,v=j/ny;
      P.push(...pt(.952*u,.036+.926*v));UV.push(.404*i/nx,.381*v);
      const edge=.624+.376*Math.min(1,j,ny-j,i,nx-i);
      colors.push(edge,edge,edge);
      if(i===nx||j===ny)continue;
      const a=n*j+i;
      idx.push(a,a+1,a+n+1,a,a+n+1,a+n);
    }
    const g=new T.BufferGeometry();
    for(const [name,arr,k] of [['position',P,3],['color',colors,3],['uv',UV,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,k));
    g.setIndex(idx);g.computeVertexNormals();protos.set('tensionBack',g);
    return pt;
  }
  const backPoint=flexBack();
  function flexChair(x,y,z,yaw,coral,label,compact){
    const p=(a,h,b)=>to3(local(x,z,yaw,a,b),y+h);
    const ink='#282829',steel='#bdbab1';
    const pad=compact?'#707276':'#cdc5b6';
    const frame=compact?'#41454b':ink;
    stamp('seat','inside',frame,...p(0,.389,.002),.443,.062,.421,yaw);
    stamp('seat','cloth',pad,...p(0,.422,-.018),.432,.068,.405,yaw,-.019);
    stamp('tensionBack','flexibleBack',coral?'#f5354d':compact?'#636b6e':'#d8cfc1',x,y,z,1,1,1,yaw);
    for(const j of [-1,1]){
      const rear=p(j*.222,.019,.193),front=p(j*.236,.019,-.192);
      const a=p(j*.169,.408,-.128),b=p(j*.192,.443,.13);
      bar(a,front,.012,'aluminium',steel,7);bar(rear,b,.012,'aluminium',steel,7);
      bar(a,b,.012,'aluminium',steel,7);
      for(const q of [rear,front])cylinder(...q,.015,.032,'inside','#59544b',false,7);
      const foot=p(j*.198,.507,.151);
      beam(b,foot,.032,.024,'inside',frame);
      const hinge=p(j*.209,.431,.111);
      bar(hinge,foot,.014,'inside',frame);
      bar(foot,p(...backPoint(j,.13)),.014,'inside',frame);
      for(let q=0;q<3;q++)beam(p(...backPoint(j,q/3)),p(...backPoint(j,(q+1)/3)),.0207,.021,'inside',frame);
      if(!compact){
        const e=p(j*.221,.637,.107),f=p(j*.223,.641,-.191);
        beam(p(j*.216,.453,.092),e,.037,.022,'inside',frame);
        beam(e,f,.019,.043,'inside','#333334');
        bar(p(j*.216,.423,-.054),p(j*.223,.633,.021),.0105,'aluminium','#a8a6a2',7);
      }
    }
    for(const v of [0,1])for(let i=0;i<6;i++){
      const a=p(...backPoint(i/3-1,v)),b=p(...backPoint((i+1)/3-1,v));
      beam(a,b,v?.024:.032,.023,'inside',frame);
    }
    // A narrow vertical tablet parked against the right arm. A gap
    // between the two seat pans keeps the chrome legs visible.
    if(!compact){
      const sx=.247;
      bar(p(.217,.563,-.144),p(.253,.563,-.144),.018,'metal','#616061',10);
      const profile=[[-.231,.617],[-.215,.648],[.061,.644],[.091,.615],[.088,.424],
        [.043,.358],[-.042,.329],[-.158,.331],[-.207,.357]];
      const edge=(i,t)=>p(sx+t,profile[i][1],profile[i][0]);
      for(let i=0;i<profile.length;i++){
        const j=(i+1)%profile.length;
        quad('inside','#383634',edge(i,-.006),edge(j,-.006),edge(j,.006),edge(i,.006));
        if(i===0||j===0)continue;
        tri('inside','#373637',edge(0,.006),edge(i,.006),edge(j,.006));
        tri('inside','#373637',edge(0,-.006),edge(j,-.006),edge(i,-.006));
      }
      bar(p(sx-.022,.548,-.165),p(sx+.01,.548,-.165),.011,'metal',steel,11);
    }
    shadow(x,y,z,.784,.811,yaw,.847);
    collider(x,y+.223,z,.452,.45,.416,yaw);
    const rear=p(0,.674,.203);
    collider(rear[0],rear[1],rear[2],.431,.462,.032,yaw);
    seatMarker(x,y+.455,z,yaw,label,y);
  }

  // Hinged study laptops at the table beside the east windows.
  // The study slides are original diagrams of this model and its light.
  const hylids=[];
  function keyboard(p){
    const rows=[
      ['~','1','2','3','4','5','6','7','8','9','0','−','⌫'],
      ['↹','Q','W','E','R','T','Y','U','I','O','P','[',']'],
      ['⇪','A','S','D','F','G','H','J','K','L',';',"'","↵"],
      ['⇧','Z','X','C','V','B','N','M',',','.','/','↑','⇧'],
      ['ctrl','fn','alt','','','','','','','','←','↓','→']
    ];
    if(!mat.keytops){
      const face=canvas(13*64,5*64);
      if(face){
        paintRect(face,'#36363a',0,0,832,320);
        for(let i=0;i<5;i++)for(let j=0;j<13;j++){
          const x=j*64,y=i*64;
          const g=face.createRadialGradient(x+32,y+24,9,x+32,y+24,45);
          g.addColorStop(0,'#343235');g.addColorStop(1,'#45444a');
          face.fillStyle=g;face.fillRect(x+1,y+1,62,62);
          line(face,'#85858a',x+4,y+2,x+60,y+2,1.4);
          line(face,'#24232a',x+4,y+61,x+60,y+61,2.5);
          face.textAlign='center';face.fillStyle='#fcf9f4';
          face.font=rows[i][j].length>1?'15px sans-serif':'22px sans-serif';
          face.fillText(rows[i][j],x+32,y+40);
          if(i===2&&(j===4||j===7))line(face,'#d0cfcb',x+27,y+52,x+37,y+52,2);
        }
        noise(face,9,237);
      }
      standard('keytops',{map:map(face),roughness:.618},.183,.263);
    }
    for(let i=0;i<5;i++)for(let j=0;j<13;j++){
      if(!rows[i][j])continue;
      const x=(j-6)*.0221,z=-.086+i*.0222;
      const a=(j+.014)/13,b=(j+.986)/13,c=1-(i+.986)/5,d=1-(i+.014)/5;
      const q=(a,b)=>p(x+a*.00996,.02062,z+b*.0094);
      quad('keytops','#fcfcfc',q(-1,1),q(1,1),q(1,-1),q(-1,-1),[[a,c],[b,c],[b,d],[a,d]]);
    }
  }
  function studySlide(second){
    const c=canvas(1024,636);
    if(!c)return null;
    const ink='#314550',wash='#e7e9e4',accent=second?'#ba5b3b':'#147672';
    const txt=(t,x,y,n=16,col=ink,weight=400)=>{
      c.fillStyle=col;c.font=weight+' '+n+'px sans-serif';c.fillText(t,x,y);
    };
    paintRect(c,ink,0,0,1024,636);
    paintRect(c,wash,13,38,998,585);
    txt('●    文件      视图      插入      标注',36,26,14,'#f5f6f2');
    txt('涵泳   /   空间观察',832,26,14,'#f3f3ec');
    paintRect(c,'#d3d7d3',13,38,148,585);
    for(let i=0;i<5;i++){
      const y=63+111*i;
      paintRect(c,i===(second?3:1)?accent:'#c2c6c2',25,y-5,125,88);
      paintRect(c,'#f9f8f2',29,y,117,78);
      line(c,ink,36,y+7,89,y+7,2);
      if(i===1||i===3){
        for(let u=0;u<3;u++)dot(c,'#dae3df',50+u*30,y+39+(u%2)*6,12);
      }else for(let j=0;j<5;j++)paintRect(c,j===2?accent:'#adb6b3',41+j*19,y+25+6*((i+j)%4),12,39-6*((i+j)%4));
      line(c,'#b0b4ac',36,y+68,131,y+68,2);
    }
    paintRect(c,'#faf9f3',181,76,814,515);
    txt(second?'04  /  SECTION':'02  /  OBSERVATION',223,128,16,accent,700);
    txt(second?'书墙之间的光':'环灯与窗边座席',223,186,35,ink,700);
    line(c,'#c8ccc7',223,212,951,212,1);
    if(!second){
      const start=246;
      for(let j=0;j<=20;j++){
        line(c,'#dfded9',start+21*j,239,start+21*j,523,1);
        if(j<=13)line(c,'#dfded9',start,239+21*j,666,239+21*j,1);
      }
      paintRect(c,'#d9c6a6',start+53,344,308,106);
      for(let i=0;i<3;i++){
        const x=start+109+101*i;
        for(const d of [-1,1])paintRect(c,ink,x-21,377+d*74,43,37);
        c.beginPath();c.arc(x,396,48,0,TAU);c.strokeStyle=accent;c.lineWidth=2.3;c.stroke();
        dot(c,accent,x,396,5);
        c.setLineDash([5,4]);line(c,accent,x,268,x,510,1.1);c.setLineDash([]);
      }
      line(c,ink,start+110,270,start+211,270,1.4);txt('1.03 m',start+128,263,15,ink);
      txt('01',710,282,19,accent,700);txt('均匀照明',759,282,19);
      txt('02',710,333,19,accent,700);txt('桌面供电',759,333,19);
      txt('03',710,384,19,accent,700);txt('遮阳织物',759,384,19);
      txt('PLAN   /   STUDY',710,507,14,ink,600);
    }else{
      const grad=c.createLinearGradient(926,260,305,490);
      grad.addColorStop(0,'#ffd580');grad.addColorStop(1,'#fff3d500');
      c.fillStyle=grad;
      c.beginPath();c.moveTo(921,239);c.lineTo(921,466);c.lineTo(272,466);c.closePath();c.fill();
      line(c,ink,237,466,931,466,3);
      line(c,ink,237,238,931,238,3);
      for(let j=0;j<3;j++){
        const x=275+187*j;
        line(c,ink,x,238,x,466,3);line(c,ink,x+49,238,x+49,466,3);
        for(let k=1;k<9;k++)line(c,ink,x,238+25.2*k,x+49,238+25.2*k,1.4);
        line(c,ink,x+104,238,x+104,277,1);
        line(c,accent,x+84,278,x+124,278,3);
        line(c,ink,x+83,425,x+148,425,2);
        for(const s of [87,144])line(c,ink,x+s,425,x+s,466,2);
      }
      line(c,accent,920,242,920,458,3);line(c,accent,918,244,344,463,1.5);
      txt('WEST',240,513,15,ink,600);txt('EAST',882,513,15,ink,600);
    }
    line(c,'#c8ccc7',223,543,951,543,1);
    txt('空间观察   /   学习区草图',225,568,13,ink);txt(second?'04':'02',917,568,13,ink,600);
    return map(c);
  }
  const paperScreens=new Map();
  function notebook(p,yaw,second,startClosed=false){
    const top=1.807,hinge=p(0,.0263,-.1107);
    const pivot=new T.Group();
    pivot.name='协作学习区 · 笔记本电脑转轴';
    pivot.position.fromArray(hinge);pivot.rotation.order='YXZ';pivot.rotation.y=yaw;
    getZone('detail').add(pivot);
    const lid={pivot,offset:[0,.1105,0],size:[.351,.221,.008],parkWhenClosed:true,active:false};
    hylids.push(lid);
    for(const u of [-.117,.117]){
      bar(p(u-.027,.021,-.11),p(u+.027,.021,-.11),.0073,'metal','#8b837e',11);
      bar(p(u-.019,.021,-.11),p(u+.019,.021,-.11),.0076,'inside','#464248',11);
    }
    const lidMat=new T.MeshStandardMaterial({color:second?0x8e8d91:0xbdbbb4,metalness:.627,roughness:.392});
    materials.add(lidMat);lightMaterial(lidMat,'aluminium',.167,.245);
    const panel=new T.Mesh(new RoundedBoxGeometry(.351,.221,.007,2,.0032),lidMat);
    panel.name='铝质顶盖';panel.position.y=.1105;panel.castShadow=panel.receiveShadow=true;pivot.add(panel);
    if(!paperScreens.has(second))paperScreens.set(second,studySlide(second));
    const texture=paperScreens.get(second);
    const lcdMat=new T.MeshStandardMaterial({map:texture,emissiveMap:texture,emissive:0xe5f3fb,roughness:.282,color:0x1f2733,metalness:.15});
    materials.add(lcdMat);
    const lcd=new T.Mesh(new T.PlaneGeometry(.344,.214),lcdMat);
    lcd.name=second?'草图 · 书墙之间的光':'草图 · 环灯与窗边座席';
    lcd.position.set(0,.1105,.0037);pivot.add(lcd);
    let angle=startClosed?0:top,w=0,open=!startClosed;
    const west=hinge[1]>F2,hit=world(p(0,.105,-.077));
    function pose(a){
      pivot.rotation.x=PI*.5-a;
      // Keep the selectable centre on the actual moving lid, including the
      // two east-table machines approached from behind the sled chairs.
      const q=world(p(0,.028+.11*Math.sin(a),-.111+.11*Math.cos(a)));
      for(let i=0;i<3;i++)hit[i]=q[i];
      lcdMat.emissiveIntensity=.875*clamp((a-.097)/.492);
      lcd.visible=a>.024;
    }
    pose(angle);
    const motor={get angle(){return angle},get velocity(){return w},move(dt){
      const target=open?top:0;
      if(target===angle||dt<=0)return;
      for(let u=Math.min(dt,.25);u>1e-8;){
        const t=Math.min(u,1/90);u-=t;
        const delta=target-angle;
        const v=Math.sign(delta)*Math.min(3.184,Math.sqrt(2*12.44*Math.abs(delta)));
        w+=clamp(v-w,-13.246*t,13.246*t);
        if(Math.abs(delta)<=Math.abs(w*t)+.00014){
          angle=target;w=0;break;
        }
        angle+=w*t;
      }
      pose(angle);lid.active=true;
    }};
    screenMotors.push(motor);
    interact.push({
      pos:hit,reach:west?1.785:1.733,notebook:motor,lid,
      get label(){return open?'合上电脑屏幕':'打开电脑屏幕'},
      action(){open=!open;return open?'展开电脑屏幕。':'合上电脑屏幕。'}
    });
  }
  function powerStrip(y){
    const brown='#484441';
    // Flush power access by the foot of the table.
    const x=11.273,z=-1.811;
    box(x,y+.0016,z,.139,.004,.139,'metal','#665849');
    box(x,y+.004,z,.124,.002,.124,'metal','#4e4941');
    box(x,y+.0053,z+.002,.108,.001,.099,'metal','#756c5d');
    box(x,y+.006,z+.048,.037,.001,.006,'metal','#352e26');
    for(const dx of [-.06,.06])for(const dz of [-.059,.059])
      cylinder(x+dx,y+.005,z+dz,.003,.002,'metal','#bcb6a5',false,8);
    // Steel foot rail and a cable tray on the underside of the worktop.
    box(13.1,y+.161,-2.011,2.928,.094,.095,'metal',brown);
    // A dark, low platform ties the end frames together above the floor.
    // The two cable recesses leave the existing power lead free to descend.
    for(const [x,w]of [[12.239,1.204],[13.831,1.444]]){
      box(x,y+.182,-2.011,w,.039,1.098,'metal','#403830');
      box(x,y+.204,-2.011,w-.014,.008,1.074,'inside','#474139');
      for(const d of [-1,1])box(x,y+.201,-2.011+d*.534,w-.016,.012,.009,'metal','#574e46');
    }
    for(const d of [-1,1])box(12.975,y+.182,-2.011+d*.312,.271,.038,.476,'metal','#4c443b');
    for(const x of [11.661,14.529])for(const d of [-1,1]){
      stamp('cyl8','metal','#a99b82',x,y+.21,-2.011+d*.507,.008,.005,.008);
    }
    for(const x of [11.631,14.573]){
      box(x,y+.184,-2.011,.041,.127,.077,'metal',brown);
      box(x,y+.131,-2.011,.043,.052,1.289,'metal',brown);
      for(const s of [-1,1])box(x,y+.134,-2.011+.608*s,.046,.059,.014,'inside','#4b4645');
    }
    box(13.106,y+.641,-2.011,2.69,.044,.283,'metal','#332f2a');
    const wire=(pts,r,color)=>{
      const path=new T.CatmullRomCurve3(pts.map(([x,h,z])=>V(x,y+h,z)),false,'centripetal').getPoints(31);
      for(let j=1;j<path.length;j++)bar(path[j-1].toArray(),path[j].toArray(),r,'inside',color,5);
    };
    for(const s of [1,-1]){
      const x=13.102+.771*s;
      box(x-.054,y+.78,-2.011,.081,.025,.079,'inside','#41404a');
      box(x-.053,y+.822,-2.011,.059,.066,.065,'inside','#e2ddd3');
      for(const v of [-1,1])box(x+.046,y+.77,-2.011+v*.016,.013,.004,.008,'metal','#39332d');
      collider(x-.053,y+.8,-2.011,.069,.103,.069);
    }
    wire([[11.939,.767,-1.772],[11.918,.76,-1.822],[11.92,.756,-1.885],
      [12.086,.757,-1.931],[12.206,.758,-1.895],[12.29,.779,-1.947],[12.278,.857,-2.011]],.00276,'#edeadd');
    wire([[13.297,.767,-2.223],[13.334,.759,-2.218],[13.399,.757,-2.139],
      [13.524,.756,-2.153],[13.693,.758,-2.199],[13.785,.78,-2.134],[13.82,.857,-2.011]],.00256,'#383634');
    box(11.939,y+.768,-1.772,.024,.009,.016,'metal','#c9c8c1',-.129);
    box(13.297,y+.768,-2.223,.024,.009,.016,'metal','#777777',-.104);
  }

  // East window in the collaborative study area. The cloth winds on
  // a tubular roll. Its changing radius is obtained from the wound area.
  const screenMotors=[];
  function rollerPair(){
    const root=getZone('reading');
    const pitch=7.04/6,top=LOW-.153,rollerX=18.704,w=pitch-.052;
    const template=canvas(512,512);
    if(template){
      paintRect(template,'#f4f0df',0,0,512,512);
      for(let j=0;j<512;j+=4){
        line(template,'#86816e77',0,j,512,j,1.19);
        line(template,'#fffef4ca',0,j+1.5,512,j+1.5,.95);
        line(template,'#6b62562d',j,0,j,512,1.48);
      }
      noise(template,9);
    }
    const thread=map(template,.512,.512);
    const casement=new T.MeshStandardMaterial({color:0xc2beac,metalness:.536,roughness:.431});
    materials.add(casement);lightMaterial(casement,'aluminium',.14,.19);
    const headMaterial=new T.MeshStandardMaterial({map:thread,roughness:.85,color:0xeae8df});
    materials.add(headMaterial);lightMaterial(headMaterial,'cloth',.19,.29);
    const screenMat=new T.MeshStandardMaterial({color:0xe1e5dc,map:thread,roughness:.824,
      emissive:0xe6f4f7,emissiveIntensity:.329,opacity:.952,transparent:true,
      depthWrite:true,side:T.DoubleSide,forceSinglePass:true});
    materials.add(screenMat);lightMaterial(screenMat,'blind',.196,.313);
    nights.push(t=>{screenMat.emissiveIntensity=.292*(1-t)+.026;});
    const register=(name,g,mat)=>{
      const m=new T.Mesh(g,mat);m.name=name;m.castShadow=true;m.receiveShadow=true;
      root.add(m);return m;
    };
    // Track, end plates, pin bearings and a pair of chain stops.
    box(rollerX+.021,LOW-.068,-2.676,.152,.123,5.851,'metal','#bfbab0');
    box(rollerX-.061,LOW-.061,-2.675,.018,.124,5.853,'inside','#dedbce');
    const full=3.584,up=.065;
    for(let k=0;k<2;k++){
      const z=.81-(k+2.5)*pitch;
      const end=z+(k?-1:1)*(w/2-.031);
      for(const sign of [-1,1]){
        box(rollerX,top+.061,z+sign*(w/2+.004),.127,.201,.022,'metal','#b2aa9c');
        bar([rollerX,top,z+sign*(w/2-.032)],[rollerX,top,z+sign*(w/2+.012)],.041,'inside','#c8bcae',16);
      }
      const drum=register('遮阳帘 · 卷筒',new T.CylinderGeometry(1,1,w-.022,28),headMaterial);
      drum.position.set(rollerX,top,z);drum.rotation.x=PI*.5;
      const slat=register('遮阳帘 · 压条',new T.BoxGeometry(.023,.033,w+.008),casement);
      const cols=11,rows=37,pos=[],uv=[],indices=[];
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        const x=i/cols,h=j/rows;
        pos.push(0,-h*full,(x-.5)*w);uv.push(x*w,(1-h)*full);
        if(j===rows||i===cols)continue;
        const a=(cols+1)*j+i,b=a+cols+1;
        indices.push(a,b,b+1,a,b+1,a+1);
      }
      const cloth=new T.BufferGeometry();
      const P=new T.Float32BufferAttribute(pos,3),U=new T.Float32BufferAttribute(uv,2);
      P.setUsage(T.DynamicDrawUsage);U.setUsage(T.DynamicDrawUsage);
      cloth.setAttribute('position',P);cloth.setAttribute('uv',U);
      cloth.setIndex(indices);cloth.computeBoundingSphere();cloth.computeVertexNormals();
      const curtain=register('遮阳帘 · 防眩织物',cloth,screenMat);
      curtain.position.set(rollerX,top,z);curtain.renderOrder=3;
      let drop=k?.233:2.909,target=drop,way=k?1:-1,speed=0,tip=0,velocity=0;
      let rest=false;
      const signal=k?'y':'x';
      function hang(){
        const r=Math.sqrt(.023**2+.00049*(full-drop)/PI);
        drum.scale.set(r,1,r);
        drum.rotation.y=-2*PI*(r-.023)/.00049;
        slat.position.set(rollerX-r+tip,top-drop,z);
        for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
          const a=j*(cols+1)+i,s=j/rows,u=i/cols;
          const slack=(Math.sin(PI*s)*Math.sin(PI*u)*.00142+Math.sin(TAU*(u*2.05+s*.96))*.00037)*drop;
          P.setXYZ(a,-r+tip*s+slack,-s*drop,(u-.5)*w);U.setY(a,(1-s)*drop);
        }
        P.needsUpdate=U.needsUpdate=true;cloth.computeVertexNormals();
        curtainLight.value[signal]=top-drop;
      }
      // A taut bead loop beside the end plate and two push-buttons on
      // the mullion. Both commands can be interrupted during travel.
      const base=1.128,control=rollerX-.087;
      for(const sign of [-1,1]){
        const axis=rollerX+sign*.022;
        bar([axis,base,end],[axis,top,end],.0021,'inside','#d1cabb',5);
        for(let j=0;j<43;j++)stamp('ball','inside','#dacfb6',axis,base+.052+j*.016,end,.0041,.0041,.0041);
      }
      box(rollerX,base,end,.061,.104,.022,'metal','#b5b2a9');
      box(control,1.312,end,.032,.168,.064,'inside','#e3decb');
      for(const s of [-1,1]){
        box(control-.018,1.314+.037*s,end,.009,.054,.042,'metal','#bbb5a9');
        for(const j of [-1,1])bar([control-.024,1.311+.04*s,end],[control-.024,1.311+.04*s-.008*s,end+.01*j],.0015,'inside','#423f38',5);
      }
      const motor={
        get drop(){return drop},get target(){return target},get speed(){return speed},
        move(dt){
          if(rest||dt<=0)return;
          for(let time=Math.min(dt,.25);time>1e-8;){
            const t=Math.min(time,1/75);time-=t;
            const diff=target-drop;
            const v=Math.sign(diff)*Math.min(1.071,Math.sqrt(2*2.86*Math.abs(diff)));
            const dv=clamp(v-speed,-3.06*t,3.06*t);
            speed+=dv;
            if(Math.abs(diff)<=Math.abs(speed*t)+.0001){drop=target;speed=0}
            else drop+=speed*t;
            velocity+=(-48*tip-3.61*velocity)*t+dv*.034;
            tip+=velocity*t;
          }
          if(Math.abs(velocity)<.00081&&Math.abs(tip)<.00018&&Math.abs(target-drop)<.0001) {
            velocity=tip=speed=0;rest=true;
          }
          hang();
        }
      };
      hang();screenMotors.push(motor);
      const station={
       pos:world([control-.031,1.317,end]),reach:1.754,blind:motor,
       get label(){return Math.abs(speed)>.01?'停住卷帘':way<0?'升起遮阳帘':'放下遮阳帘'},
       action(){
         const stop=Math.abs(speed)>.01;
         if(stop){target=drop;speed=0;rest=false;return '已停住遮阳帘。'}
         target=way<0?up:full;way*=-1;rest=false;
         return target===up?'正在升起遮阳帘。':'正在放下遮阳帘。';
       }
      };
      interact.push(station);
    }
  }

  // Two fictitious reader briefings. The room and 70-seat maximum are
  // documented. Attendance, poses, handouts and demonstration times are ours.
  const conference101={
    key:'hy101',hours:[[9.5,10+1/3],[15+1/6,16]],registered:55,
    floor:F1+.007,desk:[5.227,-15.169],speaker:[5.227,-15.687],
    target:[8.192,2.311,-15.828],spots:[],controller:null,actor:null
  };
  function seatLecture(place,row,col){
    const C=conference101,rank=row*10+col,s=C.spots;
    place.theatre=C.key;place.row=row+1;place.seat=col+1;
    const gen=classRng(708009+rank*137071);
    // Leave space for people entering both rear doors and beside the stand.
    const score=gen()+(.4*Math.abs(col-5)/5)+(row===6?.27:row===0?.177:0)+
      (row===0&&col<3?.784:0);
    s.push({place,score,rank});
  }
  function register101(){
    const C=conference101;
    const target=world(C.target);
    const audience=({place,rank})=>{
      const {x,y,z,a}=place,random=classRng(185709+rank*7817);
      const dx=target[0]-x,dz=target[2]-z;
      const yaw=PI-a,delta=Math.atan2(dx,dz)-yaw;
      const alpha=Math.atan2(Math.sin(delta),Math.cos(delta));
      return {
        x,y,z,yaw,place,type:[0,1,2,3,4,5,6,7,9][Math.floor(random()*9)],
        audience:C.key,activity:'sit',neutralYaw:clamp(alpha,-.758,.758)*.774+random()*.101-.045,
        neutralPitch:Math.atan2(y+.731-target[1],Math.hypot(dx,dz))*.718,
        scale:.864+.072*random(),width:.936+.058*random(),reading:false,standing:false,
        key:162741+rank,id:-1,seed:random(),active:random()
      };
    };
    const list=C.spots.slice().sort((a,b)=>a.score-b.score).slice(0,C.registered);
    C.presenter=world([C.speaker[0],C.floor,C.speaker[1]]);
    if(!climate)return;
    const scope=getZone('reading');
    (campusData.programmes??={})[C.key]=C.hours;
    (campusData.lectureStages??=[]).push(({add,actors,talks})=>{
      // The campus-wide sampler consumes a deterministic stream for each
      // existing seat. Replace only the local 101 and group-room seats
      // after sampling, keeping the casts of other buildings unchanged.
      const ours=new Set(C.spots.map(o=>o.place));
      for(const room of seminarRooms.values())for(const place of room.seats)ours.add(place);
      let installed=false;
      campusData.updates.push(()=>{
        if(installed)return;
        const readers=campusData.walkers?.readers;
        if(!readers)return;
        for(let i=readers.length-1;i>=0;i--)if(ours.has(readers[i].place)){
          readers[i].place.occupied=false;
          readers.splice(i,1);
        }
        for(const item of list)readers.push(audience(item));
        populateStudy(readers);
        installed=true;
      });
      const [x,y,z]=C.presenter;
      const a=add(actors,{role:'lecturer',activity:'serve',type:2,scale:.982,
        desk:1.037,x,y,z,yaw:yaw0,posture:.063,width:.967,head:0,nod:0,serve:.56,
        room:C.key,top:0x304459,pants:0x242a33,gesture:0,clench:.15});
      const rightHand={p:V(),dir:V(),amount:1,roll:0,grip:.126};
      const leftHand={p:V(),dir:V(),amount:1,roll:0,grip:.059};
      a.hands=[leftHand,rightHand];
      Object.assign(a,{scope,key:162737,live:false,manualUntil:-100,next:0,
        button:C.controller.button,
        page(){
          if(C.controller.down&&C.controller.ready){a.changes=(a.changes??0)+1;C.controller.next(false)}
        },
        present(actor,t){
          const phase=.689*t+.391;
          // From the left edge the far half of the room lies to local +X.
          actor.head=lerp(.507+.272*Math.sin(phase*.859)+.126*Math.cos(phase*1.965),-.415,actor.press);
          actor.nod=lerp(-.055+.059*Math.sin(phase*1.558),.451,actor.press);
          actor.posture=.073+.028*Math.cos(phase*1.34)+.051*actor.press;
          const k=actor.press,arc=4*k*(1-k);
          rightHand.p.set(-.326+.001*k,1.187-.03196*k+.049*arc+.016*(1-k)*Math.sin(phase*2.31),
            .322+.135*k+.022*(1-k)*Math.cos(phase*.632));
          rightHand.p.multiplyScalar(1/actor.scale);rightHand.p.x/=actor.width;
          rightHand.dir.set(.21-.033*k,-.173-.092*k,.96).normalize();
          rightHand.grip=.18-.121*k;
          const gesture=actor.gesture;
          leftHand.p.set(.331+.075*gesture,1.142+.269*gesture+.010*Math.sin(phase),
            .339+.106*gesture+.037*Math.cos(phase*.889));
          leftHand.p.multiplyScalar(1/actor.scale);leftHand.p.x/=actor.width;
          leftHand.dir.set(-.21-.21*gesture,-.172+.516*gesture,.96).normalize();
          leftHand.grip=actor.clench;
          // Begin the 4.5 mm key travel only when the index tip actually
          // reaches its top. The final approach is 0.211 m per unit of k.
          C.controller.touch(Math.max(0,1-(1-k)*46.8));
        }
      });
      C.actor=a;talks.set(C.key,a);
    });
  }
  function lectureManual(){
    const a=conference101.actor;
    if(a){
      a.manualUntil=(a.time??0)+90;
      a.next=a.manualUntil;a.pressed=false;
    }
  }
  function frontDetails(){
    const y=F1,wall=-15.943;
    // Slightly recessed seam of the equipment cupboard, metal pulls and
    // a shadow line below the indirectly illuminated perimeter of the room.
    for(const x of [3.827,4.352,4.371,4.907,5.411,6.043]){
      box(x,y+1.273,wall,.008,2.548,.011,'inside','#6b4a32');
    }
    box(4.918,y+2.542,wall,2.196,.008,.012,'inside','#76543a');
    for(const x of [4.308,4.411]){
      for(const h of [.784,1.196])bar([x,y+h,wall],[x,y+h,wall+.058],.0085,'metal',IRON);
      bar([x,y+.746,wall+.055],[x,y+1.231,wall+.055],.011,'metal',CHARCOAL,10);
    }
    box(5.759,y+1.198,wall+.005,.41,.639,.021,'metal','#7e5e43');
    box(5.759,y+1.198,wall+.026,.38,.601,.018,'oak','#b18d71');
    textAt('设备柜',5.759,y+1.242,wall+.037,.246,.079,0,'#773e35',{px:32});
    for(const x of [3.874,11.631]){
      const k=x<5?1:-1;
      box(x,3.543,-15.511,.248,.486,.249,'inside','#373332');
      box(x,3.536,-15.375,.227,.444,.028,'metal','#292927');
      for(let j=0;j<18;j++)box(x,3.336+j*.023,-15.357,.191,.005,.004,'inside','#474343');
      box(x-.136*k,3.591,-15.53,.051,.104,.07,'metal','#635948');
    }
    for(const z of [-15.816,-10.345]){
      box(7.753,LOW-.043,z,8.083,.072,.193,'inside','#715843');
      box(7.753,LOW-.082,z,8.073,.014,.189,'inside','#b79878');
    }
    for(const x of [3.813,11.684]){
      box(x,LOW-.049,-13.12,.191,.074,5.561,'inside','#73583b');
      for(const z of [-14.98,-13.841,-12.68,-11.535,-10.371])
        box(x+(x<4?-.121:.121),2.05,z,.006,3.929,.008,'inside','#846040');
    }
  }
  function lectureDesk(){
    const C=conference101,[x,z]=C.desk,Y=C.floor;
    const p=(u,h,v)=>[x+u,Y+h,z+v],black='#373434',rim='#8c847a';
    // Cantilevered mobile lectern shown in the public room photograph.
    box(...p(0,1.012,0),.875,.036,.524,'metal','#56504a');
    box(...p(0,1.034,0),.888,.017,.534,'inside','#d3cab8');
    box(...p(0,.985,0),.781,.026,.458,'inside','#4b4843');
    box(...p(0,.071,0),.557,.026,.324,'metal','#46433d');
    for(const s of [-1,1]){
      box(...p(.243*s,.056,0),.076,.052,.447,'metal',black);
      for(const t of [-1,1]){
        const e=p(.243*s,.031,t*.181);
        bar([e[0]-.023,e[1],e[2]],[e[0]+.023,e[1],e[2]],.031,'inside','#272728',12);
        bar([e[0]-.025,e[1],e[2]],[e[0]+.025,e[1],e[2]],.015,'metal','#888079',12);
      }
    }
    beam(p(0,.08,-.101),p(0,.958,.152),.118,.206,'metal','#393632');
    beam(p(.003,.096,-.079),p(.003,.969,.177),.066,.216,'metal','#625c55');
    box(...p(0,.957,.059),.326,.046,.214,'metal',black);
    shadow(x,Y-.004,z,1.255,.738,0,.867);
    collider(x,Y+.488,z,.46,.973,.332);
    collider(x,Y+1.015,z,.887,.053,.532);
    // Axis of the microphone stays clear of the speaker's right hand.
    cylinder(...p(-.391,1.057,.179),.041,.031,'metal',black,false,14);
    const gooseneck=new T.CatmullRomCurve3([
      V(...p(-.391,1.074,.179)),V(...p(-.384,1.279,.131)),
      V(...p(-.331,1.391,.053)),V(...p(-.242,1.467,-.116))
    ]).getPoints(10);
    for(let i=1;i<gooseneck.length;i++)bar(gooseneck[i-1].toArray(),gooseneck[i].toArray(),.0066,'metal','#312d2a',7);
    bar(p(-.242,1.467,-.116),p(-.218,1.488,-.166),.0138,'inside','#292626',10);
    bar(p(-.238,1.471,-.124),p(-.235,1.474,-.129),.0141,'screen','#bc4740',10);
    const computer=p(.047,1.047,.002);
    deskLaptop(...computer,PI);
    const glass=p(.359,1.136,.118);
    cylinder(...glass,.032,.187,'glass','#a7c1ce',false,17);
    cylinder(...p(.359,1.119,.118),.029,.135,'courtGlass','#99c6d6',false,17);
    cylinder(...p(.359,1.237,.118),.021,.013,'inside','#adbfc6',false,14);
    cylinder(...p(.359,1.13,.118),.0326,.051,'paper','#d2d9db',false,18);
    collider(...glass,.053,.193,.053);
    const remote=p(-.284,1.053,-.033);
    shadow(remote[0],Y+1.034,remote[2],.117,.194,0,.784);
    box(...remote,.059,.021,.142,'inside','#292929',-.042);
    box(...p(-.287,1.064,-.069),.024,.004,.019,'metal',rim);
    box(...p(-.287,1.064,.019),.041,.004,.025,'metal',rim);
    box(...p(-.313,1.056,.004),.003,.007,.013,'screen','#73a35b');
    cylinder(...p(-.285,1.064,-.035),.0172,.0059,'metal','#46484b',false,15);
    return p(-.285,1.07,-.035);
  }

  // One continuous mould with a handhold above the seat pan. The rounded
  // edge also returns around the handhold, visible from both sides.
  function chairProto(detailed){
    // depth, height, half span, transverse rise, sweep, handhold half width
    const profile=[
      [-.226,.414,.186,.008,.012,.105],[-.222,.433,.206,.006,.013,.112],
      [-.204,.447,.217,.007,.012,.122],[-.162,.452,.222,.009,.006,.125],
      [-.084,.448,.225,.016,.001,.125],[.029,.442,.227,.02,-.003,.125],
      [.109,.443,.226,.024,-.01,.119],[.151,.45,.223,.022,-.015,.099],
      [.173,.46,.222,.02,-.019,.124],[.186,.475,.219,.016,-.021,.133],
      [.195,.501,.217,.012,-.024,.135],[.201,.542,.217,.009,-.026,.132],
      [.204,.558,.218,.008,-.027,.124],[.207,.566,.219,.008,-.028,.1],
      [.213,.591,.222,.007,-.029,.11],[.229,.658,.227,.006,-.036,.115],
      [.262,.758,.234,.005,-.043,.124],[.271,.793,.23,.003,-.041,.122],
      [.273,.803,.221,.002,-.039,.119],[.274,.807,.207,.002,-.036,.117]];
    const cols=12,rows=profile.length-1;
    const xSteps=detailed?Array.from({length:cols+1},(_,i)=>i):[0,1,3,5,6,7,9,11,12];
    const ySteps=detailed?Array.from({length:rows+1},(_,i)=>i):[0,1,3,5,7,9,11,13,15,17,19];
    const p=[],rgb=[],uv=[],idx=[],edge=new Map(),grid=[];
    const add=(point,k,u,v)=>{
      const n=p.length/3;
      p.push(point.x,point.y,point.z);rgb.push(k,k,k);uv.push(u,v);return n;
    };
    const sample=(i,j)=>{
      const [z,h,w,lift,dish,cut]=profile[i];
      const s=(j-6)/3,dx=Math.abs(s)<=1?s*cut:Math.sign(s)*lerp(cut,w,Math.abs(s)-1);
      const k=(dx/w)**2;
      const bow=Math.max(0,1-s*s);
      return V(dx,h+k*lift+(i===13?.005*bow:0),z+k*dish-(i===7?.003*bow:0));
    };
    for(const i of ySteps){
      const row=[];
      for(const j of xSteps){
        if(i>7&&i<13&&j>3&&j<9){row.push(-1);continue;}
        const q=sample(i,j);
        const along=sample(Math.min(i+1,rows),j).sub(sample(Math.max(i-1,0),j));
        const across=sample(i,Math.min(j+1,cols)).sub(sample(i,Math.max(0,j-1)));
        const d=along.cross(across).normalize().multiplyScalar(.0045);
        const k=.982-.077*((j-6)/6)**2-(i===0?.047:0);
        row.push(add(q.clone().add(d),k,j/cols,i/rows));
        add(q.sub(d),k*(i>10?.862:.755),j/cols,i/rows);
      }
      grid.push(row);
    }
    function loop(a,b){
      if(edge.has(b+':'+a))edge.delete(b+':'+a);
      else edge.set(a+':'+b,[a,b]);
    }
    for(let i=0;i<ySteps.length-1;i++)for(let j=0;j<xSteps.length-1;j++){
      if(ySteps[i]>=7&&ySteps[i]<13&&xSteps[j]>=3&&xSteps[j]<9)continue;
      const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];
      idx.push(a,b,c,a,c,d,a+1,d+1,c+1,a+1,c+1,b+1);
      loop(a,b);loop(b,c);loop(c,d);loop(d,a);
    }
    const rims=new Map(),middle=new Map(),vec=k=>V().fromArray(p,3*k);
    if(!detailed){
      for(const [a,b] of edge.values())idx.push(b,a,a+1,b,a+1,b+1);
      edge.clear();
    }
    for(const [a,b] of edge.values()){
      const outward=vec(b).sub(vec(a)).cross(vec(a).sub(vec(a+1))).normalize();
      for(const k of [a,b]){
        if(!rims.has(k))rims.set(k,V(0,0,0));
        rims.get(k).add(outward);
      }
    }
    for(const [k,out] of rims){
      const q=vec(k).lerp(vec(k+1),.5).add(out.normalize().multiplyScalar(.0031));
      middle.set(k,add(q,.856,uv[2*k],uv[2*k+1]));
    }
    for(const [a,b] of edge.values()){
      const i=middle.get(a),j=middle.get(b);
      idx.push(b,a,i,b,i,j,j,i,a+1,j,a+1,b+1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    protos.set(detailed?'curve-chair':'shell',g);

    // Each powder-coated steel runner is bent from one length of rod.
    // Sample the bends at a higher density than the long straight runs.
    const tube=[],shade=[],map=[],faces=[],N=detailed?7:5,bends=detailed?4:2;
    for(const s of [-1,1]){
      const corners=[V(.177*s,.424,-.162),V(.216*s,.012,-.242),
        V(.214*s,.012,.257),V(.181*s,.424,.121)];
      const path=[];
      for(let i=0;i<4;i++){
        const q=corners[i],a=q.clone().lerp(corners[(i+3)%4],.076),b=q.clone().lerp(corners[(i+1)%4],.076);
        for(let j=0;j<=bends;j++){
          const t=j/bends;
          path.push(a.clone().lerp(q,t).lerp(q.clone().lerp(b,t),t));
        }
      }
      const n=path.length,base=tube.length/3;
      for(let i=0;i<n;i++){
        const q=path[i];
        const prev=q.clone().sub(path[(i+n-1)%n]).normalize();
        const next=path[(i+1)%n].clone().sub(q).normalize();
        const tangent=prev.add(next).normalize(),v=tangent.clone().cross(V(1,0,0)).normalize();
        const u=v.clone().cross(tangent);
        for(let j=0;j<N;j++){
          const a=j*TAU/N,k=.00725;
          const p=q.clone().addScaledVector(u,k*Math.cos(a)).addScaledVector(v,k*Math.sin(a));
          tube.push(p.x,p.y,p.z);shade.push(1,1,1);map.push(i/n,j/N);
          const A=base+N*i,B=base+N*((i+1)%n),l=(j+1)%N;
          faces.push(A+j,A+l,B+j,B+j,A+l,B+l);
        }
      }
    }
    const sled=new T.BufferGeometry();
    sled.setAttribute('position',new T.Float32BufferAttribute(tube,3));
    sled.setAttribute('color',new T.Float32BufferAttribute(shade,3));
    sled.setAttribute('uv',new T.Float32BufferAttribute(map,2));sled.setIndex(faces);sled.computeVertexNormals();
    protos.set(detailed?'red-runner':'sled',sled);
  }
  chairProto(true);chairProto(false);
  function shellChair(x,y,z,yaw=0,col='#f5eddc',label='在协作学习区入座'){
    const p=(dx,h,dz)=>to3(local(x,z,yaw,dx,dz),y+h);
    const detailed=y===F1&&x>11.52&&x<14.69&&z> -3.46&&z<-.524;
    stamp(detailed?'curve-chair':'shell','inside',col,x,y,z,1,1,1,yaw);
    stamp(detailed?'red-runner':'sled','metal','#ce3424',x,y,z,1,1,1,yaw);
    for(const s of [-1,1]){
      for(const d of [-.179,.193]){
        box(...p(.215*s,.011,d),.02,.022,.034,'metal','#5e5148',yaw);
      }
      for(const d of [-.113,.071]){
        box(...p(.179*s,.436,d),.04,.023,.054,'inside','#b69279',yaw);
      }
    }
    collider(x,y+.409,z,.454,.797,.423,yaw);
    shadow(x,y,z,.861,.88,yaw);seatMarker(x,y+.451,z,yaw,label,y);
  }
  function seminarChair(x,y,z,yaw=0,boolRed=false,label='在报告厅入座',compact=false){
    flexChair(x,y,z,yaw,boolRed,label,compact);
  }
  function groupTable(x,y,z,yaw=0,size=3,opts={}){
    const {step=.947,d=1.286,side=0,layout='collab',sockets=true,token='',device=false}=opts;
    const w=step*size,desk=layout==='quiet',p=(a,h,b)=>to3(local(x,z,yaw,a,b),y+h);
    postures.rectangle(x,z,yaw,w,d,y+.6295,y+.753);
    const paint=desk?'#393d3d':'#51483f',panel=desk?'#eeeae1':'#f3ebda';
    box(x,y+.727,z,w,.052,d,'inside',panel,yaw);
    box(x,y+.69,z,w-.023,.017,d-.024,'inside',desk?'#545054':'#bda17b',yaw);
    box(x,y+.659,z,w-.166,.059,d*.81,'metal',paint,yaw);
    box(x,y+.553,z,w-.436,.146,.172,'metal',paint,yaw);
    for(const s of [-1,1]){
      for(const k of [-1,1]){
        const a=p((w/2-.149)*s,.681,(d*.5-.116)*k),b=p((w/2-.057)*s,.025,(d*.5-.028)*k);
        beam(a,b,.058,.046,'metal',paint);
        box(b[0],y+.013,b[2],.064,.028,.064,'metal','#45413c',yaw);
      }
    }
    if(sockets){
      const c=1+Math.floor((w-.61)/1.9);
      for(let k=0;k<c;k++){
        const u=w*((k+.5)/c-.5),q=p(u,.758,0);
        box(q[0],q[1],q[2],.282,.012,.126,'metal','#726962',yaw);
        box(q[0],q[1]+.009,q[2],.259,.006,.107,'metal','#aea79e',yaw);
        const r=p(u+.104,.772,0);
        box(r[0],r[1],r[2],.029,.008,.07,'inside','#847b71',yaw);
      }
    }
    const port=p(-.167,.009,-.062);
    box(port[0],y+.013,port[2],.161,.024,.161,'metal','#59534b',yaw);
    bar(p(-.16,.559,-.041),port,.017,'metal','#5d544e',7);
    collider(x,y+.377,z,w,.753,d,yaw);shadow(x,y,z,w*1.359,d*1.67,yaw,.863);
    for(let i=0;i<size;i++){
      const u=step*(i+.5-size/2);
      if(desk&&i!==0){
        const q=p(u-.5*step,.754,0);
        box(q[0],q[1],q[2],.004,.003,d,'inside','#ac9172',yaw);
      }
      for(const s of (side?[side]:[-1,1])){
        const q=p(u,0,s*(d*.5+rand(.231,.306))),ang=yaw+(s>0?0:PI);
        if(desk)darkChair(q[0],y,q[2],ang+rand(-.035,.035),token||'在安静学习区入座');
        else shellChair(q[0],y,q[2],ang+rand(-.048,.048),'#f3eddf',token||'在协作学习区入座');
        if(device){
          const m=p(u,.754,-.104*s);desktop(m[0],m[1],m[2],ang);
        }
      }
    }
  }
  const uvCard=decal('desk notes',172,217,(c,w,h)=>{
    paintRect(c,'#fcf9ed',0,0,w,h);paintRect(c,'#c4bba8',1,0,5,h);
    for(let y=27;y<h;y+=13){
      line(c,'#a8b9be',12,y,w-10,y,.6);
      if(y<154)for(let x=19;x<155;x+=rand(4,16)){
        line(c,'#6e87a7',x,y-4,x+rand(1,6),y-rand(3,9),.7);
        line(c,'#849cbb',x+rand(-1,2),y-3,x+rand(3,12),y-rand(2,7),.85);
      }
    }
  });
  function paperNotes(x,y,z,yaw=0){
    shadow(x,y-.009,z,.288,.416,yaw,.862);
    box(x,y+.006,z,.189,.011,.26,'inside','#836b49',yaw);
    collider(x,y+.011,z,.189,.022,.26,yaw);
    const p=rect(-.093,-.127,.093,.127).map(v=>to3(local(x,z,yaw,...v),y+.012));
    quad('label','#fffefd',p[3],p[2],p[1],p[0],uvCard);
    const a=local(x,z,yaw,-.055,-.023),b=local(x,z,yaw,.069,.071);
    bar(to3(a,y+.017),to3(b,y+.017),.0055,'metal','#44505d',7);
    bar(to3(a,y+.017),to3(mix2(a,b,.112),y+.017),.0059,'metal',STEEL,7);
  }
  function deskLaptop(x,y,z,yaw=0){
    const k='#a7a4a0',p=(a,h,b)=>to3(local(x,z,yaw,a,b),y+h);
    if(!protos.has('laptop')){
      const g=new RoundedBoxGeometry(.351,.017,.241,2,.0066);
      g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
      protos.set('laptop',g);
    }
    stamp('laptop','metal',k,x,y+.01,z,1,1,1,yaw);
    shadow(x,y-.0097,z,.523,.345,yaw,.854);
    box(...p(0,.01851,-.041),.29,.0005,.116,'inside','#58575c',yaw);
    box(...p(0,.01875,.065),.132,.0014,.075,'metal','#615e5c',yaw);
    box(...p(0,.011,.1204),.069,.0029,.0013,'inside','#615e5c',yaw);
    for(const z0 of [-.054,-.03,.035])for(const j of [-1,1])
      box(...p(.1755*j,.009,z0),.00092,.004,.013,'inside','#474545',yaw);
    collider(x,y+.01,z,.351,.021,.241,yaw);
    for(let i=0;i<5;i++)for(let j=0;j<13;j++){
      if(i===4&&j>2&&j<10)continue;
      const a=p((j-6)*.0221,.019,-.086+i*.0222);
      box(a[0],a[1],a[2],.02,.003,.019,'inside','#3e3d40',yaw);
    }
    box(...p(0,.019,.003),.151,.003,.019,'inside','#3e3d40',yaw);
    keyboard(p);
    const pad=p(0,.019,.065);box(pad[0],pad[1],pad[2],.128,.002,.071,'metal','#928f8b',yaw);
    if(x<-1.45&&x>-5.6&&y>F2+.64&&z> -5&&z<13){
      const row=Math.round((z+3.606)/3.177);
      notebook(p,yaw,z>row*3.177-3.606,(row===1||row===4)&&x> -4.9);return;
    }
    if(z>-2.7&&z< -1.3&&x>11&&x<14&&y<1){notebook(p,yaw,z< -2);return;}
    const q=p(0,.125,-.142);collider(...q,.351,.228,.041,yaw);box(q[0],q[1],q[2],.351,.23,.009,'metal',k,yaw,false,-.17);
    const screen=p(0,.126,-.136);box(screen[0],screen[1],screen[2],.334,.206,.004,'screen','#637985',yaw,false,-.17);
    const mark=p(0,.124,-.15);box(mark[0],mark[1],mark[2],.033,.021,.003,'metal','#d0ccc5',yaw,false,-.17);
  }
  function readingProps(x,y,z,yaw=0){
    const p=(a,b)=>local(x,z,yaw,a,b);
    deskLaptop(x,y,z,yaw);
    const note=p(.273,.074);paperNotes(note[0],y,note[1],yaw+.126);
    const m=p(-.254,-.059);
    collider(m[0],y+.127,m[1],.067,.252,.067,yaw);
    shadow(m[0],y-.009,m[1],.162,.162,0,.931);
    cylinder(m[0],y+.0068,m[1],.037,.014,'metal','#73767a',false,21);
    cylinder(m[0],y+.119,m[1],.039,.224,'inside',pick(['#517a79','#c5ae94','#715f4b','#364a5d']),false,22);
    cylinder(m[0],y+.224,m[1],.0395,.011,'inside','#2e3232',false,24);
    cylinder(m[0],y+.239,m[1],.038,.027,'metal','#adaeac',false,26);
    cylinder(m[0],y+.253,m[1],.034,.003,'metal','#bfc0be',false,24);
    cylinder(m[0],y+.255,m[1],.029,.001,'metal','#8c8a80',false,24);
  }
  function softSeat(x,y,z,yaw=0,shade='#918579'){
    const p=(a,b)=>local(x,z,yaw,a,b);
    stamp('seat','cloth',shade,x,y+.299,z,.828,.326,.771,yaw);
    stamp('seat','cloth',tint(shade,1.126),x,y+.412,z,.796,.147,.733,yaw);
    const q=p(0,.302);
    stamp('back','cloth',shade,q[0],y+.608,q[1],.861,.173,.58,yaw,-PI/2+.225);
    for(const t of [-1,1]){
      const u=p(.381*t,.009);
      stamp('seat','cloth',shade,u[0],y+.514,u[1],.123,.236,.689,yaw,.199,t*-.246);
    }
    for(const dx of [-.325,.325])for(const dz of [-.299,.299]){
      const k=p(dx,dz);
      box(k[0],y+.072,k[1],.05,.151,.05,'oak','#aa8868',yaw);
    }
    collider(x,y+.356,z,.844,.717,.739,yaw);
    shadow(x,y,z,1.18,1.141,yaw,.8);seatMarker(x,y+.474,z,yaw,'在沙发上坐下',y);
  }
  function lowTable(x,y,z,r=.361,colour=CREAM){
    postures.round(x,z,r,y+.402,y+.442);
    cylinder(x,y+.422,z,r,.04,'inside',colour,false,24);
    cylinder(x,y+.189,z,.027,.391,'metal','#574c41',false,10);
    cylinder(x,y+.015,z,r*.674,.031,'metal','#605346',false,18);
    shadow(x,y,z,r*2.82,r*2.82);
    collider(x,y+.217,z,r*1.72,.44,r*1.72);
  }

  function projector(){
    const C=conference101,[x,y,z]=C.target;
    const top=y+1.068,w=3.794,full=2.136,heads=['走进涵泳图书馆','从入口到窗边','怎样读索书号','安静学习与讨论','从书架取下一本书','把笔记带走'];
    const text=[
      ['沿书架走到协作学习区，看看东窗边的长桌。','沿中央阶梯上楼，讨论间在西北侧。'],
      ['一楼有报告厅、教师活动室和茶歇室。','沿一楼西侧展览区向南走，经过讨论间到电脑区。'],
      ['先看分类号。O4 代表物理学，O41 是理论物理。','再看同类书中用于排列的号。右图为模拟书标。'],
      ['讨论时可以前往一楼的协作学习区。','二楼设有安静学习区和两间讨论室。'],
      ['留意展开陈列的书封。拿到书后，可以去书桌前翻阅。','在桌面已有物品的座位就坐，书会托在手上。'],
      ['一楼电脑区旁有自助文印设备。','本场景提供一张可取走的楼层导览。']
    ];
    const labels=['一层','二层','示例','二层','一层','一层'],subs=['HANYONG LIBRARY','ON THE WAY IN','SHELF MARKS','QUIET STUDY','READING','PRINT SERVICES'];
    let preview=null;
    let page=0,drop=full,goal=full,power=1,velocity=0,age=0,first=true;
    const ctx=canvas(1280,720),tex=map(ctx);
    if(tex)tex.anisotropy=8;
    const screenMat=new T.MeshBasicMaterial({map:tex,toneMapped:false,color:0xbadff4});
    const fabricMat=new T.MeshStandardMaterial({color:0xe5e3da,roughness:.828});
    const rimMat=new T.MeshStandardMaterial({color:0x443a33,metalness:.41,roughness:.412});
    materials.add(screenMat);materials.add(fabricMat);materials.add(rimMat);
    lightMaterial(fabricMat,'inside',.285,.396);lightMaterial(rimMat,'metal',.169,.332);
    const localGroup=getZone('reading');
    const mount=(name,g,m,a,h,b)=>{
      const mesh=new T.Mesh(g,m);mesh.name=name;mesh.position.set(a,h,b);localGroup.add(mesh);
      mesh.castShadow=false;mesh.receiveShadow=!m.isMeshBasicMaterial;return mesh;
    };
    const screen=mount('101 · 放映面',new T.PlaneGeometry(w,1),screenMat,x,y,z+.0038);
    const roll=mount('101 · 幕布',new T.PlaneGeometry(w+.005,1),fabricMat,x,y,z+.001);
    const frame=mount('101 · 幕布黑边',new T.PlaneGeometry(w+.074,1),rimMat,x,y,z-.003);
    const rod=mount('101 · 银幕下杆',new T.BoxGeometry(w+.107,.034,.033),rimMat,x,top-full-.018,z);
    box(x,top+.072,z-.005,w+.239,.105,.117,'metal','#c7bda9');
    box(x,top+.026,z-.003,w+.121,.014,.06,'inside','#494441');
    for(const s of [-1,1])box(x+s*(w/2+.112),top+.068,z-.001,.042,.111,.121,'inside','#77736c');
    function show(){
      if(!ctx)return;
      const c=ctx,ink='#16485f',green='#247571',warm='#d17a48';
      const textAt=(q,x,y,n,col=ink,bold=false)=>{
        c.fillStyle=col;c.font=(bold?'700 ':'400 ')+n+'px '+cjk;c.fillText(q,x,y);
      };
      paintRect(c,'#f5f7f5',0,0,1280,720);
      const g=c.createLinearGradient(0,0,1280,100);g.addColorStop(0,'#195471');g.addColorStop(1,'#2e7675');
      paintRect(c,g,0,0,1280,77);paintRect(c,warm,0,77,1280,6);
      textAt('南方科技大学图书馆      SUSTech Library',62,50,31,'#fafbf6',true);
      textAt('阅读导览     '+(page+1)+' / '+heads.length,1037,49,25,'#f7f9f8');
      textAt(heads[page],65,185,57,ink,true);
      textAt(subs[page],67,239,23,'#62818c',true);
      line(c,'#9fb4b8',66,281,1214,281,1.5);
      for(let j=0;j<2;j++){
        const t=text[page][j],lines=[];
        let row='';
        c.font='400 31px '+cjk;
        for(const ch of t){
          if(c.measureText(row+ch).width>642){lines.push(row);row=''}
          row+=ch;
        }
        if(row)lines.push(row);
        const y=359+j*149;
        dot(c,j?warm:green,92,y-10,22);textAt(String(j+1),83,y,27,'#ffffff',true);
        lines.forEach((s,k)=>textAt(s,141,y+k*53,31,ink));
      }
      paintRect(c,'#dfeae9',839,306,375,312);
      if(page===2){
        for(let j=0;j<3;j++){
          const x=869+j*108,y=362-j*6;
          paintRect(c,['#95794e','#236774','#ba7645'][j],x,y,81,207+j*6);
          paintRect(c,'#f9f7e9',x+4,469,73,66);
          textAt('O41',x+22,494,18,'#232a31',true);
          textAt('0'+(18+j),x+22,519,19,'#232a31');
        }
      }else if(page===4){
        c.fillStyle='#f7f3e7';
        for(const dir of [-1,1]){
          c.beginPath();c.moveTo(1025,369);c.lineTo(1025+dir*144,340);c.lineTo(1025+dir*144,540);c.lineTo(1025,573);c.closePath();c.fill();
          for(let j=0;j<9;j++)line(c,j===0?warm:'#88a297',1025+dir*22,406+j*15,1025+dir*119,384+j*15,j?2:5);
        }
        line(c,ink,1025,371,1025,570,2.8);
      }else{
        const levels=[
          [[868,362,111,88],[985,362,89,88],[1080,362,101,106],[868,457,61,92],[936,457,119,92],[1061,477,121,72]],
          [[868,362,81,83],[868,452,81,97],[955,362,220,56],[955,424,131,125],[1092,424,83,125]]
        ];
        const second=page===3;
        const skeleton=levels[second?1:0];
        skeleton.forEach(([x,y,w,h],i)=>paintRect(c,i===(page===1?0:page===5?5:3)?warm:'#90b2ad',x,y,w,h));
        if(!second)for(let k=0;k<6;k++)line(c,'#f3ebd5',946,468+k*13,1045,468+k*13,3);
        textAt(labels[page]+'分区示意',871,597,23,ink,true);
      }
      line(c,'#aec7c8',64,646,1215,646,1);
      textAt('涵泳图书馆     /     101 报告厅',66,687,21,'#48646e');
      textAt('HANYONG      0'+(page+1),1036,687,19,'#48646e');
      // Subtle falloff on the edges of the illuminated surface.
      const shade=c.createRadialGradient(653,322,223,650,371,800);
      shade.addColorStop(0,'#fff7dd00');shade.addColorStop(1,'#2034442e');
      paintRect(c,shade,0,0,1280,720);noise(c,4,621);
      tex.needsUpdate=true;if(preview)preview.needsUpdate=true;
    }
    const desk=lectureDesk(),button=world(desk);
    // Mirror the annotated slide to the speaker's display independently
    // of the roller crop applied to the projection surface.
    if(tex){
      preview=tex.clone();textures.add(preview);
      const m=new T.MeshBasicMaterial({map:preview,toneMapped:false,color:0xe4edf4});
      materials.add(m);
      const lcd=mount('101 · 演示者屏幕',new T.PlaneGeometry(.329,.201),m,C.desk[0]+.047,C.floor+1.173,C.desk[1]+.1346);
      lcd.rotation.set(-.17,PI,0,'YXZ');
    }
    const keyMat=new T.MeshStandardMaterial({color:0xa2b5b8,emissive:0x407451,emissiveIntensity:.51,metalness:.39,roughness:.254});
    materials.add(keyMat);lightMaterial(keyMat,'metal',.207,.286);
    const key=mount('101 · 翻页键',new T.CylinderGeometry(.016,.015,.008,15),keyMat,...desk);
    const lx0=7.901;
    box(lx0,LOW-.311,-11.366,.067,.621,.067,'metal','#96908c');
    box(lx0,LOW-.608,-11.366,.303,.041,.146,'metal','#796f67');
    box(lx0,LOW-.703,-11.366,.414,.159,.296,'inside',CREAM);
    box(lx0,LOW-.698,-11.368,.417,.018,.298,'inside','#9a99a0');
    for(let j=0;j<14;j++){
      box(lx0+.009+j*.012,LOW-.704,-11.516,.005,.091,.006,'inside','#585657');
    }
    bar([lx0-.095,LOW-.705,-11.558],[lx0-.095,LOW-.705,-11.506],.057,'metal','#514846',20);
    const lensMat=new T.MeshStandardMaterial({color:0x334457,emissive:0xb5def6,emissiveIntensity:2});
    materials.add(lensMat);
    mount('101 · 放映镜头',new T.CircleGeometry(.047,24),lensMat,lx0-.095,LOW-.705,-11.565).rotation.y=PI;
    const switchX=6.079,switchY=1.085,switchZ=-15.918;
    box(switchX,switchY,switchZ,.119,.185,.057,'metal','#988874');
    box(switchX,switchY,switchZ+.028,.109,.172,.012,'inside','#e8e5d9');
    for(const sign of [-1,1]){
      box(switchX,switchY+sign*.032,switchZ+.036,.083,.05,.006,'inside','#b2ada2');
      const M=switchY+sign*.033;
      for(const j of [-1,1])bar([switchX,M+sign*.008,switchZ+.043],[switchX+j*.018,M-sign*.007,switchZ+.043],.0025,'inside','#434241',6);
    }
    const control={
      get down(){return goal===full},get ready(){return power>.992&&drop===full},
      get page(){return page},get height(){return drop},get power(){return power},
      button,press:0,
      touch(amount){
        this.press=age>0?1:clamp(amount,0,1);
        key.position.y=desk[1]-.0045*this.press;
      },
      next(byHand=true){
        page=(page+1)%heads.length;show();
        if(byHand){age=.092;this.touch(1)}
        return heads[page];
      },
      move(dt){
        if(age>0)age=Math.max(0,age-dt);
        else this.press=Math.max(0,this.press-dt*8.1);
        key.position.y=desk[1]-.0045*this.press;
        if(!first&&goal===drop&&power===(this.down?1:0))return;
        first=false;
        for(let q=Math.min(dt,.25);q>1e-8;){
          const step=Math.min(q,1/85);q-=step;
          const diff=goal-drop;
          const v=Math.sign(diff)*Math.min(.933,Math.sqrt(2*2.19*Math.abs(diff)));
          velocity+=clamp(v-velocity,-2.33*step,2.33*step);
          if(Math.abs(diff)<Math.abs(velocity*step)+.00013){drop=goal;velocity=0}
          else drop+=velocity*step;
          if(this.down&&drop>full-.216)power=Math.min(1,power+step*2.24);
          else power=Math.max(0,power-step*3.964);
        }
        const center=top-.5*drop;
        for(const m of [frame,screen,roll]){m.scale.y=Math.max(.001,drop);m.position.y=center}
        frame.scale.y=drop+.061;rod.position.y=top-drop-.018;
        screen.visible=power>.042;
        projectorPower.value=power;
        screenMat.color.setRGB(.49*power+.14,.655*power+.13,.754*power+.133);
        lensMat.emissiveIntensity=.08+2.1*power;
        if(tex){tex.repeat.y=drop/full;tex.offset.y=1-drop/full}
      }
    };
    show();control.move(0);C.controller=control;screenMotors.push(control);
    const turn={
      pos:button,label:'报告厅 · 切换投影片',reach:1.947,projector:control,
      action(){
        lectureManual();
        if(!control.down){goal=full;return '正在放下银幕。'}
        return '第 '+((page+1)%heads.length+1)+' 页   '+control.next();
      }
    };
    interact.push(turn,{...turn,pos:world([5.592,1.147,-14.872])});
    interact.push({pos:world([switchX,switchY,switchZ+.051]),reach:1.886,roller:control,
      get label(){return control.down?'升起报告厅银幕':'放下报告厅银幕'},
      action(){lectureManual();goal=control.down?.043:full;return goal<1?'银幕正在升起。':'银幕正在放下。'}});
    frontDetails();register101();
  }

  function frontWing(){
    // Office, 101 and the pantry flank the main gallery.
    const y=F1,h=LOW;
    wall([.658,-16.03],[.658,-10.13],y,h,.139,'oak',SAND,true,{trim:true});
    frostedRoom([-2.932,-10.161],[.658,-10.161],y,h,2.861,1.102,'馆员办公室',{sub:'OFFICE',single:'涵泳办公室玻璃门'});
    table(-1.548,y,-11.738,0,2.071,.861,{wood:true,color:MAPLE,leg:'#736355'});
    desktop(-1.702,y+.758,-11.651,PI);
    seminarChair(-1.735,y,-12.492,PI,false,'馆员办公桌',true);
    wall([-.876,-15.977],[-.876,-13.69],y,2.6,.089,'inside',CREAM);
    niches([-2.476,-13.282],[-2.476,-15.538],y,2.56,{depth:.345,mode:'archive',rows:6,bays:3});
    wall([3.61,-16.035],[3.61,-10.143],y,h,.148,'oak','#c9976a',true,{trim:true});
    wall([3.61,-16.035],[11.893,-16.035],y,h,.152,'oak','#c9976a',true,{trim:true});
    wall([11.893,-16.035],[11.893,-10.154],y,h,.154,'oak','#c9976a',true,{trim:true});
    wallDoor([3.608,-10.142],[8.34,-10.142],y,h,3.063,1.098,{sign:'101  报告厅',sub:'Conference Room',col:'#c9976a',move:'101 报告厅门',out:true});
    wallDoor([8.34,-10.142],[11.893,-10.142],y,h,2.916,1.019,{col:'#c9976a',move:'101 报告厅侧门',side:-1,out:true});
    flat(rect(3.67,-15.981,11.826,-10.218),F1+.007,'carpet','#99958f');
    for(let r=0;r<7;r++)for(let k=0;k<10;k++){
      const x=k<4?4.065+k*.571:7.482+(k-4)*.573;
      seminarChair(x,y+.012,-14.648+r*.664,rand(-.011,.011),(r*11+k*5)%13===0);
      seatLecture(seating.at(-1),r,k);
    }
    for(const x of [3.74,11.76])strip([x,-15.907],[x,-10.342],h-.124,h-.076,.078,'slot','#ffe3ad');
    strip([3.734,-15.879],[11.786,-15.879],h-.102,h-.066,.079,'slot','#ffe6be');
    for(let i=0;i<8;i++)for(const z of [-15.953,-10.229]){
      const x=3.68+i*1.143;
      if(z> -12&&((x>6&&x<7.3)||(x>10.7)))continue;
      box(x,y+1.93,z,.009,3.827,.007,'inside','#bb8f64');
    }
    for(const x of [4.81,7.48,10.181])for(const z of [-14.53,-12.619,-10.945])spot(x,h,z);
    projector();
    // Fitted cupboards and island in the pantry.
    wall([16.928,-15.76],[16.928,-10.176],y,h,.165,'oak',MAPLE,true,{trim:true});
    wallDoor([11.89,-10.14],[16.928,-10.14],y,h,3.97,1.293,{sign:'茶水间',sub:'Pantry'});
    wallDoor([11.89,-15.876],[16.928,-15.876],y,h,1.002,1.355,{col:MAPLE});
    wall([18.91,-16.366],[18.91,-10.121],y,h,.158,'oak',MAPLE);
    for(const [a,b] of [[[12.377,-13.312],[12.377,-10.335]],[[13.778,-15.469],[16.79,-15.469]]]){
      strip(a,b,y,y+.827,.611,'oak',MAPLE,true);
      strip(a,b,y+.828,y+.891,.684,'inside','#eeeae1');
      const n=Math.floor(len(a,b)/.54);
      for(let k=1;k<n;k++){const q=mix2(a,b,k/n);box(q[0],y+.446,q[1],.011,.744,.62,'inside','#a98560',rot(a,b));}
    }
    box(15.379,y+.897,-15.415,.742,.042,.413,'metal','#96a2a4');
    box(15.379,y+.919,-15.415,.69,.018,.375,'metal','#647476');
    bar([15.373,y+.918,-15.607],[15.373,y+1.283,-15.607],.019,'metal',STEEL,9);
    bar([15.373,y+1.283,-15.607],[15.373,y+1.283,-15.431],.019,'metal',STEEL,9);
    box(12.433,y+1.154,-12.568,.38,.523,.597,'inside','#525451',0,true);
    box(12.632,y+1.161,-12.568,.031,.391,.446,'metal','#282b29');
    for(let j=0;j<3;j++)cylinder(12.654,y+1.301,-12.691+j*.123,.023,.041,'light',j===0?'#eead91':'#d7eedc',false,8);
    for(const z of [-11.391,-13.283]){
      lowTable(14.146,y,z,.479,'#eee6d3');
      for(const a of [-1,1])chair(14.145+.751*a,y,z,a*PI/2,{type:'stool',cushion:'#a87548',label:'在茶水间歇脚'});
    }
    for(const x of [13.6,15.572])for(const z of [-14.4,-11.53])spot(x,h,z);
    for(const z of [-14.68,-11.46])spot(2.143,h,z);
    niches([3.175,-15.755],[3.175,-11.323],y,3.54,{depth:.36,mode:'hall'});
    benchWall();
    // 102 and adjacent tea break room occupy the rear bay.
    wallDoor([11.887,-16.059],[11.887,-23.405],y,h,2.017,1.476,{col:SAND,move:'102 教师活动室门',out:true,side:-1});
    wallDoor([13.789,-16.2],[18.89,-16.2],y,h,4.133,1.455,{col:SAND,sign:'茶歇室',sub:'Tea Break Room'});
    glassPartition([18.865,-16.2],[18.865,-23.397],y,h,{rows:2,spacing:1.246});
    textAt('102   教师活动室',11.973,2.767,-18.087,1.514,.231,PI/2,'#ffffff',{bg:'#835f45',sub:'Faculty Lounge'});
    groupTable(8.918,y,-20.555,0,4,{step:.947,d:1.431,token:'教师活动室'});
    for(const s of [-1,1])softSeat(8.346+1.035*s,y,-17.373,s*1.576,'#728376');
    lowTable(8.298,y,-17.358);
    planter(6.555,y,-22.693,.331,24);
    ringPendant(8.926,h,-20.556,.632,1.011);
    for(const x of [7.209,10.678,13.245,16.699])for(const z of [-22.08,-17.557])spot(x,h,z);
    groupTable(15.297,y,-20.859,0,3,{d:1.39,step:.974,token:'在茶歇室入座'});
    for(const k of [13.505,15.135])lowTable(k,y,-17.81,.446,'#e7c9a4');
    strip([18.473,-22.944],[18.473,-18.068],y,y+.817,.622,'oak',SAND,true);
    strip([18.473,-22.944],[18.473,-18.068],y+.816,y+.882,.682,'inside',PAINT);
    wall([18.97,-23.436],[18.97,-17.11],y,h,.16,'inside',PAINT);
    wall([18.97,-17.113],[26.943,-17.113],y,h,.165,'inside',PAINT);
    wall([18.97,-15.531],[26.94,-15.531],y,h,.16,'inside',PAINT);
    wall([22.918,-15.531],[22.918,-10.207],y,h,.16,'inside',PAINT);
    for(let j=0;j<3;j++)spot(19.321+j*2.78,h,-16.305);
    textAt('104',20.829,1.763,-15.617,.282,.136,PI,'#594731',{px:32});
    box(21.269,1.27,-15.634,.94,2.431,.055,'oak',MAPLE);
  }
  function benchWall(){
    // First gallery faces the entrance. Display cases occupy the two piers.
    for(const [x,w] of [[4.763,2.023],[8.632,2.458],[13.234,2.288]]){
      niches([x-w*.5,-9.675],[x+w*.5,-9.675],F1,LOW-.027,{bays:2,depth:.362,mode:'hall',rows:10});
    }
    // Broad soffit and slats turn into the eastern and western gallery.
    oakSoffit(-10.041,-6.089,-2.834,7.307);
    oakSoffit(-9.991,-6.186,7.391,18.711,LOW,.118,'x');
    oakSoffit(-5.89,9.412,-2.798,.201,LOW,.112);
    // A recessed painted corner leaves the upper landing visible below.
    flat([[-2.922,-6.077],[7.29,-6.077],[7.29,-6.046],...parapet.slice(1,-2).reverse(),[.672,-3.944],[-2.922,-3.944]],LOW-.043,'inside','#504032',[],false,true);
    for(let x=.209;x<7.305;x+=.114){
      const z=x<.67?-3.914:x<2.092?-3.924-Math.sqrt(1.422**2-(x-2.092)**2):-5.346-(x-2.092)*.126;
      if(z> -6.08)box(x,LOW-.097,(z-6.089)*.5,.051,.096,z+6.089,'oak',BEECH);
    }
    const p=F1;
    // Apply a tall marker panel to the first bay beside the lower treads.
    wall([7.398,-5.932],[7.398,-4.081],p,3.77,.101,'oak',WARM,true,{gain:[.83,.83,1,1]});
    box(7.377,2.815,-5.863,.091,1.884,.055,'inside',BEECH);
  }

  function entranceStand(x,z,title,sub,pale=false){
    const y=F1,ink=pale?'#645849':'#fffefe';
    const board=decal('entry-'+title,187,253,(c,w,h)=>{
      paintRect(c,pale?'#f8f2df':'#2e9294',0,0,w,h);
      c.fillStyle=ink;c.font='600 10px '+cjk;c.fillText('南方科技大学图书馆',14,23);
      c.textAlign='center';c.font='600 19px '+cjk;c.fillText(title,w*.5,76,w-22);
      c.font='500 10px '+cjk;c.fillText(sub,w*.5,96,w-22);
      if(pale){
        const lines=['一层　协作学习区','二层　安静学习区','请爱护馆内图书','请关闭手机提示音'];
        for(let i=0;i<lines.length;i++)c.fillText(lines[i],w/2,133+i*20);
      }else{
        for(let i=0;i<12;i++)line(c,'#84bfc1',0,221+i*2,187,156+i*4,.88);
        for(let i=0;i<3;i++)dot(c,['#f3d28f','#ed986c','#d5e1c0'][i],141-16*i,194+9*i,12.5);
      }
      c.font='500 8px sans-serif';c.fillText('HANYONG LIBRARY',w*.5,h-15);
    });
    for(const s of [-1,1]){
      const a=[x-.091,y,z+s*.291],b=[x+.052,y+1.071,z+s*.107];
      beam(a,b,.033,.033,'oak',BEECH);
    }
    beam([x+.309,y,z],[x+.052,y+1.064,z],.037,.037,'oak',BEECH);
    box(x-.011,y+.61,z,.063,.773,.576,'oak',BEECH);
    atlasPlane(x-.048,y+.618,z,.525,.716,-PI/2,board);
    collider(x,y+.497,z,.331,1,.528);
    shadow(x,y,z,.65,.894);
  }
  function notices(){
    const x=-3.101,y=F1,z=-6.558;
    box(x,y+1.839,z,.069,1.294,.869,'metal','#4f6867');
    const uv=decal('notice',246,352,(c,w,h)=>{
      paintRect(c,'#319998',0,0,w,h);
      c.fillStyle='#f7efe7';c.font='600 26px '+cjk;c.textAlign='center';c.fillText('涵泳图书馆',w/2,51);
      c.font='500 10px sans-serif';c.fillText('HANYONG LIBRARY',w/2,73);
      line(c,'#93c8bd',21,94,w-21,94,1);
      const rows=[['1F','101 报告厅・102 教师活动室'],['','阶梯阅览区・协作学习区'],['','105、106 讨论间・电脑区'],['2F','安静学习区・花园'],['','201、202 讨论间']];
      rows.forEach(([num,s],i)=>{
        const q=130+i*32;
        c.textAlign='left';c.font='600 14px '+cjk;c.fillText(num,21,q);
        c.font='500 12px '+cjk;c.fillText(s,54,q,w-68);
      });
      line(c,'#9acbc2',21,288,w-21,288,.8);
      c.font='500 12px '+cjk;c.textAlign='center';c.fillText('南方科技大学图书馆',w/2,322);
    });
    atlasPlane(x-.036,y+1.839,z,.827,1.24,-PI/2,uv);
    interact.push({pos:world([x-.261,y+1.744,z]),label:'看涵泳楼层索引',reach:1.87,action:()=>'一层有报告厅、茶水间和协作学习区。沿阶梯上二层，可到安静学习区、讨论间和花园。'});
    entranceStand(-3.882,-6.092,'涵泳图书馆','HANYONG LIBRARY');
    entranceStand(-3.601,-5.38,'入馆提示','LIBRARY GUIDE',true);
    flat(rect(-4.554,-9.711,-3.067,-7.028),F1+.018,'carpet','#9b938a');
    flat(rect(-2.838,-9.741,-1.578,-7.047),F1+.009,'carpet','#988f82');
    // Narrow glass access pedestals, with clear lanes either side.
    for(const z of [-9.531,-8.357,-7.182]){
      box(-1.569,y+.501,z,.529,1.002,.113,'aluminium','#838b90',0,true);
      box(-1.569,y+1.011,z,.539,.048,.121,'inside','#38444a');
      box(-1.784,y+1.037,z,.081,.013,.076,'light','#8bcdea');
      box(-1.354,y+1.037,z,.069,.013,.076,'light','#9bd6cd');
      for(const s of [-1,1])box(-1.668,y+.636,z+.061*s,.151,.128,.014,'inside','#30393a');
    }
    box(-2.626,y+.389,-6.68,.413,.778,.501,'inside','#a64733',0,true);
    textAt('灭火器',-2.406,y+.573,-6.68,.342,.119,PI/2,'#fff5de',{px:27});
  }
  function gallery(){
    const y=F1,h=LOW;
    // A line of pale ash and glass exhibition cases in the west gallery.
    niches([-.168,-.489],[-.168,5.876],y,3.786,{depth:.287,bays:6,mode:'hall'});
    for(let j=0;j<3;j++){
      const x=-2.341,z=.471+2.524*j;
      box(x,y+.371,z,.683,.747,1.764,'oak',SAND,0,true);
      box(x,y+.777,z,.726,.075,1.806,'inside',CREAM);
      box(x,y+1.026,z,.692,.411,1.759,'glass','#bddee0');
      for(const s of [-1,1])for(const a of [-1,1])box(x+.347*s,y+1.024,z+.877*a,.019,.401,.018,'metal','#a59c88');
      for(let k=0;k<4;k++){
        const q=z-.62+k*.407;
        box(x,y+.892,q,.154,.127,.131,'inside','#c4ae8e');
        tradeBook(x+.114,y+.838,q,.211,.289,PI/2,(k+j*3)%12,.35);
      }
      textAt(['工科工具书','经典著作','科学人文'][j],x+.345,y+.565,z,.984,.181,PI/2,'#594132',{px:44});
      collider(x,y+.971,z,.69,.51,1.774);shadow(x,y,z,1.29,2.193);
    }
    interact.push({pos:world([-1.811,1.172,.471]),label:'查看展览区书目',reach:1.91,action:()=>'这里展示的是书封示例。阶梯两侧可见开放式工具书架。'});
    // A long collaborative table, looking through to the east windows.
    for(const [a,b] of [[7.986,9.704],[12.332,13.326],[15.078,16.77]]){
      niches([a,-5.081],[b,-5.081],y,h-.01,{depth:.371,mode:'hall',bays:Math.round((b-a)/.938)});
      niches([b,-5.79],[a,-5.79],y,h-.01,{depth:.319,mode:'hall',bays:Math.round((b-a)/.938)});
    }
    // Open display returns link the full-depth cases. The two circulation
    // lanes run underneath the pelmets, passing through to the gallery.
    const edge='#d6a97b',beech='#e5b683';
    function shelfRail(x1,x2,bottom,z= -5.407,depth=.594,thick=.035){
      const w=x2-x1;
      box((x1+x2)/2,bottom,z,w,thick,depth,'oak',beech);
      box((x1+x2)/2,bottom,z+.5*depth+.002,w-.003,thick-.003,.008,'inside',edge);
    }
    for(const [a,b,post,breaks]of [[9.704,12.332,11.246,2],[13.326,15.078,14.752,1]]){
      const len=b-a,H=2.536,tail=b-.034;
      shelfRail(a+.022,b-.022,H,-5.426,.696,.091);
      box((a+b)/2,H+.071,-5.423,len-.047,.052,.663,'oak','#dfba90');
      for(let k=0;k<3;k++){
        const x=a+len*(k+.5)/3;
        cylinder(x,H-.046,-5.405,.047,.005,'metal','#bfa27d',false,16);
        cylinder(x,H-.05,-5.405,.037,.004,'light','#fff1d5',false,16);
      }
      box(post,1.321,-5.42,.037,2.437,.46,'oak',beech);
      box(post,1.321,-5.183,.035,2.437,.015,'inside',edge);
      const clear=tail-post;
      collider((tail+post)/2,1.306,-5.423,clear+.027,2.5,.451);
      for(const [i,v]of [.157,.65,1.105,1.553,1.987].entries()){
        shelfRail(post,tail,v,-5.421,.452);
        if(i===0)box((tail+post)/2,.091,-5.43,clear-.02,.071,.406,'oak','#ad764a');
        if(i===0&&breaks===2){
          box((tail+post)/2,.4,-5.638,clear-.023,.483,.017,'oak','#cd9865');
          for(const d of [-.147,.147]){
            const u=post+clear*.5+d;
            box(u,.423,-5.619,.094,.093,.018,'inside','#f6e8cb');
            for(const s of [-1,1]){
              box(u+.016*s,.437,-5.607,.003,.013,.009,'inside','#756754');
              box(u+.016*s,.404,-5.607,.003,.014,.009,'inside','#726050',0,false,0,-.48*s);
            }
          }
        }
        if(i===1&&breaks===2){
          const x=post+clear*.591;
          box(x,.878,-5.42,.024,.434,.446,'oak',edge);
        }
        if(breaks===2&&i===4)box(tail-.282,2.246,-5.42,.026,.485,.447,'oak',edge);
        if(i<3||i===4&&breaks===1){
          const sw=i===0?.076:.057,n=i===0?Math.min(3,Math.floor(clear/sw)):Math.floor((clear-.055)/sw);
          for(let j=0;j<n;j++){
            const xx=post+.026+sw*(j+.5);
            if(i===1&&breaks===2&&Math.abs(xx-post-clear*.591)<.054)continue;
            const cg=i<2?['#b69b83','#a79f90','#ab9881','#c7b89b','#ad9d8e','#c3b79c'][(j+3*i)%6]:
              ['#313c46','#50635a','#5c3138','#716044'][Math.floor(j/4)%4];
            const hf=.341+(i===2?.03:.015)*Math.sin(.96+i+.49*j);
            const front=-5.224+.006*Math.sin(3.67*j);
            const z=front-.136;
            box(xx,v+.018+hf/2,z,sw-.0018,hf,.272,'inside',cg);
            if(i===2){
              for(const q of [.058,.274,.292])box(xx,v+q,front+.001,sw-.007,.004,.003,'inside','#d2b68b');
              for(let g=0;g<5;g++)box(xx,v+.107+g*.023,front+.001,.017,.011,.003,'inside','#c9af87');
            }else{
              box(xx,v+.107,front+.001,sw*.431,.053,.003,'inside','#e9dfce');
              stamp('cyl8','inside','#817964',xx,v+.072,front+.002,.0065,.005,.0065,0,PI/2);
            }
          }
        }else if(i===3&&breaks===2){
          const cx=(tail+post)*.5;
          box(cx,v+.047,-5.442,.383,.051,.281,'oak','#a47550');
          bar([cx,v+.068,-5.441],[cx,v+.21,-5.441],.012,'metal','#67503b',12);
          stamp('cyl20','metal','#78583e',cx,v+.224,-5.44,.12,.037,.12,0,PI/2);
          stamp('cyl20','inside','#d4c7b1',cx,v+.224,-5.419,.108,.007,.108,0,PI/2);
          for(let j=0;j<12;j++){
            const t=j*TAU/12;
            box(cx+.088*Math.sin(t),v+.224+.088*Math.cos(t),-5.412,.003,.015,.004,'inside','#6a553e',0,false,0,-t);
          }
          for(const [a,b] of [[-.038,.015],[.027,.067]]){
            bar([cx,v+.224,-5.408],[cx+a,v+.224+b,-5.408],.0035,'metal','#675b4c',6);
          }
        }
      }
    }
    // Veneered end cheeks run the full height of the double-sided cases.
    for(const x of [7.957,9.735,12.3,13.357,15.047,16.802]){
      box(x,(y+h)/2,-5.436,.041,h-y-.01,.756,'oak','#dfb183');
      box(x,(y+h)/2,-5.053,.043,h-y-.018,.012,'inside','#d9b78b');
      box(x,y+.033,-5.436,.044,.063,.757,'metal','#ac835b');
    }
    // The transom pockets line up below the timber slats of the adjoining
    // aisle. Their front cap aligns with the recessed grille.
    for(let i=0;i<86;i++){
      const x=8.009+i*.119;
      box(x,h-.045,-6.059,.079,.09,.251,'oak','#c99661');
    }
    box(13.063,h-.018,-6.053,10.216,.024,.253,'inside','#725036');
    for(const u of [-1,1])box(12.854+5.043*u,h-.042,-6.066,.023,.083,.269,'metal','#dcd3c7');
    niches([18.681,.727],[13.96,.727],y,h-.02,{depth:.372,mode:'hall',bays:4});
    niches([11.87,.721],[8.029,.721],y,h-.02,{depth:.378,mode:'archive',bays:4});
    groupTable(13.102,y,-2.011,0,3,{step:1.028,d:1.356});
    readingProps(12.112,y+.755,-1.687,-.129);
    deskLaptop(13.121,y+.755,-2.304,PI-.104);
    powerStrip(y);
    movableBook(14.149,y+.755,-2.296,PI+.1,1);
    paperNotes(12.054,y+.754,-2.306,3.12);
    ringPendant(11.693,h,-2.028,.497,.783);
    ringPendant(13.733,h,-2.028,.497,.783);
    ringPendant(16.842,h,-2.028,.497,.783);
    for(const z of [-4.566,.21])vents([8.469,z],[18.724,z],h,.167);
    for(const x of [8.74,10.591,12.47,14.182,16.421,18.075])for(const z of [-3.878,-.189])spot(x,h,z,.078);
    // The front row is recessed, leaving only the long table and the
    // circular table lit by suspended rings.
    for(const x of [8.365,9.562,10.759])spot(x,h,-3.108,.08);
    for(const x of [10.11,14.821,17.34]){
      cylinder(x,h-.009,-2.037,.061,.021,'metal','#cec3a9',false,16);
      cylinder(x,h-.026,-2.037,.041,.02,'inside','#dedacc',false,16);
    }
    // Safety band applied inside the six panes. Each band ends at the
    // frame and remains behind both moving roller shades.
    const turn=.81,pitch=7.04/6;
    const stripUV=textUV('南方科技大学图书馆',9.19,null,600,26);
    for(let i=0;i<6;i++){
      const center=turn-pitch*(i+.5),u=center-pitch/2+.034,v=center+pitch/2-.034;
      sheet([18.903,u],[18.903,v],1.265,1.374,'inside','#5bb8ba');
      atlasPlane(18.897,1.319,center+.049,.639,.068,-PI/2,stripUV,'#f9fffe');
      stamp('cyl12','inside','#e5f3e5',18.895,1.317,center-.342,.035,.004,.035,0,0,PI/2);
      stamp('cyl12','inside','#81bec1',18.892,1.317,center-.342,.024,.003,.024,0,0,PI/2);
    }
    lowTable(17.576,y,-2.501,.413);
    for(let i=0;i<3;i++){
      const a=i*PI*.6667+.59,xx=17.584+.834*Math.sin(a),z=-2.494+.834*Math.cos(a);
      cylinder(xx,y+.219,z,.31,.426,'cloth',i===1?'#9ca341':'#aaa598',true,26);
      cylinder(xx,y+.437,z,.293,.032,'cloth',i===1?'#b2bd59':'#c9c1b6',false,26);
      seatMarker(xx,y+.455,z,a,'在靠窗圆凳上入座',y);
    }
    // Keep the established planter footprint and deterministic sequence.
    stairPlanter(18.255,y,-4.553,.325,1.084);
    for(let i=0;i<63;i++)random();
    stairPlanter(8.477,y,-4.673,.27,.844);
    for(let i=0;i<45;i++)random();
    // Curved modular bench in the informal reading area.
    for(let k=0;k<7;k++){
      const a=PI+.7*(k-3)/3,xx=14.222+2.866*Math.sin(a),z=-4.932+2.847*Math.cos(a);
      stamp('seat','cloth','#817668',xx,y+.245,z,.675,.469,.612,a);
      const b=local(xx,z,a,0,.257);
      stamp('back','cloth','#9d8a72',b[0],y+.535,b[1],.696,.138,.59,a,-PI/2+.124);
      collider(xx,y+.377,z,.657,.757,.601,a);seatMarker(xx,y+.479,z,a,'在休闲阅览区入座',y);
      shadow(xx,y,z,1.142,.96,a);
    }
    for(const x of [13.321,15.133])lowTable(x,y,-6.759,.328);
    softSeat(17.624,y,-7.933,PI*.61,'#669190');
    lowTable(17.073,y,-7.058,.296);
    planter(18.023,y,-9.409,.387,27);
  }
  function roomPair(){
    const y=F1,h=LOW;
    wall([.57,5.985],[7.658,5.985],y,h,.123,'oak',MAPLE,true,{trim:true});
    wall([4.084,5.985],[4.084,9.404],y,h,.108,'oak',SAND);
    frostedRoom([.61,5.999],[.61,9.429],y,h,1.55,1.081,'106  讨论间',{sub:'Group Study Room'});
    frostedRoom([7.616,9.429],[7.616,5.999],y,h,1.759,1.088,'105  讨论间',{sub:'Group Study Room'});
    for(const x of [2.497,5.755]){
      groupTable(x,y,7.698,0,2,{step:.81,d:.979,token:'在讨论间入座'});
      ringPendant(x,h,7.698,.48,1.28);
      seminarBoard(x>4?105:106,x,y,6.094);
    }
    wall([.626,9.388],[7.648,9.388],y,h,.137,'oak',MAPLE);
    for(const [a,b] of [[.686,2.014],[4.884,7.527]])
      niches([a,9.801],[b,9.801],y,h-.031,{mode:'hall',depth:.337,rows:10});
    // Floor 1 lift foyer and the staff circulation core.
    wall([8.012,1.114],[11.844,1.114],y,h,.132,'oak',SAND);
    wall([13.923,1.114],[18.887,1.114],y,h,.135,'oak',SAND);
    wall([13.934,1.133],[13.934,4.667],y,h,.136,'oak',SAND);
    wall([9.418,4.664],[9.418,8.995],y,h,.129,'oak',SAND);
    wall([9.434,9.006],[18.948,9.006],y,h,.122,'oak',MAPLE);
    wallDoor([13.977,4.707],[11.937,4.707],y,h,1.051,1.019,{open:false,sign:'楼梯间',sub:'STAIRS'});
    wall([11.974,4.701],[11.974,6.99],y,h,.129,'inside',PAINT);
    wall([9.385,6.992],[11.997,6.992],y,h,.139,'inside',PAINT);
    wall([9.402,4.611],[9.194,4.611],y,h,.092,'inside','#eee9df');
    textAt('电梯    ELEVATOR',10.542,2.928,4.579,1.317,.143,PI,'#413731',{px:43});
    for(const p of [[8.643,2.103],[10.732,3.118],[13.079,2.19],[8.615,6.775],[8.623,8.329]])spot(p[0],h,p[1]);
    for(const x of [15.475,17.46])wallDoor([x+.978,9.068],[x-.978,9.068],y,h,.978,1.107,{open:false,col:BEECH});
    for(const x of [10.474,12.713])niches([x-1.023,9.449],[x+1.023,9.449],y,h-.007,{depth:.372,mode:'hall',rows:10});
  }
  function gardenReading(){
    const y=F1;
    // South-facing lounge and computer hub, in the order shown on the plan.
    for(const i of [-1,1])softSeat(-1.644,y,12.056+i*.955,i<0?PI:0,i===1?'#918778':'#7d9892');
    lowTable(-1.674,y,12.051,.386,'#d1b792');
    planter(-2.29,y,13.671,.318,21);
    for(let j=0;j<6;j++){
      const a=(j-2.5)*.496;
      softSeat(3.755+2.16*Math.sin(a),y,11.244+2.202*Math.cos(a),a,['#9e8d7c','#927d68','#9d8770'][j%3]);
    }
    lowTable(3.095,y,11.878,.441);
    lowTable(4.528,y,11.927,.44);
    deskBook(3.088,y+.443,11.863,.338);
    for(const x of [9.426,12.351]){
      groupTable(x,y,12.274,PI/2,3,{step:.904,d:1.165});
      for(const z of [11.145,12.975])ringPendant(x,LOW,z,.444,.76);
    }
    movableBook(9.785,y+.757,12.264,PI/2+.165,4);
    readingProps(12.666,y+.755,11.366,PI/2);
    wall([14.472,11.175],[14.472,14.264],y,2.638,.147,'oak',MAPLE);
    groupTable(16.62,y,13.654,PI,2,{step:1.364,d:.873,side:1,device:true,sockets:false,token:'在电脑前入座'});
    deskBook(15.487,y+.753,13.584,PI+.169);
    for(const x of [15.933,17.307]){
      interact.push({pos:world([x,y+1.084,13.51]),label:'查看电脑区说明',reach:1.52,action:()=>'涵泳一层电脑区配有两台台式电脑，可供读者检索馆藏。'});
    }
    textAt('电脑区',14.367,2.135,12.411,1.141,.245,-PI/2,'#5e4334',{sub:'Computer Hub',px:54});
    for(let x=-1.914;x<18.5;x+=1.918)for(let z=10.176;z<14;z+=1.677)spot(x,LOW,z,.096);
    for(let x of [6.743,14.526])vents([x,9.857],[x,14.132],LOW);
    for(const x of [-.35,2.753,4.976,16.609])ringPendant(x,LOW,12.283,.537,.843);
  }

  // The western study tables in the course handout have dark moulded
  // shells with a hand hole, four steel legs and a thin pale worktop.
  function darkChair(x,y,z,yaw,label){
    const p=(u,h,v)=>to3(local(x,z,yaw,u,v),y+h);
    const metal='#36393d',ink='#3d4042';
    stamp('curve-chair','inside',ink,x,y+.006,z,1,1.027,1,yaw);
    for(const s of [-1,1]){
      const a=p(s*.199,.409,-.147),b=p(s*.196,.434,.133);
      bar(a,b,.012,'metal',metal,8);
      for(const t of [-1,1]){
        const bottom=p(s*.236,.018,t*.215);
        bar(bottom,t<0?a:b,.0105,'metal',metal,8);
        cylinder(...bottom,.012,.026,'inside','#37383a',false,7);
      }
      bar(b,p(s*.188,.561,.191),.011,'metal','#303538',7);
      const q=p(.193*s,.606,.196);
      box(...q,.024,.096,.015,'inside',ink,yaw,-.201);
      const cap=p(.187*s,.644,.208);
      box(...cap,.013,.013,.009,'metal','#666768',yaw,-.18);
    }
    stamp('seat','cloth','#45494a',...p(0,.438,-.046),.391,.034,.301,yaw);
    collider(x,y+.223,z,.452,.45,.416,yaw);
    const back=p(0,.648,.219);
    collider(back[0],back[1],back[2],.433,.403,.047,yaw);
    shadow(x,y,z,.816,.854,yaw,.8);
    seatMarker(x,y+.455,z,yaw,label,y);
  }
  function westLamps(y,h){
    // Luminous band beneath the clerestory. Exposed seams over the
    // 201 partition, rectangular returns and square ceiling diffusers.
    const fill='#eae9e6',frame='#787a7c';
    box(-2.915,.5*(HIGH+h),1.296,6.739,HIGH-h,25.945,'inside','#f5f3ee');
    box(-6.147,y+2.782,1.296,.149,.62,25.961,'inside',fill);
    box(-6.068,y+2.465,1.296,.022,.018,25.951,'metal','#e1ddd3');
    box(-2.998,y+2.782,14.129,6.587,.62,.146,'inside',fill);
    box(-2.998,y+2.466,14.05,6.587,.017,.013,'metal','#d2cdc2');
    for(const z of [-5.205,1.297,7.788,14.044]){
      box(-6.089,y+1.251,z,.116,2.491,.432,'inside','#f2f1ed');
      box(-6.055,y+1.609,z,.073,.321,.124,'oak','#b59672');
      textAt('静',-6.017,y+1.61,z,.084,.122,PI*.5,'#623e31',{px:30});
    }
    const start=-2.45,end=.452,bays=3;
    for(let j=0;j<bays;j++){
      const cx=lerp(start,end,(j+.5)/bays);
      box(cx,h-.216,-5.458,(end-start)/bays-.006,.432,.064,'metal','#d3d6d4');
      box(cx,h-.218,-5.425,(end-start)/bays-.011,.417,.005,'courtGlass','#dce5e9');
    }
    box(.451,h+.071,-5.458,.072,1.091,.103,'metal',fill);
    box(-1.007,h-.437,-5.454,2.936,.013,.078,'metal',frame);
    for(let j=0;j<6;j++){
      const z=-4.87+j*3.177;
      for(const k of [-1,1]){
        const zz=z+k*.529;
        box(-.826,h-.014,zz,.335,.032,.773,'metal','#b5b9bf');
        box(-.826,h-.029,zz,.287,.015,.708,'metal','#3d4347');
        for(let i=0;i<19;i++)box(-.947+i*.01342,h-.039,zz,.007,.019,.703,'metal','#979b9b');
      }
      const front=z+1.512;
      box(-.826,h-.023,front,.539,.052,.541,'metal','#b4b6b9');
      for(let n=0;n<5;n++){
        const v=.493-n*.082,down=h-.045-n*.009;
        box(-.826,down,front,v,.021,v,'inside',n%2?'#b7bdc1':'#d1d6d7');
      }
    }
    for(const z of [-3.898,.859,5.616,10.373])for(const x of [-1.362,-5.869]){
      spot(x,h,z,.095);
      if(x>-3){
        cylinder(x-.12,h-.019,z+.291,.069,.033,'inside','#b4b3b0',false,14);
        cylinder(x-.12,h-.035,z+.291,.053,.019,'inside','#dad8d5',false,14);
        for(let k=0;k<6;k++){
          const a=TAU*k/6;
          box(x-.12+.035*Math.sin(a),h-.046,z+.291+.035*Math.cos(a),.023,.004,.005,'metal','#5e6262',a);
        }
      }
    }
  }

  // The official photograph shows work in pairs and solo reading at
  // occupied tables. The time windows and allocation are illustrative.
  const westStudy=[];
  function populateStudy(readers){
    const schedule=campusData.programmes;
    schedule.hywA=[[8.232,9.116],[10.714,14.944],[16.391,21.587]];
    schedule.hywB=[[10.908,12.411],[13.126,14.936],[16.603,19.137]];
    const used=new Set(readers.map(a=>a.place));
    const choose=[[0,3,5],[1,3,6],[0,3,4],[1,5,6],[1,2,5,7],[0,2,5,7]];
    for(let row=0;row<6;row++)for(const k of choose[row]){
      const p=westStudy[8*row+k];
      if(!p||used.has(p))continue;
      const j=row*8+k,r=classRng(j*3947+853604);
      const writing=[3,9,14,19,25,30,34,39,42,47].includes(j);
      const reading=!writing&&j%4!==0;
      const {x,y,z,a}=p,id=82000+j;
      const v={place:p,x,y,z,yaw:PI-a,audience:(j+row)%3===0?'hywB':'hywA',
        type:[0,1,2,3,4,5,6,9][(row*11+k*3)%8],key:id,activity:reading?'read':'sit',
        scale:.887+.072*r(),width:.937+.071*r(),reading,standing:false,id:-1,active:r(),seed:r(),
        neutralYaw:-.069+.127*r(),neutralPitch:(reading?.417:.362)+.096*r()};
      if(writing&&campusData.data?.['scribe.bin']&&p.posture?.deskY!=null){
        p.desktop={top:p.posture.deskY-y,reach:p.posture.deskEdge+.201};
        studyPaper(v,true);
      }
      readers.push(v);
    }
  }
  function westDetails(){
    const was=seed;
    for(const [j,k] of [[0,6],[1,2],[2,1],[3,4],[4,6],[5,1]]){
      const s=2*(k%2)-1,x=-3.545+.952*(Math.floor(k/2)-1.5);
      const h=F2+.754,z=-3.606+j*3.177;
      const a=(s>0?0:PI)+.048*Math.cos(j*14.35);
      readingProps(x,h,z+s*.305,a);
      const arc=[[-.178,-.029,.012],[-.214,-.048,.006],[-.244,-.15,.004],[-.147,-.23,.004],[-.066,-.267,.004],[-.065,-.31,.021]];
      const points=arc.map(([u,v,y])=>V(...to3(local(x,z+s*.305,a,u,v),h+y)));
      const cord=new T.CatmullRomCurve3(points).getPoints(17);
      for(let n=1;n<cord.length;n++)bar(cord[n-1].toArray(),cord[n].toArray(),.0024,'inside','#2e3438',5);
      box(...cord.at(-1).toArray(),.029,.027,.047,'inside','#e6e4dc',a);
    }
    seed=was;
  }

  function upstairs(){
    const y=F2,h=HIGH,deskH=y+3.682;
    westLamps(y,deskH);
    // Quiet study. Six aligned paired tables by the long west curtain wall.
    for(let i=0;i<6;i++){
      const z=-3.606+i*3.177;
      groupTable(-3.545,y,z,0,4,{step:.952,d:1.406,layout:'quiet'});
      westStudy.push(...seating.slice(-8));
      if(i===3)movableBook(-4.023,y+.757,z+.303,-.067,10);
      if(i===1)paperNotes(-3.019,y+.754,z-.325,PI-.058);
      if(i===4)readingProps(-4.927,y+.755,z-.317,PI+.046);
      if(i===2)readingProps(-2.124,y+.755,z+.339,-.048);
      for(let j=0;j<2;j++){
        const x=-4.629+j*2.16;
        box(x,deskH-.045,z,1.291,.084,.198,'metal','#e1e4e5');
        box(x,deskH-.094,z,1.265,.036,.158,'light',tint('#fff6e8',1.36));
      }
      for(const x of [-5.949,-3.484,-1.165])spot(x,deskH,z-1.274,.094);
    }
    westDetails();
    // North block of paired tables under the clerestory and two glazed rooms.
    for(let j=0;j<3;j++){
      const x=1.111+j*2.781;
      groupTable(x,y,-8.801,PI/2,3,{step:.874,d:1.201,layout:'quiet'});
      box(x,h-.041,-8.8,.195,.079,1.522,'inside','#c5c4be');
      box(x,h-.092,-8.8,.175,.024,1.494,'light','#fff3db');
    }
    paperNotes(.792,y+.758,-8.81,-PI/2-.032);
    movableBook(4.259,y+.755,-9.63,1.603,3);
    for(const x of [-.241,2.68,5.351,8.087])for(const z of [-10.917,-7.024])spot(x,x<0?deskH:h,z,.081);
    for(const z of [-5.464,-8.599,-11.66]){
      if(z> -6) {
        glassPartition([-6.237,z],[-2.47,z],y,deskH,{spacing:1.251,steelCol:IRON,col:FROST,thick:.018,kick:.021});
        sheet([-6.224,z+.004],[-2.461,z+.004],y,y+1.121,'frost','#c5d3d2',[[0,.11],[1,.11],[1,.671],[0,.671]]);
        sheet([-6.224,z+.005],[-2.461,z+.005],y+2.631,deskH-.026,'frost','#cfe2e2',[[0,.16],[1,.16],[1,.65],[0,.65]]);
        continue;
      }
      if(z> -10)wall([-6.249,z],[-2.467,z],y,h,.104,'inside',PAINT);
    }
    for(const [z,num] of [[-10.132,202],[-7.041,201]]){
      frostedRoom([-2.449,z+1.531],[-2.449,z-1.543],y,deskH,1.382,1.065,num+'  讨论间',{frost:1.164,sub:'Group Study Room'});
      groupTable(-4.691,y,z,0,2,{step:.824,d:.912,token:'在讨论间入座'});
      ringPendant(-4.641,deskH,z,.388,.819);
      seminarBoard(num,-4.596,y,z-1.429);
    }
    planter(-5.869,y,-5.009,.288,18);
    planter(-5.787,y,13.526,.383,25);
    // The luminous rings span the stair void and continue above the landing.
    for(let k=0;k<5;k++)for(const x of [2.612,5.548]){
      const z=-4.081+2.437*k;
      ringPendant(x,h,z,.593,1.08+.132*Math.cos(k*2.653+x));
    }
    for(const x of [.963,3.004,5.136,7.156])for(const z of [-5.228,-2.928,-.628,1.67,3.97,6.27,8.57,10.87,13.17])spot(x,h,z,.092);
    vents([.774,-4.791],[.774,11.562],h,.132);
    vents([7.247,-5.782],[7.247,11.562],h,.139);
    // Single reading booths shown along the south windows.
    for(let i=0;i<6;i++){
      const x=1.281+i*1.074;
      const paint=pick(['#747877','#b7a891','#9a8d7c']),
        t=[1,-1][i%2];
      stamp('seat','cloth',paint,x,y+.342,12.916,.813,.258,.981);
      stamp('back','cloth',paint,x,y+.728,13.288,.834,.205,.841,0,-PI/2+.14);
      for(const s of [-1,1]){
        stamp('seat','cloth',paint,x+.401*s,y+.638,12.957,.081,.767,.874,0,.21);
      }
      box(x,y+.135,12.916,.692,.249,.78,'oak',BEECH);
      box(x+.21*t,y+.702,12.394,.438,.039,.287,'oak',MAPLE);
      box(x+.379*t,y+.567,12.414,.023,.243,.054,'metal',SEALED);
      collider(x,y+.494,12.933,.841,.994,.962);
      seatMarker(x,y+.475,12.921,0,'在靠窗阅览位入座',y,{kneeY:y+.6825,deskY:y+.7215,deskEdge:.3835});
      shadow(x,y,12.963,1.332,1.47);
    }
    for(let i=0;i<3;i++)ringPendant(1.827+i*2.183,h,11.522,.441,1.099);
    planter(.951,y,8.043,.348,22);
    planter(6.961,y,8.511,.321,20);
    // Quiet corner by the projecting southern garden.
    wall([7.488,6.98],[7.488,8.382],y,h,.118,'inside','#e6e1da');
    wall([7.488,10.461],[7.488,14.189],y,h,.118,'inside','#e6e1da');
    glassPartition([7.481,8.398],[7.481,10.474],y+2.658,h,{rows:1,solid:false,thick:.036});
    glassDoor([12.36,14.324],[12.36,6.937],y,h,3.779,2.341,'涵泳花园玻璃门',{height:2.832,spacing:1.148,rows:2,steelCol:SEALED,key:'courtGlass'});
    wall([12.347,14.191],[11.922,14.191],y,h,.193,'clad',MARBLE);
    for(const [x,z,a,c] of [[8.42,8.833,-2.265,'#859586'],[10.326,7.916,PI,'#a99e8d'],[11.626,9.159,1.922,'#6d877a'],[9.366,11.084,-.42,'#9f978c']])softSeat(x,y,z,a,c);
    lowTable(9.945,y,9.239,.413);
    movableBook(9.955,y+.446,9.249,-.663,8);
    for(const x of [8.622,10.992]){
      lowTable(x,y,12.946,.334);
      for(const s of [-1,1])chair(x+s*.648,y,12.967,s*PI/2,{type:'stool',cushion:'#789584',label:'靠窗小圆凳'});
      ringPendant(x,h,12.416,.407,1.012);
    }
    ringPendant(10.147,h,9.414,.517,1.147);
    // East side of the stair. The lift is reached along the glazed corridor
    // from the quiet area, leaving the residential side of the floor sealed.
    wall([12.07,6.966],[12.34,6.966],y,h,.149,'inside',PAINT);
    wall([9.354,6.988],[12.069,6.988],y,h,.135,'inside',PAINT);
    wall([9.389,4.589],[9.389,6.979],y,h,.122,'inside',PAINT);
    wall([11.968,4.627],[11.968,6.979],y,h,.12,'inside',PAINT);
    wallDoor([14.397,4.646],[11.919,4.646],y,h,1.363,1.176,{open:false,sign:'楼梯间',sub:'STAIRS',key:'inside',col:PAINT});
    wall([14.395,4.659],[18.854,4.659],y,h,.132,'inside',PAINT);
    wall([14.404,4.659],[14.404,6.968],y,h,.125,'inside',PAINT);
    wall([11.933,-6.05],[11.933,-11.568],y,h,.139,'inside',PAINT);
    wall([8.013,-6.027],[18.894,-6.027],y,h,.137,'inside',PAINT);
    for(const z of [-10.426,-7.816]){
      wallDoor([8.317,z-1.275],[8.317,z+1.275],y,h,1.261,1.049,{key:'inside',col:'#e5e0d5',open:false,sign:'洗手间',sub:'Restroom'});
    }
    wall([8.322,-6.515],[8.322,-6.025],y,h,.143,'inside',PAINT);
    wall([7.779,-6.04],[8.33,-6.04],y,h,.141,'inside',PAINT);
    wall([7.557,-6.034],[7.557,-5.82],y,h,.147,'inside',PAINT);
    // Sector divisions follow the square pier pattern on the layout.
    for(const [x,z] of [[12.11,.517],[15.648,.517],[18.568,.517]])pier(x,z,y,h,.432,.479,PAINT);
    for(const z of [-4.471,-.562,3.059]){
      for(const x of [8.904,10.985,13.068,15.175,17.552]){
        box(x,h-.048,z,.656,.081,.279,'metal',STEEL);
        box(x,h-.098,z,.642,.022,.258,'light','#fff4dc');
      }
    }
    for(const x of [12.109,15.749])vents([x,-5.425],[x,-.656],h,.238);
    for(const z of [-4.847,-3.266,-1.685])for(const x of [11.767,15.787])table(x,y,z,0,2.798,.951,{color:PAINT,ports:false,leg:'#9b9b98'});
    strip([18.47,-5.41],[18.47,-1.283],y,y+.802,.621,'inside','#b6b3a8',true);
    strip([18.47,-5.41],[18.47,-1.283],y+.806,y+.872,.651,'inside','#e6e0d8');
    textAt('电梯　↑',8.514,y+2.542,6.954,1.134,.204,0,'#493e35',{weight:500,sub:'Lift'});
    strip([7.578,6.895],[9.389,6.895],y+2.385,h,.142,'inside',PAINT);
    textAt('安静学习区',7.403,y+1.654,10.816,.694,.241,-PI/2,'#514737',{sub:'Quiet Study Space',px:51});
    textAt('花园',12.215,y+2.981,10.538,.927,.24,-PI/2,'#ffffff',{ink:'#423831',bg:'#efe4d5',sub:'Garden',px:50});
  }
  function terrace(){
    const y=F2;
    flat(rect(12.395,7.045,18.983,14.368),y+.012,'floor','#978f81');
    guard([18.894,6.973],[18.894,14.364],y,y,1.19);
    for(const x of [13.154,17.926]){
      for(const z of [7.743,13.538]){
        box(x,y+.26,z,1.218,.528,.991,'clad','#ddd5c5',0,true);
        box(x,y+.539,z,1.211,.034,.984,'pebbles','#695745');
        for(let j=0;j<32;j++){
          const q=[x+rand(-.394,.394),y+.544,z+rand(-.326,.326)];
          arcLeaf(q,rand(0,TAU),.095,.174,rand(.156,.431),rand(.177,.595),pick(['#7c9a46','#598239','#467241','#9ba65c']));
        }
      }
    }
    for(const x of [13.535,16.869])for(const z of [8.572,12.384])planter(x,y,z,.326,21);
    for(let k=0;k<3;k++){
      const z=9.108+k*1.196;
      box(18.326,y+.22,z,.418,.431,1.193,'stone','#756e64',0,true);
      for(let n=0;n<4;n++)box(18.116+.139*n,y+.461,z,.11,.067,1.173,'oak','#ab835b');
      seatMarker(18.255,y+.491,z,PI/2,'花园长凳',y,false);
    }
    // North terrace and built-in benches beyond the second-floor double door.
    for(let k=0;k<5;k++){
      const x=-4.654+k*2.255;
      if(k===0||k===4)planter(x,y,-14.841,.475,31);
      else{
        box(x,y+.211,-15.358,1.867,.427,.464,'stone','#928c7d',0,true);
        for(const i of [-1,0,1])box(x,y+.453,-15.369+i*.169,1.948,.064,.151,'oak','#a48560');
        for(const s of [-.442,.442])seatMarker(x+s,y+.485,-15.286,PI,'露台座位',y,false);
      }
    }
  }

  // A separate root keeps the visitor's copy when leaving a building.
  const loose=new T.Group(),toys=[];
  loose.name='涵泳图书馆 · 可取阅图书';
  const fabric=tailor({T,canvas,map,standard,loose});
  const bindery=bookbind({T,fabric,canvas,map,standard,world,loose,toys,yaw0,location:'涵泳'});
  const movableBook=bindery.make;
  function cradle(x,y,z,yaw,k,width=.25){
    const p=(u,v)=>local(x,z,yaw,u,v);
    const at=(u,v,h,w,t,d,key,col)=>{
      const [a,b]=p(u,v);box(a,y+h,b,w,t,d,key,col,yaw);
    };
    at(0,0,.003,width,.006,.089,'metal','#9f8f73');
    at(-.047,-.028,.068,.079,.122,.007,'metal','#a99a7f');
    for(const s of [-1,1]){
      at(s*.112,.026,.014,.016,.024,.006,'metal','#837766');
      at(s*.112,.029,.024,.016,.005,.008,'metal','#e6c98f');
    }
    collider(x,y+.003,z,width,.006,.089,yaw);
    const [b,c]=p(-.047,-.028);
    collider(b,y+.068,c,.079,.122,.007,yaw);
    // The low rear stop leaves the outer edge and page block clear for a hand.
    at(-.047,-.063,.003,.082,.006,.047,'metal','#a99a7f');
    at(0,.022,.0088,.223,.009,.005,'metal','#877759');
    const [f,g]=p(0,.022);collider(f,y+.0088,g,.223,.009,.005,yaw);
    const a=movableBook(x,y+.006,z,yaw,k,true);
    a.label='抽出'+a.mesh.name;
    return a;
  }
  function displayCut(x,y,z,yaw,w,h,d,u,level,gap){
    const section=(low,high,from,to,v,depth)=>{
      const [a,b]=local(x,z,yaw,(low+high)*.5,v);
      collider(a,(from+to)*.5,b,high-low,to-from,depth,yaw);
    };
    section(-w*.5,w*.5,y,level,0,d);
    section(-w*.5,w*.5,level+gap,y+h,0,d);
    section(-w*.5,u-.135,level,level+gap,-.025,d-.05);
    section(u+.135,w*.5,level,level+gap,-.025,d-.05);
    section(u-.135,u+.135,level,level+gap,-.06,d-.12);
  }

  const gradeAt=(x,z)=>{
    const p=world([x,0,z]);
    if(H)return H(p[0],p[2])-ground;
    return Math.max(clamp((z-20)/17)*1.2,clamp((x-31)/43)*clamp((z+9)/14)*3.69);
  };
  function groundMat(poly,y=F1-.009,col='#908e8a',solid=true){
    slab(poly,y,.22,'paving',col,'stone','#8f8983',[],solid,'stone','#b6b7b1');
  }
  function groundStrip(a,b,w,dy=.035,key='paving',col='#8c8884'){
    if(precinctConnected&&((a[1]>=31&&a[1]<=36)||a[1]<-8))return;
    const n=Math.max(1,Math.ceil(len(a,b)/2.9));
    const v=left(unit(a,b));
    for(let i=0;i<n;i++){
      const p=mix2(a,b,i/n),q=mix2(a,b,(i+1)/n),r1=offset(p,v,-w/2),r2=offset(q,v,-w/2),r3=offset(q,v,w/2),r4=offset(p,v,w/2);
      const vs=[r1,r2,r3,r4].map(v=>to3(v,gradeAt(...v)+dy));
      quad(key,col,...vs,[r1,r2,r3,r4]);
      cquad(...vs,true);
      for(const [j,k] of [[0,1],[2,3]]){
        const [x,y,z]=vs[j],[xx,yy,zz]=vs[k];
        quad('stone','#7d807d',[x,y-.24,z],[xx,yy-.24,zz],vs[k],vs[j]);
      }
    }
  }
  function hedge(a,b,y,depth=1.55,opts={}){
    const {height=.36,earth=.18,base=earth-.27,trim='#8f938c',collide=true}=opts;
    const d=len(a,b),n=left(unit(a,b)),u=unit(a,b),yaw=rot(a,b),gap=depth/2;
    strip(a,b,y+base-.291,y+earth-.04,depth,'stone','#676458',collide);
    for(let s of [-1,1]){
      strip(offset(a,n,s*gap),offset(b,n,s*gap),y+base-.29,y+earth,.119,'clad','#acaaa3');
      strip(offset(a,n,s*gap),offset(b,n,s*gap),y+earth-.027,y+earth+.014,.156,'metal',trim);
    }
    for(const p of [a,b])strip(offset(p,n,-gap),offset(p,n,gap),y+base-.29,y+earth,.103,'stone',POST);
    if(collide)cwall(a,b,y-.02,y+earth+height*.48,depth+.16);
    strip(a,b,y+earth,y+earth+height*.371,depth-.112,'green','#294724');
    const rows=Math.max(2,Math.ceil(depth/.532)),cols=Math.max(2,Math.ceil(d/.475));
    const save=zone;zone='parapets';
    if(opts.bed){
      subtropicalBed(a,u,n,y+earth,rows,cols,d,depth,height);
      zone=save;return;
    }
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const v=depth*(j+.5)/rows-depth*.5;
      const p=offset(offset(a,u,(i+.5)*d/cols+rand(-.092,.092)),n,v+rand(-.068,.068));
      const size=rand(.83,1.22)*height*(j===0?.84:1);
      stamp('ball','green',pick(['#3d5e29','#587937','#618241','#4c742e','#6a863c']),p[0],y+earth+size*.347,p[1],.351,size*.349,.361,yaw);
      for(let k=0;k<10;k++)arcLeaf([p[0],y+earth+size*.389,p[1]],rand(.01,TAU),.106,.199,rand(.204,.435),rand(.104,size*1.02),pick(['#6a983a','#639230','#37662a','#417334','#698734']));
    }
    zone=save;
  }
  function streetFurniture(){
    groundMat([[-7.358,-19.31],[-3.003,-19.31],[-3.003,14.423],[2.215,14.423],[2.215,22.184],[-7.358,22.184]]);
    groundMat(rect(-3.031,-19.31,5.629,-16.168));
    // Shallow ramp on axis with the double doors. The wider ends merge with the paving.
    walkBand([-7.778,-8.351],[-6.435,-8.351],.007,F1+.006,2.882,{depth:.127,rails:0,col:'#b1aea8'});
    groundStrip([-6.512,23.342],[20.929,23.29],3.018,.057);
    groundStrip([20.929,23.29],[38.967,23.279],2.536,.047);
    groundStrip([27.422,-8.039],[44.038,-8.039],2.923,.051);
    groundStrip([15.626,34.646],[50.827,34.646],2.176,.044);
    // Paving edge, slim slots and drain gratings beside the entry.
    for(const x of [-7.262,-3.155])for(const [z0,z1] of [[-19.172,-9.739],[-6.957,21.885]]){
      box(x,F1-.007,(z0+z1)/2,.078,.019,z1-z0,'metal','#6f716d');
    }
    for(const z of [-13.88,-3.882,6.119,15.924]){
      box(-6.914,F1-.003,z,.322,.022,.639,'metal','#484c48');
      for(let j=0;j<9;j++)box(-6.913,F1+.009,z-.266+j*.067,.311,.011,.026,'metal','#8f9189');
    }
    // Landscaped planting beds flank both entrances to the covered staircase.
    hedge([-2.929,16.325],[6.227,16.325],0,1.541,{height:.583,earth:.211,bed:true});
    hedge([6.266,17.77],[18.839,17.77],0,4.266,{height:.69,earth:.239,bed:true});
    hedge([.248,20.241],[6.266,20.241],0,.922,{height:.51,bed:true});
    hedge([6.267,20.531],[18.839,20.531],0,.88,{height:.424,earth:.197,bed:true,collide:true});
    for(const [x,z] of [[-.564,15.174],[7.076,15.188],[13.341,15.12],[18.79,15.184]]){
      for(let i=0;i<3;i++)stamp('ball','stone',pick(['#909088','#9e9284','#8e8e83']),x+rand(-.25,.25),.206,z+rand(-.16,.25),rand(.26,.53),rand(.205,.326),rand(.22,.37),rand(-2,2));
    }
    for(const [x,z] of [[-3.963,3.091],[-3.797,13.046]]){
      cylinder(x,.377,z,.196,.756,'metal','#828580',true,16);
      cylinder(x,.776,z,.206,.062,'metal',STEEL,false,16);
      cylinder(x,.808,z,.141,.017,'inside','#393c3c',false,16);
      for(let k=0;k<12;k++)box(x+Math.cos(k*PI/6)*.193,.417,z+Math.sin(k*PI/6)*.193,.029,.513,.025,'metal','#505455',-k*PI/6);
      shadow(x,.05,z,.868,.828);
    }
  }
  function trellis(){
    // South stone frame with interrupted slots and the straight covered stair.
    const x0=-6.66,x1=12.457,z0=14.394,z1=20.942;
    const tl=ROOF+.46,low=LOW+.121;
    slab(rect(x0,z0,x1,z1),ROOF,.757,'clad',MARBLE,'stone','#d8d4c9',[rect(-3.844,15.468,10.256,19.729)]);
    for(const z of [z0+.092,z1-.084])wall([x0,z],[x1,z],ROOF-.788,tl,.195,'clad',MARBLE);
    for(const x of [x0+.091,x1-.091]){
      wall([x,z0],[x,z1],ROOF-.788,tl,.195,'clad',MARBLE);
      strip([x,z0],[x,z1],tl,tl+.046,.242,'metal',STEEL);
    }
    for(let i=0;i<28;i++){
      const x=-3.583+i*.4997;
      box(x,ROOF-.173,17.593,.151,.374,4.376,'clad',MARBLE);
      box(x,ROOF+.031,17.593,.175,.051,4.354,'metal','#aaa89e');
    }
    for(let x of [-5.686,6.679,11.942]){
      pier(x,20.511,-.209,low,.571,.656);
      wall([x,20.507],[x,20.947],low,ROOF-.677,.612,'clad',MARBLE);
    }
    pier(-5.872,16.673,-.19,LOW,.543,.528);
    wall([x0+.17,20.657],[x1-.13,20.657],low,F2+.493,.537,'clad',MARBLE,false);
    wall([x0+.14,20.651],[x1-.128,20.651],ROOF-1.784,ROOF-.642,.559,'clad',MARBLE,false);
    for(const [a,b] of [[x0,-1.419],[8.939,x1]])wall([a,20.645],[b,20.645],F2+.568,ROOF-1.753,.576,'clad',MARBLE,false);
    strip([-1.498,20.898],[9.029,20.898],F2+.567,F2+.659,.694,'metal','#a79f88');
    for(const x of [-5.793,10.969])wall([x,14.556],[x,20.689],ROOF-1.254,ROOF-.641,.427,'clad',MARBLE,false);
    for(const z of [14.619,16.749,20.515]){
      wall([-5.995,z],[-5.991,z+.046],low,ROOF-.701,.63,'clad',MARBLE);
    }
    wall([x0+.28,z0],[x0+.28,z1],LOW-.144,F2+.678,.573,'clad',MARBLE,false);
    wall([x0+.28,z0],[x0+.28,z1],F2+3.695,ROOF-.672,.573,'clad',MARBLE,false);
    for(const [a,b] of [[z0,15.451],[16.37,17.053],[19.989,z1]]){
      wall([x0+.295,a],[x0+.295,b],F2+.651,F2+3.726,.576,'clad',MARBLE,false);
    }
    const z=18.498,w=2.168,lower=-5.465,upper=5.81;
    const run=(upper-lower-1.824)/3;
    stairRun([lower,z],[upper,z],F1,F2,w,30,3,.912,{depth:.326,col:'#c6bdb0',edgeCol:'#cabfaf',key:'stone',rails:0});
    for(const s of [-1,1]){
      const q=z+s*(w*.5-.027);
      for(let j=0;j<3;j++){
        const x=lower+j*(run+.912),y=F1+(F2-F1)*j/3,y1=y+(F2-F1)/3;
        guard([x,q],[x+run,q],y,y1,1.079);
        if(j<2)guard([x+run,q],[x+run+.912,q],y1,y1,1.079);
      }
      beam([lower-.424,F1+1.08,q],[lower,F1+1.08,q],.049,.053,'metal',IRON);
      box(lower-.438,F1+.551,q,.054,1.101,.048,'metal',IRON);
    }
    for(let j=0;j<2;j++){
      const x=lower+(j+1)*run+.456+j*.912,t=F1+(F2-F1)*(j+1)/3;
      pier(x,z,-.182,t-.241,.418,1.929);
    }
    slab(rect(upper,14.356,19.012,20.399),F2,F2-LOW,'floor','#99938a','stone','#dbd9cd');
    guard([upper,17.441],[upper,14.419],F2,F2,1.152);
    guard([upper,19.564],[upper,20.199],F2,F2,1.152);
    guard([upper,20.23],[19.009,20.23],F2,F2,1.157);
    guard([18.944,14.356],[18.944,16.642],F2,F2,1.172);
    for(const x of [12.378,18.589]){
      for(const z of [14.813,19.994])pier(x,z,.001,LOW,.528,.522);
    }
    for(const x of [14.157,16.48]){
      box(x,F2+.169,15.111,1.839,.336,.587,'stone','#b7b3aa',0,true);
      for(let k=0;k<5;k++)box(x,F2+.389,14.88+k*.116,1.909,.112,.086,'oak','#a98158');
      for(const a of [-.461,.461])seatMarker(x+a,F2+.448,15.259,PI,'连廊长凳',F2,false);
    }
    for(const x of [-1.386,6.67,8.884]) {
      box(x,8.618,20.203,.593,.632,1.241,'clad','#d4cbbd');
    }
    for(const z of [16.171,19.629]) {
      box(3.718,10.046,z,11.803,.207,.272,'clad','#d0c4b3');
    }
    stoneScreens();
    outerDesk();
    for(const x of [-4.367,1.816,6.864])spot(x,ROOF-.759,20.183,.166);
    // Flush X joints and thin grey caps on the shaded reveals.
    for (const x of [-1.416,8.931]){
      box(x,7.358,20.657,.034,3.21,.616,'stone','#b5aa9a');
      box(x,7.329,20.932,.026,3.221,.028,'metal','#887f72');
    }
    for (const t of [5.811,8.862])box(3.765,t,20.639,10.304,.026,.472,'metal','#938879');
    // North frame is shorter than the one over the stair.
    slab(rect(-6.572,-21.23,7.566,-11.775),ROOF,.698,'clad',MARBLE,'stone','#dedbd1',[rect(-4.871,-19.935,5.685,-13.059)]);
    for(let i=0;i<18;i++)box(-4.616+.587*i,ROOF-.186,-16.483,.197,.396,7.084,'clad',MARBLE);
    for(const z of [-21.028,-16.168])wall([-6.578,z],[7.232,z],ROOF-.924,ROOF+.461,.297,'clad',MARBLE,false);
    for(const x of [-6.398,7.187])wall([x,-21.171],[x,-11.777],ROOF-.946,ROOF+.474,.329,'clad',MARBLE,false);
    for(const x of [-6.179,-.148,5.932]){
      pier(x,-20.788,-.192,ROOF-.642,.572,.641);
      if(x<0)pier(x,-15.923,-.192,ROOF-.642,.594,.52);
    }
    wall([-6.349,-21.036],[-6.349,-12.048],LOW-.055,F2+.736,.325,'clad',MARBLE,false);
    wall([-6.452,-21.044],[6.784,-21.044],F2-.619,F2+.726,.491,'clad',MARBLE,false);
    wall([-6.452,-21.058],[-3.225,-21.058],F2+.72,ROOF-.772,.459,'clad',MARBLE,false);
    for(let x=-2.712;x<5.94;x+=.235)box(x,7.793,-20.914,.083,4.024,.149,'metal','#7a7872');
    // North face, cheek wall and planter strip continued in northDrive().
  }

  // Southern arcade on the public 2021 tour, station 695. The alternating
  // screens sit on the courtyard side of the vision panels. The two stairs
  // themselves retain the original rise, landings, guards and collision.
  function stoneScreens() {
    const ink='#383b3b';
    for(let i=0;i<26;i++){
      const x=-2.915+.372*i;
      box(x,2.266,14.604,.074,4.394,.24,'aluminium',i%5?'#35393a':'#444847');
      box(x,2.266,14.73,.072,4.382,.018,'metal',ink);
      if(i%3===0)for(const y of [.182,4.26])box(x,y,14.538,.078,.112,.196,'metal','#5a5b5d');
    }
    for(const y of [.066,4.378])box(1.733,y,14.532,9.441,.079,.115,'metal',ink);
    // The thin spans between glazed cells have wide stone reveals on this side.
    const plaster='#cfc6b2';
    for(const [a,b]of [[6.575,7.114],[9.248,9.941],[10.821,11.475],[13.608,14.116],[16.448,17.061]]){
      wall([a,14.573],[b,14.573],.026,4.414,.326,'clad',plaster,false);
      for(const x of [a-.033,b+.033])box(x,2.206,14.566,.044,4.384,.303,'metal',ink);
    }
    wall([6.41,14.611],[18.944,14.611],3.679,4.391,.426,'clad',plaster,false);
    wall([9.92,14.57],[10.847,14.57],.026,.649,.324,'clad',plaster,false);
    for(let x=10.061;x<10.799;x+=.17)
      box(x,2.189,14.562,.056,3.176,.288,'metal',ink);
    for(let x=7.428;x<18.913;x+=4.13){
      for(let i=0;i<4;i++)box(x+.263*i,1.86,14.418,.184,.312,.008,'paper',i===0?'#c0d3d8':i===1?'#ece0c6':'#d8dbda');
    }
    for(let j=0;j<43;j++){
      const x=-6.267+j*.432;
      box(x,6.982,14.587,.085,3.763,.323,'aluminium','#404747');
      box(x,6.985,14.75,.093,3.763,.034,'metal','#59605e');
    }
    wall([-6.476,14.525],[12.36,14.525],8.642,8.904,.417,'clad',plaster,false);
    box(2.956,8.677,14.755,18.801,.045,.29,'metal','#3c4342');
    box(2.956,8.938,14.741,18.801,.052,.143,'metal','#8c958c');
    {
      const color='#adc9cc';
      // Fine mullions and daylight at the top of the south reading room.
      for(let x=-6.189;x<12.09;x+=1.102){
        box(x,9.327,14.585,.039,.694,.108,'metal','#495550');
        box(x+.551,9.327,14.501,1.058,.679,.012,'shadeGlass',color);
      }
    }
    wall([-6.43,14.537],[12.428,14.537],9.673,HIGH,.42,'clad',plaster,false);
    for(const x of [-5.679,-.758,5.979,12.025])
      box(x,9.281,14.557,.479,.789,.38,'clad',plaster);
    for(const x of [-5.739,6.679]){
      box(x,4.16,17.59,.533,.516,5.65,'clad',plaster);
    }
    // Handrail crossing the inset between the first landing and the end reveal.
    for(const x of [6.992,8.641])box(x,6.278,20.427,.054,.873,.054,'metal',ink);
    for(let i=1;i<13;i++)box(6.992+.127*i,6.262,20.43,.022,.698,.023,'metal',ink);
    for(const y of [5.981,6.609,6.726])box(7.818,y,20.43,1.681,.041,.048,'metal',ink);
  }
  // A small leaf atlas is shared by the three long beds. Each card is a
  // branch with pairs of individual, slightly rolled leaves, not a cutout photo.
  function courtBranches(){
    if(mat.courtHedge)return;
    const keep=seed;seed=1479553;
    const c=canvas(512,512);
    if(c){
      function blade(x,y,a,l,b,light){
        c.save();c.translate(x,y);c.rotate(a);
        const hue=(k)=>'rgb('+[.952,1,.879].map(x=>(light*x*k)|0).join(',')+')';
        c.fillStyle=hue(.901);c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(-b*.59,-l*.29,-b*.637,-l*.752,.039*b,-l);
        c.bezierCurveTo(b*.746,-l*.83,b*.503,-l*.236,0,0);c.fill();
        c.fillStyle=hue(1.011);c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(-b*.59,-l*.29,-b*.637,-l*.752,.039*b,-l);
        c.quadraticCurveTo(-.15*b,-l*.557,0,0);c.fill();
        c.beginPath();c.strokeStyle=hue(1.04);c.lineWidth=1.039;c.moveTo(0,0);
        c.quadraticCurveTo(-.123*b,-l*.487,.024*b,-l*.906);c.stroke();c.restore();
      }
      for(const s of [-1,0,1]){
        c.save();c.translate(257+29*s,507);c.rotate(s*.31);
        for(let j=0;j<2;j++){
          const w=j?233:414;
          const root=j?-.163:.0;
          c.save();c.rotate(root);c.translate(j*18,j*-18);
          line(c,'#81866f',0,0,0,-w,4.61);
          for(let i=0;i<8;i++){
            const y=w*(.161+.111*i),l=rand(68,122)*lerp(1,.664,i/7);
            for(const k of [-1,1])blade(0,-y+rand(-14,14),k*rand(.641,1.491),l,rand(37,69),rand(138,245));
          }
          blade(0,-w,rand(-.241,.21),rand(62,89),47,218);
          c.restore();
        }
        c.restore();
      }
    }
    standard('courtHedge',{roughness:.592,map:map(c),alphaTest:.327},.048,.098);
    seed=keep;
  }
  function subtropicalBed(a,u,n,y,rows,cols,d,depth,height){
    courtBranches();
    const previous=seed;seed=4253289+cols*11;
    const tip=(p,e,f,r,h)=>[p[0]+Math.sin(e)*r+Math.cos(e)*f,y+h,p[1]+Math.cos(e)*r-Math.sin(e)*f];
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const mass=j===rows-1?.741:j===rows-2?.903:.994;
      const t=height*mass*rand(.792,1.105);
      const p=offset(offset(a,u,(i+.5)*d/cols+rand(-.074,.074)),n,depth*(j+.5)/rows-depth*.5+rand(-.056,.054));
      const shade=tint(pick(['#305335','#405033','#284938','#2e522f','#3e5630']),.682);
      const rotation=rand(0,TAU);
      stamp('ball','green',shade,p[0],y+t*.26,p[1],.216,t*.311,.205,rotation);
      for(let m=0;m<6;m++){
        const e=rotation+1.047198*m,h=t*.617;
        quad('courtHedge','#4b7340',tip(p,e,-.157,.122,h*.05),tip(p,e,.17,.118,h*.044),tip(p,e,.168,.355,h*.986),tip(p,e,-.174,.317,h*1.184),IDENTITY_UV,[.301,.366,.92,.961]);
      }
      for(let k=0;k<12;k++){
        const e=rand(-.32,.32)+k*2.39996;
        const h=t*rand(.815,1.17),r=rand(.168,.399),w=rand(.14,.264),color=pick(['#457242','#547338','#335438','#577444','#456544','#3a6636']);
        const f=rand(-.024,.028);
        quad('courtHedge',color,tip(p,e,-w,.024,h*.121),tip(p,e,w,.023,h*.128),tip(p,e,w*.88,r,h+f),tip(p,e,-w*.96,r+.05,h-f),IDENTITY_UV,[.393,.32,1.243,1.061]);
      }
    }
    seed=previous;
    for(let k=0;k<rows*cols*44;k++)random();
  }
  // Fixtures carried by the west pier and the sloping stone plinth. Main
  // circulation and the swing of the double doors stay clear.
  function outerDesk(){
    const y=F1;
    for(const [a,b]of [[-20.936,-20.374],[-18.984,-15.957]]){
      wall([-6.317,a],[-6.317,b],F1,LOW-.018,.534,'clad',MARBLE);
    }
    wall([-6.292,-20.929],[-6.292,-15.866],LOW-.996,LOW+.076,.586,'clad',MARBLE);
    wall([-6.31,-19.004],[-6.31,-15.946],F2+.546,HIGH,.552,'clad',MARBLE);
    pier(-6.171,-15.92,F2+.28,HIGH,.601,.892);
    // The neighbouring ventilation door has a shallow recess, black
    // handrail, and a mineral grey return just under the upper beam.
    for(let u=0;u<21;u++){
      const q=-20.402+.068*u;
      box(-6.042,1.684,q,.097,3.213,.038,'metal','#454b4e');
      box(-6.113,1.638,q,.018,3.097,.022,'metal','#676966');
    }
    for(const r of [y+.105,1.151,3.289])box(-6.11,r,-19.713,.126,.065,1.48,'metal','#535753');
    box(-6.021,1.722,-19.715,.097,3.301,1.481,'metal','#262826',0,true);
    // The adjoining stair is seen between the front pier and the
    // library return. The shaded transom is level with the other landing.
    wall([-6.335,-15.849],[-3.001,-15.849],2.256,2.646,.56,'clad','#cdc6b5');
    wall([-3.321,-15.912],[-3.321,-20.692],.004,LOW,.384,'clad','#c3b9a8');
    wall([-3.559,-15.928],[-5.266,-15.928],.011,LOW,.073,'metal','#262c2b',true);
    wall([-5.237,-15.935],[-6.308,-15.935],.013,LOW,.092,'stone','#afa692',true);
    box(-4.169,1.111,-15.82,1.435,2.151,.084,'metal','#202628');
    for(const c of [-4.888,-4.196,-3.533]) box(c,1.123,-15.772,.064,2.184,.041,'metal','#5e6765');
    box(-4.305,1.069,-15.735,.044,.413,.037,'metal','#8a8d82');
    // Shallow stone soffit above a recessed doorway.
    for(let j=0;j<8;j++){
      const h=.096+j*.132,v=.546+j*.192;
      box(-5.925+h*.75,v*.5+.03,-15.7,.208,v,.314,'clad','#a89c89');
    }
    for(let j=0;j<17;j++)box(-5.969+j*.151,3.098,-15.433,.024,.912,.041,'metal','#343a38');
    for(const v of [2.691,3.491,3.586]) box(-4.754,v,-15.427,2.475,.051,.063,'metal','#4a4f48');
    for(const z of [-15.438,-12.021])box(-6.398,5.127,z,.257,1.23,.093,'metal','#595d58');
    for(let i=0;i<22;i++)box(-6.357,5.133,-15.429+i*.156,.018,1.159,.031,'metal','#3c4143');
    for(const r of [5.416,5.721])box(-6.348,r,-13.712,.053,.049,3.441,'metal','#41484a');
    for(let i=0;i<2;i++)box(-3.066,3.771,-12.077-i*.36,.027,.469,.333,'metal','#4a4a44');
    const sea='#237474',tin='#989fa1';
    // Slotted return / umbrella cart at the left of the doors.
    const x=-3.296,z=-10.726;
    for(const side of [-1,1])for(const f of [-1,1]){
      const X=x+side*.203,Z=z+f*.417;
      box(X,y+.788,Z,.028,1.419,.028,'metal',tin);
      box(X,y+.074,Z,.039,.139,.037,'metal','#44494a');
    }
    box(x,y+.243,z,.427,.276,.846,'metal','#899195',0,true);
    for(let j=0;j<10;j++){
      const l=y+.41+j*.119;
      box(x,l,z,.453,.026,.871,'metal',j%2?'#777e7c':tin);
      box(x,l+.035,z+.396,.447,.063,.022,'metal',tin);
      box(x,l+.038,z-.393,.447,.068,.022,'metal',tin);
      box(x+.184,l+.048,z,.024,.093,.806,'metal','#4e5553');
      for(let i=0;i<4;i++)box(x-.224,l+.005,z-.308+i*.204,.009,.012,.177,'metal','#424746');
    }
    collider(x,y+.779,z,.467,1.475,.856);shadow(x,y+.006,z,.888,1.228);
    box(-5.691,y+1.527,-11.294,.467,.542,.154,'metal','#d9dddb');
    box(-5.692,y+1.529,-11.208,.421,.497,.022,'metal',sea);
    box(-5.692,y+1.413,-11.192,.228,.043,.014,'metal','#e8efe7');
    for(let i=0;i<2;i++)box(-5.692,y+1.593,-11.192,i?.052:.185,i?.185:.052,.012,'inside','#dfeada');
    const X=-5.462,Z=-11.195;
    cylinder(X,y+.301,Z,.104,.583,'metal','#922f2d',true,14);
    cylinder(X,y+.59,Z,.071,.103,'metal','#9b3733',false,14);
    cylinder(X,y+.671,Z,.034,.077,'metal','#505651',false,10);
    box(X-.009,y+.734,Z,.072,.048,.169,'metal','#282c29');
    box(X,y+.462,Z+.092,.134,.138,.022,'metal','#f1e8c7');
    box(-6.019,y+.332,-11.635,.029,.113,.071,'metal','#4b4745');
    for(let j=0;j<3;j++)box(-6.616,y+4.861,-15.037,.056,.047,.073,'metal',tin,0,false,0,j*.071);
    box(-6.727,y+4.891,-15.037,.195,.438,.154,'metal','#bac0bc');
    for(const a of [-9.6,-7.095]){
      strip([-4.655,a],[-3.041,a],y-.021,y+.029,.067,'stone','#8a8782');
    }
    for(let j=0;j<3;j++)box(-4.538-.048*j,y+.019,-8.349,.022,.01,2.554,'metal','#8e908c');
  }

  // The green strip beneath the rail at the approach to Block 8 is broad in
  // the 2021 western view. The stems follow the actual deck gradient.
  function hangingBorder(a,b,lo,hi,side,lengthScale=1){
    const axis=unit(a,b),n=left(axis),L=len(a,b),p=(u,d,h)=>to3(offset(mix2(a,b,u),n,d*side),lerp(lo,hi,u)+h);
    const N=Math.ceil(L*.82);
    beam(p(0,.042,.023),p(1,.042,.023),.183,.295,'clad','#aba897');
    beam(p(0,.085,.121),p(1,.085,.121),.044,.279,'metal','#b1b2a5');
    beam(p(0,.12,.143),p(1,.12,.143),.026,.144,'green','#455a2d');
    const prior=seed;seed=Math.floor((a[0]*883+a[1]*391+b[0]*383)*121);
    inZone('parapets',()=>{
      const palette=['#4c6f25','#6b882d','#81a349','#426b2d','#587b29','#6e893a'];
      for(let j=0;j<N;j++){
        const fall=rand(.283,1.123)*lengthScale;
        for(let k=0;k<8;k++){
          const u=(j+(k+random())*.125)/N;
          const scale=rand(.54,1.17),P=p(u,.146,.226);
          for(let r=0;r<7;r++)arcLeaf(P,r*2.39+rand(-.26,.29),.037,.081*scale,rand(.107,.269)*scale,rand(-.089,.198),pick(palette));
          const count=Math.ceil(rand(3.2,13.711)*fall),d=rand(.042,.087);
          const sway=rand(-.141,.121),depth=rand(.192,.244);
          let prev=P;
          for(let m=0;m<count;m++){
            const t=(m+1)/count,s=Math.sin(m*1.3+k*.779+j*1.172);
            const q=p(u+t*sway/L,depth+.033*s,.193-(m+1)*d);
            beam(prev,q,.0063,.0051,'green','#66823a');
            const r=(1.47-.406*t)*scale;
            arcLeaf(q,m*2.417+k,.011,.042*r,rand(.035,.106)*r,-.087*r,pick(palette));
            if(m%2===0)arcLeaf(q,m*2.399+k+2.985,.012,.039*r,.068*r,-.038*r,pick(palette));
            prev=q;
          }
        }
      }
    });
    seed=prior;
  }
  function seventhGallery(){
    const y=deck7,l=19.001,r=72.899;
    const xL=spanX-1.857,xR=spanX+1.857;
    const zL=-6.534,zR=-6.534;
    const face=[[l,-6.11],[xL,zL],[xR,zR],[61.219,-7.173],[r,-7.942]];
    const inner=[[r,-12.198],[47.671,-10.711],[44.678,-10.608],[l,-10.143]];
    slab([...inner,...face],y-.013,.491,'floor','#b4b0a5','stone','#d2ccc3',[],true,'clad',MARBLE);
    for(let j=0;j<face.length-1;j++){
      if(j===1)continue;
      const a=face[j],b=face[j+1],n=left(unit(a,b));
      strip(a,b,y-.638,y+.053,.196,'clad',MARBLE);
      strip(a,b,y-.188,y-.145,.212,'metal','#938e83');
      const railL=offset(a,n,-.134),railR=offset(b,n,-.134);
      guard(railL,railR,y,y,1.217,'metal','#5b666a',{step:.132});
      const start=offset(mix2(a,b,.028),n,-.641),end=offset(mix2(a,b,.979),n,-.641);
      hedge(start,end,y,.721,{height:.432,earth:.318,base:.034});
      for(const q of [.11,.367,.643,.881]){
        const m=offset(mix2(a,b,q),n,-1.875);
        box(m[0],y-.529,m[1],1.133,.061,.171,'light','#fff5dc',rot(a,b));
      }
    }
    for(const [x,z]of [[20.418,-6.811],[25.962,-6.929],[31.626,-7.034],[36.939,-7.111],[41.481,-7.158],[47.917,-7.252],[54.329,-7.488],[60.985,-7.697],[67.584,-8.071],[72.417,-8.393]]){
      const v=gradeAt(x,z);
      pier(x,z,v-.164,y-.411,.432,.448);
      const a=[x,z+.31],b=[x,z-3.422];
      strip(a,b,y-.793,y-.487,.317,'clad','#d3cfc5');
      box(x,y-.643,z-.051,.601,.196,.642,'clad','#d9d8c9');
    }
    guard([r-.118,-8.013],[r-.118,-12.011],y,y,1.177);
    // Low steel drips and scuppers under the outer run.
    for(const [x,z]of [[21.138,-6.139],[29.22,-6.38],[36.726,-6.536],[45.465,-6.673],[53.314,-6.921],[60.831,-7.161],[68.432,-7.678]]){
      box(x,y-.256,z+.118,.119,.086,.109,'metal','#64696b');
    }
    const capL=36.967,capR=47.896;
    const canopy=[ [capL,-10.041],[capR,-10.456],[capR,-6.798],[capL,-6.618] ];
    slab(canopy,y+2.754,.127,'metal','#878f92','aluminium','#8f9694',[],false,'metal','#737b7c');
    for(let j=0;j<9;j++){
      const a=mix2(canopy[0],canopy[1],j/8),b=mix2(canopy[3],canopy[2],j/8);
      strip(a,b,y+2.746,y+2.789,.034,'metal','#a5acac');
    }
    for(const u of [.027,.373,.963]){
      const p=mix2(canopy[3],canopy[2],u);
      if(p[0]>spanX-1.646&&p[0]<spanX+1.646)continue;
      box(p[0],y+1.309,p[1]-.321,.069,2.612,.084,'metal','#71797a',0,true);
      box(p[0],y+2.567,p[1]-1.646,.063,.142,3.203,'metal','#778184');
    }
  }
  function bridgeWeather(a,b,lo,hi,w,roof){
    const n=left(unit(a,b)),d=2.474*.5,L=len(a,b),yaw=rot(a,b);
    const q=(s,v,y)=>to3(offset(mix2(a,b,s),n,v),lerp(lo,hi,s)+y);
    const east=-1;
    for(const side of [-1,1]){
      const u=(d+.027)*side;
      beam(q(0,u,roof+.021),q(1,u,roof+.021),.088,.104,'aluminium','#b9bdb8');
      beam(q(0,u+.046*side,roof+.067),q(1,u+.046*side,roof+.067),.046,.021,'metal','#a4aaa7');
      beam(q(0,u,roof+.067),q(1,u,roof+.067),.028,.061,'metal','#62696a');
      for(let j=0;j<6;j++)box(...q((j+.5)/6,u,roof-.071),.043,.031,.166,'metal','#5a676a',yaw);
      const p=offset(a,n,(w*.5-.087)*side),r=offset(b,n,(w*.5-.087)*side);
      hangingBorder(p,r,lo,hi,side,side===1?1.222:.753);
    }
    for(let j=0;j<21;j++){
      const s=(j+.5)/21;
      beam(q(s,-d,roof+.015),q(s,d,roof+.015),.012,.041,'aluminium','#9aa4a7');
    }
    // Rain chains stop just shy of the pavement beside the bridge piers.
    for(const [side,station]of [[1,2.288],[-1,12.845]]){
      const t=station/L,anchor=q(t,side*(d+.087),roof-.101),x=anchor[0],z=anchor[2];
      const Y=lerp(lo,hi,t);
      bar(anchor,[x,Y+.09,z],.029,'metal','#62696c',8);
      bar([x,Y+.092,z],[x+side*.699,Y-.134,z],.031,'metal','#62696c',8);
      const top=Y-.618,low=gradeAt(x+side*.784,z)+.065;
      const base=x+side*.847;
      bar([x+side*.691,Y-.127,z],[base,top,z],.032,'metal','#697277',8);
      bar([base,top,z],[base,low,z],.016,'metal','#606665',7);
      for(let y=low;y<top-.1;y+=.137){
        box(base,y,z,.029,.071,.027,'metal','#4a5053');
      }
      box(base,low-.052,z,.179,.089,.184,'stone','#8d8c87');
    }
  }

  // In the complete scene the northern deck and the dining hall at 9 are
  // supplied by the college district. Keep end rails in the standalone build.
  const precinctConnected=!!data?.['life-light.bin'];
  const deck7=F2,deck8=6.232,deck9=8.731;
  const spanX=39.117,gardenY=5.563,crossY=5.612;
  function skySpan(a,b,lo,hi,w,{rails=3,canopy=1,posts=3,step=4.069,piers=[],colors='#a5a49c'}={}){
    const dir=unit(a,b),n=left(dir),length=len(a,b),yaw=rot(a,b);
    const pos=(s,t)=>offset(mix2(a,b,s),n,t),alt=s=>lerp(lo,hi,s);
    walkBand(a,b,lo,hi,w,{rails:0,depth:.462,key:'floor',col:colors,edgeKey:'clad',edgeCol:MARBLE});
    for(const s of [-1,1]){
      const p=pos(0,s*(w*.5-.074)),q=pos(1,s*(w*.5-.074));
      beam(to3(p,lo-.284),to3(q,hi-.284),.782,.219,'clad',MARBLE);
      beam(to3(p,lo+.124),to3(q,hi+.124),.045,.245,'metal',STEEL);
      if((rails&(s<0?1:2))!==0)guard(p,q,lo,hi,1.176,'metal','#505954',{postSpacing:1.284});
    }
    const top=3.428;
    if(canopy){
      const bW=canopy===2?w+.123:Math.min(w-.743,2.474);
      const N=Math.max(2,Math.round(length/step));
      for(let i=0;i<=N;i++){
        const f=i/N,h=alt(f),over=Math.min(bW*.5-.184,w*.5-.17);
        for(const s of [-1,1]){
          if(!(posts&(s<0?1:2)))continue;
          const p=pos(f,s*over);
          box(p[0],h+top*.5,p[1],.088,top,.11,'metal','#70777a',yaw,true);
          box(p[0],h+.082,p[1],.194,.166,.172,'metal','#6f7470',yaw);
        }
        beam(to3(pos(f,-bW*.48),h+top-.129),to3(pos(f,bW*.48),h+top-.129),.164,.089,'metal','#626a69');
        if(i!==N){
          const mid=(i+.5)/N,c=pos(mid,0);
          box(c[0],alt(mid)+top-.157,c[1],.94,.047,.163,'light','#e8e8d5',yaw);
        }
      }
      if(canopy===2){
        walkBand(a,b,lo+top+.131,hi+top+.131,bW,{depth:.34,key:'clad',col:'#e4dfd2',edgeKey:'clad',edgeCol:MARBLE,rails:0,check:false});
      }else{
        for(let j=0;j<6;j++){
          const v=bW*(j/6-.5),d=bW/6;
          quad('aluminium',j%2?'#828d8c':'#8a918f',to3(pos(0,v),lo+top),to3(pos(1,v),hi+top),to3(pos(1,v+d),hi+top),to3(pos(0,v+d),lo+top));
          beam(to3(pos(0,v),lo+top),to3(pos(1,v),hi+top),.052,.038,'metal','#909a97');
        }
        for(const s of [-1,1])beam(to3(pos(0,bW*s*.5),lo+top),to3(pos(1,bW*s*.5),hi+top),.139,.064,'metal','#65716d');
      }
    }
    if(precinctConnected&&a[1]>20&&a[0]===spanX)bridgeWeather(a,b,lo,hi,w,top);
    for(const station of piers){
      const t=station/length,p=pos(t,0),y=alt(t);
      for(const s of [-1,1]){
        const q=pos(t,s*(w/2-.332)),low=gradeAt(...q)-.433;
        pier(q[0],q[1],low,y-.423,.472,.551);
      }
      beam(to3(pos(t,w*.5-.12),y-.434),to3(pos(t,-w*.5+.12),y-.434),.512,.489,'clad',MARBLE);
    }
  }
  function skyBridges(){
    const W=3.714,X=spanX,edge=1.857,Z0=18.522,Z1=2.608;
    const north=precinctConnected?-6.534:-8.267,south=35.483;
    const side=19.009;
    skySpan([side,Z0],[X-edge,Z0],F2,gardenY,W,{canopy:2,piers:[.86,6.774,12.663]});
    slab(rect(X-edge,Z0-edge,X+edge,Z0+edge),gardenY,.528,'floor','#a7a69e','stone',POST);
    guard([X+edge-.08,Z0-edge],[X+edge-.08,Z0+edge],gardenY,gardenY,1.18);
    slab(rect(X-edge-.136,Z0-edge-.144,X+edge+.148,Z0+edge+.146),gardenY+3.613,.302,'clad',MARBLE,'stone','#c6c6c2',[],false);
    skySpan([X,Z0+edge],[X,south],gardenY,deck8,W,{piers:[2.288,12.845]});
    skySpan([X,Z1+edge],[X,Z0-edge],crossY,gardenY,W,{piers:[1.149,10.859]});
    skySpan([X,north],[X,Z1-edge],deck7,crossY,W,{piers:[1.588,7.737]});
    slab(rect(X-edge,Z1-edge,X+edge,Z1+edge),crossY,.483,'floor','#a3a399','stone',POST);
    guard([X-edge+.081,Z1-edge],[X-edge+.081,Z1+edge],crossY,crossY,1.164);
    slab(rect(X-edge-.126,Z1-edge-.125,X+edge+.146,Z1+edge+.123),crossY+3.493,.158,'metal','#86908e','aluminium','#9b9d98',[],false);
    // The east branch rises gently to the higher terrace at Residence 9.
    skySpan([X+edge,Z1],[72.152,Z1],crossY,deck9,3.557,{piers:[2.73,9.061,15.197,21.754,28.22]});
    const turnEnd=precinctConnected?13.133:11.466;
    slab(rect(72.146,.839,74.579,turnEnd),deck9,.518,'floor','#a6a599','stone',POST);
    guard([72.264,4.389],[72.264,turnEnd-.093],deck9,deck9,1.211);
    guard([72.213,turnEnd-.087],[74.514,turnEnd-.087],deck9,deck9,1.197);
    if(!precinctConnected)guard([72.162,.934],[74.521,.934],deck9,deck9,1.189);
    if(!precinctConnected)guard([74.441,.918],[74.441,3.238],deck9,deck9,1.169);
    pier(72.565,10.947,gradeAt(72.565,10.947)-.209,deck9-.46,.461,.454);
    if(precinctConnected)seventhGallery();else{
    slab(rect(X-edge,-10.681,47.641,north),deck7,.512,'floor','#a6a59c','stone',POST);
    guard([X-edge+.065,-10.476],[X-edge+.065,north],deck7,deck7,1.212);
    guard([X+edge,north-.073],[47.583,north-.073],deck7,deck7,1.212);
    guard([47.584,north],[47.584,-10.428],deck7,deck7,1.212);
    pier(47.034,-8.834,-.18,deck7-.451,.448,.46);
    }
    slab(rect(28.308,south,X+edge,37.818),deck8,.51,'floor','#a8a59a','stone',POST);
    guard([28.446,south+.098],[X-edge,south+.098],deck8,deck8,1.176);
    guard([28.421,south+.047],[28.421,37.53],deck8,deck8,1.176);
    guard([X+edge-.079,south],[X+edge-.079,37.3],deck8,deck8,1.176);
    pier(29.782,35.951,.877,deck8-.426,.462,.463);
    // Low shadow line below transverse bands at the public junctions.
    for(const [x,z,y] of [[X,Z0,gardenY],[X,Z1,crossY]]){
      for(const s of [-1,1])box(x,y-.592,z+s*1.519,3.692,.276,.4,'clad',MARBLE);
      for(let k=0;k<4;k++){
        const a=.785+k*1.571;
        const q=[x+1.744*Math.cos(a),z+1.744*Math.sin(a)];
        box(q[0],y+1.64,q[1],.105,3.271,.105,'metal','#6f7474',0,true);
      }
    }
  }

  // Private rooms end at the glazing. Two independent curtain folds and the
  // sheen of a partly closed blind give continuity to both sides of the bay.
  // The amount of warm light is stable per pair, independent of camera pose.
  const shutterNight={value:0};
  function furnishedWindow(){
    const m=mat.dimity=new T.MeshStandardMaterial({
      name:'Hanyong · dimity',metalness:.226,roughness:.282,
      vertexColors:true,side:T.DoubleSide
    });
    materials.add(m);
    m.onBeforeCompile=s=>{
      s.uniforms.courtNight=shutterNight;
      s.vertexShader='varying vec4 vBays;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vBays=vec4(uv.x,uv.y,floor(uv.x)*.01,position.y);
      `);
      s.fragmentShader='uniform float courtNight; varying vec4 vBays;\n'+
        s.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          float ix=floor(vBays.x)*.01;
          vec2 pane=vec2(fract(vBays.x),vBays.y);
          vec2 edge=min(pane,1.-pane);
          float s0=fract(sin(ix*45.6)*2011.07);
          float s1=fract(sin(ix*29.4)*4743.01);
          float s2=fract(sin(ix*61.3)*1239.02);
          float s3=fract(sin(ix*73.53)*3765.18);
          float phase=((pane.x+.013*sin(4.81*pane.y+7.*s2))*(11.+s1*5.4)+s1)*6.283;
          float roll=smoothstep(s0*.447,s0*.447+.018,edge.x+.016*sin(phase*.14));
          float fold=(.62+.29*sin(phase)+.098*cos(phase*2.11+.74))*min(1.,.18/fwidth(phase));
          float valance=(1.-roll)*(.73+.26*fold);
          float haze=.487+.54*smoothstep(.036,.36,min(edge.x,edge.y));
          float drape=.69+.39*smoothstep(.02,.32,pane.y);
          vec3 tint=mix(vec3(.516,.59,.642),vec3(.86,.83,.697),s3);
          vec3 fabric=tint*(.19+.096*fold)*haze*drape;
          diffuseColor.rgb=mix(diffuseColor.rgb*haze,fabric,.59*valance);
          float warmth=step(.645,s2);
          float glow=haze*warmth*(.254+.445*s3)*courtNight;
          float shade=.356+.57*smoothstep(.03,.86,pane.y)-.382*valance;
          vec3 wash=mix(vec3(1.087,.723,.341),vec3(.821,.922,1.),smoothstep(.53,.89,s1));
          // A reading lamp near the desk lights a small part of the blind.
          vec2 foot=(pane-vec2(.22+s0*.5,.515)) * vec2(1.13,1.45);
          float localGlow=(1.-warmth)*step(.726,s3)*exp(-11.*dot(foot,foot));
          vec3 paneLight=wash*(max(.14,shade)*glow+.245*localGlow*courtNight);
        `).replace('#include <emissivemap_fragment>',`
          #include <emissivemap_fragment>
          totalEmissiveRadiance+=paneLight;
        `);
    };
    m.customProgramCacheKey=()=>'HanyongCurtain1';
  }
  furnishedWindow();
  nights.push(n=>{shutterNight.value=n*n;});
  // Drip rails and cloth are in local metres. The top edge is fixed to a
  // clamp or hanger. The rest trails the wind, with a damped response.
  const laundryGain={value:new T.Vector4()},drapeMotion=[0,0,0,0];
  function windLaundry(dt,t){
    const speed=Math.min(18,climate?.airSpeed??2.31);
    const a=(climate?.bearing??218)*PI/180;
    const amp=.073*(1.-Math.exp(-speed*.185));
    const u=-Math.sin(a)*amp,v=Math.cos(a)*amp;
    const target=[cc*u-ss*v,ss*u+cc*v];
    const time=Math.min(.111,Math.max(.001,dt||.016)),n=Math.ceil(time/.027),h=time/n;
    for(let j=0;j<n;j++)for(let i=0;i<2;i++){
      const velocity=drapeMotion[i+2],delta=target[i]-drapeMotion[i];
      drapeMotion[i+2]+=h*(34.61*delta-6.18*velocity);
      drapeMotion[i]+=drapeMotion[i+2]*h;
    }
    laundryGain.value.set(drapeMotion[0],drapeMotion[1],t%4320,speed);
  }
  function textileMaterial(){
    const m=mat.washing=new T.MeshStandardMaterial({
      name:'Hanyong · washing',roughness:.971,metalness:0,
      side:T.DoubleSide,vertexColors:true
    });
    materials.add(m);
    m.onBeforeCompile=s=>{
      s.uniforms.laundryBreeze=laundryGain;
      s.vertexShader='uniform vec4 laundryBreeze;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float gain=uv.y*uv.y;
        float phase=position.x*.839+position.z*.371+position.y*.849;
        float slow=sin(laundryBreeze.z*1.35+phase*.572);
        float fast=sin(laundryBreeze.z*4.774+phase*1.12+uv.x*1.462+slow);
        vec2 breeze=laundryBreeze.xy*(1.021+.461*slow+.136*fast);
        transformed.xz+=gain*breeze;
        transformed.y+=gain*dot(breeze,breeze)*1.372;
      `);
      s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        totalEmissiveRadiance+=diffuseColor.rgb*.048;
      `);
    };
    m.customProgramCacheKey=()=>'HanyongLaundry1';
  }
  textileMaterial();
  function drapeUV(id){
    const n=2+((id|0)%1237);
    return [[n+.001,0],[n+.999,0],[n+.999,1],[n+.001,1]];
  }
  function balcony(p,l,r,y,h,shallow,k,id,facade){
    // A recessed balcony is shared by a pair of rooms. Service rails stay
    // inside the two end piers. Their back panel is independent of the glass.
    const paint=['#e0d9d1','#8ca7c6','#23606c','#f0e0df','#627180','#354353','#f7f3e8','#67496a','#d8bf9f','#414549','#82aaac'];
    let rng=(id*193+190223)|0;
    const rand=()=>((rng=Math.imul(rng,1664525)+1013904223|0)>>>0)/4294967296;
    const P=(s,z,v)=>to3(p(s,v),z);
    const n=(r-l),w=n-.165;
    if(w<.584)return;
    const railY=h-.795;
    const left=l+.087,right=r-.087;
    const from=P(left,railY,-.296),to=P(right,railY,-.296);
    const key='linen'+facade;
    inZone(key,()=>{
      // Bright sash at the edges, concealed drain below the top return.
      quad('metal','#a9b4b9',P(l+.065,y+.424,-.376),P(r-.065,y+.424,-.376),P(r-.065,y+.424,-.721),P(l+.065,y+.424,-.721));
      quad('metal','#bbc3bf',P(l+.065,y+.439,-.376),P(r-.065,y+.439,-.376),P(r-.065,y+.424,-.376),P(l+.065,y+.424,-.376));
      {
        beam(from,to,.023,.022,'metal','#a8adae');
        if(k<8)for(const x of [left+.064,right-.064]){
          beam(P(x,railY+.139,-.363),P(x,railY,-.296),.021,.027,'metal','#a4a9a9');
        }
      }
      const q=rand();
      if(q>.347)return;
      const items=q>.203&&w>.804?2:1;
      for(let index=0;index<items;index++){
        const x=left+w*(index+.5)/items+(rand()-.5)*.082;
        const height=railY-.08-rand()*.052;
        const span=Math.min((w/items)*.85,.329+rand()*.179);
        const hem=height-.464-rand()*.347;
        const shape=rand(),tee=shape<.56,trouser=shape>.873;
        const col=paint[Math.floor(rand()*paint.length)];
        const a=rand()*6.283,slope=(rand()-.5)*(shallow?.026:.219);
        const clothes=(u,v)=>{
          const dx=(u-.5)*span;
          const dz=Math.sin(u*16.731+a+v*1.327)*.029+Math.cos(32.489*u+a)*.009;
          return P(x+dx,height+(hem-height)*v-.017*v*Math.cos(u*14.8+a),-.296+dx*slope+dz);
        };
        const strip=(u0,u1,v0,v1,g=1)=>{
          const lo=clothes(u0,v0),hi=clothes(u1,v0),b=clothes(u1,v1),a=clothes(u0,v1);
          quad('washing',col,lo,hi,b,a,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],[.84*g,.84*g,1.09*g,g]);
        };
        if(tee){
          const collar=P(x,height+.015,-.296);
          beam(P(x,railY,-.296),collar,.009,.009,'metal','#c8ccc2');
          for(let j of [0,1])beam(collar,clothes(j,.112),.009,.009,'metal','#c0c0bb');
          for(let j=0;j<6;j++){
            const u=j/6,v=(j+1)/6;strip(u,v,.09,j===0||j===5?.364:1,.91+.086*Math.cos(a+j*2.1));
          }
        }else{
          for(let j of [0,1])beam(P(x+(j-.5)*span,railY,-.296),clothes(j,0),.017,.021,'metal',j?'#d19b68':'#9cabb7');
          for(let j=0;j<5;j++){
            const u=j/5,v=(j+1)/5;strip(u,v,0,trouser&&j===2?.472:1,.935+.075*Math.cos(a+j*2.93));
          }
        }
      }
    });
  }

  // Residence 7, 8 and 9. The continuous perforated rails, narrow paired
  // balconies and white end piers repeat on all three blocks. Dorm rooms
  // terminate at the tinted inner facade, with open passages at ground level.
  const towers=[
    {number:7,base:.047,deck:deck7,roof:54.47,levels:17,bays:4,
      front:[[19.071,-10.133],[44.694,-10.495],[47.679,-10.612],[72.932,-12.057]],
      back:[[19.485,-23.941],[44.655,-23.956],[47.732,-24.16],[71.743,-27.126]]},
    {number:8,base:1.243,deck:deck8,roof:24.163,levels:6,bays:3,
      front:[[7.214,51.269],[28.291,51.102],[31.501,51.075],[52.447,50.905]],
      back:[[7.084,37.536],[28.257,37.372],[31.471,37.341],[52.307,37.194]]},
    {number:9,base:3.748,deck:deck9,roof:58.215,levels:17,bays:4,
      front:[[74.603,19.143],[96.938,18.19],[100.109,18.069],[121.842,17.143]],
      back:[[74.022,2.805],[96.526,1.667],[99.668,1.506],[121.619,.364]]},
  ];
  const LIMESTONE='#e7e4dc', BAND='#7f8284', SPANDREL='#8c9192', DARK='#424d53';
  function dormMap(close=false){
    const W=512,H=256,c=canvas(W,H);
    if(!c)return null;
    const save=seed;
    if(close){
      paintRect(c,'#646869',0,0,W,H);
      for(let i=0;i<W;i+=8)for(let j=0;j<H;j+=8){
        const x=i+4,y=j+4;
        c.beginPath();c.moveTo(x-3.8,y);c.lineTo(x,y-3.1);c.lineTo(x+3.8,y);c.lineTo(x,y+3.1);c.closePath();c.fillStyle='#323a3c';c.fill();
      }
      for(let i=0;i<=W;i+=128){paintRect(c,'#404646',i-2,0,5,H);paintRect(c,'#858989',i+1,0,1.32,H);}
      for(let y of [0,244])paintRect(c,'#45494b',0,y,W,12);
    }else{
      paintRect(c,'#999b9a',0,0,W,H);
      for(let j=0;j<2;j++){
        const x=j*365+4;
        const gd=c.createLinearGradient(x,18,x+127,186);gd.addColorStop(0,'#29353d');gd.addColorStop(.61,'#526473');gd.addColorStop(1,'#42515a');
        paintRect(c,gd,x,19,138,169);
        for(const dx of [0,72,138])paintRect(c,'#35434e',x+dx,19,4,169);
        for(const y of [12,127,186])paintRect(c,'#343d44',x,y,139,5);
        const xx=144+j*114;
        paintRect(c,'#424346',xx,15,113,186);
        paintRect(c,'#b6b4ac',xx,15,12,179);
        paintRect(c,'#e2e0d9',xx+2,15,5,179);
        paintRect(c,'#676a6d',xx,151,113,43);
        for(let k=0;k<11;k++)paintRect(c,'#919594',xx+6+k*10,149,2,47);
      }
      const gd=c.createLinearGradient(0,0,0,156);gd.addColorStop(0,'rgba(18,24,27,.84)');gd.addColorStop(.78,'rgba(45,47,47,0)');
      paintRect(c,gd,0,0,512,156);
      paintRect(c,'#494f51',0,191,W,65);paintRect(c,'#8c908f',0,193,W,5);
      for(let y=204;y<254;y+=6)line(c,'#616968',0,y,W,y,1.4);
      for(let x=0;x<=512;x+=128)paintRect(c,'#3d4242',x,197,5,58);
    }
    noise(c,close?12:9);
    seed=save;return map(c,1,1);
  }
  standard('dormpanel',{map:dormMap(false),metalness:.136,roughness:.53},.068,.132);
  standard('dormmesh',{map:dormMap(true),metalness:.263,roughness:.442},.031,.08);
  const dormantPalette=['#405766','#475d6b','#546573','#48555f','#4c616e','#5f7380','#546874','#425665'];
  function stripe(a,b,y0,y1,offset0,w,key,col,solid=false){
    const v=left(unit(a,b));
    strip(offset(a,v,offset0),offset(b,v,offset0),y0,y1,w,key,col,solid);
  }
  function bayFace(a,b,deck,levelHeight,levels,count,opt={}){
    const {cut=false,side=0,block=0}=opt,u=unit(a,b),n=left(u),L=len(a,b),step=L/count,yaw=rot(a,b);
    const p=(d,v=0)=>offset(offset(a,u,d),n,opt.shallow&&v<0?v*.316:v);
    const pane=(x0,x1,v,y0,y1,key,col,uv=null,g=[.71,.71,1,1])=>sheet(p(x0,v),p(x1,v),y0,y1,key,col,uv,g);
    const rail=(x0,x1,v,w,y0,y1,key,col)=>strip(p(x0,v),p(x1,v),y0,y1,w,key,col);
    const vert=(x,v,z,w,d,h,key,col)=>{
      const pt=p(x,v);box(pt[0],z+h*.5,pt[1],w,h,opt.shallow?d*.36:d,key,col,yaw);
    };
    const anchor=block===0?count-1:0;
    const hole=k=>cut&&k>=cut&&k<cut+2;
    // Mid-distance shells preserve the large alternating openings.
    inZone('proxy',()=>{
      if(!cut)pane(0,L,.028,deck,deck+levelHeight*levels,'dormpanel','#efefea',[[0,0],[count,0],[count,levels],[0,levels]]);
      else {
        const lo=anchor===0?step:0,hi=anchor===0?L:L-step;
        pane(lo,hi,.028,deck,deck+levelHeight*levels,'dormpanel','#f0f0ef',[[0,0],[count-1,0],[count-1,levels],[0,levels]]);
        const x0=step*anchor,x1=x0+step;
        for(const [s,t] of [[0,cut],[cut+2,levels]]){
          pane(x0,x1,.025,deck+levelHeight*s,deck+levelHeight*t,'dormpanel','#e8ebec',[[0,0],[1,0],[1,t-s],[0,t-s]]);
        }
        pane(x0,x1,-2.5,deck+levelHeight*cut,deck+levelHeight*(cut+2),'stone','#806851');
      }
    });
    for(let k=0;k<levels;k++){
      const y=deck+k*levelHeight,h=y+levelHeight;
      const lo=hole(k)&&anchor===0?step:0,hi=hole(k)&&anchor!==0?L-step:L;
      // A continuous shadowed slot below the service grille.
      rail(lo,hi,-.409,.973,h-.12,h+.02,'stone','#7c8080');
      rail(lo,hi,-.099,.256,y-.011,y+.482,'stone',BAND);
      // Five shared reading floors face the valley and garden rather than
      // individual bedrooms. The inner glass is owned by the corridor model.
      const reading=opt.reading&&k<5;
      pane(reading?step:lo,hi,-.766,y+.136,h-.056,'stone','#42484a',null,[.79,.79,.42,.42]);
      if(reading){
        pane(0,step,-.098,y+.432,y+.683,'stone','#a8a8a4');
        for(const q of [.254,step-.264]){
          vert(q,-.183,y+.391,.409,.48,levelHeight-.58,'stone','#a8aaaa');
          vert(q,-.019,y+.397,.282,.224,levelHeight-.649,'stone','#d2d0ca');
        }
        for(let q=1;q<5;q++)vert(.456+(step-.906)*q/5,-.036,y+.661,.052,.122,1.589,'metal','#5b6c76');
        for(const v of [.665,1.704])rail(.414,step-.41,-.041,.124,y+v,y+v+.043,'metal','#57676f');
      }
      pane(lo,hi,.102,h-.727,h+.027,'dormmesh','#dadbd9',[[0,0],[(hi-lo)/3.741,0],[(hi-lo)/3.741,1],[0,1]]);
      rail(lo,hi,.084,.114,h-.764,h-.711,'metal','#414a4d');
      rail(lo,hi,.091,.139,h-.027,h+.026,'metal','#737875');
      if(hole(k)&&k===cut) {
        const i=anchor===0?0:L-step;
        pane(i,i+step,-3.83,y,y+2*levelHeight,'clad','#bd9562',null,[.51,.51,.24,.24]);
        for(const offset0 of [0,2*levelHeight])rail(i,i+step,-1.886,3.956,y+offset0-.133,y+offset0+.105,'stone','#bbb0a0');
        for(const q of [i+.058,i+step-.058])vert(q,-1.883,y,.118,3.958,levelHeight*2,'clad','#ac9172');
      }
      for(let j=0;j<count;j++){
        if(j===anchor&&hole(k)||j===0&&reading)continue;
        const x=j*step,W=step;
        const bay=(Math.round(a[0]*784)-Math.round(a[1]*253)+1223*k+237*j+1703196)%104729;
        for(const s of [-1,1]){
          const l=x+(s<0?.029:.737)*W,r=x+(s<0?.262:.971)*W,m=(l+r)/2;
          const blinds=random()<.231;
          const col=pick(dormantPalette);
          pane(l,r,-.078,y+.355,h-.582,'dimity',col,drapeUV(bay+s*74+200),blinds?[.72,.72,.668,.673]:[.81,.81,.651,.64]);
          rail(l,r,-.051,.034,y+1.295,y+1.349,'metal',DARK);
          for(const x of [l,m,r])vert(x,-.051,y+.37,.051,.082,levelHeight-.785,'metal',DARK);
          if(k<5&&random()<.318){
            const p0=to3(p(l,-.037),h-.764),p1=to3(p(r,-.037),h-.764),p2=to3(p(r,.234),h-1.464),p3=to3(p(l,.234),h-1.464);
            quad('vision',tint(col,1.028),p0,p1,p2,p3);
            beam(p2,p3,.036,.055,'metal',DARK);
          }
          const d=x+(s<0?.28:.72)*W;
          vert(d,-.337,y+.207,.138,.828,levelHeight-.211,'stone','#c9c8c2');
        }
        vert(x+W*.5,-.329,y+.195,.139,.834,levelHeight-.212,'stone','#cecec9');
        vert(x+W*.01,-.221,y+.288,.047*W,.51,levelHeight-.409,'stone','#9a9fa1');
        vert(x+W*.99,-.222,y+.288,.047*W,.51,levelHeight-.409,'stone','#9da0a2');
        const xi=x+W*.281,xj=x+W*.722;
        const panelCol=pick(dormantPalette);
        for(const s of [-1,1]){
          const lo=s<0?xi:x+W*.5,hi=s<0?x+W*.5:xj;
          pane(lo,hi,-.748,y+.276,h-.513,'dimity',panelCol,drapeUV(bay+s*74+200),[.507,.507,.229,.229]);
          if(opt.number)balcony(p,lo,hi,y,h,opt.shallow,k,bay+s*319+500,opt.number);
        }
        rail(xi,xj,-.046,.141,y+.928,y+.982,'metal','#b4b7b4');
        if(k<6){
          for(let q=1;q<15;q++){
            if(q===8)continue;
            const a=xi+(xj-xi)*q/15;
            pane(a-.016,a+.014,-.029,y+.294,y+.939,'metal','#a4aaa8');
          }
        } else pane(xi,xj,-.038,y+.282,y+.929,'dormmesh','#bebeba',[[0,0],[1,0],[1,.534],[0,.534]]);
      }
    }
  }
  function endCap(a,b,deck,top,levels,number,sign=false,entrance=false){
    const u=unit(a,b),n=left(u),L=len(a,b),yaw=rot(a,b),dy=(top-deck)/levels;
    const p=(x,v=0)=>offset(offset(a,u,x),n,v);
    const center=L*.5,y0=deck+(entrance?3.048:0);
    // The low part of Block 7 crosses into a perpendicular three-storey
    // bedroom wing. Leave the west end open only where those floors join.
    const link=precinctConnected&&number===7&&sign&&levels===17;
    const lower=deck+dy*2,upper=deck+dy*5;
    const closed=(l,r,y,h)=>wall(p(l),p(r),y,h,.221,'clad',LIMESTONE,false,{gain:[.983,.983,1,1]});
    if(link){
      closed(0,L,y0,lower);closed(0,L,upper,top);
      closed(0,L*.657,lower,upper);closed(L*.889,L,lower,upper);
    }else closed(0,L,y0,top);
    if(entrance){
      wall(a,p(center-1.45),deck,y0,.218,'clad',LIMESTONE);
      wall(p(center+1.45),b,deck,y0,.218,'clad',LIMESTONE);
      if(!precinctConnected)facade(p(center-1.41,.028),p(center+1.41,.028),deck,y0,{bays:2,bars:[1.202,2.566],pane:'vision'});
    }
    for(const s of [-1,1]){
      for(let j=0;j<5;j++){
        const d=clamp(.083+j*.035,.02,.449),v=s<0?d*L:L-d*L;
        const q=p(v,.114);
        const g=p(v,.227);
        for(const [lo,hi]of link&&v>L*.64&&v<L*.907?[[deck,lower],[upper,top]]:[[deck,top]]){
          box(q[0],(lo+hi)/2,q[1],.083,hi-lo,.242,'stone','#a8a8a2',yaw);
          box(g[0],(lo+hi)/2,g[1],.103,hi-lo,.052,'stone','#e9e6de',yaw);
        }
      }
      for(let i=0;i<levels;i++){
        if(i===0&&entrance||link&&s>0&&i>=2&&i<5)continue;
        const z=deck+i*dy,k=L*(s<0?.341:.659),w=.56;
        sheet(p(k-w*.5,.148),p(k+w*.5,.148),z+.476,z+dy-.388,'vision',pick(dormantPalette));
        strip(p(k-w*.51,.143),p(k+w*.51,.143),z+1.197,z+1.244,.037,'metal',DARK);
      }
    }
    for(let k=0;k<3;k++){
      const d=center-.637+.64*k;
      const q=p(d,.127);
      box(q[0],(y0+top)*.5,q[1],.182,top-y0,.084,'metal','#a1a4a2',yaw);
    }
    if(sign) {
      const q=p(center,.26),q1=p(center,.322);
      const h=deck+(number===7?10.682:4.604);
      box(q[0],h,q[1],1.971,2.614,.103,'inside','#df7837',yaw);
      textAt(String(number),q1[0],h+.258,q1[1],1.448,1.591,yaw,'#fff6e7',{px:116,weight:700});
      textAt('学生宿舍',q1[0],h-.836,q1[1],1.461,.348,yaw,'#fff7de',{px:42,weight:500});
    }
  }

  // Phase II residential hot water. The controls follow the facilities office
  // description and diagrams of 17 July 2023. The loads, collector area,
  // thermal capacities and operating conditions are estimates for a typical
  // occupied block. Temperatures are Celsius, water flow is litres / second.
  function residenceHeat(){
    const s={hot:53,branch:46,source:44,plate:60,reserve:1,draw:0,heat:false,circulate:false,fill:false,returning:false,cold:22,solar:0};
    let lastHour;
    function tick(dt,night){
      const hour=climate?.hour??15.4;
      const day=climate?.day??273;
      const rain=climate?.rain||0,cloud=climate?.cloud||0;
      const temp=22.64+6.1*Math.cos((day-211)*TAU/365)+2.7*Math.cos((hour-14)*TAU/24)-2.37*rain;
      const cold=s.cold=16.47+.246*temp;
      const sun=climate?.sun;
      const altitude=sun?clamp((sun.position.y-sun.target.position.y)/329):clamp(Math.sin((hour-6)*PI/12));
      s.solar=altitude*(1-clamp(cloud*.749+rain*.68))*(1-night);
      const delta=lastHour==null?10:(hour-lastHour+36)%24-12;
      lastHour=hour;
      if(Math.abs(delta)>.15){
        s.hot=53.33+1.34*Math.sin((hour-8)*TAU/24);
        s.source=36.1+13.93*s.solar;
        s.branch=45.63+1.85*s.solar;
        s.plate=temp+45.9*s.solar;
        s.reserve=.98;
        s.circulate=s.heat=s.fill=s.returning=false;
      }
      const seconds=Math.max(.000001,dt,delta>0&&delta<.15?delta*3600:0);
      const quantity=s.draw;
      s.draw=0;
      const peak=(center,w)=>Math.exp(-((hour-center)**2)/(w*w));
      const demand=.053+.259*peak(7.8,1.52)+.169*peak(13.1,1.79)+.739*peak(22.04,1.69)+quantity/seconds;
      const n=Math.max(1,Math.ceil(seconds/3)),step=seconds/n;
      for(let j=0;j<n;j++){
        if(s.circulate?s.plate-s.source<=2:s.plate-s.source>=7)s.circulate=!s.circulate;
        if(s.heat?s.hot>=55:s.hot<=52)s.heat=!s.heat;
        if(s.returning?s.branch>=48:s.branch<=45)s.returning=!s.returning;
        if(s.fill&&(s.reserve>.988||s.source<45))s.fill=false;
        if(!s.fill&&s.reserve<.94&&s.source>=45)s.fill=true;
        const sourceFlow=s.fill?1.122:0,inlet=sourceFlow+(s.reserve<.932&&!s.fill?demand:0);
        const collector=s.circulate?3.394*(s.plate-s.source):0;
        const returnLoop=s.returning?2.056*(s.hot-s.branch):0;
        const through=demand*(s.hot-s.branch);
        const available=Math.max(4500,s.reserve*7800);
        // Sensible heat balances use the specific heat of water, 4.186 kJ/kg K.
        s.plate+=step*((s.solar*134.7-.961*(s.plate-temp))/4.186-collector)/292;
        s.source+=step*(collector+sourceFlow*(cold-s.source)-.012*(s.source-temp))/5070;
        s.hot+=step*((s.heat?98.4/4.186:0)-returnLoop-.028*(s.hot-temp)+sourceFlow*(s.source-s.hot)+(inlet-sourceFlow)*(cold-s.hot))/available;
        s.branch+=step*(through+returnLoop-.221*(s.branch-temp))/131;
        s.reserve=clamp(s.reserve+step*(inlet-demand)/7800);
      }
    }
    return {tick,s};
  }
  const dormHeat=residenceHeat();
  const thermalPanelMap=(()=>{
    const c=canvas(384,512);if(!c)return null;
    const g=c.createLinearGradient(0,0,167,512);
    g.addColorStop(0,'#aebfc5');g.addColorStop(.14,'#d5dce7');g.addColorStop(.76,'#a9bbcc');g.addColorStop(1,'#93aab9');
    paintRect(c,g,0,0,384,512);
    for(let j=0;j<24;j++){
      paintRect(c,'#53687542',2+j*16,0,3,512);
      paintRect(c,'#eaf6fc3e',j*16+6,0,1.4,512);
    }
    for(const x of [0,380])paintRect(c,'#e9eced',x,0,4,512);
    for(const y of [0,506])paintRect(c,'#8a999e',0,y,384,5);
    for(const x of [8,376])for(const y of [11,496])dot(c,'#647985',x,y,1.166);
    noise(c,11,68183);
    return map(c);
  })();
  const thermalPanel=standard('collector',{map:thermalPanelMap,roughness:.212,metalness:.428},.047,.049);
  const rotorTexture=(()=>{
    const c=canvas(256,256);if(!c)return null;
    paintRect(c,'#20272a',0,0,256,256);
    c.save();c.translate(128,128);
    for(let j=0;j<6;j++){
      c.rotate(TAU/6);c.beginPath();c.moveTo(15,-5);
      c.bezierCurveTo(40,-15,67,-29,111,-33);
      c.bezierCurveTo(117,-27,122,0,107,21);
      c.bezierCurveTo(74,24,35,9,14,6);
      c.fillStyle=j%2?'#798383':'#697778';c.fill();
    }
    c.restore();dot(c,'#727d7d',128,128,26);dot(c,'#8a9798',128,128,16);
    for(let r=6;r<127;r+=7){c.beginPath();c.arc(128,128,r,0,TAU);c.strokeStyle='#adb6b6';c.lineWidth=1.4;c.stroke();}
    const tex=map(c);tex.center.set(.5,.5);return tex;
  })();
  standard('exhaustFan',{map:rotorTexture,roughness:.643,metalness:.264},.066,.101);
  const radiatorTexture=(()=>{
    const c=canvas(384,256);if(!c)return null;
    paintRect(c,'#4a5658',0,0,384,256);
    for(let i=0;i<95;i++)paintRect(c,'#7a8584',2+i*4,0,1.63,256);
    for(let i=0;i<12;i++)paintRect(c,'#b8bfbe',0,9+i*22,384,1.69);
    for(let i=0;i<=5;i++)paintRect(c,'#a9b7b7',i*76,0,2.93,256);
    return map(c);
  })();
  standard('coil',{map:radiatorTexture,roughness:.446,metalness:.276},.054,.086);
  let rotorSpeed=0;
  function updatePlant(dt,night){
    dormHeat.tick(dt,night);
    rotorSpeed=lerp(rotorSpeed,dormHeat.s.heat?19.7:0,1-Math.exp(-dt*2.437));
    if(rotorTexture)rotorTexture.rotation=(rotorTexture.rotation+dt*rotorSpeed)%TAU;
    thermalPanel.roughness=.213-(climate?.wet||0)*.108;
  }
  function collectorBank(q,x,z,y,w,d,tilt=.151){
    const {b,p,pt}=q;
    const count=Math.max(2,Math.round(w/1.148));
    const high=y+.682,step=w/count,a=x-w*.5,e=x+w*.5;
    const cs=Math.cos(tilt),sn=Math.sin(tilt);
    const cell=(u,v,h)=>pt(x+u,high-v*sn+h*cs,z+v*cs+h*sn);
    const frame='#b3bcbf',steel='#8c989a';
    b(x,high-.092,z-.011,w+.032,.104,d+.066,'metal',steel,false,0,tilt);
    for(let j=0;j<count;j++){
      const u=a+step*(j+.5);
      b(u,high,z,step-.032,.085,d,'collector',j%3===0?'#4c5f6e':'#516572',false,0,tilt);
    }
    for(const sign of [-1,1]){
      const e=d*.497*sign;
      beam(cell(-w*.503,e,.015),cell(w*.503,e,.015),.123,.053,'aluminium',frame);
      bar(cell(-w*.514,e,-.109),cell(w*.514,e,-.109),.047,'metal','#9ea9ab',8);
    }
    for(let j=0;j<=count;j++){
      const u=step*j-w*.5;
      beam(cell(u,-d*.504,.031),cell(u,d*.504,.031),.032,.036,'aluminium',frame);
      if(j!==0&&j!==count&&j%2)continue;
      for(const dir of [-1,1]){
        const root=cell(u,dir*d*.35,-.088);
        beam([root[0],y+.097,root[2]],root,.062,.042,'metal',steel);
        b(x+u,y+.064,z+dir*d*.345,.269,.131,.232,'stone','#a0a198');
      }
    }
    const A=cell(w*.5+.035,d*.497,-.099),B=cell(w*.5+.035,-d*.497,-.099);
    bar(A,B,.031,'metal','#8899a1',7);
    const v=p(x,z);
    shadow(v[0],y+.008,v[1],w*1.213,d*1.353,q.yaw,.845);
  }
  function airUnit(q,x,y,z,scale=1){
    const {b,s,pt}=q;
    const w=1.524*scale,d=2.229*scale;
    b(x,y+.108,z,w+.134,.217,d+.141,'stone','#979b99');
    for(let a of [-1,1]){
      b(x+a*w*.343,y+.238,z,.097,.086,d+.014,'metal','#606f71');
    }
    b(x,y+.819,z,w,1.124,d,'aluminium','#acb8b5');
    b(x,y+1.397,z,w+.055,.068,d+.043,'metal','#c3c7c2');
    for(const dir of [-1,1]){
      b(x,y+.859,z+dir*d*.501,w*.869,.869,.031,'coil','#d9e2df');
      b(x+dir*w*.5,y+.858,z,.029,.86,d*.905,'coil','#cdd5d6');
      const v=z+dir*d*.247;
      s('cyl16',x,y+1.464,v,.484*scale,.091,.484*scale,'metal','#667477');
      s('cyl16',x,y+1.517,v,.429*scale,.027,.429*scale,'exhaustFan','#d2d6d4');
      for(let j=0;j<3;j++)b(x,y+1.536,v,.033,.027,.887*scale,'metal','#95a3a0',false,j*PI/3);
      bar(pt(x+dir*w*.308,y+.429,z-d*.517),pt(x+dir*w*.308,y+.429,z-d*.715),.036,'metal','#99a4a4',7);
    }
    b(x+w*.287,y+.806,z+d*.523,.214,.299,.067,'metal','#ced5d4');
    b(x+w*.287,y+.819,z+d*.541,.106,.125,.043,'metal','#435054');
  }
  function hotTank(q,x,y,z,w,rowCount=3){
    const {b,s,p,pt}=q;
    const W=.697*w,D=.697*rowCount,H=1.826;
    const shell='#b5bfc1',steel='#909b9d',trim='#cfceca';
    b(x,y+.138,z,W+.123,.267,D+.112,'stone','#989792');
    b(x,y+H*.5+.265,z,W,H,D,'aluminium',steel);
    for(let j=0;j<w;j++){
      const u=x-W*.5+(j+.5)*.697;
      for(let k=0;k<rowCount;k++){
        const v=z-D*.5+(k+.5)*.697;
        b(u,y+H+.282,v,.683,.057,.683,'aluminium',trim);
        s('cyl12',u,y+H+.323,v,.252,.053,.252,'aluminium',shell);
      }
      for(let k=0;k<3;k++){
        const h=y+H*(k+.5)/3+.265;
        b(u,h,z+D*.5,.684,H/3-.014,.038,'aluminium',shell);
        s('cyl10',u,h,z+D*.5+.038,.243,.049,.243,'aluminium',trim,0,PI*.5);
      }
    }
    for(const dir of [-1,1]){
      for(let k=0;k<=rowCount;k++){
        b(x+dir*(W*.5+.016),y+H*.5+.266,z-D*.5+.697*k,.056,H,.036,'metal',trim);
      }
      for(let j=0;j<3;j++)b(x+dir*(W*.5+.008),y+H*j/3+.268,z,.039,.037,D+.061,'metal','#bbc2bf');
      const u=x+dir*(W*.5-.343);
      bar(pt(u,y+.381,z-D*.5),pt(u,y+.381,z-D*.5-.252),.072,'metal',steel,10);
      bar(pt(u,y+.381,z-D*.5-.252),pt(u,y+.238,z-D*.5-.252),.071,'metal',steel,9);
    }
    s('cyl14',x-W*.5+.328,y+2.192,z-D*.5+.328,.292,.107,.292,'metal','#828f8f');
    s('cyl14',x-W*.5+.328,y+2.256,z-D*.5+.328,.302,.043,.302,'aluminium',trim);
    const P=p(x,z);shadow(P[0],y,P[1],W*1.589,D*1.486,q.yaw,.731);
  }
  function heatPlant(q,x,y,z){
    const {b,pt,s}=q;
    hotTank(q,x-4.493,y,z,3);
    hotTank(q,x-1.375,y,z,5);
    for(let k=0;k<3;k++)airUnit(q,x+1.581+k*1.702,y,z);
    for(let sign of [-1,1]){
      const u=x+.593,v=z+sign*1.467;
      bar(pt(x-5.29,y+.25,v),pt(x+5.518,y+.25,v),.062,'metal','#a8b5b6',9);
      for(let k=0;k<8;k++){
        const a=x-5.012+1.392*k;
        b(a,y+.106,v,.102,.215,.239,'metal','#626c69');
        s('cyl8',a,y+.252,v,.079,.075,.079,'aluminium','#bfc5c3',0,0,PI/2);
      }
      b(u,y+.393,z+sign*.799,.321,.412,.522,'metal','#338989');
      s('cyl10',u,y+.551,z+sign*.722,.165,.277,.165,'metal','#327776');
      s('cyl12',u,y+.717,z+sign*.722,.183,.039,.183,'aluminium','#a4a69d');
      for(let k=0;k<3;k++)s('cyl8',u,y+.771+.038*k,z+sign*.722,.121,.019,.121,'metal','#8b989a');
      bar(pt(u,y+.727,z+sign*.722),pt(u,y+.951,z+sign*.722),.074,'aluminium','#a7b1b4');
      bar(pt(u,y+.951,z+sign*.722),pt(u,y+.951,v),.066,'metal','#96a3a8');
      bar(pt(u,y+.951,v),pt(u,y+.245,v),.059,'metal','#98a4a8');
    }
  }

  function elevatedCollectors(poly,y,tower){
    const [a,b,c,d]=poly,mid=mix2(mix2(a,b,.5),mix2(d,c,.5),.5);
    const yaw=rot(a,b),p=(x,z)=>local(mid[0],mid[1],yaw,x,z);
    const pt=(x,y,z)=>to3(p(x,z),y);
    const q={p,pt,yaw,
      b:(x,y,z,w,h,d,key,col,solid=false,turn=0,pitch=0,roll=0)=>box(...pt(x,y,z),w,h,d,key,col,yaw+turn,solid,pitch,roll),
      s:(proto,x,y,z,w,h,d,key,col,turn=0,pitch=0,roll=0)=>stamp(proto,key,col,...pt(x,y,z),w,h,d,yaw+turn,pitch,roll)};
    const W=Math.min(len(a,b),len(c,d)),D=Math.min(len(a,d),len(b,c));
    const width=(W-2.006)/4,depth=(D-2.24)/3;
    const signed=direction=>direction*(depth+.431);
    const count=4;
    // Each bank has its own legs, flashed edges, riser and solar glass.
    for(let row of [-1,1]){
      const z=signed(row);
      for(let j=0;j<count;j++){
        const x=(j-1.5)*(width+.223);
        collectorBank(q,x,z,y,width,depth,tower===8?.109:.152);
      }
    }
    for(const side of [-1,1]){
      const x=(W*.5-.661)*side,z0=-D*.5+.49,z1=D*.5-.49;
      for(const dz of [-.071,.073]){
        bar(pt(x+dz,y+.189,z0),pt(x+dz,y+.189,z1),.036,'aluminium','#a9b5b8',7);
      }
      for(let j=0;j<8;j++)q.b(x,y+.097,lerp(z0,z1,j/7),.344,.166,.146,'metal','#909a9c');
      const u=(W*.5-2.525)*side;
      const top=y+(tower===8?1.905:2.228),w=Math.min(3.382,W-17.497),d=Math.min(depth-.146,3.358);
      q.b(u,(top+y)*.5,0,w,top-y,d,'clad','#bebbb0');
      q.b(u,top,0,w+.174,.128,d+.194,'metal','#a6acad');
      q.b(u,top+.059,0,w-.109,.037,d-.119,'stone','#aaa9a3');
      q.b(u,y+1.043,d*.5+.038,w*.731,.81,.096,'coil','#d9dbd6');
      for(const dir of [-1,1])q.b(u+dir*(w*.5-.158),top+.185,.062,.065,.291,d-.221,'metal','#b8bdbb');
      pillar(q,u,-.048,top);
      if(tower===8||side===1)collectorBank(q,u,.013,top+.112,w-.381,d-.461,.145);
      else{
        q.b(u,top+.15,0,w*.862,.23,d*.88,'metal','#92938e');
        for(let j=0;j<2;j++)q.s('cyl12',u+w*(j-.5)*.39,top+.298,.128,.487,.146,.487,'exhaustFan','#bfc2bd');
      }
      const dx=side*(W*.5-.681);
      bar(pt(dx,y+.193,-1.464),pt(side*5.311,y+.239,-1.465),.064,'aluminium','#bac1bf',8);
      bar(pt(dx,y+.193,1.464),pt(side*5.311,y+.239,1.465),.059,'metal','#859695',8);
      for(const v of [z0+.153,z1-.141]){
        q.b(dx,y+.992,v,.044,1.949,.043,'metal','#959f9d');
        q.b(dx,y+.286,v,.176,.549,.181,'metal','#b6bcba');
      }
    }
    heatPlant(q,0,y,0);
    function pillar(q,x,z,top){
      const {b,pt}=q;
      const u=x-Math.sign(x)*1.683;
      b(u,y+.865,z,.132,1.704,.429,'metal','#737c75');
      bar(pt(u,y+.419,z),pt(u,top+.263,z),.053,'metal','#939c9a',8);
      bar(pt(u,top+.263,z),pt(x,top+.263,z),.044,'metal','#8d9a9f',7);
    }
  }

  function podium(a,b,base,deck,type='stone',doorAt=null){
    const D=len(a,b),u=unit(a,b),n=left(u),yaw=rot(a,b),p=(x,v=0)=>offset(offset(a,u,x),n,v);
    if(D<.163)return;
    const slots=Math.round(D/1.565),bay=D/slots;
    const colour=type==='stone'?MARBLE:'#acafb0';
    wall(offset(a,n,-.21),offset(b,n,-.21),base-.672,deck,.168,'clad',colour,true,{gain:[.765,.765,1,1]});
    strip(a,b,base-.19,base+.176,.158,'stone','#8b8f8f');
    strip(a,b,deck-.701,deck+.034,.237,'clad',MARBLE);
    const gateway=doorAt!==null?Math.round(doorAt*slots): -1;
    for(let i=0;i<slots;i++){
      const t=i*bay,opening=i===gateway;
      if(!opening&&((i%8===0||i%8===1)&&type==='stone'||i%9===2&&type==='plinth')){
        wall(p(t),p(t+bay),base+.137,deck-.654,.133,'clad',colour,false);
        if(i%2===0) {
          sheet(p(t+.413,.074),p(t+bay-.114,.074),base+3.184,base+3.58,'vision',DARK);
        }
        continue;
      }
      const l=t+bay*.187,r=t+bay*.779;
      wall(p(t),p(l),base+.115,deck-.648,.163,'clad',colour,false);
      wall(p(r),p(t+bay),base+.115,deck-.648,.163,'clad',colour,false);
      const y0=base+(opening?.027:.121),top=opening?base+2.521:deck-.741;
      sheet(p(l,-.029),p(r,-.029),y0,top,'vision',opening?'#39474b':pick(['#45585e','#557074','#577176','#344850']),null,[.764,.764,1,1]);
      for(const x of [l,r]){
        const q=p(x,-.016);
        box(q[0],(y0+top)/2,q[1],.056,top-y0,.192,'metal',DARK,yaw);
      }
      if(opening){
        wall(p(l),p(r),top,deck-.617,.163,'clad',colour,false);
        const handle=p(r-.107,.015);
        box(handle[0],y0+1.118,handle[1],.027,.827,.042,'metal',STEEL,yaw);
        const v=p((l+r)/2,.571);
        box(v[0],top+.184,v[1],bay*1.281,.108,1.27,'metal','#7e898a',yaw);
        for(const s of [l,r])bar(to3(p(s,.093),top+.872),to3(p(s,.94),top+.224),.014,'metal',STEEL,6);
      } else for(let k=0;k<4;k++) {
        const h=lerp(y0,top,(k+1)/4);
        strip(p(l),p(r),h-.021,h+.02,.112,'metal',DARK);
      }
    }
  }
  function roofBank(poly,y,number){
    const [a,b,c,d]=poly,mid=mix2(a,b,.5),back=mix2(d,c,.5),yaw=rot(a,b);
    const p=(s,t)=>mix2(mix2(a,b,s),mix2(d,c,s),t);
    slab(poly,y,.221,'floor','#9f9d95','stone','#6c6b68',[],false);
    for(let i=0;i<4;i++){
      const m=poly[i],n=poly[(i+1)%4];
      wall(m,n,y-.24,y+.711,.211,'clad',LIMESTONE,false,{gain:[.92,.92,1,1]});
      strip(m,n,y+.706,y+.777,.254,'metal',STEEL);
    }
    inZone('roof'+number,()=>elevatedCollectors(poly,y,number));
  }
  function centralSlot(t){
    const {front:f,back:b,base:g,deck:y,levels,roof:h}=t;
    const poly=[f[1],f[2],b[2],b[1]],dy=(h-y)/levels;
    const p=(s,v)=>mix2(mix2(f[1],f[2],s),mix2(b[1],b[2],s),v);
    slab(poly,y,y-g-4.373,'floor','#a69e90','stone','#dfdbcf');
    const lo=ground+g,hi=ground+y;
    groundMat(poly,g,'#9e9e97');
    for(const i of [0,1]){
      const m=p(i,.015),n=p(i,.987),x=p(i,.5);
      wall(m,n,y-.087,h,.155,'clad','#bc8753');
      strip(m,n,y-1.066,y,.204,'clad',MARBLE);
      if(t.number===7||t.number===8)wall(p(i,.026),p(i,.968),g-.26,y-.586,.17,'clad','#b4ada3');
      for(const v of [.23,.41,.582,.77]){
        const q=p(i===0?.061:.939,v);
        box(q[0],g+2.028,q[1],.142,2.837,.77,'inside','#4d5758');
      }
    }
    for(const j of [.175,.501,.825]){
      const q=p(.5,j);
      box(q[0],y-.702,q[1],.331,.052,.731,'light','#fff3d9');
      box(q[0],y+dy-.156,q[1],.347,.045,.656,'light','#fff3e0');
    }
    for(let k=1;k<=levels;k++){
      const z=y+k*dy;
      const A=p(0,.164),B=p(1,.164),C=p(1,.832),D=p(0,.832);
      inZone('residences',()=>{
        slab([A,B,C,D],z,.189,'stone','#a18b75','stone','#806951',[],false);
        for(const [a,b] of [[A,B],[C,D]]){
          strip(a,b,z+.067,z+.948,.037,'dormmesh','#888887');
          strip(a,b,z+.923,z+.976,.049,'metal',STEEL);
        }
      });
    }
    // An open lobby separates the two stair cores. Closed service doors at
    // each end preserve the silhouettes seen behind the paired towers.
    const entrance=t.number===8?.174:.727;
    facade(p(0,entrance),p(1,entrance),y,y+dy-.181,{bays:2,pane:'vision',bars:[1.148,2.23]});
    if(t.number===8){
      cwall(p(0,.002),p(1,.002),y,y+1.152,.12);
      guard(p(.06,.057),p(.95,.057),y,y,1.165);
    }else{
      cwall(p(0,.999),p(1,.999),y,y+1.166,.12);
      guard(p(.06,.948),p(.95,.948),y,y,1.163);
    }
  }
  function residence(t){
    const {number,front,back,base,deck,roof,levels,bays}=t;
    const dy=(roof-deck)/levels;
    for(let k=0;k<2;k++){
      const FL=front[k*2],FR=front[k*2+1],BL=back[k*2],BR=back[k*2+1],poly=[FL,FR,BR,BL];
      const hiCut=(number===7&&k===0)||(number===9&&k===1);
      const cut=number===8?0:(hiCut?12:6);
      inZone('residences',()=>{
        bayFace(FL,FR,deck,dy,levels,bays,{cut,block:k,number,reading:precinctConnected&&number===7&&k===0});
        bayFace(BR,BL,deck,dy,levels,bays,{cut:0,block:1-k,number,reading:precinctConnected&&number===7&&k===0,shallow:number===7&&precinctConnected});
      });
      inZone('skeleton',()=>{
        if(!precinctConnected){
          physicsBlock(poly,deck,roof);
          flat(poly,deck,'stone','#c4bdb3',[],false,true);
        }
        const at=k===0?BL:FR,bt=k===0?FL:BR;
        endCap(at,bt,deck,roof,levels,number,k===0,number===9&&k===0);
        roofBank(poly,roof,number);
        const podiumL=number===7&&k===0?mix2(FL,FR,.307):FL;
        const podiumB=number===7&&k===0?mix2(BL,BR,.294):BL;
        const key=number===8?'plinth':'stone';
        if(precinctConnected)return;
        podium(podiumL,FR,base,deck,key,.184);
        podium(BR,podiumB,base,deck,key,.637);
        if(!(number===7&&k===0))podium(at,bt,base,deck,key,.486);
        for(const [a,b] of [[podiumL,FR],[BR,podiumB]]) {
          const n=left(unit(a,b));
          wall(offset(a,n,.026),offset(b,n,.026),deck-.537,deck+.123,.236,'clad',MARBLE,false);
        }
      });
    }
    if(!precinctConnected)inZone('skeleton',()=>centralSlot(t));
  }
  function shortWing(){
    const y=precinctConnected?F2+2*(54.47-F2)/17:ROOF;
    const top=precinctConnected?F2+5*(54.47-F2)/17:20.241;
    const poly=rect(7.521,-11.728,18.984,7.239);
    if(!precinctConnected)physicsBlock(poly,y,top);
    for(const [a,b] of [[[7.54,-11.68],[7.54,7.183]],[[18.931,7.206],[18.931,-11.616]]]){
      wall(offset(a,left(unit(a,b)),-.61),offset(b,left(unit(a,b)),-.61),y,top,.136,'stone','#7a7062',false);
      inZone('residences',()=>bayFace(a,b,y,(top-y)/3,3,3,{}));
    }
    for(const [a,b] of [[[7.596,7.173],[18.876,7.173]],[[18.877,-11.674],[7.592,-11.674]]]){
      if(!precinctConnected||a[1]>0)endCap(a,b,y,top,3,7);
    }
    slab(poly,top,.145,'floor','#aca99f','stone',MARBLE,[],false);
    for(let i=0;i<4;i++)wall(poly[i],poly[(i+1)%4],top-.23,top+.749,.173,'clad',MARBLE,false);
    if(precinctConnected)flat(poly,top,'stone','#b0b5af',[],true,false);
    for(let j=0;j<4;j++){
      const z=-9.351+j*4.487;
      box(13.32,top+.063,z,11.347,.219,.185,'stone','#a5a498');
      box(13.39,top+.638,z+.784,1.416,1.216,.706,'metal','#babbb6');
      for(const x of [12.023,14.579]){
        box(x,top+.215,z,.604,.413,1.814,'stone','#8c908d');
        for(let k=0;k<6;k++)box(x,top+.456,z-.643+k*.274,.542,.069,.141,'metal','#535859');
      }
    }
    for(const x of [11.867,14.527])box(x,top+.159,-2.413,.196,.339,17.606,'metal','#8d948f');
  }
  function utilities(){
    const y=1.254;
    for(let k=0;k<4;k++){
      const x=24.904+k*.729,col=['#7a4940','#4a8577','#477493','#757973'][k];
      box(x,y+.529,36.498,.596,.947,.524,'inside',col,0,true);
      box(x,y+1.021,36.493,.627,.081,.579,'inside',tint(col,.803));
      box(x,y+.841,36.199,.411,.141,.031,'inside','#293d3d');
      textAt(['有害垃圾','厨余垃圾','可回收物','其他垃圾'][k],x,y+.621,36.226,.464,.126,PI,'#f6f4e8',{px:26});
      for(const s of [-1,1])stamp('ball','inside','#333732',x+s*.218,y+.088,36.694,.067,.088,.061,0);
    }
    for(const [x,y,z] of [[35.901,.089,-9.539],[37.148,.101,-9.558],[38.344,.103,-9.569],[66.904,.063,-11.032]]){
      cylinder(x,y+.492,z,.066,.975,'metal','#ad4128',true,10);
      for(const h of [.098,.688,.869])cylinder(x,y+h,z,.087,.068,'metal','#b9382b',false,11);
      bar([x,y+.782,z-.161],[x,y+.781,z+.194],.072,'metal','#b13e29',11);
      bar([x,y+.783,z+.194],[x,y+.783,z+.227],.086,'metal','#c1bdb5',11);
      cylinder(x,y+1.007,z,.094,.057,'metal','#ba4532',false,9);
    }
    const hl=gradeAt(15.673,36.293);
    hedge([8.124,36.533],[21.764,36.426],hl,.818,{height:.388});
  }

  function bicycle(x,y,z,yaw,col){
    const p=(d,h,w=0)=>to3(local(x,z,yaw,d,w),y+h);
    const tube=(a,b,r=.013,shade=col)=>bar(p(...a),p(...b),r,'metal',shade,7);
    const dark='#454a4d';
    for(const s of [-1,1]){
      const k=.514*s;
      const q=p(k,.325);
      stamp('rubber','inside','#323232',...q,.323,.323,.404,yaw);
      stamp('rim','metal','#a8a8a3',...q,.288,.288,.376,yaw);
      bar(p(k,.325,-.069),p(k,.325,.069),.034,'metal','#656b6d',9);
      for(let j=0;j<7;j++){
        const a=j*PI/7,t=.286*Math.cos(a),v=.286*Math.sin(a);
        tube([k-t,.325-v],[k+t,.325+v],.0017,'#929895');
      }
    }
    const saddle=[-.17,.833],front=[.412,.724],low=[.023,.279];
    tube([-.514,.325],saddle,.014);tube([-.514,.325],low,.014);
    tube(saddle,low,.023);tube(low,front,.024);tube([-.117,.641],front,.019);
    tube(front,[.514,.325],.018);tube(front,[.376,.999],.019,'#575e62');
    tube([.381,.983],[.348,.96,-.221],.013,dark);tube([.381,.983],[.348,.96,.221],.013,dark);
    tube([.348,.96,.219],[.271,.971,.269],.022,dark);tube([.348,.96,-.219],[.271,.971,-.269],.022,dark);
    for(const s of [-1,1]){
      tube([.023,.279],[.023+s*.121,.296+s*.07,s*.059],.014,dark);
      tube([.023+s*.121,.296+s*.07,s*.059],[.022+s*.121,.296+s*.069,s*.134],.019,dark);
    }
    stamp('seat','inside','#393c3d',...p(-.185,.853),.271,.075,.192,yaw);
    const basket=p(.545,.831);
    box(...basket,.233,.149,.281,'dormmesh','#dad5c6',yaw);
    box(...p(.545,.908),.229,.021,.279,'metal','#3c3e3e',yaw);
    shadow(x,y,z,1.981,.519,yaw,.83);
    collider(x,y+.497,z,1.571,.989,.477,yaw);
  }
  function cycleStands(){
    for(const [name,r] of [['rim',.023],['rubber',.068]]){
      const m=new T.TorusGeometry(1,r,5,19);
      m.setAttribute('color',new T.BufferAttribute(new Float32Array(m.attributes.position.count*3).fill(1),3));
      protos.set(name,m);
    }
    const shades=['#e0ac4c','#7fadb1','#414847','#e7b842','#9fa8b0','#63686c'];
    for(const [x,y,z] of [[45.19,.047,-12.767],[28.769,1.243,39.786],[97.131,3.748,4.371]]){
      if(precinctConnected&&x<70)continue;
      const dir=z<0?-1:1;
      for(let j=0;j<4;j++){
        bicycle(x+(dir>0?.059:-.016)*j,y,z+dir*2.021*j,PI/2+rand(-.091,.097),pick(shades));
      }
    }
  }
  function walkConnectors(){
    if(precinctConnected)return;
    // Field mark at the pedestrian overpass and the two paved aprons. The
    // longitudinal road underneath remains a single surface in the campus mesh.
    for(let i=0;i<6;i++){
      const z=26.326+i*.683;
      const x=39.147;
      for(let k=0;k<4;k++){
        const u=x-1.685+k*.839;
        const ps=rect(u,z-.178,u+.838,z+.178).map(([a,b])=>[a,gradeAt(a,b)+.031,b]);
        quad('stone','#e8e6d9',...ps);
      }
    }
    groundStrip([26.832,-8.788],[44.642,-8.667],3.461,.039);
    groundStrip([44.698,-8.697],[70.392,-10.116],3.399,.041);
    groundStrip([37.521,-7.403],[37.521,-.692],1.218,.029);
    groundStrip([75.116,20.27],[117.342,18.564],1.89,.048);
    groundStrip([34.152,24.883],[44.252,24.915],1.429,.043);
    groundStrip([32.102,32.28],[46.878,32.281],3.361,.041);
  }

  // N. edge of Hanyong, at the foot of block 7. Measurements from 737,
  // 738 and 739, 2022-04 campus imagery. The internal end of the driveway
  // is an estimate. Levels here match the terrain control lines in garage.py.
  const driveStations=[
    [-5.413,-36.183,39.872],[-4.573,-34.609,39.759],[-2.651,-31.215,39.123],
    [-.917,-28.151,38.553],[1.398,-24.069,37.803],[2.727,-21.527,37.326],
    [2.884,-19.728,37.005],[2.884,-17.049,36.554],[2.884,-15.376,36.46],
    [2.884,-13.864,36.46],
  ];
  function northDrive(){
    const lane=driveStations,R=2.472;
    const marble='#b8af9d',trim='#d5cdbf',asphalt='#777670';
    const height=(z,index=2)=>{
      let j=1;
      while(j<lane.length-1&&z>lane[j][1])j++;
      const a=lane[j-1],b=lane[j];
      return lerp(a[index],b[index],clamp((z-a[1])/(b[1]-a[1])))-(index===2?ground:0);
    };
    const X=z=>height(z,0);
    const inner=(z,r=0)=>[X(z)+r,z];
    const plane=(z,r,h=0)=>[X(z)+r,height(z)+h,z];
    const opening=(x,z,w,h,dir,side=0)=>{
      const uv=decal('northExit'+side,168,168,(g,W,H)=>{
        const a=Math.min(W,H)/2;
        g.fillStyle='#f4f3e8';g.beginPath();g.arc(W/2,H/2,a*.993,0,TAU);g.fill();
        g.fillStyle='#ad241e';g.beginPath();g.arc(W/2,H/2,a*.913,0,TAU);g.fill();
        g.fillStyle='#f9f8f1';g.fillRect(.178*W,.419*H,.644*W,.162*H)
      });
      const pt=(u,t)=>local(x,z,dir,u,t);
      const k=pt(0,-.019),q=pt(0,.019);
      bar(to3(k,h),to3(q,h),w*.498,'metal','#b5b0a8',28);
      const v=pt(0,.024);
      atlasPlane(v[0],h,v[1],w,w,dir,uv)
    };
    // The two western pillars and the crown are retained. A solid
    // north-facing wall is visible beneath the upper open grille.
    wall([-6.501,-21.062],[6.492,-21.062],.813,10.918,.275,'clad',marble,true);
    wall([-6.472,-21.086],[-.024,-21.086],-.349,.837,.282,'clad',marble,true);
    wall([-6.464,-21.034],[-6.464,-15.813],-.283,4.941,.284,'clad',marble,true);
    wall([-6.393,-21.18],[6.48,-21.18],10.786,10.91,.264,'clad',trim,false);
    for(let row=0;row<15;row++){
      const y=1.107+row*.656;
      strip([-6.57,-21.204],[6.458,-21.204],y,y+.008,.009,'stone','#89857b');
    }
    for(let j=0;j<=10;j++){
      const x=6.452-1.294*j;
      box(x,5.817,-21.203,.009,10.026,.012,'stone','#aaa193')
    }
    // Tall narrow lights at the western return, visible from the road.
    for(const z of [-17.812,-16.371]){
      box(-6.625,2.028,z,.036,3.967,.796,'metal','#5a5a56');
      for(let j=0;j<5;j++)box(-6.646,.466+j*.777,z,.013,.716,.722,'vision','#536a70');
      box(-6.72,4.116,z,.226,.163,.854,'clad',trim);
    }
    for(let j=0;j<16;j++)box(-6.53,7.84,-20.763+j*.184,.174,3.974,.044,'metal','#67625d');
    // Stone beneath the balustrade in front of the staff rooms. The
    // original table set is kept behind the full-height apertures.
    for(let j=0;j<8;j++){
      const x=6.021+j*1.86;
      box(x,2.378,-23.643,.907,4.777,.291,'clad',marble,0,true)
    }
    wall([5.656,-23.634],[19.271,-23.634],4.063,6.463,.349,'clad',marble,true);
    wall([5.946,-23.649],[19.326,-23.649],.011,.137,.334,'stone','#988f83',false);
    for(let i=0;i<7;i++){
      const x=6.951+1.86*i;
      for(const side of [-1,1])box(x+side*.443,2.144,-23.759,.058,3.954,.105,'metal','#504f4a');
      for(const y of [.138,1.731,3.097,3.992])box(x,y,-23.734,.877,.055,.081,'metal','#434443')
    }
    const serviceX=14.616;
    box(serviceX,1.323,-23.832,1.173,2.621,.174,'metal','#474740',0,true);
    for(const u of [-1,1]){
      box(serviceX+.272*u,1.307,-23.954,.509,2.361,.087,'vision','#314241');
      box(serviceX+.073*u,1.193,-24.034,.022,.654,.069,'metal','#b5ada2');
    }
    box(serviceX,2.794,-24.306,2.223,.119,1.362,'clad','#b5ae9f');
    for(const u of [-1,1])bar([serviceX+u*.897,3.423,-23.813],[serviceX+u*.897,2.821,-24.85],.019,'metal',STEEL,8);
    // Four tall narrow panes recessed behind the north stone fins.
    // Stair and service rooms behind them are not in the visitor route.
    for(let i=0;i<4;i++){
      const k=19.791+1.589*i;
      box(k,2.193,-23.799,.802,4.386,.514,'clad',marble,0,true);
      box(k+.793,2.176,-23.569,.911,4.139,.076,'metal','#524f47');
      for(let j=0;j<3;j++)box(k+.793,.791+j*1.342,-23.621,.711,1.269,.054,'vision',j===0?'#385251':'#455d61');
      box(k+.793,2.114,-23.671,.034,4.059,.044,'metal','#373c3a');
      box(k+.795,.103,-23.812,.825,.131,.421,'clad',trim);
    }
    box(26.014,2.193,-23.798,1.174,4.386,.514,'clad',marble,0,true);
    box(22.874,4.481,-23.773,7.894,.554,.629,'clad',marble,0,true);
    // A terrace safety rail wraps the top of the return.
    for(let i=0;i<79;i++)box(5.907+.174*i,7.048,-23.649,.028,1.213,.031,'metal','#4f5050');
    for(const y of [6.536,7.644])box(12.694,y,-23.649,13.67,.057,.047,'metal','#515252');
    if(gradeAt(1.6,-23.4)>-.95)return;
    // Driveway follows the actual triangle surface; only the asphalt
    // wearing course and drainage grooves are added above it.
    const roofZ=-21.201;
    const ring=[...lane.slice(0,7).map(p=>inner(p[1],-R)),...lane.slice(0,7).reverse().map(p=>inner(p[1],R))];
    const cuts=campusData.rainCuts??(campusData.rainCuts=[]);
    cuts.push({ring:ring.map(q=>{const p=world(to3(q,0));return [p[0],p[2]]}),height:(x,z)=>ground+height(worldCoord(x,z)[1])+.024});
    for(let i=1;i<lane.length;i++){
      const z0=lane[i-1][1],z1=lane[i][1];
      const stripRoad=(l,r,y,c,key='stone')=>{
        quad(key,c,plane(z0,l,y),plane(z1,l,y),plane(z1,r,y),plane(z0,r,y),[[0,z0],[0,z1],[r-l,z1],[r-l,z0]])
      };
      stripRoad(-R,R,.019,i<6?asphalt:'#585854','paving');
      for(const side of [-1,1]){
        const j=R*side,q0=inner(z0,(R+.141)*side),q1=inner(z1,(R+.141)*side);
        const top=z0<roofZ?.628:.202;
        wall(q0,q1,Math.min(height(z1),height(z0))-.08,top,.374,'clad',marble,true);
        wall(q0,q1,top-.03,top+.044,.412,'stone',trim,false);
        wall(q0,q1,top-.128,top-.113,.389,'stone','#aaa49b',false);
        const h=side>0?j-.217:j+.217;
        stripRoad(h-.046,h+.046,.022,'#e4c77f');
        stripRoad((side<0?-R:R-.131),(side<0?-R+.131:R),.031,'#918c82');
        const low=plane(z0,(R-.071)*side,.304),high=plane(z1,(R-.071)*side,.304);
        beam(low,high,.344,.028,'stone',i>4?'#625e54':'#989487')
      }
      const n=Math.ceil((z1-z0)/.182);
      for(let j=0;j<n;j++){
        const z=lerp(z0,z1,(j+.5)/n);
        const p=plane(z,0,.025);
        box(p[0],p[1],z,4.414,.004,.013,'stone','#555753');
        if(j%3===0)box(p[0],p[1]+.002,z+.013,4.414,.004,.012,'stone','#999993');
      }
    }
    slab(rect(-.312,-21.192,6.192,-15.83),.223,.229,'stone',marble,'ceiling','#999a91');
    wall([.024,-21.068],[5.914,-21.068],.112,1.111,.338,'clad','#c4beb3',false);
    strip([.021,-21.252],[5.94,-21.252],.149,.201,.051,'metal','#746e66');
    opening(2.969,-21.278,.518,.661,PI);
    textAt('出口',3.774,.718,-21.286,.691,.265,PI,'#4f4e44',{px:41});
    textAt('EXIT',3.774,.489,-21.286,.425,.131,PI,'#686456',{px:29});
    // Terminal bay behind a closed roller shutter. The car park beyond
    // the publicly visible ramp is not modelled.
    const gate=-15.379;
    box(2.884,-1.676,gate,5.282,3.444,.223,'metal','#595952',0,true);
    for(let j=0;j<34;j++)box(2.884,-3.281+j*.092,gate-.143,4.912,.079,.072,'metal',j%5===2?'#9c9b93':'#97968b');
    for(const x of [.486,5.28])box(x,-1.625,gate-.219,.146,3.437,.248,'metal','#716b63');
    for(const z of [-16.827,-19.361]){
      box(2.875,-.043,z,1.373,.079,.18,'metal','#888880');
      box(2.875,-.089,z,1.304,.019,.116,'light','#f5f1dc')
    }
    for(let k=0;k<2;k++){
      const z=k?-17.662:-35.933,p=plane(z,0,.028);
      box(p[0],p[1],z,4.712,.014,.301,'metal','#595856');
      for(let j=0;j<91;j++)box(p[0]-2.315+j*.0515,p[1]+.009,z,.026,.014,.276,'metal','#a3a099')
    }
    const corner=-27.562,centre=inner(corner,-R-.471);
    const facing=PI*1.5+.517;
    const arrows=decal('northChevron',432,96,(c,w,h)=>{
      c.fillStyle='#ebebe5';c.fillRect(0,0,w,h);
      c.fillStyle='#163358';
      for(let i=0;i<5;i++){
       c.beginPath();
       for(const [u,v]of [[1,7],[45,7],[84,48],[45,89],[1,89],[41,48]])c.lineTo(i*83+u+7,v);
       c.closePath();c.fill()
      }
    });
    atlasPlane(centre[0],.421,centre[1],1.886,.389,facing,arrows);
    const curb=inner(corner,-R+.129);
    atlasPlane(curb[0],.412,curb[1],1.786,.361,PI*.5+.517,arrows);
    const point=[-4.213,-27.226];
    const footY=gradeAt(...point)-.098;
    cylinder(point[0],(1.811+footY)*.5,point[1],.035,1.811-footY,'metal',STEEL,true);
    opening(point[0],point[1],.529,1.994,PI-.162,1);
    textAt('禁止驶入',point[0],1.487,point[1]-.089,.762,.267,PI-.162,'#2d3332',{bg:'#eeeade',px:39});
  }

  function northGrove(){
    if(!H||gradeAt(1.6,-23.4)>-.95)return;
    const rows=campusData.extraTrees??(campusData.extraTrees=[]);
    const planted=(x,z,type,h,w)=>{
     const y=gradeAt(x,z)-.033,P=world([x,y,z]);
     rows.push([P[0],P[2],type,h,w,P[1],false]);
     if(type!==5)collider(x,y+h*.215,z,.227,h*.432,.227);
    };
    // Two broadleaf crowns beside the drive and the strip of clipped
    // shrubs running down to the sloping cheek wall.
    planted(5.71,-29.651,0,7.628,1.158);
    planted(.863,-30.881,2,6.623,1.236);
    planted(-1.154,-33.826,10,2.692,.697);
    for(let j=0;j<12;j++){
      const t=j/11,x=8.226-7.081*t,z=-29.317-2.653*t;
      planted(x,z,5,.794+.188*Math.sin(j*.928),1.233);
      if(j<10)planted(x+.411,z-.57,5,.456+.152*Math.sin(7.11*j),1.184)
    }
    for(let k=0;k<3;k++){
     const angle=TAU*k/3-.402;
     bar([5.71+1.988*Math.cos(angle),.014,-29.651+1.988*Math.sin(angle)],[5.71+.123*Math.cos(angle),2.627,-29.651+.123*Math.sin(angle)],.034,'metal','#a6aaa3',7)
    }
    for(let i=0;i<8;i++)planted(1.031+i*.837,-32.035+i*.143,5,.578+.141*Math.sin(5.13*i),1.137);
    for(let i=0;i<6;i++)planted(5.572+i*.55,-30.918+.712*(i%2),5,.772+.193*Math.sin(3.56*i),1.235);
    for(let j=0;j<6;j++)planted(-5.817+.778*j,-21.927,5,.782+.081*Math.cos(2.2*j),1.162);
    // The low outer bed starts at the bend in the ramp and continues
    // to the survey mast; it does not extend into the vehicle clearance.
    const swale=[[-3.637,-29.985],[-3.366,-29.341],[-3.048,-28.592],[-2.723,-27.888]];
    for(const [x,z]of swale)planted(x-1.875,z,5,.861,1.184);
    for(let j=0;j<7;j++)planted(6.644-j*1.057,-32.447-.196*j,5,.428+.12*Math.sin(j*6.03),1.299);
    // White column and swan-neck fixture on the edge of the footpath.
    const x=1.383,z=-34.377,y=gradeAt(x,z),base='#e8eae4';
    cylinder(x,y+1.992,z,.078,4.012,'metal',base,true,16);
    cylinder(x,y+.433,z,.099,.814,'metal',base,false,16);
    cylinder(x,y+.084,z,.185,.168,'metal','#babcad');
    box(x-.051,y+2.662,z,.327,.602,.271,'metal',base);
    box(x+.02,y+2.658,z-.144,.242,.51,.027,'metal','#d7d6d1');
    cylinder(x,y+4.32,z,.019,.74,'metal',base,false,8);
    bar([x,y+3.865,z],[x+.376,y+4.146,z-.082],.044,'metal',base,12);
    bar([x+.376,y+4.146,z-.082],[x+.426,y+4.042,z-.098],.044,'metal',base,12);
    const a=x+.426,b=z-.098;
    cylinder(a,y+3.979,b,.024,.134,'metal',base,false,9);
    cylinder(a,y+3.858,b,.143,.178,'metal',base,false,16);
    cylinder(a,y+3.762,b,.17,.039,'metal','#c6c6c2',false,16);
    for(let j=0;j<5;j++)cylinder(a,y+3.715-.029*j,b,.131*Math.cos(j*.237),.037,'metal','#acadab',false,15);
    cylinder(a,y+3.578,b,.072,.033,'vision','#545858');
  }

  function distantShell(){
    const save=zone;zone='horizon';
    for(const t of towers){
      const {deck,roof,front:f,back:b}=t;
      for(let k=0;k<2;k++){
        const a=f[k*2],d=f[k*2+1],c=b[k*2+1],e=b[k*2];
        const poly=[a,d,c,e];
        flat(poly,roof,'stone','#b0b1ab');
        rim(poly,-1.48,deck,'stone','#b4b1a9');
        for(const [p,q] of [[d,c],[e,a]]){
          sheet(p,q,deck,roof,'stone',k===0&&p===d||k===1&&p===e?'#bc996f':'#e0dfd8');
          for(const z of [.38,.62]){
            const l=mix2(p,q,z-.026),r=mix2(p,q,z+.026);
            const v=left(unit(p,q));sheet(offset(l,v,.068),offset(r,v,.068),deck+.573,roof-.598,'stone','#7f8484');
          }
        }
        for(let n=0;n<4;n++){
          const A=poly[n],B=poly[(n+1)%4];
          strip(A,B,roof-.64,roof+.518,.201,'stone','#dad9d4');
        }
        for(let j=0;j<4;j++)for(let v of [.18,.801]){
          const A=mix2(a,e,v),B=mix2(d,c,v);
          const q=mix2(A,B,.141+.233*j);
          box(q[0],roof+.228,q[1],len(A,B)*.206,.377,3.658,'stone','#626c71',rot(a,d));
        }
      }
      for(let j=0;j<4;j++) {
        const v=.19*j+.14,A=mix2(f[1],b[1],v),B=mix2(f[2],b[2],v);
        strip(A,B,deck-.213,deck+.244,3.886,'stone','#96938d');
      }
      const l=mix2(f[1],b[1],.31),r=mix2(f[2],b[2],.31);
      sheet(l,r,deck,roof,'stone','#775e48');
    }
    // From hilltop views the narrow library wing reads as an interrupted
    // white canopy below the stair towers.
    box(8.291,2.238,-2.12,21.41,4.809,32.624,'stone','#8c9391');
    box(6.336,7.47,1.31,25.216,5.217,26.033,'stone','#737f82');
    for(const z of [-16.616,17.587])box(.282,7.626,z,12.989,4.753,6.739,'stone','#cfcac1');
    box(6.268,10.576,1.29,25.615,1.316,26.157,'stone','#d8d5cc');
    box(9.538,4.883,1.741,31.74,.817,43.067,'stone','#d4d1c9');
    box(-5.848,2.379,1.55,.388,4.734,.347,'stone','#dfdedb');
    for(let j=0;j<5;j++)box(-5.843,2.381,-11.667+6.501*j,.621,4.779,.618,'stone','#dedbd4');
    for(const z of [7.248,-11.737])box(13.238,15.494,z,11.19,9.514,.163,'stone','#d9d6d0');
    box(13.218,20.458,-2.156,11.536,.703,18.877,'stone','#c8c7be');
    for(const [a,b] of [[[-6.472,-21.172],[7.612,-21.172]],[[-6.472,20.892],[12.341,20.892]]]){
      strip(a,b,9.246,11.123,.264,'stone','#dedbd4');
    }
    for(const [a,b] of [[[7.37,5.082,18.534],[39.138,5.646,18.534]],[[39.138,5.058,-10.324],[39.138,6.231,37.566]],[[39.138,5.598,2.594],[74.277,8.794,2.594]]]){
      beam(a,b,.694,3.541,'stone','#bdbbb3');
      beam([a[0],a[1]+3.43,a[2]],[b[0],b[1]+3.43,b[2]],.242,2.611,'stone','#939895');
    }
    zone=save;
  }
  function farShell(){
    const g=new T.Group();g.name='涵泳图书馆及学生宿舍 7、8、9 栋远景';g.position.copy(group.position);g.quaternion.copy(group.quaternion);
    for(const obj of [zones.horizon,zones.proxy]){
      const m=obj.clone();m.visible=true;m.traverse(c=>{c.castShadow=false;c.receiveShadow=false;});g.add(m);
    }
    return g;
  }

  function update(dt,elapsed,camera,nightFraction=0){
    const t=clamp(nightFraction);
    updatePlant(dt,t);
    printGuide(dt);readingDesk.update(dt,camera);
    windLaundry(dt,elapsed??0);
    for(const m of screenMotors)m.move(dt);
    for(const f of nights)f(t);
    if(!camera?.position)return;
    const [x,z]=worldCoord(camera.position.x,camera.position.z),y=camera.position.y-ground;
    windowRain.update(dt,elapsed??0,camera,x,y,z);
    fabric.clear();bindery.update(dt,camera);
    for(const a of seminarRooms.values())a.move(dt,camera,campusData.player);
    stacks.update(x,y,z);
    const d=Math.hypot(Math.max(0,Math.abs(x-9)-19),Math.max(0,Math.abs(z+1)-22),Math.max(0,y-11));
    const towers=camera.userData?.residentialView?73:Math.hypot(Math.max(0,Math.abs(x-39)-35),Math.max(0,Math.abs(z-12)-42),Math.max(0,y-55));
    const inside=x> -2.799&&x<17.91&&z> -15.67&&z<11.04&&y>1.2&&y<9.877;
    const mid=towers>=116||inside;
    for(const p of doors)p.pivot.parent.visible=d<64;
    for(const [key,obj] of Object.entries(zones)){
      if(key.startsWith('linen')){
        const r=key==='linen7'?[46,-17]:key==='linen8'?[30,44]:[98,10];
        obj.visible=!mid&&Math.hypot(Math.max(0,Math.abs(x-r[0])-27),Math.max(0,Math.abs(z-r[1])-8))<64;
      }else if(key.startsWith('roof'))obj.visible=towers<196&&y>(key==='roof8'?12:38);
      else if(key==='skeleton')obj.visible=towers<196;
      else if(key==='reading'||key==='computers'||key==='seating')obj.visible=d<39;
      else if(key==='detail')obj.visible=d<27;
      else if(key==='foyer'||key==='stair')obj.visible=d<66;
      else if(key==='proxy')obj.visible=mid;
      else if(key==='residences')obj.visible=!mid;
      else if(key==='ornament')obj.visible=towers<43;
      else if(key==='parapets')obj.visible=towers<74;
      else if(key==='horizon')obj.visible=towers>=196;
      else obj.visible=towers<196;
    }
  }
  function dispose(){
    releaseGlass?.();releaseCourt?.();
    const items=new Set([...materials,...textures,...protos.values()]);
    for(const g of [group,far,loose,...colliders.map(o=>o.mesh)])g?.traverse?.(o=>{
      if(o.geometry)items.add(o.geometry);
      if(o.material)for(const m of [].concat(o.material))items.add(m);
      if(o.isInstancedMesh)items.add(o);
    });
    items.forEach(o=>o?.dispose?.());
  }
  inZone('exterior',()=>{streetFurniture();trellis();});
  inZone('stair',readingSteps);
  inZone('reading',()=>{frontWing();notices();gallery();roomPair();gardenReading();upstairs();terrace();});
  const printerParts={T,world,local,box,stamp,bar,shadow,collider,canvas,map,loose,toys,materials,textures,interact,lightMaterial,group:getZone('detail'),angle:yaw0};
  const readingDesk=inZone('detail',()=>addReadingDesk({...printerParts,bindery,colliders,seating},'涵泳',8.417,F1,-2.351,PI*.5));
  const printGuide=inZone('detail',()=>addPrinter(printerParts,'hanyong',1,14.970,F1,11.974,PI*.5));
  inZone('reading',rollerPair);
  inZone('detail',carryalls);
  spawn('涵泳图书馆 · 西门',[-7.134,1.696,-8.515],[-2.96,2.077,-8.156]);
  spawn('涵泳图书馆 · 阶梯阅览区',[4.074,1.708,-8.319],[4.108,3.147,1.607]);
  spawn('涵泳图书馆 · 二层安静学习区',[-1.062,F2+1.65,-4.751],[-3.142,F2+1.469,5.968]);
  inZone('bridges',skyBridges);
  for(const t of towers)residence(t);
  inZone('skeleton',shortWing);
  inZone('ornament',()=>{if(!precinctConnected)utilities();cycleStands();});
  inZone('exterior',walkConnectors);
  spawn('涵泳图书馆 · 协作学习区',[9.326,F1+1.65,-.598],[14.832,1.712,-2.463]);
  spawn('涵泳图书馆 · 101 报告厅',[6.784,F1+1.65,-10.811],[8.255,2.034,-15.996]);
  spawn('涵泳图书馆 · 露台步廊',[14.989,F2+1.65,18.447],[36.823,6.935,18.579]);
  spawn('学生宿舍 · 7 至 9 栋连桥',[39.181,7.262,2.61],[57.952,9.051,2.577]);
  connectBorrowingPads(toys);
  distantShell();
  postures.finish();
  inZone('exterior',()=>{northDrive();northGrove()});
  finishBatches();
  const lobbyPoint=t=>{const p=world([-2.94,0,t]);return [p[0],p[2]]};
  const releaseGlass=lightData?arcadeGlass([mat.courtGlass,doorMats.glass],lobbyPoint(-11.77),lobbyPoint(14.3),ground+F1,ground+LOW,{reach:16,day:.09,night:.619,power:.214}):null;
  const southPoint=t=>{const p=world([t,0,14.31]);return [p[0],p[2]]};
  const releaseCourt=lightData?arcadeGlass([mat.shadeGlass],southPoint(-6.28),southPoint(18.91),ground+F1,ground+HIGH,{reach:19,day:.062,night:.571,power:.142}):null;
  if(probeFields){
    const m=mat.courtGlass,old=m.onBeforeCompile,key=m.customProgramCacheKey();
    m.onBeforeCompile=function(s,r){
      old.call(this,s,r);
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        {
          vec3 p=vHanyongProbe+hyOrigin;
          vec3 eye=hanyongFrame*(cameraPosition-hanyongBase);
          // The entrance is optically clear. Only the adjoining fixed lights
          // carry the blue-green privacy film, behind the exposed handles.
          if(abs(p.x+2.94)<.047&&p.z> -11.72&&p.z<14.257&&
             (p.z< -9.524||p.z> -7.186)&&p.y<4.52&&eye.x< -2.953){
            float middle=smoothstep(.131,.922,p.y)*(1.-smoothstep(2.717,4.214,p.y));
            float vertical=abs(fract((p.z+7.135)/1.128)-.5);
            float seam=1.-smoothstep(.434,.502,vertical);
            float variation=.949+.066*sin(p.z*18.26+sin(p.y*16.252))+.061*sin(p.z*.876);
            float coat=.79*middle*variation*(.638+.362*seam);
            vec3 marineTint=vec3(.055,.131,.161)*(.749+.311*seam);
            outgoingLight=mix(outgoingLight,outgoingLight*.501+marineTint,coat*(1.-.689*hanyongNight));
            diffuseColor.a=mix(diffuseColor.a,max(diffuseColor.a,.968),middle);
          }
        }
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=>key+'-stipple1';
  }
  const far=farShell();
  zones.horizon.visible=zones.proxy.visible=false;
  return { group, far, windowRain, readingDesk, seminarRooms, conference101, kinematics:hylids, loose, toys, colliders, spawns, doors, lifts, update, dispose, seating, interact };
}
