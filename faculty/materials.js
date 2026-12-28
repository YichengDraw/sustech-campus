import {D,signal as U,discTexture} from '../src/base.js';
import {seeded} from './frame.js';
const roomSeed='fract(dot(fract(originFL*vec3(.14723,.712187,.33779)),vec3(6.211,7.699,4.23)))';
const roomColor='mix(vec3(1.,.578,.321),vec3(.89,.914,.977),pow(heat,1.73))';
const VDECL=`
 varying vec3 flPoint;
 varying vec3 flNormal;
 varying vec2 flUV;
 varying float flSeed;
`;
const VERT=`
  #include <project_vertex>
  vec4 pFL=vec4(transformed,1.);
  vec3 nFL=objectNormal;
  vec3 originFL=vec3(0.);
  #ifdef USE_INSTANCING
    pFL=instanceMatrix*pFL;
    nFL=mat3(instanceMatrix)*nFL;
    originFL=instanceMatrix[3].xyz;
  #endif
  flPoint=(modelMatrix*pFL).xyz;
  flNormal=normalize(mat3(modelMatrix)*nFL);
  flUV=uv;
  flSeed=${roomSeed};
`;
const HEAD=VDECL+`
 uniform float flNight,flWet;
 uniform sampler2D flTex;
 float hashFL(vec2 p){vec3 q=fract(vec3(p.xyx)*.10317);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float edgeFL(vec2 p,float w){
  vec2 a=min(fract(p),1.-fract(p));
  vec2 h=max(fwidth(p),vec2(.0003));
  vec2 z=1.-smoothstep(vec2(0.),h+vec2(w),a);z*=min(vec2(1.),vec2(w*2.)/h);
  return max(z.x,z.y);
 }
 vec2 siteFL(vec3 p){return mat2(.9563048,.2923717,-.2923717,.9563048)*(p.xz-vec2(279.43,-335.01));}
`;
const body={
 skyline:`
  float apartment=step(.531,diffuseColor.r);
  vec2 localN=mat2(.9563048,.2923717,-.2923717,.9563048)*flNormal.xz;
  float balcony=step(.65,abs(localN.x));
  float rows=mix(8.,10.,apartment);
  vec2 repeat=vec2(mix(6.4,5.,balcony),rows);
  vec2 p=flUV*repeat,cell=floor(p),a=fract(p);
  float salt=hashFL(cell+flSeed);
  vec2 span=mix(vec2(.339,.286),vec2(.454,.431),balcony);
  vec2 edge=1.-smoothstep(span-.016,span+max(vec2(.008),fwidth(p)),abs(a-.5));
  float mark=edge.x*edge.y;
  vec3 base=mix(vec3(.136,.165,.184),vec3(.251,.285,.299),salt);
  base*=1.-balcony*.299;
  vec3 c=vec3(.821,.809,.776);
  vec3 accent=mix(vec3(.125,.273,.07),vec3(.529,.254,.053),mod(cell.y,2.));
  float painted=(1.-balcony)*step(2.,cell.x)*step(.615,a.y)*mark;
  diffuseColor.rgb=mix(mix(c,base,mark),accent,painted);
  float lit=flNight*(.161+.32*fract(salt*37.91))*mark*step(.632,salt)*(1.-painted);
 `,
 lacquer:`
   vec2 surface=abs(flNormal.y)>.52?siteFL(flPoint):vec2(flPoint.x+flPoint.z,flPoint.y);
   vec2 uv=surface*vec2(.84,2.28)+flSeed*.234;
   vec3 grain=texture2D(flTex,uv).rgb;
   float foil=step(.66,diffuseColor.r)*step(diffuseColor.b,.25)*step(.334,diffuseColor.g);
   float fleck=hashFL(floor(surface*312.));
   diffuseColor.rgb*=mix(vec3(.902),grain*vec3(2.949,3.353,4.781),.474)*mix(1.,.773+.637*fleck,foil);
 `,
 cedar:`
   vec2 r=vec2(flUV.x*1.1,flUV.y*.36+flSeed);
   vec3 pat=texture2D(flTex,r.yx).rgb;
   vec2 delta=(flUV-vec2(.3+.41*flSeed,.038+flSeed*.837))*vec2(1.36,7.21);
   float knot=exp(-84.*dot(delta,delta));
   diffuseColor.rgb*=mix(vec3(1.),pat*vec3(2.23,3.47,4.57),.327)*(1.-.439*knot)*(.941+.14*flSeed);
 `,
 pastry:`
  float crackle=hashFL(floor(flPoint.xz*249.+vec2(flPoint.y*142.)));
  float crust=clamp(.144+flNormal.y*.732+crackle*.134,.0,1.);
  diffuseColor.rgb*=mix(vec3(.973,.617,.515),vec3(1.82,1.57,1.213),crust)*(.887+.232*crackle);
 `,
 velvet:`
   float nap=hashFL(floor(flUV*373.));
   diffuseColor.rgb*=(.954+.121*nap)*(.943+.132*flUV.y);
 `,
 counter:`
   vec2 m=abs(flNormal.y)>.65?siteFL(flPoint):vec2(dot(flPoint.xz,vec2(flNormal.z,-flNormal.x)),flPoint.y);
   vec2 uv=mat2(.81,-.55,.55,.81)*m;
   vec3 marble=texture2D(flTex,uv*.44).rgb;
   float drag=.26*texture2D(flTex,vec2(uv.x*.18,uv.y*.59)).g;
   float vein=sin(uv.y*11.+sin(uv.x*1.93+uv.y*2.36)*.881+3.02*marble.g+drag);
   float fine=sin(uv.y*32.+sin(uv.x*2.24)*.731+3.6*marble.r+2.85*drag);
   diffuseColor.rgb*=vec3(.959,1.,1.047)*(.912+.357*marble.g)*(1.-.146*pow(abs(vein),11.)-.061*pow(abs(fine),8.));
 `,
 green:`
  vec2 p=flPoint.xz+vec2(.632,.886)*flPoint.y;
  vec4 one=texture2D(flTex,p*2.06);
  vec4 two=texture2D(flTex,mat2(.7131,.7011,-.7011,.7131)*p*1.334+.126);
  float oa=smoothstep(.142,.521,one.a),ob=smoothstep(.23,.69,two.a);
  float c=mix(.382,mix(two.g*3.793,one.g*3.549,oa),max(oa,ob));
  diffuseColor.rgb*=(.637+c*.591)*(.83+.21*hashFL(floor(p*16.)));
 `,
 broad:`
  vec2 uv=flUV;
  vec2 pos=uv*2.-1.;
  float mid=1.-smoothstep(.009,.018+fwidth(uv.x),abs(pos.x));
  float vein=abs(fract((uv.y-abs(pos.x)*.154)*9.2)-.5);
  float rib=1.-smoothstep(.02,.032+fwidth(uv.y)*7.,vein);
  float dots=texture2D(flTex,uv*vec2(.53,.62)).g;
  diffuseColor.rgb*=(.841+.638*dots+.207*uv.y+mid*1.3+rib*.218)*mix(1.,.794,abs(pos.x));
 `,
 leaf:`
  vec2 uv=flPoint.xz+vec2(flPoint.y*.548,flPoint.y*.752);
  vec3 pat=texture2D(flTex,uv*1.138).rgb;
  float tone=.964+.145*hashFL(floor(uv*31.))+.096*sin(uv.x*28.+sin(uv.y*17.));
  diffuseColor.rgb*=mix(vec3(.979),pat*4.3,.376)*tone;
 `,
 coat:`
  vec2 surface=abs(flNormal.y)>.8?siteFL(flPoint):vec2(dot(flPoint.xz,vec2(flNormal.z,-flNormal.x)),flPoint.y);
  vec3 finish=texture2D(flTex,surface*.609).rgb;
  vec2 panel=surface/vec2(1.188,.604);
  float wash=hashFL(floor(panel));
  float seams=edgeFL(panel,.0023);
  diffuseColor.rgb*=mix(vec3(.925),finish*1.57,.223)*(.968+wash*.064)*(1.-seams*.157);
  diffuseColor.rgb*=1.-.048*flWet;
 `,
 pane:`
  vec2 vPane=flUV;
  vec2 sides=min(vPane,1.-vPane);
  float inset=min(sides.x,sides.y);
  float vertical=1.-smoothstep(.009,.012+fwidth(vPane.x),abs(vPane.x-.5));
  float rim=max(1.-smoothstep(.022,.028+max(fwidth(vPane.x),fwidth(vPane.y)),inset),vertical);
  float topBar=1.-smoothstep(.008,.012+fwidth(vPane.y),abs(vPane.y-.771));
  rim=max(rim,topBar*.61);
  float cl=step(.47,flSeed);
  float stripe=.92+.08*sin(vPane.x*124.+flSeed*10.);
  float curtain=cl*stripe*(1.-smoothstep(.23,.26,sides.x+sin(4.*vPane.y)*.062+.205*fract(flSeed*7.)));
  // Project a shallow room through each sash. Seed, drapes and colour
  // temperature stay fixed when batches are reordered during a walk.
  vec3 eye=normalize(cameraPosition-flPoint);
  float r=fract(flSeed*32.531),heat=fract(flSeed*19.861);
  float lit=(1.-rim)*smoothstep(.51,.63,flSeed)*flNight;
  vec3 lamp=${roomColor};
  if(lit>.001){
    vec2 slope=-vec2(dot(eye.xz,vec2(flNormal.z,-flNormal.x)),eye.y)/max(.176,abs(dot(eye,flNormal)));
    vec2 uv=vPane-.5;
    float deep=.425+.288*r;
    vec2 reach=(.503-uv*sign(slope))/max(abs(slope),vec2(.001));
    float travel=min(deep,min(reach.x,reach.y));
    vec2 wall=uv+travel*slope;
    float reveal=smoothstep(deep-.063,deep+.003,min(reach.x,reach.y));
    float ceiling=smoothstep(.451,.508,wall.y);
    float side=mix(.516+.418*travel/deep,1.,reveal);
    float valance=smoothstep(.24,.321,abs(vPane.x-.5)+.194*(heat-.5));
    float folds=.771+.166*cos(142.*vPane.x+1.16*flSeed+vPane.y*.71);
    vec2 d=(wall-vec2(.379*(r-.5),.318))*vec2(1.6,1.187);
    float pool=(.534+.748*exp(-3.1*dot(d,d)))*(.75+.48*wall.y)*side;
    float lampshade=exp(-19.*pow(abs(travel/deep-.663),2.)-13.*pow(abs(d.x),2.));
    pool=mix(pool,.66+.85*lampshade,ceiling);
    float diffused=max(curtain,valance*step(.623,r));
    lit*=mix(pool,folds*(.51+.279*vPane.y),diffused)*(.282+.562*r);
  }
  diffuseColor.rgb=mix(diffuseColor.rgb*(.67+.37*flUV.y)+vec3(.138,.112,.086)*curtain,vec3(.029,.036,.043),rim);
  diffuseColor.rgb*=.71+.29*smoothstep(.005,.11,inset);
 `,
 brick:`
  vec2 p=siteFL(flPoint);p*=vec2(5.56,11.11);
  p.x+=mod(floor(p.y),2.)*.5;
  vec2 uv=siteFL(flPoint)*.52;
  vec3 r=texture2D(flTex,uv).rgb;
  float h=hashFL(floor(p));
  float lines=edgeFL(p,.023);
  float bands=1.-smoothstep(.224,.248+fwidth(uv.y),abs(fract(p.y*.025)-.5)*3.6);
  // T3 has grey threshold pavers. The crosswise red bands belong to the
  // internal street and end at the grass, off the accessible approach.
  vec2 walk=mat2(-.019895,-.999802,.999802,-.019895)*(flPoint.xz-vec2(226.6095,-263.5383));
  if(abs(walk.x)<1.221 && walk.y>1.50 && walk.y<11.0)bands=0.;
  diffuseColor.rgb*=mix(vec3(1.),r*2.41,.34)*(.873+.246*h)*(1.-.37*lines);
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.03,.535,.486),bands*.91);
 `,
 roadway:`
  vec2 uv=siteFL(flPoint);
  vec3 r=texture2D(flTex,uv*.338).rgb;
  if(abs(uv.x+30.263)<2.988&&uv.y> -17.96&&uv.y<8.63){
    float u=uv.y*6.71;
    float aa=max(.004,fwidth(u));
    float rib=1.-smoothstep(.041,.09+.41*aa,abs(fract(u+.5)-.5));
    r*=1.-mix(.042,.314*rib,1.-smoothstep(.073,.714,aa));
  }
  diffuseColor.rgb*=mix(vec3(1.),r*1.82,.795);
 `,
 timber:`
  vec2 uv=siteFL(flPoint);
  float row=floor(uv.x/.115);
  vec2 tile=vec2(uv.x/.115,(uv.y+hashFL(vec2(row,.21))*1.4)/1.88);
  vec2 r=vec2(tile.y*.36,tile.x*.113);
  vec3 wood=texture2D(flTex,r).rgb;
  float n=hashFL(floor(tile));
  vec3 board=mix(vec3(1.031,.973,.863),wood*vec3(3.532,3.702,3.317),.764);
  diffuseColor.rgb*=board*(.929+.212*n)*(1.-edgeFL(tile,.007)*.29);
  float shaft=exp(-pow(abs(uv.x+5.559)*.805,2.));
  diffuseColor.rgb*=1.11+.516*shaft*(1.-flNight);
 `,
 parquet:`
  vec2 r=siteFL(flPoint);
  vec2 t=mat2(.7071,.7071,-.7071,.7071)*r*7.69;
  // Alternating six-to-one slats cut on the diagonal.
  float h=floor(t.x),j=floor(t.y);
  bool vertical=mod(h+j,12.)<6.;
  vec2 tile=vertical?vec2(t.x,(t.y+h)/6.):vec2(t.y,(t.x+j-6.)/6.);
  vec2 uv=vec2(tile.x*.15,tile.y*.5);
  float tint=hashFL(floor(tile)+float(vertical)*.77);
  vec3 timber=mix(vec3(.198,.118,.071),vec3(.811,.593,.414),smoothstep(.126,.715,tint));
  timber=mix(timber,vec3(.986,.966,.911),smoothstep(.664,.784,tint));
  diffuseColor.rgb*=timber*(1.-.433*edgeFL(tile,.011))*mix(vec3(1.),texture2D(flTex,uv).rgb*2.65,.35);
 `,
 tile:`
   vec2 uv=siteFL(flPoint)*1.25;
   vec3 samples=texture2D(flTex,uv*.26).rgb;
   diffuseColor.rgb*=mix(vec3(1.),samples*2.09,.292)*(1.-.32*edgeFL(uv,.0046));
 `,
 deck:`
  vec2 uv=siteFL(flPoint)/.60;
  vec3 r=texture2D(flTex,uv*.18).rgb;
  diffuseColor.rgb*=mix(vec3(1.),r*2.,.378)*(.914+.119*hashFL(floor(uv)))*(1.-.248*edgeFL(uv,.006));
 `,
 stucco:`
  vec2 st=abs(flNormal.y)>.67?siteFL(flPoint):vec2(dot(flPoint.xz,vec2(flNormal.z,-flNormal.x)),flPoint.y);
  vec3 coat=texture2D(flTex,st*.58).rgb;
  float uneven=hashFL(floor(st*437.));
  diffuseColor.rgb*=mix(vec3(.963),coat*1.784,.282)*(.957+.096*uneven);
 `,
 wire:`
   vec2 uv=siteFL(flPoint)*10.;
   float p=edgeFL(uv,.087);
   diffuseColor.rgb*=vec3(.826,.934,1.151)*(.414+.814*p);
 `
};
export function palette(args){
 const T=args.THREE,mat={},night=U.night;
 function finish(key,label,rough,metal=0,cast=false,extra={}){
  let ma=new T.MeshStandardMaterial({name:'公寓 · '+label,roughness:rough,metalness:metal,vertexColors:true,...extra});
  ma.userData.cast=cast;mat[key]=ma;return ma
 }
 function patch(k,tex,post=''){
  const ma=mat[k];ma.customProgramCacheKey=()=>('faculty-v8-'+k);
  ma.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{flNight:night,flWet:U.wet,flTex:{value:D.tex[tex]||null}});
   s.vertexShader=VDECL+s.vertexShader.replace('#include <project_vertex>',VERT);
   s.fragmentShader=HEAD+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(body[k]||''));
   if(post)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',post+'\n#include <opaque_fragment>');
  }
 }
 finish('coat','浅色外墙',.788,.019,true);patch('coat','plaster');
 finish('pane','单元窗扇',.234,.367,false,{side:T.DoubleSide,envMapIntensity:1.32});patch('pane',null,`
  outgoingLight+=lamp*lit;
 `);
 const spill=mat.roomSpill=new T.MeshBasicMaterial({name:'公寓 · 夜窗回光',transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true});
 spill.onBeforeCompile=s=>{
   s.uniforms.roomNight=night;
   const v='varying vec2 spillUV;varying vec3 spillLight;\n';
   s.vertexShader=v+s.vertexShader.replace('#include <project_vertex>',`
   vec3 originFL=instanceMatrix[3].xyz;
   float room=${roomSeed},heat=fract(room*19.861);
   spillUV=uv;
   spillLight=${roomColor}*smoothstep(.51,.63,room)*(.282+.562*fract(room*32.531));
   #include <project_vertex>`);
   s.fragmentShader=v+'uniform float roomNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 delta=vec2((spillUV.x-.5)*1.86,(spillUV.y-1.)*.877);
   float blend=1.-smoothstep(.096,.854,length(delta));
   outgoingLight*=spillLight;
   diffuseColor.a*=roomNight*blend*.248;
   #include <opaque_fragment>`)
 };
 finish('window','玻璃',.096,.135,false,{side:T.DoubleSide,transparent:true,forceSinglePass:true,opacity:.177,depthWrite:false,envMapIntensity:1.56});
 finish('sheer','透光纱帘',.887,.007,false,{side:T.DoubleSide,transparent:true,forceSinglePass:true,opacity:.658,depthWrite:false,emissive:0xb9dff7,emissiveIntensity:1.24});
 finish('shade','磨砂侧窗',.208,.419,false,{envMapIntensity:1.0});
 finish('trim','铝合金',.407,.343);
 finish('steel','不锈钢',.275,.718,false,{envMapIntensity:1.12});
 finish('dark','廊顶',.755,.01,true,{side:T.DoubleSide});
 finish('rail','扶栏',.662,.152,false);
 finish('stone','台阶',.736,.02,true);
 finish('shell','裙楼基础',.828,.016,true,{side:T.DoubleSide});
 finish('deck','屋顶铺装',.815,.047,true,{side:T.DoubleSide});patch('deck','concrete');
 finish('brick','砖带',.751,.032,false,{side:T.DoubleSide});patch('brick','slabs');
 finish('roadway','沥青',.793,.009,false,{side:T.DoubleSide});patch('roadway','asphalt');
 // Preserve dry paving and its UVs on the portions covered by a roof.
 for(const [key,base,label] of [['entryBrick','brick','门前砖坡'],['ramp','roadway','车库坡道'],['landing','stone','连廊石阶']]){
  const m=mat[key]=mat[base].clone();m.name='公寓 · '+label;
  m.onBeforeCompile=mat[base].onBeforeCompile;m.customProgramCacheKey=mat[base].customProgramCacheKey
 }
 finish('paint','道路标识',.749,.038,false,{side:T.DoubleSide});
 for(const [key,name] of [['mark','道路划线'],['guide','盲道砖'],['rampMark','坡道划线']])
  finish(key,name,.749,.038,false,{side:T.DoubleSide});
 finish('timber','木地板',.349,.024);patch('timber','wood');
 finish('parquet','鱼骨拼花',.243,.028);patch('parquet','wood');
 finish('tile','室内铺地',.392,.048);patch('tile','tiles');
 finish('wire','格栅天花',.576,.142);patch('wire',null);
 finish('inside','家具和木作',.552,.068);
 finish('lacquer','漆木',.217,.049,false,{envMapIntensity:1.12});patch('lacquer','wood');
 finish('cedar','木饰面',.527,.022);patch('cedar','wood');
 finish('pastry','烤面包',.419,.057,false,{emissive:0xe0921b,emissiveIntensity:1.042});patch('pastry',null);
 finish('velvet','软包坐面',.442,.017);patch('velvet',null);
 finish('counter','大理石台面',.251,.065);patch('counter','granite');
 finish('fitting','白瓷和瓷釉',.301,.106);
 finish('fabric','软包',.91,.015);
 finish('stucco','内墙',.852,.018,true);patch('stucco','plaster');
 finish('leaf','庭院植栽',.869,.011,false,{side:T.DoubleSide});patch('leaf','grass');
 finish('green','常绿灌木',.913,.01,false,{side:T.DoubleSide});patch('green','oak');
 finish('broad','琴叶榕',.537,.023,false,{side:T.DoubleSide});patch('broad','grass');
 const sprig=new T.MeshLambertMaterial({name:'公寓 · 枝叶',map:D.tex?.oak||null,vertexColors:true,side:T.DoubleSide,alphaTest:.319});
 sprig.onBeforeCompile=shader=>{
   // The dining planters and moss panel are lit by the overhead fittings.
   // Outdoor foliage shares this shader but keeps its daylight response.
   shader.vertexShader='varying float planterLamp;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   planterLamp=0.;
   #ifdef USE_INSTANCING
    vec3 pt=(modelMatrix*instanceMatrix[3]).xyz;
    vec2 hall=mat2(.95308,.30270,-.30270,.95308)*(pt.xz-vec2(279.43,-335.01));
    vec2 bar=mat2(.95812,.28636,-.28636,.95812)*(pt.xz-vec2(324.03,-182.15));
    if(abs(hall.x)<10.55&&abs(hall.y-5.61)<17.08&&pt.y>34.66&&pt.y<38.)planterLamp=.419;
    if(abs(bar.x-9.355)<1.935&&abs(bar.y-8.044)<.431&&pt.y<35.68){
      float falloff=fract(.806*(bar.x-8.345))-.5;
      planterLamp=.263+.219*exp(-falloff*falloff*15.);
    }
   #endif`);
   shader.fragmentShader='varying float planterLamp;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight+=diffuseColor.rgb*planterLamp*vec3(1.,.897,.709);
   #include <opaque_fragment>`).replace('#include <map_fragment>',`
   #ifdef USE_MAP
     vec4 pat=texture2D(map,vMapUv);
     diffuseColor.a*=pat.a;
     diffuseColor.rgb*=vec3(4.41,4.02,3.44)*pat.g;
   #endif`)
 };
 mat.sprig=sprig;
 finish('bloom','花簇',.697,.005,false,{side:T.DoubleSide});
 finish('glow','室内灯带',.329,.088,false,{emissive:0xffefd6,emissiveIntensity:1.43});
 finish('strip','入口壁灯',.433,.033,false,{emissive:0xffd9a2,emissiveIntensity:.2});
 finish('skyline','天际线窗扇',.562,.051);patch('skyline',null,' outgoingLight+=vec3(1.,.762,.487)*lit;');
 finish('screen','远处建筑',.678,.047,false,{side:T.DoubleSide});
 finish('beacon','远处夜窗',.683,.018,false,{emissive:0xffd692});
 mat.shadow=new T.MeshBasicMaterial({name:'公寓 · 接触阴影',color:0x191a13,transparent:true,opacity:.509,depthWrite:false,map:discTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 return {mat,night,update(n,t){
   spill.visible=n>.002;
   mat.beacon.emissiveIntensity=n*.398;
   mat.sheer.emissiveIntensity=1.244*(1.-n);
   mat.glow.emissiveIntensity=1.56+n*.69;
   mat.strip.emissiveIntensity=.11+n*2.14
 },dispose(){}}
}
