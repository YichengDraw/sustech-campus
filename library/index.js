import {createPaneWater} from '../library/beads.js';
import {serialPlates} from '../library/journals.js';
import {D as lynnScene} from '../src/base.js';
import {paperSite as windowPaper} from '../src/writer.js';
import {signal as roomWeather,rng as windowRandom} from '../src/base.js';
import {addReadingDesk} from '../library/reading-desk.js';
import {readerAccount} from '../library/account.js';
import {seatGeometry} from '../library/posture.js';
import {tailor} from '../library/sleeve.js';
import {brushedMetal,glassPulls} from '../library/pull.js';
import {editions,jacket,bookbind,shelfWorkshop} from '../library/binding.js';
import {addPrinter} from '../library/printer.js';
import lynnLettering from '../src/letters.json';
import {fluxTexture,transportGLSL} from '../library/transport/runtime.js';
/**
 * 琳恩图书馆 | Lynn Library · SUSTech
 * Local metric reconstruction of the URBANUS campus library.
 * Drawings: URBANUS / ArchDaily 511087 (2014), latest public furniture layouts
 * and lobby reference: lib.sustech.edu.cn/978/list.htm and /gsfm/list.htm.
 * See SOURCES.md for provenance. All texture maps generated locally.
 * Y is up, X east, Z south. Elevations measure metres above the lobby floor.
 */
export function buildLibrary({ THREE: T, footprint, height, ground = 0, assets, lightData, data, H, climate, textures: campusTextures } = {}) {
  if (!T) throw new Error('buildLibrary requires THREE');
  const xs = footprint?.map(p => p[0]), zs = footprint?.map(p => p[1]);
  const baseX = xs?.length ? Math.min(...xs) + 44.40 : -166.70;
  const baseZ = zs?.length ? Math.max(...zs) - 28.60 : 228.30;
  const group = new T.Group();
  const postures=seatGeometry(ground);
  group.name = '琳恩图书馆 · Lynn Library';
  group.position.set(baseX, ground, baseZ);
  group.userData.kind = 'lynn-library';
  const PI = Math.PI, TAU = 2 * PI;
  const F2 = 4.50, F3 = 9.00, ROOF = 15.75, GRADE = -0.45, LOW = 3.85, MID = 8.35, HIGH = 14.40;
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
  const world = a => [baseX + a[0], ground + a[1], baseZ + a[2]];
  const rect = (x0, z0, x1, z1) => [[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const worldCoord = (x,z) => [x - baseX, z - baseZ];
  const colorCache = new Map();
  function color(c) {
    if (c?.isColor) return c;
    if (!colorCache.has(c)) colorCache.set(c, new T.Color(c));
    return colorCache.get(c);
  }
  function tint(c, k) { return color(c).clone().multiplyScalar(k); }
  const spawns = [], doors = [], colliders = [], refs = [], materials = new Set(), textures = new Set();
  const interact = [], seating = [], lights = [], lifts = [];
  const nights = [];
  const spawn = (name, pos, target) => spawns.push({name, pos:world(pos), target:world(target)});
  const zones = Object.create(null);
  let zone = 'shell';
  function getZone(key) {
    if (zones[key]) return zones[key];
    const node = new T.Group();
    node.name = 'Lynn ' + key;
    group.add(node);
    return zones[key] = node;
  }
  function inZone(key, fn) { const current=zone; zone=['circulation','envelope','structure','details'].includes(key)?'structure':key==='roof'?'shell':key; fn(); zone=current; }

  // Area probes are point samples of this exact model in its campus setting.
  // Projection re-intersects the camera's reflection with the appropriate
  // walls, ceiling and floor before sampling the day and evening panoramas.
  const probeRooms=[
    [[-14.49,2.21,-7.74],[-19.70,0,-26.83],[-8.91,8.34,17.43],"p.x< -8.90 && p.z< -8."],
    [[-14.84,2.11,8.42],[-19.70,0,-12.0],[-8.91,8.34,17.43],"p.x< -8.90"],
    [[-3.05,1.98,2.25],[-8.90,0,-10.05],[.55,3.891,12.97],"p.x<.55 && p.z> -10.04"],
    [[10.36,1.93,-15.06],[-8.90,0,-22.89],[34.88,3.93,-10.05],"p.z< -10.04"],
    [[15.44,1.72,-4.62],[.55,0,-10.05],[24.75,4.12,-.82],"p.z<-.82"],
    [[24.64,1.81,1.71],[.48,0,-.82],[34.88,3.915,13.15],"true"],
    [[-8.72,6.54,-12.54],[-19.70,4.50,-26.39],[.54,8.36,-.82],"p.x<.55 && p.z<-.82"],
    [[17.71,6.52,-4.46],[.55,4.50,-10.05],[24.75,13.21,-.82],"p.z<-.82"],
    [[13.44,6.48,12.04],[-8.90,4.50,11.05],[35.43,8.34,21.45],"p.z>11.03"],
    [[23.21,6.41,1.7],[-8.9,4.50,-.82],[35.43,8.34,11.25],"true"],
    [[-30.44,11.24,-.53],[-38.63,9,-16.15],[-19.70,12.88,12.79],"p.x< -19.7"],
    [[-6.22,10.92,-2.56],[-8.90,9,-10.10],[.55,12.88,-.82],"p.x<.55 && p.z<-.82 && p.z> -10.05"],
    [[3.79,11.14,-13.63],[-8.90,9,-23.86],[8.2,12.88,-10.05],"p.z< -10.05 && p.x<24.75"],
    [[28.36,10.98,-8.48],[24.75,9,-22.56],[42.35,12.88,-.82],"p.z<-.82"],
    [[-3.76,11.11,12.06],[-19.70,9,-.82],[6.30,12.88,18.04],"p.x<6.30"],
    [[17.81,11.26,11.92],[6.30,9,10.87],[35.04,12.88,23.18],"true"],
    [[-22.98,1.55,-25.81],[-28.6,0,-29.04],[-19.71,3.361,-21.81],"p.x> -27.91"],
    [[-30.11,1.59,-26.69],[-34.48,0,-32.08],[-26.81,3.361,-20.15],"true"],
    [[-15.61,1.856,-24.57],[-19.7,0,-29.18],[-8.89,8.36,-14.319],"true"],
    [[-24.622,2.387,3.45],[-34.6,.01,-1.84],[-19.74,6.39,12.51],"true"],
    [[-31.388,5.792,-6.582],[-34.61,3.012,-11.07],[-19.74,7.812,-1.84],"true"],
    [[-31.45,5.33,5.124],[-34.61,3.012,-1.84],[-20.18,7.81,12.57],"true"],
    [[-23.52,2.71,-5.891],[-34.6,.018,-11.07],[-19.74,6.389,-1.84],"true"],
    [[-31.351,10.774,-24.441],[-34.729,9.,-30.13],[-28.8,12.869,-20.145],"true"],
    [[-21.434,10.863,-23.567],[-28.78,9.,-26.719],[-20.341,12.869,-20.145],"true"],
    [[38.546,6.173,6.823],[35.44,4.51,4.544],[42.331,8.341,8.811],"p.z<8.811"],
    [[38.664,6.243,14.403],[35.44,4.51,11.408],[42.331,8.341,17.341],"p.z<17.34"],
    [[40.284,6.075,18.686],[38.612,4.52,17.341],[42.093,7.424,20.724],"p.z<20.724"],
    [[39.853,6.143,22.078],[38.612,4.52,20.724],[42.093,7.424,24.789],"true"],
  ];
  for(let j=0;j<5;j++){
    const east=j<3,z=east?-2.43-3.07*j:-8.48+3.08*(j-3);
    probeRooms.push([[east?31.41:27.137,1.51,z],[east?29.98:24.765,0.,z-1.52],[east?34.16:28.355,3.01,z+1.52],"true"]);
  }
  for(const [j,x]of [-41.232,-38.536,-35.84,-27.474,-24.684,-21.894].entries()){
    const left=j<3;
    probeRooms.push([[x,10.563,left?13.378:13.186],[x-(left?1.341:1.387),9,left?12.169:11.972],[x+(left?1.341:1.387),12.01,left?15.889:15.806],"true"]);
  }
  // Specular projections for the south offices and cataloguing workrooms.
  // The service bays, the office egress and the outdoor stair retain their
  // own circulation or outdoor projections.
  probeRooms.push(
    [[-5.484,1.542,15.137],[-8.738,.009,13.017],[-3.791,3.895,18.454],"p.x< -3.712"],
    [[6.298,1.592,17.38],[1.743,.009,13.017],[8.164,3.895,19.915],"p.x<8.24"],
    [[10.87,1.541,15.525],[8.315,.009,13.017],[12.261,3.895,20.802],"p.x<12.315"],
    [[14.391,1.577,18.047],[12.387,.009,13.017],[16.609,3.895,21.541],"p.x<16.676"],
    [[21.576,1.562,19.15],[16.758,.009,16.52],[25.126,3.895,22.663],"p.x<25.184"],
    [[27.515,1.536,18.942],[25.256,.009,16.491],[31.441,3.895,24.359],"true"],
    [[38.936,1.569,-12.514],[35.828,.002,-15.023],[42.084,3.897,-10.092],"p.z< -5."],
    [[38.778,1.624,3.634],[35.828,.002,-.781],[42.084,3.897,7.943],"true"]
  );
  probeRooms.push(
    [[-24.479,10.581,-28.372],[-28.708,9.01,-29.868],[-20.426,12.867,-26.799],"p.x< -20.32"],
    [[-14.315,10.678,-22.987],[-20.273,9.,-27.06],[-8.77,12.869,-16.694],"true"],
    [[-1.853,1.584,5.573],[-8.83,.015,-.773],[.095,3.835,10.947],"true"],
    [[32.597,1.651,18.14],[31.61,.019,14.27],[33.465,3.836,25.215],"true"]
  );
  // The long upper reading room turns around the second courtyard. Window
  // tables and shelving aisles need distinct parallax centres near the glass.
  probeRooms.push(
    [[32.688,10.24,20.39],[28.15,9.,18.16],[35.19,12.89,25.972],"p.x<35.19"],
    [[37.166,10.524,20.174],[35.19,9.,18.16],[42.161,12.89,27.434],"true"],
    [[32.618,10.367,16.39],[28.15,9.,12.807],[42.22,12.887,18.162],"true"],
    [[-5.551,10.441,6.169],[-8.367,9.,.182],[.029,12.887,12.667],"true"],
    [[36.197,10.347,6.531],[34.53,9.,.105],[42.165,12.88,12.794],"true"],
    [[19.761,5.948,7.716],[17.17,4.5,2.367],[29.812,8.34,11.376],"true"],
    [[9.636,6.053,17.578],[-.982,4.5,11.561],[18.083,8.34,21.29],"true"],
    [[8.332,10.588,16.843],[-1.488,9.,12.928],[23.211,12.888,21.161],"true"]
  );
  group.userData.probeRooms=probeRooms;
  function probeSelection(first,last){
    const vec=d=>'vec3('+d.map(s=>s.toFixed(3)).join(',')+')';
    return probeRooms.slice(first,last).map(([p,a,b,cond],i)=>
      (i>0?'else ':'')+(cond==='true'?'':'if ('+cond+')')+' { spot='+vec(p)+'; roomA='+vec(a)+'; roomB='+vec(b)+'; tile='+(first+i)+'.; }'
    ).join('\n');
  }
  let mirrorAtlas=null;
  const mirrorSource=assets?.['lynn-reflections.webp'];
  if (mirrorSource && typeof document!=='undefined') {
    mirrorAtlas=new T.TextureLoader().load(mirrorSource);
    mirrorAtlas.colorSpace=T.SRGBColorSpace;
    mirrorAtlas.minFilter=T.LinearMipmapLinearFilter;
    mirrorAtlas.magFilter=T.LinearFilter;
    textures.add(mirrorAtlas);
  }
  function reflectionCode(glass,lacquer=false,skin=false) {
    const viewCondition=skin?'gl_FrontFacing&&vLynnTint.w>.5':glass?'true':'lynnN.y>.78';
    const plane=glass?'p+=inverseTransformDirection(normalize(vViewPosition),viewMatrix)*.115;':'';
    const mip=lacquer?'2.081+.593*incidence':glass?'1.12':'1.80+.69*incidence';
    const strength=lacquer?'(.031+.151*fresnel)':skin?'(.31+.46*fresnel)':glass?'(.386+.50*fresnel)':'(.065+.264*fresnel)';
    return `
    if (${viewCondition}) {
      vec3 p=vLynnProbe+lynnLocalBound;
      ${plane}
      vec3 spot,roomA,roomB;
      float tile;
      bool expanded=textureSize(lynnMirror,0).y>textureSize(lynnMirror,0).x;
      float tileHeight=float(textureSize(lynnMirror,0).x)*.125/float(textureSize(lynnMirror,0).y);
      bool lectureTiles=tileHeight<.095;
      bool roomTiles=tileHeight<.059;
      bool officeTiles=tileHeight<.046;
      bool printTiles=tileHeight<.04;
      bool glazedTiles=tileHeight<.035;
      if(glazedTiles&&p.y>8.889&&p.x>28.149&&p.z>18.16){
        ${probeSelection(52,54)}
      }else if(glazedTiles&&p.y>8.889&&p.x>28.149&&p.z>12.807){
        ${probeSelection(54,55)}
      }else if(glazedTiles&&p.y>8.889&&p.x> -8.386&&p.x<.049&&p.z>.182&&p.z<12.691){
        ${probeSelection(55,56)}
      }else if(glazedTiles&&p.y>8.889&&p.x>34.52&&p.z>.1&&p.z<12.786){
        ${probeSelection(56,57)}
      }else if(glazedTiles&&p.y>4.389&&p.y<8.889&&p.x>17.126&&p.x<29.864&&p.z>2.285&&p.z<11.341){
        ${probeSelection(57,58)}
      }else if(glazedTiles&&p.y>4.389&&p.y<8.889&&p.x> -.987&&p.x<18.122&&p.z>11.533){
        ${probeSelection(58,59)}
      }else if(glazedTiles&&p.y>8.889&&p.x> -1.495&&p.x<23.216&&p.z>12.821){
        ${probeSelection(59,60)}
      }else if(printTiles&&p.y<4.26&&p.x>31.53&&p.x<33.55&&p.z>14.2){
        ${probeSelection(51,52)}
      }else if(printTiles&&p.y<4.26&&p.x<.11&&p.x> -8.86&&p.z> -.817&&p.z<11.165){
        ${probeSelection(50,51)}
      }else if(printTiles&&p.y>8.88&&p.x> -28.715&&p.x< -8.68&&p.z< -16.48&&(p.x> -20.32||p.z< -26.719)){
        ${probeSelection(48,50)}
      }else if(officeTiles&&p.y<4.24&&p.x> -8.87&&p.x<31.58&&p.z>12.915&&(p.x< -3.712||p.x>1.661)){
        ${probeSelection(40,46)}
      }else if(officeTiles&&p.y<4.24&&p.x>35.692&&p.z> -15.13&&p.z<8.07&&(p.z< -10.02||p.z> -.85)){
        ${probeSelection(46,48)}
      }else if(roomTiles&&p.y<3.13&&p.z<-.88&&p.z> -10.117&&((p.x>29.919&&p.x<34.218)||(p.x>24.725&&p.x<28.448&&p.z<-3.818))){
        bool east=p.x>29.9;
        float unitIndex=east?clamp(floor((-p.z-.895)/3.07),0.,2.):clamp(floor((p.z+10.02)/3.08),0.,1.);
        float z=east?-2.43-3.07*unitIndex:-8.48+3.08*unitIndex;
        spot=vec3(east?31.41:27.137,1.51,z);
        roomA=vec3(east?29.98:24.765,0.,z-1.52);roomB=vec3(east?34.16:28.355,3.01,z+1.52);
        tile=(east?29.:32.)+unitIndex;
      }else if(roomTiles&&p.y>8.86&&p.y<12.17&&p.z>11.913&&p.z<15.94&&((p.x< -34.442&&p.x>-42.63&&p.z>12.105)||(p.x< -20.41&&p.x> -28.925))){
        bool leftRoom=p.x< -34.4;
        float index=clamp(floor(leftRoom?(p.x+42.58)/2.696:(p.x+28.869)/2.79),0.,2.);
        float x=leftRoom?-41.232+index*2.696:-27.474+index*2.79;
        float halfRoom=leftRoom?1.341:1.387;
        spot=vec3(x,10.563,leftRoom?13.378:13.186);
        roomA=vec3(x-halfRoom,9.,leftRoom?12.169:11.972);roomB=vec3(x+halfRoom,12.01,leftRoom?15.889:15.806);
        tile=(leftRoom?34.:37.)+index;
      }else if(roomTiles&&p.y>4.476&&p.y<8.861&&p.x>35.384&&p.z>4.503&&p.z<24.92&&(p.z<8.91||p.z>11.304)){
        ${probeSelection(25,29)}
      }else if(roomTiles&&p.y>8.88&&p.x>= -28.71&&p.x< -20.28&&p.z< -20.071){
        ${probeSelection(24,25)}
      }else if(lectureTiles&&p.y>8.88&&p.x< -28.7&&p.z< -18.2){
        ${probeSelection(23,24)}
      }else if(lectureTiles&&p.y<8.61&&p.x< -19.67&&p.x>= -34.66&&p.z>= -11.13&&p.z<12.56&&p.z< -1.84){
        if(p.x< -27.58){
          ${probeSelection(20,21)}
        }else{
          ${probeSelection(22,23)}
        }
      }else if(lectureTiles&&p.y<8.61&&p.x< -19.67&&p.x>= -34.66&&p.z>= -1.84&&p.z<12.56){
        if(p.x< -27.58){
          ${probeSelection(21,22)}
        }else{
          ${probeSelection(19,20)}
        }
      }else if(expanded&&p.y<4.477&&p.x< -19.67&&p.z< -19.899){
        ${probeSelection(16,18)}
      } else if(expanded&&p.y<4.477&&p.x>= -19.67&&p.x< -9.03&&p.z< -17.79){
        ${probeSelection(18,19)}
      } else if(expanded&&p.y<7.78&&p.x< -19.67&&p.z>.83){
        ${probeSelection(19,20)}
      } else if (p.y<4.477) {
        ${probeSelection(0,6)}
      } else if (p.y<8.979) {
        ${probeSelection(6,10)}
      } else {
        ${probeSelection(10,16)}
      }
      vec3 view=normalize(vViewPosition);
      float incidence=abs(dot(view,normal));
      float fresnel=pow(1.-incidence,4.);
      vec3 ray=inverseTransformDirection(reflect(-view,normal),viewMatrix);
      vec3 origin=clamp(p,roomA+.035,roomB-.035);
      vec3 t=(mix(roomA,roomB,step(vec3(0.),ray))-origin)/(abs(ray)+.00001)*sign(ray);
      vec3 look=normalize(origin+ray*min(t.x,min(t.y,t.z))-spot);
      vec2 coord=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
      coord=clamp(coord,vec2(.009,.019),vec2(.991,.981));
      vec2 uvA=(vec2(mod(tile,4.),floor(tile*.25))+coord)*vec2(.25,tileHeight);
      float bayLight=glazedTiles&&lynnN.y>.913&&p.y>8.987&&p.y<9.031?
        smoothstep(10.25,17.78,p.z)*smoothstep(-6.92,-1.76,p.x):0.;
      float level=${mip}-.53*bayLight;
      vec3 indoor=mix(textureLod(lynnMirror,uvA,level).rgb,textureLod(lynnMirror,uvA+vec2(0.,.5),level).rgb,lynnNight)*2.0;
      float roomWeight=(1.-smoothstep(45.,70.,length(vViewPosition)))*(1.-smoothstep(12.92,15.4,p.y));
      if(p.x< -8.92 && p.x> -19.58 && p.y<.55) roomWeight*=smoothstep(-27.,-24.8,p.z)*(1.-smoothstep(17.4,18.8,p.z));
      if(p.x>36.2 && p.z<-.82 && p.z> -10.05)roomWeight=0.;
      reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,indoor*${strength}*(1.+.734*bayLight)*mix(.55,1.,lOcc),roomWeight);
    }
    `;
  }

  const windowRain=createPaneWater({T,group,mirrorAtlas,probeRooms,label:'琳恩'});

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
      ...(transfer?{roomFlux:{value:fluxTexture(T,raw,w,h,d,textures)}}:{}),lynnProbe:{value:map},
      lynnMin:{value:V(baseX+p(16),ground+p(20),baseZ+p(24))},
      lynnInv:{value:V(1/(p(28)*w),1/(p(32)*h),1/(p(36)*d))},
    };
  }
  const probeFields=decodeProbeMap(lightData??data?.['lynn-light.bin']);
  const projectionVertex=`
    #include <project_vertex>
    vec4 lp=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      lp=instanceMatrix*lp;
    #endif
    vLynnProbe=(modelMatrix*lp).xyz-lynnMin;
  `;
  const directional=!!probeFields?.roomFlux;
  const projectionFragment=`
    #include <aomap_fragment>
    vec3 lynnN=inverseTransformDirection(normal,viewMatrix);
    vec3 uvw=(vLynnProbe+lynnN*.241+vec3(0.,.142*(1.-abs(lynnN.y)),0.))*lynnInv;
    vec3 energy=texture(lynnProbe,clamp(uvw,vec3(.001),vec3(.999))).rgb;
    // Beyond the ends of the bridge, recover the outdoor sky.
    float ex=max(max(abs(uvw.x-.5),abs(uvw.z-.5)),abs(uvw.y-.5));
    energy=mix(energy,vec3(.94,.9,0.),smoothstep(.482,.527,ex));
${directional?transportGLSL('lynn',true):`
    float lOcc=.236+.764*smoothstep(.071,.961,energy.r);
    float lSky=smoothstep(.122,.81,energy.g);
    float lIndoor=1.-smoothstep(.37,.80,energy.g);
    float lDay=.293+.783*lSky;
    float lLamp=energy.b*(.47+.205*lynnN.y)*(.91+.19*lynnNight);
    float lBounce=(.084+lynnFill*.299+max(0.,-lynnN.y)*.074)*lIndoor;
    vec3 lTint=mix(vec3(1.,.968,.899),vec3(1.,.834,.654),lynnNight);
    reflectedLight.indirectDiffuse*=lOcc*lDay;
    reflectedLight.indirectSpecular*=mix(.21,1.,lOcc)*(.55+.45*lSky);
    reflectedLight.directDiffuse*=mix(.42,1.,lOcc);
    reflectedLight.directSpecular*=mix(.7,1.,lOcc);
    totalEmissiveRadiance+=diffuseColor.rgb*lTint*(lLamp+lBounce)*lOcc*lynnResponse;
` }
  `;
  // Spectral balance of the cafe lights. Multiplied only into baked light,
  // so neutral light coming through the window keeps its own tint.
  const roomTransfer=directional?projectionFragment.replace('vec3 lEnergy=',`
    vec3 cafeXYZ=vLynnProbe+lynnRoomOrigin;
    if(cafeXYZ.x> -20.034&&cafeXYZ.x< -.581&&cafeXYZ.z< -9.6&&cafeXYZ.z> -30.669&&cafeXYZ.y<8.894){
      // The northern bridge passes below a full double-height bay. The
      // existing irradiance field resolves the rooms but a probe on an
      // opening sees both the big courtyard and a strip of outdoor sky.
      // Integrate the remaining sky fraction at the underside of the soffit.
      vec3 P=cafeXYZ;
      float front=-.002780*P.x*P.x+.1577546*P.x-24.709;
      float reach=P.z-front;
      float enclosed=smoothstep(-.38,.662,reach)*(1.-smoothstep(8.663,8.945,P.y))*
        (1.-smoothstep(-12.079,-9.636,P.z))*smoothstep(-20.137,-19.533,P.x)*(1.-smoothstep(-1.47,-.413,P.x));
      float underside=smoothstep(.04,.83,-lynnN.y);
      float opening=(1.-smoothstep(1.04,9.211,reach));
      float shelter=clamp((.053+.281*opening)*(1.-.643*underside)+.011,.038,.489);
      float factor=mix(1.,shelter,enclosed*(1.-.899*lynnNight));
      lWindow*=factor;lAmbient*=factor;
      lLuminaire*=.283+.717*factor;
      reflectedLight.indirectDiffuse*=factor;
      reflectedLight.indirectSpecular*=.147+.853*factor;
      totalEmissiveRadiance*=factor;
      reflectedLight.directDiffuse*=.148+.852*factor;
      reflectedLight.directSpecular*=.34+.66*factor;
    }
    float cafeBand=(1.-smoothstep(-20.17,-18.63,cafeXYZ.x))*(1.-smoothstep(-20.75,-19.62,cafeXYZ.z))*(1.-smoothstep(3.77,4.12,cafeXYZ.y));
    lLuminaire*=mix(vec3(1.),vec3(1.136,.966,.764),cafeBand);
    lLamp*=mix(vec3(1.),vec3(1.208,.981,.735),cafeBand);
    // Reflected light from the desk and ceiling of the sound booth.
    if(cafeXYZ.x>38.5&&cafeXYZ.x<42.14&&cafeXYZ.z>17.24&&cafeXYZ.z<24.83&&cafeXYZ.y>4.47&&cafeXYZ.y<7.49){
      lLuminaire*=vec3(1.275,1.377,1.531);
      vec3 panelDistance=(cafeXYZ-vec3(40.971,5.769,20.21))*vec3(.72,1.846,1.19);
      lLuminaire+=vec3(.044,.091,.176)*(1.-smoothstep(.51,1.513,length(panelDistance)));
    }
    // Projection on the light-coloured floor and plinth, evaluated only
    // in the two bays below the upper library. The cloth edge blocks spill.
    if(cafeXYZ.y<5.14&&cafeXYZ.x< -19.75&&cafeXYZ.x> -25.31&&cafeXYZ.z> -11.1&&cafeXYZ.z<12.57){
      vec3 toScreen=vec3(-20.33,cafeXYZ.z< -1.84?2.16:3.327,cafeXYZ.z< -1.84?-6.064:5.423)-cafeXYZ;
      vec2 r=vec2(abs(toScreen.x)*.204,max(0.,abs(toScreen.z)-1.5)*.349);
      float albedo=(1.-smoothstep(.224,1.,length(r)))*smoothstep(.01,.97,dot(normalize(toScreen+vec3(.001)),lynnN));
      lLuminaire+=vec3(.013,.053,.19)*albedo;
    }
    // Warm strip lamps behind the bookcase lips. The light has a changing
    // direction across the shallow cabinet and falls off across each divider.
    if (cafeXYZ.x> -2.28 && cafeXYZ.x<.573 && cafeXYZ.z< -2.33 && cafeXYZ.z> -10.29 && cafeXYZ.y<3.97) {
      vec3 r=cafeXYZ;
      if(r.z> -8.271 && r.z< -2.59 && r.y>.577 && r.y<3.038 && r.x>-.635) {
        float along=fract((r.z+8.27)*1.056338);
        float shelf=fract((r.y-.5985)/.606);
        float dY=(1.-shelf)*.606-.067;
        vec2 source=vec2(-.518-r.x,dY);
        float edge=.613+.387*smoothstep(.015,.123,min(along,1.-along));
        float direct=smoothstep(-.05,.058,dY)*max(0.,dot(lynnN.xy,normalize(source+vec2(.0003))));
        float att=1./(.231+6.17*dot(source,source));
        float inShelf=smoothstep(-.634,-.52,r.x);
        lLuminaire+=vec3(1.173,1.057,.774)*((.354+.427*shelf)*inShelf+(.37+.113*shelf)+att*direct*.538)*edge;
      }
      // Frosted translucent doors, lit by spill from the low shelf and
      // cool courtyard daylight. The bottom rail is still dark metal.
      float court=(1.-.973*lynnNight)*(.965-.186*readingCloud);
      float display=smoothstep(-1.85,-.795,r.x)*(1.-smoothstep(.465,.57,r.x))*smoothstep(-9.763,-9.413,r.z)*
        (1.-smoothstep(-2.59,-2.33,r.z))*smoothstep(.014,.188,r.y)*(1.-smoothstep(3.488,3.849,r.y));
      float apron=smoothstep(.039,.099,r.y)*(1.-smoothstep(.561,.63,r.y))*smoothstep(-8.28,-8.234,r.z)
         *(1.-smoothstep(-.612,-.502,r.x));
      float raised=smoothstep(2.951,3.095,r.y);
      lWindow+=vec3(.177,.352,.396)*display*court*(.743+.301*raised);
      lLuminaire+=vec3(.19,.286,.212)*apron*(.59+.41*court);
      lLuminaire*=mix(vec3(1.),vec3(.827,1.016,1.005),display*court);
      float slot=abs(fract((r.z+9.256)/1.088+.5)-.5)*1.088;
      vec3 d=vec3(-1.192-r.x,3.345-r.y,slot);
      float spot=max(0.,dot(lynnN,normalize(d+vec3(.0001))));
      float axis=dot(normalize(d+vec3(.0001)),vec3(-.492,.871,0.));
      float down=smoothstep(.773,.973,axis)*smoothstep(.12,.286,d.y);
      float wash=spot*down*(1.-smoothstep(3.01,3.61,d.y))/(.26+.63*dot(d,d));
      lLuminaire+=vec3(.978,.953,.865)*wash*.831;
      // The three spots over the north display light the top two rows of
      // cards, leaving an exposed metal border and a dimmer bottom row.
      if(r.z< -9.36 && r.z> -9.482 && r.x> -1.021 && r.y>.228){
        float x0=abs(fract((r.x+.2615)/.333+.5)-.5)*.333;
        float beam=exp(-(x0*x0*39.+(r.y-2.594)*(r.y-2.594)*2.81));
        lLuminaire+=vec3(.93,.987,1.031)*(.176+.94*beam)*smoothstep(.229,1.263,r.y)*(1.-smoothstep(.466,.57,r.x));
      }
    }

    // Warm illumination along the carpet and the last bay of the
    // recommendation wall, cool daylight under the court mullions.
    if(cafeXYZ.x>-3.972&&cafeXYZ.x<2.531&&cafeXYZ.z>-12.991&&cafeXYZ.z<-.938&&cafeXYZ.y<4.12){
      vec3 q=cafeXYZ;
      float localFill=(1.-lynnNight)*smoothstep(-3.972,-2.403,q.x)*(1.-smoothstep(.323,2.53,q.x))*
        smoothstep(-12.99,-11.62,q.z)*(1.-smoothstep(-2.22,-.938,q.z))*(1.-smoothstep(3.798,4.12,q.y));
      float cyan=smoothstep(7.52,10.33,-q.z);
      float carpet=(1.-smoothstep(.006,.034,q.y))*smoothstep(.76,.95,lynnN.y);
      vec3 incoming=mix(vec3(.971,.88,.539),vec3(.296,.627,.721),cyan);
      lWindow+=incoming*localFill*(.143+.224*carpet);
      float frost=localFill*smoothstep(-9.934,-9.473,q.z)*(1.-smoothstep(-8.287,-8.013,q.z))*
        smoothstep(-1.174,-1.006,q.x)*smoothstep(.052,.131,q.y);
      float printLight=1.-smoothstep(1.366,3.061,q.y);
      float side=abs(lynnN.x);
      // The recessed end cheeks catch the blue-green light from the
      // bamboo court, with three warm spots over the acrylic holders.
      vec3 transfer=mix(vec3(.49,.717,.739),vec3(.275,.512,.521),max(.76*side,printLight*.889));
      lWindow*=mix(vec3(1.),transfer,frost);
      lLuminaire*=mix(vec3(1.),transfer*vec3(1.212,1.183,1.148),frost);
      reflectedLight.directDiffuse*=mix(vec3(1.),transfer,frost);
      float flooring=localFill*carpet*smoothstep(-10.893,-8.762,q.z);
      lWindow*=mix(vec3(1.),vec3(.639,.833,.818),flooring);
      lLuminaire*=mix(vec3(1.),vec3(.661,.793,.843),flooring);
      lLuminaire*=mix(vec3(1.),vec3(.721,.941,.956),localFill*cyan);
      float stepLight=localFill*exp(-.587*(q.z+3.319)*(q.z+3.319));
      lLuminaire+=stepLight*vec3(.342,.308,.168);
    }

    // Skylight from the magazine lounge's open upper gallery, with a
    // second return from the cream-coloured shelves at each chair.
    if (cafeXYZ.x> -9.07&&cafeXYZ.x< -2.317&&cafeXYZ.z> -10.53&&cafeXYZ.z< -2.02&&cafeXYZ.y<4.213) {
      vec3 q=cafeXYZ;
      float blendLounge=smoothstep(-9.07,-8.61,q.x)*(1.-smoothstep(-3.448,-2.317,q.x))*
        smoothstep(-10.53,-9.753,q.z)*(1.-smoothstep(-2.338,-2.02,q.z))*(1.-smoothstep(3.861,4.212,q.y));
      float lip=1.-smoothstep(.147,1.317,min(abs(q.x+8.316),abs(q.z+2.503)));
      vec3 ledge=vec3(-7.585,4.186,-3.818)-q;
      float opening=max(.0,dot(lynnN,normalize(ledge+vec3(.002))));
      float strip=max(.0,1.-abs(q.y-1.151)*.483)*lip;
      float returnLight=.244+.584*opening+.668*strip+.13*max(0.,lynnN.y);
      float coverBooks=smoothstep(.11,.26,q.y)*(1.-smoothstep(1.39,1.57,q.y));
      float fromWindows=(1.-.899*lynnNight)*(.984-.109*readingCloud);
      lLuminaire+=blendLounge*(.917+.225*coverBooks)*(vec3(.833,.991,1.146)*returnLight+vec3(.085,.117,.148))*fromWindows;
      // Tightly woven blue-grey tiles in the lounge. Use a distance to the
      // seams of the carpeted zone rather than tinting the whole wing.
      float carpet=blendLounge*(1.-smoothstep(.008,.048,q.y))*smoothstep(.659,.894,lynnN.y);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.547,.603,.624),carpet);
      vec3 upperReturn=vec3(-8.0,3.32,-1.664)-q;
      vec3 reflected=normalize(upperReturn+vec3(.001));
      float door=smoothstep(-7.066,-2.44,q.z)*(1.-smoothstep(-4.4,-2.6,q.x));
      lWindow+=vec3(.581,.729,.971)*fromWindows*door*blendLounge*max(.0,dot(reflected,lynnN));
    }
    if(cafeXYZ.x> -9.01&&cafeXYZ.x< -.21&&cafeXYZ.z> -2.032&&cafeXYZ.z<4.52&&cafeXYZ.y>1.14&&cafeXYZ.y<6.36){
      // The open upper bay has a diffuse, cooler return from the west
      // clerestory. Its effect recedes when the courtyard is in shadow.
      vec3 q=cafeXYZ;
      float gulf=smoothstep(-9.01,-8.445,q.x)*(1.-smoothstep(-1.334,-.214,q.x))*
        smoothstep(-2.032,-.005,q.z)*(1.-smoothstep(4.226,4.52,q.z))*
        smoothstep(1.143,3.6,q.y)*(1.-smoothstep(5.122,6.36,q.y));
      vec3 source=normalize(vec3(-7.783,4.753,1.19)-q+vec3(.00002));
      float yDay=(1.-lynnNight)*(.989-.222*readingCloud);
      lWindow+=vec3(.933,1.051,1.313)*gulf*yDay*(.69+.855*max(.0,dot(lynnN,source)));
    }
    vec3 lEnergy=`):projectionFragment;
  const lynnNight={value:0};
  nights.push(t=>{lynnNight.value=t;});
  let shoreAtlas;
  if(assets?.['lynn-shore.webp']&&typeof document!=='undefined'){
    shoreAtlas=new T.TextureLoader().load(assets['lynn-shore.webp']);
    shoreAtlas.colorSpace=T.SRGBColorSpace;
    shoreAtlas.minFilter=T.LinearMipmapLinearFilter;
    shoreAtlas.magFilter=T.LinearFilter;
    textures.add(shoreAtlas);
  }
  const shoreCode=`
// Reflection rays on the outside of the folded units are independent of the
// reading-room probe. The near tree line is 9 to 19 m from the panes.
uniform highp sampler2D lynnSite;
vec3 lynnSeaboard(vec3 p,vec3 ray,float level,float tile,float side,float h,float lod){
 vec3 center;
 if(side<.5){
  float x=-29.3+tile*9.46;
  center=vec3(x,h,-.00278*x*x+.1577546*x-24.709-1.982);
 }else if(side<1.5){
  float x=-39.55+(tile-8.)*10.953;
  center=vec3(x,h,.001995*x*x+.1284423*x+19.471+1.904);
 }else if(side<2.5){
  center=vec3(44.45,h,-12.527+(tile-16.)*26.408);
 }else{
  float z=-21.994+(tile-18.)*24.697;
  center=vec3(-33.6-10.8*(z+33.154)/50.604-2.02,h,z);
 }
 float sky=smoothstep(.103,.406,ray.y);
 float spanY=(ray.y<0.)?abs((p.y+.64)/min(ray.y,-.04)):32.;
 float g=min(mix(13.96,22.63,smoothstep(2.64,13.6,p.y)),spanY);
 vec3 r=normalize(p-center+mix(g,161.,sky)*ray);
 float i=tile+level*20.;
 vec2 sub=vec2(atan(r.z,r.x)*.159154943,asin(clamp(r.y,-1.,1.))*.318309886)+.5;
 sub=clamp(sub,vec2(.014,.024),vec2(.986,.976));
 vec2 q=(vec2(mod(i,8.),floor(i*.125))+sub)*vec2(.125,.10);
 vec3 a=textureLod(lynnSite,q,lod).rgb;
 vec3 b=textureLod(lynnSite,q+vec2(0.,.5),lod).rgb;
 return (exp2(mix(a,b,lynnNight)*4.)-1.)/3.;
}
vec3 lynnStreet(vec3 p,vec3 ray,float lod){
 float ix=0.,base=0.,count=8.,side=0.;
 if(p.z< -16.&&abs(p.z+.00278*p.x*p.x-.1577546*p.x+24.709)<1.49){
  ix=(p.x+29.3)/9.46;
 }else if(p.z>14.&&abs(p.z-.001995*p.x*p.x-.1284423*p.x-19.471)<1.49){
  side=1.;ix=(p.x+39.55)/10.953;base=8.;
 }else if(p.x>38.){
  side=2.;ix=(p.z+12.527)/26.408;base=16.;count=2.;
 }else{
  side=3.;ix=(p.z+21.994)/24.697;base=18.;count=2.;
 }
 float low=base+clamp(floor(ix),0.,count-1.);
 float high=base+clamp(floor(ix)+1.,0.,count-1.);
 float w=smoothstep(.22,.78,fract(ix));
 float hi=smoothstep(3.6,8.767,p.y);
 vec3 nearer=vec3(.0),farther=vec3(.0);
 if(hi<1.)nearer=mix(lynnSeaboard(p,ray,0.,low,side,2.718,lod),lynnSeaboard(p,ray,0.,high,side,2.718,lod),w);
 if(hi>0.)farther=mix(lynnSeaboard(p,ray,1.,low,side,10.681,lod),lynnSeaboard(p,ray,1.,high,side,10.681,lod),w);
 return mix(nearer,farther,hi);
}

`;
  function lightMaterial(m,key,bounce,night) {
    const gain={value:bounce};
    const opaqueLight=['light','screen','slot','coffeeSign','coffeeGlow','cove'].includes(key);
    const useMap=!!probeFields&&!opaqueLight;
    const windowed=['glass','courtGlass','skin'].includes(key);
    const polished=!!(useMap&&mirrorAtlas&&['latch','clubFrame','floor','tiles','cafeFloor','stageCoat','lectSmooth','dripSteel','barQuartz','glass','courtGlass','skin','officeOak','goldLeaf'].includes(key));
    const fillResponse={value:key==='clubFrame'?.083:key==='latch'?.167:windowed?.38:key==='metal'||key==='aluminium'?.69:key==='panel'?.77:1};
    m.onBeforeCompile=s=>{
      s.uniforms.lynnFill=gain;
      s.fragmentShader='uniform float lynnFill;\n'+s.fragmentShader;
      if(useMap) {
        if(directional){
          s.uniforms.readingSun=roomWeather.sun;s.uniforms.readingCloud=roomWeather.cloud;
          s.fragmentShader='uniform vec3 readingSun; uniform float readingCloud;\n'+s.fragmentShader;
        }
        Object.assign(s.uniforms,probeFields,{lynnResponse:fillResponse,lynnNight});
        s.vertexShader='uniform vec3 lynnMin;\nvarying vec3 vLynnProbe;\n'+s.vertexShader.replace('#include <project_vertex>',projectionVertex);
        let extra='';
        if(directional)s.uniforms.lynnRoomOrigin={value:probeFields.lynnMin.value.clone().sub(group.position)};
        if(key==='skin'){
          glazingShader(s);
          s.uniforms.lynnGlassOrigin={value:probeFields.lynnMin.value.clone().sub(group.position)};
          extra='uniform vec3 lynnGlassOrigin;\n';
          if(shoreAtlas){
            s.uniforms.lynnSite={value:shoreAtlas};
            s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+shoreCode);
          }
        }
        if(polished){
          s.uniforms.lynnMirror={value:mirrorAtlas};
          s.uniforms.lynnLocalBound={value:probeFields.lynnMin.value.clone().sub(group.position)};
          extra+='uniform sampler2D lynnMirror;\nuniform vec3 lynnLocalBound;\n';
        }
        s.fragmentShader=extra+(directional?'uniform highp sampler3D roomFlux;\nuniform vec3 lynnRoomOrigin;\n':'')+'uniform highp sampler3D lynnProbe;\nuniform float lynnNight;\nuniform float lynnResponse;\nuniform vec3 lynnInv;\nvarying vec3 vLynnProbe;\n'+
          s.fragmentShader.replace('#include <aomap_fragment>',(directional&&key==='clubWeave'?roomTransfer.replace('vec3 lEnergy=',`
    // Thin fibres on the rolled upper rim pick up the blue-white skylight;
    // use the actual view angle so the glint moves as the chair swivels.
    float weave301=1.-clamp(abs(dot(normalize(vViewPosition),normal)),.0,1.);
    float fibre301=.0043+.027*pow(weave301,2.964);
    float top301=clamp(.653+.786*lynnN.y+.154*lynnN.x,.0,1.);
    vec3 seat301=mix(vec3(.881,.933,.978),vec3(1.,.938,.851),lynnNight);
    reflectedLight.indirectSpecular+=seat301*fibre301*top301*3.84;
    lLuminaire*=.862+.138*top301;
    lWindow+=seat301*top301*.196*(1.-lynnNight);
    vec3 lEnergy=`):roomTransfer)+(polished?reflectionCode(windowed||key==='latch'||key==='clubFrame',key==='officeOak',key==='skin'):''));
      } else {
        s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * lynnFill;');
      }
      if(windowed)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        float edge=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
        diffuseColor.a=mix(diffuseColor.a*.69,.74,edge);
        outgoingLight+=vec3(.035,.055,.083)*edge;
        ${key==='skin'&&directional?`
        // Sample the actual book bay behind the glass. Near-normal views
        // transmit more of its light, whereas grazing views reflect the sky.
        if(!gl_FrontFacing&&lynnNight<.999){
          // Exterior low-emissivity glass sits four hundred millimetres
          // behind each aluminium reveal. It retains daylight reflection
          // but attenuates the brighter coffee counter and illuminated spines.
          vec3 sp=vLynnProbe+lynnGlassOrigin;
          float cold=step(.5,vLynnTint.w);
          float az=dot(normalize(vViewPosition),normal);
          float f=pow(1.-clamp(abs(az),0.,1.),5.);
          float remote=smoothstep(.497,4.911,length(vViewPosition));
          float m=remote*(1.-smoothstep(.057,.941,lynnNight));
          // Project the canvas roller onto the pane. Its bottom rail and a
          // diffuse double weave remain visible behind the reflected view.
          float cloth=fract(vLynnTint.w);
          float head=sp.y>9.13?9.28:sp.y>4.5?4.78:.28;
          float phase=fract((sp.y-head)/.675);
          float edgeFold=smoothstep(.142,.249,phase)*(1.-smoothstep(.676,.849,phase));
          float dd=length(vViewPosition);
          float blur=clamp(.0022*dd,.008,.259);
          float drop=1.-cloth;
          float roll=smoothstep(drop-blur,drop+blur,phase)*cold;
          float edgeRail=(1.-smoothstep(.013,.022+.77*blur,abs(phase-drop)))*cold;
          float heightFade=smoothstep(.93,6.23,sp.y);
          float plain=smoothstep(.19,.87,phase);
          vec3 lynnRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          vec2 lynnDistort=vec2(sin((sp.x+sp.z*.636)*4.14+sp.y*.181),sin(phase*5.277));
          lynnRay=normalize(lynnRay+.0075*vec3(lynnDistort.x*lynnN.z,lynnDistort.y,-lynnDistort.x*lynnN.x));
          float level=clamp(log2(max(dd,.25)*.024)+.546,.29,2.86);
          ${shoreAtlas?'vec3 lynnRef=lynnStreet(sp,lynnRay,level);':'vec3 lynnRef=outgoingLight*.772;'}
          vec2 knit=vec2(sp.x+sp.z*.529,sp.y);
          float weave=.0122*sin(1324.*knit.x)*sin(1566.*knit.y)*(1.-smoothstep(.61,2.16,dd));
          float cotton=(.023+.028*edgeFold+.017*heightFade+.027*cloth+weave)*(1.-.617*edgeRail);
          float skylight=.017+.021*heightFade+.011*edgeFold+.008*max(.0,lynnN.y);
          float film=.882+.069*roll+.029*f;
          float gain=.136+.137*heightFade+.461*f;
          vec3 varnish=vec3(.764,.887,.907)*skylight*(1.-.203*plain);
          varnish=mix(varnish,vec3(.944,.958,.884)*cotton,roll);
          vec3 treeTint=mix(vec3(.695,.854,.878),vec3(.916,.982,.933),roll);
          vec3 spec=treeTint*min(lynnRef,vec3(1.86))*gain/(1.+.66*lynnRef);
          spec*=.627+.373*edgeFold;
          vec3 rim=clamp(outgoingLight,vec3(.0),vec3(.461))*(.073+.244*f);
          outgoingLight=mix(outgoingLight,varnish+spec+rim,m);
          diffuseColor.a=mix(diffuseColor.a,film,m);

        }
        if(!gl_FrontFacing&&lynnNight>.01){
          vec3 bay=clamp((vLynnProbe-lynnN*1.34)*lynnInv,.004,.996);
          vec3 interior=texture(lynnProbe,bay).rgb;
          vec4 bounce=texture(roomFlux,vec3(bay.xy,bay.z*.5+.5));
          float lightInside=.059+interior.b*interior.b*.819+bounce.a*bounce.a*1.48;
          vec3 sp=vLynnProbe+lynnGlassOrigin;
          float visible=smoothstep(2.94,16.34,length(vViewPosition));
          float screening=step(.5,vLynnTint.w)*smoothstep(-3.12,3.32,sp.x)
                        *(1.-smoothstep(-21.91,-18.86,sp.z))*(1.-step(9.,sp.y));
          vec3 transmit=vec3(1.082,.943,.738)*lightInside;
          float power=.56+min(.955,lightInside)*.738;
          float mid=visible*lynnNight*step(.5,vLynnTint.w);
          outgoingLight*=1.-.743*mid*screening;
          outgoingLight+=transmit*(1.-edge)*lynnNight*(1.-mid*(.693+screening*.267));
          outgoingLight+=vLynnTint.rgb*mid*power*(1.-edge*.63);
          diffuseColor.a=mix(diffuseColor.a*(1.-.22*lynnNight),.747+.122*screening-.09*edge,mid);
        }`:''}
        ${directional?`
        {
          vec3 fp=vLynnProbe+lynnRoomOrigin;
          vec3 cp=fp+inverseTransformDirection(normalize(vViewPosition),viewMatrix)*length(vViewPosition);
          bool periodGlass=abs(fp.x+8.9)<.096&&fp.y<3.93&&fp.z> -4.38&&fp.z<4.06;
          if(fp.y>.826&&fp.y<2.844&&fp.z> -9.468&&fp.z< -9.411&&fp.x>-.887&&fp.x<.37){
            float edge=1.-abs(dot(normalize(vViewPosition),normal));
            diffuseColor.a=mix(.062,.31,edge*edge);
            outgoingLight+=vec3(.113,.149,.191)*edge;
          }
          if(periodGlass){
            float a=smoothstep(-8.977,-8.698,cp.x)*(1.-smoothstep(.02,1.841,cp.x))*smoothstep(-11.7,-10.47,cp.z)*(1.-smoothstep(-2.01,1.245,cp.z));
            float daylight=a*(1.-smoothstep(-.43,4.061,fp.z))*(1.-lynnNight);
            float y=smoothstep(1.117,2.611,fp.y);
            float t=daylight*(.191+.787*y);
            outgoingLight+=vec3(.927,1.013,1.097)*t*2.256;
            diffuseColor.a=mix(diffuseColor.a,.43,t);
          }
        }`:``}
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=> (directional?'transfer3-':'grid-')+'lynn_volume_v2_'+(useMap?1:0)+(windowed?1:0)+(polished?1:0)+(key==='latch'?1:0)+(key==='skin'?1:0)+(key==='officeOak'?1:0)+(key==='clubWeave'?1:0)+(key==='clubFrame'?1:0);
    if(night!==bounce){
      const setBounce=t=>{gain.value=lerp(bounce,night,t);};
      nights.push(setBounce);
      return setBounce;
    }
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
    const n=kind==='mesh'?128:kind==='carpet'?1024:(kind==='ivy'?256:512), c=canvas(n,n);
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
    } else if(kind==='carpet'){
      // Short, alternating runs of light and dark yarn. A new row remains
      // correlated with its immediate neighbours within one carpet tile.
      const pix=c.createImageData(n,n),rgb=pix.data,tile=128;
      for(let i=0;i<n;i+=tile)for(let j=0;j<n;j+=tile){
        const vertical=((i+j)/tile)%2===0;
        const warm=rand(-2,2),value=rand(224,236)+(vertical?-2:1);
        let group0=0;
        for(let k=0;k<tile;k++){
          group0=group0*.744+rand(-5.74,5.74);
          const yarn=group0+rand(-13.34,13.34)+value;
          const endLine=k===0?-.085:k===1?.054:0;
          let dye=0;
          for(let l=0;l<tile;l++){
            dye=.777*dye+rand(-4.3,4.3);
            const height=dye+yarn+rand(-14.3,14.3)+(l===0?-.042:l===1?.032:0)*yarn;
            const h=height+endLine*yarn;
            const a=4*((j+(vertical?l:k))*n+i+(vertical?k:l));
            rgb[a]=h+warm;rgb[a+1]=h;rgb[a+2]=h-warm;rgb[a+3]=255;
          }
        }
      }
      c.putImageData(pix,0,0);period=[3.976,3.976];
    } else if(kind==='floor'||kind==='ceiling') {
      const side=128;
      paintRect(c,'#b9b7b1',0,0,n,n);
      for(let x=0;x<n;x+=side)for(let y=0;y<n;y+=side) {
        const v=rand(237,253)|0;
        paintRect(c,'rgb('+v+','+v+','+v+')',x,y,side-.9,side-.9);
      }
      noise(c,kind==='floor'?10:5);period=[3.6,3.6];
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
    const m = new T.MeshStandardMaterial({name:'Lynn · '+key, vertexColors:true, roughness:.67, metalness:0, ...parameters});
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
  const carpetWeave=surfaceMap('carpet');
  standard('carpet',{roughness:.937,map:carpetWeave,bumpMap:carpetWeave,bumpScale:.0034},.25,.35);
  standard('oak',{roughness:.6,map:surfaceMap('wood')},.21,.35);
  standard('officeOak',{roughness:.418,map:mat.oak.map},.174,.288);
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
  const shadowMat=mat.ao=new T.MeshBasicMaterial({name:'Lynn · contact shade',color:0xffffff,vertexColors:true,map:surfaceMap('shadow'),transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide});
  shadowMat.forceSinglePass=true;materials.add(shadowMat);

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
    if(key==='replica'||key==='skin')pushParcel(q,a,c,uv);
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
    // Typical section. Glass sits at 406 mm behind the folded front. The
    // exposed edge of a storey must end on the room side of that plane.
    // Keep the north and south porticos and the open sides of courts.
    const envelope=(y===F2&&thick>.50&&poly.length>6)||((y===F3||y===15.59)&&poly===outline);
    let boundary=poly;
    if(envelope){
      boundary=poly.map(([x,z])=>{
        const N=Math.abs(z-north(x))<.015,S=Math.abs(z-south(x))<.015;
        const W=Math.abs(x-west(z))<.016,E=Math.abs(x-EAST)<.016;
        let px=x,pz=z;
        if(N && !(y===F3&&x>-19.69&&x<-.964))pz+=.472;
        if(S && !(y===F3&&x>-19.69&&x<-8.91))pz-=.458;
        if(W){px+=.456;if(N)pz+=.136}
        if(E)px-=.461;
        return [px,pz];
      });
      if(solid)flat(poly,y,null,col,holes,true);
    }
    flat(boundary,y,top,col,holes,solid&&!envelope);
    if(thick>0){
      flat(boundary,y-thick,bottom,under,holes,false,true);
      for(const loop of [poly,...holes]){
        rim(loop===poly?boundary:loop,y-thick,y,side,edge);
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
    else if(proto==='bentPly')geo=mouldedPly();
    else throw Error('Unknown LYNN geometry '+proto);
    if(!geo.attributes.color)geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
    protos.set(proto,geo);return geo;
  }
  function finishBatches(){
    const shadowsOff=new Set(['gardenLED','bedLED','coffeeSign','coffeePrint','coffeeGlow','cove','leaf','glass','courtGlass','skin','mesh','ao','light','screen','paper','label','library','green']);
    function add(m,zn,key,nt) {
      m.name='Lynn '+zn+' / '+key;
      m.castShadow=!shadowsOff.has(key) && !['detail','cafeSmall','seating','bookstacks','reading','computers'].includes(zn);
      m.receiveShadow=key!=='ao' && key!=='light' && key!=='screen';
      if(key==='ao')m.renderOrder=1;
      else if(key==='skin')m.renderOrder=4;
      else if(key==='glass'||key==='courtGlass')m.renderOrder=3;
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
      if(!mat[b.key])throw new Error('Undefined Lynn material '+b.key);
      const geo=new T.BufferGeometry();
      for(const [attr,k,d] of [['position','p',3],['normal','n',3],['uv','u',2],['color','c',3]]){
        geo.setAttribute(attr,new T.Float32BufferAttribute(b[k],d)); b[k]=null;
      }
      if(b.key==='skin'||b.key==='replica'){
        const t=new Float32Array(4*geo.attributes.position.count);
        if(b.lights)t.set(b.lights);
        geo.setAttribute('lynnTint',new T.BufferAttribute(t,4));
        b.lights=null;
      }
      geo.setIndex(b.i);geo.computeBoundingSphere();
      add(new T.Mesh(geo,mat[b.key]),b.zone,b.key,b.i.length/3);b.i=null;
    }
    for(const b of stock.values()){
      if(!mat[b.key])throw new Error('Undefined Lynn material '+b.key);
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
    mesh.name='Lynn Library · collision'; mesh.visible=false;
    mesh.position.copy(group.position);mesh.updateMatrixWorld(true);
    colliders.push({mesh});
    proxyStats.collisionTriangles=collision.i.length/3;
    group.userData.lynnStatistics=proxyStats;
    collision.p.length=0;collision.i.length=0;
    group.updateMatrixWorld(true);
  }

  // A lit room always maps to the same piece of glass, from street level
  // all the way out to the last textured shell. The fourth value identifies
  // the folded opening. Blank bays, vents and filtered panels stay unlit.
  function lightAtPane(x,y,z,cell=0){
    const northFace=z< -16&&Math.abs(z-north(x))<.81;
    const southFace=z>14&&Math.abs(z-south(x))<.81;
    const eastFace=!northFace&&!southFace&&x>38;
    const top=y>9.13;
    const ix=Math.floor((northFace||southFace?x+44.8:z+35.63)*.29);
    const row=Math.floor((y-(top?9.28:y>4.5?4.78:.28))/.675);
    const r=((Math.imul(ix*133+row*3041+173,2984291613)>>>0)%8039)/8039;
    const room=((Math.imul(ix*57+(top?25:y>4.5?29:31),2918389639)>>>0)%5279)/5279;
    let tintRGB;
    if(top){
      const rise=clamp((y-11.43)/3.09);
      tintRGB=northFace?[.924-.76*rise,2.982-.87*rise,4.35-.213*rise]:
              southFace?[1.075-.51*rise,1.572-.499*rise,1.941-.231*rise]:[.931,1.339,1.72];
    }else{
      tintRGB=northFace?[2.53,1.78,.856]:eastFace?[1.689,1.063,.572]:[1.396,1.054,.682];
      if(southFace&&x> -8&&y>4.5)tintRGB=[1.53,1.63,1.68];
    }
    let gain=.792+.36*room+.089*r;
    if(top)gain*=(r<.174?.73:1)*(1-.314*clamp((y-11.6)/2.427));
    else if(northFace)gain*=x>1.14?.024:x> -3.5?.53:1;
    else if(southFace)gain*=y>4.51?(room<.133?.09:.816):(room<.247?.032:.556);
    else gain*=room<(eastFace?.215:.305)?.125:.943;
    if(eastFace){
      if(z>3.552&&z<9.877&&y>4.5)gain*=.042;
      if(!top&&y<4.5&&z>12.56&&z<24.62){
        gain*=1.172;tintRGB=[1.863,1.91,1.706];
      }else if(y>4.5&&y<8.92&&z>11.11)tintRGB=[.972,1.103,1.084];
      else if(top)tintRGB=[1.03,1.486,1.334];
    }
    if(southFace&&!top&&y>4.48&&x> -8.9)gain*=room<.516?.127:.573;
    if(southFace&&top)gain*=.756;
    if(top&&y>14.681)gain*=.468;
    if(y<.945)gain*=.524;
    if(row===0||row===5&&!top)gain*=.77;
    // Encode the cloth coverage in the unused fractional part of the
    // opening index. Neighbouring windows share a roller and the last
    // unobstructed band varies between the individual rooms.
    const count=top?9:6,shadeZone=Math.floor((northFace||southFace?x+44.55:z+35.622)/5.466);
    const cast=((Math.imul(shadeZone*31+(northFace?541:southFace?499:eastFace?317:683)+(top?313:y>4.5?47:691),3266489909)>>>0)%12259)/12259;
    const demand=(top?.698:.623)+.238*(room-.5)+.211*(r-.5);
    const shade=cast<.129?.087:cast>.954?.986:demand;
    let screening=clamp(row-(1.-shade)*count+.861,.012,.973);
    if(!top&&row>=5&&cast<.118)screening=.13;
    return [tintRGB[0]*gain,tintRGB[1]*gain,tintRGB[2]*gain,cell+1+screening];
  }
  function pushParcel(b,a,c,uv){
    const x=(a[0]+c[0])*.5,y=(a[1]+c[1])*.5,z=(a[2]+c[2])*.5;
    let e;
    if(b.zone==='horizon'){
      e=horizonLumen?[...horizonLumen,-1]:[0,0,0,0];
    }else if(b.key==='replica'){
      const [u,v]=uv[0],cell=2*(3-Math.floor(v*4))+Math.floor(u*2);
      e=cell>4?[0,0,0,0]:lightAtPane(x,y,z,cell);
    }else e=b.zone==='facade'?lightAtPane(x,y,z):[0,0,0,0];
    b.lights??=[];
    while(b.lights.length<b.p.length/3*4)b.lights.push(0);
    b.lights.push(...e,...e,...e,...e);
  }
  function glazingShader(s){
    s.vertexShader='attribute vec4 lynnTint; varying vec4 vLynnTint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLynnTint=lynnTint;');
    s.fragmentShader='varying vec4 vLynnTint;\n'+s.fragmentShader;
  }
  function replicaIllumination(s){
    glazingShader(s);
    s.vertexShader='varying vec2 vLynnSlant;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec3 dLynn=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;
      vLynnSlant=vec2(dot(dLynn,vec3(normal.z,0.,-normal.x)),dLynn.y)/max(.3,abs(dot(dLynn,normal)));`);
    s.uniforms.lynnNight=lynnNight;
    s.fragmentShader='varying vec2 vLynnSlant;\n'+(probeFields?'':'uniform float lynnNight;\n')+s.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      {
        if(vLynnTint.w>.5){
          vec2 st=vMapUv*vec2(2.,4.);
          vec2 w=max(vec2(.001),fwidth(st))*.616;
          vec2 f=fract(st);
          float j=floor(vLynnTint.w)-1.;
          float cut=j>3.5?-.492:j>2.5?.492:j>1.5?-.325:j>.5?.325:0.;
          // Project the glass behind the 400 mm return onto its front
          // aperture, including a second overlap along the vertical axis.
          vec2 mid=vec2(.50+.50*cut,.50);
          vec2 halfFrame=vec2(.474-abs(cut)*.5,.392);
          vec2 shift=vLynnSlant*vec2(.224,.593);
          vec2 halfPane=halfFrame-vec2(.024,.055);
          vec2 lo=max(mid-halfFrame,mid+shift-halfPane);
          vec2 hi=min(mid+halfFrame,mid+shift+halfPane);
          vec2 area=max(vec2(0.),smoothstep(lo-w,lo+w,f)-smoothstep(hi-w,hi+w,f));
          float whole=area.x*area.y;
          vec2 front=max(vec2(0.),smoothstep(mid-halfFrame-w,mid-halfFrame+w,f)-smoothstep(mid+halfFrame-w,mid+halfFrame+w,f));
          float reveal=clamp(front.x*front.y-whole,0.,1.);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.273,.291,.325),reveal*.698);
          float veil=smoothstep(.08,.79,fract(vLynnTint.w));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.246,.253,.236),whole*veil*.568*(1.-lynnNight));
          float brightness=.419+.123*smoothstep(.30,.755,f.y);
          totalEmissiveRadiance+=vLynnTint.rgb*lynnNight*brightness*area.x*area.y;
        }else if(vLynnTint.w<-.5){
          totalEmissiveRadiance+=vLynnTint.rgb*lynnNight;
        }
      }`);
  }

  // The far shell preserves the module sizes, bond and large openings. It
  // shares the module layout with the close geometry but only two triangles
  // remain for a folded aluminium unit after its reveals become sub-pixel.
  function facadeMap(){
    const c=canvas(384,384);if(!c)return null;
    const w=192,h=96;
    const variants=[0,.325,-.325,.492,-.492,0,0,null];
    for(const [j,v] of variants.entries()) {
      const x=j%2*w,y=Math.floor(j/2)*h;
      paintRect(c,'#6f7273',x,y,w,h);
      paintRect(c,'#e3e7e8',x+.93,y+1,w-1.86,h-2);
      if(v===null)continue;
      const l=x+w*(.044+Math.max(0,v)),r=x+w*(.956+Math.min(0,v));
      paintRect(c,'#515456',l-1.5,y+10,r-l+3,h-20);
      const g=c.createLinearGradient(0,y+13,0,y+h-14);
      g.addColorStop(0,'#394347');g.addColorStop(.58,'#63717b');g.addColorStop(1,'#798a93');
      paintRect(c,g,l,y+12,r-l,h-25);
      paintRect(c,'#adb9c0',l,y+h-24,r-l,12);
      paintRect(c,'#dfe6e6',l,y+h-13,r-l,4);
      paintRect(c,'#afb8bc',l-3,y+11,4,h-24);
      if(j===5)for(let k=0;k<6;k++)paintRect(c,'#a1aaac',l,y+16+10*k,r-l,4);
      if(j===6)paintRect(c,'#5d6265',l,y+14,r-l,h-32);
    }
    return map(c);
  }
  const replica=mat.replica=new T.MeshStandardMaterial({map:facadeMap(),name:'Lynn · distant',roughness:.445,metalness:.239,vertexColors:true,side:T.DoubleSide});
  const distantGain=lightMaterial(replica,'aluminium',.035,.065);
  function updateFar(night){
    const t=clamp(night);
    lynnNight.value=t;
    distantGain(t);
  }
  const projectReplica=replica.onBeforeCompile;
  replica.onBeforeCompile=s=>{projectReplica(s);replicaIllumination(s);};
  replica.customProgramCacheKey=()=>'lynnFarWindows2';
  materials.add(replica);
  function facadeTile(a,b,y0,y1,id,col='#ffffff') {
    const x=(id%2)*.5,y=1-(1+Math.floor(id*.5))*.25;
    const u=x+.499,v=y+.248;
    inZone('distant',()=>sheet(a,b,y0,y1,'replica',col,[[x+.001,y+.002],[u,y+.002],[u,v],[x+.001,v]]));
  }
  let horizonLumen=null;
  function backReveals() {
    // The horizon model retains the actual depth of the four entrances,
    // including the stair landings and the light cut by the inter-floor slab.
    const tex=[[.81,.122],[.823,.122],[.823,.133],[.81,.133]];
    const glow=(c=.12)=>[c,c*.49,c*.207];
    const neutral=(c=.12)=>[c,c*.916,c*.824];
    function face(pts,col,lum){
      horizonLumen=lum;
      quad('replica',col,...pts,tex);horizonLumen=null;
    }
    function back(a,b,y0,y1,col,lum){
      face([to3(a,y0),to3(b,y0),to3(b,y1),to3(a,y1)],col,lum);
    }
    function ceiling(x0,x1,z0,z1,y,c,lum){
      face(rect(x0,z0,x1,z1).map(a=>to3(a,y)),c,lum);
    }
    // East stair. Horizontal nosings remain visible in an aerial view.
    for(const z of [-.90,-9.99]){
      for(let k=0;k<7;k++){
        const x=33.67+k*1.263;
        back([x,z],[x+1.264,z],0,8.35,'#be7048',glow(.196+.437*Math.sin((k+.5)*.415)));
      }
    }
    ceiling(33.67,42.53,-10.05,-.82,8.32,'#d28d64',glow(.254));
    back([33.681,-9.991],[33.681,-.871],4.44,8.341,'#42565e',neutral(.115));
    for(let k=0;k<14;k++){
      const x=42.39-.6229*k,y=(k+1)*.32143;
      ceiling(x-.623,x,-9.842,-1.066,y,'#9c9b94',neutral(.204));
      back([x,-9.842],[x,-1.066],y-.331,y,'#555651',neutral(.027));
    }
    face([[42.22,0,-9.827],[42.22,0,-1.05],[53.62,GRADE,-2.91],[53.62,GRADE,-9.61]],'#838286',neutral(.029));
    // Southern and northern openings. The staggered inner walls are warm.
    for(const z of [-21.87,13.48]){
      const s=Math.sign(z),a=z+s*3.58;
      back([-19.68,z],[-8.9,z],.02,8.33,'#836353',glow(.106));
      for(const x of [-19.68,-8.913])back([x,z],[x,a],.02,8.31,'#ad7758',glow(.333));
      ceiling(-19.67,-8.92,z,a,8.32,'#bf784a',glow(.166));
      for(let u=0;u<5;u++){
        const x=-18.928+1.974*u;
        back([x,z+.04*s],[x+1.636,z+.04*s],.22,2.947,'#555c63',neutral(.239));
      }
    }
    back([-.95,-24.32],[-8.9,-24.32],4.33,8.38,'#a36b49',glow(.114));
    back([-8.91,-25.77],[-.96,-24.36],4.24,5.63,'#b46846',glow(.166));
    back([-19.625,16.54],[-8.9,16.54],3.87,4.566,'#824f34',glow(.229));
    back([-11.9,18.25],[-8.9,18.25],3.68,5.63,'#985f44',glow(.184));
    back([40.45,-20.2],[40.45,-15.1],.01,4.33,'#586060',neutral(.028));
    back([-40.4,-6.7],[-41.4,14.9],4.33,8.38,'#74655d',glow(.067));
    for(const [a,b,ya,yb,w] of [
      [[-14.203,34.296],[-15.25,17.81],GRADE,0,4.7],
      [[-12.30,-42.82],[-14.89,-27.06],GRADE,0,4.9],
      [[-8.79,-41.4],[-7.45,-25.78],GRADE,F2,2.57]
    ]){
      const n=left(unit(a,b));
      face([to3(offset(a,n,-w*.5),ya),to3(offset(a,n,w*.5),ya),to3(offset(b,n,w*.5),yb),to3(offset(b,n,-w*.5),yb)],'#915a4b',glow(.042));
      for(const s of [-1,1]){
        const u=offset(a,n,s*w*.5),v=offset(b,n,s*w*.5);
        face([to3(u,ya-.3),to3(u,ya+.17),to3(v,yb+.17),to3(v,yb-.3)],'#989896',neutral(.034));
        face([to3(u,ya+.987),to3(u,ya+1.097),to3(v,yb+1.097),to3(v,yb+.987)],'#aaaead',neutral(.074));
      }
    }
  }
  function farShell(){
    const far=zones.distant.clone(true);
    far.position.copy(group.position);far.name='Lynn · skyline';
    for(const m of zones.horizon.children)far.add(m.clone());
    return far;
  }
  function horizonRoof(){
    const faces=T.ShapeUtils.triangulateShape(outline.map(p=>new T.Vector2(...p)),[]);
    const tex=[[.81,.121],[.81,.129],[.82,.123]];
    for(let f of faces)tri('replica','#faf9f6',...f.map(i=>to3(outline[i],15.59)),tex);
    for(let q of sawlights)tri('replica','#f1f2f4',to3(q[0],17.27),to3(q[1],17.27),to3(q[2],15.61),tex);
  }

  // Inward face of the folded facade modules. The top rail is pinned inside
  // the 400 mm reveal, with two sliding stays and a quarter-turn latch.
  const librarySashes=[];
  function addVentWindow(l,r,lo,hi,open){
    const center=mix2(l,r,.5),yaw=rot(l,r),width=len(l,r);
    const xz=local(...center,yaw,.038,.064);
    const hinge=V(center[0],hi-.003,center[1]);
    const pane={hinge,yaw,width,height:hi-lo-.003,
        angle:open?1:0,target:open?1:0,normal:V(Math.sin(yaw),0,Math.cos(yaw)),motion:0};
    windowRain.wall(l,r,lo,hi,{face:-1,angle:()=>pane.pitch||0,lip:.394,stile:.047,bar:.049,efficiency:.621});
    const action={pos:world([xz[0],lo+.03,xz[1]]),reach:1.412,axis:pane.normal.toArray(),
      when:p=>(p.feet.x-baseX-hinge.x)*pane.normal.x+(p.feet.z-baseZ-hinge.z)*pane.normal.z>.079,
      label:()=>pane.target?'关上上悬窗':'打开上悬窗',
      action(p){
        if(pane.motion)return '正在转动把手。';
        if(p&&p.feet&&!p.fly){
          const arm=V(p.feet.x,p.feet.y+p.eye,p.feet.z).distanceTo(V(...action.pos));
          if(arm>(pane.target?.826:.625))return '请走近窗扣再伸手。';
        }
        pane.target=1-pane.target;
        latchGesture(pane,p);
        return pane.target?'已松开窗扣，向外推窗。':'拉回窗扇，扣上把手。';
      }};
    pane.action=action;interact.push(action);librarySashes.push(pane);
    for(const side of [-1,1]){
      const P=(u,v)=>local(...center,yaw,side*u,v);
      const q=P(width*.5+.007,.016);
      box(q[0],(lo+hi)*.5,q[1],.029,hi-lo+.032,.027,'metal','#c4c6c4',yaw);
      const e=P(width*.5-.078,.022);
      bar(to3(P(width*.5-.12,.021),hi-.002),to3(P(width*.5-.045,.021),hi-.002),.0082,'metal','#a2a29e',9);
      box(e[0],hi+.007,e[1],.06,.023,.019,'metal','#ecebe7',yaw);
    }
    for(const y of [lo-.008,hi+.009]){
      const a=local(...center,yaw,0,.014);
      box(a[0],y,a[1],width+.02,.019,.017,'metal','#c2c2be',yaw);
    }
  }
  function mountWindowHardware(){
    const n=librarySashes.length;
    if(!n)return;
    const make=(g,mat,count,name)=>{
      const mesh=new T.InstancedMesh(g,mat,count);
      mesh.name='琳恩 · '+name;mesh.receiveShadow=true;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.frustumCulled=false;getZone('facade').add(mesh);return mesh;
    };
    const sheet=new T.PlaneGeometry(1,1);
    sheet.setAttribute('color',new T.BufferAttribute(new Float32Array(12).fill(1),3));
    const palette=new T.InstancedBufferAttribute(new Float32Array(n*4),4);
    sheet.setAttribute('lynnTint',palette);
    const panes=make(sheet,mat.skin,n,'活动窗扇'),
      bars=make(protoGeo('box'),mat.metal,n*12,'压条与推拉扣'),
      pins=make(protoGeo('cyl8'),mat.metal,n*7,'不锈钢限位杆');
    panes.renderOrder=4;
    const matrix=new T.Matrix4(),center=V(),s=V(),q=new T.Quaternion(),right=V(1,0,0),up=V(0,1,0),zDir=V(0,0,1);
    const hingeQ=new T.Quaternion(),turn=new T.Quaternion();
    const smooth=(x)=>{x=clamp(x);return x*x*(3-2*x)};
    let still=true;
    function set(i){
      const o=librarySashes[i],{hinge,yaw,width:w,height:h}=o;
      const angle=.493*smooth((o.angle-.274)/.726),handle=PI-1.548*smooth(o.angle/.299);
      o.pitch=angle;o.turn=handle;hingeQ.setFromAxisAngle(up,yaw);turn.copy(hingeQ).multiply(q.setFromAxisAngle(right,angle));
      let b=i*12,c=i*7;
      function item(mesh,j,col,u,v,t,x,y,z,Q=turn){
        center.set(u,v,t).applyQuaternion(turn).add(hinge);
        matrix.compose(center,Q,s.set(x,y,z));mesh.setMatrixAt(j,matrix);
        if(still)mesh.setColorAt(j,color(col));
      }
      function link(A,B,r,col){
        const arm=V().subVectors(B,A),length=arm.length();
        q.setFromUnitVectors(up,arm.normalize());center.copy(A).lerp(B,.5);
        matrix.compose(center,q,s.set(r,length,r));pins.setMatrixAt(c,matrix);
        if(still)pins.setColorAt(c,color(col));
        c++;
      }
      item(panes,i,'#a0b2be',0,-h*.5,0,w-.026,h-.026,1);
      if(still)palette.setXYZW(i,...lightAtPane(hinge.x,hinge.y-h*.5,hinge.z));
      for(const k of [-1,1]){
        item(bars,b++,'#585e5f',k*(w*.5-.012),-h*.5,.003,.017,h-.008,.013);
        item(bars,b++,'#ebebe8',k*(w*.5-.011),-h*.5,.011,.022,h,.022);
        const v=-h*.5+k*(h*.5-.012);
        item(bars,b++,'#585e5f',0,v-k*.006,.003,w-.036,.017,.013);
        item(bars,b++,'#f3f3ee',0,v,.011,w-.034,.024,.022);
        const guide=V(k*(w*.5-.008),-.172,-.009).applyQuaternion(hingeQ).add(hinge);
        const pivot=V(k*(w*.5-.008),-.373,-.009).applyQuaternion(turn).add(hinge);
        const half=guide.clone().lerp(pivot,.61);
        link(guide,half,.0042,'#979b97');link(guide.clone().lerp(pivot,.49),pivot,.0031,'#c2c4c5');
        item(bars,b++,'#c6c8c5',k*(w*.5-.018),-.373,-.009,.021,.016,.015);
      }
      const v=-h+.021;
      item(bars,b++,'#969c98',0,v,.031,.072,.026,.018);
      item(bars,b++,'#e5e5e1',0,v,.042,.064,.022,.016);
      const tip=(d,z)=>V(d*Math.cos(handle),v+d*Math.sin(handle),z).applyQuaternion(turn).add(hinge);
      link(tip(0,.046),tip(0,.089),.0123,'#d2d4d0');
      link(tip(-.009,.09),tip(.122,.09),.01796,'#e0e2e0');
      link(tip(.114,.09),tip(.123,.09),.01832,'#b6bbb9');
      center.copy(tip(.069,.09));
      o.action.pos[0]=baseX+center.x;o.action.pos[1]=ground+center.y;o.action.pos[2]=baseZ+center.z;
    }
    function apply(){
      bars.instanceMatrix.needsUpdate=pins.instanceMatrix.needsUpdate=panes.instanceMatrix.needsUpdate=true;
    }
    for(let i=0;i<n;i++)set(i);
    still=false;apply();
    group.userData.lynnWindows=n;
    mediaTicks.push((dt,camera)=>{
      let changed=false;
      for(let i=0;i<n;i++){
        const pane=librarySashes[i];
        if(pane.motion){
          pane.motion.step(dt);
          if(pane.motion){
            changed=true;set(i);pane.motion.pose(camera);continue;
          }
        }
        if(pane.angle===pane.target)continue;
        pane.angle=clamp(pane.angle+Math.sign(pane.target-pane.angle)*dt/1.174);
        changed=true;set(i);
      }
      if(changed)apply();
    });
  }

  // A reach, the quarter turn and the outward push are three distinct
  // phases. The handle's centre and axis come from the hinge transform on
  // the rendered frame. Release includes the return of the forearm.
  function latchGesture(o,p){
    if(!p?.feet||p.seat||p.fly||p.held||p.bike||p.bus||p.swim||p.pageHand||p.pageHands?.length||p.autoCard?.mesh?.visible)return;
    const axis=V(),Y=V(),reach=V(),eye=V(),axisY=V(0,1,0),side=V(),up=V(),home=V(),F=V();
    const hand={side:1,x:V(),y:V(),S:V(),position:V(),bend:V(),shape:'grip',scale:.952,open:1,shoulder:V()};
    const smooth=v=>{v=clamp(v);return v*v*v*(10+v*(6*v-15))};
    const across=V(Math.cos(o.yaw),0,-Math.sin(o.yaw));
    const original=p.feet.clone(),initial=o.angle;
    const approach=.366,drive=.857,dwell=.026,release=.362,total=approach+drive+dwell+release;
    let time=0;
    function valid(){
      return p.feet.distanceToSquared(original)<.19**2&&!p.fly&&!p.bike&&!p.bus&&!p.swim&&!p.seat&&!p.held&&!p.autoCard?.mesh?.visible;
    }
    function forget(){
      if(p.pageHand===hand)p.pageHand=null;
      o.motion=null;
    }
    const sleeve={shoulder:hand.shoulder};
    fabric.bind(sleeve);
    hand.fitArm=(arm,S,side)=>{
      if(!valid()){arm.visible=false;forget();return}
      sleeve.fitArm(arm,S,side);
    };
    function step(dt){
      if(!valid()||p.pageHand!==hand){forget();return}
      time+=dt;
      if(time>=total){forget();return}
      o.angle=lerp(initial,o.target,clamp((time-approach)/drive));
    }
    function pose(camera){
      if(!camera||!o.motion)return;
      eye.copy(camera.position);side.set(1,0,0).applyAxisAngle(axisY,-p.yaw);
      const rise=smooth(Math.min(time/.306,(total-time)/.302));
      const wrap=smooth(Math.min((time-.215)/.151,(total-time-.198)/.159));
      const c=Math.cos(o.turn),s=Math.sin(o.turn);
      up.copy(axisY).multiplyScalar(Math.cos(o.pitch)).addScaledVector(o.normal,Math.sin(o.pitch));
      axis.copy(across).multiplyScalar(c).addScaledVector(up,s);
      Y.copy(across).multiplyScalar(s).addScaledVector(up,-c);
      const close=smooth(Math.min(time/approach,(total-time)/release));
      const flare=(1-close)*close*4;
      hand.position.fromArray(o.action.pos);
      hand.position.addScaledVector(o.normal,.073*(1-wrap));
      hand.position.addScaledVector(side,.05*flare);
      home.set(.316,-.525,-.224).applyQuaternion(camera.quaternion).add(eye);
      hand.position.lerp(home,1-rise);
      hand.S.copy(eye).addScaledVector(side,.182);hand.S.y-=.206;
      F.crossVectors(axis,Y);
      reach.copy(hand.position).addScaledVector(Y,.03937*hand.scale).addScaledVector(F,-.081*hand.scale).sub(hand.S);
      const d=reach.length();
      hand.shoulder.copy(reach).multiplyScalar(clamp((d-.514)/d,0,.334));
      hand.S.add(hand.shoulder);hand.bend.copy(side).multiplyScalar(.66).addScaledVector(o.normal,.43);hand.bend.y=-.857;
      hand.x.copy(axis);hand.y.copy(Y);
      hand.open=(1-wrap)*(.719-.25*(1-close));
      hand.contact=wrap;hand.progress=time/total;
    }
    const distance=p.feet.clone().addScaledVector(axisY,p.eye).distanceTo(V(...o.action.pos));
    if(distance>(o.target?.625:.826)||distance<.244)return;
    o.motion={step,pose};p.pageHand=hand;
  }

  // Approximate the two sweeps of the surveyed footprint with continuous
  // low-curvature arcs. West and east end walls stay straight.
  const WEST=-44.40, NW=-33.60, EAST=42.55;
  const north=x=>-.002780*x*x+.1577546*x-24.709;
  const south=x=> .001995*x*x+.1284423*x+19.471;
  const west=z=>lerp(NW,WEST,(z-north(NW))/(south(WEST)-north(NW)));
  function arc(fn,x0,x1,spacing=1.8) {
    const N=Math.max(1,Math.ceil(Math.abs(x1-x0)/spacing));
    return Array.from({length:N+1},(_,i)=>{const x=lerp(x0,x1,i/N);return [x,fn(x)];});
  }
  const outline = [...arc(north,NW,EAST),...arc(south,EAST,WEST)];
  function northBay(x0,x1,z1) { return [...arc(north,x0,x1),[x1,z1],[x0,z1]]; }
  function southBay(x0,x1,z0) { return [[x0,z0],[x1,z0],...arc(south,x1,x0)]; }
  const westCourt=rect(-19.7,-13.35,-8.90,-.68);
  const bambooCourt=rect(.55,-10.05,24.75,-.82);
  const pit=rect(-28.85,2.70,-20.45,10.80);
  const liftVoids=[rect(.132,2.598,4.348,4.664),rect(30.432,2.598,33.418,4.664)];
  const stairsA=rect(.08,4.80,3.94,11.25);
  const stairsB=rect(30.38,4.80,34.24,11.25);
  // Fluoropolymer-coated folded aluminium. Each opening is a complete
  // mesh, allowing the face to be cool and the deep sill to retain the
  // softer highlights of the concrete immediately below it.
  // Apparent sky at the metal skin. The court opens above the second
  // level. Accounting for the low treeline is most important under cloud,
  // when the direct shadows of these trees are weak or absent.
  function shoreFinish(m,mode){
    const old=m.onBeforeCompile, uid=m.customProgramCacheKey();
    m.onBeforeCompile=function(s,r){
      old.call(this,s,r);
      s.uniforms.deckBase={value:group.position};
      s.uniforms.deckNight=roomWeather.night;
      s.uniforms.deckCloud=roomWeather.cloud;
      s.uniforms.deckWet=roomWeather.wet;
      let code='';
      if(mode==='frame'||mode==='band'||mode==='pane')code=`
        float nearTrees=max(1.-smoothstep(-22.7,-15.6,p.z),1.-smoothstep(-33.7,-28.6,p.x));
        float sideWalk=1.-smoothstep(-37.46,-32.51,p.x);
        float northLeaf=1.-smoothstep(-21.69,-16.44,p.z);
        float rise=smoothstep(.874,12.51,p.y);
        float opening=smoothstep(-22.,-16.,p.x)*(1.-smoothstep(-6.6,1.,p.x))*northLeaf;
        float sky=.871-(.258+.207*nearTrees+.039*northLeaf)*(1.-rise)+.133*opening;
        
        sky*=.878+.188*sideWalk;
        float shelter=clamp(sky,.161,1.);
        vec3 tone=mix(vec3(.961,1.,.976),vec3(1.036,1.,.958),rise);
        vec3 dewShade=mix(vec3(1.),tone*mix(1.,shelter,skyD),1.-nightD);
        outgoingLight*=dewShade;
      `;
      if(mode==='band')code+=`
        outgoingLight*=mix(.551+.069*smoothstep(4.1,10.3,p.y),.971,nightD);
      `;
      if(mode==='pane')code=`if(!gl_FrontFacing){`+code+`
        float frost=smoothstep(.02,.36,skyD)*(1.-nightD);
        outgoingLight*=mix(1.,.689+.238*rise,frost);
        diffuseColor.a=mix(diffuseColor.a,.964,frost*.53);
      }`;
      if(mode==='boardwalk')code=`
        float west=1.-smoothstep(-37.4,-33.5,p.x);
        float gate=1.-smoothstep(-33.6,-27.4,p.z);
        float endFall=smoothstep(-44.448,-35.33,p.x)*west;
        float gateFall=smoothstep(-42.41,-27.4,p.z)*gate;
        float contact=1.-smoothstep(.004,.123,min(abs(vDewUV.x),abs(vDewUV.x-4.26)));
        float g=clamp(.81-.12*west-.36*endFall-.291*gateFall-.124*contact*(west+gate),.248,.94);
        outgoingLight*=mix(1.,mix(.72,g,skyD),1.-nightD);
      `;
      if(mode==='portal')code=`
        // Depth below the north cantilever and the shorter west porch.
        float front=-.00278*p.x*p.x+.1577546*p.x-24.709;
        float north=smoothstep(-20.36,-19.66,p.x)*(1.-smoothstep(-1.,-.24,p.x))*(1.-smoothstep(-16.6,-13.2,p.z));
        float ledge=-33.60-10.8*(p.z+33.15)/50.60;
        float west=(1.-smoothstep(-31.25,-29.71,p.x))*smoothstep(-17.28,-16.51,p.z)*(1.-smoothstep(-11.57,-10.08,p.z));
        float low=1.-smoothstep(8.36,9.18,p.y);
        float settle=(north*(.367+.271*smoothstep(-.45,4.71,p.z-front))+west*(.403+.358*smoothstep(-.219,4.411,p.x-ledge)))*low;
        outgoingLight*=1.-min(.811,settle)*(.54+.46*skyD)*(1.-.923*nightD);
      `;
      if(mode==='rail')code=`
        outgoingLight*=mix(.406,.861,nightD);
      `;
      if(mode==='boardwalk'){
        s.vertexShader='varying vec2 vDewUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vDewUV=uv;');
        s.fragmentShader='varying vec2 vDewUV;\n'+s.fragmentShader;
      }
      s.fragmentShader=`uniform vec3 deckBase;
        uniform float deckCloud,deckWet,deckNight;
      `+s.fragmentShader.replace('#include <opaque_fragment>',`
        {
          vec3 p=cameraPosition-vViewPosition*mat3(viewMatrix)-deckBase;
          float nightD=clamp(deckNight,0.,1.);
          float skyD=.611+.389*smoothstep(.061,.74,deckCloud);
          `+code+`
        }
        #include <opaque_fragment>
      `);
    };
    m.customProgramCacheKey=()=>uid+'-shore-coating-'+mode;
  }
  const spandrel=standard('spandrel',{roughness:.513,metalness:.204},.028,.057);
  shoreFinish(spandrel,'band');
  shoreFinish(mat.panel,'portal');
  shoreFinish(mat.skin,'pane');
  const frameAl=standard('foldedAluminium',{roughness:.372,metalness:.163},.027,.057);
  {
    const old=frameAl.onBeforeCompile,key=frameAl.customProgramCacheKey();
    frameAl.onBeforeCompile=function(s,r){
      old.call(this,s,r);
      s.vertexShader='varying vec3 alFold;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nalFold=position;');
      s.fragmentShader='varying vec3 alFold;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec3 alFacing=inverseTransformDirection(normal,viewMatrix);
        float alDepth=clamp(alFold.z/.399,.0,1.);
        float alFront=1.-smoothstep(.008,.022,alFold.z);
        float alSill=smoothstep(.4,.91,alFacing.y);
        float alLip=1.-smoothstep(.0,.011,min(abs(abs(alFold.y)-.393),abs(abs(alFold.x)-.475)));
        vec3 alWorld=cameraPosition-vViewPosition*mat3(viewMatrix);
        float alSpa=.5+.5*sin(9.267*alWorld.y+.423*sin(alWorld.x*1.143)+.079*alWorld.z);
        float alRain=.5+.5*cos(24.3*(alWorld.x+.69*alWorld.z)+sin(1.466*alWorld.y));
        // Narrow rain tracks begin below the lip of each panel. Fade
        // sub-pixel streaks with the screen-space size of the extrusion.
        float alSeam=min(abs(.495-abs(alFold.x)),.753*abs(.49-abs(alFold.y)));
        float alPath=1.-smoothstep(.003,.018+min(.1,fwidth(alSeam)),alSeam);
        float alBottom=1.-smoothstep(-.489,-.08,alFold.y);
        float alDirt=(.038+.096*alRain)*alSill*alSill*alDepth+.035*alSpa+.062*alDepth+
                     (.035+.066*alPath)*alRain*alBottom+.126*alPath;
        diffuseColor.rgb*=vec3(.967,.973,.943)*(1.-alDirt);
        float alMask=mix(1.,.671+.092*alSill,1.-alFront);
        float alSun=1.-.357*alDepth*alDepth;
        roughnessFactor=clamp(.432+.123*alDepth+.059*alRain-.081*alLip-.173*deckWet*alSill,.17,.641);
        metalnessFactor=.228-.087*alDepth;
        `).replace('#include <opaque_fragment>',`
          outgoingLight*=mix(alMask*alSun*.396,.875,`+(probeFields?'lynnNight':'0.')+`);
          outgoingLight+=min(reflectedLight.directSpecular,vec3(1.))*alLip*.093;
          outgoingLight+=vec3(.016,.018,.018)*alDepth*(.66+.34*alSill)*(1.-alFront);
          #include <opaque_fragment>`);
    };
    frameAl.customProgramCacheKey=()=>key+'-folded1';
  }
  shoreFinish(frameAl,'frame');
  function panelPrototype(cut) {
    const geo=new T.BufferGeometry(),p=[],n=[],c=[],uv=[],idx=[];
    function panelQuad(a,b,e,d,col,gain=[1,1,1,1]) {
      const norm=normal(a,b,e),k=p.length/3,t=color(col);
      [a,b,e,d].forEach((v,i)=>{const f=gain[i];p.push(...v);n.push(...norm);c.push(t.r*f,t.g*f,t.b*f);uv.push(0,0);});
      idx.push(k,k+1,k+2,k,k+2,k+3);
    }
    // Origin at module centre on the outside surface. Local +Z points
    // inwards. x and y are normalized, reveal depth is in metres.
    const lb=-.474+Math.max(0,cut), rb=.474+Math.min(0,cut), b=-.392, t=.392;
    function frame(z,x0,x1,y0,y1,l,r,lo,hi,col,bright) {
      const A=[x0,y0,z],B=[x1,y0,z],C=[x1,y1,z],D=[x0,y1,z];
      const I=[l,lo,z],J=[r,lo,z],K=[r,hi,z],L=[l,hi,z];
      panelQuad(A,B,J,I,col,[bright,bright,.92,.92]);panelQuad(B,C,K,J,col);
      panelQuad(C,D,L,K,col,[bright,bright,.90,.90]);panelQuad(D,A,I,L,col);
    }
    frame(.008,-.502,.502,-.503,.503,lb,rb,b,t,'#33383d',1);
    frame(0,-.4965,.4965,-.488,.488,lb,rb,b,t,'#f7fafb',1);
    // Folded aluminium box shade, low-E glass set behind the outer frame.
    const back=.399;
    panelQuad([lb,b,0],[rb,b,0],[rb,b,back],[lb,b,back],'#e1e5e6',[1,1,.64,.64]);
    panelQuad([rb,t,0],[lb,t,0],[lb,t,back],[rb,t,back],'#d6dee4',[.8,.8,.48,.48]);
    for(const x of [lb,rb])panelQuad([x,b,0],[x,t,0],[x,t,back],[x,b,back],'#edf0f5',[1,.85,.42,.7]);
    frame(back,lb,rb,b,t,lb+.023,rb-.023,b+.056,t-.056,'#383e40',1);
    frame(.413,-.5,.5,-.5,.5,lb+.022,rb-.022,b+.051,t-.051,'#686f70',1);
    frame(.414,-.4982,.4982,-.496,.496,lb+.007,rb-.007,b+.014,t-.014,'#e7e8e4',1);
    // Sealed inner stop, a thin shadow between the outer cassette and sash.
    frame(.419,lb+.009,rb-.009,b+.020,t-.020,lb+.0215,rb-.0215,b+.047,t-.047,'#dedfda',1);
    frame(.421,lb+.0215,rb-.0215,b+.047,t-.047,lb+.0245,rb-.0245,b+.053,t-.053,'#687075',.94);
    for(const [key,v,s] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(v,s));
    geo.setIndex(idx);geo.computeBoundingSphere();return geo;
  }
  // Side returns and the outermost bays admit less light than the central
  // stacks. Across the two long elevations, aperture widths tighten over
  // several bays and progressively toward the top. Repeat the folded
  // profile at nine widths; the original five silhouettes remain for the
  // horizon model, whose smallest opening is under a pixel at 510 metres.
  const cutVariants=[0,.325,-.325,.492,-.492,.051,-.051,.099,-.099,.145,-.145,.192,-.192,.238,-.238,.285,-.285,.379,-.379,.423,-.423];
  const cutIndex=[0,5,7,9,11,13,15,1,17,19,3];
  for(let i=0;i<cutVariants.length;i++)protos.set('panel'+i,panelPrototype(cutVariants[i]));
  function punchedFacade(name,curve,start,end,sign,voids) {
    const steps=180,positions=[],dist=[0];
    for(let i=0;i<=steps;i++){
      positions.push(curve(lerp(start,end,i/steps)));
      if(i)dist.push(dist[i-1]+len(positions[i],positions[i-1]));
    }
    const total=dist[steps];
    function point(s) {
      let i=clamp((s/total*steps)|0,0,steps-1);
      while(i>0 && dist[i]>s)i--;
      while(i<steps-1 && dist[i+1]<s)i++;
      return mix2(positions[i],positions[i+1],(s-dist[i])/(dist[i+1]-dist[i]));
    }
    function span(s){s=clamp((s-start)/(end-start))*steps;const i=Math.min(steps-1,Math.floor(s));return lerp(dist[i],dist[i+1],s-i);}
    const count=Math.round(total/1.8),module=total/count;
    const bands=[
      [-.34,.28,0],[.28,4.33,6],[4.33,4.78,0],
      [4.78,8.83,6],[8.83,9.28,0],[9.28,15.355,9],[15.355,15.75,0]
    ];
    for(const [y0,y1,nrow] of bands) {
      const yc=(y0+y1)*.5;
      let spans=[[0,total]];
      for(const [u,v,from,to] of voids) {
        if(yc<from||yc>=to)continue;
        const l=span(u), r=span(v);
        spans=spans.flatMap(([a,b])=>r<=a||l>=b?[[a,b]]:[[a,l],[r,b]].filter(([x,y])=>y-x>.05));
      }
      for(const [first,last] of spans) {
        // Smooth collision wall instead of catching on the individual fins.
        const pieces=Math.ceil((last-first)/4);
        for(let i=0;i<pieces;i++){
          const a=point(lerp(first,last,i/pieces)),b=point(lerp(first,last,(i+1)/pieces));
          const N=left(unit(a,b)); cwall(offset(a,N,.21*sign),offset(b,N,.21*sign),y0,y1,.42);
        }
        if(!nrow){
          for(let t=0;t<pieces;t++)facadeTile(point(lerp(first,last,t/pieces)),point(lerp(first,last,(t+1)/pieces)),y0,y1,7,'#f0f1f1');
          const n=Math.ceil((last-first)/module);
          for(let j=0;j<n;j++){
            const a=point(lerp(first,last,j/n)),b=point(lerp(first,last,(j+1)/n));
            const nn=left(unit(a,b)),p=offset(a,nn,sign*.185),q=offset(b,nn,sign*.185);
            strip(p,q,y0,y1,.374,'spandrel',tint('#c5cbca',rand(.88,1.026)));
            const back=offset(a,nn,sign*.008);
            box(back[0],yc,back[1],.014,y1-y0,.037,'aluminium','#596064',rot(a,b));
            if(y0>0){
              strip(a,b,y0+.041,y0+.074,.049,'spandrel','#7d807e');
              strip(a,b,y1-.046,y1-.016,.052,'spandrel','#c7cbcb');
            }
          }
          continue;
        }
        for(let row=0;row<nrow;row++){
          const y=y0+(row+.5)*.675;
          let s=first;
          if(row%2)s-=module*.5;
          let col=0;
          for(;s<last-.002;s+=module,col++) {
            const s0=Math.max(first,s),s1=Math.min(last,s+module);
            let a=point(s0),b=point(s1);
            if(sign<0){const p=b;b=a;a=p;}
            const mid=mix2(a,b,.5), D=len(a,b), n=left(unit(a,b)), u=unit(a,b),yaw=rot(a,b);
            if(D<.52){facadeTile(a,b,y-.3375,y+.3375,7);const cm=offset(mid,n,.19);box(cm[0],y,cm[1],D+.004,.676,.39,'spandrel','#d1d7d8',yaw);continue;}
            const sideWall=name==='east'||name==='west', flank=(s0<.21*total||s0>.81*total);
            let variant=0;
            if(sideWall || flank ){
              variant=(s<total*.5?1:2) + (sideWall && ((s<total*.33)||(s>total*.77))?2:0);
            }
            if(!sideWall&&D>=1.10){
              const u=(s0+s1)*.5/total;
              const outward=Math.abs(u-.5)*2;
              const high=clamp((y-9.25)/6.2);
              const end=clamp((outward-.26)*1.508);
              const shoulder=end*end*(3.-2.*end);
              const gain=1.04+1.68*high+3.05*shoulder+1.83*Math.pow(outward,3.);
              const index=clamp(Math.floor(gain+.51),1,10);
              variant=cutIndex[index]+(u>.5?1:0);
            }
            if(D<1.1)variant=0;
            const shift=cutVariants[variant];
            const skyline=Math.abs(shift)<.153?0:Math.abs(shift)>.405?(shift>0?3:4):(shift>0?1:2);
            // Occasional opaque mechanical panels and top-hung vent windows.
            const shadePass=(name==='south'&&mid[0]<-21&&y<8.33)||(name==='west'&&mid[1]>-10&&y<4.5);
            const vent=(row===nrow-1&&(col%13===4||col%17===7))&&!shadePass;
            const opens=(!vent && row===2 && (col%8===1||col%12===8) && !shadePass && D>1.5);
            stamp('panel'+variant,'foldedAluminium',tint('#e7ecea',rand(.90,1.016)),mid[0],y,mid[1],D+.003,.675,1,yaw);
            facadeTile(a,b,y-.3375,y+.3375,shadePass?6:(vent?5:skyline));
            if(shadePass){
              const f=offset(a,n,.401),g=offset(b,n,.401);
              sheet(f,g,y-.258,y+.258,'metal','#727b80');
              continue;
            }
            const leftBound=D*(-.455 + Math.max(0,shift));
            const rightBound=D*(.455 + Math.min(0,shift));
            const a1=offset(mid,u,leftBound),b1=offset(mid,u,rightBound);
            const lo=y-.233,hi=y+.233;
            const l=offset(a1,n,.406),r=offset(b1,n,.406);
            if(vent || (name==='east'&&mid[1]>2&&mid[1]<10&&y<8.3&&row!==1&&variant===0)){
              sheet(l,r,lo,hi,'metal','#858988');
              for(let j=0;j<7;j++)strip(l,r,lo+.04+.061*j,lo+.067+.061*j,.064,'metal','#abb0b3');
            } else {
              const glassTint=opens?'#8ea7b3':pick(['#9cb4c3','#8ea6b0','#8d9faa','#8298aa','#adc3c9']);
              const accessible=(y>4.50&&name!=='west')||(name==='north'&&mid[0]>1.6);
              const sash=accessible&&row===2&&D>1.47&&
                (opens||col%3===1||name==='south'&&mid[0]>28&&y>9);
              if(sash)addVentWindow(l,r,lo,hi,opens);
              else if(opens){
                const e=offset(l,n,-.21),f=offset(r,n,-.21);
                windowRain.wall(l,r,lo,hi,{face:-1,angle:()=>.464,stile:.044,bar:.04,lip:.392,efficiency:.621});
                quad('skin',glassTint,to3(e,lo+.045),to3(f,lo+.045),to3(r,hi),to3(l,hi));
                strip(e,f,lo+.035,lo+.058,.029,'metal','#434d53');
                for(const [a2,b2] of [[e,l],[f,r]])beam(to3(a2,lo+.045),to3(b2,hi),.022,.027,'metal','#4b545b');
              }else{
                windowRain.wall(l,r,lo,hi,{face:-1,stile:.026,bar:.025,lip:.392,efficiency:.621});
                sheet(l,r,lo,hi,'skin',glassTint,undefined,[.93,.93,.74,.74]);
              }
            }
          }
        }
      }
    }
  }
  function facade() {
    punchedFacade('north',x=>[x,north(x)],NW,EAST,1,[[-19.70,-8.9,-1,4.33],[-19.70,-.95,4.33,8.83]]);
    punchedFacade('south',x=>[x,south(x)],WEST,EAST,-1,[[-19.7,-8.90,-1,8.83],[31.65,33.55,-1,4.33]]);
    punchedFacade('east',z=>[EAST,z],north(EAST),south(EAST),1,[[-10.05,-.82,-1,8.83],[-20.2,-15.1,-1,4.33]]);
    punchedFacade('west',z=>[west(z),z],north(NW),south(WEST),-1,[[-16.4,-11.2,-1,4.33],[-6.7,14.9,4.33,8.83]]);
    for(const p of [[NW,north(NW)],[EAST,north(EAST)],[WEST,south(WEST)],[EAST,south(EAST)]]) {
      box(p[0],7.7,p[1],.096,16.08,.096,'aluminium','#dbe0df');
    }
  }

  // A local bilingual signage atlas. Static lettering is drawn once so there
  // is no dependency on a web font or on a network request at runtime.
  const atlas=canvas(2048,2048),labels=new Map(),atlasSize=2048;
  const cjk='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei","Arial Unicode MS",sans-serif';
  let labelX=3,labelY=3,labelRow=0;
  const labelSkyline=new Uint16Array(atlasSize).fill(3);
  const labelMat=standard('label',{map:map(atlas),side:T.FrontSide,roughness:.63,alphaTest:.39},.28,.5);
  function decal(id,w,h,draw) {
    if(labels.has(id))return labels.get(id);
    w=Math.round(w);h=Math.round(h);
    // Allocate a contiguous span with the lowest top edge, leaving gutter for mipmaps.
    labelY=atlasSize;
    for(let u=3;u+w+3<=atlasSize;){
      let highest=0,at=u;
      for(let i=u;i<Math.min(u+w+5,atlasSize);i++)if(labelSkyline[i]>=highest){
        highest=labelSkyline[i];at=i;
        if(highest>=labelY)break;
      }
      if(highest<labelY){labelY=highest;labelX=u;if(highest===3)break;}
      u=at+1;
    }
    if(labelY+h+2>atlasSize)throw Error('Lynn sign atlas full at '+id);
    if(atlas){
      atlas.save(); atlas.translate(labelX,labelY); atlas.beginPath();atlas.rect(0,0,w,h);atlas.clip();
      draw(atlas,w,h);atlas.restore();
    }
    const l=(labelX+.45)/atlasSize,r=(labelX+w-.45)/atlasSize;
    const bot=1-(labelY+h-.45)/atlasSize,top=1-(labelY+.45)/atlasSize;
    labelSkyline.fill(labelY+h+5,labelX,labelX+w+5);
    labelRow=Math.max(labelRow,labelY+h);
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
  function guide(x,y,z,w,h,yaw) {
    const uv=decal('building-guide',620,337,(c,s,t)=>{
      paintRect(c,'#283335',0,0,s,t);
      c.font='700 20px '+cjk;c.fillStyle='#fff';c.fillText('琳恩图书馆     LYNN LIBRARY',20,32);
      c.font='400 12px '+cjk;c.fillText('楼层索引   DIRECTORY',468,28);
      const captions=[['服务台','安静学习区','思库推荐','协作学习区','报刊阅览区'],['阅览区','电脑区','数字媒体空间','视听资料','自助还书'],['开架阅览区','讨论间','培训教室','特藏室','展览区']];
      for(let i=0;i<3;i++){
        c.save(); c.translate(16+198*i,47);paintRect(c,'#f3f0eb',0,0,192,273);
        c.fillStyle='#364a47'; c.font='700 25px '+cjk;c.fillText((i+1)+' F',10,29);
        c.save();c.translate(97,92);c.scale(1.9,1.9);
        c.fillStyle=['#b6d4d5','#e6ba8b','#b7d0ab'][i];
        c.beginPath();for(const [a,b] of outline)c.lineTo(a,b);c.closePath();c.fill();
        paintRect(c,'#fcfaf5',.55,-10,24,9.2);paintRect(c,'#fcfaf5',-19.7,-13.3,10.8,12.6);
        if(i<2)paintRect(c,'#fcfaf5',-19.7,-26.3,10.8,44);
        for(let k=0;k<9;k++)paintRect(c,'#728a84',2.5*k+2,-19.5,1,7);
        paintRect(c,'#70858d',6,3,11,8);
        if(i===0)dot(c,'#e1442e',-9,2,1.6);
        c.restore();line(c,'#bec8c6',10,160,177,160,1);
        c.font='500 13px '+cjk;c.fillStyle='#334547';
        captions[i].forEach((v,j)=>c.fillText('0'+(j+1)+'    '+v,12,183+j*19));
        c.restore();
      }
    });
    box(x,y,z,w+.067,h+.064,.06,'metal','#4b4e51',yaw);
    const p=local(x,z,yaw,0,.033);
    atlasPlane(p[0],y,p[1],w,h,yaw,uv);
  }

  // Expanded stainless-steel guard panels on the entry bridges. Perforations
  // are analytic at walking distance, blending into their area average
  // at long range. The narrow horizontal bands remain readable at 4K.
  const canopyMesh=standard('canopyMesh',{transparent:true,depthWrite:false,roughness:.471,metalness:.317,forceSinglePass:true},.023,.054);
  {
    const old=canopyMesh.onBeforeCompile,uid=canopyMesh.customProgramCacheKey();
    canopyMesh.onBeforeCompile=function(s,r){
      old.call(this,s,r);
      s.vertexShader='varying vec2 railCoordinate;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n railCoordinate=uv;');
      s.fragmentShader='varying vec2 railCoordinate;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        // Dark, expanded stainless wire seen on the west and north ramps.
        // The two wire directions alternately pass over and under each
        // other. Average their covered area smoothly at the pixel footprint.
        vec2 rm=railCoordinate*vec2(32.,39.);
        vec2 rf=max(fwidth(rm),vec2(.001));
        vec2 turn=fract(rm+.5)-.5;
        vec2 radius=vec2(.148,.187);
        vec2 raw=1.-smoothstep(radius-.47*min(vec2(.406),rf),radius+.47*min(vec2(.406),rf),abs(turn));
        vec2 thread=mix(raw,2.*radius,smoothstep(vec2(.263),vec2(.995),rf));
        float steel=thread.x+thread.y-thread.x*thread.y;
        float face=clamp(abs(dot(normal,normalize(vViewPosition))),.154,1.);
        float edge=1.-smoothstep(.21,.82,face);
        float weave=step(.5,fract(dot(floor(rm+.5),vec2(.5))));
        float crown=mix(turn.x,turn.y,mix(thread.y*(1.-thread.x),thread.y,weave));
        float lobe=1.-smoothstep(.012,.167,abs(crown));
        float sharp=1.-smoothstep(.15,.916,max(rf.x,rf.y));
        diffuseColor.a=clamp(mix(steel,.923,edge*.612)+.128*(1.-steel),.034,.993);
        diffuseColor.rgb*=mix(.793,.533+.548*lobe,sharp);
        roughnessFactor=.506-.193*sharp*lobe-.087*deckWet;
        metalnessFactor=.401;
        `);
    };
    canopyMesh.customProgramCacheKey=()=>uid+'-bridge-mesh3';
  }
  shoreFinish(canopyMesh,'rail');
  function flagRailing(a,b,yA,yB=yA,h=1.09,{solid=true,posts=true,rail=true}={}) {
    const L=len(a,b); if(L<.02)return;
    const bottom=.035;
    const outdoor=a[1]< -25.95||b[1]< -26.164||a[1]>20.5||b[1]>20.5||a[0]< -33.645||b[0]< -33.645;
    const eastPanel=a[1]>24.5&&a[0]>25.6&&a[0]<34.5;
    const railColor=eastPanel?'#a8b1b3':outdoor?'#8a8c86':'#d0d3d4';
    quad(outdoor?'canopyMesh':'mesh',railColor,to3(a,yA+bottom),to3(b,yB+bottom),to3(b,yB+h),to3(a,yA+h),
      [[0,yA+bottom],[L,yB+bottom],[L,yB+h],[0,yA+h]],[.76,.76,1,1]);
    if(eastPanel){
      beam(to3(a,yA+.086),to3(b,yB+.086),.034,.022,'metal','#737d7f');
    }else if(outdoor){
      for(let u of [.279,.529,.785]){
        beam(to3(a,yA+u),to3(b,yB+u),.009,.011,'metal','#4b4c47');
      }
      beam(to3(a,yA+.076),to3(b,yB+.076),.061,.034,'metal','#777a79');
    }
    if(rail)beam(to3(a,yA+h),to3(b,yB+h),.045,.055,'metal',outdoor?'#686961':'#c4c9cc');
    beam(to3(a,yA+.038),to3(b,yB+.038),.067,.041,'metal','#9d9fa1');
    if(posts){
      const count=Math.max(1,Math.round(L/1.8));
      for(let i=0;i<=count;i++){
        const p=mix2(a,b,i/count), y=lerp(yA,yB,i/count);
        box(p[0],y+h*.5,p[1],.04,h,.048,'metal',outdoor?'#5b605d':'#b7bdbf',rot(a,b));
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
      quad(key,col,to3(al,yA),to3(bl,yB),to3(br,yB),to3(ar,yA),key==='boardwalk'?[[0,0],[0,L],[widthEnd,L],[w,0]]:[[0,0],[L,0],[L,widthEnd],[0,w]]);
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
    if(key==='courtGlass'){
      const c=mix2(a,b,.5);
      const garden=[westCourt,bambooCourt].find(([l,,r])=>c[0]>l[0]-.071&&c[0]<r[0]+.075&&c[1]>l[1]-.079&&c[1]<r[1]+.08);
      if(garden){
        const [l,,r]=garden,center=mix2(l,r,.5),normal=left(unit(a,b));
        const side=(center[0]-c[0])*normal[0]+(center[1]-c[1])*normal[1];
        windowRain.wall(a,b,y0+kick,y1,{bays:n,bars:Array.from({length:rows-1},(_,i)=>lerp(y0,y1,(i+1)/rows)),stile:thick,bar:.062,face:Math.sign(side)||1,lip:.097,court:true,efficiency:.439});
      }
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
    const leafWidth=L*(options.single?1:.5)-(options.timber?.0045:.019);
    function getDoorMaterial(glass) {
      const key=glass?'glass':options.single?'coffee':'aluminium';
      if(options.timber)return glass?mat.oakLeaf:mat.blackLeaf;
      if(!doorMats[key]){
        const m=new T.MeshStandardMaterial(glass?{
          color:'#889fa9',metalness:.12,roughness:.15,transparent:true,opacity:.37,depthWrite:false
        }:{color:options.single?'#514641':'#adb0b0',metalness:.57,roughness:.25});
        m.name='Lynn · door '+key; doorMats[key]=m;materials.add(m);
        lightMaterial(m,glass?'glass':'metal',glass?.075:.229,glass?.193:.332);
      }
      return doorMats[key];
    }
    const cube=protoGeo('box');
    for(const direction of (options.single?[options.side??-1]:[1,-1])){
      const pivot=new T.Group();
      pivot.name=options.single?label:label+(direction===1?' · 左扇':' · 右扇');
      holder.add(pivot);
      pivot.position.x=-direction*L*.5;
      const center=direction*leafWidth*.5;
      const pane=new T.Mesh(cube,getDoorMaterial(true));
      if(options.timber){
        pane.scale.set(leafWidth-.001,h-.012,.055);pane.position.set(center,h*.5,0);
        pane.receiveShadow=true;pane.castShadow=true;
      } else {
        pane.scale.set(leafWidth-.041,h-.016,.023);pane.position.set(center,h*.5,0);pane.renderOrder=3;
      }
      pivot.add(pane);
      const elements=[];
      const add=(x,y,z,w,h,d)=>elements.push([x,y,z,w,h,d]);
      if(options.timber){
        add(direction*.012,h*.5,0,.021,h,.068);
        add(center,.063,0,leafWidth,.116,.058);
        add(center,h-.028,0,leafWidth,.048,.057);
        if(options.lever){
          for(const side of [-1,1]){
            add(direction*(leafWidth-.104),1.013,side*.035,.058,.161,.015);
            add(direction*(leafWidth-.104),1.052,side*.066,.034,.032,.067);
            add(direction*(leafWidth-.173),1.054,side*.095,.165,.025,.031);
            add(direction*(leafWidth-.104),.982,side*.052,.018,.037,.022);
          }
        } else for(const side of [-1,1]){
          add(direction*(leafWidth-.113),1.036,side*.071,.024,.396,.026);
          for(const dy of [.854,1.211])add(direction*(leafWidth-.113),dy,side*.049,.029,.028,.054);
          add(direction*(leafWidth-.113),1.036,side*.031,.061,.43,.009);
        }
      } else {
      const style=label==='涵泳图书馆大门'?'hy':label==='琳恩图书馆正门'?'ly':'room';
      for(const x of [direction*.014,direction*(leafWidth-.014)])add(x,h*.5,0,style==='hy'?.021:.033,h,.046);
      for(const dy of [.062,h-.043])add(center,dy,0,leafWidth,dy<1?.102:.08,.047);
      glassPulls(T,pivot,protoGeo('cyl16'),pullMetal,direction,leafWidth,h,style,add);
      if(style==='room')add(center,1.195,0,leafWidth,.026,.029);
      if(style==='hy'){
        add(.19*direction,h-.112,0,.286,.051,.059);
        add(.34*direction,h-.144,0,.34,.013,.029);
      }
      }
      const frame=new T.InstancedMesh(cube,getDoorMaterial(false),elements.length);
      for(let i=0;i<elements.length;i++){
        const [x,y,z,w,hh,d]=elements[i];matrix.makeScale(w,hh,d);matrix.setPosition(x,y,z);
        frame.setMatrixAt(i,matrix);
      }
      frame.castShadow=true;frame.receiveShadow=true;pivot.add(frame);
      doors.push({pivot,angle:direction*(options.angle??PI*.473),size:[leafWidth,h,.068],offset:[center,h*.5,0],label});
    }
    if(options.single)return;
    const [left,right]=doors.slice(-2);left.mate=right;right.mate=left;
  }
  function glassDoor(a,b,y0,y1,center,width,label,opts={}) {
    const D=len(a,b),l=mix2(a,b,(center-width*.5)/D),r=mix2(a,b,(center+width*.5)/D);
    const h=opts.height??2.5;
    glassPartition(a,l,y0,y1,opts);glassPartition(r,b,y0,y1,opts);
    if(y1-y0>h+.03)glassPartition(l,r,y0+h,y1,{...opts,rows:1,kick:.044,solid:false});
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

  const courtWalk=[
    [-19.70,-15.28],[-8.89,-14.25],[-8.90,north(-8.90)],[-.95,north(-.95)],
    [-.95,-16.45],[6.25,-11.18],[17.8,-4.20],[24.75,-6.30],[24.75,-10.05],[33.65,-10.05],
    [33.65,-.82],[16.50,-.82],[3.48,-9.18],[-5.80,-10.05],[-8.90,-.82],[-8.90,18.30],
    [-11.90,18.30],[-11.90,-.82],[-8.92,-11.02],[-19.70,-11.90]
  ];
  const sawlights=[
    [[-28.9,-.3],[-28.9,-8.2],[-36.8,-.3]],
    [[-8.8,-13.64],[-8.8,-21.25],[-16.48,-13.64]],
    [[8.10,-13.24],[8.10,-20.85],[.22,-13.24]],
    [[16.89,-13.48],[16.89,-21.15],[24.65,-13.48]],
    [[25.25,-10.28],[25.25,-2.19],[33.14,-10.28]],
    [[16.9,13.53],[16.9,21.4],[24.46,13.53]],
    [[-8.47,2.48],[-8.47,10.56],[-.4,2.48]],
    [[-20.47,2.44],[-20.47,10.65],[-28.58,2.44]]
  ];
  function buildingSlabs() {
    // Open public ground level. All interior finish strips are a few
    // millimetres above the structural slab, clear of the bridge ramps.
    slab(outline,0,.318,'floor','#6f6d6b','stone','#686767',[],true,'aluminium','#b7b8b7');
    for(const p of [arc(north,NW,EAST),arc(south,WEST,EAST)]) {
      for(let i=1;i<p.length;i++) {
        const a=p[i-1],b=p[i];
        const sign=p[0][1]<0?1:-1;
        if((sign===1&&a[0]>-19.8&&a[0]<-.9)||(sign===-1&&a[0]>-19.7&&a[0]<-8.9))continue;
        const m=[0,.62*sign];
        strip(plus(a,m),plus(b,m),-.91,-.29,.23,'stone','#3c3937');
      }
    }
    // First-floor reading wing and the west book bar.
    flat([...arc(north,-.95,EAST),[EAST,12.93],[-8.9,12.93],[-8.9,-23.9],[-.95,-23.9]],
      .005,'carpet',CARPET,[bambooCourt]);
    flat([...arc(north,NW,-19.70),[-19.7,-20.02],[west(-20.02),-20.02]],.007,'cafeFloor','#b8ae9f');
    // Second level around the double-height halls, a hanging access bridge,
    // then the eastern reading room and the quiet north wing.
    const bookStair=rect(-24.90,-21.62,-22.12,-16.3);
    const halls=rect(-34.60,-11.08,-19.77,12.53);
    slab([...arc(north,NW,-19.70),[-19.70,-20.02],...arc(south,-19.70,WEST)],F2,.54,
      'floor','#8a8681','panel',TERRACOTTA,[bookStair,halls]);
    slab([...arc(north,-.95,EAST),[EAST,-10.05],[8.08,-10.05],[6.25,-11.18],[-.95,-16.45]],F2,.57,
      'tiles','#909090','ceiling',PAINT);
    const lobbyVoid=rect(-8.35,-.12,-.45,4.23);
    slab(southBay(-8.90,EAST,-.82),F2,.59,'tiles','#95928e','ceiling',PAINT,[stairsA,stairsB,lobbyVoid,...liftVoids]);
    // Two end returns are part of the exterior blades above the lecture deck.
    slab(courtWalk,F2,.39,'floor','#807d7a','stone','#aea9a3',[],true,'metal','#a0a19e');
    flat(bambooCourt,.011,'pebbles','#e7e5dc');
    // Third floor passes over the public corridors and leaves two open courts.
    const cutouts=[westCourt,bambooCourt,stairsA,stairsB,pit,...liftVoids];
    slab(outline,F3,.636,'tiles','#98948f','panel',TERRACOTTA,cutouts);
    const ceiling=F3-.641;
    flat([...arc(north,-.95,EAST),[EAST,-10.05],[8.08,-10.05],[6.25,-11.18],[-.95,-16.45]],
      ceiling,'acoustic','#dddcd8',[],false,true);
    flat(southBay(-8.9,EAST,-.82),ceiling,'acoustic','#eceae6',[stairsA,stairsB,...liftVoids],false,true);
    flat([...arc(north,NW,-19.70),[-19.70,-20.02],[west(-20.02),-20.02]],
      ceiling,'acoustic','#e4e1dd',[],false,true);
    for(const [a,b] of [[[-8.35,-.12],[-.45,-.12]],[[-.45,-.12],[-.45,4.23]],[[-.45,4.23],[-8.35,4.23]],[[-8.35,4.23],[-8.35,-.12]]]){
      flagRailing(a,b,F2);
      strip(a,b,F2-.72,F2,.095,'inside','#f3f3f0');
    }
    // Opaque reveals of sloping overhead walls.
    for(const pair of [[[-19.70,south(-19.70)],[-8.90,south(-8.90)]],[[-19.70,north(-19.70)],[-.95,north(-.95)]],[[EAST,-10.05],[EAST,-.82]]]){
      strip(...pair,8.348,8.837,.355,'metal','#b9babb');
    }
    // The glazed shopfront and high grille above it are built by cafeEntrance().
    strip([-.95,north(-.95)],[-.95,-16.45],0,8.85,.235,'panel',TERRACOTTA,true);
  }
  function roofAssembly() {
    slab(outline,15.59,1.19,'ceiling','#dcdedc','plenum','#e8e9e3',[westCourt,bambooCourt,...sawlights],
      true,'inside','#f4f3ec');
    for(const hole of [westCourt,bambooCourt]){
      for(let i=0;i<hole.length;i++){
        const a=hole[i],b=hole[(i+1)%hole.length];
        strip(a,b,15.57,15.76,.22,'aluminium','#dfe1de');
      }
    }
    for(let i=0;i<sawlights.length;i++) {
      const [a,b,c]=sawlights[i]; const low=15.61,high=17.28;
      tri('aluminium','#e1e3e0',to3(a,high),to3(b,high),to3(c,low));
      tri('inside','#f9f8f1',to3(a,high-.126),to3(b,high-.126),to3(c,low-.11));
      glassPartition(a,b,low,high,{spacing:1.91,key:'courtGlass',col:'#a9c5cc',kick:.028});
      for(const p of [a,b]){
        tri('aluminium','#d0d4d4',to3(p,high),to3(p,low-.10),to3(c,low-.10));
        beam(to3(p,high),to3(c,low),.123,.109,'metal','#b2b5b5');
        beam(to3(p,14.53),to3(c,14.53),.045,.068,'metal','#858b8c');
      }
      beam(to3(a,high),to3(b,high),.16,.135,'aluminium','#dadae2');
      for(const [p,q] of [[a,b],[b,c],[c,a]]) {
        strip(p,q,15.59,15.65,.08,'metal','#9ca0a1');
        strip(p,q,14.37,14.415,.071,'metal','#d9dbda');
      }
    }
    // Screened ventilation courts visible on oblique aerial views.
    for(const [x,z,w,d,n] of [[10.75,6.86,12.4,8.29,5],[-36.42,6.88,5.03,6.75,2]]) {
      box(x,15.61,z,w,.05,d,'stone','#a7aaab');
      const shape=rect(x-w*.5,z-d*.5,x+w*.5,z+d*.5);
      for(let i=0;i<4;i++){
        const a=shape[i],b=shape[(i+1)%4];
        strip(a,b,15.61,16.43,.097,'aluminium','#dcdfde');
        for(let j=0;j<6;j++)strip(a,b,15.68+j*.123,15.713+j*.123,.14,'metal','#b3b7b7');
      }
      for(let i=0;i<n;i++)for(const dir of [-1,1]) {
        const cx=x+w*((i+.5)/n-.5),cz=z+dir*1.65;
        box(cx,16.01,cz,1.38,.85,1.82,'metal','#d8d8d6');
        cylinder(cx,16.449,cz,.53,.07,'metal','#797f7f');
        cylinder(cx,16.49,cz,.15,.028,'metal','#9a9da0');
        for(let k=0;k<3;k++)box(cx,16.491,cz,1.03,.015,.055,'metal','#bcbebe',k*PI/3);
      }
    }
    for(const x of [-31,-19,0,8,18,27,37]) {
      const z=north(x)+1.52;
      box(x,15.611,z,.54,.051,.54,'metal','#a8a9a9');
    }
  }
  function structuralGrid() {
    const regular=[-28.8,-20.4,-8.4,0,8.4,16.8,25.2,33.6,41.7];
    const rows=[-21.6,-10.8,0,10.8];
    for(const x of regular)for(let j=0;j<rows.length;j++){
      const z=rows[j];
      if(x===-28.8&&z===0)continue;
      if(x===-8.4&&z===-21.6)continue;
      if(x===0&&z===10.8)continue;
      if((x===8.4||x===16.8)&&(z===0||z===10.8))continue;
      if(x===33.6&&z===10.8)continue;
      const high=y0=>y0===0?F2:y0===F2?F3:HIGH;
      for(const h of [0,F2,F3]){
        if(h<F3&&((x===-20.4&&z>=-10.8&&z<=10.8)||(x===-28.8&&z>=-10.8)))continue;
        if(h===F2&&x===-8.4&&z===-10.8)continue;
        if(h===0 && x===-8.4&&z===0)continue;
        // The north end of the ground-floor bookcase doubles as the
        // boxed pier. Keep the bay facing the bamboo court open here.
        if(h===0&&x===0&&z===-10.8)continue;
        if(h===F2 && z===0&&x===0)continue;
        if(h===F3&&x===-28.8&&z===10.8)continue;
        if(x===-8.4&&j===3&&h===0)continue;
        roundColumn(x,z,h,high(h),h===F3?.30:.34,h===0&&x>=-8.4&&x<34?'oak':'inside',h===0&&x>=-8.4&&x<34?'#daba83':'#eeefeb');
      }
    }
    for (const [x,z] of [[-31.25,-30.85],[-33.5,-21.9],[-36.0,-10.8],[-38.3,0],[-40.6,10.8],[-41.8,16.3],
      [-8.4,-24.15],[0,-22.9],[8.4,-22.14],[16.8,-21.61],[25.2,-21.2],[33.6,-21.4],[41.7,-22.2],
      [-28.8,16.55],[-20.4,16.7],[-8.4,17.15],[0,18.25],[8.4,19.45],[16.8,20.95],[25.2,22.85],[33.6,24.63],[41.65,27.28]]){
      if(x>-10 && z<0)continue;
      roundColumn(x,z,0,F3,.29,'inside','#efeee9');
      roundColumn(x,z,F3,HIGH,.28,'inside',PAINT);
    }
    roundColumn(10.29,-5.09,0,F2-.36,.40,'stone','#eee9df');
    roundColumn(-8.20,-23.50,0,8.35,.37,'inside','#e8e9e4');
  }

  // The third-floor section shows the roof slab at roughly +14.40, with
  // a second line 3.8–3.9 m above the reading floor. The perforated panels
  // are suspended from this slab. They are cut around the roof lanterns.
  const CANOPY=12.887;
  function ceilingFinish(kind) {
    const canvasSize=768,c=canvas(canvasSize,canvasSize);
    if(!c)return null;
    const old=seed;seed=278031;
    const N=canvasSize;
    if(kind==='plenum') {
      paintRect(c,'#aeaba3',0,0,N,N);
      for(let z=0;z<N;z+=N/2){
        for(let j=0;j<27;j++){
          const x=rand(0,N-80),y=z+rand(0,N/2-60),w=rand(32,124),h=rand(13,97);
          paintRect(c,'rgba(62,55,42,.25)',x-5,y+6,w+6,h+4);
          paintRect(c,pick(['#bcbeb9','#c9c8c4','#b1b1ac','#9c9e99']),x,y,w,h);
        }
        for(const x of [10,279,611]){
          const w=x===279?97:35;
          const g=c.createLinearGradient(x,0,x+w,0);
          g.addColorStop(0,'#969a98');g.addColorStop(.12,'#d1d1cb');g.addColorStop(.82,'#e0dfd6');g.addColorStop(1,'#767774');
          paintRect(c,'#686e68',x-9,z,w+13,N/2);paintRect(c,g,x,z,w,N/2);
          for(let y=z+10;y<z+N/2;y+=130)paintRect(c,'#626562',x-3,y,w+6,5);
        }
        for(let y=z+56;y<z+96;y+=8)paintRect(c,'#824f42',0,y,N,4.2);
        paintRect(c,'#55554eaa',0,z+133,N,26);
        paintRect(c,'#c3c4c1',0,z+124,N,25);
        paintRect(c,'#ededed',0,z+124,N,4);
      }
      noise(c,12);
    } else {
      paintRect(c,'rgba(206,208,209,.92)',0,0,N,N);
      c.globalCompositeOperation='destination-out';
      for(let y=0;y<N;y+=4)for(let x=0;x<N;x+=5) {
        const sx=x+(y%8===0?2:0);
        dot(c,'rgba(0,0,0,.92)',sx,y,1.682);
      }
      c.globalCompositeOperation='source-over';
      for(let x=0;x<N;x+=N/4){
        paintRect(c,'#9c9f9f',x,0,2.3,N);
        paintRect(c,'#d7d9d6',x+2.3,0,1.67,N);
      }
      for(let y=0;y<N;y+=N/3){
        paintRect(c,'#868988',0,y,N,2);
        paintRect(c,'#c2c1be',0,y+2.2,N,1);
        for(let x=0;x<N;x+=N/4)dot(c,'#8b8a88',x+5,y+5,1.84);
      }
    }
    seed=old;
    return map(c,4.2,5.4);
  }
  standard('plenum',{map:ceilingFinish('plenum'),roughness:.78},.14,.31);
  standard('perforations',{map:ceilingFinish('perforations'),roughness:.56,metalness:.24,transparent:true,depthWrite:false,forceSinglePass:true,side:T.FrontSide},.28,.4);
  standard('slot',{roughness:.8},.15,2.15);
  function suspendedCeiling(){
    const holes=[westCourt,bambooCourt,...sawlights];
    flat(outline,CANOPY,'perforations','#e4e4e4',holes,false,true);
    for(const hole of holes){
      for(let i=0;i<hole.length;i++){
        const a=hole[i],b=hole[(i+1)%hole.length],D=len(a,b);
        strip(a,b,CANOPY-.008,14.406,.073,'inside','#fcfcfa');
        strip(a,b,CANOPY-.032,CANOPY+.036,.124,'inside','#f3f3f2');
        if(hole.length>3)continue;
        // Recessed electrical track along the light scoop. Reflected light
        // falls on the bookcase and the white perimeter of each aperture.
        strip(a,b,CANOPY+.041,CANOPY+.114,.117,'metal','#32332f');
        const count=Math.max(1,Math.round(D/2.22));
        for(let j=0;j<count;j++){
          const p=mix2(a,b,(.5+j)/count);
          cylinder(p[0],CANOPY+.011,p[1],.063,.129,'metal','#b2b6b7',false,8);
          cylinder(p[0],CANOPY-.061,p[1],.054,.019,'light','#fff7dd',false,8);
        }
        if(i===0)for(const t of [.285,.715]){
          const p=mix2(a,b,t),yaw=rot(a,b);
          box(p[0],CANOPY+.694,p[1],.726,.225,.101,'metal','#575957',yaw);
          for(let k=0;k<13;k++){
            const q=offset(p,unit(a,b),(k-6)*.051);
            box(q[0],CANOPY+.694,q[1],.021,.209,.114,'metal','#d6d8d7',yaw);
          }
        }
      }
    }
  }

  function outsideRoutes() {
    // Campus paths pass 45 cm below the main deck. Stair proxies use a
    // continuous inclined plane; the visible risers follow 15–17 cm steps.
    walkBand([-14.203,34.296],[-15.25,17.81],GRADE,0,4.7,{depth:.31,key:'boardwalk',col:'#a46150'});
    walkBand([-12.30,-42.82],[-14.89,-27.06],GRADE,0,4.90,{depth:.31,key:'boardwalk',col:'#995d4d',edgeCol:'#796b5e'});
    // Meet the projecting lip of the court with a flat top landing.
    // The former last flight met the vertical face before reaching F2.
    // Keep all 31 nosings and their run; redistribute the four landings.
    const lower=[-8.79,-41.40],upper=[-7.45,-25.78];
    const cut=.856,start=offset(upper,unit(lower,upper),-cut);
    const stairFinish={key:'boardwalk',col:'#a76451',edgeKey:'boardwalk',edgeCol:'#855747'};
    stairRun(lower,start,GRADE,F2,2.57,31,5,1.47-cut*.25,stairFinish);
    walkBand(start,upper,F2+.006,F2+.006,2.57,{...stairFinish,depth:.217});
    for(let i=0;i<2;i++){
      const z=-35.2+i*5.25;const y=lerp(GRADE,F2,(z+41.20)/15.42)-.24;
      cylinder(lerp(-8.79,-7.45,(z+41.4)/15.62),(y+GRADE)*.5,z,.15,y-GRADE,'metal','#9e9e9b',true);
    }
    walkBand([53.61,-6.26],[42.23,-5.435],GRADE,0,6.70,{widthEnd:8.76,depth:.28,col:'#9b9790'});
    stairRun([42.37,-5.435],[33.65,-5.435],0,F2,8.70,28,2,.67,{rails:0,col:'#a6a49c'});
    walkBand([-45.355,-19.018],[west(-13.8)+.34,-13.82],GRADE,0,4.26,{depth:.29,key:'boardwalk',col:'#9e624f',edgeCol:'#7a6a5d'});
    // Narrow secondary bridge to the southern office corridor.
    sideBridge();
    strip([31.65,south(31.65)],[33.55,south(33.55)],4.31,4.74,.23,'metal',STEEL);
    // Protective returns close the uncovered parts of the ground-level portals.
    railRun([[-19.67,south(-19.67)],[-17.59,south(-17.59)]],0);
    railRun([[-12.86,south(-12.86)],[-8.90,south(-8.90)]],0);
    flagRailing([-12.15,north(-12.15)],[-10.60,north(-10.60)],0,0);
    // Bridge balustrades of the second-floor crossing, including the
    // connection on the southern edge to the administration building.
    for(const [a,b] of [[0,1],[6,7],[11,12],[12,13],[13,14],[17,18]]) {
      flagRailing(courtWalk[a],courtWalk[b],F2);
    }
    for(const [a,b] of [[[-8.9,north(-8.9)],[-8.81,north(-8.81)]],[[-6.16,north(-6.16)],[-.95,north(-.95)]]])flagRailing(a,b,F2,F2);
    flagRailing([-8.92,-11.02],[-15.79,-11.57],F2,F2);
    flagRailing([-17.77,-11.754],[-19.7,-11.90],F2,F2);
    flagRailing([24.75,-6.30],[24.75,-7.69],F2,F2);
    // Western gallery above the lecture halls.
    flagRailing([west(-6.7),-6.7],[west(14.9),14.9],F2,F2);
    // Inner bridges up to the exhibition floor. The west flight rises
    // across the small light well. The east flight follows the bamboo court.
    stairRun([-16.84,-11.91],[-18.58,-2.23],F2,F3,1.60,28,2,1.12,{col:'#8b8b87'});
    slab(rect(-19.70,-2.23,-17.38,-.68),F3,.27,'floor','#858581','metal','#aaa9a6');
    flagRailing([-17.38,-2.23],[-17.38,-.68],F3,F3);
    // A level edge in the eastern court links a south-facing flight to
    // the reading area under the high level clerestory.
    stairRun([24.75,-8.76],[15.08,-8.76],F2,F3,1.85,28,2,.95,{col:'#a09d96'});
    slab(rect(13.28,-10.05,15.08,-7.68),F3,.22,'floor','#898886','metal','#adafad');
    railRun([[15.08,-7.68],[13.28,-7.68],[13.28,-10.05]],F3);
    flagRailing([24.75,-7.62],[26.14,-7.62],F2,F2,1.09,{solid:false});
    // North and east soffits above the ramps.
    wall([33.65,-10.02],[EAST,-10.02],0,8.37,.137,'panel',TERRACOTTA);
    wall([33.65,-.85],[EAST,-.85],0,8.37,.137,'panel',TERRACOTTA);
  }
  function dogleg(x0,z0,base,top) {
    const mid=(base+top)*.5,x1=x0+3.86,depth=6.45,landing=1.54;
    // Start on the west flight from a south-facing landing.
    stairRun([x0+.97,z0+depth],[x0+.97,z0+landing],base,mid,1.74,14,1,.0,{rails:3,col:'#beb9b1'});
    slab(rect(x0,z0,x1,z0+landing),mid,.185,'floor','#b6b1aa','ceiling',PAINT);
    stairRun([x0+2.89,z0+landing],[x0+2.89,z0+depth],mid,top,1.74,14,1,.0,{rails:3,col:'#beb9b1'});
    wall([x0,z0],[x1,z0],base,top,.082,'inside','#eeeae2');
    wall([x1,z0],[x1,z0+depth],base,top,.082,'inside','#f0ece6');
    glassPartition([x0,z0],[x0,z0+depth],base,top,{rows:2,spacing:2.2,steelCol:'#a7aba7'});
    strip([x0,z0+depth+.03],[x1,z0+depth+.03],top-.25,top,.11,'metal','#d9dddc');
    box((x0+x1)/2,top-.35,z0+.57,1.31,.035,.17,'light','#ffe7c7');
  }
  function stairsAndCores() {
    for(const x0 of [.08,30.38]) {
      for(const [base,top] of [[0,F2],[F2,F3]])dogleg(x0,4.80,base,top);
      flagRailing([x0,4.80],[x0,11.25],F3,F3);
      flagRailing([x0+3.86,4.80],[x0+3.86,11.25],F3,F3);
      // The uppermost stairwell is open to the reading floor.
      flagRailing([x0,4.80],[x0+3.86,4.80],F3,F3);
      flagRailing([x0,11.25],[x0+1.91,11.25],F3,F3);
      // Three lift cars rise through real openings in both intermediate slabs.
      // The campus lift controller creates the landings, sliding leaves,
      // travelling cab, signalling, moving deck and collision bodies.
      const pair=x0<10;
      const w=pair?4.32:3.09,n=pair?2:1,shaftWidth=w/n,cx=x0+w*.5;
      for(let j=0;j<n;j++){
        const xx=x0+shaftWidth*(j+.5);
        lifts.push({x:baseX+xx,z:baseZ+3.63,yaw:PI,width:shaftWidth,depth:2.18,
          label:pair?'琳恩中厅 '+(j===0?'A':'B')+' 梯':'琳恩东梯',
          levels:[ground,ground+F2,ground+F3],interior:pair?0xbeb8aa:0xb9bdba});
      }
      box(cx,(F3+3.03+HIGH)*.5,3.63,w,HIGH-(F3+3.03),2.18,'inside','#e9e7df',0,true);
      wall([x0,4.753],[x0+w,4.753],0,F3+3.03,.073,'inside','#dad9d1');
      for(let i=0;i<3;i++) {
        const y=[0,F2,F3][i],y1=[LOW,MID,HIGH][i];
        // The shaft faces are finished with narrow return panels.
        for(const x of [x0-.014,x0+w+.014]){
          box(x,(y+y1)*.5,3.635,.028,y1-y,2.179,'inside','#ecebe6',0,true);
          box(x,y+.046,3.635,.044,.092,2.179,'metal','#949690');
        }
        textAt((i+1)+'F',x0+w+.078,y+1.64,3.62,1.29,.80,PI/2,'#9a7969',{weight:500,px:68});
        box(x0+1.86,y+2.61,11.283,2.53,.366,.071,'metal','#84938f');
        for(const dx of [.84,2.88])box(x0+dx,(y+2.79+y1)*.5,11.283,.019,y1-y-2.79,.018,'metal','#79807b');
        textAt(i===0?'楼梯  ↑  2F':i===1?'楼梯  ↑  3F':'楼梯  ↓  2F',x0+1.86,y+2.61,11.326,2.49,.34,0,'#ffffff',{bg:'#38514e',px:48,weight:500});
        // Facilities massing and wood panels around the interior service core.
        if(x0<10){
          box(11.84,(y+y1)*.5,6.79,10.71,y1-y,8.39,'inside','#d9d9d1',0,true);
          wall([6.48,2.54],[17.21,2.54],y,y1,.092,'inside','#efefe7',false,{trim:true});
          wall([6.48,11.02],[17.21,11.02],y,y1,.092,'inside','#f2f1ea',false,{trim:true});
          for(let x of [7.84,15.69]){
            box(x,y+1.121,11.078,1.28,2.24,.06,'oak','#c6a783');
            box(x+.51,y+.93,11.155,.055,.47,.06,'metal',STEEL);
          }
          textAt('卫生间    RESTROOMS',11.8,y+1.53,11.082,3.94,.43,0,'#48615c',{px:50,weight:500});
          box(11.92,y+.55,2.12,1.54,1.1,.69,'inside','#f5f5ef',0,true);
          box(11.92,y+1.18,2.24,1.42,.56,.44,'metal','#5a6064');
          textAt('饮水处',11.92,y+1.79,2.463,1.04,.27,PI,'#556a68',{px:42});
        }
      }
    }
    // West staircase inside the book bar, independent from the main stairs.
    stairRun([-24.20,-16.30],[-24.20,-20.32],0,2.25,1.30,14,1,0,{col:'#b8ad9c'});
    slab(rect(-24.9,-21.62,-22.12,-20.32),2.25,.22,'tiles','#a49b90');
    stairRun([-22.82,-20.32],[-22.82,-16.30],2.25,F2,1.30,14,1,0,{col:'#b8ad9c'});
    railRun([[-24.90,-16.3],[-24.9,-21.62],[-22.12,-21.62],[-22.12,-16.3]],F2);
    // Sunken reading niche under the west light scoop.
    slab(pit,7.71,.18,'oak','#c6a078','panel','#e6a376');
    stairRun([-28.83,6.75],[-20.45,6.75],7.71,F3,8.07,9,1,0,{col:'#bc946e',rails:0,key:'oak',edgeKey:'oak',edgeCol:'#b88f6a'});
    wall([-28.86,2.7],[-28.86,10.8],7.55,9.12,.10,'inside',PAINT);
    for(const z of [2.70,10.80]) {wall([-28.85,z],[-20.45,z],7.55,9.14,.10,'inside',PAINT); flagRailing([-28.85,z],[-20.45,z],F3,F3);}
    flagRailing([-28.85,2.7],[-28.85,10.8],F3,F3);
  }

  function softWall(a,b,from,to,width=.18) {
    wall(a,b,from,to,width,'panel',TERRACOTTA,true,{trim:true,gain:[.66,.66,.92,.92]});
  }
  function glazedWell(){
    const glass={key:'courtGlass',spacing:1.92,rows:4,steelCol:'#b3babc',col:'#72a1b7',thick:.056};
    // West light well: tall glazing around the open bridge and its stair.
    glassDoor([-19.7,-13.35],[-19.7,-.68],F3,15.49,11.56,1.65,null,{...glass,rows:6});
    for(const [a,b] of [[0,1],[1,2],[2,3]])glassPartition(westCourt[a],westCourt[b],F3,15.49,{...glass,rows:6});
    // Bamboo garden. The upper flight arrives on a protected landing.
    for(const [a,b] of [[0,1],[1,2],[2,3],[3,0]])glassPartition(bambooCourt[a],bambooCourt[b],0,4.16,glass);
    for(const [a,b] of [[1,2],[2,3],[3,0]])glassPartition(bambooCourt[a],bambooCourt[b],F3,15.48,{...glass,rows:6});
    glassDoor(bambooCourt[0],bambooCourt[1],F3,15.48,13.63,1.66,null,{...glass,rows:6});
    glassPartition([8.04,-10.05],[24.75,-10.05],F2,MID,glass);
    glassPartition([.55,-.82],[.55,-9.31],4.23,MID,glass);
    glassDoor([.55,-.82],[30.18,-.82],F2,MID,16.62,2.63,'二层阅览区',{...glass,rows:3});
    glassPartition([30.18,-.82],[33.65,-.82],F2,MID,glass);
    // A glazed connector under the crosswalk covers the double-height lobby.
    const lobbyCap=[[-8.86,-10.12],[.55,-10.12],[.55,-.82],[-8.86,-.82]];
    flat(lobbyCap,3.832,'courtGlass','#98b8c2');
    // The upper side faces the walkway. Looking up from the reading
    // lounge one sees matte acoustic panels and the strips set into them.
    const trayZ=-10.107;
    box(-4.157,3.781,-5.459,9.392,.025,9.283,'metal','#b3aba0');
    const pitch=9.392/8,step=9.283/8;
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const x=-8.853+pitch*(i+.5),z=trayZ+step*(j+.5),k=(j*7+i+(i%2)*2)%5;
      const tint=['#eeeae0','#eeeae1','#ece8df','#f0ebe2','#ede9e1'][k];
      box(x,3.761,z,pitch-.0045,.023,step-.0045,'inside',tint);
      for(const u of [-1,1])for(const v of [-1,1]){
        if(i<3||i===3&&j%2)continue;
        stamp('cyl6','metal','#867e74',x+u*(pitch*.5-.06),3.749,z+v*(step*.5-.048),.005,.003,.005);
      }
    }
    for(const x of [-6.86,-3.04]){
      for(const z of [-8.07,-5.454,-2.838]){
        box(x,3.744,z,1.304,.012,.154,'inside','#e7e7e0');
        box(x,3.736,z,1.282,.006,.143,'light',tint('#fffffe',4.241));
      }
    }
    for(const [i,j]of [[2,2],[5,5]]){
      const x=-8.853+pitch*(i+.5),z=trayZ+step*(j+.5);
      box(x,3.736,z,.662,.033,.629,'metal','#cdc9c2');
      box(x,3.718,z,.608,.009,.58,'inside','#57534c');
      for(let k=-8;k<=8;k++)box(x,3.705,z+k*.033,.606,.024,.007,'metal','#c5bcb2',0,false,-.247);
    }
    for(const [x,z] of [[-5.404,-6.606],[-2.485,-8.076],[-4.773,-1.575]]){
      cylinder(x,3.738,z,.093,.028,'inside','#f7f5ee',false,18);
      cylinder(x,3.714,z,.079,.021,'metal','#c3c1bc',false,18);
      cylinder(x,3.699,z,.073,.018,'inside','#e6e1d6',false,18);
      cylinder(x+.049,3.689,z,.004,.004,'light','#ffe8ae',false,6);
    }

    // Flush sprinkler heads and two half-sphere ceiling units.
    for(const [x,z] of [[-7.858,-6.751],[-2.281,-9.717]]){
      cylinder(x,3.736,z,.069,.028,'inside','#c5c3b9',false,18);
      cylinder(x,3.711,z,.059,.022,'inside','#d7d7ce',false,18);
      stamp('ball','metal','#262927',x,3.699,z,.043,.04,.043);
      stamp('ball','glass','#7d8b92',x,3.697,z,.0445,.0405,.0445);
    }
    for(const [x,z] of [[-6.401,-3.665],[-6.155,-6.102],[-4.926,-6.102],[-7.322,-8.453]]){
      cylinder(x,3.746,z,.033,.011,'inside','#dfdeda',false,12);
      cylinder(x,3.721,z,.008,.047,'metal','#958680',false,8);
      cylinder(x,3.696,z,.015,.005,'metal','#98917f',false,10);
    }
    for(let z=-.82;z>-10.3;z-=1.535)strip([-.32,z],[-8.86,z],3.75,3.83,.066,'metal','#b8c1c6');
    for(let x=-8.84;x<.66;x+=1.86)strip([x,-10.11],[x,-.82],3.75,3.835,.057,'metal','#9ba9b1');
    wall([6.25,-11.18],[8.08,-10.05],F2,MID,.136,'panel',TERRACOTTA);
    glassPartition([24.75,-10.05],[33.65,-10.05],F2,MID,{key:'courtGlass',rows:3});
    glassDoor([-.95,-16.45],[6.25,-11.18],F2,MID,5.15,2.27,null,{spacing:1.5,rows:2});
    // Corridor frontage across from the openings.
    glassDoor([-8.90,-.82],[-8.90,south(-8.9)],F2,MID,8.28,2.18,null,{rows:3,spacing:1.59});
    for(const a of [[-19.7,-13.35],[-8.9,-13.35],[.55,-10.05],[24.75,-10.05]]){
      const [x,z]=a;box(x,12.21,z,.119,6.35,.119,'metal',STEEL);
    }
  }
  function interiorDoors() {
    // The orange volume marks the entrance to the library as seen from
    // the north approach. The 1F hall is set back beneath the 2F overhang.
    softWall([-8.90,-26.23],[-8.90,-15.92],0,5.42,.21);
    softWall([-8.90,-15.92],[-8.90,-10.31],0,4.39,.21);
    softWall([-8.90,-23.81],[-.95,-23.81],0,4.12,.18);
    flat(rect(-8.86,-23.81,-.95,-10.18),3.853,'ceiling',PAINT,[],false,true);
    // Do not intrude into the path crossing the entrance bridge above.
    wall([-8.9,-26.22],[-8.9,-15.92],5.39,5.96,.21,'panel',TERRACOTTA,false);
    glassDoor([-8.90,-10.31],[-8.90,7.80],0,3.875,13.01,2.74,'琳恩图书馆正门',{spacing:1.52,rows:1,thick:.068,steelCol:'#6e7b81',height:2.59});
    softWall([-8.90,7.80],[-8.90,south(-8.90)],0,4.15);
    // Raised bilingual letters and the official-style orientation panel.
    textAt('图  书  馆',-9.102,4.19,-18.77,6.85,1.29,-PI/2,'#cdc8b7',{depth:.065,weight:500,px:110});
    textAt('琳恩图书馆    LYNN LIBRARY',-8.97,2.986,2.70,5.01,.42,-PI/2,'#f2eeea',{px:60,weight:500});
    wall([-11.90,-.82],[-11.90,18.30],3.64,5.69,.166,'panel',TERRACOTTA);
    wall([-11.90,-.82],[-8.90,-.82],3.64,4.11,.15,'panel',TERRACOTTA,false);
    wall([-11.90,18.30],[-8.90,18.30],3.64,4.30,.15,'panel',TERRACOTTA,false);
    flat(rect(-11.94,-.82,-8.86,18.25),3.647,'panel',TERRACOTTA,[],false,true);
    textAt('L I B R A R Y',-12.082,4.696,5.62,8.14,1.58,-PI/2,'#b6a998',{depth:.086,weight:500,px:125});
    guide(-9.061,1.66,10.15,2.61,1.41,-PI/2);
    interact.push({pos:world([-9.10,1.6,10.15]),label:'看楼层索引',action:()=>'一层有服务台、思库推荐和报刊区。二层有阅览区和数字媒体空间。三层有展览、特藏室和培训教室。'});
    // The west corridor runs between the book bar and the two lecture halls.
    softWall([west(-16.39),-16.39],[-25.12,-16.39],0,3.933);
    softWall([-21.90,-16.39],[-19.7,-16.39],0,3.933);
    softWall([-25.12,-16.39],[-21.90,-16.39],2.65,3.933);
    softWall([west(-11.19),-11.19],[-29.34,-11.19],0,4.05);
    softWall([-19.7,-20.02],[-19.7,-16.39],0,3.937);
    softWall([-19.7,-16.39],[-19.7,-15.28],0,8.38);
    // The south and north entrances to the lecture theatres open to
    // the arcades. The eastern faces back the screens and acoustic curtains.
    softWall([-19.7,-11.12],[-19.7,12.57],0,8.37);
    softWall([-19.7,-20.02],[-19.7,-15.28],3.93,8.37);
    softWall([-19.7,-11.90],[-19.7,-11.12],3.93,8.37);
    textAt('LECTURE',-19.52,5.48,4.62,8.1,1.56,PI/2,'#c9b8a8',{depth:.043,weight:600,px:103});
    textAt('←  111   大报告厅',-19.598,1.88,10.45,2.91,.39,PI/2,'#fffbf7',{px:44,bg:'#713726'});
    textAt('110   小报告厅  →',-19.598,1.88,-9.03,2.91,.39,PI/2,'#fffbf7',{px:44,bg:'#713726'});
    textAt('0122',-19.582,1.652,-19.68,.338,.157,PI/2,'#f8f2ed',{bg:'#645d55',px:24});
    lectureEnvelope();
    // The two sections of the acquisitions room flank the outdoor stairs.
    officeShell();catalogueShell();
    glassDoor([35.43,-.7],[35.43,24.96],F2,MID,10.74,2.4,'数字媒体空间',{rows:2,key:'glass',spacing:1.52});
    textAt('数字媒体空间   DIGITAL MEDIA LAB',35.35,7.35,10.13,6.45,.42,-PI/2,'#f4f4ef',{bg:'#3b645f',px:51});
    wall([35.44,4.54],[EAST,4.54],F2,MID,.139,'inside',PAINT);
    wall([35.44,24.96],[EAST,24.96],F2,MID,.139,'inside',PAINT);
  }
  function ceilingLight(x,y,z,w,d,warm=false,yaw=0) {
    box(x,y,z,w+.045,.054,d+.048,'metal',warm?'#473124':'#bdbfbf',yaw);
    box(x,y-.031,z,w,.013,d,warm?'slot':'light',warm?'#ffe7bf':'#fff9ed',yaw);
  }
  function ceilingGrid() {
    for(const [x0,x1,z0,z1,y] of [
      [-18.12,-10.25,-25.74,-14.39,8.32],[-18.12,-12.52,.03,17.08,8.32],
      [-11.05,-9.44,-.12,17.38,3.617],[-18.61,-11.56,-14.71,-11.76,4.077],
      [-38.0,-20.62,-15.76,-11.84,3.93],[-37,-20.62,13.2,17.1,3.921]]){
      for(let x=x0+.59;x<x1;x+=1.9)for(let z=z0+1.03;z<z1;z+=3.24){
        ceilingLight(x,y,z,.064,1.15,true);
      }
    }
    for(let x=-6.86;x<34.7;x+=3.82) {
      for(let z=-20.82;z<-10.62;z+=4.27){
        if(x<-.95)ceilingLight(x,3.817,z,1.68,.159);
        else ceilingLight(x,3.891,z,1.68,.159);
      }
      for(let z=1.18;z<14;z+=3.46) {
        if(z>4&&z<11.20&&((x>-.7&&x<5)||(x>29.5&&x<35)))continue;
        if(!((x<0 && z<4.4)||(x>0&&x<4&&z>4&&z<11)||(x>6&&x<18&&z>3&&z<11)))
          ceilingLight(x,3.879,z,1.53,.156);
        ceilingLight(x,8.323,z,1.53,.149);
      }
      // The six recessed lamps over this area are in glazedWell().
    }
    for(let x=-6.84;x<40.9;x+=3.94){
      for(let z=15.04;z<south(x)-.78;z+=3.24)ceilingLight(x,8.321,z,1.656,.163);
      for(let z=north(x)+2.36;z<-11.35;z+=3.69){
        if(x>-.84&&!(x<6.24&&z>-.78*(6.24-x)-11.24))ceilingLight(x,8.321,z,1.596,.136);
      }
    }
    for(let x=-32.96;x<41;x+=3.94){
      for(let z=north(x)+2.96;z<south(x)-1.68;z+=3.5){
        if((z>-.85||z<-13.5||x< -19.7||x> -8.9)&&(z< -10.15||z>-.72||x<-.8||x>25.45)){
          const inHole=sawlights.some(t=>pointInTri([x,z],...t));
          if(!inHole && x>west(z)+1 && !(x< -20&&z< -20.145)) {
            const blocked=z>2.4&&z<4.9&&((x>-.7&&x<5)||(x>29.5&&x<35));
            if(random()>.36&&!blocked)ceilingLight(x,CANOPY-.112,z,1.37,.115);
            else {
              cylinder(x,CANOPY-.147,z,.119,.196,'inside','#e4e6e6');
              cylinder(x,CANOPY-.246,z,.096,.024,'light','#fffbef');
            }
          }
        }
      }
    }
  }
  function pointInTri(p,a,b,c){
    const cross=(u,v,w)=>(v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0]);
    const l=cross(a,b,p),m=cross(b,c,p),n=cross(c,a,p);return (l>=0&&m>=0&&n>=0)||(l<=0&&m<=0&&n<=0);
  }

  // The office row follows the 1600 x 1131 architectural drawing (U37).
  // Numbering and uses are from the published first-floor map.
  const roomStrip=[
    {tag:'106',kind:'办公室',x0:-8.817,x1:-3.712,front:12.944,door:-4.82,side:-1},
    {tag:'105',kind:'办公室',x0:1.661,x1:8.24,front:12.944,door:7.231,side:-1},
    {tag:'104',kind:'办公室',x0:8.24,x1:12.315,front:12.944,door:11.422,side:-1},
    {tag:'103',kind:'办公室',x0:12.315,x1:16.676,front:12.944,door:13.199,side:1},
    {tag:'102',kind:'会议室',x0:16.676,x1:25.184,front:14.201,door:24.098,side:-1,annex:23.139},
    {tag:'101',kind:'办公室',x0:25.184,x1:31.53,front:14.201,door:26.746,side:1}
  ];
  function officePortal(a,b,door,width,label,side=-1,base=0){
    const L=len(a,b),u=unit(a,b),n=left(u);
    const pos=(s=0,d=0)=>offset(offset(a,u,s),n,d);
    const start=pos(door-width*.5),end=pos(door+width*.5),yaw=rot(a,b);
    const h=2.278,top=base+h,soffit=base>0?CANOPY:3.926;
    const line=(l,r)=>wall(l,r,base,soffit,.142,'inside','#eae7df',true,{trim:true});
    line(a,start);line(end,b);
    wall(start,end,top,soffit,.142,'inside','#f5f2ed');
    for(const p of [start,end]){
      box(p[0],base+h*.5,p[1],.061,h,.198,'oak','#b48d67',yaw);
      box(p[0],base+.063,p[1],.065,.122,.202,'metal','#86796c',yaw);
    }
    strip(start,end,top-.009,top+.048,.198,'oak','#b18d68');
    strip(start,end,base+.004,base+.015,.186,'metal','#b0afaa');
    hingePair(offset(start,u,.026),offset(end,u,-.026),base+.009,h-.019,label,{single:true,side,timber:true,angle:-1.498,lever:true});
    const [num,title]=label.split(' '),frontYaw=yaw+PI;
    const flank=door>L*.5?-1:1;
    const showing=door+flank*(width*.5+.449);
    const plaque=pos(clamp(showing,.328,L-.328),-.089);
    box(plaque[0],base+1.55,plaque[1],.634,.287,.038,'metal','#3f585c',yaw);
    const normal=offset(plaque,n,-.024);
    textAt(num,...to3(normal,base+1.551),.616,.269,frontYaw,'#fffef9',{sub:title,bg:'#24655d',px:55});
    const switchAt=pos(clamp(door+flank*(width*.5+.181),.075,L-.075),-.089);
    box(switchAt[0],base+1.122,switchAt[1],.086,.089,.046,'inside','#f9f8f4',yaw);
    const s2=offset(switchAt,n,-.024);
    box(s2[0],base+1.121,s2[1],.061,.06,.008,'inside','#dad9d5',yaw,false,.097);
  }
  function officeShell(){
    const partition=(a,b,c='#e7e3de')=>wall(a,b,0,3.93,.129,'inside',c,true,{trim:true});
    for(const room of roomStrip){
      const {tag,kind,x0,x1,door,front,side,annex}=room;
      const left=annex??x0;
      officePortal([left,front],[x1,front],door-left,tag==='102'?1.166:1.038,tag+' '+kind,side);
      partition([x0,annex?12.944:front],[x0,south(x0)-.382]);
    }
    // Unlabelled service bay between offices. The closed cabinet doors and
    // grille use the same finish as the corridor installations.
    const service=(x0,x1,front,slot,back)=>{
      partition([x0,front],[x1,front]);
      box(slot,1.144,front-.081,1.223,2.283,.064,'metal','#c8c9bd');
      for(const s of [-1,1]){
        box(slot+s*.291,1.142,front-.123,.561,2.212,.021,'inside','#dad9cf');
        for(let j=0;j<12;j++)box(slot+s*.291,.211+j*.038,front-.142,.391,.014,.024,'metal','#82877c');
      }
      box(slot+.091,.978,front-.151,.034,.17,.046,'metal','#6f6f65');
      const mid=(x0+x1)*.5;
      collider(mid,1.817,(front+back)*.5,x1-x0-.111,3.62,back-front-.125);
    };
    service(-3.712,1.661,12.944,-1.943,17.986);
    partition([-3.712,12.944],[-3.712,south(-3.712)-.3]);
    service(16.676,23.139,12.944,21.358,16.435);
    partition([16.676,16.435],[23.139,16.435]);
    partition([23.139,12.944],[23.139,16.435]);
    partition([28.09,14.20],[28.09,15.172]);
    partition([28.09,15.172],[28.693,15.172]);
    partition([28.693,15.172],[28.693,16.424]);
    partition([28.693,16.424],[31.54,16.424]);
    collider(30.11,1.91,15.31,2.74,3.812,2.03);
    partition([31.53,14.20],[31.53,south(31.53)-.31]);
    partition([33.55,14.20],[33.55,south(33.55)-.31]);
    partition([33.55,14.20],[35.751,14.20]);
    // The room immediately east of the curved bridge is a service area.
    partition([35.751,14.20],[EAST-.31,14.20]);
    partition([35.751,8.01],[35.751,14.20]);
    partition([35.751,8.01],[EAST-.31,8.01]);
    box(35.659,1.119,11.897,.076,2.23,1.339,'metal','#c8c9be');
    box(35.603,1.051,11.936,.049,.23,.068,'metal','#4f5a57');
  }
  function catalogueShell(){
    // Two working bays flank the flight of exterior steps. The northern
    // service bay faces a small delivery recess in the punched curtain wall.
    const plane=35.751;
    const wallAt=(a,b)=>wall(a,b,0,3.922,.147,'inside','#e7e6e1',true,{trim:true});
    officePortal([plane,8.01],[plane,-.85],8.01-6.045,1.149,'108 采编室',1);
    officePortal([plane,-10.02],[plane,-15.1],1.564,1.149,'108 采编室',1);
    wallAt([plane,-15.1],[EAST,-15.1]);
    wallAt([plane,-20.2],[EAST,-20.2]);
    wallAt([plane,north(plane)+.34],[plane,-15.10]);
    box(plane+.083,1.328,-17.65,.071,2.646,3.852,'metal','#918f85');
    for(let i=0;i<31;i++)
      box(plane+.124,.067+.084*i,-17.65,.046,.079,3.806,'metal',i%3===2?'#999995':'#a5a59e');
    for(const side of [-1,1])box(plane+.166,1.329,-17.65+side*1.955,.166,2.658,.109,'metal','#686e68');
    box(plane+.244,2.718,-17.65,.428,.328,4.153,'metal','#616a64');
    box(plane+.16,.672,-19.943,.086,.833,.136,'metal','#89918a');
    for(const z of [-18.954,-16.35]){
      cylinder(39.865,.343,z,.094,.687,'metal','#555752',true,12);
      cylinder(39.865,.55,z,.095,.12,'metal','#b8a783',false,12);
    }
    for(const z of [-18.83,-16.447])ceilingLight(39.47,3.881,z,1.573,.137,true);
    // The floor plan marks 109, but does not identify its use.
    wallAt([.094,-22.087],[8.044,-22.087]);
    wallAt([.094,north(.094)+.39],[.094,-22.087]);
    wallAt([8.044,north(8.044)+.39],[8.044,-22.087]);
    box(.003,1.145,-23.024,.051,2.282,1.058,'oak','#caa57e');
    box(-.042,1.012,-22.641,.029,.227,.049,'metal',STEEL);
    textAt('109',-.032,1.615,-23.024,.316,.164,-PI/2,'#f5f6ef',{bg:'#24655d',px:33});
  }

  // Plans show the footprint of these rooms and the office furniture groups.
  // Surface colours, stationery and the meeting display are illustrative.
  function officeCabinet(x,z,yaw=0,n=2,top=1.873,fill=true,base=0){
    const w=.807*n,d=.421;
    const p=(u,v,y)=>to3(local(x,z,yaw,u,v),base+y);
    const boxAt=(u,y,v,W,H,D,key,c)=>box(...p(u,v,y),W,H,D,key,c,yaw);
    boxAt(0,.049,0,w-.051,.093,d-.053,'metal','#6e7071');
    boxAt(0,(top+.081)/2,0,w,top-.081,d,'inside','#cacbc4');
    boxAt(0,top+.009,0,w+.013,.025,d+.013,'oak','#cba883');
    for(let i=0;i<n;i++){
      const q=.807*(i-(n-1)*.5);
      const h=top>.955?.799:top-.088;
      for(let side of [-1,1]){
        boxAt(q+side*.198,.097+h*.5,.213,.3915,h-.015,.027,'inside','#deded7');
        boxAt(q+side*.039,.097+h*.666,.235,.015,.134,.027,'metal','#646d6a');
        for(const dy of [-.061,.061])boxAt(q+side*.039,.097+h*.666+dy,.229,.016,.019,.021,'metal','#757976');
      }
      if(top<.96)continue;
      const bottom=.089+h,step=(top-bottom)/3;
      boxAt(q,(top+bottom)*.5,.217,.754,top-bottom,.016,'inside','#746960');
      for(let j=0;j<3;j++){
        const level=bottom+step*j;
        boxAt(q,level,.235,.754,.019,.072,'oak','#a58e74');
        if(!fill)continue;
        let u=-.353;
        const count=7+Math.floor(rand(0,5));
        const tone=pick(['#39586f','#436361','#8e5e48','#596e86','#e9e8de']);
        for(let k=0;k<count;k++){
          const W=rand(.041,.062),height=rand(.737,.876)*step;
          const v=rand(.239,.253),c=random()<.72?tone:pick(['#d8d9d0','#a6aeaf','#9d604c']);
          boxAt(q+u+W*.5,level+.011+height*.5,v,W-.001,height,.023,'inside',c);
          boxAt(q+u+W*.5,level+.012+height*.631,v+.012,W*.673,height*.34,.003,'paper','#e9e5da');
          boxAt(q+u+W*.5,level+.009+height*.281,v+.012,.021,.017,.005,'metal','#535150');
          u+=W+.003;
        }
      }
    }
    collider(x,base+top*.5,z,w,top,d+.058,yaw);
    shadow(x,base+.019,z,w*1.18,d*1.82,yaw,.824);
  }
  function pencilPot(x,y,z){
    cylinder(x,y+.047,z,.042,.094,'metal','#6e716f',false,14);
    cylinder(x,y+.096,z,.039,.008,'inside','#272925',false,14);
    for(let i=0;i<6;i++){
      const a=2.399*i,b=rand(.038,.056),h=rand(.129,.19);
      const end=(r,Y)=>[x+r*Math.cos(a),y+Y,z+r*Math.sin(a)];
      const col=['#c99452','#626870','#823931','#374161','#ac7b45','#578277'][i];
      bar(end(.003,.015),end(b,h),.0045,'instrument',col,7);
      bar(end(b-.002,h-.008),end(b,h+.003),.0047,'metal','#d4d0c5',7);
    }
  }
  function officePaper(x,z,yaw,y=.757){
    const uv=decal('lynn-file',145,195,(c,w,h)=>{
      paintRect(c,'#f7f5ed',0,0,w,h);
      paintRect(c,'#497568',12,11,w-24,16);
      c.fillStyle='#fff';c.textAlign='left';c.font='600 10px '+cjk;
      c.fillText('新书清单',17,23);
      c.fillStyle='#283c38';c.font='9px '+cjk;
      for(let i=0;i<8;i++){
        const v=37+17*i;
        c.fillText('0'+(i+1),13,v+7);
        c.fillText(coverWords[i],34,v+7,77);
        line(c,'#aab4b1',12,v+13,131,v+13,.75);
        paintRect(c,'#71828a',123,v,7,7);paintRect(c,'#f7f5ed',124,v+1,5,5);
      }
    });
    for(let k=0;k<4;k++)box(x,y+.00075+.0014*k,z,.204,.0015,.285,'paper','#f1efe6',yaw+.033*(k-3));
    const pts=rect(-.102,-.142,.102,.142).map(([u,v])=>to3(local(x,z,yaw,u,v),y+.006));
    quad('label','#fefffb',pts[3],pts[2],pts[1],pts[0],uv);
    const nib=(u,v)=>to3(local(x,z,yaw,u,v),y+.011);
    bar(nib(.072,.082),nib(.082,-.052),.0047,'instrument','#375569',8);
    bar(nib(.082,-.051),nib(.083,-.074),.0051,'metal','#858687',8);
  }
  function officeDesk(x,z,yaw,cols=1,both=false,w=1.871){
    const W=w*cols,d=both?1.524:.803;
    const p=(u,v)=>local(x,z,yaw,u,v);
    table(x,0,z,yaw,W,d,{color:'#d2b58f',wood:true,ports:false,leg:'#707b7e'});
    if(both)box(x,.935,z,W-.023,.347,.047,'inside','#93a89e',yaw);
    for(let i=0;i<cols;i++)for(let side of both?[-1,1]:[1]){
      const u=w*(i-(cols-1)*.5);
      const a=yaw+(side<0?PI:0);
      const pos=(x0,z0)=>p(u+x0*side,(z0+(both?.38:0))*side);
      const monitor=pos(.021,-.119);
      desktop(monitor[0],.757,monitor[1],a);
      const c=pos(.042,.657);
      chair(c[0],.008,c[1],a+rand(-.048,.04),{type:'pc',frame:'#515651',cushion:pick(['#65777b','#616566','#65767a']),label:'坐在办公桌前'});
      const docs=pos(-w*.339,.124);
      if((i+side)%3===0)deskBook(docs[0],.757,docs[1],a+.129);
      else officePaper(...docs,a-.14);
      const stationery=pos(w*.351,-.20);
      pencilPot(stationery[0],.757,stationery[1]);
      const drawer=pos(w*.5-.282,-.024);
      box(drawer[0],.33,drawer[1],.373,.608,.51,'inside','#cbc8bf',a,true);
      for(let k=0;k<3;k++){
        const prev=local(...drawer,a,0,.259);
        box(prev[0],.155+.195*k,prev[1],.369,.184,.019,'inside','#e4dfd5',a);
        const g=local(...drawer,a,0,.271);
        box(g[0],.186+.195*k,g[1],.116,.021,.017,'metal','#778186',a);
      }
    }
  }
  function officeBench(x,z,yaw=0,n=2,coat='#aca08b'){
    const w=.653*n,d=.706;
    const pos=(u,v,y)=>to3(local(x,z,yaw,u,v),y);
    for(const dx of [-w*.438,w*.438])for(const dz of [-.258,.249])
      box(...pos(dx,dz,.076),.053,.152,.053,'oak','#6f533c',yaw);
    box(x,.198,z,w,.184,d,'woven',coat,yaw);
    for(let i=0;i<n;i++){
      const u=.653*(i-(n-1)*.5);
      stamp('seat','woven',coat,...pos(u,-.058,.368),.651,.164,.571,yaw);
      stamp('back','woven',coat,...pos(u,.247,.616),.654,.171,.567,yaw,-PI*.5+.144);
      const site=pos(u,-.047,.455);
      seatMarker(site[0],site[1],site[2],yaw,'坐在窗边沙发上',0,false);
    }
    for(const dx of [-1,1])stamp('seat','woven',coat,...pos(dx*(w*.5+.044),0,.433),.13,.381,d,yaw);
    collider(x,.346,z,w+.171,.702,d,yaw);
    shadow(x,.015,z,w*1.34,d*1.59,yaw,.86);
  }
  function workspaceLamp(x,z,n=1,l=1.24,angle=0){
    for(let j=0;j<n;j++){
      const center=local(x,z,angle,0,(j-.5*(n-1))*.228);
      ceilingLight(center[0],3.874,center[1],l,.136,false,angle);
    }
  }
  function clerks(){
    const desk=(x,z,yaw,cols=1,both=false,w=1.763)=>officeDesk(x,z,yaw,cols,both,w);
    desk(-7.041,15.161,-PI*.5);
    officeCabinet(-7.067,13.282,0,3);
    officeBench(-5.467,17.263,0,2,'#8f9e97');
    planter(-7.492,.019,17.15,.234);
    workspaceLamp(-5.914,15.49,2,1.743);
    desk(4.373,15.839,-PI*.5,3,true,1.37);
    officeCabinet(2.039,15.706,PI*.5,5);
    officeBench(4.66,18.968,0,3,'#8e9383');
    planter(7.318,.012,18.921,.216);
    officeCabinet(7.864,16.885,-PI*.5,3,.823);
    for(const x of [3.243,5.67])for(const z of [14.51,17.17])workspaceLamp(x,z,1,1.632,PI*.5);
    desk(9.874,15.734,-PI*.5);
    officeCabinet(9.678,13.27,0,2);
    officeBench(10.546,19.013,0,2,'#949f9a');
    officeCabinet(8.647,17.811,PI*.5,2,.809);
    workspaceLamp(10.377,15.025,1,1.448);workspaceLamp(10.377,17.389,1,1.448);
    desk(15.06,16.514,PI*.5,2,false,1.432);
    officeCabinet(15.205,13.27,0,3);
    officeBench(14.599,19.727,0,2,'#9f9381');
    planter(15.972,.011,19.482,.203);
    workspaceLamp(14.553,15.395,1,1.567);workspaceLamp(14.553,17.978,1,1.567);
    desk(29.52,18.551,PI*.5,1,false,2.018);
    officeCabinet(30.289,16.766,0,2);
    officeBench(28.272,22.121,0,3,'#6e8173');
    officeBench(25.828,20.746,-PI*.5,2,'#6e8173');
    planter(30.644,.012,22.457,.261);
    table(27.993,0,20.775,0,1.626,.66,{ports:false,color:'#cbad80',wood:true,leg:'#636963'});
    officePaper(28.338,20.699,.146);
    officeCabinet(25.528,17.598,PI*.5,3,.826);
    workspaceLamp(27.064,15.379,1,1.389);
    for(let z of [17.894,20.827])for(let x of [26.902,29.547])workspaceLamp(x,z,1,1.583);
  }
  function officeMeeting(){
    // The long desk in 102 and ten seats are distinguishable on plan U37.
    const x=20.785,z=19.171;
    table(x,.005,z,0,3.612,1.206,{wood:true,color:'#c9a881',leg:'#737376',ports:false});
    const seat=(x,z,yaw)=>chair(x,.008,z,yaw,{type:'pc',frame:'#7e807f',cushion:'#4e5c5b',label:'坐在会议桌旁'});
    for(let j=0;j<4;j++)for(const side of [-1,1])seat(x+(j-1.5)*.84,z+side*.906,side<0?PI:0);
    for(let side of [-1,1])seat(x+side*2.145,z,side*PI*.5);
    for(let j=0;j<3;j++){
      const cx=x+(j-1)*1.082;
      if(j===1){
        cylinder(cx,.795,z,.147,.047,'instrument','#363f42',false,24);
        cylinder(cx,.82,z,.121,.011,'metal','#777b78',false,24);
        for(let k=0;k<26;k++){
          const a=k*TAU/26;
          cylinder(cx+.102*Math.sin(a),.827,z+.102*Math.cos(a),.0049,.006,'inside','#3c4543',false,7);
        }
        cylinder(cx,.828,z,.047,.009,'instrument','#374442',false,24);
        cylinder(cx,.835,z,.007,.005,'screen','#91d294',false,12);
      }else{
        box(cx,.772,z,.297,.019,.114,'metal','#454b48');
        box(cx,.783,z,.178,.006,.104,'metal','#abaea8');
        for(let side of [-1,1])box(cx+side*.119,.784,z,.02,.008,.045,'metal','#222627');
      }
    }
    for(const [u,v,yaw]of [[-.396,-.438,PI+.055],[1.205,.401,-.064]])officePaper(x+u,z+v,yaw,.762);
    deskBook(x-1.37,.764,z+.384,-.114);
    // Display and room camera. The small clicker on the tabletop and the
    // physical switch below the panel advance the same internally drawn slides.
    box(16.796,1.674,z,.126,1.485,2.592,'instrument','#252824');
    box(16.89,1.617,z,.061,1.495,2.614,'instrument','#282b29');
    box(16.924,.812,z,.124,.076,2.151,'instrument','#383e40');
    box(16.915,2.43,z,.109,.088,.266,'instrument','#434342');
    cylinder(16.911,2.481,z,.039,.021,'instrument','#303230',false,14);
    stamp('cyl12','instrument','#4e6975',16.977,2.432,z,.027,.022,.027,0,0,PI/2);
    const button=[x+.256,.795,z+.437];
    const deck=slideBoard(102,[16.923,1.616,z],PI*.5,2.508,1.411,button);
    const control=interact.at(-1);
    interact.push({...control,pos:world([17.032,.826,z-.644]),reach:2.124});
    box(...button,.056,.026,.161,'instrument','#353c3c',.137);
    for(let side of [-1,1])box(button[0]+side*.004,button[1]+.014,button[2]+side*.036,.028,.006,.027,'metal',side>0?'#b4b8ad':'#797e76',.137);
    // The half-height writable board faces the meeting table across a clear aisle.
    box(20.404,1.601,16.527,3.712,1.562,.051,'metal','#a2a69f');
    box(20.404,1.601,16.554,3.682,1.527,.018,'inside','#fbfff8');
    box(20.404,.801,16.579,3.695,.037,.114,'metal','#9da5a0');
    writableBoard('102 会议室',20.404,1.601,16.568,0,3.644,1.497);
    for(let i=0;i<3;i++)bar([19.404+.19*i,.831,16.601],[19.548+.19*i,.831,16.601],.011,'instrument',inkColors[i],8);
    officeCabinet(24.855,18.973,-PI*.5,4,.815);
    planter(24.441,.018,21.516,.272);
    for(let z0 of [17.811,20.626])for(let x0 of [18.928,22.634])workspaceLamp(x0,z0,2,1.589);
    workspaceLamp(24.066,15.482,1,1.242,PI*.5);
    spawn('琳恩图书馆 · 102 会议室',[23.838,1.666,17.521],[19.421,1.303,19.42]);
  }
  function acquisitionTerminal(x,z){
    // Reader for the loose books. A carton sits to the west, and the
    // inductive mat shares a collider with the desktop.
    const y=.759;
    table(x,0,z,0,3.343,1.424,{wood:true,ports:false,color:'#d3b894',leg:'#626968'});
    deskBook(x-.46,y,z-.381,.21);
    const pad=[x-.828,.765,z+.298];
    const [px,py,pz]=pad;
    box(px,py-.003,pz,.586,.012,.537,'instrument','#42494c');
    for(const s of [-1,1])for(const t of [-1,1]){
      box(px+.186*s,py+.004,pz+.136*t,.003,.002,.061,'metal','#c8c9c1');
      box(px+.154*s,py+.004,pz+.166*t,.066,.002,.003,'metal','#c8c9c1');
    }
    collider(px,py-.003,pz,.586,.012,.537);
    movableBook(px,.771,pz,.034,4);
    const wh=world(pad);
    const findBook=()=>toys.filter(o=>o.name==='书'&&o.mesh.visible&&o.enabled!==false).find(o=>{
      const p=o.mesh.position;
      return Math.abs(p.x-wh[0])<.253&&Math.abs(p.z-wh[2])<.258&&p.y>wh[1]-.023&&p.y<wh[1]+.2;
    });
    const term=x-.85,tz=z-.147;
    box(term,.78,tz,.294,.044,.229,'instrument','#535958');
    box(term,.961,tz-.033,.076,.356,.066,'metal','#545756');
    box(term,1.114,tz,.719,.432,.052,'instrument','#292f30');
    const ctx=canvas(768,432);
    const display=new T.MeshBasicMaterial({map:map(ctx),color:'#d8e0e1'});
    materials.add(display);
    const monitor=new T.Mesh(new T.PlaneGeometry(.685,.386),display);
    monitor.position.set(term,1.114,tz+.0273);
    monitor.name='108 · 新书编目';
    getZone(zone).add(monitor);
    let registered='',next=false;
    function page(title='',step=0) {
      if(!ctx)return;
      paintRect(ctx,'#edf1ed',0,0,768,432);
      paintRect(ctx,'#165950',0,0,768,72);
      campusMark(ctx,'emblem',51,35,39,'#ffffff');
      ctx.fillStyle='#e4eee9';ctx.font='600 27px '+cjk;ctx.textAlign='left';
      ctx.fillText('琳恩图书馆    /    新书编目',96,46);
      ctx.fillStyle='#78908b';ctx.font='600 20px '+cjk;
      ctx.fillText('采编室     108',43,133);
      ctx.fillStyle='#17463c';ctx.font='600 39px '+cjk;
      ctx.fillText(title||'请把书放在感应板上',40,195,688);
      ctx.font='400 24px '+cjk;
      ctx.fillText(step===2?'已生成模拟书标':step===1?'已读到书名，可继续生成书标':'每次识别一本',44,253);
      if(step===2){
        const k=coverWords.indexOf(title.slice(1,-1));
        ctx.fillStyle='#3e5550';ctx.font='600 21px '+cjk;ctx.fillText('模拟书号  ·  LY  10'+String(k+1).padStart(2,'0'),44,326);
        for(let i=0;i<83;i++)if((17*i+Math.sin(i+k)*103)%8>2)paintRect(ctx,'#252e29',408+i*3.61,294,1.2+(i%2),49);
      }
      paintRect(ctx,'#d8e6df',0,386,768,46);
      ctx.fillStyle='#446963';ctx.font='400 17px '+cjk;
      ctx.fillText('将书放回板面后，还可重新识别。',42,414);
      display.map.needsUpdate=true;
    }
    page();
    interact.push({pos:world([term,1.112,tz+.049]),reach:2.29,label:()=>next?'生成模拟书标':'识别板上的书',action:()=>{
      const book=findBook(),title=book?.mesh?.name||'';
      if(!book){registered='';next=false;page();return '把一本书放在感应板上，再识别书名。'}
      next=!(next&&registered===title);
      registered=title;page(title,next?1:2);
      return next?'已识别 '+title:'已为'+title+'生成模拟书标';
    }});
    desktop(x+.867,y,z+.188,0);
    chair(x+.867,.01,z+.948,0,{type:'pc',cushion:'#667078',frame:'#454747',label:'坐在编目台前'});
    pencilPot(x+.376,y,z+.187);
    officePaper(x+1.386,z+.475,-.136);
    for(let s of [-1,1])box(x+s*.03,1.009,z,.037,.505,.061,'metal','#979b97');
    box(x+.75,.947,z,1.66,.397,.024,'inside','#9eaba7');
    desktop(x+.87,y,z-.18,PI);
    chair(x+.861,.01,z-.955,PI,{type:'pc',cushion:'#616d77',frame:'#454746',label:'坐在编目台前'});
  }
  function catalogueRooms(){
    // A sorting table stands on each side of the outdoor stair.
    stack(38.83,0,-14.607,0,5.411,1.856,{both:false,depth:.417,sign:'待编'});
    table(39.318,0,-12.326,0,2.831,1.352,{wood:true,color:'#d3b794',ports:false,leg:'#7d8382'});
    for(const dx of [-.68,.68])for(const k of [-1,1]){
      chair(39.318+dx,.008,-12.326+.949*k,k>0?0:PI,{cushion:'#76878b',label:'坐在整理台旁'});
      if(dx>0)officePaper(39.318+dx,-12.326+.349*k,k>0?0:PI);
      else deskBook(39.318+dx,.759,-12.326+.35*k,k>0?.187:PI-.113);
    }
    workspaceLamp(39.4,-12.275,2,2.387);
    workspaceLamp(37.114,-13.714,1,1.235);
    acquisitionTerminal(39.334,2.608);
    stack(38.798,0,-.495,0,4.966,1.861,{both:false,depth:.461,sign:'新到'});
    stack(36.136,0,2.591,PI*.5,4.141,1.841,{both:false,depth:.412,sign:'书目'});
    stack(39.611,0,7.606,PI,4.426,1.923,{both:false,depth:.479,sign:'已编'});
    officeCabinet(41.619,5.385,-PI*.5,3,.836);
    for(let j=0;j<3;j++){
      for(let k=0;k<4+j;k++)deskBook(41.559,.855+k*.028,4.654+.697*j,-PI/2+rand(-.14,.16));
    }
    officeCabinet(39.529,5.251,PI,2,.773);
    officePaper(39.466,5.234,-.28,.805);
    deskBook(39.966,.804,5.241,.214);
    for(const x of [37.392,40.665])for(const z of [1.648,4.374,6.561])workspaceLamp(x,z,1,1.662);
    planter(41.246,.008,.518,.204);
    workspaceLamp(32.417,17.064,1,1.319,PI*.5);
    workspaceLamp(32.417,21.327,1,1.319,PI*.5);
    textAt('出口     EXIT',32.552,2.613,15.042,.91,.196,PI,'#eaf4e9',{bg:'#24715d',px:31});
    box(32.552,2.616,15.071,.946,.239,.051,'metal','#83918a');
    for(const x of [32.22,32.873])box(x,3.318,15.071,.009,1.235,.01,'metal','#969b94');
  }
  function officeRooms(){
    const saved=seed;seed=3061107;
    flat(southBay(-8.837,31.522,12.963),.006,'carpet','#b5b3ac');
    flat(southBay(31.582,33.512,12.927),.008,'tiles','#a8aaa5');
    clerks();officeMeeting();catalogueRooms();
    seed=saved;
  }
  function specialOffice(){
    // The floor guide places G308 on the narrow side of the wedge, behind
    // special collections. Preserve a route to the adjacent print area.
    const prev=seed;seed=308073;
    const start=north(-20.34)+.136;
    officePortal([-20.34,start],[-20.34,-26.719],-28.014-start,1.067,'G308 办公室',1,F3);
    flat(northBay(-28.716,-20.383,-26.783),9.007,'carpet','#a6ada8');
    officeCabinet(-28.441,-29.251,PI*.5,3,1.969,true,F3);
    officeCabinet(-23.887,-27.071,PI,4,.812,true,F3);
    const x=-26.691,z=-28.859;
    table(x,F3,z,-PI*.5,1.951,.866,{wood:true,ports:false,color:'#cdb591',leg:'#798083'});
    desktop(x+.085,9.757,z,-PI*.5);
    officePaper(x-.081,z-.641,-PI*.5+.071,9.757);
    deskBook(x+.189,9.757,z+.656,-PI*.5-.09);
    pencilPot(x-.114,9.757,z+.66);
    chair(x-.775,F3+.007,z-.064,-PI*.5+.135,{type:'pc',frame:'#545d5e',cushion:'#4c5c5d',label:'坐在办公桌前'});
    for(const index of [-1,1]){
      chair(x+.897,F3+.007,z+index*.49,PI*.5-.13*index,{cushion:'#899e93',frame:'#bdb39a',label:'坐在访客椅上'});
    }
    planter(-27.808,F3+.009,-30.319,.221);
    planter(-22.043,F3+.009,-28.679,.202,16);
    for(let i=0;i<4;i++)
      deskBook(-23.05,9.841+i*.029,-27.08,PI+.097*(i-2));
    officePaper(-24.615,-27.088,PI-.052,9.841);
    // Pinboard, draft sheets and coloured drawing pins.
    box(-23.784,10.613,-26.826,1.729,.882,.051,'oak','#b7997d');
    box(-23.784,10.613,-26.858,1.687,.846,.019,'inside','#7d8f89');
    for(let i=0;i<6;i++){
      const x=-24.47+.263*i,y=10.707+rand(-.053,.039);
      const c=pick(['#eadfba','#eae8df','#cfdadc','#e5dacd']);
      box(x,y,-26.87,.224,.311,.005,'paper',c,0,0,.027);
      box(x-.017,y+.145,-26.879,.013,.013,.011,'metal','#c48c79');
      for(let j=0;j<9;j++)
        box(x+.017,y+.099-.024*j,-26.875,rand(.08,.158),j?.002:.014,.003,'paper',j?'#9b998a':'#525256');
    }
    for(let i=0;i<3;i++){
      const q=-27.385+i*2.68;
      ceilingLight(q,12.704,-28.511,1.457,.166,true);
    }
    seed=prev;
  }
  function northStudy(){
    // Four diagonal table groups between the office and the book stacks
    // are marked on the current third-floor reader map.
    const saved=seed;seed=30914569;
    wall([-16.115,-13.687],[-14.333,-13.687],F3,11.517,.158,'inside','#985773',true,{trim:true});
    textAt('自助文印',-15.227,11.112,-13.769,.898,.304,PI,'#f2ece6',{px:53});
    textAt('SELF-SERVICE PRINTING',-15.227,10.868,-13.769,.99,.105,PI,'#f4efe8',{px:25});
    for(const [i,x,z,a]of [[0,-16.636,-25.278,.597],[1,-11.713,-24.376,.552],
                             [2,-16.059,-21.234,.579],[3,-11.117,-20.735,.593]]){
      table(x,F3,z,a,1.094,1.047,{ports:false,leg:'#91938c',color:'#f0f0e8'});
      for(let j=0;j<4;j++){
        const yaw=a+PI*.5*j,q=local(x,z,yaw,0,.786);
        chair(q[0],F3,q[1],yaw,{cushion:['#96a69d','#888e79','#b0a179','#778991'][(i+j)%4],frame:'#c0a27a'});
      }
      const front=local(x,z,a,.096,.277);
      if(i%2)deskBook(front[0],F3+.757,front[1],a+.051);else officePaper(...front,a+.117,F3+.757);
      ceilingLight(x,12.766,z,1.305,.135,false,a);
    }
    seed=saved;
  }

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
    seating.push({x:x+baseX,y:y+ground,z:z+baseZ,a:-yaw,label,scope:getZone(zone)});
    return postures.mark(seating.at(-1),x,z,yaw,floor,manual);
  }
  function chair(x,y,z,yaw=0,options={}) {
    const {cushion='#81868a',frame='#cca779',type='desk',label='坐在阅览椅上',mark=true,solid=true}=options;
    const lounge=type==='lounge',stool=type==='stool',slim=type==='lecture',side=type==='pc';
    const p=(dx,dz)=>local(x,z,yaw,dx,dz);
    if(type==='teal'||type==='taupe')return readingSeat(x,y,z,yaw,type,label,mark,solid);
    if(lounge)return loungeSetup(x,y,z,yaw,cushion,label,mark,solid);
    const width=stool?.56:slim?.412:.451,deep=stool?.57:.449;
    const height=stool?.412:.456;
    if(stool) {
      stamp('ball','inside',cushion,x,y+.267,z,.291,.207,.291,yaw);
      for(let a of [0,2.09,4.18])box(x+Math.cos(a)*.172,y+.063,z+Math.sin(a)*.172,.023,.126,.032,'metal','#72736e',a);

    } else {
      stamp('seat','inside',cushion,x,y+height-.057,z,width,.105,deep,yaw,.011);
      const b=p(0,deep*.459);
      stamp('back','inside',cushion,b[0],y+height+.164,b[1],width*.962,.08,slim?.31:.409,yaw,-PI/2+.111);
      if(slim) {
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
  function table(x,y,z,yaw,w,d=1.31,{color:coat='#f2f2ef',wood=false,ports=true,screen=false,solid=true,leg='#e9e9e3',mode=''}={}) {
    postures.rectangle(x,z,yaw,w,d,y+.636,y+.7565);
    const p=(u,v)=>local(x,z,yaw,u,v);
    if(mode==='teal')foldingDesk(x,y,z,yaw,w,d);
    else {
    box(x,y+.725,z,w,.063,d,wood?(zone==='offices'?'officeOak':'oak'):'inside',coat,yaw);
    box(x,y+.66,z,w-.069,.048,d-.08,'metal',leg,yaw);
    for(const dir of [-1,1])for(const side of [-1,1]){
      const q=p(dir*(w/2-.072),side*(d/2-.066));
      box(q[0],y+.329,q[1],.066,.662,.066,'metal',leg,yaw);
      box(q[0],y+.011,q[1],.068,.02,.069,'metal','#5a5b58',yaw);
    }
    }
    if(mode==='pc'||mode==='teal'||mode==='taupe')floorOutlet(x,y,z,yaw,w,d,mode==='pc');
    if(ports&&mode!=='teal') {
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
      chair(q[0],y,q[1],a+rand(-.032,.032),{type:pc||mode==='taupe'?'taupe':mode==='teal'?'teal':'desk',cushion:pc?'#c3b799':pick(['#79828a','#777e83','#727b82','#868c92']),frame:pc?'#939899':'#d2b183',label:pc?'坐在电脑前':'坐在阅览椅上'});
      let drawn=false;
      if(pc){
        const M=p(u,s*(both?.227:-.067));desktop(M[0],y+.76,M[1],a);
      } else if(props&&random()<.114) {
        const A=p(u,s*(both?.31:.03));
        deskBook(A[0],y+.757,A[1],a+rand(-.32,.32));drawn=true;
      }
      if(mode==='teal'||(mode==='taupe'&&x<0&&y>8))
        edgeStation(seating.at(-1),x,y,z,yaw,u,s,n,drawn);
    }
  }
  function desktop(x,y,z,yaw) {
    const p=(dx,dz)=>local(x,z,yaw,dx,dz);
    box(x,y+.016,z,.255,.032,.137,'metal','#45494a',yaw);
    const neck=p(0,-.047);
    box(neck[0],y+.154,neck[1],.061,.277,.049,'metal','#595e5f',yaw);
    const spine=p(0,-.032);
    box(spine[0],y+.255,spine[1],.114,.112,.053,'instrument','#43474b',yaw);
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
    box(KB[0],y+.014,KB[1],.359,.022,.129,'inside','#393b41',yaw);
    const pts=rect(-.175,-.061,.175,.061).map(q=>to3(local(KB[0],KB[1],yaw,...q),y+.0271));
    const keys=decal('reading-keyboard',384,134,(c,w,h)=>{
      paintRect(c,'#24282c',0,0,w,h);
      const rows=['◆ F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12','~ 1 2 3 4 5 6 7 8 9 0 - + ⌫','Tab Q W E R T Y U I O P [ ] |','Caps A S D F G H J K L : ⏎','Shift Z X C V B N M , . / ⇧','Ctrl ◆ Alt ⎵ Alt ▤ Ctrl ← ↑ →'];
      rows.forEach((r,j)=>{
        let x=4,dy=4+j*21;
        for(const ch of r.split(' ')){
          const dx=ch==='⎵'?109:ch==='⇧'||ch==='Shift'?42:ch==='⏎'||ch==='⌫'?37:ch.length>=3?29:21;
          paintRect(c,'#535658',x,dy,dx-2,19);paintRect(c,'#494c50',x+1,dy+2,dx-4,17);
          c.font='600 8px sans-serif';c.fillStyle='#f5f4ec';c.fillText(ch,x+3,dy+10);
          x+=dx;
        }
      });
      for(let j=0;j<5;j++)for(let k=0;k<3;k++){
        const u=317+k*21,v=25+j*21;
        paintRect(c,'#54585d',u,v,19,19);c.fillStyle='#f2efe2';c.fillText(String((j*3+k)%10),u+4,v+10);
      }
    });
    quad('label','#f5f5f3',pts[3],pts[2],pts[1],pts[0],keys);
    const led=p(.218,.026);
    box(led[0],y+.169,led[1],.011,.004,.004,'screen','#a1c2b0',yaw);
    for(const side of [-1,1])for(let i=0;i<8;i++){
      const q=p(side*(.121+i*.011),-.0249);
      box(q[0],y+.349,q[1],.006,.077,.003,'instrument','#202428',yaw);
    }
    const cable=(u,v)=>to3(p(u,v),y+.005);
    for(const list of [
      [cable(-.119,.188),cable(-.124,.125),cable(-.091,.085),cable(.103,.091)],
      [cable(.23,.209),cable(.198,.166),cable(.196,.108),cable(.153,.069),cable(.102,.075)]
    ]){
      const pts=new T.CatmullRomCurve3(list.map(q=>V(...q))).getPoints(8);
      for(let j=1;j<pts.length;j++)bar(pts[j-1].toArray(),pts[j].toArray(),.002,'instrument','#353d3f',4);
    }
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
  function stack(x,y,z,yaw,w=3.4,h=1.93,opts={}) {
    const {depth=.531,tiers=Math.floor((h-.06)/.30),both=true,back='#99948b',skin='#d6b58f',top='#d1c8b8',sign='',solid=true}=opts;
    const p=(u,v)=>local(x,z,yaw,u,v);
    const bin=Math.max(1,Math.round(w/.94)), W=w/bin;
    const gap=(h-.092)/tiers;
    // Selected end displays have a real recess, open down to the shelf.
    const show=sign==='新书'&&x===2.18?6:sign==='文化'&&z<5?3:
      sign==='J'&&z<0?11:sign==='G–H'&&z> -17?8:sign==='N–O'&&z< -17?10:
      sign==='工具书'?0:sign==='人文'&&x===-10.83&&z>5?9:-1;
    const activeBin=sign==='工具书'?5:1,activeTier=sign==='新书'?3:h>1.7?3:2;
    const centre=(activeBin+.5)*W-w*.5;
    const onShelf=y+.084+activeTier*gap;
    // Slightly dark centre blade and staggered book blocks establish readable
    // parallax at the end of each bay without a separate draw call per book.
    box(x,y+h*.5,z,w,h,.078,'inside',back,yaw);
    for(let i=0;i<=bin;i++) {
      const u=w*(i/bin-.5),q=p(u,0),outer=i===0||i===bin;
      box(q[0],y+h*.5,q[1],outer?.044:.019,h,depth,outer?'oak':'metal',outer?skin:top,yaw);
    }
    rackKit.uprights(p,y,h,depth,bin,w,yaw,both);
    for(let k=0;k<=tiers;k++) {
      const yy=y+.071+k*gap;
      box(x,yy,z,w,.026,depth,'metal',top,yaw);
      if(k===tiers)break;
      for(const side of both?[-1,1]:[1]){
        for(let i=0;i<bin;i++){
          const row=(random()*16)|0,shift=rand(.003,.68);
          const z0=(depth*.5-rand(.039,.066))*side,z1=(depth*.5-rand(.039,.066))*side;
          const start=i*W+.023-w*.5,end=(i+1)*W-.023-w*.5;
          const active=show>=0&&side===1&&i===activeBin&&k===activeTier;
          const space=rackKit.row(p,yy,yaw,start,end,side,depth,gap,z1,k,i,sign,active,shift);
          const a=p(start*side,z0),b=p((end-space)*side,z1);
          const hue=tint('#f4eee3',rand(.84,1.03));
          if(active){
            const mid=(start+end)*.5;
            stacks.add(a,p(mid-.135,z0),yy+.012,yy+gap-.016,hue,row,sign,depth*.42);
            stacks.add(p(mid+.135,z1),b,yy+.012,yy+gap-.016,hue,(row+7)%16,sign,depth*.42);
            const q=p(mid,depth*.5+.026),book=cradle(q[0],yy+.013,q[1],yaw,show);
            if(sign==='工具书')book.reading.reference=true;
          }else stacks.add(a,b,yy+.012,yy+gap-.016,hue,row,sign,depth*.42);
        }
      }
    }
    if(solid&&show<0)collider(x,y+h*.5,z,w+.035,h,depth,yaw);
    if(solid&&show>=0)displayCut(x,y,z,yaw,w+.035,h,depth,centre,onShelf,gap-.026);
    if(sign)for(const s of [-1,1]){
      const q=p((w/2+.026)*s,0);
      textAt(sign,q[0],y+h*.838,q[1],.414,.175,yaw+s*PI/2,'#ffffff',{bg:'#5e716a',px:37});
    }
    shadow(x,y,z,w*1.27,depth*2.51,yaw,.84);
  }

  // Powder-coated adjustable shelving. The outer cheeks are veneered while
  // the inner uprights have a 38 mm adjustment pitch and a folded front lip.
  function rackHardware(){
    const H=.0381,c=canvas(64,128),a=canvas(1024,1024);
    if(c){
      const g=c.createLinearGradient(0,0,64,0);
      for(const [x,s] of [[0,'#988f85'],[.048,'#e5e3db'],[.11,'#fcfcf8'],[.53,'#e1e2df'],[.91,'#eeeeec'],[1,'#9d9998']])g.addColorStop(x,s);
      paintRect(c,g,0,0,64,128);
      for(const [y,s] of [[2,'#ffffff'],[0,'#4e4f4b'],[-1,'#25282b']]){
        paintRect(c,s,27,36+y,10,52);paintRect(c,s,24,44+y,16,16);
      }
    }
    standard('rackTrack',{map:map(c,1,1),roughness:.38,metalness:.18},.117,.218);
    const mapA=map(a),labels=new Map();standard('rackTags',{map:mapA,roughness:.28,metalness:.03},.234,.34);
    function label(text){
      if(labels.has(text))return labels.get(text);
      const i=labels.size%128,x=i%4*256,y=(i>>2)*32;
      if(a){
        paintRect(a,'#264c44',x,y,256,32);
        paintRect(a,'#f1eee1',x+3,y+3,250,26);
        paintRect(a,'#407061',x+3,y+3,78,26);
        a.font='bold 16px '+cjk;a.textAlign='center';a.textBaseline='middle';a.fillStyle='#fffaed';a.fillText('琳  恩',x+41,y+17,64);
        a.font='600 19px '+cjk;a.fillStyle='#22332e';a.fillText(text,x+165,y+17,161);
        for(const i of [6,248])dot(a,'#adaba9',x+i,y+16,1.16);
      }
      const u=x/1024,v=1-(y+32)/1024;
      const result=[[u,v],[u+.25,v],[u+.25,v+.03125],[u,v+.03125]];
      labels.set(text,result);return result;
    }
    function plate(key,curve){
      const geo=new T.ExtrudeGeometry(curve,{depth:.00173,bevelEnabled:false,curveSegments:4});
      geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));protos.set(key,geo);
    }
    const face=new T.Shape();
    face.moveTo(0,0);face.lineTo(.084,0);face.lineTo(.084,.167);
    face.quadraticCurveTo(.084,.184,.066,.184);face.lineTo(.005,.184);face.lineTo(0,.178);face.closePath();
    const cut=new T.Path();cut.moveTo(.019,.011);cut.lineTo(.019,.101);
    cut.absarc(.042,.101,.023,PI,0,true);cut.lineTo(.065,.011);cut.closePath();
    face.holes.push(cut);plate('rackEnd',face);
    const back=new T.Shape();
    back.moveTo(0,0);back.lineTo(.147,0);back.lineTo(.147,.033);back.lineTo(.014,.184);back.lineTo(0,.184);back.closePath();
    const slot=new T.Path();
    slot.moveTo(.048,.014);slot.lineTo(.106,.014);slot.absarc(.106,.022,.008,-PI/2,PI/2,false);
    slot.lineTo(.048,.03);slot.absarc(.048,.022,.008,PI/2,PI*1.5,false);slot.closePath();
    back.holes.push(slot);plate('rackStay',back);
    function uprights(p,y,h,depth,bin,w,yaw,both){
      for(const side of both?[-1,1]:[1]){
        for(let i=0;i<=bin;i++){
          const u=(i/bin-.5)*w,inside=i>0&&i<bin;
          const l=inside?.0125:.0193;
          const px=(du,dv=.0008)=>p((u+du)*side,(depth*.5+dv)*side);
          sheet(px(-l),px(l),y+.037,y+h-.035,'rackTrack','#e1ded6',
            [[0,0],[1,0],[1,(h-.072)/H],[0,(h-.072)/H]],[.73,.73,.98,.98]);
          for(const d of [-1,1]){
            const q=px(d*l,-.022);
            box(q[0],y+h*.5,q[1],.0026,h-.028,.044,'metal','#b8b9b4',yaw);
          }
        }
      }
    }
    function row(p,yy,yaw,start,end,side,depth,gap,z1,k,i,tag,active,shift){
      const alpha=yaw+(side<0?PI:0);
      const px=(u,v)=>p(u*side,(depth*.5+v)*side);
      const full=active||gap<.218||end-start<.515;
      const special=tag==='技术'&&side<0&&i===4&&(k===2||k===4);
      const space=full?0:special?.282:shift>.562?.119+.177*clamp((shift-.567)/.113):0;
      if(space){
        const t=end-space+.002,d=Math.min(-.007,Math.abs(z1)-depth*.5+.0182),col=shift>.663?'#784343':shift>.617?'#b2a69a':'#bdb9ac';
        const q=px(t,d);
        stamp('rackEnd','metal',col,q[0],yy+.015,q[1],1,1,1,alpha);
        stamp('rackStay','metal',col,q[0],yy+.015,q[1],1,1,1,alpha+PI*.5);
        const h=px(t+.046,d-.071);
        box(h[0],yy+.0145,h[1],.096,.002,.15,'metal',col,alpha);
        const f=px(t+.083,d-.009);box(f[0],yy+.091,f[1],.0018,.151,.018,'metal',col,alpha);
        const foot=px(t+.050,d-.077);
        box(foot[0],yy+.0136,foot[1],.107,.00072,.164,'metal','#77756e',alpha);
      }
      if(tag&&((i+k)%3===0||special)){
        const l=start+.024,r=l+.147,q=px((l+r)*.5,.003);
        box(q[0],yy,q[1],.157,.024,.0078,'metal','#969894',alpha);
        sheet(px(l,.0074),px(r,.0074),yy-.0097,yy+.0097,'rackTags','#faf9ed',label(tag+'  ·  '+String.fromCharCode(65+i)));
        const e=px((l+r)*.5,.0083);
        box(e[0],yy+.0101,e[1],.153,.0017,.0025,'metal','#d1d3d1',alpha);
      }
      return space;
    }
    return {uprights,row};
  }
  const rackKit=rackHardware();

  // Four splayed shells sit on chrome swivels in the periodical lounge.
  // The actual arm is part of the folded pan; only the back and seat pads
  // are inset. Keep the upholstery as a single instanced, articulated part.
  function loungeBody() {
    const xyz=[],uv=[],gain=[],indices=[];
    const put=(x,y,z,u,v,g)=>{
      const k=xyz.length/3;
      xyz.push(x,y,z);uv.push(u,v);gain.push(g,g*.994,g*.986);return k;
    };
    // Rounded corners are described in the transverse plane, one arc per
    // change in direction. Keeping the folds aligned forms crisp mitres.
    function contour(poly,radius,n=4){
      const p=[];
      for(let i=0;i<poly.length;i++){
        const A=poly[(i+poly.length-1)%poly.length],B=poly[i],C=poly[(i+1)%poly.length];
        const d=Array.isArray(radius)?radius[i]:radius;
        const m=(P)=>Math.min(.469,d/Math.hypot(P[0]-B[0],P[1]-B[1]));
        const f=m(A),h=m(C);
        for(let j=0;j<=n;j++){
          const t=j/n,a=f*(1-t)**2,b=h*t*t;
          p.push([B[0]+a*(A[0]-B[0])+b*(C[0]-B[0]),B[1]+a*(A[1]-B[1])+b*(C[1]-B[1]),B[2]??1]);
        }
      }
      return p;
    }
    function loft(rings,closed,reverse=false){
      let first,prior;
      const tri=(a,b,c)=>reverse?indices.push(a,c,b):indices.push(a,b,c);
      for(const [j,row]of rings.entries()){
        const q=[];
        let u=0;
        for(let i=0;i<row.length;i++){
          const [x,y,z,g=1]=row[i],prev=row[Math.max(0,i-1)];
          u+=Math.hypot(x-prev[0],y-prev[1],z-prev[2]);q.push(put(x,y,z,u,y*.75+z*.84,g));
        }
        const N=q.length;
        if(j)for(let i=0;i<N;i++){
          const m=(i+1)%N;
          tri(prior[i],prior[m],q[m]);tri(prior[i],q[m],q[i]);
        }else first=q;
        prior=q;
      }
      if(Array.isArray(closed)){
        // Triangulate the original U-shaped cross-section, then apply the
        // same connectivity to the narrow rolled seam at either end.
        const faces=T.ShapeUtils.triangulateShape(closed.map(p=>new T.Vector2(p[0],p[1])),[]);
        for(const [a,b,c] of faces){
          tri(first[a],first[c],first[b]);tri(prior[a],prior[b],prior[c]);
        }
      }else if(closed)for(const [n,q]of [first,prior].entries()){
        const p=rings[n?rings.length-1:0],avg=a=>p.reduce((s,b)=>s+b[a],0)/p.length;
        const mid=put(avg(0),avg(1),avg(2),.45,.13,n?.912:.629);
        for(let i=0;i<q.length;i++){
          const nxt=(i+1)%q.length;
          tri(mid,q[n?i:nxt],q[n?nxt:i]);
        }
      }
    }
    const arm=[[-.196,.253,.58],[.196,.253,.58],[.418,.488,.805],[.418,.544,.964],[.367,.565,1.058],
      [.21,.355,.716],[-.21,.355,.716],[-.367,.565,1.058],[-.418,.544,.964],[-.418,.488,.805]];
    const panel=contour(arm,[.035,.035,.026,.028,.025,.012,.012,.025,.028,.026],4);
    const ribs=[[-.29,.029,.842],[-.287,.375,.937],[-.281,.806,1],[-.273,.95,.987],[-.259,1,1],
      [-.249,.997,.734],[-.246,1,.989],[-.123,1.003,1],[.085,1.004,.956],[.2,1,.924],[.27,.987,.886],
      [.289,.951,.913],[.297,.769,.883],[.301,.38,.654],[.303,.034,.543]];
    // Fold arms down into their base before closing the front of the pan.
    loft(ribs.map(([z,k,g])=>panel.map(([x,y,d])=>{
      const u=clamp((Math.abs(x)-.177)/.228);
      const cross=.288+u*.229;
      const pitch=(y-.273)*.058*(z+.07);
      return [x*(.944+.056*k),lerp(cross,y,k)+pitch,z+.017*u,g*d];
    })),panel);
    // The back wraps behind the arms and tucks over the rear gusset.
    const back=[[-.403,.506,.801],[.403,.506,.801],[.321,.818,1.04],[-.321,.818,1.04]];
    const loop=contour(back,[.053,.053,.065,.065],7);
    const bands=[[.142,.712,.635],[.147,.851,.793],[.16,.962,.97],[.176,.99,.993],[.196,1,1],
      [.217,1.004,.995],[.244,1,.971],[.249,.993,.654],[.253,1,.903],
      [.303,1,.902],[.316,.994,.974],[.329,.971,.984],[.336,.921,.951],[.342,.742,.939],[.345,.444,.926]];
    loft(bands.map(([z,k,g])=>loop.map(([x,y,d])=>{
      const py=.653+(y-.653)*k;
      return [x*k,py,z+(py-.643)*.274-.024*(x/.413)**2,g*d];
    })),true);
    // Supported triangular rear return, visible between the swivel and pad.
    const gusset=contour([[-.194,.254,.46],[.194,.254,.46],[.379,.529,.672],[-.379,.529,.672]],.023,4);
    loft([[.154,.754,.635],[.178,1,.715],[.23,1,.703],[.27,.972,1],[.273,.959,.787],[.281,.923,.519]].map(
      ([z,k,c])=>gusset.map(([x,y,g])=>[x*k,.381+(y-.381)*k,z+.16*(y-.38),c*g])),true);
    const outline=contour([[-.257,-.307],[.257,-.307],[.271,-.259],[.263,.166],[.217,.207],[-.217,.207],[-.263,.166],[-.271,-.259]],.049,4);
    const levels=[[.855,.32,.626],[.989,.342,.759],[1,.365,.886],[.994,.372,.608],[1,.375,.942],
      [1,.407,.984],[.983,.418,1.02],[.927,.429,.993],[.793,.438,.987],[.452,.441,.956]];
    loft(levels.map(([k,y,g])=>outline.map(([x,z])=>[x*k,y-.037*z,z*k,g])),true,true);
    const mesh=new T.BufferGeometry();
    for(const [key,a,n]of [['position',xyz,3],['uv',uv,2],['color',gain,3]])mesh.setAttribute(key,new T.Float32BufferAttribute(a,n));
    mesh.setIndex(indices);mesh.computeVertexNormals();return mesh;
  }
  const clubRows=[];
  let clubSeats;
  const clubQuaternion=new T.Quaternion(),clubAxis=V(0,1,0),clubAt=V(),clubPose=new T.Matrix4();
  function moveLounge(row){
    const {x,y,z,yaw,twist,drop,seat,cols}=row;
    const angle=yaw+twist;
    seat.a=-angle;seat.y=y+ground+.439-drop;
    clubPose.makeRotationY(angle).setPosition(x,y-drop,z);
    clubSeats.setMatrixAt(row.id,clubPose);clubSeats.instanceMatrix.needsUpdate=true;
    clubQuaternion.setFromAxisAngle(clubAxis,angle);
    for(const col of cols){
      if(!col.col)continue;
      const [h,v]=col.clubOffset;
      clubAt.set(x+baseX+Math.sin(angle)*v,y+ground+h-drop,z+baseZ+Math.cos(angle)*v);
      col.col.setTranslation(clubAt);col.col.setRotation(clubQuaternion);
    }
  }
  function swivel(dt){
    const player=lynnScene.player;
    for(const row of clubRows){
      const occupied=player?.seat===row.seat;
      if(!occupied&&!row.awake)continue;
      row.awake=true;
      const d=(occupied?-player.yaw-row.yaw:0)-row.twist;
      const arc=Math.atan2(Math.sin(d),Math.cos(d));
      const demand=row.twist+(occupied?Math.sign(arc)*Math.max(0,Math.abs(arc)-.222):arc);
      const h=occupied?.0137:0;
      const steps=Math.ceil(Math.min(.418,dt)*120),delta=steps?Math.min(dt,.418)/steps:0;
      for(let j=0;j<steps;j++){
        // A gas lift compresses by 14 mm and the swivel follows the hips.
        // The stationary feet remain fixed when the upper shell turns.
        const restoring=(demand-row.twist)*(occupied?39.6:6.7);
        row.spin+=(restoring-(occupied?9.11:4.51)*row.spin)*delta;
        row.twist+=row.spin*delta;
        row.speed+=((h-row.drop)*324-23.8*row.speed)*delta;
        row.drop+=row.speed*delta;
      }
      if(!occupied&&Math.abs(row.spin)+Math.abs(arc)<.0008&&row.drop<.0001){
        row.spin=row.twist=row.drop=row.speed=0;row.awake=false;
      }
      moveLounge(row);
    }
  }
  function loungeSetup(x,y,z,yaw,cushion,label,mark=true,solid=true){
    if(!protos.has('clubSeat')){
      const c=canvas(384,384);
      if(c){
        let k=2912;
        const data=c.createImageData(384,384);
        for(let j=0;j<384;j++)for(let i=0;i<384;i++){
          const n=(j*384+i)*4;
          const s=235+8.6*Math.sin((i+j)*PI*.5)+6.6*Math.cos((j-i)*PI/3)+
           4.8*Math.sin(j*PI*.5)+33*((k=Math.imul(k,1664525)+1013904223>>>0)/4294967296-.5);
          data.data[n]=s;data.data[n+1]=s+1.4;data.data[n+2]=s+2;data.data[n+3]=255;
        }
        c.putImageData(data,0,0);
      }
      const tex=map(c,.196,.188);
      standard('clubWeave',{map:tex,bumpMap:tex,bumpScale:.00071,roughness:.926},.184,.327);
      standard('clubFrame',{roughness:.119,metalness:.854},.021,.039);
      protos.set('clubSeat',loungeBody());
      clubSeats=new T.InstancedMesh(protos.get('clubSeat'),mat.clubWeave,8);
      clubSeats.name='报刊阅览 · 旋转布艺座椅';clubSeats.count=0;
      clubSeats.instanceMatrix.setUsage(T.DynamicDrawUsage);clubSeats.receiveShadow=true;
      getZone(zone).add(clubSeats);
      mediaTicks.push(swivel);
    }
    const id=clubSeats.count++,seat={x:x+baseX,y:y+ground+.439,z:z+baseZ,a:-yaw,label,scope:getZone(zone),posture:{floorY:y+ground}};
    clubSeats.setColorAt(id,color(cushion));
    const row={id,x,y,z,yaw,seat,awake:false,twist:0,spin:0,drop:0,speed:0,cols:[]};
    if(mark)seating.push(seat);
    if(solid){
      collider(x,y+.133,z,.213,.266,.213,yaw);
      for(const [h,v,size]of [[.417,-.002,[.795,.303,.602]],[.681,.257,[.675,.266,.193]]]){
        const [X,Z]=local(x,z,yaw,0,v);
        const col={center:world([X,y+h,Z]),size,yaw,track:true,active:true,clubOffset:[h,v]};
        colliders.push(col);row.cols.push(col);
      }
    }
    shadow(x,y,z,1.188,1.163,yaw);
    clubRows.push(row);moveLounge(row);
    cylinder(x,y+.284,z,.211,.045,'inside',tint(cushion,.696),false,22);
    cylinder(x,y+.269,z,.153,.031,'clubFrame','#8e8d88',false,20);
    cylinder(x,y+.162,z,.026,.205,'clubFrame','#eeeedd',false,18);
    cylinder(x,y+.096,z,.031,.097,'clubFrame','#c8c6bf',false,18);
    for(let k=0;k<4;k++){
      const a=.73+k*PI/2;
      const at=(d,h)=>to3(local(x,z,yaw,d*Math.cos(a),d*Math.sin(a)),y+h);
      // Cast chrome tapers from a shallow hub to four nylon glides.
      const p=at(.016,.068),q1=at(.316,.018);
      beam(p,q1,.019,.034,'clubFrame','#d3d2ca');
      const b=(d,h,u)=>to3(local(x,z,yaw,d*Math.cos(a)-u*Math.sin(a),d*Math.sin(a)+u*Math.cos(a)),y+h);
      for(const t of [-1,1]){
        const toe=b(.312,.025,t*.016),root=b(.017,.075,t*.014);
        bar(root,toe,.004,'clubFrame','#fafaf7',6);
        quad('clubFrame','#e9e8e4',root,toe,b(.312,.037,0),b(.017,.092,0));
      }
      beam(at(.019,.061),at(.316,.014),.009,.027,'clubFrame','#8e8d85');
      const q=at(.312,.01);
      cylinder(...q,.02,.015,'inside','#30312e',false,10);
    }
  }

  // The windowside tables in the architect's photographs have a few loose
  // belongings and a reader facing across the room. Keep other seats free.
  const nearWindows=[];
  function deskKit(x,y,z,yaw,kind,col='#59675d'){
    const at=(u,t,v)=>to3(local(x,z,yaw,u,v),y+t);
    const part=(u,t,v,w,h,d,c,material='metal')=>box(...at(u,t,v),w,h,d,material,c,yaw);
    const tip=(a,b,r,c,key='metal')=>bar(at(...a),at(...b),r,key,c,9);
    const highlight=(x,z,w,d)=>shadow(...at(x,-.0084,z),w,d,yaw,.919);
    if(kind==='flask'){
      // Profile of the insulated bottle, including the bead at the bottom,
      // the narrow polished band and the cap gasket.
      if(!protos.has('thermos')){
        const profile=[[0,0],[.031,0],[.033,.0008],[.034,.003],[.034,.011],[.0347,.012],[.03485,.014],
          [.03485,.174],[.03421,.178],[.03311,.181],[.0312,.184],[.028,.185],[.028,.19],[0,.19]];
        const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),30);
        g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));protos.set('thermos',g);
      }
      stamp('thermos','metal',col,x,y,z,1,1,1,yaw);
      for(const [h,r,d,c]of [[.008,.0344,.0037,'#999a99'],[.186,.031,.0059,'#bebbb0'],[.191,.03,.004,'#302e2d'],
          [.2075,.032,.0291,col],[.223,.0314,.0029,'#a0a29c'],[.2249,.029,.0014,col]]){
        cylinder(x,y+h,z,r,d,'metal',c,false,32);
      }
      for(let k=0;k<36;k++){
        const t=yaw+k*TAU/36;
        box(x+.032*Math.cos(t),y+.209,z+.032*Math.sin(t),.0008,.017,.0016,'metal',tint(col,.671),-t);
      }
      part(0,.043,.03472,.017,.00084,.00067,'#d2c7ae');
      part(0,.0401,.03472,.011,.00058,.00067,'#d2c7ae');
      highlight(0,0,.164,.169);collider(x,y+.112,z,.068,.224,.068,yaw);
    }else if(kind==='case'){
      stamp('seat','inside',col,x,y+.018,z,.081,.033,.199,yaw);
      part(.0015,.033,0,.0033,.0033,.173,'#3c3835');
      part(.003,.036,.057,.0048,.005,.0079,'#b9b7af');
      part(.004,.037,.069,.0046,.002,.024,'#a6a7a2');
      for(let t=0;t<46;t++)part(.0037,.0342,-.077+t*.00333,.00136,.00094,.00147,'#bbb9af');
      tip([.068,.004,-.089],[.077,.004,.032],.004,'#303638');
      tip([.077,.004,.032],[.0778,.004,.045],.00219,'#aeafa9');
      tip([.068,.009,-.085],[.071,.009,-.05],.00135,'#bdbdb9');
      highlight(.008,0,.173,.291);
    }else{
      // Open eyeglasses with two folded, overlapping temples.
      const ink='#554740';
      for(const s of [-1,1]){
        const lens=[];
        for(let i=0;i<=28;i++){
          const t=TAU*i/28;
          lens.push([s*.034+.028*Math.cos(t),.0048+.0016*Math.cos(2*t),.019*Math.sin(t)]);
        }
        for(let i=1;i<lens.length;i++)tip(lens[i-1],lens[i],.00129,ink);
        for(let i=2;i<lens.length;i++)tri('glass','#a2aba6',at(...lens[0]),at(...lens[i-1]),at(...lens[i]));
        tip([s*.064,.006,0],[s*.063,.018,.003],.0019,ink);
        tip([s*.063,.018,.003],[-s*.049,.023,.017],.0015,ink);
        tip([-s*.049,.023,.017],[-s*.079,.014,.021],.0018,ink);
      }
      tip([-.006,.006,0],[0,.009,-.006],.0014,ink);tip([0,.009,-.006],[.006,.006,0],.0014,ink);
      highlight(0,0,.19,.087);
    }
  }
  function edgeStation(place,x,y,z,yaw,u,side,n,props){
    const q=(delta,v)=>local(x,z,yaw,u+side*delta,side*v);
    const type=x>37?'east':x>33?'south':x>30?'teal':'court';
    const spot=nearWindows.length;
    const a=yaw+(side<0?PI:0);
    function setTool(dx,z0,theta,key,col){
      const [h,v]=q(dx,z0);deskKit(h,y+.757,v,a+theta,key,col);
    }
    if(type==='teal'&&side>0&&n===1){
      setTool(-.332,.21,.218,'flask','#6b8986');setTool(.338,.295,-.146,'case','#a47461');
    }else if(type==='east'&&n===1&&side<0)setTool(.317,.189,.061,'flask','#bb9b81');
    else if(type==='south'&&side>0&&n===0)setTool(-.267,.179,-.315,'glasses');
    else if(type==='court'&&n===1&&side<0)setTool(.307,.347,-.168,'case','#42556a');
    if(props||!((type==='teal'&&n===1&&side>0)||(type==='south'&&n===0&&side>0)||
       (type==='east'&&((n===2&&side<0)||(n===3&&side>0)))||(type==='court'&&side<0&&n===1)))return;
    nearWindows.push({place,writing:type==='east'||type==='court',spot,primary:type==='teal'});
  }
  let sideReadersReady=false;
  function installWindowReaders(){
    if(sideReadersReady||!climate||lynnScene.filmTake)return;
    const list=lynnScene.walkers?.readers;
    if(!list)return;
    sideReadersReady=true;
    const schedule=lynnScene.programmes??={};
    schedule.lynnWest=[[8.68,12.345],[14.088,18.821],[19.92,21.291]];
    schedule.lynnStudy=[[9.221,11.936],[12.415,15.116],[17.037,22.18]];
    for(const {place,spot,writing,primary}of nearWindows){
      if(list.some(a=>a.place===place))continue;
      const {x,y,z,a}=place,key=93861+spot;
      const s=windowRandom(133045+spot*2077);
      const o={place,x,y,z,yaw:PI-a,key,type:primary?3:[4,2,6,0,9,5,3][spot%7],
       activity:writing?'sit':'read',reading:!writing,scale:.921+.037*s(),width:.951+.054*s(),
       standing:false,id:-1,seed:s(),active:s(),neutralYaw:-.04+.08*s(),neutralPitch:.366+.047*s(),
       audience:primary||spot%2===0?'lynnWest':'lynnStudy'};
      if(writing&&lynnScene.data?.['scribe.bin']&&place.posture?.deskY!=null){
        place.desktop={top:place.posture.deskY-y,reach:place.posture.deskEdge+.194};
        windowPaper(o,true);
      }
      list.push(o);
    }
  }

  // Side-view references of the reading bay show two seat types, at the
  // same height as the main chairs. The bent tube is one continuous section.
  const readingChrome='#c8cece',graphite='#33383c';
  standard('bentSteel',{roughness:.241,metalness:.66},.124,.233);
  function chairTube(name,waypoints,radius,steps,closed=false,kind='bentSteel'){
    const path=new T.CatmullRomCurve3(waypoints.map(p=>V(...p)),closed);
    const g=new T.TubeGeometry(path,steps,radius,7,closed);
    g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
    protos.set(name,g);
  }
  function buildReadingChair(){
    const c=canvas(512,512);
    if(c){
      paintRect(c,'#6d7477',0,0,512,512);
      c.globalCompositeOperation='destination-out';
      for(let i=0;i<512;i+=9)for(let j=0;j<512;j+=8) {
        c.fillRect(i+(j%16?0:4.5),j,5.5,5.5);
      }
      c.globalCompositeOperation='source-over';
      for(let i=0;i<512;i+=16)paintRect(c,'#ffffff48',0,i+6,512,1.2);
    }
    standard('chairMesh',{map:map(c),roughness:.683,transparent:true,depthWrite:false,forceSinglePass:true},.183,.254);
    // Mesh back with a shallow lumbar bend; in the mid section the cloth
    // wraps away from the spine and towards both side rails.
    const p=[],u=[],rgb=[],ix=[],W=12,H=10;
    const at=(m,t)=>[
      m*(.205+.011*t),.426+.384*t-.017*Math.pow(m,8)*Math.pow(t,8),
      .204+.073*t-.04*Math.sin(PI*t)-.044*m*m*(.68+.32*t)
    ];
    for(let i=0;i<=H;i++)for(let j=0;j<=W;j++){
      const k=p.length/3,m=j/W*2-1,t=i/H;
      p.push(...at(m,t));u.push(j/W,t);
      const s=.68+.25*t-.11*m*m;rgb.push(s,s,s);
      if(i&&j)ix.push(k-W-2,k-W-1,k,k-W-2,k,k-1);
    }
    const g=new T.BufferGeometry();
    for(const [name,d,n] of [['position',p,3],['color',rgb,3],['uv',u,2]])g.setAttribute(name,new T.Float32BufferAttribute(d,n));
    g.setIndex(ix);g.computeVertexNormals();protos.set('tealNet',g);
    const frame=[];
    for(const side of [-1,1]){
      for(let i=0;i<7;i++)frame.push(...[at(side,side<0?i/7:1-i/7)]);
      for(let j=0;j<7;j++)frame.push(at(side*(1-j/3.5),side<0?1:0));
    }
    chairTube('tealMoulding',frame,.016,56,true);
    const contour=[[-.215,.367,.136],[-.215,.372,-.11],[-.215,.365,-.184],[-.215,.336,-.21],
      [-.215,.282,-.218],[-.215,.115,-.206],[-.215,.057,-.188],[-.215,.028,-.154],
      [-.215,.019,-.048],[-.215,.019,.168],[-.211,.019,.22],[-.183,.019,.244],[-.095,.019,.245]];
    chairTube('tealSled',[...contour,...contour.map(([x,y,z])=>[-x,y,z]).reverse()],.0123,60);
    for(const side of [-1,1]){
      const a=side*.223;
      chairTube('tealArm'+side,[[a,.374,-.096],[a,.445,-.093],[a,.53,-.06],[a,.572,.019],
        [a,.592,.106],[a,.597,.185],[a,.567,.213],[a,.448,.197],[a,.38,.159]],.0098,26);
      const b=side*.232;
      chairTube('taupeFront'+side,[[b,.021,-.207],[b,.374,-.161],[b,.485,-.128],[b,.566,-.081],
        [b,.608,.011],[b,.611,.086],[b,.609,.162],[b,.604,.209]],.0115,26);
      chairTube('taupeBack'+side,[[b,.018,.273],[b,.405,.137],[b,.577,.171],[b,.588,.187],[b,.592,.204]],.0127,15);
    }
  }
  buildReadingChair();
  function readingSeat(x,y,z,yaw,type,label,mark,solid){
    const cyan=type==='teal',col=cyan?'#367f81':'#d0b992';
    const p=(u,v)=>local(x,z,yaw,u,v);
    const sub=(u,v,t,w,h,d,ink,key='bentSteel')=>{
      const q=p(u,v);box(q[0],y+t,q[1],w,h,d,key,ink,yaw);
    };
    const wire=(k,col,key='bentSteel')=>stamp(k,key,col,x,y,z,1,1,1,yaw);
    stamp('seat','inside',col,x,y+(cyan?.428:.415),z,.453,cyan?.056:.082,.442,yaw,.016);
    stamp('seat','inside',cyan?'#313737':'#7e664c',x,y+(cyan?.392:.369),z,.455,.025,.44,yaw);
    if(cyan){
      wire('tealNet','#999fa1','chairMesh');wire('tealMoulding',graphite,'inside');wire('tealSled',readingChrome);
      for(const side of [-1,1]){
        wire('tealArm'+side,graphite,'inside');
        sub(.223*side,.081,.594,.031,.015,.172,'#373b3c','inside');
        for(const t of [-.116,.128]){
          sub(.215*side,t,.013,.031,.026,.048,'#464742','inside');
          sub(.186*side,t,.377,.059,.022,.032,'#4e5557','metal');
        }
      }
    }else{
      const q=p(0,.227);
      stamp('back','inside',col,...[q[0],y+.663,q[1]],.471,.092,.431,yaw,-PI/2+.142);
      const k=p(0,.204);
      stamp('back','inside','#d5bf9e',k[0],y+.644,k[1],.409,.071,.357,yaw,-PI/2+.153);
      for(const side of [-1,1]){
        wire('taupeFront'+side,readingChrome);wire('taupeBack'+side,readingChrome);
        for(const [t,yc]of [[-.208,.014],[.271,.014]]){
          sub(.232*side,t,yc,.031,.025,.03,'#484941','inside');
        }
        sub(.224*side,.196,.598,.042,.027,.041,'#bcc1be');
        sub(.218*side,-.139,.371,.045,.031,.048,'#707171');
        sub(.218*side,.135,.371,.045,.031,.048,'#707171');
      }
    }
    shadow(x,y,z,.839,.861,yaw);
    if(mark)seatMarker(x,y+.456,z,yaw,label,y);
    if(solid)collider(x,y+.344,z,.451*.985,.686,.449*1.08,yaw);
  }
  // Folding desks on locking castors. Preserve the reading surface, the
  // knee clearance and the seat transform of a regular two-sided station.
  function foldingDesk(x,y,z,yaw,w,d){
    const count=Math.max(1,Math.round(w/1.8)),L=w/count;
    const p=(u,v,t)=>to3(local(x,z,yaw,u,v),y+t);
    const B=(x,z,t,w,h,d,k,c)=>box(...p(x,z,t),w,h,d,k,c,yaw);
    const white='#f3f2ec',off='#dcddd7';
    for(let i=0;i<count;i++)for(const side of [-1,1]){
      const base=-w*.5+L*(i+.5),middle=side*d*.25;
      B(base,middle,.74,L-.007,.033,d*.5-.004,'inside',white);
      B(base,middle,.721,L-.013,.006,d*.5-.009,'metal','#dadbd7');
      B(base,middle,.669,L-.162,.052,.056,'metal',off);
      for(const dx of [-1,1]){
        const u=base+dx*(L*.5-.114);
        B(u,middle,.682,.057,.046,d*.5-.043,'metal',off);
        B(u,middle,.461,.047,.391,.049,'metal',white);
        B(u,middle,.285,.052,.056,.054,'metal','#9a9e9c');
        for(const dir of [-1,1]){
          const foot=middle+dir*(d*.25-.069),v=middle+dir*.038;
          beam(p(u,middle,.274),p(u,foot,.067),.034,.029,'metal',off);
          beam(p(u,middle,.549),p(u,v+dir*.124,.678),.016,.024,'metal',off);
          B(u,foot,.058,.027,.035,.045,'metal','#969992');
          stamp('cyl10','metal','#393c3d',...p(u,foot,.026),.026,.033,.026,yaw,0,PI/2);
          stamp('cyl8','metal','#989d9c',...p(u,foot,.026),.012,.036,.012,yaw,0,PI/2);
        }
      }
    }
  }
  function floorOutlet(x,y,z,yaw,w,d,lead){
    const p=(u,v,t)=>to3(local(x,z,yaw,u,v),y+t);
    const B=(u,v,t,w,h,d,c)=>box(...p(u,v,t),w,h,d,'metal',c,yaw);
    const v=d*.18,u=w*.5-.174;
    B(u,v,.015,.123,.012,.123,'#8f774e');
    B(u,v,.023,.112,.004,.113,'#c1ab77');
    B(u,v,.027,.083,.008,.079,'#988056');
    B(u,v,.032,.069,.005,.065,'#cdb784');
    for(const i of [-1,1]){
      B(u+i*.042,v-.039,.027,.005,.004,.005,'#514f47');
      B(u+i*.042,v+.039,.027,.005,.004,.005,'#514f47');
    }
    if(lead){
      for(const [a,b] of [[.039,.048],[.069,.094]])B(u,v,b,.04,a,.024,'#59534a');
      const x0=w*.5-.082;
      const points=[[u,v,.123],[u-.034,v,.154],[u-.106,v,.113],[u-.121,v,.029],[u-.094,v+.05,.014],
        [x0-.029,d*.42,.014],[x0,d*.42,.054],[x0,d*.42,.631],[x0-.13,d*.246,.647]];
      for(let k=1;k<points.length;k++)bar(p(...points[k-1]),p(...points[k]),.0038,'inside','#353739',6);
    }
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
  function bamboo(x,z) {
    for(let i=0;i<13;i++){
      const a=i*2.399,r=.1+Math.sqrt(i/13)*.82;
      const p=[x+Math.cos(a)*r,z+Math.sin(a)*r],h=rand(1.83,3.33);
      const d=[rand(-.17,.17),rand(-.17,.17)];
      const at=t=>[p[0]+t*d[0],.02+t*h,p[1]+t*d[1]];
      bar(at(0),at(1),rand(.012,.021),'green',pick(['#938951','#80864c','#bd9855']),6);
      for(let j=0;j<6;j++){
        const yy=.28+j*.115;
        const node=at(yy),angle=j*2.399+i*.9;
        const tip=[node[0]+Math.sin(angle)*rand(.14,.47),node[1]+rand(.09,.39),node[2]+Math.cos(angle)*rand(.14,.47)];
        bar(node,tip,.0079,'green','#87904b',5);
        for(let k=0;k<8;k++){
          const q=tip.map((n,i)=>lerp(node[i],n,.35+k*.10));
          arcLeaf(q,angle+k*.72,.03,rand(.068,.149),rand(.188,.371),rand(-.259,.289),
            pick(['#6d982f','#569122','#869e3b','#4e842e','#77a73d','#327035']));
        }
      }
    }
    shadow(x,.012,z,2.7,2.7);
  }
  function greeneries() {
    // The ends of the planted court are visible through the glass behind
    // the recommendation shelf. Low liriope runs below the bamboo stems.
    const gateSeed=seed;
    for(const [x,z] of [[2.496,-8.237],[4.765,-8.166],[7.996,-8.265]])bamboo(x,z);
    for(let i=0;i<138;i++){
      const t=i/138,x=1.287+6.522*t,z=-8.785+rand(-.377,.553);
      const r=rand(.186,.373),count=6+Math.floor(rand(0,4.9));
      for(let j=0;j<count;j++){
        const a=j*2.419+t*17.87;
        arcLeaf([x,.027,z],a,rand(.069,.196),rand(.119,.278),r*rand(.913,1.41),rand(.12,.59),pick(['#3c732a','#638c34','#92ab5a','#326331','#52752d']));
      }
    }
    shadow(4.627,.021,-8.804,8.531,2.773);
    seed=gateSeed;
    for(const p of [[5.1,-5.14],[13.95,-6.89],[18.03,-6.10],[19.72,-7.58],[8.57,-2.84]])bamboo(...p);
    for(const [x,y,z,r] of [[-9.46,0,.69,.32],[-9.44,0,5.14,.34],[-18.82,0,-16.17,.26],[-.91,F2,4.83,.31],[13.47,F3,11.69,.314],[-8.9,F3,-17.2,.29],[-29.44,F3,8.36,.3]])planter(x,y,z,r);
    for(const [x,z0,z1] of [[-19.14,1.23,8.04],[-19.09,.33,.97],[-19.13,10.78,11.9]]) {
      const cz=(z0+z1)*.5;
      box(x,.021,cz,1.134,.042,z1-z0,'pebbles','#dddcd7');
      box(x+.19,.047,cz,.722,.024,z1-z0,'stone','#473e33');
      for(let z=z0;z<z1;z+=.19) {
        for(let i=0;i<7;i++)arcLeaf([x+rand(.07,.39),.053,z],rand(-PI,PI),.12,rand(.364,.7),rand(.33,.71),rand(.16,.67),pick(['#6e9c31','#628a33','#64912e','#477526']));
      }
      collider(x+.07,.202,cz,.892,.403,z1-z0);
      shadow(x+.32,.054,cz,2.03,z1-z0+.6);
    }
  }

  // The two perpendicular cabinets in the entrance lounge have different
  // display widths. The school photograph shows three magazines per bay,
  // two broad folded newspapers opposite and loose back issues underneath.
  function magazineRack(x,y,z,w,yaw=0,news=false) {
    if(!mat.periodicals){
      let print=campusTextures?.['lynn-racks']||null;
      if(!print&&assets?.['lynn-racks.webp'] && typeof document!=='undefined'){
        print=new T.TextureLoader().load(assets['lynn-racks.webp']);
        print.colorSpace=T.SRGBColorSpace;print.anisotropy=8;textures.add(print);
      }
      standard('periodicals',{map:print,roughness:.613,side:T.DoubleSide},.241,.351);
    }
    const n=6,slot=w/n,step=.363,front=.321,angle=.649;
    const pitch=Math.sin(angle),tilt=Math.cos(angle);
    const point=(u,h,v)=>to3(local(x,z,yaw,u,v),y+h);
    const c=(u,h,v,width,height,depth,col='#e6d9ba',slope=0,key='oak')=>{
      box(...point(u,h,v),width,height,depth,key,col,yaw,false,slope);
    };
    const range=(i,label=false)=>{
      const W=news?340:256,H=news?224:344;
      const X=(i%(news?6:8))*W,Y=(news?1376:0)+Math.floor(i/(news?6:8))*H;
      const v=label?[Y+H-23,Y+H-2]:[Y+1.6,Y+H-26.5];
      const mapUV=(u,t)=>[(X+1.58+(W-3.16)*u)/2048,1-(v[1]+(v[0]-v[1])*t)/2048];
      return (l=0,r=1)=>[mapUV(l,0),mapUV(r,0),mapUV(r,1),mapUV(l,1)];
    };
    const items=news?[
       [[3,-1],[0,11],[-1,8],[13,-1],[6,14],[-1,5]],
       [[16,17],[7,12],[9,10],[4,15],[2,-1],[1,0]]
    ]:[
       [[-1,8,20],[-1,21,-1],[29,-1,13],[24,26,-1],[30,-1,22],[6,17,-1]],
       [[-1,3,-1],[0,-1,1],[2,11,14],[5,15,7],[-1,18,4],[9,12,27]]
    ];
    // A crease through the centre of each newspaper and a soft vertical
    // crown on the periodicals catch the light as the eye moves past.
    function issue(id,u,h,v,width,height,depth,slope,lean=0,folded=false){
      const C=Math.cos(slope),S=Math.sin(slope);
      const p=(a,b,off=0)=>{
        const s=(a-.5)*width,t=height*b;
        const curve=folded?.004*(Math.sin(PI*a)+Math.cos(PI*2*a)-.4):
          news?-.0033*Math.max(0,1-10*Math.abs(a-.5))+.0027*Math.sin(Math.PI*a):.0029*Math.sin(PI*a);
        const d=off+curve+Math.sin(PI*a)*b*lean*.023+.00141*(b-.5)*(a-.45);
        return point(u+s+t*lean,h+C*t+S*d,v-S*t+C*d);
      };
      const uv=range(id),tint='#fffdf6',paper=news?'#d7cdb5':'#d4ccba';
      const cuts=news?[0,.29,.469,.5,.54,.85,1]:[0,.21,.56,.86,1];
      for(let j=0;j+1<cuts.length;j++){
        const a=cuts[j],b=cuts[j+1];
        quad('periodicals',tint,p(a,0),p(b,0),p(b,1),p(a,1),uv(a,b),folded?[.74,.74,.66,.66]:[.76,.76,.98,.98]);
        quad('paper',paper,p(a,1),p(b,1),p(b,1,-depth),p(a,1,-depth));
        quad('paper','#c5bca8',p(a,0,-depth),p(b,0,-depth),p(b,0),p(a,0));
      }
      for(const r of [0,1])quad('paper',r?paper:'#877c6d',p(r,0),p(r,1),p(r,1,-depth),p(r,0,-depth));
      quad('paper','#c8c5b3',p(1,0,-depth),p(0,0,-depth),p(0,1,-depth),p(1,1,-depth));
    }
    c(0,.601,.009,w,1.165,.026,'#c6b18f');
    c(0,.049,.164,w-.012,.082,.329,'#d6c393');
    c(0,.012,.161,w-.027,.023,.306,'#82694e');
    for(let i=0;i<=n;i++){
      const q=w*(i/n-.5),d=i===0||i===n?.024:.028;
      c(q,.63,.172,d,1.106,.356);
      c(q,.633,.3508,.006,1.083,.002,'#93836e');
    }
    for(let j=0;j<4;j++){
      const H=.087+j*step;
      c(0,H,.17,w+.027,j===3?.026:.022,.366,j===3?'#ebdfc4':'#ddd0b0');
      if(j===3)break;
      if(j>0){
       c(0,H+.041,.347,w,.06,.019,'#dbcaab');
       c(0,H+.072,.347,w,.004,.018,'#f3e6cd');
      }
      for(let i=0;i<n;i++){
        const u0=slot*(i+.5)-w*.5;
        const length=slot-.032;
        if(!j){
          // Stacked copies slide a little out of alignment at the bottom.
          const piles=news?[2,0,1,3,0,2]:[1,2,1,0,2,1];
          for(let s=0;s<piles[i];s++){
            const uu=u0+(s-(piles[i]-1)*.5)*(piles[i]>2?.284:.352);
            for(let l=0;l<3+(i+s)%3;l++)
              issue((s*11+i*5+l)%(news?18:32),uu+.009*Math.sin(i+3*l),.106+.0083*l,.311-.011*Math.cos(l),news?.277:.221,.216,.0081,PI*.5,.021*Math.sin(i+7*l),true);
          }
          // Shadowed interior of the storage compartment.
          quad('inside','#bfa983',point(u0-length*.5,.098,.023),point(u0+length*.5,.098,.023),
            point(u0+length*.5,.44,.023),point(u0-length*.5,.44,.023),IDENTITY_UV,[.31,.31,.56,.56]);
          continue;
        }
        const run=.425;
        c(u0,H+.009+run*tilt*.5,front-run*pitch*.5,length,run,.019,'#dcd0af',-angle);
        const list=items[j-1][i];
        for(const [k,id]of list.entries()){
           const shift=(k+.5)/list.length-.5;
           const u=u0+shift*(length-.016);
           if(id<0)continue;
           const scale=1+.015*Math.sin(id*37.812+j*4);
           const width=(news?.326:.214)*scale,height=(news?.214:.285)*scale;
           const d=news?.0059:.013;
           issue(id,u,H+.023,front+.009,width,height,d,angle,.021*Math.sin((id+4)*41));
           const a=news?.077:.069,v=.3577;
           quad('periodicals','#ffffff',point(u-a,H+.022,v),point(u+a,H+.022,v),
             point(u+a,H+.046,v),point(u-a,H+.046,v),range(id,true)());
        }
      }
    }
    if(!news){
      const codes=[16,5,10,23,30,19,28,25,13,31,2,26];
      const charts=serialPlates(T,assets,textures,standard,campusTextures?.['lynn-issues']);
      const h=.087+3*step+.014;
      for(let j=0;j<codes.length;j++){
        const u=w*(j+.5)/codes.length-w*.5;
        const slope=.556;
        c(u,h+.01,.171,.235,.018,.287);
        for(const d of [-1,1])c(u,h+.120,.17+d*.067,.225,.251,.011,'#decea6',-d*slope);
        const print=charts?.get(codes[j]);
        if(print){
          // Bound issues rest on the pitched timber back and the narrow
          // horizontal shelf. Their lower lip catches the board before it
          // can slide out, leaving the right edge free to draw by hand.
          const rail=.3404;
          c(u,h+.039,rail,.234,.039,.011,'#e6d2a2');
          c(u,h+.0595,rail,.236,.0026,.013,'#fff1d1');
          const support=(height,v,size,angle)=>{
            const q=new T.Quaternion().setFromEuler(new T.Euler(angle,yaw,0,'YXZ'));
            colliders.push({center:world(point(u,height,v)),size,quaternion:q,serial:print.meta[0]});
          };
          support(h+.01,.171,[.235,.018,.287],0);
          support(h+.039,rail,[.234,.039,.011],0);
          for(const d of [-1,1])support(h+.120,.17+d*.067,[.225,.251,.011],-d*slope);
          const [sx,sy,sz]=point(u,h+.14646,.24734);
          const copy=movableBook(sx,sy-.1401,sz,yaw,print.slot,true,print);
          copy.mesh.rotation.set(PI*.5-slope,yaw,0,'YXZ');copy.quat.copy(copy.mesh.quaternion);
          copy.label='抽出'+copy.mesh.name+'合订本';
          copy.friction=.88;
          copy.hint='近旁红灰沙发可以坐下阅读，R 放回架上。';
          const v=rail+.0058,a=.091;
          quad('periodicals','#ffffff',point(u-a,h+.024,v),point(u+a,h+.024,v),
             point(u+a,h+.052,v),point(u-a,h+.052,v),range(codes[j],true)());
        }else{
          c(u,h+.023,.323,.234,.036,.011,'#e8d9b2');
          issue(codes[j],u,h+.021,.321,.206,.271,.011,slope,-.025*Math.cos(17*j));
          collider(...point(u,1.31,.17),.235,.259,.318,yaw);
        }
      }
    }
    collider(...point(0,.595,.172),w+.021,1.19,.383,yaw);
    shadow(...point(0,.001,.171),w*1.093,.962,yaw);
  }

  // The project on the north end panel and the book selection are an
  // illustration of the public Scholar Recommend programme at this library.
  const shelfQuestions=[
    '从第一张星图到现代实验室，记录一项发现经过了谁的手。',
    '一根直尺、一只圆规，怎样画出三条边相等的三角形？',
    '观察几株同科的植物，找出它们适应不同环境的细节。',
    '试着按一段行程画地图，把沿途的山川和草木标在图上。',
    '在树下静坐五分钟，看看一只蚂蚁会怎样绕过障碍。',
    '两只相隔很远的钟，怎样才能确定它们指示同一时刻？',
    '挑一句喜欢的小诗，想象诗里的一天从什么时候开始。',
    '傍晚面朝西方，记下最先出现的三颗星各在什么位置。',
    '同一段话换个停顿，听起来会多出哪些意思？'
  ];
  const shelfPoems=['发现的路径','尺规的世界','演化与环境','山川有迹','庭院里的昆虫','两地的时钟','一页短诗','落日以后','声音与意义'];
  const backdropTones=['#cf3d56','#007c86','#ec612c','#5b696a','#ba9335','#21447f','#1a579b','#917020','#775053'];

  function typeScholar(c,x,y,w,h,tone='#ac2034') {
    if(!c)return;
    c.save();c.translate(x,y);c.scale(w/209,h/99);
    c.fillStyle=tone;
    // Tapered brush strokes with a broad entrance, a thinner turn and a
    // narrow exit. Coordinates are local to the two-character inscription.
    const brush=(a)=>{
      c.beginPath();
      for(let i=0;i<a.length;i+=3){
        const l=Math.max(0,i-3),r=Math.min(a.length-3,i+3);
        const dx=a[r]-a[l],dy=a[r+1]-a[l+1],k=a[i+2]/(Math.hypot(dx,dy)||1);
        c.lineTo(a[i]+dy*k,a[i+1]-dx*k);
      }
      for(let i=a.length-3;i>=0;i-=3){
        const l=Math.max(0,i-3),r=Math.min(a.length-3,i+3);
        const dx=a[r]-a[l],dy=a[r+1]-a[l+1],k=a[i+2]/(Math.hypot(dx,dy)||1);
        c.lineTo(a[i]-dy*k,a[i+1]+dx*k);
      }
      c.closePath();c.fill();
    };
    brush([23,12,1.8,27,19,4,25,38,3.1,24,57,3.6,29,61,.3]);
    brush([25,17,1,37,15,3,68,8,3,77,9,4.4,80,12,4,72,34,2.6,65,52,3.9,59,53,.9]);
    brush([26,36,.2,43,32,2.8,69,28,3,73,29,1]);
    brush([51,13,2,49,25,4,45,45,3,45,50,.9]);
    brush([26,53,1,37,50,3.3,66,46,3.2,70,49,.4]);
    brush([16,65,1,13,76,3.1,7,81,4.7,5,79,.4]);
    brush([35,58,1,29,69,3.5,32,80,4.5,43,87,4.2,63,89,4.7,72,86,2.4,72,77,.5]);
    brush([47,57,.3,55,62,4.3,58,69,1]);
    brush([75,56,1,89,64,5,96,70,1]);
    brush([155,3,.3,162,8,4.8,166,16,1]);
    brush([128,28,1,143,24,4,184,17,3.4,203,16,3.2,205,18,.4]);
    brush([133,24,1.4,134,30,4.1,127,52,3.7,117,74,2.8,105,87,.3]);
    brush([137,42,1,150,42,3.5,191,34,3.3,198,36,.6]);
    brush([167,26,1.7,161,38,4.6,143,60,3.8,147,61,2,181,54,2.8,188,55,.2]);
    brush([124,80,.6,145,75,4.1,185,68,3.2,203,69,.7]);
    brush([170,42,1,168,52,4.8,164,77,3.2,161,97,2.4,160,91,.2]);
    c.restore();
  }
  function curatedPrint(){
    const paper=canvas(2048,2048),serif='"Noto Serif CJK SC", "Songti SC", "SimSun", '+cjk;
    function tissue(x,y,w,h,dw,dh,draw){
      if(paper){
        paper.save();paper.translate(x,y);paper.scale(w/dw,h/dh);
        paper.beginPath();paper.rect(0,0,dw,dh);paper.clip();draw(paper,dw,dh);paper.restore();
      }
      const a=(x+1.9)/2048,b=(x+w-1.9)/2048,l=1-(y+h-1.9)/2048,t=1-(y+1.9)/2048;
      return [[a,l],[b,l],[b,t],[a,t]];
    }
    const text=(c,what,x,y,px,color,family=serif,weight='500',length=900,align='center')=>{
      c.font=weight+' '+px+'px '+family;c.textAlign=align;c.fillStyle=color;
      c.fillText(what,x,y,length);
    };
    const head=tissue(0,0,2048,212,2048,212,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#50c4e1');g.addColorStop(.56,'#64d0ed');g.addColorStop(1,'#d6f4e4');
      paintRect(c,g,0,0,w,h);
      for(let j=0;j<8;j++){
        c.fillStyle=['#ffe6a8','#fffef1','#fefbd7','#fbc542','#f48f26','#1a809b','#48bfcd','#318999'][j];
        c.beginPath();c.moveTo(-2,32+25*j);
        c.bezierCurveTo(481,12+55*j,637,114+26*j,897,124+15*j);
        c.bezierCurveTo(1126,147+16*j,1328,-128+34*j,1696,197+6*j);
        c.bezierCurveTo(1741,-23+j*21,1743+j*31,-7+j*11,2052,31+26*j);
        c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fill();
      }
      for(let i=0;i<90;i++){
        const j=i/90;
        c.beginPath();c.moveTo(1042+470*j,176-124*j+41*j*j);
        c.lineTo(1099+447*j,139-137*j+108*j*j);
        c.strokeStyle='rgba(24,120,145,.12)';c.lineWidth=2;c.stroke();
      }
      typeScholar(c,857,46,255,143,'#dc2838');
    });
    const feature=tissue(0,212,460,1664,528,1840,(c,w,h)=>{
      paintRect(c,'#d9dfda',0,0,w,h);
      typeScholar(c,192,155,146,86);
      text(c,'Scholar Recommend',264,304,42,'#6d1a32','cursive','italic 500',404);
      line(c,'#b8b7ab',45,336,483,336,1);
      let row=0;
      for(const msg of ['图书馆于 2018 年','推出 Scholar Recommend 活动，','邀请老师和同学们','分享对自己影响最深的一本书。','','每本书背后都有一段','只有推荐人才知道的故事。','它也许与一次实验有关，','也许陪伴着一次远行。','','翻一张荐书卡，','看看哪本书会打动你。']){
        text(c,msg,264,421+row*68,31,'#192527',serif,600,459);row++;
      }
      line(c,'#aaab9e',90,1305,438,1305,1);
      text(c,'南方科技大学图书馆',264,1372,22,'#525a56',cjk,500);
    });
    const logo=tissue(0,1876,460,172,460,172,(c,w,h)=>{
      paintRect(c,'#f5f4ef',0,0,w,h);typeScholar(c,75,7,310,160);
    });
    const notes=[];
    for(let k=0;k<9;k++)notes.push(tissue(460+(k%3)*280,212+Math.floor(k/3)*416,280,416,420,624,(c,w,h)=>{
      const color=backdropTones[k],title=coverWords[k];
      paintRect(c,color,0,0,w,h);
      text(c,'思 库',210,53,30,'#fffbec',serif,700);
      text(c,'Scholar Recommend',210,80,15,'#fff5d9','serif','italic 500');
      line(c,'#fffcdb99',30,112,w-30,112);
      text(c,title,210,177,43,'#fffdf2',serif,700,356);
      text(c,editions[k][1],210,206,16,'#fffef1','serif','500',367);
      c.save();c.translate(32,266);jacket(c,125,181,k);c.restore();
      text(c,shelfPoems[k],178,271,22,'#ffefce',serif,700,219,'left');
      const body=shelfQuestions[k];
      for(let i=0;i<body.length;i+=9)text(c,body.slice(i,i+9),178,313+i*3.5,22,'#fffbf2',serif,500,213,'left');
      line(c,'#fff4dd88',29,496,398,496);
      text(c,editions[k][6],32,536,19,'#fff3da','serif','500',140,'left');
      text(c,'南方科技大学图书馆',390,585,16,'#fff9e9',cjk,500,350,'right');
    }));
    const titles=['声学基础','流体力学','文心雕龙','瓦尔登湖','气象学','云图','海岸植物','诗经','山川考','建筑十书','梦溪笔谈','呐喊','地心游记','天工开物','文艺复兴','论语','光与色','深圳地理','音乐美学','人类群星闪耀时','周易','唐诗三百首','数学简史','傅里叶分析'];
    const colors=['#dec762','#a2c9c6','#4c8794','#b4bf7e','#efeae4','#2a96bd','#d2d9c5','#d54b29','#31717c','#e8a034','#a92b22','#e7e0d4','#e8d6ab','#bda090','#e27d34','#1e4652','#efe8d8','#6b9d62','#c94d44','#dae5df','#7f613f','#f0e7e0','#85acad','#e6a83a'];
    const covers=[];
    for(let k=0;k<24;k++){
      covers.push(tissue(1300+(k%4)*187,212+Math.floor(k/4)*298,187,298,374,596,(c,w,h)=>{
        const ink=[2,5,7,8,10,14,15,17,18,20].includes(k)?'#fff5df':'#182e39';
        paintRect(c,colors[k],0,0,w,h);
        if(k%4===0){
          for(let i=0;i<62;i++){
            c.beginPath();
            for(let a=0;a<=385;a+=3)c.lineTo(a,227+i*4.5+Math.sin(a*.026+i*.07)*22+Math.cos(a*.035+i*.1)*20);
            c.strokeStyle=ink;c.lineWidth=1;c.stroke();
          }
        }else if(k%4===1){
          for(let i=0;i<18;i++){
            c.save();c.translate(198,342);c.rotate(i*.1745);
            c.beginPath();c.ellipse(0,0,116,53,0,0,Math.PI*2);
            c.strokeStyle=ink;c.lineWidth=2;c.stroke();c.restore();
          }
        }else if(k%4===2){
          for(let i=0;i<7;i++){
            c.fillStyle=['#cc5736','#f9db8d','#8dafa7','#22485d'][(k+i)%4];
            c.beginPath();c.moveTo(0,348+i*36);c.quadraticCurveTo(92,149+61*i,387,268+i*39);
            c.lineTo(387,596);c.lineTo(0,596);c.fill();
          }
        }else{
          const g=c.createLinearGradient(0,187,0,492);
          g.addColorStop(0,colors[k]);g.addColorStop(.58,'#e9dfc0');g.addColorStop(.68,'#49878b');g.addColorStop(1,'#435f70');
          paintRect(c,g,35,181,w-70,312);
          c.fillStyle='#ef753c';c.beginPath();c.arc(236,287,43,0,Math.PI*2);c.fill();
          for(let i=0;i<28;i++)line(c,'#f3e0b773',36,407+i*3.1,337,408+i*3.12,.9);
        }
        text(c,titles[k],w*.516,112,55,ink,k%2===1?serif:cjk,700,314);
        text(c,'阅 读     ·     思 考',w*.516,157,19,ink,serif,500,310);
        line(c,ink,37,187,338,187,1.36);
        const fade=c.createLinearGradient(0,0,23,0);fade.addColorStop(0,'#100a0944');fade.addColorStop(.6,'#ffffff35');fade.addColorStop(1,'#ffffff00');
        paintRect(c,fade,0,0,26,596);
        if(k%4===2)paintRect(c,'#f2e9cd',24,510,326,70);
        text(c,'思 库 推 荐',w*.5,552,23,k%4===2?'#174658':ink,cjk,600);
      }));
    }
    // The original atlas allocated its lower-left remnant to a landscape
    // title card. Divide that same area between the portrait display, the
    // folded reading guides and the header of the pocket rack.
    const directory=tissue(460,1460,268,588,536,1176,(c,w,h)=>{
      const g=c.createLinearGradient(40,0,80,h);
      g.addColorStop(0,'#133973');g.addColorStop(.45,'#244fa7');g.addColorStop(1,'#182575');
      paintRect(c,g,0,0,w,h);
      for(let j=0;j<46;j++){
        c.beginPath(); c.moveTo(-2,125+j*3);
        c.bezierCurveTo(209,245+j*1.6,279,54+j*4,558,109+j*5);
        c.strokeStyle='rgba(112,225,255,'+(.08+.32*(j%7)/7)+')';c.lineWidth=1+j%4;c.stroke();
      }
      text(c,'南方科技大学图书馆',36,61,26,'#e9ffff',cjk,500,388,'left');
      text(c,'SUSTech Library',36,90,18,'#caddee','sans-serif',500,365,'left');
      text(c,'思库推荐',268,389,82,'#f9ffff',serif,700,452);
      text(c,'Scholar Recommend',268,446,36,'#a0ebff','serif','italic 500',453);
      line(c,'#96e2fa',62,521,474,521,1.8);
      text(c,'对我影响最深刻的一本书',268,593,34,'#d2f7ff',serif,500,437);
      text(c,'在这里遇见彼此的书单',268,663,28,'#fffefa',serif,400,437);
      for(let j=0;j<17;j++){
        c.beginPath();c.moveTo(30,908-j*8);
        c.quadraticCurveTo(162,892-j*9,267,989-j*7);
        c.quadraticCurveTo(375,892-j*9,506,908-j*8);
        c.strokeStyle='rgba(206,237,255,'+(.19+.027*j)+')';c.lineWidth=1.8;c.stroke();
      }
      text(c,'琳恩图书馆一楼',268,1092,31,'#f2fdff',cjk,600,446);
      text(c,'LYNN  LIBRARY    1F',268,1131,20,'#b6def6','sans-serif',400,345);
    });
    const pocketTop=tissue(728,1460,572,112,858,168,(c,w,h)=>{
      paintRect(c,'#fbfaf2',0,0,w,h);
      for(let j=0;j<3;j++){
        c.beginPath();c.arc(56,85,34-9*j,-PI*.75,PI*.66);c.strokeStyle=['#e2813a','#bcaa36','#007c87'][j];c.lineWidth=7;c.stroke();
      }
      text(c,'南方科技大学图书馆',111,91,56,'#194d54',cjk,500,711,'left');
      text(c,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY LIBRARY',114,128,19,'#54706a','sans-serif',500,714,'left');
    });
    const guides=[];
    for(let k=0;k<4;k++){
      guides.push(tissue(728+k*143,1572,143,306,286,612,(c,w,h)=>{
        paintRect(c,'#fffdeb',0,0,w,h);
        for(let j=0;j<8;j++){
          const f=j*23;
          c.beginPath();c.moveTo(-5,121+f);
          c.lineTo(60,26+f);c.lineTo(106,77+f*.57);c.lineTo(226,-54+f*.65);
          c.lineTo(301,32+f*1.135);c.lineTo(300,367); c.lineTo(-5,370);
          c.fillStyle=['#e9594e','#ffc231','#9dc840','#08a6a6','#b9cf48','#ffad3a','#dd4071','#faf8ec'][j];c.fill();
        }
        const title=['读者指南','图书借还','馆藏检索','阅览空间'][k];
        text(c,title,143,387,43,'#107079',cjk,600,245);
        text(c,['Library Guide','Borrowing','Discovery','Study Spaces'][k],143,432,24,'#507471','sans-serif',400,240);
        line(c,'#caa35e',39,474,w-39,474,2);
        text(c,'南方科技大学图书馆',143,553,21,'#4b625b',cjk,400,236);
      }));
    }
    const tex=map(paper);
    standard('scholarInk',{map:tex,roughness:.49},.336,.581);
    standard('scholarGlow',{map:tex,roughness:.42,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.839},.36,.47);
    return {head,feature,notes,logo,covers,directory,guides,pocketTop};
  }

  // The reference photo looks south along the shelves. The glass wall
  // behind the north end panel faces the planted reading courtyard.
  function recommendation() {
    const x=.011,z=-5.43,w=5.68,start=z-w*.5,step=w/6;
    const print=curatedPrint(),bone='#fffff5',rim='#ceae86';
    const put=(x,h,z,a,width,height,uv,key='scholarInk',slope=0,gains=null)=>{
      const point=(u,t)=>to3(local(x,z,a,u*width,t*Math.sin(slope)*height),h+t*height*Math.cos(slope));
      quad(key,'#fffefa',point(-.5,-.5),point(.5,-.5),point(.5,.5),point(-.5,.5),uv,gains);
    };
    box(-.005,1.774,z,.55,3.548,w,'inside',bone,0,true);
    box(-.37,.037,z,.338,.074,w-.097,'metal','#585553');
    box(-.412,.296,z,.347,.559,w-.027,'inside','#d2d3c5');
    box(-.532,.039,z,.082,.068,w-.016,'metal','#545853');
    let spin=293;
    const jig=()=>((spin=(Math.imul(spin,1664525)+1013904223)>>>0)/4294967296);
    let order=0;
    function displayedBook(u,y,width,height,idx){
      const slope=.244+jig()*.132,D=.016+.018*jig(),cy=Math.cos(slope),sy=Math.sin(slope);
      const X=-.565+jig()*.047,lean=.054*(jig()-.5);
      const p=(l,h,d,drop=0)=>[X+h*sy-d*cy,y+h*cy+d*sy+drop,u+l+h*lean];
      const wide=width*.5,dep=.0019;
      // A narrow unreadable gap below the page block leaves both hard
      // covers visible on the book's edges, including the turned spine.
      const cover=(a0,a1,d)=>{
        const tint=idx%4===0?'#934129':idx%4===1?'#70624a':idx%4===2?'#20444e':'#c3a67a';
        const h0=p(-wide,0,d),h1=p(wide,0,d),h2=p(wide,height,d),h3=p(-wide,height,d);
        const a=p(-wide,0,d-dep),b=p(wide,0,d-dep),c=p(wide,height,d-dep),e=p(-wide,height,d-dep);
        if(a0){
          quad(a1,'#fffef9',h0,h1,h2,h3,a0,[.84,.84,1,1]);
        }else quad('inside',tint,e,c,b,a);
        quad('inside',tint,h3,h2,c,e);
        quad('inside',tint,b,c,h2,h1);
      };
      if(idx<24)cover(print.covers[idx],'scholarInk',0);
      else cover(coverUV((idx*7+3)%12),'label',0);
      cover(null,null,-D+dep);
      const t=height-.0035,W=wide-.004;
      quad('paper','#e1d5b8',p(-W,t,-dep),p(W,t,-dep),p(W,t,-D+dep),p(-W,t,-D+dep));
      quad('paper','#eadfc3',p(W,.002,-dep),p(W,t,-dep),p(W,t,-D+dep),p(W,.002,-D+dep));
      const tone=backdropTones[(idx+3)%9];
      quad('inside',tone,p(-wide,.001,-D),p(-wide,.001,0),p(-wide,height,0),p(-wide,height,-D));
      // Folded clear-acrylic easel with two short stops.
      const end=height*.65;
      for(const dir of [-1,1]){
        const a=p(dir*.043,.006,-D),b=p(dir*.043,end,-D),c=[X+.156,y+.004,u+dir*.043];
        bar(a,b,.0026,'metal','#cbd4cd',6);bar(b,c,.0026,'metal','#b9c5c0',6);
        box(X-.004,y+.008,u+dir*.043,.006,.015,.015,'metal','#c4cec5');
      }
      // A compressed contact shadow on the veneer behind the book foot.
      quad('inside','#9e8e71',p(-wide,0,0,.0007),p(wide,0,0,.0007),
        [X+.034,y+.0007,u+wide+.002],[X+.034,y+.0007,u-wide-.002]);
    }
    for(let j=0;j<=6;j++){
      const u=start+j*step;
      box(-.424,1.619,u,.326,2.951,.028,'inside',bone);
      box(-.577,1.751,u,.024,2.538,.027,'metal','#ebdfc9');
      if(j===6)break;
      box(-.565,.324,u+step*.5,.058,.516,step-.006,'inside','#eeefe4');
      box(-.582,.592,u+step*.5,.031,.012,step-.005,'metal','#bdc6ba');
    }
    for(let j=0;j<6;j++)for(let i=0;i<4;i++){
      const y=.6+i*.606,u=start+(j+.5)*step;
      box(-.424,y+.58,u,.322,.052,step-.029,'inside',bone);
      const oak=i===0||i===1;
      box(-.592,y+.582,u,.035,.045,step-.026,oak?'oak':'metal',oak?'#d5ad75':'#e2dfd4');
      box(-.516,y+.549,u,.056,.017,step-.058,'metal','#f0dfc5');
      box(-.518,y+.539,u,.033,.006,step-.078,'light','#ffedc4');
      if(i===0)box(-.439,y-.023,u,.323,.046,step-.029,'inside',bone);
    }
    collider(-.445,.31,z,.363,.616,w,0);
    // Keep the same three grab points as the working book cradles and
    // consume precisely the original random sequence shared with other rooms.
    for(let i=0;i<4;i++){
      const y=.6+i*.606;
      for(let j=0;j<6;j++){
        if(i===3&&j!==2)continue;
        const n=i===3?1:((j+i)%2===0?3:2);
        const zoneMid=start+(j+.5)*step;
        for(let k=0;k<n;k++){
          const u=zoneMid+((k+.5)/n-.5)*.803;
          const width=rand(.154,.206),height=rand(.242,.317);
          if(i===1&&k===0&&(j===0||j===3||j===5)){
            cradle(x-.588,y,u,-PI/2,[4,1,0,11,1,1][j]);
          }else if(i===1&&j===2){
            if(k===1)displayedBook(zoneMid-.29,y+.0005,.181,.272,19);
          }else if(i===3){
            displayedBook(zoneMid,y+.0005,.302,.303,0);
          }else{
            const move=k>.5&&j%2?-.013:.009;
            displayedBook(u+move,y+.0008,width,height,(order*13+7)%34);order++;
          }
        }
        if(n===2&&i<3&&!(i===1&&(j===0||j===2||j===5))){
          displayedBook(zoneMid+.009,y+.0009,.151,.229,(order*19+3)%24);
        }
      }
    }
    box(-.396,3.295,z,.394,.528,w+.019,'inside',bone);
    box(-.357,3.651,z,.314,.189,w-.008,'inside','#dfd8c8');
    for(const h of [3.033,3.558]){
      box(-.598,h,z,.014,.009,w+.012,'metal','#cccac0');
    }
    put(-.597,3.298,z,-PI/2,w+.011,.514,print.head,'scholarGlow');
    // End panel. Nine separate acrylic sleeves stand clear of the wood.
    const nx=-.2615,nd=1.113,nz=start-.5*nd,nw=1.451;
    box(nx,.042,nz,nw-.019,.083,nd-.016,'metal','#606462');
    box(nx,1.912,nz,nw,3.68,nd,'inside','#f0f3ec',0,true);
    box(nx,3.744,nz,nw+.005,.012,nd+.005,'metal','#aaa18e');
    const side=nz-nd*.5,front=nx-nw*.5;
    box(nx,1.993,side-.004,1.285,2.756,.01,'inside','#f1f3ee');
    for(const s of [-1,1]){
      box(nx+s*.651,1.993,side-.018,.034,2.826,.04,'oak',rim);
      box(nx,1.993+s*1.396,side-.018,1.295,.034,.04,'oak',rim);
    }
    put(nx,3.054,side-.018,PI,.341,.179,print.logo);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const X=nx-(i-1)*.333,Y=2.529-.548*j,k=j*3+i;
      box(X+.003,Y-.001,side-.018,.289,.432,.025,'metal','#d4d1c5');
      box(X,Y,side-.034,.29,.434,.005,'inside','#f4f3ec');
      put(X,Y,side-.038,PI,.253,.373,print.notes[k]);
      // The metal posts secure the clear face in front of the printed sheet.
      const f=side-.043;
      sheet([X+.143,f],[X-.143,f],Y-.21,Y+.21,'glass','#e9f4ed');
      for(const dir of [-1,1]){
        box(X,Y+dir*.212,f,.289,.004,.007,'metal','#d0d8ce');
        box(X+dir*.143,Y,f,.0029,.424,.007,'metal','#c4d2cd');
      }
      for(const a of [-1,1])for(const b of [-1,1]){
        stamp('cyl10','metal','#898982',X+a*.136,Y+b*.201,side-.031,.0079,.037,.0079,0,PI/2);
        stamp('cyl10','metal','#d9d8cd',X+a*.136,Y+b*.201,side-.051,.0048,.009,.0048,0,PI/2);
      }
    }
    put(front-.0018,1.91,nz,-PI/2,1.063,3.347,print.feature);
    shadow(nx,0,nz,nw*1.45,nd*1.61);
    // The card wheel turns 180 degrees on each tap. Its axle and foot do
    // not move. The previously displayed card remains on the rear.
    const at=-5.895,h0=1.206;
    cylinder(-.444,h0+.009,at,.131,.018,'metal','#80664d',false,28);
    cylinder(-.444,h0+.037,at,.011,.059,'metal','#c5a572',false,12);
    const paperMat=new T.MeshStandardMaterial({map:mat.scholarInk.map,roughness:.622});
    lightMaterial(paperMat,'scholarInk',.335,.574);materials.add(paperMat);
    const piv=new T.Group();piv.name='思库荐书转架';piv.position.set(-.444,h0+.256,at);piv.rotation.y=-PI/2;
    const edges=new T.MeshStandardMaterial({color:'#baa070',roughness:.309,metalness:.458});
    lightMaterial(edges,'metal',.328,.495);materials.add(edges);
    piv.add(new T.Mesh(new T.BoxGeometry(.264,.401,.013),edges));
    const cards=[0,1].map((n)=>{
      const p=new T.Mesh(new T.PlaneGeometry(.253,.387),paperMat);
      p.rotation.y=n*PI;p.position.z=n?-.0073:.0073;piv.add(p);return p;
    });
    getZone('reading').add(piv);
    const show=(s,k)=>{
      const uv=print.notes[k],attr=cards[s].geometry.getAttribute('uv');
      [3,2,0,1].forEach((q,i)=>attr.setXY(i,...uv[q]));attr.needsUpdate=true;
    };
    let idx=0,sideUp=0,time=0;
    show(0,0);show(1,1);
    mediaTicks.push(dt=>{
      if(time<=0)return;
      time=Math.max(0,time-dt);
      const t=1-time/.633;
      piv.rotation.y=-PI*.5+(sideUp+1+t*t*(3-2*t))*PI;
    });
    interact.push({pos:world([-.628,1.463,at]),label:'换一本思库推荐',action:()=>{
      if(!time){
        idx=(idx+1)%print.notes.length;
        sideUp^=1;show(sideUp,idx);time=.633;
      }
      return '《'+coverWords[idx]+'》  '+shelfQuestions[idx];
    }});
    for(let i=0;i<6;i++){
      const zz=start+(i+.5)*step;
      shadow(-.46,0.001,zz,.813,step+.013);
    }
    // Digital column beside the courtyard. The casing and feet have the
    // same heading as its front pane, including the collision footprint.
    function stand(x,z,a){
      const P=(u,h,v)=>to3(local(x,z,a,u,v),h);
      const part=(u,h,v,w,H,d,key,tone)=>box(...P(u,h,v),w,H,d,key,tone,a);
      const ink=(u,h,v,w,H,uv,key='scholarInk')=>put(...P(u,h,v),a,w,H,uv,key);
      return {P,part,ink};
    }
    {
      const x=.526,z=-10.443,a=-.797;
      const {P,part,ink}=stand(x,z,a);
      collider(x,1.024,z,.493,2.038,.142,a);
      collider(x,.049,z,.531,.097,.34,a);
      for(const u of [-.204,.204])for(const v of [-.117,.117]){
        stamp('cyl10','inside','#252628',...P(u,.029,v),.024,.032,.024,a,0,PI/2);
        part(u,.046,v,.041,.022,.048,'metal','#42464b');
      }
      part(0,.071,0,.529,.035,.341,'metal','#29353c');
      part(0,.091,0,.516,.008,.323,'metal','#425159');
      part(0,1.064,0,.476,1.951,.091,'metal','#2a3841');
      for(const u of [-.235,.235]){
        part(u,1.055,.031,.012,1.927,.063,'metal','#6f8082');
      }
      part(0,1.055,.049,.459,1.924,.024,'inside','#1a242c');
      part(0,1.549,.063,.427,.9,.007,'metal','#839599');
      ink(0,1.551,.068,.417,.89,print.directory,'scholarGlow');
      const a0=P(-.211,1.099,.072),b0=P(.211,1.099,.072);
      quad('glass','#6d98ad',a0,b0,P(.211,1.999,.072),P(-.211,1.999,.072));
      part(.169,1.047,.066,.014,.005,.004,'screen','#76ccd8');
      for(let i=0;i<8;i++)part(0,1.43+i*.023,-.047,.313,.008,.006,'inside','#232828');
      shadow(x,.001,z,.873,.557,a);
      interact.push({pos:world(P(0,1.442,.084)),label:'看荐书屏',action:()=>
        '思库推荐征集师生书单。读者可以到旁边的展架上翻看荐书卡。'});
    }
    // A return behind the guide pockets carries the short lintel at the
    // service desk. The opening stays above the self-service terminals.
    box(-.279,1.906,-2.464,1.423,3.682,.239,'inside','#e3e7df',0,true);
    box(-.279,.039,-2.464,1.407,.078,.226,'metal','#797977');
    box(-1.821,3.31,-2.503,1.698,.861,.18,'inside','#e5e7e2',0,true);
    box(-1.825,2.875,-2.508,1.689,.013,.171,'metal','#c1cacc');
    box(-.993,1.471,-2.517,.014,2.814,.124,'metal','#98a29f');
    box(-1.001,1.476,-2.512,.007,2.807,.011,'metal','#d6d9d2');
    box(-1.888,3.678,-2.65,1.309,.052,.121,'metal','#ced5ce');
    box(-1.888,3.643,-2.65,1.251,.027,.102,'light','#eafff7');
    // Four banks of clear folded pockets. Paper stacks vary independently
    // in thickness, leaving visible edges behind each of the front covers.
    {
      const x=-1.288,z=-2.812,a=-2.582,trim='#17605e';
      const {P,part,ink}=stand(x,z,a);
      part(0,.031,0,.731,.049,.321,'metal',trim);
      part(0,.087,0,.707,.064,.274,'inside','#ecebdc');
      part(0,1.027,-.038,.652,1.886,.056,'inside','#f7f6ed');
      collider(...P(0,.996,-.01),.699,1.978,.172,a);
      for(const sign of [-1,1]){
        part(sign*.334,1.013,-.024,.021,1.957,.078,'metal',trim);
        part(sign*.321,1.009,.01,.006,1.925,.012,'metal','#528b8a');
      }
      ink(0,1.824,-.007,.566,.111,print.pocketTop);
      for(let i=0;i<4;i++){
        const b=.447+i*.3;
        part(0,b,.022,.623,.011,.073,'metal','#b2b6aa');
        for(let j=0;j<4;j++){
          const u=(j-1.5)*.154;
          for(const s of [-1,1])part(u+.074*s,b+.08,.023,.004,.16,.067,'metal','#c4c6bb');
          const depth=.017+.005*((3*i+5*j)%5),p=b+.135;
          part(u,p,depth*.5,.126,.256,depth,'paper','#e7e7d5');
          ink(u,p,depth+.0019,.126,.256,print.guides[(3*i+j)%4]);
          quad('glass','#c7dcda',P(u-.072,b+.006,.057),P(u+.072,b+.006,.057),
            P(u+.072,b+.155,.057),P(u-.072,b+.155,.057));
          part(u,b+.155,.057,.146,.004,.006,'metal','#d9dfd9');
        }
      }
      shadow(x,.001,z,1.063,.563,a);
      interact.push({pos:world(P(0,1.361,.111)),label:'看读者指南',action:()=>
        '带上图书和校园卡，在旁边的自助借还书机上办理借还。'});
    }
    // Flush brass markers in the circulation aisle, a few millimetres above
    // the carpet backing so even grazing views have a stable edge.
    for(const [x,z,a]of [[-2.145,-6.141,-.471],[-4.819,-5.153,-1.042]]){
      cylinder(x,.006,z,.116,.005,'metal','#706b55',false,36);
      cylinder(x,.0094,z,.108,.003,'clubFrame','#dfc67a',false,36);
      cylinder(x,.012,z,.098,.002,'metal','#948455',false,36);
      cylinder(x,.0137,z,.079,.0021,'inside','#468064',false,32);
      for(const d of [-1,1]){
        const u=local(x,z,a,.096*d,0);
        cylinder(u[0],.014,u[1],.005,.004,'metal','#c7c4a8',false,8);
      }
      const pt=(u,v)=>to3(local(x,z,a,u,v),.0168);
      quad('screen','#c2eab3',pt(-.009,-.044),pt(-.009,.011),pt(.009,.011),pt(.009,-.044));
      tri('screen','#c2eab3',pt(-.038,.011),pt(0,.052),pt(.038,.011));
    }
    // The linear light runs parallel to the shelf, as in the lobby photo.
    box(-1.434,3.754,-5.918,.066,.041,7.307,'metal','#ccd1ca');
    for(let i=0;i<7;i++){
      const a=[-1.434,3.736,-9.256+1.088*i],b=[-1.337,3.575,a[2]];
      box(a[0],a[1],a[2],.073,.062,.191,'inside','#f4f0e7');
      bar(a,b,.029,'metal','#eeeae3',10);
      const d=[b[0]+.129,b[1]-.216,b[2]];
      bar(b,d,.053,'inside','#f4f1eb',18);
      bar(d,[d[0]+.009,d[1]-.014,d[2]],.039,'light','#fff2dc',16);
    }
  }
  function lobbyFurnishings() {
    const z=7.921;
    staff.push({x:baseX-3.282,y:ground+.004,z:baseZ+8.889,yaw:PI,type:5,role:'guide',desk:.986});
    box(-4.61,.474,z,6.95,.94,.842,'oak','#d1ac7a',0,true);
    box(-4.61,.961,z,7.12,.058,.978,'inside','#efe8d9',0,true);
    box(-4.61,.114,z-.416,6.95,.18,.047,'metal','#79746d');
    box(-4.61,.845,z-.438,6.93,.018,.035,'light','#ffddaf');
    textAt('服务台    SERVICE DESK',-4.61,.566,z-.427,3.66,.37,PI,'#524945',{px:72,weight:600});
    for(const x of [-6.51,-4.63,-2.11]){
      desktop(x,.995,z,0);chair(x,0,z+.939,0,{type:'pc',mark:false});
    }
    box(-4.2,1.92,11.02,8.08,3.84,.142,'panel','#e6a375',0,true);
    textAt('服 务 台    SERVICE CENTER',-4.2,2.31,10.905,6.1,.57,PI,'#e7e2d5',{px:72,depth:.019,weight:500});
    // Four recessed wall washers. The canted baffle points across the
    // service counter and the luminous disc sits clear of the outer rim.
    for(const x of [-7.459,-5.35,-3.196,-1.053]){
      cylinder(x,3.787,10.187,.112,.065,'metal','#afa9a3',false,20);
      cylinder(x,3.753,10.187,.096,.011,'inside','#403e3a',false,20);
      stamp('cyl20','light','#fff4dd',x,3.739,10.187,.078,.015,.078,0,-.32);
    }
    box(-.746,.529,z-.056,.798,1.045,1.21,'inside','#dddcd6',0,true);
    shadow(-4.61,0,z,8.38,1.65);
    for(let k=0;k<4;k++){
      const zz=.595+1.31*k;
      box(-6.83,.537,zz,1.21,1.075,.128,'inside','#dddeda',0,true);
      box(-6.83,1.086,zz,1.21,.038,.128,'metal','#596669');
      box(-7.191,1.117,zz,.275,.025,.101,'screen','#65b599');
      box(-6.475,.533,zz,.317,.634,.132,'glass','#819fa9');
      shadow(-6.83,0,zz,1.99,.428);
    }
    kiosk(-1.78,0,-1.73,-PI/2);
    kiosk(-1.78,0,-.78,-PI/2);
    recommendation();
    // Entrance reading island. The school photograph catches the row of
    // back issues against the gate in the background; the adjacent return
    // is a narrower newspaper cabinet. Both are accessible from the carpet.
    magazineRack(-5.409,0,-2.398,4.743,PI);
    magazineRack(-8.523,0,-7.833,4.338,PI/2,true);
    // Rose-coloured cladding, wood drum and twin emergency light.
    const trimX=-8.677;
    wall([-8.763,-10.289],[-8.763,-4.372],.071,3.745,.086,'panel','#c28468',true);
    for(let i=0;i<5;i++){
      const width=1.174,z=-4.412-(i+.5)*width;
      const k=i%3===0?2.338:i%3===1?1.557:2.976;
      for(const [a,b]of[[.082,k-.005],[k+.006,3.745]]){
        box(trimX,(a+b)*.5,z,.049,b-a,width-.009,'inside',['#c28468','#cd896e','#bc785f','#c67f67','#c98b71'][i]);
        box(trimX-.006,a-.004,z,.043,.009,width-.003,'inside','#815547');
      }
      box(trimX-.006,1.915,z-width*.5,.043,3.676,.011,'inside','#804f41');
    }
    box(trimX,.043,-7.34,.088,.086,5.861,'metal','#5c504c');
    const poleX=-8.337,poleZ=-4.854;
    cylinder(poleX,1.872,poleZ,.386,3.744,'oak','#cfaa6d',true,48);
    cylinder(poleX,.043,poleZ,.393,.085,'metal','#978471',false,48);
    for(let j=0;j<48;j++){
      const a=j*TAU/48,x=poleX+.386*Math.cos(a),z=poleZ+.386*Math.sin(a);
      const px=new T.Vector3(Math.cos(a),0,Math.sin(a));
      let bottom=.085;
      for(let k=0;k<5;k++){
        const top=Math.min(3.741,.796+.728*k+.267*Math.sin(j*2.991+k*.623));
        if(top<=bottom+.018)break;
        const paint=['#d5ad72','#d8b57b','#cbac70','#dbb274','#cfa969'][(j*7+3*k)%5];
        box(x+.002*px.x,(bottom+top)/2,z+.002*px.z,.04945,top-bottom-.0018,.0065,'officeOak',paint,PI/2-a);
        if((j+k)%3===1)stamp('ball','metal','#9a815b',x+.0058*px.x,top-.029,z+.0058*px.z,.0029,.0029,.0029);
        bottom=top;
      }
    }
    box(poleX+.423,2.588,poleZ,.122,.173,.298,'inside','#e1e5de');
    box(poleX+.489,2.59,poleZ,.009,.148,.263,'metal','#dadad4');
    box(poleX+.495,2.609,poleZ+.087,.004,.015,.017,'light','#70bd7b');
    for(const sign of[-1,1]){
      const z=poleZ+.105*sign;
      cylinder(poleX+.437,2.709,z,.019,.118,'metal','#aaa8a1',false,12);
      stamp('cyl14','metal','#c7c8c0',poleX+.464,2.806,z,.079,.096,.079,0,0,PI*.5);
      stamp('cyl14','inside','#fbfbeb',poleX+.514,2.806,z,.061,.008,.061,0,0,PI*.5);
    }

    // Twin reflector cups, their terminal box and the folded supply lead.
    box(poleX+.395,2.405,poleZ+.034,.034,.122,.109,'inside','#d4cfc1');
    box(poleX+.419,2.399,poleZ+.034,.024,.055,.05,'inside','#82755d');
    let w0=[poleX+.456,2.535,poleZ-.119];
    for(const w1 of [[poleX+.459,2.467,poleZ-.142],[poleX+.454,2.416,poleZ-.12],
       [poleX+.435,2.39,poleZ-.049],[poleX+.431,2.399,poleZ+.022]]){
      bar(w0,w1,.0042,'inside','#e3dfd3',6);w0=w1;
    }
    for(const t of [-1,1]){
      const q=poleZ+.105*t;
      for(const [r,off,key,col] of [[.07,.518,'metal','#9d9c91'],[.064,.521,'inside','#ebe9df'],
        [.054,.524,'metal','#adaba0'],[.047,.527,'inside','#d5d6cd'],[.021,.529,'metal','#efeee7']]){
        stamp('cyl20',key,col,poleX+off,2.806,q,r,.005,r,0,0,PI*.5);
      }
      stamp('ball','glass','#e8ece0',poleX+.532,2.806,q,.013,.067,.067);
    }
    for(const [x,z0] of [[-5.572,-5.024],[-4.61,-.62]]){
      cylinder(x,.462,z0,.454,.031,'inside','#eeeae1',false,48);
      cylinder(x,.441,z0,.451,.012,'metal','#c3bfb4',false,48);
      cylinder(x,.22,z0,.031,.424,'metal','#6d736f',false,9);
      cylinder(x,.046,z0,.116,.038,'metal','#6f7170',false,16);
      for(let k=0;k<4;k++){
        const a=.55+PI*.5*k;
        beam([x,.061,z0],[x+.329*Math.sin(a),.016,z0+.329*Math.cos(a)],.022,.039,'metal','#676968');
      }
      shadow(x,0,z0,1.32,1.32);
      collider(x,.24,z0,.71,.48,.71);
      if(z0< -2)deskBook(x-.056,.482,z0-.076,.374);
      for(let n=0;n<4;n++){
        // The four chairs do not line up exactly. Seat and back colliders
        // follow the same pivot as the inner shell, even when it swivels.
        const near=z0< -2;
        const a=n*PI*.5+(near?1.074+[-.008,-.18,.169,-.129][n]:.897);
        const arm=near?[1.21,1.183,1.139,1.108][n]:1.073;
        const yaw=near?[.417,2.731,5.138,5.671][n]:a;
        chair(x+arm*Math.sin(a),0,z0+arm*Math.cos(a),yaw,{type:'lounge',cushion:n%2?'#632f40':'#969696',label:'坐在报刊区沙发上'});
      }
    }
    bookCart(-1.828,.006,.178,-PI/2);
    // Mount the outlet pair on the far return of the gallery. Their
    // axes point into the void, clear of the guard on the floor above.
    box(-4.397,3.98,4.152,7.909,.989,.152,'inside','#f1f4f2');
    box(-4.397,3.483,4.152,7.912,.024,.158,'inside','#d8dbda');
    for(const x of [-3.247,-4.326]){
      const z=4.067,y=3.987;
      stamp('cyl24','metal','#a6afb4',x,y,z-.015,.153,.036,.153,0,PI*.5);
      stamp('cyl24','inside','#f1f0e8',x,y,z-.047,.136,.052,.136,0,PI*.5);
      stamp('cyl24','metal','#adb4b7',x,y,z-.079,.117,.044,.117,0,PI*.5);
      stamp('cyl24','inside','#404346',x,y,z-.102,.091,.031,.091,0,PI*.5);
      for(let i=-3;i<=3;i++){
        const q=i*.021;
        box(x,y+q,z-.124,Math.sqrt(.084*.084-q*q)*2,.004,.012,'metal','#899092',0,false,.338);
      }
    }
  }

  // The architectural section runs from the ground-floor apron over ten
  // tiers to the upper foyer. The last five bays span the bike undercroft.
  const theatres=[
    {room:110,n:-11.12,s:-1.84,front:-21.19,aisle:1.199,chairs:10,table:true},
    {room:111,n:-1.84,s:12.57,front:-21.43,aisle:1.839,chairs:18,table:false},
  ];
  const upperTheatre=-34.60,lowTheatre=-29.4,stageRear=-19.70,tierStart=-22.867;
  const tierRun=1.078,rise=.45;
  function theatreMap(punctured=false){
    const c=canvas(768,768);if(!c)return null;
    const saved=seed;seed=418084;
    const n=768;
    const base=c.createLinearGradient(0,0,n,0);
    for(let i=0;i<=32;i++){
      let k=Math.round(rand(218,249));
      base.addColorStop(i/32,'rgb('+k+','+(k-6)+','+(k-14)+')');
    }
    paintRect(c,base,0,0,n,n);
    for(let i=0;i<1670;i++){
      let x=rand(0,n),y=rand(-620,n),w=rand(.24,2.5),d=rand(100,690);
      c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+5,y+d*.2,x-5,y+d*.66,x+rand(-2,3),y+d);
      c.strokeStyle=i%3?'#8f624812':'#fffcea52';c.lineWidth=w;c.stroke();
    }
    if(punctured){
      for(let i=0;i<48;i++)for(let j=0;j<48;j++){
        const x=8+i*16,y=8+j*16;
        dot(c,'#ffe3c5',x,y+1.31,3.25);
        dot(c,'#5f4237',x,y,3.13);
        dot(c,'#241d18',x,y-.63,2.3);
      }
    }
    noise(c,5);seed=saved;
    return map(c,.89,.89);
  }
  const portHoles=theatreMap(true),teakFace=theatreMap();
  standard('lectPerforated',{map:portHoles,bumpMap:portHoles,bumpScale:.0012,roughness:.67},.24,.36);
  standard('lectSmooth',{map:teakFace,roughness:.52},.28,.38);
  standard('oakLeaf',{map:teakFace,color:'#b87654',vertexColors:false,roughness:.58},.23,.35);
  standard('blackLeaf',{color:'#433534',vertexColors:false,metalness:.57,roughness:.338},.11,.17);
  function theatreFloor(){
    const ctx=canvas(768,768);if(!ctx)return null;
    const state=seed;seed=38171;
    paintRect(ctx,'#f3f3f2',0,0,768,768);
    for(let j=0;j<34;j++){
      const x=rand(0,768),y=rand(0,768),r=rand(23,148);
      const grad=ctx.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,'#a3a29829');grad.addColorStop(1,'#bab7af00');
      paintRect(ctx,grad,x-r,y-r,2*r,2*r);
    }
    for(let j=0;j<312;j++){
      const x=rand(0,768),y=rand(0,768);
      line(ctx,j%3?'#4f565817':'#fff8f380',x,y,x+rand(-14,14),y+rand(-4,4),rand(.25,1.8));
    }
    noise(ctx,6);seed=state;
    return map(ctx,1.57,4.1);
  }
  standard('stageCoat',{color:'#ffffff',map:theatreFloor(),roughness:.389},.2,.3);
  standard('powderCoat',{roughness:.457,metalness:.16},.17,.25);
  standard('burgundy',{roughness:.981},.29,.42);
  // The undercroft line meets the double-height facade 5.2 m east of the
  // upper foyer. Keep headroom under it and close both triangular cheeks.
  function lectureEnvelope(){
    const west=upperTheatre,east=stageRear,first=theatres[0].n,last=theatres[1].s;
    const low=2.23,high=3.964;
    softWall([lowTheatre,first],[lowTheatre,last],0,low+.20);
    beam([lowTheatre,low+.134,(first+last)*.5],[west,high+.125,(first+last)*.5],.26,last-first+.10,'panel','#c9835c');
    cquad([lowTheatre,low,first],[lowTheatre,low,last],[west,high,last],[west,high,first]);
    for(const z of [first,theatres[0].s,last]){
      const outside=z!==theatres[0].s;
      // Upper cheeks open onto the service gallery above the bicycle bays.
      softWall([west,z],[lowTheatre,z],high,8.368);
      for(const side of [-1,1]) {
        const zz=z+side*.09;
        tri('panel',TERRACOTTA,[west,high,zz],[lowTheatre,low,zz],[lowTheatre,high,zz],
            [[0,high],[lowTheatre-west,low],[lowTheatre-west,high]]);
      }
      cquad([west,high,z],[lowTheatre,low,z],[lowTheatre,high,z],[west,high+.01,z]);
      const x=z===first?theatres[0].front:z===last?theatres[1].front:-21.417;
      const w=outside?.913:.847;
      softWall([lowTheatre,z],[x-w,z],0,8.365);
      softWall([x+w,z],[east,z],0,8.365);
      softWall([x-w,z],[x+w,z],2.465,8.365);
      const dir=z===first?1:-1;
      const name=outside?(z===first?'110 小报告厅':'111 大报告厅'):'110 与 111 报告厅之间的门';
      hingePair([x-w*dir,z],[x+w*dir,z],0,2.465,name,{timber:true,angle:PI*.479});
      for(const s of [-1,1])box(x+s*(w+.019),1.255,z,.058,2.505,.288,'metal','#774632');
      box(x,2.488,z,2*w+.099,.056,.288,'metal','#774632');
      if(outside){
        const yaw=z===first?PI:0;
        textAt(name,x,2.782,z-.118*dir,2.34,.411,yaw,'#fff9e5',{px:43,bg:'#713727'});
      }
      for(const s of outside?[dir]:[-1,1]){
        box(x,2.603,z+s*.172,.47,.187,.069,'metal','#3f534d');
        box(x,2.608,z+s*.21,.453,.166,.013,'screen','#2f9061');
        textAt('安全出口',x,2.607,z+s*.224,.427,.134,s>0?0:PI,'#f9ffd1',{px:22});
      }
    }
    // Each upper foyer has one pair of leaves and a small glazed AV booth.
    for(const hall of theatres){
      const {n,s,room,table}=hall;
      const y=F2,z=table?s-1.08:n+1.08,leaf=.812;
      const clear0=z-leaf,clear1=z+leaf;
      const window0=table?n+1.24:s-6.39,window1=table?n+4.20:s-2.35;
      softWall([west,n],[west,s],high,y);
      for(const [a,b] of [[n,clear0],[clear1,s]]){
        if(b<=window0||a>=window1)softWall([west,a],[west,b],y,8.367);
        else {
          softWall([west,a],[west,window0],y,8.367);
          softWall([west,window0],[west,window1],y,5.882);
          softWall([west,window0],[west,window1],6.965,8.367);
          softWall([west,window1],[west,b],y,8.367);
          glassPartition([west,window0],[west,window1],5.882,6.965,
            {spacing:1.52,rows:1,steelCol:'#4f423d',thick:.033,kick:.036,col:'#77919b'});
          const span=window1-window0,cz=(window0+window1)/2;
          box(west-.836,y+1.925,cz,1.407,3.844,span+.31,'inside','#c3b6a6',0,true);
          box(west-.12,6.412,cz,.025,1.13,span+.12,'inside','#43403d');
          box(west-.11,6.807,cz,.013,.178,span-.038,'inside','#777973');
          box(west-.06,6.099,cz+.134,.031,.456,.72,'metal','#171c20');
          box(west-.047,6.145,cz-1.072,.033,.517,.66,'metal','#212930');
          box(west-.054,6.842,cz-.882,.053,.026,.91,'screen','#b5c3d0');
        }
      }
      softWall([west,clear0],[west,clear1],y+2.34,8.367);
      hingePair([west,clear1],[west,clear0],y,2.34,room+' 报告厅后门',{timber:true});
      textAt(room+'   报告厅',west-.109,y+2.625,z,2.06,.352,-PI*.5,'#fff6e0',{px:36,bg:'#713727'});
      box(west,y+2.372,z,.296,.082,1.719,'metal','#774632');
      for(const dz of [-leaf-.018,leaf+.018])box(west,y+1.2,z+dz,.296,2.4,.053,'metal','#774632');
      box(west+.146,y+2.526,z,.068,.152,.411,'screen','#327759');
      textAt('安全出口',west+.19,y+2.526,z,.371,.107,PI/2,'#f9ffd1',{px:22});
      box(west+.57,y-.277,(n+s)*.5,1.085,.554,s-n-.072,'stone','#888a89',0,true);
      for(const x of [-35.71,-38.36]) {
        ceilingLight(x,3.886,(n+s)*.5,.091,1.321);
        ceilingLight(x,8.275,(n+s)*.5,.091,1.321,true);
      }
    }
  }
  // Quarter sawn maple plywood bent continuously through the seat and back.
  // Each section is [depth, elevation, half-width, crosswise dish].
  function mouldedPly(){
    const sections=[
      [.244,.431,.185,.005],[.243,.441,.213,.006],[.228,.451,.228,.006],
      [.184,.457,.234,.012],[.051,.448,.236,.018],[-.053,.437,.224,.017],
      [-.124,.444,.207,.015],[-.147,.454,.185,.017],[-.168,.471,.16,.024],
      [-.177,.505,.147,.025],[-.174,.537,.151,.023],[-.175,.58,.164,.019],
      [-.185,.667,.193,.028],[-.208,.769,.223,.036],[-.226,.816,.225,.039],
      [-.229,.827,.214,.038],[-.232,.833,.174,.037],
    ];
    const t=[-1,-.943,-.66,0,.66,.943,1],l=t.length,r=sections.length;
    const p=[],indices=[],uv=[],c=[];
    for(let side=0;side<=1;side++){
      for(let j=0;j<r;j++){
        const [x,y,w,round]=sections[j],prev=sections[Math.max(0,j-1)],next=sections[Math.min(j+1,r-1)];
        const a=next[1]-prev[1],b=prev[0]-next[0],m=Math.hypot(a,b);
        for(let i=0;i<l;i++){
          const f=t[i],edge=i===0||i===l-1||j===0||j===r-1;
          const crown=round*f*f-(side?.015:0)+(edge?(side?.003:-.003):0);
          p.push(x+crown*a/m,y+crown*b/m,f*w);
          const brightness=(edge?.78:1)*(side?.91:1);
          c.push(brightness,brightness,brightness);
          uv.push((f+1)*.241,1.33*j/(r-1));
          if(j&&i){
            const a=side*r*l+j*l+i;
            if(side)indices.push(a-l-1,a,a-1,a-l-1,a-l,a);
            else indices.push(a-l-1,a-1,a,a-l-1,a,a-l);
          }
        }
      }
    }
    function cap(u,v){
      const n=r*l;
      indices.push(u,u+n,v+n,u,v+n,v);
    }
    for(let j=0;j<r-1;j++){
      cap(j*l,(j+1)*l);cap((j+2)*l-1,(j+1)*l-1);
    }
    for(let i=0;i<l-1;i++){cap(i+1,i);cap((r-1)*l+i,(r-1)*l+i+1);}
    const g=new T.BufferGeometry();
    for(const [name,array,size] of [['position',p,3],['color',c,3],['uv',uv,2]])
      g.setAttribute(name,new T.Float32BufferAttribute(array,size));
    g.setIndex(indices);g.computeVertexNormals();
    return g;
  }
  function hallSeating(hall){
    const {n,s,table,chairs,aisle,room}=hall;
    const mid=(n+s)*.5,span=s-n,depth=span-2*aisle,step=depth/chairs;
    const concrete=table?'#948b81':'#788385';
    const rail=table?'#303333':'#9da9ad',bolt='#494f51',feet='#939ea0';
    const k=table?'carpet':'stageCoat';
    box((tierStart+stageRear)*.5,.003,mid,stageRear-tierStart,.006,span-.141,k,concrete);
    box(tierStart+.217,.009,mid,.044,.006,span-.247,'powderCoat','#f6bc36');
    const west=tierStart-10*tierRun;
    // The three small nosings per row are visual. A continuous ramp on
    // either side carries the walk controller from the apron to +4.5 m.
    for(const edge of [-1,1]){
      const z=mid+edge*(depth+aisle-.079)*.5,d=aisle-.079;
      const x0=tierStart+.126,x1=west+.145;
      cquad([x0,.005,z-d*.5],[x1,F2,z-d*.5],[x1,F2,z+d*.5],[x0,.005,z+d*.5],true);
      cquad([x1,F2,z-d*.5],[west-.09,F2,z-d*.5],[west-.09,F2,z+d*.5],[x1,F2,z+d*.5],true);
      for(let j=0;j<30;j++){
        const px=tierStart-(j+.5)*tierRun/3,y=(j+1)*rise/3;
        box(px,y-.154,z,tierRun/3+.0005,.307,d,k,concrete);
        box(px+tierRun/6-.033,y+.003,z,.038,.006,d-.026,'powderCoat',
          !table&&j<8?'#edb735':table?'#c4b59d':'#9b9f96');
        box(px+tierRun/6-.064,y+.002,z,.011,.005,d-.026,'powderCoat','#505655');
        if(j%3===1){
          const az=mid+edge*(depth*.5-.027);
          box(px,y+.059,az,.093,.045,.06,'powderCoat','#495558');
          box(px,y+.063,az+edge*.031,.062,.018,.007,'screen','#ffeba9');
        }
      }
    }
    for(let row=0;row<10;row++){
      const line=tierStart-tierRun*row;
      const x=line-tierRun*.5,h=(row+1)*rise;
      box(x,h-.247,mid,tierRun,.494,depth,k,concrete);
      box(line-.029,h+.002,mid,.046,.004,depth-.018,'powderCoat','#a2a5a1');
      box(line+.002,h-.039,mid,.006,.013,depth-.012,'powderCoat','#465052');
      collider(x,h-.245,mid,tierRun,.49,depth-.006);
      const availability=row===0&&!table?14:row===9&&table?9:chairs;
      const normal=availability===chairs;
      const begin=n+aisle+(table&&!normal?step:0);
      const end=begin+step*availability;
      const cz=(begin+end)*.5,run=end-begin,chairX=x-(table?.228:.204);
      // Each seat group is a solid, with a clear slot between successive
      // groups. The player can step into an unoccupied row and sit.
      collider(chairX,h+.396,cz,.366,.792,run-.107);
      box(chairX+.036,h+.318,cz,.069,.084,run-.098,'powderCoat',rail);
      const frames=Math.ceil(availability/(table?2.5:4));
      for(let i=0;i<frames;i++){
        const z=begin+run*(i+.5)/frames;
        box(chairX+.038,h+.163,z,.061,.30,.067,'powderCoat',rail);
        box(chairX+.035,h+.01,z,.276,.021,.12,'powderCoat',table?rail:feet);
        for(let d of [-.098,.098])cylinder(chairX+.036+d,h+.024,z,.014,.013,'metal',bolt,false,6);
        if(table)box(chairX+.259,h+.174,z,.484,.053,.063,'powderCoat',rail,0,false,0,.49);
      }
      for(let j=0;j<availability;j++){
        const z=begin+step*(j+.5);
        const coat=tint('#f7efd6',.959+.032*Math.cos(j+row*3));
        if(!table)stamp('bentPly','lectSmooth',coat,chairX,h,z,1,1,1);
        else {
          stamp('seat','lectSmooth',coat,chairX+.028,h+.431,z,.42,.043,.47);
          stamp('seat','lectSmooth',coat,chairX-.19,h+.781,z,.386,.033,.511,0,0,-1.441);
          for(const sign of [-1,1]){
            box(chairX-.16,h+.561,z+sign*.234,.032,.389,.021,'powderCoat',rail,0,false,0,.142);
            box(chairX+.268,h+.454,z+sign*.299,.051,.548,.036,'powderCoat',rail,0,false,0,-.098);
          }
          box(chairX-.216,h+.976,z,.039,.026,.518,'powderCoat',rail);
          for(const sign of [-1,1])box(chairX-.197,h+.79,z+sign*.254,.041,.382,.021,'powderCoat',rail,0,false,0,.121);
          // A black wire book basket hangs off the seat back on both sides.
          for(const sign of [-1,1])
            box(chairX-.247,h+.737+sign*.094,z,.009,.008,.444,'metal','#323638');
          for(let b=0;b<7;b++){
            box(chairX-.247,h+.737,z-.212+b*.07066,.007,.189,.007,'metal','#323638');
          }
        }
        box(chairX+.026,h+.387,z,.307,.06,.055,'powderCoat',rail);
        seatMarker(chairX+.028,h+.447,z,-PI/2,'坐在 '+room+' 报告厅第 '+(row+1)+' 排',h,table?{kneeY:h+.658,deskY:h+.744,deskEdge:.255}:false);
        Object.assign(seating.at(-1),{theatre:room,row:row+1,seat:j+1});
      }
      if(table){
        const topx=chairX+.457;
        box(topx,h+.723,cz,.339,.042,run-.015,'lectSmooth','#f8f2d9');
        box(topx-.166,h+.719,cz,.016,.038,run-.005,'powderCoat','#2a2624');
        box(topx,h+.68,cz,.286,.044,run-.02,'powderCoat',rail);
        collider(topx,h+.706,cz,.331,.079,run-.122);
        for(let j=0;j<availability;j++){
          if((row*19+j*13+5)%11!==0)continue;
          const z=begin+step*(j+.5)+.189;
          box(topx+.01,h+.757,z,.223,.023,.139,'lectSmooth',row%2?'#5d8c85':'#885f50',.047);
          box(topx+.01,h+.774,z,.21,.011,.133,'inside','#eee6d7',.047);
          box(topx+.012,h+.783,z,.218,.007,.143,'powderCoat',row%2?'#46746e':'#846056',.047);
          bar([topx-.071,h+.789,z+.021],[topx+.082,h+.789,z+.037],.0042,'metal','#423e3b',6);
        }
        for(let j=1;j<availability;j++){
          box(topx,h+.7445,begin+step*j,.337,.002,.003,'powderCoat','#7b7166');
        }
      }
    }
  }
  // Staggered timber diffusers absorb the side reflections. Some panels
  // lean into the room, so their seams and shadows change with eye height.
  function sideDiffusers({n,s,table}){
    const width=upperTheatre-stageRear;
    for(const sign of [-1,1]){
      const wallZ=sign<0?n:s;
      const near=wallZ-sign*.113;
      const count=table?20:22;
      for(let i=0;i<count;i++){
        let x0=upperTheatre+.10+(-width-.20)*(i+.006)/count;
        let x1=upperTheatre+.10+(-width-.20)*(i+.994)/count;
        const door=x1> -22.434&&x0< -20.212;
        let low=door?2.635:Math.max(.09,Math.floor((tierStart-x1)/tierRun)*rise+.04);
        if(x1<=upperTheatre+.954)low=4.61;
        const high=8.365;
        const cuts=table?[1.12,2.21,3.27,4.37,5.46,6.58,7.65]:
          [1.302,2.846,4.428,5.965,7.52].map(y=>y+((i%4)*.298+(sign>0?.321:.124))%1.4-.719);
        const ys=[low,...cuts.filter(y=>y>low+.19&&y<high-.13),high];
        for(let j=0;j<ys.length-1;j++){
          const y0=ys[j]+.004,y1=ys[j+1]-.004;
          const tilt=!table&&!door&&i>0&&y1<7.81&&Math.sin(i*2.177+j*24.241+sign)>.394;
          const top=near-sign*(tilt?.141:.009),bottom=near-sign*.009;
          const key=table?'lectSmooth':'lectPerforated';
          const tintA=tint(table?'#d29771':'#eaac81',.963+.07*Math.sin(31.3*i+14.41*j));
          const p0=[x0,y0,bottom],p1=[x1,y0,bottom],p2=[x1,y1,top],p3=[x0,y1,top];
          quad(key,tintA,p0,p1,p2,p3,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],[.86,.89,1,1]);
          if(tilt){
            tri('lectSmooth','#925035',p0,p3,[x0,y1,near]);
            tri('lectSmooth','#935638',p1,p2,[x1,y1,near]);
            quad('lectSmooth','#b87858',p3,p2,[x1,y1,near],[x0,y1,near]);
          }
        }
      }
      for(const [x,y]of [[-32.31,6.52],[-25.89,4.84],[-22.751,3.28]]){
        const z=near-sign*.13;
        box(x,y,z,.289,.191,.072,'powderCoat','#f1f3ee');
        for(const s of [-1,1]){
          box(x+s*.081,y+.154,z,.042,.094,.043,'metal','#c4cbcd');
          cylinder(x+s*.081,y+.213,z,.063,.095,'powderCoat','#e4e4da');
          box(x+s*.081,y+.221,z-sign*.06,.094,.061,.027,'inside','#f2f0e7');
        }
        box(x-.083,y+.031,z-sign*.038,.033,.022,.009,'screen','#9dc865');
        box(x+.067,y-.177,near-sign*.002,.029,.141,.028,'metal','#dbd4cd');
        box(x+.067,y-.281,near-sign*.014,.108,.093,.035,'metal','#ebdfd2');
      }
    }
    // Rear wall diffusers laid out around the control room aperture.
    const win0=table?n+1.24:s-6.39,win1=table?n+4.20:s-2.35;
    const cut0=table?s-1.892:n+.268,cut1=table?s-.268:n+1.892;
    function panels(a,b,lo,hi){
      let count=Math.max(1,Math.round((b-a)/.71));
      for(let i=0;i<count;i++){
        const z=lerp(a,b,i/count)+.005,w=(b-a)/count-.01;
        sheet([upperTheatre+.113,z],[upperTheatre+.113,z+w],lo+.006,hi-.006,
          'lectPerforated',tint('#e5a77a',.933+.101*(i%7)/7));
      }
    }
    for(const [lo,hi]of [[4.505,5.882],[5.882,6.965],[6.965,8.322]]){
      for(const [a,b] of [[n+.109,cut0],[cut1,s-.109]]){
        if(a<win0&&b>win1&&lo===5.882){
          panels(a,win0,lo,hi);panels(win1,b,lo,hi);
        }else panels(a,b,lo,hi);
      }
      if(lo>=6.965)panels(cut0,cut1,lo,hi);
    }
  }
  function lectureLighting({n,s,table}){
    const mid=(n+s)*.5,span=s-n;
    // The tiered soffit below the roof's reading stair is shallower over
    // the screen. A recessed strip washes the vertical reveal of each step.
    const a=stageRear-.092,b=upperTheatre+.095,panels=6,w=(a-b)/panels;
    for(let i=0;i<panels;i++){
      const start=a-i*w,end=start-w,x=(start+end)/2,h=5.924+.375*i;
      box(x,h+.162,mid,w+.007,.13,span-.165,'lectSmooth','#ae7155');
      const ny=Math.round(span/1.19);
      for(let v=0;v<ny;v++){
        const z=lerp(n+.1,s-.1,(v+.5)/ny),d=(span-.216)/ny;
        for(const half of [-1,1]){
          const px=x+half*(w-.123)*.25;
          box(px,h+.046,z,(w-.142)*.5,.087,d-.008,'lectSmooth',
            tint('#d59770',.99+.073*Math.cos(i*3+v*56)),0,false,0,-.027);
        }
      }
      box(start-.069,h+.026,mid,.096,.187,span-.239,'lectSmooth','#ce926e');
      box(end+.069,h+.037,mid,.087,.186,span-.239,'lectSmooth','#cf946f');
      if(i>0){
        box(start+.018,h-.095,mid,.041,.499,span-.239,'lectSmooth','#cb8864');
        sheet([start-.024,n+.111],[start-.024,s-.111],h-.244,h-.075,'screen','#eca97a',null,[1,1,.352,.321]);
      }
      if(table) {
        const count=5;
        for(let j=0;j<count;j++){
          const z=lerp(n+.11,s-.11,(j+.5)/count);
          box(x,h-.058,z,.206,.103,1.164,'powderCoat','#e6d6c6');
          box(x,h-.118,z,.164,.023,1.136,'cove','#fff6e9');
        }
      } else {
        box(start-.179,h-.068,mid,.184,.052,span-.355,'powderCoat','#cf986e');
        box(start-.174,h-.092,mid,.156,.02,span-.366,'cove','#ffddb0');
        // Recessed strip facing the stage. At a low viewing angle the return
        // trim of the previous bay hides the lamp and the warm reveal remains.
        box(end+.131,h-.049,mid,.087,.024,span-.362,'screen','#ffd39a');
        sheet([end+.122,n+.176],[end+.122,s-.176],h-.066,h+.052,'screen','#e6b380',null,[1,1,.3,.3]);
      }
      for(let sign of [-1,1]){
        const z=mid+sign*span*.283;
        cylinder(x+.51,h-.019,z,.096,.057,'metal','#bdb5a9');
        cylinder(x+.51,h-.044,z,.072,.021,'powderCoat','#403b39');
        cylinder(x+.51,h-.048,z,.045,.021,'light','#fbe9cb');
        cylinder(x-.821,h-.043,z,.054,.043,'powderCoat','#f0eadf');
      }
    }
    for(let sign of [-1,1]){
      const z=mid+sign*span*.379,y=4.848;
      for(const [px,py,pz,yaw] of [[-20.528,y,z,-PI/2-sign*.217],[-27.952,5.827,mid+sign*(span*.5-.592),sign<0?-.523:PI+.523]]){
        for(let d of [-.094,.094]){
          const p=local(px,pz,yaw,d,0);
          const top=px< -25?6.896:5.938;
          bar([p[0],py+.28,p[1]],[p[0],top,p[1]],.0076,'metal','#544d4a',6);
        }
        box(px,py,pz,.37,.704,.4,'powderCoat','#272729',yaw,false,.163);
        const p=local(px,pz,yaw,0,.202);
        box(p[0],py-.032,p[1],.336,.652,.027,'lectPerforated','#35333a',yaw,false,.163);
        const logo=local(px,pz,yaw,0,.189);
        box(logo[0],py-.311,logo[1],.066,.018,.016,'metal','#b7b7b9',yaw);
      }
    }
    const x=-27.749,y=5.952,z=mid+.048;
    const pipe='#686762';
    cylinder(x,6.508,z,.033,.996,'metal',pipe);
    cylinder(x,6.91,z,.121,.09,'metal',pipe);
    box(x,y+.122,z,.441,.057,.277,'metal','#8b8b82');
    box(x,y,z,.521,.225,.621,'powderCoat','#edece5');
    box(x-.132,y-.031,z+.259,.155,.095,.107,'inside','#d5d5ce');
    for(let j=0;j<12;j++){
      box(x+.104-j*.029,y,z-.313,.014,.123,.014,'metal','#746d65');
      box(x+.104-j*.029,y,z+.313,.014,.127,.014,'metal','#77746c');
    }
    for(const [dx,r,depth,m,col]of [[.261,.091,.057,'metal','#3d464f'],[.297,.076,.032,'metal','#aab3b5'],[.318,.065,.019,'cove','#e5faff']]){
      stamp('cyl20',m,col,x+dx,y,z-.133,r,depth,r,0,0,PI/2);
    }
    for(let j=0;j<6;j++)box(x+.264,y+.008,z+.027+j*.036,.014,.126,.019,'metal','#a7a9a8');
    for(let i=0;i<3;i++){
      const points=[[x-.271,y+.03,z-.112+i*.056],[x-.385,y-.218+i*.021,z+.01],
                    [x-.469,y-.19+i*.038,z+.047],[x-.521,y+.213,z+.077],
                    [x-.058,y+.281,z+.026],[x-.041,y+1.423,z+.044]];
      for(let j=1;j<points.length;j++)bar(points[j-1],points[j],.0061,'metal','#4e4747',5);
    }
  }

  function campusMark(c,which,x,y,w,col){
    const a=lynnLettering[which];
    c.save();c.translate(x,y+a.h*w*.5);c.scale(w,-w);c.fillStyle=col;
    for(const shape of a.shapes){
      c.beginPath();
      for(const seq of shape){
        for(let i=0;i<seq.length;i++)c[i?'lineTo':'moveTo'](...seq[i]);
        c.closePath();
      }
      c.fill('evenodd');
    }
    c.restore();
  }
  function lectureNotes(room,page,ctx){
    // Original slides, designed for the simulation. No event footage.
    const meeting=room===102,training=room==='G309'||meeting,applied=room===110;
    const units=meeting?[
      ['一本书怎样到达书架','从选书、编目到读者借阅','新书入馆'],
      ['让书目和需求相遇','核对书名、版本和已有馆藏','01'],
      ['给每册书一个位置','记录索书号，贴上书标与条码','02'],
      ['把新书送到阅览区','按索书号上架，再核对馆藏目录','03'],
    ]:training?[
      ['为一个题目找资料','从课题、关键词到馆藏目录','检索练习'],
      ['先拆分研究问题','地点    ·    对象    ·    时间','01'],
      ['同时检索中英文关键词','海绵城市    /    sponge city','02'],
      ['保存索书号和馆藏位置','按楼层和书架标记查找图书','03'],
    ]:applied?[
      ['从天窗到阅览桌','光线怎样进入一座图书馆','建筑与光'],
      ['开口在屋顶留下亮斑','太阳位置变化，直射光随时间移动','01'],
      ['把光引向高处','明亮的侧壁把柔和的天光送到桌面','02'],
      ['灯带照亮退台的顶面','夜间用反射光保留清楚的空间层次','03'],
    ]:[
      ['树影与海风','观察南方校园里的微气候','自然观察'],
      ['从树冠看见光的方向','同一棵树在上午和下午投下不同的影子','01'],
      ['一片叶子的水循环','水分从根部流向叶片，经气孔回到空气中','02'],
      ['把感受变成记录','比较林荫和广场的风、温度与湿度','03'],
    ];
    const [title,sub,number]=units[page];
    if(ctx){
      const c=ctx;
      const cols=training?['#113837','#18635e','#dd8744']:applied?
          ['#0d1a44','#155c8e','#dc992f']:['#243e76','#325989','#efce72'];
      const g=c.createLinearGradient(0,0,1200,700);
      g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);paintRect(c,g,0,0,1280,720);
      if(training){
        c.save();c.translate(1041,270);c.rotate(.143);
        for(let j=0;j<12;j++){
          const y=56-j*43;
          paintRect(c,j===page+4?'#d68951':'#89aea9',0,y+270,315-j*7,33);
          paintRect(c,'#bce5e1',38,y+278,118,4);
          paintRect(c,'#f3dfba',11,y+278,13,17);
        }c.restore();
      } else if(applied){
        c.save();c.translate(933,457);
        for(let x=-2;x<7;x++){
          const px=x*83;
          line(c,'#80c9df99',px,0,px+59,-65,2.3);
          line(c,'#80c9df99',px+59,-65,px+59,0,2.3);
          line(c,'#80c9df99',px+59,0,px+83,0,2.3);
          const fill=c.createLinearGradient(px,-51,px-35,113);
          fill.addColorStop(0,'#fffdd699');fill.addColorStop(1,'#97cedd06');
          c.fillStyle=fill;c.beginPath();c.moveTo(px+58,-65);c.lineTo(px+58,0);c.lineTo(px-81,145);c.lineTo(px-99,51);c.closePath();c.fill();
        }c.restore();
      } else {
        for(let i=0;i<22;i++){
          c.beginPath();c.moveTo(512,760);
          c.bezierCurveTo(705,371+i*12,879,800-i*27,1292,328-i*12);
          c.strokeStyle=i===7?'#f1eac3aa':'#91c5ec47';c.lineWidth=i===7?4:1.8;c.stroke();
        }
        for(let i=0;i<7;i++){
          c.save();c.translate(1054+48*Math.cos(3*i),340+49*Math.sin(3*i));c.rotate(-.27*i);
          c.beginPath();c.ellipse(0,0,21,71,.24,0,TAU);
          c.fillStyle='#afc97327';c.fill();c.restore();
        }
      }
      campusMark(c,'emblem',91,91,61,'#ebecf5');
      campusMark(c,'name',218,89,157,'#ebecf5');
      c.textAlign='left';c.textBaseline='middle';c.fillStyle=cols[2];
      c.font='500 29px '+cjk;c.fillText(number,86,235);
      c.font='700 71px '+cjk;c.fillStyle='#fff6cc';c.fillText(title,82,330,1080);
      c.font='400 33px '+cjk;c.fillStyle='#f2f6fa';c.fillText(sub,88,433,997);
      line(c,'#d1e4ed86',89,569,1190,569,1.5);
      c.font='500 24px '+cjk;c.fillText('琳恩图书馆   /   '+room+(meeting?' 会议室':training?' 培训教室':' 报告厅'),86,628);
      c.textAlign='right';c.fillText((page+1)+'    /    4',1190,628);
    }
    return title;
  }
  const projectors=[];
  function slideBoard(room,p,yaw,w,h,button){
    const ctx=canvas(1280,720),texture=map(ctx);
    const surface=new T.MeshBasicMaterial({map:texture,color:'#eff1ff'});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),surface);
    materials.add(surface);mesh.name='Lynn projection '+room;mesh.position.set(...p);mesh.rotation.y=yaw;
    getZone(zone).add(mesh);
    let page=0;
    const names=Array.from({length:4},(_,i)=>lectureNotes(room,i,null));
    let change=0;
    function expose(){
      lectureNotes(room,page,ctx);
      if(texture)texture.needsUpdate=true;
    }
    expose();
    interact.push({pos:world(button),reach:2.77,label:()=>
      (page===3?'重放':'翻页')+' · '+names[(page+1)%4],action:()=>{
      page=(page+1)%4;change=1;expose();
      return room+'    '+names[page]+'  ('+(page+1)+'/4)';
    }});
    if(room===110||room===111){
      const [x,y,z]=button;
      interact.push({...interact.at(-1),pos:world([x-.477,y-.038,z+.685])});
      box(x-.464,y-.038,z+.685,.012,.063,.138,'powderCoat','#201d21');
      for(const shift of [-.027,.027])box(x-.471,y-.038,z+.685+shift,.005,.022,.029,'screen',shift>0?'#81db9a':'#e5b588');
    }
    projectors.push(dt=>{
      if(change<=0)return;
      change=Math.max(0,change-Math.min(.10,dt??0)*4.015);
      surface.color.set('#eff1ff').multiplyScalar(1-.73*change*change);
    });
    return mesh;
  }
  function lectern(x,y,z,room){
    const dark='#322224',face='#392527',edge='#4c3634';
    box(x,y+.026,z,.514,.052,.701,'powderCoat','#211a1a');
    box(x,y+.074,z,.442,.058,.625,'lectSmooth',dark);
    box(x,y+.54,z,.388,.99,.59,'lectSmooth',face,0,true);
    box(x,y+.988,z,.635,.099,1.091,'lectSmooth',dark);
    box(x-.298,y+1.052,z,.053,.188,1.1,'lectSmooth',edge);
    for(const side of [-1,1]){
      box(x,y+1.057,z+.526*side,.602,.117,.039,'lectSmooth',face);
      box(x-.191,y+.543,z+.271*side,.035,.87,.035,'lectSmooth',edge);
    }
    const upper=decal('lectern-name',263,70,(c,w,h)=>{
      campusMark(c,'name',w*.5,h*.382,w*.901,'#fffdf2');
      c.font='500 8px sans-serif';c.textAlign='center';c.fillStyle='#fffdf2';
      c.fillText('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',w*.5,h*.94,w*.861);
    });
    const logo=decal('lectern-seal',134,134,(c,w,h)=>campusMark(c,'emblem',w*.5,h*.5,w*.961,'#fffbef'));
    atlasPlane(x-.328,y+1.052,z,.583,.153,-PI*.5,upper,'#f7ebde');
    atlasPlane(x-.199,y+.657,z,.317,.317,-PI*.5,logo,'#f9ebdf');
    // Laptop, two independently supported lectern microphones and a key pad.
    box(x,y+1.052,z,.246,.022,.342,'metal','#303135');
    box(x-.131,y+1.157,z,.017,.211,.349,'powderCoat','#272b2e',0,false,0,.119);
    box(x-.122,y+1.157,z,.004,.194,.332,'screen','#375378',0,false,0,.119);
    for(let j=0;j<6;j++)box(x+.007+j*.015,y+1.067,z,.009,.007,.309,'metal','#19191d');
    for(const side of [-1,1]){
      const l=[x-.169,y+1.049,z+.386*side],m=[x-.194,y+1.311,z+.335*side],r=[x+.083,y+1.473,z+.196*side];
      cylinder(l[0],l[1]+.017,l[2],.046,.047,'metal','#2d2928');
      bar(l,m,.0074,'metal','#272326',7);
      bar(m,r,.0074,'metal','#332c29',7);
      bar(r,[r[0]+.069,r[1]+.041,r[2]-.021*side],.022,'inside','#212324',10);
    }
    box(x+.09,y+1.048,z-.28,.204,.031,.127,'metal','#535359');
    for(let j=0;j<3;j++)box(x+.024+j*.041,y+1.067,z-.284,.033,.007,.076,
      j===1?'screen':'inside',j===1?'#638e9a':'#b0b6bb');
    const lead=[[x-.003,y+1.04,z-.278],[x+.311,y+1.009,z-.313],[x+.39,y+.006,z-.382],
       [x+.304,y+.004,z-.73],[x+.561,y+.004,z-.983],[x+.68,y+.004,z-1.597]];
    for(let j=1;j<lead.length;j++)bar(lead[j-1],lead[j],.0055,'inside','#28292b',5);
    return [x+.129,y+1.072,z-.262];
  }
  function lectureStage(hall){
    const {n,s,table,room}=hall,span=s-n,mid=(s+n)*.5;
    const screenZ=mid+(table?.416:.06),screenW=table?4.371:5.94;
    const screenH=screenW*.602,screenY=table?2.13:3.327,screenX=table?-20.123:-20.391;
    const stageH=table?.178:.007;
    if(table){
      const a=n+1.185,b=s-1.078;
      const deck=[[-19.794,a],[-21.721,a],[-21.942,a+.457],[-21.942,b-.457],[-21.721,b],[-19.794,b]];
      slab(deck,stageH,.166,'carpet','#ac8a6b','lectSmooth','#95664d',[],true,'lectSmooth','#bd845d');
      box(-21.919,stageH+.004,(a+b)*.5,.046,.009,b-a-.914,'metal','#d5c4ab');
      box(-19.895,2.977,mid,.194,5.935,span-.281,'inside','#fff8ea',0,true);
      for(const sign of [-1,1])box(-20.12,2.85,mid+(span*.5-1.01)*sign,.553,5.707,.204,'inside','#fef9ef',0,true);
      for(const z of [a+1.552,b-.576]){
        box(-19.999,.483,z,.028,.112,.237,'powderCoat','#e6d8cc');
        for(const d of [-.046,.046])box(-20.018,.496,z+d,.021,.052,.052,'metal','#b3a79e');
      }
    }else {
      // Heavy gathered stage curtain. Its wave amplitude increases towards
      // the sill. The lower reveal admits a narrow broken band of daylight.
      const L=span-.36,X=-19.968,Y=4.521;
      box(X,Y+.04,mid,.091,.054,L+.061,'metal','#e1d2c4');
      box(X+.107,.041,mid,.053,.063,L-.026,'screen','#e5f2ff');
      const point=(i,j)=>{
        const u=i/386,v=j/4,a=u*TAU*33;
        const wave=Math.cos(a+.321*Math.sin(a*.124+v*1.12))*.062+.026*Math.sin(a*2)+Math.sin(a*.26)*.025;
        const x=X+wave*(1.33-.48*v);
        const h=.031+.017*Math.cos(a*1.23)+.012*Math.cos(a*.486)+.012*Math.cos(a*.164);
        return [x,lerp(h,Y,v),mid-L*.5+u*L];
      };
      for(let i=0;i<386;i++)for(let j=0;j<4;j++){
        const col=tint('#951d3b',.84+.195*Math.sin(TAU*(i+.5)/386*33+1.97));
        quad('burgundy',col,point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),IDENTITY_UV,[.851,.896,1,1]);
      }
      for(let j=0;j<72;j++)bar([X-.026,Y-.026,mid-L*.5+L*(j+.5)/72],
        [X-.026,Y+.038,mid-L*.5+L*(j+.5)/72],.012,'metal','#8b7e72',5);
      collider(X,2.279,mid,.198,Y,L);
    }
    const boardH=screenH+(table?.174:.696);
    const boardY=screenY+(table?0:.268);
    box(screenX+.026,boardY,screenZ,.061,boardH,screenW+.17,'powderCoat','#2a262d');
    box(screenX-.017,screenY,screenZ,.019,screenH+.052,screenW+.072,'inside','#bfbac0');
    for(const side of [-1,1]){
      const z=screenZ+.366*screenW*side;
      box(screenX+.011,5.441,z,.018,.964,.019,'metal','#424040');
      bar([screenX+.021,boardY+boardH*.5,z],[screenX+.021,6.0,z],.0091,'metal','#444142',6);
    }
    for(const yy of [-1,1])box(screenX,boardY+yy*boardH*.5,screenZ,.081,.066,screenW+.223,'metal','#201e24');
    const button=lectern(table?-21.321:-21.59,stageH,mid-(table?2.653:3.514),room);
    slideBoard(room,[screenX-.031,screenY,screenZ],-PI/2,screenW,screenH,button);
    if(!table){
      box(-20.772,.295,n+1.283,.61,.569,.649,'metal','#292628',0,true);
      for(let dx of [-1,1])for(let dz of [-1,1])box(-20.772+.297*dx,.29,n+1.283+.312*dz,.031,.579,.034,'metal','#b6bec3');
      for(let h of [.221,.497])box(-20.772,h,n+1.283,.63,.022,.666,'metal','#9d9e9e');
      for(let i=0;i<5;i++){
        box(-21.082,.259+i*.043,n+1.287,.013,.028,.542,'powderCoat','#191a1a');
        box(-21.091,.259+i*.043,n+1.109,.009,.017,.018,'screen',i===2?'#77ac99':'#a97348');
      }
    }
  }
  function lectureHalls(){
    // Preserve the separate random stream used by the existing reading room.
    const state=seed;
    for(const hall of theatres)inZone('auditorium'+hall.room,()=>{
      hallSeating(hall);
      sideDiffusers(hall);
      lectureLighting(hall);
      lectureStage(hall);
    });
    seed=state;
    spawn('琳恩图书馆 · 111 报告厅',[-34.061,6.143,10.165],[-20.579,2.579,4.827]);
  }

  // Digital Media Lab. Separate glass and acoustic rooms share an arrival
  // space. Dynamic objects are local to these rooms until their release.
  const mediaTicks=[];
  function feltWallMap(){
    const ctx=canvas(512,512);if(!ctx)return null;
    const state=seed;seed=31311;
    paintRect(ctx,'#b2b3b7',0,0,512,512);noise(ctx,29);
    for(let i=0;i<19000;i++){
      const x=rand(-2,512),y=rand(-2,512);
      line(ctx,i%2?'#41424b37':'#e0e2e92b',x,y,x+rand(-3.4,3.4),y+rand(-4,4),.9);
    }
    for(const a of [0,256]){
      paintRect(ctx,'#707078',0,a,512,2);paintRect(ctx,'#d5d4d9',0,a+2,512,1);
      paintRect(ctx,'#63636c',a,0,2,512);paintRect(ctx,'#d0d0d8',a+2,0,1,512);
    }
    seed=state;
    return map(ctx,1.8,1.8);
  }
  const feltTexture=feltWallMap();
  standard('studioFelt',{roughness:.93,map:feltTexture,bumpMap:feltTexture,bumpScale:.00125},.297,.33);
  standard('instrument',{roughness:.439,metalness:.199},.14,.226);
  standard('studioGauge',{map:labelMat.map,roughness:.345},.33,.69);
  const blackout='#23262c',plastic='#33363b',pot='#1e2024',ivory='#e0e2e3';
  function mediaMesh(geometry,material,xyz,label){
    const object=new T.Mesh(geometry,material);
    object.name=label;object.position.set(...xyz);object.receiveShadow=true;object.castShadow=false;
    getZone(zone).add(object);
    return object;
  }
  function mediaDisplay(label,xyz,yaw,w,h,W=512,H=288){
    const ctx=canvas(W,H),texture=map(ctx);
    const material=new T.MeshBasicMaterial({map:texture,color:'#edf5ff'});
    materials.add(material);
    const plane=mediaMesh(new T.PlaneGeometry(w,h),material,xyz,label);
    plane.rotation.y=yaw;
    return {plane,texture,ctx,W,H};
  }
  function mediaDoor(z,x,w,label,{hinge=1,timber=true,ceiling=MID,a=35.439,b=42.358,wallColor='#e1e4e2',base=F2}={}){
    const lo=x-w*.5,hi=x+w*.5,h=2.247;
    wall([a,z],[lo,z],base,ceiling,.128,'inside',wallColor);
    wall([hi,z],[b,z],base,ceiling,.128,'inside',wallColor);
    wall([lo,z],[hi,z],base+h,ceiling,.128,'inside',wallColor);
    const start=hinge===1?lo:hi,end=hinge===1?hi:lo;
    hingePair([start,z],[end,z],base,h,label,{single:w<1.4,timber,side:1,angle:1.483,lever:timber});
    for(const xx of [lo-.013,hi+.013])box(xx,base+h*.5,z,.052,h,.19,'instrument',blackout);
    box(x,base+h+.014,z,w+.081,.062,.19,'instrument',blackout);
  }
  function mediaSpaces(){
    const s=24.96;
    const restore=seed;
    // 205 faces south across the shared foyer. The 204 service desks
    // and the sound booth occupy the larger area beyond the foyer.
    mediaDoor(8.811,37.524,1.896,'205 3D 打印室',{hinge:1,timber:false});
    mediaDoor(11.408,37.749,1.896,'204 数字媒体空间',{hinge:-1,timber:false});
    for(const [z,x,yaw,label,en]of [
      [8.811,37.524,0,'205    3D 打印室','3D PRINTING'],
      [11.408,37.749,PI,'204    数字媒体空间','DIGITAL MEDIA LAB']
    ]){
      textAt(label,x,7.136,z+Math.cos(yaw)*.079,2.204,.483,yaw,'#f7f4ee',{px:61,sub:en,bg:'#2f5857'});
    }
    textAt('录音棚   ·   文献扫描',40.943,6.127,11.303,2.022,.404,PI,'#326966',{px:39,sub:'RECORDING STUDIO   /   SCANNING'});
    box(41.012,4.82,10.048,.619,.642,1.859,'lectSmooth','#c5ab83',0,true);
    box(40.967,5.15,10.048,.733,.052,1.926,'inside','#f0efeb');
    box(41.123,6.437,10.048,.212,2.772,2.114,'inside','#e0dfdc');
    textAt('数字媒体',41.008,6.713,10.048,1.521,.367,-PI*.5,'#264d55',{px:51,sub:'DIGITAL MEDIA'});
    textAt('MEDIA',41.005,6.04,10.048,1.787,.672,-PI*.5,'#c58d5e',{weight:700,px:74});
    for(let i=0;i<5;i++)ceilingLight(36.683+1.152*i,8.276,10.091,.065,1.135);
    for(const x of [37.031,40.508])for(const z of [5.77,7.742,12.57,15.19])ceilingLight(x,8.214,z,1.246,.272);
    for(let i=0;i<3;i++){
      const z=13.484+i*1.031;
      box(35.815,F2+.436,z,.569,.87,1.019,'lectSmooth','#c09163',0,true);
      box(36.103,F2+.43,z,.015,.819,1.002,'inside','#f0e8db');
      box(36.121,F2+.46,z+.367,.027,.204,.019,'metal','#7c7773');
    }
    box(35.811,F2+.899,14.511,.639,.074,3.146,'inside',ivory);
    box(36.452,5.574,17.265,1.995,2.148,.396,'lectSmooth','#96826b',0,true);
    for(let j=0;j<5;j++){
      box(36.452,4.762+j*.416,17.062,1.902,.383,.024,'inside','#6a6256');
      for(let i=0;i<5;i++){
        box(35.709+i*.371,4.722+j*.416,16.899,.338,.293,.334,'inside',i%2?'#c8cecd':'#a6bbb8');
        box(35.709+i*.371,4.722+j*.416,16.727,.127,.064,.009,'inside','#f0f3e9');
      }
    }
    flat(rect(35.55,11.486,42.396,s-.09),F2+.008,'carpet','#7c8687');
    printRoom();
    bookScanner();
    recordingStudio();
    seed=restore;
  }
  const instrumentSurfaces=new Map();
  function equipmentFinish(col,metal=0,rough=.38){
    const key=[col,metal,rough].join('|');
    if(instrumentSurfaces.has(key))return instrumentSurfaces.get(key);
    const material=new T.MeshStandardMaterial({name:'Lynn · instrument part',color:col,metalness:metal,roughness:rough,side:T.DoubleSide});
    materials.add(material);lightMaterial(material,'instrument',.22,.39);
    instrumentSurfaces.set(key,material);return material;
  }
  function equipmentPart(parent,x,y,z,w,h,d,col,key='box',metal=.198){
    const mesh=new T.Mesh(protoGeo(key),equipmentFinish(col,metal));
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.receiveShadow=true;
    parent.add(mesh);return mesh;
  }
  // Stack rings in nozzle order. The print head follows the same coordinates
  // as the deposited strip. The completed sample uses a convex collision hull.
  function twistVase(h=.21,r=.084,interactive=false){
    const p=[],uv=[],idx=[],samples=[],hull=[];
    const rings=interactive?133:35,segments=interactive?52:32;
    const at=(v,a,inside=0)=>{
      const t=TAU*a;
      const flare=.91+.108*Math.sin(5.9*v)+.03*Math.cos(13*v);
      const radial=flare*r*(1+.067*Math.cos(8*t-v*13.48))-.003*inside;
      return [radial*Math.sin(t),h*(v-.5),radial*Math.cos(t)];
    };
    // Two skins with a narrow top edge. The release body shares the same mesh.
    const base=(rings+1)*segments;
    for(let inside=0;inside<2;inside++){
      for(let layer=0;layer<=rings;layer++){
        const v=layer/rings;
        for(let m=0;m<segments;m++){
          const point=at(v,m/segments,inside);
          p.push(...point);uv.push(m/segments,v);
          if(!inside&&(layer%13===0||layer===rings)&&m%3===0)hull.push(...point);
        }
      }
    }
    const center=p.length/3;
    p.push(0,-h*.5,0);uv.push(.5,0);
    for(let i=0;i<segments;i++)idx.push(center,(i+1)%segments,i);
    const bottom=idx.length;
    for(let i=0;i<rings;i++){
      for(let j=0;j<segments;j++){
        const a=i*segments+j,b=i*segments+(j+1)%segments,c=a+segments,d=b+segments;
        idx.push(a,b,c,b,d,c,a+base,c+base,b+base,b+base,c+base,d+base);
        samples.push(at((i+1)/rings,(j+1)/segments));
        if(i===rings-1)idx.push(c,d,d+base,c,d+base,c+base);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
    function stepAt(progress){
      const k=Math.floor(samples.length*progress);
      g.setDrawRange(0,bottom+12*k+6*Math.max(0,k-(rings-1)*segments));
      return samples[Math.max(0,k-1)];
    }
    return {g,stepAt,hull:new Float32Array(hull),r,h};
  }
  function printingDemo(x,y,z){
    const tray=y+.343,height=.194,r=.0605;
    const build=twistVase(height,r,true);
    const finish=equipmentFinish('#e3a253',.043,.471);
    const xyz=[x,tray+height*.5+.001,z+.179];
    const preview=mediaMesh(build.g,finish,xyz,'205 · 分层打印');
    preview.visible=false;
    const completed=new T.Mesh(build.g,finish);
    completed.name='打印完成的螺旋花器';completed.visible=false;
    completed.position.fromArray(world(xyz));completed.receiveShadow=true;completed.castShadow=true;
    loose.add(completed);
    const item={name:'螺旋花器',label:'拿起打印好的花器',mesh:completed,
      pos:world(xyz),hull:build.hull,cylinder:[height,.064],size:[r*2.24,height,r*2.24],radius:.093,
      mass:.141,friction:.618,bounce:.144,drag:.17,enabled:false};
    toys.push(item);
    const head=new T.Group();getZone(zone).add(head);
    const support=new T.Group();getZone(zone).add(support);
    const yoke=new T.Group();getZone(zone).add(yoke);
    for(const s of [-1,1]){
      equipmentPart(yoke,s*.426,0,0,.031,.024,.702,'#909ba2','box',.63);
      equipmentPart(yoke,s*.426,.021,0,.015,.012,.666,'#333438');
      for(const d of [-1,1])equipmentPart(yoke,s*.426,0,d*.318,.056,.083,.054,'#4e565d');
    }
    const cableMesh=new T.InstancedMesh(protoGeo('cyl8'),equipmentFinish('#393e47',.16),18);
    cableMesh.frustumCulled=false;cableMesh.receiveShadow=true;
    cableMesh.name='205 · 送丝管';getZone(zone).add(cableMesh);
    function supply(px,py,pz){
      const a=V(px+.026,py+.143,pz-.019),d=V(x+.226,y+1.243,z+.009);
      // Two flexible bends give the travelling nozzle a free loop of tube.
      const b=V(a.x,a.y+.285,a.z-.196),c=V(d.x-.244,d.y-.143,d.z-.199);
      const curve=new T.CubicBezierCurve3(a,b,c,d);
      let prev=a;
      for(let i=0;i<18;i++){
        const next=curve.getPoint((i+1)/18);
        const axis=next.clone().sub(prev),h=axis.length();
        const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),axis.normalize());
        matrix.compose(next.clone().lerp(prev,.5),q,V(.0076,h+.0022,.0076));
        cableMesh.setMatrixAt(i,matrix);prev=next;
      }
      cableMesh.instanceMatrix.needsUpdate=true;
    }
    // The cross rail, carriage, and brass nozzle have independent travel.
    equipmentPart(support,0,0,0,.907,.023,.026,'#a4abb0','box',.619);
    equipmentPart(support,0,.021,-.017,.879,.008,.013,'#33363a');
    for(const sig of [-1,1])equipmentPart(support,sig*.425,-.004,0,.065,.06,.056,'#464a4f');
    equipmentPart(head,0,.071,0,.108,.094,.077,'#353a3d');
    equipmentPart(head,0,.077,.041,.087,.047,.011,'#bfc3c2');
    for(let j=-3;j<=3;j++)equipmentPart(head,.0094*j,.078,.049,.0041,.029,.005,'#39404b');
    equipmentPart(head,0,.023,0,.028,.021,.029,'#b5b5a7','box',.619);
    equipmentPart(head,0,.008,0,.006,.015,.006,'#cba050','cyl8',.577);
    equipmentPart(head,.025,.134,-.019,.0041,.078,.0041,'#d6d8d0','cyl8');
    function travel(cx,cy,cz){
      head.position.set(cx,cy,cz);
      support.position.set(x,cy+.114,cz);
      yoke.position.set(x,cy+.105,z);
      supply(cx,cy,cz);
    }
    const parked=[x+.311,y+.69,z-.171];
    travel(...parked);
    const screen=mediaDisplay('205 · 进度',[x+.021,y+.153,z+.489],0,.282,.124,383,168);
    let phase='idle',cursor=0,readout=-1,lastPhase='',retract=0;
    const elapsed=26.4;
    function display(){
      const pc=Math.round(cursor*100);
      if(readout===pc&&lastPhase===phase)return;
      readout=pc;lastPhase=phase;
      const {ctx:c,texture}=screen;if(!c)return;
      paintRect(c,'#142c3d',0,0,383,168);
      paintRect(c,'#1e4b5d',0,0,383,32);
      c.fillStyle='#ecf3f2';c.font='600 18px '+cjk;c.fillText('CR-6080       PLA      205',16,24);
      c.font='500 31px '+cjk;
      c.fillText(({idle:'开始打印',printing:'打印中',paused:'暂停',completed:'已完成'})[phase],15,86);
      c.textAlign='right';c.fillStyle='#f2c578';c.font='700 38px sans-serif';c.fillText(pc+'%',357,88);c.textAlign='left';
      paintRect(c,'#536576',15,113,345,19);
      if(pc)paintRect(c,'#35b4a6',15,113,345*pc/100,19);
      c.fillStyle='#eff3eb';c.font='400 15px '+cjk;c.fillText('螺旋花器    /    快速演示',17,157);
      texture.needsUpdate=true;
    }
    display();
    interact.push({pos:world([x+.065,y+.153,z+.50]),reach:2.117,
      label:()=>({idle:'打印螺旋花器 · 加速演示',printing:'暂停打印 · '+Math.round(cursor*100)+'%',paused:'继续打印',completed:'查看打印结果'})[phase],
      action:()=>{
        if(phase==='completed')return '花器已打印完成，可以拿起或放到桌上。';
        phase=phase==='printing'?'paused':'printing';display();
        return phase==='paused'?'已暂停打印':'205 · 打印用时压缩为 26 秒';
      }});
    mediaTicks.push(dt=>{
      if(phase==='completed'&&retract<1){
        retract=Math.min(1,retract+dt*1.751);
        const from=build.stepAt(1),t=retract*retract*(3-2*retract);
        travel(lerp(x+from[0],parked[0],t),lerp(xyz[1]+from[1]+.001,parked[1],Math.sqrt(t)),lerp(xyz[2]+from[2],parked[2],t));
        return;
      }
      if(phase!=='printing')return;
      cursor=Math.min(1,cursor+dt/elapsed);
      const pt=build.stepAt(cursor);
      preview.visible=true;
      travel(xyz[0]+pt[0],xyz[1]+pt[1]+.001,xyz[2]+pt[2]);
      if(cursor>=1){
        phase='completed';preview.visible=false;
        item.enabled=true;completed.visible=true;item.reset?.();
      }
      display();
    });
  }
  function filamentSpool(x,y,z,tint,r=.109){
    const k=r/.109;
    stamp('cyl20','instrument',tint,x,y,z,r*.907,.062*k,r*.907,0,PI/2);
    for(const sig of [-1,1]){
      stamp('cyl20','instrument','#353739',x,y,z+sig*.037*k,r,.009*k,r,0,PI/2);
      stamp('cyl14','metal','#696d6f',x,y,z+sig*.042*k,r*.402,.009*k,r*.402,0,PI/2);
      stamp('cyl12','instrument','#202224',x,y,z+sig*.048*k,r*.211,.007*k,r*.211,0,PI/2);
    }
  }
  function printRoom(){
    const x=39.451,y=F2+.059,z=5.214;
    flat(rect(35.54,4.629,42.318,8.723),F2+.009,'tiles','#aab3b4');
    // One floor machine and two pairs of enclosed desktop machines.
    for(const u of [-1,1])for(const v of [-1,1]){
      cylinder(x+u*.511,F2+.036,z+v*.39,.046,.071,'instrument','#25272a');
      box(x+u*.558,y+.768,z+v*.425,.074,1.016,.073,'instrument',ivory);
    }
    box(x,y+.145,z,1.2,.293,.949,'instrument','#dedfdc',0,true);
    box(x,y+.308,z,.84,.063,.773,'metal','#575b5d');
    box(x,y+.333,z,.712,.02,.734,'instrument','#484b4e',0,true);
    box(x,y+.753,z-.431,1.07,1.057,.041,'instrument','#3c4146',0,true);
    box(x,y+1.315,z,1.19,.13,.945,'instrument','#eceee9');
    box(x,y+1.232,z+.224,.832,.028,.034,'screen','#d6f0ff');
    box(x,y+1.245,z+.41,1.07,.091,.082,'instrument','#3b454a');
    box(x,y+.164,z+.474,1.016,.23,.021,'instrument',blackout);
    for(let q of [-1,1]){
      box(x+q*.564,y+.766,z,.021,.924,.79,'glass','#a7bac0',0,true);
      for(const sig of [-1,1]){
        cylinder(x+q*.425,y+.744,z+.319*sig,.014,.902,'metal','#b5b9b8');
        box(x+q*.448,y+.75,z+.327*sig,.013,.952,.027,'instrument',plastic);
      }
    }
    for(let j=0;j<9;j++)box(x-.401+j*.036,y+.152,z+.49,.013,.119,.007,'instrument','#777f81');
    stamp('cyl16','instrument','#cb573e',x+.391,y+.163,z+.512,.038,.052,.038,0,PI/2);
    textAt('CR-6080',x,y+1.325,z+.481,.292,.063,0,'#20272b',{px:18});
    box(x+.212,y+1.446,z-.03,.082,.188,.121,'metal','#454a50');
    filamentSpool(x+.217,y+1.543,z+.073,'#e6a649',.133);
    bar([x+.118,y+1.483,z+.111],[x+.073,y+1.381,z-.087],.00192,'instrument','#d79844');
    for(let i=0;i<16;i++)box(x-.473+i*.029,y+1.321,z+.474,.011,.048,.008,'instrument','#8c9093');
    for(let dir of [-1,1])for(let h of [.078,.239,1.289,1.353])
      stamp('cyl8','metal','#606163',x+dir*.567,y+h,z+.476,.011,.007,.011,0,PI/2);
    for(let dir of [-1,1])for(let j=0;j<22;j++){
      box(x+.611*dir,y+.181,z-.296+j*.029,.019,.079,.011,'instrument','#777b7c');
    }
    textAt('运行中请勿触碰',x+.361,y+1.33,z+.477,.266,.049,0,'#222224',{px:14,bg:'#e5b655'});
    printingDemo(x,y,z);
    for(const [j,px] of [36.238,37.306,40.575,41.589].entries()){
      const pale=j<2,w=pale?.399:.421,h=pale?.487:.517,d=pale?.436:.463;
      const pz=5.247,py=F2+.849;
      const frame=pale?'#e8eaeb':'#a8a9a9';
      box(px,F2+.411,pz,1.015,.799,.811,'inside','#dddad4',0,true);
      box(px,F2+.821,pz,1.056,.056,.921,'lectSmooth','#d7b788');
      for(const s of [-1,1]){
        box(px+s*.244,F2+.426,pz+.412,.481,.711,.018,'inside','#eeeeea');
        box(px+s*.048,F2+.578,pz+.436,.023,.147,.024,'metal','#757979');
        box(px+s*(w*.5-.021),py+h*.51,pz,.041,h-.089,d,'instrument',frame);
        cylinder(px+s*.132,py+h*.523,pz-.122,.006,h-.092,'metal','#bfc5ca');
      }
      collider(px,py+h*.5,pz,w,h,d);
      box(px,py+.036,pz,w,.072,d,'instrument',frame);
      box(px,py+h-.04,pz,w,.08,d,'instrument',frame);
      box(px,py+h*.48,pz-d*.475,w-.062,h-.133,.015,'instrument','#303335');
      box(px,py+h*.481,pz+d*.5,w-.083,h-.164,.011,'glass','#70818d');
      box(px,py+.157,pz,.28,.014,.27,'metal',plastic);
      box(px+.037,py+h-.133,pz+.053,.077,.076,.081,'instrument',blackout);
      box(px,py+h-.086,pz+.108,.242,.009,.022,'screen','#bfe7f7');
      box(px,py+.037,pz+d*.5,.117,.049,.011,'screen','#487995');
      for(let j=0;j<3;j++)box(px-.037+.037*j,py+.037,pz+d*.5+.007,.025,.017,.006,'screen',j===2?'#d79247':'#a2ced8');
      for(let j=0;j<8;j++)box(px+.105-j*.014,py+h-.038,pz+d*.5,.006,.022,.005,'instrument','#74767b');
      if(pale)textAt('SERMOON',px-.084,py+h-.034,pz+d*.5+.004,.117,.026,0,'#42515a',{px:15});
      for(const side of [-1,1])box(px+side*(w*.5-.054),py+h*.48,pz+d*.5,.016,h-.149,.014,'instrument','#55595d');
      bar([px,py+.389,pz-.163],[px,py+.389,pz+.163],.009,'metal','#b9bfc3',6);
      box(px+.109,py+h*.49,pz+d*.5+.01,.013,.101,.018,'metal','#b0b7bd');
      filamentSpool(px-.36,py+.11,pz+.063,['#357a9e','#8b9e6d','#ce8256','#b5524c'][j]);
      if(j===1||j===2){
        const sample=twistVase(.137,.049);
        mediaMesh(sample.g,equipmentFinish(j===2?'#ca7040':'#83a492'),[px,py+.233,pz],'205 · 样件');
      }
    }
    table(39.964,F2,8.266,0,1.911,.866,{wood:true,ports:false,color:'#c7ad8d'});
    textAt('样件展示',39.949,5.735,8.729,1.178,.221,PI,'#2d534e',{px:37});
    const stem=twistVase(.143,.05);
    mediaMesh(stem.g,equipmentFinish('#4b908a'),[40.694,5.329,8.156],'205 · 花器样件');
    box(41.734,F2+.46,7.507,.682,.912,2.177,'lectSmooth','#be9871',0,true);
    for(let i=0;i<4;i++)filamentSpool(41.741,F2+1.034,6.868+i*.398,
      ['#327a90','#b59770','#4b5857','#bdcfdd'][i]);
    textAt('3D PRINTING',39.545,6.732,4.632,2.381,.35,0,'#195557',{px:36});
  }
  function consoleKeyboard(x,y,z,yaw=0){
    const put=(u,v,h,w,d,col)=>{
      const q=local(x,z,yaw,u,v);
      box(q[0],y+h,q[1],w,.008,d,'instrument',col,yaw);
    };
    box(x,y+.009,z,.418,.018,.138,'instrument',blackout,yaw);
    for(let j=0;j<5;j++)for(let k=0;k<16;k++){
      if(j===4&&k>=3&&k<=8)continue;
      put((k-7.5)*.024,(j-2)*.024,.019,.02,.019,j===0?'#38404a':'#393d41');
    }
    put(-.047,.048,.019,.139,.018,'#434346');
    const q=local(x,z,yaw,.306,.004);
    stamp('ball','instrument','#6d7078',q[0],y+.015,q[1],.034,.021,.056,yaw);
  }
  function drawScan(c,w,h){
    if(!c)return;
    paintRect(c,'#f2ead3',0,0,w,h);
    const grad=c.createLinearGradient(w*.387,0,w*.613,0);
    for(const [u,k]of [[0,'#f2ead3'],[.42,'#e7dbbf'],[.5,'#c8b593'],[.61,'#eaddc2'],[1,'#f2ead3']])
      grad.addColorStop(u,k);
    paintRect(c,grad,w*.387,0,w*.226,h);
    const ink='#5a4a36';
    c.textAlign='left';c.fillStyle=ink;c.font='600 28px '+cjk;c.fillText('岭南札记',35,71);
    c.font='400 15px '+cjk;c.fillText('榕树与池塘',35,108);
    for(let i=0;i<17;i++)line(c,'#756752',35,151+i*17,w*.408-(i%5===4?61:0),151+i*17,2.5);
    c.save();c.translate(w*.74,h*.448);
    function twig(x,y,a,len,steps){
      const u=x+len*Math.sin(a),v=y-len*Math.cos(a);
      line(c,ink,x,y,u,v,.84+.796*steps);
      if(steps>0){
        twig(u,v,a-.389,len*.704,steps-1);
        twig(u,v,a+.512,len*.655,steps-1);
      } else {
        c.beginPath();c.ellipse(u,v,12,5.3,a,0,TAU);c.fillStyle='#68815a9c';c.fill();
      }
    }
    for(const a of [-.56,-.197,.13,.606])twig(0,115,a,72,5);
    for(let k=0;k<5;k++)line(c,'#818f83',-118+k*11,116+k*4,124-k*8,116+k*4,1.7);
    c.restore();
    c.fillStyle=ink;c.textAlign='center';c.fillText('图 3     池边的榕树',w*.741,h*.861);
    c.strokeStyle='#b27359';c.lineWidth=3;c.strokeRect(w*.872,h*.804,31,35);
    c.fillStyle='#a15045';c.fillText('印',w*.872+15,h*.804+23);
  }
  function bookScanner(){
    const x=40.651,z=12.147,h=F2+.814;
    wall([38.744,11.524],[42.103,11.524],F2+.058,7.169,.052,'studioFelt','#87939d');
    box(40.427,7.181,11.568,3.396,.119,.156,'instrument',plastic);
    box(40.427,7.109,11.612,3.267,.026,.066,'cove','#d4e2f5');
    table(40.317,F2+.052,12.142,0,3.116,.928,{wood:true,color:'#bf966f',ports:false});
    const pad=F2+.809;
    box(40.297,pad+.011,z,3.078,.026,.893,'studioFelt','#acaca8');
    for(const side of [-1,1])for(const shift of [-1,1])box(40.317+side*1.479,F2+.038,z+shift*.39,.07,.055,.074,'instrument',blackout);
    const y=h+.043;
    box(x,y,z,.695,.056,.484,'instrument',pot,0,true);
    for(const dir of [-1,1]){
      box(x+dir*.179,y+.023,z,.312,.036,.467,'instrument','#26282c',0,false,0,dir*.017);
      box(x+dir*.034,y+.043,z,.008,.008,.446,'metal',blackout);
    }
    box(x,y+.272,z-.211,.092,.499,.068,'instrument',blackout);
    box(x,y+.089,z-.201,.118,.082,.106,'instrument','#26282b');
    box(x,y+.279,z-.174,.034,.311,.019,'metal',plastic);
    box(x,y+.379,z-.144,.217,.129,.036,'instrument',blackout);
    box(x,y+.379,z-.122,.189,.109,.013,'instrument','#16191b');
    box(x,y+.507,z-.126,.115,.055,.259,'instrument','#242427');
    box(x,y+.511,z-.004,.361,.034,.091,'instrument',blackout);
    box(x,y+.505,z+.017,.115,.044,.116,'instrument','#26282c');
    cylinder(x,y+.482,z+.021,.026,.021,'metal','#1a2528',false,22);
    cylinder(x,y+.47,z+.021,.019,.008,'glass','#426269',false,22);
    for(const side of [-1,1])box(x+.119*side,y+.488,z,.084,.008,.04,'screen','#edf4ef');
    // The illustrated pages and the output image share one original drawing.
    const page=canvas(768,504);drawScan(page,768,504);
    standard('scanPaper',{map:map(page),roughness:.814},.348,.44);
    const by=y+.061,bz=z+.039;
    for(const s of [-1,1]){
      box(x+s*.119,by-.012,bz,.238,.023,.296,'paper','#decca6');
      box(x+s*.119,by-.027,bz,.243,.006,.304,'lectSmooth','#4f6052');
    }
    const point=(u,v)=>[x+u*.229,by+.0158*Math.sin(Math.abs(u)*PI*.926),bz+(v-.5)*.274];
    for(let j=0;j<26;j++){
      const u=j/26,v=(j+1)/26;
      quad('scanPaper','#fffef9',point(2*u-1,1),point(2*v-1,1),point(2*v-1,0),point(2*u-1,0),
        [[u,0],[v,0],[v,1],[u,1]]);
    }
    const mx=39.534,mz=12.022;
    box(mx,pad+.039,mz,.314,.032,.206,'metal',plastic);
    box(mx,pad+.195,mz,.044,.344,.041,'metal',plastic);
    box(mx,pad+.321,mz,.727,.45,.046,'instrument',blackout);
    const screen=mediaDisplay('扫描工作站 · 预览',[mx,pad+.321,mz+.026],0,.69,.389,672,378);
    consoleKeyboard(mx-.06,pad+.029,mz+.368);
    chair(mx-.03,F2,13.027,0,{type:'pc',label:'坐在文献工作站前'});
    const preview=mediaDisplay('扫描器 · 取景',[x,y+.379,z-.114],0,.176,.101,336,193);
    const state={scan:-1,last:-1.1};
    function refresh(){
      if(!screen.ctx)return;
      const t=state.scan;
      for(const monitor of [screen,preview]){
        const {ctx:c,W:w,H:h,texture}=monitor;
        c.save();c.scale(w/672,h/378);
        paintRect(c,'#26313f',0,0,672,378);paintRect(c,'#151d25',0,0,672,32);
        c.textAlign='left';c.fillStyle='#eef6fb';c.font='500 17px '+cjk;
        c.fillText('文献扫描     /     琳恩 204',15,23);
        const area=monitor===preview||t>=1?[50,48,461,302]:[196,44,455,299];
        paintRect(c,'#151e28',...area);
        const [a,b,u,v]=area;
        if(monitor===preview||t>0){
          const n=monitor===preview?1:t;
          c.save();c.beginPath();c.rect(a,b,u,v*n);c.clip();c.drawImage(page.canvas,a,b,u,v);c.restore();
          line(c,'#6eeadd',a,b+v*t,a+u,b+v*t,3);
        }
        const col=monitor===preview||t===1?527:23;
        c.fillStyle='#e4f0f9';c.font='500 19px '+cjk;c.fillText(t<0?'等待扫描':t<1?'采集中':'扫描完成',col,116);
        c.font='400 17px '+cjk;c.fillText('岭南札记',col,164);
        c.font='600 32px sans-serif';c.fillText(Math.round(100*Math.max(0,t))+'%',col,224);
        paintRect(c,'#3da590',col,267,112*Math.max(0,t),7);c.restore();
        texture.needsUpdate=true;
      }
    }
    refresh();
    const status=mediaMesh(protoGeo('box'),new T.MeshBasicMaterial({color:'#74cd9c'}),[x,y+.495,z+.078],'采集状态灯');
    status.scale.set(.008,.004,.003);materials.add(status.material);
    interact.push({pos:world([x,y+.388,z-.069]),reach:2.249,label:()=>state.scan===1?'重新扫描插图':state.scan<0?'扫描桌上的书页':'正在扫描 · '+Math.round(state.scan*100)+'%',
      action:()=>{
        if(state.scan>-.5&&state.scan<1)return '图像正在传到旁边的工作站。';
        state.scan=0;refresh();return '开始扫描，左侧屏幕可预览。';
      }});
    mediaTicks.push(dt=>{
      if(state.scan<0||state.scan>=1)return;
      state.scan=Math.min(1,state.scan+dt/3.46);
      if(Math.abs(state.last-state.scan)>.017||state.scan===1){
        state.last=state.scan;refresh();status.material.color.set(state.scan===1?'#74cd9c':'#efaa47');
      }
    });
  }
  function monitorSpeaker(x,y,z){
    box(x,y+.157,z,.204,.311,.209,'instrument','#1c1c20');
    box(x,y+.158,z-.109,.194,.286,.019,'instrument','#15171b');
    for(const [h,r] of [[.116,.079],[.243,.044]]){
      for(const [offset,m,col]of [[.122,1,'#484748'],[.128,.919,'#111113'],[.133,.79,'#26282e'],[.135,.351,'#101217']])
        stamp('cyl20','instrument',col,x,y+h,z-offset,r*m,.011,r*m,0,PI*.5);
      stamp('ball','instrument','#272c34',x,y+h,z-.142,r*.337,r*.341,.019);
    }
    box(x-.068,y+.035,z-.122,.013,.009,.006,'screen','#7ccfdb');
  }
  function mixConsole(x,y,z){
    postures.rectangle(x,z,0,2.115,.819,y+.7035,y+.8005);
    const shell='#16171b',gold='#c89d6c';
    box(x,y+.752,z,2.115,.097,.819,'instrument',shell,0,true);
    for(const sign of [-1,1]){
      box(x+sign*1.061,y+.841,z,.039,.167,.861,'lectSmooth','#e3995c');
      box(x+sign*.971,y+.378,z+.033,.109,.754,.56,'instrument',blackout,0,true);
      box(x+sign*.961,y+.087,z,.149,.098,.71,'metal','#33363a');
      for(const d of [-1,1])cylinder(x+sign*.971,y+.037,z+.239*d,.04,.065,'instrument',blackout);
    }
    box(x,y+.934,z+.227,2.062,.063,.335,'instrument','#1e2025');
    box(x,y+.849,z+.123,2.042,.058,.216,'instrument',shell,0,false,.29);
    box(x,y+.636,z+.26,1.891,.128,.22,'instrument','#1d1e22');
    for(const [k,v]of [[0,.526],[1,.209],[2,-.12]]){
      box(x+.651,y+.588+k*.103,z+v*.02,.528,.091,.527,'instrument',pot);
      box(x+.651,y+.587+k*.103,z-.266,.496,.068,.011,'metal','#4b4e53');
      for(let j=0;j<9;j++){
        const xx=x+.436+j*.051;
        stamp('cyl8','metal','#161a20',xx,y+.589+k*.103,z-.279,.015,.021,.015,0,PI*.5);
        box(xx,y+.611+k*.103,z-.278,.009,.006,.009,'screen',
          (j+k)%3===2?'#e7ae60':'#72bca8');
      }
    }
    for(let side of [-1,1]){
      monitorSpeaker(x+side*.901,y+.965,z+.231);
      const px=x+.313*side;
      box(px,y+.99,z+.237,.241,.044,.166,'instrument','#26282c');
      box(px,y+1.139,z+.238,.065,.241,.042,'metal','#322f2e');
      box(px,y+1.238,z+.138,.627,.369,.036,'instrument',pot);
    }
    const displays=[1,-1].map((sign,i)=>mediaDisplay('录音棚 · 工作站 '+(i+1),
      [x+.313*sign,y+1.238,z+.117],PI,.603,.339,653,365));
    function meters(t=-1){
      for(let k=0;k<2;k++){
        const {ctx:c,texture}=displays[k];if(!c)continue;
        paintRect(c,'#17232e',0,0,653,365);
        paintRect(c,'#a3bbcc',0,0,653,19);
        c.textAlign='left';c.textBaseline='middle';c.font='600 12px sans-serif';c.fillStyle='#112733';
        c.fillText(k?'LYNN    204       LEVEL CHECK       48 kHz':'LYNN    204      OUTPUTS       48 kHz',7,10);
        for(let i=0;i<12;i++)paintRect(c,i%4?'#435d74':'#5e7e96',313+26*i,4,21,11);
        for(let j=0;j<5;j++){
          let py=42+j*27;
          paintRect(c,'#0f1820',0,py-5,653,28);
          const offset=k?0:76;
          if(!k){
            paintRect(c,'#23374a',2,py-2,71,21);
            c.fillStyle='#cdd9d9';c.font='500 11px sans-serif';c.fillText((j<2?'MIC':'LINE')+'   0'+(j+1),6,py+8);
          }
          const ink=['#54c2a9','#49b99c','#a6c681','#ce6679','#2c4e70'][j];
          paintRect(c,ink,offset,py,649-offset,18);
          for(let i=offset;i<653;i+=2){
            const u=(i+k*653)/41;
            const H=1+Math.abs(Math.sin(u+j)*Math.cos(u*.657*j+1)*Math.sin(u*17.27))*7;
            paintRect(c,'#182c3a6b',i,py+9-H,1,H*2);
          }
        }
        for(let j=0;j<22;j++)paintRect(c,'#9dbdd64c',j*31,21,1,324);
        const scrolling=Math.max(0,t)*1306-k*653;
        if(scrolling>=0&&scrolling<653)paintRect(c,'#fff6c1',scrolling,21,2,322);
        const tracks=k?5:14;
        for(let j=0;j<tracks;j++){
          const x0=10+33*j;
          paintRect(c,'#1c3546',x0,186,27,153);
          paintRect(c,'#546780',x0+2,190,23,11);
          const meter= t<0?.027: .138+.71*Math.abs(Math.cos(j+21*t)*Math.sin(j*5.56+4.3*t));
          paintRect(c,meter>.76?'#db9a49':'#5bb381',x0+5,318-95*meter,5,95*meter);
          paintRect(c,'#405466',x0+16,214,2,103);
          paintRect(c,'#d0d5dc',x0+10,261+24*Math.sin(.32*j),13,6);
          paintRect(c,'#c26976',x0+3,329,8,5);
        }
        if(k){
          c.fillStyle='#c2e1e9';c.font='500 15px '+cjk;c.fillText('输出电平测试',467,218);
          c.font='600 27px monospace';c.fillStyle=t<0?'#7a969e':'#77cbbd';
          c.fillText('00:0'+(t<0?'0.00':(t*9).toFixed(2)),468,257);
        }
        texture.needsUpdate=true;
      }
    }
    meters();
    // Three control surfaces below the monitor bridge. Knobs and faders are
    // geometry, with a second set of indicator strips driven by the test bus.
    box(x+.687,y+.921,z+.009,.536,.093,.216,'instrument','#b68a59',0,false,-.375);
    for(let i=0;i<10;i++){
      const px=x+.448+.052*i;
      stamp('cyl8','instrument',i%3?pot:'#ddd8cb',px,y+.982,z-.014,.017,.038,.017,0,-.375);
      box(px,y+.948,z-.066,.024,.011,.019,'screen',i%2?'#d3bc7a':'#e6eadf',0,false,-.375);
      box(px+.002,y+1.002,z-.021,.003,.002,.019,'instrument',i%3?'#e5e8e3':'#6e706e',0,false,-.375);
      box(px,y+.986,z+.044,.029,.007,.019,'instrument','#9a6c46',0,false,-.375);
    }
    consoleKeyboard(x+.446,y+.802,z-.242,PI);
    const bars=[];
    const meterMaterial=new T.MeshBasicMaterial({color:'#8ce7ac'});materials.add(meterMaterial);
    const meterMesh=new T.InstancedMesh(protoGeo('box'),meterMaterial,12);
    meterMesh.name='录音棚 · 电平条';
    meterMesh.frustumCulled=false;
    getZone(zone).add(meterMesh);
    for(let i=0;i<3;i++){
      const px=x+[-.681,-.214,.177][i],w=[.516,.343,.27][i],d=[.341,.297,.179][i];
      const zi=z+[-.205,-.123,-.029][i];
      box(px,y+.825,zi,w,.059,d,'instrument','#23252b');
      const channels=[12,8,5][i];
      for(let j=0;j<channels;j++){
        const fx=px+w*((j+.5)/channels-.5)*.937;
        box(fx,y+.859,zi-d*.193,.015,.011,d*.497,'instrument','#111318');
        box(fx,y+.867,zi-d*(.165+.128*Math.sin(1.855*j+i)),.021,.019,.043,'instrument',i===2?'#7a7e81':'#dbdada');
        cylinder(fx,y+.869,zi+d*.158,.011,.03,'metal',j%5>2?'#6f8da1':'#515963',false,7);
        cylinder(fx,y+.864,zi+d*.282,.009,.021,'instrument',j%3?'#b7bbbc':'#554a50',false,7);
        box(fx,y+.863,zi+d*.389,.017,.017,.019,'screen',j%3?'#65a4c2':'#dca344');
        if(i===0)bars.push([fx,y+.871,zi-d*.449]);
      }
    }
    let cursor=-1,last=-1;
    function levels(){
      for(let i=0;i<bars.length;i++){
        const [xx,yy,zz]=bars[i],g=cursor<0?.08:.22+.696*Math.abs(Math.sin(cursor*18+i)*Math.cos(3.832*i-cursor*12));
        matrix.makeScale(.006,.004,g*.071);matrix.setPosition(xx+.011,yy,zz+g*.035);
        meterMesh.setMatrixAt(i,matrix);
      }
      meterMesh.instanceMatrix.needsUpdate=true;
    }
    levels();
    const play=()=>{
      if(cursor<0){cursor=0;last=-1;return '电平测试开始，调音台和两块屏幕会同步显示。';}
      cursor=-1;levels();meters();return '已停止测试。';
    };
    const label=()=>cursor<0?'启动电平测试':'停止电平测试';
    for(const p of [[x-.423,y+.881,z-.262],[40.522,y+1.512,22.727]]){
      interact.push({pos:world(p),label,action:play,reach:1.971});
    }
    mediaTicks.push(dt=>{
      if(cursor<0)return;
      cursor+=dt/9;
      if(cursor>1){cursor=-1;meters();levels();return;}
      levels();
      if(cursor-last>1/106){meters(cursor);last=cursor;}
    });
  }
  function microphone(x,y,z){
    const matte='#222426',brass='#c4baa0';
    cylinder(x,y+.723,z,.016,1.391,'metal',matte);
    cylinder(x,y+.983,z,.023,.116,'instrument',blackout);
    cylinder(x,y+.181,z,.049,.15,'instrument','#333132');
    for(let j=0;j<3;j++){
      const a=TAU*j/3,u=x+.346*Math.sin(a),v=z+.346*Math.cos(a);
      bar([x,y+.188,z],[u,y+.03,v],.012,'metal',blackout,8);
      cylinder(u,y+.021,v,.026,.042,'instrument',matte);
    }
    collider(x,y+.627,z,.193,1.254,.152);
    const e=[x,y+1.406,z],f=[x+.157,y+1.474,z+.128];
    bar(e,f,.016,'metal',blackout,8);
    const [a,b,c]=f;
    for(const [rise,r,h,col]of [[.022,.031,.043,'#19181b'],[.095,.039,.127,brass],[.166,.041,.012,'#817560'],[.221,.041,.104,'#202023'],[.277,.039,.009,brass]])
      cylinder(a,b+rise,c,r,h,'instrument',col,false,28);
    // Backlit gold capsule under a finely woven black basket.
    const meshMap=canvas(720,288);
    if(meshMap){
      paintRect(meshMap,'#14161a',0,0,720,288);
      for(let j=1;j<36;j++)for(let i=0;i<90;i++){
        const u=i*8+j%2*4,v=j*8;
        const dist=Math.hypot(Math.abs(u-180)%360-180,(v-144)*.86);
        dot(meshMap,'#898a83',u,v-1,3.13);dot(meshMap,dist<75?'#8d743e':'#08090a',u,v+.3,2.73);
      }
    }
    const cloth=map(meshMap);
    const basket=new T.MeshStandardMaterial({map:cloth,bumpMap:cloth,bumpScale:.0018,metalness:.44,roughness:.48});
    materials.add(basket);lightMaterial(basket,'instrument',.31,.28);
    mediaMesh(new T.CylinderGeometry(.0416,.0416,.104,34,1,true),basket,[a,b+.221,c],'录音棚 · 编织网篮');
    for(let j=0;j<4;j++)cylinder(a,b+.275+j*.001,c,.0418-j*.00064,.0016,'metal','#38342e',false,24);
    for(let j=0;j<7;j++){
      const v=(j-3)*.31;
      box(a+Math.sin(v)*.039,b+.144,c-.039*Math.cos(v),.008,.004,.002,'instrument','#252828',-v);
    }
    bar([a-.043,b+.048,c-.092],[a+.031,b+.048,c-.092],.012,'instrument',blackout,9);
    bar([a+.03,b+.048,c-.092],[a+.062,b+.048,c-.092],.006,'metal',brass,9);
    bar([a+.061,b+.048,c-.092],[a+.068,b+.048,c-.092],.018,'instrument',blackout,9);
    cylinder(a,b-.024,c,.017,.056,'metal','#292a29');
    cylinder(a,b-.046,c,.018,.009,'metal','#aaa495');
    cylinder(a,b-.061,c,.011,.023,'instrument',blackout);
    const node=(i,h,k=1)=>[a+.091*k*Math.cos(TAU*i/8),b+h,c+.091*k*Math.sin(TAU*i/8)];
    for(let i=0;i<8;i++){
      bar(node(i,.064),node(i+1,.064),.004,'metal',brass);
      bar(node(i,.019,1.105),node(i,.064),.0031,'metal','#baa381');
      bar(node(i,.064),node(i,.114,1.121),.0031,'metal','#bfa98b');
      bar(node(i,.021),node(i+1,.123,.754),.00169,'metal',blackout,5);
      bar(node(i,.116),node(i+1,.023,.664),.00169,'metal',blackout,5);
    }
    // Pop shield with a circular mesh, offset from the diaphragm.
    const tx=a-.019,ty=b+.161,tz=c+.144;
    mediaMesh(new T.TorusGeometry(.096,.005,7,36),equipmentFinish('#25272b',.17),[tx,ty,tz],'录音棚 · 防喷罩');
    const silk=new T.MeshStandardMaterial({name:'Lynn · pop screen',transparent:true,opacity:.676,color:'#262628',roughness:.827,side:T.DoubleSide,depthWrite:false});
    materials.add(silk);lightMaterial(silk,'glass',.12,.22);
    mediaMesh(new T.CircleGeometry(.095,36),silk,[tx,ty,tz],'录音棚 · 前网');
    bar([x,y+1.169,z],[tx,ty-.092,tz],.0045,'metal',matte);
    const line=[[a,b-.064,c],[a+.086,b-.126,c-.069],[a+.092,b-.179,c-.11],
      [a+.042,b-.216,c-.149],[x+.034,b-.207,z],[x+.018,y+.38,z],
      [x-.109,y+.02,z+.122],[x-.381,y+.017,z+.179],[x-1.493,y+.016,z+.157]];
    const cord=new T.CatmullRomCurve3(line.map(a=>V(...a))).getPoints(56);
    for(let j=1;j<cord.length;j++)bar(cord[j-1].toArray(),cord[j].toArray(),.004,'instrument',blackout,6);
    const standX=x+.921,standZ=z-.264;
    cylinder(standX,y+.611,standZ,.017,1.181,'instrument',blackout);
    cylinder(standX,y+.026,standZ,.184,.049,'instrument',plastic);
    box(standX,y+1.344,standZ,.518,.361,.022,'instrument',blackout,0,false,-.513);
    box(standX,y+1.187,standZ+.112,.534,.029,.089,'instrument',pot);
    for(let i=0;i<8;i++)for(let j=0;j<4;j++)
      box(standX+(i-3.5)*.059,y+1.322+j*.056,standZ-.004-j*.031,.025,.028,.036,'metal','#55585a',0,false,-.513);
    collider(standX,y+.677,standZ,.312,1.349,.303);
  }
  function recordingStudio(){
    const west=38.612,east=42.093,front=17.341,back=24.789,middle=20.724;
    const base=F2,top=7.424,grey='#92969c',frame='#272725';
    mediaDoor(front,39.315,.939,'204 录音棚',{hinge:-1,a:west,b:east,ceiling:top,wallColor:grey});
    wall([35.444,front],[west,front],base,MID,.121,'inside','#dee3e2');
    textAt('录音棚',39.315,7.047,front-.082,1.224,.303,PI,'#f5f2eb',{bg:'#354f59',px:42,sub:'RECORDING STUDIO'});
    for(const x of [west,east])wall([x,front],[x,back],base,top,.133,'studioFelt',grey);
    wall([west,back],[east,back],base,top,.135,'studioFelt',grey);
    wall([west,middle],[38.817,middle],base,top,.121,'studioFelt',grey);
    wall([39.786,middle],[39.972,middle],base,top,.121,'studioFelt',grey);
    wall([38.817,middle],[39.786,middle],base+2.281,top,.121,'studioFelt',grey);
    wall([39.972,middle],[41.971,middle],base,base+.867,.121,'studioFelt',grey);
    wall([39.972,middle],[41.971,middle],base+2.281,top,.121,'studioFelt',grey);
    wall([41.971,middle],[east,middle],base,top,.121,'studioFelt',grey);
    hingePair([38.817,middle],[39.786,middle],base,2.281,'204 录音间',{single:true,timber:true,side:1,angle:-1.511,lever:true});
    for(const x of [38.815,39.794,39.964,41.975]){
      box(x,base+1.148,middle,.049,2.316,.147,'instrument',frame);
    }
    for(const [x,w,h]of [[39.311,1.012,2.287],[40.965,2.043,2.286],[40.965,2.043,.872]]){
      box(x,base+h,middle,w,.047,.176,'instrument',frame);
    }
    glassPartition([39.982,middle],[41.961,middle],base+.881,base+2.278,
      {rows:1,spacing:2.269,col:'#839398',steelCol:frame,thick:.023,kick:0});
    const w=east-west,deep=back-front,x0=(west+east)*.5;
    box(x0,top+.081,front+deep*.5,w,.162,deep,'studioFelt','#a5a4a1');
    box(x0,base+.014,front+deep*.5,w-.141,.024,deep-.149,'studioFelt','#777976');
    for(const z of [18.476,20.117,22.344,23.956]){
      const x=z<middle?40.462:40.131;
      box(x,top-.046,z,.868,.072,.185,'instrument',blackout);
      box(x,top-.088,z,.749,.017,.123,'cove','#fff5df');
    }
    for(const s of [-1,1]){
      const edge=s<0?west:east;
      box(edge-.072*s,base+.077,(front+back)*.5,.024,.121,deep-.116,'instrument',plastic);
      box(edge-.103*s,top-.048,(front+back)*.5,.118,.09,deep-.117,'studioFelt',grey);
    }
    box(41.925,6.638,23.781,.23,.265,.386,'studioFelt','#909599');
    for(const z of [19.224,21.472,23.579]){
      const px=40.956;
      box(px,top-.095,z,1.127,.049,.232,'instrument','#c2c3c9');
      box(px,top-.117,z,1.086,.016,.209,'light','#e8f1ff');
    }
    const tableX=40.987;
    mixConsole(tableX,base+.025,20.164);
    chair(tableX+.087,base,19.311,PI,{type:'pc',cushion:'#383d45',frame:'#53575e',label:'坐在录音棚调音台前'});
    microphone(40.359,base+.031,22.592);
    // Storage cabinet against the back of the control room.
    for(let i=0;i<5;i++){
      const z=18.244+i*1.271;
      box(38.209,F2+1.124,z,.557,2.184,1.191,'inside','#e6e3da',0,true);
      box(37.911,F2+1.153,z,.043,2.013,1.183,'lectSmooth','#e0c8aa');
      box(37.869,F2+1.174,z+.341,.033,.138,.013,'metal','#858683');
    }
  }

  // G309. Two banks of five mobile desks can open a continuous centre aisle.
  // Wheels, seat markers, contact shadows and Rapier shapes move together.
  const kinematics=[];
  function rollingFurniture() {
    const controls=[-31.639,F3+1.087,-20.257],banks=[],cx=-31.351;
    const state={value:0,target:0,player:null};
    const rolling=()=>state.value!==state.target;
    const feetInPath=()=>{
      const p=state.player?.feet;
      return p&&p.y-ground>8.62&&p.y-ground<10.44&&
        p.x-baseX>cx-2.537&&p.x-baseX<cx+2.537&&p.z-baseZ< -22.021&&p.z-baseZ> -28.434;
    };
    function wheel(x,z) {
      const y=F3+.029;
      stamp('cyl8','instrument','#313840',x,y,z,.029,.029,.029,0,0,PI*.5);
      stamp('cyl8','metal','#b6b9b7',x,y,z,.013,.032,.013,0,0,PI*.5);
      box(x,F3+.066,z-.009,.022,.046,.021,'metal','#94989a');
    }
    for(const side of [-1,1])inZone(side===-1?'trainingWest':'trainingEast',()=>{
      const pivot=getZone(zone),rows=[],spots=[];
      banks.push({pivot,rows,spots,side});
      function movingBlock(x,y,z,w,h,d){
        const o={pivot,size:[w,h,d],offset:[x,y,z],parkWhenClosed:true,active:false};
        kinematics.push(o);rows.push(o);
      }
      const x=cx+.941*side,w=1.85;
      for(let r=0;r<5;r++) {
        const z=-23.117-r*1.188,y=F3;
        box(x,y+.729,z,w,.036,.526,'inside','#d8c6a6');
        box(x,y+.749,z,w-.005,.012,.52,'inside','#f3f0e7');
        box(x,y+.557,z-.194,w-.113,.23,.028,'metal','#d3d3d0');
        box(x,y+.678,z,w-.116,.057,.063,'metal','#bbbfc2');
        box(x,y+.441,z-.209,w-.113,.024,.025,'metal','#abaeae');
        for(const dir of [-1,1]){
          const u=x+dir*(w*.5-.083);
          box(u,y+.104,z,.038,.04,.44,'metal','#8c9296');
          box(u,y+.408,z,.05,.6,.058,'metal','#b6bcc0',0,false,-.08);
          box(u,y+.689,z,.113,.057,.371,'metal','#8d9398');
          for(const d of [-1,1])wheel(u,z+d*.199);
        }
        movingBlock(x,y+.378,z,w,.756,.526);
        shadow(x,y,z,w*1.18,.994,0,.882);
        for(const i of [-1,0,1]){
          const x0=x+i*.616,z0=z+.514;
          const color=['#6b94a6','#7b8e9a','#658394','#508797'][(r*3+i+4+(side===1?1:0))%4];
          stamp('seat','inside',color,x0,y+.416,z0,.435,.081,.417);
          stamp('back','inside',color,x0,y+.663,z0+.201,.439,.042,.386,0,-1.437);
          box(x0,y+.388,z0,.363,.052,.371,'instrument','#4b545b');
          for(const dx of [-.175,.175]){
            bar([x0+dx,y+.376,z0+.168],[x0+dx,y+.76,z0+.211],.012,'metal','#83898e');
            for(const dz of [-.147,.147]){
              bar([x0+dx,y+.069,z0+dz],[x0+dx*.83,y+.39,z0+dz*.78],.011,'metal','#b2b4b9');
              wheel(x0+dx,z0+dz);
            }
          }
          shadow(x0,y+.001,z0,.694,.706,0,.742);
          seatMarker(x0,y+.457,z0,0,'坐在 G309 培训教室',y,{kneeY:y+.6495,deskY:y+.755,deskEdge:.251});
          const place=seating.at(-1);place.when=()=>!rolling();
          spots.push({place,x:place.x});
          movingBlock(x0,y+.316,z0,.431,.632,.433);
        }
      }
    });
    const [x,y,z]=controls;
    box(x,y,z+.029,.362,.24,.049,'metal','#4d5357');
    box(x,y,z-.001,.335,.207,.021,'instrument','#eceae5');
    textAt('桌椅布局',x,y+.062,z-.013,.244,.063,PI,'#293b47',{px:30});
    for(const i of [-1,1])box(x+i*.073,y-.032,z-.017,.102,.078,.019,'instrument',i>0?'#537a8f':'#9b8d71');
    interact.push({pos:world(controls),reach:2.13,
      when:p=>p.feet.z-baseZ< -20.26&&!rolling(),
      label:()=>state.target?'把桌椅合并成排':'移开桌椅，留出中间走道',
      action:p=>{
        state.player=p;
        if(feetInPath())return '到教室后面再调整桌椅';
        state.target=1-state.target;
        return state.target?'桌椅移向两边':'桌椅合回原位';
      }});
    mediaTicks.push(dt=>{
      if(!rolling()||feetInPath())return;
      const u=state.value=clamp(state.value+Math.sign(state.target-state.value)*Math.min(.12,dt||0)*.714);
      for(const {pivot,rows,spots,side} of banks) {
        const dx=side*.439*(u*u*(3-2*u));
        pivot.position.x=dx;
        pivot.updateMatrixWorld(true);
        for(const row of rows)row.active=true;
        for(const {place,x} of spots)place.x=x+dx;
      }
    });
  }
  function trainingClass() {
    const x=-31.508,z=-30.13;
    mediaDoor(-20.145,-34.377,1.227,'G309 培训教室',{base:F3,a:west(-20.145)+.548,b:-28.78,ceiling:CANOPY,timber:true});
    wall([-28.78,north(-28.78)+.05],[-28.78,-20.146],F3,CANOPY,.129,'inside','#ecebe5',true,{trim:true});
    wall([west(z)+.533,z],[-28.79,z],F3,CANOPY,.14,'inside','#dbdfdc',true,{trim:true});
    textAt('G309   培训教室',-33.101,F3+1.608,-20.071,.961,.228,0,'#fff',{bg:'#246157',px:43});
    // Ceiling projection and retractable wall screen, with rear audio cabinets.
    box(x,10.995,z+.106,3.52,2.064,.041,'instrument','#2c3033');
    box(x,12.111,z+.167,3.72,.134,.171,'inside','#f6f5ef');
    box(x,9.946,z+.148,3.55,.043,.042,'metal','#636568');
    slideBoard('G309',[x,10.998,z+.13],0,3.426,1.927,[-29.614,10.003,-28.995]);
    for(const s of [-1,1]){
      const u=x+2.064*s;
      box(u,F3+2.517,z+.257,.235,.421,.224,'instrument','#393b3d');
      for(const a of [-.072,.092])stamp('cyl12','instrument','#181c20',u,F3+2.517+a,z+.375,a>0?.043:.087,.013,a>0?.043:.087,0,PI*.5);
      for(let j=0;j<21;j++)box(u,F3+2.327+j*.019,z+.388,.222,.006,.007,'instrument','#464a4e');
    }
    for(const x of [-33.208,-30.072])for(const z0 of [-28.245,-25.328,-22.421]){
      ceilingLight(x,CANOPY-.116,z0,.179,1.61);
      for(const a of [-.654,.654])cylinder(x,CANOPY-.058,z0+a,.012,.116,'metal','#a3a19f',false,6);
    }
    cylinder(x,CANOPY-.413,-25.97,.028,.826,'metal','#9fa6ac');
    box(x,CANOPY-.817,-25.97,.231,.039,.186,'metal','#848688');
    box(x,CANOPY-.91,-25.97,.439,.154,.316,'inside','#e5e5df');
    stamp('cyl12','instrument','#282827',x-.122,CANOPY-.914,-26.135,.059,.036,.059,0,PI*.5);
    stamp('cyl12','screen','#bedcff',x-.122,CANOPY-.914,-26.159,.043,.02,.043,0,PI*.5);
    for(let j=0;j<12;j++)box(x+.034+j*.014,CANOPY-.914,-26.131,.007,.093,.006,'metal','#898c8d');
    // Instructor desk faces the class, with a second clear line to the controls.
    const u=-29.59,v=-29.124;
    box(u,9.45,v,.826,.9,.542,'oak','#c5a278',0,true);
    box(u,9.911,v,.951,.058,.632,'inside','#e9e8dc');
    box(u,9.542,v+.278,.713,.482,.03,'inside','#d0b690');
    box(u,9.966,v+.136,.323,.05,.132,'instrument','#4b515a');
    for(const i of [-1,1])box(u+.073*i,9.996,v+.136,.093,.017,.075,'instrument',i>0?'#7bae9e':'#b8c2c5');
    bar([u+.297,9.933,v-.144],[u+.297,10.212,v-.127],.008,'instrument','#313538');
    bar([u+.297,10.212,v-.127],[u+.214,10.308,v+.016],.008,'instrument','#323738');
    stamp('ball','instrument','#262626',u+.209,10.316,v+.022,.022,.027,.038);
    box(-28.866,10.539,-25.48,.033,1.344,3.314,'metal','#b6b8b8');
    box(-28.888,10.539,-25.48,.026,1.265,3.252,'inside','#f2f3ed');
    box(-28.916,9.861,-25.48,.122,.036,3.334,'metal','#a7a9aa');
    writableBoard('G309',-28.907,10.539,-25.48,-PI*.5,3.232,1.234);
    rollingFurniture();
  }
  // A small reading stand carries an illustrated, original guide to the
  // collection. Each leaf has a front and back joined by a visible hinge.
  function specialFolio(x,y,z,titles) {
    const book=new T.Group();book.name='G307 · 特藏导览册';book.position.set(x,y,z);book.rotation.y=PI/2;
    getZone(zone).add(book);
    const w=.214,h=.308,front=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,0));
    const back=new T.Quaternion().setFromEuler(new T.Euler(0,0,PI)).multiply(front);
    const inks=['#8d342f','#26444e','#48584a','#5e493f'];
    const bodies=[
      ['科技史','科学观念怎样演变？','顺着时间线，追踪仪器和实验。'],
      ['签名本','扉页上的笔迹','题赠、题记和签名也是馆藏线索。'],
      ['南科大文库','从一个名字开始','按作者和主题寻找本校师生著作。'],
      ['博物馆精品大系','看器物，也看工艺','留意图版旁边的年代与尺寸。']
    ];
    function clothRelief(ctx,print){
      const canvas=ctx.canvas, W=canvas.width,H=canvas.height;
      const data=ctx.getImageData(0,0,W,H).data;
      // Book cloth has two yarn directions. Match the gilt stamp to its
      // typesetting, including the anti-aliased hairline within the frame.
      const relief=new Uint8Array(W*H*4);
      const X=new Float32Array(W),Y=new Float32Array(H);
      for(let i=0;i<W;i++)X[i]=Math.sin(i*TAU/4.846);
      for(let i=0;i<H;i++)Y[i]=Math.sin(i*TAU/4.813);
      let seed=284767337;
      for(let i=0;i<H;i++){
        const y=Y[i];
        for(let j=0;j<W;j++){
          const k=(i*W+j)*4;
          seed=Math.imul(seed^seed>>>13,1597334677)+1524349|0;
          const fibre=((seed>>>1)/2147483648-.5);
          const x=X[j];
          const gold=clamp((data[k+1]-58)/133);
          const weave=x+y*.794+(x*y*.664)+fibre*.837;
          const hinge=Math.exp(-Math.pow((j-W*.039)/(.006*W),2));
          relief[k]=clamp(173+weave*(18-15*gold)-108*gold-42*hinge,1,254);
          relief[k+1]=clamp(191+weave*8-115*gold+11*fibre,1,254);
          relief[k+2]=gold*213;
          relief[k+3]=255;
        }
      }
      const tex=new T.DataTexture(relief,W,H,T.RGBAFormat,T.UnsignedByteType);
      tex.name='G307 · 烫金与经纬布纹';tex.flipY=true;tex.generateMipmaps=true;
      tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=6;tex.needsUpdate=true;
      textures.add(tex);
      const m=new T.MeshStandardMaterial({map:print,vertexColors:true,bumpMap:tex,bumpScale:.00054,
        roughness:1,metalness:.841,metalnessMap:tex,roughnessMap:tex,side:T.FrontSide});
      m.name='G307 · 烫金封帙';
      lightMaterial(m,'goldLeaf',.462,.615);
      const foilLight=m.onBeforeCompile,foilCache=m.customProgramCacheKey();
      m.onBeforeCompile=function(s,r){
        foilLight.call(this,s,r);
        s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>',
          '#include <metalnessmap_fragment>\nfloat hotPress=smoothstep(.04,.67,metalnessFactor);\n'+
          'diffuseColor.rgb*=mix(vec3(.458,.344,.337),vec3(.912,.918,.926),hotPress);')
          .replace('indoor*(.065+.264*fresnel)','indoor*(.065+.264*fresnel)*mix(.079,1.96,hotPress)');
      };
      m.customProgramCacheKey=()=>foilCache+'-stitched';


      return m;
    }
    // Join the upper and lower deformed sheets at the three exposed cuts.
    // No card behind the page, so the path remains clear at mid-turn.
    function signatures(hinge,n){
      const p=[],c=[],ix=[],refs=[];
      const nx=44,ny=16,stride=nx+1,rows=8;
      const cols=n?[0xf3e4c7,0xe0d4bb,0xf1e3c6,0xe1cfa8,0xeadcbb,0xd5c6aa,0xf1dcb2,0xdacaaf]:
        [0x8d342f,0x701c19,0x7e3127,0x912e22,0x80312c,0x71261f,0x8d352f,0x5a211a];
      function add(u,v,link){
        const a=v*stride+u,b=v*stride+nx-u;
        const base=refs.length*rows;refs.push([a,b]);
        for(let i=0;i<rows;i++){
          const col=color(cols[i]),k=base+i;
          p.push(0,0,0);c.push(col.r,col.g,col.b);
          if(i&&link)ix.push(k-rows-1,k-rows,k,k-rows-1,k,k-1);
        }
      }
      for(let u=0;u<=nx;u++)add(u,0,u>0);
      for(let v=0;v<=ny;v++)add(nx,v,v>0);
      for(let u=nx;u>=0;u--)add(u,ny,u<nx);
      const geo=new T.BufferGeometry();
      geo.setIndex(ix);geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
      const face=new T.Mesh(geo,mat.paper);
      const [top,base]=hinge.children;
      face.name='G307 · 书口';face.userData.bend=()=>{
        const u=top.geometry.attributes.position,v=base.geometry.attributes.position,s=geo.attributes.position;
        let count=0;
        for(const [a,b]of refs){
          const x=u.getX(a)+w*.5,z=-u.getY(a);
          const ya=u.getZ(a)+top.position.y,yb=-v.getZ(b)+base.position.y;
          for(let i=0;i<rows;i++)s.setXYZ(count++,x,lerp(ya,yb,i/(rows-1)),z);
        }
        s.needsUpdate=true;geo.computeVertexNormals();
      };
      face.userData.bend();hinge.add(face);
    }

    function leaf(parent,side,n,kind) {
      const dpi=kind==='cover'?3:1;
      const ctx=canvas(336*dpi,484*dpi),ink=inks[n],bg=kind==='cover'?ink:'#faf3da',fg=kind==='cover'?'#e4c594':ink;
      if(ctx){
        const c=ctx;c.scale(dpi,dpi);
        paintRect(c,bg,0,0,336,484);c.lineWidth=1.6;c.strokeStyle=fg;
        c.strokeRect(13,15,310,453);c.strokeRect(18,20,300,443);
        c.textAlign='center'; c.fillStyle=fg;c.font='500 13px '+cjk;
        c.fillText('琳 恩 图 书 馆    ·    G 3 0 7',168,53);
        const t=bodies[n];
        if(kind==='notes'||kind==='cover'){
          c.font='600 32px '+cjk;c.fillText(kind==='cover'?'特 藏 导 览':t[0],168,133,271);
          c.font='600 20px '+cjk;
          c.fillText(kind==='cover'?'南方科技大学':t[1],168,282,278);
          c.font='400 16px '+cjk;c.fillText(kind==='cover'?'LYNN   ·   SPECIAL COLLECTIONS':t[2],168,327,255);
          c.fillText(kind==='cover'?'图书馆':'◆   0'+(n+1)+'   ◆',168,432);
          line(c,fg,92,185,244,185,1);
          for(let i=0;i<8;i++)line(c,fg,135+i*9,211,135+i*9,218+(i%3)*3);
        } else {
          c.save();c.translate(168,241);
          for(let i=0;i<28;i++){
            c.rotate(.076+.036*n);c.beginPath();
            c.ellipse(0,0,117-i*.73,57-1.4*i,.028*n,0,TAU);
            c.stroke();
          }
          c.restore();c.font='500 14px '+cjk;c.fillText('0'+(n+1)+'   /   '+t[0],168,432);
        }
        const g=c.createLinearGradient(0,0,336,0);
        g.addColorStop(0,'#34180524');g.addColorStop(.04,'#e1d3b305');g.addColorStop(.86,'#fbf3e105');g.addColorStop(1,'#371d0c2e');
        paintRect(c,g,0,0,336,484);
      }
      const print=map(ctx);
      const mat=ctx&&kind==='cover'?clothRelief(ctx,print):new T.MeshStandardMaterial({
        map:print,color:0xfdf8eb,vertexColors:true,roughness:.791,side:T.FrontSide});
      if(!ctx||kind!=='cover')lightMaterial(mat,'folioPages',.462,.582);
      materials.add(mat);
      const geo=new T.PlaneGeometry(w,h,44,16);
      const {position,uv}=geo.attributes;
      const tint=new T.BufferAttribute(new Float32Array(position.count*3),3);geo.setAttribute('color',tint);
      const mesh=new T.Mesh(geo,mat);
      mesh.userData.bend=amount=>{
        const amp=kind==='cover'?.0082:.024;
        // Page length is preserved by shortening its projected span as
        // the paper bows. The leading lower corner turns first.
        const radius=amp*amount,shrink=1-2.47*(radius/w)**2;
        for(let i=0;i<position.count;i++){
          const s=side===1?uv.getX(i):1-uv.getX(i),v=uv.getY(i);
          const groove=kind==='cover'?-.000741*Math.exp(-Math.pow((s-.046)/.018,2))+.00031*Math.sin(s*PI):.0;
          const camber=4*s*(1-s)*radius+groove;
          position.setX(i,side*(s*shrink-.5)*w);
          position.setZ(i,side*(camber*(1.12-v*.24)+radius*.56*(.51-v)*s*s));
          const edge=.754+.246*clamp(s*12);
          const k=edge*(.992-(.157+.181*(1-s))*amount-.026*Math.sin(PI*s));
          tint.setXYZ(i,k,k*.997,k*.991);
        }
        tint.needsUpdate=true;position.needsUpdate=true;geo.computeVertexNormals();
      };
      mesh.userData.bend(0);
      mesh.quaternion.copy(side===1?front:back);mesh.position.set(w*.5,.001445*side,0);parent.add(mesh);
    }
    const sheets=[];
    for(let n=0;n<4;n++){
      const hinge=new T.Group();hinge.name='书页 '+titles[n];book.add(hinge);sheets.push(hinge);
      leaf(hinge,1,n===0?0:n-1,n===0?'cover':'notes');leaf(hinge,-1,n,'graphic');
      signatures(hinge,n);
      hinge.position.y=.018-.003*n;
    }
    const end=new T.Group();book.add(end);end.position.y=.005995;
    leaf(end,1,3,'notes');
    const p=local(x,z,PI/2,w*.5,0);
    box(p[0],y-.003,p[1],w+.011,.011,h+.008,'inside','#793831',PI/2);
    box(p[0],y+.0031,p[1],w,.00825,h,'inside','#dfcfb0',PI/2);
    bar([x-.158,y+.008,z],[x+.158,y+.008,z],.009,'inside','#805245');
    let progress=0,target=0;
    interact.push({pos:world([p[0],y+.046,p[1]]),reach:1.66,
      label:()=>target===4?'合上特藏导览册':'翻阅特藏导览册 · '+titles[target],
      resetTake:()=>{progress=target=0;turning();},
      action:()=>{target=(target+1)%5;return target?bodies[target-1][2]:'特藏导览册已合上';}});
    mediaTicks.push(dt=>{
      if(progress===target)return;
      const step=(target===0?3.7:1.616)*Math.min(.091,dt||0);
      progress+=clamp(target-progress,-step,step);turning();
    });
    function turning(){
      for(const [n,obj] of sheets.entries()){
        const f=clamp(progress-n),v=f*f*(3-2*f);
        if(Math.abs(obj.rotation.z-v*PI)<1e-8)continue;
        obj.rotation.z=v*PI;
        obj.position.y=lerp(.018-.003*n,.009+.003*n,v);
        for(const face of obj.children)face.userData.bend(Math.sin(v*PI));
      }
    }
  }
  function specialCollections(){
    const titles=['科技史','签名本','南科大文库','博物馆精品大系'];
    mediaDoor(-20.145,-21.357,1.449,'G307 特藏室',{base:F3,a:-28.78,b:-20.34,ceiling:CANOPY,timber:false});
    wall([-20.34,-26.719],[-20.34,-20.145],F3,CANOPY,.137,'inside','#f0eee7',true,{trim:true});
    wall([-28.78,-26.719],[-20.34,-26.719],F3,CANOPY,.126,'inside','#efe9db',true,{trim:true});
    specialOffice();
    textAt('G307   特藏室',-22.71,10.618,-20.064,.961,.228,0,'#fff',{bg:'#296457',px:43});
    textAt('特 藏 室',-20.241,11.019,-24.12,2.6,.541,PI/2,'#736250',{depth:.025,px:55});
    for(const [n,title] of titles.entries()){
      const x=-24.515,z=-21.442-n*1.438,w=4.77,h=2.124;
      stack(x,F3,z,0,w,h,{sign:'',skin:'#b58b62',top:'#ad946d',back:'#695f54',depth:.602,tiers:6});
      for(const s of [-1,1]){
        const u=x+s*(w/2+.037);
        box(u,10.077,z,.067,2.145,.644,'oak','#b48d5f');
        box(u+.043*s,10.575,z,.035,.299,.508,'metal','#927548');
        textAt(title,u+.065*s,10.59,z,.453,.101,s*PI*.5,'#fff9eb',{px:34});
        for(let i=0;i<4;i++)box(u+.041*s,9.35+i*.104,z,.021,.014,.411,'oak','#d4ba8c');
        box(x,F3+h/2,z+s*.317,w,h-.041,.009,'glass','#eae4d9');
        for(let j=0;j<5;j++){
          const r=x+(j-2)*w/5;
          box(r,F3+h/2,z+s*.329,.012,h-.032,.017,'metal','#938265');
          for(const t of [-1,1])box(r+t*.036,9.999,z+s*.341,.009,.152,.027,'metal','#b9a585');
        }
      }
      box(x,F3+h+.023,z,w+.112,.058,.679,'oak','#a97f58');
      box(x,F3+.053,z,w+.112,.095,.665,'oak','#997450');
      ceilingLight(x,12.751,z-.641,2.483,.11,true);
    }
    const x=-28.245,z=-23.741;
    box(x,9.506,z,.546,1.012,2.417,'oak','#a37e56',0,true);
    box(x,10.045,z,.649,.069,2.486,'inside','#e0d4bb',0,true);
    box(x,10.085,z,.467,.014,.927,'inside','#6f5d48');
    specialFolio(x,10.094,z,titles);
    textAt('G307',-28.683,10.895,z,.68,.232,PI/2,'#736047',{px:42,depth:.023});
    textAt('特 藏 室',-28.683,10.583,z,.923,.223,PI/2,'#736047',{px:42,depth:.023});
    for(const u of [-27.637,-21.35])for(const v of [-25.712,-22.902])ceilingLight(u,12.597,v,.109,1.317,true);
  }
  // Current Chinese and English floor guides list six computer terminals.
  // The other desk islands stay available to students with their own laptops.
  function catalogTerminal(x,y,z,yaw) {
    desktop(x,y,z,yaw);
    const pos=local(x,z,yaw,0,.0274),point=world([pos[0],y+.321,pos[1]]),pages=[
      ['文学','一楼     安静学习区','外文小说、英语分级读物'],
      ['视听资料','二楼     视听资料区','纪录片和影视作品'],
      ['科技史','三楼     G307 特藏室','科技史、南科大文库、签名本'],
    ];
    let view=null,state=0;const scope=getZone(zone);
    interact.push({pos:point,reach:1.584,
      label:()=>state===3?'返回馆藏检索':'查馆藏 · '+pages[state][0],
      action:()=>{
        if(!view)view=mediaDisplay('电脑区 · 馆藏检索',[pos[0],y+.322,pos[1]],yaw,.474,.281,560,332);
        const {ctx:c,plane,texture}=view;if(plane.parent!==scope)scope.add(plane);
        state=(state+1)%4;plane.visible=!!state;
        if(!state)return '回到馆藏检索首页';
        const [title,loc,info]=pages[state-1];
        if(c){
          paintRect(c,'#f8f6ed',0,0,560,332);paintRect(c,'#25514e',0,0,560,50);
          c.fillStyle='#ffffff';c.font='600 18px '+cjk;c.fillText('南方科技大学图书馆   ·   馆藏分布',19,33);
          c.fillStyle='#195953';c.font='600 33px '+cjk;c.fillText(title,32,114);
          c.font='600 26px '+cjk;c.fillText(loc,32,184);
          c.fillStyle='#363b40';c.font='400 22px '+cjk;c.fillText(info,32,235);
          line(c,'#dc945a',32,140,520,140,2);texture.needsUpdate=true;
        }
        return title+'     '+loc;
      }});
  }
  function computerCommons(){
    for(const x of [-34.067,-30.596,-26.572,-23.077]){
      const z=-12.236;
      if(x<-25)station(x,F3,z,3,PI*.5,{step:1.068,divider:x>-32,ports:true});
      else {
        table(x,F3,z,PI*.5,2.69,1.33,{ports:false});
        for(const s of [-1,1])for(const shift of [-.593,.593]){
          catalogTerminal(x+s*.204,F3+.759,z+shift,s*PI*.5);
          chair(x+s*.88,F3,z+shift,s*PI*.5,{cushion:'#65868d',type:'pc',frame:'#98a2a5',label:'坐在电脑前'});
        }
      }
    }
    for(const x of [-33.802,-25.914]){
      station(x,F3,-4.229,4,0,{step:.878,divider:false,ports:true});
    }
    const x=-23.079,z=-8.218;
    table(x,F3+.291,z,0,2.11,.777,{ports:false,solid:false,color:'#e5dfd4'});
    for(const u of [-.98,.98])for(const v of [-.323,.323])box(x+u,F3+.149,z+v,.067,.298,.067,'metal','#aeafb3');
    collider(x,F3+.522,z,2.11,1.044,.777);
    for(const dx of [-.511,.511])catalogTerminal(x+dx,F3+1.052,z-.088,0);
    for(let i=0;i<4;i++) {
      const z=-2.19-i*3.671,x=west(z)+1.191;
      stack(x,F3,z,1.36,2.55,1.779,{sign:'电子'});
    }
    for(const x of [-34.036,-30.468,-26.971]){
      const z=-7.605;
      for(const a of [0,TAU/3,TAU*2/3]) {
        const p=local(x,z,a,0,.437),q=local(x,z,a,0,.767);
        const orient=a+PI*.5;
        postures.rectangle(p[0],p[1],orient,.706,.679,F3+.702,F3+.756);
        box(p[0],F3+.729,p[1],.706,.054,.679,'inside','#dfddcf',orient,true);
        box(p[0],F3+.922,p[1],.734,.346,.032,'inside','#b9c8c5',orient);
        cylinder(p[0],F3+.35,p[1],.048,.713,'metal','#a7adae',false,8);
        cylinder(p[0],F3+.011,p[1],.233,.022,'metal','#a7adae',false,8);
        const u=local(x,z,a,.474,.534);
        chair(u[0],F3,u[1],orient,{type:'pc',cushion:'#809692',frame:'#969b9b'});
      }
    }
    textAt('电 脑 区',-23.956,11.454,-16.128,2.361,.342,0,'#367267',{px:41});
  }
  function northLearningRooms(){
    wall([west(-18.17)+.532,-18.17],[-20.32,-18.17],F3,HIGH,.144,'inside','#ebe6da');
    glassDoor([-35.64,-16.26],[-20.34,-16.26],F3,12.24,6.21,2.13,null,{spacing:1.66,rows:2});
    trainingClass();specialCollections();trainingDetails();computerCommons();
  }
  function trainingDetails(){
    // Clock hands follow the school's simulated local time.
    const x=-31.414,y=11.746,z=-20.271,r=.232;
    stamp('cyl24','instrument','#4d5453',x,y,z,r,.064,r,0,PI*.5);
    const c=canvas(320,320);
    if(c){
      c.fillStyle='#faf9ef';c.fillRect(0,0,320,320);
      c.textAlign='center';c.textBaseline='middle';c.font='500 23px sans-serif';
      for(let i=0;i<60;i++){
        const t=TAU*i/60,s=Math.sin(t),co=-Math.cos(t),u=i%5?141:126;
        line(c,'#252528',160+s*u,160+co*u,160+s*148,160+co*148,i%5?1.8:4.5);
        if(i%5===0){c.fillStyle='#2a2c30';c.fillText(String(i/5||12),160+111*s,160+111*co);}
      }
    }
    const m=new T.MeshStandardMaterial({map:map(c),roughness:.632});
    materials.add(m);lightMaterial(m,'inside',.41,.37);
    const face=mediaMesh(new T.CircleGeometry(.213,36),m,[x,y,z-.034],'G309 · 挂钟');
    face.rotation.y=PI;
    const hands=[0,1,2].map(i=>{
      const length=[.116,.165,.188][i];
      const material=new T.MeshBasicMaterial({color:i===2?'#953530':'#373434'});
      materials.add(material);
      const needle=new T.Mesh(new T.BoxGeometry([.013,.007,.003][i],length+.03,.003),material);
      needle.position.y=(length-.03)*.5;const hub=new T.Group();hub.position.set(0,0,.006+.005*i);
      hub.add(needle);face.add(hub);
      return hub;
    });
    stamp('cyl12','instrument','#8c3c25',x,y,z-.054,.011,.009,.011,0,PI*.5);
    let last=-1;
    mediaTicks.push(()=>{
      const now=Math.floor((climate?.hour??14.33)*3600);
      if(now===last)return;
      last=now;for(let j=0;j<3;j++)hands[j].rotation.z=-TAU*now/[43200,3600,60][j];
    });
    const front=-30.083;
    box(-31.603,9.061,-20.226,4.3,.121,.039,'metal','#9d9e96');
    box(-32.701,9.061,front+.043,3.196,.112,.027,'metal','#989a97');
    box(-29.192,9.058,front+.043,.731,.116,.027,'metal','#989a97');
    // Rear supplies and printed course notices. Leave the seat-control switch clear.
    const u=-29.963,v=-20.491;
    box(u,9.434,v,1.443,.861,.527,'oak','#b89775',0,true);
    box(u,9.874,v,1.468,.041,.561,'inside','#d1b493');
    for(let i=0;i<3;i++){
      const p=u+(i-1)*.48;
      box(p,9.448,v-.271,.469,.773,.025,'oak','#bb9a76');
      box(p+.164,9.574,v-.301,.025,.177,.04,'metal','#888880');
      for(let j=0;j<6;j++){
        box(p,9.91+j*.018,v,.299,.017,.208,'paper','#e8e6da',Math.sin(j*5+i)*.041);
      }
      box(p,10.011,v,.301,.003,.21,'inside',['#f5d4a9','#a0baba','#acaba9'][i],-.0315);
    }
    const panel=canvas(640,391);
    if(panel){
      const colors=['#785544','#436161','#435571'];
      paintRect(panel,'#996f4c',0,0,640,391);
      const saved=seed;seed=5270;noise(panel,31);seed=saved;
      for(const [i,title]of ['馆藏目录','检索练习','培训教室'].entries()){
        panel.save();panel.translate(29+203*i,45+i%2*13);panel.rotate(.0312*(i-1));
        paintRect(panel,'#675543',5,5,172,246);paintRect(panel,'#f4f2ec',0,0,172,246);
        panel.fillStyle=colors[i];panel.font='700 21px '+cjk;panel.fillText(title,14,42);
        panel.font='500 11px '+cjk;panel.fillText('南方科技大学图书馆',14,62);
        paintRect(panel,colors[i],14,78,142,65);
        for(let k=0;k<12;k++){
          panel.strokeStyle='#ebe4d2';panel.lineWidth=.94;panel.beginPath();
          panel.ellipse(86,109,52-k*2.64,10+k*.901,(i===1?.008:.013)*(k-5),0,TAU);panel.stroke();
        }
        for(let k=0;k<8;k++)paintRect(panel,k===0?'#45423e':'#93918c',15,162+9*k,136*(k%4===3?.66:.99),k?1.6:3);
        dot(panel,'#394448',91,7,4.2);dot(panel,'#cbad4e',91,5,3.6);panel.restore();
      }
    }
    box(u,10.667,-20.236,1.334,.832,.043,'oak','#9d816a');
    const boardMat=new T.MeshStandardMaterial({map:map(panel),roughness:.83});materials.add(boardMat);lightMaterial(boardMat,'inside',.38,.29);
    const pin=mediaMesh(new T.PlaneGeometry(1.288,.786),boardMat,[u,10.667,-20.259],'G309 · 培训通知栏');pin.rotation.y=PI;
    for(const dx of [-.193,.193])box(-31.508+dx,11.966,-25.807,.017,.094,.014,'metal','#b2b5b8');
    for(let i=0;i<18;i++)box(-31.691+i*.021,11.967,-25.811,.007,.068,.009,'metal','#575f67');
    box(-31.417,11.975,-25.795,.043,.015,.038,'instrument','#505354');
    bar([-31.417,11.975,-25.788],[-31.417,12.317,-25.812],.007,'instrument','#757b7c',6);
    bar([-31.417,12.317,-25.812],[-31.495,12.389,-25.933],.007,'instrument','#757b7c',6);
    for(const a of [-.28,0,.28]){
      const xx=-28.924,zz=-25.589+a;
      bar([xx,9.896,zz-.067],[xx,9.896,zz+.057],.011,'instrument','#ededdf',8);
      bar([xx,9.896,zz+.057],[xx,9.896,zz+.098],.012,'instrument',a<0?'#ac4534':a>0?'#364b87':'#383a3d',8);
    }
    for(const q of [-27.637,-21.35])for(const t of [-25.712,-22.902])
      for(const a of [-.517,.517])cylinder(q,12.745,t+a,.011,.304,'metal','#b3b6b4',false,6);
    for(let j=0;j<4;j++)for(const side of [-.93,.93])cylinder(-24.515+side,12.812,-22.083-j*1.438,.009,.129,'metal','#a3aaa9',false,6);
    for(const xx of [-33.38,-30.426,-27.079,-24.26,-21.738])ceilingLight(xx,12.821,-19.22,1.25,.104);
  }

  // Rooms on the booking floor plans. The ground-floor doors face one
  // another. On the third floor a reading corner separates the two groups.
  function meetingPod(x,y,z,yaw,w,d,num,options={}){
    const pt=(u,v)=>local(x,z,yaw,u,v),hw=w*.5,hd=d*.5,h=options.h||3.069;
    const a=pt(-hw,-hd),b=pt(hw,-hd),c=pt(hw,hd),e=pt(-hw,hd);
    const name='G'+num,light='#c8c7bc',edge='#737a7e';
    const palette=['#557c90','#7192a0','#4d6d81','#658895','#647787'];
    const tone=palette[num%palette.length];
    wall(a,b,y,y+h,.089,'inside',tone,true,{trim:true});
    if(!options.omitLeft)glassPartition(a,e,y,y+h,{rows:1,thick:.042,col:'#b1c7cc',steelCol:edge});
    if(!options.omitRight)glassPartition(b,c,y,y+h,{rows:1,thick:.042,col:'#b1c7cc',steelCol:edge});
    const width=1.088;
    glassDoor(e,c,y,y+h,hw,width,name+' 讨论间',{single:true,side:1,angle:1.513,spacing:1.04,height:2.294,thick:.043,steelCol:edge});
    const panel=pt(-hw*.655,hd+.052);
    box(panel[0],y+1.578,panel[1],.513,.284,.031,'metal','#555f62',yaw);
    const title=pt(-hw*.655,hd+.073);
    textAt(name,title[0],y+1.578,title[1],.479,.258,yaw,'#ffffff',{px:51,bg:'#27655c',sub:'GROUP STUDY'});
    // Frosted safety band and two slim lock strikes on fixed sidelights.
    for(const s of [-1,1]){
      const qw=hw-width*.5,q=pt(s*(hw-qw*.5),hd-.013);
      box(q[0],y+1.195,q[1],qw-.026,.042,.022,'inside','#c1d2d1',yaw);
      const qq=pt(s*(width*.5+.016),hd);
      box(qq[0],y+1.086,qq[1],.041,.249,.078,'metal','#8b9493',yaw);
      for(const side of [-1,1]){
        const p=pt(s*(hw-.112),side*(hd-.137));
        box(p[0],y+h-.104,p[1],.055,.028,.055,'metal',edge,yaw);
      }
    }
    flat([a,b,c,e],y+h,'inside','#edece8');flat([a,b,c,e],y+h-.071,'ceiling','#f0efec',[],false,true);
    flat([a,b,c,e],y+.014,'oak','#c99e76',[],false,false,.74);
    for(const u of [-.597,.597]){
      const q=pt(u,-.096);ceilingLight(q[0],y+h-.109,q[1],.39,1.215,false,yaw);
    }
    const fan=pt(0,hd-.417);
    box(fan[0],y+h-.087,fan[1],.533,.03,.36,'inside','#c9c8c2',yaw);
    for(let i=0;i<7;i++){
      const q=pt(0,hd-.535+.039*i);box(q[0],y+h-.111,q[1],.456,.017,.017,'metal','#8a8a8b',yaw);
    }
    // Rolling audiovisual console beside a low material tray.
    const back=pt(0,-hd+.181),screen=pt(0,-hd+.231);
    box(back[0],y+1.514,back[1],1.576,.962,.085,'instrument','#2f373d',yaw);
    const banner=decal('study-shell',432,222,(ctx,w,h)=>{
      const grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#163b42');grad.addColorStop(1,'#447e83');
      paintRect(ctx,grad,0,0,w,h);line(ctx,'#82a5a0',21,51,w-21,51,.7);
      ctx.fillStyle='#f4f9f6';ctx.font='500 14px '+cjk;ctx.fillText('南方科技大学图书馆      LYNN LIBRARY',23,34);
      ctx.font='500 23px '+cjk;ctx.fillText('小组讨论间',23,103);
      ctx.font='500 13px '+cjk;ctx.fillText('GROUP STUDY ROOM',23,130);
      ctx.font='500 13px '+cjk;ctx.fillStyle='#d4e6de';ctx.fillText('白板    /    选择下方画笔开始书写',23,194);
      ctx.strokeStyle='#98c1ba';ctx.lineWidth=.8;
      for(let i=0;i<14;i++){ctx.beginPath();ctx.ellipse(359,132,128-i*2,28+i*2,i*.184,0,TAU);ctx.stroke();}
    });
    atlasPlane(screen[0],y+1.555,screen[1],1.479,.773,yaw,banner);
    const numPane=pt(.163,-hd+.233);
    textAt(name,numPane[0],y+1.559,numPane[1],.317,.113,yaw,'#fff',{px:40});
    const face=pt(0,-hd+.2346);
    writableBoard(name,face[0],y+1.503,face[1],yaw,1.477,.874,true);
    for(const u of [-.52,.52]){
      const q=pt(u,-hd+.158);
      box(q[0],y+.632,q[1],.041,1.078,.059,'metal','#434c54',yaw);
      const f=pt(u,-hd+.263);
      box(f[0],y+.095,f[1],.048,.041,.392,'metal','#454f57',yaw);
      for(const v of [-.163,.163]){
        const q=pt(u,-hd+.263+v);stamp('cyl8','instrument','#2c3439',q[0],y+.05,q[1],.037,.032,.037,yaw,0,PI*.5);
      }
    }
    const cable0=pt(.384,-hd+.16),patch=pt(.76,-hd+.06);
    box(patch[0],y+.333,patch[1],.137,.129,.022,'inside','#eceae2',yaw);
    bar(to3(cable0,y+1.061),to3(cable0,y+.247),.006,'instrument','#252831');
    bar(to3(cable0,y+.247),to3(patch,y+.332),.006,'instrument','#252831');
    box(back[0],y+.811,back[1],1.146,.032,.206,'metal','#424d54',yaw);
    const p=pt(0,-.294);
    table(p[0],y+.015,p[1],yaw+PI*.5,1.504,.896,{ports:true,color:'#eeeae4',leg:'#aeaeaa'});
    const j=num%4;
    for(const s of [-1,1])for(const v of [-.672,.084]){
      const a=pt(s*.711,v);
      chair(a[0],y+.014,a[1],yaw+s*PI*.5,{type:'pc',cushion:pick(['#586979','#769497','#daecea','#ccbbb5']),frame:'#a3a4a2',label:'坐在 '+name+' 讨论间'});
      const place=seating.at(-1);place.room=name;
    }
    if(j!==0){
      const a=pt(.203,-.574);deskBook(a[0],y+.774,a[1],yaw+1.436);
      const q=pt(-.231,.148);
      box(q[0],y+.782,q[1],.012,.012,.162,'instrument',j===2?'#466b88':'#3c4048',yaw+.328);
    }
    shadow(x,y+.013,z,w*.975,d*.96,yaw,.39);
  }
  function discussionHallSouth(){
    const row=[[-41.232,14.029],[-38.536,14.029],[-35.84,14.029],[-27.474,13.889],[-24.684,13.889],[-21.894,13.889]];
    for(let j=0;j<row.length;j++) {
      const [x,z]=row[j],westWing=j<3;
      meetingPod(x,F3,z,PI,westWing?2.681:2.773,westWing?3.72:3.834,306-j,{omitLeft:j%3!==2});
    }
    for(const [x,z] of [[-32.974,6.213],[-33.424,9.171],[-32.262,13.902]])roundStation(x,F3,z,4,.62);
  }
  function openLearningBoards(){
    for(const [j,x] of [20.18,23.87,27.55].entries()){
      const z=10.604;
      box(x,1.429,z,3.54,1.40,.041,'inside','#eff5ed');
      box(x,.703,10.56,3.52,.052,.101,'metal','#9faba6');
      for(let k=0;k<3;k++){
        const u=x+(k-1)*.236;
        bar([u-.068,.744,10.55],[u+.059,.744,10.55],.011,'inside','#f1f2ed',9);
        bar([u+.059,.744,10.55],[u+.089,.744,10.55],.012,'instrument',inkColors[k],9);
      }
      for(const v of [-1,1])for(const s of [-1,1])
        stamp('cyl8','metal','#8d9694',x+1.701*v,1.429+.63*s,10.576,.016,.023,.016,0,PI*.5);
      box(x+1.16,.751,10.549,.16,.047,.063,'instrument','#617f85');
      writableBoard('协作区 '+(j+1),x,1.429,10.578,PI,3.513,1.356);
    }
  }

  // The sight line meets the actual writing plane. One marker follows that
  // point. Each board allocates its own sheet only after the first pen stroke.
  let boardEye=null,writing=null;
  const inkColors=['#263238','#25569d','#a23638','#e5e9df','#ecece4'];
  const inkLabels=['黑笔','蓝笔','红笔','板擦','全擦'];
  function toolStrip(c,w,h,tool=-1){
    paintRect(c,'#e1e3dc',0,0,w,h);
    const size=w/5;
    for(let j=0;j<5;j++){
      const x=j*size+1;
      paintRect(c,j===tool?'#c5d8d0':'#f0efea',x,1,size-2,h-2);
      if(j<3){
        dot(c,inkColors[j],x+size*.26,h*.49,h*.168);
      } else {
        paintRect(c,'#838d94',x+size*.18,h*.342,size*.184,h*.356);
        paintRect(c,j===3?'#b6c9cb':'#aa6862',x+size*.18,h*.288,size*.184,h*.301);
      }
      c.fillStyle=j===4?'#974342':'#223438';c.font='600 '+Math.round(h*.43)+'px '+cjk;
      c.textAlign='center';c.textBaseline='middle';c.fillText(inkLabels[j],x+size*.629,h*.526,size*.52);
    }
  }
  function markerTool(scope,yaw,eraser,ink){
    const object=new T.Group();scope.add(object);
    object.name=eraser?'白板 · 板擦':'白板 · 水性笔';
    const body=(geometry,coat,position)=>{
      const material=new T.MeshStandardMaterial({color:coat,roughness:.531});
      lightMaterial(material,'inside',.28,.53);materials.add(material);
      const part=new T.Mesh(geometry,material);
      part.position.fromArray(position);object.add(part);return part;
    };
    if(eraser){
      body(new T.BoxGeometry(.114,.084,.029),'#434849',[0,0,.015]);
      body(new T.BoxGeometry(.103,.078,.022),'#63959b',[0,0,.039]);
      body(new T.BoxGeometry(.081,.051,.007),'#a8bfc2',[0,0,.051]);
      object.rotation.set(0,yaw,-.119,'YXZ');
    }else{
      body(new T.CylinderGeometry(.006,.002,.011,10),ink,[0,.0055,0]);
      body(new T.CylinderGeometry(.008,.006,.016,12),'#d6d8da',[0,.019,0]);
      body(new T.CylinderGeometry(.008,.008,.088,12),'#eeece7',[0,.069,0]);
      body(new T.CylinderGeometry(.0085,.0085,.005,12),ink,[0,.029,0]);
      body(new T.CylinderGeometry(.0087,.0087,.033,12),ink,[0,.125,0]);
      body(new T.BoxGeometry(.005,.028,.003),ink,[0,.127,.009]);
      object.quaternion.setFromUnitVectors(V(0,1,0),V(.107,-.047,.084).applyAxisAngle(V(0,1,0),yaw).normalize());
    }
    return object;
  }
  function writableBoard(code,x,y,z,yaw,w,h,screen=false) {
    const scope=getZone(zone),sn=Math.sin(yaw),cs=Math.cos(yaw);
    const worldPoint=world([x,y,z]);
    const [cx,cy,cz]=worldPoint,toolHeight=.102,toolWidth=Math.min(w,1.472);
    const W=Math.round((screen?622:868)*w/(screen?1.472:2.156)),H=Math.round(h*W/w);
    const penWidth=.009*W/w;
    const palette=decal('Lynn · whiteboard tools',452,39,toolStrip);
    atlasPlane(x,y-h*.5+toolHeight*.5,z,toolWidth,toolHeight,yaw,palette);
    let sheet=null,tool=1,last=null,mark=null,rubber=null;
    const pos=worldPoint.slice(),reach=screen?3.685:3.493;
    let sight=null;
    function hit(p){
      if(!boardEye||!p?.lookDirection)return null;
      const ox=boardEye.x,oy=boardEye.y,oz=boardEye.z;
      if(Math.abs(oy-cy)>h+.86)return null;
      const dir=p.lookDirection(),gap=(cx-ox)*sn+(cz-oz)*cs,dot=dir.x*sn+dir.z*cs;
      if(dot>-.099||gap>-.154)return null;
      const distance=gap/dot;
      if(distance>reach)return null;
      const u=(ox+distance*dir.x-cx)*cs-(oz+distance*dir.z-cz)*sn,v=oy+distance*dir.y-cy;
      if(Math.abs(u)>w*.5||Math.abs(v)>h*.5)return null;
      const bottom=v< -h*.5+toolHeight&&Math.abs(u)<toolWidth*.5;
      return {u,v,x:(.5+u/w)*W,y:(.5-v/h)*H,choice:bottom?clamp(Math.floor((.5+u/toolWidth)*5),0,4):-1};
    }
    const paper=screen?'#f4f5f1':'#e8eee7';
    function showPalette(){
      if(!sheet)return;
      const {ctx,texture}=sheet;
      const hh=H*toolHeight/h,ww=W*toolWidth/w;
      ctx.save();ctx.translate((W-ww)*.5,H-hh);toolStrip(ctx,ww,hh,tool);ctx.restore();
      texture.needsUpdate=true;
    }
    function clearPaper() {
      paintRect(sheet.ctx,paper,0,0,W,H);showPalette();
    }
    function open(){
      if(sheet)return;
      const ctx=canvas(W,H),texture=map(ctx);
      texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;
      const material=screen?new T.MeshBasicMaterial({map:texture,color:'#e4eff4'}):new T.MeshStandardMaterial({map:texture,roughness:.301,metalness:.038});
      if(!screen)lightMaterial(material,'inside',.43,.41);materials.add(material);
      const canvasPlane=new T.Mesh(new T.PlaneGeometry(w,h),material);
      canvasPlane.name=code+' · 书写面';canvasPlane.position.set(x+.005*sn,y,z+.005*cs);
      canvasPlane.rotation.y=yaw;scope.add(canvasPlane);
      sheet={ctx,texture};clearPaper();
    }
    function stop(){
      last=null;
      if(mark)mark.visible=false;
      if(rubber)rubber.visible=false;
      if(writing===api)writing=null;
    }
    function tick(p){
      const q=hit(p);
      if(!q||q.choice>=0||p.held||p.seat||p.game||p.fly||p.lift||p.bus){stop();return;}
      if(last&&Math.hypot(last.x-q.x,last.y-q.y)<.61)return;
      const erasing=tool===3,brush=erasing?rubber:mark;
      brush.position.set(x+q.u*cs+sn*.0061,y+q.v,z-q.u*sn+cs*.0061);
      brush.visible=true;
      const c=sheet.ctx,width=erasing?.079*W/w:penWidth;
      if(last&&Math.hypot(q.u-last.u,q.v-last.v)<.414){
        c.lineJoin='round';c.lineCap='round';line(c,erasing?paper:inkColors[tool],last.x,last.y,q.x,q.y,width);
      } else {
        dot(c,erasing?paper:inkColors[tool],q.x,q.y,width*.5);
      }
      if(q.v< -h*.5+toolHeight+.058)showPalette();
      last=q;sheet.texture.needsUpdate=true;
    }
    const api={player:null,tick,stop};
    interact.push({pos,reach,
      when:p=>{
        sight=hit(p);
        if(!sight)return false;
        pos[0]=cx+cs*sight.u;pos[1]=cy+sight.v;pos[2]=cz-sn*sight.u;
        return true;
      },
      label:()=>{
        const index=sight?.choice??-1;
        if(index===4)return '擦干净 '+code+' 白板';
        if(index>=0)return '选择'+inkLabels[index];
        if(writing===api)return tool===3?'收起板擦':'抬笔';
        return tool===3?'擦除笔迹':'在 '+code+' 写字 · '+inkLabels[tool];
      },
      action:p=>{
        const q=hit(p);if(!q)return;
        if(writing===api){stop();return tool===3?'板擦已收起':'抬笔';}
        if(writing)writing.stop();
        open();
        if(q.choice===4){clearPaper();return code+' 白板已擦干净';}
        if(q.choice>=0){tool=q.choice;showPalette();return '选中'+inkLabels[tool]+'，把视线移到书写区';}
        if(tool===3){
          if(!rubber)rubber=markerTool(scope,yaw,true,null);
        } else {
          if(!mark)mark=markerTool(scope,yaw,false,inkColors[tool]);
          for(const j of [0,3,4,5])mark.children[j].material.color.set(inkColors[tool]);
        }
        writing=api;api.player=p;tick(p);
        return tool===3?'移动视线擦除，再操作一次收起':'移动视线写字，再操作一次抬笔';
      }});
  }

  function sideTable(x,y,z,yaw) {
    table(x,y,z,yaw,2.89,.792,{ports:false,wood:true,color:'#dbc198'});
    const p=local(x,z,yaw,0,.068);desktop(p[0]-.012,y+.764,p[1],yaw);
  }
  function floorOne() {
    // 8 bays × (5+3) × 2 and six four-seat tables = 152 reading places.
    for(const [i,x] of [1.89,5.79,10.44,14.48,18.92,22.94,27.18,31.22].entries()){
      station(x,0,-18.08,5,PI/2,{divider:i%2===0,mode:i%2===0?'taupe':'desk'});
      station(x,0,-12.72,3,PI/2,{step:.924});
    }
    for(const x of [-6.12,-2.46])for(const z of [-20.22,-16.54,-12.76])roundStation(x,0,z,4,.705);
    for(const x of [2.18,6.16,10.55,14.58,19.02,22.98,27.36,31.38]){
      stack(x,0,x<8?-21.767:-21.76,0,3.39,1.549,{depth:.408,tiers:4,both:false,sign:'新书'});
    }
    textAt('安 静 学 习 区',-8.74,2.322,-17.74,4.56,.671,PI/2,'#e4d9c3',{px:68,weight:500,depth:.032});
    textAt('QUIET STUDY',-8.74,1.84,-17.74,3.47,.286,PI/2,'#e8ddc2',{px:46,weight:400});
    for(let i=0;i<3;i++)meetingPod(32.07,0,-2.43-3.07*i,-PI/2,3.023,4.18,101+i,{omitLeft:i!==2});
    for(let i=0;i<2;i++)meetingPod(26.56,0,-8.48+3.08*i,PI/2,3.024,3.59,104+i,{omitLeft:i===0});
    for(const x of [20.12,24.24])station(x,0,5.98,5,PI/2,{step:.99,divider:false});
    roundStation(27.94,0,5.44,4,.817);
    roundStation(27.94,0,8.62,4,.784);
    box(23.76,1.361,10.668,11.20,2.72,.11,'inside','#c4d6d1',0,true);
    openLearningBoards();
    textAt('107    协作学习区    COLLABORATIVE STUDY',23.80,2.39,10.581,6.78,.33,PI,'#49736f',{px:45});
    // The original book bar now has a separate entrance off the north bridge.
    // Keep the already placed upstairs book colours stable across revisions.
    // Eight former double bookcases, each with 6 levels and 3 divisions.
    for(let k=0;k<8*2*3*6*5;k++)random();
    inZone('offices',officeRooms);
  }
  function floorTwo() {
    // 13 computer stations beside the lobby void.
    for(const [z,n] of [[6.23,4],[9.72,4],[14.17,5]])station(-4.60,F2,z,n,0,{mode:'pc',both:false,step:1.037});
    stack(-4.61,F2,16.736,0,6.29,1.44,{tiers:4,sign:'视听'});
    kiosk(-6.121,F2,-18.06,-PI/2,'全天');
    // East reading hall, rows of media and reference works.
    for(const [k,x] of [18.81,21.13,23.47,25.84,28.19].entries()) {
      for(const z of [4.16,8.48])stack(x,F2,z,PI/2,3.385,1.896,{sign:['视听','文化','艺术','外语','综合'][k]});
    }
    for(const [i,x] of [2.16,5.98,10.31,14.40].entries()){
      station(x,F2,15.13,4,PI/2,{divider:i%2===0,mode:i%2===0?'taupe':'desk'});
    }
    for(const [i,x] of [25.81,29.43,33.12].entries()){
      station(x,F2,16.08,6,PI/2,{step:.963,divider:i!==1});
    }
    for(const x of [18.91,21.58])stack(x,F2,14.99,PI/2,5.21,1.87,{sign:'参考'});
    for(let x of [2.095,6.285,10.50,14.70,18.90,23.10,27.30,31.50]){
      const z=south(x)-1.446;
      station(x,F2,z,4,rot([x-1,south(x-1)],[x+1,south(x+1)]),{both:false,side:-1,step:.823,divider:false});
    }
    roundStation(18.83,F2,19.07,4,.791);
    roundStation(22.21,F2,19.63,4,.716);
    station(20.85,F2,1.002,3,0,{both:false,side:-1,step:.89});
    station(24.97,F2,1.48,3,0,{both:false,side:-1,step:.89});
    station(7.2,F2,.704,6,0,{both:false,side:1,step:.848});
    station(12.95,F2,.704,6,0,{both:false,side:1,step:.848});
    inZone('media',mediaSpaces);
    spawn('琳恩图书馆 · 数字媒体空间',[36.593,6.15,10.117],[38.522,6.07,8.78]);
    // Multi-function room shown in the architect's second-level plan.
    for(const x of [3.62,7.07,11.55,15.16,19.45,23.27,27.73]){
      station(x,F2,-17.36,3,PI/2,{step:.908,wood:true,color:'#d4b997',props:false});
    }
    for(const x of [11.54,15.05,19.40,23.03,27.50])roundStation(x,F2,-12.97,4,.701);
    for(let j=0;j<3;j++)stack(32.26,F2,-13.72-j*3.23,0,3.91,1.72,{sign:'资料'});
    for(let j=0;j<3;j++)stack(-32.56+3.56*j,F2,-25.31,PI/2,4.86,1.73,{sign:'书吧'});
    glassDoor([-35.53,-16.38],[-19.7,-16.38],F2,MID,12.02,3.01,null,{spacing:1.69,rows:2});
    softWall([-19.7,-11.86],[-29.44,-11.86],F2,MID);
  }
  function exhibitPanel(x,y,z,yaw,theme) {
    const p=(u,v)=>local(x,z,yaw,u,v);
    const w=1.23,h=2.16;
    box(x,y+1.225,z,w,h,.09,'inside','#ebeae5',yaw,true);
    for(const s of [-1,1]){
      const a=p(s*.532,0);
      box(a[0],y+.083,a[1],.041,.148,.396,'metal','#aaa79e',yaw);
      for(const q of [-1,1]){
        const t=p(s*.532,.155*q);
        stamp('cyl8','metal','#4a4946',t[0],y+.034,t[1],.041,.041,.041,yaw,0,PI*.5);
      }
    }
    const titles=['山海之间','知  识','求  索','启  发','书  页'];
    const uv=decal('exhibit'+theme,196,333,(c,w,h)=>{
      const bg=['#f5e6c8','#cde1d6','#dfc7b4','#e6d2c8','#ebebdf'][theme%5];
      const ink=['#326258','#296766','#ad4a35','#784339','#364c5e'][theme%5];
      paintRect(c,bg,0,0,w,h);
      c.textAlign='left';c.fillStyle=ink;c.font='700 9px '+cjk;
      c.fillText('LYNN  ·  0'+(theme+1),16,26);c.font='600 29px '+cjk;c.fillText(titles[theme%5],15,66,168);
      c.font='500 8px '+cjk;c.fillText('南方科技大学  ·  琳恩图书馆',16,84);
      c.strokeStyle=ink;c.lineWidth=.66;
      for(let i=0;i<29;i++) {
        c.beginPath();c.moveTo(15,119+4.73*i);
        c.bezierCurveTo(66,93+i*2.1,79+i*3.5,235-i*3.11,181,204+2.17*i);c.stroke();
      }
      c.font='400 11px '+cjk;c.fillText('阅读与建筑',16,290);
      c.font='400 8px '+cjk;c.fillText('READING   AND   ARCHITECTURE',16,306,163);
    });
    for(const s of [-1,1]){
      const q=p(0,.048*s);
      atlasPlane(q[0],y+1.223,q[1],1.114,2.021,yaw+(s<0?PI:0),uv);
    }
    shadow(x,y,z,1.66,.91,yaw);
  }
  function floorThree() {
    // South-west discussion rooms and the tiered reading corner.
    discussionHallSouth();
    for(let k=0;k<7;k++){
      const x=-27.44+k*.93,y=7.71+(k+2)*1.29/9;
      for(let j=0;j<3;j++){
        const z=3.96+2.46*j;
        box(x,y+.048,z,.523,.096,.726,'inside',pick(['#9c7358','#888d72','#99938a']));
        seatMarker(x,y+.096,z,PI/2,'坐在阶梯阅览区',y,false);
      }
    }
    inZone('training',northLearningRooms);
    northStudy();
    // Exhibition track between the two open light wells.
    for(let j=0;j<4;j++){
      exhibitPanel(-5.12,F3,-8.04+2.077*j,-PI/2+rand(-.17,.14),j);
    }
    interact.push({pos:world([-5.46,10.51,-4.10]),label:'看阅读与建筑展',action:()=>'楼顶三角形天窗把日光引到书架和桌面。两侧天井让人能从三层看到二层交叉的游廊。'});
    kiosk(-5.544,F3,-16.816,PI);
    bookCart(-4.61,F3,-16.818,PI/2);
    // Woven islands of shelves on the north wall.
    for(const [i,x] of [-6.49,-4.59,-2.62,9.61,11.50,13.45,15.27,26.69,28.73,30.74,32.66].entries()){
      for(const z of [-19.71,-14.11]) {
        stack(x,F3,z,PI/2,z< -17?3.53:3.33,2.013,{tiers:6,sign:['A–D','E–F','G–H','I–J','K','N–O','P–Q','R–S','T','U–V','X–Z'][i]});
      }
    }
    // The white reference bookcase under a triangular roof lantern.
    const refX=8.48,refZ=-16.56;
    wall([refX,-20.39],[refX,-12.73],F3,CANOPY,.159,'inside','#f6f7f4');
    stack(refX-.27,F3,refZ,-PI*.5,7.67,2.236,{tiers:6,sign:'工具书',skin:'#efefea',top:'#f4f5f3',depth:.38,back:'#acaaa2',both:false});
    for(let j=0;j<3;j++)box(refX-.322,F3+2.314+j*.464,refZ,.36,.041,7.66,'inside','#ebece8');
    for(let i=0;i<8;i++)box(refX-.33,F3+2.795,refZ-3.831+1.095*i,.355,1.144,.042,'inside','#f8f8f8');
    textAt('中文工具书   CHINESE REFERENCE BOOKS',refX-.38,12.593,refZ,5.779,.389,-PI/2,'#4f4d48',{px:52,weight:500});
    for(let k=0;k<7;k++)chair(7.361,F3,-19.621+k*.989,-PI/2,{type:'stool',cushion:'#a8be66',label:'坐在工具书架旁'});
    for(const [x,z] of [[2.20,-18.67],[4.811,-15.797],[1.59,-13.723],[19.51,-18.66],[22.833,-15.249],[28.69,-5.62],[28.38,-2.21],[18.31,15.10],[22.1,17.32]])roundStation(x,F3,z,4,.732);
    // East end and long, naturally lit southern reading room.
    for(const z of [-19.41,-15.55,-11.68]) {
      station(36.695,F3,z,3,0,{step:.873});station(39.933,F3,z,2,0,{step:.864});
    }
    for(const x of [32.77,34.62,36.56,38.55,40.40])for(const z of [-7.42,-2.86])stack(x,F3,z,PI/2,3.404,1.932,{sign:'综合'});
    for(const x of [18.83,20.92,23.05,25.19,27.30])for(const z of [4.04,8.45])stack(x,F3,z,PI/2,3.587,1.942,{sign:'理工'});
    for(const x of [-18.21,-16.35,-14.51,-12.67,-10.83])for(const z of [4.09,8.493])stack(x,F3,z,PI/2,3.518,1.943,{sign:'人文'});
    for(const x of [29.8,31.68,33.57,35.41,37.39,39.38])stack(x,F3,15.65,PI/2,5.02,1.874,{sign:'技术'});
    for(const x of [-18.10,-14.8,-11.16,-7.54,-3.91,.45,4.18,7.8,11.45,14.84])station(x,F3,14.67,3,PI/2,{step:.908,divider:false});
    for(const x of [31.31,35.14,38.94])station(x,F3,21.05,4,PI/2,{step:.917,mode:'teal'});
    for(const x of [2.10,6.29,10.55,14.70,18.90,23.10,27.31]){
      station(x,F3,south(x)-1.261,4,rot([x-1,south(x-1)],[x+1,south(x+1)]),{both:false,side:-1,step:.822});
    }
    for(const z of [4.57,8.18])station(-4.41,F3,z,4,0,{step:.914,divider:true,mode:'taupe'});
    for(const z of [3.7,7.8])station(37.86,F3,z,5,0,{step:.923,divider:true,mode:'taupe'});
  }

  // Equipment positions and the sequence on the screen follow the library's
  // equipment guide. The card, sample catalogue and history live in this visit.
  const accountBook=readerAccount('琳恩',()=>toys);
  const counters=[],borrowing={history:[],tally:0};
  const today=()=>Math.floor((Date.now()+28800000)/86400000);
  const calendar=day=>new Date(day*86400000).toISOString().slice(0,10).replaceAll('-','.');
  function terminalFace(display,model){
    const {ctx:c,texture,W,H}=display;if(!c)return;
    const {mode,phase,names,message,sub,total,belt}=model;
    const text=(s,x,y,h,col='#203240',align='left',w=W-52,weight=500)=>{
      c.textAlign=align;c.font=weight+' '+h+'px '+cjk;c.fillStyle=col;c.textBaseline='middle';c.fillText(s,x,y,w);
    };
    const rect=(col,x,y,w,h,r=0)=>{
      c.fillStyle=col;
      if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
      else c.fillRect(x,y,w,h);
    };
    const line=(a,b,d,e,col,w=3)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineWidth=w;c.strokeStyle=col;c.stroke();};
    const icons=['#397ee1','#f19330','#16b6de','#8dc634'];
    const action=['借书','还书','查询','续借'],english=['CHECK OUT','RETURN','ACCOUNT','RENEW'];
    const gradient=(a,b,h=H)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);return g};
    rect(gradient('#fff','#d6ebee'),0,0,W,H);
    if(belt){
      rect('#0e2636',0,0,W,H);rect('#092030',0,0,W,55);
      text('南方科技大学图书馆',21,28,22,'#c9e1e8');text('24 h',W-25,28,24,'#81c9cd','right');
      text(message||'自助还书',W/2,112,38,'#fff','center',W-40,600);
      text(sub||'每次放入一本图书',W/2,172,23,'#d8e8e2','center');
      rect('#147c8e',58,222,W-116,64,6);
      text(phase===1?'完成':phase===2?'正在收书':'还书',W/2,253,26,'white','center');
      texture.needsUpdate=true;return;
    }
    rect('#f9fbfc',0,0,W,141);
    rect('#174861',22,32,11,76);
    text('自助借还书机',55,59,44,'#1b303c','left',W-72,700);
    text('SELF CHECK-IN / OUT',56,105,18,'#315365');
    text('SUSTech',W-25,56,25,'#336a7f','right',132,600);
    text('LIBRARY',W-25,90,15,'#336a7f','right');
    if(phase===0){
      for(let j=0;j<4;j++){
        const x=24+243*(j%2),y=197+243*(j>>1),cx=x+110,cy=y+74,col=icons[j];
        rect(col,x,y,221,224,11);
        c.save();c.beginPath();c.rect(x,y,221,224);c.clip();
        for(let i=0;i<3;i++){
          c.beginPath();c.moveTo(x,y+82+i*13);c.lineTo(x+230,y+164-i*31);c.lineTo(x+250,y+242);c.lineTo(x,y+241);c.fillStyle='#ffffff0f';c.fill();
        }
        if(j===0){
          for(const s of [-1,1]){
            c.beginPath();c.moveTo(cx+2*s,cy-12);c.lineTo(cx+37*s,cy-21);c.lineTo(cx+37*s,cy+21);
            c.lineTo(cx+2*s,cy+30);c.fillStyle='#fff';c.fill();
          }
          rect('white',cx-12,cy-39,24,22,10);
        }else if(j===1){
          for(let i=0;i<3;i++){
            const h=cy-19+i*16;
            c.beginPath();c.moveTo(cx,h-13);c.lineTo(cx+39,h);c.lineTo(cx,h+13);c.lineTo(cx-39,h);c.closePath();
            c.fillStyle='white';c.fill();c.strokeStyle=col;c.lineWidth=3;c.stroke();
          }
        }else if(j===2){
          rect('white',cx-36,cy-28,60,56,8);c.fillStyle=col;c.beginPath();c.arc(cx+5,cy-5,17,0,TAU);c.fill();
          line(cx+17,cy+7,cx+35,cy+25,'#fff',8);
        }else{
          rect('#fff',cx-38,cy-27,76,55,7);rect(col,cx-26,cy-15,18,18,8);rect(col,cx-30,cy+6,26,11,6);
          for(let a=-13;a<20;a+=12)rect(col,cx+6,cy+a,22,4);
        }
        text(action[j],cx,y+155,36,'white','center',200,600);
        text(english[j],cx,y+193,16,'white','center');
        c.restore();
      }
      text(total?'感应区有 '+total+' 本图书':'请将图书平放在感应区',W/2,740,26,'#2b5260','center');
      text('南方科技大学图书馆',W/2,798,19,'#57727a','center');
    }else{
      const color=icons[mode]||'#31758c';
      rect(color,21,162,W-42,68,8);
      text(action[mode],42,197,30,'white');text(english[mode],W-42,198,17,'#ffffff','right');
      text(message,31,272,31,'#233a46','left',W-54,600);
      text(sub,32,317,21,'#4b6064','left',W-60);
      const pitch=names.length>4?64:75;
      for(let j=0;j<Math.min(5,names.length);j++){
        const [book,info]=names[j],y=355+pitch*j;
        rect('#fcfefa',25,y,W-50,pitch-8,6);
        text(book,34,y+(pitch-6)*.5,25,'#173546','left',239);
        text(info,W-37,y+(pitch-6)*.5,18,'#315961','right',179);
      }
      if(phase===1){
        const x=141,y=414;
        rect('#fff',x,y,240,147,9);rect('#286076',x,y,240,36,5);text('读者证',x+14,y+18,20,'white');
        rect('#c6d6d7',x+13,y+48,62,79,8);
        for(let j=0;j<3;j++)rect('#93a9aa',x+93,y+57+j*21,104-j*16,9);
        text('正在读取校园卡',W/2,615,23,'#286076','center');
      }else if(phase===2){
        const choice=mode===0?'一键借书':mode===1?'一键还书':mode===3?'续借所选':'下一页';
        rect(color,25,691,304,85,10);rect('#fff',346,691,141,85,10);
        text(choice,176,733,28,'white','center');text('返回',417,733,27,'#314954','center');
      }else{
        rect(color,25,691,W-50,85,10);text('完成',W*.5,733,29,'white','center');
      }
    }
    texture.needsUpdate=true;
  }
  function returning(o){
    o.reading.borrowed=false;o.reading.due=0;o.reading.lastReturn=today();
    borrowing.history.unshift(['归还',o.mesh.name,today()]);
    o.label='拿起'+o.mesh.name;
  }
  function takeOffBelt(o){
    o.enabled=false;o.mesh.visible=false;o.body?.setEnabled(false);
    if(o.shadow)o.shadow.visible=false;
  }
  function backInSection(o){
    o.enabled=true;o.mesh.visible=true;o.reset?.();
    o.label=(o.reading.standing?'抽出':'拿起')+o.mesh.name;
  }
  function kiosk(x,y,z,yaw=-PI/2,kind='借还'){
    const belt=kind==='全天',counter=counters.length;
    const P=(u,h,v)=>{let [a,b]=local(x,z,yaw,u,v);return [a,y+h,b];};
    const W=(...args)=>world(P(...args));
    const part=(u,h,v,w,H,d,col,key='inside',solid=false)=>box(...P(u,h,v),w,H,d,key,col,yaw,solid);
    const solid=(u,h,v,w,H,d)=>collider(...P(u,h,v),w,H,d,yaw);
    const label=(txt,u,h,v,w,H,ink,params={})=>textAt(txt,...P(u,h,v),w,H,yaw,ink,params);
    const metal='#a8b3b6',black='#192431',ivory='#ecece9',top=belt?.941:.899;
    const trayV=.221,w=belt?.783:.73;
    const machine={x,y,z,yaw,counter,belt,W,P,borrow:borrowing,top};
    counters.push(machine);
    const sx=belt?0:-.101,sy=belt?1.274:1.423,sv=belt?.018:.069;
    let screen,card,led;
    if(!belt){
      // Flatbed dual-frequency reader and forward-canted portrait screen.
      part(0,.024,.014,.671,.038,.467,'#525853','metal');
      for(const d of [-1,1]){
        for(let j=0;j<4;j++)part(d*(.262+.023*j),.018,.081*j,.081,.029,.099,'#515a5e','metal');
        part(.259*d,.488,-.145,.014,.892,.26,'#c5c9c7','metal');
        for(const h of [.436,.604])for(let i=0;i<5;i++){
          const [a,t,b]=P(.272*d,h+i*.016,-.156);
          box(a,t,b,.123,.007,.005,'inside','#737b78',yaw+PI/2);
        }
      }
      part(0,.464,-.124,.527,.859,.34,ivory);
      part(0,.061,-.119,.545,.009,.36,'#65d9e0','light');
      part(0,.671,.052,.289,.087,.008,'#fbfbf6');
      label('自助借还书机',0,.67,.061,.282,.078,'#28323b',{px:56,sub:'Self-service loans'});
      solid(0,.417,-.131,.542,.834,.335);
      part(0,1.178,-.132,.533,.676,.232,ivory);
      solid(0,1.198,-.131,.526,.662,.227);
      part(0,1.489,-.139,.516,.075,.235,'#f2f0e9');
      part(.168,1.024,-.007,.197,.132,.028,'#c2c6c6','metal');
      part(.168,1.024,.008,.184,.117,.015,ivory);
      part(.168,1.027,.022,.113,.015,.017,'#303736');
      part(.168,1.016,.028,.071,.016,.011,'#e4e5db');
      part(.168,1.342,.01,.205,.387,.056,'#c0caca','metal');
      part(.168,1.342,.043,.193,.376,.018,'#f8f9f5');
      part(.168,1.344,.055,.153,.183,.009,'#d5e2de');
      for(let i=0;i<3;i++){
        const [X,Y,Z]=P(.168,1.364,.062);
        const a=.021+.009*i;
        for(let n=0;n<16;n++){
          const p=Math.PI*(.17+n*.0412),q=p+Math.PI*.0412;
          bar(P(.168+Math.cos(p)*a,1.406-Math.sin(p)*a,.064),P(.168+Math.cos(q)*a,1.406-Math.sin(q)*a,.064),.00145,'metal','#397269',6);
        }
      }
      label('校园卡',.168,1.295,.066,.126,.053,'#245d62',{px:44,sub:'CARD'});
      label('借还图书',.168,1.481,.056,.138,.047,'#5c6b6c',{px:40});
      part(.168,1.166,.056,.166,.005,.006,'#54cdda','light');
      for(const [q,d,H,width,col] of [[.022,.062,.608,.386,'#b6b7b5'],[.055,.021,.594,.375,'#1e252a']]){
        stamp('box','metal',col,...P(sx,sy,q),width,H,d,yaw,-.106);
      }
      screen=mediaDisplay('琳恩 · 自助借还终端',P(sx,sy,sv),yaw,.342,.563,512,840);
      screen.plane.rotation.order='YXZ';screen.plane.rotation.x=-.106;
      solid(sx,sy,.047,.38,.606,.063);
      const uv=decal('library reader',182,115,(c,W,H)=>{
        paintRect(c,'#ebe9d9',0,0,W,H);paintRect(c,'#297389',0,0,W,30);
        c.fillStyle='#f5f6ed';c.font='600 17px '+cjk;c.fillText('图书馆  ·  读者证',8,21);
        const sky=c.createLinearGradient(0,39,0,106);
        sky.addColorStop(0,'#a7d8de');sky.addColorStop(1,'#eae5cb');
        paintRect(c,sky,9,39,47,66);
        c.fillStyle='#fff8ce';c.beginPath();c.arc(40,52,7,0,PI*2);c.fill();
        for(let j=0;j<5;j++){
          const a=81+j*4;
          c.fillStyle=['#6bafac','#458d92','#357079','#2f6269','#2d565e'][j];
          c.beginPath();c.moveTo(9,105);
          for(let k=9;k<=56;k++)c.lineTo(k,a-5*Math.sin(k*.121-j*1.2)-4*Math.cos(k*.053+j));
          c.lineTo(56,105);c.fill();
        }
        paintRect(c,'#f7f1e0',14,75,37,14);
        for(let j=0;j<9;j++)paintRect(c,'#996747',16+4*j,77,2,11);
        paintRect(c,'#f7f1e0',14,82,37,1.2);
        c.textAlign='left';c.font='600 15px '+cjk;c.fillStyle='#2c414c';c.fillText('校园卡',65,58);
        c.font='13px monospace';c.fillText('READER',66,79);
        for(let n=0;n<26;n++)paintRect(c,'#213443',66+4*n,87,n%3?2:3,15);
      });
      const cardMat=new T.MeshStandardMaterial({map:labelMat.map,roughness:.265,metalness:.025});
      lightMaterial(cardMat,'plastic',.204,.377);materials.add(cardMat);
      const shape=new T.Shape(),X=.04285,Y=.02685,r=.0031;
      shape.moveTo(-X+r,-Y);
      shape.lineTo(X-r,-Y);shape.quadraticCurveTo(X,-Y,X,-Y+r);
      shape.lineTo(X,Y-r);shape.quadraticCurveTo(X,Y,X-r,Y);
      shape.lineTo(-X+r,Y);shape.quadraticCurveTo(-X,Y,-X,Y-r);
      shape.lineTo(-X,-Y+r);shape.quadraticCurveTo(-X,-Y,-X+r,-Y);
      const laminate=new T.ExtrudeGeometry(shape,{depth:.00126,bevelEnabled:true,
        bevelSize:.00015,bevelThickness:.00017,bevelSegments:2,curveSegments:5});
      laminate.translate(0,0,-.00063);
      card=mediaMesh(laminate,cardMat,P(.17,1.34,.094),'刷卡');
      const a=laminate.getAttribute('uv'),at=laminate.getAttribute('position');
      for(let i=0;i<a.count;i++){
        const f=.5+at.getX(i)/.086,g=.5+at.getY(i)/.054;
        const b=at.getZ(i)>.00079;
        a.setXY(i,lerp(uv[0][0],uv[2][0],b?f:.03),lerp(uv[0][1],uv[2][1],b?g:.22));
      }
      a.needsUpdate=true;
      card.visible=false;
      part(0,top-.028,trayV,w,.054,.503,metal,'metal');
      part(0,top-.003,trayV,w-.012,.006,.488,'#303d40','officeOak');
      for(const s of [-1,1]){
        part(.223*s,top+.001,trayV,.002,.002,.369,'#64cfce','light');
        part(0,top+.001,trayV+s*.184,.446,.002,.002,'#64cfce','light');
      }
      for(let j=0;j<3;j++){
        part(0,top+.001,trayV+.011*j,.052+.016*j,.001,.004,'#4bbfc5','light');
      }
      part(.26,top+.002,trayV-.17,.033,.002,.016,'#b3cccd');
      solid(0,top-.029,trayV,w,.058,.501);
    }else{
      // Book drop, dark belt and metal jambs visible beside room 203.
      const cobalt='#0e325a';
      for(let s of [-1,1]){
        part(.413*s,1.835,0,.042,3.67,.162,'#b7b5ab','metal');
        part(.906*s,1.83,-.064,.932,3.66,.029,'#bdc8c9','courtGlass');
        solid(.906*s,1.83,-.064,.932,3.66,.029);
        part(1.378*s,1.833,-.068,.039,3.665,.042,'#999893','metal');
        const uv=decal('return poster',212,291,(c,w,h)=>{
          const bg=c.createLinearGradient(0,0,0,h);
          bg.addColorStop(0,'#1281c5');bg.addColorStop(.43,'#eaf6f4');bg.addColorStop(.82,'#f6f6e9');bg.addColorStop(1,'#ced6d8');
          paintRect(c,bg,0,0,w,h);
          c.fillStyle=cobalt;c.font='700 46px serif';c.fillText('24',19,98);
          c.font='600 18px '+cjk;c.fillText('小时',67,89);
          c.font='700 26px '+cjk;c.fillText('自 助 还 书 机',24,141);
          for(let d of [-1,1])for(let j=0;j<21;j++){
            c.strokeStyle=j%5?'#b8ada0':'#bc755c';
            c.beginPath();c.moveTo(105,239-j*.46);c.quadraticCurveTo(105+35*d,234-j*.96,105+(58+j*1.07)*d,243-1.45*j);c.stroke();
          }
          c.font='500 12px '+cjk;c.fillText('南方科技大学图书馆',72,275);
        });
        atlasPlane(...P(s*.906,.889,-.035),.739,1.015,yaw,uv);
      }
      part(0,.427,-.006,.814,.854,.151,ivory);
      part(0,top-.049,.102,.851,.091,.761,cobalt,'metal');
      part(0,top-.004,.11,.564,.008,.731,'#28292c');
      solid(0,top-.051,.106,.85,.103,.746);
      solid(0,.429,-.002,.813,.858,.191);
      part(0,1.079,-.319,.796,.312,.043,'#212a35');
      solid(0,1.088,-.268,.796,.318,.044);
      part(0,1.392,-.021,.811,.555,.077,ivory);
      solid(0,1.392,-.021,.811,.555,.077);
      part(0,1.79,-.017,.811,.071,.123,metal,'metal');
      part(0,1.29,.014,.295,.239,.022,black);
      part(-.289,1.277,.024,.158,.161,.02,cobalt);
      part(-.289,1.294,.035,.032,.034,.025,metal,'metal');
      label('还书凭条',-.289,1.232,.039,.126,.032,'#f0f2e7',{px:39});
      for(let j=0;j<2;j++)label(j?'还书说明':'归还图书',.285,1.223+j*.128,.04,.139,.077,'#e4edee',{px:46,bg:cobalt});
      label('每次限放一本',0,1.103,.038,.285,.062,'#edf1ec',{px:48,bg:cobalt});
      part(0,1.101,.008,.834,.075,.049,cobalt);
      for(const d of [-1,1]){
        part(.327*d,1.016,-.098,.161,.183,.249,cobalt);
        solid(.327*d,1.022,-.011,.135,.177,.061);
      }
      screen=mediaDisplay('203 · 全天还书机',P(0,1.29,.031),yaw,.271,.193,512,327);
    }
    shadow(x,y,z,1.467,1.059,yaw);
    registerScanner(machine,screen,card);
  }


  function registerScanner(machine,screen,card){
    const {W,P,belt,yaw,counter,top}=machine,centre=W(0,top,0),co=Math.cos(yaw),si=Math.sin(yaw);
    const clock={phase:0,mode:0,age:0,step:0,selected:[],page:0,message:'',sub:'',names:[],total:0,belt};
    const sleeve=card&&new T.Object3D();
    if(sleeve){
      // The printed face of the ID lies in XY. The hand poses sheet objects in XZ.
      sleeve.rotation.x=PI/2;
      sleeve.position.x=.004;
      sleeve.shoulder=V(0,0,0);fabric.bind(sleeve);
      card.add(sleeve);
    }
    const cardItem=card&&{mesh:sleeve,handGuide:sleeve,name:'校园卡',size:[.086,.0016,.054],grasp:{kind:'sheet',two:false}};
    let reader=null;
    function releaseCard(){
      if(reader&&reader.autoCard===cardItem)reader.autoCard=null;
      reader=null;
    }
    function cardReach(p){
      const a=p?.feet;
      return a&&!p.held&&Math.abs(a.y-centre[1]+top)<.48&&
          Math.hypot(a.x-centre[0],a.z-centre[2])<1.16;
    }
    function scanPose(a,camera){
      // The ID approaches at an angle so a thumb can stay on its upper edge
      // without the index finger touching the acrylic face of the reader.
      const u=.268-.098*a,h=1.081+.258*a,v=.487-.362*a;
      card.position.set(...P(u,h,v));
      card.rotation.set(-.531*(1-a),yaw-.508+.076*a,.228*(1-a),'YXZ');
      if(reader&&!cardReach(reader))releaseCard();
      if(reader&&camera){
        const right=V(1,0,0).applyQuaternion(camera.quaternion);
        right.y=0;right.normalize().multiplyScalar(.181);right.y=-.185;
        const s=V(.181,-.185,-.018).applyQuaternion(camera.quaternion);
        const reach=V(.119,-.011,-.019).applyQuaternion(card.quaternion)
                     .add(V(...W(u,h,v))).sub(camera.position).sub(right);
        const l=Math.max(.01,reach.length()),limit=Math.max(0,l-.495);
        const extra=Math.min(.273,limit*limit/(limit+.023));
        sleeve.shoulder.copy(right).sub(s).addScaledVector(reach,extra/l);
      }
    }
    const account=accountBook.account;
    const onTray=()=>accountBook.onTray(centre,co,si,belt);
    const isSame=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
    const paint=()=>terminalFace(screen,clock);
    function set(mode,phase,message='',sub='',list=[]){
      Object.assign(clock,{mode,phase,age:0,message,sub,names:list});
      if(card)card.visible=phase===1;
      if(card?.visible)scanPose(0);else releaseCard();
      paint();
    }
    const home=()=>{
      clock.page=0;clock.selected=[];
      const a=onTray();clock.total=a.length;
      set(belt?1:0,0);return '已返回自助借还首页';
    };
    const issue=(title,tip,msg=tip)=>{
      set(clock.mode,3,title,tip);return msg;
    };
    const status=o=>[o.mesh.name,o.reading.reference?'馆内阅览':o.reading.borrowed?calendar(o.reading.due):o.reading.mark];
    const foreignBook=o=>issue(accountBook.redirect(o),o.mesh.name,o.mesh.name+' · '+accountBook.redirect(o)+'。');
    function choose(mode,player){
      const pick=mode===0||mode===1?onTray():account();
      clock.mode=mode;clock.selected=pick;
      if(mode<2){
        if(!pick.length)return issue('感应区没有图书','一次可叠放五本书','在台前放平视线，按 G 把书放在感应台上。');
        const outside=accountBook.foreign(pick);
        if(outside)return foreignBook(outside);
        if(pick.length>5)return issue('图书太多','请分批办理，每次最多五本');
        const bad=pick.find(o=>mode===0?o.reading.borrowed||o.reading.reference:!o.reading.borrowed);
        if(bad){
          const message=bad.reading.periodical?'期刊请在馆内阅读':bad.reading.reference?'工具书仅供馆内阅览':bad.reading.borrowed?'已经借出，试试续借':'这本书未办理借阅';
          return issue(message,bad.mesh.name,bad.mesh.name+message+'。'+(bad.reading.periodical?'如需临时借阅，请到服务台办理。':''));
        }
        if(mode===1){
          set(mode,2,'请核对归还书目','共 '+pick.length+' 本',pick.map(status));
          return '核对书目后，选择「一键还书」。';
        }
      }
      if(player?.feet){
        const S=player.feet.clone().add(V(.181*Math.cos(player.yaw),player.eye-.185,.181*Math.sin(player.yaw)));
        const wrist=V(.119,-.011,-.019).applyAxisAngle(V(0,1,0),yaw-.432).add(V(...W(.17,1.339,.125)));
        if(!cardReach(player)||wrist.distanceTo(S)>.781)return '向右侧读卡器走近一步，再感应校园卡。';
        reader=player;player.autoCard=cardItem;
      }
      set(mode,1,'请感应读者证','将校园卡靠近右侧读卡器');
      return '已感应校园卡，正在核对书目。';
    }
    function brief(){
      const {mode,selected:a}=clock;
      if(mode===0){
        if(!isSame(a,onTray()))return issue('感应区已变化','请确认书本位置，再次选择借书');
        if(account().length+a.length>20)return issue('达到借阅上限','请先归还一部分图书');
        set(mode,2,'核对借阅信息',a.length+' 本    ·    借期 30 天    ·    在借 '+account().length+' / 20',a.map(status));
      }else if(mode===2){
        const active=account();
        if(!active.length)return issue('当前没有在借图书','用感应台上的图书试试借阅');
        const start=clock.page*4;
        set(mode,active.length>4?2:3,'在借 '+active.length+' / 20 本','书名                                        应还日期',active.slice(start,start+4).map(o=>[o.mesh.name,o.reading.library+'  '+calendar(o.reading.due)]));
      }else if(mode===3){
        const active=account().filter(o=>o.reading.library===accountBook.location);
        const outside=accountBook.foreign(onTray())||(!active.length&&accountBook.foreign(account()));
        if(outside)return foreignBook(outside);
        if(!active.length)return issue('当前没有在借图书','借书后可在此续借');
        const pick=onTray().filter(o=>o.reading.borrowed);
        clock.selected=pick.length?pick:active.slice(0,4);
        set(mode,2,'确认续借图书','从今天起 30 天    ·    总借期上限 60 天',clock.selected.map(status));
      }
    }
    function apply(){
      const {mode,selected:a}=clock;
      if(mode===2){
        clock.page=(clock.page+1)%Math.ceil(Math.max(1,account().length)/4);brief();
        return '借阅清单 · 第 '+(clock.page+1)+' 页';
      }
      if(mode!==3&&!isSame(a,onTray()))return issue('感应区已变化','请放好图书，重新办理');
      if(!a.length)return home();
      if(mode===0){
        if(a.some(o=>o.reading.borrowed||o.reading.reference)||account().length+a.length>20)return issue('借阅记录已更新','请重新核对书目');
        for(const o of a){
          Object.assign(o.reading,{borrowed:true,start:today(),due:today()+30});
          borrowing.history.unshift(['借出',o.mesh.name,today()]);o.label='拿走已借的'+o.mesh.name;
        }
        set(0,3,'借书成功    '+a.length+' 本','请取走图书，右列为应还日期',a.map(status));
        return '借书成功 · '+a[0].mesh.name+(a.length>1?'等 '+a.length+' 本':'')+'，请在 '+calendar(a[0].reading.due)+' 前归还。';
      }
      if(mode===1){
        if(a.some(o=>!o.reading.borrowed))return issue('借阅记录已更新','请重新核对书目');
        for(const o of a)returning(o);
        set(1,3,'归还成功    '+a.length+' 本','请将图书放入移动还书箱',a.map(o=>[o.mesh.name,'已还']));
        return '已归还 '+a.length+' 本。现在可以把书放进旁边的还书箱。';
      }
      if(mode===3){
        if(a.some(o=>!o.reading.borrowed))return issue('借阅记录已更新','请重新核对书目');
        for(const o of a){
          o.reading.due=Math.min(today()+30,o.reading.start+60);
          borrowing.history.unshift(['续借',o.mesh.name,today()]);
        }
        set(3,3,'已续借    '+a.length+' 本','从今天起重算借期',a.map(status));
        return '已续借至 '+calendar(a[0].reading.due)+'。';
      }
    }
    function tap(name,u,h,v,label,phase,action){
      interact.push({pos:W(u,h,v),reach:1.71,reader:counter,key:name,label,
        when:()=>clock.phase===phase,action});
    }
    if(!belt){
      for(let i=0;i<4;i++){
        const u=-.182+.163*(i%2),h=1.493-.163*(i>>1);
        tap(['borrow','return','query','extend'][i],u,h,.067+.106*(1.423-h),
          ['借书 · 感应读者证','还书 · 核对感应台','查询借阅信息','续借图书'][i],0,p=>choose(i,p));
      }
      tap('scanning',.171,1.339,.079,'正在感应校园卡',1,()=>'稍等片刻，屏幕会列出书目。');
      tap('confirm',-.159,1.221,.095,()=>['一键借书','一键还书','翻看在借书目','续借所选图书'][clock.mode],2,apply);
      tap('cancel',.007,1.221,.095,'取消并返回',2,home);
      tap('finish',-.101,1.223,.093,'结束操作',3,home);
    }else{
      tap('accept',0,1.258,.033,'使用全天还书机',0,()=>{
        set(1,1,'请平放一本书','将书放在传送带中间');
        return '把书放在传送带上，再按「完成」。';
      });
      tap('load',0,1.258,.033,'完成 · 送入还书口',1,()=>{
        const a=onTray();
        if(a.length!==1){
          set(1,1,'请平放一本书','每次只放一本，书脊靠近中线');
          return '每次放一本，站到台前后按 G 放书。';
        }
        const outside=accountBook.foreign(a);
        if(outside)return foreignBook(outside);
        const o=a[0];clock.selected=a;clock.from=o.mesh.position.clone();clock.rot=o.mesh.quaternion.clone();
        clock.inside=o.reading.borrowed;
        o.enabled=false;o.body?.setEnabled(false);if(o.shadow)o.shadow.visible=false;
        set(1,2,'正在收书',o.mesh.name);return '正在读取 '+o.mesh.name;
      });
      tap('active',0,1.258,.033,'正在读书标',2,()=>'传送带运行中。');
      tap('ok',0,1.258,.033,'结束全天还书',3,home);
    }
    const orient=new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw);
    const smooth=f=>f*f*(3-2*f);
    const recycle=[];
    const at=(o,point,quaternion)=>{
      o.enabled=true;o.body.setEnabled(true);o.body.setRotation(quaternion,true);o.body.setTranslation(point,true);
      o.body.setLinvel(V(0,0,0),true);o.body.setAngvel(V(0,0,0),true);o.last.copy(point);
      if(o.shadow)o.shadow.visible=true;
    };
    function advance(dt,camera){
      clock.age+=dt;clock.step+=dt;
      if(clock.phase===0&&!belt&&clock.step>.227){
        clock.step=0;
        const n=onTray().length;
        if(clock.total!==n){clock.total=n;paint()}
      }
      const f=clock.age;
      if(clock.phase===1&&!belt){
        const a=smooth(clamp(Math.min(f/.49,(1.24-f)/.39)));
        if(reader&&(!cardReach(reader)||reader.autoCard!==cardItem)){home();return}
        scanPose(a,camera);
        if(f>=1.24)brief();
      }
      if(clock.phase===2&&belt){
        const o=clock.selected[0],entered=clock.inside;
        const g=smooth(clamp(entered?f/1.76:Math.min(f/1.02,(2.17-f)/.79)));
        const target=V(...W(0,top+.0175,entered?-.297:-.054));
        o.mesh.position.copy(clock.from).lerp(target,g);
        o.mesh.quaternion.copy(clock.rot).slerp(orient,g);
        if(entered&&f>=1.76){
          returning(o);takeOffBelt(o);recycle.push({o,wait:8.52});
          set(1,3,'归还成功',o.mesh.name);
        }else if(!entered&&f>=2.17){
          at(o,clock.from,clock.rot);
          set(1,3,'未借出，已退回','请取走图书');
        }
      }
      if(clock.phase===3&&clock.age>11.6||clock.phase>0&&clock.age>47)home();
      for(let j=recycle.length-1;j>=0;j--){
        const r=recycle[j];r.wait-=dt;
        if(r.wait<0){backInSection(r.o);recycle.splice(j,1)}
      }
    }
    Object.assign(machine,{clock,onTray,account,advance});
    mediaTicks.push(advance);
    paint();
  }


  function connectTrays(){
    accountBook.connectTrays(counters);
  }

  function bookCart(x,y,z,yaw){
    const p=(u,h,v)=>{const [a,b]=local(x,z,yaw,u,v);return [a,y+h,b]};
    const ivory='#dfded3',steel='#a7acac',blue='#24657a';
    const rod=(A,B,d=.013)=>bar(p(...A),p(...B),d,'metal',steel,9);
    for(const s of [-1,1]){
      for(const v of [-.243,.243]){
        const centre=p(.288*s,.067,v);
        stamp('cyl12','inside','#272a2f',...centre,.062,.031,.062,yaw,0,PI/2);
        stamp('cyl12','metal',steel,...centre,.038,.043,.038,yaw,0,PI/2);
        rod([s*.286,.071,v],[s*.286,.159,v],.019);
        rod([s*.309,.158,v],[s*.309,.898,v]);
      }
      rod([.309*s,.897,-.241],[.309*s,.897,.241]);
      box(...p(s*.31,.562,0),.018,.631,.458,'metal',ivory,yaw);
      collider(...p(s*.31,.564,0),.018,.637,.48,yaw);
    }
    box(...p(0,.49,-.246),.643,.717,.022,'metal',ivory,yaw,true);
    for(const h of [.182,.452,.703]){
      box(...p(0,h,0),.635,.033,.559,'metal',ivory,yaw);
      box(...p(0,h+.017,0),.584,.004,.515,'carpet','#5e6664',yaw);
      box(...p(0,h,.28),.623,.03,.01,'metal',blue,yaw);
    }
    collider(...p(0,.445,0),.637,.554,.562,yaw);
    textAt('移动还书箱',...p(0,.587,.281),.572,.182,yaw,'#f7f9f6',{bg:blue,sub:'BOOK RETURN',px:67});
    box(...p(0,.585,.263),.605,.201,.024,'metal',ivory,yaw);
    const q=p(0,.729,0),a=world(q),cx=Math.cos(yaw),sx=Math.sin(yaw);
    const items=()=>accountBook.allBooks().filter(o=>{
      if(!o.reading||o.enabled===false||!o.body?.isEnabled())return false;
      const r=o.body.translation(),x=r.x-a[0],z=r.z-a[2];
      return Math.abs(x*cx-z*sx)<.311&&Math.abs(z*cx+x*sx)<.26&&r.y>a[1]-.018&&r.y<a[1]+.183;
    });
    interact.push({pos:world(p(0,.58,.291)),reach:1.63,returnCart:true,label:'查看移动还书箱',
      action:()=>{
        const list=items(),outside=accountBook.foreign(list);
        if(outside)return outside.mesh.name+' · '+accountBook.redirect(outside)+'。';
        if(list.some(o=>o.reading.borrowed))return '箱内有未办理归还的书，请先在自助借还机上还书。';
        if(list.length)return list.map(o=>o.mesh.name).join('、')+' 已放入还书箱，等待上架。';
        return '办理归还后，在还书箱前按 G 放书。';
      }});
    shadow(x,y,z,1.23,1.11,yaw);
  }

  // A separate root keeps the visitor's copy when leaving a building.
  const loose=new T.Group(),toys=[];
  loose.name='琳恩图书馆 · 可取阅图书';
  const fabric=tailor({T,canvas,map,standard,loose});
  const bindery=bookbind({T,fabric,canvas,map,standard,world,loose,toys,location:'琳恩'});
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
  function populateBooks() {
    movableBook(-5.571,.99,7.735,-.281,1);
    movableBook(-4.67,.48,-.91,.287,2);
    movableBook(2.46,F2+.757,14.31,.17,5);
    movableBook(4.903,F3+.754,-15.77,-.395,9);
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

  // Graphics are drawn on a private sheet in the local typefaces. A plain
  // coffee branch stands in for the emblem on the round illuminated sign.
  const coffeeArt={};
  function coffeeGraphics(){
    const W=2048,H=1024,c=canvas(W,H);
    function region(id,x,y,w,h,draw){
      const l=(x+.41)/W,r=(x+w-.41)/W,lo=1-(y+h-.41)/H,hi=1-(y+.41)/H;
      coffeeArt[id]=[[l,lo],[r,lo],[r,hi],[l,hi]];
      if(!c)return;
      c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();draw(w,h);c.restore();
    }
    function txt(str,x,y,h,col,w=2000,bold=500,align='center',font=cjk){
      c.fillStyle=col;c.font=bold+' '+h+'px '+font;c.textAlign=align;c.textBaseline='middle';
      c.fillText(str,x,y,w);
    }
    function ellipse(x,y,a,b,t,col){
      c.beginPath();c.ellipse(x,y,a,b,t,0,TAU);c.fillStyle=col;c.fill();
    }
    function bean(x,y,n,t='#ddb985',shade='#704f31',a=-.456){
      c.save();c.translate(x,y);c.rotate(a);ellipse(0,0,11*n,16*n,0,t);
      c.strokeStyle=shade;c.lineWidth=1.76*n;c.beginPath();c.moveTo(0,-16*n);
      c.bezierCurveTo(7*n,-3*n,-7*n,3*n,0,16*n);c.stroke();c.restore();
    }
    function drink(x,y,rad,h,bg,top,dark='#694533'){
      ellipse(x+rad*.32,y+h,rad*1.067,rad*.26,0,'#291b3633');
      const grad=c.createLinearGradient(x-rad,0,x+rad,0);
      grad.addColorStop(0,dark);grad.addColorStop(.42,bg);grad.addColorStop(.77,bg);grad.addColorStop(1,dark);
      c.fillStyle=grad;c.beginPath();c.moveTo(x-rad,y);c.lineTo(x+rad,y);
      c.lineTo(x+.698*rad,y+h);c.quadraticCurveTo(x,y+h+.28*rad,x-.698*rad,y+h);c.closePath();c.fill();
      ellipse(x,y,rad,.245*rad,0,'#fff3da');ellipse(x,y,.958*rad,.196*rad,0,top);
      dot(c,'#184f40',x,y+h*.423,rad*.365);bean(x,y+h*.42,rad*.016,'#ffffff','#285945');
    }
    region('letters',4,4,1268,112,(w,h)=>{
      c.font='900 96px Arial,sans-serif';
      const letters='STARBUCKS COFFEE',gap=10;
      const widths=[...letters].map(k=>c.measureText(k).width);
      let u=8;c.scale(1252/(widths.reduce((a,b)=>a+b,0)+gap*(letters.length-1)),1);
      [...letters].forEach((k,j)=>{txt(k,u,h*.522,99,'#ffffff',131,900,'left','Arial,sans-serif');u+=widths[j]+gap;});
    });
    region('seal',1284,3,227,227,()=>{
      dot(c,'#113f34',113.5,113.5,113.5);
      dot(c,'#f8efd8',113.5,113.5,104.3);
      dot(c,'#006852',113.5,113.5,99.2);
      for(let i=0;i<9;i++){
        const a=TAU*i/9;
        c.save();c.translate(113.5,113.5);c.rotate(a);
        ellipse(-9,71,7,21,-.48,'#f9f6e9');
        ellipse(9,71,7,21,.48,'#f9f6e9');c.restore();
      }
      bean(113.5,113.5,2.95,'#faf6e9','#006852',.485);
    });
    region('menu',4,124,1268,342,(w,h)=>{
      const grad=c.createLinearGradient(0,0,w,h);
      grad.addColorStop(0,'#692d2b');grad.addColorStop(.6,'#944840');grad.addColorStop(1,'#7f392e');
      paintRect(c,grad,0,0,w,h);
      for(let i=0;i<538;i++)dot(c,random()<.45?'#ffebb415':'#34181015',rand(0,w),rand(0,h),rand(.4,2.4));
      const columns=[
        ['浓缩咖啡','E S P R E S S O',['馥芮白','Flat White'],['拿铁','Caffè Latte'],['美式咖啡','Caffè Americano'],['卡布奇诺','Cappuccino']],
        ['经典风味','F A V O U R I T E S',['焦糖玛奇朵','Caramel Macchiato'],['摩卡','Caffè Mocha'],['香草拿铁','Vanilla Latte'],['冷萃咖啡','Cold Brew']],
        ['茶与果饮','T E A   &   F R U I T',['抹茶拿铁','Matcha Latte'],['冰摇红莓黑加仑茶','Iced Berry Tea'],['冰摇柠檬茶','Iced Lemon Tea'],['伯爵红茶','Earl Grey Tea']]];
      columns.forEach(([title,en,...items],j)=>{
        const x=j*306;
        paintRect(c,'#4d2822',x,0,7,h);txt(title,x+25,33,25,'#ffefca',238,700,'left');
        txt(en,x+25,59,14,'#e4b29a',244,500,'left');line(c,'#bf7865',x+25,80,x+284,80);
        items.forEach(([a,b],i)=>{
          txt(a,x+25,106+i*56,18,'#fff3dd',239,600,'left');
          txt(b,x+25,132+i*56,14,'#eac0ac',239,400,'left');
        });
      });
      paintRect(c,'#532720',919,0,8,h);
      drink(1031,101,59,132,'#eca970','#e9d4b1');
      drink(1154,80,57,151,'#ca6277','#8d2345','#77213a');
      txt('咖啡与茶',1097,287,24,'#ffe7bf',246,700);
      txt('COFFEE  ·  TEA',1097,314,12,'#e9c0a9',213,600);
    });
    region('board',1520,4,301,441,(w,h)=>{
      const grad=c.createLinearGradient(0,0,w,h);
      grad.addColorStop(0,'#77375d');grad.addColorStop(.68,'#c25c8a');grad.addColorStop(1,'#e07768');
      paintRect(c,grad,0,0,w,h);
      for(let j=0;j<37;j++)ellipse(rand(0,w),rand(42,h),rand(4,9),rand(8,27),rand(0,PI),'#ebc09839');
      txt('午 后 果 香',151,55,33,'#fff5c3',262,700);txt('A BERRY AFTERNOON',149,97,17,'#f6eac6',261,600);
      drink(198,159,56,157,'#893248','#ab7a91','#381422');
      drink(104,204,54,134,'#f2bdb9','#ef766d','#91254d');
      line(c,'#fcdfbb',31,378,268,378,2);
      txt('茶  ·  咖啡  ·  轻食',149,405,18,'#ffe7ca',261,600);
    });
    region('window',1827,4,212,439,(w,h)=>{
      txt('新鲜研磨',106,143,33,'#fffde9',183,500);
      line(c,'#fff4e0',22,186,190,186,2);
      txt('NOW',106,251,94,'#fffde9',188,500);
      txt('COFFEE  ·  TEA',106,323,18,'#fffde9',164,500);
      dot(c,'#fffaeb',106,377,7);
    });
    region('order',1286,239,221,218,(w,h)=>{
      paintRect(c,'#2f5748',0,0,w,h);paintRect(c,'#f5ebd2',0,0,w,28);
      txt('点  单    ORDER',w*.5,14,13,'#284b3e',180,700);
      drink(w*.5,60,31,73,'#dda871','#f1d59a');
      txt('咖啡拿铁',w*.5,168,20,'#fff4df',153,600);
      txt('Caffè Latte',w*.5,196,13,'#d8d0bf',160,500);
    });
    const words=[['点单','ORDER'],['取餐','PICK UP'],['归还托盘','RETURN'],['拿铁','LATTE'],['红莓茶','BERRY TEA'],['可颂','CROISSANT'],['燕麦曲奇','OAT COOKIE'],['三明治','SANDWICH']];
    words.forEach(([word,en],k)=>region(en,4+k*254,475,241,107,(w,h)=>{
      paintRect(c,'#233c35',0,0,w,h);txt(word,w*.5,h*.34,32,'#f6ebda',w*.9,600);
      txt(en,w*.5,h*.78,19,'#ebd7ac',w*.92,500);
    }));
    const roasts=['浅烘焙','中度烘焙','深度烘焙'];
    roasts.forEach((name,i)=>region('bag'+i,4+i*172,592,163,229,(w,h)=>{
      paintRect(c,['#e9d3a6','#855334','#42362d'][i],0,0,w,h);
      const ink=i?'#fbefcb':'#614826';
      txt(name,w*.5,31,18,ink,145,600);
      bean(w*.5,106,2.6,ink,i?'#835431':'#f5d7a7');
      txt('咖 啡 豆',w*.5,175,18,ink,136,500);
      txt('WHOLE BEAN',w*.5,207,12,ink,136,500);
    }));
    region('sleeve',4,832,333,165,(w,h)=>{
      paintRect(c,'#c0965e',0,0,w,h);
      for(let i=0;i<66;i++)paintRect(c,'#64360f23',i*w/66,0,1.58,h);
      const t=()=>{let a=6132899;return ()=>((a=(Math.imul(a,1664525)+1013904223)>>>0)*2.3283064365386963e-10)};
      const noise=t();
      for(let i=0;i<1887;i++)paintRect(c,i%5?'#61371413':'#ffe9c823',w*noise(),h*noise(),noise()*.74+.16,noise()*1.83+.239);
      bean(w*.5,h*.5,3.62,'#654a2e','#e1b887',.5);
    });
    region('label',351,831,158,184,(w,h)=>{
      paintRect(c,'#faf7ef',0,0,w,h);txt('0122',w*.5,23,29,'#202925',135,700);
      txt('红莓茶',w*.5,64,20,'#1b2824',135,600);txt('少冰',w*.5,97,18,'#1b2824',135,500);
      for(let i=18;i<140;i+=rand(2,6))paintRect(c,'#1b2824',i,128,rand(1,3),26);
    });
    region('art',519,591,1523,424,(w,h)=>{
      paintRect(c,'#cfaa79',0,0,w,h);
      for(let j=0;j<8;j++){
        c.fillStyle=['#e0cd9e','#e2c786','#c49b64','#b37746','#965b35','#72452a','#546047','#234338'][j];
        c.beginPath();c.moveTo(0,h);
        for(let k=0;k<=w;k+=4)c.lineTo(k,127+j*29+42*Math.sin(k*.0077-j*.753)+27*Math.sin(k*.0153-j*.631)+19*Math.sin(k*.0033+j*.613));
        c.lineTo(w,h);c.closePath();c.fill();
      }
      for(let i=0;i<28;i++){
        const x=rand(40,1437),y=rand(162,372),l=rand(42,146);
        line(c,'#42391c',x,y,x+.159*l,y-l,3.4);
        for(let j=1;j<6;j++){
          const branch=[x+(6-j)*l*.026,y-(6-j)*l*.164];
          for(let side of [-1,1])ellipse(branch[0]+side*l*.133,branch[1]-.093*l,l*.187,.045*l,-side*.561,pick(['#24443c','#284332','#746130','#596835','#4a5d36']));
        }
        for(let j=0;j<5;j++)dot(c,j%2?'#9a3027':'#b44532',x+l*rand(.026,.186),y-l*rand(.219,.508),6.7);
      }
      txt('咖啡生长的地方',319,52,31,'#4c3622',452,600);
      txt('THE COFFEE BELT',318,88,17,'#523c28',296,600);
    });
    const tex=map(c);
    const settings={map:tex,side:T.FrontSide,roughness:.588,alphaTest:.425};
    standard('coffeePrint',settings,.214,.38);
    standard('coffeeSign',settings,.412,1.536);
    standard('coffeeGlow',{roughness:.388},2.12,5.871);
  }
  function coffeePrint(id,x,y,z,w,h,yaw=0,lit=false,col='#ffffff'){
    atlasPlane(x,y,z,w,h,yaw,coffeeArt[id],col,lit?'coffeeSign':'coffeePrint');
  }

  // Lynn Library, room 0122. The door head, frame, bridge landing and
  // grille are fitted to the view on p.55 of the 2022 Zhicheng guide.
  const staff=[];
  let serviceClock=null;
  function cafeEntrance(){
    const x=-19.7,z=-20.02,h=PI/2,w=z-north(x);
    const plan=(u,v=0)=>[x+v,z-u];
    const pt=(u,y,v=0)=>[x+v,y,z-u];
    const brick=(a,b,low,high,d,depth,key,col,solid=false)=>{
      box(x+d,(low+high)/2,z-(a+b)/2,b-a,high-low,depth,key,col,h,solid);
    };
    const cladding=(a,b,lo,hi)=>wall(plan(a),plan(b),lo,hi,.224,'panel','#b97c5c',true);
    const dark='#4d4139',gold='#a67e51',tan='#817263';
    const t=3.846,u=8.61;
    cladding(0,w,t,4.103);
    cladding(0,3.124,4.103,7.739);cladding(7.064,w,4.103,7.739);
    cladding(0,w,7.739,8.443);
    cladding(u,w,.004,t);
    glassPartition(plan(3.124,-.028),plan(7.064,-.028),4.104,7.739,
      {key:'courtGlass',col:'#556665',spacing:.788,steelCol:'#776e65',thick:.062});
    for(let j=0;j<5;j++){
      const a=3.514+j*.788;
      brick(a-.026,a+.026,4.103,7.728,.057,.054,'metal','#b0ada1');
      for(let i=0;i<7;i++){
        const y=4.35+.442*i+(j%2)*.201;
        const side=(j+i)%2?1:-1;
        beam(pt(a,y,.064),pt(a+side*.362,y+.367,.064),.038,.044,'metal','#b9b5a9');
        beam(pt(a+side*.265,y+.274,.064),pt(a+side*.265,y+.549,.064),.031,.043,'metal','#adaba3');
      }
    }
    for(const a of [3.162,3.96,4.732,5.53,6.295,7.027])brick(a-.019,a+.019,4.092,7.742,.083,.03,'metal','#b4b0a6');
    for(const [a,b] of [[0,3.104],[7.087,w]])for(let y=4.565;y<7.634;y+=1.031){
      brick(a,b,y,y+.011,.113,.011,'metal','#80644c');
    }
    // Recessed oak service door at the left edge, then the cafe window.
    brick(0,1.836,.005,3.799,-.132,.121,'inside','#3a302c',true);
    brick(.088,1.745,.021,2.72,-.059,.037,'oak','#a97c4d');
    brick(.843,.863,.121,2.72,-.032,.036,'metal','#6a5745');
    for(let a of [.703,.963])brick(a,a+.042,.775,1.309,.003,.062,'metal','#534331');
    for(let j=0;j<18;j++)brick(.119,1.719,2.79+j*.051,2.805+j*.051,-.036,.096,'metal','#5d554b');
    brick(.006,1.814,3.739,3.847,.014,.174,'panel','#b17b60',true);
    brick(1.831,u,2.857,t,.014,.32,'inside','#5d5147',true);
    brick(1.831,2.781,0,2.86,.014,.325,'inside','#55483d',true);
    brick(8.296,u,0,2.86,.019,.332,'inside','#5b5149',true);
    brick(1.815,1.961,0,t,.088,.327,'metal',gold);
    brick(8.533,8.627,.004,t,.088,.367,'metal',gold);
    brick(1.932,8.554,3.756,t,.121,.226,'metal','#957756');
    brick(1.916,1.961,.074,3.809,.257,.018,'coffeeGlow','#ffc848');
    brick(1.945,8.554,3.773,3.808,.244,.021,'coffeeGlow','#ffd369');
    brick(8.519,8.549,.061,3.789,.278,.016,'coffeeGlow','#ffd89a');
    brick(2.739,8.327,2.827,2.889,.132,.341,'metal','#83643d');
    brick(2.759,8.279,2.812,2.831,.251,.056,'cove','#ffda9f');
    const cut=6.406,L=cut-.591,R=cut+.591;
    const framing={key:'glass',col:'#839694',steelCol:'#524635',spacing:1.12,thick:.066,kick:.103};
    glassPartition(plan(2.761),plan(L),.012,2.82,framing);
    glassPartition(plan(R),plan(8.291),.012,2.82,{...framing,spacing:1.8});
    glassPartition(plan(L),plan(R),2.449,2.82,{...framing,solid:false,kick:.038});
    brick(L-.055,L+.035,.002,2.502,.032,.183,'metal',dark);
    brick(R-.035,R+.055,.002,2.501,.032,.183,'metal',dark);
    brick(L,R,2.415,2.498,.053,.203,'metal',dark);
    brick(L,R,.008,.021,.036,.271,'metal','#a6a6a2');
    hingePair(plan(L+.032,.016),plan(R-.032,.016),.018,2.396,'星巴克咖啡',{single:true,side:-1,angle:PI*.481});
    brick(R+.037,7.614,0,2.822,.056,.242,'metal','#685440',true);
    for(let a of [R+.071,7.588,8.284])brick(a-.014,a+.014,.043,2.826,.204,.029,'coffeeGlow','#ffdfaa');
    brick(R+.061,7.611,2.76,2.797,.198,.071,'cove','#ffd290');
    brick(cut-.245,cut+.245,2.664,2.797,-.138,.082,'light','#306e4b');
    textAt('安全出口',x-.182,2.731,z-cut,.416,.096,-h,'#e1ffc8',{px:19});
    // Raised type and an independently lit disc, proportioned in metres.
    const name=(v,y,ink,lit)=>coffeePrint('letters',x+v,y,z-4.654,3.664,.346,h,lit,ink);
    for(const q of [.192,.212,.231])name(q,3.048,'#2e2826',false);
    name(.257,3.062,'#fdfcfd',true);
    for(const [off,r,d,col] of [[.221,.419,.106,'#22362a'],[.286,.411,.031,'#245143']]){
      stamp('cyl36','metal',col,x+off,3.393,z-7.403,r,d,r,0,0,-h);
    }
    coffeePrint('seal',x+.304,3.394,z-7.403,.818,.818,h,true,'#fafbf8');
    coffeePrint('window',x+.045,1.591,z-4.42,.735,1.334,h);
    coffeePrint('board',x+.047,1.491,z-3.351,.561,.883,h);
    coffeePrint('board',x-.047,1.491,z-3.351,.561,.883,-h);
    // An A-frame and small outdoor tables leave the bridge landing free.
    const bx=-18.146,bz=-21.108,byaw=1.953;
    const A=(dx,dy,dz)=>to3(local(bx,bz,byaw,dx,dz),dy);
    for(const dir of [-1,1]){
      for(const side of [-1,1]){
        beam(A(side*.392,.016,dir*.315),A(side*.392,1.046,.011*dir),.044,.048,'metal','#4c3c30');
      }
      const a=A(-.37,.11,dir*.289),b=A(.37,.11,dir*.289),c=A(.37,1.011,dir*.03),d=A(-.37,1.011,dir*.03);
      quad('coffeePrint','#fbf4e8',...(dir>0?[a,b,c,d]:[b,a,d,c]),coffeeArt.board);
    }
    bar(A(-.428,1.058,0),A(.428,1.058,0),.027,'metal','#644834');
    collider(bx,.528,bz,.781,1.056,.438,byaw);shadow(bx,.016,bz,.968,.804,byaw);
    // The last section of the raised approach widens into a short return.
    const a=[-17.31,-27.455],b=[-17.678,-25.11],n=left(unit(a,b));
    flagRailing(a,b,.012,.012,1.035);
    for(let j=0;j<3;j++){
      const p=mix2(a,b,j*.5),q=offset(p,n,-.086);
      cylinder(q[0],.421,q[1],.021,.794,'metal','#9a9a91',false,9);
    }
    bar(to3(offset(a,n,-.086),.811),to3(offset(b,n,-.086),.811),.0254,'metal','#9c9d9a',11);
    for(let i=0;i<19;i++){
      const h=.126+i*.052;
      beam(to3(a,h),to3(b,h),.009,.037,'metal','#adada5');
    }
    for(let i=0;i<45;i++){
      const p=mix2(a,b,i/44);
      box(p[0],.57,p[1],.008,.94,.044,'metal','#a9ada8',rot(a,b));
    }
    // Reddish deck boards run from the footbridge to the corner of the cafe.
    flat([[-17.315,-27.446],[-12.461,-26.644],[-13.399,-20.585],[-18.038,-20.903]],.008,'boardwalk','#97543d');
    const gutter=[[-19.452,-24.74],[-17.779,-24.56],[-17.758,-21.841],[-19.452,-21.841]];
    flat(gutter,.014,'tiles','#968876');
    for(let i=0;i<26;i++)box(-17.737,.018,-24.513+.107*i,.186,.021,.087,'metal',i%2?'#4b483e':'#b5b4ac',-.079);
    // A small sign box and a public AED cabinet on the corridor wall.
    box(-19.506,1.42,-17.928,.223,.782,.564,'metal','#efefdc',0,true);
    box(-19.389,1.42,-17.928,.024,.618,.472,'glass','#a8bec1');
    box(-19.388,1.386,-17.929,.025,.337,.352,'inside','#869749');
    textAt('AED',-19.371,1.719,-17.928,.336,.109,h,'#ffffff',{bg:'#278046',px:32});
    textAt('＋',-19.37,1.394,-17.928,.142,.15,h,'#ffffff',{px:21});
    spawn('琳恩图书馆 · 咖啡店门前',[-15.477,1.658,-22.763],[-19.78,1.631,-25.849]);
  }

  function coffeeHouse(){
    const save=seed;seed=4150122;
    coffeeGraphics();
    standard('cove',{roughness:.733},2.77,6.154);
    coffeeMaterials();coffeeBarSurfaces();
    standard('enamel',{roughness:.242,metalness:.057},.156,.298);
    standard('bronze',{roughness:.316,metalness:.586},.179,.245);
    standard('matte',{roughness:.847},.21,.385);
    standard('loaf',{roughness:.729},.18,.358);
    inZone('structure',cafeEntrance);
    coffeeRoom();coffeeTables();coffeeCounter();
    inZone('cafeSmall',coffeeDetails);
    seed=save;
  }
  function coffeeRoom(){
    const sand='#d7c9ac',oak='#c29a72',bronze='#7e613b';
    // Extend the public service core around the return of the existing stairs.
    box(-30.362,1.934,-18.186,10.213,3.851,3.392,'inside','#c6b699',0,true);
    wall([west(-20.02)+.647,-20.02],[-31.12,-20.02],.003,3.923,.187,'inside',sand,true,{trim:true});
    wall([-25.19,-20.02],[-25.19,-21.838],.009,3.961,.152,'inside',sand);
    wall([-21.932,-21.838],[-21.932,-20.02],.003,3.96,.145,'inside',sand);
    wall([-21.923,-20.02],[-19.7,-20.02],.003,3.962,.164,'inside',sand);
    wall([-31.256,-21.824],[-21.765,-21.824],.013,3.956,.146,'inside',sand);
    wall([-31.286,-21.902],[-31.286,-19.952],.009,3.956,.145,'oak','#b68d63');
    wall([-31.207,-20.02],[-25.19,-20.02],.013,3.964,.143,'inside',sand);
    for(const [x,z,label] of [[-33.229,-16.39,'卫生间'],[-30.868,-16.39,'卫生间'],[-27.841,-16.39,'设备间']]){
      box(x,1.136,z+.106,1.175,2.248,.11,'oak','#976846');
      box(x-.365,1.031,z+.192,.043,.417,.051,'metal','#b9ad9f');
      textAt(label,x,1.652,z+.172,.497,.161,0,'#fff9e1',{bg:'#675b44',px:27});
    }
    box(-20.98,1.947,-17.93,1.501,3.89,3.62,'inside',sand);
    roundColumn(-20.413,-27.779,.007,3.963,.311,'inside','#e2dfca');
    const floor=[...arc(north,NW+.627,-19.847).map(([x,z])=>[x,z+.501]),[-19.829,-20.034],[west(-20.103)+.473,-20.103]];
    flat(floor,3.375,'inside','#e8dfcb',[],false,true);
    // Continuous recessed trough, then individual downlights. Shadowed
    // trims sit higher than the warm diffusers to preserve the bevel.
    const inner=[...arc(north,-32.366,-20.784).map(p=>plus(p,[0,1.306])),[-20.784,-22.241],[-33.999,-22.241]];
    slab(inner,3.614,.139,'inside','#efe6dc','inside','#f4efe3',[],false,'inside','#ded2af');
    for(let j=0;j<inner.length;j++){
      const a=inner[j],b=inner[(j+1)%inner.length];
      strip(a,b,3.254,3.363,.126,'inside','#dfd2be');
      strip(a,b,3.248,3.257,.057,'cove','#f7d393');
    }
    for(let x=-33.124;x<-20.251;x+=1.832){
      const lo=north(x)+1.592;
      const hi=x<-31.45?-21.645:-22.414;
      const N=Math.max(3,Math.ceil((hi-lo)/1.699));
      for(let j=0;j<N;j++){
        const z=lerp(lo,hi,j/(N-1));
        const x1=x+(j%2?.052:0);
        cylinder(x1,3.349,z,.106,.047,'metal','#ad9c87',false,12);
        cylinder(x1,3.317,z,.085,.014,'inside','#544f47',false,13);
        cylinder(x1,3.306,z,.063,.012,'cove','#ffe5be',false,12);
      }
    }
    // Slim timber lining and stainless returns under the existing punched facade.
    for(const arc0 of [arc(north,NW,-19.72),[[west(-20.107),-20.107],[NW,north(NW)]]]){
      for(let j=1;j<arc0.length;j++){
        const a=arc0[j-1],b=arc0[j],n=left(unit(a,b)),l=offset(a,n,.647),r=offset(b,n,.647);
        strip(l,r,.018,.332,.162,'coffeeOak','#82664a');
        strip(l,r,.319,.386,.416,'coffeeOak','#c99e67');
        strip(l,r,2.976,3.354,.246,'inside','#d2c4a8');
        strip(l,r,2.945,2.984,.291,'bronze',bronze);
      }
    }
    // Slatted wall and mural on the opposite side of the room.
    for(let i=0;i<44;i++){
      const x=-35.82+i*.1067;
      box(x,1.687,-20.159,.094,3.308,.136,'coffeeOak',tint(oak,rand(.865,1.073)));
    }
    box(-33.702,1.988,-20.238,3.898,1.286,.114,'bronze','#5f442c');
    coffeePrint('art',-33.702,1.989,-20.304,3.813,1.221,PI);
    box(-33.698,2.807,-20.313,3.613,.038,.093,'cove','#ffda9d');
    // A continuous bench against the wall and two small timber tables.
    box(-33.7,.228,-20.706,3.765,.435,.789,'coffeeOak','#965e35',0,true);
    box(-33.7,.451,-20.772,3.786,.128,.69,'matte','#926140');
    box(-33.7,.883,-20.413,3.8,.799,.178,'matte','#af7850',0,true,-.169);
    for(let i=0;i<18;i++)box(-35.442+i*.205,.932,-20.506,.013,.633,.021,'matte','#b48362',0,false,-.166);
    for(const x of [-34.59,-32.785]){
      cafeTable(x,-21.688,.373);
      seatMarker(x,.51,-20.825,0,'坐在咖啡店卡座里',0);
      cafeChair(x,-22.371,PI);
    }
    // Service shelving tucked beside the entrance.
    box(-21.11,1.553,-20.242,1.425,3.069,.274,'coffeeOak','#937350',0,true);
    for(let j=0;j<4;j++){
      const h=.662+j*.539;
      box(-21.11,h,-20.496,1.441,.073,.465,'coffeeOak','#b88352');
      box(-21.11,h-.062,-20.642,1.32,.032,.023,'cove','#ffce8a');
      for(let k=0;k<5;k++){
        const x=-21.591+.257*k;
        if(j%2===0)coffeeBag(x,h+.036,-20.608,PI,(k+j)%3);
        else chinaMug(x,h+.038,-20.605,k%2?'#eddfc3':'#355541',k%2?PI:0);
      }
    }
    for(let s of [-1,1])box(-21.11+.721*s,1.531,-20.459,.054,2.904,.476,'coffeeOak','#835b3c');
    box(-21.107,2.781,-20.496,1.501,.084,.535,'coffeeOak','#b6824a');
    // Interior entrance mat stops at the door leaf; the approach stays flush.
    flat(rect(-21.25,-27.348,-19.797,-25.559),.014,'carpet','#474a42');
    for(let k=0;k<23;k++)box(-21.205+.061*k,.0175,-26.454,.014,.006,1.774,'matte','#555348');
  }
  function cafeTable(x,z,r=.454,y=.716){
    postures.round(x,z,r,y-.0325,y+.036);
    const h=y+.039;
    cylinder(x,y,z,r,.065,'coffeeOak','#8d562b',false,28);
    cylinder(x,y+.033,z,r-.014,.006,'coffeeOak','#c29058',false,28);
    cylinder(x,y-.044,z,.156,.063,'metal','#2d302d',false,16);
    cylinder(x,(y-.062)*.5,z,.041,y-.061,'metal','#303331',false,10);
    cylinder(x,.034,z,.269,.039,'metal','#484a43',false,20);
    cylinder(x,.016,z,.244,.018,'matte','#282a25',false,16);
    shadow(x,.009,z,1.021,1.021);
    const pts=Array.from({length:10},(_,j)=>[x+r*Math.cos(TAU*j/10),z+r*Math.sin(TAU*j/10)]);
    // Smooth cylindrical tabletops prevent a placed cup catching on the
    // radial seams of the low-detail apron collider.
    physicsBlock(pts,.016,h-.077);
    colliders.push({center:world([x,h-.0385,z]),cylinder:[.077,r],quaternion:new T.Quaternion(),friction:.469,restitution:.024});
    return h;
  }
  function cafeChair(x,z,yaw,patio=false){
    const label=patio?'坐在咖啡店门外':'坐在咖啡桌旁',m=patio?'metal':'coffeeOak';
    const trim=patio?'#948e84':'#805438',cloth=patio?'#8e867f':pick(['#a69779','#b4a990','#9a8866']);
    const q=(u,y,v)=>to3(local(x,z,yaw,u,v),y);
    const f=(u,y,v,w,h,d,key,tone,pitch=0)=>{
      const p=q(u,y,v);box(p[0],y,p[2],w,h,d,key,tone,yaw,false,pitch);
    };
    f(0,.408,0,.455,.057,.445,m,trim);
    f(0,.449,-.018,.45,.053,.417,'woven',cloth);
    for(let s of [-1,1])for(let t of [-1,1]){
      beam(q(.215*s,.021,.209*t),q(.173*s,.418,.174*t),.033,.031,m,trim);
      cylinder(...q(.215*s,.018,.209*t),.021,.023,'matte','#433e36',false,6);
    }
    for(let s of [-1,1]){
      beam(q(.195*s,.413,.177),q(.207*s,.852,.243),.035,.034,m,trim);
      if(patio)beam(q(.2*s,.659,.224),q(.2*s,.659,-.161),.032,.041,m,trim);
    }
    if(patio){
      for(let i=0;i<7;i++)f(0,.539+i*.043,.18+i*.01,.424,.034,.035,'matte',cloth,.136);
    }else{
      f(0,.708,.209,.421,.237,.059,'woven',cloth,.148);
      f(0,.828,.231,.454,.035,.06,m,trim,.148);
    }
    collider(x,.432,z,.443,.827,.446,yaw);shadow(x,.012,z,.82,.824,yaw);
    seatMarker(x,.475,z,yaw,label,0);
  }
  function coffeeTables(){
    // The photographed round timber tables have side chairs. Keep a clear
    // aisle in the middle so the pastry case and both pickup points are usable.
    for(const [x,z,r,angles] of [
      [-32.792,-25.231,.423,[0,PI]],[-31.766,-28.44,.547,[.231,1.778,3.368,4.936]],
      [-29.122,-29.332,.427,[.43,3.584]],[-26.44,-28.646,.412,[-.135,2.991]],
      [-23.864,-28.067,.409,[-.246,2.887]],[-21.809,-27.829,.412,[-1.32,1.821]],
      [-30.172,-25.747,.49,[-.316,1.269,2.831,4.396]]
    ]){
      cafeTable(x,z,r);
      for(let a of angles)cafeChair(x+Math.sin(a)*(r+.268),z+Math.cos(a)*(r+.268),a);
    }
    for(let z of [-22.134,-23.708]){
      cafeTable(-18.909,z,.315);
      for(const side of [-1,1])cafeChair(-18.909,z+side*.531,side>0?0:PI,true);
    }
    spawn('琳恩图书馆 · 咖啡店',[-29.123,1.659,-27.382],[-23.635,1.173,-23.892]);
  }

  function coffeeCounter(){
    const walnut='#805331',trim='#aa855d',stone='#d7c7ab',depth=.891,barZ=-24.068;
    box(-25.12,.519,barZ,6.35,.973,depth,'coffeeOak','#815532');
    box(-25.12,.116,barZ,6.238,.223,depth-.071,'matte','#433328');
    box(-25.12,.995,barZ,6.445,.081,depth+.064,'barQuartz',stone);
    box(-25.12,.918,barZ-.453,6.341,.027,.038,'cove','#ffd38b');
    box(-25.12,.912,barZ-.449,6.358,.064,.081,'bronze',trim);
    collider(-25.12,.521,barZ,6.443,1.032,depth+.052);
    for(let j=0;j<83;j++){
      box(-28.202+.0752*j,.537,barZ-.451,.059,.73,.033,'coffeeOak',tint('#af7644',rand(.836,1.089)));
    }
    for(const [x,id] of [[-28.098,'PICK UP'],[-22.213,'ORDER']]){
      box(x,1.105,barZ-.402,.046,.177,.046,'bronze','#997745');
      box(x,1.186,barZ-.43,.381,.191,.039,'matte','#3c4338');
      coffeePrint(id,x,1.187,barZ-.453,.35,.158,PI,true);
    }
    // Back bar, beech drawers and menu cove.
    box(-26.099,.488,-22.181,8.12,.928,.566,'coffeeOak','#b18e67',0,true);
    box(-26.099,.955,-22.181,8.234,.064,.626,'enamel','#d6c5ac');
    for(let j=0;j<13;j++){
      const x=-29.876+j*.627;
      box(x,.527,-22.475,.618,.758,.053,'coffeeOak',tint(walnut,rand(.98,1.24)));
      box(x-.195,.756,-22.511,.123,.017,.019,'bronze','#b19369');
      box(x,.733,-22.488,.593,.016,.039,'matte','#6e5541');
    }
    for(let j=0;j<23;j++){
      const x=-30.599+.372*j;
      box(x,1.754,-21.945,.363,1.553,.109,'enamel',tint('#c8b79a',rand(.924,1.062)));
    }
    box(-25.731,2.47,-22.101,6.481,1.348,.167,'coffeeOak','#51382a');
    box(-25.731,2.471,-22.219,6.313,1.241,.101,'bronze','#735334');
    coffeePrint('menu',-25.731,2.471,-22.276,6.207,1.172,PI,true);
    for(let x of [-25.731+1.562,-25.731,-25.731-1.562]){
      box(x,2.471,-22.286,.032,1.18,.052,'metal','#3a3029');
    }
    for(let y of [1.774,3.141]){
      box(-25.731,y,-22.114,6.428,.066,.375,'bronze','#73583e');
      box(-25.731,y-.036,-22.247,6.306,.026,.081,'cove','#ffd07e');
    }
    // Curved display with oak plinth, two glass shelves and brushed frames.
    const px=-24.861,pz=-24.096;
    box(px,1.089,pz,1.588,.102,.757,'bronze','#9c7947');
    for(let i=0;i<3;i++){
      const y=1.137+i*.18;
      box(px,y,pz,1.536,.014,.666,'glass','#c9d4cd');
      box(px,y+.019,pz-.343,1.552,.038,.024,'metal','#8d876d');
      box(px,y+.16,pz-.233,1.486,.011,.047,'coffeeGlow','#ffe2ac');
      for(let j=0;j<3;j++){
        const x=px+.487*(j-1);
        box(x,y+.028,pz,.413,.032,.535,'enamel','#f2e3d0');
        if(j===1)coffeePrint(['OAT COOKIE','CROISSANT','SANDWICH'][i],x,y+.062,pz-.372,.188,.079,PI);
        for(let k of [-1,1])bakedItem(x+k*.096,y+.051,pz+(j%2?.025:-.021),(i+j+2)%3,j+k);
      }
    }
    for(let i=0;i<7;i++){
      const pt=a=>[1.19+.469*Math.sin(a),pz-.374*Math.cos(a)];
      const [y0,z0]=pt(i*PI/14),[y1,z1]=pt((i+1)*PI/14);
      quad('glass','#d6e1dd',[px-.773,y0,z0],[px-.773,y1,z1],[px+.773,y1,z1],[px+.773,y0,z0]);
      for(const s of [-1,1]){
        beam([px+s*.773,y0,z0],[px+s*.773,y1,z1],.023,.023,'bronze',trim);
        tri('glass','#c2d1cc',[px+s*.772,1.19,pz],[px+s*.772,y0,z0],[px+s*.772,y1,z1]);
      }
    }
    box(px,1.662,pz+.16,1.608,.033,.318,'metal','#aaa08d');
    for(let s of [-1,1]){
      box(px+s*.773,1.399,pz+.308,.033,.529,.039,'bronze',trim);
      box(px+s*.773,1.399,pz+.153,.013,.516,.319,'glass','#c9d5ce');
    }
    collider(px,1.341,pz,1.588,.613,.76);
    // Touchscreen and pin pad face the customer.
    const tx=-23.173;
    box(tx,1.054,-24.113,.414,.043,.284,'metal','#50443b');
    box(tx,1.193,-24.056,.078,.319,.08,'metal','#514d41');
    box(tx,1.337,-24.217,.519,.367,.059,'matte','#343533');
    coffeePrint('order',tx,1.337,-24.253,.482,.334,PI,true);
    for(const s of [-1,1]){
      const x=tx+s*.209;
      box(x,1.089,-24.396,.329,.091,.166,'matte','#323a35',0,false,-.22);
      const p=z=>1.138+.224*(z+24.396);
      quad('coffeePrint','#f4ebd6',[x+.148,p(-24.476),-24.476],[x-.148,p(-24.476),-24.476],
        [x-.148,p(-24.321),-24.321],[x+.148,p(-24.321),-24.321],coffeeArt[s>0?'LATTE':'BERRY TEA']);
      dotKey(x,1.085,-24.485,s>0?'#ecbc78':'#da7387');
    }
    collider(tx,1.261,-24.176,.584,.456,.164);
    // Espresso group, controls, steam wands and ceramic cups.
    const mx=-26.26,mz=-24.068;
    box(mx,1.071,mz,1.041,.089,.682,'metal','#5c5d55');
    box(mx,1.298,mz-.249,1.008,.436,.178,'metal','#bdbaab');
    box(mx,1.428,mz,1.107,.224,.689,'metal','#b4afa4');
    box(mx,1.435,mz-.347,1.021,.152,.029,'coffeeOak','#88593c');
    box(mx,1.564,mz,1.063,.066,.669,'metal','#6f6b66');
    for(let i=0;i<17;i++)box(mx-.484+i*.06,1.126,mz+.106,.019,.023,.39,'metal','#acaa9f');
    for(let s of [-1,1]){
      cylinder(mx+s*.193,1.32,mz+.169,.06,.082,'metal','#838580',false,12);
      bar([mx+s*.193,1.292,mz+.166],[mx+s*.222,1.292,mz+.366],.019,'matte','#343125',8);
      bar([mx+s*.457,1.333,mz+.268],[mx+s*.418,1.139,mz+.271],.013,'metal','#c7c6b2',8);
      for(let j=0;j<5;j++)box(mx+s*(.183+.032*j),1.427,mz+.351,.019,.024,.017,'light',j===2?'#85f09d':'#f4d6a4');
      for(let i=0;i<4;i++)chinaMug(mx-.378+.247*i,1.598,mz+.122*s,i===2?'#314742':'#efe8da',.31);
    }
    collider(mx,1.314,mz,1.114,.559,.694);
    // Finned sides and rotary valves on the group head.
    for(let j=-14;j<=14;j++){
      box(mx+j*.031,1.289,mz-.338,.014,.196,.019,'metal',j%2?'#74685e':'#9c8e7d');
    }
    for(let s of [-1,1]){
      stamp('cyl12','metal','#a39c8d',mx+s*.424,1.47,mz-.37,.045,.049,.045,PI,PI*.5);
      stamp('cyl12','matte','#494338',mx+s*.424,1.47,mz-.401,.032,.027,.032,PI,PI*.5);
    }
    textAt('E S P R E S S O',mx,1.437,mz-.366,.397,.054,PI,'#f7eccb',{px:18,weight:700});
    // Two baristas have separate standing clearances behind the counter.
    for(const [x,z,t] of [[-23.584,-23.097,1],[-27.431,-23.218,5]]){
      staff.push({x:x+baseX,y:ground+.009,z:baseZ+z,yaw:PI,type:t,role:'barista',desk:1.027});
    }
    for(const [x,y] of [[-29.67,.994],[-29.266,.994]]){
      box(x,y+.237,-22.261,.287,.464,.391,'metal','#5f6056');
      cylinder(x,y+.615,-22.266,.129,.327,'glass','#afa595',false,14);
      cylinder(x,y+.581,-22.266,.109,.181,'coffeeOak','#54351c',false,14);
      cylinder(x,y+.798,-22.266,.151,.037,'matte','#343731',false,14);
    }
    for(let i=0;i<8;i++)coffeeBag(-30.778+(i%4)*.194,.984,-22.138-Math.floor(i/4)*.161,PI,i%3);
    for(let j=0;j<6;j++)chinaMug(-27.58+j*.242,.992,-22.264,'#f5eee1',PI);
  }
  function dotKey(x,y,z,col){
    box(x,y,z,.081,.024,.013,'light',col);
  }
  function coffeeBag(x,y,z,yaw,which){
    box(x,y+.129,z,.137,.245,.095,'matte',['#ddc49e','#754729','#352e29'][which],yaw);
    box(x,y+.258,z,.141,.018,.049,'bronze','#866345',yaw);
    box(x,y+.279,z,.145,.027,.019,'matte','#97764a',yaw);
    const p=local(x,z,yaw,0,.051);
    coffeePrint('bag'+which,p[0],y+.136,p[1],.132,.211,yaw);
  }
  function chinaMug(x,y,z,col='#f5ebd8',yaw=0){
    cylinder(x,y+.052,z,.045,.096,'enamel',col,false,12);
    cylinder(x,y+.1,z,.041,.003,'matte','#987558',false,12);
    cylinder(x,y+.098,z,.046,.007,'enamel',col,false,12);
    const p=(a,b)=>to3(local(x,z,yaw,a,0),y+b);
    bar(p(.04,.027),p(.075,.031),.006,'enamel',col,5);
    bar(p(.075,.031),p(.075,.079),.006,'enamel',col,5);
    bar(p(.075,.079),p(.04,.083),.006,'enamel',col,5);
  }
  function bakedItem(x,y,z,type,which){
    if(type===0){
      for(let j=0;j<4;j++)cylinder(x+rand(-.014,.016),y+.013+j*.012,z,.069,.014,'loaf',j===3?'#bf8246':'#be8547',false,12);
      for(let j=0;j<6;j++)cylinder(x+rand(-.035,.035),y+.057,z+rand(-.036,.031),.0085,.006,'loaf','#80462b',false,6);
    }else if(type===1){
      for(let k=-3;k<4;k++){
        const a=k*.294,r=.066-.004*Math.abs(k);
        stamp('ball','loaf',tint(k%2?'#d68d37':'#da9d4e',rand(.81,1.12)),x+.081*Math.cos(a)-.059,y+.044,z+.123*Math.sin(a),r,.045-.005*Math.abs(k),.039,-a);
      }
    }else{
      const d=.135,a=.226*which;
      for(const [e,h,col]of [[.012,.021,'#e0b47e'],[.03,.014,'#678936'],[.039,.007,'#e58b76'],[.048,.011,'#e9c353'],[.066,.021,'#e2b47f']]){
        box(x,y+e,z,d,h,d,'loaf',col,a);
      }
    }
  }

  function coffeeDetails(){
    for(const [x,z,a] of [[-32.82,-25.192,-.839],[-31.68,-28.46,.286],[-26.317,-28.661,-.583],[-29.157,-29.264,.059],[-30.096,-25.871,.864]]){
      const p=local(x,z,a,.181,.117);
      chinaMug(p[0],.755,p[1],'#e4d7b9',a);
      const q=local(x,z,a,-.126,-.086);
      cylinder(q[0],.761,q[1],.148,.015,'enamel','#f2e6d8',false,20);
      bakedItem(q[0],.771,q[1],1,0);
    }
    coffeeBoxService();
    tabletAndCable();
  }

  // Write a closed, tapered takeaway cup around a vertical axis. The clear
  // dome and printed order slip are separate from the liquid and paper body.
  function takeaway(ice,open=false){
    const h=ice?.184:.163,r=ice?.0474:.0436,y0=-h*.5;
    function lathe(profile,material,facets=72){
      const p=[],i=[],colors=[],uv=[];
      for(let j=0;j<profile.length;j++){
        const [R,y,tone]=profile[j],ink=color(tone);
        for(let k=0;k<facets;k++){
          const a=k*TAU/facets;
          p.push(R*Math.sin(a),y+y0,R*Math.cos(a));colors.push(ink.r,ink.g,ink.b);uv.push(k/facets,y/h);
          if(j<1)continue;
          const a0=(j-1)*facets+k,a1=(j-1)*facets+(k+1)%facets;
          i.push(a0,a1,a1+facets,a0,a1+facets,a0+facets);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(i);g.computeVertexNormals();
      const mesh=new T.Mesh(g,mat[material]);mesh.castShadow=!mat[material].transparent;
      mesh.receiveShadow=true;return mesh;
    }
    const phi=ice?open?'#edddcb':'#a02f48':'#f3e5d4';
    const wallProfile=[[.0001,.001,phi],[r*.624,.001,phi],[r*.678,.0001,phi],
      [r*.711,.003,phi],[r*.713,.009,phi],[r*.945,h-.025,ice?'#d45176':'#f7f1e6'],
      [r*.964,h-.017,ice?'#99384f':'#eddfc4'],[r*.98,h-.013,ice?'#cf868e':'#f8f1e7'],
      [r*.91,h-.014,ice?'#cf8193':'#fbf8ea'],[r*.83,h-.021,ice?'#b52158':'#7e4824'],
      [.0001,h-.021,ice?'#9b2453':'#804528']];
    if(open)wallProfile.splice(-2,2,[r*.646,.008,'#ece2d5'],[.0001,.007,'#d4cebb']);
    const main=lathe(wallProfile,ice?open?'cupLid':'icedFruit':'enamel');
    if(ice)coldSleeve(main,h,r,open?2:1);
    const cap=new T.Group();cap.name="杯盖";main.cap=cap;
    if(!open)main.add(cap);
    if(!open&&ice){
      const sleeve=lathe([[r*.749,.002,'#c99baf'],[r*.97,h-.018,'#e4cbcd']],'cupLid');main.add(sleeve);
      const lid=lathe([[r*.97,h-.018,'#e4cbcd'],[r*1.066,h-.016,'#f2dfdc'],
        [r*1.065,h-.009,'#f8f1e8'],[r*.965,h-.006,'#efe6e2'],[r*.78,h-.003,'#ebddce'],
        [r*.408,h+.009,'#bcaea6'],[.004,h+.013,'#d5cec8']],'cupLid');
      lid.renderOrder=4;cap.add(lid);
      const band=lathe([[r*.99,h-.016,'#ebc6bc'],[r*1.072,h-.014,'#f1d2c8'],[r*1.06,h-.012,'#edc7c6'],[r*.983,h-.011,'#edd1cb']],'enamel');
      cap.add(band);
      const straw=lathe([[.0045,h-.023,'#b0aa8f'],[.0045,h+.069,'#f0e5d5'],[.0032,h+.069,'#b4a789'],[.0032,h+.061,'#998c74']],'matte',26);
      cap.add(straw);
      for(let j=0;j<7;j++){
        const a=j*2.384;
        const berry=new T.Mesh(protoGeo('ball'),coffeeBerry);berry.position.set(.025*Math.sin(a),h*.5-.019+Math.sin(j)*.002,.025*Math.cos(a));
        berry.scale.set(.006,.005,.004);main.add(berry);
      }
    }else if(!open){
      const lid=lathe([[r*.913,h-.018,'#eadfc3'],[r*1.002,h-.018,'#d8cbbb'],[r*1.047,h-.018,'#ddccb8'],
        [r*1.064,h-.0178,'#eadfd2'],[r*1.067,h-.0173,'#fbf5ed'],[r*1.061,h-.0166,'#eadac7'],
        [r*1.053,h-.0163,'#f7f4ec'],[r*1.048,h-.0127,'#f7f5f0'],[r*1.046,h-.0121,'#fffdf4'],
        [r*.985,h-.01,'#d2c8ae'],[r*.933,h-.007,'#ebdcc5'],[r*.9,h-.001,'#efe6cf'],[r*.87,h,'#fff9ef'],
        [r*.82,h,'#fff8e4'],[r*.779,h-.0029,'#e2d6c4'],[r*.759,h-.0035,'#d3c4ad'],[r*.731,h-.004,'#ebe1d2'],
        [r*.671,h-.004,'#f5eada'],[r*.631,h-.00365,'#f8eedb'],[r*.627,h-.0032,'#fff5ea'],[r*.61,h-.00314,'#f5ead8'],
        [r*.584,h-.00362,'#e9dfd5'],[r*.571,h-.0039,'#f5eddd'],[.00001,h-.004,'#f7ebcd']],'enamel');
      cap.add(lid);
      const sip=new T.Mesh(protoGeo('ball'),coffeeSip);
      sip.scale.set(.007,.001,.0025);sip.position.set(0,h*.5-.0002,-r*.829);cap.add(sip);
    }
    const atlas=coffeeArt[ice?'label':'sleeve'],p=[],idx=[],uv=[],decalColors=[];
    const steps=ice?23:396,W=ice?.694:3.139;
    const edges=ice?[[.276,.000011,.90],[.276,.000991,1],[.749,.000991,1],[.749,.000011,.90]]:
      [[.244,-.000389,.66],[.244,.000497,.94],[.246,.000617,1],[.691,.000617,1],[.693,.000497,.97],[.693,-.000371,.733]];
    for(let j=0;j<=steps;j++){
      const factor=j/steps,a=PI+W*(2*factor-1);
      const U=lerp(atlas[0][0],atlas[1][0],factor);
      // Sixty-six rolled kraft flutes. The printed stripe sits within
      // each valley. Leave the narrower rear joint and the two cut ends.
      const fold=.5-.5*Math.cos(TAU*(factor*66-.11));
      const rib=ice?0:.000616*fold;
      for(let k=0;k<edges.length;k++){
        const [y,d,shade]=edges[k],R=r*(.73+.296*y)+d+(d>0?rib:0);
        p.push(R*Math.sin(a),y0+y*h,R*Math.cos(a));
        const back=ice?1.:.923+.077*fold;
        const value=shade*back;
        decalColors.push(value,value,value);
        uv.push(U,atlas[k>=edges.length/2?3:0][1]);
        if(k>0&&j>0){
          const n=(j-1)*edges.length+k-1,m=n+edges.length;
          idx.push(n,m,m+1,n,m+1,n+1);
        }
      }
    }

    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(decalColors,3));g.setIndex(idx);g.computeVertexNormals();
    const label=new T.Mesh(g,mat.coffeePrint);label.receiveShadow=true;main.add(label);
    main.userData.dim=[h,r];
    return main;
  }
  let coffeeBerry,coffeeSip;
  const cupRelease=.0016;
  function tumblerHull(h,r,ice){
    // A narrower contact ring lets a cup rest on its foot and tip about
    // the actual base. The wider lid still keeps it off a wall when inclined.
    const pts=[];
    // The solver keeps four coplanar contacts. Give it four evenly
    // separated points on the foot ring, then the full circular wall.
    for(const [y,k,n] of [[0,.678,4],[.004,.711,20],[h-.016,1.059,20],[h-.011,1.066,20],[h,ice?.924:.87,20]]){
      for(let i=0;i<n;i++){
        const angle=(i+(y===0?.5:0))*TAU/n;
        pts.push(Math.cos(angle)*r*k,y-h*.5,Math.sin(angle)*r*k);
      }
    }
    return new Float32Array(pts)
  }
  function takeawayProp(ice,x,y,z,enabled=false){
    const mesh=takeaway(ice),[h,r]=mesh.userData.dim,name=ice?'冰红莓茶':'热拿铁',pos=world([x,y+h*.5+cupRelease,z]);
    mesh.position.fromArray(pos);mesh.name=name;mesh.visible=enabled;
    loose.add(mesh);
    const item={name,label:'拿起'+name,mesh,pos,hull:tumblerHull(h,r,ice),cylinder:[h,r*1.026],size:[2*r,h,2*r],radius:.094,mass:ice?.457:.371,friction:.631,bounce:.097,drag:.097,enabled};
    toys.push(item);return item;
  }
  function coffeeBoxService(){
    coffeeCondensation();
    coffeeBerry=standard('coffeeBerry',{color:'#7f1c38',roughness:.475},.191,.322);
    coffeeSip=standard('coffeeSip',{color:'#6e5747',roughness:.587},.189,.317);
    takeawayProp(true,-23.963,.766,-28.202,true);
    const server=staff.find(a=>a.role==='barista'&&a.type===5);
    const cx=-27.431,z=-23.879,y=1.064,zt=-24.007,yt=1.047;
    const smooth=(v,a,b)=>{const f=clamp((v-a)/(b-a));return f*f*(3-2*f)};
    const states=[],hands=[null,null],plan={hands};
    server.serveAt=()=>hands[0]||hands[1]?plan:null;
    // Separate swivel arms leave the view between customer and barista clear.
    for(const ice of [false,true]){
      const side=ice?1:-1,j=ice?0:1,name=ice?'冰红莓茶':'热拿铁';
      const x=cx-side*.188,rx=cx-side*.304,rz=ice?-23.72:-23.706,tx=cx-side*.229;
      const post=cx-side*.511,mid=(x+post)*.5;
      cylinder(post,1.057,z,.062,.042,'metal','#878478',false,26);
      cylinder(post,1.237,z,.043,.346,'metal','#939384',false,26);
      cylinder(post,1.233,z,.0435,.178,'coffeeOak','#745035',false,26);
      for(let h0 of [1.081,1.141,1.326,1.378,1.433])
        cylinder(post,h0,z,.046,.012,'bronze','#b9975c',false,26);
      collider(post,1.233,z,.092,.392,.09);
      box(mid,1.403,z,.324,.062,.077,'metal','#c1b9a4',0,true);
      box(mid,1.404,z-.038,.315,.043,.013,'coffeeOak','#815335');
      box(x-side*.031,1.418,z,.211,.081,.14,'metal','#a6a48f',0,true);
      box(x-side*.031,1.424,z-.071,.201,.067,.02,'coffeeOak','#744229');
      box(x-side*.031,1.458,z,.205,.012,.135,'metal','#78786a');
      for(let k=0;k<9;k++)box(x-side*.031+(k-4)*.021,1.4645,z,.012,.002,.088,'matte','#4f4940');
      box(post,1.25,z-.044,.045,.114,.012,'matte','#303533');
      for(let k=0;k<4;k++)box(post,1.286-k*.024,z-.051,.028,.013,.005,'light',k===1?'#85ce9f':'#ebcc97');
      const board=ice?-23.382:-22.964;
      const items=[0,1].map(()=>takeawayProp(ice,tx,yt,zt));
      // The palm offsets fit the tapered walls of the two cup sizes. The
      // local +X hand belongs to the left arm, facing the customer's right.
      const fit=ice?{dx:0.06366033,height:0.08042129,dz:0.01472225,aim:-0.33829375,down:-0.12158866,roll:-1.66149505,length:0.076}
                   :{dx:0.06215908,height:0.06986941,dz:0.0128605,aim:-0.34558455,down:-0.11513094,roll:-1.66292603,length:0.076};
      const fill=new T.Group();fill.name='取餐台 · '+name;fill.position.set(x,y,z);getZone('cafe').add(fill);
      const indicator=new T.MeshStandardMaterial({name:'Lynn · order',color:'#547c5a',emissive:'#346752',emissiveIntensity:.82,roughness:.34});materials.add(indicator);
      const drink=new T.MeshStandardMaterial({name:'Lynn · beverage',color:ice?'#a74058':'#7b4827',roughness:.242,metalness:.041});materials.add(drink);
      function part(geo,material,x0,y0,z0,a,b,c){
        const m=new T.Mesh(protoGeo(geo),material);
        m.position.set(x0,y0,z0);m.scale.set(a,b,c);fill.add(m);return m;
      }
      part('box',indicator,0,.332,-.082,.061,.008,.006);
      part('box',indicator,board-x,.101,-24.485-z,.058,.014,.009);
      const timing=satinPour(drink,ice);
      const stream=part('cyl24',drink,0,.196,0,.0045,.112,.0045);
      stream.visible=false;
      const open=takeaway(ice,true),[h,r]=open.userData.dim;open.name='备用空杯';
      const pour=cupContents(fill,drink,h,r);
      const warmth=ice?null:thermalWake(h,r,x,y,z);
      const seal=makeCupPress(fill,items[0].mesh,side,x,y,z,ice,smooth);
      const ry=1.063;
      open.position.set(rx-x,h*.5+ry-y,rz-z);fill.add(open);
      // Cup stack, drain grille and rubber landing mat. The last 1.6 mm at
      // release is resolved by the same tapered hull used for carried drinks.
      cylinder(rx,1.047,rz,.056,.022,'matte','#322d29',false,22);
      cylinder(rx,1.0605,rz,.048,.005,'metal','#cec1ad',false,22);
      dripTray(x,z,tx,zt,ice);
      collider(x,1.05,z,.147,.028,.112);
      // Visible top of the dark rubber insert is at 1.047 metres.
      // Use a single flat contact face for the centre of the rubber coaster.
      colliders.push({center:world([tx,1.0415,zt]),size:[.119,.011,.119],quaternion:new T.Quaternion(),friction:.783,restitution:.036});
      for(let k=0;k<3;k++)cylinder(x,1.379-.011*k,z,[.042,.038,.017][k],.014,k===1?'matte':'metal',k===1?'#534838':'#b1aa95',false,14);
      cylinder(x,1.35,z,.01,.014,'metal','#9d937d',false,12);
      box(x,1.435,z-.083,.14,.045,.013,'matte','#373b31');
      coffeePrint(ice?'BERRY TEA':'LATTE',x,1.435,z-.091,.126,.038,PI,true);
      stamp('cyl24','metal','#56534b',x-side*.101,1.432,z-.085,.019,.014,.019,PI,PI*.5);
      stamp('cyl24','bronze','#ae8c57',x-side*.101,1.432,z-.093,.015,.014,.015,PI,PI*.5);
      stamp('cyl16','metal','#b5a796',x-side*.101,1.432,z-.101,.008,.002,.008,PI,PI*.5);
      box(x-side*.101,1.443,z-.101,.002,.009,.001,'matte','#322a25');
      const state={elapsed:0,item:null,delivered:false,refill:1};
      const atPickup=o=>o.enabled&&Math.hypot(o.mesh.position.x-o.pos[0],o.mesh.position.z-o.pos[2])<.117&&Math.abs(o.mesh.position.y-o.pos[1])<.218;
      interact.push({
        pos:world([board,1.155,-24.403]),reach:1.989,
        when:()=>!state.item&&state.refill===1&&items.some(o=>!o.enabled)&&!items.some(atPickup),
        label:'点一杯'+name,
        resetTake:()=>{
          state.elapsed=0;state.item=null;state.delivered=false;state.refill=1;hands[j]=null;
          warmth?.reset();
          stream.visible=false;pour(0,false);seal(0);open.visible=true;
          open.position.set(rx-x,h*.5+ry-y,rz-z);
          indicator.emissive.set('#346752');indicator.emissiveIntensity=.82;
          for(const o of items){
            o.enabled=false;o.reset?.();o.mesh.visible=false;o.mesh.cap.visible=true;
            o.mesh.position.fromArray(o.pos);o.mesh.quaternion.identity();
          }
        },
        action:()=>{
          const item=items.find(o=>!o.enabled);
          if(state.item||state.refill<1||!item||items.some(atPickup))return '请先在取餐台取走饮品';
          state.item=item;state.elapsed=0;state.delivered=false;
          indicator.emissive.set('#ff8c25');indicator.emissiveIntensity=2.933;
          return name+'正在制作，很快可以在右侧取餐台取杯。';
        }});
      states.push(dt=>{
        const item=state.item;
        if(!item){
          // Feed a fresh cup only once the pickup mat is clear.
          if(state.refill<1&&items.some(o=>!o.enabled)&&!items.some(atPickup)){
            state.refill=clamp(state.refill+dt/.438);
            open.visible=true;
            open.position.y=h*.5+ry-y-(h+.042)*(1-smooth(state.refill,0,1));
          }
          if(state.refill===1&&indicator.emissiveIntensity>1.6&&!items.some(atPickup)){
            indicator.emissive.set('#346752');indicator.emissiveIntensity=.82;
          }
          return;
        }
        const u=state.elapsed+=dt;
        const load=smooth(u,.397,.951),offer=smooth(u,3.126,3.773);
        const p=clamp((u-1.021)/1.813);
        const height=pour(p,u<2.91);seal(u);
        warmth?.sample(u,height,item);
        timing.set(u,r*(.625+.264*(height-.008)/(h-.022)),1-smooth(u,2.717,2.981));
        if(!state.delivered)indicator.emissiveIntensity=2.123+1.272*Math.sin(u*5.12);
        stream.visible=u>1.002&&p<.998;
        stream.position.y=(.281+height)*.5;
        stream.scale.y=.281-height;
        stream.scale.x=.0051+.0011*Math.sin(u*51.143);
        // Carry the open cup onto the drain, fill, then move the lidded cup
        // to its own pickup mat. Keep the straw below the nozzle until clear.
        const ax=lerp(rx,x,load)+(tx-x)*offer;
        const az=lerp(rz,z,load)+(zt-z)*offer+.015*Math.sin(load*PI);
        const lift=.036*Math.sin(load*PI)+(.014+.034*smooth(offer,.284,.62))*Math.sin(offer*PI);
        const ay=lerp(ry,y,load)+(yt+cupRelease-y)*offer+lift;
        open.visible=u<2.91;
        open.position.set(u<2.91?ax-x:rx-x,h*.5+(u<2.91?ay:ry-h-.042)-y,u<2.91?az-z:rz-z);
        if(u>=2.91&&!state.delivered){
          item.mesh.cap.visible=u>=3.103;
          item.mesh.position.fromArray(world([ax,ay+h*.5,az]));
          item.mesh.visible=true;
        }
        // Reach from outside each cup, close the fingers, ease the hand off
        // sideways before relaxing. Each arm works on its own order.
        const a=u<2?0:2.71,w=u-a;
        const until=a?1.114:.994;
        const weight=smooth(w,0,.208)*(1-smooth(w,until+.165,until+.403));
        const close=smooth(w,.228,.377)*(1-smooth(w,until,until+.126));
        if(weight>.0001){
          const dy=1-close;
          const dx=fit.dx+(a?.104:.092)*dy-.016*dy*dy;
          const back=(1-smooth(w,.139,.266))+smooth(w,until+(a?.078:.088),until+.205);
          const arc=!a?.181*(1-smooth(w,.045,.212)):0;
          const dz=fit.dz-arc+(ice?.017:-.002)*dy-(a?.129:.146)*back;
          // Clear the pickup mat before the hand turns back to the apron.
          const retract=(a?.155:.081)*smooth(w,until+.194,until+.278)+(a?.087:0)*(1-smooth(w,.099,.158));
          // The wider cold cup needs a few extra millimetres of shoulder
          // travel as the thumb clears its lid after landing.
          const release=ice&&a?.016*smooth(w,until+.035,until+.079)*(1-smooth(w,until+.113,until+.186)):0;
          hands[j]={point:world([ax-side*dx,ay+fit.height+(a||w>until?.009:.082)*dy*dy+retract,az-dz]),
                    axis:[-side*fit.aim,fit.down,-1],roll:side*fit.roll,grip:0,lean:a?.638+.273*smooth(w,.859,1.068)+release:.378,wrap:1-.35*dy-.65*dy*dy,length:fit.length,weight};
        }else hands[j]=null;
        if(u>=3.818&&!state.delivered){
          state.delivered=true;state.refill=0;item.enabled=true;item.mesh.visible=true;item.reset?.();
          // Refine the short lever arm from the centre of mass to the rim.
          item.body?.setAdditionalSolverIterations?.(6);
          indicator.emissive.set('#38c578');indicator.emissiveIntensity=2.413;
        }
        if(u>4.246){state.item=null;hands[j]=null}
      });
      states.push(dt=>{
        const present=state.item||items.find(atPickup);
        observeDrink(j,present,open,fill,h);
        warmth?.animate(dt);
      });
    }
    serviceClock=dt=>{for(const step of states)step(Math.max(0,dt||0))};
  }

  // Match the liquid column to the inner wall. The top rises more slowly
  // near the rim since the cup widens. Three Newton steps invert the volume
  // of the frustum for a constant pour rate.
  function cupContents(fill,material,h,r) {
    const h0=.008,h1=h-.021,H=h1-h0,R0=.625*r,R1=(.625+.264*H/(h-.022))*r;
    const profile=new T.CylinderGeometry(R0,R0,1,28),attr=profile.attributes.position;
    const coords=attr.array,rest=coords.slice();
    attr.setUsage(T.DynamicDrawUsage);
    const liquid=new T.Mesh(profile,material);
    fill.add(liquid);
    liquid.visible=false;
    profile.computeBoundingSphere();
    const a=R0/R1,b=(R1-R0)/R1,q=a*a+a*b+b*b/3;
    function pour(progress,active) {
      liquid.visible=active&&progress>.001;
      let v=progress;
      if(progress>0&&progress<1)for(let j=0;j<3;j++){
        const z=a+b*v;
        v-=(v*(a*a+a*b*v+b*b*v*v/3)-progress*q)/(z*z);
      }
      const y=h0+v*H;
      if(!liquid.visible)return y;
      const s=1+v*(R1/R0-1);
      for(let j=0;j<coords.length;j+=3)if(rest[j+1]>0) {
        coords[j]=s*rest[j];coords[j+2]=s*rest[j+2];
      }
      attr.needsUpdate=true;
      liquid.position.y=(h0+y)*.5;
      liquid.scale.y=Math.max(.0001,y-h0);
      return y;
    }
    return pour;
  }

  // Two guide rails carry the lid clear of the stream. During the press
  // stroke the mouth of the cup and upper die are coaxial. Once released,
  // the lid follows the held cup, including its rigid-body rotation.
  function makeCupPress(fill,main,side,x,y,z,ice,smooth){
    const h=main.userData.dim[0],dx=-side*.151,dz=.061;
    const lift=.019,top=.252;
    const lid=main.cap.clone(),bed=main.cap.clone();
    fill.add(lid);lid.visible=false;
    const rail=new T.Group();rail.name="封杯导轨";fill.add(rail);
    const metal=new T.MeshStandardMaterial({color:'#9c998b',roughness:.312,metalness:.553});
    const dark=new T.MeshStandardMaterial({color:'#393830',roughness:.445,metalness:.187});
    materials.add(metal);materials.add(dark);
    const rubber=new T.Mesh(protoGeo('box'),dark);
    rubber.position.set(0,top,dz);rubber.scale.set(.044,.022,.027);rail.add(rubber);
    const die=new T.Group();rail.add(die);
    const head=new T.Mesh(protoGeo('box'),metal);
    head.position.set(0,.008,.052);head.scale.set(.071,.01,.026);die.add(head);
    const shaft=new T.Mesh(protoGeo('cyl12'),metal);
    shaft.position.z=dz;rail.add(shaft);
    for(const sign of [-1,1]){
      const jaw=new T.Mesh(protoGeo('box'),metal);
      jaw.position.set(sign*.027,.008,.025);jaw.scale.set(.012,.01,.044);die.add(jaw);
      const pad=new T.Mesh(protoGeo('box'),dark);
      pad.position.set(sign*.027,.003,.019);pad.scale.set(.013,.006,.024);die.add(pad);
    }
    // Fixed support, two rails and a small lid feed cassette at the outboard post.
    const dock=x-side*.255,coat='#777468';
    box(dock,y+.286,z+dz,.057,.122,.035,'metal',coat);
    box(dock,y+.316,z+.039,.057,.033,.067,'metal','#9e988b');
    for(const s of [-1,1]){
      stamp('cyl12','metal','#999684',x-side*.113,y+top+.006*s,z+dz,.004,.296,.004,0,0,PI*.5);
    }
    const drop=h+lift;
    box(dock,y+h-.031,z,.117,.009,.114,'matte','#39372f');
    box(dock,y+h+.006,z+.060,.114,.069,.015,'metal',coat);
    for(const sign of [-1,1])box(dock,y+h-.009,z+.053*sign,.11,.043,.005,'metal','#b3b2a2');
    // Spare lids stack inside the cassette, facing the customer.
    for(let j=0;j<4;j++)cylinder(dock,y+h-.023+.006*j,z,.047,.005,'enamel',j%2?'#dfd4c2':'#ede4d3',false,26);
    // A parked lid is visible under the carriage in the ready position.
    bed.position.set(dx,h*.5+lift,0);
    fill.add(bed);
    function position(u){
      const outbound=smooth(u,2.612,3.019),release=smooth(u,3.115,3.239);
      const back=smooth(u,3.212,3.594),reload=smooth(u,3.701,4.135);
      const press=smooth(u,3.013,3.103)*(1-release);
      rail.position.x=dx*(1-outbound+back);
      const trace=drop-lift*press;
      shaft.position.y=(trace+top)*.5;shaft.scale.set(.0051,top-trace,.0051);
      die.position.y=trace;
      lid.position.set(rail.position.x,trace-h*.5,0);
      lid.visible=u>=2.612&&u<3.103;
      bed.visible=u<2.612||u>3.701;
      bed.position.x=u<2.612?dx:lerp(-side*.255,dx,reload);
    }
    position(0);
    return position;
  }

  function coffeeMaterials(){
    const save=seed;seed=712162;
    const n=384;
    function paint(type){
      const c=canvas(n,n),wood=type==='oak'||type==='walk';
      if(!c)return {};
      paintRect(c,'#efece8',0,0,n,n);
      if(wood){
        const board=type==='oak'?48:24;
        for(let i=0;i<n;i+=board){
          const shade=Math.floor(rand(224,254));
          paintRect(c,'rgb('+shade+','+(shade-3)+','+(shade-7)+')',0,i,n,board-.4);
          for(let j=0;j<42;j++){
            const y=i+rand(1,board-1),x=rand(-154,n),d=rand(74,292),q=rand(-1.5,1.5);
            c.strokeStyle='rgba(84,54,31,'+rand(.023,.174)+')';
            c.lineWidth=rand(.3,1.3);c.beginPath();c.moveTo(x,y);
            c.bezierCurveTo(x+d*.52,y+q,x+d*.71,y-q*.768,x+d,y+q*.24);c.stroke();
          }
          line(c,type==='oak'?'#79503768':'#694a37',0,i,n,i,1.21);
          line(c,'#fff5da7d',0,i+1.26,n,i+1.26,.781);
          if(type==='walk')for(const x of [21,27,214,221]){
            const u=x+rand(-.71,.71);dot(c,'#735143',u,i+5,1.14);dot(c,'#66543a',u,i+19,1.14);
          }
        }
        noise(c,type==='walk'?26:11,187);
      }else if(type==='cloth'){
        for(let a=0;a<n;a+=3){
          for(let b=0;b<n;b+=6)paintRect(c,random()<.5?'#493b2b42':'#60432c30',a,b+((a%2)*3),1.85,3.5);
          line(c,'#70573e39',0,a,n,a,1.23);
        }
        noise(c,23,117);
      }else{
        for(let i=0;i<4;i++)for(let j=0;j<4;j++){
          const x=i*96,y=j*96,g=Math.floor(rand(231,249));
          paintRect(c,'rgb('+g+','+(g-2)+','+(g-6)+')',x,y,96,96);
          line(c,'#705b49a1',x,y,x+96,y,.894);line(c,'#886d5c91',x,y,x,y+96,.928);
          line(c,'#fff6e2ad',x+1,y+1,x+96,y+1,.549);
        }
        for(let i=0;i<15790;i++)dot(c,random()<.38?'#56412f52':'#fff5deaa',rand(0,n),rand(0,n),rand(.211,.995));
        noise(c,13,411);
      }
      const normal=canvas(n,n),smooth=canvas(n,n);
      const raw=c.getImageData(0,0,n,n).data,a=normal.createImageData(n,n),b=smooth.createImageData(n,n);
      const v=(x,y)=>raw[4*(((y+n)%n)*n+(x+n)%n)+1];
      const strength=type==='cloth'?1.94:wood?.87:.518;
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const i=4*(x+y*n);
        a.data[i]=127.5+strength*(v(x-1,y)-v(x+1,y));
        a.data[i+1]=127.5+strength*(v(x,y+1)-v(x,y-1));
        a.data[i+2]=255;a.data[i+3]=255;
        const smoothness=(type==='cloth'?232:166)+(235-v(x,y))*.771+29*Math.sin(.074*x+.023*y);
        b.data[i]=b.data[i+1]=b.data[i+2]=smoothness;b.data[i+3]=255;
      }
      normal.putImageData(a,0,0);smooth.putImageData(b,0,0);
      const period=type==='walk'?2.14:type==='stone'?2.73:type==='cloth'?1:1.083;
      return {map:map(c,period,period),normalMap:map(normal,period,period,true),roughnessMap:map(smooth,period,period,true)};
    }
    standard('coffeeOak',{roughness:.566,...paint('oak')},.17,.299);
    standard('woven',{roughness:.828,...paint('cloth')},.161,.236);
    standard('cafeFloor',{metalness:.043,roughness:.509,...paint('stone')},.16,.255);
    const deck=standard('boardwalk',{roughness:.79,...paint('walk')},.07,.14);
    nights.push(()=>{deck.roughness=.778-.466*(climate?.wet??0);});
    seed=save;
  }
  function tabletAndCable(){
    const x=-23.621,z=-27.981,y=.758,a=-2.723;
    const p=(u,v,h)=>to3(local(x,z,a,u,v),y+h);
    box(x,y+.016,z,.229,.019,.153,'matte','#313331',a);
    for(let i=0;i<4;i++)for(let j=0;j<9;j++){
      const q=p(-.086+.0216*j,.0221*i-.042,.0295);
      box(...q,.019,.003,.016,'matte','#171923',a);
    }
    let ox=p(0,-.067,.103);
    box(...ox,.231,.177,.015,'matte','#202322',a,false,-.158);
    let panel=[[.105,.012],[-.105,.012],[-.105,.161],[.105,.161]].map(([u,h])=>p(u,-.041-.16*h,h+.014));
    quad('enamel','#273542',...panel);
    const route=[p(.111,-.031,.032),p(.145,-.03,.034),[-23.483,.782,-27.921],[-23.532,.768,-27.79],[-23.604,.763,-27.813],[-23.792,.763,-27.974],[-23.901,.763,-28.085],[-24.054,.765,-28.019],[-24.256,.77,-27.988],[-24.308,.701,-27.987],[-24.276,.356,-27.894],[-24.271,.132,-27.999],[-24.261,.026,-28.178]];
    const path=new T.CatmullRomCurve3(route.map(q=>V(...q)),false,'centripetal');
    const knots=path.getSpacedPoints(36);
    for(let j=1;j<knots.length;j++)bar(knots[j-1].toArray(),knots[j].toArray(),.0028,'matte','#f9f8f1',5);
    box(...p(.119,-.034,.033),.029,.01,.016,'matte','#e8e4da',a);
    const px=-32.977,pz=-25.092;
    for(let j=0;j<5;j++)box(px,.756+.002*j,pz,.098,.002,.173,'paper',j%2?'#e0cfae':'#faf5e9',.24);
    // Folded napkin and short pencil beside a notebook.
    box(-32.197,.758,-28.492,.104,.012,.163,'paper','#f4e9d8',-.36);
    bar([-31.75,.759,-28.783],[-31.93,.759,-28.837],.004,'coffeeOak','#785635',6);
  }
  function coffeeCondensation(){
    // Fine moisture on the cold-cup wall. Texture coordinates run once
    // around the circumference and from the base of the cup to the lip.
    const n=256,albedo=canvas(n,n),relief=canvas(n,n);
    if(albedo){
      paintRect(albedo,'#f8efed',0,0,n,n);
      paintRect(relief,'#8080ff',0,0,n,n);
      const save=seed;seed=8822154;
      for(let i=0;i<630;i++){
        const x=rand(1,n),y=rand(21,n),r=rand(.431,3.54)*rand(.453,1.036);
        const grad=relief.createLinearGradient(x-r,y-r,x+r,y+r);
        grad.addColorStop(0,'#4ccdce');grad.addColorStop(.47,'#8080ff');grad.addColorStop(1,'#c244d0');
        dot(relief,grad,x,y,r);
        dot(albedo,'#7e555022',x+.2,y+.4,r);dot(albedo,'#fff5df66',x-.39*r,y-.39*r,r*.397);
      }
      for(let i=0;i<296;i++){
        const x=rand(0,n),y=rand(22,59),r=rand(.483,3.767);
        dot(albedo,pick(['#53172765','#b9305e39','#ed9faa24']),x,y,r);
      }
      seed=save;
    }
    standard('icedFruit',{roughness:.224,metalness:.059,map:map(albedo),normalMap:map(relief,0,0,true)},.119,.218);
    standard('cupLid',{roughness:.102,metalness:.104,opacity:.415,transparent:true,depthWrite:false,side:T.DoubleSide},.26,.35);
  }

  // The clear area at the centre of each pour follows the impact.
  // Fine crema and the wave at the edge slow after the valve closes.
  function satinPour(material,ice){
    const timing={value:V()};
    const dye=ice?'vec3(.643,.064,.143)':'vec3(.341,.128,.033)';
    const cream=ice?'vec3(1.01,.502,.559)':'vec3(1.1,.74,.391)';
    material.onBeforeCompile=s=>{
      s.uniforms.extraction=timing;
      const program='uniform vec3 extraction;varying vec3 vExtract;varying float vColumn;\n';
      s.vertexShader=program+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vColumn=step(.51,length(position.xz));
        vExtract=position;
        if(vColumn>.5){
          float drop=.5-position.y;
          float speed=sqrt(4.9+drop*1.922);
          transformed.xz*=sqrt(2.24/speed);
          transformed.xz+=drop*vec2(.101*sin(extraction.x*24.2),.076*cos(extraction.x*20.121));
        }`);
      s.fragmentShader=program+s.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        if(vColumn>.5) {
          float thread=.39*sin(3.11*vExtract.z+2.143*vExtract.x-1.62);
          diffuseColor.rgb*=.974+thread+.048*sin(extraction.x*27.+(vExtract.y+.5)*10.);
        }else if(vExtract.y>.499){
          float t=extraction.x;
          float cap=extraction.y;
          vec2 p=vExtract.xz/cap;
          float a=atan(p.x+.0001,p.y);
          float u=length(p);
          // Counterrotating eddies where the milk foam meets the coffee.
          float vortex=1.74*a+3.197*t-4.914*u;
          float s=sin(3.*a-5.82*u-1.64*t);
          float lace=sin(5.*a+t+u*12.51)+.611*sin(11.*a+u*7.01-t*1.47);
          float shade=.5+.13*s+.12*sin(vortex*3.01)+.13*sin(18.*u-4.726*t+lace);
          float edge=smoothstep(.783,.951,u+lace*.041);
          float ripple=sin(52.*u-t*36.6+lace)*exp(-2.67*u)*extraction.z;
          vec3 crema=mix(${dye},${cream},clamp(shade+edge*.386+ripple*.19,0.,1.));
          vec2 foamPos=mat2(cos(t*.38),-sin(t*.38),sin(t*.38),cos(t*.38))*p*24.;
          vec2 cell=floor(foamPos);
          float size=fract(sin(dot(cell,vec2(98.71,31.219)))*17521.816);
          float bubble=length(fract(foamPos)-.5);
          crema*=1.+.215*smoothstep(.671,.772,size)*(1.-smoothstep(.11,.34,bubble))*(.31+edge);
          crema*=1.-.491*extraction.z*(1.-smoothstep(.109,.327,u))-.262*smoothstep(.984,1.,u);
          diffuseColor.rgb=crema;
        }`);
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        if(vColumn>.5){
          outgoingLight+=vec3(1.,.812,.596)*.177*pow(max(0.,dot(normal,normalize(vec3(.741,.234,.629)))),12.);
        }
        #include <opaque_fragment>`);
    };
    material.customProgramCacheKey=()=>ice?'fruit-tea-v1':'latte-v1';
    return timing.value;
  }

  // A moving drink affects the gloss of the rubber landing pad, steel
  // drain and stone counter directly under it. Room reflection supplies
  // the distant highlight. The close reflection tracks the actual cup.
  const coffeeTraces=new Float32Array([0,-8,0,0,0,-8,0,0]);
  function observeDrink(slot,item,open,spout,h){
    const m=item?.mesh;
    if(m?.visible){
      const p=m.position,q=m.quaternion;
      coffeeTraces.set([p.x-baseX,p.y-ground-h*.5,p.z-baseZ,1-2*(q.x*q.x+q.z*q.z)],4*slot);
    }else if(open.visible){
      const v=open.position,p=spout.position;
      coffeeTraces.set([v.x+p.x,v.y+p.y-h*.5,v.z+p.z,1],4*slot);
    }else coffeeTraces[slot*4+1]=-8;
  }
  function darkSteel(name,parameters,mode){
    const s=standard(name,parameters,mode===1?.084:.148,mode===1?.16:.281);
    const applyVolume=s.onBeforeCompile,program=s.customProgramCacheKey();
    s.onBeforeCompile=shader=>{
      applyVolume(shader);
      shader.uniforms.auLait={value:coffeeTraces};
      shader.uniforms.counterOrigin={value:group.position};
      shader.vertexShader='varying vec3 vBarPoint;uniform vec3 counterOrigin;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',`
        #include <worldpos_vertex>
        vec4 barPosition=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          barPosition=instanceMatrix*barPosition;
        #endif
        vBarPoint=(modelMatrix*barPosition).xyz-counterOrigin;
      `);
      shader.fragmentShader='varying vec3 vBarPoint;uniform vec4 auLait[2];\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        {
          vec3 P=vBarPoint;
          vec3 N=inverseTransformDirection(normal,viewMatrix),D=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
          vec3 R=reflect(-D,N);
          float edge=pow(1.-clamp(dot(N,D),0.,1.),3.65);
          float micro=length(vec2(dFdx(P.x),dFdy(P.x)));
          float fine=1.-smoothstep(.00055,.0041,micro);
          float far=1.-smoothstep(3.,9.,length(vViewPosition));
          vec3 lightRoom=vec3(1.16,.876,.573);
          if(R.y>.03){
            // Downlight row above the machine. Their sixty-three millimetre
            // diffuser radii and the continuous cove give the warm glints.
            float rise=(3.30-P.y)/R.y;
            vec2 h=P.xz+R.xz*rise;
            float row=clamp(floor((-h.y-22.414)/1.797+.5),0.,4.);
            vec2 lamp=h+vec2(27.628-mod(row,2.)*.052,22.414+row*1.797);
            lamp.x-=clamp(floor(lamp.x/1.832+.5),-1.,2.)*1.832;
            float cove=abs(h.y+22.241)+max(0.,abs(h.x+27.266)-6.343);
            float lobe=exp(-dot(lamp,lamp)*${mode===1?'13.6':'4.87'})+.274*exp(-cove*5.6);
            outgoingLight+=lightRoom*(${mode===1?'1.182':'0.117'}+edge*.439)*lobe*far;
          }
          ${mode===1?`
            float lines=P.x*14240.+.37*sin(P.z*94.21+21.42*P.y)+P.y*7152.;
            float mill=.906+.065*sin(lines* .834)*sin(lines* .192)+.082*sin(lines+sin(lines*1.33));
            outgoingLight*=mix(1.,mill,fine);
            outgoingLight*=.788;
            float bar=abs(R.z+.374)+.342*abs(R.x+.711);
            outgoingLight+=vec3(1.,.904,.768)*(.182+.29*edge)*exp(-bar*3.8);
            outgoingLight+=vec3(.429,.539,.616)*(.54*edge+.16*max(0.,-R.z));
          `:mode===2?`
            float radius=length(P.xz-vec2(-27.431+.229*sign(P.x+27.431),-24.007));
            float stain=abs(radius-.0469-.0007*sin(P.x*218.)-.00038*sin(P.z*773.));
            float wet=1.-smoothstep(.00042,.0018,stain);
            outgoingLight*=.89+.061*sin(P.z*3693.)*sin(P.x*2721.-P.z*3192.)*fine;
            outgoingLight+=lightRoom*wet*(.021+edge*.126);
          `:`
            float fleck=sin(1031.41*P.x+79.*sin(P.z*271.2))*sin(P.z*1231.7-P.x*757.)*sin(P.x*298.+P.z*154.);
            outgoingLight*=1.+.086*fleck*fine;
            vec2 pair=vec2(abs(P.x+27.431),P.z+23.879);
            float rPad=length(pair-vec2(.229,-.128));
            float rTray=length(max(vec2(0.),abs(pair-vec2(.188,0.))-vec2(.069,.053)));
            outgoingLight*=.677+.323*smoothstep(.067,.105,rPad);
            outgoingLight*=.647+.353*smoothstep(.004,.046,rTray);
          `}
          if(far>.001&&P.y<1.079&&abs(P.x+27.43)<.743){
            int i=P.x< -27.431?0:1;
            vec4 cup=auLait[i];
            if(cup.w>.341&&cup.y>1.013&&cup.y<1.415){
              float radius=i==0?.048:.044;
              float bottom=cup.y-P.y;
              float barNear=length(cup.xz-P.xz);
              float hGap=max(0.,bottom);
              float contact=(1.-smoothstep(radius*.568,radius*1.41,barNear))*exp(-hGap*48.13);
              float halo=(1.-smoothstep(.017,.106,barNear))*exp(-hGap*19.2);
              outgoingLight*=1.-far*(.551*contact+.234*halo);
              if(R.y>.018){
                float h=i==0?.184:.163;
                float along=clamp(dot(cup.xz-P.xz,R.xz)/max(.0001,dot(R.xz,R.xz)),hGap/R.y,(hGap+h)/R.y);
                vec3 a=P+along*R;
                float v=clamp((a.y-cup.y)/h,0.,1.);
                float d=length(cup.xz-a.xz)-radius*mix(.711,1.01,v);
                float blur=${mode===1?'.006':'.019'}+along*.082;
                float amount=1.-smoothstep(-blur,blur,d);
                vec3 shell=i==0?mix(vec3(.431,.089,.137),vec3(.792,.312,.321),v):
                                    mix(vec3(1.09,.954,.812),vec3(.348,.165,.057),smoothstep(.18,.31,v)*(1.-smoothstep(.63,.721,v)));
                outgoingLight=mix(outgoingLight,shell*(.897+.17*edge),amount*far*(${mode===1?'.539':mode===2?'.070':'.052'}+.167*edge));
              }
            }
          }
        }
        #include <opaque_fragment>`);
    };
    s.customProgramCacheKey=()=>program+'-0122-'+mode;
    return s;
  }
  function coffeeBarSurfaces(){
    darkSteel('dripSteel',{roughness:.281,metalness:.594},1);
    darkSteel('silicone',{roughness:.493,metalness:.075},2);
    darkSteel('barQuartz',{roughness:.269,metalness:.048},0);
    frostGlass();
  }

  // Stock a chamfered millimetre-scale fitting. A measured radius is
  // maintained across short and long edges of the same extrusion.
  function barFitting(name,w,h,d,r){
    if(protos.has(name))return name;
    const g=new T.BoxGeometry(w,h,d,5,5,5),p=g.attributes.position,n=g.attributes.normal;
    const dim=[w*.5,h*.5,d*.5],deltas=V();
    for(let i=0;i<p.count;i++){
      const xyz=[p.getX(i),p.getY(i),p.getZ(i)];
      for(let j=0;j<3;j++){
        const t=xyz[j]/dim[j],u=Math.min(1,Math.abs(t));
        deltas.setComponent(j,Math.sign(t)*Math.max(0,(u-.21)/.79));
        xyz[j]=Math.sign(t)*Math.min(1,u/.21)*(dim[j]-r);
      }
      deltas.normalize();
      n.setXYZ(i,deltas.x,deltas.y,deltas.z);
      p.setXYZ(i,...xyz.map((v,k)=>v+r*deltas.getComponent(k)));
    }
    n.needsUpdate=p.needsUpdate=true;
    g.setAttribute('color',new T.BufferAttribute(new Float32Array(p.count*3).fill(1),3));
    protos.set(name,g);return name;
  }
  function dripTray(x,z,tx,tz,ice){
    const grate=barFitting('drip tray',.148,.021,.113,.0024);
    const rail=barFitting('drip slat',.009,.006,.106,.00139);
    stamp(grate,'dripSteel','#afa799',x,1.047,z,1,1,1);
    box(x,1.0576,z,.141,.0014,.103,'matte','#26221c');
    for(let k=-4;k<=4;k++)stamp(rail,'dripSteel',k%2?'#d4d5cb':'#ced2cd',x+k*.016,1.061,z,1,1,1);
    for(let side of [-1,1]){
      const zc=z+side*.0524;
      box(x,1.0583,zc,.146,.0029,.00371,'dripSteel','#d7d5c9');
      for(let sign of [-1,1]){
        const xc=x+sign*.0704;
        cylinder(xc,1.0598,zc,.0021,.0014,'dripSteel','#efeee6',false,9);
        box(xc,1.06054,zc,.0031,.00019,.00057,'matte','#332a23',.513+sign*1.042);
      }
    }
    // Copper registration ring and inset silicone surface. A bent radial
    // notch indicates which side of the dispenser holds the cold drink.
    cylinder(tx,1.0397,tz,.0728,.0078,'coffeeOak','#654233',false,52);
    cylinder(tx,1.04362,tz,.07391,.00172,'bronze','#a87e4f',false,52);
    cylinder(tx,1.04495,tz,.0725,.00116,'coffeeOak','#513527',false,52);
    cylinder(tx,1.04603,tz,.0688,.00203,'silicone',ice?'#514236':'#403930',false,52);
    for(let i=-2;i<=2;i++){
      const a=PI+i*.043;
      cylinder(tx+.07104*Math.sin(a),1.04558,tz+.07104*Math.cos(a),.00083,.00032,'enamel',ice?'#ce7388':'#dcb682',false,6);
    }
  }

  // Contact caps sit on the tapered clear sleeve. Their flattened contact
  // base follows the local wall; larger beads sag towards the foot.
  function coldSleeve(mesh,h,r,tag){
    const prevSeed=seed;seed=93425+tag*257;
    const geo=protoGeo('condense');
    const instances=new T.InstancedMesh(geo,mat.coldDew,167);
    instances.name='0122 · 冰饮凝露';
    const rot=new T.Quaternion(),m=new T.Matrix4(),p=V(),f=V();
    const top=h-.018;
    for(let j=0;j<instances.count;j++){
      const y=rand(.011,top-.002);
      let phi=rand(0,TAU);
      if(y>h*.249&&y<h*.76&&Math.abs(phi-PI)<.736)phi=PI+(phi>PI?1:-1)*rand(.772,1.92);
      const fac=TAU/28,segment=(phi+fac*.5)%fac-fac*.5;
      const R=lerp(.749,.97,(y-.002)/(top-.002))*r*Math.cos(.5*fac)/Math.cos(.5*fac-Math.abs(segment));
      const d=.00033+.00124*Math.pow(random(),2.14)+.00021*(j%5===4);
      const x0=Math.sin(phi),z0=Math.cos(phi);
      p.set(x0*(R-.000083),y-h*.5,z0*(R-.000083));
      f.set(d,d*rand(1,1.38),d*rand(.478,.754));
      rot.setFromEuler(E.set(.064,phi,Math.sin(phi*8.21)*.168,'YXZ'));
      m.compose(p,rot,f);instances.setMatrixAt(j,m);
    }
    instances.renderOrder=5;
    mesh.add(instances);seed=prevSeed;
    return instances;
  }
  function frostGlass(){
    const g=new T.SphereGeometry(1,7,5);
    const p=g.getAttribute('position');
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      p.setXYZ(i,x*(1-.173*y),y,Math.max(-.331,z)*(1-.215*y));
    }
    g.computeVertexNormals();protos.set('condense',g);
    const dew=new T.MeshStandardMaterial({name:'Lynn · cold dew',color:'#d49b9d',roughness:.146,metalness:.111,opacity:.614,
      side:T.FrontSide,transparent:true,depthWrite:false});
    lightMaterial(dew,'dew',.186,.241);
    const hook=dew.onBeforeCompile,stamp=dew.customProgramCacheKey();
    dew.onBeforeCompile=s=>{
      hook(s);
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 dropView=normalize(vViewPosition);
        vec3 dropN=inverseTransformDirection(normal, viewMatrix);
        vec3 rayD=inverseTransformDirection(reflect(-dropView,normal),viewMatrix);
        float bandD=pow(max(0.,dot(rayD,vec3(-.612,.608,-.505))),12.)
                   +pow(max(0.,dot(rayD,vec3(.187,.971,.154))),29.);
        float glintD=pow(1.-abs(dot(dropView,normal)),2.);
        float tintD=smoothstep(-.715,.901,dropN.y);
        outgoingLight=outgoingLight*mix(vec3(.192,.134,.093),vec3(1.1,.873,.843),tintD)
                    +vec3(1.,.892,.76)*bandD*1.61+vec3(.191,.211,.273)*glintD;
        diffuseColor.a=min(.886,diffuseColor.a*(.82+.46*glintD+bandD));
        #include <opaque_fragment>`);
    };
    dew.customProgramCacheKey=()=>stamp+'-dew1';
    mat.coldDew=dew;materials.add(dew);
  }

  // Warm plume resolved in world space. Keep advected parcels behind
  // a moving cup and switch from the open surface to its sipping port.
  function thermalWake(h,r,x,y,z){
    const count=76, duration=1.19, step=duration/count;
    const geo=new T.PlaneGeometry(1,1);
    const density=new T.InstancedBufferAttribute(new Float32Array(count*3),3);
    const heat=new T.ShaderMaterial({
      name:'Lynn · espresso vapour',transparent:true,depthWrite:false,depthTest:true,
      vertexShader:`
        attribute vec3 cloud;
        varying vec3 mist;
        varying vec2 parcel;
        void main(){
          vec4 centre=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
          vec2 q=position.xy*2.;
          float a=cloud.y;
          vec2 lift=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
          centre.xy+=lift*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
          gl_Position=projectionMatrix*centre;
          mist=cloud;
          parcel=q;
        }`,
      fragmentShader:`
        varying vec3 mist;
        varying vec2 parcel;
        void main(){
          vec2 q=parcel;
          q.x+=.19*sin(mist.z+q.y*4.23);
          float edge=max(0.,1.-dot(q,q));
          float alpha=mist.x*edge*edge*(.81+.19*sin(mist.z+4.*q.y-3.*q.x));
          gl_FragColor=vec4(1.18,1.065,.904,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    materials.add(heat);geo.setAttribute('cloud',density);
    const haze=new T.InstancedMesh(geo,heat,count);
    haze.name='0122 · 杯口热气';haze.frustumCulled=false;haze.renderOrder=6;
    haze.visible=false;loose.add(haze);
    haze.instanceMatrix.setUsage(T.DynamicDrawUsage);
    density.setUsage(T.DynamicDrawUsage);
    const trail=[],source=V(),previous=V(),last=V(),matrix=new T.Matrix4();
    const origin=V(...world([x,y,z])),tmp=V(),up=V();
    let dt0=0,index=0,clock=0,age=-1,live=null;
    function reset(){trail.length=0;index=dt0=clock=0;age=-1;live=null;haze.visible=false}
    function animate(dt){
      dt=Math.min(.09,Math.max(0,dt));
      clock+=dt;
      if(age<0&&!trail.length)return;
      age+=dt;
      let emissivity=0,width=.0022,diameter=.0067;
      if(live&&live.mesh.visible){
        const m=live.mesh;
        up.set(0,1,0).applyQuaternion(m.quaternion);
        source.set(0,h*.5+.002,-r*.829).applyQuaternion(m.quaternion).add(m.position);
        emissivity=Math.min(1,Math.max(0,(up.y-.71)*4.))*Math.exp(-age/28)*.0144;
        if(Math.abs(m.position.y-origin.y)>1.35||age>82)emissivity=0;
      }else if(live===null&&age>=0&&age<2.01){
        emissivity=Math.min(1,age*3.4)*.0251;
        width=.0074;diameter=.0122;
      }
      if(live&&emissivity<.0009)age=-1;
      const near=(!boardEye||boardEye.distanceToSquared(source)<6.2*6.2);
      if(!near){trail.length=0;haze.visible=false;return}
      if(!trail.length||previous.distanceToSquared(source)>.073)previous.copy(source);
      if(age>=0){
        dt0+=dt;
        while(dt0>=step){
          dt0-=step;
          const f=1-dt0/Math.max(dt,1e-5),j=index++,phase=j*2.39996;
          const k=tmp.copy(previous).lerp(source,clamp(f));
          trail.push({x:k.x+width*Math.sin(phase),y:k.y,z:k.z+width*Math.cos(phase),size:diameter,hot:emissivity,
                      time:clock-dt0,spin:phase,t:clock*8.74+j*.139});
        }
      }
      previous.copy(source);
      while(trail.length&&(trail.length>count||clock-trail[0].time>=duration))trail.shift();
      let n=0;
      for(const p of trail){
        const a=clock-p.time,u=a/duration,q=p.t;
        const z0=.019*Math.sin(q*1.38-4.52*a)+.009*Math.sin(p.spin-.74*a);
        const x0=.018*Math.sin(q+5.87*a)+.006*Math.cos(p.spin+.43*a)-.009;
        const d=p.size+(.017+.006*Math.sin(q))*u+.013*u*u;
        const gain=p.hot*Math.min(1,u*18)*Math.pow(1-u,1.49)*(.85+.15*Math.sin(p.spin));
        last.set(p.x+x0*a,p.y+a*(.109+.015*Math.sin(q)+.059*a),p.z+z0*a);
        matrix.makeScale(d,d*1.82,d);matrix.setPosition(last);haze.setMatrixAt(n,matrix);
        density.setXYZ(n,gain,.32*Math.sin(q-a*3.11),q+3.31*a);n++;
      }
      haze.visible=n>0;haze.count=n;density.needsUpdate=true;haze.instanceMatrix.needsUpdate=true;
    }
    return {animate,reset,sample(u,height,item){
      if(u<1.19)return;
      if(u<3.103){
        if(age<0||live){age=0;live=null}
        source.copy(origin);source.y+=height;
      }else if(live!==item){live=item;age=0}
    }};
  }

  // North forecourt. Coordinates come from the calibrated centre of the
  // inscription and the three palms in the university panorama. All street
  // furniture is placed on the same triangle surface as the player.
  const siteAt=(x,z)=>typeof H==='function'?H(baseX+x,baseZ+z)-ground:GRADE;
  const localSite=(x,z)=>[x+166.69,z-228.262];
  const gardenHeading=-2.3167;
  const gardenStone=localSite(-164.18,169.32);
  const gardenPoint=(u,v)=>local(gardenStone[0],gardenStone[1],gardenHeading,u,v);
  function pathPoint([x,z],up=0){return [x,siteAt(x,z)+up,z];}
  function gardenMaterial(key,desc){
    const m=new T.MeshStandardMaterial({name:'Lynn · '+key,side:T.DoubleSide,vertexColors:true,...desc});
    materials.add(m);mat[key]=m;return m;
  }
  function practical(p,aim,intensity,radius,color,cone=.236,inner=.818){
    const [x,y,z]=world(p);
    lights.push({x,y,z,c:color,intensity,radius,aim:world(aim),cone,inner});
  }
  function gardenObject(geo,material,name,position,turn=0,shadows=true){
    const m=new T.Mesh(geo,material);
    m.name=name;m.position.set(...position);m.rotation.y=turn;
    m.castShadow=shadows;m.receiveShadow=true;
    getZone('garden').add(m);return m;
  }
  function graniteMaps(){
    const n=384,shade=new Uint8Array(n*n*4),normal=new Uint8Array(n*n*4);
    const field=new Float32Array(n*n),bump=new Float32Array(n*n);
    const wrap=(x,y)=>((x+n)%n)+n*((y+n)%n);
    // Weathered mica and quartz speckling. Each octave repeats seamlessly.
    for(let cells of [3,6,12,24,48,96]){
      const octave=Array.from({length:cells*cells},()=>rand(-1,1));
      const at=(x,y)=>octave[(x%cells)+(y%cells)*cells];
      const scale=cells/n;
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const u=i*scale,v=j*scale,x=Math.floor(u),y=Math.floor(v),a=u-x,b=v-y;
        const t=a*a*(3-2*a),s=b*b*(3-2*b);
        const value=lerp(lerp(at(x,y),at(x+1,y),t),lerp(at(x,y+1),at(x+1,y+1),t),s);
        field[i+n*j]+=value*(cells===3?.081:.067);
        bump[i+n*j]+=value*.561;
      }
    }
    for(let i=0;i<n*n;i++){
      const dust=random(),gray=rand(-.14,.14)+(dust<.073?-.32:dust>.912?.24:0);
      const shade0=clamp(.772+field[i]+gray,.176,.998);
      bump[i]+=gray;
      const warm=dust<.806?field[i]*.48:0;
      shade.set([shade0*255,clamp(shade0*.973-warm*.669)*255,clamp(shade0*.894-warm)*255,255],i*4);
    }
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const dx=bump[wrap(i-1,j)]-bump[wrap(i+1,j)],dy=bump[wrap(i,j-1)]-bump[wrap(i,j+1)];
      const r=127.499/Math.hypot(dx,dy,1);
      normal.set([128+dx*r,128+dy*r,128+r,255],(i+n*j)*4);
    }
    const texture=(bytes,srgb=false)=>{
      const t=new T.DataTexture(bytes,n,n,T.RGBAFormat);
      if(srgb)t.colorSpace=T.SRGBColorSpace;
      t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
      t.anisotropy=4;t.generateMipmaps=true;t.needsUpdate=true;textures.add(t);return t;
    };
    return {map:texture(shade,true),normalMap:texture(normal),normalScale:new T.Vector2(.59,.54)};
  }
  function stoneMarker(){
    const p0=pathPoint(gardenStone),half=2.343;
    const stone=gardenMaterial('inscription',{roughness:.792,metalness:.024,...graniteMaps()});
    const index=[],points=[],uv=[],tone=[];
    const cross=x=>{
      const u=x/half;
      const end=Math.pow(Math.max(.000002,1-Math.pow(u,6)),.239);
      const top=1.689-.315*clamp((x-.036)*1.092)-.122*clamp((x-1.517)*2.34)
          +.029*Math.sin(5.47*x)+.018*Math.sin(7.02*x+1.378)+.011*Math.cos(12.146*x);
      return [top*.427-.053,(top*.578+.149)*end,(.77+.045*Math.sin(x*3.7)+.08*Math.cos(x*2.21))*end];
    };
    const zFace=(x,y,side=1)=>{
      const [c,r,d]=cross(x),v=clamp((y-c)/r,-1,1);
      const grain=.009*Math.sin(21.02*x+5.412*y)+.015*Math.cos(12.01*y+x*2.481)+.039*Math.cos(3.11*x+y*5.817);
      const eroded=(1.-clamp((1.56-Math.abs(x))*2.4)*clamp((1.34-y)*3.2)*clamp((y-.159)*5.2));
      return side*d*Math.pow(Math.max(0,1-Math.pow(v,4)),.267)
        +(.86-y)*.238+.044*Math.cos(x*2.407-.525)+grain*(.398+eroded*1.21);
    };
    const nx=102,ny=50;
    for(let i=0;i<=nx;i++){
      const x=half*Math.sin((i/nx-.5)*PI),[c,r]=cross(x);
      for(let j=0;j<=ny;j++){
        const a=TAU*j/ny,s=Math.sin(a),side=Math.cos(a)<0?-1:1;
        const y=c+r*Math.sign(s)*Math.pow(Math.abs(s),.792),z=zFace(x,y,side);
        points.push(x,y,z);uv.push(x*.484,z*.162-y*.394+j/ny*1.669);
        const color0=tint('#e0b994',(.881+.077*Math.cos(4.75*x+2.719*y)+.043*Math.sin(z*17.09-x))*(.536+.521*clamp(y*1.98)));
        tone.push(color0.r,color0.g,color0.b);
        if(i<nx&&j<ny){
          const k=i*(ny+1)+j,l=k+ny+1;
          index.push(k,l,l+1,k,l+1,k+1);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(tone,3));
    g.setIndex(index);g.computeVertexNormals();
    gardenObject(g,stone,'琳恩广场 · 花岗岩校名石',p0,gardenHeading);
    // The same official vector lettering is used at the main entrance.
    // Each vertex follows the relief of this boulder instead of floating
    // on a tangent plane in front of the rough face.
    const shapes=[],width=3.416;
    const path=(obj,chain)=>{
      for(let i=0;i<chain.length;i++){
        const [u,v]=chain[i];obj[i?'lineTo':'moveTo'](u*width-.177,.464+v*width*.826);
      }
      obj.closePath();return obj;
    };
    for(const [outer,...cuts]of lynnLettering.name.shapes){
      const s=path(new T.Shape(),outer);for(const cut of cuts)s.holes.push(path(new T.Path(),cut));
      shapes.push(s);
    }
    const ink=new T.ExtrudeGeometry(shapes,{depth:.0215,bevelEnabled:false,steps:1,curveSegments:1});
    const a=ink.attributes.position;
    for(let k=0;k<a.count;k++)a.setZ(k,a.getZ(k)+zFace(a.getX(k),a.getY(k))+.0026);
    ink.computeVertexNormals();
    const enamel=gardenMaterial('engraved',{color:'#16534f',metalness:.226,roughness:.511,vertexColors:false});
    gardenObject(ink,enamel,'新绿题字 · 南方科技大学',p0,gardenHeading);
    collider(p0[0],p0[1]+.716,p0[2],half*1.739,1.528,1.584,gardenHeading);
    const face=pathPoint(gardenPoint(-.15,.915),.797);
    interact.push({label:'看校名石',pos:world(face),reach:2.83,action:()=> '南方科技大学 · 琳恩图书馆北广场'});
  }

  const palmGust={value:new T.Vector4()};
  function animatePalm(t){
    const angle=(climate?.bearing??117)*PI/180;
    const speed=Math.max(.1,climate?.airSpeed??2.3);
    const strength=1.-Math.exp(-speed*.171);
    palmGust.value.set(-Math.sin(angle)*strength,Math.cos(angle)*strength,t%4201,speed);
  }
  function palmFinish(){
    // Local uv.x follows the rachis and uv.y measures the distance to the
    // midrib. Stems have a shorter lever than the individual leaflets.
    const m=gardenMaterial('palm',{roughness:.663,metalness:0});
    m.onBeforeCompile=s=>{
      s.uniforms.palmFlow=palmGust;
      s.vertexShader='uniform vec4 palmFlow;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float phase=position.x*.254+position.z*.716+position.y*.553;
        float low=sin(palmFlow.z*1.115+phase);
        float high=sin(palmFlow.z*4.754+phase*2.163+.091*palmFlow.w);
        float impulse=uv.x*(.383+.123*low)+uv.y*(.115+.069*high);
        transformed.xz+=palmFlow.xy*impulse;
        transformed.y-=length(palmFlow.xy)*(.061*low*uv.x+.053*high*uv.y);
      `);
      s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        // Backlit leaves transmit a green-yellow fraction of the sunlight.
        #if NUM_DIR_LIGHTS > 0
          float wrapped=max(0.,.16-dot(normal,directionalLights[0].direction));
          totalEmissiveRadiance+=diffuseColor.rgb*directionalLights[0].color*wrapped*.107;
        #endif
      `);
    };
    m.customProgramCacheKey=()=>'royalPalm1';
    gardenMaterial('gardenBark',{roughness:.875,metalness:0});
    gardenMaterial('petal',{roughness:.877,metalness:0});
    gardenMaterial('bed',{roughness:.971,metalness:.003,map:campusTextures?.bark??null});
  }
  function royalPalm(p,height,lean,dir){
    const [x,y,z]=pathPoint(p),trunk=height-1.141;
    const aimV=[Math.cos(dir),Math.sin(dir)];
    const stem=t=>[x+aimV[0]*lean*t*t+.077*Math.sin(t*5.77),y+t*height,z+aimV[1]*lean*t*t];
    const radius=t=>.229+.127*Math.exp(-15.61*t)+.088*Math.sin(PI*t)*Math.exp(-3.1*t)-.067*t
      +.055*Math.exp(-((t-.814)**2)/.00286)-.069*clamp((t-.902)*9);
    const cuts=11,loops=45;
    for(let k=0;k<loops;k++){
      const a=k/loops,b=(k+1)/loops,h0=stem(a),h1=stem(b),m=.974+.068*Math.cos(k*.826);
      const crown=a>.825;
      const base=crown?'#6b8338':a<.164?'#756a53':a<.65?'#b7b3a1':'#bdb795';
      const tip=tint(base,m);
      for(let i=0;i<cuts;i++){
        const u=TAU*i/cuts,v=TAU*(i+1)/cuts;
        const q=(c,r,a)=>[c[0]+r*Math.cos(a),c[1],c[2]+r*Math.sin(a)];
        const r1=radius(a),r2=radius(b);
        const A=q(h0,r1,u),B=q(h0,r1,v),C=q(h1,r2,v),D=q(h1,r2,u);
        const T0=lerp(.014,.039,random());
        const E=A.map((x,j)=>lerp(x,D[j],T0)),F=B.map((x,j)=>lerp(x,C[j],T0));
        quad('gardenBark',tip,E,D,C,F,IDENTITY_UV,[.826,1.171,1.064,.882]);
        quad('gardenBark',tip,A,E,F,B,IDENTITY_UV,[.963,.481,.51,.902]);
      }
    }
    collider(x,y+trunk*.5,z,.532,trunk,.531);
    const colors=['#3f6026','#557e3a','#314c1c','#5f7d3b','#536e29','#233e17','#587125'];
    const crown=stem(1);
    const vector=(p,f,ax,v,h)=>[p[0]+Math.cos(ax)*f-Math.sin(ax)*v,p[1]+h,p[2]+Math.sin(ax)*f+Math.cos(ax)*v];
    for(let k=0;k<18;k++){
      const a=dir+k*2.39996+rand(-.08,.082);
      const q=k/17,start=stem(.889+.108*q);
      const l=rand(2.87,3.635)*(.843+.224*Math.sin(PI*q))*(1.-Math.pow(q,8)*.68);
      const up=1.22+1.637*q,down=(3.141-.68*q)*(1-q*.717);
      const blade=(t,s=0)=>vector(start,l*(t+.088*Math.sin(PI*t)),a,s+.159*t*t,up*t+1.45*Math.sin(PI*t*.87)-down*Math.pow(t,2.076));
      const col=k<2?'#807038':pick(colors);
      for(let j=0;j<14;j++){
        const t0=j/14,t1=(j+1)/14,wa=.005+.066*(1.-t0),wb=.005+.066*(1.-t1);
        quad('palm',k<3?'#888456':'#83974b',blade(t0,-wa),blade(t0,wa),blade(t1,wb),blade(t1,-wb),
          [[t0,0],[t0,0],[t1,0],[t1,0]],[.711,.91,.925,1.149]);
      }
      const leaves=Math.round(28*l/3.4);
      for(let side of [-1,1])for(let j=0;j<leaves;j++){
        const t=.11+.875*(j+rand(.13,.87))/leaves;
        const mid=blade(t),leaf=.328+.558*Math.sin(PI*Math.pow(t,.95));
        const len=leaf*rand(.74,1.013),w=rand(.024,.055);
        const lift=rand(-.092,.182),sag=(1.-q*.51)*rand(.368,.682);
        const dir0=a+side*(1.486-.881*t+rand(-.117,.097));
        const P=(r,h)=>vector(mid,len*r,dir0,h,lift*r+Math.sin(PI*r)*.138-sag*r*r);
        const gg=tint(col,rand(.831,1.241));
        quad('palm',gg,P(.0,-w*.61),P(.435,-w),P(.435,w),P(.0,w*.61),
          [[t,0],[t,.435],[t,.435],[t,0]],[.776,.881,1.181,.94]);
        quad('palm',gg,P(.435,-w),P(.986,-.0029),P(.986,.0029),P(.435,w),
          [[t,.435],[t,.99],[t,.99],[t,.435]],[.881,.91,.717,1.181]);
      }
    }
    for(let q=0;q<4;q++){
      const a=dir+q*TAU/4;
      const T=vector(crown,.18,a,0,.021);
      const F=vector(crown,1.02,a,.092,1.627);
      const P=vector(crown,.76,a,-.114,1.256);
      tri('palm','#729342',T,P,F,[[0,0],[.53,.68],[1,.9]]);
    }
  }
  // The paired crescents are separate planting beds. Their profiles are
  // built first to preserve the red and green rings at pedestrian distance.
  function azaleaBeds(){
    const [cx,base,cz]=pathPoint(gardenStone);
    const h=(a,b)=>siteAt(...gardenPoint(a,b))-base;
    const zSlope=(h(0,2)-h(0,-1))*.3333,xSlope=(h(3,0)-h(-3,0))/6;
    const leafTints=['#40581c','#536924','#36592e','#5d7720','#687b22','#314c1b'];
    const bloomTints=['#ae2019','#ce2627','#c71620','#dc3824','#94312b','#b0232c'];
    for(let bed=0;bed<2;bed++){
      const red=bed===0;
      const origin=red?.357:.117;
      const at=(a,s,yoff=0)=>{
        const w=red?lerp(2.62,3.469,s):lerp(2.177,2.911,s);
        const r=red?lerp(1.598,2.734,s):lerp(.551,1.877,s);
        const u=w*Math.sin(a),v=r*Math.cos(a)+origin;
        const [x,z]=gardenPoint(u,v);
        const elev=red?.062+.093*Math.sin(s*PI):.206+.172*Math.sin(s*PI);
        return [x,base+xSlope*u+zSlope*v+elev+yoff,z];
      };
      const n=64;
      for(let j=0;j<n;j++){
        const a=TAU*j/n,b=TAU*(j+1)/n;
        for(let i=0;i<4;i++){
          const s=i*.25,t=s+.25;
          const col=red?pick(bloomTints):pick(leafTints);
          quad('bed',tint(col,.701),at(a,s),at(a,t),at(b,t),at(b,s),[[a,s],[a,t],[b,t],[b,s]]);
        }
        for(let s of [0,1]){
          const A=at(a,s),B=at(b,s),U=[A[0],base-.227,A[2]],V=[B[0],base-.227,B[2]];
          quad('bed',red?'#5c3421':'#284322',A,B,V,U,[[a,1],[b,1],[b,0],[a,0]],[1,1,.25,.25]);
          if(!s&&red)continue;
        }
      }
      inZone('perennials',()=>{
        for(let i=0;i<(red?1346:941);i++){
          const a=rand(0,TAU),s=rand(.017,red?1.074:.985);
          const [x,y,z]=at(a,s,red?rand(.003,.049):rand(.016,.091));
          const phi=rand(0,TAU);
          const cc=pick(leafTints);
          const P=(angle,r,h)=>[x+Math.cos(angle)*r,y+h,z+Math.sin(angle)*r];
          for(let j=0;j<3;j++){
            const b=phi+2.094*j,d=rand(.063,.158);
            const k=rand(.013,.071);
            quad('petal',cc,P(b,.0,-.081),P(b-.731,d*.538,-.016),P(b,d,k),P(b+.441,d*.68,.005),IDENTITY_UV,[.324,.69,1.21,.88]);
          }
          if(!red&&random()<.954)continue;
          const petal=red?pick(bloomTints):pick(['#ed6a32','#fc8150','#ff973b']);
          const r=red?rand(.039,.069):rand(.052,.082);
          for(let j=0;j<4;j++){
            const t=phi+TAU*j/4;
            quad('petal',petal,P(t,.003,.031),P(t-.607,r*.72,.073),P(t,r,.092),P(t+.798,r*.71,.061),IDENTITY_UV,[.531,.911,1.131,.779]);
          }
        }
      });
    }
  }

  function northGarden(){
    const save=seed;
    seed=1832601;
    palmFinish();stoneMarker();azaleaBeds();
    for(const [u,v] of [[-1.479,1.916],[1.345,1.802]]){
      const p=gardenPoint(u,v),a=pathPoint(p,.418),b=pathPoint(gardenPoint(u*.791,.712),.914);
      cylinder(p[0],a[1]-.135,p[1],.038,.276,'metal','#28312f',false,7);
      const o=a.map((x,j)=>lerp(x,b[j],.115));
      const m=a.map((x,j)=>lerp(x,b[j],.126));
      bar(a,o,.078,'metal','#344344',12);bar(o,m,.061,'light','#fff1bd',12);
      practical(a.map((x,j)=>lerp(x,b[j],.18)),b,3.921,3.96,0xffd996,.387,.772);
    }
    for(const [x,z,h,lean,angle]of [
      [-161.325,172.901,9.263,.247,.669],
      [-166.711,171.618,10.761,.337,3.141],
      [-166.181,173.821,8.543,.286,5.316]
    ]){
      const p=localSite(x,z);
      royalPalm(p,h,lean,angle);
      const f=plus(p,[-.643,-.777]);
      const L=pathPoint(f,.119);
      cylinder(f[0],L[1]-.085,f[1],.133,.106,'metal','#686459',false,16);
      cylinder(f[0],L[1]-.023,f[1],.111,.019,'light','#ffedbd',false,16);
      practical(L,pathPoint(p,3.28),18.93,10.11,0xffca76,.804,.962);
    }
    // Warm pedestrian luminaires beside the pool. Blue-white road lights
    // along the main avenue are placed separately by the campus streets.
    const head=gardenMaterial('gardenLED',{roughness:.51,color:0xffefd4,emissive:0xffbe6e,emissiveIntensity:.091});
    const heads=[];
    nights.push(t=>{head.emissiveIntensity=.071+32.81*t;});
    for(const [x,z,turn,h=3.844] of [[-169.386,175.637,-1.861],[-172.268,182.746,-1.512],[-185.854,183.647,2.16],[-189.693,184.884,2.51,3.416],[-204.236,193.133,-2.436,3.697],[-207.115,220.342,-1.348,3.191],
      [-152.147,262.818,-.167,3.472]]){
      const p=localSite(x,z),[X,Y,Z]=pathPoint(p);
      cylinder(X,Y+.128,Z,.123,.249,'metal','#555553',false,9);
      cylinder(X,Y+(h-.058)*.50,Z,.063,h-.171,'metal','#68716c',false,9);
      cylinder(X,Y+h-.206,Z,.081,.167,'metal','#4b5350',false,11);
      cylinder(X,Y+h-.138,Z,.169,.024,'metal','#555753',false,14);
      cylinder(X,Y+h-.062,Z,.143,.158,'gardenLED','#fff4da',false,16);
      cylinder(X,Y+h+.032,Z,.287,.049,'metal','#5c6863',false,16);
      cylinder(X,Y+h+.074,Z,.226,.032,'metal','#65726e',false,15);
      cylinder(X,Y+h+.097,Z,.157,.022,'metal','#636d68',false,14);
      for(let j=0;j<4;j++){
        const a=turn+j*PI*.5;
        box(X+.148*Math.cos(a),Y+h-.059,Z+.148*Math.sin(a),.016,.163,.017,'metal','#696a5e',a);
      }
      if(z>250){
        // A flared shoe, narrow service plate and spun metal cap.
        cylinder(X,Y+.302,Z,.081,.159,'metal','#4c5351',false,12);
        cylinder(X,Y+.395,Z,.073,.023,'metal','#889598',false,12);
        const [a,b]=local(X,Z,turn,0,.062);
        box(a,Y+.638,b,.054,.261,.009,'metal','#515957',turn);
        cylinder(X,Y+h+.117,Z,.083,.031,'metal','#535c59',false,15);
        cylinder(X,Y+h+.144,Z,.027,.043,'metal','#505757',false,11);
      }
      const t=local(X,Z,turn,0,1.64);
      practical(pathPoint(local(X,Z,turn,0,.173),h-.154),pathPoint(t,.059),119.31,13.722,0xffc054,-.204,.539);
      heads.push([X,Y+h-.061,Z]);
      collider(X,Y+(h-.104)*.5,Z,.14,h-.104,.14);
    }
    // The soffit of the portal throws a neutral wash onto the treads
    // and the reflected underside of the second-floor balcony.
    for(const [u,y,z,tx,ty,tz,color] of [
      [-7.163,8.128,-24.713,-6.746,3.427,-30.969,0xfff3ce],
      [-12.857,8.169,-25.614,-13.172,.158,-32.685,0xfff8e1],
      [-16.893,8.161,-24.089,-17.427,.208,-27.177,0xffe9c5],
      [-12.097,8.174,-21.272,-15.817,1.652,-21.731,0xf3f7ff]
    ]){
      cylinder(u,y+.119,z,.147,.053,'metal','#696d69',false,12);
      cylinder(u,y+.087,z,.127,.018,'gardenLED','#fff9ed',false,12);
      practical([u,y,z],[tx,ty,tz],194.64,15.862,color,.279,.819);
    }
    pathBloom(heads);curvedPlanter();seed=save;
  }
  // Small diffraction glints are attached to the actual diffusers. The
  // depth buffer occludes them behind the tree crowns and the stone wall.
  function pathBloom(points){
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
    const size={value:1000},power={value:0};
    const material=new T.ShaderMaterial({
      name:'Lynn · warm garden optics',uniforms:{height:size,power},
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
        uniform float height;
        varying float strength;
        void main(){
          vec4 eye=modelViewMatrix*vec4(position,1.);
          float d=-eye.z;
          strength=smoothstep(1.,6.,d)*(1.-smoothstep(64.,139.,d));
          eye.xyz*=1.-.154/max(1.,d);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(1.91*height*projectionMatrix[1][1]/max(1.,d),8.,140.);
        }`,
      fragmentShader:`
        varying float strength;
        uniform float power;
        void main(){
          vec2 p=gl_PointCoord-.5;
          float r=length(p)*2.;
          float a=atan(p.y,p.x);
          float glow=.55*exp(-7.9*r)+.107*exp(-2.71*r);
          float rays=pow(max(0.,cos(a*6.+.12)),18.)*.65*exp(-5.41*r);
          float l=(glow+rays)*(1.-smoothstep(.52,1.,r))*strength*power;
          gl_FragColor=vec4(vec3(1.,.737,.266)*l,1.);
        }`
    });
    const flare=new T.Points(geom,material),v=new T.Vector2();
    flare.name='庭院光晕';
    flare.onBeforeRender=r=>{size.value=r.getDrawingBufferSize(v).y;};
    getZone('garden').add(flare);
    nights.push(t=>{power.value=2.99*t*t;flare.visible=t>.019;});
  }
  function curvedPlanter(){
    // The photograph pins down the inside lip of the curb. The last two
    // sections turn away from the pedestrian path and the campus shuttle.
    const spine=[[-186.946,145.39],[-186.468,149.91],[-186.362,152.07],
      [-186.44,154.89],[-186.68,156.93],[-187.29,159.69],[-188.63,163.67],
      [-190.036,167.02],[-191.85,169.49],[-194.345,171.72],[-196.107,172.586]];
    const pts=spine.map(([x,z])=>localSite(x,z));
    const path=new T.CatmullRomCurve3(pts.map(([x,z])=>V(x,0,z)),false,'centripetal');
    const seedCrown=seed;
    const ring=path.getSpacedPoints(38).map(v=>[v.x,v.z]);
    const normal=ring.map((v,i)=>left(unit(ring[Math.max(0,i-1)],ring[Math.min(i+1,ring.length-1)])));
    const cap=gardenMaterial('gardenCap',{roughness:.299,metalness:.155});
    const leaf=gardenMaterial('hedge',{roughness:.663,metalness:.025});
    nights.push(()=>{
      const wet=climate?.wet??0;
      cap.roughness=.271-.204*wet;cap.metalness=.094+.188*wet;
      leaf.roughness=.556-.199*wet;
    });
    for(let i=0;i<ring.length-1;i++){
      const a=ring[i],b=ring[i+1],n=left(unit(a,b)),m=mix2(a,b,.5),h=siteAt(...m);
      const h0=siteAt(...a),h1=siteAt(...b);
      const range=(t,d,y)=>to3(mix2(offset(a,normal[i],d),offset(b,normal[i+1],d),t),lerp(h0,h1,t)+y);
      const band=(from,to,lo,hi,key,tone,cap=false)=>{
        const a0=range(0,from,lo),a1=range(0,to,hi),b0=range(1,from,lo),b1=range(1,to,hi);
        const k=cap?.997:1;
        quad(key,tone,a0,a1,b1,b0);
        if(cap){
          const c=tint(from<0?'#aaada7':tone,rand(.924,1.071));
          quad(key,c,range(.003,from,lo+.0028),range(.003,to,hi+.0028),range(k,to,hi+.0028),range(k,from,lo+.0028));
        }
      };
      band(-.213,-.213,-.091,.411,'stone','#a9a092');
      band(-.256,-.256,.399,.478,'gardenCap','#bbb7ad');
      band(-.256,.266,.478,.478,'gardenCap','#68675f',true);
      band(.266,.266,.478,.389,'stone','#bebdb6');
      band(.266,1.37,.399,.399,'bed','#564539');
      band(1.37,1.37,.405,-.056,'stone','#928678');
      band(1.305,1.714,.455,.455,'gardenCap','#98988f',true);
      band(1.714,1.714,.455,.371,'gardenCap','#a8a59d');
      band(1.53,1.53,.371,-.068,'stone','#9e998c');
      const [cx,cz]=offset(m,n,.647);
      collider(cx,h+.206,cz,len(a,b)+.019,.49,1.86,rot(a,b));
      const border=offset(m,n,-.231);
      box(border[0],h+.028,border[1],len(a,b),.033,.093,'metal','#535348',rot(a,b));
      for(let j of [.11,.368,.61,.878]){
        for(let off of [.504,1.045]){
          const cen=offset(mix2(a,b,j),n,off+rand(-.053,.053));
          const c=pick(['#5c7130','#485d28','#4c672f','#697732','#5e6823','#6c8326']);
          const r=rand(.315,.385);
          stamp('ball','hedge',tint(c,.614),cen[0],h+.572,cen[1],r*.879,r*.647,r*.865,rot(a,b));
          inZone('perennials',()=>hedgeLeaf(cen,h,r,c));
        }
      }
      if(i%5===1){
        const [x,z]=offset(m,n,-.047);
        seating.push({x:x+baseX,y:h+.481+ground,z:z+baseZ,a:Math.atan2(-n[0],n[1]),scope:getZone(zone),posture:{floorY:ground+h},label:'坐在北广场花坛边'});
      }
    }
    for(let i of [0,ring.length-1]){
      const p=ring[i],n=normal[i],a=offset(p,n,-.215),b=offset(p,n,1.605),h=siteAt(...p);
      strip(a,b,h-.091,h+.409,.135,'stone','#9b9289');
      strip(a,b,h+.409,h+.479,.274,'gardenCap','#ada99e');
    }
    const glass=gardenMaterial('bedLED',{roughness:.51,color:0xffebce,emissive:0xffbd72,emissiveIntensity:.043});
    nights.push(t=>{glass.emissiveIntensity=.069+4.85*t;});
    for(const i of [2,17,31]){
      const p=ring[i],n=normal[i],q=offset(p,n,.66);
      const [x,y,z]=pathPoint(q,1.018);
      cylinder(x,y-.498,z,.043,.939,'metal','#555959',false,8);
      cylinder(x,y,z,.081,.137,'bedLED','#fff2d6',false,12);
      cylinder(x,y+.086,z,.146,.038,'metal','#4b524d',false,12);
      practical(pathPoint(offset(q,n,-.131),.994),pathPoint(offset(q,n,-1.613),.072),9.52,5.273,0xffc971,-.061,.761);
    }
    seed=seedCrown+19;
    for(const [i,ht] of [[10,4.705],[21,4.83],[28,4.274],[35,4.927]]){
      const p=ring[i],n=normal[i],q=offset(p,n,.91);
      jacaranda(q,ht);
    }
  }
  function hedgeLeaf(cen,h,r,c){
    for(let s=0;s<58;s++){
      const a=2.399963*s+rand(-.256,.256),mu=(s+.5)*1.50/58-.50,d=Math.sqrt(1-mu*mu);
      const tip=rand(.068,.132),length=r*d*rand(.823,1.001);
      const mid=[cen[0]+length*Math.cos(a),h+.59+.719*r*mu,cen[1]+length*Math.sin(a)];
      const k=a+rand(-.691,.691),u=Math.cos(k),v=Math.sin(k),w=rand(.027,.052);
      const [x,y,z]=mid,g=tip*(mu+rand(-.284,.653)),t=[x+tip*u,y+g,z+tip*v];
      const m1=[x+tip*.48*u-v*w,y+g*.48+.016,z+tip*.48*v+u*w];
      const m2=[x+tip*.48*u+v*w,y+g*.48+.011,z+tip*.48*v-u*w];
      const tone=tint(c,(.671+.565*mu)*rand(.83,1.289));
      tri('hedge',tone,mid,m1,t);tri('hedge',tint(tone,.851),mid,t,m2);
    }
  }
  function jacaranda(p,height){
    const [x,h,z]=pathPoint(p);
    const lead=rand(-.178,.239),bend=rand(-.243,.14);
    const trunk=t=>[x+t*lead+Math.sin(5*t)*.036,h+.343+height*t,z+bend*t*t];
    for(let i=0;i<7;i++)bar(trunk(i*.115),trunk((i+1)*.115),.069-.0041*i,'gardenBark',i%2?'#816451':'#766957',8);
    // Horizontal lateral branches with paired leaflets, matching the
    // young, open crowns on the edge of the forecourt.
    for(let i=0;i<11;i++){
      const k=i/11,theta=i*2.391+lead,r=1.392-.47*k+rand(-.25,.425);
      const [a,b,c]=trunk(.482+k*.274),dx=Math.cos(theta),dz=Math.sin(theta);
      const branch=t=>[a+dx*r*t,b+(.636+k*.366)*Math.pow(t,.648),c+dz*r*t];
      bar([a,b,c],branch(.58),.026,'gardenBark','#715744',6);
      bar(branch(.58),branch(1),.012,'gardenBark','#715744',5);
      for(let j=0;j<7;j++){
        const [ox,oy,oz]=branch(.226+.119*j),phi=theta+(j%2?1:-1)*rand(.719,1.397);
        const u=Math.cos(phi),v=Math.sin(phi),L=rand(.327,.715);
        const stem=t=>[ox+u*t*L,oy+.177*Math.sin(t*2.51)+.123*t,oz+v*t*L];
        bar([ox,oy,oz],stem(.56),.008,'gardenBark','#4c502c',4);
        bar(stem(.56),stem(1),.004,'gardenBark','#5e6029',4);
        for(let k=0;k<8;k++)for(let side of [-1,1]){
          const m=stem(.124+.114*k),a=phi+side*1.08;
          const w=rand(.028,.065),q=rand(.096,.223),m0=Math.cos(a),m1=Math.sin(a);
          const t=[m[0]+q*m0,m[1]+rand(-.088,.05),m[2]+q*m1];
          const l=[(m[0]+t[0])*.5-m1*w,(m[1]+t[1])*.5+.022,(m[2]+t[2])*.5+m0*w];
          const r=[l[0]+m1*2*w,l[1]-.006,l[2]-m0*2*w];
          const c=pick(['#51652b','#477133','#395c2a','#324c23','#697d2f','#476e22']);
          const root=[.035,.023],tip=[.038,.137],edge=[.035,.087];
          tri('palm',c,m,l,t,[root,edge,tip]);tri('palm',tint(c,.867),m,t,r,[root,tip,edge]);
        }
      }
    }
  }

  // The public panorama resolves the chamfer at the north bicycle court,
  // two short kerbs, and a square storm grate aligned with the pale cross bands.
  // Existing trees and the inscribed stone remain on the planted side.
  function northForecourt(){
    const run=[
      [-171.11,162.89],[-169.678,164.554],[-169.631,166.553],[-170.114,168.973],
      [-171.412,174.275],[-172.515,179.911],[-173.066,180.683],[-174.941,182.286],
      [-174.932,184.455],[-175.025,185.351]
    ];
    const layer=lynnScene.land?.terrain?.material?.find?.(m=>m.name==='地表 / pave');
    if(layer){
      const xyz=[],rgb=[],uv=[],faces=[];
      for(const [x,z]of run){
        for(const X of [-176.33,x]){
          const p=localSite(X,z);
          xyz.push(X,ground+siteAt(...p)+.007,z);
          uv.push(X,-z);rgb.push(1,1,1);
        }
        const i=xyz.length/3-4;
        if(i>=0)faces.push(i,i+2,i+3,i+3,i+1,i);
      }
      const stone=new T.BufferGeometry();
      stone.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      stone.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      stone.setAttribute('uv',new T.Float32BufferAttribute(uv,2));stone.setIndex(faces);
      stone.computeVertexNormals();
      gardenObject(stone,layer,'琳恩 · 北桥花岗岩泊位',[-baseX,-ground,-baseZ],0,false);
    }
    const seedOld=seed;seed=17863;
    for(let i=0;i<run.length-1;i++){
      const l=localSite(...run[i]),r=localSite(...run[i+1]),n=Math.ceil(len(l,r)/.858);
      for(let j=0;j<n;j++){
        const a=mix2(l,r,(j+.002)/n),b=mix2(l,r,(j+.998)/n);
        const h=Math.min(siteAt(...a),siteAt(...b));
        const t=i<2?.037:.073;
        strip(a,b,h+.007,h+t,.107,'stone',pick(['#b7b6af','#b1b1a9','#c4bfb3','#a6a69f']));
        beam(pathPoint(a,t+.001),pathPoint(b,t+.001),.019,.007,'stone','#c9c8bd');
      }
    }
    const gutter=(x,z,yaw)=>{
      const p=localSite(x,z),y=siteAt(...p);
      const piece=(u,v,w,d,h,c)=>{
       const q=local(...p,yaw,u,v);
       box(q[0],y+h,q[1],w,.003,d,'metal',c,yaw);
      };
      piece(0,0,.582,.521,.0071,'#514f45');
      piece(0,0,.529,.463,.0096,'#292925');
      for(const s of [-1,1]){
        for(let j=0;j<11;j++)piece(-.221+j*.044,s*.107,.014,.193,.0121,'#686658');
      }
      piece(0,0,.517,.023,.0121,'#65625a');
      for(const u of [-.268,.268])for(const v of [-.24,.24]){
        const q=local(...p,yaw,u,v);
        cylinder(q[0],y+.0119,q[1],.007,.004,'metal','#8f8877',false,6);
      }
    };
    gutter(-179.93,169.83,.801);
    seed=seedOld;
  }

  // The surveyed pond edges, the radiused side bridge and the lawn gaps
  // share the same horizontal datum as the hostel-service road.
  const waterEdge=[
    [[-33.811,-35.790],[-2.509,-26.941],[13.960,-24.061],[43.330,-23.995],[42.292,-26.730],[15.687,-32.190],[-28.846,-41.338]],
    [[39.424,36.187],[39.598,31.701],[25.875,27.737],[6.486,24.303],[-10.126,21.778],[-25.926,20.737],[-45.335,20.615],[-45.942,23.849]]
  ];
  // Follow the terrain survey once, before the coping or reflection frame is built.
  const revisedNorth=lynnScene.g?.water?.find(a=>a.k==='921132972')?.rings?.[0];
  if(revisedNorth?.length>7)waterEdge[0]=revisedNorth.map(([x,z])=>[x-baseX,z-baseZ]);
  const revisedSouth=lynnScene.g?.water?.find(a=>a.k==='978381341')?.rings?.[0];
  if(revisedSouth?.length>8)waterEdge[1]=revisedSouth.map(([x,z])=>[x-baseX,z-baseZ]);
  const edgeTrees=[];
  const bankGrade=-.50,poolFloor=-2.45;
  // June 2021, node 53. A small red glazed wall cabinet is visible
  // partway into the recessed passage at the end of the curved walk.
  // Use the partition face for the rear plane. Dimensions are estimates.
  function southernRecess(){
    const X=31.596,Z=22.794;
    const part=(u,y,v,d,h,w,key,c,solid=false)=>box(X+d*.5+u,y,Z+v,d,h,w,key,c,0,solid);
    part(0,1.257,0,.091,.853,.573,'metal','#8b2822',true);
    part(.091,1.257,0,.008,.814,.522,'metal','#d45645');
    part(.099,1.257,0,.006,.722,.441,'metal','#a6372f');
    part(.106,1.189,0,.007,.52,.332,'metal','#5f453e');
    for(const s of [-1,1]){
      part(.109,1.221,.069*s,.009,.282,.109,'metal',s<0?'#6c4943':'#83625e');
      part(.118,1.233,.197*s,.014,.043,.013,'metal','#d39979');
      part(.114,1.257,.222*s,.007,.683,.016,'metal','#bc5137')
    }
    part(.12,1.245,.193,.023,.111,.019,'metal','#b7a594');
    // Short pale stencil and rivets on the top rail.
    for(let u=0;u<3;u++){
      const p=(u-1)*.093;
      part(.114,1.567,p,.004,.042,.046,'metal','#ece0c6');
      part(.12,1.568,p,.003,.023,.013,'metal','#ae4f3c')
    }
    for(const sign of [-1,1])for(const j of [-1,1]){
      part(.114,1.253+.381*j,.244*sign,.011,.012,.012,'metal','#c8ccbc')
    }
    // Finish the end faces of both partitions at the line of the cladding.
    for(const x of [31.53,33.55]){
      const z=south(x);
      box(x,1.968,z-.231,.138,3.943,.417,'inside','#dadbd2',0,true);
      box(x,4.063,z-.221,.137,.324,.409,'inside','#c4c8c5');
      box(x,1.124,z-.061,.151,2.245,.026,'metal','#c4c9c1')
    }
    const p=[31.61,south(31.61)],q=[33.476,south(33.476)];
    beam(to3(p,4.217),to3(q,4.217),.138,.088,'metal','#b6b9b1');
  }

  function sideBridge(){
    southernRecess();
    // Centreline from the southeast panorama. Use one ribbon throughout so
    // a wheel or foot cannot catch a mitre between pairs of rotated boxes.
    const b=new T.CubicBezierCurve3(V(27.947,0,35.36),V(31.149,0,32.61),V(32.516,0,29.343),V(32.60,0,25.118));
    const spans=24, p=b.getSpacedPoints(spans).map(v=>[v.x,v.z]);
    const nn=p.map((a,i)=>left(unit(p[Math.max(0,i-1)],p[Math.min(i+1,spans)])));
    const h=i=>lerp(bankGrade+.026,.003,i/spans);
    const rim=(i,d)=>offset(p[i],nn[i],d);
    const s=(i,d,y=0)=>to3(rim(i,d),h(i)+y);
    const run=b.getLength()/spans, w=.846,soffit=-.227;
    function plank(i,d,e,y,q,key,c,u=1,v=1){
      const a=s(i,d,y),z=s(i,e,q),j=s(i+1,e,q),k=s(i+1,d,y);
      const L=i*run;
      quad(key,c,a,z,j,k,[[L/u,d/v],[L/u,e/v],[(L+run)/u,e/v],[(L+run)/u,d/v]]);
      if(key==='walkGrain'||key==='stone')cquad(a,z,j,k,key==='walkGrain');
    }
    for(let i=0;i<spans;i++){
      plank(i,-w,w,0,0,'walkGrain','#788794',2.05,1.491);
      plank(i,w,-w,soffit,soffit,'stone','#716d67');
      for(const sign of [-1,1]){
        const d=sign*w, a=rim(i,d),q=rim(i+1,d);
        plank(i,d,d,soffit,.01,'stone','#b9b9b5');
        plank(i,d*.914,d,.004,.004,'stone','#aeb5b6');
        flagRailing(a,q,h(i),h(i+1),1.056,{posts:false,rail:false});
        bar(s(i,d,1.057),s(i+1,d,1.057),.024,'metal','#d5dcdb',9);
        beam(s(i,d*1.015,-.039),s(i+1,d*1.015,-.039),.082,.025,'metal','#9caaac');
        if(i%4===0){
          bar(s(i,d),s(i,d,1.059),.021,'metal','#c4c7c5',8);
          cylinder(a[0],h(i)+.028,a[1],.051,.044,'metal','#8d9793',false,10);
          const u=s(i,d*.924,.004);box(...u,.039,.012,.055,'metal','#acb5b1',rot(a,q));
        }
      }
      if(i%4===0)beam(s(i,-w*.918,.001),s(i,w*.918,.001),.003,.01,'metal','#5f6767');
    }
    for(const i of [0,spans]) {
      sheet(rim(i,-w),rim(i,w),h(i)+soffit,h(i),'stone','#938e86');
      for(const sign of [-1,1])bar(s(i,w*sign),s(i,w*sign,1.061),.024,'metal','#c2cfcd',9);
    }
    for(const i of [7,16]){
      const a=p[i],z=h(i)+soffit;
      sinkPier(a,z,.117,'#adafa8');
      beam(s(i,-.525,soffit-.02),s(i,.525,soffit-.02),.127,.145,'metal','#838e89');
    }
    // A flush expansion joint across the landing.
    const lead=mix2(p[0],p[1],-.306);
    const lane=d=>to3(offset(lead,nn[0],d),bankGrade+.007);
    quad('metal','#b0b5b4',lane(-w),lane(w),s(0,w,.005),s(0,-w,.005));
    for(const d of [.28,.53,.78]){
      const u=lerp(bankGrade+.007,h(0)+.005,d);
      const mid=mix2(lead,p[0],d);
      beam(to3(offset(mid,nn[0],-w),u),to3(offset(mid,nn[0],w),u),.006,.009,'metal','#717575');
    }
  }
  function sinkPier([x,z],head,r,c){
    const rings=[[poolFloor-.03,r+.105,'#4e5444'],[poolFloor+.182,r+.105,'#737461'],
                [poolFloor+.223,r+.031,'#525944'],[-1.016,r+.004,'#445749'],
                [-.968,r+.004,'#585e59'],[-.939,r+.005,'#797876'],[-.885,r,c],[head,r,c]];
    for(let i=1;i<rings.length;i++){
      const [y0,r0,c0]=rings[i-1],[y1,r1]=rings[i];
      for(let k=0;k<16;k++){
        const a=k*PI/8,b=a+PI/8;
        const q=(a,r,y)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];
        quad('stone',c0,q(a,r0,y0),q(b,r0,y0),q(b,r1,y1),q(a,r1,y1),
          [[.0625*k,y0],[.0625*(k+1),y0],[.0625*(k+1),y1],[.0625*k,y1]],[.861,.864,1,1]);
      }
    }
    const delta=head-(poolFloor-.019);
    const center=world([x,head-delta*.5,z]);
    colliders.push({center,cylinder:[delta,r+.015]});
  }
  function bridgeEnds(){
    for(const z of [-35.2,-29.95])sinkPier([lerp(-8.79,-7.45,(z+41.4)/15.62),z],GRADE+.01,.15,'#a1a6a2');
    // Lower end of the shared aerial walk from the administration building.
    sinkPier([-10.410,27.238],-.602,.326,'#ddd9cb');
    for(const [a,b,w,d]of [
      [[-14.203,34.296],[-15.25,17.81],4.7,.31],
      [[-12.30,-42.82],[-14.89,-27.06],4.9,.31],
      [[-45.355,-19.018],[west(-13.8)+.34,-13.82],4.26,.29]
    ]){
      const l=len(a,b),axis=unit(a,b),n=left(axis);
      const p=(m,s,y=0)=>to3(offset(offset(a,axis,m),n,s),lerp(GRADE,0,m/l)+y);
      cquad(p(0,-w*.5,-d),p(l,-w*.5,-d),p(l,w*.5,-d),p(0,w*.5,-d));
      for(const side of [-1,1]){
        const j=side*w*.5;
        cquad(p(0,j),p(0,j,-d),p(l,j,-d),p(l,j));
        beam(p(0,j*1.006,-.044),p(l,j*1.006,-.044),.099,.027,'metal','#a3aaa7');
        beam(p(0,j*.89,.002),p(l,j*.89,.002),.004,.016,'metal','#785648');
        beam(p(0,j*.74,-d-.014),p(l,j*.74,-d-.014),.133,.089,'metal','#64716c');
        const npost=Math.max(1,Math.round(l/1.8));
        for(let i=0;i<=npost;i++){
          const ll=l*i/npost,angle=rot(a,b);
          box(...p(ll,j,.019),.133,.026,.099,'metal','#989c9b',angle);
          for(const j2 of [-.041,.041])cylinder(...p(ll+j2,j-side*.026,.038),.008,.015,'metal','#565753',false,6);
        }
      }
      // Raised yellow/black rubber nosing at the south public crossing.
      if(a[1]>30){
        const M=31,sw=(w-.017)/M;
        for(let i=0;i<M;i++){
          const s0=i*sw-w*.5,s1=s0+sw;
          function q(t,x){return p(lerp(-.11,.081,t),x+.045*t,-.037+.046*t);}
          quad('metal',i%2?'#272822':'#ffbd2c',q(0,s0),q(1,s0),q(1,s1),q(0,s1));
        }
        for(let i=0;i<3;i++)beam(p(.13+.025*i,-w*.48,.004),p(.13+.025*i,w*.48,.004),.008,.012,'metal','#7a6759');
      }
    }
  }

  // West footbridge. Keep the redwood landing east of the kerb; the
  // asphalt carriageway and the footpath share the loaded terrain mesh.
  function westGarden(){
    const saveSeed=seed;seed=20455711;
    if(mat.boardwalk)shoreFinish(mat.boardwalk,'boardwalk');
    const deckA=[-45.355,-19.018],deckB=[west(-13.8)+.34,-13.82];
    const L=len(deckA,deckB),tangent=unit(deckA,deckB),n=left(tangent);
    const deck=(t,d,up)=>to3(offset(mix2(deckA,deckB,t),n,d),lerp(GRADE,0,t)+up);
    for(const side of [-1,1]){
      const d=side*2.13;
      for(const h of [.081,.371,.724,1.041])
        beam(deck(0,d,h),deck(1,d,h),.014,.022,'metal','#9d9e97');
      for(let j=0;j<10;j++){
        const t=(j+.5)/10;
        beam(deck(t,d,.052),deck(t,d,1.085),.013,.019,'metal','#929696');
      }
      for(let i=0;i<3;i++){
        const t=i/3+.02;
        beam(deck(t,d-.012*side,1.092),deck(t+.007,d-.012*side,1.092),.057,.019,'metal','#8f8f82');
      }
    }
    for(let i=1;i<36;i++){
      let t=i/36;
      beam(deck(t,-2.118,.002),deck(t,2.118,.002),i%12?.0028:.006,.0039,'metal',i%12?'#623f36':'#412c24');
    }
    for(let j=0;j<3;j++)beam(deck(.003+.0038*j,-2.106,.002),deck(.003+.0038*j,2.106,.002),.019,.006,'metal','#918778');
    // The public mesh includes foreground and curb height. The raised sod
    // is an optical skin only; use those same heights for foot contact.
    const positions=[],colors=[],faces=[],uvs=[];
    const turf=lynnScene.land?.terrain?.material?.find?.(m=>m.name==='地表 / grass');
    const sod=turf?turf.clone():new T.MeshStandardMaterial({color:0x5e773e,vertexColors:true,roughness:.94});
    if(turf){sod.onBeforeCompile=turf.onBeforeCompile;sod.customProgramCacheKey=turf.customProgramCacheKey}
    sod.name='琳恩西门 · 沿桥草坪';
    // Daylight reflected between the porcelain facade and the lawn.
    if(turf){
      const old=sod.onBeforeCompile,key=sod.customProgramCacheKey();
      sod.onBeforeCompile=function(s,r){
        old.call(this,s,r);
        s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
          'outgoingLight+=diffuseColor.rgb*(.057+.041*abs(normal.y))*(1.-nightFactor);\n#include <opaque_fragment>');
      };
      sod.customProgramCacheKey=()=>key+'-west-sod';
    }
    sod.side=T.DoubleSide;sod.forceSinglePass=true;
    materials.add(sod);
    const breakpoints=[[197.35,-206.17],[206.84,-212.071],[210.842,-213.471],[228.58,-215.172]];
    const trees=[[-210.367,205.234],[-208.623,206.047],[-206.418,205.252],[-207.047,202.963],[-205.63,201.663],[-212.067,214.162],[-210.27,217.97]];
    const rows=106,strips=37;
    for(let j=0;j<=rows;j++){
      const z=lerp(197.35,228.58,j/rows);
      const id=Math.max(0,breakpoints.slice(1).findIndex(p=>z<=p[0]));
      const [z0,x0]=breakpoints[id],[z1,x1]=breakpoints[id+1];
      const low=lerp(x0,x1,clamp((z-z0)/(z1-z0))),high=west(z-baseZ)+baseX-.254;
      for(let i=0;i<=strips;i++){
        const x=lerp(low,high,i/strips);
        const p=localSite(x,z),side=(p[0]-deckA[0])*n[0]+(p[1]-deckA[1])*n[1];
        const bridgeShade=.4+.55*clamp((Math.abs(side)-1.886)*2.);
        const edge=Math.min(x-low,high-x,z-197.35,228.58-z);
        let elevation=.022+.007*Math.sin(z*1.038)*Math.cos(x*1.72)+rand(-.0027,.0027);
        elevation=lerp(.008,elevation,clamp(edge*5));
        positions.push(x,ground+siteAt(...p)+elevation,z);uvs.push(x,-z);
        let shadow=.784+.139*Math.cos(z*.631+x*.142)+rand(-.066,.066),soil=0;
        for(const [X,Z]of trees){
          const q=(x-X)**2+(z-Z)**2;
          soil=Math.max(soil,Math.exp(-q*1.738));
          shadow*=1.-.23*Math.exp(-q*.916);
        }
        shadow*=bridgeShade*(.451+.5*clamp(high-x-.391));
        colors.push(shadow*(1.938+soil*1.273),shadow*(1.664-soil*.332),shadow*(1.531+soil*.379));
        if(i&&j){const a=j*(strips+1)+i;faces.push(a-strips-2,a-1,a,a,a-strips-1,a-strips-2)}
      }
    }
    const shape=new T.BufferGeometry();
    shape.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    shape.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
    shape.setIndex(faces);shape.computeVertexNormals();
    gardenObject(shape,sod,'琳恩图书馆 · 西桥绿地',[-baseX,-ground,-baseZ],0,false);
    poolLawn(sod);
    for(let j=0;j<breakpoints.length-1;j++){
      const [z,x]=breakpoints[j],[v,u]=breakpoints[j+1],a=localSite(x,z),b=localSite(u,v),parts=Math.ceil(len(a,b)/1.06);
      for(let k=0;k<parts;k++){
        const p=mix2(a,b,k/parts),q=mix2(a,b,(k+1)/parts),r=mix2(p,q,.5);
        if(Math.abs((r[0]-deckA[0])*n[0]+(r[1]-deckA[1])*n[1])<2.41)continue;
        beam(pathPoint(p,.017),pathPoint(q,.017),.051,.043,'stone','#858477')
      }
    }
    // The west lawn has two clipped rows, with a shallow step at the
    // outside face. A coarse skin holds the volume at distance. Up close
    // the tips of the twigs turn from the upright face onto the top.
    const sprig=()=>{
      const positions=[],colors=[],indices=[];
      const put=(p,c)=>{positions.push(...p);colors.push(c*.954,c,c*.873)};
      for(let j=0;j<11;j++){
        const f=(j+.41)/11,a=j*2.39996+rand(-.17,.17),u=Math.cos(a),v=Math.sin(a);
        const L=rand(.048,.088)*(1.12-.245*f),w=L*rand(.203,.319),r=.031*rand(.518,1.46);
        const x=u*r,z=v*r,y=rand(-.049,.008)+f*.095,slope=rand(.35,1.323);
        const c=rand(.57,1.415)*(.591+.63*f),q=positions.length/3;
        put([x,y,z],c*.391);
        put([x+L*.479*u-v*w,y+.474*L*slope,z+L*.479*v+u*w],c*.837);
        put([x+L*u,y+.746*L*slope,z+L*v],c*1.246);
        put([x+L*.454*u+v*w,y+.479*L*slope,z+L*.454*v-u*w],c);
        put([x+L*.448*u,y+.272*L*slope,z+L*.448*v],c*.84);
        indices.push(q,q+1,q+4,q+4,q+1,q+2,q,q+4,q+3,q+4,q+2,q+3)
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setIndex(indices);g.computeVertexNormals();return g
    };
    for(let t=0;t<3;t++)protos.set('clipped'+t,sprig());
    const core=[
       [0,.106],[.005,.43],[.03,.74],[.11,.922],[.31,.958],
       [.525,.97],[.82,.952],[.933,.892],[.99,.62],[1,.121]
    ];
    for(const [za,zb] of [[197.586,210.739],[216.77,227.653]]){
      for(const [d,w,top,c0,c1] of [[ .816,.695,.534,'#506832','#667e31'],[1.323,.427,.265,'#627627','#879343']]){
        const steps=Math.ceil((zb-za)/.103),colour=tint(c0,1);
        const J=(a,z)=>west(z-baseZ)-d+(a-.5)*w;
        let prev=null;
        for(let j=0;j<=steps;j++){
          const z=lerp(za,zb,j/steps),cz=z-baseZ;
          const h=siteAt(J(.5,z),cz);
          const m=top+.019*Math.sin(z*1.477)+.017*Math.cos(z*2.607)+rand(-.014,.014);
          const q=core.map(([a,t],i)=>[J(a,z)+rand(-.016,.016),h+m*t+rand(-.019,.019),cz]);
          if(prev)for(let i=1;i<q.length;i++){
            const v=core[i][1],a=core[i-1][1],k=rand(.477,.772);
            quad('hedge',colour,prev[i-1],prev[i],q[i],q[i-1],IDENTITY_UV,[k*(.39+.61*a),k*(.38+.64*v),k*(.44+.6*v),k*(.32+.69*a)])
          }
          if(!j||j===steps)for(let i=1;i<q.length;i++)tri('hedge',tint(c0,.329),q[i-1],q[i],[J(.5,z),h+.147,cz]);
          prev=q;
          const add=(a,t,angle,k)=>{
            const x=J(a,z),p=((j*29+Math.round(a*673))%147===0?'#a8a541':random()>.46?c0:c1);
            const s=rand(.721,1.117);
            stamp('clipped'+(random()*3|0),'hedge',tint(p,k*rand(.905,1.544)),x,h+m*t,cz+rand(-.048,.048),s,rand(.84,1.15)*s,s,0,rand(-.284,.284),angle)
          };
          inZone('westLeaves',()=>{
            const n=Math.ceil(w/.109);
            for(let i=0;i<n;i++)add((i+rand(.13,.87))/n,rand(.843,.908),rand(-.379,.379),1.049);
            const face=Math.ceil(m/.119);
            for(let i=0;i<face;i++){
              const t=.119+(i+.499)*.787/face;
              add(rand(.038,.127),t,1.416-rand(.061,.285)*t,.391+.586*t);
              if((j+i)%2===1)add(rand(.864,.964),t,-1.371,.376+.426*t)
            }
          });
        }
      }
    }
    // Low bollard pair visible in the grass along the planted edge.
    for(const z of [207.134,221.481]){
      const p=[west(z-baseZ)-1.778,z-baseZ],h=siteAt(...p);
      cylinder(p[0],h+.114,p[1],.109,.197,'metal','#989994',false,9);
      cylinder(p[0],h+.226,p[1],.101,.057,'light','#e7e9db',false,12);
      cylinder(p[0],h+.267,p[1],.119,.029,'metal','#8c8f8a',false,12);
    }
    seed=saveSeed;
  }

  // Projected from the north camera facing the west bend. A strip of
  // pale paving continues across the approach, leaving two planted banks.
  function libraryTurn(turf){
    const old=seed;seed=103217;
    const lane=lynnScene.land?.terrain?.material?.find?.(m=>m.name==='地表 / pave');
    const step=(c,d)=>{const p=localSite(...c);return [c[0],ground+siteAt(...p)+d,c[1]]};
    function strip(name,material,sections,height,tint,shade=false){
      const xyz=[],faces=[],rgb=[],uv=[];
      for(let j=0;j<sections.length;j++){
        const [a,b]=sections[j];
        const count=8;
        for(let u=0;u<=count;u++){
          const v=u/count,p=mix2(a,b,v),k=xyz.length/3;
          const v0=shade?(1.-.179*Math.sin(p[0]*1.53-p[1]*1.267)-.297*Math.pow(v,3)):.993;
          const h=height+(shade?rand(-.002,.002):0);
          xyz.push(...step(p,h));rgb.push(...tint.map(c=>c*v0));uv.push(p[0],-p[1]);
          if(j&&u){
            const A=k-count-2,B=k-count-1,C=k-1;
            const tri=(r,s,t)=>{
              const dx=xyz[3*s]-xyz[3*r],dz=xyz[3*s+2]-xyz[3*r+2];
              const ex=xyz[3*t]-xyz[3*r],ez=xyz[3*t+2]-xyz[3*r+2];
              if(dz*ex>dx*ez)faces.push(r,s,t);else faces.push(t,s,r)
            };
            tri(A,C,B);tri(C,k,B)
          }
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(faces);geo.computeVertexNormals();
      gardenObject(geo,material,name,[-baseX,-ground,-baseZ],0,false)
    }
    const lawn=[
      [[-195.49,185.392],[-195.634,186.665]],
      [[-196.371,185.907],[-196.34,189.29]],
      [[-197.176,186.419],[-197.253,192.986]],
      [[-198.779,187.538],[-198.472,195.303]],
      [[-201.18,189.243],[-200.581,196.291]],
      [[-203.11,191.497],[-202.617,198.034]],
      [[-205.264,194.161],[-203.366,199.815]],
      [[-206.967,196.374],[-204.057,201.11]],
      [[-208.059,198.518],[-205.487,201.571]],
      [[-209.356,201.993],[-206.513,202.335]]
    ];
    strip('北池 · 西角草坪',turf,lawn,.0136,[.912,1.081,.924],true);
    // Join the original north paving. The road paint terminates at this seam.
    const leftSide=[[-205.239,184.767],[-204.201,184.055],[-200.979,181.039],[-198.637,178.58],[-195.812,175.438],[-193.991,173.298],[-192.676,171.941]];
    const plaza=[
      [[-201.18,189.243],leftSide[0]],
      [[-199.994,188.432],leftSide[1]],
      [[-197.177,186.426],leftSide[2]],
      [[-195.487,185.394],leftSide[3]],
      [[-192.746,183.586],leftSide[4]],
      [[-190.267,180.503],leftSide[5]],
      [[-188.146,177.932],leftSide[6]]
    ];
    if(lane)strip('北池 · 西北转角花岗岩',lane,plaza,.0106,[.88,.875,.854]);
    const curb=leftSide.slice(0,5).map(a=>localSite(...a));
    for(let i=1;i<curb.length;i++){
      const a=curb[i-1],b=curb[i],turn=rot(a,b),L=len(a,b),n=Math.ceil(L/1.091);
      const mid=mix2(a,b,.5);
      box(mid[0],siteAt(...mid)+.322,mid[1],L+.015,.647,.333,'walkGrain','#8c8d85',turn,true);
      for(let j=0;j<n;j++){
        const p=mix2(a,b,(j+.5)/n),Y=siteAt(...p);
        box(p[0],Y+.341,p[1],L/n-.005,.553,.354,'walkGrain',tint('#a7aaa3',rand(.81,.979)),turn);
        box(p[0],Y+.652,p[1],L/n-.004,.081,.397,'walkGrain',tint('#c5c7c3',rand(.854,.99)),turn)
      }
    }
    seed=old
  }
  // The narrow north strip is visible between the pool coping and the
  // access path in panorama 103. Preserve the existing stone drains.
  function poolLawn(sod){
    libraryTurn(sod);
    const save=seed;seed=482934;
    const points=[],colors=[],indices=[],uv=[],roots=[
      [-30.63,-40.53],[-21.660,-43.282],[-23.317,-42.335],[-18.250,-41.737]
    ];
    // Local x, kerb of the public walk, coping side. End just short of the
    // bridge entrance. The west tip follows the chamfer of the survey.
    const knots=[
      [-28.862,-42.733,-41.566],
      [-27.379,-43.751,-42.014],[-25.474,-44.861,-41.672],[-23.624,-44.139,-41.291],
      [-18.379,-42.575,-40.212],[-16.93,-42.071,-39.914],[-16.108,-40.678,-39.746]
    ];
    const bedAt=x=>{
      const j=clamp(knots.findIndex(a=>x<=a[0]),1,knots.length-1);
      const A=knots[j-1],B=knots[j],t=clamp((x-A[0])/(B[0]-A[0]));
      const z=lerp(A[2],B[2],t);
      const lip=clamp((-x-17.88)/10.87)*.854*clamp((x+30.348)/1.447);
      return [lerp(A[1],B[1],t),z-lip];
    };
    const lines=112,cols=22;
    const q0=knots[0][0],q1=knots[knots.length-1][0];
    for(let i=0;i<=lines;i++){
     const x=lerp(q0,q1,i/lines),[a,b]=bedAt(x);
     for(let j=0;j<=cols;j++){
       const z=lerp(a,b,j/cols);
       const edge=clamp(Math.min(x-q0,q1-x,z-a,b-z)*3.346);
       const noise=(Math.sin(.95*x+3.147*z)*.0047+rand(-.0035,.0035));
       const h=.0125+edge*(.013+noise);
       const d2=roots.reduce((d,[u,v])=>Math.min(d,(x-u)**2+(v-z)**2),80);
       const feed=Math.exp(-1.614*d2);
       let shade=(.617+.063*Math.cos(x*.893+z*.378)+rand(-.072,.065))*(1.-.392*Math.exp(-d2*.574))*(.87+.125*edge);
       colors.push(shade*(1.193+feed*.519),shade*(1.526-feed*.337),shade*(1.287-feed*.294));
       points.push(x+baseX,ground+bankGrade+h,z+baseZ);uv.push(x+baseX,-z-baseZ);
       if(i&&j){
         const k=i*(cols+1)+j;
         indices.push(k-cols-2,k-cols-1,k,k,k-1,k-cols-2)
       }
     }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setIndex(indices);g.computeVertexNormals();
    gardenObject(g,sod,'琳恩图书馆 · 北池草地',[-baseX,-ground,-baseZ],0,false);
    const border=[...knots.map(q=>q.slice(0,2))];
    
    border.push([q1,knots[knots.length-1][2]]);
    for(let i=1;i<border.length;i++){
     const a=border[i-1],b=border[i],n=Math.ceil(len(a,b)/1.164);
     for(let j=0;j<n;j++){
      const p=mix2(a,b,(j+.5)/n);
      box(p[0],bankGrade+.011,p[1],len(a,b)/n-.004,.045,.065,'walkGrain',tint('#97928a',rand(.87,1.01)),rot(a,b));
     }
    }
    // Individual bent leaves and sunburned stems are clustered around
    // the four stakes and the moisture line, clear of the storm grates.
    const v=[],c=[],faces=[];
    function carpet(x,z,l){
      for(let i=0;i<l;i++){
       const u=x+rand(-.156,.152),w=z+rand(-.153,.149),angle=rand(0,6.28);
       const vx=Math.cos(angle),vz=Math.sin(angle),len=rand(.027,.061),d=rand(.0033,.0084);
       const id=v.length/3,h=bankGrade+.014,wet=rand(.65,1.28);
       const cc=i%6===0?[.263,.179,.044]:[.126,.178,.041];
       for(let [q,y,s]of [[0,0,-d],[0,0,d],[.42,.662,-d*.42],[.42,.662,d*.42],[.79,1,0]]){
        v.push(u+q*len*vx+s*vz,h+y*len,w+q*len*vz-s*vx);
        const k=(.471+y*.821)*wet;c.push(cc[0]*k,cc[1]*k,cc[2]*k)
       }
       faces.push(id,id+1,id+2,id+1,id+3,id+2,id+2,id+3,id+4);
      }
    }
    for(let j=0;j<412;j++){
      const x=rand(q0+.17,q1-.165),[a,b]=bedAt(x),z=rand(a+.174,b-.17);
      if(j%3!==2)carpet(x,z,7);else carpet(x,b-.156,8)
    }
    const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.846,metalness:.023,emissive:0x151a07,side:T.DoubleSide});
    const f=new T.BufferGeometry();
    f.setAttribute('position',new T.Float32BufferAttribute(v,3));
    f.setAttribute('color',new T.Float32BufferAttribute(c,3));
    f.setIndex(faces);f.computeVertexNormals();
    materials.add(cloth);
    gardenObject(f,cloth,'琳恩图书馆 · 护岸麦冬',[0,0,0],0,false);
    seed=save;
  }

  function shoreGrain(){
    // Small mica clusters, water-darkened stone and fine grit. All three
    // maps share a random field, so rough streaks also show in grazed light.
    const size=384, c=canvas(size,size),r=canvas(size,size),n=canvas(size,size);
    const maps={};
    if(c){
      const field=new Float32Array(size*size);
      const img=c.createImageData(size,size),rough=r.createImageData(size,size),normal=n.createImageData(size,size);
      const get=(x,y)=>field[((x+size)%size)+size*((y+size)%size)];
      for(const scale of [4,12,32,96,192]){
        const a=Float32Array.from({length:scale*scale},()=>rand(-1,1));
        const f=(x,y)=>a[(x%scale)+scale*(y%scale)], weight=scale===4?.241:scale<32?.192:.141;
        for(let y=0;y<size;y++){
          const t=y*scale/size,j=Math.floor(t),v=t-j;
          for(let x=0;x<size;x++){
            const s=x*scale/size,i=Math.floor(s),u=s-i;
            field[y*size+x]+=weight*lerp(lerp(f(i,j),f(i+1,j),u),lerp(f(i,j+1),f(i+1,j+1),u),v);
          }
        }
      }
      for(let i=0;i<size*size;i++){
        const x=i%size,y=Math.floor(i/size),a=4*i;
        const grain=rand(-1,1),sample=field[i]*67+grain*19,v=random();
        const lum=203+sample+(v<.017?-72:v>.978?59:0);
        img.data[a]=lum;img.data[a+1]=lum+.704;img.data[a+2]=lum+2.5+field[i]*14;
        rough.data[a]=rough.data[a+1]=rough.data[a+2]=194-.676*sample;
        normal.data[a]=127+27*(get(x-1,y)-get(x+1,y))+grain*4.9;
        normal.data[a+1]=127+27*(get(x,y+1)-get(x,y-1))+rand(-5,5);
        normal.data[a+2]=255;
        normal.data[a+3]=img.data[a+3]=rough.data[a+3]=255;
      }
      c.putImageData(img,0,0);r.putImageData(rough,0,0);n.putImageData(normal,0,0);
      maps.map=map(c,1.072,1.579);maps.roughnessMap=map(r,1.072,1.579,true);maps.normalMap=map(n,1.072,1.579,true);
    }
    const granite=gardenMaterial('walkGrain',{roughness:.556,metalness:.032,...maps});
    nights.push(()=>{granite.roughness=.628-.363*(climate?.wet||0);granite.metalness=.046+.082*(climate?.wet||0);});
  }
  function poolPaving(ring){
    // Miter both rows of stone at the same points as the terrain walls.
    const normals=ring.map((v,i)=>left(unit(v,ring[(i+1)%ring.length])));
    const miter=normals.map((n,i)=>{
      const a=normals[(i+normals.length-1)%normals.length],d=1+a[0]*n[0]+a[1]*n[1];
      return [(a[0]+n[0])/d,(a[1]+n[1])/d];
    });
    for(let i=0;i<ring.length;i++){
      const j=(i+1)%ring.length,a=ring[i],b=ring[j];
      const mirror=ring===waterEdge[0]&&ring.length>7;
      const inlet=ring===waterEdge[1]&&ring.length>8;
      // The eastern windows of the south wall are cantilevered.
      const underWall=inlet&&i>=1&&i<=17;
      const verge=mirror&&i===ring.length-2;
      const wend=mirror&&i===ring.length-1;
      const recess=mirror&&i<6||underWall;
      const point=(t,s,h)=>{
        const x=lerp(a[0],b[0],t);
        const w=s<0?s:s*(verge?1+.832*clamp((-x-17.88)/10.87):wend?.24:recess?.49:1);
        return to3(mix2(offset(a,miter[i],w),offset(b,miter[j],w),t),bankGrade+h)
      };
      const L=len(a,b);
      function cap(t0,t1,w0,w1,h0,h1,c,key='walkGrain',fade=null){
        const ur=t0*L+.318,ut=t1*L+.318,y0=w0+h0,y1=w1+h1;
        if(recess)c=tint(c,.149);
        else if(mirror&&h0>0)c=tint(c,.721);
        else if(inlet&&h0>0)c=tint(c,.678);
        quad(key,c,point(t0,w0,h0),point(t0,w1,h1),point(t1,w1,h1),point(t1,w0,h0),
          [[ur,y0],[ur,y1],[ut,y1],[ut,y0]],fade);
      }
      // A recessed drip, cuff and submerged stain. Collision of the actual
      // retaining walls and bed is shared with the river simulation.
      cap(0,1,-.013,-.013,-.827,-.487,'#454e42');
      cap(0,1,-.015,-.015,-.488,-.448,'#525749');
      cap(0,1,-.012,-.012,-.45,-.137,'#7a7972','walkGrain',[.517,.927,.952,.523]);
      cap(0,1,-.011,-.011,-.139,-.092,'#3f4844');
      cap(0,1,-.011,-.036,-.092,-.071,'#818480');
      cap(0,1,-.036,-.036,-.073,.0068,'#696d64');
      cap(0,1,-.036,1.025,.0069,.0069,'#424841');
      const count=Math.ceil(L/.907);
      for(let t=0;t<count;t++){
        const a0=t/count+.0028/L,a1=(t+1)/count-.0028/L;
        const c=tint(mirror?'#777972':'#abaea6',rand(.794,1.013));
        cap(a0,a1,-.036,-.036,-.064,.011,c);
        cap(a0,a1,-.036,-.025,.011,.019,tint(c,1.17));
        cap(a0,a1,-.025,.422,.019,.016,c);
        cap(a0,a1,.422,.428,.016,.009,tint(c,.694));
        const s=a0+1/(2*count),end=t===count-1?a1:Math.min(1,s+1/count-.0055/L);
        const f=tint(mirror?'#74766e':'#868a82',rand(.715,1.156));
        if(t===0)cap(a0,s-.0055/L,.434,.889,.017,.013,f);
        cap(s,Math.max(s+.0001,end),.434,.889,.017,.013,f);
        cap(a0,a1,.894,1.024,.017,.016,tint(mirror?'#666962':'#818a89',rand(.704,1.13)));
        if(t%3===1){
          const h=(a0+a1)*.5;
          const scale=.0023/L,step=.0038/L;
          for(let y=-3;y<=3;y++)cap(h+y*step,h+y*step+scale,.7,.836,.0147,.0145,'#686965');
        }
      }
    }
  }
  function scupper(x,z,yaw,w=.49,d=.43){
    const y=bankGrade+.024,p=(u,v,h=0)=>to3(local(x,z,yaw,u,v),y+h);
    box(x,y-.018,z,w+.036,.034,d+.036,'walkGrain','#5b5c55',yaw);
    box(x,y-.004,z,w,.008,d,'metal','#282c27',yaw);
    for(const sign of [-1,1]){
      beam(p(sign*(w*.5-.01),-d*.5),p(sign*(w*.5-.01),d*.5),.014,.024,'metal','#797d75');
      beam(p(-w*.5,sign*(d*.5-.01)),p(w*.5,sign*(d*.5-.01)),.014,.024,'metal','#818887');
    }
    const n=Math.ceil(w/.036);
    for(let j=1;j<n;j++){
      const u=lerp(-w*.5,w*.5,j/n);
      beam(p(u,-d*.5+.016),p(u,d*.5-.016),.012,.012,'metal',j%5?'#515855':'#767d76');
    }
    beam(p(-w*.5,0),p(w*.5,0),.013,.022,'metal','#6f7774');
  }
  function cover(x,z,size=.34){
    const y=bankGrade+.021;
    cylinder(x,y-.022,z,size+.049,.049,'walkGrain','#866f35',false,28);
    cylinder(x,y+.002,z,size+.035,.009,'walkGrain','#dfba5d',false,28);
    cylinder(x,y+.004,z,size-.019,.014,'metal','#343737',false,28);
    cylinder(x,y+.011,z,size-.046,.008,'metal','#555951',false,28);
    const dir=rand(-PI,PI);
    for(let i=-4;i<=4;i++){
      const s=size*i*.142,v=Math.sqrt((size-.083)**2-s*s);
      for(const a of [dir,dir+PI*.5]){
        const u=local(x,z,a,s,0);
        box(u[0],y+.016,u[1],.005,.005,v*2,'metal','#767569',a);
      }
    }
    for(const sign of [-1,1]){
      const p=local(x,z,dir,sign*(size-.096),0);
      box(p[0],y+.019,p[1],.021,.009,.065,'metal','#222522',dir);
    }
  }
  function poolTree(x,z,t,h,w=1,ties=false){
    const sourceHeight=h;
    if(z>0){
      if(t!==1)t=3;
      h*=1.136; w*=.656;
    }else if(t!==1){h*=1.082;w*=.653}
    else w*=.818;
    edgeTrees.push([x+baseX,z+baseZ,t,h,w,ground+bankGrade-.066,true]);
    const scale=sourceHeight*.01851;
    // A thin mulch apron and buttress roots where the turf meets the tree.
    stamp('cyl12','bed',z>0?'#706246':'#876945',x,bankGrade-.009,z,scale*1.93,.043,scale*2.03,x);
    const seed0=seed;
    for(let i=0;i<21;i++){
      const s=rand(.034,.133),d=rand(1.276,2.681)*scale;
      stamp('cyl12','bed',tint('#766446',rand(.78,1.151)),x+d*Math.cos(i*1.037),bankGrade+.003,z+d*Math.sin(i*1.037),s,.013,.91*s,x+i)
    }
    seed=seed0;
    for(let j=0;j<6;j++){
      const a=j*1.047+rand(-.16,.16),b=scale*rand(1.308,2.368);
      const tip=[x+b*Math.cos(a),bankGrade+.006,z+b*Math.sin(a)],base=[x,bankGrade+scale*1.132,z];
      bar(base,tip,scale*.127,'gardenBark','#765642',6);
    }
    if(ties){
      for(let k=0;k<3;k++){
        const a=TAU*k/3+.61;
        bar([x-.77*Math.cos(a),bankGrade+.011,z-.77*Math.sin(a)],[x-.081*Math.cos(a),bankGrade+1.567,z-.081*Math.sin(a)],.021,'metal','#878677',7);
      }
      cylinder(x,bankGrade+1.546,z,.163,.064,'metal','#506153',false,9);
    }
  }
  function cornerBed(){
    const keep=seed;seed=103165;
    // The natural stone cap runs up to the clipped hedge. It stops at
    // the corner of the reading room; the area beneath the facade is dark.

    for(const row of [0,1]){
      const diameter=row?.58:.903,h=row?.294:.531;
      const c0=row?'#75842d':'#475d31',c1=row?'#879339':'#536c37';
      const path=row?[[-30.323,-36.959],[-32.81,-36.687],[-34.22,-31.772],[-35.34,-27.1]]:[[-30.409,-36.314],[-32.322,-36.136],[-33.57,-31.743],[-34.717,-27.16]];
      for(let j=1;j<path.length;j++){
        const a=path[j-1],b=path[j],normal=left(unit(a,b)),N=Math.ceil(len(a,b)/.119);
        for(let q=0;q<N;q++){
          const loc=mix2(a,b,(q+.5)/N),[x,z]=loc;
          const up=h+rand(-.015,.021)+Math.sin(x*2.51+z*.68)*.026;
          stamp('ball','hedge',tint(c0,.577),x,bankGrade+up*.421,z,diameter*.472,up*.478,diameter*.514);
          if(!protos.has('clipped0'))continue;
          inZone('westLeaves',()=>{
            const steps=Math.ceil(diameter/.109);
            for(let k=0;k<steps;k++){
              const t=(k+.5)/steps-.5;
              const p=offset(loc,normal,t*diameter);
              const y=bankGrade+up*(.988-1.711*t*t);
              const s=rand(.788,1.102);
              stamp('clipped'+(random()*3|0),'hedge',tint(pick([c0,c1]),rand(.688,1.24)),p[0],y,p[1],s,s,s,0,rand(-.51,.51),rand(-.41,.41))
            }
          });
        }
      }
    }
    const x=-33.366,z=-39.984,turn=.625;
    box(x,bankGrade+.193,z,1.216,.383,.533,'walkGrain','#b3a996',turn,true);
    box(x,bankGrade+.397,z,1.246,.042,.552,'walkGrain','#ccc0a8',turn);
    for(const sign of [-1,1]){
      for(let layer=0;layer<4;layer++){
        const dx=Math.cos(turn),dz=-Math.sin(turn),v=sign*.269;
        const k=layer%2?8:7;
        for(let j=0;j<k;j++){
          const u=((j+.5)/k-.5)*1.211;
          box(x+dx*u-dz*v,bankGrade+.062+layer*.089,z+dz*u+dx*v,1.211/k-.005,.083,.019,'walkGrain',tint('#ad9f87',rand(.652,.972)),turn)
        }
      }
    }
    // Recessed luminaire tilted back from the kerb.
    box(-32.876,bankGrade+.093,-36.968,.262,.163,.211,'metal','#9ea2a5',.702,false,.174);
    cylinder(-32.891,bankGrade+.162,-36.972,.062,.037,'metal','#565d62',false,13);
    seed=keep
  }

  function pondEdges(){
    const keep=seed;seed=529133;
    shoreGrain();
    for(const r of waterEdge)poolPaving(r);
    bridgeEnds();cornerBed();
    for(const a of [
      [-30.63,-40.53,3,7.924,.901],[-21.66,-43.277,1,7.623,.861],
      [-23.317,-42.330,3,6.242,.807],[-18.250,-41.732,0,6.63,.791],
      [-26.792,29.214,2,7.168,.867],[-21.77,30.321,3,7.017,.917],
      [-18.273,31.533,1,6.013,.813],[-8.01,33.04,2,7.501,.772],
      [-3.68,34.62,3,7.254,.871],[.45,35.32,3,6.634,.814],[3.568,32.998,2,6.547,.921],
      [7.282,33.329,3,6.749,.945],[12.997,34.329,2,6.126,1.119],
      [20.175,34.934,3,7.651,.93],[25.189,35.798,3,7.488,.875],[34.22,37.943,3,7.212,.916]
    ])poolTree(...a);
    for(const a of [[-23.832,-42.201,.273],[-31.185,-39.371,.302],[-32.187,-39.982,.341],[-33.287,-37.512,.326],[-34.584,-33.636,.354],[-17.652,32.85],[-17.576,34.041],
                   [2.875,36.177],[17.57,34.963,.302],[19.36,34.818,.311],[21.441,36.685,.336],[29.78,37.641]])cover(...a);
    for(const a of [[-29.94,-42.153,-.753],[-17.064,34.187,-.151],[-11.587,-41.12,-.139]])scupper(...a);
    // Recessed wash light and its kick plate between the two round covers.
    {
      const x=18.907,z=35.462,h=bankGrade;
      box(x,h+.032,z,.381,.057,.212,'metal','#838786',-.16);
      box(x,h+.149,z,.283,.257,.094,'metal','#918f83',-.16,false,-.213);
      box(x,h+.151,z+.05,.225,.193,.018,'metal','#363d3d',-.16,false,-.213);
      for(let i=-1;i<=1;i++)box(x+.058*i,h+.153,z+.066,.043,.153,.023,'metal','#62665f',-.16,false,-.213);
      for(const sign of [-1,1])box(x+.147*sign,h+.126,z,.019,.196,.067,'metal','#aaa89c',-.16);
    }
    const x=-25.272,z=-43.803,turn=.274;
    box(x,bankGrade+.178,z,1.198,.356,.515,'walkGrain','#c5bcab',turn,true);
    box(x,bankGrade+.386,z,1.214,.076,.525,'walkGrain','#d1cbbb',turn);
    seating.push({x:x+baseX,y:bankGrade+.424+ground,z:z+baseZ,a:-turn,scope:getZone(zone),posture:{floorY:ground+bankGrade},label:'坐在镜池边'});
    southBoard();bankEvening();
    seed=keep;
  }

  // The physical cabinet is based on the dated south-bank panorama.
  // The printed sheets and three changing pages are our own library guide.
  function southBoard(){
    const yaw=-.147,x=-24.28,z=32.274;
    const pt=(u,v,y)=>to3(local(x,z,yaw,u,v),bankGrade+y);
    const block=(u,v,y,w,h,d,key,c,solid=false)=>box(...pt(u,v,y),w,h,d,key,c,yaw,solid);
    const face=(u,v,y,w,h,key,c)=>quad(key,c,pt(u-w*.5,v,y-h*.5),pt(u+w*.5,v,y-h*.5),pt(u+w*.5,v,y+h*.5),pt(u-w*.5,v,y+h*.5));
    const green='#0f453c',ivory='#dfded0',orange='#d17e47';
    collider(...pt(0,0,1.057),6.53,2.134,.157,yaw);
    for(const k of [-3.148,.278,2.621]){
      block(k,0,1.046,.156,2.083,.176,'metal',green);
      block(k,0,.107,.244,.192,.238,'metal','#194239');
      block(k,0,.034,.314,.056,.29,'walkGrain','#857f74');
    }
    block(-.097,.002,2.231,6.577,.087,.318,'metal',ivory,true);
    block(-.033,.013,2.142,6.451,.119,.114,'metal','#747e7c');
    block(-.118,.047,1.988,6.051,.246,.076,'metal','#c2c7c5');
    block(-1.434,.007,1.107,3.152,1.305,.119,'metal','#dfe0dc');
    block(-1.434,.072,1.107,3.021,1.218,.023,'metal','#454f52');
    block(1.524,.029,1.107,2.191,1.316,.168,'metal','#c5c8c4');
    block(1.524,.115,1.107,2.096,1.216,.026,'metal','#1b2529');
    block(2.974,.069,1.154,.591,2.288,.172,'metal',green);
    quad('metal',orange,pt(2.637,.162,.059),pt(3.07,.162,.059),pt(3.016,.162,.413),pt(2.624,.162,1.887));
    quad('metal',orange,pt(2.548,.161,.059),pt(2.719,.161,.059),pt(2.656,.161,1.855),pt(2.542,.161,1.855));
    const text=(c,str,px,y,size,color='#fff',weight=500)=>{
      c.fillStyle=color;c.font=weight+' '+size+'px '+cjk;c.fillText(str,px,y);
    };
    const stand=canvas(1024,410),screen=canvas(768,432);
    if(stand){
      paintRect(stand,'#e0ddd0',0,0,1024,410);
      const topics=[
        ['走进琳恩','开架书库','从入口进入服务大厅','在检索机查找书名与索书号','按书脊编号取阅图书','还书前请取出个人书签'],
        ['数字媒体','三维打印','二层数字媒体空间','先检查模型和支撑结构','设备完成后再取走样件','请留意实验室提示'],
        ['小组研讨','静候灵感','一层与三层讨论间','讨论前先核对房间号码','白板可用于记录和绘图','离开时请擦净板面'],
        ['阅读角','在窗边翻开一本书','寻找有自然光的座位','请轻放背包并将手机静音','使用台灯时照顾邻桌','把阅读空间留给大家']
      ];
      for(let i=0;i<4;i++){
        const u=i*254+13;
        const paper=stand.createLinearGradient(u,11,u+239,391);
        paper.addColorStop(0,i===2?'#035770':'#0567a6');paper.addColorStop(1,i===3?'#009ca6':'#12a2d3');
        paintRect(stand,paper,u,11,237,386);
        text(stand,'SUSTech    LIBRARY',u+17,39,12,'#cbecf1',660);
        text(stand,topics[i][0],u+17,96,32,'#fff',740);
        text(stand,topics[i][1],u+18,132,19,'#ddf7ff',600);
        for(let j=0;j<5;j++)line(stand,'#a9e5edaa',u+19,144+j*1.8,u+214-j*19,144+j*1.8,.8);
        for(let j=0;j<4;j++){
          dot(stand,'#e0f4ef',u+24,178+j*28,2);
          text(stand,topics[i][2+j],u+38,183+j*28,14,'#fff',410);
        }
        for(let j=0;j<9;j++){
          stand.strokeStyle='#9fcbd591';stand.lineWidth=1.6;
          stand.beginPath();stand.moveTo(u+15,324+5*j);
          stand.bezierCurveTo(u+113,222+6*j,u+112,394+5*j,u+219,307+8*j);stand.stroke();
        }
        dot(stand,'#dce6eb',u+9,19,3);dot(stand,'#dce6eb',u+226,19,3);
      }
      noise(stand,7,623);
    }
    const paper=map(stand);
    gardenMaterial('guides',{roughness:.616,map:paper});
    face(-1.434,.091,1.107,2.981,1.174,'guides','#ffffff');
    face(-1.434,.098,1.11,2.999,1.196,'glass','#abc1cd');
    const cards=[
      ['01','琳恩图书馆','LYNN LIBRARY','穿过红色步桥 · 向右进入服务大厅','#051b32','#175a9e','#539ed9'],
      ['02','阅览区','READING ROOMS','沿楼梯上二层 · 在书架间找一处座位','#122f37','#155356','#2f9b8c'],
      ['03','特藏室','SPECIAL COLLECTIONS','三层展览空间 · 天窗下的馆藏','#38242a','#844533','#dda15f']
    ];
    let index=0,elapsed=0;
    function draw(){
      if(!screen)return;
      const [num,title,tag,sentence,A,B,C]=cards[index];
      const c=screen,g=c.createLinearGradient(0,49,731,286);
      g.addColorStop(0,A);g.addColorStop(1,B);
      paintRect(c,g,0,0,768,432);
      c.save();c.translate(414,106);c.rotate(-.122);
      for(let j=0;j<8;j++){
        for(let k=0;k<7;k++){
          const x=k*54-j*2+(j%2)*28,y=26*j;
          paintRect(c,C,x,y,47,20);paintRect(c,A,x+2,y+3,42,15);
          if((j*7+k*3)%5>2)paintRect(c,'#bde4eda4',x+3,y+5,33,10);
        }
      }
      for(let j=0;j<7;j++)line(c,'#c7f6f445',0,222+j*15,433,238+j*15,1.4);
      c.restore();
      text(c,'SUSTech    /    LIBRARY',44,56,20,'#b0d8eb',520);
      text(c,num+'   —   03',644,56,18,'#b0d8eb',600);
      line(c,'#dbf9fd98',43,81,722,81,1);
      text(c,title,39,201,57,'#fcfeff',670);
      text(c,tag,45,239,22,'#b5d4ef',550);
      text(c,sentence,46,333,23,'#edffff',460);
      for(let i=0;i<3;i++)paintRect(c,i===index?'#fdf7e5':'#a8cfe56f',46+47*i,378,39,4);
      for(let j=0;j<432;j+=3)paintRect(c,'#13233130',0,j,768,1);
      noise(c,4,53+index);
    }
    draw();
    const page=map(screen);
    const display=gardenMaterial('bulletin',{map:page,emissive:0xffffff,emissiveMap:page,emissiveIntensity:.98,roughness:.239,metalness:.151,side:T.FrontSide});
    face(1.524,.129,1.107,2.036,1.145,'bulletin','#e2e9ed');
    face(1.524,.131,1.107,2.062,1.17,'glass','#94a6b5');
    textAt('宣传栏',...pt(2.982,.164,2.093),.518,.211,yaw,'#f1f1e8',{sub:'Bulletin Board',px:54});
    textAt('SUSTech',...pt(1.522,.119,1.991),.632,.148,yaw,'#202e2e',{px:38,weight:630});
    block(1.105,.096,1.991,.112,.115,.052,'metal','#b24928');
    for(const u of [-1.434,1.524]){
      block(u,.137,2.172,u<0?2.918:1.991,.015,.023,'gardenLED','#ffe6c2');
      practical(pt(u,.223,2.116),pt(u,.082,.841),2.91,2.779,0xffe9d6,.362,.631);
    }
    function turn(){
      index=(index+1)%cards.length;elapsed=0;
      draw();if(page)page.needsUpdate=true;
      return cards[index][1]+' · '+cards[index][3];
    }
    nights.push(t=>{display.emissiveIntensity=.862+1.28*t;});
    mediaTicks.push(dt=>{elapsed+=dt;if(elapsed>17&&boardEye&&Math.hypot(boardEye.x-(baseX+x),boardEye.z-(baseZ+z))<31)turn();});
    interact.push({pos:world(pt(1.532,.211,1.191)),label:'切换宣传栏 · 图书馆指引',action:turn,reach:2.48});
  }

  function bankEvening(){
    // Amber spill at the south pool and cool light within the east stair.
    const heads=[];
    for(const [x,z,az]of [[-31.608,40.694,3.17],[-5.145,44.719,3.124],[16.146,48.053,3.061],[35.887,50.519,3.064]]){
      const h=siteAt(x,z),stand=3.93;
      cylinder(x,h+.086,z,.149,.201,'metal','#474e49',false,12);
      cylinder(x,h+stand*.49,z,.057,stand-.14,'metal','#626965',false,10);
      cylinder(x,h+stand-.239,z,.082,.191,'metal','#535955',false,10);
      cylinder(x,h+stand-.077,z,.133,.122,'gardenLED','#ffddba',false,15);
      cylinder(x,h+stand+.012,z,.246,.063,'metal','#5f635d',false,16);
      cylinder(x,h+stand+.054,z,.184,.026,'metal','#535652',false,16);
      for(let j=0;j<3;j++){
        const [u,v]=local(x,z,az+TAU*j/3,.14,0);
        box(u,h+stand-.087,v,.018,.177,.018,'metal','#4a504b');
      }
      const aim=local(x,z,az,0,4.772);
      practical(to3(local(x,z,az,0,.143),h+stand-.119),pathPoint(aim,.077),186.566,15.15,0xffa749,-.341,.562);
      collider(x,h+1.873,z,.13,3.75,.13);
      heads.push([x,h+stand-.074,z]);
    }
    pathBloom(heads);
    for(const [x,z] of [[-18.021,31.95],[-2.496,35.521],[1.172,35.071],[20.918,36.592],[31.962,37.012]]){
      cylinder(x,bankGrade+.102,z,.078,.227,'metal','#636a63',false,9);
      cylinder(x,bankGrade+.227,z,.072,.035,'gardenLED','#ffe2ad',false,9);
      cylinder(x,bankGrade+.258,z,.085,.031,'metal','#52595a',false,9);
      practical([x,bankGrade+.238,z+.094],[x+.277,bankGrade+.032,z+1.396],2.334,4.192,0xffb86d,-.213,.761);
    }
    for(const [x,y,z,tx,ty,tz,power,hue,diam] of [
      [40.75,8.24,-8.91,40.27,3.59,-9.966,168.9,0xffbe79,.105],
      [36.14,8.24,-8.91,36.32,5.61,-9.956,81.2,0xffd390,.105],
      [40.75,8.24,-1.924,39.62,3.52,-.96,97.2,0xffcd91,.105],
      [37.36,8.24,-5.49,42.24,.21,-5.49,238.9,0xfff4d2,.129],
      [36.08,8.24,-2.443,36.02,4.07,-4.32,107.31,0xfff6de,.105],
      [32.589,3.781,23.479,32.433,-.12,27.596,68.42,0xffe3bc,.116],
      [32.589,3.781,17.489,32.706,.972,16.501,54.17,0xffedd7,.107],
      [-17.162,8.247,15.92,-17.102,.63,20.661,168.1,0xffdeba,.116],
      [-13.318,8.247,15.92,-15.032,.611,17.664,117.2,0xffecd5,.129]
    ]){
      cylinder(x,y+.071,z,diam+.034,.069,'metal','#585850',false,16);
      cylinder(x,y+.032,z,diam,.017,'gardenLED','#fff7e3',false,16);
      practical([x,y,z],[tx,ty,tz],power,13.93,hue,.269,.795);
    }
  }

  function update(dt,elapsed,camera,nightFraction=0) {
    const t=clamp(nightFraction);installWindowReaders();
    if(camera?.position)boardEye=camera.position;
    if(writing)writing.tick(writing.player);
    animatePalm(elapsed??0);
    for(const f of projectors)f(dt);
    for(const f of mediaTicks)f(dt,camera);
    if(serviceClock)serviceClock(dt,elapsed,t);
    for(const action of nights)action(t);
    if(!camera?.position)return;
    const x=camera.position.x-baseX,z=camera.position.z-baseZ,y=camera.position.y-ground;
    windowRain.update(dt,elapsed??0,camera,x,y,z);
    fabric.clear();bindery.update(dt,camera);
    stacks.update(x,y,z);
    const d=Math.hypot(Math.max(0,Math.abs(x)-47),Math.max(0,Math.abs(z)-32),Math.max(0,y-18));
    for(const d0 of doors)d0.pivot.parent.visible=d<66;
    for(const [key,layer] of Object.entries(zones)) {
      if(key==='shell'||key==='roof'){layer.visible=d<166;continue;}
      if(key==='garden')layer.visible=Math.hypot(x-2,z+58)<156;
      else if(key==='cafe')layer.visible=Math.hypot(x+26,z+24)<55&&y<17;
      else if(key==='cafeSmall')layer.visible=Math.hypot(x+26,z+24)<27&&y<9;
      else if(key==='auditorium110'||key==='auditorium111')layer.visible=x<12&&x>-67&&z<38&&z>-41&&y<17;
      else if(key.startsWith('training'))layer.visible=x<17&&x>-66&&z<21&&z>-62&&y>2;
      else if(key==='offices')layer.visible=x>-29&&x<68&&z>-43&&z<57&&y<14;
      else if(key==='media')layer.visible=x>14&&x<71&&z> -14&&z<49&&y<17;
      else if(key==='westLeaves')layer.visible=Math.hypot(x+42,z+17)<43;
      else if(key==='perennials')layer.visible=Math.hypot(x-2,z+58)<43;
      else if(key==='facade')layer.visible=d<74.0;
      else if(key==='distant')layer.visible=d>=74.0;
      else if(key==='horizon')layer.visible=d>=166;
      else if(key==='structure')layer.visible=d<166;
      else if(key==='detail')layer.visible=d<28;
      else if(key==='reading'||key==='seating'||key==='computers'||key==='bookstacks')layer.visible=d<65;
      else layer.visible=d<150;
    }
  }
  function dispose() {
    const resources=new Set([...materials,...textures,...protos.values()]);
    for (const root of [group,loose,...colliders.map(c=>c.mesh).filter(Boolean)])root.traverse(o=>{
      if(o.geometry)resources.add(o.geometry);
      if(o.material)for(const m of [].concat(o.material))resources.add(m);
      if(o.isInstancedMesh)resources.add(o);
    });
    resources.forEach(o=>o?.dispose?.());
  }
  inZone('facade',facade);mountWindowHardware();
  inZone('horizon',()=>{horizonRoof();backReveals();});
  buildingSlabs(); inZone('roof', roofAssembly);
  inZone('structure',structuralGrid);
  inZone('circulation',()=>{outsideRoutes();stairsAndCores();});
  inZone('envelope',()=>{glazedWell();interiorDoors();});
  inZone('details',()=>{suspendedCeiling();ceilingGrid();});
  inZone('reading',()=>{lobbyFurnishings();lectureHalls();greeneries();});
  spawn('琳恩图书馆 · 北桥',[-12.9,1.20,-46.0],[-8.1,4.0,-18.03]);
  spawn('琳恩图书馆 · 十字游廊',[-16.53,1.65,11.38],[-9.01,3.79,2.40]);
  spawn('琳恩图书馆 · 报刊阅览区',[-3.058,1.65,-4.113],[-6.684,1.33,-3.914]);
  spawn('琳恩图书馆 · 竹园连廊',[22.10,6.15,-4.3],[7.28,6.78,-5.88]);
  inZone('reading',()=>{floorOne();floorTwo();floorThree();});
  spawn('琳恩图书馆 · 一层自习区',[-.22,1.65,-14.9],[11.72,1.31,-18.1]);
  spawn('琳恩图书馆 · 二层阅览区',[.78,6.15,12.68],[10.89,5.93,16.02]);
  spawn('琳恩图书馆 · 三层天窗',[-.32,10.65,-11.93],[7.23,11.47,-16.47]);
  spawn('琳恩图书馆 · 阶梯阅览区',[-19.57,10.65,9.43],[-27.35,10.02,4.67]);
  populateBooks();
  connectTrays();
  inZone('cafe',coffeeHouse);
  let readingDesk;
  inZone('detail',()=>{
    const printerParts={T,world,local,box,stamp,bar,shadow,collider,canvas,map,loose,toys,materials,textures,interact,lightMaterial,group:getZone('detail')};
    readingDesk=addReadingDesk({...printerParts,bindery,colliders,seating},'琳恩',-6.677,.004,-9.173,0);
    mediaTicks.push(readingDesk.update);
    mediaTicks.push(addPrinter(printerParts,'lynn',1,-.482,.006,5.943,-PI*.5));
    mediaTicks.push(addPrinter(printerParts,'lynn',3,-15.226,F3+.005,-14.116,PI));
  });
  inZone('garden',northGarden);
  inZone('garden',northForecourt);
  inZone('garden',westGarden);
  inZone('shore',pondEdges);
  spawn('琳恩图书馆 · 北广场',[-9.40,siteAt(-9.4,-70.992)+1.65,-70.992],[-.11,5.98,-25.612]);
  postures.finish();
  finishBatches();
  const far=farShell();
  group.userData.atlasUsed=[labelX,labelRow,atlasSize];
  zones.distant.visible=zones.horizon.visible=false;
  return { group, far, windowRain, readingDesk, counters, kinematics, loose, toys, staff, lights, lifts, extraTrees:edgeTrees, colliders, spawns, doors, update, updateFar, dispose, seating, interact };
}
