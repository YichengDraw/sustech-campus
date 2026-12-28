import {westBank,crownPavement} from './habitat.js';
// 白色双拱。南科大校内全景 202106 node541 的西立面可见成对的上分叉吊杆，
// 通过两侧箱梁的内收量和横撑起拱量控制从人行道看见的拱顶。
import {D,T,V,PI,lightDot,addBox,standard,col,signal as U} from '../../src/base.js';
import {crystal,vergeLeaves} from './railing.js';
import {slab,verge} from './deck.js';
import {yellow,white} from './frame.js';

function pale(){
 const key='四号桥 · 象牙白烤漆';
 if(D.mats[key])return D.mats[key];
 let m=standard(key,0xffffff,.393,.177,{vertexColors:true,envMapIntensity:.96});
 m.onBeforeCompile=shader=>{
  shader.uniforms.fourthNight=U.night;shader.uniforms.fourthWet=U.wet;
  shader.fragmentShader='uniform float fourthNight,fourthWet;\n'+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor*=1.-.515*fourthWet;')
   .replace('#include <opaque_fragment>',`
    float wash=.309+.149*(.5+.5*cos(uvArc.x*37.699));
    outgoingLight+=fourthNight*wash*diffuseColor.rgb*vec3(.661,.77,.851);
    #include <opaque_fragment>`);
  shader.fragmentShader='varying vec2 uvArc;\n'+shader.fragmentShader;
  shader.vertexShader='varying vec2 uvArc;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n uvArc=uv;')
 };
 m.customProgramCacheKey=()=> 'twinArches';return m
}
// Sweep a chamfered rectangular section along a three-dimensional centreline.
// Each of its 8 faces has its own smooth longitudinal normals; arrises stay sharp.
function boxCurve(soup,path,sections,halfW,halfH,bevel,tones){
 let rings=[],normals=[];
 const local=[[1,1,0,-1],[1,1,-1,0],[-1,1,1,0],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,1,0],[1,-1,-1,0],[1,-1,0,1]];
 for(let i=0;i<=sections;i++){
  const t=i/sections,x=V(...path(t)),dt=.00026;
  const along=V(...path(t+dt)).sub(V(...path(t-dt))).normalize();
  const side=along.clone().cross(V(0,1,0)).normalize(),up=side.clone().cross(along).normalize();
  let w=halfW(t),h=halfH(t);
  const ring=local.map(([a,b,u,v])=>x.clone().addScaledVector(side,w*a+u*bevel).addScaledVector(up,h*b+v*bevel));
  rings.push(ring);
  normals.push(ring.map((p,i)=>along.clone().cross(ring[(i+1)%8].clone().sub(p)).normalize().toArray()));
 }
 for(let i=0;i<sections;i++){
  for(let j=0;j<8;j++){
    const k=(j+1)%8,n=soup.n.length;
    soup.quad(rings[i][j].toArray(),rings[i+1][j].toArray(),rings[i+1][k].toArray(),rings[i][k].toArray(),tones[j],1/sections,1/8,i/sections,j/8);
    let A=normals[i][j],B=normals[i+1][j];for(let l=0;l<12;l++)soup.n[n+l]=(l<3||l>=9?A:B)[l%3];
  }
 }
}
const enamel=[0xf7f6eb,0xfffefa,0xf6f4ed,0xf2f2ee,0xe8e7e0,0xc7cacc,0xe8e7e0,0xf5f5f0];
const cross=[0xf0ede6,0xf8f8ef,0xf0efe9,0xe7e6e1,0xd8d6cd,0xcbc9c3,0xe0ded7,0xf0eee9];
function mix(P,Q,t){return P.map((v,i)=>v*(1-t)+Q[i]*t)}
function doubleArch(f){
 const {p,L,flat,xy,a,body,rail,near,detail,face,alloy,steel}=f;
 const n=12,beg=2.32,run=L-beg-.934,height=11.01,span=7.02,lean=.532,crown=.057;
 const y0=p(beg)[1],dy=p(beg+run)[1]-y0;
 const z=t=>4*t*(1-t),s=t=>beg+run*t,h=t=>y0+dy*t+crown+height*z(t);
 const v=(t,k)=>k*(span-lean*z(t));
 const curve=k=>t=>flat(s(t),v(t,k),h(t));
 const rib=face(pale(),body);
 const footAt=t=>.971*Math.exp(-14*Math.min(t,1-t));
 for(let k of [-1,1]){
   boxCurve(rib,curve(k),108,t=>.344+.074*footAt(t),t=>.444+.107*footAt(t),.048,enamel);
   // Socket, anchors, floodlight and mechanical joint at the springing.
   for(let end of [0,1]){
     let dir=1-2*end,u=s(end),w=v(end,k);
     let pin=(x,h,d=0)=>p(u+dir*x,w+d*k,h);
     body.box('cement',...pin(.36,.162),2.33,.38,1.18,a,0xc8c6b8);
     body.box(alloy,...pin(.277,.42),1.88,.206,1.067,a,0xf2f1ec);
     near.box(steel,...pin(.273,.318),2.036,.047,1.123,a,0x84847d,false,false);
     for(let j=0;j<6;j++)for(let d of [-1,1]){
       let x=-.54+j*.334;
       near.disk(steel,...pin(x,.523,d*.484),.044,.065,a,0x9c9a92,6,false);
       detail.disk(steel,...pin(x,.56,d*.484),.026,.039,a,0x94958f,8,false)
     }
     addBox(...pin(.375,.387),2.43,.814,1.19,a,{group:'archFoot'});
     for(let j=0;j<4;j++){
      let t=end+dir*(.31+.755*j)/run;
      addBox(...flat(s(t),v(t,k),h(t)),.795,1.694,.83,a,{group:'archFoot'})
     }
     near.box(steel,...pin(-.642,.594),.24,.146,.534,[0,a,dir*.376],0x91928d,false,false);
     near.box('lamp',...pin(-.675,.661),.192,.033,.42,[0,a,dir*.376],0xfff4e3,false,false);
     lightDot(...pin(-.185,.965,-.044),6.7,5.39,0xeaf0ff)
   }
   // Each unit carries two high anchors. Adjacent arms cross above the forks.
   for(let j=1;j<n;j++){
     const t=j/n,u=s(t),w=k*span;
     const low=p(u,w,.28),hi=curve(k)(t);
     let ratio=(j===1||j===n-1)?1:.432+.118*z(t);
     const mid=mix(low,hi,ratio);
     const socket=(y,d=0)=>p(u,w+k*d,y);
     body.disk(alloy,...socket(.212),.218,.303,a,0xd0d2ce,12);
     near.disk(steel,...socket(.375),.221,.044,a,0xa3abaa,12,false);
     for(let r=0;r<6;r++){
       let a0=PI*r/3;
       detail.disk(steel,...p(u+.168*Math.sin(a0),w+.168*Math.cos(a0),.421),.023,.054,a,0x848a86,6,false)
     }
     body.rod(alloy,low,mid,.071,0xf4f3ee,10,.827);
     const collar=(t0,t1,w,c,top=1)=>rail.rod(steel,mix(low,mid,t0),mix(low,mid,t1),w,c,10,top,false);
     collar(0,.21,.118,0xd7dad6,.756);
     collar(.21,.231,.102,0x91958e);
     if(j===1||j===n-1){
       collar(.636,.952,.063,0xfdf9ef,2.296);
       addBox(...socket(1.106),.382,2.288,.447,a,{group:'hanger'});
       continue
     }
     collar(.886,1.04,.075,0xfdf9ef,2.06);
     collar(.869,.891,.088,0xa9afa8);
     rail.oval(alloy,...mid,.149,.223,.121,[0,a,-.013],0xe3e5df,9);
     for(let dir of [-1,1]){
       let d=dir*(.641-(j===2||j===n-2?.176:0))/n;
       let A=mid,B=curve(k)(t+d);B[1]-=.238;
       let length=V(...A).distanceTo(V(...B));
       const section=(bat,t0,t1,r,c,top=1)=>bat.rod(alloy,mix(A,B,t0),mix(A,B,t1),r,c,8,top,false);
       section(body,0,1,.048,0xf8f8ef);
       section(rail,0,Math.min(.63,.69/length),.145,0xededeb,.443);
       section(near,Math.min(.63,.68/length),Math.min(.68,.745/length),.063,0x9ea29e);
       section(rail,Math.max(.52,1-.91/length),1,.064,0xd3d4d1,2.17);
     }
     addBox(...socket(.552,-.049),.361,1.172,.393,a,{group:'hanger'});
     addBox(...mix(low,mid,.544),.192,mid[1]-low[1],.16+Math.abs(mid[0]-low[0]),a,{group:'hanger'});
     if(j%3===0)lightDot(...socket(1.68,-.616),3.67,6.54,0xffecd0)
   }
 }
 // Bowed diaphragms between the ribs leave the central axis open.
 for(let j=-3;j<=3;j++){
   let t=.5+j*.0773,w=v(t,1);
   boxCurve(rib,u=>flat(s(t),w*(2*u-1),h(t)-.036+.54*z(u)),24,
     u=>.161+.194*Math.pow(1-z(u),3),u=>.157+.197*Math.pow(1-z(u),3),.021,cross)
 }
}
export function fourth(f){
 const {L,p,a,width,body,rail,near,detail,stripe,arrow,joint,spot,plaque}=f;
 slab(f,'bow');doubleArch(f);crownPavement(f);westBank(f);
 for(let k of [-1,1]){
  let level=verge(f,k*6.527,k*width,.162,.139,L-.139,'small');
  crystal(f,k,level,.354,L-.354,k*(width-.296),true);
  vergeLeaves(f,k,k*(width+.023),3.77,L-3.77,true);
  stripe(-4.41,.136*k,L+3.91,.136*k,.116,yellow);
  stripe(0,6.291*k,L,6.291*k,.133,white);
  for(let i=.455;i<L-1;i+=7.677)stripe(i,3.238*k,Math.min(i+3.646,L-.416),3.238*k,.138);
  for(let lane of [1.704,4.772]){
   arrow(k===1?L-9.27:9.27,k*lane,k,lane<2?[-1]:[1]);
   arrow(k===1?14.95:L-14.95,k*lane,k)
  }
 }
 joint(1.284,6.468);joint(L-1.284,6.468);
 spot('四号桥',7.82,-8.63,39.52,-.621,5.514,'沿右岸抬头能看到两道内倾的白拱。吊杆在半空分叉，相邻两组在拱肋下交叠。',{rise:.162,aliases:['四号门大桥','4号桥','大沙河白拱']});
 spot('四号桥 · 西岸',6.065,-18.576,40.38,.476,4.98,'创业路与河边步道相接。站在草坡边，可以看清整座白拱桥和对岸的楼群。');
 plaque(6.819,7.598,'看白拱吊杆','吊杆下端连着桥面，上端一分为二，分别接在拱肋的两处。沿桥往前走，可以看到两道白拱向桥心靠拢。',1.056)
}
