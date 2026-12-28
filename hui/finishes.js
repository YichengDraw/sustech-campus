import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,TAU,seedRand,distance,at,clamp} from '../center/kit.js';
import {texture} from '../gym/frame.js';
import coasts from './coasts.json';
export const clay=0xa25941, ivory=0xe1e0d8, frameSteel=0x475255;
export const sheet=(q,x,y,z,w,h,mat,c=0xffffff,s=1,cast=false)=>q.k.primitive('plate',q.p(x,z),y,w,h,1,c,mat,q.a+(s<0?PI:0),cast);
// The architecture has many pairs of Chinese and English signs. Measure each
// string, allocate just the area it occupies, and draw both languages on the same atlas.
function type(k) {
 const atlas=k.atlas,c=atlas.ctx,rows=[];
 if(!c)return;
 atlas.label=(text,col='#eeeeee',bg='',font=42)=>{
  const key=[text,col,bg,font].join('|'),prior=atlas.lookup.get(key);
  if(prior)return prior;
  const fs=Math.min(46,Math.ceil(font)),h=54;
  c.font='600 '+fs+'px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  c.fillStyle=col;c.textBaseline='middle';c.textAlign='center';
  const w=Math.min(645,Math.ceil(c.measureText(text).width)+12);
  let j=rows.findIndex(x=>x+w<2043);
  if(j<0){j=rows.length;rows.push(4);}
  if(j>=34)throw Error('创园、慧园导视纹理已满');
  const x=rows[j],y=j*60+3;rows[j]+=w+6;
  if(bg){c.fillStyle=bg;c.fillRect(x-1,y-1,w+2,h+2);}
  c.fillStyle=col;c.fillText(text,x+w/2,y+h/2-.35,w-7);
  atlas.tex.needsUpdate=true;
  const uv=[[x,y+h],[x+w,y+h],[x+w,y],[x,y]].map(([u,v])=>[u/2048,1-v/2048]);
  atlas.lookup.set(key,uv);return uv;
 };
 const old=k.sign.bind(k);
 k.sign=(a,b,y,h,text,col='#f8f6ec',bg='',fs=42)=>{
  const uv=atlas.label(text,col,bg,fs),r=(uv[1][0]-uv[0][0])/(uv[3][1]-uv[0][1]),w=distance(a,b);
  if(w<.0001)return;
  const t=bg?1:Math.min(1,h*r*1.082/w);
  old(at(a,b,(1-t)/2),at(a,b,(1+t)/2),y,bg?h:Math.min(h,w/r*1.112),text,col,bg,fs);
 };
}
function perforate(c,w,h){
 c.fillStyle='#c4c7c7';c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-out';
 for(let i=0;i<48;i++)for(let j=0;j<48;j++){
  if((i%24===0)||(j%24===0))continue;
  const x=(i+.365+.316*(j%2))*w/48,y=(j+.51)*h/48;
  c.beginPath();c.arc(x,y,w/48*.349,0,TAU);c.fill();
 }
 c.globalCompositeOperation='source-over';c.fillStyle='#b2b4b4';
 for(let i=0;i<=2;i++)c.fillRect(w*i/2,0,2.2,h);
 for(let j=0;j<=2;j++)c.fillRect(0,h*j/2,w,2);
 for(let i=0;i<15;i++)for(let j=0;j<3;j++){
  c.fillStyle='#747875';c.fillRect((i+.5)*w/15,j*h/2+2.6,2.1,2.1);
 }
}
function condenser(c,w,h){
 c.fillStyle='#efece2';c.fillRect(0,0,w,h);
 c.fillStyle='#b3bab6';c.fillRect(10,11,328,327);
 c.fillStyle='#e2e5df';c.fillRect(12,13,322,321);
 c.fillStyle='#39413e';c.beginPath();c.arc(173,174,149,0,TAU);c.fill();
 for(let i=0;i<4;i++){
  c.save();c.translate(173,174);c.rotate(i*PI/2+.141);
  c.fillStyle='#65716d';c.beginPath();c.moveTo(-24,8);c.bezierCurveTo(-136,-66,-55,-153,67,-122);
  c.bezierCurveTo(24,-96,92,-54,-14,0);c.fill();c.restore();
 }
 c.lineWidth=2.6;c.strokeStyle='#c3c7bd';
 for(let r=32;r<150;r+=7.31){c.beginPath();c.arc(173,174,r,0,TAU);c.stroke();}
 for(let i=0;i<24;i++){let a=i*TAU/24;c.beginPath();c.moveTo(173,174);c.lineTo(173+Math.cos(a)*148,174+Math.sin(a)*148);c.stroke();}
 c.fillStyle='#bac1bd';c.beginPath();c.arc(173,174,31,0,TAU);c.fill();
 c.fillStyle='#888e88';c.fillRect(350,10,1.6,328);c.fillRect(357,329,144,1.1);
 c.fillStyle='#a84a2f';c.fillRect(372,44,53,14);c.fillStyle='#81908a';c.fillRect(373,67,74,3);c.fillRect(373,74,85,1.8);
 for(let i=0;i<11;i++)c.fillRect(372,230+i*7.73,110,2.7);
}
function slat(c,w,h,horizontal=true){
 const n=horizontal?27:22,d=(horizontal?h:w)/n;
 for(let i=0;i<n;i++){
  if(horizontal){
   c.fillStyle='#a9a5a2';c.fillRect(0,d*i,w,d*.65);
   c.fillStyle='#817675';c.fillRect(0,d*i+.46*d,w,d*.2);
   c.fillStyle='#eeedea';c.fillRect(0,d*i,w,d*.123);
  }else{
   c.fillStyle='#adb3b0';c.fillRect(i*d,0,d*.145,h);
   c.fillStyle='#717778';c.fillRect(i*d,0,d*.052,h);
  }
 }
 c.fillStyle='#b3b4b0';
 if(horizontal){for(let x of [0,w-8])c.fillRect(x,0,8,h);}
 else for(let y of [0,h-6])c.fillRect(0,y,w,6);
}
function finish(c,w,h,base,gap,variation,nx=8,ny=8,offset=false){
 const rd=seedRand(8541),sw=w/nx,sh=h/ny;
 const R=(v)=>Math.max(0,Math.min(255,Math.round(v)));
 c.fillStyle='#8b8982';c.fillRect(0,0,w,h);
 for(let j=0;j<ny;j++)for(let i=-1;i<nx;i++){
  const a=(i+(offset&&j%2?.5:0))*sw,b=j*sh,t=(rd()-.5)*variation;
  c.fillStyle='rgb('+base.map(x=>R(x+t)).join(',')+')';
  c.fillRect(a+gap,b+gap,sw-gap,sh-gap);c.fillStyle='#ffffff52';
  c.fillRect(a+gap,b+gap,sw-gap,1);c.fillStyle='#655d5145';c.fillRect(a+gap,b+sh-.8,sw-gap,.8);
 }
 const img=c.getImageData(0,0,w,h),data=img.data;
 for(let i=0;i<data.length;i+=4){
  const r=(rd()-.5)*variation*.67;
  data[i]+=r;data[i+1]+=r;data[i+2]+=r;
 }
 c.putImageData(img,0,0);
}
function fascia(c,w,h){
 // Fine aggregate and short mineral streaks under the coping.
 const r=seedRand(10141);
 finish(c,w,h,[241,242,240],0,12,1,1);
 for(let i=0;i<263;i++){
  const x=r()*w,spread=1+16*r(),end=h*(.026+.976*r()**2);
  const stain=c.createLinearGradient(0,0,0,end);
  stain.addColorStop(0,'rgba(92,87,71,'+(.014+.132*r())+')');
  stain.addColorStop(1,'rgba(75,76,71,0)');
  c.fillStyle=stain;c.fillRect(x,0,spread,end);
 }
}
function plaster(c,w,h){finish(c,w,h,[235,237,236],0,15,1,1);}
function asphalt(c,w,h){finish(c,w,h,[161,164,164],0,94,1,1);}
function felt(c,w,h){finish(c,w,h,[182,180,175],.6,20,5,5);}
function ceiling(c,w,h){finish(c,w,h,[251,252,253],.69,8,6,6);}
// Dressed red pavers in alternating runs below the charging canopy. One
// repeat covers a 4.8 m square. Slab UVs are aligned to the building in service.
function chargeLane(c,w,h){
 const r=seedRand(8149),unit=w/48;
 c.fillStyle='#665857';c.fillRect(0,0,w,h);
 const paint=(i,j,wide,tall)=>{
  const u=i*unit,v=j*unit,W=unit*wide,H=unit*tall,s=.48+.62*r();
  const luma=(r()-.5)*24,red=(r()-.5)*11;
  c.fillStyle='rgb('+(154+luma+red)+','+(117+luma)+','+(116+luma)+')';
  c.fillRect(u+s,v+s,W-s,H-s);
  c.fillStyle='#ffece353';c.fillRect(u+s,v+s,W-s,.65);c.fillRect(u+s,v+s,.5,H-s);
  c.fillStyle='#5d494b4e';c.fillRect(u+W-.81,v+s,.81,H-s);
 };
 const course=(a,b)=>{
  for(let j=a;j<b;j+=2)for(let i=0;i<48;i++)paint(i,j+(i%2),1,2);
  for(let i=1;i<48;i+=2)paint(i,a,1,1);
 };
 const along=(a,b)=>{
  for(let j=a;j<b;j++)for(let i=-1;i<24;i++)paint(2*i+j%2,j,2,1);
 };
 course(0,14);along(14,21);course(21,29);along(29,42);course(42,48);
 const img=c.getImageData(0,0,w,h),data=img.data;
 for(let i=0;i<data.length;i+=4){
  const t=(r()-.5)*23+(r()<.008?-24:0);
  data[i]+=t;data[i+1]+=t;data[i+2]+=t;
 }
 c.putImageData(img,0,0);
}
// In the June 2021 view from node 415 the display cases run along the right
// wall of building 9. The six teaching diagrams are original illustrations.
function sciences(c,w,h){
 const sea='#197f8d',sky='#305381',ink='#16344c',paper='#e3ebed',white='#f1f8ef';
 const warm='#ffad64',cold='#65d5ee',sand='#f6d19c';
 const r=seedRand(943),bg=(x,y,W,H,color)=>{c.fillStyle=color;c.fillRect(x,y,W,H)};
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
 const path=(p,color,size=0)=>{
  c.beginPath();for(const [x,y]of p)c.lineTo(x,y);
  if(size){c.strokeStyle=color;c.lineWidth=size;c.stroke()}
  else{c.fillStyle=color;c.closePath();c.fill()}
 };
 const line=(x,y,X,Y,color,size=1)=>path([[x,y],[X,Y]],color,size);
 const label=(txt,x,y,size,color=ink,align='left',bold=600,max=218)=>{
  c.font=bold+' '+size+'px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  c.fillStyle=color;c.textBaseline='middle';c.textAlign=align;c.fillText(txt,x,y,max);
 };
 const head=(x,y,a,color,s=1)=>{
  const u=Math.cos(a)*s,v=Math.sin(a)*s;
  path([[x,y],[x-8*u+4*v,y-8*v-4*u],[x-6*u,y-6*v],[x-8*u-4*v,y-8*v+4*u]],color);
 };
 const arrow=(x,y,X,Y,col,d=1.6,both=false)=>{
  const a=Math.atan2(Y-y,X-x);
  line(x,y,X,Y,col,d);head(X,Y,a,col);
  if(both)head(x,y,a+PI,col);
 };
 const grad=(a,b)=>{
  const g=c.createLinearGradient(0,0,0,244);
  g.addColorStop(0,a);g.addColorStop(1,b);return g;
 };
 const ocean=()=>{
  bg(0,0,220,244,grad('#16415f','#1c5b77'));
  // Reuse the classroom's Natural Earth coastline rings. Geographic extent
  // 99°W to 9°E. Stretch the basin vertically to leave room for arrows.
  const ll=(lon,lat)=>[(lon+99)*2.04,244-(lat+1)*3.53];
  for(let x=-90;x<10;x+=15)line(ll(x,0)[0],0,ll(x,0)[0],244,'#e4f9ff2b',.7);
  for(let y=0;y<70;y+=10)line(0,ll(0,y)[1],220,ll(0,y)[1],'#e4f9ff2b',.7);
  for(const q of coasts){
   const p=[];for(let i=0;i<q.length;i+=2)p.push(ll(q[i]/3-180,90-q[i+1]/3));
   path(p,'#95bab2');path(p,'#e2e6ce',.8);
  }
  const stream=(q,color)=>{
   const pts=q.map(a=>ll(...a));
   path(pts,'#123650',6.1);path(pts,color,3.4);
   for(let i=2;i<pts.length;i+=3){
    const [x,y]=pts[i],[u,v]=pts[i-1];head(x,y,Math.atan2(y-v,x-u),color,1.39);
   }
  };
  stream([[-23,21],[-25,19.5],[-27,18],[-38,16],[-49,15],[-59,15],[-67,15],[-76,17],[-83,19],[-86,22],[-86,25],[-85,27],[-83,26],[-81,24],[-79.8,25.4],[-79.1,29],[-76,33],[-73,36],[-68,38],[-60,40],[-49,41],[-41,43],[-33,47],[-26,50],[-20,53],[-15,57],[-10,60]],warm);
  stream([[-34,46.5],[-28,44],[-22,42],[-17,39],[-14,35],[-14,31],[-16,27],[-20,23],[-23,21]],cold);
  label('北大西洋',109,136,13.5,white,'center');
  arrow(20,87,20,64,ink);label('N',20,54,11,ink,'center');
 };
 const section=()=>{
  bg(0,0,220,244,grad('#4ca6ba','#112e4b'));bg(0,0,220,44,'#cde2df');
  const bed=[[0,11],[14,19],[27,41],[42,54],[63,59],[73,73],[85,123],[97,145],[118,153],[141,154],[157,151],[169,162],[183,211],[195,163],[207,145],[220,140]];
  for(let j=0;j<5;j++){
   const depth=bed.map(([x,y])=>[x,y+14*j+2*Math.sin(.112*x+.4*j)]);
   path([...depth,[220,262],[0,262]],['#edd399','#c79966','#986750','#774747','#542e38'][j]);
   path(depth,'#f2e3c399',1.1);
  }
  // A ship sounding the flat basin between the slope and trench.
  path([[99,38],[134,38],[127,45],[107,45]],ink);
  bg(107,31,17,7,white);bg(111,25,9,6,ink);line(113,25,113,16,ink,1.6);
  path([[116,45],[98,145],[118,153],[138,154]],'#94eae444');
  for(let i=1;i<=6;i++){
   c.beginPath();c.arc(116,43,15*i,1.384,1.747);
   c.strokeStyle='#8de3df';c.lineWidth=1.3;c.stroke();
  }
  line(30,44,220,44,white);
  for(let j=0;j<6;j++)line(206,44+j*17,220,44+j*17,'#d4ede9b3',1.1);
  label('陆架',53,31,12,ink,'center');line(54,40,54,56,ink);
  label('陆坡',82,73,12,white);line(91,82,82,112,white);
  label('洋盆',125,124,12,white);line(136,133,136,152,white);
  label('海沟',171,126,12,white);line(183,135,183,211,white);dot(183,211,2.15,white);
 };
 const spreading=()=>{
  bg(0,0,220,244,grad('#377e9a','#0e2543'));
  const floor=Array.from({length:111},(_,i)=>{
   const x=2*i,t=Math.abs(x-110);
   return [x,57+76*(1-Math.exp(-t/48))+12*Math.exp(-t*t/15)+3*Math.sin(x*.22)+1.6*r()];
  });
  for(let j=0;j<8;j++){
   const p=floor.map(([x,y])=>[x,y+Math.min(27,Math.abs(x-110)*.34)*Math.min(1,j/3)+(j>3?[0,20,55,69,94][j-3]:0)]);
   path([...p,[220,262],[0,262]],['#f8d497','#d6a373','#c68e5c','#a7775e','#638293','#46657c','#32475e','#874c45'][j]);
   path(p,j<4?'#f3ddb799':'#a4cdd577',1.1);
  }
  path([[70,245],[86,190],[104,157],[107,106],[110,72],[115,111],[116,167],[132,202],[151,245]],'#cf6144');
  path([[84,248],[105,181],[110,124],[117,197],[128,245]],warm);
  arrow(110,196,110,109,sand,2.6);
  arrow(90,63,32,63,white,2.3);arrow(130,63,188,63,white,2.3);
  label('洋中脊',110,22,13,white,'center');line(110,35,110,59,white,1.1);
  label('沉积层',29,94,12,white,'center');line(29,103,29,122,white);
  label('岩浆',168,222,12,white,'center');line(126,205,151,219,white);
  label('海洋地壳',174,168,12,white,'center');
 };
 const waves=()=>{
  bg(0,0,220,244,grad('#244d71',ink));
  for(let i=0;i<14;i++)line(14+i*15,0,14+i*15,244,'#a1c7e51c',.7);
  for(let i=0;i<16;i++)line(0,8+i*15,220,8+i*15,'#a1c7e51c',.7);
  label('传播方向',13,19,12,white);arrow(73,19,203,19,white);
  for(let m=0;m<2;m++){
   const y=m?164:73,color=m?cold:warm;
   label(m?'S':'P',13,y,20,color,'center');
   line(33,y,212,y,'#dce7f783',.9);
   for(let i=0;i<27;i++){
    const phase=TAU*i/13;
    for(let j=-2;j<3;j++){
     const x=35+i*6.56+(m?0:8.6*Math.sin(phase));
     dot(x,y+j*6+(m?16*Math.sin(phase):0),j?1.28:2.03,j?'#a7cad7':color);
    }
   }
   if(!m)arrow(95,102,147,102,color,1.8,true);
   else arrow(120,142,120,186,color,1.8,true);
  }
  line(10,122,210,122,'#ecf9ff7d',.8);
  label('双向箭头表示质点振动方向',110,223,12,white,'center');
 };
 const earth=()=>{
  bg(0,0,220,244,grad('#173758','#102638'));
  for(let i=0;i<90;i++)dot(220*r(),244*r(),r()*.83,'#c7dded92');
  c.save();c.translate(108,122);
  dot(0,0,93,'#9ee5e3');dot(0,0,91,'#3574a2');
  c.save();c.beginPath();c.arc(0,0,91,0,TAU);c.clip();
  // Orthographic view centred on the eastern hemisphere.
  for(const ring of coasts){
   const points=[];
   for(let i=0;i<ring.length;i+=2){
    const a=clamp((ring[i]/3-297)*PI/180,-PI*.5,PI*.5),b=(90-ring[i+1]/3)*PI/180;
    points.push([Math.sin(a)*Math.cos(b)*91,-Math.sin(b)*91]);
   }
   path(points,'#8eb7a2');
  }
  for(let j=-2;j<=2;j++){
   line(-92,j*31,92,j*31,'#dbebe553',.81);
   if(j<0)continue;
   c.beginPath();c.ellipse(0,0,15+j*31,91,0,0,TAU);
   c.strokeStyle='#dbebe553';c.lineWidth=.86;c.stroke();
  }
  const light=c.createRadialGradient(-40,-18,4,-23,1,116);
  light.addColorStop(0,'#fff9c520');light.addColorStop(.8,'#0a263461');light.addColorStop(1,'#112d46c9');
  bg(-96,-96,192,192,light);
  c.restore();
  // A meridian slice and enlarged crust expose the solid inner sphere.
  c.save();c.beginPath();c.arc(0,0,91,-1.98,1.79);c.closePath();c.clip();
  for(const [radius,col]of [[91,'#dab673'],[87,'#aa5040'],[79,'#bc5742'],[73,'#d6704a'],[50,'#e79755'],[46,'#ee9d54'],[17.5,'#fee4a4']])dot(0,0,radius,col);
  for(let j=0;j<25;j++){
   const a=TAU*r(),R=55+26*r();
   c.beginPath();c.arc(0,0,R,a,a+.31+r()*.54);c.strokeStyle='#ffc08170';c.lineWidth=.76;c.stroke();
  }
  c.restore();
  path([[-36,-84],[-20,89]],'#fff3c8b0',1);
  for(let [x,y,X,Y,s]of [[-2,-90,46,-107,'地壳'],[48,-55,76,-87,'地幔'],[31,17,74,68,'外核'],[4,0,28,101,'内核']]){
   dot(x,y,2.1,white);line(x,y,X,Y,white,.93);
   label(s,X+3,Y,11.5,white);
  }
  c.restore();
 };
 const ellipse=()=>{
  bg(0,0,220,244,grad('#1e3b60','#0c223c'));
  for(let j=0;j<115;j++)dot(220*r(),244*r(),.31+r()*.77,'#c0def5');
  // The Sun is at one focus. The two marked positions show one orbit.
  const a=97,b=74,f=Math.sqrt(a*a-b*b),tilt=-.77;
  c.save();c.translate(110,119);c.rotate(tilt);
  c.beginPath();c.ellipse(0,0,a,b,0,0,TAU);
  c.strokeStyle='#c7e3e9';c.lineWidth=1.76;c.stroke();
  c.setLineDash([2.6,3.7]);line(-a,0,a,0,'#9fbac9',1.2);line(0,-b,0,b,'#9fbac959');c.setLineDash([]);
  const halo=c.createRadialGradient(-f,0,9,-f,0,38);
  halo.addColorStop(0,'#ffb9508c');halo.addColorStop(1,'#ffb95000');
  dot(-f,0,38,halo);dot(-f,0,12,'#ffb25b');dot(-f,0,9,'#ffe398');
  for(let dir of [-1,1]){
   dot(dir*a,0,7,dir<0?warm:cold);
   dot(dir*a-1,1,5,sky);
   head(0,dir*b,dir<0?PI:0,white,1.38);
  }
  c.restore();
  const polar=x=>[110+x*Math.cos(tilt),119+x*Math.sin(tilt)];
  const [u,v]=polar(-f);
  label('太阳',u+15,v+12,12.6,sand);
  label('近日点',17,214,12.5,white);line(39,202,40,194,warm);
  label('远日点',159,27,12.5,white);line(179,36,180,44,cold);
 };
 const panels=[
  ['海洋环流','OCEAN CIRCULATION',ocean,'北大西洋表层洋流','暖流','输送较暖的海水','寒流','输送较冷的海水'],
  ['海底地形','SEAFLOOR TOPOGRAPHY',section,'从大陆边缘到大洋深处','陆架','靠近陆地，海底平缓','海沟','狭窄而深的海底凹地'],
  ['海洋地质','MARINE GEOLOGY',spreading,'洋中脊与海底扩张','沉积层','在洋壳表面逐渐堆积','海洋地壳','在洋中脊附近形成'],
  ['地震波','SEISMIC WAVES',waves,'地震波传播与质点振动','纵波 P','沿传播方向振动','横波 S','垂直于传播方向振动'],
  ['地球内部','EARTH INTERIOR',earth,'地球内部的分层结构','地幔','位于地壳和地核之间','地核','外核液态，内核固态'],
  ['行星轨道','PLANETARY ORBITS',ellipse,'太阳位于椭圆的一个焦点','近日点','距太阳最近的位置','远日点','距太阳最远的位置']
 ];
 c.save();c.scale(w/1536,h/576);c.lineJoin='round';c.lineCap='round';
 for(let i=0;i<panels.length;i++){
  const [cn,en,draw,caption,t0,a0,t1,a1]=panels[i];
  c.save();c.translate(i*256,0);c.beginPath();c.rect(0,0,256,576);c.clip();
  const main=i<3?sea:sky;
  bg(0,0,256,576,paper);bg(0,0,256,17,main);
  label(i<3?'海洋科学与工程系':'地球与空间科学系',19,45,15,main);
  line(18,65,238,65,'#9eb8c2',.72);
  label(cn,18,99,33.5);label(en,19,132,13.7,main);
  c.save();c.translate(18,154);c.beginPath();c.rect(0,0,220,244);c.clip();draw();c.restore();
  label(caption,18,419,13.1,ink,'left',600,167);label('示意图',238,419,11.2,main,'right',500);
  bg(18,437,220,1.3,'#9eb8c2');bg(18,437,51,1.3,main);
  const keys=[[warm,cold],[sand,'#397698'],[sand,'#48697e'],[warm,cold],['#b56146',warm],[warm,cold]][i];
  for(let j=0;j<2;j++){
   const y=461+34*j;
   dot(24,y,5.8,keys[j]);label(j?t1:t0,35,y,14,ink,'left',600,51);
   label(j?a1:a0,94,y,13,ink,'left',500,143);
  }
  bg(0,522,256,54,main);
  label('SUSTech',18,549,16.5,white);label('0'+(i+1),236,548,20,white,'right');
  const shine=c.createRadialGradient(128,45,5,128,100,330);
  shine.addColorStop(0,'#f4fffb33');shine.addColorStop(.4,'#cef2ff06');shine.addColorStop(1,'#324f6820');
  bg(0,0,256,576,shine);c.restore();
 }
 c.restore();
}
// The two glowing display cases at the 8 entrance hold framed pieces.
// Original miniature graphics, with one subject per page.
function caseCards(c){
 const r=seedRand(2021388),ink='#edf1e5';
 const draw=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const dot=(x,y,r,C)=>{c.fillStyle=C;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
 const line=(x,y,X,Y,col,t=1.2)=>{
  c.strokeStyle=col;c.lineWidth=t;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
 };
 const write=(x,y,size,t,col=ink,width=108)=>{
  c.font='600 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y,width);
 };
 for(let i=0;i<16;i++){
  c.save();c.translate((i%8)*128,Math.floor(i/8)*192);
  const tone=['#31616a','#794f3e','#82693d','#2d4659','#4d563e'][i%5];
  const tint=['#afdaca','#ead99e','#f4be8d','#8fc4cc'][i%4];
  draw(0,0,128,192,tone);
  draw(11,11,106,1.2,tint);draw(11,169,106,1.2,tint);
  write(64,25,9,'SUSTech',tint);
  write(64,52,17,[
   '频数分布','正相关','周期信号','随机游走',
   '双峰分布','负相关','谐波','线性趋势',
   '右偏分布','聚类','振幅调制','均值回归',
   '均匀分布','散点图','阻尼振荡','时间序列'
  ][i]);
  draw(13,77,102,77,'#0d293573');
  for(let j=1;j<6;j++)draw(13,77+j*13,102,.7,'#c0dbeb41');
  for(let j=1;j<8;j++)draw(13+j*13,77,.7,77,'#c0dbeb41');
  if(i%4===0){
   for(let j=0;j<12;j++){
    const bell=(u,s)=>Math.exp(-Math.pow((j-u)*s,2));
    const g=i===0?bell(5.4,.393):i===4?bell(2.6,.624)+.77*bell(8.2,.798):i===8?Math.exp(-.253*j):.811;
    const h=Math.round(1+60*g*(.813+.22*r()));
    draw(16+j*8,151-h,6,h,j%5?tint:ink);
   }
  }else if(i%4===1){
   for(let j=0;j<68;j++){
    const x=r()-.5;
    if(i===9){
     const a=j%3;
     dot(30+a*30+21*x,[94,129,105][a]+(r()+r()-1)*16,2,a===1?ink:tint);
    }else{
     const y=i===13?115+(r()-.5)*69:115+x*(i===1?-46:47)+(r()+r()-1)*11;
     dot(64+x*93,y,1.84,j%5?tint:ink);
    }
   }
  }else{
   for(let l=0;l<3;l++){
    let y=115;
    for(let j=0;j<48;j++){
     const t=(j+1)/48,h=(1+l)*9;
     let Y;
     if(i%4===2){
      const amp=i===10?.57+.43*Math.cos(2*TAU*t):i===14?Math.exp(-1.85*t):1;
      Y=115+h*amp*Math.sin(TAU*(i===6?l+1:i===2?2:4)*t);
     }else if(i===7)Y=115+(t-.5)*(11+l*21)+8*(r()-.5);
     else if(i===11)Y=.68*y+.32*115+31*(r()-.5);
     else if(i===15)Y=115+13*Math.cos(t*TAU*2+l)+23*(r()-.5);
     else Y=y+(r()-.5)*11;
     Y=clamp(Y,81,151);
     line(16+j*2,y,18+j*2,Y,l===2?ink:tint,l===2?1.92:1.13);y=Y;
    }
   }
  }
  write(64,181,10,String(i+1).padStart(2,'0'),tint);c.restore();
 }
}
// Two columns in each entrance. The close-up texture follows the borders,
// arched motifs and metal colours. Use identified institution names only.
function plaques(c){
 caseCards(c);
 const dark='#433727';
 function write(y,size,title,col=dark,width=222){
  c.font='600 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(title,128,y,width);
 }
 const labels=[
  ['深圳格拉布斯研究院','Shenzhen Grubbs Institute'],
  ['广东省催化化学','重点实验室'],
  ['南方科技大学','化学系'],
  ['深圳市小分子药物发现与合成','重点实验室'],
  ['螺旋手性与分子设计','联合研究中心'],
  ['格拉布斯学术论坛','Grubbs Forum'],
  ['统计与数据科学系','Statistics and Data Science'],
  ['生物医学统计中心','Biostatistics']
 ];
 for(let i=0;i<8;i++){
  c.save();c.translate(i%4*256,384+Math.floor(i/4)*192);
  const t=['#c5c1ae','#bfb9a5','#bc974b','#c9b690','#aca990','#b7b3a2','#bcb091','#c9c4b3'][i];
  c.fillStyle=t;c.fillRect(0,0,256,192);
  const a=c.createLinearGradient(0,66,208,129);
  for(let [x,col]of [[0,'#473b2f24'],[.37,'#fff9d833'],[.683,'#ffffff04'],[1,'#65676826']])a.addColorStop(x,col);
  c.fillStyle=a;c.fillRect(0,0,256,192);
  for(let y=0;y<192;y++){
   c.fillStyle=y%2?'#ffffff12':'#4237240c';c.fillRect(0,y,256,.68);
  }
  for(let d of [9,14]){
   c.lineWidth=d===9?1.4:.82;c.strokeStyle='#695738';c.strokeRect(d,d,256-2*d,192-2*d);
  }
  if([1,3,5].includes(i)){
   for(let j=0;j<3;j++){
    c.beginPath();c.ellipse(128,108,84-5*j,64-6*j,0,PI*1.114,PI*1.886);
    c.strokeStyle=j===0?'#7a5236':'#957e55';c.lineWidth=2.2;c.stroke();
   }
  }else write(48,14,i===2?'理 学 院':'南 方 科 技 大 学','#5e4d36');
  const [title,subtitle]=labels[i];
  write(i%2&&i<6?94:89,i===3?16:21,title);
  write(124,/^[a-z]/i.test(subtitle)?12:18,subtitle);
  write(161,12,'SUSTech','#67462d');c.restore();
 }
}
function hangingLeaves(c,w,h){
 const r=seedRand(6125);
 for(let i=0;i<37;i++){
  const p=.217+.57*r(),n=9+Math.floor(26*r()),phase=r()*TAU;
  let x=w*p;
  for(let j=0;j<n;j++){
   const f=j/n,y=j*h/37,dx=(r()-.437)*21+Math.sin(j*.57+phase)*6;
   c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+h/37);
   c.strokeStyle='#55573c';c.lineWidth=2.8-1.4*f;c.stroke();
   const side=j%2?-1:1,sz=(17+14*r())*(1-.303*f),v=(.54+.52*r())*(1.079-.413*f);
   c.save();c.translate(x,y);c.rotate(-side*(.412+.661*r()));
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.458*sz,sz*.233,-.416*sz,sz*.611,0,sz);
   c.bezierCurveTo(.5*sz,.537*sz,.362*sz,.071*sz,0,0);
   c.fillStyle='rgb('+[218*v,246*v,209*v].join(',')+')';c.fill();
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.4*sz,.143*sz,.439*sz,.588*sz,0,sz);
   c.fillStyle='#21402149';c.fill();c.restore();
   x+=dx;
  }
 }
}
function paving(c,w,h){finish(c,w,h,[192,123,104],2.7,31,12,24,true);}
function brick(c,w,h){finish(c,w,h,[196,121,82],4.5,70,8,23,true);}
function sash(n,split=.31){
 const geos=[];
 function trim(x,y,z,w,h,d){geos.push(new T.BoxGeometry(w,h,d).translate(x,y,z));}
 for(let i=0;i<=n;i++)trim(i/n-.5,-.006,-.01,i===0||i===n?.023:.018,1.015,.067);
 for(let y of [-.5,split,.5])trim(0,y,-.015,1,.025,.076);
 if(n>=2){trim(0,-.494,.051,1.014,.028,.067);trim(0,-.476,.016,1.009,.012,.052);}
 const g=mergeGeometries(geos);geos.forEach(g=>g.dispose());return g;
}
function office(k,m){
 // A second optical plane behind the sash carries curtain folds, soffit
 // shadow and roller blinds. Its apparent depth varies continuously as the
 // viewer moves. Floor-number dithering keeps the lit fraction constant.
 m.onBeforeCompile=s=>{
  s.uniforms.uHuiNight=k.night;
  s.vertexShader='varying vec4 vHuiUnit;\nvarying vec3 vHuiEye;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec3 unitX=vec3(1.,0.,0.),unitY=vec3(0.,1.,0.),unitZ=vec3(0.,0.,1.);
   vec4 originUnit=vec4(0.,0.,0.,1.);
   #ifdef USE_INSTANCING
    unitX=instanceMatrix[0].xyz;unitY=instanceMatrix[1].xyz;unitZ=instanceMatrix[2].xyz;
    originUnit=instanceMatrix[3];
   #endif
   vec3 deltaEye=cameraPosition-(modelMatrix*originUnit).xyz;
   vHuiEye=vec3(dot(deltaEye,normalize(unitX)),dot(deltaEye,normalize(unitY)),dot(deltaEye,normalize(unitZ)));
   vec2 salt=fract(originUnit.xz*vec2(.413,.223)+originUnit.y*vec2(.173,.537));
   vHuiUnit=vec4(uv,salt);
  `);
  s.fragmentShader='varying vec4 vHuiUnit;\nvarying vec3 vHuiEye;\nuniform float uHuiNight;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 hcell=vHuiUnit.xy,hseed=vHuiUnit.zw;
   vec2 hu=hcell-clamp(vHuiEye.xy/max(vHuiEye.z,.20),vec2(-1.21),vec2(1.21))*vec2(.082,.098);
   float curtainWidth=step(.262,hseed.x)*(.39-.68*(hseed.x-.65));
   float curtain=1.-smoothstep(curtainWidth-.016,curtainWidth+.016,min(hu.x,1.-hu.x));
   float fold=hu.x*93.+.63*hu.y+3.*sin(11.*hu.x+hu.y);
   float wrinkles=sin(fold)+.372*sin(2.*fold+1.4);
   float shade=(.91+.086*wrinkles)*(.537+.463*smoothstep(.025,.434,1.-hu.y));
   float blind=step(.829,hseed.y)*smoothstep(hseed.x-.05,hseed.x-.01,hu.y);
   float vShadow=.31+.69*smoothstep(.016,.221,min(min(hcell.x,1.-hcell.x),.8*(1.-hcell.y)));
   vec3 drape=mix(vec3(1.19,1.08,.914),vec3(1.037,1.13,1.19),hseed.y);
   vec3 back=diffuseColor.rgb*mix(.119,.356,hseed.x);
   float lit=step(.692,hseed.x+.201*hseed.y)*step(.237,hseed.y);
   float glow=lit*(.108+.81*uHuiNight);
   vec3 curtainTint=drape*(.532+glow*.341)*shade;
   vec3 fabric=mix(mix(back,curtainTint,curtain),drape*(.574+.234*hu.y),blind);
   diffuseColor.rgb=mix(diffuseColor.rgb*.298,vShadow*fabric,.674);
   totalEmissiveRadiance+=vec3(1.,.776,.482)*(.112+dot(fabric,vec3(.626)))*glow*vShadow;
  `);
 };
 m.customProgramCacheKey=()=>'hui office glass';
}
export function finishes(k){
 type(k);
 const m=k.mm;
 const add=(name,roughness,metalness,extra)=>m[name]=new T.MeshStandardMaterial({roughness,metalness,...extra});
 for(let [label,fn,w=512,h=512] of [['tar',asphalt],['fibre',felt],['ceiling',ceiling,768,768],['render',plaster,256,256],['pavers',paving,768,768],['brick',brick,768,768]]){
  add(label,label==='render'?.872:.812,.018,{side:T.DoubleSide,map:texture(w,h,fn)});
 }
 const walk=texture(768,768,chargeLane);
 add('chargeLane',.827,.018,{side:T.DoubleSide,map:walk,bumpMap:walk,bumpScale:.006});
 add('ivyStrands',.865,.026,{side:T.DoubleSide,map:texture(512,512,hangingLeaves),alphaTest:.392,alphaToCoverage:true});
 const science=texture(3072,1152,sciences);
 add('science',.418,.054,{map:science,emissiveMap:science,emissive:0xc7f3ff,emissiveIntensity:.396});
 const books=texture(1024,768,plaques);
 add('folio',.451,.093,{map:books,emissiveMap:books,emissive:0xe4f6f4,emissiveIntensity:.468});
 add('engraved',.49,.264,{map:books});
 add('caseGlow',.561,.056,{emissive:0xd7eee4,emissiveIntensity:.854});
 add('fascia',.843,.021,{map:texture(1024,128,fascia)});
 add('cleanTile',.415,.038,{side:T.DoubleSide,map:texture(768,768,(c,w,h)=>finish(c,w,h,[245,244,240],1.3,8,5,5))});
 add('perforated',.404,.44,{side:T.DoubleSide,map:texture(512,512,perforate),alphaTest:.435,alphaToCoverage:true});
 add('baffle',.50,.242,{side:T.DoubleSide,map:texture(256,512,slat),alphaTest:.386,alphaToCoverage:true});
 add('fence',.41,.351,{side:T.DoubleSide,map:texture(512,256,(c,w,h)=>slat(c,w,h,false)),alphaTest:.374,alphaToCoverage:true});
 add('vent',.635,.05,{map:texture(512,348,condenser)});
 add('office',.269,.41,{envMapIntensity:.62});office(k,m.office);
 add('pane',.217,.573,{envMapIntensity:.823});
 add('sidewalk',.79,.17,{side:T.DoubleSide});
 add('trim',.526,.287,{});
 add('beam',.798,.04,{});
 add('pole',.411,.436,{});
 add('skin',.902,.078,{});
 add('brickTrim',.772,.097,{});
 add('printed',.94,.021,{side:T.DoubleSide});
 add('roadmark',.724,.016,{side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 add('lining',.85,.021,{side:T.DoubleSide});
 add('corridor',.51,.027,{side:T.DoubleSide});
 add('acoustic',.756,.01,{side:T.DoubleSide});
 k.geos.plate=new T.PlaneGeometry(1,1);
 k.geos.sash1=sash(1,.185);k.geos.sash2=sash(2,.221);
 k.geos.sash3=sash(3,.249);k.geos.sash4=sash(4,.25);
 k.geos.pad=new RoundedBoxGeometry(1,.75,1,1,.149);k.geos.pad.scale(1,1/.75,1);
}
