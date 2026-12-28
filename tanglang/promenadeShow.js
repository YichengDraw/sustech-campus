// The designer's M-level photograph shows a temporary, brightly coloured
// walk-through arch and low pouffes. This small exhibit is an original
// interactive arrangement with the same footprints and sight lines.
import * as T from 'three';
import {D} from '../src/base.js';
import {guide} from './line.js';
import {PI} from '../center/kit.js';
import {texture} from '../gym/frame.js';
function pattern(c,w,h){
 c.fillStyle='#de7b69';c.fillRect(0,0,w,h);
 const stroke=(col,x,y,r)=>{c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.arc(x,y,r,0,PI*2);c.stroke();};
 c.fillStyle='#9279a8';c.fillRect(0,0,w*.48,h);
 c.fillStyle='#73ada9';c.fillRect(w*.351,h*.42,w*.475,h*.58);
 c.fillStyle='#d4ad5d';c.beginPath();c.ellipse(w*.24,h*.681,198,172,0,0,PI*2);c.fill();
 for(let i=0;i<10;i++)stroke('#d2c3dc',123,91,26+i*16);
 for(let i=0;i<8;i++)stroke('#edbe88',917,392,26+i*23);
 c.fillStyle='#eee7de';
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
  const x=649+i*22,y=67+j*21+8*(i%2);c.beginPath();c.arc(x,y,4,0,2*PI);c.fill();
 }
 c.fillStyle='#eeeeee';c.fillRect(0,h*.474,w,h*.051);
 c.strokeStyle='#ded59d';c.lineWidth=4;c.strokeRect(5,5,w-10,h-10);
}
const hue=[0xffb873,0x9ff6ff,0xfda8d7,0xbaec83],chalk=0xe2dbcd;
function fixtures(f,b){
 const {k}=f;
 const state={time:0,mode:0,active:0,pulse:0};
 const glow={value:new T.Color(hue[0])};
 const m=k.mm.arcRibbon=new T.MeshStandardMaterial({emissive:0xffffff,roughness:.437,metalness:.134,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.uniforms.arcLight=glow;
  s.fragmentShader='uniform vec3 arcLight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance*=arcLight;
  `);
 };
 const c=new T.Color();
 k.arcGlow=glow;
 k.mm.arcRug=new T.MeshStandardMaterial({map:texture(1024,512,pattern),roughness:.762,side:T.DoubleSide,emissive:0xffffff,emissiveIntensity:.477});
 k.mm.arcRug.onBeforeCompile=s=>{
  s.uniforms.arcLight=glow;
  s.fragmentShader='uniform vec3 arcLight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec2 carpetP=(vMapUv-.5)*vec2(16.904,5.742);
   float edgeD=max(0.,1.023-abs(carpetP.y));
   float dial=min(min(abs(carpetP.x+2.614),abs(carpetP.x-.303)),abs(carpetP.x-2.831));
   float shade=(1.-smoothstep(.41,.86,dial))*smoothstep(.76,1.11,abs(carpetP.y))*(1.-smoothstep(1.79,2.64,abs(carpetP.y)));
   vec3 halo=arcLight*.261/(1.+3.68*dial*dial+2.16*edgeD*edgeD);
   totalEmissiveRadiance=diffuseColor.rgb*(totalEmissiveRadiance+halo)*(1.-.526*shade);
  `);
 };
 k.updaters.push((dt,t,cam)=>{
  if(!cam)return;
  const p=D.player?.feet??cam.position;
  let v=0;
  if(Math.abs(cam.position.x-f.origin[0])<163&&Math.abs(cam.position.z-f.origin[1])<180){
   const [x,z]=f.uv([p.x,p.z]);
   if(Math.abs(p.y-k.ground-b)<2.31&&Math.abs(x+42.51)<5.613&&Math.abs(z-22.81)<1.094)v=1;
  }
  state.active+=(v-state.active)*(1.-Math.exp(-dt*5.2));
  state.time+=dt;
  if(state.pulse>0)state.pulse=Math.max(0,state.pulse-dt);
  c.set(hue[state.mode]).multiplyScalar(1.652+.174*Math.cos(state.time*2.6)+state.active*.961+state.pulse*.51);
  glow.value.lerp(c,1.-Math.exp(-dt*9.31));
 });
 k.action(f.p(-49.518,24.45),b+1.146,'切换光廊灯色',()=>{
  state.mode=(state.mode+1)%4;state.pulse=1.435;
  return ['橙黄','湖蓝','桃红','嫩绿'][state.mode]+' · 从拱门下穿过，灯带随脚步亮起';
 },2.47);
}
function gate(f,x,y,z,w,c,r){
 const {k}=f;
 const H=2.139,cap=H+r+.282,d=.408;
 const panel=(x0,x1,a,A,v,V,col,m='galleryTrim')=>{
  k.face([f.pt(x0,y+v,z+a),f.pt(x0,y+V,z+A),f.pt(x1,y+V,z+A),f.pt(x1,y+v,z+a)],col,m);
 };
 for(let j=0;j<21;j++){
  const edge=t=>[Math.cos(t)*r,H+Math.sin(t)*r];
  const [a,v]=edge(j*PI/21),[A,V]=edge((j+1)*PI/21);
  panel(x-d,x+d,a,A,v,V,chalk);
  for(let s of [-1,1]){
   const u=x+s*d;
   k.face([f.pt(u,y+v,z+a),f.pt(u,y+V,z+A),f.pt(u,y+cap,z+A),f.pt(u,y+cap,z+a)],c,'galleryTrim');
   f.beam(u+s*.009,y+v,z+a,u+s*.009,y+V,z+A,.019,chalk,'arcRibbon');
  }
 }
 f.ctr(x,y+cap-.008,z,2*d+.033,.031,w+.073,0xd8d7c8,'galleryTrim');
 k.solidBox(f.p(x,z),y+(cap+H+.16)*.5,d*2,cap-H-.16,2*r,f.a);
 for(let a of [-1,1]){
  f.ctr(x,y+.5*cap,z+(r+w*.5)*.5*a,2*d,cap,w*.5-r,c,'galleryTrim',0,true,true);
  f.ctr(x,y+.022,z+a*(w*.5-.076),2*d+.087,.042,.192,0x45474e,'galleryEdge');
  for(let s of [-1,1])f.beam(x+s*d,y+.132,z+a*r,x+s*d,y+H,z+a*r,.019,chalk,'arcRibbon');
  f.ctr(x,y+H*.797,z+a*(r+w*.5)*.5,.853,.056,w*.5-r+.093,chalk,'galleryTrim');
 }
}
export function playArch(city,f,b){
 const {k}=f;
 const x=-42.51,z=22.81,Y=b+.029;
 city.zone('光色中庭',f.p(x,z),112);
 fixtures(f,b);
 const a=x-8.452,A=x+8.452,c=z-2.871,C=z+2.871;
 k.face([f.pt(a,Y,c),f.pt(A,Y,c),f.pt(A,Y,C),f.pt(a,Y,C)],0xffffff,'arcRug',[[0,0],[1,0],[1,1],[0,1]]);
 for(let v of [c,C])f.ctr(x,Y+.014,v,A-a,.027,.061,0xc49343,'galleryFascia');
 gate(f,x-2.614,Y,z,4.893,0xa197bc,1.018);
 gate(f,x+.303,Y,z,4.126,0x7eb8ae,1.073);
 gate(f,x+2.831,Y,z,4.474,0xd98a82,1.062);
 for(let d of [-1,1])for(let s of [-1,1]){
  const x0=x+d*5.151,z0=z+s*1.777;
  for(const j of [-1,1]){
   const color=j*s===1?0xdab268:0xd9d7ba,u=x0+j*.622;
   k.cyl(f.p(u,z0),Y+.221,.443,.442,color,'galleryTrim',true,true);
   k.cyl(f.p(u,z0),Y+.46,.465,.078,chalk,'galleryTrim');
   k.cyl(f.p(u,z0),Y+.056,.458,.084,0x79736d,'galleryFascia');
   k.shadow(f.p(u,z0),Y+.002,1.188,1.163,f.a);
   k.seat(f.p(u,z0),Y,s===1?PI-f.a:-f.a,'中庭软凳',.497);
  }
 }
 // Low pedestal just outside the west end. The path stays clear of the key.
 f.ctr(-49.518,Y+.534,24.45,.265,1.072,.218,0x847a91,'galleryFascia',0,false,true);
 f.ctr(-49.518,Y+1.093,24.45,.433,.082,.271,0x858393,'galleryTrim');
 k.cyl(f.p(-49.518,24.45),Y+1.151,.089,.071,chalk,'arcRibbon');
 for(let d of [-1,1]){
  f.sign(-49.518-.103*d,24.45+d*.116,-49.518+.103*d,24.45+d*.116,Y+.797,.087,'换 色','#fff8e5','#595970');
  f.sign(-49.518+d*.141,24.45-.095*d,-49.518+d*.141,24.45+.095*d,Y+.848,.082,'换 色','#fff8e5','#595970');
 }
 guide(k,f,'M 层采光庭穿行',[[x-12.462,z,b],[x+12.384,z,b]]);
 guide(k,f,'M 层采光庭西口',[[x-7.614,13.227,b],[x-7.614,31.845,b]]);
}
