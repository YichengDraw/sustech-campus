// Narrow enamel labels sit behind the top lip, with the same blue
// reading stripe and ochre call-number tabs as the portal photograph.
import * as T from 'three';
import {p3} from './kit.js';
export function libraryIndex(k){
 const w=336,h=80,cols=5,rows=3,canvas=document.createElement('canvas');
 canvas.width=w*cols;canvas.height=h*rows;
 const g=canvas.getContext('2d',{alpha:false});
 const groups=[['Z','综合'],['I','文学'],['K','旅行'],['J','设计'],['J','绘画'],['J','摄影'],['C','社会'],['G','教育'],['K','历史'],['N','自然'],['P','天文'],['O','数学'],['T','工程'],['J','艺术'],['X','环境']];
 const shades=['#386f84','#4b8794','#427185','#4d7d8a'];
 for(let j=0;j<groups.length;j++){
  const [code,name]=groups[j];
  g.save();g.translate(w*(j%cols),h*Math.floor(j/cols));
  g.fillStyle='#f5f0e4';g.fillRect(0,0,w,h);
  g.fillStyle='#857252';g.font='11px sans-serif';g.fillText('南方科技大学图书馆',22,19);
  g.fillStyle=shades[j%4];g.fillRect(8,25,w-16,35);
  g.fillStyle='#c49d49';g.fillRect(9,25,39,35);
  g.fillStyle='#fffbed';g.font='bold 24px serif';g.fillText(code,19,51);
  g.font='bold 17px sans-serif';g.fillText(name,65,49);
  g.font='11px sans-serif';g.fillText('YIDAN  LIBRARY',191,47);
  g.fillStyle='#bc924e';g.fillRect(8,65,321,3);
  g.beginPath();g.moveTo(232,71);g.lineTo(286,48);g.lineTo(309,71);g.fill();
  g.fillStyle='#42697a';g.fillRect(21,62,32,8);
  g.restore();
 }
 const m=new T.CanvasTexture(canvas);
 m.anisotropy=8;m.colorSpace=T.SRGBColorSpace;
 k.mm.aisleLabel=new T.MeshStandardMaterial({map:m,roughness:.46,metalness:.024,vertexColors:true});
 return function(label,a,b,y){
  const u=(label%cols)/cols,v=1-Math.floor(label/cols)/rows,x=u+1/cols,z=v-1/rows;
  const uv=[[u+.001,z+.003],[x-.001,z+.003],[x-.001,v-.003],[u+.001,v-.003]];
  k.face([p3(a,y-.112),p3(b,y-.112),p3(b,y+.112),p3(a,y+.112)],0xf6f8fa,'aisleLabel',uv);
 };
}
