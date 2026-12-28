// Original vector artwork for the public route diagrams and gate readers.
// The geography and branch order are shared with the station entrance model.
import * as T from 'three';
import {texture} from '../gym/frame.js';
function laminate(c,w,h){
 const rd=(cx,cy,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(cx,cy,r,0,2*Math.PI);c.fill();};
 const mark=(text,x,y,size,col='#12242c',wt=500)=>{c.font=wt+' '+size+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';c.fillStyle=col;c.fillText(text,x,y);};
 const rec=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
 const line='#843778',deep='#21363d',white='#fcfcf8';
 c.textAlign='center';c.textBaseline='middle';
 for(let i=0;i<4;i++){
  c.save();c.translate(i*384,0);
  const cp=i>1;
  rec(0,0,384,1024,'#d4d7ce');rec(7,7,370,1010,white);
  rec(7,7,370,123,line);
  mark(cp?'长岭陂':'塘朗',192,55,52,white,700);
  mark(cp?'Changlingpi':'Tanglang',192,103,22,white,400);
  if(i%2===0){
   mark('站 内 导 向',192,181,32,deep,700);mark('Station guide',192,218,20);
   rec(39,265,306,244,'#e4eeef');
   rec(64,337,254,98,'#c2d7d5');
   rec(43,364,292,42,'#fff');
   for(const u of [88,296]){
    rec(u-22,291,44,195,'#fff');
    rec(u-22,313,44,8,'#acc0bd');rec(u-22,449,44,8,'#acc0bd');
   }
   rd(195,385,19,line);rd(195,385,8,'#fff');
   const labels=cp?['D','C','A1','A2']:['D','C','A','B'];
   for(let j=0;j<4;j++){
    const x=j%2?296:88,y=j<2?291:485;
    rd(x,y,19,deep);mark(labels[j],x,y,21,'#fada63',700);
   }
   labels.forEach((t,j)=>{
    const a=582+j*93;
    rec(44,a-27,64,52,deep);mark(t,76,a,28,'#f7d24e',700);
    const title=cp?['留仙大道','长岭陂水库','过街连廊','过街连廊']:['宝能环球汇','南方科技大学','塘朗城广场','塘朗城广场'];
    mark(title[j],221,a,26,deep,600);
    rec(45,a+42,294,2,'#dde1dc');
   });
  }else{
   rec(7,139,370,75,'#f1ebd5');
   mark('5 号线   Line 5',192,175,31,line,700);
   const list=['大学城','塘朗','长岭陂','深圳北站','民治','五和'];
   rec(75,289,15,592,line);
   list.forEach((t,j)=>{
    const y=293+j*111;
    rd(82,y,22,line);rd(82,y,13,(cp?2:1)===j?'#ffbf43':white);
    mark(t,207,y,34,deep,600);
    if(j===3||j===5){rd(324,y,14,j===3?'#b7374c':'#e6b053');}
   });
   mark('车站示意图',192,938,26,deep);
  }
  rec(8,976,368,37,line);
  mark('SHENZHEN    •    METRO',192,994,15,white,500);
  c.restore();
 }
}
function wrapper(k){
 const m=k.mm.railGuide=new T.MeshStandardMaterial({map:texture(1536,1024,laminate),roughness:.346,metalness:.101,side:T.DoubleSide});
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*.42;');};
}
export function linearSigns(q,s){
 const {k}=q,b=s.hall;
 k.zone='S'+s.i+'-hall';
 if(!k.mm.railGuide)wrapper(k);
 const rows=s.i?[-13.04,13.04]:[-5.621,5.621];
 for(let z of rows){
  for(let i of [-4,-2,0,2,4]){
   const x=i*10.349,y=b+1.663;
   for(let a of [-1,1]){
    const ix=(a===-1?1:0)+2*s.i,A=.25*ix+.003,B=A+.244;
    q.ctr(x+.362*a,y,z,.018,1.462,.578,0x525c62,'steel');
    const u=x+.374*a;
    k.face([q.pt(u,y-.705,z+.27*a),q.pt(u,y-.705,z-.27*a),q.pt(u,y+.705,z-.27*a),q.pt(u,y+.705,z+.27*a)],0xffffff,'railGuide',[[A,.004],[B,.004],[B,.996],[A,.996]]);
   }
   const v=z-Math.sign(z)*.391;
   q.ctr(x,b+.453,v,.301,.112,.019,0x173024,'shaft');
   for(const sign of [-1,1])q.ctr(x+.073*sign,b+.453,v-Math.sign(z)*.013,.079,.026,.018,0x71ff97,'indicator');
  }
 }
}
