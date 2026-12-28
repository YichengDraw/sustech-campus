// Original jackets and call labels. One atlas serves the open stacks, the
// back-lit reading terrace and loose study copies on the tables.
import * as T from 'three';
import {seedRand,TAU} from './kit.js';
const titles=[
 ['粒子与场','Particles and Fields'],['非线性波','Nonlinear Waves'],['凝聚态物理','Condensed Matter'],['光与晶体','Optical Crystals'],
 ['拓扑空间','Topological Spaces'],['曲线与曲面','Curves and Surfaces'],['数学之美','In Mathematics'],['计算几何','Computational Geometry'],
 ['星图','Star Atlas'],['热的传递','Heat Transfer'],['量子信息','Quantum Information'],['轨道力学','Orbital Mechanics'],
 ['线性系统','Linear Systems'],['有限元方法','Finite Elements'],['现代测绘','Surveying'],['数理统计','Statistics'],
 ['材料设计','Materials Design'],['光学元件','Optical Elements'],['岭南营造','Lingnan Architecture'],['图形学','Computer Graphics'],
 ['无线通信','Wireless Systems'],['流体动力学','Fluid Dynamics'],['仿生结构','Bionic Structures'],['建筑物理','Building Physics'],
 ['结构化学','Structural Chemistry'],['界面','Interfaces'],['晶格与对称','Lattice Symmetry'],['谱线','Spectra'],
 ['无机材料','Inorganic Materials'],['力和运动','Laws of Motion'],['科学计量','Science Indicators'],['信号分析','Signal Analysis'],
 ['海岸线','Coastlines'],['海洋环流','Ocean Circulation'],['岩石与时间','Rocks and Time'],['地球的脉动','The Living Earth'],
 ['云和气溶胶','Clouds and Aerosols'],['大气物理','Atmospheric Physics'],['走向深海','Deep Ocean'],['深圳植物志','Flora of Shenzhen'],
 ['景观生态','Landscape Ecology'],['海洋地质','Marine Geology'],['湿地观察','Wetland Studies'],['水文地理','Hydrogeography'],
 ['南方树木','Trees of the South'],['鸟类图鉴','Birds of Lingnan'],['河流与城市','Rivers and Cities'],['野外笔记','Field Notes'],
 ['色彩构成','Study of Colour'],['光影与空间','Light and Space'],['设计基础','Design Studies'],['建筑与声音','Acoustic Design'],
 ['古代园林','Historic Gardens'],['结构素描','Drawing Form'],['剧场与舞台','The Stage'],['现代摄影','Photography'],
 ['中国文学史','Chinese Literature'],['叙事学','Narratology'],['山海随笔','Collected Essays'],['南方纪行','Notes from the South'],
 ['中国城市史','Cities of China'],['古典诗词','Classical Poetry'],['海上之路','Maritime Routes'],['自然札记','A Natural History']
];
const papers=['#23445a','#316663','#73433d','#c45a3d','#e8dcc1','#2d3c4f','#dee6e1','#be9658','#8b9256','#683b3b','#5594a2','#262c35','#aaa280','#65717f','#ad3b35','#d4cfae'];
const categories=['O','O','O','O','TB','TU','O','TN','P','P','P','Q','J','J','I','K'];
const chars='STUDIES • SOUTH';
export const tileW=192,tileH=256,CW=tileW*8,CH=tileH*8;
export function bindAtlas(k){
 const c=document.createElement('canvas');c.width=CW;c.height=CH;
 const g=c.getContext('2d',{alpha:false}),r=seedRand(268);
 const title=(txt,x,y,size,color,w,family="serif")=>{
  g.fillStyle=color;g.font=size+'px '+family;g.fillText(txt,x,y,w);
 };
 for(let j=0;j<64;j++){
  g.save();g.translate(j%8*tileW,(j>>3)*tileH);g.textBaseline='middle';
  const ci=(Math.floor(r()*8)+j*7)%papers.length,colour=papers[ci],reverse=[4,6,7,8,10,12,15].includes(ci);
  const ink=reverse?'#162631':'#fff4d8',foil=reverse?'#893e2b':j%2?'#efd694':'#bde4e2';
  const [cn,en]=titles[j];
  // side 2..32, cover 36..161, fore-edge 166..189
  g.fillStyle=colour;g.fillRect(0,0,192,256);
  const age=g.createLinearGradient(0,0,36,0);
  for(const [t,col]of [[0,'rgba(0,0,0,.32)'],[.11,'rgba(252,244,211,.18)'],[.33,'rgba(255,227,168,.032)'],[.76,'rgba(0,0,0,.045)'],[.92,'rgba(0,0,0,.32)'],[1,'rgba(255,255,255,.08)']])age.addColorStop(t,col);
  g.fillStyle=age;g.fillRect(0,0,36,256);
  if(j%3===1){g.fillStyle=foil;g.fillRect(2,15,31,3);g.fillRect(2,21,31,1);}
  if(j%3===2){g.fillStyle=foil;g.fillRect(2,3,31,19);title(categories[j>>2],10,13,12,colour,15);}
  if(j%4===1){
   g.save();g.translate(17,31);g.rotate(Math.PI*.5);title(en,0,1,16,ink,143);g.restore();
  }else{
   for(let q=0;q<cn.length;q++)title(cn[q],7,(j%3===0?25:38)+q*23,20,ink,20,'"Songti SC", "Noto Serif CJK SC",serif');
  }
  if(j%3===0){g.fillStyle=foil;g.fillRect(7,155,21,1);g.fillRect(7,158,21,1);}
  title('VOL '+(j%7+1),7,173,9,foil,21);
  if(j%9!==6){
   g.fillStyle=j%11===0?'#d65f36':'#e6e6dd';g.fillRect(1,186,34,43);
   g.fillStyle=j%6===0?'#275566':'#393c39';g.fillRect(2,189,30,1.8);
   title(categories[j>>2]+(j*7%96+11),5,199,10,'#2c2c31',26,'monospace');
   title(String(102+j*37%877),7,210,10,'#2c2c31',23,'monospace');
   for(let x=4;x<31;x+=1.14+r()){g.fillStyle='#3a3a35';g.fillRect(x,218,.6+r()*.913,6);}
  }
  g.fillStyle=foil;g.fillRect(11,238,13,1.5);g.fillRect(13,241,9,1.5);
  g.fillStyle='#17171466';g.fillRect(39,0,3,256);g.fillStyle='#fff8e822';g.fillRect(42,0,2,256);
  title(cn,51,38,20,ink,102,'"Songti SC", "Noto Serif CJK SC",serif');
  title(en,52,64,12,foil,99);
  g.save();g.translate(105,147);g.strokeStyle=foil;g.globalAlpha=.83;g.lineWidth=.73;
  for(let b=0;b<13;b++){
   g.beginPath();
   for(let i=0;i<=93;i++){
    const a=i/93*TAU,q=19+2.2*b+6*Math.cos((j%5+2)*a+b*.131);
    g.lineTo(q*Math.cos(a+b*.021),q*Math.sin(a+b*.021));
   }g.stroke();
  }g.restore();title(chars,53,231,8,ink,87);
  g.fillStyle='#e6dfc9';g.fillRect(163,0,29,256);
  for(let x=163;x<191;x+=.5+r()){
   g.fillStyle='rgba(93,70,38,'+(.032+r()*.2)+')';g.fillRect(x,0,.54+r(),256);
  }
  const fore=g.createLinearGradient(161,0,191,0);
  fore.addColorStop(0,'rgba(43,34,21,.37)');fore.addColorStop(.42,'rgba(255,243,209,.13)');fore.addColorStop(1,'rgba(190,151,101,.29)');
  g.fillStyle=fore;g.fillRect(163,0,29,256);
  g.restore();
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 k.mm.jackets=new T.MeshStandardMaterial({map:tex,roughness:.673,metalness:.021,vertexColors:true});
 k.mm.boundCopy=k.mm.jackets.clone();k.mm.boundCopy.vertexColors=false;
 return c;
}
