import {T,D,PI,clamp,addBox} from './base.js';
import {sign} from './geom.js';

const lip=0xb1b3b6,rail=0x728695,post=0x536771;
function splitSphere(b,pt,a,u,v,h,metal){
 b.disk('tint',...pt(u,v,h+.018),.034,.036,a,metal,10);
 b.oval('tint',...pt(u,v,h+.061),.046,.045,.046,a,metal,10)
}

// Keep the cross walk open in front of the two bridge rails. On the west
// side the first tile turns out toward the planted bank and a square pier.
export function edgeFence({b,detail,pt,a,crown},s){
 const right=s<0;
 const beam=(m,A,B,w,d,C,shadow=true)=>b.beam(m,A,B,w,d,C,shadow);
 let bars=right?[5.517,7.51,9.504,11.504,13.507,15.51,17.591,19.673,21.748,23.824,25.624,27.427,29.232,31.031]:[5.571,7.51,9.504,11.504,13.507,15.51,17.591,19.673,21.748,23.824,24.993];
 let pos=v=>s*5.884-(right?.627*clamp((10.55-v)/5.033,0,1):0);
 for(let j=0;j<bars.length;j++){
  let t=bars[j],u=pos(t),y=crown(t),prime=j===0,base=prime?.163:.108;
  let z=y+(prime?.993:1.039);
  b.box('tint',...pt(u,t,(y+.287+z)*.5),base,z-y-.287,base,a,post);
  b.box('tint',...pt(u,t,y+.347),base+.041,.051,base+.041,a,rail);
  b.box('tint',...pt(u,t,z-.019),base+.019,.043,base+.019,a,0x718692);
  splitSphere(detail,pt,a,u,t,z,0x6e818a);
  if(j===bars.length-1)continue;
  let T0=bars[j+1],d=T0-t,U=pos(T0),Y=crown(T0);
  const run=(m,h,w,depth,c,cast=true)=>beam(m,pt(u,t,y+h),pt(U,T0,Y+h),w,depth,c,cast);
  run('white',.119,.343,.196,0x9d9fa2);
  run('white',.315,.051,.225,lip);
  run('tint',.367,.047,.071,post);
  run('tint',.889,.039,.068,rail);
  run('tint',1.005,.038,.058,rail);
  run('tint',1.027,.011,.055,0xb3b7bb,false);
  run('white',-1.473,2.885,.163,0x7a7c76);
  let count=Math.max(7,Math.round(Math.hypot(d,U-u)/.111));
  for(let k=1;k<count;k++){
   let f=k/count,q=t+d*f,h=crown(q);
   const bar=(k===Math.floor(count/2)||k%7===0);
   detail.box('tint',...pt(pos(q),q,h+(bar?.681:.632)),.027,bar?.612:.512,.028,a,k%2?0x627584:0x4d606e)
  }
  addBox(...pt((u+U)/2,(t+T0)/2,(y+Y)/2+.541),.218,1.131,Math.hypot(d,U-u),a+Math.atan2(U-u,d))
 }
}

// The inner safety fence starts beyond the low clipped hedge, beside the
// garage cut. It rises along the retaining wall below the elevated paths.
export function throat({b,detail,pt,a,crown},s,scale){
 const u=3.011*s;
 const top=v=>crown(v)+scale(v)+.052;
 const g=v=>top(v)+.616+.054*Math.sin((v-13.86)*.516);
 for(let k=0;k<6;k++){
  let t=13.721+k*1.752,T=t+1.752;
  b.beam('tint',pt(u,t,g(t)),pt(u,T,g(T)),.041,.066,0x80969f);
  b.beam('tint',pt(u,t,top(t)+.017),pt(u,T,top(T)+.017),.043,.058,0x445968);
  for(let j=0;j<17;j++){
   let v=t+(T-t)*j/17,H=g(v),low=top(v);
   detail.box('tint',...pt(u,v,(H+low)/2),j?.026:.066,H-low,j?.026:.066,a,0x536978)
  }
 }
}

// Green freestanding control barrier and the ticket reader seen from the road.
export function attendants({b,detail,pt,a}){
 const u=2.551,L=5.636,F=8.945,h=34.818;
 const green=0x215143;
 for(const v of [L,F]){
  detail.contact(...pt(u,v,h+.004),.814,.364,a);
  detail.box('tint',...pt(u,v,h+.32),.049,.628,.052,a,green);
  detail.disk('tint',...pt(u,v,h+.644),.029,.028,a,0xe1e1d3,8);
  detail.oval('white',...pt(u,v,h+.669),.026,.027,.027,a,0xd5d8d7,8);
  detail.box('tint',...pt(u,v,h+.042),.401,.043,.055,a,0x284039);
  for(const s of [-1,1])detail.box('tint',...pt(u+.176*s,v,h+.015),.051,.037,.066,a,0x233630)
 }
 let M=(L+F)/2,N=16;
 for(const y of [.138,.536]){
  detail.box('tint',...pt(u,M,h+y),.036,.053,F-L,a,0xd7dcd0)
 }
 detail.box('tint',...pt(u,M,h+.103),.04,.049,F-L,a,green);
 for(let k=1;k<N;k++){
  let v=L+(F-L)*k/N;
  detail.box('tint',...pt(u,v,h+.371),.03,.519,.024,a,green);
  detail.disk('white',...pt(u,v,h+.62),.017,.025,a,0xd7d8d2,7);
  detail.oval('white',...pt(u,v,h+.642),.022,.023,.022,a,0xeaede0,8);
 }
 detail.box('white',...pt(u-.036,M,h+.359),.024,.262,.531,a,0xc9cdc9);
 detail.label(sign('请勿停放','KEEP CLEAR',{bg:'#ced3cc',color:'#3e4748',ratio:1.8,pixels:256}),...pt(u-.052,M,h+.36),.474,.252,a-PI/2);
 addBox(...pt(u,M,h+.339),.131,.681,F-L+.053,a);
 const r=-3.61,v=4.894;
 detail.contact(...pt(r,v,h+.004),.584,.457,a);
 detail.disk('tint',...pt(r,v,h+.026),.137,.043,a,0x333e3f,14);
 detail.disk('tint',...pt(r,v,h+.407),.023,.767,a,0x293239,8);
 detail.box('tint',...pt(r,v,h+.681),.123,.174,.154,a,0x34413d);
 detail.box('tint',...pt(r,v,h+.893),.135,.241,.146,a,0xe2e6e3);
 detail.box('white',...pt(r,v,h+1.016),.117,.016,.146,a,0xd8dcd7);
 detail.box('tint',...pt(r,v-.075,h+.938),.049,.108,.009,a,0x1e2929);
 detail.box('tint',...pt(r,v-.077,h+.849),.06,.006,.008,a,0x435452);
 detail.box('tint',...pt(r,v-.081,h+.91),.018,.007,.002,a,0x72aa95);
 addBox(...pt(r,v,h+.493),.141,1.061,.147,a)
}

export function header({b,detail,pt,a},G){
 // Border, blue title rail and a second row of circular restrictions.
 const u=1.392,v=G-.169,y=36.328;
 b.box('tint',...pt(u,v,y),3.222,.624,.051,a,0xb7b7b6);
 b.label(sign('九华苑地下停车场','',{bg:'#395d90',color:'#f1f4f5',weight:600,ratio:11.94,pixels:684}),...pt(u,v-.033,y+.171),3.148,.241,a+PI);
 let tex=document.createElement('canvas');tex.width=680;tex.height=76;
 const c=tex.getContext('2d');c.fillStyle='#c2c6c6';c.fillRect(0,0,680,76);
 for(let [k,m]of ['P','↕','↗','!','↙'].entries()){
  let x=78+k*127;
  c.fillStyle='#e2e6e9';c.strokeStyle=k%2?'#ba4038':'#445777';
  c.lineWidth=6;c.beginPath();c.arc(x,38,30,0,2*PI);c.fill();c.stroke();
  c.fillStyle='#383e40';c.textAlign='center';c.textBaseline='middle';c.font='bold 34px sans-serif';c.fillText(m,x,40)
 }
 const map=new T.CanvasTexture(tex);map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;
 detail.label(new T.MeshStandardMaterial({name:'九华苑 · 车库标示',map,roughness:.77}),...pt(u,v-.034,y-.118),3.116,.316,a+PI);
 b.box('white',...pt(0,G+.042,36.428),6.331,.384,.326,a,0x787c7d,true);
 b.box('tint',...pt(0,G-.121,36.619),6.311,.068,.102,a,0xadb0ac);
 detail.box('tint',...pt(-2.341,G-.188,36.438),.287,.296,.043,a,0x224b6d);
 detail.label(sign('P','',{bg:'#24578c',color:'#f1f4f5',weight:650,ratio:1,pixels:126}),...pt(-2.341,G-.211,36.438),.248,.248,a+PI)
}


// Inside the public portion of the ramp the side walls carry a yellow
// kick panel and a grey concrete soffit. No new light sources are added.
export function rampFinish({b,detail,a,pt},G,E){
 for(const s of [-1,1]){
  let u=s*2.694,v=(G+E-1.771)/2,T=E-G-1.771;
  b.box('white',...pt(u,v,34.36),.064,2.538,T,a,0x91938c);
  b.box('white',...pt(u*.986,v,34.084),.022,.792,T,a,0xc09546);
  b.box('white',...pt(u*.983,v,33.301),.027,.756,T,a,0x616465);
  b.box('white',...pt(u*.981,v,33.745),.017,.053,T,a,0x8b5a18);
  for(let i=0;i<4;i++){
   let t=G+.264+2.184*i;
   detail.box('tint',...pt(u*.974,t,34.39),.035,2.473,.045,a,0x747971)
  }
  detail.box('tint',...pt(s*2.332,v,35.524),.039,.046,T,a,0x65696a);
  detail.rod('tint',pt(s*2.233,G+.077,35.517),pt(s*2.233,E-1.731,35.517),.034,0x8c3e2c,8);
  for(let i=0;i<5;i++){
   const t=G+.188+i*1.92;
   detail.box('tint',...pt(s*2.283,t,35.537),.246,.083,.039,a,0x767976)
  }
  for(let t of [26.424,30.64]){
    detail.box('tint',...pt(s*1.132,t,35.575),.236,.055,1.52,a,0x767772);
    detail.box('tint',...pt(s*1.132,t,35.595),.302,.039,1.602,a,0xa1a299);
  }
 }
 // Shallow panel joints follow the grade of the outward ramp.
 for(let s of [-1,1])for(let j=0;j<5;j++){
   let v=13.776+j*2.338,u=2.709*s;
   let bottom=34.803-1.806*clamp((v-10.036)/16.73,0,1)+.017;
   let top=35.003+1.48*clamp((v-7.51)/16.312,0,1)-.14;
   detail.box('tint',...pt(u,v,(top+bottom)/2),.013,top-bottom,.013,a,0x8a877f,false,false)
 }
}
