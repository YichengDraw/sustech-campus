// The official photo gives the silhouette and colours. This is a fresh
// procedural sandstone material with a calligraphic red-filled inscription.
import * as T from 'three';
import {texture} from '../gym/frame.js';
import {seedRand,mix} from '../center/kit.js';
function mineral(c,w,h){
 const r=seedRand(7493),p=[];
 for(let j=0;j<4096;j++)p.push(r()*2-1);
 function noise(u,v){
  const a=Math.floor(u),b=Math.floor(v);
  let s=u-a,t=v-b;s*=s*(3-2*s);t*=t*(3-2*t);
  const at=(x,y)=>p[((x&63)<<6)+(y&63)];
  return mix(mix(at(a,b),at(a+1,b),s),mix(at(a,b+1),at(a+1,b+1),s),t);
 }
 const im=c.createImageData(w,h),a=im.data;
 for(let j=0,i=0;j<h;j++)for(let q=0;q<w;q++,i+=4){
  const u=q/w,v=j/h;
  const d=noise(u*6,v*5)*.117+noise(u*31,v*27)*.026;
  const e=noise(u*12,v*14)*.131;
  const layer=noise((u+d)*4.673,(v+d)*3.528);
  const weather=noise(u*22,v*7)*21+noise(u*73,v*143)*24+noise(u*215,v*449)*28+(r()+r()-1)*36;
  const mica=Math.min(1,1.17*Math.max(0,Math.sin((u*1.38+v*1.238+d+e)*7.35)-.57))*(.869+layer);
  const rust=Math.sin((d*.382+u+.151)*10.315+v*4.836)*.5;
  const vein=noise((u+d)*3,(v+d)*3);
  const ridge=Math.max(0,1-Math.abs(vein)/.038)*44;
  const heat=layer*23.5+weather+ridge+mica*51.2+rust*8;
  a[i]=184+heat;a[i+1]=124+heat-rust*11+16*mica;a[i+2]=75+heat+mica*22-rust*5;a[i+3]=255;
 }
 c.putImageData(im,0,0);
 c.textAlign='center';c.textBaseline='middle';c.font='700 '+Math.round(w*.149)+'px "STKaiti","KaiTi","Noto Serif CJK SC",serif';
 const x=w*.493;
 for(let i=0;i<4;i++){
  const y=(i+.762)*h*.225,t='智园翠谷'[i];
  c.fillStyle='#8c3024';c.fillText(t,x-2,y-1,w*.191);
  c.fillStyle='#e69b7d';c.fillText(t,x+1.1,y+2,w*.191);
  c.fillStyle='#ac3c36';c.fillText(t,x,y,w*.191);
 }
}
export function parkStone(f,x,y,z){
 const {k}=f,r=seedRand(849);
 const tex=texture(512,576,mineral,true,6);
 k.mm.cvSignStone=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.033,roughness:.896,metalness:.033,side:T.DoubleSide});
 const profile=[
  [0,-.629,.621,.334],[.163,-.72,.812,.369],[.417,-.752,.874,.379],
  [.537,-.543,.863,.339],[.633,-.705,.821,.358],[.921,-.632,.768,.339],
  [1.083,-.599,.523,.347],[1.264,-.575,.592,.361],
  [1.514,-.498,.504,.377],[1.649,-.389,.341,.323],
  [1.751,-.281,.215,.25],[1.798,-.123,.068,.121]
 ];
 const n=26,rows=profile.map(([h,a,b,d],j)=>{
  const verts=[];
  for(let i=0;i<n;i++){
   const angle=Math.PI*2*(i/n-.5),c=Math.cos(angle),s=Math.sin(angle),back=c<0;
   const R=(back?.73:.343)*r();
   const mid=mix(a,b,.5),width=(b-a)*.5;
   const u=mid+width*(Math.sign(s)*Math.pow(Math.abs(s),.861)+R*.073);
   const v=d*(Math.sign(c)*Math.pow(Math.abs(c),.486)+R*.321);
   const t=h+(r()-.47)*.129*(back?1:.284+Math.abs(s));
   const dark=back?.691:.845+.11*r();
   verts.push([f.pt(x+u,y+t,z+v),[.5+u*.592,t/1.802],dark]);
  }
  return verts;
 });
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){
  const k1=(i+1)%n;
  const pts=[rows[j][i],rows[j][k1],rows[j+1][k1],rows[j+1][i]];
  k.face(pts.map(t=>t[0]),0xfff8f0,'cvSignStone',pts.map(t=>t[1]),true);
 }
 const roof=rows[rows.length-1];
 for(let i=1;i<n-1;i++)k.face([roof[0][0],roof[i][0],roof[i+1][0]],0xb69a76,'stone',null,true);
 k.solidBox(f.p(x,z),y+.835,1.29,1.688,.724,f.a);
}
