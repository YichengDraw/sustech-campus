import {glazing} from '../src/glazing.js';
import {seatGeometry} from '../library/posture.js';
import {fluxTexture,transportGLSL} from '../library/transport/runtime.js';
/**
 * 南科大会堂 / 会议中心 · SUSTech Convention Center
 * Original metric reconstruction from AUBE's published site plan, floor
 * plans, longitudinal section, elevations and photographs. See SOURCES.md.
 * Model space is aligned to the meeting wing. +Z points toward the hill.
 */
export function buildHall({ THREE: T, ground = 20.75, assets, data, H, climate, testLocal=false } = {}) {
  if (!T) throw new Error('buildHall requires THREE');
  const baseX=testLocal?0:-329.218675872497,baseZ=testLocal?0:498.39604865934206;
  const yaw0=testLocal?0:-40.14644017214671*Math.PI/180;
  const cc=Math.cos(yaw0),ss=Math.sin(yaw0);
  const lightData=data?.['hall-light.bin'];
  const group = new T.Group();
  const postures=seatGeometry(ground);
  group.name = '南科大会堂 · SUSTech Convention Center';
  group.position.set(baseX,ground,baseZ);group.rotation.y=yaw0;
  group.userData.kind = 'sustech-convention-center';
  const PI=Math.PI, TAU=2*PI;
  const F1=.075,F2=4.275,F3=8.715,F4=13.115,ROOF=17.465,LOFT=20.244;
  const GRADE=-.039,LOW=3.691,HIGH=11.724;
  const CARPET = '#a4a3a0', PAVING = '#686867', PAINT = '#f5f3ee', STEEL = '#bfc2c0';
  const TERRACOTTA = '#e5976a', OAK = '#debb8e', BRONZE = '#938676', CHARCOAL = '#46494b';
  let seed = 736809369; // deterministic layout, independent from campus weather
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
  const spawns = [], staff = [], doors = [], colliders = [], refs = [], materials = new Set(), textures = new Set();
  const interact=[],seating=[],lifts=[],kinematics=[],animations=[];
  const nights = [];
  const spawn = (name, pos, target) => spawns.push({name, pos:world(pos), target:world(target)});
  const zones = Object.create(null);
  let zone = 'shell';
  function getZone(key) {
    if (zones[key]) return zones[key];
    const node = new T.Group();
    node.name = 'Hall ' + key;
    group.add(node);
    return zones[key] = node;
  }
  function inZone(key, fn) { const current=zone; zone=key; fn(); zone=current; }

  // The second floor drawing serves as the common digitising grid. Distances
  // after d2(), M() and Qr() are in metres. The auditorium is turned by 30°.
  const s0=.06976822901781492;
  const X=u=>(u-1000)*s0,Z=v=>(v-450)*s0;
  const d2=(u,v)=>[X(u),Z(v)],d3=(u,y,v)=>[X(u),y,Z(v)];
  const units=([x,z])=>[x/s0+1000,z/s0+450],dRect=(u,v,x,z)=>rect(X(u),Z(v),X(x),Z(z));
  const musicYaw=-PI/6, mCenter=local(X(1326),Z(690),musicYaw,0,-20);
  const M=(x,z)=>local(mCenter[0],mCenter[1],musicYaw,x,z);
  const M3=(x,y,z)=>to3(M(x,z),y);
  const mxz=(x,z)=>local(0,0,-musicYaw,x-mCenter[0],z-mCenter[1]);
  const mRect=(x0,z0,x1,z1)=>rect(x0,z0,x1,z1).map(q=>M(...q));
  const roundCenter=d2(542,301),roundRadius=11.715;
  const Qr=(x,z)=>local(roundCenter[0],roundCenter[1],-PI*.5,x,z);
  const Q3=(x,y,z)=>to3(Qr(x,z),y);
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i/n,i));
  const path2=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
  const theArc=(p,r,start=0,end=TAU,n=32)=>path2(n,t=>[p[0]+r*Math.cos(lerp(start,end,t)),p[1]+r*Math.sin(lerp(start,end,t))]);
  const mix3=(p,q,t)=>p.map((x,i)=>lerp(x,q[i],t));
  const front=u=>9.4+.0001435*(u-620)**2;
  const inset=u=>80+.2315*(u-1123)+.000466*(u-1123)**2;
  const rearCtrl=[[200,541],[275,538],[411,543],[540,555],[685,584],[814,618],[944,662],[1090,733],[1194,790],[1301,860],[1394,932],[1414,961]];
  // Shape-preserving piecewise Hermite interpolation, keeping the break at the
  // ends of the two major glass walls instead of straightening their profiles.
  function graph(pts,u) {
    const n=pts.length-1;
    let i=0;
    while(i<n-1&&pts[i+1][0]<u)i++;
    const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(n,i+2)];
    const h=c[0]-b[0],t=clamp((u-b[0])/h);
    const g=(c[1]-a[1])*h/(c[0]-a[0]),k=(d[1]-b[1])*h/(d[0]-b[0]);
    return lerp(b[1],c[1],t*t*(3-2*t))+t*(1-t)*((1-t)*g-t*k);
  }
  const rear=u=>graph(rearCtrl,u);
  const facadeA=126,entryA=1129,entryB=1428,facadeB=1998,rearA=200,rearB=1414;
  const frontP=u=>d2(u,front(u)),rearP=u=>d2(u,rear(u)),entryP=u=>d2(u,inset(u));
  const westP=t=>mix2(frontP(facadeA),rearP(rearA),t);
  const eastP=t=>mix2(frontP(facadeB),rearP(rearB),t);
  const eastA=.262,eastB=.828;
  const eastCorner=offset(eastP(eastB),left(unit(eastP(0),eastP(1))),-4.024);
  const eastRecess=[eastP(eastA),M(19.535,-11.612),M(19.535,22.93),eastCorner];
  const fullFront=path2(78,t=>frontP(lerp(facadeA,facadeB,t)));
  const realFront=[...path2(43,t=>frontP(lerp(facadeA,entryA,t))),
    ...path2(12,t=>entryP(lerp(1123,1391,t))),...path2(26,t=>frontP(lerp(entryB,facadeB,t)))];
  const backWall=path2(58,t=>rearP(lerp(rearA,rearB,t)));
  const closedPlate=[...realFront,...eastRecess,...[...backWall].reverse()];
  const upperPlate=[...fullFront,...eastRecess,...[...backWall].reverse()];
  const outerEdge=[...fullFront,...[...backWall].reverse()];
  function heightUV(x,z) {
    const [u,v]=units([x,z]);
    let t=clamp((u-facadeA)/(facadeB-facadeA)),f=0;
    for(let k=0;k<5;k++){
      const a=front(lerp(facadeA,facadeB,t)),b=rear(lerp(rearA,rearB,t));
      f=clamp((v-a)/(b-a));
      t=clamp((u-lerp(facadeA,rearA,f))/lerp(facadeB-facadeA,rearB-rearA,f));
    }
    const h1=19.076+8.325*t**2.26,h2=19.076+8.325*t**2.022-3.322*Math.sin(PI*t**.642)**1.29*(1-t)**.626;
    return lerp(h1,h2,f);
  }
  const roofAt=p=>heightUV(...p);
  const liftsAt=[d2(970,224),d2(1013,224)],liftWidth=2.706,liftDepth=2.231;
  const liftOpenings=liftsAt.map(([x,z])=>rect(x-liftWidth/2+.01,z-liftDepth/2+.01,x+liftWidth/2-.01,z+liftDepth/2-.01));
  const serviceStair=dRect(950,105,1001,166);
  const backStair=mRect(16.20,16.466,19.263,21.293);
  const greenStair=dRect(231,105,275,165);
  const theaterVoid=[M(-13.107,-12.24),M(-9.688,-12.24),M(-9.688,-19.86),M(9.688,-19.86),M(9.688,-12.24),M(16.452,-12.24),M(16.452,-3.105),M(13.139,-3.105),M(13.139,20.145),M(-13.107,20.145)];
  const stairSide=(t,k)=>mix2(mix2(d2(1068,312),d2(1040,475),t),mix2(d2(1271,388),d2(1187,534),t),k);
  const stairAt=(t,k)=>{
    const [x,z]=stairSide(t,k);
    return [x-.086*4*k*(1-k),z-.461*4*k*(1-k)];
  };
  const lobbyVoid=[d2(1111,88),...path2(13,t=>d2(lerp(1120,1384,t),inset(lerp(1120,1384,t))+3.6)),
    M(-13.433,-12.993),M(-13.433,15.407),...path2(10,t=>stairAt(1,1-t)),stairAt(0,0)];
  const allLevels=[F1,F2,F3,F4];
  const gapFloor=(y)=>y===F1?F2:y===F2?F3:y===F3?F4:ROOF;
  const polySegments=(poly,fn,loop=false)=>{for(let i=0,n=poly.length;i<n-(loop?0:1);i++)fn(poly[i],poly[(i+1)%n],i);};
  const call=(p,label,action,reach=1.85,extra={})=>interact.push({pos:world(p),label,action,reach,...extra});
  const pointAt=(p,y)=>to3(p,y);
  const localCamera=(camera)=>{
    const [x,z]=worldCoord(camera.position.x,camera.position.z);
    return [x,camera.position.y-ground,z];
  };
  const follow=(name,localPos,localTarget)=>spawn('南科大会堂 · '+name,localPos,localTarget);
  const hList=['1F 音乐厅','2F 会议厅','3F 楼座','4F 圆形厅'];
  for(const [i,c] of liftsAt.entries()){
    const [x,,z]=world(to3(c,0));
    lifts.push({x,z,yaw:yaw0,width:liftWidth,depth:liftDepth,levels:allLevels.map(y=>ground+y),floorNames:hList,label:'会堂 '+(i?'B':'A')+' 梯'});
  }

  const musicLift=M(10.968,21.71), musicLiftW=2.517,musicLiftD=2.366;
  const musicLiftHole=mRect(10.968-musicLiftW/2+.01,21.71-musicLiftD/2+.01,10.968+musicLiftW/2-.01,21.71+musicLiftD/2-.01);
  {
    const [x,,z]=world(to3(musicLift,0));
    lifts.push({x,z,yaw:yaw0+musicYaw,width:musicLiftW,depth:musicLiftD,levels:allLevels.map(y=>ground+y),floorNames:hList,label:'会堂音乐厅电梯'});
  }

  // Paired day and night views projected onto approximate wall planes.
  // Probe positions use building coordinates and are never the same as the
  // user's eye. The code is also used by the offline cubemap capture test.
  const probeRooms=[
    [d3(754,2.055,381),[-59,-.03,-28],[-3.79,4.052,6.06],"p.x < -4.1"],
    [d3(979,2.041,269),[-4.277,.04,-22],[4.576,4.001,-9.235],"p.x < 4.5 && p.z < -9.5"],
    [d3(1251,1.901,154),[4.158,.057,-24.42],[26.187,9.638,-8.18],"p.x < 27.1 && p.z < -16.2"],
    [d3(1147,2.718,242),[1.04,.071,-23.4],[25.97,11.96,3.136],"p.x < 23.8 && p.z < 4.5"],
    [M3(14.51,1.795,.426),[29.706,.043,-6.64],[54.8,4.02,24.91],"p.x > 40.15"],
    [M3(.094,2.947,-1.583),[13.533,.168,-23.824],[51.58,12.701,23.076],"p.x > 24.35 && p.z < 15.3"],
    [M3(-1.34,1.946,24.113),[4.32,.028,10.286],[35.42,4.102,33.96],"p.z > 10.07"],
    [d3(1121,2.134,670),[-.7,.066,1.619],[22.429,4.044,21.001],"true"],
    [Q3(.518,14.917,-2.032),[-43.773,13.087,-22.443],[-20.357,19.377,1.245],"p.y > 13.04 && p.x < -20.357 && p.z < 2.06"],
    [d3(883,14.828,168),[-17.9,13.113,-28.733],[-5.999,16.815,-16.325],"p.y > 13.04 && p.x < -5.95 && p.z < -16.1"],
    [d3(851,15.156,278),[-20.25,13.087,-16.47],[3.665,17.054,6.897],"p.y > 13.03 && p.x < 5.3"],
    [d3(612,6.619,434),[-35.331,4.254,-25.385],[-18.526,12.668,.948],"p.x < -4.06 && p.z < .97"],
    [d3(675,6.266,511),[-54.436,4.227,.983],[2.588,11.95,12.911],"p.x < -5.14"],
    [M3(-5.549,8.953,17.427),[13.538,.157,-19.828],[51.139,12.762,23.404],"p.x > 20.81 && p.z < 16.15"],
    [M3(-14.53,10.636,5.973),[4.56,8.565,-25.421],[28.091,12.749,21.064],"p.y > 8.518 && p.x > 5.7 && p.z < 8.33"],
    [d3(1068,6.36,561),[.077,4.201,-18.374],[27.94,12.467,32.315],"true"]
  ];
  group.userData.probeRooms=probeRooms;
  function probeSelection(first,last){
    const vec=d=>'vec3('+d.map(s=>s.toFixed(3)).join(',')+')';
    return probeRooms.slice(first,last).map(([p,a,b,cond],i)=>
      (i>0?'else ':'')+(cond==='true'?'':'if ('+cond+')')+' { spot='+vec(p)+'; roomA='+vec(a)+'; roomB='+vec(b)+'; tile='+(first+i)+'.; }'
    ).join('\n');
  }
  let mirrorAtlas=null;
  const mirrorSource=assets?.['hall-reflections.webp'];
  if (mirrorSource && typeof document!=='undefined') {
    mirrorAtlas=new T.TextureLoader().load(mirrorSource);
    mirrorAtlas.colorSpace=T.SRGBColorSpace;
    mirrorAtlas.minFilter=T.LinearMipmapLinearFilter;
    mirrorAtlas.magFilter=T.LinearFilter;
    textures.add(mirrorAtlas);
  }
  function reflectionCode(glass,piano=false) {
    const viewCondition=glass||piano?'true':'hallN.y>.78';
    const plane=glass?'p+=hallFrame*inverseTransformDirection(normalize(vViewPosition),viewMatrix)*.115;':'';
    const mip=piano?'0.29+.24*incidence':glass?'1.12':'1.80+.69*incidence';
    const strength=piano?'(.128+.425*fresnel)':glass?'(.414+.392*fresnel)':'(.074+.253*fresnel)';
    return `
    if (${viewCondition}) {
      vec3 p=vHallProbe+hallLocalBound;
      ${plane}
      vec3 spot,roomA,roomB;
      float tile;
      if (p.y<4.25) {
        ${probeSelection(0,8)}
      } else {
        ${probeSelection(8,16)}
      }
      vec3 view=normalize(vViewPosition);
      float incidence=abs(dot(view,normal));
      float fresnel=pow(1.-incidence,4.);
      vec3 ray=hallFrame*inverseTransformDirection(reflect(-view,normal),viewMatrix);
      vec3 origin=clamp(p,roomA+.035,roomB-.035);
      vec3 t=(mix(roomA,roomB,step(vec3(0.),ray))-origin)/(abs(ray)+.00001)*sign(ray);
      vec3 look=normalize(origin+ray*min(t.x,min(t.y,t.z))-spot);
      vec2 coord=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
      coord=clamp(coord,vec2(.009,.019),vec2(.991,.981));
      vec2 uvA=(vec2(mod(tile,4.),floor(tile*.25))+coord)*vec2(.25,.125);
      float level=${mip};
      vec3 indoor=mix(textureLod(hallMirror,uvA,level).rgb,textureLod(hallMirror,uvA+vec2(0.,.5),level).rgb,hallNight)*2.0;
      float roomWeight=1.-smoothstep(31.,71.,length(vViewPosition));
      roomWeight*=1.-smoothstep(18.3,23.64,p.y);
      roomWeight*=1.-smoothstep(1.15,9.2,length(p-clamp(p,roomA,roomB)));
      reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,indoor*${strength}*mix(.55,1.,lOcc),roomWeight);
    }
    `;
  }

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
      ...(transfer?{roomFlux:{value:fluxTexture(T,raw,w,h,d,textures)}}:{}),hallProbe:{value:map},
      hallMin:{value:V(p(16),p(20),p(24))},
      hallBase:{value:group.position},
      hallFrame:{value:new T.Matrix3().set(cc,0,-ss, 0,1,0, ss,0,cc)},
      hallInv:{value:V(1/(p(28)*w),1/(p(32)*h),1/(p(36)*d))},
    };
  }
  const probeFields=decodeProbeMap(lightData??data?.['hall-light.bin']);
  const projectionVertex=`
    #include <project_vertex>
    vec4 lp=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      lp=instanceMatrix*lp;
    #endif
    vHallProbe=hallFrame*((modelMatrix*lp).xyz-hallBase)-hallMin;
  `;
  const directional=!!probeFields?.roomFlux;
  const projectionFragment=`
    #include <aomap_fragment>
    vec3 hallN=hallFrame*inverseTransformDirection(normal,viewMatrix);
    vec3 uvw=(vHallProbe+hallN*.241+vec3(0.,.142*(1.-abs(hallN.y)),0.))*hallInv;
    vec3 energy=texture(hallProbe,clamp(uvw,vec3(.001),vec3(.999))).rgb;
    // Outside the modeled volume, recover the outdoor sky.
    float ex=max(max(abs(uvw.x-.5),abs(uvw.z-.5)),abs(uvw.y-.5));
    energy=mix(energy,vec3(.94,.9,0.),smoothstep(.482,.527,ex));
${directional?transportGLSL('hall'):`
    float lOcc=.236+.764*smoothstep(.071,.961,energy.r);
    float lSky=smoothstep(.122,.81,energy.g);
    float lIndoor=1.-smoothstep(.37,.80,energy.g);
    float lDay=.293+.783*lSky;
    float lLamp=energy.b*(.553+.203*hallN.y)*(.91+.19*hallNight);
    float lBounce=(.091+hallFill*.291+max(0.,-hallN.y)*.074)*lIndoor;
    vec3 lTint=mix(vec3(1.094,.958,.805),vec3(1.087,.836,.635),hallNight);
    reflectedLight.indirectDiffuse*=lOcc*lDay;
    reflectedLight.indirectSpecular*=mix(.21,1.,lOcc)*(.55+.45*lSky);
    reflectedLight.directDiffuse*=mix(.42,1.,lOcc);
    reflectedLight.directSpecular*=mix(.7,1.,lOcc);
    totalEmissiveRadiance+=diffuseColor.rgb*lTint*(lLamp+lBounce)*lOcc*hallResponse;
` }
  `;
  const hallNight={value:0};
  nights.push(t=>{hallNight.value=t;});
  function lightMaterial(m,key,bounce,night) {
    const gain={value:bounce};
    const opaqueLight=['light','screen','slot','cove','flame','quickGlass','quickEast'].includes(key);
    const useMap=!!probeFields&&!opaqueLight;
    const windowed=['glass','courtGlass','skin','bluepane'].includes(key);
    const polished=!!(useMap&&mirrorAtlas&&['floor','tiles','glass','courtGlass','parquet','lobby','proscenium','graphite','bluepane','vision','grand','alloy'].includes(key));
    const fillResponse={value:windowed?.38:key==='metal'||key==='aluminium'?.69:key==='panel'?.77:1};
    m.onBeforeCompile=s=>{
      s.uniforms.hallFill=gain;
      s.fragmentShader='uniform float hallFill;\n'+s.fragmentShader;
      if(useMap) {
        Object.assign(s.uniforms,probeFields,{hallResponse:fillResponse,hallNight});
        s.vertexShader='uniform mat3 hallFrame;\nuniform vec3 hallBase;\nuniform vec3 hallMin;\nvarying vec3 vHallProbe;\n'+s.vertexShader.replace('#include <project_vertex>',projectionVertex);
        let extra='';
        if(polished){
          s.uniforms.hallMirror={value:mirrorAtlas};
          s.uniforms.hallLocalBound={value:probeFields.hallMin.value};
          extra='uniform sampler2D hallMirror;\nuniform vec3 hallLocalBound;\n';
        }
        s.fragmentShader=extra+(directional?'uniform highp sampler3D roomFlux;\n':'')+'uniform mat3 hallFrame;\nuniform highp sampler3D hallProbe;\nuniform float hallNight;\nuniform float hallResponse;\nuniform vec3 hallInv;\nvarying vec3 vHallProbe;\n'+
          s.fragmentShader.replace('#include <aomap_fragment>',projectionFragment+(polished?reflectionCode(windowed,key==='grand'):''));
      } else {
        s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * hallFill;');
      }
      if(windowed)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        float edge=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
        diffuseColor.a=mix(diffuseColor.a*.69,.74,edge);
        outgoingLight+=vec3(.035,.055,.083)*edge;
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=> (directional?'transfer3-':'grid-')+'hall_volume_v3_'+(useMap?1:0)+(windowed?1:0)+(polished?1:0)+(key==='grand'?'piano':'');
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
    const m = new T.MeshStandardMaterial({name:'Hall · '+key, vertexColors:true, roughness:.67, metalness:0, ...parameters});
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
  const shadowMat=mat.ao=new T.MeshBasicMaterial({name:'Hall · contact shade',color:0xffffff,vertexColors:true,map:surfaceMap('shadow'),transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide});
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
      for(let x=0;x<n;x+=64)for(let y=-64*(x%128?1:0);y<n;y+=128){
        const t=rand(211,244)|0;
        paintRect(c,'rgb('+t+','+t+','+(t+3)+')',x+.75,y+.65,62.65,126.65);
        line(c,'#eee8',x+1.38,y+1.3,x+1.38,y+126,.86);
      }
      noise(c,32);period=[2.637,2.637];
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
  standard('parquet',{map:mapleTex,roughness:.38,bumpMap:mapleTex,bumpScale:.004},.28,.39);
  standard('clad',{map:stoneTex,bumpMap:stoneTex,bumpScale:.004,roughness:.69},.07,.14);
  standard('paving',{map:pavers,bumpMap:pavers,bumpScale:.0054,roughness:.78},.068,.09);
  standard('cloth',{map:joineryMap('fabric'),roughness:.86},.285,.38);
  standard('frost',{map:joineryMap('frost'),roughness:.44,transparent:true,depthWrite:false,forceSinglePass:true},.15,.22);
  standard('slot',{roughness:.5},.73,1.63);
  standard('vision',{roughness:.22,metalness:.37},.035,.22);
  function ringPendant(x,ceilingH,z,r=.5,drop=.79,fixture='#ad905d') {
    const h=ceilingH-drop;
    function template(name,depth){
      if(protos.has(name))return;
      const pts=[new T.Vector2(.957,-depth/2),new T.Vector2(1,-depth/2),new T.Vector2(1,depth/2),new T.Vector2(.957,depth/2),new T.Vector2(.957,-depth/2)];
      const g=new T.LatheGeometry(pts,44);
      g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
      protos.set(name,g);
    }
    template('pendant',1);
    stamp('pendant','metal',fixture,x,h,z,r,.037,r);
    stamp('pendant','light','#fff4dc',x,h-.024,z,r*.997,.017,r*.997);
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

  // The prefunction areas use randomly staggered limestone pavers. A separate
  // micro-map carries the mottled pattern of the conference and theatre carpet.
  function mineralTile(){
    const n=1024,c=canvas(n,n);if(!c)return null;
    const old=seed;
    paintRect(c,'#887f75',0,0,n,n);
    for(let row=0;row<12;row++) {
      const ht=n/12,y=row*ht;
      let off=-[.33,0,.66][row%3]*n/8;
      for(let i=0;i<8;i++,off+=n/8){
        const v=rand(211,252)|0;
        for(const x of [off,off+n]){
          if(x>n)continue;
          paintRect(c,'rgb('+(v+2)+','+v+','+(v-3)+')',x+.49,y+.45,n/8-.88,ht-.8);
          line(c,'#fffcf573',x+.79,y+.81,x+n/8-.54,y+.81,.74);
          for(let k=0;k<97;k++){
            let u=x+rand(2,n/8-8),v=y+rand(1,ht-2);
            line(c,'rgba(106,99,87,'+rand(.008,.072)+')',u,v,u+rand(.6,9),v+rand(-.8,.6),rand(.4,1.8));
          }
        }
      }
    }
    noise(c,10);seed=old;
    return map(c,6.21,6.21);
  }
  function cloudCarpet(){
    const n=512,c=canvas(n,n);if(!c)return null;
    const old=seed;
    paintRect(c,'#c3beb7',0,0,n,n);
    for(let k=0;k<5;k++){
      const cells=8*2**k;
      const f=canvas(cells,cells);
      const scatter=rand(17,32);
      for(let x=0;x<cells;x++)for(let y=0;y<cells;y++){
        const v=rand(112-scatter,250)|0;
        paintRect(f,'rgb('+v+','+(v+rand(-12,4))+','+(v+rand(-19,10))+')',x,y,1,1);
      }
      c.globalAlpha=.38-k*.019;c.drawImage(f.canvas,0,0,n,n);
    }
    c.globalAlpha=1;
    for(let i=0;i<4700;i++){
      const x=rand(0,n),y=rand(0,n);
      line(c,random()>.48?'#ffffff24':'#442a2828',x,y,x+rand(-1,1),y+rand(.4,2.5),.75);
    }
    noise(c,46);seed=old;return map(c,2.912,2.912);
  }
  function textile() {
    const c=canvas(256,256);if(!c)return null;
    const old=seed;
    paintRect(c,'#fefdfc',0,0,256,256);
    for(let i=0;i<256;i+=2){
      line(c,'#522a1316',0,i,256,i,1);
      line(c,'#44221012',i,0,i,256,1);
    }
    noise(c,27);seed=old;return map(c,.451,.451);
  }
  const ashTile=mineralTile(),brocade=cloudCarpet(),velour=textile();
  const smoked='#43585b',milk='#d8dedf',pearl='#eeeae3',snow='#f3f0e8',ginger='#c59456';
  const anod='#a5a9aa',lobbyPave='#c7c4bd',acousticWood='#bd8e61',copper='#a9653a',patina='#36332d';
  standard('lobby',{map:ashTile,bumpMap:ashTile,bumpScale:.0045,roughness:.303},.15,.32);
  standard('jacquard',{map:brocade,bumpMap:brocade,bumpScale:.0026,roughness:.973},.289,.37);
  standard('velvet',{map:velour,roughness:.95},.216,.343);
  standard('pearl',{roughness:.51,metalness:.093},.119,.158);
  standard('cove',{roughness:.497},1.46,2.24);
  standard('flag',{roughness:.465,metalness:.16},.28,.59);
  standard('bluepane',{roughness:.192,transparent:true,opacity:.551,metalness:.329,forceSinglePass:true,depthWrite:false},.056,.09);
  standard('proscenium',{map:mapleTex,bumpMap:mapleTex,bumpScale:.0026,roughness:.363},.219,.34);
  standard('flame',{roughness:.59},1.82,2.22);
  standard('pool',{roughness:.397},.516,.933);

  function granite(){
    const c=canvas(768,768);if(!c)return null;
    const old=seed,N=768;
    paintRect(c,'#8c8c90',0,0,N,N);
    for(let i=0;i<6;i++){
      const n=6*2**i,K=canvas(n,n);
      for(let x=0;x<n;x++)for(let y=0;y<n;y++){
        const k=rand(67,247)|0;
        paintRect(K,'rgb('+k+','+(k+1)+','+(k+2)+')',x,y,1,1);
      }
      c.globalAlpha=.218;c.drawImage(K.canvas,0,0,N,N);
    }
    c.globalAlpha=1;
    for(let i=0;i<78;i++){
      let x=rand(-.23,1.14)*N,y=rand(-42,N),s=rand(.319,3),k=rand(-1.21,1.83);
      for(let j=0;j<18;j++){
        const X=x+rand(4,23),Y=y+(X-x)*k;
        line(c,'rgba(238,237,234,'+rand(.08,.31)+')',x,y,X,Y,s);
        k+=rand(-.69,.69);x=X;y=Y;s*=rand(.838,1.113);
      }
    }
    for(let i=0;i<4;i++){
      line(c,'#605f62',i*N/4,0,i*N/4,N,1.359);line(c,'#605f62',0,i*N/4,N,i*N/4,1.359);
    }
    noise(c,16);seed=old;return map(c,3.818,3.818);
  }
  const marbleDark=granite();
  standard('graphite',{map:marbleDark,roughness:.144,metalness:.163,bumpMap:marbleDark,bumpScale:.0011},.126,.238);
  function entranceStone(){
    const path=[...path2(16,t=>entryP(lerp(1123,1391,t))),M(-13.235,-13.13),M(-13.235,6.85),
      ...path2(15,t=>stairAt(0,1-t)),d2(1055,306),d2(941,303),d2(941,244),d2(1036,244),d2(1032,194),d2(1047,193),d2(1058,88)];
    tilePolygon(path,'graphite','#6a6f74',F1,.018);
    const p=d2(1056,307),q=d2(1028,466);
    wall(p,q,F1,F2-.244,.164,'graphite','#65696f',false);
    const lineP=M(-13.217,-10.483),lineQ=M(-13.217,13.361);
    const N=21,y0=F1+.011,y1=F3-.365;
    const n=left(unit(lineP,lineQ));
    for(let i=0;i<N;i++) {
      const a=mix2(lineP,lineQ,i/N),b=mix2(lineP,lineQ,(i+1)/N);
      const top=M(0,0),pos=mix2(a,b,.572),d=rand(.047,.284);
      const high=offset(pos,n,d),low=offset(pos,n,.018);
      const [,z]=mxz(...a);
      if(z> -4.651&&z<.675)continue;
      for(const [l,r]of [[a,high],[high,b]]){
        const p=l===a?l:low,q=r===b?r:low;
        quad('oak',tint('#d7b37e',rand(.876,1.034)),to3(p,y0),to3(q,y0),to3(r,y1),to3(l,y1),[[0,0],[len(p,q),0],[len(l,r),y1-y0],[0,y1-y0]],[.745,.748,1,1]);
      }
    }
    const r=offset(d2(1049,338),left(unit(p,q)),-.447);
    const yaw=rot(q,p);
    const v=local(...r,yaw,0,.284);
    box(r[0],F1+1.092,r[1],.814,2.184,.131,'metal','#b0422b',yaw,true);
    const e=local(...r,yaw,0,.076);
    textAt('南方科技大学',e[0],F1+1.964,e[1],.655,.217,yaw,'#ffe7da',{sub:'SUSTech',px:42});
    box(e[0],F1+1.306,e[1],.641,.748,.057,'vision','#31373a',yaw);
    const g=local(...r,yaw,0,.114);
    textAt('会议中心',g[0],F1+1.377,g[1],.541,.218,yaw,'#ffe9cd',{sub:'CONVENTION CENTER',px:43,bg:'#334871'});
    const board=local(...r,yaw,.986,.113);
    callout(board,F1+1.047,yaw,'二楼会议厅 ↑','CONVENTION HALL',.864,.938,'#215286');
    call(to3(g,F1+1.277),'查看会堂楼层',()=> '1F 音乐厅  ·  2F 会议厅  ·  3F 楼座  ·  4F 圆形报告厅',2.216);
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
    else throw Error('Unknown HALL geometry '+proto);
    if(!geo.attributes.color)geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
    protos.set(proto,geo);return geo;
  }
  function finishBatches(){
    const shadowsOff=new Set(['leaf','glass','courtGlass','skin','mesh','ao','light','screen','paper','label','library','green']);
    function add(m,zn,key,nt) {
      m.name='Hall '+zn+' / '+key;
      m.castShadow=!shadowsOff.has(key) && ['envelope','plate','stage','shell','terraces','foyer','congress','studio','round','lobby','garage','upper','roof','bowl'].includes(zn);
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
      if(!mat[b.key])throw new Error('Undefined Hall material '+b.key);
      const geo=new T.BufferGeometry();
      for(const [attr,k,d] of [['position','p',3],['normal','n',3],['uv','u',2],['color','c',3]]){
        geo.setAttribute(attr,new T.Float32BufferAttribute(b[k],d)); b[k]=null;
      }
      geo.setIndex(b.i);geo.computeBoundingSphere();
      add(new T.Mesh(geo,mat[b.key]),b.zone,b.key,b.i.length/3);b.i=null;
    }
    for(const b of stock.values()){
      if(!mat[b.key])throw new Error('Undefined Hall material '+b.key);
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
    mesh.name='Convention Center · collision'; mesh.visible=false;
    mesh.position.copy(group.position);mesh.rotation.y=yaw0;mesh.updateMatrixWorld(true);
    colliders.push({mesh});
    proxyStats.collisionTriangles=collision.i.length/3;
    group.userData.hallStatistics=proxyStats;
    collision.p.length=0;collision.i.length=0;
    group.updateMatrixWorld(true);
  }

  const dash=(p,q,y,w,h,key,col,solid)=>strip(p,q,y,y+h,w,key,col,solid);
  function wallRun(path,y0,y1,w,key,col,solid=true,loop=false){
    polySegments(path,(p,q)=>wall(p,q,y0,y1,w,key,col,solid),loop);
  }
  function wallGap(a,b,y0,y1,w,key,col,gaps=[],lowerTrim=null) {
    const L=len(a,b),u=unit(a,b),p=x=>offset(a,u,x);
    let off=0;
    for(const spec of [...gaps,[L,0,0]]){
      const [center,width,h,base=0]=spec,l=center-width*.5,r=center+width*.5;
      if(l-off>.012){
        wall(p(off),p(l),y0,y1,w,key,col);
        if(lowerTrim) strip(p(off),p(l),y0+.01,y0+.119,w+.041,'metal',lowerTrim);
      }
      if(width>0&&h+base<y1-y0)wall(p(l),p(r),y0+h+base,y1,w,key,col);
      if(base>.01)wall(p(l),p(r),y0,y0+base,w,key,col);
      off=r;
    }
  }
  function portal(p,y,yaw,w,h,{col='#a38b76',thick=.233,doorCol='#c8a783',wood=true,leftOpen=true,rightOpen=true,subtitle='',name='',side=1,swing=side,sign=false}={}) {
    const pt=(x,z)=>local(...p,yaw,x,z);
    const block=(x,z,yy,ww,dd,hh,key,c,turn=0,solid=false)=>{
      const t=pt(x,z);box(t[0],y+yy,t[1],ww,hh,dd,key,c,yaw+turn,solid);
    };
    const foot=.076;
    for(const s of [-1,1]){
      block(s*(w/2-.029),0,h/2,.07,thick+.036,h,'metal',col);
      const opened=s<0?leftOpen:rightOpen,d=w*.5-.073,a=yaw+(opened?-s*swing*PI*.486:0);
      const hinge=pt(s*(w*.5-.061),0);
      const c=local(...hinge,a,-s*d*.5,0);
      box(c[0],y+h*.5-.02,c[1],d,h-.061,.068,wood?'oak':'inside',doorCol,a,true);
      box(c[0],y+foot,c[1],d,.118,.079,'aluminium',col,a);
      for (const face of [-1,1]){
        const k=local(...c,a,-s*(d/2-.134),face*.061);
        box(k[0],y+1.047,k[1],.076,.27,.035,'metal',col,a);
        const b=local(...k,a,s*.065,.05*face);
        box(b[0],y+1.047,b[1],.172,.027,.04,'metal',STEEL,a);
      }
    }
    block(0,0,h-.015,w+.07,thick+.036,.087,'metal',col);
    if(name) {
      const c=pt(0,side*(thick*.5+.036));
      textAt(name,c[0],y+h+.275,c[1],Math.min(w*1.019,2.72),.37,yaw+(side<0?PI:0),'#f5ebd9',{sub:subtitle,px:56,bg:'#776652'});
    }
    if(sign) {
      const c=pt(0,-side*(thick*.5+.035));
      exitSign(c,y+h+.146,yaw+(side>0?PI:0));
    }
  }
  function exitSign(p,y,yaw=0,w=.411){
    const k=local(...p,yaw,0,-.023);
    box(k[0],y,k[1],w+.025,.175,.04,'metal','#4b4b43',yaw);
    textAt('安全出口',p[0],y,p[1],w,.15,yaw,'#ffffff',{bg:'#247952',sub:'EXIT',px:52});
  }
  function balustrade(a,b,yA,yB=yA,h=1.12,opts={}){
    const {glass='#83a2a6',rail='#806445',key='glass',solid=true,col='#b39973',pitch=1.417,cast=true}=opts;
    const n=Math.max(1,Math.round(len(a,b)/pitch)),yaw=rot(a,b);
    const at=t=>mix2(a,b,t),level=t=>lerp(yA,yB,t);
    beam(to3(a,yA+h),to3(b,yB+h),.061,.071,'metal',rail);
    beam(to3(a,yA+.073),to3(b,yB+.073),.118,.083,'metal',col);
    for(let i=0;i<n;i++){
      const s=i/n,t=(i+1)/n;
      const k=at(s);
      if(cast){
        box(k[0],level(s)+h*.51,k[1],.029,h-.02,.043,'metal',col,yaw);
        for(const f of [.185,.886])box(k[0],level(s)+h*f,k[1],.09,.054,.085,'aluminium',col,yaw);
      }
      const p=at(s+.012/n),q=at(t-.012/n);
      quad(key,glass,to3(p,level(s)+.064),to3(q,level(t)+.064),to3(q,level(t)+h-.043),to3(p,level(s)+h-.043),IDENTITY_UV,[.71,.71,1,1]);
    }
    if(solid) {
      const n=left(unit(a,b));
      const w=.031,A=offset(a,n,w),B=offset(b,n,w),C=offset(a,n,-w),D=offset(b,n,-w);
      cquad(to3(A,yA-.04),to3(A,yA+h),to3(B,yB+h),to3(B,yB-.04));
      cquad(to3(C,yA-.04),to3(D,yB-.04),to3(D,yB+h),to3(C,yA+h));
      cquad(to3(A,yA+h),to3(B,yB+h),to3(D,yB+h),to3(C,yA+h),true);
    }
  }
  function slopePanel(a0,b0,a1,b1,base,h0,h1,depth,key,col,solid=true){
    const A=to3(a0,h0),B=to3(b0,h0),C=to3(b1,h1),D=to3(a1,h1);
    const u0=to3(a0,h0-depth),v0=to3(b0,h0-depth),u1=to3(a1,h1-depth),v1=to3(b1,h1-depth);
    const uv=[a0,b0,b1,a1];
    quad(key,col,A,B,C,D,uv);quad('inside',base,u0,v0,v1,u1,uv);
    for(const [a,b,c,d] of [[A,B,v0,u0],[B,C,v1,v0],[C,D,u1,v1],[D,A,u0,u1]])quad('inside',base,a,b,c,d);
    if(solid)cquad(A,B,C,D,true);
  }
  function tilePolygon(polygon,key,col,y,offset=.012){
    flat(polygon,y+offset,key,col);
    rim(polygon,y,y+offset,key,col);
  }
  function callout(p,y,yaw,txt,second,w=1.38,h=.34,bg='#705947'){
    const t=local(...p,yaw,0,-.033);
    box(t[0],y,t[1],w+.027,h+.023,.062,'metal',bg,yaw);
    textAt(txt,p[0],y,p[1],w,h,yaw,'#ffffff',{bg,sub:second,px:62});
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
    if(labelY+h+2>atlasSize)throw Error('Hall sign atlas full at '+id);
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
  const doorMats={}; const doorGeos={};
  function hingePair(a,b,y,h,label,options={}) {
    const L=len(a,b),mid=mix2(a,b,.5),yaw=rot(a,b),holder=new T.Group();
    holder.position.set(mid[0],y,mid[1]);holder.rotation.y=yaw;holder.name=label;
    getZone('movingDoors').add(holder);
    const leafWidth=L*.5-.019;
    function getDoorMaterial(glass) {
      const key=glass?'glass':'aluminium';
      if(!doorMats[key]){
        const m=new T.MeshStandardMaterial(glass?{
          color:'#889fa9',metalness:.12,roughness:.15,transparent:true,opacity:.37,depthWrite:false
        }:{color:'#adb0b0',metalness:.57,roughness:.25});
        m.name='Hall · door '+key; doorMats[key]=m;materials.add(m);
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
      for(const x of [direction*.014,direction*(leafWidth-.014)])add(x,h*.5,0,.033,h,.046);
      for(const dy of [.08,h-.043])add(center,dy,0,leafWidth,dy<1?.126:.08,.047);
      for(const side of [-1,1]){
        add(direction*(leafWidth-.12),1.05,side*.073,.032,.78,.034);
        for(const dy of [.75,1.35])add(direction*(leafWidth-.12),dy,side*.046,.033,.032,.078);
      }
      add(center,1.195,0,leafWidth,.041,.029);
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
        const hh=Math.min(2.21,y1-y0-.3),ho=Math.min(3.11,y1-y0-.076);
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
    const {label='',frost=.97,sub='',s=1.12,def=IRON}=opts;
    glassDoor(a,b,y,h,position,width,label,{spacing:s,steelCol:def,col:'#789ca6',height:2.65,kick:.052,rows:1,thick:.034});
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

  // A ruled canopy tapers between unequal plan arcs. The annular opening is
  // cut by splitting scan lines at the exact circular drum, keeping the room
  // under the dome free of hidden slabs or lighting obstructions.
  function canopy(){
    const drum=roundRadius-.032;
    const r=drum/s0,c=542,e=301;
    const us=[...path2(86,t=>lerp(facadeA,facadeB,t)),rearA,rearB,entryA,entryB,...path2(44,t=>c-r*Math.cos(t*PI))];
    us.sort((a,b)=>a-b);
    const backAt=u=>u<rearA?lerp(front(facadeA),rear(rearA),(u-facadeA)/(rearA-facadeA)):
      u>rearB?lerp(rear(rearB),front(facadeB),(u-rearB)/(facadeB-rearB)):rear(u);
    function spans(u,bisect){
      const fr=front(u),bk=backAt(u);
      const t=Math.sqrt(Math.max(0,r*r-(u-c)*(u-c)));
      return bisect?[[fr,e-t],[e+t,bk]]:[[fr,bk]];
    }
    function sheet3(x,z){const p=d2(x,z);return to3(p,roofAt(p));}
    function under(p){return [p[0],p[1]-.535,p[2]];}
    for(let j=0;j<us.length-1;j++){
      const a=us[j],b=us[j+1],mid=(a+b)*.5;
      if(b-a<.0001)continue;
      const split=mid>c-r&&mid<c+r,A=spans(a,split),B=spans(b,split);
      for(let k=0;k<A.length;k++){
        const n=split?4:8;
        for(let i=0;i<n;i++){
          const q0=sheet3(a,lerp(...A[k],i/n)),q1=sheet3(a,lerp(...A[k],(i+1)/n));
          const p0=sheet3(b,lerp(...B[k],i/n)),p1=sheet3(b,lerp(...B[k],(i+1)/n));
          const uv=q=>[q[0],q[2]];
          const face=[q0,q1,p1,p0];
          if(Math.abs(q1[2]-q0[2])<.001||Math.abs(p1[2]-p0[2])<.001) {
            const triangle=Math.abs(q1[2]-q0[2])<.001?[q0,p1,p0]:[q0,q1,p1];
            tri('pearl','#d4d4ce',...triangle,triangle.map(uv));
            tri('inside','#cccac2',...triangle.map(under).reverse(),triangle.map(uv).reverse());
          }else{
            quad('pearl','#d4d4ce',...face,face.map(uv));
            quad('inside','#cccac2',...face.map(under).reverse(),face.map(uv).reverse());
          }
          cquad(...face,true);
          if(a!==facadeA&&j%2===0)beam(q0,q1,.046,.044,'metal','#a5aaab');
        }
      }
    }
    for(const [line,sgn]of [[fullFront,-1],[backWall,1],[westPLine(),1],[eastPLine(),-1]]){
      polySegments(line,(a,b)=>{
        const n=left(unit(a,b)),ha=roofAt(a),hb=roofAt(b);
        const r=offset(a,n,sgn*.609),s=offset(b,n,sgn*.609);
        const e=to3(r,ha+.124),f=to3(s,hb+.124),g=to3(r,ha-.677),h=to3(s,hb-.677);
        quad('pearl',pearl,g,h,f,e,IDENTITY_UV,[.94,.94,1,1]);
        quad('pearl',snow,e,f,to3(b,hb),to3(a,ha));
        quad('aluminium','#a7a9a5',g,h,to3(b,hb-.535),to3(a,ha-.535));
        beam(g,h,.037,.052,'metal','#8f9697');
        for(const [p,name] of [[e,'A'],[f,'B']])if(name==='A'){
          const p0=[p[0],p[1]-.801,p[2]];
          beam(p0,p,.014,.013,'metal','#b3b5b3');
        }
      });
    }
    // Small rectangular louvred upstands seen behind the silver lip.
    const pent=[[852,209,87,72,1.24],[302,425,61,61,1.83],[1617,328,116,108,1.28],[967,156,67,83,1.23]];
    for(const [u,v,w,d,height] of pent){
      const p=d2(u,v),y=roofAt(p),h=y+height;
      box(p[0],y+height*.5-.31,p[1],w*s0,height+.71,d*s0,'pearl',snow,0,true);
      box(p[0],h+.072,p[1],w*s0+.125,.144,d*s0+.122,'aluminium',milk);
      for(const side of [-1,1]){
        box(p[0],h-.47,p[1]+side*(d*s0*.5+.009),w*s0*.76,.666,.085,'metal','#484f51');
        for(let j=0;j<7;j++) box(p[0],h-.764+j*.094,p[1]+side*(d*s0*.5+.087),w*s0*.76,.047,.103,'aluminium','#9da6a4',0,false,-side*.39);
      }
    }
  }
  const westPLine=()=>path2(21,t=>westP(t));
  const eastPLine=()=>path2(24,t=>eastP(t));

  const metalBlade='#aeb1a9',gasket='#465456',framePaint='#889798';
  const sillBand=[1.14,2.984,4.243,5.404,7.717,8.728,10.867,12.051,13.005,14.234,16.211,17.208,18.827,20.095,21.636,23.467,25.226];
  function glazedSpan(a,b,y0,hA,hB,outer,{blade=.428,full=true,solid=true,col='#699298',glass='bluepane',posts=true,low=false,brow=true,start=true}={}){
    const L=len(a,b),yaw=rot(a,b),out=left(unit(a,b)),top=Math.min(hA,hB);
    const q=(t,d=0)=>offset(mix2(a,b,t),out,d*outer);
    if(full&&top>y0){
      quad(glass,col,to3(a,y0),to3(b,y0),to3(b,hB),to3(a,hA),[[0,0],[L,0],[L,hB-y0],[0,hA-y0]],[.787,.787,1,1]);
      if(solid)cwall(a,b,y0,top,.112);
    }
    if(full)for(const v of sillBand){
      if(v<=y0+.029||v>=top-.101)continue;
      strip(q(0,-.024),q(1,-.024),v-.02,v+.018,.099,'metal',gasket);
      strip(q(0,.038),q(1,.038),v-.013,v+.013,.033,'metal','#697976');
    }
    if(full&&low) {
      strip(q(0,.069),q(1,.069),y0-.078,y0+.104,.229,'metal','#879290');
      strip(q(0,.153),q(1,.153),y0+.07,y0+.113,.131,'aluminium',milk);
    }
    if(posts&&start){
      const p=q(0,-.093);
      box(p[0],(hA+y0)/2,p[1],.092,hA-y0,.237,'metal',framePaint,yaw);
    }
    if(blade>0&&start){
      const p=q(0,blade*.5),r=q(0,blade),m=q(0,.079);
      box(p[0],(y0+hA)/2,p[1],.098,hA-y0,blade,'pearl',metalBlade,yaw);
      box(r[0],(y0+hA)/2,r[1],.092,hA-y0,.046,'aluminium','#c2ccca',yaw);
      box(m[0],(y0+hA)/2,m[1],.154,hA-y0,.112,'aluminium',framePaint,yaw);
      for(const k of [F2-.09,F3-.06,F4-.09,ROOF-.06,21.402,25.312]){
        if(k>y0+.2 && k<hA-.1)box(p[0],k,p[1],.124,.022,blade+.024,'metal','#acb3b4',yaw);
      }
    }
    if(brow){
      beam(to3(q(0,.394),hA-.092),to3(q(1,.394),hB-.092),.038,.044,'cove','#eef8ff');
      beam(to3(q(0,.18),hA-.069),to3(q(1,.18),hB-.069),.123,.194,'metal',gasket);
    }
  }
  function slitLouvers(a,b,y,h,outer=1,n=6){
    const u=unit(a,b),v=left(u),yaw=rot(a,b);
    for(let j=1;j<n;j++){
      const p=offset(mix2(a,b,j/n),v,.222*outer);
      box(p[0],(y+h)/2,p[1],.101,h-y,.303,'pearl','#b4b8b6',yaw);
      const r=offset(p,v,outer*.149);
      box(r[0],(y+h)/2,r[1],.103,h-y,.017,'aluminium','#b8b9b6',yaw);
    }
    for(const k of [y+.094,h-.059])strip(offset(a,v,.122*outer),offset(b,v,.122*outer),k-.029,k+.031,.129,'aluminium',milk);
  }
  function lowVents(a,b,y,h,outer,slats=18){
    const n=left(unit(a,b)),p=offset(a,n,-outer*.121),r=offset(b,n,-outer*.121);
    strip(p,r,y,h,.09,'metal','#474e50');
    for(let i=0;i<slats;i++){
      const d=(h-y)/slats,yy=lerp(y,h,(i+.48)/slats);
      const k=mix2(p,r,.5);
      box(k[0],yy,k[1],len(a,b)-.015,d*.426,.154,'aluminium','#a4b0b1',rot(a,b),false,outer*.406);
    }
  }
  function entranceBay(){
    const y2=9.637;
    for(const [a,b] of [[frontP(entryA),entryP(1123)],[entryP(1391),frontP(entryB)]])
      facade(a,b,F1,y2,{bays:2,depth:.187,stile:.097,sill:.067,col:milk,pane:'bluepane',glaze:'#688488',bars:[1.128,2.986,4.236,6.364,8.773]});
    const points=[1123,1145,1168,1197,1226,1255,1284,1313,1342,1367,1391];
    for(let i=0;i<points.length-1;i++){
      const a=entryP(points[i]),b=entryP(points[i+1]),door=i>=2&&i<=7;
      if(!door){
        glazedSpan(a,b,F1,y2,y2,-1,{blade:.036,low:true,col:'#8aa4a6',glass:'glass',brow:false});
        continue;
      }
      const h=2.862;
      glazedSpan(a,b,F1+h,y2,y2,-1,{blade:.036,low:false,col:'#8aa4a6',glass:'glass',brow:false});
      strip(a,b,F1+h-.014,F1+h+.034,.131,'aluminium',milk);
      if([2,7].includes(i))hingePair(a,b,F1,h,'会堂 A1 入口',{angle:-PI*.486});
      else if([4,5].includes(i)){
        const u=unit(a,b),n=left(u);
        const p=offset(a,n,.015);
        box(p[0],F1+h*.5,p[1],.089,h,.147,'metal',framePaint,rot(a,b));
      }else facade(a,b,F1,F1+h,{bays:2,bars:[1.192],sill:.072,pane:'glass',col:framePaint});
      const v=left(unit(a,b)),p=offset(a,v,.05);
      box(p[0],F1+h*.5,p[1],.082,h,.124,'metal',milk,rot(a,b));
    }
    for(const [lo,hi,label] of [[1275,1339,'ENTRANCE'],[1216,1269,'主入口'],[1172,1203,'A1']]){
      const a=entryP(lo),b=entryP(hi),n=left(unit(a,b)),p=offset(mix2(a,b,.5),n,-.213);
      textAt(label,p[0],3.369,p[1],len(a,b)*.829,label==='A1'?.64:.391,rot(a,b)+PI,'#b13a1d',{depth:.075,px:82,weight:800});
    }
    const lip=[...path2(13,t=>frontP(lerp(entryA,entryB,t))),...path2(13,t=>entryP(lerp(1391,1123,t)))];
    slab(lip,y2+.284,.325,'metal','#747777','metal','#676a66',[],false,'pearl','#ddddda');
    for(let i=0;i<9;i++){
      const u=1143+i*32.3;
      spot(X(u),y2-.047,Z(front(u)+15.1),.157);
    }
    const triangle=[d2(1144,114),d2(1366,167),d2(1061,325)];
    // The soffit is dark at the driveway and pale over the stairwell.
    for(let i=0;i<13;i++){
      const u=lerp(entryA,entryB,i/13),v=lerp(1123,1391,i/13);
      strip(frontP(u),entryP(v),y2-.058,y2-.041,.022,'metal','#333b3c');
    }
    for(const u of [1172,1315]){
      const p=entryP(u),q=offset(p,left(unit(entryP(u-1),entryP(u+1))),-1.067);
      box(q[0],F1+.011,q[1],1.84,.024,1.6,'carpet','#7e7267',rot(entryP(u-2),entryP(u+2)));
    }
  }
  function outsideSkin(){
    const extras=(u)=>u>=932&&u<=974;
    for(const [a0,b0,spanCount,yMark] of [[facadeA,entryA,43,0],[entryA,entryB,13,9.607],[entryB,facadeB,26,0]]){
      const curve=path2(spanCount,t=>frontP(lerp(a0,b0,t)));
      polySegments(curve,(a,b,i)=>{
        const u=lerp(a0,b0,(i+.5)/spanCount),ha=roofAt(a)-.603,hb=roofAt(b)-.603;
        const service=yMark===0&&((a0===facadeA&&i===35)||(a0===entryB&&i===14));
        const h=service?2.566:yMark?yMark:F1;
        const body=u>1418?'#839a9b':u>1132?'#8b999e':'#758484';
        glazedSpan(a,b,h,ha,hb,-1,{low:!service&&!yMark,col:tint(body,rand(.91,1.05))});
        const n=left(unit(a,b));
        if(service){
          const p=mix2(a,b,.5);
          const q=offset(p,n,-.653);
          if(a0===facadeA){
            hingePair(a,b,F1,h-F1,'会堂 A2 入口',{angle:-PI*.466});
          }else{
            portal(p,F1,rot(a,b),len(a,b),h-F1,{leftOpen:false,rightOpen:false,side:-1,col:'#a09c90',doorCol:'#b2a998'});
          }
          textAt(a0===facadeA?'A2':'B1',q[0],3.159,q[1],1.07,.66,rot(a,b)+PI,'#fa6d3b',{depth:.035,px:58});
        }
        if((u<1033||u>1461)&&!service){
          const top=u<1033?5.02:4.923;
          slitLouvers(a,b,F1,top,-1,u<1033?6:5);
          // Narrow upper teeth extend above the short louvres.
          if(u<956 && u>233){
            for(let j=0;j<1;j++){
              const z=offset(mix2(a,b,.5),n,-.308);
              box(z[0],6.824,z[1],.092,3.687,.291,'pearl','#adb8b4',rot(a,b));
              box(z[0],8.672,z[1],.095,.03,.324,'metal',framePaint,rot(a,b));
            }
          }
          if(i%8<3)lowVents(a,b,F1+.41,2.537,-1,25);
          else strip(offset(a,n,.155),offset(b,n,.155),F1+.04,F2-.02,.075,'metal','#506363');
        }
        if(!service&&!yMark)for(const k of [F2-.305,F3-.331,F4-.306,ROOF-.287]) {
          if(k>ha-.106 || (k>F2&&k<F4-.331&&u<1000))continue;
          strip(offset(a,n,.114),offset(b,n,.114),k-.153,k+.294,.087,'metal','#4a6063');
        }
      });
    }
    entranceBay();
    polySegments(backWall,(a,b,i)=>{
      const u=units(mix2(a,b,.5))[0];
      const gate=rearGates.includes(i),upper=levelGates.includes(i);
      const openings=[...(gate?[F2]:[]),...(upper?[gate?F3:F4]:[])];
      if(openings.length){
        let cursor=F1;
        for(const deck of openings){
          glazedSpan(a,b,cursor,deck,deck,1,{low:cursor===F1,brow:false});
          const u=unit(a,b),p=offset(a,u,.074),q=offset(b,u,-.074);
          if(i===19)hingePair(p,q,deck,2.58,'会堂南庭玻璃门');
          else{
            for(const end of [a,b])box(end[0],deck+1.334,end[1],.122,2.67,.47,'pearl',milk,rot(a,b));
            strip(a,b,deck+2.595,deck+2.686,.22,'metal',milk);
          }
          cursor=deck+2.646;
        }
        glazedSpan(a,b,cursor,roofAt(a)-.603,roofAt(b)-.603,1);
      }else{
        glazedSpan(a,b,F1,roofAt(a)-.603,roofAt(b)-.603,1,{low:true,col:tint('#7da6a7',rand(.91,1.06))});
      }
      if(u<970)slitLouvers(a,b,F1,F2-.31,1,5);
      if(i%9===5)lowVents(a,b,ROOF-1.12,ROOF-.547,1,9);
      const n=left(unit(a,b));
      for(const h of [F2,F4]){
        strip(offset(a,n,-.12),offset(b,n,-.12),h-.354,h+.011,.071,'aluminium','#9daaad');
      }
    });
    polySegments(westPLine(),(a,b,i)=>{
      const garage=i>=13&&i<=15;
      glazedSpan(a,b,garage?F2-.422:F1,roofAt(a)-.58,roofAt(b)-.58,1,{blade:.202,low:true});
      if(garage){
        strip(a,b,F2-.471,F2-.271,.471,'metal',milk);
        for(let j=0;j<9;j++){
          const p=mix2(a,b,j/9),q=mix2(a,b,(j+1)/9);
          strip(p,q,F2-.496,F2-.363,.496,'metal',j%2?'#4e4b45':'#dfb653');
        }
      }else slitLouvers(a,b,F1,F2-.105,1,5);
    });
    for(const p of [fullFront[0],fullFront.at(-1),backWall[0],backWall.at(-1)]){
      const top=roofAt(p);
      box(p[0],top*.5,p[1],.703,top+.188,.762,'pearl',snow,0,true);
    }
  }

  function sidePortal(){
    const a=eastP(0),b=eastP(1),yaw=rot(a,b),L=len(a,b),n=left(unit(a,b));
    const xyz=(s,r=0)=>{
      const t=clamp(s/L);
      const bend=t<eastA?0:t<eastB?(t-eastA)/(eastB-eastA):(1-t)/(1-eastB);
      return offset(mix2(a,b,t),n,r-4.024*bend);
    };
    const edgeA=eastA*L,edgeB=eastB*L,header=17.204,ceiling=27.304;
    // This end wall is the deep white rectangular proscenium visible from the
    // southern road. Each window has two sides of reveal and a recessed sill.
    function course(x0,x1,h0,h1,windows){
      const wallAt=(l,r,y0,y1)=>{
        if(r-l<.003||y1-y0<.008)return;
        if(l<edgeA&&r>edgeA){wallAt(l,edgeA,y0,y1);wallAt(edgeA,r,y0,y1);return;}
        if(l<edgeB&&r>edgeB){wallAt(l,edgeB,y0,y1);wallAt(edgeB,r,y0,y1);return;}
        const u=xyz(l,.251),v=xyz(r,.251);
        wall(u,v,y0,y1,.644,'pearl','#eeeDE8',true,{gain:[.923,.925,1,1]});
      };
      let cursor=x0;
      for(const [x,w,y,height] of windows){
        const l=x-w*.5,r=x+w*.5;
        if(l<x0+.083||r>x1-.079||l<cursor+.064)continue;
        wallAt(cursor,l,h0,h1);wallAt(l,r,h0,y);wallAt(l,r,y+height,h1);
        const p=xyz(l,.249),q=xyz(r,.249),v=xyz(l,.197),u=xyz(r,.197);
        strip(p,q,y,y+height,.061,'vision','#45575b',true);
        for(const e of [p,q])box(e[0],y+height/2,e[1],.053,height,.101,'metal',anod,yaw);
        for(const h of [y+.046,y+height*.704,y+height-.045])strip(v,u,h-.026,h+.024,.112,'aluminium',framePaint);
        strip(xyz(l,.058),xyz(r,.058),y-.04,y+.023,.338,'pearl',pearl);
        cursor=r;
      }
      wallAt(cursor,x1,h0,h1);
      strip(xyz(x0,-.077),xyz(x1,-.077),h1-.026,h1-.009,.012,'metal','#c6c7c6');
    }
    const slots=(l,r,y0,h,i0)=>{
      const out=[];
      const xs=[.46,.612,.536,1.087,1.492,1.107,.603,.713,1.472,1.114,.517,.52,1.23,1.335,.927,.655,.536,.712];
      let x=l+.91;
      for(let i=0;x<r-.681;i++){
        const j=i+i0,w=xs[j%xs.length],ht=2.667+.584*Math.sin(j*7.26+i0);
        const base=clamp(y0+.961+.594*Math.cos(j*4.6),y0+.29,y0+h-ht-.318);
        if((j*17)%14!==1&&j%15!==3)out.push([x,w,base,ht]);
        x+=w*.67+1.056+((j*4)%5)*.21;
      }
      return out;
    };
    const elev=[F1,F2,F3,F4,header,22.643,ceiling];
    for(let i=0;i<6;i++){
      const lo=elev[i],hi=elev[i+1];
      const intervals=i>=4?[[0,L]]:[[0,edgeA],[edgeB,L]];
      for(const [x0,x1] of intervals)course(x0,x1,lo,hi,slots(x0,x1,lo,hi-lo,i*8+Math.round(x0)));
    }
    const endLine=[a,eastRecess[0],eastRecess[3],b];
    polySegments(endLine,(p,q)=>strip(p,q,-1.302,F1,.364,'stone','#afa9a1',true));
    slab([eastRecess[0],eastRecess[3],b],ceiling+.074,.317,'pearl','#d4d4ce','inside','#dbdcd8',[],true,'pearl',snow);
    
    for(const [j,p] of [[0,eastRecess[0]],[3,eastRecess[3]]]){
      const q=eastRecess[j===0?1:2];
      wall(p,q,F1,header+.04,.272,'pearl','#eeeae0');
      strip(p,q,F1,F1+.245,.306,'stone','#918f88');
    }
    flat(eastRecess,header,'metal','#bdbab3',[],true,true);
    const sp=eastRecess[1],ep=eastRecess[2];
    const points=path2(22,t=>mix2(sp,ep,t));
    polySegments(points,(l,r,i)=>{
      const portalB=[7,8].includes(i);
      glazedSpan(l,r,portalB?2.675:F1,header,header,-1,{blade:0,low:true,brow:false,col:i%6?'#435c63':'#365359'});
      for(const f of [F2,F3,F4]){
        strip(l,r,f-.45,f+.048,.176,'vision','#263b42');
      }
      if(portalB)strip(l,r,2.611,2.773,.133,'metal',milk);
      const q=offset(l,left(unit(l,r)),-.105);
      box(q[0],header/2,q[1],.082,header,.143,'metal','#516160',rot(l,r));
    });
    const p=points[7],q=points[9];
    const info=offset(mix2(p,q,.5),left(unit(p,q)),-.269);
    callout(info,3.12,rot(p,q)+PI,'B2 入口','ENTRANCE',1.57,.392,'#774130');
    const outer=offset(p,left(unit(p,q)),-.263),outer2=offset(q,left(unit(p,q)),-.263);
    strip(outer,outer2,.041,.08,1.052,'carpet','#9a8e79');
    for(let j=0;j<6;j++){
      const p=mix2(mix2(eastRecess[0],eastRecess[3],(j+.5)/6),mix2(sp,ep,(j+.5)/6),.456);
      spot(p[0],header,p[1],.16);
    }
  }
  function campusLetters(text,p,y,w,h,yaw,col,depth,px,family='serif'){
    const id='facade:'+text+family;
    const uv=decal(id,Math.min(1440,Math.round(w/h*px)),px,(c,a,b)=>{
      c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff';
      c.font=(family==='campus'?'600 ':'800 ')+Math.round(b*.958)+'px '+(family==='serif'?'"Georgia","Times New Roman",serif':family==='cn'?cjk:family==='campus'?'"Noto Sans",Arial,sans-serif':'Arial,sans-serif');
      c.fillText(text,a*.499,b*.501,a*.982);
    });
    for(let i=0;i<=5;i++){
      const r=local(...p,yaw,0,-depth*(1-i*.2));
      atlasPlane(r[0],y-.024*(1-i*.2),r[1],w,h,yaw,uv,i<5?tint(col,.394+i*.059):col);
    }
  }
  function emblems(){
    const logo='#c8451b';
    const a=frontP(1984),b=frontP(1779),u=unit(a,b),out=left(u),yaw=rot(a,b);
    for(const [txt,y,w,h,font,px] of [['SUSTech',22.728,8.704,2.324,'serif',137],['CONVENTION CENTER',20.729,13.872,1.196,'sans',106],['南方科技大学  会议中心',18.781,11.092,1.147,'cn',102]]) {
      const mid=offset(offset(a,u,w*.5+.519),out,.857);
      campusLetters(txt,mid,y,w,h,yaw,logo,.129,px,font);
      for(const j of [-.31,.31]){
        const m=offset(offset(mid,u,w*j),out,-.235);
        box(m[0],y,m[1],.084,.083,.414,'metal','#806854',yaw);
      }
    }
    // Freestanding bronze-orange letters on the north approach.
    const v=d2(765,-101.34),heading=PI-.082;
    const z0=groundAt(v)-.166,point=(x,z=0)=>local(...v,heading,x,z);
    const q=point(0,-.083);
    box(q[0],z0-.039,q[1],10.089,.056,.223,'stone','#746644',heading);
    for(let x=-4.65;x<4.8;x+=.932){
      const c=point(x,-.085);
      box(c[0],z0+.461,c[1],.016,.914,.021,'metal','#6f5a3e',heading);
    }
    for(const h of [.25,.994])strip(point(-4.91,-.08),point(4.86,-.08),z0+h,z0+h+.017,.025,'metal','#77603d');
    campusLetters('SUSTech',point(-2.57,.069),z0+.757,4.74,1.474,heading,'#c7401a',.093,156,'campus');
    campusLetters('CONVENTION',point(2.475,.069),z0+.987,4.793,.674,heading,logo,.082,82,'sans');
    campusLetters('CENTER',point(1.341,.069),z0+.467,2.747,.663,heading,logo,.092,78,'sans');
    campusLetters('南方科技大学',point(3.668,.069),z0+.569,1.686,.276,heading,logo,.043,50,'cn');
    campusLetters('会议中心',point(3.447,.069),z0+.306,1.194,.269,heading,logo,.043,50,'cn');
    collider(q[0],z0+.762,q[1],9.98,1.5,.241,heading);
  }
  function groundAt(p){
    const v=world(to3(p,0));return H?H(v[0],v[2])-ground:0;
  }

  const rearGates=[7,19,32,53],levelGates=[5,40,53];
  function terraceGate(i){
    const a=backWall[i],b=backWall[i+1],p=mix2(a,b,.5);
    return {a,b,p,u:unit(a,b),n:left(unit(a,b)),yaw:rot(a,b)};
  }
  function floorplates(){
    slab(closedPlate,F1,.512,'lobby',lobbyPave,'stone','#786e5e',[],true,'stone','#ababa4');
    for(const p of [fullFront[0],fullFront.at(-1),backWall[0],backWall.at(-1)]){
      box(p[0],-.563,p[1],.72,1.332,.767,'stone','#958f84');
    }
    slab(closedPlate,F2,.339,'lobby',lobbyPave,'ceiling','#d2d3d0',[lobbyVoid,theaterVoid,musicLiftHole,...liftOpenings,serviceStair,backStair,greenStair]);
    // The third-level promenade passes beside the double-height foyer. The
    // main floor and the scissor stairs have uninterrupted sightlines.
    const core=[d2(942,74),d2(1105,92),d2(1039,295),d2(1006,463),d2(942,463)];
    slab(core,F3,.296,'lobby',lobbyPave,'ceiling',pearl,[...liftOpenings,serviceStair]);
    const ring=[M(-15.823,19.913),M(13.123,20.171),M(13.123,-9.991),M(16.874,-10.739),M(16.874,-14.441),
      M(10.209,-14.441),M(10.209,-19.713),d2(1729,243),d2(1849,283),
      eastRecess[0],eastRecess[1],eastRecess[2],eastRecess[3],...backWall.slice(41).reverse()];
    slab(ring,F3,.287,'lobby',lobbyPave,'ceiling',milk,[backStair,musicLiftHole]);
    balustrade(ring.at(-1),ring[0],F3);
    frontGallery();
    const wings=[...fullFront,...eastRecess,...[...backWall].reverse()];
    slab(wings,F4,.401,'lobby','#d4cec4','ceiling','#e1dfd9',[...liftOpenings,serviceStair,backStair,greenStair,musicLiftHole,
      [M(-13.054,-12.198),M(-9.656,-12.198),M(-9.656,-19.715),M(9.685,-19.715),M(9.685,-12.231),
        M(16.435,-12.231),M(16.435,-3.14),M(13.065,-3.14),M(13.065,20.141),M(-13.054,20.141)]]);
    // Upper foyer ceiling stops shy of the circular drum and the sloping roof.
    const wingCap=[d2(727,36),d2(1081,69),d2(1385,171),d2(1355,241),d2(1261,411),d2(1158,598),d2(1040,650),d2(863,560),d2(721,438)];
    flat(wingCap,17.019,'ceiling','#e1d9cc',[],false,true);
    // Plinth along the recessed easterly porch.
    slab(eastRecess,F1-.011,.413,'floor','#a8a9a8','stone','#554e45');
    polySegments(backWall,(p,q)=>strip(p,q,-.908,F1-.007,.214,'stone','#938f86'));
    polySegments(realFront,(p,q)=>strip(p,q,-.657,F1+.007,.119,'stone','#938f86'));
  }
  function steelColumns(){
    const grid=[282,409,540,684,814,942];
    for(const u of grid)for(const v of [86,209,339,462]){
      const wall=u===282||u===942||v===86||v===462;
      const p=d2(u,v);
      const h=wall?F4-.261:F2-.217;
      const w=wall?.927:.653;
      box(p[0],(F1+h)*.5,p[1],w,h-F1,w,'inside','#c9c6bc',0,true);
      box(p[0],F1+.41,p[1],w+.032,.82,w+.03,'stone','#747871');
    }
    // The glazed arc is held by round perimeter columns, including the four
    // paired columns at the stair and front vestibule.
    const line=[[1101,94],[1078,221],[1055,348],[1034,478],[1255,136],[279,531],[410,532],[539,546],[684,572],[815,610],[944,652],[1000,675],[1090,719],[1194,780],[1300,850],[1394,922]];
    for(const [u,v] of line){
      const p=d2(u,v);
      roundColumn(...p,F1,F4-.11,.344,'inside','#f4f1e9');
      if(u<1020||u>1210)roundColumn(...p,F4,Math.min(ROOF-.1,roofAt(p)-.431),.302,'inside','#e0dfd8');
    }
    for(const v of [88,218,339,469]){
      const p=westP((v-front(facadeA))/(rear(rearA)-front(facadeA)));
      pier(p[0]+.444,p[1],F1,F4,.684,.684,milk);
    }
  }

  function serviceFlights(corners,{wallSides=true,west=false,east=false}={}){
    const [P0,P1,B,A]=corners;
    const w=len(A,B),d=len(P0,A),yaw=rot(A,B),dw=w/2-.118,landing=1.085;
    const pos=(u,v)=>local(...A,yaw,u,v);
    const segment=(u0,v0,u1,v1,y0,y1,key='inside',col=pearl,width=.103)=>wall(pos(u0,v0),pos(u1,v1),y0,y1,width,key,col);
    const run=d-landing;
    if(wallSides) {
      segment(-.032,.06,-.032,-d-.071,F1,ROOF-.512);
      segment(w+.032,.06,w+.032,-d-.071,F1,ROOF-.512);
      segment(-.039,-d-.053,w+.039,-d-.053,F1,ROOF-.512);
    }
    for(let i=0;i<3;i++){
      const low=allLevels[i],high=allLevels[i+1],mid=(low+high)*.5;
      const slab4=(x0,v0,x1,v1,h)=>slab([pos(x0,v0),pos(x0,v1),pos(x1,v1),pos(x1,v0)],h,.217,'floor','#a3a09a','inside','#d7d5cc');
      slab4(.01,-run-.013,w-.01,-d,mid);
      if(west&&i===2)slab4(-.024,0,w+.048,1.146,low);
      for(let f=0;f<2;f++){
        const leftFlight=!f,x=leftFlight?w/4:3*w/4;
        const z0=leftFlight?0:-run,z1=leftFlight?-run:0;
        const a=pos(x,z0),b=pos(x,z1),y0=leftFlight?low:mid,y1=leftFlight?mid:high;
        walkBand(a,b,y0,y1,dw,{depth:.225,rails:0,treads:13,key:'floor',col:'#cac7be',edgeCol:'#adaaa0'});
        const guardX=leftFlight?w/2-.066:w/2+.066;
        guard(pos(guardX,z0),pos(guardX,z1),y0,y1,.982,'metal','#626562',{step:.126,postSpacing:1.17});
        const point0=pos(leftFlight?.096:w-.096,z0),point1=pos(leftFlight?.096:w-.096,z1);
        bar(to3(point0,y0+.913),to3(point1,y1+.913),.029,'aluminium',STEEL,11);
        for(let j=0;j<=4;j++){
          const t=j/4,p=mix2(point0,point1,t),v=lerp(y0,y1,t)+.902;
          const q=pos(leftFlight?.026:w-.026,lerp(z0,z1,t));
          beam(to3(p,v),to3(q,v),.025,.027,'metal',STEEL);
        }
      }
      const lightA=pos(.358,-d+.45),lightB=pos(w-.358,-d+.45),fixture=mid+2.523;
      strip(lightA,lightB,fixture,fixture+.064,.161,'light','#fff1d9');
      strip(lightA,lightB,fixture+.057,fixture+.106,.194,'metal',SEALED);
      const label=pos(w/2,-d+.014);
      textAt((i+1)+'F ↑ '+(i+2)+'F',label[0],mid+1.386,label[1],1.052,.295,yaw,'#403b36',{weight:700,px:48});
    }
    guard(A,mix2(A,B,.497),F4,F4,.998);
    for(let i=0;i<4;i++){
      const p=pos(w/2,-.079),h=allLevels[i];
      if(west&&i===2)continue;
      const r=pos(w+.071,.279);
      strip(pos(-.047,0),pos(w+.047,0),h+2.443,h+2.82,.251,'inside',snow);
      const t=pos(w/2,.211);
      callout(t,h+2.62,yaw,east?'东楼梯':west?'西楼梯':'公共楼梯','STAIRS    '+(i+1)+'F',1.367,.318,'#695a49');
    }
  }
  function corePartitions(){
    // The two live elevator shafts are built by the campus controller; these
    // surrounds stop at the perimeters of the openings, leaving travel clear.
    for(const y of allLevels) {
      const z=Z(224)+liftDepth*.5,h=gapFloor(y);
      for(const x of [X(948),X(991.5),X(1035)]){
        box(x,(y+h)/2,z-.095,.276,h-y,.192,'pearl','#c3b4a0');
        box(x,y+.143,z-.086,.276,.282,.239,'metal','#a2978a');
      }
      const [x0,x1]=[X(949),X(1035)];
      strip([x0,z-.059],[x1,z-.059],y+3.063,h-.299,.106,'inside',pearl);
      strip([x0,z+.015],[x1,z+.015],y+2.991,y+3.077,.077,'light','#ffe8c7');
      wall(d2(943,84),d2(943,243),y,h-.218,.147,'inside','#dfd9d0');
      for(const [u,q] of [[949,970],[1013,1035]]){
        const p=d2(q,255);
        spot(p[0],h-.371,p[1],.141);
      }
    }
    for(const [u,v] of [[997,83],[1033,89],[1046,123],[1042,163],[1035,185]]){
      const a=d2(u,v);
      if(u===997)wall(a,d2(1053,89),F1,F4,.133,'inside','#d8d0c0');
    }
    wall(d2(948,204),d2(1034,204),F1,F4,.113,'inside','#f4ece0');
    for(const y of allLevels){
      wall(d2(1003,87),d2(1003,165),y,gapFloor(y)-.254,.122,'inside',pearl);
      for(const v of [89,116,143,166])wall(d2(1003,v),d2(1044,v),y,gapFloor(y)-.271,.117,'inside',pearl);
      for(const v of [89,116,143]){
        const p=d2(1044,v),q=d2(1044,v+22);
        wallDoor(p,q,y,gapFloor(y)-.257,.794,.901,{h:2.282,key:'inside',col:'#d8d2c6',open:false});
      }
    }
    serviceFlights(serviceStair);
    serviceFlights(greenStair,{west:true});
    serviceFlights(backStair,{east:true});
  }
  function broadStair(){
    const timeline=[],leftEdge=.375,rightEdge=.834;
    function ramp(k){
      const stop=.086;
      return k/24*(1-2*stop)+(k>8?stop:0)+(k>16?stop:0);
    }
    let prev=0;
    for(let i=1;i<=24;i++){
      const t=ramp(i),start=i===9||i===17?prev+.086:prev;
      const a=lerp(F1,F2,(i-1)/24),b=lerp(F1,F2,i/24);
      if(start>prev+.001)timeline.push([prev,start,a,a,0]);
      timeline.push([start,t,a,b,i]);
      prev=t;
    }
    const stairFloor='#bcb6a9',bronze='#8b7660';
    function panels(t0,t1,k0,k1,y0,y1,seating,parts=3) {
      const h=y1-y0;
      for(let k=0;k<parts;k++){
        const a=lerp(k0,k1,k/parts),b=lerp(k0,k1,(k+1)/parts);
        const p=stairAt(t0,a),q=stairAt(t0,b),u=stairAt(t1,a),v=stairAt(t1,b);
        const uvs=[p,q,v,u];
        const slabColor=seating?'#d7cab2':stairFloor;
        if(h>.001){
          sheet(p,q,y0,y1,'inside',seating?'#b1936d':'#958b7e',null,[.61,.61,1,1]);
          strip(p,q,y1-.02,y1+.003,.057,'aluminium',seating?bronze:'#c9c5b8');
          const s=mix2(p,u,Math.min(.32,.069/len(p,u))),t=mix2(q,v,Math.min(.32,.069/len(q,v)));
          strip(s,t,y1+.001,y1+.006,.018,'metal',seating?'#bc996f':bronze);
        }
        quad('lobby',slabColor,to3(p,y1),to3(q,y1),to3(v,y1),to3(u,y1),uvs,[1,1,.8,.8]);
        if(seating) {
          cquad(to3(p,y0),to3(q,y0),to3(q,y1),to3(p,y1));
          cquad(to3(p,y1),to3(q,y1),to3(v,y1),to3(u,y1),true);
          if(k===0)cquad(to3(p,y0-.35),to3(u,y0-.35),to3(u,y1),to3(p,y1));
          if(k===parts-1)cquad(to3(q,y0-.35),to3(v,y0-.35),to3(v,y1),to3(q,y1));
        }else{
          cquad(to3(p,y0),to3(q,y0),to3(v,y1),to3(u,y1),true);
        }
        const base=[p,q,v,u];
        const underside=[to3(p,y0-.266),to3(q,y0-.266),to3(v,y1-.266),to3(u,y1-.266)];
        quad('inside','#e0d8cd',...underside,base);
        if(k===0||k===parts-1){
          const a=k===0?p:q,b=k===0?u:v;
          quad('inside',pearl,to3(a,y0-.265),to3(b,y1-.265),to3(b,y1),to3(a,y1));
        }
      }
    }
    for(const [a,b,y0,y1,i] of timeline) {
      panels(a,b,0,leftEdge,y0,y1,false,4);
      panels(a,b,rightEdge,1,y0,y1,false,2);
    }
    for(let j=0;j<8;j++) {
      const t0=ramp(j*3),t1=ramp(j*3+3),y0=lerp(F1,F2,j/8),y1=lerp(F1,F2,(j+1)/8);
      panels(t0,t1,leftEdge,rightEdge,y0,y1,true,6);
      for(let i=0;i<5;i++) {
        const k=lerp(leftEdge+.044,rightEdge-.044,(i+.49)/5);
        const p=stairAt(t0,k),q=stairAt(t1,k),pt=offset(p,unit(p,q),.238);
        const dir=rot(stairAt(t0,k-.02),stairAt(t0,k+.02));
        seatMarker(pt[0],y1+.021,pt[1],dir,'门厅台阶 · 第 '+(j+1)+' 级',y0,false);
      }
    }
    const railing=(k,style=1)=>{
      const heights=[[0,F1],[ramp(8),F1+1.4],[ramp(8)+.086,F1+1.4],[ramp(16),F1+2.8],[ramp(16)+.086,F1+2.8],[1,F2]];
      for(let i=1;i<heights.length;i++){
        const [s,yA]=heights[i-1],[t,yB]=heights[i],p=stairAt(s,k),q=stairAt(t,k);
        if(style>0)balustrade(p,q,yA,yB,1.035,{rail:bronze});
        else {
          bar(to3(p,yA+.934),to3(q,yB+.934),.031,'metal',bronze,11);
          for(let j=0;j<3;j++){
            const c=mix2(p,q,j/3),y=lerp(yA,yB,j/3);
            cylinder(c[0],y+.457,c[1],.023,.928,'metal',bronze);
          }
        }
        if(k===0||k===1)beam(to3(p,yA-.054),to3(q,yB-.054),.413,.094,'inside','#f5ede0');
      }
    };
    railing(0);railing(1);railing(leftEdge-.015,0);
    balustrade(d2(1111,88),stairAt(0,0),F2);
    const a=stairAt(1,1),b=M(-13.433,15.407),c=M(-13.433,-12.993);
    if(len(a,b)>.063)balustrade(a,b,F2);
    // A clear landing between front of house and the west access to stalls.
    for(const k of [.115,.281,.918]){
      const p=stairAt(.008,k),q=stairAt(.046,k);
      const w=k>.8?1.36:1.89;
      shadow(p[0],F1,p[1],w,.74,rot(p,q)+PI/2,.53);
    }
    const rightWing=[d2(1124,82),d2(1122,139),stairAt(0,0)];
    for(const u of [1125,1283]) {
      const p=d2(u,inset(u)+42);
      if(u<1200)planter(p[0],F1,p[1],.478,31);
    }
  }

  function promenade(points,heights,width,options={}) {
    const {railMask=3,thick=.284,col=lobbyPave,key='lobby',edge='#e9e6de',bottom='#d9d6ce',ledge=false,glow=false,raised=false}=options;
    const y=typeof heights==='number'?points.map(()=>heights):heights;
    const w=typeof width==='number'?points.map(()=>width):width;
    const edges=points.map((p,i)=>{
      const a=left(i===0?unit(p,points[i+1]):unit(points[i-1],p));
      const b=left(i===points.length-1?unit(points[i-1],p):unit(p,points[i+1]));
      const v=unit([0,0],plus(a,b)),d=.5*w[i]/Math.max(.48,v[0]*b[0]+v[1]*b[1]);
      return [offset(p,v,-d),offset(p,v,d)];
    });
    for(let i=1;i<points.length;i++) {
      const [l,r]=edges[i-1],[L,R]=edges[i],y0=y[i-1],y1=y[i];
      const A=to3(l,y0),B=to3(r,y0),C=to3(R,y1),D=to3(L,y1);
      quad(key,col,A,B,C,D,[l,r,R,L]);
      cquad(A,B,C,D,true);
      const U=to3(l,y0-thick),V=to3(r,y0-thick),W=to3(R,y1-thick),X=to3(L,y1-thick);
      quad('inside',bottom,U,V,W,X,[l,r,R,L]);
      for(const [j,s,t]of [[1,l,L],[2,r,R]]){
        quad('inside',edge,to3(s,y0-thick),to3(t,y1-thick),to3(t,y1),to3(s,y0));
        if(ledge)beam(to3(s,y0-.091),to3(t,y1-.091),thick+.228,.138,'pearl',edge);
        if(glow)beam(to3(s,y0-thick-.023),to3(t,y1-thick-.023),.049,.061,'cove','#fff1da');
        if((typeof railMask==='function'?railMask(i):railMask)&j)balustrade(s,t,y0,y1,1.098,{col:milk,rail:raised?'#e2ddcd':'#aa8462',glass:'#9bb3b5'});
      }
    }
    return edges;
  }
  function frontGallery(){
    // The upper auditorium is reached both by the eastern shaft and this
    // narrow gallery. Its run over A1 is an estimate between section cuts.
    const centers=[d2(1064,138),d2(1122,76),d2(1147,75),d2(1207,89),d2(1284,108),d2(1353,134),
      M(-14.542,-14.651),M(-14.477,-12.921),M(-14.477,-6.317),M(-14.477,7.383),M(-14.477,20.009)];
    const y=[F3+.009,10.039,10.039,10.039,10.039,10.039,10.039,10.039,F3,F3,F3];
    const edges=promenade(centers,y,2.221,{edge:pearl,ledge:true,glow:true});
    for(let i=1;i<edges.length;i++){
      const [a,b]=edges[i-1],[c,d]=edges[i];
      if(i>=2&&i<8){
        const ya=y[i];
        facade(b,d,ya,12.716,{bars:[.831,2.188],sill:.068,stile:.045,pane:'glass',glaze:'#95adb0',depth:.09,col:milk,solid:false});
      }
      const l=len(centers[i-1],centers[i]);
      const n=Math.max(1,Math.round(l/2.104));
      for(let j=0;j<n;j++){
        const p=mix2(centers[i-1],centers[i],(j+.5)/n);
        spot(p[0],12.68,p[1],.127);
      }
      if(i===1||i===8){
        for(let j=1;j<=8;j++){
          const t=j/9,z=lerp(y[i-1],y[i],t);
          strip(mix2(a,c,t),mix2(b,d,t),z+.001,z+.006,.03,'metal','#a19383');
        }
      }
    }
    const p=d2(1036,179);
    callout(p,F3+2.08,-PI/2,'楼座 →','BALCONY',1.313,.286,'#856946');
  }
  function galleryWall(){
    const a=d2(1009,467),b=d2(1082,84),length=len(a,b),n=left(unit(a,b));
    const path=t=>mix2(a,b,t),yaw=rot(a,b);
    function sculpt(l,r,start,h,lights=true) {
      const A=path(l),B=path(r),count=Math.max(1,Math.round(len(A,B)/1.994));
      wall(A,B,start,h,.247,'clad','#ecdac1',true,{gain:[.83,.83,.976,.976]});
      strip(offset(A,n,.124),offset(B,n,.124),start+.02,start+.125,.049,'metal','#9f8464');
      for(let i=0;i<=count;i++) {
        const p=offset(mix2(A,B,i/count),n,.128),g=h-start;
        box(p[0],start+g*.5,p[1],.153,g,.046,'proscenium','#d6b383',yaw);
        if(lights){
          const q=offset(p,n,.027);
          box(q[0],start+g*.499,q[1],.082,g-.031,.051,'cove','#ffe4ae',yaw);
        }
      }
    }
    // The east face of the meeting wing, with the paired shafts behind it.
    sculpt(0,.351,F2,12.581);
    sculpt(.351,.461,F2+2.913,12.581,false);
    sculpt(.461,.487,F2,12.582);
    sculpt(.487,.635,F2+3.17,12.582,false);
    sculpt(.635,.688,F2,12.581);
    sculpt(.688,.773,F2+2.89,12.582,false);
    sculpt(.773,.825,F2,12.582);
    sculpt(.825,.998,F2,8.913);
    for(const [l,r,name,open] of [[.351,.461,'休 息 室',true],[.688,.773,'服 务 区',true]]){
      portal(path((l+r)/2),F2,yaw,(r-l)*length,2.883,{doorCol:'#c4ab8c',name,side:1,leftOpen:open,rightOpen:open,thick:.293});
    }
    const p=offset(path(.559),n,.164);
    callout(p,F2+3.482,yaw,'电 梯    ↑','LIFTS',1.612,.357,'#84694b');
    const wA=d2(942,464),wB=d2(1009,467);
    wall(wA,wB,F2,12.581,.258,'clad','#e8d8be');
    for(let j=0;j<3;j++){
      const p=offset(mix2(wA,wB,(j+.5)/3),left(unit(wA,wB)),.144);
      box(p[0],(F2+12.57)/2,p[1],.071,12.57-F2,.055,'cove','#ffe7bd',rot(wA,wB));
    }
    // Close the low end of the upper bridge and provide a route to the lift.
    const strips=[[0,.35],[.354,.459],[.464,.484],[.496,.627],[.64,.684],[.71,.764]];
    for(const [i,[u,v]] of strips.entries()){
      const p=path(u),q=path(v);
      strip(offset(p,n,-.226),offset(q,n,-.226),8.519,8.745,.343,'inside',pearl);
    }
    const leftEdge=d2(942,304),end=d2(1047,309);
    wall(leftEdge,end,F2,F3-.254,.173,'inside','#eae0d0');
    wall(d2(944,306),d2(942,462),F2,F3-.245,.148,'inside',pearl);
    const R0=d2(978,377),R1=d2(981,422);
    for(const [idx,p] of [R0,R1].entries()){
      const [x,z]=p;
      chair(x,F2,z,idx?0:PI,{type:'lounge',cushion:idx?'#957962':'#938170',label:'会堂休息区'});
      chair(x+1.283,F2,z,idx?0:PI,{type:'lounge',cushion:'#a48a6c',label:'会堂休息区'});
    }
    table(X(988),F2,Z(399),0,1.578,.735,{ports:false,wood:true,color:'#af8e68'});
    planter(X(958),F2,Z(448),.448,27);
    // Ground-level reception and the upper trap room beneath the side landing.
    const frontA=d2(944,303),frontB=d2(1058,308);
    wall(frontA,frontB,F1,F2-.228,.177,'proscenium','#cea779');
    for(let j=0;j<7;j++){
      const t=mix2(frontA,frontB,(j+.5)/7);
      box(t[0],F1+1.947,t[1]-.084,.045,3.793,.097,'metal','#b68b5c',rot(frontA,frontB));
    }
    const fs=d2(1004,302);
    callout(fs,F1+2.156,PI,'电梯厅','LIFTS',1.091,.321,'#795c3e');
    wall(d2(1058,307),d2(1024,463),F1,F2-.299,.188,'clad','#dfd2c3');
    wall(d2(1024,463),d2(942,462),F1,F2-.31,.18,'inside',pearl);
    wall(d2(942,462),d2(942,299),F1,F2-.32,.113,'inside',pearl);
  }

  function floatingCeiling(){
    // Broad cream baffles at slightly different elevations in staggered rows.
    // The thin black reveal carries an indirect linear source on selected edges.
    const spotColor='#d2c5aa';
    function baffle(x,z,w,d,h,key='pearl',turned=false) {
      const col=tint('#f0ede6',rand(.896,1.064));
      const gap=rand(.035,.192),base=h-.193-gap;
      box(x,h-.019,z,w+.011,.028,d+.011,'metal','#645b53');
      box(x,base+.041,z,w,.083,d,key,col);
      for(const side of [-1,1]){
        const W=turned?.023:w+.013,D=turned?d+.007:.023;
        const X=x+(turned?side*w*.5:0),Z=z+(turned?0:side*d*.5);
        box(X,base+.153,Z,W,.111,D,'metal','#665f54');
        if(random()<.72)box(X,base+.082,Z,W+.021,.033,D+.021,'cove','#fff5de');
      }
      if(random()<.14){
        cylinder(x,base-.006,z,.127,.017,'metal',spotColor,false,12);
        cylinder(x,base-.019,z,.089,.018,'light','#fff0d5',false,12);
      }
    }
    function back(x,z,y){
      const [u,v]=units([x,z]);
      if(u<206 || u>1222||v<466||v>rear(u)-3.01)return false;
      if(u>=1047&&v<.467*(u-1047)+494)return false;
      if(u>1052&&v>684-(u-1049)*1.17)return false;
      if(u>1026&&v<474)return false;
      const [mx,mz]=mxz(x,z);
      if(mx>-15.95&&mz<20.416)return false;
      return true;
    }
    for(let row=0;row<25;row++){
      const z=Z(469)+.719*row;
      for(let x=X(180)+rand(.024,2.24);x<X(1172);){
        const w=pick([1.884,2.083,2.175,2.288,2.336,2.534]);
        if(back(x,z)&&back(x+w,z))baffle(x+w*.5,z,w-.104,.651,11.922);
        x+=w;
      }
    }
    const path=[d2(201,467),d2(1027,469),d2(1190,531),d2(1154,561),d2(1074,699),d2(977,662),d2(812,606),d2(667,574),d2(417,538),d2(200,534)];
    flat(path,11.969,'inside','#eee8dc',[],false,true);
    for(let row=0;row<27;row++){
      const x=X(1037)+.721*row;
      const fits=(x,z)=>{
        const [u,v]=units([x,z]);
        if(u<1033||(u-1020)<(469-v)*.204||v>481+Math.max(0,u-1027)*.461)return false;
        const [mx,mz]=mxz(x,z);
        return mx< -15.868&&mz> -11.226;
      };
      for(let z=Z(126)+rand(.021,2.26);z<Z(526);){
        const d=pick([1.94,2.014,2.466,2.61]);
        if(fits(x,z)&&fits(x,z+d))baffle(x,z+.5*d,.65,d-.104,11.922,'pearl',true);
        z+=d;
      }
    }
    const front=[d2(1092,119),d2(1358,176),d2(1164,536),d2(1024,472)];
    flat(front,11.982,'inside','#efe9de',[],false,true);
    wall(d2(210,478),d2(902,478),11.924,12.731,.148,'inside',pearl,false);
    // A row of adjustable wall washers along the cream feature wall.
    for(let i=0;i<21;i++){
      const p=d2(296+34.917*i,480.46);
      spot(p[0],11.571,p[1],.103);
    }
    for(let i=0;i<9;i++){
      const p=d2(1034+i*7.07,455-38.33*i);
      spot(p[0],11.543,p[1],.116);
    }
  }
  function loungeChain(a,b,y,n){
    const p=i=>mix2(a,b,(i+.5)/n),yaw=rot(a,b);
    for(let j=0;j<n;j++){
      const c=p(j);
      chair(c[0],y,c[1],yaw,{type:'lounge',cushion:pick(['#847666','#908478','#8d7e72']),label:'会堂门厅 · 临窗座椅'});
    }
    const len0=len(a,b),c=mix2(a,b,.5);
    box(c[0],y+.231,c[1],len0-.113,.138,.158,'metal',BRONZE,yaw);
  }
  function loungeFurniture(){
    for(const u of [266,390,490,731,807]){
      if(u===266)continue;
      const a=rearP(u+35),b=rearP(u+86),n=left(unit(a,b));
      if(u===807)continue;
      loungeChain(offset(a,n,-1.517),offset(b,n,-1.517),F2,4);
    }
    for(const u of [226,376,518,711,838,964]) {
      const p=rearP(u),q=offset(p,left(unit(rearP(u-4),rearP(u+4))),-1.156);
      planter(q[0],F2,q[1],.362,21);
    }
    for(const z of [274,421]) {
      const p=d2(945,z);
      const near=d2(939,z-23);
      if(z<400)continue;
      planter(p[0]+.316,F2,p[1],.312,20);
    }
    for(const z of [243,305,365]){
      const p=d2(193+z*.125,z);
      planter(p[0]-2.296,F2,p[1],.371,17);
    }
    for(const p of [d2(1120,144),d2(1327,193),d2(1025,268)]) {
      if(p[0]<X(1050))continue;
      if(p[0]===X(1120))continue;
      planter(p[0],F1,p[1],.432,31);
    }
    for(const x of [1.256,4.919]){
      const p=M(x,27.914);
      planter(p[0],F2,p[1],.413,22);
    }
    for(const range of [[-4.628,-1.492],[1.366,4.389],[7.71,9.248]]){
      const a=M(range[0],28.751),b=M(range[1],28.751);
      loungeChain(a,b,F2,Math.max(2,Math.round(len(a,b)/.84)));
    }
    // A slim free-standing directory instead of a painted navigation overlay.
    const items=[['4F','圆形报告厅','CIRCULAR AUDITORIUM'],['3F','音乐厅楼座','BALCONY'],['2F','会议厅','CONVENTION HALL'],['1F','音乐厅','CONCERT HALL']];
    function directory(p,y,yaw) {
      const at=(x,z,h)=>to3(local(...p,yaw,x,z),y+h);
      box(...at(0,0,.064),1.181,.128,.487,'metal','#a08a6b',yaw,true);
      box(...at(0,0,1.11),1.125,2.208,.086,'metal','#866d4b',yaw,true);
      for(const side of [-1,1]){
        box(...at(0,.043*side,1.115),1.106,2.161,.031,'inside','#efe5d9',yaw);
        const r=yaw+(side<0?PI:0);
        textAt('楼层索引',...at(0,.065*side,1.918),.896,.217,r,'#7c5d37',{px:48,sub:'DIRECTORY'});
        for(const [i,[level,name,en]]of items.entries()){
          const h=1.587-i*.354;
          textAt(level,...at(-.364*side,.064*side,h),.239,.179,r,'#ac7443',{px:39});
          textAt(name,...at(.112*side,.064*side,h),.655,.209,r,'#483e30',{px:46,sub:en});
          box(...at(0,.063*side,h-.161),.971,.006,.004,'metal','#b89d73',yaw);
        }
      }
    }
    directory(d2(1299,198),F1,PI-.294);
    directory(d2(996,493),F2,.106);
    directory(M(-9.262,23.609),F2,musicYaw);
  }
  function concierge(){
    const p=d2(1064,155),y=F1,yaw=PI*.5-.078;
    const at=(x,z,h)=>to3(local(...p,yaw,x,z),y+h);
    const part=(x,z,h,w,d,b,key,col,solid=false)=>box(...at(x,z,h),w,b,d,key,col,yaw,solid);
    const [X,Y,Z]=world(at(-.047,-1.016,.007));
    staff.push({x:X,y:Y,z:Z,yaw:yaw+yaw0,type:1,role:'guide',desk:1.166});
    part(0,0,.559,3.879,.741,1.099,'proscenium','#c79f6b',true);
    part(0,.039,.052,3.967,.724,.107,'metal','#8d775a');
    part(0,.408,.145,3.819,.019,.024,'cove','#ffe8b6');
    part(0,.14,1.126,3.976,.579,.081,'pearl','#f6f0dd');
    part(0,-.396,.781,3.524,.44,.051,'pearl','#e8e2cf');
    postures.rectangle(...local(...p,yaw,0,-.396),yaw,3.524,.44,y+.7555,y+.8065);
    for(const s of [-1,1]){
      const q=local(...p,yaw,s*.976,-.938);
      chair(q[0],y,q[1],yaw+PI,{cushion:'#48423e',label:'服务台工作人员座椅',type:'pc'});
      part(s*.966,-.391,1.132,.626,.071,.417,'metal','#312f2a');
      part(s*.966,-.391,.939,.074,.083,.331,'metal','#48443f');
      part(s*.966,-.437,1.139,.534,.026,.343,'screen','#427c9a');
      part(s*.479,.158,1.179,.24,.283,.02,'paper','#d0d9dc');
      part(s*1.411,.078,1.25,.18,.121,.161,'metal','#96826b');
    }
    textAt('服 务 台',...at(0,.39,.642),1.242,.308,yaw,'#fff5e7',{sub:'INFORMATION',px:62,depth:.014});
    for(const s of [-1,1]){
      const q=at(s*1.53,.172,1.159);gooseneck([q[0],q[2]],q[1],yaw,.242);
    }
    const signs=[
      [d2(1034,273),3.125,PI/2-.093,'电梯 ↑','LIFTS'],
      [d2(1215,228),5.093,PI-.381,'音乐厅 ← 1F     2F → 会议厅','CONCERT HALL      CONVENTION HALL'],
      [d2(774,483),7.85,.132,'会议厅','CONVENTION HALL']
    ];
    for(const [q,h,r,name,sub]of signs){
      if(name==='会议厅')continue;
      const width=h<4?1.293:4.646;
      callout(q,h,r,name,sub,width,h<4?.386:.515,'#604e3d');
      for(const s of [-1,1]){
        const c=local(...q,r,width*.398*s,-.022);
        const upper=h<4?3.932:11.731;
        cylinder(c[0],(upper+h)*.5,c[1],.009,upper-h,'metal','#8c775f',false,5);
      }
    }
  }
  function foyer(){
    galleryWall();floatingCeiling();loungeFurniture();concierge();
  }

  const recessH=12.678,soffit=12.524,stageY=F1+1.025;
  const pitchSeat=.603,aisleA=4.94,aisleB=6.287,stallStart=2.942,stallPitch=1.151;
  const balconyStart=14.209,balconyPitch=1.064;
  const wingAngle=.337;
  const musicColor={red:'#ae2643',crimson:'#8d1530',vinyl:'#4b3130',timber:'#9c5f3f',carpet:'#56454c',black:'#2c2928',wall:'#d5ac77',trim:'#98573a'};
  const rowTags=['池座','楼座'];
  const mBox=(x,y,z,w,h,d,key,col,solid=false,yaw=0,pitch=0,roll=0)=>{
    const p=M(x,z);box(p[0],y,p[1],w,h,d,key,col,musicYaw+yaw,solid,pitch,roll);
  };
  const mWall=(x,z,u,v,y0,y1,w,key,col,solid=true)=>wall(M(x,z),M(u,v),y0,y1,w,key,col,solid);
  const mLabel=(text,x,y,z,w,h,color,options={},delta=0)=>{const p=M(x,z);textAt(text,p[0],y,p[1],w,h,musicYaw+delta,color,options);};
  const sideWidth=z=>Math.min(12.37,9.363+Math.max(0,z+3.308)*.337);
  const slant=x=>Math.max(0,Math.abs(x)-aisleB)*Math.tan(wingAngle);
  const stageLip=x=>.773-.0135*x*x;
  function soundSeat(pt,y,yaw,label,k){
    const p=(x,z)=>local(...pt,yaw,x,z);
    const r=rand(.869,1.105),col=tint(musicColor.red,r),l=tint(musicColor.crimson,.88+r*.08);
    const rectPart=(x,z,h,w,d,b,key,c,pitch=0)=>{
      const q=p(x,z);box(q[0],y+h,q[1],w,b,d,key,c,yaw,false,pitch);
    };
    const cushion=(x,z,h,w,d,b,c,tilt=0,back=false)=>{
      const q=p(x,z);stamp(back?'back':'seat','velvet',c,q[0],y+h,q[1],w,b,d,yaw,tilt);
    };
    const C=musicColor;
    // Bent plywood shell, upholstered seat pan, folded head seam and shared arms.
    cushion(0,-.045,.441,.525,.467,.126,col,.048);
    cushion(0,.236,.708,.533,.586,.126,col,-PI/2+.196,true);
    cushion(0,.252,.878,.459,.152,.094,tint(col,1.082),-PI/2+.21,true);
    rectPart(0,.31,.65,.493,.067,.472,'proscenium','#6f352a',.193);
    rectPart(0,.115,.296,.438,.312,.104,'metal',C.black);
    rectPart(0,.132,.172,.128,.171,.322,'metal','#2e292a');
    rectPart(0,.101,.026,.287,.362,.043,'metal',C.black);
    for(const side of [-1,1]){
      rectPart(.279*side,.01,.361,.041,.358,.469,'proscenium','#713328',.024);
      rectPart(.279*side,.016,.61,.046,.397,.054,'velvet',l,-.014);
      rectPart(.279*side,-.194,.559,.038,.064,.078,'metal','#71352a');
    }
    shadow(pt[0],y,pt[1],.818,.889,yaw,.849);
    seatMarker(pt[0],y+.492,pt[1],yaw,label,y,false);
  }
  function musicTier(upper){
    const y0=upper?F3-1.677:F1,yMax=upper?F3:F2;
    const count=upper?5:14,z0=upper?balconyStart:stallStart,pitch=upper?balconyPitch:stallPitch;
    const rows=upper?[[9,9,9,9,9],[16,15,16,15,16],[9,9,9,9,9]]:
      [[0,7,8,9,9,9,9,9,9,9,9,9,9,8],[16,15,16,15,16,15,16,15,16,15,16,15,16,15],[7,8,9,9,9,9,9,9,9,9,9,9,9,8]];
    const cut=[-12.42,-aisleB,-aisleA,aisleA,aisleB,12.42];
    const tierHeight=(yMax-y0)/(count-1),pad=upper?.612:.579;
    const floor=(x,z)=>M(x,z-slant(x));
    for(let i=0;i<count;i++){
      const h=y0+tierHeight*i,mid=z0+i*pitch,a=mid-pad,b=i===count-1?20.04:mid+pitch-pad;
      for(let k=0;k<5;k++){
        const x0=cut[k],x1=cut[k+1],aisle=k===1||k===3;
        const xAt=(x,z)=>{
          if(Math.abs(x)<12)return x;
          const s=Math.sign(x);
          let r=12.387;
          for(let j=0;j<3;j++)r=sideWidth(z-slant(r));
          return s*r;
        };
        const A=floor(xAt(x0,a),a),B=floor(xAt(x1,a),a);
        const C=i===count-1?M(x1,b):floor(xAt(x1,b),b),D=i===count-1?M(x0,b):floor(xAt(x0,b),b);
        const hh=i===0?y0:h-tierHeight;
        if(aisle&&i>0) {
          const width=x1-x0;
          const run=pitch*.534;
          const E=M(x0,a+run),F=M(x1,a+run);
          const midH=(h+hh)/2;
          const high=M(x1,a+pitch*.883),low=M(x0,a+pitch*.883);
          sheet(A,B,hh,midH,'inside','#574b47');
          sheet(E,F,midH,h,'inside','#524744');
          flat([A,B,F,E],midH,'jacquard',musicColor.carpet);
          flat([E,F,C,D],h,'jacquard',musicColor.carpet);
          cquad(to3(A,hh),to3(B,hh),to3(high,h),to3(low,h),true);
          cquad(to3(low,h),to3(high,h),to3(C,h),to3(D,h),true);
          for(const [p,q,r] of [[A,B,midH],[E,F,h]]){
            strip(p,q,r-.017,r+.003,.042,'metal','#a6957f');
            const c=mix2(p,q,.5);
            box(c[0],r-.021,c[1],.181,.043,.049,'cove','#fff6de',musicYaw);
          }
          for(const [p,q] of [[A,low],[B,high]]){
            // Match the sloping soffit under the upper aisle. A horizontal
            // skirting board would poke through the underside of the balcony.
            const tail=upper?h-.116:hh;
            quad('jacquard',musicColor.carpet,to3(p,hh),to3(p,h),to3(q,h),to3(q,tail));
          }
        }else {
          flat([A,B,C,D],h,'jacquard',musicColor.carpet,[],true);
          if(i>0){
            sheet(A,B,hh,h,'jacquard','#4d4443');
            cquad(to3(A,hh),to3(B,hh),to3(B,h),to3(A,h));
            strip(A,B,h-.025,h,.042,'metal','#6e5b50');
          }
        }
        if((upper||i>1)&&i<count-1){
          const off=upper?.451:.292;
          const A0=to3(A,h-off-.112),B0=to3(B,h-off-.112),C0=to3(C,h+tierHeight-off-.112),D0=to3(D,h+tierHeight-off-.112);
          quad('inside',upper?'#cfb089':'#8c8172',A0,B0,C0,D0,[A,B,C,D]);
        }
        if(i===count-1){
          sheet(D,C,h-(upper?.606:.38),h,'inside','#9c846d');
          flat([A,B,C,D],h-(upper?.57:.297),'inside',upper?'#d7bb92':'#908976',[],false,true);
        }
      }
      for(let block=0;block<3;block++){
        const n=rows[block][i],side=block-1;if(!n)continue;
        const yaw=musicYaw+side*wingAngle;
        const number=i+1;
        const start=side?side*(aisleB+.092+pitchSeat*.5*Math.cos(wingAngle)):-(n-1)*pitchSeat*.5;
        const place=(j)=>floor(side?(start+side*Math.cos(wingAngle)*pitchSeat*j):start+pitchSeat*j,mid);
        const l=place(0),r=place(n-1),c=mix2(l,r,.5);
        collider(c[0],h+.441,c[1],n*pitchSeat-.019,.889,.46,yaw);
        let first=block===0?0:rows[0][i]+(block===2?rows[1][i]:0);
        inZone('audience',()=>{
          for(let j=0;j<n;j++){
            const idx=side<0?first+n-j:first+j+1;
            soundSeat(place(j),h,yaw,'音乐厅'+rowTags[Number(upper)]+' · '+number+' 排 '+idx+' 座',idx);
          }
        });
        const ends=block===1?[[-1,l],[1,r]]:[[block===0?1:-1,l]];
        for(const [sgn,t] of ends){
          const p=local(...t,yaw,sgn*.307,.039);
          textAt(String(number).padStart(2,'0'),p[0],h+.49,p[1],.135,.084,yaw+sgn*PI/2,'#f9dfb7',{px:32,bg:'#753a31',weight:800});
        }
      }
    }
    // Two wheelchair positions are left open in the first row's west wing.
    if(!upper) {
      const p=F1+.017;
      for(const x of [-7.21,-8.32]){
        mBox(x,p,2.6,.918,.013,1.145,'jacquard','#544850');
        for(const dx of [-.452,.452])mBox(x+dx,p+.009,2.6,.019,.009,1.163,'metal','#a28f79');
      }
    }
    if(upper){
      // The edge profiles follow the same fold into the side wings as the
      // seating. All layers share the angular bisector at each mitred corner.
      const contour=(d)=>[-12.42,-aisleB,aisleB,12.42].map(x=>{
        const wing=Math.abs(x)>aisleB;
        return M(x+Math.sign(x)*d*(wing?Math.sin(wingAngle):Math.tan(.5*wingAngle)),z0-pad-slant(x)+d*(wing?Math.cos(wingAngle):1));
      });
      const profile=(bottom,top,width,mat,col)=>{
        const edge=[...contour(width*.5),...contour(-width*.5).reverse()];
        flat(edge,y0+bottom,mat,col,[],false,true);
        flat(edge,y0+top,mat,col);
        rim(edge,y0+bottom,y0+top,mat,col);
      };
      profile(-.65,.6,.169,'proscenium','#c5a576');
      profile(-.709,-.652,.191,'cove','#fbecc7');
      profile(.414,.607,.198,'inside','#f6efe2');
      profile(-.7,-.496,.695,'inside','#e4d2b5');
      for(let i=0;i<5;i++){
        const a=floor(cut[i],z0-pad),b=floor(cut[i+1],z0-pad);
        physicsBlock(localForm(a,b,.169),y0-.65,y0+.6);
        balustrade(a,b,y0+.55,y0+.55,.583,{glass:'#8f9697',rail:'#8d734e',col:'#b29878'});
      }
      for(let j=0;j<11;j++){
        const x=lerp(-11.227,11.227,j/10),z=z0+1.49-slant(x),c=M(x,z);
        spot(c[0],y0+.09,c[1],.143);
      }
    }
  }
  function acousticPanel(start,end,h0,h1,side,index){
    const n=left(unit(start,end)),sgn=side;
    const p=(t,d=0)=>offset(mix2(start,end,t),n,sgn*d);
    const base=musicColor.wall;
    const hinge=pick([.014,.096,.114,.186]);
    const k=tint(base,rand(.884,1.018));
    const a=p(0,.08),b=p(1,.08+hinge);
    wall(a,b,h0,h1,.054,'oak',k,false,{gain:[.883,.912,1,1]});
    strip(p(0,.051),p(.04,.074),h0,h1,.162,'metal','#8f7958');
    strip(p(.013,.136),p(.055,.136),h0+.003,h1,.074,'cove','#fff0ba');
    strip(a,b,h0-.091,h0-.008,.104,'cove','#ffe6b9');
    for(let i=1;i<5;i++){
      const y=lerp(h0,h1,i/5);
      strip(a,b,y-.008,y+.005,.059,'metal','#99784f');
    }
  }
  function auditoriumWalls(){
    const low=F1,top=12.681,entryZ=-1.657;
    for(const side of [-1,1]){
      const out=13.076*side;
      const gateW=2.093;
      const a=M(out,-12.27),b=M(out,20.124);
      wallGap(a,b,low,top,.191,'proscenium','#b18b5f',[[entryZ+12.27,gateW,2.745]],'#70472e');
      const threshold=M(out,entryZ),orientation=side===1?musicYaw+PI/2:musicYaw-PI/2;
      portal(threshold,low,orientation,gateW,2.74,{doorCol:'#9d744a',col:'#795735',name:'音 乐 厅',subtitle:'CONCERT HALL',side:1,sign:true,thick:.207});
      const p=M(9.363*side,-3.308),q=M(12.37*side,5.616),r=M(12.37*side,20.063);
      const gapL=(entryZ+3.308)*1.055;
      wallGap(p,q,low,5.535,.19,'proscenium','#a97f50',[[gapL,gateW+.121,2.745]],'#78502d');
      wall(q,r,low,5.535,.19,'proscenium','#b38b58');
      for(const [lo,hi] of [[-3.237,entryZ-gateW*.505],[entryZ+gateW*.505,5.628],[5.628,20]]){
        const start=M(side*sideWidth(lo),lo),end=M(side*sideWidth(hi),hi);
        const n=left(unit(start,end));
        const count=Math.ceil(len(start,end)/.164);
        for(let j=0;j<count;j++){
          const w=(j+.5)/count,c=offset(mix2(start,end,w),n,side*.137);
          box(c[0],(5.565+low)*.5,c[1],.075,5.566-low,.101,'proscenium',tint('#c59864',rand(.876,1.043)),rot(start,end));
        }
      }
      for(const edge of [-1,1]){
        const z=entryZ+edge*gateW*.5;
        mWall(out,z,(sideWidth(z)+.097)*side,z,low,3.561,.164,'proscenium','#966842');
      }
      const g=sideWidth(entryZ);
      exitSign(M((g-.22)*side,entryZ),low+2.94,musicYaw-side*PI/2);
      const panels=[[-3.308,-1.04],[-1.04,1.062],[1.062,3.302],[3.302,5.616],[5.616,7.842],[7.842,10.228],[10.228,12.405],[12.405,14.767],[14.767,17.18],[17.18,20.071]];
      for(const [j,[lo,hi]]of panels.entries()){
        const a=M(sideWidth(lo)*side,lo),b=M(sideWidth(hi)*side,hi);
        acousticPanel(a,b,5.562,top,side,j);
      }
    }
    const right=M(13.078,20.051),rearLeft=M(-13.078,20.051);
    const backDoors=[-6.052,6.052];
    for(const [deck,next] of [[F1,F2],[F2,F3],[F3,top]]){
      let gap=deck===F1?[]:backDoors.map(x=>[x+13.078,2.098,2.743]);
      if(deck!==F1)gap.splice(1,0,[13.078,4.935,1.423,1.073]);
      wallGap(rearLeft,right,deck,next,.192,'oak','#cda374',gap,'#765337');
      if(deck===F1)continue;
      for(const x of backDoors) {
        const p=M(x,20.043);
        portal(p,deck,musicYaw,2.094,2.738,{doorCol:'#ae7d51',col:'#75583a',side:1,swing:-1,sign:true,name:deck===F2?'音 乐 厅':'楼 座',subtitle:deck===F2?'CONCERT HALL':'BALCONY'});
      }
      // Glazed sound booth and a pair of overhead audio monitors.
      const [A,B]=[M(-2.47,20.034),M(2.47,20.034)];
      facade(A,B,deck+1.076,deck+2.499,{bays:4,bars:[],sill:.053,pane:'glass',glaze:'#6d878c',col:'#424039'});
      mBox(0,deck+.96,20.85,4.996,.106,1.367,'metal','#464341');
      mBox(0,deck+1.401,22.632,8.6,3.03,.197,'inside','#736452',true);
      for(const side of [-1,1])mWall(4.377*side,20.04,4.377*side,22.659,deck,next,.14,'inside','#958472');
      for(const x of [-1.64,-.711,.382,1.626]){
        mBox(x,deck+1.239,20.756,.712,.38,.051,'vision','#596977',false,0,.128);
        mBox(x,deck+1.041,20.611,.105,.264,.112,'metal','#413938');
      }
    }
    const back=M(-13.053,22.933),east=M(13.058,22.933);
    for(const [deck,top] of [[F2,F3],[F3,12.681]]) {
      wallGap(back,east,deck,top,.174,'oak','#d9b783',[...backDoors.map(x=>[x+13.053,2.44,2.824]),[24.021,2.623,3.018]],'#806247');
      for(const x of backDoors){
        const p=M(x,22.944);
        portal(p,deck,musicYaw,2.438,2.824,{name:(deck===F2?'音乐厅':'音乐厅楼座')+(x<0?' 西':' 东'),subtitle:'CONCERT HALL',sign:true,col:'#aa895e',thick:.21});
      }
    }
    for(const x of [-13.086,13.086])mWall(x,20.046,x,22.963,F2,12.68,.157,'inside','#d5bc97');
  }

  function stageDeck(){
    const deckA=[M(-9.554,-19.684),M(9.554,-19.684),M(9.554,-12.239),M(16.41,-12.239),M(16.41,-3.144),
      M(7.571,-3.144),M(7.571,-2.732),...path2(40,t=>{const x=lerp(7.571,-7.571,t);return M(x,stageLip(x));}),
      M(-7.571,-2.732),M(-7.571,-3.144),M(-13.036,-3.144),M(-13.036,-12.239),M(-9.554,-12.239)];
    const stagePaver='#725545';
    slab(deckA,stageY,stageY-F1,'proscenium',stagePaver,'stone','#6c5545',[],true,'proscenium','#6c4636');
    for(let j=0;j<40;j++){
      const x=lerp(-7.571,7.571,j/40),q=lerp(-7.571,7.571,(j+1)/40),a=M(x,stageLip(x)),b=M(q,stageLip(q));
      strip(a,b,stageY-.064,stageY+.004,.065,'proscenium','#a67655');
      strip(a,b,F1+.149,F1+.171,.046,'metal','#b2845d');
      if(j%5===2)strip(mix2(a,b,.292),mix2(a,b,.708),stageY-.241,stageY-.188,.071,'cove','#f9d192');
    }
    for(const side of [-1,1]){
      mBox(side*8.17,(F1+stageY)*.5,-2.937,1.21,stageY-F1,.459,'proscenium',stagePaver,true);
      const a=M(side*8.17,-.035),b=M(side*8.17,-2.742);
      walkBand(a,b,F1,stageY,1.192,{rails:0,treads:6,depth:.164,key:'proscenium',col:'#947461',edgeKey:'proscenium',edgeCol:'#674834'});
      for(let j=0;j<6;j++){
        const p=lerp(-.035,-2.742,j/6),h=lerp(F1,stageY,(j+1)/6);
        mBox(side*8.579,h-.031,p,.121,.046,.057,'cove','#f7e6c7');
      }
      const p=M(side*8.741,-2.774),q=M(side*8.741,-.047);
      bar(to3(p,stageY+.792),to3(q,F1+.792),.022,'metal','#977151',12);
      for(const t of [0,.5,1]){
        const v=mix2(p,q,t),y=lerp(stageY,F1,t);
        cylinder(v[0],y+.387,v[1],.018,.816,'metal','#977151');
      }
      const u=side===1?16.401:-13.05;
      mWall(u,-12.181,u,-3.181,F1,ROOF,.201,'inside','#443731');
      mWall(side*9.574,-19.667,side*9.574,-12.19,F1,ROOF,.207,'inside','#403532');
      mWall(side*9.574,-12.187,u,-12.187,F1,ROOF,.193,'inside','#493d38');
      mWall(side*9.385,-3.218,u,-3.218,F1,recessH,.221,'inside','#9b784e');
      mWall(side*9.418,-3.193,side*9.418,-6.845,F1,recessH,.179,'proscenium','#976c43');
      // Slatted gilded acoustic reveal, in front of the dark side returns.
      for(let j=0;j<8;j++){
        const x=side*(8.865+j*.078);
        mBox(x,5.684,-3.124,.038,9.176,.168,'proscenium',tint('#c79b65',rand(.85,1.11)));
      }
      mBox(side*9.317,5.749,-3.203,1.221,9.521,.152,'proscenium','#ad8052',true);
      mBox(side*8.691,5.709,-3.193,.054,9.158,.115,'cove','#ffdda4');
      // Backstage black legs remain closed on both sides of the cyclorama.
      for(const z of [-6.86,-10.38,-14.14,-17.272]){
        const xLimit=z>-12?Math.abs(u)-.032:9.441,inner=z>-12?7.693:6.804;
        const n=Math.ceil((xLimit-inner)/.119);
        const points=path2(n,t=>M(side*lerp(inner,xLimit,t),z+.076*Math.cos(t*PI*n)));
        polySegments(points,(a,b,j)=>sheet(a,b,stageY+.021,11.931,'velvet',j%2?'#222021':'#1b181a'));
      }
      // Foldback speakers sit just behind the curved apron.
      for(const x of [2.84,6.534]){
        mBox(side*x,stageY+.169,-.744,.792,.361,.446,'metal','#222123',true,side*.081,-.213);
        mBox(side*x,stageY+.211,-.542,.722,.268,.021,'mesh','#242629',false,side*.081,-.218);
        for(const offset of [-.163,.163])mBox(side*x+offset,stageY+.371,-.733,.081,.026,.143,'metal','#534337',false,side*.081,-.213);
      }
    }
    mWall(-9.587,-19.662,9.581,-19.662,F1,ROOF,.224,'inside','#342d28');
    mWall(-9.361,-3.226,9.361,-3.226,9.823,ROOF,.276,'proscenium','#bd9566');
    mBox(0,9.77,-3.17,17.45,.111,.264,'metal','#49372d');
    mBox(0,9.695,-3.155,17.431,.05,.183,'cove','#f9da9d');
    for(const y of [10.435,11.071,11.712,12.323])mBox(0,y,-3.067,18.814,.013,.031,'metal','#9c7546');
    const grid=[M(-13.039,-12.153),M(-9.543,-12.153),M(-9.543,-19.694),M(9.536,-19.694),M(9.536,-12.222),M(16.438,-12.222),M(16.438,-3.114),M(-13.057,-3.114)];
    slab(grid,ROOF-.122,.356,'stone','#88837b','inside','#231f1e',[],true);
    for(let j=0;j<10;j++){
      const z=-18.81+j*1.426;
      mBox(0,15.171,z,19.355,.436,.238,'metal','#323131');
      mBox(0,13.761,z,19.215,.139,.173,'metal','#353638');
      for(let k=0;k<12;k++){
        const a=M3(-9.61+1.604*k,k%2?13.785:15.178,z),b=M3(-9.61+1.604*(k+1),k%2?15.178:13.785,z);
        beam(a,b,.096,.086,'metal','#464444');
      }
    }
    for(let j=0;j<4;j++){
      const z=-5.33-j*2.941;
      for(let h of [10.37,10.763])mBox(0,h,z,18.932,.053,.132,'metal','#29292a');
      for(let k=0;k<14;k++){
        const x=-8.815+1.36*k;
        mBox(x,10.642,z,.044,.696,.062,'metal','#323030');
        stageHead(x,10.062,z,x*.586,-3.15,j%2?'#fac586':'#d4e2ff');
      }
    }
    for(const x of [-8.068,8.068]){
      for(let i=0;i<9;i++) {
        const z=-3.137+(i/8)**2*.232,h=8.877-.269*i;
        mBox(x,h,z,.685,.251,.337,'metal','#302b2a',false,0,i*.03);
        mBox(x,h,z+.179,.625,.198,.024,'mesh','#22282c',false,0,i*.03);
      }
    }
  }
  function stageHead(x,h,z,tx,tz,bulb){
    const p=M3(x,h,z),target=M3(tx,stageY,tz),l=V(...p),q=V(...target).sub(l).normalize();
    const a=l.clone().addScaledVector(q,.26).toArray(),b=l.clone().addScaledVector(q,.325).toArray(),c=l.clone().addScaledVector(q,.34).toArray();
    bar(p,a,.151,'metal','#202025',9);
    bar(a,b,.166,'metal','#151619',10);
    bar(b,c,.118,'flame',bulb,10);
  }
  function acousticCanopy(){
    const overhead=[[-3.098,.839],[1.138,5.151],[5.997,9.884],[10.717,14.89],[15.16,19.93]];
    const tonal=['#debb88','#d5b584','#d9b987','#e4c69b'];
    const ceiling=[M(-9.463,-3.312),M(9.463,-3.312),M(12.405,5.568),M(12.405,20.089),M(-12.405,20.089),M(-12.405,5.568)];
    flat(ceiling,12.67,'inside','#27221d',[],false,true);
    for(const [k,[start,end]] of overhead.entries()){
      const bands=8;
      function panel(j,t,r){
        const z=lerp(start,end,r),x=sideWidth(z)*(2*(j+t)/bands-1);
        const h=11.998-.571*Math.cos(x*.181)+.275*Math.cos((r-.5)*TAU*.821)+k*.021;
        return M3(x,Math.min(12.537,h),z);
      }
      for(let i=0;i<bands;i++) {
        for(let r=0;r<4;r++){
          const p=panel(i,.035,r/4),q=panel(i,.965,r/4),a=panel(i,.035,(r+1)/4),b=panel(i,.965,(r+1)/4);
          const key='proscenium',col=tonal[(i%3+k)%4];
          quad(key,col,p,q,b,a,[[0,0],[3.233,0],[3.233,1.101],[0,1.101]]);
          for(const [x,y] of [[p,a],[q,b]])beam(x,y,.056,.037,'metal','#513c2f');
          if(r===0)beam(p,q,.083,.046,'metal','#473c36');
          if(r===3)beam(a,b,.083,.046,'metal','#473c36');
          const t=panel(i,.001,(r+.519)/4);
          cylinder(t[0],t[1]-.049,t[2],.095,.122,'metal','#2b2928',false,9);
          cylinder(t[0],t[1]-.121,t[2],.073,.035,'light','#fff5da',false,10);
        }
      }
      if(k>0&&k<4) {
        const z=start-.176;
        for(const t of [-.105,.12])mBox(0,11.778,z+t,2*sideWidth(z),.68,.094,'metal','#221e1e');
        mBox(0,11.872,z,2*sideWidth(z),.087,.486,'metal','#2a2421');
        for(let j=0;j<16;j++) {
          const x=lerp(-sideWidth(z)+.534,sideWidth(z)-.534,j/15);
          stageHead(x,11.426,z,x*.591,-1.51,'#ffe5bb');
          mBox(x,11.684,z,.068,.511,.129,'metal','#353434');
        }
      }
    }
  }

  const stageControl={preset:0,target:1,slide:0,fraction:1,speed:0,active:false};
  const lightProfiles=[[1,.78,.08],[.187,.954,.994],[.493,.41,.044],[.042,.021,.027]];
  const houseGains={value:new T.Vector4(...lightProfiles[0],1)};
  const stateNames=['开场暖光','演出追光','映前灯光','熄灯'];
  function houseMaterials(){
    const ref=V(...to3(mCenter,0)),xf=new T.Matrix3().set(cc,0,-ss,0,1,0,ss,0,cc);
    const supported=['proscenium','metal','velvet','cove','light','flame','jacquard','oak','inside','aluminium','lobby','vision','mesh','grand','alloy','ivories','linenMusic'];
    for(const key of supported){
      const m=mat[key],before=m.onBeforeCompile,cache=m.customProgramCacheKey();
      const bright=['cove','light','flame'].includes(key);
      const truss=key==='flame';
      m.onBeforeCompile=(shader,renderer)=>{
        before(shader,renderer);
        const fields={hallHouse:{value:group.position},hallCenter:{value:ref},stageSpace:{value:xf},stageMode:houseGains};
        Object.assign(shader.uniforms,fields);
        shader.vertexShader='uniform vec3 hallHouse;uniform vec3 hallCenter;uniform mat3 stageSpace;varying vec3 vStagePosition;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',`
          #include <worldpos_vertex>
          vec4 localHouse=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            localHouse=instanceMatrix*localHouse;
          #endif
          vec3 auditorium=stageSpace*((modelMatrix*localHouse).xyz-hallHouse)-hallCenter;
          vStagePosition=vec3(.8660254*auditorium.x+.5*auditorium.z,auditorium.y,-.5*auditorium.x+.8660254*auditorium.z);
        `);
        shader.fragmentShader='uniform vec4 stageMode;varying vec3 vStagePosition;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          vec3 M=vStagePosition;
          if(abs(M.x)<12.967&&M.z>-19.67&&M.z<20.03&&M.y>.06&&M.y<15.02) {
            float house=stageMode.x,stage=stageMode.y,crosslight=stageMode.z;
            float apron=1.-smoothstep(-1.34,2.95,M.z);
            float underSeat=step(2.29,M.z)*step(M.y,(M.z-2.3)*.269-.59);
            float incident=mix(house,stage,apron);
            float side=abs(M.x);
            float downwash=exp2(-.198*dot(vec2(side-10.98,M.y-5.42),vec2(side-10.98,M.y-5.42)));
            float beam0=1.-smoothstep(.13,1.,length((M.xz-vec2(-4.14,-2.658))*vec2(.371,.296)));
            float beam1=1.-smoothstep(.15,1.,length((M.xz-vec2(4.14,-2.658))*vec2(.371,.296)));
            float beam2=1.-smoothstep(.04,1.,length((M.xz-vec2(0.,-3.337))*vec2(.251,.251)));
            ${bright?`
              outgoingLight*=.072+${truss?'stage':'incident'}*1.084;
              if(M.y<5.2&&M.z>2.38)outgoingLight+=vec3(.068,.046,.031);
            `:`
              float level=.062+.93*incident;
              outgoingLight*=mix(level,1.,underSeat);
              outgoingLight+=diffuseColor.rgb*vec3(1.22,.877,.533)*downwash*house*.55;
              outgoingLight+=diffuseColor.rgb*(beam0*vec3(.573,.441,1.72)+beam1*vec3(1.448,.445,.318)+beam2*vec3(.991,.733,.564))*(.065+1.33*crosslight)*stage;
              outgoingLight+=diffuseColor.rgb*apron*stage*(1.-smoothstep(5.4,9.53,side))*vec3(.31,.228,.157);
            `}
          }
          #include <opaque_fragment>
        `);
      };
      m.customProgramCacheKey=()=>cache+'_hall_chamber_'+(truss?2:bright?1:0);
    }
  }
  function traveler(){
    // A travelling curtain. Compression changes the fold amplitude and the
    // lower edge lags as it opens. Local displacement permits walking through
    // the fabric from either wing, with energy damped by the hem.
    const holder=new T.Group();holder.name='音乐厅 · 对开舞台幕';
    holder.position.set(mCenter[0],stageY,mCenter[1]);holder.rotation.y=musicYaw;
    getZone('stage').add(holder);
    const m=new T.MeshStandardMaterial({color:'#951d2d',roughness:.94,map:velour,side:T.DoubleSide,vertexColors:true});
    materials.add(m);
    const parts=[],nodes=118,rings=16,clothH=9.08,plane=-4.53;
    for(const side of [-1,1]){
      const geo=new T.BufferGeometry(),uv=[],indices=[],col=[];
      for(let i=0;i<=nodes;i++){
        for(let j=0;j<=rings;j++){
          const s=i/nodes,t=j/rings,shade=.44+.553*(.5+.5*Math.sin(s*TAU*20-.76))*(1-.205*t);
          col.push(shade,shade,shade);uv.push(s*8.74,t*9.08);
          if(i<nodes&&j<rings){
            const a=i*(rings+1)+j,b=a+rings+1;indices.push(a,b,b+1,a,b+1,a+1);
          }
        }
      }
      const positions=new T.BufferAttribute(new Float32Array(uv.length/2*3),3).setUsage(T.DynamicDrawUsage);
      geo.setAttribute('position',positions);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(indices);
      const mesh=new T.Mesh(geo,m);mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;
      holder.add(mesh);parts.push({mesh,side});
    }
    function drape(t,x=100,z=100){
      const opened=stageControl.fraction,contact=Math.max(0,1-Math.abs(z-plane)/1.34),v=stageControl.speed;
      for(const {mesh,side}of parts){
        const geo=mesh.geometry,a=geo.attributes.position;
        for(let i=0;i<=nodes;i++){
          const s=i/nodes,fold=Math.cos(s*TAU*20),gather=.11+.079*opened;
          for(let j=0;j<=rings;j++){
            const f=j/rings,span=lerp(9.086,1.296,opened);
            const X=side*(9.061-span*(1-s)-.594*v*f*(1-s)+.014*Math.sin(t*1.62+i*.26)*f*(1-opened));
            const Y=.033+(1-f)*clothH+.045*Math.cos(TAU*20*s+.67)*f;
            const bend=contact*Math.exp(-((X-x)**2/.474))*(f*f)*(z>plane?-.582:.582);
            const Z=plane+fold*gather*(.72+.26*f)+.125*side*v*f*Math.sin(TAU*s*3.3)+bend+.096*side;
            a.setXYZ(i*(rings+1)+j,X,Y,Z);
          }
        }
        a.needsUpdate=true;geo.computeVertexNormals();
      }
    }
    drape(0);
    let touched=false;
    animations.push((dt,t,camera)=>{
      const [xx,yy,zz]=localCamera(camera),[x,z]=mxz(xx,zz);
      const k=clamp(dt,0,.09),dest=lightProfiles[stageControl.preset],g=houseGains.value;
      const rate=1-Math.exp(-k*3.14);
      g.x=lerp(g.x,dest[0],rate);g.y=lerp(g.y,dest[1],rate);g.z=lerp(g.z,dest[2],rate);
      g.w=stageControl.fraction;
      const delta=stageControl.target-stageControl.fraction;
      const move=Math.abs(delta)>.0005||Math.abs(stageControl.speed)>.0002;
      if(move){
        const desired=clamp(delta*2.81,-.281,.281);
        stageControl.speed=lerp(stageControl.speed,desired,1-Math.exp(-k*9));
        stageControl.fraction=clamp(stageControl.fraction+k*stageControl.speed);
      }else stageControl.speed=0;
      const touch=Math.abs(z-plane)<1.41&&Math.abs(x)<9.41&&yy>stageY&&yy<3.68;
      m.color.set('#971629').multiplyScalar(.31+.76*g.y);
      if(move||touch||touched)drape(t,x,z);
      touched=touch;
    });
    mBox(0,stageY+9.166,plane,18.052,.146,.369,'metal','#2c2626');
    group.userData.stage=stageControl;
  }

  function classroomDeck(kind){
    const W=1280,H=672,c=canvas(W,H);
    const tex=map(c);if(tex)tex.anisotropy=8;
    const material='project_'+kind;
    standard(material,{map:tex,roughness:.743},.878,1.205);
    const red=kind==='music';
    const names={music:'音乐厅',west:'会议厅',center:'会议厅',east:'会议厅',circle:'圆形报告厅',small:'研讨室'};
    const title=names[kind]||'会议中心';
    const sub=red?'CONCERT HALL':kind==='circle'?'CIRCULAR AUDITORIUM':'CONVENTION CENTER';
    const topics=[title,'光的干涉','星空与时间','曲面与建筑'];
    let page=0;
    function paint(){
      if(!c)return;
      const old=seed;seed=1783+page;
      const accent=red?'#ffdda4':'#f9ca69';
      c.save();
      const g=c.createLinearGradient(0,50,W,H);
      if(red){g.addColorStop(0,'#25091d');g.addColorStop(.5,'#842036');g.addColorStop(1,'#e05846');}
      else {g.addColorStop(0,'#06366d');g.addColorStop(.699,'#2469b2');g.addColorStop(1,'#12a0cd');}
      c.fillStyle=g;c.fillRect(0,0,W,H);
      function label(txt,x,y,px,col='#ffffff',weight=500,anchor='center',family=cjk,w=W*.91){
        c.textAlign=anchor;c.textBaseline='middle';c.font=weight+' '+px+'px '+family;c.fillStyle=col;c.fillText(txt,x,y,w);
      }
      if(page===0){
        for(let i=0;i<58;i++){
          const s=i/58;
          c.strokeStyle='rgba(255,'+(red?'215,157,':'247,201,')+(.14+.287*s)+')';
          c.lineWidth=i===57?3:.944;
          c.beginPath();
          for(let x=-15;x<=W+15;x+=6){
            const t=x/W,y=H*(.777+.14*s)+(.113*H)*Math.sin(t*4.12+s*2.48)-.378*H*(t-.5)**2-.051*H*Math.sin(t*7.47);
            if(x===-15)c.moveTo(x,y);else c.lineTo(x,y);
          }
          c.stroke();
        }
        for(let j=0;j<388;j++){
          const r=rand(.5,3.21);dot(c,'rgba(254,237,181,'+rand(.037,.38)+')',rand(0,W),rand(0,H),r);
        }
        label('SUSTech',W/2,122,64,accent,700,'center','Georgia,serif');
        label('南 方 科 技 大 学',W/2,181,25,'#fff4e4',500);
        label(title.split('').join(' '),W/2,311,89,'#fff9ee',700);
        label(sub,W/2,405,28,'#fff2dd',600,'center','Arial,sans-serif');
        for(const s of [-1,1])line(c,accent,W/2+s*245,405,W/2+s*327,405,2);
      }else {
        label('SUSTech   |   南方科技大学',71,63,29,'#fff7eb',600,'left');
        label('0'+page+'   /   03',W-70,63,27,accent,600,'right');
        line(c,'#ffffff60',71,105,W-71,105,1.8);
        label(topics[page],78,201,66,'#ffffff',700,'left');
        if(page===1){
          const phase=.86;
          for(let j=0;j<3;j++){
            const colors=['#a6e1ff','#ffd384','#ffffff'];
            c.strokeStyle=colors[j];c.lineWidth=[3,3,6][j];c.beginPath();
            for(let x=0;x<605;x++){
              const a=x*.029;
              const xx=x+568,yy=201+j*147-(j===0?Math.sin(a):j===1?Math.sin(a+phase):Math.sin(a)+Math.sin(a+phase))*36;
              if(!x)c.moveTo(xx,yy);else c.lineTo(xx,yy);
            }
            c.stroke();
            line(c,'#ffffff47',555,201+j*147,1189,201+j*147);
          }
          label('两列光波相遇',81,341,38,'#fffbe9',500,'left');
          label('相位差改变明暗。',81,413,34,'#e7f2fe',500,'left');
          label('A + B',81,546,46,accent,600,'left','Georgia,serif');
        }else if(page===2){
          label('光从太阳到地球',81,342,39,'#fffbe9',500,'left');
          label('约需 8 分 20 秒。',81,419,42,accent,700,'left');
          label('约 1.5 亿千米',873,476,29,'#ffffff',400);
          for(let j=0;j<257;j++)dot(c,'#ffffff8d',rand(539,1220),rand(125,620),rand(.49,1.88));
          for(let j=14;j>=0;j--)dot(c,'#ffcd6b27',621,339,72+j*4);
          dot(c,'#ffdb77',621,339,72);dot(c,'#75e6f7',1121,339,29);
          line(c,'#ffdfaa',716,339,1068,339,2.5);
          for(const k of [-1,1])line(c,'#ffdfaa',1068,339,1049,339+k*12,2.5);
          label('太阳',621,226,28,'#ffffff');label('地球',1121,261,28,'#ffffff');
        }else{
          label('河岸、屋盖、山体',81,339,35,'#fffbe9',500,'left');
          label('两条弧线之间',81,413,35,'#f8dfac',500,'left');
          label('连接成连续的屋面。',81,468,35,'#fffbe9',500,'left');
          for(let i=0;i<=53;i++){
            const s=i/53,x=565+531*s,y=375-137*s*s;
            line(c,i%10?'#ffebd8c4':accent,x,y,x-60+121*s,526-87*s*s-29*Math.sin(s*TAU),1.72);
            line(c,'#ffffff59',x-60+121*s,526-87*s*s-29*Math.sin(s*TAU),x-60+121*s,582,1.2);
          }
        }
      }
      c.restore();seed=old;if(tex)tex.needsUpdate=true;
    }
    paint();
    return {material,next(){page=(page+1)%4;paint();if(red)stageControl.slide=page;return '投影切换至「'+topics[page]+'」';},label:()=> '切换投影 · '+topics[(page+1)%4]};
  }
  function ledWall(p,y,yaw,w,h,deck,col='#241f1c'){
    const r=local(...p,yaw,0,-.086);
    box(r[0],y,r[1],w+.118,h+.117,.137,'metal',col,yaw);
    atlasPlane(p[0],y,p[1],w,h,yaw,IDENTITY_UV,'#ffffff',deck.material);
    const k=local(...p,yaw,w*.5-.08,.002);
    box(k[0],y-h*.5-.036,k[1],.041,.011,.008,'light','#80acd2',yaw);
  }
  function gooseneck(p,y,yaw=0,tall=.327,solid=false){
    const at=(x,z,h)=>to3(local(...p,yaw,x,z),y+h);
    const obs='#292725';
    box(p[0],y+.017,p[1],.112,.044,.156,'metal',obs,yaw);
    const a=at(0,0,.031),b=at(0,.046,tall*.617),c=at(0,.171,tall),d=at(0,.225,tall+.029);
    bar(a,b,.0076,'metal',obs,6);bar(b,c,.0084,'metal','#372f29',6);
    bar(c,d,.017,'metal','#141415',7);
    bar(c,mix3(c,d,.16),.018,'flame','#fa543b',7);
    const k=at(0,-.047,.041);
    box(k[0],k[1],k[2],.051,.005,.039,'inside','#686863',yaw);
  }
  function lectern(p,y,yaw,deck,kind='blue'){
    const a=(x,z)=>local(...p,yaw,x,z),part=(x,z,h,w,d,b,key,col,pitch=0)=>{
      const r=a(x,z);box(r[0],y+h,r[1],w,b,d,key,col,yaw,false,pitch);
    };
    const blue=kind==='blue',bg=blue?'#11346e':'#784330',key=blue?'inside':'proscenium';
    collider(p[0],y+.582,p[1],.73,1.17,.485,yaw);
    part(0,0,.04,.688,.516,.076,'metal','#a5aba8');
    part(0,0,.499,.47,.254,.861,'metal',blue?'#ebebe7':'#674238');
    for(const k of [-1,1])part(k*.282,.051,.563,.034,.288,.959,'metal',blue?'#edece8':'#ac7643',-.046);
    part(0,.198,.548,.564,.052,.921,key,bg,.053);
    part(0,.044,1.028,.737,.471,.199,key,bg);
    part(0,-.028,1.083,.738,.462,.057,'inside','#eae6dc',-.176);
    const p1=a(0,.286);
    textAt('南 方 科 技 大 学',p1[0],y+1.031,p1[1],.632,.149,yaw,'#ffffff',{px:61,sub:'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY'});
    const p2=a(0,.247);
    textAt('SUSTech',p2[0],y+.68,p2[1],.459,.126,yaw,'#ffffff',{px:49});
    for(const sign of [-1,1])gooseneck(a(.23*sign,.112),y+1.157,yaw+PI,.205);
    const pad=a(0,-.106);
    part(0,-.104,1.118,.326,.18,.028,'vision','#112737',-.176);
    part(.101,-.182,1.134,.053,.034,.024,'light','#409bd3',-.176);
    part(.039,-.182,1.134,.036,.035,.024,'light','#eab541',-.176);
    if(deck)call(to3(a(0,-.267),y+1.136),deck.label,()=>deck.next(),2.042);
  }
  function controls(p,y,yaw,deck){
    const at=(x,z,h)=>to3(local(...p,yaw,x,z),y+h);
    const block=(x,z,h,w,d,b,key,c)=>box(...at(x,z,h),w,b,d,key,c,yaw);
    const ink='#242323';
    block(0,0,.994,1.508,.214,.684,'metal','#373536');
    block(0,-.034,.543,1.381,.15,.909,'proscenium','#6d4b31');
    block(0,.101,1.279,1.442,.041,.118,'metal','#191918');
    collider(p[0],y+.644,p[1],1.509,1.289,.243,yaw);
    textAt('舞台控制   S T A G E',...at(0,.128,1.279),1.174,.093,yaw,'#e8e3d9',{px:52});
    block(0,.109,.584,1.209,.069,.273,'metal','#282928');
    block(-.423,.181,.584,.188,.078,.139,'light','#d3a55c');
    block(-.423,.224,.584,.117,.011,.075,'metal','#7b5928');
    textAt('钢琴排练',...at(.156,.15,.584),.538,.125,yaw,'#eddaa9',{px:38});
    call(at(-.423,.243,.584),()=>rehearsal.request?'钢琴退回侧台':'布置钢琴排练',p=>rehearsal.manual(p),2.107);
    const c=[
      ['幕布','#f26a49',()=>stageControl.target?'合上舞台幕':'拉开舞台幕',()=>{if(rehearsal?.moving)return '钢琴正在移动，舞台幕保持展开';stageControl.target=1-stageControl.target;return stageControl.target?'舞台幕向两侧展开':'舞台幕正在合拢';}],
      ['调光','#f6bf65',()=> '舞台灯 · '+stateNames[(stageControl.preset+1)%4],()=>{stageControl.preset=(stageControl.preset+1)%4;return stateNames[stageControl.preset];}],
      ['投影','#64cdec',deck.label,()=>deck.next()]
    ];
    for(const [i,[name,col,label,act]]of c.entries()){
      const t=(i-1)*.483;
      block(t,.126,.986,.382,.053,.353,'metal',ink);
      textAt(name,...at(t,.157,1.087),.274,.109,yaw,'#f6e5d5',{px:39});
      block(t,.194,.948,.119,.091,.11,'light',col);
      for(const x of [-.138,.138])block(x+t,.157,.947,.024,.023,.076,'metal','#817667');
      call(at(t,.253,.981),label,act,1.893);
    }
  }
  function stageScreens(){
    const deck=classroomDeck('music');
    ledWall(M(0,-12.032),5.029,musicYaw,12.864,6.638,deck);
    for(const side of [-1,1]){
      ledWall(M(side*7.92,-8.144),4.18,musicYaw-side*.316,2.682,3.917,deck);
      mBox(side*7.924,3.126,-8.637,.153,4.223,.152,'metal','#262327');
    }
    lectern(M(-4.38,-2.288),stageY,musicYaw,deck,'walnut');
    controls(M(-10.164,1.242),F1,musicYaw+PI/2+.285,deck);
    controls(M(-8.616,-5.838),stageY,musicYaw+PI/2,deck);
    controls(M(.017,22.967),F2,musicYaw,deck);
  }

  // Folding concert grand. Positive local z faces the pianist and positive
  // local x runs from the bass to the treble. Dimensions are in metres.
  let rehearsal=null;
  function concertGrand(){
    const rig=new T.Group(),piano=new T.Group(),lid=new T.Group(),rack=new T.Group();
    getZone('stage').add(rig);rig.add(piano);piano.add(lid,rack);
    rig.name='会堂 · 排练布置';piano.name='三角钢琴';lid.name='琴盖';rack.name='谱架';
    rig.rotation.y=musicYaw;
    const px=-.421,pz=-2.324,py=-PI*.5,stageAt=(x,h,z)=>M3(x,stageY+h,z);
    piano.rotation.y=py;
    const stagePos=(x,y,z)=>stageAt(px-z,y,pz+x);
    const deployed=()=>rehearsal?.ready===true;
    const black='#151519',ebony='#100d13',rim='#252429',brass='#c8903d',glint='#e4b764',ivory='#eee6ce';
    standard('grand',{roughness:.146,metalness:.295},.139,.241);
    standard('alloy',{roughness:.289,metalness:.673},.184,.266);
    standard('ivories',{roughness:.298,metalness:.059},.18,.29);
    standard('linenMusic',{roughness:.859,metalness:0},.169,.251);
    const geo=(name)=>{
      if(name==='velvetSeat'||name==='velvetBack'){
        if(protos.has(name))return protos.get(name);
        const back=name==='velvetBack';
        const [w,h,d]=back?[.478,.218,.064]:[.495,.065,.414];
        const g=new T.BoxGeometry(w,h,d,20,back?9:5,back?5:16);
        const v=V(),a=V(),bound=V(w*.5-.021,h*.5-.022,d*.5-.022);
        const pos=g.attributes.position;
        for(let j=0;j<pos.count;j++){
          v.fromBufferAttribute(pos,j);
          a.set(clamp(v.x,-bound.x,bound.x),clamp(v.y,-bound.y,bound.y),clamp(v.z,-bound.z,bound.z));
          v.sub(a).normalize().multiplyScalar(.0215).add(a);
          if(back){
            v.z+=.027*(v.x/.239)**2-.009*(v.y/.109)**2;
            v.y-=.015*(v.x/.239)**6;
          }else v.y+=.009*(v.x/.247)**2-.007*(v.z/.207)**2;
          pos.setXYZ(j,v.x,v.y,v.z);
        }
        g.computeVertexNormals();
        protos.set(name,g);return g;
      }
      if(name==='shade'){
        if(!protos.has(name))protos.set(name,new T.PlaneGeometry(1,1).rotateX(-PI*.5));
        return protos.get(name);
      }
      return protoGeo(name);
    };
    // Keep a separate draw list on each hinge. Rods, strings, veneer,
    // frame members and hardware of equal finish share one instanced mesh.
    function hardware(holder) {
      const sets=new Map();
      let mt=new T.Matrix4(),pt=new T.Vector3(),sc=new T.Vector3(),qu=new T.Quaternion(),eu=new T.Euler(),v=V(),up=V(0,1,0);
      function item(shape,finish,ink,x,y,z,w,h,d,yaw=0,pitch=0,roll=0){
        const name=shape+' '+finish;
        let bin=sets.get(name);
        if(!bin){bin={shape,finish,pose:[],tints:[]};sets.set(name,bin);}
        if(yaw?.isQuaternion)qu.copy(yaw);else qu.setFromEuler(eu.set(pitch,yaw,roll,'YXZ'));
        mt.compose(pt.set(x,y,z),qu,sc.set(w,h,d));
        bin.pose.push(mt.clone());bin.tints.push(color(ink));
      }
      const block=(x,y,z,w,h,d,ink=black,key='grand',yaw=0,pitch=0,roll=0)=>item('box',key,ink,x,y,z,w,h,d,yaw,pitch,roll);
      const tube=(x,y,z,r,h,ink=brass,key='alloy',yaw=0,pitch=0,roll=0)=>item('cyl16',key,ink,x,y,z,r,h,r,yaw,pitch,roll);
      function beam(a,b,r,ink=brass,key='alloy',thin=false){
        v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const h=v.length();
        if(h<.0001)return;
        qu.setFromUnitVectors(up,v.normalize());
        item(thin?'cyl6':'cyl12',key,ink,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r,h,r,qu);
      }
      const spot=(x,y,z,a,b,c,ink=glint,key='alloy')=>item('ball',key,ink,x,y,z,a,b,c);
      const shade=(x,z,w,d,y=.007,density=.84)=>item('shade','ao',tint('#585552',1-density),x,y,z,w,1,d);
      function finish(){
        for(const b of sets.values()){
          const src=geo(b.shape);
          if(!src.attributes.color)src.setAttribute('color',new T.BufferAttribute(new Float32Array(src.attributes.position.count*3).fill(1),3));
          const mesh=new T.InstancedMesh(src,mat[b.finish],b.pose.length);
          mesh.name='舞台 · '+b.finish;mesh.castShadow=b.finish!=='ao';mesh.receiveShadow=mesh.castShadow;
          if(b.finish==='ao')mesh.renderOrder=2;
          for(let j=0;j<b.pose.length;j++){
            mesh.setMatrixAt(j,b.pose[j]);mesh.setColorAt(j,b.tints[j]);
          }
          holder.add(mesh);
        }
        sets.clear();
      }
      return {item,block,beam,tube,spot,shade,finish};
    }
    function plate(parent,contour,y,h,ink,key='grand',bevel=.002,holes=[]){
      const shape=new T.Shape(contour.map(([x,z])=>new T.Vector2(x,-z)));
      for(const outline of holes){
        if('radius'in outline){
          const p=new T.Path();p.absellipse(outline.x,-outline.z,outline.radius,outline.radius,0,TAU,false);shape.holes.push(p);
        }else shape.holes.push(new T.Path(outline.map(([x,z])=>new T.Vector2(x,-z))));
      }
      const g=new T.ExtrudeGeometry(shape,{depth:h,steps:1,bevelSegments:2,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,curveSegments:9});
      g.rotateX(-PI*.5);
      const rgb=color(ink),data=new Float32Array(3*g.attributes.position.count);
      for(let j=0;j<data.length;j+=3){data[j]=rgb.r;data[j+1]=rgb.g;data[j+2]=rgb.b;}
      g.setAttribute('color',new T.BufferAttribute(data,3));
      const o=new T.Mesh(g,mat[key]);o.position.y=y;parent.add(o);o.name='三角钢琴 · 弧面';o.castShadow=o.receiveShadow=true;
      return o;
    }
    const cart=new T.Group();rig.add(cart);
    const A=hardware(piano),W=hardware(lid),K=hardware(rack),G=hardware(cart);
    const {block:b,tube:t,beam:r,spot:ball,shade:shadow}=A;
    function contour(){
      const p=new T.Path();
      p.moveTo(-.771,.404);p.lineTo(-.771,-1.457);
      p.bezierCurveTo(-.77,-1.842,-.705,-1.956,-.347,-1.986);
      p.bezierCurveTo(.065,-2.015,.208,-1.729,.296,-1.333);
      p.bezierCurveTo(.391,-.918,.365,-.669,.567,-.505);
      p.bezierCurveTo(.771,-.354,.771,-.236,.771,-.031);
      p.lineTo(.771,.404);p.lineTo(.661,.5);p.lineTo(-.666,.5);
      return p.getPoints(16).map(p=>[p.x,p.y]);
    }
    const shell=contour();
    function inside(sx,sz,shift=0){return shell.map(([x,z])=>[x*sx+shift,(z+.715)*sz-.715]);}
    // A layered bent rim surrounds a spruce soundboard. Cut the centre out
    // instead of scaling a solid top so the struts and strings stay exposed.
    plate(piano,shell,.64,.048,ebony,'grand',.005);
    plate(piano,shell,.693,.29,black,'grand',.004,[inside(.935,.955)]);
    plate(piano,inside(.938,.96),.686,.281,'#835433','grand',.003,[inside(.895,.925)]);
    plate(piano,inside(.996,.998),.988,.012,rim,'grand',.002,[inside(.889,.919)]);
    plate(piano,inside(.9,.93),.724,.019,'#c58c50','ivories',.002);
    plate(piano,inside(.879,.912),.75,.014,'#cb9e59','alloy',.002,
      [inside(.792,.829)]);
    for(const z of [.199,-.338,-.898,-1.401]){
      const w=z< -1.26?.89:z<-.84?1.007:z<-.21?1.236:1.369;
      b(-.726+w*.5,.615,z,w,.069,.083,'#251b18');
    }
    // The large hinged cover and the folded front panel rest on separate
    // brass hinges. Three cylinder legs run along the straight bass side.
    const hingeX=-.77,hingeY=1.018;
    lid.position.set(hingeX,hingeY,0);
    const cover=shell.map(([x,z])=>[x*1.013-hingeX,(z+.715)*1.011-.715]);
    plate(lid,cover,0,.023,'#151519','grand',.005);
    plate(lid,cover.map(([x,z])=>[(x-.67)*.992+.67,(z+.739)*.995-.739]),-.003,.002,'#533522','alloy',.0006);
    plate(lid,cover.map(([x,z])=>[(x-.67)*.983+.67,(z+.739)*.987-.739]),-.006,.005,'#3c3029','grand',.001);
    W.block(.77,.044,.301,1.548,.026,.396,black);
    for(const x of [.147,.706,1.347]){
      W.tube(x,.035,.495,.005,.127,brass,'alloy',0,0,PI*.5);
      for(const dx of [-.045,.045])W.block(x+dx,.024,.479,.028,.003,.033,brass,'alloy');
    }
    for(const z of [.267,-.441,-1.337]){
      r([-.782,1.018,z-.077],[-.782,1.018,z+.077],.008,glint);
      b(-.775,.975,z,.009,.053,.127,brass,'alloy');
      for(const dz of [-.043,.043])ball(-.781,.975,z+dz,.003,.006,.006,'#edc57d');
      W.block(.017,-.009,z,.038,.003,.131,brass,'alloy');
    }
    // Front cheek blocks, key bed, raised fallboard and red felt strip.
    b(0,.666,.571,1.552,.058,.377,black);
    b(0,.634,.585,1.538,.014,.326,ebony);
    b(0,.696,.618,1.338,.009,.258,'#6b3520');
    b(0,.702,.749,1.346,.018,.016,'#2f211d');
    b(0,.704,.754,1.326,.004,.009,brass,'alloy');
    for(const side of [-1,1]){
      const facing=side>0?.726:-.726;
      const cheek=new T.Group();cheek.rotation.z=-PI*.5;piano.add(cheek);
      const profile=[[-.692,.396],[-.692,.75]];
      for(let j=24;j>=0;j--){
        const v=j/24;
        profile.push([-.865-.103*Math.pow(1-v,1.83),.396+v*.354]);
      }
      plate(cheek,profile,facing-.042,.084,black,'grand',.002);
      b(side*.658,.725,.63,.054,.064,.22,rim);
      b(side*.625,.729,.634,.007,.043,.199,'#866a48','alloy');
      b(side*.669,.748,.53,.011,.122,.012,brass,'alloy');
      t(side*.661,.765,.673,.004,.007,glint);
    }
    b(0,.873,.452,1.354,.222,.031,black,'grand',0,-.117);
    b(0,.779,.517,1.337,.016,.011,'#9c2731','linenMusic');
    b(0,.777,.507,1.341,.009,.017,'#263033');
    b(0,.79,.513,1.339,.007,.013,brass,'alloy');
    for(const s of [-1,1])t(s*.313,.809,.498,.009,.553,'#986935','alloy',0,0,PI*.5);
    // Unbranded decorative fan above the key slip.
    for(let j=-3;j<=3;j++)r([j*.0028,.857,.482],[j*.008,.879-Math.abs(j)*.003,.479],.00121,glint,'alloy',true);
    b(0,.852,.481,.044,.002,.002,brass,'alloy');
    // Cast plate, pin block, sectional braces, bridge and a full set of
    // treble trichords, bichords and wound bass strings. No recorded score.
    b(0,.814,.242,1.297,.061,.232,'#c39142','alloy');
    b(0,.852,.147,1.298,.021,.025,'#873423','linenMusic');
    b(0,.873,.109,1.306,.015,.018,brass,'alloy');
    b(-.566,.824,-.482,.064,.101,1.613,'#bd8c38','alloy');
    const limits=[[-.62,-.28,-1.785],[-.356,-.142,-1.618],[-.017,.081,-1.253],[.321,.233,-.847],[.579,.54,-.308]];
    for(const [x,q,z] of limits){
      const y=.886;
      r([x,y,.278],[q,.853,z],.021,'#bd843a');
      r([x+.008,y+.015,.276],[q+.008,.873,z],.005,'#e8bd7b');
      t(x,.905,.227,.028,.015,brass);t(x,.921,.227,.014,.017,'#896237');
      t(q,.866,z,.033,.034,brass);
    }
    for(let j=0;j<11;j++){
      const x=(j-5)*.108;
      t(x,.851,.327,.013,.014,'#9f7849');t(x,.861,.327,.007,.012,'#b6b3a7');
    }
    const tailAt=i=>{
      const p=i/87;
      if(i<25)return [-.352+.52*i/24,-1.793+.259*i/24];
      return [-.597+1.097*(i-25)/62,-1.513+1.394*Math.pow((i-25)/62,1.347)];
    };
    let prev=null;
    for(let i=0;i<88;i++){
      const x=(i-43.5)*.01377,bass=i<25,[tx,tz]=tailAt(i),height=bass?.902:.859;
      const n=i<9?1:i<25?2:3;
      if(prev&&i!==25){
        const [u,v]=prev;
        r([u,height-.044,v+.064],[tx,height-.044,tz+.064],.024,'#804722','inside');
        r([u,height-.018,v+.064],[tx,height-.018,tz+.064],.006,'#e6ba6d');
      }
      prev=[tx,tz];
      for(let k=0;k<n;k++){
        const a=(k-(n-1)*.5)*.00323,z=.176+((k+i)%3)*.0224,u=x+a,v=tx+a;
        const col=bass?k===0?'#c88c4c':'#af7037':k===1?'#c7bd9b':'#c0b6a1';
        r([u,height,z],[v,height-.015,tz],bass?.00115:.00051,col,'alloy',true);
        A.item('cyl6','alloy','#aaa08c',u,height-.013,z,.0029,.046,.0029);
        A.item('cyl6','alloy','#a67840',v,height-.027,tz,.0026,.031,.0026);
      }
      if(i<67){
        b(x,.926,.041+(i%2)*.009,.011,.018,.063,'#262423','grand');
        b(x,.914,.041+(i%2)*.009,.009,.016,.058,'#e2cda6','linenMusic');
      }
    }
    b(0,.891,.074,1.289,.012,.013,'#88302c','linenMusic');
    // Two long brass runners under the piano desk, angled for a performer.
    rack.position.set(0,.997,.372);
    rack.rotation.x=-.243;
    K.block(0,.011,0,.825,.027,.078,rim);
    K.block(0,.018,.036,.812,.022,.013,'#3f3430');
    K.block(0,.036,-.008,.778,.037,.023,ebony);
    K.block(0,.252,-.008,.723,.038,.023,black);
    for(let i=-4;i<=4;i++){
      K.block(i*.089,.149,-.008,i===0?.05:.029,.225,.024,black);
      if(i%2===0)K.block(i*.089,.154,.005,.001,.207,.003,'#996a3e','alloy');
    }
    for(const side of [-1,1]){
      const x=.318*side;
      K.tube(x,.027,.019,.008,.031,glint,'alloy',0,0,PI*.5);
      K.beam([x,.207,-.017],[x,.021,-.139],.005,'#917446');
      t(.503*side,.977,.362,.008,.216,'#996337','alloy',PI*.5,0,PI*.5);
    }
    // Octagonal legs, paired casters, keybed clips, pedal lyre and braces.
    function caster(u,v,w,h){
      shadow(u,v,.358,.286,.009);
      shadow(u,v,.162,.117,.009,.94);
      const g=.725*w;
      b(u,h-.041,v,w,.11,w,black);
      t(u,h-.098,v,g,.015,brass);
      b(u,.13,v,.088,.08,.088,rim);
      b(u,.095,v,.09,.021,.09,brass,'alloy');
      const L=h-.215;
      for(let j=0;j<4;j++){
        const d=.068+j*.008;
        b(u,.144+L*(j+.5)/4,v,d,L*.251,d,black);
      }
      t(u,.107,v,.046,.023,'#896738');t(u,.126,v,.044,.008,glint);
      t(u,.072,v,.026,.032,brass);
      for(const s of [-1,1]){
        b(u+s*.014,.052,v,.005,.037,.043,'#73552f','alloy');
        t(u+s*.029,.032,v,.032,.021,'#302821','grand',0,0,PI*.5);
        t(u+s*.041,.032,v,.021,.005,glint,'alloy',0,0,PI*.5);
      }
      t(u,.032,v,.007,.098,'#966f39','alloy',0,0,PI*.5);
    }
    for(const sign of [-1,1])caster(sign*.659,.408,.135,.634);
    caster(-.383,-1.569,.147,.626);
    b(0,.582,.456,.306,.069,.118,rim);
    b(0,.112,.492,.282,.079,.169,black);
    b(0,.085,.496,.297,.019,.194,rim);
    for(const side of [-1,1]){
      b(side*.103,.349,.465,.034,.446,.052,black);
      r([side*.1,.156,.448],[side*.2,.61,-.05],.008,'#b9905a');
      b(side*.093,.153,.482,.049,.014,.094,brass,'alloy');
      b(side*.098,.532,.443,.039,.009,.092,brass,'alloy');
    }
    for(let i=-1;i<=1;i++){
      r([i*.054,.14,.484],[i*.054,.613,.48],.004,glint);
      r([i*.054,.113,.487],[i*.059,.068,.637],.014,'#c28d44');
      ball(i*.059,.064,.653,.022,.011,.049,'#dbb567');
    }
    shadow(0,.591,.631,.443);shadow(-.061,-.317,2.89,3.986,.005,.69);
    shadow(.062,.154,2.413,1.657,.008,.71);
    shadow(-.251,-1.342,1.313,1.353,.009,.72);
    // Upholstered duet bench with recessed buttons, crank and individual feet.
    const benchZ=1.201;
    b(0,.416,benchZ,.755,.086,.359,ebony);
    b(0,.463,benchZ,.763,.038,.359,'#261d21','linenMusic');
    for(let j=0;j<5;j++)for(let i=0;i<3;i++){
      const dx=(j-2)*.149,dz=(i-1)*.111;
      ball(dx,.467,benchZ+dz,.093,.046,.076,'#362c30','linenMusic');
      if(j<4&&i<2)ball(dx+.074,.489,benchZ+dz+.055,.008,.006,.008,'#191517','grand');
    }
    shadow(0,benchZ,1.322,.773);
    for(const i of [-1,1]){
      t(i*.398,.416,benchZ,.024,.046,'#332627','grand',0,0,PI*.5);
      t(i*.423,.416,benchZ,.015,.007,brass,'alloy',0,0,PI*.5);
      for(const j of [-1,1]){
        const x=i*.32,z=benchZ+j*.129;
        b(x,.198,z,.051,.389,.051,black);
        b(x,.026,z,.054,.026,.054,brass,'alloy');
        b(x,.009,z,.052,.013,.052,'#332f29','inside');
        shadow(x,z,.185,.17);
      }
    }
    // Two chamber music positions. The folios are intentionally blank.
    const desks=[];
    for(const [i,turn] of [[2.984,-.35],[4.416,-.581]]){
      const zz=i<4?-.438:-.185;
      const stand=(x,y,z)=>to3(local(i,zz,turn,x,z),y);
      const put=(x,y,z,w,h,d,ink=black,key='metal',pitch=0)=>G.block(...stand(x,y,z),w,h,d,ink,key,turn,pitch);
      const wire=(a,b,r,col=black)=>G.beam(stand(...a),stand(...b),r,col,'metal');
      const chair=stand(0,.449,-.37);desks.push([chair,turn]);
      G.item('velvetSeat','linenMusic','#752234',...stand(0,.43,-.37),1,1,1,turn);
      put(0,.399,-.37,.461,.027,.406);
      G.item('velvetBack','linenMusic','#772633',...stand(0,.712,-.571),1,1,1,turn,-.132);
      for(let j=0;j<16;j++){
        const x=q=>(q-8)*.028;
        const welt=q=>[x(q),.804-.015*(x(q)/.239)**6,-.583+.027*(x(q)/.239)**2];
        wire(welt(j),welt(j+1),.0021,'#8c4351');
      }
      for(const side of [-1,1]){
        wire([side*.215,.401,-.513],[side*.215,.784,-.586],.014);
        wire([side*.215,.389,-.532],[side*.236,.024,-.584],.013);
        wire([side*.215,.389,-.227],[side*.236,.024,-.178],.013);
        for(const z of [-.584,-.178])put(side*.236,.014,z,.039,.028,.038,'#312c2b');
      }
      const center=stand(0,0,.326);
      G.shade(center[0],center[2],.708,.586);G.shade(chair[0],chair[2],.889,.933);
      for(const side of [-1,1])for(const z of [-.584,-.178]){
        const pt=stand(side*.236,0,z);G.shade(pt[0],pt[2],.158,.137);
      }
      G.tube(...stand(0,.342,.326),.016,.528,'#363536','metal');
      G.tube(...stand(0,.749,.326),.009,.384,'#201f20','metal');
      for(let j=0;j<3;j++){
        const a=TAU*j/3;
        wire([0,.165,.326],[.246*Math.cos(a),.018,.326+.246*Math.sin(a)],.009);
      }
      put(.021,.58,.326,.058,.029,.041,'#353031');
      put(0,1.013,.318,.523,.309,.016,'#2d2829','metal',.303);
      put(0,.868,.226,.536,.013,.142,'#352c2d','metal',.303);
      for(const q of [-1,1]){
        put(q*.114,1.006,.3,.224,.267,.005,'#eddbb6','linenMusic',.303);
        put(q*.111,1.006,.294,.219,.264,.005,'#fff4dc','linenMusic',.303);
        wire([q*.224,.881,.249],[q*.191,.964,.266],.0026,'#a18e63');
      }
      put(0,.998,.292,.006,.254,.007,'#a99e86','linenMusic',.303);
    }
    A.finish();G.finish();W.finish();K.finish();
    // The rear of a white key is narrower where a black key fits. The
    // entire key pivots about one balance pin, preserving the spacing.
    const pitch=.02363,scale=52*pitch,keys=[],notes=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
    const whites=new T.InstancedMesh(geo('box'),mat.ivories,104);
    const sharps=new T.InstancedMesh(geo('box'),mat.grand,36);
    whites.name='白键 · 52';sharps.name='黑键 · 36';
    piano.add(whites,sharps);
    const isSharp=i=>[1,3,6,8,10].includes((i+21)%12);
    const R=new T.Matrix4(),Bp=V(),Bq=new T.Quaternion(),Bx=V(1,0,0),Bs=V();
    let white=0,sharp=0;
    function keyPose(key,angle,first=false){
      const {x,dark,index,z0}=key;
      function box(mesh,offset,x,y,z,w,h,d,col){
        const q=y-.734,v=z-z0;
        Bp.set(x,.734+q*Math.cos(angle)-v*Math.sin(angle),z0+q*Math.sin(angle)+v*Math.cos(angle));
        Bq.setFromAxisAngle(Bx,angle);
        R.compose(Bp,Bq,Bs.set(w,h,d));mesh.setMatrixAt(offset,R);
        if(first)mesh.setColorAt(offset,color(col));
      }
      if(dark)box(sharps,index,x,.7705,.5695,.013,.036,.108,ebony);
      else{
        const left=key.i>0&&isSharp(key.i-1)?.0071:0,right=key.i<87&&isSharp(key.i+1)?.0071:0;
        box(whites,2*index,x,.74,.675,pitch-.001,.027,.1,ivory);
        box(whites,2*index+1,x+(left-right)*.5,.74,.57,pitch-.001-left-right,.027,.11,ivory);
      }
    }
    for(let i=0;i<88;i++){
      const dark=isSharp(i),x=(white+(dark?0:.5))*pitch-scale/2;
      const index=dark?sharp++:white++,n=21+i;
      const key={i,index,dark,x,z0:.455,angle:0,velocity:0,hold:0,name:notes[n%12]+(Math.floor(n/12)-1)};
      keys.push(key);keyPose(key,0,true);
    }
    const pending=new Set(),inverse=new T.Matrix4(),ray=V(),eye=V();
    let cameraLast=null;
    function keyBelow(p){
      if(!cameraLast)return null;
      piano.updateWorldMatrix(true,false);
      inverse.copy(piano.matrixWorld).invert();
      eye.copy(cameraLast.position).applyMatrix4(inverse);
      ray.copy(p.lookDirection()).transformDirection(inverse);
      if(ray.y>-.03)return null;
      for(const dark of [true,false]){
        const dist=((dark?.788:.753)-eye.y)/ray.y;
        const x=eye.x+ray.x*dist,z=eye.z+ray.z*dist;
        if(dist<0||dist>2.23||z<.487||z>(dark?.624:.747)||Math.abs(x)>.628)continue;
        const v=keys.find(k=>k.dark===dark&&Math.abs(k.x-x)<(dark?.0073:.012));
        if(v)return v;
      }
      return null;
    }
    function hit(key) {
      key.hold=.137;key.velocity=1.81;pending.add(key);
      return key.name+' · 琴键回弹';
    }
    function tickKeys(dt){
      if(!pending.size)return;
      const n=Math.max(1,Math.ceil(dt*240)),h=dt/n;
      for(const key of pending){
        let angle=key.angle,v=key.velocity;
        const a=key.dark?.042:.037;
        for(let j=0;j<n;j++){
          key.hold-=h;
          v+=((key.hold>0?a:0)-angle)*h*2206-67*v*h;
          angle+=v*h;
          if(angle>a){v=0;angle=a;}
          if(angle<0){v=0;angle=0;}
        }
        if(key.hold<0&&angle<.00019&&Math.abs(v)<.021){angle=0;v=0;pending.delete(key);}
        key.angle=angle;key.velocity=v;
        keyPose(key,angle);
        (key.dark?sharps:whites).instanceMatrix.needsUpdate=true;
      }
    }
    for(const n of [-.38,0,.38]){
      const pt=stagePos(n,.771,.621);
      call(pt,'试按琴键',p=>hit(keyBelow(p)||keys[n<0?19:n>0?65:39]),2.22,
        {when:p=>deployed()&&!!p?.lookDirection&&!!keyBelow(p)});
    }
    // Lid prop. Its upper end slides along the underside as the lid turns,
    // solved from the intersection of that ray and a fixed-length rod.
    const under=V(),tip=V(),stem=V(),up=V(0,1,0),brace=V(.603,.942,-.251);
    const leg=new T.Mesh(geo('cyl16'),new T.MeshStandardMaterial({color:'#211819',metalness:.181,roughness:.276}));
    leg.name='琴盖支棍';piano.add(leg);leg.castShadow=leg.receiveShadow=true;
    function tilt(amount) {
      const u=amount*amount*(3-2*amount),angle=.448*u;
      lid.rotation.z=angle;
      const k=clamp((u-.305)/.695);
      rack.position.y=lerp(.852,.997,k);rack.rotation.x=lerp(PI*.5,-.243,k);
      under.set(Math.cos(angle),Math.sin(angle),0);
      tip.set(hingeX,hingeY-.009,brace.z);stem.copy(brace).sub(tip);
      const proj=stem.dot(under),length=.766;
      const distance=proj-Math.sqrt(Math.max(.00001,length*length-stem.lengthSq()+proj*proj));
      tip.addScaledVector(under,distance);
      leg.position.lerpVectors(brace,tip,.5);leg.scale.set(.012,length,.012);
      leg.quaternion.setFromUnitVectors(up,stem.copy(tip).sub(brace).normalize());
    }
    const moves=[];
    function solid(pivot,offset,size){
      const obj={pivot,offset,size,active:false};
      moves.push(obj);kinematics.push(obj);
    }
    solid(piano,[0,.75,.253],[1.542,.476,1.013]);
    solid(piano,[-.116,.759,-.551],[1.314,.454,.623]);
    solid(piano,[-.209,.761,-1.205],[1.096,.459,.698]);
    solid(piano,[-.291,.777,-1.747],[.938,.434,.388]);
    solid(lid,[.774,.023,-.029],[1.543,.063,1.023]);
    solid(lid,[.509,.019,-1.073],[1.026,.054,1.092]);
    for(const [x,z]of [[-.659,.408],[.659,.408],[-.383,-1.569]])solid(piano,[x,.294,z],[.098,.592,.098]);
    solid(piano,[0,.252,benchZ],[.774,.498,.374]);
    solid(piano,[0,.298,.473],[.241,.597,.144]);
    const recitals=[];
    for(const [chair,turn]of desks){
      const [x,,z]=chair;
      const pivot=new T.Group();cart.add(pivot);pivot.position.set(x,0,z);pivot.rotation.y=turn;
      solid(pivot,[0,.397,-.023],[.481,.788,.466]);
      solid(pivot,[0,.566,.689],[.518,1.122,.227]);
      const point=stageAt(px+x,.465,pz+z);
      recitals.push({point,label:'排练椅',bearing:PI-turn-musicYaw-yaw0});
    }
    recitals.push({point:stagePos(0,.512,benchZ),label:'琴凳',bearing:-py-musicYaw-yaw0});
    const seatScope=new T.Group();rig.add(seatScope);seatScope.name='室内乐排练';
    for(const {point,label,bearing} of recitals){
      const [x,y,z]=world(point);
      seating.push({x,y,z,a:bearing,label:'坐上'+label,scope:seatScope,when:deployed,role:'rehearsal',posture:{floorY:y-(label==='琴凳'?.512:.465)}});
    }
    // The scenery parks upstage of the first pair of legs. Follow a
    // straight route across the wing, then downstage between the screens.
    const duration=16.87,loadTime=6.42;
    let time=0,loading=false,open=false,amount=0;
    const ease=(x,r=.135)=>{
      x=clamp(x);
      if(x<r)return .5*x*x/(r*(1-r));
      if(x>1-r)return 1-.5*(1-x)*(1-x)/(r*(1-r));
      return (x-.5*r)/(1-r);
    };
    function position(snap=false){
      const u=ease(time/loadTime),v=ease((time-loadTime)/(11.78-loadTime));
      const c=ease((time-4.62)/(12.31-4.62)),w=ease((time-12.31)/(duration-12.31));
      const x=lerp(10.637,px,u),z=lerp(-9.458,pz,v);
      rig.position.fromArray(stageAt(x,0,z));
      cart.position.set(lerp(-13.57,px,c)-x,0,lerp(-9.155,pz,w)-z);
      tilt(amount);
      seatScope.visible=time>=duration&&loading;
      for(const k of moves){
        k.active=true;
        if(snap&&k.body){
          k.pivot.updateWorldMatrix(true,false);
          k.center.fromArray(k.offset).applyMatrix4(k.pivot.matrixWorld);
          k.pivot.getWorldQuaternion(k.rot);
          k.body.setTranslation(k.center,true);k.body.setRotation(k.rot,true);
        }
      }
    }
    function deploy(go,instant=false){
      loading=go;open=go;
      if(go||time>0)stageControl.target=1;
      if(instant){
        time=go?duration:0;amount=go?1:0;
        position(true);rig.visible=go;
      }
      return go?'钢琴和谱架从侧台移到台前':'钢琴和谱架返回侧台';
    }
    function lidSwitch(){
      open=!open;return open?'正在支起琴盖':'正在放下琴盖';
    }
    function manual(p){
      if(p?.seat?.scope===seatScope)return '先从琴凳或排练椅起身';
      return deploy(!loading);
    }
    rehearsal={deploy,lidSwitch,manual,get ready(){return loading&&time===duration;},
      get moving(){return time!==(loading?duration:0);},get request(){return loading;},
      get state(){return {time,opened:amount,keys:pending.size,position:rig.position.toArray()};}};
    call(stagePos(.698,.957,-.279),()=>open?'放下琴盖':'支起琴盖',lidSwitch,2.044,{when:deployed});
    call(stagePos(-.55,.962,.109),()=>open?'放下琴盖':'支起琴盖',lidSwitch,2.044,{when:deployed});
    animations.push((dt,elapsed,camera)=>{
      cameraLast=camera;
      const h=clamp(dt,0,.1);
      if(pending.size)tickKeys(h);
      const last=time,angle=amount;
      if(loading){
        if(time<loadTime||stageControl.fraction>.692)time=Math.min(duration,time+h);
        if(time>=duration)amount=clamp(amount+(open?1:-1)*h/1.633);
      }else if(amount>0)amount=Math.max(0,amount-h/1.62);
      else if(stageControl.fraction>.692||time<=loadTime)time=Math.max(0,time-h);
      if(time!==last||angle!==amount)position();
      if(time===0){
        const [x,y,z]=localCamera(camera),[a,b]=mxz(x,z);
        rig.visible=Math.abs(Math.abs(a)-10.3)<6.97&&Math.abs(b+9.458)<7.821&&y<8;
      }else rig.visible=true;
    });
    position();rig.visible=false;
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

  const ballroomTop=11.172,ballroomHeight=ballroomTop-F2;
  const whiteOak='#e1c99f',meetingPanel='#f5eadb',ballTrim='#aa8860',navy='#173273';
  const chambers=[
    {x:390,a:288,b:491,stage:128,deckWidth:10.148,label:'西厅',id:'west'},
    {x:612,a:491,b:733,stage:150,deckWidth:11.353,label:'中厅',id:'center'},
    {x:835,a:733,b:936,stage:128,deckWidth:10.142,label:'东厅',id:'east'}
  ];
  function wainscot(a,b,y0,h,{reverse=false,count=Math.ceil(len(a,b)/1.283),col='#efdcd1',w=.152}={}){
    const n=left(unit(a,b)),sign=reverse?-1:1;
    const p=(i,s)=>offset(mix2(a,b,i/count),n,s*sign);
    const base=y0;
    strip(p(0,w/2),p(count,w/2),base+.02,base+.126,.033,'metal',ballTrim);
    for(const v of [.729,1.141,h-1.208,h-.865]){
      strip(p(0,w/2+.014),p(count,w/2+.014),base+v,base+v+.048,.037,'inside',meetingPanel);
    }
    for(let i=0;i<count;i++){
      const A=p(i+.107,w*.5+.017),B=p(i+.893,w*.5+.017);
      sheet(A,B,base+1.229,base+h-1.245,'cloth',tint(col,rand(.935,1.021)),null,[.84,.824,1,.98]);
      for(const p of [A,B])box(p[0],base+h*.5,p[1],.046,h-2.384,.043,'pearl',snow,rot(a,b));
      for(const t of [1.214,h-1.223])strip(A,B,base+t,base+t+.037,.034,'inside',snow);
    }
    for(let i=0;i<=count;i++){
      const A=p(i,w/2+.006);
      box(A[0],base+h*.5,A[1],.017,h-.14,.026,'metal','#cebea9',rot(a,b));
    }
    strip(p(0,w*.5+.143),p(count,w*.5+.143),base+h-.823,base+h-.684,.293,'inside',pearl);
    strip(p(0,w*.5+.193),p(count,w*.5+.193),base+h-.679,base+h-.63,.119,'cove','#fce4db');
  }
  function roomShell(){
    const west=X(288),east=X(936),front=Z(86),rear=Z(462),k=ballroomTop;
    const hallBoundary=rect(west,front,east,rear);
    tilePolygon(hallBoundary,'jacquard','#d1c4b8',F2,.011);
    const frontDoors=[309,515,710,915],rearDoors=[315,465,587,631,755,911];
    const y0=F2,y1=F4-.211;
    wallGap([west,front],[east,front],y0,y1,.207,'inside',meetingPanel,frontDoors.map(u=>[(u-288)*s0,2.026,2.83]),'#997d59');
    wallGap([west,rear],[east,rear],y0,y1,.237,'oak',whiteOak,rearDoors.map(u=>[(u-288)*s0,2.693,3.021]),'#997d59');
    for(const u of frontDoors)portal(d2(u,86),y0,0,2.021,2.827,{side:-1,sign:true,doorCol:'#dabf9b',col:'#a78562'});
    for(const [j,u] of rearDoors.entries()){
      const p=d2(u,462),yaw=0,room=chambers[j>>1];
      portal(p,F2,0,2.691,3.019,{side:1,sign:true,swing:-1,col:'#a17b57',doorCol:'#d7b584'});
      const r=offset(p,[0,1],.223);
      callout(r,y0+3.35,0,'会议厅 · '+room.label,'CONVENTION HALL',1.976,.412,'#9f7b53');
      for(const v of [-1,1]) {
        box(p[0]+v*1.559,F2+3.39,p[1]+.108,.338,6.638,.284,'proscenium','#e4c294');
        box(p[0]+v*1.442,F2+3.365,p[1]+.243,.035,6.584,.037,'metal',ballTrim);
        const k=local(...p,0,v*1.522,.29);
        box(k[0],F2+5.569,k[1],.051,1.496,.026,'cove','#ffe7b9');
      }
      strip(local(...p,0,-1.376,.129),local(...p,0,1.376,.129),y0+3.605,k-.33,.094,'proscenium','#dab383');
    }
    for(const [a,b] of [[[west,rear],[west,front]],[[east,front],[east,rear]]]){
      wall(a,b,y0,y1,.214,'inside',meetingPanel);
      wainscot(a,b,y0,k-y0,{w:.214});
    }
    // Foyer-facing feature wall and the clerestory above each door.
    for(const [i,j] of [[288,293],[337,443],[487,565],[653,733],[777,889],[933,936]]){
      if((j-i)<14)continue;
      const a=d2(i,465),b=d2(j,465),n=Math.max(2,Math.round(len(a,b)/1.295));
      wall(a,b,y0,12.59,.082,'clad','#e7d8c2',false,{gain:[.82,.82,.98,.98]});
      for(let q=0;q<=n;q++){
        const t=mix2(a,b,q/n);
        const c=offset(t,[0,1],.079);
        box(c[0],(12.59+y0)*.5,c[1],.047,12.59-y0,.13,'proscenium','#d6ae79');
        if(q===0||q===n)box(c[0],(12.59+y0)*.5,c[1]+.096,.035,12.59-y0,.046,'cove','#ffdeac');
      }
    }
    for(const [j,u]of [282,409,540,684,814,942].entries()){
      const p=d2(u,462);
      const w=1.144;
      box(p[0],(F2+11.23)*.5,p[1]+.234,w,11.23-F2,.582,'clad','#e7d4b7');
      box(p[0],F2+.113,p[1]+.239,w+.026,.229,.611,'metal','#9c8364');
    }
    flat(hallBoundary,ballroomTop+.132,'inside','#dfddd6',[],false,true);
    for(const x of [491,733]){
      const a=d2(x,86),b=d2(x,462);
      strip(a,b,k-.097,k+.052,.341,'inside',pearl);
      strip(a,b,k-.101,k-.088,.181,'metal','#69635d');
    }
  }
  function cofferCeiling(room){
    const w=(room.b-room.a)*s0,mid=X((room.b+room.a)*.5),start=Z(86)+.987,end=Z(462)-.98;
    const y=ballroomTop-.128;
    const length=end-start,lamps=[-.271,0,.271];
    for(let j=0;j<8;j++){
      const d=length/8,z=start+(j+.5)*d;
      const W=w-1.346,V=d-.161;
      box(mid,y+.151,z,W,.206,V,'inside','#f4efe9');
      for(const s of [-1,1]){
        box(mid+s*(W/2-.112),y-.031,z,.181,.223,V,'inside','#fcf8f2');
        box(mid+s*(W/2-.259),y+.021,z,.092,.036,V-.312,'cove','#fff5e7');
        box(mid,y-.031,z+s*(V/2-.093),W-.088,.22,.19,'inside','#f9f7ee');
        box(mid,y+.029,z+s*(V/2-.225),W-.43,.042,.068,'cove','#fff2dd');
        box(mid+s*(W/2-2.114),y-.006,z,.165,.136,V-.387,'inside','#f8f5ee');
        box(mid+s*(W/2-2.341),y-.016,z,.088,.119,V-.457,'inside','#f0efea');
        box(mid+s*(W/2-2.259),y-.026,z,.067,.063,V-.4,'cove','#fff9dc');
        box(mid,y-.011,z+s*(V/2-.437),W-.761,.123,.089,'inside','#faf3ef');
      }
      for(const v of [-.403,-.248,-.121,0,.121,.248,.403]){
        const p=mid+v*w;
        cylinder(p,y+.033,z,.097,.032,'metal','#846d5b',false,12);
        cylinder(p,y+.011,z,.071,.025,'light','#fff1de',false,12);
      }
      if(j%2===1){
        vents([mid-W*.213,z+.376],[mid+W*.211,z+.376],y+.038,.137);
      }
    }
    for(const s of [-1,1]){
      box(mid+s*(w/2-.356),y-.189,(start+end)*.5,.366,.29,length+.77,'inside',pearl);
      box(mid+s*(w/2-.57),y-.211,(start+end)*.5,.074,.04,length+.83,'cove','#fff1dc');
    }
  }
  function conferenceStage(room,deck) {
    const x=X(room.x),z=Z(room.stage),w=room.deckWidth,y=F2+.432,back=Z(88)+.072;
    const stage=rect(x-w/2,back,x+w/2,z);
    slab(stage,y,y-F2,'carpet','#18559f','inside','#9f9381',[],true,'carpet','#123777');
    const screenW=Math.min(9.025,w-.986),screenH=4.793,h=F2+3.354;
    const edge=[x-w*.5,back],end=[x+w*.5,back];
    wall(edge,end,F2,ballroomTop,.174,'inside','#cb8255');
    for(let i=0;i<7;i++){
      const xx=x-w*.5+w/6*i;
      box(xx,(F2+ballroomTop)/2,back+.108,.015,ballroomHeight,.031,'metal','#996142');
    }
    for(let i=1;i<=7;i++){
      const hh=F2+ballroomHeight*i/7;
      strip([x-w/2,back+.101],[x+w/2,back+.101],hh-.007,hh+.007,.021,'metal','#9c644b');
    }
    ledWall([x,back+.352],h,0,screenW,screenH,deck);
    for(const side of [-1,1]){
      const c=x+side*(w/2-.746);
      walkBand([c,z+.995],[c,z],F2+.011,y,1.307,{treads:3,rails:0,col:'#2850a4',key:'carpet',edgeKey:'carpet',edgeCol:'#143364'});
      for(let r=0;r<3;r++)box(c,y-.427+(r+1)*.142,z+.997-r*.334,1.312,.018,.024,'metal','#d4b783');
      for(let i=0;i<5;i++){
        box(x+side*(w*.5-.21),y+3.925-i*.183,back+.327,.43,.184,.33,'metal','#342b27',0,false,.053*i);
      }
      box(x+side*2.137,y+.112,z-.087,.671,.257,.308,'metal','#343337',0,true,-.217);
    }
    lectern([x-w*.285,z-1.352],y,0,deck,'blue');
    strip([x-w/2,z],[x+w/2,z],y-.023,y+.002,.037,'metal','#ad8e6d');
    for(let j=0;j<5;j++){
      const c=lerp(x-w*.42,x+w*.42,j/4);
      spot(c,ballroomTop-.262,back+.634,.171);
    }
  }
  function ballroomChair(x,y,z,number,section){
    const p=[x,z],col=tint('#716462',rand(.81,1.02)),d=rand(-.036,.032);
    stamp('seat','cloth',col,x,y+.424,z,.446,.088,.436,d);
    const a=local(x,z,d,0,.203);
    stamp('back','cloth',col,a[0],y+.675,a[1],.436,.058,.457,d,-PI*.5+.105);
    box(x,y+.366,z,.426,.034,.419,'metal','#887960',d);
    for(const side of [-1,1]){
      const q=local(...p,d,side*.186,.159);
      box(q[0],y+.443,q[1],.024,.858,.024,'metal','#b19879',d,false,.099);
      const f=local(...p,d,side*.184,-.173);
      box(f[0],y+.182,f[1],.024,.37,.024,'metal','#ac9577',d);
    }
    shadow(x,y,z,.763,.876,d,.791);
    seatMarker(x,y+.458,z,d,section+' · '+number,y);
  }
  function waters(x,y,z,closeup=false){
    const col=pick(['#65aaa2','#4484ad','#93b4b9']),j=closeup?10:7;
    cylinder(x,y+.082,z,.034,.166,'bluepane','#a7bec2',false,j);
    cylinder(x,y+.103,z,.0348,.058,'inside',col,false,j);
    cylinder(x,y+.183,z,.022,.047,'metal','#dadcdb',false,j);
    cylinder(x,y+.219,z,.016,.031,'inside','#c1d1e2',false,j);
  }
  function navyTable(x,y,z,w,frontRow,center=false){
    const d=.486,h=.747,limit=z+d/2;
    postures.rectangle(x,z,0,w,d,y+.686,y+.754);
    const color=tint(navy,rand(.852,1.11));
    box(x,y+h-.027,z,w,.068,d,'velvet',color);
    for(const s of [-1,1]){
      const l=x+s*(w/2-.049);
      box(l,y+.358,z,.055,.711,d-.041,'inside',color);
      box(l,y+.035,z,.073,.043,d-.027,'metal','#75644f');
    }
    const n=Math.round(w/.041);
    const point=(k,top)=>[x+(k/n-.5)*w,y+(top?h:.023+.008*Math.abs(Math.cos(k*.76))),z-d*.481-.014*Math.sin(k*1.434+.12)*(top?.516:1)];
    for(let i=0;i<n;i++){
      const g=.836+.114*Math.cos(i*1.434),k=.836+.114*Math.cos((i+1)*1.434);
      quad('velvet',color,point(i,false),point(i+1,false),point(i+1,true),point(i,true),[[i*.04,0],[(i+1)*.04,0],[(i+1)*.04,h],[i*.04,h]],[g*.68,k*.68,k,g]);
    }
    collider(x,y+.362,z,w-.009,.73,d-.014);
    shadow(x,y,z,w*1.213,d*2.534,0,.78);
    for(let j=0;j<Math.round(w/.547);j++){
      const p=x-w/2+.241+j*.548;
      if(frontRow||random()<.472)waters(p+.119,y+h+.014,z-.093);
      if(frontRow||random()<.2){
        box(p-.047,y+h+.016,z+.018,.176,.018,.224,'paper','#d7e2e4',rand(-.18,.18));
        if(frontRow)box(p,y+h+.039,z+.063,.118,.012,.017,'metal','#3e2f2b',.01);
      }
      if(frontRow&&j%2===1){
        box(p-.015,y+h+.096,z-.161,.28,.145,.018,'paper','#eee1ce',0,false,.36);
        box(p-.015,y+h+.093,z-.105,.28,.142,.018,'paper','#dfcbad',0,false,-.36);
      }
    }
  }
  function conferenceSeating(room) {
    const center=X(room.x),base=F2+.016;
    for(let row=0;row<15;row++){
      let idx=0;
      const z=Z(190+row*15.947);
      for(let bank=-1;bank<=1;bank++){
        const x=center+bank*(room.id==='center'?4.536:4.273);
        const n=row<14?6:bank===0&&room.id==='west'?4:5;
        const w=n*.535,pitch=.535;
        const cloth=row<5;
        if(cloth)navyTable(x,base,z-.497,w+.037,row===0,bank===0);
        for(let j=0;j<n;j++){
          const u=x+(j-(n-1)/2)*pitch;
          ballroomChair(u,base,z,(row+1)+' 排 '+(++idx)+' 座',room.label);
        }
        collider(x,base+.416,z,w-.018,.819,.398);
      }
    }
  }
  function congress(){
    roomShell();
    for(const room of chambers){
      const deck=classroomDeck(room.id);
      conferenceStage(room,deck);cofferCeiling(room);
      inZone('delegates',()=>conferenceSeating(room));
    }
    dividingWalls();
  }

  function dividingWalls(){
    const half=12,N=2*half,H=ballroomHeight-.151,lo=Z(86)+.142,hi=Z(462)-.183,pitch=(hi-lo)/N;
    const pieces=[
      [0,H/2,0,pitch-.012,H-.058,.117,'#efe4dc'],
      [0,.095,0,pitch-.014,.172,.141,'#b79a7c'],
      [0,H-.071,0,pitch-.014,.129,.154,'#cdb6a1'],
      [0,H/2,0,pitch-.201,H-2.375,.141,'#e6c9bf']
    ];
    for(const s of [-1,1]){
      pieces.push([s*(pitch/2-.021),H*.5,0,.028,H,.128,'#bca693']);
      pieces.push([s*(pitch/2-.104),H*.5,0,.047,H-2.287,.156,'#fff6ed']);
      for(const h of [H/2+s*(H/2-1.145),H/2+s*(H/2-.811)])pieces.push([0,h,0,pitch-.017,.044,.16,'#fff6ed']);
    }
    const g=protoGeo('box'),total=2*N*pieces.length;
    const panels=new T.InstancedMesh(g,mat.inside,total);
    panels.name='会议厅 · 滑动隔音屏风';panels.instanceMatrix.setUsage(T.DynamicDrawUsage);
    panels.frustumCulled=false;panels.castShadow=false;panels.receiveShadow=true;
    getZone('congress').add(panels);
    const Q=new T.Matrix4(),R=new T.Matrix4();
    const links=[];
    function pose(link,dirty){
      const angle=1.498*link.amount,d=pitch*Math.cos(angle),span=pitch*Math.sin(angle),x=link.x;
      for(let j=0;j<N;j++){
        const south=j>=half,sign=south?-1:1,i=south?N-1-j:j;
        const center=(south?hi:lo)+sign*(i+.5)*d;
        const u=x+link.s*span*.5;
        const yaw=-Math.atan2(sign*d,link.s*(i%2?-1:1)*span);
        const k=link.parts[j],pivot=k.pivot;
        pivot.position.set(u,F2+.023,center);
        pivot.rotation.y=yaw;pivot.updateMatrix();
        if(dirty)k.active=true;
        for(let b=0;b<pieces.length;b++){
          const [dx,dy,dz,w,h,t,c]=pieces[b];
          const ix=link.index*N*pieces.length+j*pieces.length+b;
          R.makeScale(w,h,t);R.setPosition(dx,dy,dz);
          Q.multiplyMatrices(pivot.matrix,R);panels.setMatrixAt(ix,Q);
          if(!dirty)panels.setColorAt(ix,color(c));
        }
      }
      panels.instanceMatrix.needsUpdate=true;
    }
    for(const [index,draw]of [491,733].entries()){
      const x=X(draw),left=index===0,s=left?1:-1,lab=left?'西厅':'东厅';
      const parts=[],link={index,amount:0,target:0,parts,s,x,lab};links.push(link);
      for(let j=0;j<N;j++){
        const pivot=new T.Group();getZone('congress').add(pivot);
        const obj={pivot,size:[pitch-.01,H-.064,.151],offset:[0,H/2,0],active:false};
        kinematics.push(obj);parts.push(obj);
      }
      pose(link,false);
      function toggle(){
        link.target=1-link.target;
        return link.target?lab+'与中厅之间的隔断正在收拢':lab+'与中厅之间的隔断正在展开';
      }
      function plate(z,side,dx=0){
        const px=x+dx;
        box(px,F2+1.27,z,.378,.545,.075,'metal','#796e65');
        box(px,F2+1.424,z+side*.047,.317,.145,.029,'metal','#382c25');
        textAt(lab+'隔断',px,F2+1.428,z+side*.066,.285,.088,side>0?0:PI,'#f2e3be',{px:42});
        box(px,F2+1.215,z+side*.066,.151,.157,.086,'light','#e9bb66');
        call([px,F2+1.261,z+side*.131],()=> (link.target?'展开':'收起')+lab+'隔断',toggle,2.13);
      }
      plate(Z(468),1,s*.537);
      plate(hi-.085,-1,s*1.659);
      plate(lo+.047,1,s*1.664);
    }
    group.userData.partitions=links;
    animations.push((dt,elapsed,camera)=>{
      for(const link of links){
        if(link.amount===link.target)continue;
        const [x,y,z]=localCamera(camera);
        const close=y>F2-.1&&y<ballroomTop+.1&&z>lo-.32&&z<hi+.32;
        const toward=(x-link.x)*link.s;
        if(close&&toward>-.38&&toward<pitch+.379) {
          const path=Math.min(z-lo,hi-z),max=half*pitch*Math.cos(link.amount*1.498);
          if(path<max+.571)continue;
        }
        link.amount+=clamp(link.target-link.amount,-dt*.142,dt*.142);
        pose(link,true);
      }
    });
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

  const roundFloor=F4+.012,focusZ=-.607,ringR=3.634,ringP=1.168,rise=.289,roundSweep=2.149;
  const polarSeat=(r,a)=>Qr(r*Math.sin(a),focusZ+r*Math.cos(a));
  const polarWall=(r,a)=>Qr(r*Math.sin(a),r*Math.cos(a));
  const yawSeat=(a)=>a-PI*.5;
  const ringWallHeight=19.673;
  const panelWood='#e9bd85',roundTop='#4a423d',roundLip='#bd8a4f';
  function annulus(f,r0,r1,t0,t1,y,w,key,col,n=22,solid=false){
    const path=path2(n,t=>f(r0,lerp(t0,t1,t))).concat(path2(n,t=>f(r1,lerp(t1,t0,t))));
    if(w>.001){
      flat(path,y,key,col,[],solid);
      flat(path,y-w,key,col,[],false,true);
      rim(path,y-w,y,key,col);
    }else flat(path,y,key,col,[],solid);
    return path;
  }
  function roundRiser(i,Y){
    const start=ringR+i*ringP-.923,stop=start+ringP;
    const central=.461,entrance=central+1.147/(start+.29);
    const bounds=[-roundSweep,-entrance,-central,central,entrance,roundSweep];
    const surface='#9697a8',low=Y-(i===0?0:rise);
    const arc=(a,b,r,n)=>path2(n,t=>polarSeat(r,lerp(a,b,t)));
    for(let k=0;k<5;k++){
      const a=bounds[k],b=bounds[k+1],stairs=(k===1||k===3)&&i>0,N=stairs?3:Math.ceil((b-a)*start/.466);
      const shell=(r1,r2,y0,y1,physical)=>{
        const A=arc(a,b,r1,N),B=arc(a,b,r2,N);
        flat([...A,...[...B].reverse()],y1,'jacquard',surface,[],physical);
        if(y0===y1)return;
        polySegments(A,(p,q,j)=>{
          sheet(p,q,y0,y1,'proscenium','#be9562',null,[.687,.698,1,1]);
          strip(p,q,y1-.021,y1+.003,.041,'metal','#cdb998');
          if(physical)cquad(to3(p,y0),to3(q,y0),to3(q,y1),to3(p,y1));
          if(stairs&&j===1)strip(mix2(p,q,.274),mix2(p,q,.729),y1-.062,y1-.032,.041,'light','#ffe5b1');
        });
      };
      if(stairs){
        const half=(start+stop)*.5;
        shell(start,half,low,Y-.5*rise,false);
        shell(half,stop,Y-.5*rise,Y,false);
        const A=arc(a,b,start,N),B=arc(a,b,stop,N);
        for(let j=0;j<N;j++) cquad(to3(A[j],low),to3(A[j+1],low),to3(B[j+1],Y),to3(B[j],Y),true);
      }else shell(start,stop,low,Y,true);
    }
    if(i>0)for(const side of [-1,1]){
      const p=polarSeat(start,side*roundSweep),q=polarSeat(stop,side*roundSweep);
      sheet(p,q,F4,Y,'proscenium',roundLip);
      cwall(p,q,F4,Y,.029);
      if(i>=3)balustrade(p,q,Y,Y,1.022,{rail:'#af894e',pitch:1.731});
    }
    if(i===6){
      const path=arc(-roundSweep,roundSweep,stop,72);
      wallRun(path,F4,Y,.081,'proscenium',roundLip);
      polySegments(path,(p,q)=>bar(to3(p,Y+1.027),to3(q,Y+1.027),.026,'metal','#987348',8));
    }
  }
  function swivelChair(p,y,yaw,meeting=false,label='会议座位'){
    const q=(x,z)=>local(...p,yaw,x,z),charcoal=pick(['#494647','#44464a','#504d4c','#3b3a3a']);
    const at=(x,z,h)=>to3(q(x,z),y+h);
    const boxAt=(x,z,h,w,d,b,key,col)=>box(...at(x,z,h),w,b,d,key,col,yaw);
    stamp('seat','cloth',charcoal,...at(0,.013,.446),.486,.079,.465,yaw,.016);
    stamp('back','cloth',charcoal,...at(0,.226,.723),.472,.073,.502,yaw,-PI*.5+.136);
    stamp('back','metal','#343333',...at(0,.272,.723),.445,.041,.457,yaw,-PI*.5+.136);
    cylinder(...at(0,0,.285),.031,.312,'metal',STEEL,false,8);
    cylinder(...at(0,0,.133),.051,.202,'metal','#3c3b39',false,8);
    boxAt(0,.085,.367,.283,.252,.073,'metal','#414143');
    for(let j=0;j<5;j++){
      const X=Math.sin(j*TAU/5)*.249,Z=Math.cos(j*TAU/5)*.249;
      beam(at(0,0,.104),at(X,Z,.053),.026,.027,'metal','#767473');
      boxAt(X,Z,.026,.032,.053,.046,'metal','#303132');
    }
    for(const side of [-1,1]) {
      boxAt(.256*side,.017,.645,.049,.331,.034,'metal','#494442');
      beam(at(side*.24,.13,.425),at(side*.253,.106,.634),.027,.029,'metal','#7f7972');
    }
    shadow(p[0],y,p[1],.81,.882,yaw,.86);
    seatMarker(p[0],y+.487,p[1],yaw,label,y);
    if(meeting)collider(p[0],y+.426,p[1],.502,.84,.464,yaw);
  }
  function deskArc(r,t0,t1,h,n,dais=false) {
    const r0=r-.923,r1=r-.411,N=Math.max(4,n*2);
    const path=(x,t)=>polarSeat(x,lerp(t0,t1,t));
    for(let i=0;i<N;i++){
      const s=i/N,t=(i+1)/N;
      const a=path(r0,s),b=path(r0,t),c=path(r1,t),d=path(r1,s);
      const height=dais?.823:.791;
      const color0=tint(panelWood,rand(.979,1.044));
      wall(a,b,h+.018,h+height,.048,'oak',color0,false,{gain:[.845,.845,1,1]});
      strip(a,b,h+.023,h+.063,.072,'metal',roundLip);
      strip(a,b,h+height,h+height+.027,.068,'metal','#c69d62');
      quad('inside',roundTop,to3(a,h+.755),to3(b,h+.755),to3(c,h+.755),to3(d,h+.755),[a,b,c,d]);
      strip(c,d,h+.718,h+.762,.041,'metal','#65513b');
      postures.rectangle((c[0]+d[0])*.5,(c[1]+d[1])*.5,rot(c,d),len(c,d)+.023,.041,h+.718,h+.755);
      if(i%5===0||i===N-1)wall(i===N-1?b:a,i===N-1?c:d,h+.017,h+.758,.047,'oak',panelWood,false);
      if(i+1<N){
        const p=path(r0,t);
        box(p[0],h+.421,p[1],.014,.737,.052,'proscenium','#b7956e',yawSeat(lerp(t0,t1,t)));
      }
    }
    for(let j=0;j<n;j++){
      const a=lerp(t0,t1,(j+.5)/n),yaw=yawSeat(a);
      const mic=polarSeat(r0+.118,a);
      if(dais||j%2===0)gooseneck(mic,h+.762,yaw,dais?.326:.225);
      const p=polarSeat(r0+.257,a);
      if(!dais&&random()<.174){
        box(p[0],h+.771,p[1],.19,.022,.224,'paper','#edf0ed',yaw+rand(-.224,.141));
        const k=local(...p,yaw,.034,.023);
        box(k[0],h+.792,k[1],.011,.01,.126,'metal','#283348',yaw-.116);
      }
      if(dais||random()<.113){
        const q=local(...p,yaw,.243,.043);
        waters(q[0],h+.759,q[1],dais);
      }
      const x=polarSeat(r0+.304,a);
      const u=polarSeat(r0+.305,a-(.217/r0)),v=polarSeat(r0+.305,a+(.217/r0));
      if(j%2)box(x[0],h+.758,x[1],.12,.009,.044,'metal','#aca598',yaw);
    }
    // A common counter collision follows the curved front of each bank.
    const path0=path2(n,t=>path(r0+.236,t));
    polySegments(path0,(p,q)=>cwall(p,q,h,h+.754,.442));
  }
  function roundSeating(){
    const nWing=[7,8,9,10,11,13,14],nCenter=[5,6,7,8,9,10,11];
    for(let i=0;i<7;i++){
      const r=ringR+i*ringP,h=roundFloor+i*rise;
      const edge=.453,start=.474+1.146/(r-.713),end=2.084-.292*(i/6);
      const arcs=[[-end,-start,nWing[i]],[-edge,edge,nCenter[i]],[start,end,nWing[i]]];
      roundRiser(i,h);
      let no=0;
      for(const [a,b,n] of arcs){
        deskArc(r,a,b,h,n);
        for(let j=0;j<n;j++){
          const t=lerp(a,b,(j+.5)/n);
          const p=polarSeat(r-.045,t);
          swivelChair(p,h,yawSeat(t)+rand(-.042,.042),false,'圆形报告厅 · '+(i+1)+' 排 '+(++no)+' 座');
        }
        const path=path2(n,t=>polarSeat(r-.034,lerp(a,b,t)));
        polySegments(path,(p,q)=>cwall(p,q,h,h+.906,.384));
      }
    }
    const h=roundFloor+.159,theta=.775;
    annulus(polarSeat,4.332,6.659,PI-theta,PI+theta,h,.158,'jacquard','#84899a',34,true);
    deskArc(5.726,PI-theta+.063,PI+theta-.063,h,7,true);
    for(let j=0;j<7;j++){
      const t=lerp(PI-theta+.104,PI+theta-.104,(j+.5)/7);
      const p=polarSeat(5.78,t);
      swivelChair(p,h,yawSeat(t),true,'圆形报告厅 · 主席台 '+(j+1)+' 座');
    }
    const label=textUV('南 方 科 技 大 学',9.2,null,700,67);
    const [u0,v0]=label[0],[u1,v1]=label[2];
    const arc=path2(18,t=>polarSeat(4.757,lerp(PI+.289,PI-.289,t)));
    polySegments(arc,(p,q,i)=>{
      const s=lerp(u0,u1,i/18),t=lerp(u0,u1,(i+1)/18);
      sheet(p,q,h+.279,h+.583,'label','#1d6696',[[s,v0],[t,v0],[t,v1],[s,v1]]);
    });
  }
  function topClock(p,y,yaw){
    const holder=new T.Group();holder.position.set(p[0],y,p[1]);holder.rotation.y=yaw;getZone('round').add(holder);
    const f=canvas(256,256);
    if(f){
      dot(f,'#4c3944',128,128,126);dot(f,'#fdfdf7',128,128,114);
      for(let i=0;i<60;i++){
        const angle=i*TAU/60,x=Math.sin(angle),z=Math.cos(angle),h=i%5?98:88;
        line(f,'#493931',128+x*107,128+z*107,128+x*h,128+z*h,i%5?2:5);
      }
    }
    const image=map(f),m=new T.MeshBasicMaterial({map:image,transparent:true,alphaTest:.231});
    materials.add(m);const face=new T.Mesh(new T.PlaneGeometry(.658,.658),m);
    holder.add(face);
    const hands=[];
    for(let k=0;k<2;k++){
      const m=new T.MeshBasicMaterial({color:'#292423'}),h=k?.226:.168;
      materials.add(m);
      const geo=new T.BoxGeometry(k?.011:.021,h,.009).translate(0,h*.5-.025,.018+k*.011);
      const hand=new T.Mesh(geo,m);holder.add(hand);hands.push(hand);
    }
    animations.push((dt,t)=>{
      const d=climate?.hour??(15.4+t/3600);
      hands[0].rotation.z=-d*TAU/12;hands[1].rotation.z=-d*TAU;
    });
  }
  function drumWall(){
    const r=roundRadius-.185,zWall=-8.234,angle=Math.acos(zWall/r),end=r*Math.sin(angle);
    const edge=path2(93,t=>polarWall(r,lerp(-angle,angle,t)));
    const cover=path2(32,t=>polarWall(r,lerp(angle,TAU-angle,t)));
    wallRun(edge,F4,LOFT+.137,.302,'oak','#d7ab76');
    wallRun(cover,F4+3.235,LOFT+.137,.302,'pearl','#e7e5df');
    wallRun(path2(125,t=>polarWall(roundRadius+.036,t*TAU)),16.187,20.612,.19,'pearl','#f1efe6',false);
    flat(edge,roundFloor,'jacquard','#a4a7b3');
    const ring=seq(100,t=>polarWall(roundRadius,t*TAU));
    slab(ring,LOFT,.269,'stone','#c7c8c4','inside','#e3dfd8');
    annulus(polarWall,roundRadius-.194,roundRadius-.012,0,TAU,LOFT+.519,.562,'pearl',snow,94);
    const c=Qr(-1.442,6.56);
    box(c[0],LOFT+.827,c[1],3.045,1.693,4.69,'pearl','#f2f0ea',-.037,true);
    box(c[0],LOFT+1.692,c[1],3.239,.164,4.884,'metal',milk,-.037);
    for(const side of [-1,1])for(let i=0;i<6;i++){
      box(c[0],LOFT+.939+i*.103,c[1]+side*2.375,1.785,.069,.049,'metal','#687673',-.037);
    }
    for(let i=0;i<270;i++){
      const a=lerp(-angle,angle,(i+.5)/270),p=polarWall(r-.212,a),rotation=yawSeat(a);
      const bottom=F4+.046,top=ringWallHeight-.257;
      const w=pick([.071,.088,.091]),d=rand(.101,.186);
      box(p[0],(top+bottom)/2,p[1],w,top-bottom,d,'oak',tint(panelWood,rand(.811,1.082)),rotation);
      if(i%29===13){
        const q=polarWall(r-.319,a);
        box(q[0],(top+bottom)/2,q[1],.043,top-bottom,.031,'cove','#ffe9ba',rotation);
      }
      if(i%36===14){
        const q=polarWall(r-.493,a),yaw=rotation+PI;
        box(q[0],ringWallHeight-.841,q[1],.631,.311,.278,'metal','#3e3834',yaw,false,-.278);
        const k=polarWall(r-.661,a);
        box(k[0],ringWallHeight-.887,k[1],.559,.264,.058,'mesh','#232121',yaw,false,-.278);
      }
    }
    const a=Qr(-end,zWall),b=Qr(end,zWall),width=2.092;
    wallGap(a,b,F4,ringWallHeight,.183,'oak','#e2bb89',[[end-5.27,width,2.789],[end+5.27,width,2.789]],'#997550');
    for(const side of [-1,1]){
      const p=Qr(side*5.27,zWall);
      portal(p,roundFloor,-PI*.5,width,2.786,{side:-1,swing:-1,name:'圆形报告厅',subtitle:'CIRCULAR AUDITORIUM',doorCol:'#bf925c',col:'#946942',sign:true});
      const speaker=Qr(side*3.956,zWall+.192);
      for(const h of [F4+2.664,F4+4.996])box(speaker[0],h,speaker[1],.154,.31,.183,'metal','#292521',-PI*.5);
    }
    topClock(Qr(-5.861,zWall+.135),F4+4.267,-PI*.5);
    const deck=classroomDeck('circle');
    ledWall(Qr(0,zWall+.279),F4+3.263,-PI*.5,7.16,3.791,deck);
    lectern(Qr(-4.182,-5.657),roundFloor,-PI*.5,deck);
    const p=Qr(0,zWall-.136);
    callout(p,F4+2.121,PI*.5,'圆 形 报 告 厅','CIRCULAR  AUDITORIUM',3.665,.585,'#bc8f59');
    for(const d of [-1,1]){
      const q=Qr(d*2.97,zWall-.637);
      planter(q[0],F4,q[1],.434,23);
    }
    annulus(polarWall,r-.045,r+.011,angle,TAU-angle,F4+3.263,.117,'metal','#ac8b67',32);
  }
  function luminousCeiling(){
    const C=ringWallHeight,ring=seq(110,t=>polarWall(roundRadius-.19,t*TAU));
    flat(ring,C+.014,'inside','#eae5dc',[],false,true);
    const h=C-.247,os=roundCenter;
    cylinder(os[0],h+.118,os[1],1.889,.242,'inside',pearl,false,72);
    cylinder(os[0],h-.014,os[1],1.764,.05,'light','#fffaf3',false,72);
    annulus(polarWall,1.777,1.875,0,TAU,h+.015,.079,'aluminium','#eddec9',88);
    for(let j=0;j<4;j++) {
      const a=j*TAU/4+.222,b=(j+1)*TAU/4-.222;
      annulus(polarWall,2.297,2.498,a,b,h+.099,.059,'metal','#84796d',21);
      for(let k=0;k<3;k++)annulus(polarWall,2.351+k*.045,2.37+k*.045,a,b,h+.071,.05,'metal',STEEL,19);
    }
    const radii=[3.032,4.734,6.241,7.986,9.598,10.994];
    for(const [i,r] of radii.entries()){
      const y=C-.108-.079*Math.cos(i*.914);
      const arc=i===5?2.412:i===4?2.522:i===3?2.76:PI;
      annulus(polarWall,r-.183,r+.183,-arc,arc,y-.041,.069,'cove','#ffefd1',94);
      annulus(polarWall,r-.699,r-.178,-arc,arc,y-.048,.12,'inside','#e5e1da',94);
      annulus(polarWall,r+.203,r+.707,-arc,arc,C-.026,.139,'inside','#ebe5df',96);
      const N=Math.ceil(2*arc*r/1.39);
      for(let j=0;j<N;j++){
        const a=lerp(-arc,arc,(j+.5)/N),p=polarWall(r+.459,a);
        cylinder(p[0],C-.174,p[1],.076,.043,'metal','#918573',false,10);
        cylinder(p[0],C-.198,p[1],.053,.016,'light','#fff0d6',false,10);
      }
    }
    const rear=Qr(0,10.862);
    box(rear[0],F4+4.213,rear[1],.284,1.546,5.204,'inside','#ddc39a');
    const p=Qr(-2.383,10.682),q=Qr(2.383,10.682);
    facade(p,q,F4+3.696,F4+4.747,{bays:8,stile:.036,sill:.079,pane:'glass',glaze:'#77909b',col:'#76634c',bars:[.619],solid:false});
    for(const x of [-3.216,3.216]){
      const p=Qr(x,10.461);wall(Qr(x-.229,10.516),Qr(x+.229,10.516),F4+3.104,F4+5.271,.235,'cloth','#9b805f',false);
    }
  }
  function circularAuditorium(){
    drumWall();
    inZone('dais',roundSeating);
    luminousCeiling();
  }

  function trainingRoom(u0,v0,u1,v1,number,variant,deck){
    const X0=X(u0),X1=X(u1),Z0=Z(v0),Z1=Z(v1),W=X1-X0,D=Z1-Z0;
    const x=(X0+X1)/2,z=(Z0+Z1)/2,base=F4+.016,ceiling=Math.min(16.808,roofAt([X0,Z1])-.862);
    const p=(a,b)=>[x+a,z+b],h=ceiling-base,r=rect(X0,Z0,X1,Z1);
    slab(r,ceiling+.114,.117,'inside','#d1c6b2','inside','#e8e4d6',[],false);
    tilePolygon(r,variant?'parquet':'carpet',variant?'#d0bc9f':'#c8c1b8',F4,.016);
    let front=[X0,Z0],west=[X0,Z1],east=[X1,Z1],north=[X1,Z0];
    wall(west,front,F4,ceiling+.079,.169,'oak','#e4c69c');
    wall(east,west,F4,ceiling+.094,.144,'inside','#efe8e0');
    const doorOffset=D*.734;
    wallGap(north,east,F4,ceiling+.083,.156,'inside','#e9e6dd',[[doorOffset,1.934,2.547]],'#86765d');
    const door=[X1,Z0+doorOffset];
    portal(door,F4,PI*.5,1.934,2.546,{col:'#926f44',doorCol:'#c59c65',name:number+' 会议室',subtitle:'MEETING ROOM',side:1,sign:true,thick:.198});
    if(number==='405') {
      facade(front,north,F4,ceiling,{bars:[1.077,2.998],stile:.046,pane:'glass',glaze:'#a1b6bb',sill:.256,solid:true,col:'#a59f90'});
      const curtain=pick(['#776654','#6e5847','#72665a']);
      for(const [a,b] of [[.02,.127],[.305,.489],[.732,.835],[.911,.98]]){
        let count=Math.round(W*(b-a)/.065);
        for(let j=0;j<count;j++){
          const t=lerp(a,b,j/count),s=lerp(a,b,(j+1)/count);
          sheet([X0+t*W,Z0+.211+.053*(j%2)],[X0+s*W,Z0+.211+.053*((j+1)%2)],base+.047,ceiling-.104,'velvet',tint(curtain,j%2?.785:1.06));
        }
      }
      strip([X0,Z0+.207],[X1,Z0+.207],ceiling-.124,ceiling,.389,'inside',pearl);
    }else{
      wall(front,north,F4,ceiling+.07,.159,'inside','#e7dfce');
    }
    for(const [a,b] of [[west,front],[east,west],[front,north]]){
      if(a===front&&number==='405')continue;
      strip(a,b,F4+.016,F4+.139,.178,'metal','#857566');
      strip(a,b,ceiling-.242,ceiling-.095,.347,'inside',pearl);
    }
    topClock([X1-.117,z-2.361],F4+2.749,-PI/2);
    const w=Math.min(D*.635,4.735),projection=[X0+.251,z];
    ledWall(projection,F4+1.872,PI/2,w,w*.534,deck);
    for(const side of [-1,1]){
      const k=z+side*(w*.5+.113);
      box(X0+.32,base+1.9,k,.18,3.524,.147,'proscenium','#ad8451');
      for(let i=0;i<3;i++)box(X0+.285,base+1.833,k+side*.152*(i+1),.18,3.572,.068,'proscenium','#d2ad7d');
      box(X0+.293,ceiling-.351,k+side*.812,.271,.252,.591,'metal','#34312b',PI/2,false,.153);
    }
    const white=variant===1;
    const frame=white?'#f4f2ec':'#e1d3bb';
    const Wc=W-1.391,Dc=D-1.382;
    for(let i=0;i<4;i++){
      const span=Wc/4,xx=x+(i-1.5)*span;
      box(xx,ceiling-.027,z,span-.045,.073,Dc,white?'light':'inside',frame);
      if(i<3)box(xx+span/2,ceiling-.04,z,.052,.103,Dc,'metal','#423c34');
      if(!white)for(const s of [-1,0,1])spot(xx,ceiling-.076,z+Dc*s*.36,.11);
    }
    for(const side of [-1,1]){
      box(x,ceiling-.049,z+side*Dc*.5,Wc+.13,.158,.114,'inside',pearl);
      box(x+side*Wc*.5,ceiling-.062,z,.12,.139,Dc+.166,'inside',pearl);
      vents([x+side*(Wc/2+.136),z-Dc*.449],[x+side*(Wc/2+.136),z+Dc*.449],ceiling-.038,.143);
    }
    const px=x+W*.143;
    box(px,ceiling-.23,z,.076,.37,.076,'metal','#988e7d');
    box(px,ceiling-.436,z,.484,.223,.521,'pearl',snow);
    box(px-.244,ceiling-.469,z,.04,.132,.372,'metal','#494541');
    bar([px-.27,ceiling-.424,z+.111],[px-.331,ceiling-.424,z+.111],.056,'screen','#aec3ce',12);
    function tableBank(c,yaw,seats,pitch,staff=false){
      const w=seats*pitch;
      table(c[0],base,c[1],yaw,w,.673,{wood:!white,color:white?'#f7eecf':'#b4865b',leg:patina,ports:true});
      const bit=local(...c,yaw,0,-.231);
      box(bit[0],base+.461,bit[1],w-.151,.394,.046,'inside',white?'#f3ead9':'#865f3e',yaw);
      for(let i=0;i<seats;i++){
        const t=(i+.5)*pitch-w/2;
        const chairAt=local(...c,yaw,t,.716);
        swivelChair(chairAt,base,yaw,true,'会议室 '+number+' · 座位');
        const desk=local(...c,yaw,t,0);
        if(i%2===0)gooseneck(desk,base+.766,yaw,.224);
        else waters(desk[0],base+.764,desk[1],true);
        if(white){
          const sign=local(...desk,yaw,-.179,-.229);
          box(sign[0],base+.821,sign[1],.267,.107,.023,'inside','#273b6b',yaw,false,.349);
          const note=local(...desk,yaw,.061,.122);
          box(note[0],base+.764,note[1],.207,.012,.171,'paper','#e9e8e0',yaw);
        }
      }
      if(staff){
        const p=local(...c,yaw,0,.127);
        box(p[0],base+.791,p[1],.341,.032,.19,'vision','#45474b',yaw);
        call(to3(p,base+.818),deck.label,()=>deck.next(),2.265);
      }
    }
    if(variant===1){
      const L=Math.min(W*.636,8.184),b=D*.278;
      for(const side of [-1,1]){
        const q=[x,z+side*b];
        tableBank(q,side===1?0:PI,8,L/8);
      }
      tableBank([x+L*.5-.36,z],PI*.5,5,(2*b-.907)/5,true);
      tableBank([x-L*.5+.351,z],-PI*.5,5,(2*b-.907)/5);
      const p=[X0+.803,Z0+1.334];
      box(p[0],base+.922,p[1],.721,1.871,.858,'metal','#323337',0,true);
      for(let i=0;i<7;i++) {
        box(p[0]+.38,base+.245+.188*i,p[1],.048,.147,.73,'vision','#514f4d');
        box(p[0]+.414,base+.245+.188*i,p[1]+.247,.011,.018,.035,'light','#99d972');
      }
      for(const side of [-1,1])box(x+side*.264,F4+.042,z,.216,.022,.243,'metal',BRONZE);
    }else if(!variant){
      tableBank([x-.547,z-.369],PI,7,.993,false);
      tableBank([x-.547,z+.369],0,7,.993,true);
      // The two end chairs face a narrow cable slot between the tabletops.
      // Each knee sits beneath the corresponding bank on either side.
      postures.rectangle(x-.547,z,0,7*.993,.069,base+.636,base+.7565);
      for(const s of [-1,1]) {
        const p=[x-.547+s*3.924,z];
        swivelChair(p,base,s*PI/2,true,'会议室 '+number+' · 座位');
      }
      planter(X0+.81,base,Z0+.784,.326,22);
      planter(X0+.81,base,Z1-.785,.326,22);
    }else{
      for(let i=0;i<4;i++){
        for(const s of [-1,1]){
          const p=[x-1.978+1.487*i,z+s*2.472];
          tableBank(p,PI/2,4,.854,i===0&&s===1);
        }
      }
    }
  }
  function upperRooms(){
    const shared=classroomDeck('small');
    trainingRoom(742,39,915,214,'405',1,shared);
    trainingRoom(746,328,913,451,'403',0,shared);
    trainingRoom(182,224,329,432,'406',2,shared);
    for(let row=0;row<2;row++)for(let k=0;k<6;k++){
      const p=d2(743+35*k,239+54*row);
      spot(p[0],16.995,p[1],.127);
    }
    for(const u of [258,381,574,762,887]){
      const p=rearP(u),n=left(unit(rearP(u-2),rearP(u+2))),q=offset(p,n,-1.316);
      planter(q[0],F4,q[1],.404,20);
    }
    for(const u of [488,713,924]) {
      const a=rearP(u),b=rearP(u+39),n=left(unit(a,b));
      loungeChain(offset(a,n,-2.048),offset(b,n,-2.048),F4,3);
    }
    for(const x of [754,904]){
      const p=d2(x,320);
      planter(p[0],F4,p[1],.371,22);
    }
    const a=d2(929,258);
    callout(a,F4+2.821,PI/2,'圆形报告厅','CIRCULAR  AUDITORIUM',1.789,.392,'#8e7658');
    for(const z of [-.614,.614]){
      cylinder(a[0],F4+3.42,a[1]+z,.009,1.312,'metal',BRONZE,false,5);
    }
    for(let i=0;i<7;i++){
      const v=V(...d3(1033+i*38,17.047,229+i*31));
      cylinder(v.x,v.y,v.z,.271,.129,'light','#ffeccf');
    }
  }

  // Rooms at each end of the two floor plans use the same pair of back-to-
  // back wet risers. Local +x points into a room from its public corridor.
  const runningTaps=[];
  function faucet(center,y,yaw){
    const tap=(right,z,h)=>to3(local(...center,yaw,right,z),y+h);
    const tapM=(r,z)=>local(...center,yaw,r,z);
    const loc=tapM(0,-.197);
    cylinder(loc[0],y+.944,loc[1],.028,.218,'aluminium','#bdc3be',false,8);
    bar(tap(0,-.199,1.023),tap(0,-.018,1.023),.019,'aluminium',STEEL,8);
    bar(tap(0,-.018,1.024),tap(0,-.018,.987),.016,'aluminium',STEEL,8);
    const source=tap(0,-.018,.986),bowl=tap(0,-.018,.862);
    runningTaps.push({source,bowl,remaining:0});
    const i=runningTaps.length-1,k=runningTaps[i];
    call(source,()=>k.remaining?'关水':'感应水龙头',()=>{
      k.remaining=k.remaining?0:5;
      return k.remaining?'感应出水 · 五秒后自动关闭':'水龙头已关';
    },1.32);
  }
  function animateTaps(){
    const geometry=new T.CylinderGeometry(.0095,.007,.126,7);
    const material=new T.MeshStandardMaterial({color:0xd4effa,metalness:.35,roughness:.12,transparent:true,opacity:.7});
    const stream=new T.InstancedMesh(geometry,material,runningTaps.length);
    stream.name='感应龙头 · 水流';
    stream.frustumCulled=false;stream.visible=false;
    stream.castShadow=false;group.add(stream);
    const a=new T.Matrix4();
    animations.push((dt,t)=>{
      let n=0;
      for(const tap of runningTaps){
        if(tap.remaining>0){
          tap.remaining=Math.max(0,tap.remaining-dt);
          const p=tap.source;
          a.makeScale(.907+.145*Math.sin(t*63),1,.934+.14*Math.cos(t*77));
          a.setPosition(p[0],p[1]-.063,p[2]);
          stream.setMatrixAt(n++,a);
        }
      }
      stream.visible=!!n;
      if(n){stream.count=n;stream.instanceMatrix.needsUpdate=true;}
    });
  }
  function wetCore(a,b,w,y,top,signWest){
    const D=len(a,b),yaw=rot(a,b)+PI/2,dir=yaw;
    const p=(x,z)=>local(...a,yaw,x,z);
    const place=(x,z,h,W,H,d,key,c,solid=false,theta=0)=>{
      const t=p(x,z);
      box(t[0],y+h,t[1],W,H,d,key,c,dir+theta,solid);
    }
    const zones=[['洗手间 · 女',-1],['洗手间 · 男',1]];
    const finish='#d8d5ce',chip='#9f8772',height=Math.min(3.027,top-y-.392);
    const area=[p(.09,.08),p(w-.064,.08),p(w-.064,D-.073),p(.09,D-.073)];
    flat(area,y+.011,'lobby','#b6b5ac');
    slab(area,y+height+.126,.123,'inside',pearl,'inside','#edeae3',[],false);
    const partition=(x,z,i,j,c=finish)=>{
      wall(p(x,z),p(i,j),y,top-.216,.133,'clad',c);
      strip(p(x,z),p(i,j),y+.017,y+.124,.156,'metal','#827d73');
    };
    partition(0,0,w,0);partition(0,D,w,D);partition(w,0,w,D);
    partition(.02,D/2,w,D/2);
    for(const [label,s] of zones){
      const z0=D*.5,z=t=>z0+s*t,roomD=D*.5;
      const g=roomD-.907,spacing=Math.min(1.04,(roomD-1.879)/3);
      const dir=s>0?yaw:yaw+PI;
      const xOpen=g;
      const l=p(0,z(0)),r=p(0,z(roomD));
      wallDoor(l,r,y,top-.182,xOpen,1.367,{key:'clad',col:'#dedbd4',open:true});
      const info=p(-.094,z(g));
      callout(info,y+2.649,yaw-PI/2,label,'RESTROOM',1.301,.303,'#5f6263');
      const mid=p(-.12,z(g-1.156));
      textAt(s<0?'女':'男',mid[0],y+1.579,mid[1],.24,.278,yaw-PI*.5,'#fbf6e9',{bg:s<0?'#a95f57':'#456075',weight:600,px:43});
      const nStalls=Math.max(3,Math.floor((roomD-1.97)/.995)),pitch=Math.min(1.092,(roomD-1.902)/nStalls),depth=1.765,st=w-depth;
      const gateBegin=.134,gateEnd=gateBegin+pitch*nStalls;
      for(let i=0;i<nStalls;i++){
        const v=gateBegin+i*pitch,mid=v+pitch*.5;
        if(i>0)place(w-depth/2,z(v),1.158,depth,.194e1,.045,'inside',chip,true);
        if(i===nStalls-1)place(w-depth/2,z(v+pitch),1.158,depth,1.951,.042,'inside',chip,true);
        const bent=i===0;
        place(st,z(v),1.19,.089,2.035,.152,'metal','#ada397');
        place(st,z(v),.116,.04,.192,.042,'aluminium',STEEL);
        const angle=bent?-.833*s:0,leaf=p(st+(bent?.316:0),z(mid-(bent?.122:0)));
        box(leaf[0],y+1.142,leaf[1],.052,1.902,pitch-.132,'oak','#bd9d7a',yaw+angle,true);
        const knob=local(...leaf,yaw+angle,-.057,(pitch*.5-.156)*s);
        box(knob[0],y+1.007,knob[1],.074,.069,.071,'metal',STEEL,yaw);
        const wc=p(w-.533,z(mid));
        stamp('cyl10','pearl',snow,wc[0],y+.224,wc[1],.246,.326,.154,yaw);
        stamp('cyl12','pearl',snow,wc[0],y+.399,wc[1],.303,.091,.184,yaw);
        stamp('cyl12','vision','#afc6c8',wc[0],y+.448,wc[1],.188,.017,.112,yaw);
        place(w-.166,z(mid),.639,.201,.421,.381,'pearl',snow);
        place(w-.183,z(mid),.855,.052,.014,.084,'metal','#8a9496');
      }
      const counterZ=roomD-.491,span=w-1.294,start=1.128,count=Math.max(2,Math.floor(span/.864));
      const t=p(start+span*.5,z(counterZ));
      box(t[0],y+.785,t[1],span,.116,.588,'clad','#c7c2b6',dir,true);
      box(t[0],y+.526,t[1],span-.276,.438,.43,'oak','#ab8b69',dir);
      const mirror=p(start+span*.5,z(roomD-.091));
      box(mirror[0],y+1.587,mirror[1],span,1.253,.064,'vision','#8dacae',dir);
      for(const h of [.949,2.222])place(start+span*.5,z(roomD-.153),h,span,.044,.084,'light','#fff8df');
      for(let j=0;j<count;j++){
        const q=p(start+span*(j+.5)/count,z(counterZ-.044)),facing=s<0?yaw:yaw+PI;
        stamp('cyl16','pearl','#ffffff',q[0],y+.861,q[1],.277,.067,.183,dir);
        stamp('cyl16','vision','#c0c5c4',q[0],y+.896,q[1],.223,.007,.137,dir);
        cylinder(q[0],y+.901,q[1],.028,.009,'metal','#696c6b');
        if(j===0)faucet(q,y+.036,facing);
        else{
          const st=local(...q,facing,0,-.212);
          cylinder(st[0],y+.974,st[1],.026,.235,'aluminium',STEEL);
          bar(to3(st,y+1.061),to3(q,y+1.044),.017,'aluminium',STEEL);
        }
      }
      for(const h of [1.119,roomD*.534,roomD-.86]){
        const p0=p(.85,z(h)),p1=p(w-.72,z(h));
        spot(p0[0],y+height,p0[1],.1);
        spot(p1[0],y+height,p1[1],.117);
      }
      place(.268,z(roomD-.324),1.343,.302,.488,.304,'pearl',milk);
      place(.261,z(roomD-.489),1.201,.217,.087,.067,'metal','#6f6d67');
      const drain=p(w-1.109,z(gateEnd+.571));
      box(drain[0],y+.023,drain[1],.135,.012,.134,'metal','#8f8b82',yaw);
    }
  }
  function serviceRooms(){
    for(const y of [F1,F2]){
      wetCore(M(15.656,2.985),M(15.656,15.961),3.741,y,gapFloor(y),false);
    }
    wetCore(d2(218,192),d2(218,439),3.912,F2,F3,true);
    // Curved panel and the paired water taps beside the western foyer.
    const curve=path2(14,t=>d2(217-19*Math.sin(PI*t),268+71*t));
    for(const [k,c] of [[0,'#bc966e'],[1,'#a3805b']])polySegments(curve,(a,b,i)=>{
      if(k===0)strip(a,b,F2+.136,F2+3.574,.062,'proscenium',tint(c,i%2?.832:1.012));
      else strip(a,b,F2+3.227,F2+3.32,.069,'metal',c);
    });
    animateTaps();
    for(const [i,y] of allLevels.entries()){
      const top=gapFloor(y)-.308;
      const side='#dbd4c5',panel='#ac8f6e';
      if(i>=2){
        for(const [lo,hi]of [[2.97,9.423],[9.423,16.114]]){
          mWall(15.677,lo,19.393,lo,y,top,.143,'clad',side);
          mWall(15.677,hi,19.393,hi,y,top,.143,'clad',side);
          wallDoor(M(15.677,lo),M(15.677,hi),y,top,1.438,1.264,{open:true,key:'clad',col:side,sign:'休息区'});
          const z=.5*(lo+hi),desk=M(17.426,z);
          table(desk[0],y,desk[1],musicYaw+PI/2,2.817,.726,{wood:true,ports:true,color:panel});
          for(const sign of [-1,1])for(let j=0;j<3;j++){
            const p=M(17.426+sign*.833,z+(j-1)*.939);
            chair(p[0],y,p[1],musicYaw+sign*PI/2,{type:'lounge',cushion:sign<0?'#a9a08c':'#847262',label:'音乐厅休息区'});
          }
          const corner=M(18.736,hi-.703);
          planter(corner[0],y,corner[1],.327,20);
          mBox(17.492,top-.023,z,1.364,.118,3.718,'light','#fff1d1');
        }
      }
      // End service rooms outside the concert-stage box. Their doors remain
      // closed where the architect did not publish further layouts.
      mWall(10.005,-19.694,18.797,-19.694,y,top,.16,'inside',side);
      mWall(10.009,-19.7,10.009,-12.535,y,top,.127,'inside',side);
      mWall(12.698,-17.453,12.698,-12.513,y,top,.124,'inside',side);
      mWall(16.763,-17.453,16.763,-12.512,y,top,.145,'inside',side);
      mWall(12.677,-12.516,16.763,-12.516,y,top,.14,'inside',side);
      wallDoor(M(12.709,-17.454),M(16.781,-17.454),y,top,2.711,.968,{open:false,key:'clad',col:side});
      wallDoor(M(18.78,-17.455),M(23.181,-17.455),y,top,1.441,.987,{open:false,key:'clad',col:side});
      mWall(18.814,-17.429,18.814,-11.729,y,top,.136,'inside',side);
      const line=[[-11.332,17.614],[-8.247,17.838],[-5.107,17.838],[-1.597,14.221],[1.117,14.454],[4.456,14.478],[7.543,14.289],[10.022,14.291],[12.912,14.289],[15.455,14.516],[18.814,14.563],[21.852,14.529]];
      for(const [z,x]of line){
        if(i===2&&z<-9.617)continue;
        const p=M(x,z);
        spot(p[0],top-.037,p[1],.123);
      }
      for(const z of [.266,14.798,21.95]){
        const p=M(14.476,z);
        exitSign(p,y+2.669,musicYaw,.502);
      }
      if(i>=1){
        mWall(16.767,-1.551,19.488,-1.551,y,top,.137,'inside',side);
        mWall(16.767,-1.551,16.767,2.974,y,top,.142,'inside',side);
        const p=M(14.46,-.79);
        callout(p,y+2.611,musicYaw,'楼 梯  ↑','STAIRS',1.417,.297,'#674f3e');
      }
    }
    // Service wall at the inaccessible rear of the audience seating.
    for(const [u,v]of [[-12.968,-3.129],[-2.932,2.919],[3.109,9.386]]){
      const z=21.732;
      mWall(u,20.151,u,z,F1,F2-.246,.119,'clad',lobbyPave);
      wallDoor(M(u,z),M(v,z),F1,F2-.222,(v-u)*.54,1.557,{open:false,key:'clad',col:'#d4cbbf'});
      mWall(v,z,v,20.151,F1,F2-.294,.123,'clad',lobbyPave);
    }
    for(const y of [F1,F2,F3,F4]){
      const top=gapFloor(y);
      for(const u of [-11.867,-8.477,-5.393,-1.731,1.939,5.213,8.776,12.328]){
        const p=M(u,24.058);
        if(y===F4&&u<-11)continue;
        spot(p[0],top-.374,p[1],.139);
      }
    }
  }

  // The theatre and its hanging scenery continue above the last public tier.
  // Close the fly tower independently from the visible stage so distance
  // culling never opens a sightline straight through the upper story.
  function loft(){
    const audienceTop=mRect(-13.165,-3.166,13.162,20.239);
    slab(audienceTop,F4,.334,'lobby','#d3cbc0','inside','#756753',[],true,'inside','#d7cebf');
    const corners=[[-13.076,-3.145],[-13.076,-12.318],[-9.653,-12.318],[-9.653,-19.762],[9.659,-19.762],[9.659,-12.319],[16.478,-12.319],[16.478,-3.145]];
    const rise=corners.map(p=>M(...p));
    polySegments(rise,(a,b,i)=>{
      const front=i===7;
      const bottom=front?12.813:i===2||i===4?F1:F4-.325;
      const topA=roofAt(a)-.601,topB=roofAt(b)-.601;
      const n=left(unit(a,b)),O=offset(a,n,-.119),P=offset(b,n,-.119);
      quad('inside',i===3?'#675f53':'#b0a899',to3(O,bottom),to3(P,bottom),to3(P,topB),to3(O,topA),[[0,0],[len(a,b),0],[len(a,b),topB-bottom],[0,topA-bottom]],[.82,.82,.675,.741]);
      cwall(O,P,F4-.293,Math.min(topA,topB),.19);
      const count=Math.max(1,Math.floor(len(a,b)/1.273));
      for(let j=0;j<count;j++){
        const t=(j+.544)/count,h=lerp(topA,topB,t),p=mix2(O,P,t);
        box(p[0],(F4+h)*.5,p[1],.082,h-F4,.131,'metal','#726f64',rot(O,P));
      }
    },true);
    for(const [d1,d2]of [[-3.15,4.746],[4.746,12.785],[12.785,20.044]]){
      for(const s of [-1,1]){
        const u=12.927*s;
        wallDoor(M(u,d1),M(u,d2),F4,17.242,(d2-d1)*.514,1.76,{h:2.619,open:false,key:'inside',col:'#d3c9b4'});
      }
      const x=12.923;
      mWall(-x,d2,x,d2,F4,17.244,.159,'inside','#cfcbc1');
    }
    const a=M(-13.661,-2.936),b=M(13.621,-2.936),c=M(13.59,20.354),d=M(-13.656,20.354);
    slab([a,b,c,d],17.444,.234,'inside','#787067','inside','#c3bcad',[],false);
    for(const s of [-1,1]){
      const x=13.567*s;
      for(let i=0;i<8;i++){
        const z=-1.493+2.722*i,p=M(x+s*.734,z);
        spot(p[0],17.319,p[1],.134);
      }
    }
    // Above the public hallways, recessed service panels close the plenum.
    for(const [curve,s] of [[fullFront,1],[backWall,-1]]){
      polySegments(curve,(a,b,i)=>{
        const u=units(a)[0],n=left(unit(a,b)),d=u>1190?1.473:.743;
        const A=offset(a,n,s*d),B=offset(b,n,s*d),hA=roofAt(A)-.517,hB=roofAt(B)-.517;
        const H=17.278;
        if(Math.min(hA,hB)<H+.321)return;
        const color=i%6===2?'#5c6566':'#778583';
        quad('inside',color,to3(A,H),to3(B,H),to3(B,hB),to3(A,hA),undefined,[.883,.854,.475,.422]);
        strip(A,B,H-.248,H+.163,.196,'aluminium','#636d6b');
      });
    }
  }

  // Measured in the first floor plan, expressed in its original crop so the
  // missing bays beside each column line stay visible.
  const pk=(a,b)=>d2((a+24)*1.028,(b-15)*1.028);
  const paintY=F1+.028;
  const parkingWhite='#dfdfd6',parkingYellow='#e1ae3e';
  function stationaryCar(center,yaw,paint,hatchback=false){
    // A continuous nine-station shell, flat-glazed greenhouse and separate
    // rubber, alloy, lamps and window trim. No third-party vehicle asset.
    const ground=F1+.022,h=hatchback?1.593:1.431,span=hatchback?2.122:2.227;
    const p=(x,y,z)=>to3(local(...center,yaw,x,z),ground+y);
    const part=(x,y,z,w,h,d,key,col,a=0)=>{
      const pt=p(x,y,z);box(pt[0],pt[1],pt[2],w,h,d,key,col,yaw+a);
    };
    const body='#393f42',tire='#2d3030',window='#364955',trim='#96999a';
    const sections=[
      [-span,.691,.487,.605],[-span+.127,.828,.591,.742],
      [-span+.49,.889,.713,.821],[-1.071,.927,.748,.851],
      [-.426,.912,.811,.929],[.72,.902,.846,.991],
      [1.488,.906,.843,.961],[span-.173,.821,.797,.936],
      [span,.719,.619,.786]
    ].map(([z,w,side,top])=>[p(-w*.927,.173,z),p(-w,.419,z),p(-w*.997,side,z),
      p(-w*.88,top-.025,z),p(-w*.59,top,z),p(w*.59,top,z),p(w*.88,top-.025,z),
      p(w*.997,side,z),p(w,.419,z),p(w*.927,.173,z)]);
    for(let k=1;k<sections.length;k++){
      const a=sections[k-1],b=sections[k];
      for(let i=0;i<10;i++){
        const j=(i+1)%10;
        quad('metal',i===9?tire:paint,a[i],b[i],b[j],a[j],undefined,[.84,1,1,.89]);
      }
    }
    for(const s of [-1,1]){
      const end=s<0?sections[0]:sections.at(-1);
      for(let i=0;i<4;i++)quad('metal',paint,end[i],end[i+1],end[8-i],end[9-i]);
      part(0,.31,span*s,.967,.188,.039,'vision','#303537');
      part(0,.445,span*s,.423,.124,.064,'metal','#427484');
      for(const t of [-1,1]){
        const lamp=p(t*.564,.594+(s>0?.13:0),s*(span-.029));
        box(...lamp,.365,.108,.138,s<0?'vision':'metal',s<0?'#e1e7e1':'#b1362e',yaw+t*s*.362);
        const side=p(t*.922,.943,-.676);
        box(...side,.246,.107,.132,'metal',paint,yaw+t*.158);
        const wheel=p(t*.829,.329,s*(hatchback?1.318:1.388));
        const z=s*(hatchback?1.318:1.388);
        bar(p(t*.707,.329,z),p(t*.934,.329,z),.327,'inside',tire,18);
        bar(p(t*.932,.329,z),p(t*.943,.329,z),.215,'metal',trim,15);
        bar(p(t*.942,.329,z),p(t*.951,.329,z),.181,'vision','#535353',12);
        for(let k=0;k<7;k++){
          const phase=TAU*k/7;
          beam(p(t*.953,.329,z),p(t*.953,.329+.199*Math.sin(phase),z+.199*Math.cos(phase)),.033,.033,'aluminium',STEEL);
        }
        part(t*.908,.814,s*.486,.048,.035,.172,'aluminium',trim);
      }
    }
    const rear=hatchback?1.285:.952,back=hatchback?1.925:1.727;
    const rim=[[-1.107,.828,.753],[-.336,h-.041,.638],[.237,h,.647],[rear,h-.037,.638],[back,.925,.764]];
    for(let i=0;i<rim.length-1;i++){
      const [z,y,w]=rim[i],[Z,Y,W]=rim[i+1];
      quad(i===0||i===3?'vision':'metal',i===0||i===3?window:paint,p(-w,y,z),p(w,y,z),p(W,Y,Z),p(-W,Y,Z));
    }
    for(const s of [-1,1]){
      const outer=rim.map(([z,y,w])=>p(s*w,y,z));
      for(let i=0;i<4;i++){
        const low=p(s*.817,.817+.02*i,rim[i][0]),high=p(s*.817,.823+.026*i,rim[i+1][0]);
        quad('vision',window,outer[i],outer[i+1],high,low);
        beam(outer[i],outer[i+1],.042,.048,'aluminium',trim);
        beam(low,high,.042,.027,'metal',body);
      }
      beam(outer[2],p(s*.823,.836,.196),.073,.071,'metal',body);
      beam(p(s*.896,.778,.196),p(s*.924,.238,.196),.012,.012,'metal',body);
    }
    const c=p(0,.581,0);
    collider(...c,1.876,.961,span*2,yaw);
    const d=p(0,1.107,.354);
    collider(...d,1.488,h-.694,2.041,yaw);
    shadow(center[0],ground,center[1],3.811,span*2.975,yaw,.92);
  }
  function parking(){
    const y=F1+.018,ceiling=F2-.334;
    const floor=[pk(145,62),pk(500,37),pk(891,54),pk(894,464),pk(831,549),pk(595,505),pk(344,546),pk(188,534)];
    flat(floor,y,'floor','#808789');
    flat(floor,ceiling-.014,'inside','#a4a7a6',[],false,true);
    // The aisle passes behind three smaller end bays. The rear service wall
    // is angled to follow the line of the hillside outside.
    const line=(a,b)=>wall(pk(...a),pk(...b),F1,ceiling,.17,'inside','#b8b6aa');
    const solid=(a,b,open,sign='')=>{
      const p=pk(...a),q=pk(...b);
      wallDoor(p,q,F1,ceiling,len(p,q)*.51,1.228,{key:'inside',col:'#b1afa5',open,sign,shade:'#4a4b47'});
    };
    line([195,41],[195,178]);solid([195,177],[119,185],false);
    line([139,225],[253,225]);line([251,223],[250,102]);
    line([195,93],[250,93]);line([195,93],[195,46]);
    solid([252,94],[308,94],false);
    line([298,95],[298,41]);line([298,95],[828,95]);line([855,95],[890,95]);
    line([500,44],[500,95]);line([556,484],[693,524]);
    line([693,524],[813,524]);line([813,524],[813,612]);line([556,483],[556,566]);
    line([618,506],[618,459]);line([651,513],[651,459]);
    solid([618,459],[651,459],false);
    for(const [x,z] of [[286,115],[435,122],[565,117],[683,119],[819,111]]){
      const p=pk(x,z);
      box(p[0],F1+.758,p[1],2.256,1.496,1.953,'metal','#7b8381',0,true);
      for(let i=0;i<8;i++)box(p[0],F1+.239+i*.134,p[1]+.993,2.139,.044,.027,'metal','#4d5657');
    }
    const yGuide=paintY+.006;
    function bay(a,b,yaw=0,access=false,width=2.436){
      const center=pk(a,b),P=(x,z)=>local(...center,yaw,x,z);
      const color=access?'#f8e19f':parkingWhite,W=width*.5,L=2.652;
      if(access)flat([P(-W,-L),P(W,-L),P(W,L),P(-W,L)],paintY,'inside','#446f83');
      for(const s of [-1,1]){
        strip(P(-W,s*L),P(W,s*L),yGuide,yGuide+.004,.058,'inside',color);
        strip(P(s*W,-L),P(s*W,L),yGuide,yGuide+.005,.069,'inside',color);
        const t=P(s*.754,L-.423);
        box(t[0],y+.081,t[1],.606,.137,.132,'metal','#333632',yaw);
        box(t[0],y+.15,t[1],.204,.018,.134,'inside',parkingYellow,yaw);
      }
      if(access){
        const t=P(0,.356);
        for(let i=0;i<15;i++){
          const q=(i/15-.201)*TAU*.745,r=((i+1)/15-.201)*TAU*.745;
          const A=P(-.127+.53*Math.sin(q),.09+.53*Math.cos(q)),B=P(-.127+.53*Math.sin(r),.09+.53*Math.cos(r));
          strip(A,B,yGuide,yGuide+.007,.097,'inside',color);
        }
        for(const [s,t,u,v]of [[-.174,-.78,.014,.018],[.001,.02,.509,.02],[.507,.009,.774,.598],[.774,.598,.966,.492],[-.029,-.401,.311,-.401]])
          strip(P(s,t),P(u,v),yGuide,yGuide+.012,.091,'inside',color);
        flat(theArc(P(-.218,-.981),.147,0,TAU,14),yGuide+.011,'inside',color);
      }
      return center;
    }
    const cols=[353,404,438,472,521,556,590,624,672,706,740,791];
    const tone=['#425966','#d7d9d2','#6f7883','#743d42','#3e4549','#b3b0a4','#ebebe5','#3c5157'];
    for(const [i,x] of cols.entries()){
      for(const s of [-1,1]){
        const c=bay(x,286+s*40,s>0?PI:0);
        if([0,3,9].includes(i)&&s===-1||[1,7,8,11].includes(i)&&s===1)
          stationaryCar(c,(s>0?PI:0)+rand(-.03,.03),tone[(i+2)%tone.length],i%3===0);
      }
    }
    for(const [i,x] of [192,226,278,311,345,402,436,470,794].entries()){
      const angle=i<2?-.091:0,c=bay(x,i<2?482:481,angle);
      if([2,4,7].includes(i))stationaryCar(c,angle,tone[i],i===4);
    }
    bay(692,480,0,true);bay(745,480,0,true);
    for(let j=0;j<12;j++){
      const q=443+j*5.788;
      strip(pk(708,q),pk(728,q+7),yGuide,yGuide+.007,.063,'inside',parkingWhite);
    }
    for(let i=0;i<3;i++){
      const c=bay(219,244+34*i,PI/2);
      if(i===1)stationaryCar(c,PI/2,tone[0],true);
    }
    const ticket=(x,yaw=0)=>{
      const p=pk(x,394);
      const v=(x,z)=>local(...p,yaw,x,z);
      strip(v(0,-1.319),v(0,.539),yGuide,yGuide+.008,.172,'inside',parkingWhite);
      flat([v(-.499,.484),v(.491,.484),v(0,1.471)],yGuide+.011,'inside',parkingWhite);
    };
    for(const x of [305,464,637,814])ticket(x,-PI*.5);
    for(const x of [282,409,540,684,814,942]){
      for(const v of [86,209,339,462]){
        const c=d2(x,v),w=x===282||x===942||v===86||v===462?.484:.351;
        for(const s of [-1,1])for(const a of [-1,1]){
          const p=offset(c,[s,a],w-.027);
          box(p[0],F1+.681,p[1],.124,1.327,.121,'metal','#393934');
          for(const h of [.278,.553,.828,1.103])box(p[0],F1+h,p[1],.131,.146,.128,'inside',parkingYellow);
        }
        for(const s of [-1,1]){
          const p=offset(c,[0,s],w+.002);
          textAt('P',p[0],F1+2.017,p[1],.495,.524,s>0?0:PI,'#f3efdb',{bg:'#567076',px:48});
        }
      }
      strip(d2(x,79),d2(x,494),ceiling-.389,ceiling-.015,.434,'inside','#9c9d98');
    }
    for(const z of [181,382]){
      for(let j=0;j<3;j++){
        const h=ceiling-.495-j*.113,k=z+5*j;
        bar(to3(d2(201,k),h),to3(d2(922,k),h),j?.049:.085,'metal',j?'#697a78':'#a73d33',9);
      }
      for(let u=224;u<=900;u+=51){
        const p=d2(u,z+4);
        box(p[0],ceiling-.849,p[1],.064,.106,1.272,'metal','#5d5850');
        for(const s of [-1,1])cylinder(p[0],ceiling-.439,p[1]+s*.593,.011,.81,'metal',STEEL);
      }
    }
    for(const z of [141,275,418]) {
      const h=ceiling-.593;
      for(let x=205;x<896;x+=71){
        const c=d2(x,z);
        box(c[0],h,c[1],1.613,.074,.133,'metal',STEEL);
        box(c[0],h-.047,c[1],1.55,.036,.09,'light','#f2fbf9');
        for(const s of [-1,1])cylinder(c[0]+s*.666,h+.27,c[1],.01,.562,'metal',STEEL,false,5);
      }
    }
    for(const [x,z,str,sub,yaw]of [[244,406,'← 出口','EXIT',-PI/2],[845,373,'电梯厅 →','LIFTS',PI],[886,232,'音乐厅 →','CONCERT HALL',0]]){
      const p=d2(x,z);
      callout(p,F1+2.711,yaw,str,sub,1.618,.396,'#436166');
      for(const s of [-1,1]){
        const t=local(...p,yaw,s*.638,0);
        cylinder(t[0],F1+3.267,t[1],.012,1.091,'metal','#696b6a');
      }
    }
    const left=westP(13/21),right=westP(16/21);
    const a=mix2(left,right,.5),u=unit(left,right),v=[-u[1],u[0]],b=offset(a,v,2.278);
    const width=len(left,right)-.163;
    walkBand(a,b,F1,groundAt(b)+.024,width,{rails:0,key:'floor',col:'#808789',depth:.14});
    for(const s of [-1,1]){
      const t=offset(offset(a,u,s*(width*.5-.102)),v,.377);
      cylinder(t[0],F1+.406,t[1],.093,.819,'metal','#323632',true);
      for(const k of [.347,.615])cylinder(t[0],F1+k,t[1],.098,.112,'inside',parkingYellow);
    }
    const label=offset(a,v,.757);
    callout(label,F1+3.27,rot(left,right),'停 车 场','PARKING',1.813,.428,'#475961');
  }

  // Southwest elevation. The doors in the two broad arcs line up with the
  // 2F terrace. A short balcony projects from 4F and the longer balcony steps
  // down one floor outside the auditorium, parallel to the changing tangent.
  const hillAt=(i,d=0)=>{
    const a=backWall[Math.max(0,i-1)],b=backWall[Math.min(backWall.length-1,i+1)];
    return offset(backWall[i],left(unit(a,b)),d);
  };
  function slopeEdges(a,b,y0,y1,width,half=.326){
    const n=left(unit(a,b));
    for(const s of [-1,1]){
      const q=offset(a,n,s*width/2),r=offset(b,n,s*width/2);
      beam(to3(q,y0-half),to3(r,y1-half),.694,.131,'pearl','#e6e5df');
      beam(to3(q,y0-.705),to3(r,y1-.705),.061,.09,'cove','#ffedce');
    }
  }
  function rearWalk(){
    const y=F2-.007;
    const depth=i=>i<3?3.802+i*.378:i<46?4.927:lerp(4.927,2.632,(i-46)/12);
    const outer=backWall.map((p,i)=>hillAt(i,depth(i)));
    slab([...backWall,...[...outer].reverse()],y,.334,'paving','#d8d5cd','stone','#a6aaa8',[],true,'clad','#b6b1a1');
    polySegments(outer,(a,b,i)=>{
      const u=unit(a,b),n=left(u);
      if(i<56){
        wall(a,b,Math.min(-.539,groundAt(a)-.4),y-.156,.245,'stone','#96948d',true);
        strip(a,b,y-.149,y+.137,.305,'clad','#c5c2bc',true);
        strip(a,b,y+.131,y+.158,.342,'stone','#66645d');
        // Narrow transparent guard set back from the coping.
        if(i>0)balustrade(offset(a,n,-.201),offset(b,n,-.201),y,y,1.043,{glass:'#a5c0c1',col:'#c2c3bf',rail:'#999a92'});
        strip(offset(a,n,-.469),offset(b,n,-.469),y+.001,y+.009,.042,'metal','#6d7066');
      }
      if(i%3===1&&i<53)strip(hillAt(i,.411),hillAt(i,depth(i)-.511),y+.001,y+.004,.033,'metal','#a59d8d');
    });
    // Corner landing against the west wall. The upper end is kept on this
    // side of the service drive and leaves the garage opening unobstructed.
    const Q=d2(163,594);
    slab([d2(147,551),d2(191,539),backWall[0],backWall[1],outer[1],Q,d2(150,594)],y,.369,'paving','#cccbc5','stone','#8f8982');
    const routeW=d2(145,446);
    const endW=groundAt(routeW)+.046;
    const mid=d2(166,550);
    stairRun(routeW,mid,endW,y,2.371,25,2,.889,{rails:3,key:'paving',col:'#bebbb3',depth:.337});
    slopeEdges(routeW,mid,endW,y,2.371);
    balustrade(d2(149,550),d2(150,594),y);
    balustrade(d2(150,594),Q,y);
    balustrade(Q,outer[1],y);
    strip(d2(153,591),outer[0],-.718,y-.183,.31,'stone','#8e877e',true);
    const below=outer[56],ledge=outer[58];
    const level=mix2(ledge,backWall[58],.5),endpoint=offset(level,left(unit(ledge,backWall[58])),8.519);
    const edgeWidth=2.566,eY=groundAt(endpoint)+.044;
    wall(outer[56],outer[58],-.672,y-.271,.256,'stone','#9a9587');
    balustrade(outer[56],outer[57],y);
    balustrade(outer[57],outer[58],y);
    stairRun(endpoint,level,eY,y,edgeWidth,26,2,1.107,{rails:3,key:'paving',col:'#c9c7bf',depth:.356});
    slopeEdges(endpoint,level,eY,y,edgeWidth);
    // Roof exit of the hill-side stair, visible from the foyer and the lawn.
    const base=hillAt(43,3.741),end=hillAt(46,3.741);
    const n=left(unit(base,end)),midp=mix2(base,end,.5),L=len(base,end);
    const pos=(xx,zz)=>offset(offset(midp,unit(base,end),xx),n,zz);
    const a=pos(-L/2,-.892),b=pos(L/2,-.892),c=pos(L/2,2.613),d=pos(-L/2,2.613);
    const terrace=y+.012,cover=y+2.612;
    wall(a,b,.106,cover,.16,'pearl',snow);
    wall(b,c,.084,cover,.163,'pearl',snow);
    wall(c,d,.094,cover,.178,'pearl',snow);
    wall(d,a,.076,y,.159,'pearl',snow);
    wallDoor(d,a,terrace,cover,1.914,1.494,{h:2.284,key:'pearl',col:snow,open:false});
    slab([a,b,c,d],cover+.178,.188,'paving','#b3b1aa','pearl','#eae7df',[],false);
    for(let j=0;j<8;j++){
      const z=y+1.554+.07*j;
      strip(pos(.235,2.706),pos(1.752,2.706),z,z+.049,.039,'metal','#657579');
    }
    function balcony(i,j,floor,depth,railStart=true,railEnd=true){
      const inn=[],out=[];
      for(let t=i;t<=j;t++){
        inn.push(hillAt(t,-.011));out.push(hillAt(t,depth));
      }
      slab([...inn,...[...out].reverse()],floor,.535,'paving','#d3d1cb','pearl','#e6e5df',[],true,'pearl','#f3f1ed');
      const adorn=(a,b)=>{
        strip(a,b,floor-.644,floor+.091,.136,'pearl','#f1f0e9');
        strip(a,b,floor-.683,floor-.629,.072,'cove','#fff4de');
        balustrade(a,b,floor,floor,1.107,{col:milk,rail:milk,glass:'#aec6c4'});
      };
      polySegments(out,adorn);
      if(railStart)adorn(inn[0],out[0]);
      if(railEnd)adorn(inn.at(-1),out.at(-1));
    }
    balcony(4,12,F4-.004,2.914);
    balcony(39,45,F4-.006,2.719,true,false);
    balcony(51,56,F3-.006,2.719,false,true);
    const hi=hillAt(45,1.375),lo=hillAt(51,1.375);
    stairRun(lo,hi,F3-.005,F4-.005,2.632,26,2,1.394,{key:'paving',col:'#d3d5d0',depth:.441,rails:3});
    slopeEdges(lo,hi,F3,F4,2.632,.316);
    // Seat walls are set on the outer side of the terrace, clear of the
    // entry bays. The backless benches face the façade.
    for(const i of [1,13,25,34,48]){
      const a=hillAt(i,depth(i)-1.346),b=hillAt(i+1,depth(i+1)-1.346);
      const n=left(unit(a,b)),yaw=rot(a,b);
      for(let n1=0;n1<5;n1++){
        const p=offset(a,n,(n1-2)*.11),q=offset(b,n,(n1-2)*.11);
        strip(p,q,y+.382,y+.455,.097,'proscenium','#95603b');
      }
      for(const t of [.164,.847]){
        const p=mix2(a,b,t);
        box(p[0],y+.181,p[1],.127,.399,.492,'metal','#585850',yaw);
      }
      const p=mix2(a,b,.5);
      collider(p[0],y+.223,p[1],len(a,b),.431,.479,yaw);
      for(const t of [.251,.753]){
        const p=world(to3(mix2(a,b,t),y+.455));
        seating.push({x:p[0],y:p[1],z:p[2],a:-(yaw0+yaw),label:'会堂南庭长凳',posture:{floorY:ground+y},scope:getZone(zone)});
      }
    }
  }
  const saplingMap=imageMap('ash.png');
  if(saplingMap)standard('sprig',{map:saplingMap,alphaTest:.401,roughness:.853},.071,.089);
  function nativeSapling(base,y,s){
    const pt=(v,h,t)=>[base[0]+v*s,y+h*s,base[1]+t*s];
    const root=pt(0,0,0),fork=pt(.084,2.738,-.061),apex=pt(-.091,5.081,.116);
    bar(root,fork,.105*s,'stone','#75624c',10);
    bar(fork,apex,.067*s,'stone','#716048',8);
    collider(base[0],y+1.403*s,base[1],.192*s,2.792*s,.192*s);
    for(let i=0;i<3;i++){
      const yaw=i*TAU/3+.193;
      bar(pt(.77*Math.cos(yaw),.042,.77*Math.sin(yaw)),pt(.06,1.714,-.011),.03*s,'stone','#9e895f');
    }
    cylinder(base[0]+.051,y+1.716*s,base[1]-.044,.118*s,.161*s,'metal','#686552',false,8);
    for(let i=0;i<17;i++){
      const t=i/17,angle=i*2.399,dx=Math.cos(angle),dz=Math.sin(angle);
      const r=rand(.664,1.571)*(1-.537*t),h=rand(3.315,4.582)+1.973*t;
      const start=pt(.051-.121*t,2.366+t*2.558,.013+.054*t),stem=pt(dx*r*.57,h-.603,dz*r*.569),end=pt(dx*r,h,dz*r);
      bar(start,stem,s*(.019+.014*(1-t)),'stone','#786750',6);
      bar(stem,end,.012*s,'stone','#826f52',5);
      for(let j=0;j<8;j++){
        const phase=angle+j*2.399+rand(-.286,.146),width=rand(.381,.706)*s;
        const a=rand(.262,1.057),anchor=mix3(stem,end,a);
        const jitter=(x,y,z)=>[anchor[0]+width*x,anchor[1]+width*y,anchor[2]+width*z];
        const ox=Math.cos(phase),oz=Math.sin(phase),up=rand(.214,1.026);
        const q=(d,e)=>jitter(ox*d-oz*e,up*d,oz*d+ox*e);
        const key=saplingMap?'sprig':'leaf';
        const col=saplingMap?pick(['#b4bd74','#ece49e','#bcbd71','#becb83']):pick(['#779541','#67862e','#98a642','#92b531']);
        quad(key,col,q(-.22,-.65),q(-.22,.649),q(1.218,.632),q(1.218,-.633),IDENTITY_UV,[.783,.713,1.092,1.153]);
      }
    }
  }
  function courtTrees(){
    const y=F2-.006;
    for(const i of [4,10,16,22,28,36]){
      const {a,b,p,u,n,yaw}=terraceGate(i),q=offset(p,n,3.731);
      const worldRect=(w)=>rect(-w,-w,w,w).map(([x,z])=>local(...q,yaw,x,z));
      const hole=worldRect(.666),frame=worldRect(.772);
      flat(frame,y+.022,'clad','#b6b3ab',[hole]);
      flat(hole,y+.018,'stone','#635541');
      for(let j=-5;j<=5;j++){
        for(const s of [-1,1]){
          const start=local(...q,yaw,j*.108,s*.22),end=local(...q,yaw,j*.108,s*.65);
          strip(start,end,y+.016,y+.034,.048,'metal','#726c60');
        }
      }
      nativeSapling(q,y+.018,rand(.823,1.21));
      shadow(q[0],y+.021,q[1],2.288,2.378,yaw,.852);
    }
  }

  // The north approach has a drain parallel to Chuangye Road, rows of tree
  // wells, a red hydrant and a short granite seat at the lawn edge.
  const extraTrees=[];
  function roadside(u){
    const v=u<=1136?-197+(u-1136)*.1451:u<=1338?-197+(u-1136)*.1287:-171+(u-1338)*.3837;
    return d2(u,v+(u>1338?65:61));
  }
  function hydrant(p,y){
    const red='#ae3530',dark='#5e4a40';
    for(const [h,r,l,c]of [[.063,.162,.11,dark],[.441,.094,.73,red],[.773,.132,.059,red],[.834,.102,.069,red],[.911,.054,.055,dark]])
      cylinder(p[0],y+h,p[1],r,l,'metal',c,h===.441,14);
    stamp('ball','metal',red,p[0],y+.846,p[1],.111,.081,.111);
    for(let s of [-1,1]){
      const q=[p[0]+s*.184,p[1]];
      bar(to3(p,y+.552),to3(q,y+.552),.065,'metal',red,10);
      bar(to3(q,y+.552),[p[0]+.22*s,y+.552,p[1]],.079,'metal',dark,11);
    }
  }
  function drainCover(a,b,y0,y1,w){
    const n=left(unit(a,b)),l=offset(a,n,-w*.5),r=offset(b,n,-w*.5),t=offset(b,n,w*.5),u=offset(a,n,w*.5);
    quad('metal','#515657',to3(l,y0),to3(r,y1),to3(t,y1),to3(u,y0));
    for(let j=0;j<6;j++){
      const q=j/5;
      beam(to3(mix2(l,u,q),y0+.009),to3(mix2(r,t,q),y1+.009),.017,.021,'aluminium','#85877e');
    }
    const count=Math.ceil(len(a,b)/.048);
    for(let i=0;i<count;i++) {
      const q=(i+.5)/count;
      const y=lerp(y0,y1,q)+.004;
      strip(mix2(l,r,q),mix2(u,t,q),y,y+.012,i%21?.011:.03,'metal','#878789');
    }
  }
  function forecourt(){
    const h=.118;
    const pZ=(u)=>Z(front(u))-.018;
    const grid=[911,951,993,1033,1088,1136,1171,1221,1267,1311,1338,1379,1428,1475,1514,1561];
    for(let i=1;i<grid.length;i++){
      const a=grid[i-1],b=grid[i],p=roadside(a),q=roadside(b),r=frontP(b),s=frontP(a);
      const n=left(unit(p,q));
      const y=groundAt(p)+.053,z=groundAt(q)+.053;
      const u=offset(p,n,.337),v=offset(q,n,.337);
      drainCover(u,v,y+.012,z+.012,.414);
      const a0=mix2(p,s,.328),b0=mix2(q,r,.328);
      const blocks=[[[p,q,b0,a0],[y,z,h,h]],[[a0,b0,r,s],[h,h,.096,.096]]];
      for(const [poly,Y]of blocks){
        const xyz=poly.map((t,j)=>to3(t,Y[j]));
        quad('paving',i%3?'#a6aaa6':'#a8ada9',...xyz,poly);
        cquad(...xyz,true);
      }
      quad('stone','#888780',to3(p,y),to3(q,z),to3(q,z-.198),to3(p,y-.198));
      if([1,grid.length-1].includes(i)){
        const rev=i===1;
        const u=rev?p:q,v=rev?s:r,k=rev?y:z,l=mix2(u,v,.328);
        quad('stone','#6c7168',to3(u,k),to3(l,h),to3(l,h-.397),to3(u,k-.389));
        quad('stone','#6c7168',to3(l,h),to3(v,.096),to3(v,-.279),to3(l,h-.397));
      }
    }
    // Level thresholds and the recessed A1 soffit follow independent arcs.
    const apron=[...path2(16,t=>frontP(lerp(entryA,entryB,t))),...path2(14,t=>entryP(lerp(1391,1123,t)))];
    slab(apron,.091,.237,'paving','#aaada9','stone','#7a7975');
    const existing=[[1033,-122],[1150,-105],[1265,-90],[1358,-68],[1467,-26],[917,-139]];
    const groves=[[1011,-60],[1070,-48],[1016,-4],[1087,9],[1445,16],[1508,38],[1440,67],[1501,103]];
    for(const [i,[u,v]]of [...existing,...groves].entries()){
      const p=d2(u,v);
      const road=roadside(u),ratio=clamp((p[1]-road[1])/(pZ(u)-road[1]));
      const y=ratio<.328?lerp(groundAt(road)+.053,h,ratio/.328):lerp(h,.096,(ratio-.328)/.672);
      const r=i<existing.length?.713:.657;
      const bed=theArc(p,r,0,TAU,26).slice(0,-1),edge=theArc(p,r+.066,0,TAU,26).slice(0,-1);
      flat(bed,y+.019,'green','#586e38');
      flat(edge,y+.032,'stone','#9d9a91',[bed]);
      rim(edge,y-.018,y+.031,'clad','#a09b91');
      shadow(p[0],y+.023,p[1],2.137,1.978,0,.852);
      if(i>=existing.length){
        const [x,g,z]=world(to3(p,y+.018)),s=rand(.849,1.187);
        if(testLocal)nativeSapling(p,y+.017,s);
        else extraTrees.push([x,z,i%2,6.568*s,.864,g,true]);
      }
      for(let j=0;j<16;j++){
        const a=rand(0,TAU),b=rand(.19,r-.12),t=offset(p,[Math.cos(a),Math.sin(a)],b);
        arcLeaf(to3(t,y+.027),a,.07,.144,.116,.127,pick(['#63793f','#7c8749','#546631']));
      }
    }
    for(const [A,B]of [[[921,-118],[932,11]],[[1548,-16],[1555,122]]]){
      const a=d2(...A),b=d2(...B);
      wall(a,b,-.275,.441,.591,'stone','#a7a8a2');
      strip(a,b,.439,.488,.608,'clad','#cdcbc4');
      for(let j=0;j<12;j++){
        const q=mix2(a,b,j/12);
        box(q[0],.462,q[1],.608,.052,.017,'stone','#827d76',rot(a,b)+PI/2);
      }
    }
    hydrant(d2(979,-73),.122);
    hydrant(d2(717,-38),groundAt(d2(717,-38)));
    hydrant(d2(723,-37),groundAt(d2(723,-37)));
    const sideA=offset(eastRecess[0],unit(eastRecess[0],eastRecess[3]),1.118),sideB=offset(eastRecess[3],unit(eastRecess[3],eastRecess[0]),-1.109);
    const n=left(unit(sideA,sideB));
    const stations=path2(12,t=>mix2(sideA,sideB,t));
    polySegments(stations,(a,b,i)=>{
      const p=offset(a,n,-2.103),q=offset(b,n,-2.103),y0=groundAt(p)+.033,y1=groundAt(q)+.033;
      const g=[to3(a,F1-.011),to3(b,F1-.011),to3(q,y1),to3(p,y0)];
      quad('paving','#c2c7c6',...g,[a,b,q,p]);cquad(...g,true);
      beam(to3(p,y0-.028),to3(q,y1-.028),.122,.074,'stone','#8c8e8a');
    });
  }

  function distantElevation(glazed) {
    const prev=seed,c=canvas(1024,1024);
    if(!c)return null;
    const n=1024;
    if(glazed){
      const colors=['#61808b','#5b7681','#658289','#708c93','#66747b'];
      paintRect(c,'#4b656d',0,0,n,n);
      for(let x=0;x<n;x+=64){
        const y0=0;
        let prevY=0;
        const tint=pick(colors);
        for(const h of [...sillBand,28]){
          const y=h/28*n;
          paintRect(c,tint,x+1.5,n-y,61.5,y-prevY-1.5);
          paintRect(c,'#90abb725',x+2,n-y,59,y-prevY-4);
          if(h<=4.5&&((x/64)%7<5)){
            for(let j=0;j<4;j++)paintRect(c,'#bdc2c1',x+2+j*15,n-y,1.6,y-prevY);
          }
          if(h<21&&random()<.17)paintRect(c,'#d7bf803b',x+2,n-y,59,y-prevY-2);
          paintRect(c,'#eaf0ec88',x,n-y,64,1.41);
          paintRect(c,'#303b3f',x,n-y+2,64,1.27);
          prevY=y;
        }
        paintRect(c,'#d8ddd8',x,0,5.4,n);
        paintRect(c,'#a8b3b1',x+5,0,3.8,n);
        paintRect(c,'#203d472f',x+9,0,5,n);
      }
    }else{
      paintRect(c,'#e0dfd9',0,0,n,n);
      for(let i=0;i<6;i++){
        const y=i*4.57+1;
        for(let x=0;x<1024;x+=31){
          if(random()<.186)continue;
          const h=rand(56,121),w=rand(7,17);
          const a=x+rand(1,11),b=(5-i)*n/6+rand(23,41);
          paintRect(c,'#b7bbb5',a-1,b-2,w+3,h+3);
          paintRect(c,'#3d5157',a,b,w,h);
          paintRect(c,'#617176',a,b+2,w*.368,h-2);
          paintRect(c,'#b1bbb9',a,b+h*.391,w,1.042);
        }
      }
      paintRect(c,'#475963',268,n-17.2/28*n,585,17.2/28*n);
      for(let i=1;i<23;i++)paintRect(c,'#6b7c7e',266+i*26.4,n-17.2/28*n,2,17.2/28*n);
      for(const h of [F2,F3,F4])paintRect(c,'#283a45',268,n-h/28*n,585,9);
    }
    noise(c,glazed?7:9);
    seed=prev;
    const tex=map(c);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex;
  }
  function horizon(){
    standard('quickGlass',{roughness:.272,map:distantElevation(true),metalness:.246},.035,.168);
    standard('quickEast',{roughness:.637,map:distantElevation(false)},.065,.055);
    function face(a,b,t0,t1,key='quickGlass',col='#e3edf0'){
      const ha=roofAt(a)-.216,hb=roofAt(b)-.211;
      const vs=[to3(a,-.312),to3(b,-.312),to3(b,hb),to3(a,ha)];
      quad(key,col,...vs,[[t0,0],[t1,0],[t1,hb/28],[t0,ha/28]],[.662,.649,1,1]);
    }
    const frontCurve=path2(31,t=>frontP(lerp(facadeA,facadeB,t)));
    const backCurve=path2(21,t=>rearP(lerp(rearA,rearB,t)));
    const side=[eastP(0),eastP(eastA),eastCorner,eastP(1)];
    const poly=[...frontCurve,...side.slice(1,-1),...[...backCurve].reverse()];
    for(const curve of [frontCurve,backCurve,[frontCurve[0],backCurve[0]]]){
      let u=0;
      polySegments(curve,(a,b)=>{
        const next=u+len(a,b)/25.518;
        face(a,b,u,next);u=next;
      });
    }
    polySegments(side,(a,b,i)=>{
      const uv=[0,eastA,eastB,1];
      face(a,b,uv[i],uv[i+1],'quickEast',snow);
    });
    const pivot=to3(d2(741,264),19.94);
    polySegments(poly,(a,b)=>{
      const s=roofAt(a),t=roofAt(b);
      tri('pearl','#d5d4d1',pivot,to3(a,s),to3(b,t));
      quad('pearl',snow,to3(a,s-.434),to3(b,t-.434),to3(b,t),to3(a,s));
    },true);
    cylinder(roundCenter[0],19.348,roundCenter[1],11.847,2.385,'pearl',snow,false,32);
    const a=frontP(1984),b=frontP(1779),u=unit(a,b),out=left(u),yaw=rot(a,b);
    for(const [str,y,w,h]of [['SUSTech',22.721,8.7,2.318],['CONVENTION CENTER',20.721,13.837,1.206],['南方科技大学  会议中心',18.811,11.07,1.202]]){
      const p=offset(offset(a,u,w*.5+.557),out,1.03);
      textAt(str,p[0],y,p[1],w,h,yaw,'#f16b36',{px:55,weight:750});
    }
  }
  function farShell(){
    const g=zones.horizon.clone();
    g.name='南科大会堂 · 远景';g.position.copy(group.position);g.quaternion.copy(group.quaternion);
    g.visible=true;
    g.traverse(o=>{o.castShadow=false;o.receiveShadow=false;});
    zones.horizon.visible=false;
    return g;
  }
  function localVisibility(camera){
    const [x,y,z]=localCamera(camera),[u,v]=units([x,z]),[a,b]=mxz(x,z);
    const d=Math.hypot(Math.max(Math.abs(x)-66,0),Math.max(Math.abs(z)-33,0),Math.max(y-26,0));
    const near=d<101;
    const music=y<13.123&&y>-.269&&a>-12.94&&a<12.94&&b>-19.96&&b<19.916;
    const congress=y>=F2-.161&&y<12.989&&u>282&&u<942&&v>86&&v<456;
    const salon=y>F4-.15&&Math.hypot(x-roundCenter[0],z-roundCenter[1])<roundRadius-.092;
    const musicView=music||(a>-21&&a<23.8&&b>-13.04&&b<31.22&&y<13.41);
    const parking=y<F2-.121&&u<942&&v>80&&v<523;
    const social=near&&!music&&!congress&&!salon&&!parking;
    const interior=music||congress||salon||parking;
    const garage=(y<5.589&&u<1077&&v<594&&v>-132&&u>25);
    const upper=(y>10.105&&y<21.797&&u<1094&&v>-299&&v<867);
    const active={
      horizon:!near,movingDoors:near&&!salon&&!music&&d<49,plate:near,roof:near,envelope:near,
      approach:near&&v<434&&!music&&!congress&&!salon,
      terraces:near&&(v>347||y>21)&&!music&&!congress&&!salon&&!parking,
      bowl:near&&!salon&&!congress&&!parking&&(musicView||u>1322||v>597),
      stage:musicView,audience:musicView,
      congress:near&&!music&&!salon&&!parking&&u<1325&&y>3.341,
      delegates:!music&&!salon&&u>130&&u<1191&&v>2&&v<799&&y>F2-.491&&y<F4+.231,
      round:near&&(y>11.911||d>17)&&!music&&!congress, 
      dais:!congress&&upper&&u>241&&u<875&&v>12&&v<632,
      suites:upper&&!congress&&!salon,
      services:!music&&!salon&&d<33&&((u>1325||u<393)||b>19.98&&Math.abs(a)<14.93),
      garage:garage&&!music&&!congress&&!salon,
      circulation:d<54&&!music&&!salon,
      foyer:near&&!salon&&(social||congress||music||parking&&u>740)
    };
    for(const key in zones)zones[key].visible=active[key]??near;
  }

  function update(dt,elapsed,camera,nightFraction=0) {
    const t=clamp(nightFraction);
    for(const f of nights)f(t);
    if(!camera?.position)return;
    localVisibility(camera);
    for(const fn of animations)fn(dt,elapsed,camera,t);
  }
  const frontGlass=(u,points=entryP)=>{const [x,z]=points(u);return [baseX+cc*x+ss*z,baseZ-ss*x+cc*z]};
  // A1 is recessed 1.6–2.3 m behind the curve of the upper storeys.
  // The laminated, heat absorbing panel and its external shading fins
  // continue from the north-west corner to the far end above the doors.
  const arcs=[126,353,581,853,1129,1428,1708,1998].slice(1).map((u,i)=>{
    const lo=[126,353,581,853,1129,1428,1708][i];
    return [frontGlass(u,frontP),frontGlass(lo,frontP),ground+(i===4?9.537:-.087),ground+roofAt(frontP(u)),86,.164,.523,.125,1.21]
  });
  const releaseCoats=testLocal?null:glazing([mat.glass,mat.courtGlass,mat.bluepane],[
    [frontGlass(1391),frontGlass(1123),ground+.015,ground+9.666,58,.087,.579,.311,.914],...arcs
  ],{iron:true});
  function dispose(){
    releaseCoats?.();
    const items=new Set([...materials,...textures,...protos.values()]);
    for(const g of [group,far,...colliders.map(o=>o.mesh)])g?.traverse?.(o=>{
      if(o.geometry)items.add(o.geometry);
      if(o.material)for(const m of [].concat(o.material))items.add(m);
      if(o.isInstancedMesh)items.add(o);
    });
    items.forEach(o=>o?.dispose?.());
  }
  inZone('plate',()=>{floorplates();steelColumns();loft();});
  inZone('roof',canopy);
  inZone('envelope',()=>{outsideSkin();sidePortal();emblems();});
  inZone('circulation',()=>{corePartitions();broadStair();});
  inZone('bowl',()=>{musicTier(false);musicTier(true);inZone('plate',auditoriumWalls);acousticCanopy();});
  inZone('stage',()=>{stageDeck();concertGrand();stageScreens();traveler();});
  inZone('congress',congress);
  inZone('foyer',()=>{foyer();entranceStone();});
  inZone('suites',upperRooms);
  inZone('round',circularAuditorium);
  inZone('services',serviceRooms);
  inZone('garage',parking);
  inZone('terraces',()=>{rearWalk();courtTrees();});
  inZone('approach',forecourt);
  inZone('horizon',horizon);
  houseMaterials();
  follow('A1 入口',d3(1244,1.73,-45),d3(1254,4.34,124));
  follow('音乐厅 · 舞台',M3(-1.366,stageY+1.65,-1.482),M3(1.6,4.954,11.517));
  follow('音乐厅 · 池座',M3(5.61,F2+1.65,19.019),M3(-1.026,3.299,-5.476));
  follow('音乐厅 · 楼座',M3(-5.647,F3+1.65,19.019),M3(2.356,4.38,-4.626));
  follow('二层会议厅',d3(612,F2+1.65,439),d3(612,F2+2.333,110));
  follow('二层前厅',d3(1069,F2+1.65,571),d3(947,F2+2.75,478));
  follow('四层圆形报告厅',Q3(-.314,F4+1.661,-3.857),Q3(.136,F4+2.723,4.676));
  postures.finish();
  finishBatches();
  const far=farShell();
  return { group, far, staff, colliders, extraTrees, spawns, doors, lifts, kinematics, update, dispose, seating, interact, rehearsal };
}
