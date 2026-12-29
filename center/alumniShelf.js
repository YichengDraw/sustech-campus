// Metadata and ink colours checked against the Alumni Association issue
// 14 (2025/1). The drawing of the library and the reading card are original.
// https://www.sustech.edu.cn/uploads/files/2026/04/03144246_29358.pdf
import * as T from 'three';
import {shift,seedRand} from './kit.js';
const W=544,H=736,N=3;
function issueArt(){
 const canvas=document.createElement('canvas');canvas.width=N*W;canvas.height=H;
 const g=canvas.getContext('2d',{alpha:false}),rnd=seedRand(14);
 const sea='#118688',ink='#173d49',sky='#def8f7',rust='#e9802a',yellow='#ffc478';
 function box(x,y,w,h,border,width=1,fill=''){
  if(fill){g.fillStyle=fill;g.fillRect(x,y,w,h)}
  if(border){g.strokeStyle=border;g.lineWidth=width;g.strokeRect(x,y,w,h)}
 }
 function rule(x,y,u,v,c,w=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke();
 }
 function title(t,x,y,size,c,w=999,font='sans-serif',weight=500){
  g.font=weight+' '+size+'px '+font;g.fillStyle=c;g.fillText(t,x,y,w);
 }
 function path(points,c,f=ink,w=1.8){
  g.beginPath();
  for(const [x,y] of points)g.lineTo(x,y);
  g.closePath();if(c){g.fillStyle=c;g.fill()}if(f){g.strokeStyle=f;g.lineWidth=w;g.stroke()}
 }
 function dot(x,y,r,c,e=ink,l=2){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill();
  if(e){g.lineWidth=l;g.strokeStyle=e;g.stroke()}
 }
 function page(n,color){
  g.restore();g.save();g.translate(W*n,0);g.beginPath();g.rect(0,0,W,H);g.clip();
  box(0,0,W,H,null,0,color);
 }
 // Compact axonometric of the library's terracotta return and stepped
 // windows. Repeated six times in the strip, as on the east facade.
 function building(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  path([[0,0],[107,-46],[411,39],[411,205],[107,156],[0,187]],'#72cfca');
  path([[0,0],[107,-46],[107,156],[0,187]],'#339b9d');
  for(let i=1;i<6;i++)rule(0,31.2*i,107,-46+33.7*i,ink,1);
  for(let i=1;i<5;i++)rule(i*21.4,-9.2*i,i*21.4,187-6.2*i,ink,1);
  for(let i=0;i<12;i++){
   const x=107+i*25.333,y=-46+i*7.083,d=202-3*i;
   path([[x,y],[x+6,y+5],[x+6,y+d+3],[x,y+d]],'#2a878e');
   for(let j=0;j<7;j++){
    const a=y+d*j/7,b=a+d/7;
    path([[x+6,a+5],[x+25.33,a+6.54],[x+25.33,b+6.54],[x+6,b+5]],
     i<2?'#59c3bf':((i*7+j*5)%13<5?'#f8f8ee':(j%2?rust:yellow)),ink,1.1);
   }
  }
  for(let i=0;i<=6;i++)path([[108+i*48,160+i*7.4],[115+i*48,160+i*7.4],[115+i*48,211+i*8],[108+i*48,211+i*8]],'#fff4d5');
  path([[-13,187],[107,155],[423,205],[423,215],[107,166],[-13,197]],'#fff5d9');
  path([[40,183],[105,166],[69,217],[9,236]],'#fff5dd');
  for(let i=1;i<7;i++)rule(40-4.4*i,183+7.57*i,105-5.143*i,166+7.28*i,ink,1.1);
  g.restore();
 }
 function stitch(side=false){
  for(let j=0;j<3200;j++){
   g.fillStyle=(j%2?'#173c44':'#ffffff')+(j%3?'0f':'18');
   g.fillRect(rnd()*W,rnd()*H,.4+1.95*rnd(),.5+1.4*rnd());
  }
  const cover=g.createLinearGradient(side?W:0,0,side?0:W,0);
  for(const [u,c] of [[0,'#291f2661'],[.012,'#9a888310'],[.018,'#fffce553'],[.033,'#34201736'],[.039,'#46352112'],[.053,'#fffcee32'],[.072,'#fffdf600'],[.96,'#d9c89c03'],[1,'#130c0016']])cover.addColorStop(u,c);
  g.fillStyle=cover;g.fillRect(0,0,W,H);
 }
 g.save();
 page(0,sky);
 title('SUSTech',44,74,20,sea,147,'serif',700);
 title('校  友  会',45,95,12,sea,111);
 title('南科人',237,96,89,sea,270,'"Noto Serif CJK SC",STKaiti,serif',800);
 box(-1,126,W+2,51,ink,1.1,'#fffefd');
 title('SUSTecher',44,159,23,sea,170,'serif',800);
 rule(219,137,219,166,sea,1.3);
 title('2025   第一期',242,158,17,sea,125);
 title('No.',410,154,13,sea);
 title('14',439,162,29,sea,67,'sans-serif',700);
 dot(359,359,158,rust);
 for(let i=0;i<6;i++)rule(20,274+18*i,68+i*16,274+18*i,ink,2);
 for(const [x,y,w,h] of [[37,389,29,218],[69,358,20,234],[91,363,22,211],[466,396,32,225],[493,382,19,239]]){
  box(x,y,w,h,ink,2,'#fff9ea');rule(x,y+12,x+w,y+12,ink,2);rule(x,y+18,x+w,y+18,ink,1);
 }
 building(62,391,1);
 for(let j=0;j<5;j++){
  g.beginPath();g.moveTo(-5,595+j*19);
  g.bezierCurveTo(166,696+j*18,287,581+j*22,550,638+j*17);
  g.lineTo(551,736);g.lineTo(-5,736);g.closePath();
  g.fillStyle=[yellow,'#f9a255','#99e3da','#42b0af',sea][j];g.fill();
  g.strokeStyle=ink;g.stroke();
 }
 for(const [x,y,r] of [[73,645,19],[110,667,8],[30,681,31],[451,704,32],[496,668,12]]){
  rule(72,681,x,y,ink,2);dot(x,y,r,x>225?yellow:'#9ce9de');
 }
 title('南方科技大学校友会',42,221,14,ink,265);
 stitch();
 page(1,'#f7f4e7');
 title('南方科技大学校友会',42,65,19,sea);
 title('SUSTech Alumni Association',42,89,13,sea);
 rule(42,119,496,119,sea,1.1);
 title('南科人',42,245,80,ink,440,'serif',700);
 title('SUSTecher',43,290,34,sea,350,'serif',700);
 title('2025  第一期',44,378,25,ink,366);
 title('总第 14 期',44,417,23,ink,244);
 rule(44,452,495,452,ink);
 for(let i=0;i<55;i++){
  const u=i/55,theta=u*Math.PI*2;
  const x=274+192*Math.cos(theta),y=552+82*Math.sin(theta);
  rule(x,y,274+192*Math.cos(theta*3+.6),552+82*Math.sin(theta*3+.6),sea,1.65);
 }
 title('SHENZHEN   ·   2025',44,687,14,ink);stitch();
 page(2,'#86cac6');
 box(0,0,W,158,null,0,sea);title('南科人',44,101,54,sky,288,'serif',700);
 title('14',413,104,69,sky,93,'serif',700);
 rule(44,221,498,221,ink,1.4);
 title('校 友 刊 物',44,277,26,ink);
 title('SHENZHEN',45,319,17,ink);
 building(63,382,1);
 title('南方科技大学校友会',44,686,18,ink);stitch(true);
 g.restore();
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map;
}
// Thin offset uvs on opposing sides use different illustrations from the
// same sheet. A page is a sequence of inextensible strips, not a flat door.
export function album(k,p,a,y){
 const w=.201,h=.272,lean=-.168,th=.006;
 const root=new T.Group();root.name='《南科人》 · 第十四期';
 root.rotation.order='YXZ';root.rotation.set(lean,a,0);root.position.set(p[0],y,p[1]);
 k.getZone().add(root);
 const paper=k.mm.newsprint=new T.MeshStandardMaterial({map:issueArt(),roughness:.433,metalness:.016,vertexColors:true});
 const mesh=new T.BufferGeometry(),cols=[],uv=[],ids=[],vtx=[],strip=28;
 function grid(n,page,back){
  const start=vtx.length/3,angle=(page===1);
  for(let i=0;i<=n;i++)for(let j=0;j<=1;j++){
   const t=i/n,u=back?1-t:t,c=.96-.16*Math.exp(-t*23)-.073*(1-j);
   uv.push((page+(2+(W-4)*u)/W)/N,.004+.992*j);cols.push(c,c,c);vtx.push(t*w,j*h,angle?.0032:.0042);
   if(i){
    if(j===1)continue;
    const k=start+2*i;
    if(back)ids.push(k-2,k-1,k,k,k-1,k+1);else ids.push(k-2,k,k-1,k-1,k,k+1);
   }
  }
 }
 grid(strip,0,false);grid(strip,2,true);grid(1,1,false);
 const position=new T.Float32BufferAttribute(vtx,3);
 mesh.setAttribute('position',position);mesh.setAttribute('color',new T.Float32BufferAttribute(cols,3));mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));mesh.setIndex(ids);
 mesh.boundingSphere=new T.Sphere(new T.Vector3(.0,h*.5,.097),.337);
 const sheet=new T.Mesh(mesh,paper);sheet.name='封面与内页';sheet.receiveShadow=true;root.add(sheet);
 const at=(u,v,d)=>new T.Vector3(u,v,d).applyQuaternion(root.quaternion).add(root.position);
 const block=(u,v,d,width,height,depth,colour,mat='desk')=>{
  const q=at(u,v,d);
  k.box([q.x,q.z],q.y,width,height,depth,colour,mat,root.quaternion);
 };
 block(w*.5,h*.5,-.00012,w,h,th,0xded3be);
 block(w*.5,h*.5,-.00335,w+.0004,h+.00065,.00072,0x4da69c);
 block(.0009,h*.5,.0001,.003,h+.0009,.008,0x3e9f9d);
 for(let i=1;i<=9;i++){
  const col=i%3?0xbfb8aa:0xf3ebd8,z=-.00292+i*.000613;
  block(.103,h,z,.188,.00024,.00018,col);
  block(w,h*.5,z,.00016,h-.0041,.00021,col);
 }
 // Twin brushed book easel uprights, lip and a small black slip pad.
 for(const x of [.032,.169]){
  block(x,.082,-.011,.0068,.166,.0061,0xbba991,'alum');
  block(x,-.004,.0021,.026,.0058,.038,0x253331,'rubber');
  block(x,.004,.011,.0042,.018,.004,0xb1a89b,'alum');
  const start=at(x,.111,-.013),end=at(x,.006,-.079);
  k.rod(start.toArray(),end.toArray(),.0034,0x9d9993,'alum','round');
 }
 let phase=0,goal=0;
 function turn(t){
  const ease=t*t*(3.-2.*t),alpha=ease*2.628,bend=Math.sin(t*Math.PI);
  let x=0,z=.00445;
  for(let i=0;i<=strip;i++){
   const u=i/strip;
   const q=alpha+.661*bend*(.56-u)+.016*(1.-1.044*u);
   const s=Math.sin(q),c=Math.cos(q);
   if(i){x+=c*w/strip;z+=s*w/strip}
   const curl=.0015*bend*u*u;
   for(let j=0;j<2;j++){
    const p=2*i+j,b=p+2*(strip+1);
    position.setXYZ(p,x,j*h-curl,z+j*curl);
    position.setXYZ(b,x+s*.00047,j*h-curl,z-c*.00047+j*curl);
   }
  }
  position.needsUpdate=true;mesh.computeVertexNormals();
 }
 turn(0);
 k.action([p[0]+.105*Math.cos(a),p[1]-.105*Math.sin(a)],y+.135,'翻阅《南科人》',()=>{
  goal=1-goal;
  return goal?'《南科人》　2025 年第 1 期　南方科技大学校友会':'合上《南科人》';
 },1.806);
 k.updaters.push(dt=>{
  if(phase===goal)return;
  phase+=Math.sign(goal-phase)*Math.min(Math.abs(goal-phase),dt*1.382);
  turn(phase);
 });
}
