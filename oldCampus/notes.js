import {T,PI,TAU,rng} from '../src/base.js';
import {Batch,paintTexture,CN,SERIF} from '../src/geom.js';
import {mat} from './site.js';

// This removable interpretation stand is a visitor prop. The small original
// sketches show the same tower, front house and hill that can be visited.
const chapters=[
 ['福光村的旧址','村落',['福光村曾叫上面光村。','老碉楼在当年的村北。','2008 年，福光村整体搬迁。','2025 年重阳，村民重游故地。'],'南方科技大学重阳回访记录  ·  2025'],
 ['避世楼的窄窗','建筑',['九山社记下了楼名「避世楼」。','旧照中能看清挑台和窄窗。','从西庭望去，屋顶长着一棵树。','沿楼梯上楼，留意半层平台的窄窗。'],'九山社走访记  ·  2018      校园全景  ·  2022'],
 ['屋背岭的山脚','遗址',['1991 年，文物普查发现遗址。','2001 年至 2002 年间，','这里先后进行了两次考古发掘。','山上的墓葬可以追溯到商代。'],'深圳市南山区文化广电旅游体育局  ·  屋背岭遗址']
];
function ink(c,n){
 let g=rng(8394+n),brown='#524937',grey='#807960',pine='#3d4d3b',line='#444538';
 function trace(pts,stroke=line,w=1.81,fill=''){
  c.beginPath();
  for(let j=0;j<pts.length;j++){
   let [x,y]=pts[j];if(j===0)c.moveTo(x,y);else c.lineTo(x,y)
  }
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
 }
 function dash(x,y,l,col=brown,w=1.6){
  trace([[x,y],[x+l,y+g()*1.267]],col,w)
 }
 function crown(x,y,w,h,v=.92){
  c.save();c.globalAlpha=v;
  for(let j=0;j<4;j++){
   let cx=x+w*(g()-.5)*.83,cy=y+h*(g()-.5)*.38;
   for(let i=0;i<69;i++){
    let a=TAU*g(),r=Math.sqrt(g()),dx=Math.cos(a)*r*w*.63,dz=Math.sin(a)*r*h*.93;
    let rgb=['#858667','#718267','#596446','#4a5b41'][j];
    c.globalAlpha=v*(.16+g()*.67);c.fillStyle=rgb;
    c.beginPath();c.ellipse(cx+dx,cy+dz,w*(.056+.112*g()),h*(.046+.141*g()),g()*PI,0,TAU);c.fill();
    if(i%4===0)dash(cx+dx,cy+dz,4+9*g(),pine,1.16)
   }
  }
  c.restore()
 }
 function tree(x,y,h,w){
  const lean=(g()-.5)*h*.34,t=y-h;
  trace([[x-w*.062,y],[x-w*.029,y-h*.37],[x+lean-w*.214,t+h*.086],[x+lean,y-.515*h],[x+lean+w*.38,t+h*.08],[x+w*.038,y-h*.38],[x+w*.082,y]],pine,1.8,'#5b523d');
  for(let j=0;j<8;j++){
   const d=(j-3.5)/7;
   trace([[x,y-.29*h],[x+lean*.4+w*d*.5,t+.486*h],[x+lean+w*d,t-.11*h+.279*h*g()]],pine,1.4+g()*2.17)
  }
  crown(x+lean,t+.112*h,w*.67,h*.338,.89);
 }
 function tower(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  const poly=p=>trace(p,line,2.44,'#c0b69a');
  crown(64,-315,67,41,.81);poly([[-4,0],[0,-285],[98,-306],[98,3],[-4,0]]);
  trace([[98,-306],[188,-277],[190,-5],[98,3],[98,-306]],line,2.233,'#dfd4b6');
  for(let j=0;j<253;j++){
   const x=2+g()*174,y=-273+g()*262;
   c.globalAlpha=.15+.354*g();dash(x,y,3+10*g(),brown,.92);
   if(j%9===0)trace([[x,y],[x+1.5,y-17*g()]],grey,1.52)
  }
  c.globalAlpha=1;
  for(let i=0;i<4;i++){
   let y=-36-i*62;
   trace([[39,y],[39,y-23],[54,y-25],[54,y-2],[39,y]],grey,1.877,line);
   trace([[136,y],[136,y-22],[148,y-21],[148,y+1],[136,y]],grey,1.9,line);
   trace([[36,y+1.6],[58,y-1.3],[55,y+1],[38,y+5]],brown,1.31,grey);
   trace([[140,y],[141.34,y+13+g()*13]],'#998e75',1.3)
  }
  for(let k of [0,1]){
   let x=k?98:-2,dy=k?-305:-286,v=k?29:-19;
   trace([[x,dy],[x+(k?91:100),dy+v],[x+(k?91:100),dy+v+19],[x,dy+19],[x,dy]],brown,2.222,grey)
  }
  trace([[93,-269],[88,-231],[113,-225],[119,-238],[116,-274],[93,-269]],brown,2.08,'#a79977');
  trace([[86,-231],[112,-225],[118,-237],[87,-243]],line,1.63,'#645841');
  c.restore()
 }
 c.save();c.translate(922,228);c.lineCap='round';c.lineJoin='round';
 c.fillStyle='#dacfaf';c.globalAlpha=.47;c.beginPath();c.ellipse(161,204,207,198,0,0,TAU);c.fill();c.globalAlpha=1;
 for(let j=0;j<71;j++){
  let x=-63+g()*402,y=347+g()*37;
  dash(x,y,6+g()*39,grey,g()*1.07+.71)
 }
 if(n===0){
  for(let k=0;k<4;k++)tree(15+96*k,319-g()*28,128+g()*48,82+g()*41);
  tower(105,279,.649);
  trace([[-16,278],[149,265],[293,287],[305,348],[89,354],[-14,341],[-16,278]],line,2.01,'#ddd3b5');
  trace([[-27,286],[4,248],[145,237],[182,266],[170,278],[-27,286]],line,2.81,'#645e52');
  for(let i=0;i<31;i++)trace([[-24+6.2*i,283-.267*i],[5+4.55*i,248-.334*i]],brown,1.183);
  trace([[173,278],[297,273],[314,287],[180,292]],line,2.991,'#655b48');
  for(let x of [42,98,215]){
   c.fillStyle='#49473e';c.fillRect(x,298,23,48);dash(x-5,294,34,line,3)
  }
  tree(0,358,167,119);crown(298,337,53,21,.839)
 }else if(n===1){
  tower(45,364,1.08);crown(116,24,74,25,.887);
  for(let i=0;i<6;i++)crown(-4+62*i,371+g()*5,41,12,.765)
 }else{
  const hill=[[-56,305],[-27,248],[29,221],[86,204],[124,177],[172,163],[234,166],[292,203],[352,262],[361,337],[-56,326],[-56,305]];
  trace(hill,grey,1.97,'#b0b58d');
  tree(132,176,81,43);tree(266,192,106,59);
  for(let j=0;j<56;j++)dash(g()*364-43,211+g()*101,7+18*g(),grey,1.072);
  trace([[103,338],[71,298],[97,264],[170,216],[179,171],[187,171],[184,218],[124,277],[105,309],[143,338]],grey,1.65,'#d9c99b');
  trace([[151,314],[280,310],[284,369],[150,375],[151,314]],brown,1.438,'#ded4b7');
  trace([[166,318],[166,238],[264,237],[265,315],[166,318]],line,2.115,'#ece6d1');
  c.fillStyle='#92432f';c.font='bold 14px '+SERIF;c.fillText('屋背岭遗址',180,279);dash(193,250,44,'#906552',1.361);
  for(let i=0;i<6;i++)crown(-12+66*i,364+g()*12,38,16,.751)
 }
 c.restore()
}
function page(j){
 const [heading,section,lines,source]=chapters[j];
 const map=paintTexture('villageNotes'+j,1344,848,(c,w,h)=>{
  let r=rng(29714);let gradient=c.createLinearGradient(0,0,34,h);
  gradient.addColorStop(0,'#c0ad8c');gradient.addColorStop(.067,'#e7dec6');gradient.addColorStop(.128,'#f0e9d9');gradient.addColorStop(.93,'#eae0c8');gradient.addColorStop(1,'#dfd1b3');
  c.fillStyle=gradient;c.fillRect(0,0,w,h);
  for(let k=0;k<13234;k++){
   c.fillStyle=k%2?'rgba(116,85,29,.068)':'rgba(255,251,227,.173)';
   c.fillRect(w*r(),h*r(),1+r()*5.16,.85+r()*.914)
  }
  c.fillStyle='#506557';c.fillRect(0,23,18,h-23);
  c.fillStyle='#994d35';c.fillRect(83,204,1174,3);c.fillRect(83,687,1174,1.8);
  c.fillStyle='#333e34';c.font='bold 77px '+SERIF;c.fillText(heading,81,162);
  c.fillStyle='#8b3827';c.font='italic 43px Georgia';c.fillText('0'+(j+1)+'   /   03',1072,148);
  c.font='31px '+SERIF;c.fillText('福光手记',891,144);
  c.fillStyle='#353229';c.font='48px '+SERIF;lines.forEach((s,k)=>c.fillText(s,83,311+91*k,762));
  c.fillStyle='#594f3d';c.font='31px '+CN;c.fillText(source,84,770,999);
  c.strokeStyle='#9d4e34';c.lineWidth=3;c.strokeRect(1147,723,107,63);c.fillStyle='#99442d';c.font='bold 36px '+SERIF;c.fillText(section,1163,768);
  ink(c,j)
 });
 return mat('旧屋手记 · '+heading,0xffffff,{map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.124,side:T.DoubleSide,roughness:.953})
}
export function notebook(S,L){
 const {interact,updates,inside}=S;
 const pages=chapters.map((_,i)=>page(i)),w=.818,h=.516;
 const q=new T.Group();q.position.fromArray(L.at(.138,.024,.949));q.rotation.set(-1.352,L.a,0,'YXZ');inside.add(q);
 const paper=new Batch('福光旧村 · 翻页册',q);
 paper.box('tint',0,0,-.022,.858,.56,.018,0,0x244538,false,true);
 paper.box('tint',0,0,.009,.836,.528,.041,0,0xbda783,false,true);
 for(let i=0;i<6;i++){
  paper.box('white',.00018*(i%2),-.00031*i,.002+i*.0051,.838,.529,.00136,0,i%2?0xeedebb:0xd9caad,false,false)
 }
 for(let c of [-1,1])for(let i=0;i<4;i++){
  const x=(.219+i*.034)*c;
  let p;
  for(let k=0;k<=14;k++){
   let a=(.24+1.618*k/14)*PI,point=[x,.248+.029*Math.sin(a),.017+.028*Math.cos(a)];
   if(p)paper.rod('bronze',p,point,.0037,0xc3985b,6,1,true);p=point
  }
 }
 paper.flush();
 const sheet=new T.Mesh(new T.PlaneGeometry(w,h),pages[0]);sheet.position.z=.031;sheet.receiveShadow=true;q.add(sheet);
 const turned=new T.Mesh(new T.PlaneGeometry(w,h,12,32),pages[0]);turned.visible=false;turned.renderOrder=1;turned.receiveShadow=true;q.add(turned);
 const attr=turned.geometry.attributes.position,uv=turned.geometry.attributes.uv;
 let j=0,phase=1;
 interact.push({pos:L.at(.183,.13,1.078),reach:1.8,label:'翻阅旧屋手记',action:()=>{
  turned.material=pages[j];j=(j+1)%chapters.length;
  sheet.material=pages[j];phase=0;turned.visible=true;return chapters[j][0]
 }});
 updates.push(dt=>{
  if(phase>=1)return;phase=Math.min(1,phase+dt*2.623);
  const t=phase*phase*(3-2*phase);
  // Integrate strip tangents so the sheet keeps its length as it curls over the top binding.
  for(let i=0;i<13;i++){
   const dx=i/12-.5;
   let y=h*.5,z=.033;
   for(let row=0;row<=32;row++){
    const k=row*13+i,v=1.-uv.getY(k);
    const a=PI*t+Math.sin(t*PI)*(.613*v+.232*dx);
    if(row>0){y-=h/32*Math.cos(a);z+=h/32*Math.sin(a)}
    attr.setXYZ(k,dx*w,y,z)
   }
  }
  attr.needsUpdate=true;turned.geometry.computeVertexNormals();
  if(phase>=1)turned.visible=false
 })
}
