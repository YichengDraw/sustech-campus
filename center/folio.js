// A student field notebook illustrated for this scene. The two sides of a
// turning leaf are printed separately. Its arc length is conserved from
// gutter to edge and the corner leads the rest of the sheet.
import * as T from 'three';
import {PI,TAU,shift,seedRand} from './kit.js';
const paperW=.184,paperH=.259;
const sections=[
 ['在窗边看光','LIGHT AT THE WINDOW','每天经过同一扇窗，最先改变的是桌上的影子。把光斑的两个角记下来，再标上时间，就能从桌面读出太阳的方向。','直射阳光落在纸面上。窗框留下的暗线向远处延长，碰到木桌的边缘便折向地面。','从窗洞到桌面','一丹图书馆  ·  四层'],
 ['百叶投下的影子','A FIELD OF SHADOWS','天花上的细木条让视线穿过一道道窄缝。从斜下方抬头望，缝隙看上去变小，越远的木条越密。','随太阳从东向西移动，格栅的阴影也穿过一天。坐在窗旁，可以观察影子的重叠与分离。','沿走廊看格栅','屋顶采光  ·  剖面'],
 ['一条弯曲的楼梯','THE OPEN STAIR','楼梯在中间留下一口圆井。一级一级地登上去，视线从近处的栏杆移到远处的回廊，最后看见隔壁的红色书窗。','沿着扶手的方向做一条曲线。若高度随转角均匀增加，展开以后的扶手便是一条斜直线。','庭院旋梯与连廊','南科大中心  ·  首层'],
 ['沿着扶手走','FOLLOWING THE RAIL','旋梯内外两道扶手经过相同的角度。外缘半径较大，每升高同样的距离，需要走更远的路。','画出相同时间间隔的踏步位置。隧道般的扶手在眼前展开，越靠近栏杆，越能感到转向的速度。','同一弧段的两道扶手','公共连廊  ·  透视'],
 ['水面上的云','THE REFLECTED SKY','平静的水面保留了一整片天空。微风吹来，水面局部改变方向，细小的亮斑从天光的倒影中跳出来。','观察横跨水面的石桥。桥脚和水中倒影相接的地方最暗，颜色慢慢向两侧变浅。','河面光迹','水岸  ·  午后'],
 ['桥边的树','ALONG THE CANAL','水渠旁的树把光分成明暗不同的小块。厚叶挡住了日光，散射的天光仍能从侧面照亮石阶。','从第一座桥走到第五座桥，每次在桥心回望。树干移动得很快，身后的塔楼只是缓慢地错开。','桥下缓慢的水流','一丹东岸  ·  观察记录']
];
function artwork(k){
 const c=document.createElement('canvas');c.width=1536;c.height=1536;
 const g=c.getContext('2d',{alpha:false}),r=seedRand(741);
 const red='#ae4e2d',black='#2b3030',sea='#1d525d';
 function print(x,y,txt,size=15,ink=black,face='serif',width=420){
  g.fillStyle=ink;g.font=size+'px '+face;g.fillText(txt,x,y,width);
 }
 function body(x,y,str){
  let row=0;
  for(let i=0;i<str.length;i+=21){
   print(x+(i===0?8:0),y+29*row++,str.slice(i,i+21),18,'#363230','"Songti SC", "Noto Serif CJK SC",serif',400);
  }
 }
 function line(points,ink,thick=1){
  g.beginPath();for(const [x,y]of points)g.lineTo(x,y);g.lineWidth=thick;g.strokeStyle=ink;g.stroke();
 }
 for(let i=0;i<6;i++){
  g.save();g.translate(i%3*512,Math.floor(i/3)*768);
  const bg=g.createLinearGradient(0,0,512,0);
  for(const [x,cn]of [[0,'#b9ac96'],[.069,'#e8e3d1'],[.24,'#f9f7ea'],[.912,'#faf6e9'],[1,'#f5f0da']])bg.addColorStop(i%2===0?1-x:x,cn);
  g.fillStyle=bg;g.fillRect(0,0,512,768);
  const [headline,sub,p1,p2,caption,loc]=sections[i];
  print(51,53,'南方校园观察手记    /    采光与空间',13,sea,'sans-serif');
  print(399,52,'图  '+String(i+1).padStart(2,'0'),13,red,'serif');
  line([[49,63],[463,63]],sea,1.6);
  print(49,130,headline,34,black,'"Songti SC", "Noto Serif CJK SC",serif');
  print(51,155,sub,13,red,'sans-serif');
  body(50,197,p1);
  g.save();g.beginPath();g.rect(49,285,411,233);g.clip();
  g.fillStyle='#e8e9df';g.fillRect(49,285,411,233);
  for(let j=0;j<22;j++){
   line([[49+j*20,285],[49+j*20,518]],'#c9d5ce',.6);
   if(j<12)line([[49,285+j*20],[460,285+j*20]],'#c9d5ce',.6);
  }
  g.translate(254.5,403);
  if(i===0){
   g.fillStyle='#edd49d';g.beginPath();g.moveTo(-40,46);g.lineTo(106,64);g.lineTo(160,40);g.lineTo(35,24);g.fill();
   for(let j=0;j<5;j++){
    const x=-147+j*29,y=-90+j*4;line([[x,y],[x+1,y+129]],sea,2);
    line([[x,y],[x+144,y+133]],red,1.4);
   }
   for(let j=0;j<4;j++)line([[-147,-90+j*42.5],[-31,-74+j*42.5]],sea,2);
   line([[-169,40],[-34,61],[146,73],[184,32],[4,6]],black,1.3);
  }else if(i===1){
   for(let j=-7;j<=7;j++){
    const x=j*23;
    g.fillStyle=sea;g.fillRect(x,-86,7.6,51);
    line([[x+2,-35],[x+73,46]],red,1.3);
    g.fillStyle='#836348';g.fillRect(x+67,47,17,5);
   }
   line([[-200,53],[206,53]],black,1.7);
  }else if(i===2){
   for(let j=0;j<=29;j++){
    const a=-.715+j*5.357/29;
    line([[51*Math.cos(a),51*Math.sin(a)],[99*Math.cos(a),99*Math.sin(a)]],sea,1.4);
   }
   for(let radius of [51,99]){
    g.beginPath();g.arc(0,0,radius,-.72,4.675);g.strokeStyle=sea;g.lineWidth=2.67;g.stroke();
   }
   line([[-5,-98],[16,-142],[181,-71]],red,2);
   line([[74,-65],[94,-94]],red,2);
   line([[-140,0],[138,0]],sea,.9);
  }else if(i===3){
   for(const R of [76,141]){
    let points=[];
    for(let j=0;j<116;j++){
     const a=j*TAU/115;
     points.push([R*Math.cos(a),-R*.318*Math.sin(a)+74-j*1.35]);
     if(j%5===0)line([points.at(-1),[R*Math.cos(a),points.at(-1)[1]+24]],red,1.3);
    }
    line(points,sea,3);
   }
  }else{
   for(let j=-13;j<14;j++){
    const row=[];
    for(let x=-221;x<=221;x+=3){
     const y=j*8.36+12*Math.sin(x*.044+j*.452)+5*Math.cos(x*.17-j*.38)+Math.sin(x*.092)*j*.4;
     row.push([x,y]);
    }
    line(row,j%7===0?red:sea,j%7===0?2.1:.83);
   }
  }
  g.restore();
  print(51,548,'图 '+(i+1)+'   '+caption,15,red,'"Noto Sans CJK SC",sans-serif');
  body(50,599,p2);
  print(51,711,loc,13,sea,'sans-serif');
  print(429,713,String(16+i),17,black,'serif');
  for(let j=0;j<7000;j++){g.fillStyle='rgba(77,52,31,.075)';g.fillRect(512*r(),768*r(),.7,1);}
  g.restore();
 }
 const tex=new T.CanvasTexture(c);tex.anisotropy=12;tex.colorSpace=T.SRGBColorSpace;
 return k.mm.fieldNotes=new T.MeshStandardMaterial({map:tex,vertexColors:true,roughness:.853,metalness:.008});
}
function sheet(material,back=false){
 const n=28,m=10,index=[],pos=[],col=[],uv=[];
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const v=j*(n+1)+i,p=i/n,q=j/m;
  const l=(.692+.308*Math.min(1,13*p))*(1-.036*q);
  pos.push(0,0,0);col.push(l,l,l*.993);uv.push(p,q);
  if(j&&i){
   const a=v-n-2,b=a+1,c=v,d=v-1;
   if(back)index.push(a,b,c,c,d,a);else index.push(a,d,c,c,b,a);
  }
 }
 const g=new T.BufferGeometry(),u=new T.Float32BufferAttribute(uv,2),p=new T.Float32BufferAttribute(pos,3);
 g.setAttribute('position',p);g.setAttribute('uv',u);g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(index);
 const leaf=new T.Mesh(g,material);
 leaf.receiveShadow=true;
 function print(page){
  const s=page%3,t=1-Math.floor(page/3);
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)u.setXY(j*(n+1)+i,(s+.004+.992*(back?1-i/n:i/n))/3,(t+.004+.992*(1-j/m))/2);
  u.needsUpdate=true;
 }
 function bend(phase,stack){
  const b=Math.sin(PI*phase),b0=Math.cos(PI*phase);
  const delta=paperW/n;
  for(let j=0;j<=m;j++){
   let X=0,Y=stack,Z=(j/m-.5)*paperH;
   for(let i=0;i<=n;i++){
    p.setXYZ(j*(n+1)+i,X,Y,Z);
    const q=(i+.5)/n;
    const shoulder=.563*Math.exp(-q*10.2)-.113*q-.016*Math.sin(q*TAU);
    const theta=PI*phase+b*(.818-1.29*q+.24*q*(j/m-.5))+b0*shoulder;
    X+=delta*Math.cos(theta);Y+=delta*Math.sin(theta);
   }
  }
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
 }
 return {leaf,bend,print};
}
function fountain(k,P,y,rot){
 const s=P(.236,-.065),d=P(.206,.094);
 const v=(t,h=.007)=>[s[0]+(d[0]-s[0])*t,y+h,s[1]+(d[1]-s[1])*t];
 k.rod(v(.018),v(.909),.0054,0x25363e,'alum','tube');
 k.rod(v(.748),v(1),.0063,0x38322f,'steel');
 k.rod(v(.734),v(.752),.0064,0xebbf7d,'alum');
 k.rod(v(.992),v(1.017),.0064,0xcea675,'alum');
 k.rod(v(.853,.014),v(.986,.014),.0013,0xb9996a,'alum');
 k.rod(v(-.022),v(.018),.0035,0xc99c5b,'alum');
}
export function folio(k,p,y,rot,initial=0){
 if(k.rawBake)return;
 const M=k.mm.fieldNotes||artwork(k),P=(x,z)=>shift(p,rot,x,z),binding=new T.Group();
 binding.name='南方校园观察手记';binding.position.set(p[0],y,p[1]);binding.rotation.y=rot;
 k.getZone().add(binding);
 const l=sheet(M,true),r=sheet(M),f=sheet(M),b=sheet(M,true);
 binding.add(l.leaf,r.leaf,f.leaf,b.leaf);
 for(const sign of [-1,1]){
  k.box(P(.092*sign,0),y+.0025,.193,.005,.274,0x294e55,'desk',rot);
  k.box(P(.092*sign,0),y+.01217,.181,.015,.258,0xe3d8c4,'desk',rot);
  for(let j=0;j<6;j++)k.box(P(.092*sign,(j%2-.5)*.0009),y+.0058+.0026*j,.182,.00081,.2587,j%2?0xf2e9d3:0xcbc1a6,'desk',rot);
 }
 k.box(P(.054,.152),y+.005,.014,.0018,.048,0xbb5b39,'textile',rot);
 k.shadow(p,y-.0108,.616,.464,rot);
 fountain(k,P,y,rot);
 let spread=initial,next=spread,at=1,forward=true;
 function open(){
  l.bend(1,.0207);r.bend(0,.0207);l.print(spread*2);r.print(spread*2+1);
  f.leaf.visible=b.leaf.visible=false;
 }
 function turn(){
  if(at<1)return '正在翻页';
  if(spread===2)forward=false;if(spread===0)forward=true;
  next=spread+(forward?1:-1);at=0;
  f.leaf.visible=b.leaf.visible=true;
  if(forward){f.print(spread*2+1);b.print(next*2);r.print(next*2+1);}
  else{b.print(spread*2);f.print(next*2+1);l.print(next*2);}
  f.bend(forward?0:1,.02144);b.bend(forward?0:1,.02144);
  return '第 '+(16+next*2)+' 页 · '+sections[next*2][0];
 }
 turn.setSpread=n=>{
  spread=Math.max(0,Math.min(2,n|0));next=spread;forward=spread<2;at=1;open();
 };
 open();
 k.action(p,y+.044,()=>at<1?'正在翻页':(spread===2||(!forward&&spread!==0)?'往前翻阅校园手记':'翻阅校园手记'),turn,1.645);
 k.updaters.push((dt,time,camera)=>{
  if(camera)binding.visible=Math.hypot(camera.position.x-p[0],camera.position.z-p[1],camera.position.y-k.ground-y)<14;
  if(at>=1)return;
  at=Math.min(1,at+dt/1.14);
  const u=.5-.5*Math.cos(PI*at),q=forward?u:1-u;
  f.bend(q,.02144);b.bend(q,.02144);
  if(at>=1){spread=next;open();}
 });
}
