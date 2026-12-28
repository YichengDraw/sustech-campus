// Light interacting with small-scale surface relief. Tiling lengths are metres.
// The four channels hold actual variation in aggregate colour and finish,
// directed runoff and deposited dust. No shadows or ambient light are stored.
import {D,T} from './base.js';
export function finishProfile(m){
 const k=m.name||'',r=m.roughness,f=m.metalness;
 if(m.alphaTest>.01||m.emissiveIntensity>1.8||/树|叶|花坛|球场线|泳道水|字幕|远处|文字|百叶下阴影|水面|草地|耕地|背景|凉亭灯|林下|发光|水底|灯罩|提灯|磨砂罩|夜景|灯泡|车灯|反射图|远景|尾灯|灯带|商标|屏幕|喷字|标牌|绳索|alkway_light|asphalt paint|facade glass|leaf|petal|sprigs|fern|branch|foliage|lamp|photo|sign|emissive|letter|screen|disc|sky|glow|luminaire|roofLight|woodland|lightUp|shadow|shrubs|bark|trunk|velvet|布料|黑板|手稿|旗帜|turf|草|flower|传单|肉桂卷|咖啡|餐食|果肉|陶瓷杯|sports|ball|display|chalkboard|cushion|ink|matteText/.test(k))return;
 if(m.transparent||r<.168||/玻璃|[gG]lass|pane|窗芯|隔热幕墙|sheetGlass|透光膜/.test(k))return;
 // x dry colour variation, y corrosion/deposit, z roughness change, w relief in millimetres.
 if(/地表 \/ (asphalt|parking|cycle)/.test(k))return [.70,1.02,.57,.27];
 if(/lake-park|lake-welcome|地表 \/ (pave|terrace|path|bricks|bank)|庭院水洗石|烧结砖|架空层与廊下|道板|室外石|人行砖|侧石|路沿|灰道砖|清水砖|parkStone/.test(k))return [1.02,1.23,.91,.385];
 if(/实木|木饰|木板|木纹|木桌|柚木|枫木|胡桃|桦木|木天花|竹材|[wW]ood|veneer|oak|[tT]imber|teak|cherry|bamboo/.test(k))return [.217,.081,.64,.043];
 if(/室内|地毯|书桌|教室|吸音|抽屉|乳胶|讲台|餐具|纸|编织|proscenium|carpet|seat|enamel|inside|sandwich|indoor|paper|insideWall/.test(k))return [.23,.039,.54,.046];
 if(f>.31||/钛金|铝|合金|栏杆|钢板|锌板|金属|涂板|檐板|竖向翼|冲孔|[Mm]etal|alum|steel|bronze|brass|Steel|louver|satin|pearl/.test(k))return [.223,.41,.971,.018];
 if(/white|涂层|白墙|喷涂/.test(k))return [.28,.197,.497,.043];
 if(/挂板|混凝土|花岗岩|砂岩|檐墙|墙砖|清水|石材|白涂|涂层|涂料|石膏|片岩|stone|Stone|plaster|cement|chalk|clad|lime|wall|granite|concrete|stucco|ceramic|brick|marble|paint|white/.test(k))return [.573,.423,.716,.142];
 if(r<.442)return [.134,.09,.645,.023];
 if(r<.695)return [.269,.183,.727,.041];
 return [.42,.337,.64,.121]
}
const film=`
uniform sampler2D deposited;
uniform vec4 phaseDepositVector;
uniform float degreeOfWear;
`;
const surface=`
 {
  vec3 ptN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
  vec3 ptP=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 nw=abs(ptN);
  vec2 wallST=nw.x>nw.z?vec2(ptP.z,-ptP.y):vec2(ptP.x,-ptP.y);
  float rise=1.-smoothstep(.29,.81,nw.y);
  vec2 coord=nw.y>.63?ptP.xz:wallST;
  // Distinct length scales for rock chips, hand wear, rain marks and dust.
  vec4 micro=texture2D(deposited,coord*.5051);
  vec4 streak=texture2D(deposited,coord*vec2(.1547,.0881)+vec2(.16,.291));
  vec4 where=texture2D(deposited,mat2(.0742,.0381,-.0381,.0742)*coord);
  vec4 aggregate=phaseDepositVector*degreeOfWear;
  float roll=smoothstep(.008,.43,streak.b-.021);
  float pat=where.a*.65+streak.a*.53+.186*micro.a;
  float tone=clamp(.164+.90*where.a+.291*streak.a,.089,.999);
  float rays=rise*roll*tone;
  float clean=1.-.52*smoothstep(.09,.83,nw.y)*step(ptN.y,0.);
  float soilLoss=aggregate.y*clean;
  float chip=micro.r-.49;
  float lint=aggregate.x*(.518*chip+.244*(streak.r-.485)+.267*(where.r-.498));
  vec3 loss=(vec3(.361,.414,.475)*rays+vec3(.43,.435,.49)*(pat-.087))*soilLoss;
  // The sediment and mineral deposits have different absorption along the blue channel.
  diffuseColor.rgb*=clamp(vec3(1.+lint)-loss,vec3(.384,.349,.312),vec3(1.33));
  float coat=(.249*(micro.g-.505)+.266*(streak.g-.506)+.177*(where.g-.53)+.179*(pat-.23)-.07*rays);
  roughnessFactor=clamp(roughnessFactor+aggregate.z*coat,.042,1.);
  // Surface-gradient bump in metres. Use a bounded slope so the slope
  // of a magnified discontinuity cannot replace the underlying surface.
  float dH=aggregate.w*(.00079*chip-.00038*streak.a);
  vec3 posX=dFdx(-vViewPosition),posY=dFdy(-vViewPosition);
  vec3 ry=cross(posY,normal),rx=cross(normal,posX);
  float det=dot(posX,ry);
  vec3 slope=(dFdx(dH)*ry+dFdy(dH)*rx)*(sign(det)/max(abs(det),1.e-9));
  normal=normalize(normal-slope*inversesqrt(1.+38.*dot(slope,slope)));
 }
`;
export function measuredFinish(renderer){
 const data=D.data['deposit.bin'];if(!data)return null;
 delete D.data['deposit.bin'];
 const image=new T.DataTexture(data,2048,2048,T.RGBAFormat,T.UnsignedByteType);
 image.wrapS=image.wrapT=T.RepeatWrapping;
 image.magFilter=T.LinearFilter;image.generateMipmaps=true;image.minFilter=T.LinearMipmapLinearFilter;
 image.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());image.needsUpdate=true;
 image.name='混凝土骨料、粗糙度、雨痕和落尘';
 const enable={value:1},shared={value:image},detail={enable,count:0};
 D.weathered=detail;
 return (s,q)=>{
  if(s.uniforms.deposited)return;
  if(!q||!s.fragmentShader.includes('#include <lights_physical_fragment>'))return;
  s.uniforms.deposited=shared;s.uniforms.phaseDepositVector={value:new T.Vector4(...q)};s.uniforms.degreeOfWear=enable;
  s.fragmentShader=film+s.fragmentShader.replace('#include <lights_physical_fragment>',surface+'\n#include <lights_physical_fragment>');
  detail.count++
 }
}
