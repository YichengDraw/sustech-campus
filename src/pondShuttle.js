import pondHorizon from './pondHorizon.webp';
// Parked carts outside Lynn's south footbridge. Coordinates from the 2021
// June node 53 panorama, looking back at the parking strip and its curb.
// The cart's longitudinal axis is local +X, from the front wheel to the rear.
import {T,V,TAU,PI,D,H,point,rng,addBox,standard,landmarkGroup,signal} from './base.js';
import {Batch} from './geom.js';
import {solid} from './parts.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const snow=0xdde5e8,blue=0xb6c5d1,seal=0x1c2426,metal=0x959d9f,ash=0x414b4d,chrome=0xcdd3d5;
const rowX=[.038,.981,1.925,2.854];
const forward=V(0,0,1);
function tools(b){
 const round=(x,y,z,w,h,d,r,c,a=0,n=1)=>b.put(new RoundedBoxGeometry(w,h,d,n,r),'white',x,y,z,1,1,1,a,c);
 const box=(x,y,z,w,h,d,c,a=0)=>b.box('white',x,y,z,w,h,d,a,c);
 const pole=(p,q,r,c=seal,n=8,t=1)=>b.rod('white',p,q,r,c,n,t);
 const trim=(ps,r,c,n=6)=>{for(let i=1;i<ps.length;i++)pole(ps[i-1],ps[i],r,c,n)};
 const disc=(x,y,z,r,d,c,n=20)=>pole([x,y,z-d/2],[x,y,z+d/2],r,c,n);
 const torus=(x,y,z,r,t,c,axis=null,n=32,l=8)=>{
   const a=axis?new T.Quaternion().setFromUnitVectors(forward,V(...axis).normalize()):0;
   b.put(new T.TorusGeometry(r,t,l,n),'white',x,y,z,1,1,1,a,c);
 };
 const surface=(nx,ny,p,c)=>{
   const f=new T.BufferGeometry(),xyz=[],uv=[],indices=[];
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
     const u=i/nx,v=j/ny;
     xyz.push(...p(u,v));uv.push(u,v);
     if(i&&j){const a=j*(nx+1)+i;indices.push(a-nx-2,a-nx-1,a,a-nx-2,a,a-1)}
   }
   f.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   f.setAttribute('uv',new T.Float32BufferAttribute(uv,2));f.setIndex(indices);
   f.computeVertexNormals();
   b.put(f,'white',0,0,0,1,1,1,0,c);
 };
 return {round,box,pole,disc,torus,trim,surface}
}
function screenPt(u,f,extra=0){
 const v=u*2-1;
 const crown=.105*v*v+.034*v**8;
 return [-.955+.111*f+.321*f*f+crown+extra,.827+.961*f+.021*(1.-v*v),(.661-.041*f)*v]
}
function body(b){
 const {box,round,pole,trim,surface}=tools(b);
 // The roof has a deep drip edge, a raised central panel and bolted feet.
 round(1.452,1.863,0,4.134,.112,1.486,.055,snow,0,3);
 round(1.444,1.927,0,3.781,.067,1.108,.032,snow,0,2);
 round(1.453,1.801,0,4.119,.026,1.471,.012,blue);
 round(1.364,.267,0,4.214,.124,1.034,.057,blue);
 round(1.387,.327,0,4.167,.028,1.052,.012,0x77484a);
 for(const [x,w] of [[-.529,.349],[1.394,2.083],[3.309,.291]]){
   round(x,.267,0,w,.118,1.408,.031,blue);
   round(x,.327,0,w,.028,1.398,.011,0x73373f)
 }
 // Formed front valance circles the headlights and returns toward the cab.
 surface(26,9,(u,v)=>{
   const x=2*u-1;
   return [-.911+.113*x*x+.081*x**8-.055*v+.026*v*v,.26+.571*v+.021*(1.-x*x),.714*x];
 },snow);
 round(3.324,.45,0,.349,.415,1.402,.046,snow);
 for(const s of [-1,1]){
   const u=s>0?1:0;
   const p=Array.from({length:18},(_,i)=>screenPt(u,i/17));
   const hints=[[-.735,.284,.683*s],[-.743,.674,.69*s],p[0],...p.slice(1),[-.331,1.812,.63*s]];
   // Bend a continuous tube at the drip edge and fascia return.
   const pillar=new T.CatmullRomCurve3(hints.map(q=>V(...q)));
   b.put(new T.TubeGeometry(pillar,41,.052,12,false),'white',0,0,0,1,1,1,0,snow);
   round(-.749,.651,.681*s,.093,.332,.051,.021,snow,[0,0,.147]);
   for(const x of [.337,1.864,3.274]){
     pole([x,.491,.626*s],[x-.033,1.798,.625*s],.024,snow,10,.874);
     box(x-.029,1.764,.628*s,.071,.081,.057,blue);
     pole([x-.05,1.762,.639*s],[x+.04,1.762,.639*s],.012,metal)
   }
   for(const a of [0,2.807]){
     // Moulded arch with a circular reveal and a straight upper lip.
     surface(18,3,(u,v)=>{
       const t=PI*u;
       const x=a-.354*Math.cos(t),y=.231+.329*Math.sin(t);
       return [x,y+v*(.647-y),s*(.713+.015*Math.sin(PI*v))];
     },snow);
     const lip=Array.from({length:24},(_,i)=>{
       const t=PI*i/23;
       return [a-.331*Math.cos(t),.248+.333*Math.sin(t),s*.724];
     });
     b.put(new T.TubeGeometry(new T.CatmullRomCurve3(lip.map(p=>V(...p))),36,.027,12,false),'white',0,0,0,1,1,1,0,snow);
     surface(24,2,(u,v)=>[a-.334*Math.cos(PI*u),.249+.325*Math.sin(PI*u),s*(.718-v*.197)],0x44444a);
     surface(24,2,(u,v)=>[a-.338*Math.cos(PI*u),.155+v*(.096+.328*Math.sin(PI*u)),s*.532],0x343638);
     if(s===1)round(a,.611,0,.715,.101,1.43,.045,snow);
     for(const wall of [-1,1])box(a+wall*.331,.445,s*.641,.029,.307,.15,blue)
   }
   round(1.395,.287,.726*s,2.023,.088,.033,.014,metal);
   pole([-.789,.535,.715*s],[-.808,.379,.721*s],.014,metal);
   for(const x of [.981,1.925]){
     if(s===1)round(x,.497,0,.503,.329,1.274,.055,0xd9e2e5);
     box(x,.625,s*.641,.474,.011,.008,metal)
   }
 }
}
function hardware(b){
 const {box,round,pole,trim,disc,torus,surface}=tools(b);
 round(1.311,.197,0,4.34,.116,1.097,.043,seal);
 round(3.49,.319,0,.151,.143,1.473,.044,seal);
 round(-.821,.271,0,.199,.076,1.446,.033,seal);
 for(const s of [-1,1]){
  for(const u of [0,2.807]){
    const h=.251,t=s*.619;
    disc(u,h,t,.231,.152,0x1d2326,28);
    torus(u,h,t,.177,.074,0x151a1d,null,30,10);
    torus(u,h,s*.675,.187,.017,0x232b2d);
    torus(u,h,s*.69,.164,.009,0x232729);
    for(let j=0;j<42;j++){
      const t=TAU*j/42;
      const X=u+.246*Math.cos(t),Y=h+.246*Math.sin(t);
      pole([X,Y,s*.585],[X-.004*Math.sin(t),Y+.004*Math.cos(t),s*.655],.0045,0x191d1f,5);
    }
    disc(u,h,s*.708,.137,.027,metal);
    disc(u,h,s*.726,.114,.012,0x283033);
    torus(u,h,s*.729,.125,.009,chrome);
    disc(u,h,s*.74,.052,.022,chrome);
    disc(u,h,s*.754,.024,.009,ash);
    for(let j=0;j<7;j++){
      const a=j*TAU/7,z=s*.742;
      const X=Math.cos(a),Y=Math.sin(a);
      pole([u+X*.025,h+Y*.025,z],[u+X*.114,h+Y*.114,z],.013,chrome,6,1.43);
      disc(u+X*.041,h+Y*.041,s*.758,.006,.005,seal,7)
    }
  }
  // Chrome bezel seated into the nose, with a shallow aspheric front.
  for(const [z,h,r,c] of [[.498,.448,.049,0xbfcfd4],[.604,.524,.027,0xc75526]]){
    const q=-.934+.113*(z/.714)**2+.081*(z/.714)**8;
    const normal=V(-1,.037,s*(.445+.22*Number(z>.55))).normalize();
    const hub=V(q,h,z*s);
    const tip=t=>hub.clone().addScaledVector(normal,t).toArray();
    pole(tip(-.019),tip(.011),r+.009,0x555b5b,22);
    pole(tip(.009),tip(.012),r,c,28);
    torus(...tip(.012),r+.003,.005,chrome,normal.toArray(),28);
    if(r>.035){
      torus(...tip(.014),r-.004,.003,0x646b6c,normal.toArray(),26);
      pole(tip(.013),tip(.014),r*.789,0x737b7d,22);
    }
    const R=new T.Quaternion().setFromUnitVectors(forward,normal);
    b.put(new T.SphereGeometry(1,19,12),'white',...tip(.0125),r*.694,r*.694,r*.245,R,c);
    if(r>.04)for(let i=-2;i<=2;i++){
      const L=.024-.0022*i*i;
      const v=hub.clone().addScaledVector(normal,.023-.00132*i*i);
      const end=k=>v.clone().add(V(i*.0101,k*L,0).applyQuaternion(R)).toArray();
      pole(end(-1),end(1),.0016,0xe0e9e6,5)
    }
    if(r>.04)trim(Array.from({length:17},(_,i)=>{
      const u=i/16,h=.409+.221*Math.sin(u*PI*.536),t=.416+.244*(1.-Math.cos(u*PI*.5));
      const w=t/.714,v=(h-.26-.021*(1.-w*w))/.571;
      return [-.913+.113*w*w+.081*w**8-.055*v+.026*v*v,h,s*t];
    }),.00144,0x939b99)
  }
  round(3.486,.449,s*.542,.046,.154,.162,.018,0x993e33);
  box(3.513,.486,s*.542,.013,.037,.149,0xe69735);
  round(.113,1.299,.808*s,.056,.242,.118,.026,seal,[0,s*.276,-.095]);
  round(.141,1.296,.81*s,.013,.202,.092,.006,0x799294,[0,s*.276,-.095]);
  trim([[.336,1.17,.632*s],[.32,1.17,.734*s],[.189,1.171,.805*s],[.113,1.179,.811*s]],.014,seal,8)
 }
 for(const u of [0,2.807])disc(u,.252,0,.044,1.205,ash);
 round(-.96,.275,0,.036,.139,.291,.016,0xb64d2a);
 for(let j=0;j<5;j++){
   const z=.042*(j-2);
   for(let k of [-1,1])box(-.981,.278,z+.011*k,.006,.047,.004,0xf9dfbd);
   for(let k of j===1?[-1,0,1]:[-1,1])box(-.981,.278+.023*k,z,.006,.004,.023,0xf9dfbd);
 }
 // Enamel roundel, with an abstract mountain line.
 for(const [x,r,c]of [[-.947,.081,0x616968],[-.953,.074,0xe0e2dd],[-.958,.061,0xa94337],[-.962,.052,0xf2eee1]]){
   pole([x+.016,.541,0],[x,.541,0],r,c,32)
 }
 trim([[-.965,.512,-.037],[-.965,.551,-.012],[-.965,.539,0],[-.965,.568,.012],[-.965,.512,.036]],.007,0xb04134);
 round(-.792,.943,.25,.025,.205,.413,.012,0x7db7b6,[0,0,-.391]);
 round(-.81,.877,.25,.032,.025,.425,.011,0x57938e,[0,0,-.391]);
 round(-.605,.809,.016,.378,.147,1.213,.059,0x6b7c78);
 for(let i=0;i<6;i++)box(-.411,.824,.196+.046*i,.013,.034,.026,i%2?0x938e77:0x232e2e);
 // Lamination bead, lower wiper pivot, and blade on the bowed glass.
 for(let v of [.003,.993]){
  const p=Array.from({length:20},(_,i)=>screenPt(i/19,v,-.007));
  trim(p,.017,seal,7)
 }
 for(let u of [.001,.999])trim(Array.from({length:10},(_,i)=>screenPt(u,i/9,-.006)),.011,seal);
 pole([-.977,.748,.221],[-1.006,.748,.221],.029,seal,10);
 trim([[-1.002,.745,.221],[-.977,.957,-.108],[-.913,1.156,-.372]],.009,seal,7);
 trim(Array.from({length:16},(_,i)=>screenPt(.096+.337*i/15,.383-.247*i/15,-.025)),.011,0x121e20);
 // Route number on a little turquoise card above the driver's line of sight.
 const base=screenPt(.132,.759,.002);
 box(base[0],base[1],base[2],.015,.207,.164,0x008d9b,[0,.263,-.527]);
 const digit=[[-.039,.043],[-.031,.061],[.021,.059],[.042,.041],[.039,.014],[-.037,-.041],[-.038,-.057],[.045,-.059]];
 trim(digit.map(([w,h])=>[base[0]+h*.582-w*.288-.018,base[1]+h,base[2]+w]),.009,0xe3eee7);
 // Each row's rail bends at the seat pan. The arm rests face the open aisle.
 for(let j=0;j<rowX.length;j++){
   const u=rowX[j];
   for(const s of [-1,1]){
     const a=s*.623;
     trim([[u-.189,.621,a],[u-.189,.879,a],[u-.168,.902,a],[u-.125,.914,a],[u+.182,.914,a],[u+.228,.891,a],[u+.231,.697,a]],.017,seal,8);
     pole([u+.226,.621,s*.476],[u+.256,1.121,s*.476],.017,seal);
     if(j>0)box(u-.275,.447,s*.534,.012,.085,.088,ash)
   }
   if(j===2)disc(u-.085,.505,.649,.078,.014,seal);
   round(u,.652,0,.49,.036,1.221,.017,ash)
 }
 const a=[-.486,.743,-.263],z=[-.282,.968,-.263];
 pole(a,z,.028,seal,10,1.47);torus(...z,.156,.013,seal,[.692,.722,0],26);
 for(let i=0;i<3;i++){
   const t=TAU*i/3;
   pole(z,[z[0]+.107*Math.cos(t),z[1]-.102*Math.cos(t),z[2]+.141*Math.sin(t)],.014,ash)
 }
 box(-.418,.405,-.289,.104,.026,.112,seal,[0,0,-.377]);
 box(-.413,.409,-.131,.104,.026,.073,seal,[0,0,-.377]);
}
function upholstery(b){
 const {round,box}=tools(b);
 for(let i=0;i<rowX.length;i++){
   const u=rowX[i],a=i===0?.739:.729;
   for(let s of [-1,1])round(u,a,s*.299,.471,.115,.585,.053,0xb5b6a9,0,2);
   round(u+.21,1.018,0,.117,.385,1.171,.057,0xc5c7bb,[0,0,-.073],2);
   box(u+.154,1.023,0,.014,.317,.017,0x999984,[0,0,-.071])
 }
}
// Radiance centred on the front of the cart. Three linear sweeps were
// captured on site in the model, with the vehicle removed. Vertical third
// 0 is a sunny afternoon, 1 is overcast, 2 is the exterior at night.
const envGlass=new T.TextureLoader().load(pondHorizon);
envGlass.wrapS=T.RepeatWrapping;
envGlass.colorSpace=T.NoColorSpace;
envGlass.name='南池曲桥 · 晴、阴、夜';
const lobe=`
 uniform sampler2D scMap;
 uniform float scNight,scWet,scCloud,scClock,scRate;
 vec3 scSample(vec2 st,float id,float lod){
    vec2 uv=vec2(st.x,1.-(id+clamp(st.y,.017,.983))*.33333333);
    return (exp2(9.5*textureLod(scMap,uv,lod).rgb)-1.)/63.;
 }
 vec3 scLookup(vec3 p,vec3 d,float blur){
   // Parallax to the wall and the sloping parking surface.
   float x=p.x+166.69;
   float dz=.00399*x+.128442;
   float h=d.z-dz*d.x;
   float t=clamp((p.z-247.733-x*(.001995*x+.128442))/max(.02,-h),4.,55.);
   vec3 hit=p+d*t;
   float crossWall=smoothstep(.04,.32,-h)*(1.-smoothstep(36.,42.,abs(hit.x+166.69)))*(1.-smoothstep(37.05,38.8,hit.y));
   float rng=mix(26.,t,crossWall);
   rng=min(rng,(p.y-22.10)/max(.01,-d.y));
   vec3 dir=normalize(p-vec3(-139.725,23.518,266.741)+max(.35,rng)*d);
   vec2 st=vec2(atan(dir.x,-dir.z)*.15915494+.5,.5-asin(clamp(dir.y,-.99999,.99999))*.31830989);
   vec3 sun=scSample(st,0.,blur),gray=scSample(st,1.,blur);
   vec3 day=mix(sun,gray,smoothstep(.47,.933,scCloud));
   return mix(day,scSample(st,2.,blur),scNight);
 }
 float scHash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.123,.3547,.283));
   q+=dot(q,q.yxz+17.828);return fract((q.x+q.y)*q.z);
 }
 vec3 scRain(vec2 pos, float scale){
   vec2 xy=pos*scale;
   vec2 g=floor(xy);
   float rnd=scHash(g+.715);
   vec2 ctr=.173+.654*vec2(scHash(g),scHash(g+12.23));
   vec2 q=(fract(xy)-ctr)*vec2(1.,.847);
   float rad=.048+.153*rnd*rnd;
   float len=length(q)/rad;
   float live=smoothstep(.38,.914,scWet)*smoothstep(.56,.88,scHash(g+9.12));
   live*=mix(.46,1.,smoothstep(.31,8.,scRate));
   float diff=min(1.,fwidth(len)*.59+.03);
   float rim=(1.-smoothstep(.84-diff,.94+diff,len))*live;
   return vec3(q/rad*rim,rim);
 }
`;
function polish(m,code,key){
 const old=m.onBeforeCompile;
 m.onBeforeCompile=function(s,r){
  old.call(this,s,r);
  Object.assign(s.uniforms,{scMap:{value:envGlass},scNight:signal.night,scWet:signal.wet,scCloud:signal.cloud,scClock:signal.time,scRate:signal.rainRate});
  s.fragmentShader=lobe+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 scP=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec3 scD=normalize(-vViewPosition*mat3(viewMatrix));
    vec3 scN=normalize(normal*mat3(viewMatrix));
    float scMu=1.-clamp(abs(dot(scN,scD)),0.,1.);
    `+code+'\n#include <opaque_fragment>');
 };
 m.customProgramCacheKey=()=>'pond-wrap-'+key;
 return m
}
function paint(){
 const m=standard('南池 · 车体烤漆',0xffffff,.233,.094,{vertexColors:true,side:T.DoubleSide});
 return polish(m,`
   vec3 scLight=scLookup(scP,reflect(scD,scN),2.41);
   float clearcoat=.024+.229*pow(scMu,4.31);
   float scPaint=dot(diffuseColor.rgb,vec3(.27,.67,.06));
   outgoingLight*=mix(vec3(.994),vec3(.958,1.012,1.086),smoothstep(.28,.71,scPaint));
   outgoingLight=mix(outgoingLight,min(scLight,vec3(3.4)),clearcoat);
 `,'paint3')
}
function glazing(){
 const m=standard('南池 · 夹层风挡',0x8eb9b7,.101,.156,{envMapIntensity:.36,transparent:true,opacity:.493,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,vertexColors:true});
 polish(m,`
    vec3 scRel=scP-vec3(-138.929,22.16,266.926);
    vec2 scPos=vec2(dot(scRel.xz,vec2(-.22613,.9741)),scRel.y);
    vec3 bead=(scRain(scPos,52.4)+scRain(scPos.yx+vec2(.745,.912),107.39).yxz*.67);
    vec3 scTransverse=vec3(-.22613,0.,.9741);
    vec3 scFacet=normalize(scN+.68*(bead.x*scTransverse+bead.y*vec3(0.,1.,0.)));
    vec3 scL=scLookup(scP,reflect(scD,scFacet),.85+.216*scWet);
    vec3 scGlare=outgoingLight*vec3(.167,.271,.279);
    float extra=.046+.137*scMu+.19*pow(scMu,4.);
    vec3 scBase=vec3(.021,.089,.076)*(1.-.914*scNight);
    vec3 scMirror=min(scL,vec3(4.56))*vec3(.846,.978,1.);
    float scA=.519+.11*scMu+.283*pow(scMu,3.85)+.172*bead.z;
    outgoingLight=scGlare+.76*scBase+scMirror*(.562+extra+.279*bead.z);
    diffuseColor.a=clamp(scA,.16,.891);
 `,'laminate4');
 const g=solid('南池 · 接驳车风挡',b=>tools(b).surface(48,21,(u,v)=>screenPt(u,v),0xffffff),m);
 g.castShadow=false;g.renderOrder=3;
 return g
}
function scooter(b){
 const {box,round,pole,disc,torus,trim,surface}=tools(b);
 for(let x of [0,1.209]){
   torus(x,.217,0,.162,.056,seal,null,30);
   disc(x,.217,0,.118,.111,0x30383c);
   for(let s of [-1,1])torus(x,.217,s*.063,.104,.009,metal);
   for(let j=0;j<6;j++){
     const a=TAU*j/6;
     pole([x,.217,.064],[x+.107*Math.cos(a),.217+.107*Math.sin(a),.064],.009,metal)
   }
   for(let s of [-1,1])pole([x,.217,.077*s],[x+(x>1?-.189:.182),.543,.074*s],.019,seal);
 }
 for(const x of [0,1.209]){
   surface(22,8,(u,v)=>{
     const t=PI*(.028+.871*u),a=(v-.5)*PI,r=.246+.032*Math.cos(a);
     return [x-.018-r*Math.cos(t),.218+r*Math.sin(t),.082*Math.sin(a)]
   },x?0x232731:0x29333c);
   disc(x,.217,0,.122,.128,0x575754,18);
   disc(x,.217,0,.109,.134,0x1b2329,18)
 }
 round(.681,.198,0,.973,.106,.396,.044,0x242834);
 for(let i=0;i<8;i++)box(.537,.251,.031*(i-3.5),.321,.009,.008,0x333d44);
 round(.724,.336,0,.173,.232,.327,.064,0x262b2c,[0,0,.168]);
 round(.199,.569,0,.153,.393,.375,.074,0x141d22,[0,0,-.262],2);
 for(let s of [-1,1]){
   trim([[.096,.375,s*.171],[.117,.489,s*.173],[.218,.782,s*.133],[.271,.864,s*.12]],.009,0x859398);
   pole([.263,.946,.211*s],[.267,.93,.372*s],.024,0x181e23,10);
   trim([[.269,.965,.193*s],[.24,1.001,.217*s],[.203,.997,.33*s]],.007,metal);
   trim([[.194,.965,.227*s],[.144,.914,.173*s],[.168,.832,.071*s]],.005,0x192126);
   round(.138,.511,.172*s,.081,.065,.031,.014,0xcbdee3,[0,0,-.182]);
   round(.751,.426,.181*s,.094,.079,.041,.019,0x212931);
   round(1.323,.488,.186*s,.264,.057,.018,.008,0xacb3b2,[0,0,.11]);
   for(let i=0;i<8;i++)box(.866+.028*i,.517,.197*s,.014,.044,.007,0x1d3e54,[0,0,-.416]);
   trim([[1.098,.503,.18*s],[1.328,.523,.206*s],[1.465,.586,.212*s],[1.494,.545,.207*s],[1.485,.477,.205*s]],.012,chrome)
 }
 round(.309,.981,0,.059,.089,.178,.027,ash,[0,0,.481]);
 round(.333,.997,0,.027,.052,.119,.011,0xbdcfba,[0,0,.481]);
 round(.348,1.003,0,.013,.034,.057,.006,0x596368,[0,0,.481]);
 round(1.061,.444,0,.643,.244,.389,.107,snow,0,2);
 round(.936,.592,0,.624,.156,.367,.066,seal);
 round(.207,.621,0,.149,.607,.366,.072,0x1b2229,[0,0,-.235],2);
 round(.232,.935,0,.186,.163,.277,.069,seal);
 round(.132,.949,0,.031,.097,.158,.014,0xd1d7c2);
 pole([.265,.952,-.353],[.265,.952,.353],.019,seal,9);
 for(let s of [-1,1]){
   trim([[.268,.949,.208*s],[.249,1.084,.232*s],[.193,1.164,.343*s]],.009,metal);
   round(.195,1.176,.36*s,.052,.074,.148,.024,0xcbd6d5,[0,.42*s,.21],2);
   round(.168,1.179,.36*s,.011,.054,.117,.005,0x656d70,[0,.42*s,.21],1);
   box(1.077,.498,.194*s,.355,.036,.009,0x1b3246);
   pole([1.06,.547,.164*s],[1.517,.616,.182*s],.014,metal);
   box(1.304,.397,.158*s,.082,.165,.071,0x843f3d)
 }
 round(1.419,.711,0,.398,.247,.498,.083,0x151e22,0,2);
 round(1.431,.837,0,.435,.127,.516,.059,snow,0,3);
 round(1.594,.804,0,.098,.091,.421,.042,0xc53f3d);
 round(1.399,.47,0,.071,.138,.209,.028,0x982d2e);
 round(1.432,.492,0,.029,.056,.153,.014,0xd15145);
 trim([[1.423,.399,-.189],[1.44,.394,.178],[1.44,.57,.179],[1.426,.574,-.182],[1.433,.399,-.188]],.014,chrome);
 for(let s of [-1,1])round(1.536,.803,.239*s,.153,.023,.024,.012,0xc73c39,[0,-.139*s,.014]);
 pole([1.244,.324,-.245],[1.244,1.021,-.245],.022,seal);
 pole([1.244,1.021,-.245],[1.244,1.058,-.245],.034,0x9a3434);
 pole([1.244,1.058,-.245],[1.244,1.139,-.245],.037,0x394f85);
 pole([.96,.263,.061],[.953,.013,.241],.013,0x262a26);
 box(1.432,.298,0,.036,.208,.151,0x262c31,[0,0,.293]);
}
// A strip of permeable pavers at the same grade as the existing walk.
// Reuse the campus paving material in world coordinates, including wetness,
// canopy shadows and the ramp's oblique grouting.
function parkingApron(parent,origin=-145.902,span=17.5224){
 const mats=D.land.terrain.material,mat=mats.find(m=>m.name==='地表 / pave');
 if(!mat)return;
 const g=new T.BufferGeometry(),xyz=[],uv=[],colors=[],faces=[];
 for(let j=0;j<=42;j++){
   const x=origin+j*span/42,k=x+180.69;
   const a=265.862+.16697*k+(-6.676+.0303*Math.max(0,Math.min(x+138.73,9)))*1.013845;
   const end=265.862+.16697*k-(origin< -160?3.141:5.107);
   for(const z of [a,end]){
     xyz.push(x,H(x,z)+.007,z);uv.push(x,-z);colors.push(1,1,1)
   }
   if(j){const i=j*2;faces.push(i-2,i-1,i,i,i-1,i+1)}
 }
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.setIndex(faces);g.computeVertexNormals();
 const deck=new T.Mesh(g,mat);deck.name='南池 · 路缘与接驳车停靠带';deck.receiveShadow=true;
 parent.add(deck)
}
function tub(b){
 const {box,round,pole,surface}=tools(b),rand=rng(258412);
 const pale=0xcacbc1,stave=[0x88482f,0x904e33,0x995339,0x85442b];
 for(const i of [-1,1])for(const j of [-1,1]){
  box(.336*i,.249,.522*j,.036,.48,.037,pale);
  box(.288*i,.047,.448*j,.092,.081,.092,0x565952)
 }
 for(const side of [-1,1]){
  for(let j=0;j<6;j++){
   const c=stave[Math.floor(rand()*stave.length)];
   box(side*.331,.121+j*.057,0,.027,.054,1.016,c);
   box(0,.121+j*.057,side*.515,.638,.054,.024,c)
  }
  for(const y of [.086,.463]){
   box(side*.33,y,0,.055,.035,1.072,pale);
   box(0,y,side*.517,.684,.036,.053,pale)
  }
  for(const h of [.128,.409])for(const s of [-1,1])pole([.349*side,h,.476*s],[.353*side,h,.476*s],.006,seal,6)
 }
 box(0,.409,0,.646,.044,1.01,0x402f26);
 for(let k=0;k<142;k++){
   const x=(rand()-.5)*.589,z=(rand()-.5)*.976,phi=TAU*rand(),a=Math.cos(phi),b=Math.sin(phi);
   const h=.138+.154*rand()-.068*x*x,c=[0x516823,0x3d5826,0x677533,0x768438,0x455622,0x465733][Math.floor(rand()*6)];
   pole([x,.427,z],[x+a*.064,.415+h*.812,z+b*.064],.0031,0x505029,5,.64);
   for(let w=0;w<3;w++){
    const sign=w===1?-1:1,L=.069+.078*rand(),r=.022+.023*rand();
    const u=w===2?b:a,v=w===2?-a:b;
    surface(2,3,(f,t)=>{
     const slide=t*L*sign,span=(2*f-1)*r*(.01+.99*Math.sin(t*PI));
     return [x+.046*a+u*slide+v*span,.418+h*(.40+.166*w)+t*(.089-.015*w)-t*t*.049-.212*Math.abs(span),z+.046*b+v*slide-u*span]
    },c)
   }
 }
}
export function southParking(own){
 const outer=new T.Group();outer.name='琳恩南池 · 2021 年停靠点';
 own.add(outer);parkingApron(outer);parkingApron(outer,-169.931,17.16);landmarkGroup(outer,-138.709,267.197,76);
 const x=-138.929,z=266.926,a=-.2281,h=H(x,z)+.007;
 const parked=new T.Group();parked.position.set(x,h,z);parked.rotation.y=a;outer.add(parked);
 parked.add(solid('南池 · 珍珠白顶棚与轮拱',body,paint()));
 parked.add(solid('南池 · 轮毂与方向机',hardware));
 parked.add(solid('南池 · 四排坐垫',upholstery,standard('南池 · 米色座垫',0xffffff,.702,.0,{vertexColors:true})));
 parked.add(glazing());
 const shadow=new Batch('南池 · 车辆投影',outer);
 const plant=solid('南池 · 木花箱',tub,standard('南池 · 木条箱与灌丛',0xffffff,.627,.018,{side:T.DoubleSide,vertexColors:true}));
 for(const [X,Z,A]of [[-129.015,268.724,-.182],[-127.585,270.314,-.156]]){
   const y=H(X,Z),obj=plant.clone();obj.position.set(X,y,Z);obj.rotation.y=A;outer.add(obj);
   addBox(X,y+.263,Z,.701,.5,1.089,A,{group:'planter'});
   shadow.contact(X,y-.006,Z,1.395,1.947,A)
 }
 const tight=D.mats.contact.clone();tight.color.set(0x0c1010);tight.opacity=.746;
 function footprint(x,z,a,h){
 const [u,v]=point(x,z,a,1.281,0);
 addBox(u,h+.609,v,4.384,1.167,1.408,a,{group:'parked-shuttle'});
 addBox(u+.19,h+1.834,v+.033,4.096,.185,1.477,a,{group:'parked-shuttle'});
 shadow.contact(u,h-.009,v,6.181,2.819,a);

 shadow.contact(u,h-.007,v,6.65,2.313,a,tight);
 for(const w of [.135,1.409,2.762]){
   const [p,q]=point(x,z,a,w,0);shadow.contact(p,h-.008,q,2.891,1.978,a,tight)
 }
 for(const w of [0,2.807])for(let k of [-1,1]){
   const [p,q]=point(x,z,a,w,k*.619);shadow.contact(p,h-.005,q,.887,.535,a,tight);shadow.contact(p,h-.004,q,.317,.254,a,tight)
 }
 }
 footprint(x,z,a,h);
 // The second bay, in the reverse view of SUSTech's June 2021 node 53.
 for(const [frontX,frontZ,yaw]of [[-159.214,264.457,-.1467],[-166.219,263.191,-.1631]]){
  const pad=H(frontX,frontZ)+.007;
  const cart=parked.clone();
  cart.position.set(frontX,pad,frontZ);cart.rotation.y=yaw;
  outer.add(cart);
  footprint(frontX,frontZ,yaw,pad)
 }
 const X=-142.21,Z=265.789,A=-2.586,B=H(X,Z)+.007;
 const bike=solid('南池 · 巡逻电动车',scooter);
 bike.position.set(X,B,Z);bike.rotation.y=A;outer.add(bike);
 const [p,q]=point(X,Z,A,.711,0);
 addBox(p,B+.496,q,1.762,.973,.463,A,{group:'parked-scooter'});
 for(let i of [0,1.209]){
   const [Xw,Zw]=point(X,Z,A,i,0);shadow.contact(Xw,B-.009,Zw,.586,.327,A)
 }
 shadow.contact(p,B-.01,q,2.889,.961,A);shadow.flush()
}
