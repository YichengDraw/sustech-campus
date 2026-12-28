import * as T from 'three';
import {texture} from '../gym/frame.js';
import {seedRand} from '../center/kit.js';

// Travertine with a faint cloud grain, long seams and occasional dark pavers.
function travertine(c,w,h){
 const data=c.createImageData(w,h),a=data.data,rd=seedRand(9131),tau=Math.PI*2;
 const tile=[.985,.953,.976,.993,.965,.972,1.,.991,.972,.956,.968,.978,.986,.993,.979,.967];
 for(let j=0;j<h;j++){
  const z=j*tau/h,s=Math.sin(z*9.323)*.462,cz=Math.cos(z*5.71)*.648;
  const trace=Math.sin(83*z+Math.sin(7*z)*3.4)*2.+Math.cos(14*z+cz*2.5)*1.46;
  const f=rd()*.82;
  for(let i=0;i<w;i++){
   const x=i*tau/w,v=Math.sin(7*x+z)*1.87;
   const grain=trace+1.43*Math.cos(29*z+Math.sin(6*x-z)*4.+s)+
     Math.sin(z*49+Math.sin(2*x+3*z)*4.92)*1.68+
     Math.cos(5*z+x*2+Math.sin(x)*.83)*1.39+v+f+rd()*7.45;
   const n=(Math.floor(i*4/w)+Math.floor(j*4/h)*4)%16;
   const flat=tile[n]*(i%(w/4)===0||j%(h/4)===0?.793:1.);
   const p=4*(i+j*w);
   a[p]=(231+grain)*flat;a[p+1]=(224+grain)*flat;a[p+2]=(216+grain)*flat;a[p+3]=255;
  }
 }
 c.putImageData(data,0,0);
}

const mallHeader=`
 varying vec3 tgRetail;
 uniform float tgLamp;
`;
const point=`
 #include <project_vertex>
 vec4 tgPosition=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  tgPosition=instanceMatrix*tgPosition;
 #endif
 tgRetail=(tgSpace*modelMatrix*tgPosition).xyz;
`;
const tiles=`
 #include <map_fragment>
 vec2 tgeom=tgRetail.xz;
 vec2 zoneTile=tgeom/vec2(1.2,.6);
 float tb=fract(sin(dot(floor(zoneTile),vec2(37.92,61.71)))*6631.);
 float isM=1.-step(9.,tgRetail.y);
 float islands=step(.795,tb)*step(6.1,abs(tgeom.y-22.81))*isM;
 float row=abs(fract((tgeom.y-22.81)/18.84)-.5);
 float obsidian=(1.-smoothstep(.003,.013,row))*(1.-isM);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.484,.462,.43),islands);
 diffuseColor.rgb*=1.-obsidian*.84;
`;
const storeRoof=`
 #include <map_fragment>
 // The powder-coated metal blades bend slightly around the central light well.
 vec2 hallCell=tgRetail.xz;
 float tgZ=hallCell.y+.07*sin(hallCell.x*.79)+.031*sin(hallCell.x*2.075);
 vec2 lampUV=vec2(hallCell.x,tgZ)/vec2(2.964,2.485);
 float blades=tgZ*7.644;
 float slat=abs(fract(blades)-.5);
 float bw=clamp(fwidth(blades),.001,1.);
 float flange=1.-smoothstep(.024-bw*.39,.049+bw*.39,slat);
 float dark=1.-smoothstep(.002,.193,slat);
 float gray=mix(.037+.036*dark+.199*flange,.089,smoothstep(.36,1.,bw));
 diffuseColor.rgb*=vec3(1.043,1.014,.973)*gray;
 vec2 lumDist=(fract(lampUV+.5)-.5)*vec2(2.964,2.485);
 float ls=length(lumDist);
 float lwide=clamp(fwidth(ls),.002,.127);
 float l=1.-smoothstep(.052-lwide*.54,.057+lwide*.41,ls);
 float halo=pow(.085/(.085+ls),2.6);
`;
const spot=`
 #include <aomap_fragment>
 totalEmissiveRadiance+=vec3(1.,.877,.695)*(l*5.344+halo*.872);
`;
const deckSpecular=`
 #include <aomap_fragment>
 vec3 tgR=reflect(normalize(tgRetail-tgEye),vec3(0.,1.,0.));
 float distUp=tgRetail.y<8.?4.086:tgRetail.y<14.?4.313:tgRetail.y<20.?4.52:4.814;
 vec2 hit=tgRetail.xz+tgR.xz*distUp/max(tgR.y,.054);
 hit.y+=.07*sin(hit.x*.79)+.031*sin(hit.x*2.075);
 vec2 lf=vec2(2.964,2.485);
 float rLight=length((fract(hit/lf+.5)-.5)*lf);
 float rFade=smoothstep(.233,.46,tgR.y)*smoothstep(2.,6.,abs(hit.y-22.81));
 float tRefl=pow(.258/(rLight+.258),2.13)*.073;
 totalEmissiveRadiance+=vec3(1.,.91,.817)*rFade*tRefl;
`;
function localFinish(f,m,key,shaderFn){
 const local=new T.Matrix4().makeRotationY(-f.a).multiply(new T.Matrix4().makeTranslation(-f.origin[0],-f.k.ground,-f.origin[1]));
 m.onBeforeCompile=s=>{
  s.uniforms.tgSpace={value:local};
  s.uniforms.tgLamp=f.k.night;
  s.vertexShader='uniform mat4 tgSpace; varying vec3 tgRetail;\n'+s.vertexShader.replace('#include <project_vertex>',point);
  s.fragmentShader=mallHeader+'uniform mat4 tgSpace;\n'+s.fragmentShader;
  shaderFn(s);
 };
 m.customProgramCacheKey=()=>key;
}
function posters(c,w,h){
 const text=[
  ['山 谷','城市花园','GARDEN','#855239','#cf956d'],['映 画','光影剧场','CINEMA','#223b57','#497282'],
  ['书 房','阅读空间','BOOKS','#814934','#9b2d21'],['云 端','空中花园','TERRACE','#375849','#5c8274'],
  ['鲜 味','环球美食','FOOD HALL','#b37a39','#bf5533'],['艺 展','手作市集','DESIGN','#734a5c','#d19999'],
  ['常 青','健身运动','SPORT','#29565b','#4f9eb3'],['闲 暇','咖啡与茶','COFFEE','#6d5840','#bd965d']
 ];
 const font='"Noto Sans CJK SC", "PingFang SC",sans-serif';
 for(let i=0;i<8;i++){
  const [title,zh,en,a,b]=text[i];
  c.save();c.translate((i%4)*w/4,Math.floor(i/4)*h/2);
  const bg=c.createLinearGradient(0,0,160,512);bg.addColorStop(0,a);bg.addColorStop(1,b);
  c.fillStyle=bg;c.fillRect(0,0,320,512);c.strokeStyle='#ffe9bf';c.lineWidth=1.35;
  c.strokeRect(15,15,290,482);
  c.beginPath();c.arc(160,136,83,0,Math.PI*2);c.fillStyle='#f4d5a0';c.fill();
  c.save();c.clip();
  for(let j=0;j<5;j++){
   c.beginPath();c.moveTo(50,115+23*j);
   c.bezierCurveTo(155,157+43*Math.sin(i+j*1.235),201,23+35*j,278,86+48*j);
   c.lineTo(287,247);c.lineTo(50,262);c.closePath();
   c.globalAlpha=.35+.13*j;c.fillStyle=j%2?a:b;c.fill();
  }
  c.restore();
  c.textAlign='center';c.fillStyle='#ffedd7';c.font='600 64px '+font;c.fillText(title,160,314);
  c.font='500 33px '+font;c.fillText(zh,160,378);c.font='500 24px '+font;c.fillText(en,160,431);
  c.restore();
 }
}
export function retailFinish(f){
 const {k}=f;
 const floorTex=texture(768,768,travertine,true,8);
 for(let n=0;n<4;n++){
  const m=k.mm['tileTown'+n]=new T.MeshStandardMaterial({roughness:.244,metalness:.087,map:floorTex,side:T.DoubleSide,envMapIntensity:.318});
  localFinish(f,m,'Tanglang-travertine-v1',s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',tiles)
    .replace('#include <aomap_fragment>',deckSpecular.replace('tgEye','(tgSpace*vec4(cameraPosition,1.)).xyz'))
    .replace('#include <map_fragment>','#ifdef USE_MAP\n diffuseColor*=texture2D(map,tgRetail.xz/vec2(4.8,2.4));\n #endif');
  });
 }
 const blade=k.mm['ceilingGrid']=new T.MeshStandardMaterial({roughness:.493,metalness:.19,side:T.DoubleSide,envMapIntensity:.447});
 localFinish(f,blade,'Tanglang-grid-v1',s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',storeRoof).replace('#include <aomap_fragment>',spot);
 });
 const strip=k.mm.galleryFascia=new T.MeshStandardMaterial({roughness:.204,metalness:.411,envMapIntensity:.314,side:T.DoubleSide});
 k.mm.galleryPane=new T.MeshStandardMaterial({roughness:.094,metalness:.115,transparent:true,depthWrite:false,opacity:.227,envMapIntensity:.451,side:T.DoubleSide,forceSinglePass:true});
 k.mm.galleryEdge=new T.MeshStandardMaterial({roughness:.212,metalness:.513,envMapIntensity:.479,side:T.DoubleSide});
 k.mm.galleryTrim=new T.MeshStandardMaterial({roughness:.469,metalness:.157,envMapIntensity:.42,side:T.DoubleSide});
 k.mm.galleryLine=new T.MeshStandardMaterial({roughness:.633,metalness:.081,emissive:0xffead2,emissiveIntensity:2.52,side:T.DoubleSide});
 k.mm.posterTown=new T.MeshStandardMaterial({map:texture(1280,1024,posters),roughness:.293,metalness:.126,side:T.DoubleSide});
 k.mm.posterTown.onBeforeCompile=s=>{
  s.uniforms.tgLamp=k.night;
  s.fragmentShader='uniform float tgLamp;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*(.223+.841*tgLamp);`);
 };
}
export function poster(k,a,b,u,v,j){
 const i=j%8;
 const x=(i%4+.003)/4,y=(1-Math.floor(i/4)+.007)/2;
 k.face([[...a.slice(0,1),u,a[1]],[b[0],u,b[1]],[b[0],v,b[1]],[a[0],v,a[1]]],0xffffff,'posterTown',[[x,y],[x+.248,y],[x+.248,y+.493],[x,y+.493]]);
}
