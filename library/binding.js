// Drawn for the two reading rooms. A keyline, hinge and cloth weave run
// continuously from the back board around the spine onto the front.
const TAU=Math.PI*2;
const serif='"Noto Serif CJK SC","Songti SC","STSong","Noto Sans CJK SC",serif';
const sans='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
export const editions=[
 ['科学史','A HISTORY OF SCIENCE','科学观察','#254656','#f3e6c2','#da855a','N09/14'],
 ['几何原本','ELEMENTS','欧几里得','#eee7ce','#213c4a','#cd5c43','O115/5'],
 ['物种起源','ON THE ORIGIN OF SPECIES','达尔文','#233b2f','#efe5ba','#c5a476','Q111/7'],
 ['山海经','MOUNTAINS AND SEAS','山川志异','#a33328','#f8e6c3','#edb075','K928/3'],
 ['昆虫记','SOUVENIRS ENTOMOLOGIQUES','法布尔','#ecead7','#234138','#b58044','Q96/62'],
 ['相对论','RELATIVITY','爱因斯坦','#1b3a49','#efe5c7','#df704b','O412/9'],
 ['飞鸟集','STRAY BIRDS','泰戈尔','#ebdcc4','#243e4a','#7aa6a0','I351/4'],
 ['星空','NIGHT SKY','天文观察','#172941','#efe8d2','#bc945b','P1/36'],
 ['广义语言学','LINGUISTICS','语言研究','#42565d','#eee7d7','#c9a16c','H0/36'],
 ['理想国','THE REPUBLIC','柏拉图','#c99a68','#231f22','#77432e','B502/8'],
 ['物理学','PHYSICS','基础科学','#284560','#f3e7d6','#dd844c','O4/63'],
 ['谈美','ON BEAUTY','朱光潜','#eddcbc','#462e31','#a33b36','B83/11']
];
const path=(c,points,ink,w=1,close=false,fill=false)=>{
 c.beginPath();for(let j=0;j<points.length;j++)c[j?'lineTo':'moveTo'](...points[j]);
 if(close)c.closePath();if(fill){c.fillStyle=ink;c.fill()}else{c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
};
const line=(c,x,y,X,Y,ink,w=1)=>path(c,[[x,y],[X,Y]],ink,w);
const ellipse=(c,x,y,rx,ry,rot,ink,fill=false,w=1)=>{
 c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);if(fill){c.fillStyle=ink;c.fill()}else{c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
};
function fill(c,ink,x,y,w,h){c.fillStyle=ink;c.fillRect(x,y,w,h)}
function text(c,str,x,y,font,ink,align='center',width=4096){
 c.fillStyle=ink;c.font=font;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(str,x,y,width);
}
function rng(i){let n=4321353+i*263;return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}
function weave(c,w,h,intensity){
 const rand=rng(777),t=c.globalAlpha;
 for(let x=0;x<w;x+=1.62){c.globalAlpha=t*rand()*intensity;fill(c,x%1<.47?'#251f19':'#fff7e7',x,0,.86,h)}
 for(let y=0;y<h;y+=2.21){c.globalAlpha=t*rand()*intensity;fill(c,y%1<.37?'#08070b':'#fffce9',0,y,w,.76)}
 c.globalAlpha=t;
}
function plate(c,i,ink,accent){
 const random=rng(i),r=()=>random()*2-1;
 c.save();c.translate(155,242);c.lineJoin='round';c.lineCap='round';
 if(i===1){
  // Construct an equilateral triangle on a given finite straight line.
  for(const x of [-40,40])ellipse(c,x,0,80,80,0,x<0?ink:accent,false,1.8);
  path(c,[[-40,0],[0,-69.282],[40,0],[0,69.282],[-40,0],[40,0]],ink,2.7);
  for(const [x,y,name] of [[-40,0,'A'],[40,0,'B'],[0,-69.282,'C'],[0,69.282,'D']]){
   ellipse(c,x,y,3.4,3.4,0,accent,true);text(c,name,x+(x>0?9:-10),y+(y<0?-6:14),'italic 13px serif',ink);
  }
 }else if(i===2){
  const twig=(x,y,a,L,d)=>{
   const X=x+L*Math.cos(a),Y=y+L*Math.sin(a);
   line(c,x,y,X,Y,ink,.48+d*.48);
   if(d>0){
    twig(X,Y,a-.38+r()*.159,L*(.77+r()*.12),d-1);
    twig(X,Y,a+.31+r()*.12,L*(.81+r()*.105),d-1);
   }else{
    ellipse(c,X,Y,5.3,1.82,a,random()<.6?ink:accent,true);
   }
  };
  twig(0,86,-Math.PI/2-.046,43,7);
 }else if(i===3){
  ellipse(c,55,-39,28,28,0,accent,true);
  for(let j=0;j<28;j++){
   const pts=[];
   for(let x=-120;x<=120;x+=3){
    pts.push([x,21+2.39*j-82*Math.exp(-(((x+43+Math.sin(j*.16)*7)/28)**2))-48*Math.exp(-(((x-22)/38)**2))+6*Math.sin(x*.076+j*.18)+r()*2.38]);
   }
   path(c,pts,j%6===0?ink:accent,j%6===0?1.32:.75);
  }
 }else if(i===4){
  c.rotate(-.39);
  for(const d of [-1,1]){
   c.save();c.scale(d,1);
   for(const [x,y,w,h,a] of [[48,-34,58,27,-.53],[35,15,34,23,.39]]){
    ellipse(c,x,y,w,h,a,ink,false,2.2);
    for(let j=0;j<11;j++){
     const t=TAU*(j/11),X=Math.sin(t)*w,Y=Math.cos(t)*h;
     line(c,4,-9,x+X*Math.cos(a)-Y*Math.sin(a),y+Y*Math.cos(a)+X*Math.sin(a),ink,.79);
     if(j%3===0)ellipse(c,x+.64*X*Math.cos(a)-.64*Y*Math.sin(a),y+.64*Y*Math.cos(a)+.64*X*Math.sin(a),6.4,3.8,a,accent,true);
    }
   }
   path(c,[[2,-37],[11,-60],[19,-70]],ink,1.4);c.restore();
  }
  ellipse(c,0,4,6,50,0,ink,true);ellipse(c,0,-42,7,8,0,ink,true);
  for(let j=0;j<9;j++)line(c,-4,6+j*4.55,4,6+j*4.55,accent,1);
 }else if(i===5||i===10){
  for(let j=-11;j<=11;j++) {
   let a=[],b=[];
   for(let k=-11;k<=11;k++){
    const at=(x,y)=>[9.8*x+2.54*y,7.4*y-1.68*x+49*Math.exp(-.036*x*x-.027*y*y)];
    a.push(at(k,j));b.push(at(j,k));
   }
   path(c,a,j===0?accent:ink,j===0?2:.89);path(c,b,ink,.71);
  }
  ellipse(c,2.6,-40,18,18,0,accent,true);
 }else if(i===6){
  ellipse(c,40,-12,70,70,0,accent,true);
  for(let j=0;j<27;j++){
   const x=105*r(),y=.45*x+r()*42,s=3+7*random();
   c.beginPath();c.moveTo(x-s,y-2);c.quadraticCurveTo(x-s*.31,y-2,x,y+3);c.quadraticCurveTo(x+s*.3,y-1,x+s,y-4);c.lineWidth=1.58;c.strokeStyle=ink;c.stroke();
  }
 }else if(i===7){
  for(let j=0;j<167;j++){
   const x=r(),y=r(),s=random()**3*2.1+.4;
   if(x*x+y*y<1)ellipse(c,91*x,91*y,s,s,0,ink,true);
  }
  for(const d of [49,77,92])ellipse(c,0,0,d,d,0,accent,false,.83);
  path(c,[[-58,13],[-27,3],[-7,-18],[7,-31],[46,-20],[46,6],[1,-2],[-7,-18]],ink,1.2);
 }else if(i===9){
  for(let j=-2;j<=2;j++){
   const x=j*37;
   for(let a=-1;a<2;a++)line(c,x+a*7,-36,x+a*9,63,ink,a===0?1:3);
   for(const y of [-43,-36,63])fill(c,ink,x-14,y,28,3.1);
  }
  for(let k=0;k<3;k++)path(c,[[-102,-48+4*k],[0,-88+5*k],[102,-48+4*k]],ink,2);
  for(const y of [68,75,82])fill(c,ink,-105,y,210,3);
 }else if(i===11){
  ellipse(c,-7,3,74,74,0,ink,false,.7);ellipse(c,44,-41,29,29,0,accent,true);
  for(let j=0;j<89;j++){const a=j*.17;ellipse(c,-25-43*Math.cos(a),26+42*Math.sin(a),37*random()+13,1.52,a*.68,ink,true)}
 }else{
  for(let j=0;j<18;j++)ellipse(c,0,0,73+j*1.69,34+j*.71,j*.184,ink,false,1.03);
  ellipse(c,41,-53,14,14,0,accent,true);
 }
 c.restore();
}
export function jacket(c,w,h,k,fine=false){
 const i=k%12,[title,second,author,paper,ink,accent]=editions[i];
 c.save();c.scale(w/300,h/410);fill(c,paper,0,0,300,410);
 if(fine)weave(c,300,410,.059);
 const left=i===2||i===3||i===7||i===10?33:155,align=left===33?'left':'center';
 for(const y of [23,358])line(c,28,y,282,y,ink,.9);
 text(c,Array.from(title).join(' '),left,79,'700 '+(title.length>4?33:39)+'px '+serif,ink,align,239);
 text(c,second,left,104,'600 11px Georgia,serif',ink,align,241);
 text(c,author,left,125,'500 10.5px '+serif,ink,align,223);
 plate(c,i,ink,accent);
 text(c,'知 行 文 库',30,381,'600 12px '+serif,ink,'left');
 text(c,'VOL. '+String(i+1).padStart(2,'0'),280,381,'500 13px Georgia,serif',ink,'right');
 let g=c.createLinearGradient(0,0,25,0);
 for(const [x,col] of [[0,'#1c161565'],[.15,'#fffaf949'],[.47,'#fff8f300'],[.60,'#1e12146c'],[.72,'#17101436'],[.78,'#fff7e646'],[1,'#fffee300']])g.addColorStop(x,col);
 fill(c,g,0,0,25,410);c.restore();
}
function back(c,i){
 const [title,second,,paper,ink,accent,code]=editions[i];fill(c,paper,0,0,300,410);weave(c,300,410,.059);
 fill(c,ink,24,25,249,1.25);text(c,'知行文库    ·    '+title,28,54,'600 15px '+serif,ink,'left');
 text(c,second,28,74,'500 9px sans-serif',ink,'left');
 c.save();c.translate(77,23);c.scale(.465,.465);plate(c,i,ink,accent);c.restore();
 fill(c,ink,25,205,248,.8);fill(c,ink,25,309,248,.8);
 for(let j=0;j<12;j++){
  let s=editions[j][0];
  text(c,String(j+1).padStart(2,'0')+'   '+s,28+Math.floor(j/4)*84,227+(j%4)*22,'500 11px '+serif,i===j?ink:ink+'ac','left',82);
 }
 fill(c,'#f8f6e9',169,324,102,53);const rand=rng(i*6);
 let x=178;
 while(x<261){let w=1+(rand()*2|0);fill(c,'#1c2326',x,330,w,27);x+=w+1+(rand()*2|0)}
 text(c,code,220,370,'500 10px monospace','#252529');
 text(c,'南方科技大学图书馆',25,362,'500 12px '+serif,ink,'left',132);
 text(c,'阅 览 用 书',25,377,'500 8px '+sans,ink,'left');
}
function spine(c,i){
 const [title,,author,paper,ink,,call]=editions[i];fill(c,paper,0,0,47,410);weave(c,47,410,.126);
 const t=title+Array(6-title.length).join(' ');
 fill(c,ink,5,28,37,1.3);text(c,'文库',23.5,22,'600 11px '+serif,ink);
 for(let j=0;j<t.length;j++)text(c,t[j],23.5,68+j*30,'600 24px '+serif,ink);
 text(c,author,23.5,246,'500 11px '+serif,ink,'center',38);
 fill(c,'#eeeada',0,304,47,61);line(c,0,308,47,308,'#944132',2.3);
 for(let j=0;j<2;j++)text(c,call.split('/')[j],23.5,331+j*18,'600 14px monospace','#222b30','center',41);
 fill(c,ink,5,374,37,1.2);text(c,String(i+1).padStart(2,'0'),23.5,394,'600 14px serif',ink);
}


function printedSurface(canvas){
 const c=canvas(2048,2048),uv=[];let paper;
 const patch=(x,y,w,h)=>{const u=a=>a/2048,v=b=>1-b/2048;
  return [[u(x+.4),v(y+h-.4)],[u(x+w-.4),v(y+h-.4)],[u(x+w-.4),v(y+.4)],[u(x+.4),v(y+.4)]]};
 for(let i=0;i<12;i++){
  const x=6+682*(i%3),y=4+512*Math.floor(i/3);
  uv.push({face:patch(x,y,300,410),back:patch(x+311,y,300,410),spine:patch(x+620,y,47,410),paper:patch(x,y+418,540,66),
   solid:patch(x+569,y+421,24,29),head:patch(x+601,y+421,64,25)});
  if(!c)continue;
  const go=(a,b,cb)=>{c.save();c.translate(a,b);cb();c.restore()};
  go(x,y,()=>jacket(c,300,410,i,true));
  go(x+311,y,()=>back(c,i));go(x+620,y,()=>spine(c,i));
  go(x,y+418,()=>{
   const rand=rng(i*134);
   fill(c,'#e8e3d3',0,0,540,66);
   for(let j=0;j<70;j++){
    let y=j*.96,base=rand()>.45?'#817467':'#fffde8';
    c.globalAlpha=.16+rand()*.36;
    path(c,[[-1,y],[135,y+rand()-.5],[205,y+rand()-.5],[367,y+rand()-.5],[540,y]],base,.49+rand()*.38);
   }
   c.globalAlpha=1;
   for(let j=0;j<130;j++)fill(c,'#b1a0914f',rand()*535,rand()*64,.65+rand()*3,1);
   for(const l of [66,0]){
    const g=c.createLinearGradient(0,l,0,l===66?58:8);
    g.addColorStop(0,'#634f384d');g.addColorStop(1,'#796a5600');fill(c,g,0,l===66?58:0,540,8);
   }
  });
  fill(c,'#ffffff',x+566,y+418,30,34);
  for(let j=0;j<16;j++)fill(c,j%2?'#e6d8b6':editions[i][3],x+601+4*j,y+421,4,25);
 }
 return {c,uv};
}
// All branches use the same plate. Reuse CPU art and the GPU upload, while
// retaining per-room light volume uniforms on the three materials.
const printCache=new WeakMap();
function sharedMap(T,canvas,map){
 const ctor=T.CanvasTexture;
 let shared=printCache.get(ctor);
 if(!shared){
   const {c,uv}=printedSurface(canvas);
   shared={uv,texture:map(c)};
   if(shared.texture)printCache.set(ctor,shared);
 }
 return shared;
}
export function bookbind({T,fabric,canvas,map,standard,world,loose,toys,yaw0=0,location}){
 const {texture,uv}=sharedMap(T,canvas,map);
 const mat=standard('jackets',{map:texture,roughness:.51,side:T.FrontSide},.256,.43);
 let motion=null;
 const normal=(a,b,c)=>new T.Vector3().fromArray(b).sub(new T.Vector3(...a))
   .cross(new T.Vector3(...c).sub(new T.Vector3(...a))).normalize();
 function make(x,y,z,yaw,index,standing=false,issue=null){
  const i=issue?12+issue.slot:index%12,info=issue?.meta||editions[i],title=info[0],cover=info[3],atlas=issue?.faces||uv[i];
  const unit=atlas.solid;
  const w=.204,h=.033,d=.277;
  const p=[],n=[],u=[],k=[],rgb=[];
  const quad=(a,b,c,d,tex=unit,col='#ffffff',normals)=>{
   const t=normal(a,b,c),j=p.length/3,ink=new T.Color(col);
   for(const [l,v] of [a,b,c,d].entries()){
    p.push(...v);if(normals)n.push(...normals[l]);else n.push(t.x,t.y,t.z);
    u.push(...tex[l]);rgb.push(ink.r,ink.g,ink.b);
   }
   k.push(j,j+1,j+2,j,j+2,j+3);
  };
  const left=-w*.5,right=w*.5,front=d*.5,rear=-d*.5;
  const uvSlice=(src,f0,f1)=>{
   const q=(s,t,a)=>[s[0]+(t[0]-s[0])*a,s[1]+(t[1]-s[1])*a];
   return [q(src[0],src[1],f0),q(src[0],src[1],f1),q(src[3],src[2],f1),q(src[3],src[2],f0)];
  };
  // The folded board has a shallow hinge, a beveled lip and a paper block
  // recessed from all three free edges. All measurements in metres.
  for(const sign of [1,-1]){
   const lo=(h*.5-.0026)*sign,hi=h*.5*sign;
   const flat=[left+.004,lo,rear],far=[right,lo,rear],near=[right,lo,front],edge=[left+.004,lo,front];
   quad(...(sign===1?[flat,far,near,edge]:[edge,near,far,flat]),unit,cover);
   const points=[[left+.004,hi-.00046*sign],[left+.006,hi],[left+.0087,hi-.0011*sign],[left+.0102,hi-.0011*sign],[left+.012,hi],[right-.0012,hi],[right,hi-.0009*sign]];
   for(let j=0;j<points.length-1;j++){
    const [a,ya]=points[j],[b,yb]=points[j+1];
    const s0=(a-left)/w,s1=(b-left)/w;
    const at=[[a,ya,front],[b,yb,front],[b,yb,rear],[a,ya,rear]];
    if(sign===1)quad(...at,uvSlice(atlas.face,s0,s1));
    else quad(at[1],at[0],at[3],at[2],uvSlice(atlas.back,1-s1,1-s0));
    for(const l of [1,-1]){
     const q=[[a,lo,front*l],[b,lo,front*l],[b,yb,front*l],[a,ya,front*l]];
     if(sign*l<0)q.reverse();quad(...q,unit,cover);
    }
   }
   const q=[near,far,[right,hi-.0009*sign,rear],[right,hi-.0009*sign,front]];
   if(sign<0)q.reverse();quad(...q,unit,cover);
  }
  const cutH=h*.5-.00259,cutX=right-.003,cutL=left+.0024,cutF=front-.0027;
  quad([cutX,-cutH,cutF],[cutX,-cutH,-cutF],[cutX,cutH,-cutF],[cutX,cutH,cutF],atlas.paper);
  for(const s of [1,-1]){
   const slice=[[cutL,-cutH,cutF*s],[cutX,-cutH,cutF*s],[cutX,cutH,cutF*s],[cutL,cutH,cutF*s]];
   const ribbon=(a,b,r,h,col)=>{
    const q=[[a,-h,r*s],[b,-h,r*s],[b,h,r*s],[a,h,r*s]];
    if(s<0)q.reverse();quad(...q,col);
   };
   if(s<0)slice.reverse();quad(...slice,atlas.paper);
   ribbon(cutL-.0024,cutL+.0043,front-.00136,cutH,atlas.head);
  }
  const sections=[];
  for(let j=0;j<=12;j++){
   const t=j*Math.PI/12;
   sections.push([left+.004-.0043*Math.sin(t),-(h*.5-.00046)*Math.cos(t)]);
  }
  for(let j=0;j<sections.length-1;j++){
   const [a,b]=sections[j],[m,r]=sections[j+1];
   const norm=t=>{const p=t*Math.PI/12,k=-Math.sin(p)*.016,h=-Math.cos(p)*.0043,l=Math.hypot(k,h);return [k/l,h/l,0]};
   quad([a,b,front],[m,r,front],[m,r,rear],[a,b,rear],uvSlice(atlas.spine,j/12,(j+1)/12), '#ffffff',[norm(j),norm(j+1),norm(j+1),norm(j)]);
   for(let s of [1,-1]){
    const at=[[a,b,front*s],[left+.0041,b,front*s],[left+.0041,r,front*s],[m,r,front*s]];
    if(s<0)at.reverse();quad(...at,unit,cover);
   }
  }
  const geo=new T.BufferGeometry();
  for(const [key,a,sz] of [['position',p,3],['normal',n,3],['color',rgb,3],['uv',u,2]])geo.setAttribute(key,new T.Float32BufferAttribute(a,sz));
  geo.setIndex(k);geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,issue?.material||mat),pos=world([x,standing?y+d*.5+.0016:y+.021,z]);
  mesh.name='《'+title+'》';mesh.position.fromArray(pos);mesh.rotation.order='YXZ';mesh.rotation.y=yaw+yaw0;
  if(standing)mesh.rotation.x=Math.PI/2;
  mesh.receiveShadow=true;mesh.castShadow=true;loose.add(mesh);
  const item={name:'书',label:'拿起《'+title+'》',mesh,pos,yaw:yaw+yaw0,size:[w,h,d],radius:.121,mass:.57,friction:.64,bounce:.095,drag:.14,
    reading:{title,index:i,library:location,standing,mark:info[6],borrowed:false}};
  if(issue){
   item.name='期刊';item.issue=issue;item.mass=.43;
   item.reading.periodical=true;item.reading.reference=true;
  }
  if(standing){
   item.quat=mesh.quaternion.clone();
   const home=new T.Vector3(...pos),toSlot=new T.Vector3();
   function reach(p,from,rot,returning,tell){
     const normal=new T.Vector3(0,1,0).applyQuaternion(item.quat);
     const right=new T.Vector3(1,0,0).applyQuaternion(rot);
     const tangent=new T.Vector3(0,0,-1).applyQuaternion(rot);
     const shoulder=p.feet.clone().add(new T.Vector3(.181*Math.cos(p.yaw),p.eye-.185,.181*Math.sin(p.yaw)));
     const edge=new T.Vector3(.295,-.036,.046).applyQuaternion(rot).add(from);
     if(shoulder.distanceTo(edge)>.764||shoulder.clone().sub(from).dot(normal)<.144){
        tell?.('再往书架前靠一步，伸手'+(returning?'放回。':'取书。'));
        return false;
     }
     const guide=new T.Object3D();
     guide.shoulder=new T.Vector3();fabric?.bind(guide);
     guide.position.copy(mesh.position);guide.quaternion.copy(mesh.quaternion);
     item.handGuide=guide;
     motion={p,item,from,rot,normal,right,tangent,guide,returning,tell,time:0};
     return true;
   }
   item.kick=(p,tell)=>{
     if(mesh.position.distanceToSquared(home)<.026**2&&
        !reach(p,mesh.position.clone(),mesh.quaternion.clone(),false,tell))return;
     p.pick(item);
   };
   // Reverse the same trajectory only for this copy's original cradle.
   // A checked-out copy keeps its loan until returned at a service point.
   item.reshelve=(p,eye,dir,tell)=>{
     if(item.handGuide)return motion?.returning?'正在放回'+mesh.name:'正在抽出'+mesh.name;
     toSlot.subVectors(home,eye);
     const r=toSlot.length();
     if(r>1.16||toSlot.dot(dir)<r*.971)return;
     if(p.world.ray(eye,toSlot.normalize(),Math.max(0,r-.112),item.col))return;
     if(item.reading.borrowed){
       tell?.('请先到自助机还书。');
       return '已借出的书可在本馆自助机归还';
     }
     if(tell)reach(p,home.clone(),item.quat.clone(),true,tell);
     return '放回'+mesh.name+' · 原展架';
   };
  }
  toys.push(item);
  return item;
 }
 function update(dt,camera){
  // Let copies already resting upright on their shallow ledges sleep.
  // Rapier wakes them on impact or when a reader handles them.
  for(const copy of toys){
   if(!copy.reading?.standing||!copy.body?.isEnabled()||copy.body.isSleeping())continue;
   const v=copy.body.linvel(),w=copy.body.angvel();
   if(v.x*v.x+v.y*v.y+v.z*v.z>.0000025||w.x*w.x+w.y*w.y+w.z*w.z>.0013)continue;
   const a=copy.body.translation(),[x,y,z]=copy.pos;
   if(a.y>y-.0045&&a.y<y-.0008&&Math.abs(a.x-x)+Math.abs(a.z-z)<.0018)copy.body.sleep();
  }
  if(!motion||!camera?.position)return;
  const {item,p,from,rot,normal,right,tangent,guide}=motion;
  const dwell=.322,pull=.364,elapsed=motion.time+=dt;
  const {returning,tell}=motion;
  const age=returning?dwell+pull-elapsed:elapsed;
  const far=camera.position.distanceToSquared(from)>(returning?1.095:1.58)**2;
  if(p.held!==item||p.placing||p.charging||far||elapsed>=dwell+pull){
   item.handGuide=null;motion=null;
   if(returning&&p.held===item&&!p.placing&&!p.charging){
     if(far){tell('已离开展架，书仍在手里。');return}
     item.mesh.position.copy(from);item.mesh.quaternion.copy(rot);
     p.drop(true);tell('已将'+item.mesh.name+'放回原处。');
   }
   return;
  }
  const mix=v=>v*v*(3-2*v);
  function lean(){
   // Camera pitch rotates the default shoulder backwards when looking down.
   // Keep the trunk upright, then let the shoulder follow the wrist.
   const u=Math.min(1,age/.162,(dwell+pull-age)/.183),fade=mix(u);
   const direction=new T.Vector3(1,0,0).applyQuaternion(camera.quaternion);
   direction.y=0;direction.normalize();
   const base=new T.Vector3(.181,-.185,-.018).applyQuaternion(camera.quaternion);
   const natural=direction.multiplyScalar(.181);natural.y=-.185;
   const arm=new T.Vector3(.181,-.036,.055).applyQuaternion(guide.quaternion)
       .add(guide.position).sub(camera.position).sub(natural);
   const length=Math.max(.01,arm.length()),long=Math.max(0,length-.495);
   const extension=Math.min(.269,long*long/(long+.023));
   guide.shoulder.copy(natural).sub(base).addScaledVector(arm,extension/length).multiplyScalar(fade);
  }
  if(age<dwell){
   // Come up from the lower right. Approach the outer edge before the thumb
   // and fingers settle on opposite boards. The copy remains in its stand.
   item.mesh.position.copy(from);
   item.mesh.quaternion.copy(rot);
   const a=age/dwell;
   const lift=mix(Math.min(1,a/.631)),close=mix(Math.max(0,(a-.631)/.369));
   const start=new T.Vector3(.241,-.427,-.173).applyQuaternion(camera.quaternion).add(camera.position);
   const bend=Math.sin(Math.PI*a);
   guide.position.copy(start).lerp(from,lift);
   guide.position.addScaledVector(right,.114*lift*(1-close));
   guide.position.addScaledVector(tangent,.012*bend);
   guide.position.addScaledVector(normal,.047*bend*(1-lift));
   guide.quaternion.copy(camera.quaternion).multiply(item.grasp.tilt).slerp(rot,mix(Math.min(1,a/.568)));
   lean();return;
  }
  const t=(age-dwell)/pull;
  const lift=mix(Math.min(1,t/.206));
  const a=mix(Math.min(1,Math.max(0,(t-.169)/.379))),b=mix(Math.max(0,(t-.244)/.756));
  const wrist=item.grasp.position.clone().applyQuaternion(camera.quaternion).add(camera.position);
  const grip=camera.quaternion.clone().multiply(item.grasp.tilt);
  item.mesh.position.copy(from).addScaledVector(normal,.113*a).lerp(wrist,b);
  item.mesh.position.y+=.0102*lift*(1-b)+.019*Math.sin(Math.PI*b);
  item.mesh.quaternion.copy(rot).slerp(grip,mix(Math.max(0,(t-.338)/.662)));
  guide.position.copy(item.mesh.position);guide.quaternion.copy(item.mesh.quaternion);lean();
 }
 return {make,uv,mat,update,fabric};
}


// A flat run of spines at a distance resolves into stitched bindings,
// paper cuts and case sides up close. Each pair shares a crop, including
// the irregular gaps and height changes. The room uses one instanced draw for nearby bindings.
const classes=[
 ['K','科学史 世界通史 中国近代史 丝绸之路 交通史 学术史 历史地理 史记 汉书 唐史研究 清史稿 东洋史 中国古代史 文化地理'],
 ['I','古典文学 唐诗三百首 楚辞 诗经 论语 文心雕龙 古文观止 聊斋志异 西游记 红楼梦 山海经 牡丹亭 汉乐府'],
 ['N','自然哲学 科学史 自然辩证法 复杂系统 科技史 研究方法 科学与艺术 现代科学 自然观察 科学思想史'],
 ['O','物理学 数学分析 复变函数 几何原本 近世代数 数值计算 量子力学 数学物理 解析几何 光学 微分几何 力学'],
 ['G','教学方法 教育史 教育哲学 传播学 出版史 现代教育 课堂研究 教育学 教学设计 信息研究 图书馆学'],
 ['P','天文学 地球物理 星空 日地空间 海洋学 天体演化 地理学 地质学 大气科学 测地学 气象学 水文地质'],
 ['Q','植物志 生物学 昆虫记 浮游生物 海洋生物 生态学 鸟类图鉴 自然选择 物种起源 脊椎动物学'],
 ['J','谈美 艺术史 水彩技法 山水画论 雕塑史 书法史 色彩与构成 中国美术史 美学导论 设计史 西方绘画'],
 ['H','语言学 文字学 汉语词典 英汉词典 说文解字 音韵学 古代汉语 现代汉语 广义语言学 韵书 英语语法'],
 ['X','水环境 城市生态 清洁能源 河流与湖泊 海洋环境 水文地理 城市绿化 环境评价 环境科学'],
 ['T','工程力学 机械设计 土木工程 工程制图 材料力学 电工技术 光电子学 建筑构造 工程原理 结构设计'],
 ['U','交通规划 桥梁工程 轨道交通 公路工程 工程地质 道路设计 城市交通 船舶原理 运输经济 航运史'],
 ['B','逻辑学 思想史 理想国 哲学原理 庄子 孟子 伦理学 近代哲学 西方哲学 康德研究 哲学史 美学史'],
 ['F','经济学 国富论 产业经济学 统计学 会计学 经济史 贸易史 区域经济 财政学 企业管理'],
 ['C','社会学 文集 论文选集 社会研究 人类学 社会思想 社会史 统计调查 社会与文化 组织行为学'],
 ['Z','辞海 百科全书 中国大百科全书 大辞典 辞源 宋本玉篇 汉语字典 康熙字典 英汉大辞典']
].map(([a,b])=>[a,b.split(' ')]);
const bindingColors=['#302c35','#213b49','#f2e9d3','#e8e2d5','#ece6ce','#e0ccb3','#c17243','#58504c','#977e54','#a64949','#d4cbb6','#6b8a8b','#eac05a','#bdd3d3','#284268','#213e3d','#ead6b9','#b3422d','#354665','#91878a','#e8e2d2','#dfd5bc','#dedfc8','#92362e','#c5c5b9','#425d54'];
function shelfFace(c,id){
 const rand=rng(835+id*171),pick=a=>a[Math.floor(rand()*a.length)],rr=(a,b)=>a+(b-a)*rand();
 const [category,titles]=classes[id];
 const x0=1024*(id%2)+7,y0=256*(id>>1)+5,W=1010,H=246;
 const base=y0+H-.5;
 const views=[];
 let x=0;
 while(x<W-18){
  let count=rand()<.156?2+Math.floor(rand()*3):1,col=pick(bindingColors),title=pick(titles),
   w=Math.min(W-x,Math.round(rr(17,47))),h=Math.floor(rr(167,241)),
   dark=Number.parseInt(col.slice(1,3),16)*.47+Number.parseInt(col.slice(3,5),16)*.53<143;
  const ink=dark?(rand()<.32?'#e8c992':'#faf8e9'):'#1d262d',accent=dark?'#dfbd78':'#923e2e';
  const wrapTint=rand()<.27?accent:ink;
  const extra=rr(.016,.041),mark=Math.round(rr(10,999));
  for(let j=0;j<count&&x+w<=W+.1;j++){
   const colX=x0+x,top=base-h,n=s=>String(s).padStart(2,'0');
   const width=Math.min(w-4,24),cap=top+rr(11,24);
   const edition=Math.round(rr(1,120));
   const coverTint=rr(.837,1.046);
   views.push({x:x/W,right:(x+w)/W,h:h/H,coverTint,offset:extra+rr(-.005,.005)});
   if(c){
    c.save();c.beginPath();c.rect(colX,top,w,h+2);c.clip();
    fill(c,col,colX,top,w,h+2);
    const cx=colX+w/2;
    if(rand()>.77){
     fill(c,wrapTint,colX,top+1,w,6);fill(c,wrapTint,colX,top+9,w,1);
    }
    if(w>27&&rand()>.72){
     c.save();c.translate(cx,top+h*.382);c.rotate(Math.PI/2);
     text(c,Array.from(title).join(' '),0,5,'700 16px '+serif,ink,'center',h*.601);c.restore();
    }else{
     const s=Math.min(width,Math.round((h-69)/Math.max(4,title.length+1))),step=s*1.09;
     for(let n=0;n<title.length;n++)text(c,title[n],cx,cap+s+step*n,'600 '+s+'px '+(id%3===0?sans:serif),ink,'center',w-4);
    }
    if(count>1)text(c,n(j+1),cx,base-55,'600 12px Georgia,serif',ink);
    if(count===1&&w>25&&rand()>.48){
     fill(c,accent,cx-4,base-60,8,7);fill(c,ink,cx-6,base-50,12,1);
    }
    let y=base-44+(rand()*3|0);
    fill(c,'#f5f3e8',colX+.43,y,w-1,29);
    if(id%3)fill(c,id%2?'#a84838':'#337f71',colX+.43,y+1,w-1,2);
    text(c,category+mark,cx,y+14,'600 10.5px monospace','#292926','center',w-2);
    text(c,'/'+edition,cx,y+24,'600 9.7px monospace','#292926','center',w-2);
    if((edition+mark)%5===1&&w>23){
     fill(c,'#f5e9d4',colX+.81,y-5,w-1.62,5);
     for(let n=0;n<w-4;n+=1.532){
       const k=(Math.floor(n*3.47)+mark)%5;
       fill(c,k===0?'#f4f0dc':'#3e423b',colX+1.56+n,y-4.66,k%2?.79:.42,3.93);
     }
    }
    if((mark+id)%4===1){
      fill(c,'#fbeccee3',colX+.35,base-4,w-.7,1);
      fill(c,'#c0a08388',colX+.35,base-6,w-.7,.76);
    }
    fill(c,'#fff7df7d',colX+1,top+1,w-2,1);
    const g=c.createLinearGradient(colX,0,colX+w,0);
    for(const [p,a] of [[0,'#0a0707b0'],[.06,'#17100d31'],[.16,'#fff8ec46'],[.53,'#fff9f304'],[.82,'#15182005'],[.95,'#0b090a66'],[1,'#120e15c1']])g.addColorStop(p,a);
    fill(c,g,colX,top,w,h+2);c.restore();
   }
   x+=w+rr(.42,1.41);
  }
  if(rand()<.084)x+=rand()*27;
  if(x+w>W&&x>W-44)break;
 }
 const l=x0/2048,r=(x0+W)/2048,t=1-y0/2048,b=1-(y0+H)/2048;
 return {uv:[[l,b],[r,b],[r,t],[l,t]],volumes:views,rows:[]};
}
// One instanced mesh across all aisles. UV windows are supplied per copy
// so a short, half-filled bay resolves at the same print scale as a long one.
function makeProfile(T){
 const p=[],n=[],u=[],rgb=[],idx=[];
 const rect=(x,y,r,t)=>[[x,y],[r,y],[r,t],[x,t]];
 const q=(A,B,C,D,col,tex,g=[.675,.675,1,1],nn=null)=>{
  const base=p.length/3,k=new T.Color(col);
  let N;
  if(!nn)N=new T.Vector3(...B).sub(new T.Vector3(...A)).cross(new T.Vector3(...C).sub(new T.Vector3(...A))).normalize();
  for(const [i,v] of [A,B,C,D].entries()){
   p.push(...v);if(nn)n.push(...nn[i]);else n.push(N.x,N.y,N.z);
   u.push(...tex[i]);rgb.push(k.r*g[i],k.g*g[i],k.b*g[i]);
  }
  idx.push(base,base+1,base+2,base,base+2,base+3);
 };
 const left=[-.087,0,.996],right=[.087,0,.996],white='#ffffff';
 const edge=.021,tail=-.918,ink=rect(.32,.027,.61,.053),skin=rect(.182,.021,.669,.036);
 const h=-.012,ridge=0;
 q([0,0,h],[.16,0,ridge],[.16,1,ridge],[0,1,h],white,rect(0,0,.16,1),undefined,[[-.475,0,.88],left,left,[-.475,0,.88]]);
 q([.16,0,ridge],[.84,0,ridge],[.84,1,ridge],[.16,1,ridge],white,rect(.16,0,.84,1),undefined,[left,right,right,left]);
 q([.84,0,ridge],[1,0,h],[1,1,h],[.84,1,ridge],white,rect(.84,0,1,1),undefined,[right,[.475,0,.88],[.475,0,.88],right]);
 q([0,0,tail],[0,0,h],[0,1,h],[0,1,tail],'#d8d6d4',ink);
 q([1,0,h],[1,0,tail],[1,1,tail],[1,1,h],'#d8d6d4',ink);
 q([0,1,h],[1,1,h],[1,1,-edge],[0,1,-edge],white,skin);
 const paper=rect(-1,0,-.2,1);
 q([.067,.999,-edge],[.933,.999,-edge],[.933,.999,tail],[.067,.999,tail],'#ebe4d1',paper,[.99,.99,.564,.564]);
 q([0,1,-edge],[.067,1,-edge],[.067,1,tail],[0,1,tail],white,ink);
 q([.933,1,-edge],[1,1,-edge],[1,1,tail],[.933,1,tail],white,ink);
 const geo=new T.BufferGeometry();
 for(const [key,a,sz] of [['position',p,3],['normal',n,3],['color',rgb,3],['uv',u,2]])geo.setAttribute(key,new T.Float32BufferAttribute(a,sz));
 geo.setIndex(idx);geo.computeBoundingSphere();return geo;
}
const bySign={'A–D':[12,14],'E–F':[13,0],'G–H':[4,8],'I–J':[1,7],'K':[0],'N–O':[2,3],'P–Q':[5,6],'R–S':[6,2],'T':[10,3],'U–V':[11,3],'X–Z':[9,15],技术:[10,11,3],理工:[3,5,6,10],人文:[1,8,12,14],工具书:[15,8,3],艺术:[7,1],文化:[0,12,14]};
// Use a common print plate, with separate shader uniforms for each building.
// A 1.5x print makes the two-line labels legible at arm's length.
const shelfCache=new WeakMap();
function shelfPlate({T,canvas,map}){
 const prior=shelfCache.get(T.CanvasTexture);
 if(prior)return prior;
 const c=canvas(3072,3072);c?.scale(1.5,1.5);
 const tiles=classes.map((_,i)=>shelfFace(c,i));
 if(c){
  fill(c,'#f9f5ef',0,0,2048,4);
  for(let j=0;j<1024;j++)fill(c,'#b49e8552',j*2,0,.86,4);
 }
 const tex=map(c),record={tex,tiles};
 if(tex){tex.anisotropy=8;shelfCache.set(T.CanvasTexture,record)}
 return record;
}
export function shelfWorkshop({T,canvas,map,standard,group,sheet}){
 const {tex,tiles}=shelfPlate({T,canvas,map});
 const rows=[];
 const mat=standard('library',{map:tex,roughness:.742,alphaTest:.57,side:T.FrontSide},.29,.41);
 const near=standard('spines',{map:tex,roughness:.607,side:T.FrontSide},.29,.41);
 const light=near.onBeforeCompile,key=near.customProgramCacheKey();
 near.onBeforeCompile=(s,r)=>{
  light.call(near,s,r);
  s.vertexShader='varying vec4 vEdition; attribute vec4 spineWindow;\n'+s.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    vEdition=vec4(uv,fract(142.76*spineWindow.x+94.1*spineWindow.y),position.z);
    #ifdef USE_MAP
      vMapUv = uv.x<0. ? vec2(.011-uv.x*.098,.999) : spineWindow.xy + uv*spineWindow.zw;
    #endif`);
  s.fragmentShader='varying vec4 vEdition;\n'+s.fragmentShader
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    // A strip lamp has a narrower highlight on the plastic-coated label
    // than it does on a cloth jacket. Fine paper edges fade under minification.
    float dye=vEdition.z;
    float isPaper=step(vEdition.x,-.01);
    float sticker=smoothstep(.043,.078,vEdition.y)*(1.-smoothstep(.162,.222,vEdition.y));
    float lamination=smoothstep(.462,.896,dye);
    float wear=cos(vEdition.x*75.+vEdition.y*8.75+dye*94.);
    roughnessFactor=mix(mix(.692,.378,lamination),.298,sticker*.87);
    roughnessFactor=mix(roughnessFactor+.009*wear,.814,isPaper);
    float phase=vEdition.x*(132.+dye*127.)+vEdition.y*.66;
    float sig=sin(phase)*.058+sin(phase*2.79)*.026;
    float thread=(1.-smoothstep(.45,3.02,fwidth(phase)));
    float grain=sin(vEdition.x*148.+vEdition.y*510.)*sin(vEdition.y*1087.);
    float readable=1.-smoothstep(.37,3.46,fwidth(vEdition.y)*813.);
    float topEdge=1.-smoothstep(.0,.034,1.-vEdition.y);
    float envelope=.895+.105*smoothstep(.015,.12,vEdition.y);
    float headband=.047*topEdge*step(.035,vEdition.x)*step(vEdition.x,.971);
    float lit=mix(envelope+readable*grain*.049+headband,
                  1.+thread*sig-.125*smoothstep(.287,.886,-vEdition.w),isPaper);
    diffuseColor.rgb*=lit;
   `);
 };
 near.customProgramCacheKey=()=>key+'-edition3';
 let obj=null,lastX=1e5,lastY=1e5,lastZ=1e5,count=0;
 function add(a,b,y,top,col,idx,sign='',depth=.184){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),h=top-y;
  if(length<.018||h<.018)return;
  const choices=bySign[sign],rand=rng(Math.round(73*a[0]+301*a[1]+898*y+idx*163.11));
  const parts=Math.max(1,Math.round(length/(.31+.159*rand())));
  let l=0;
  for(let j=0;j<parts;j++){
   const t=j===parts-1?1:(j+.809+.385*rand())/parts;
   const id=choices?choices[Math.floor(choices.length*rand())]:(Math.floor(15.99*rand())+idx)%16;
   const tile=tiles[id],books=tile.volumes;
   const sectionLength=(t-l)*length,goal=sectionLength/(.873+.174*rand());
   const begin=Math.floor(Math.max(0,books.length*(1-goal)-1)*rand());
   let end=begin;
   while(end<books.length-1&&books[end].right-books[begin].x<goal-.016)end++;
   const left=books[begin].x,width=books[end].right-left;
   const U=tile.uv[0][0],V=tile.uv[0][1],W=tile.uv[1][0]-U,H=tile.uv[3][1]-V;
   const X=U+left*W,R=X+W*width;
   const ax=a[0]+(b[0]-a[0])*l,az=a[1]+(b[1]-a[1])*l,bx=a[0]+(b[0]-a[0])*t,bz=a[1]+(b[1]-a[1])*t;
   const dx=bx-ax,dz=bz-az,nx=-dz/sectionLength,nz=dx/sectionLength;
   const hue=col.clone();
   hue.r*=.865+rand()*.21;hue.g*=.914+rand()*.143;hue.b*=.881+rand()*.241;
   sheet([ax,az],[bx,bz],y,top,'library',hue,[[X,V],[R,V],[R,V+H],[X,V+H]],[.675,.675,1,1]);
   const entries=books.slice(begin,end+1);
   rows.push({ax,az,dx,dz,nx,nz,y,h,depth:Math.min(.184,depth),hue,left,width,U,V,W,H,x:(ax+bx)*.5,z:(az+bz)*.5,entries});
   count+=entries.length;l=t;
  }
 }
 function update(x,y,z){
  if((x-lastX)**2+(y-lastY)**2+(z-lastZ)**2<.21**2)return;
  lastX=x;lastY=y;lastZ=z;
  if(!obj){
   const size=Math.min(count,24576),g=makeProfile(T);
   g.setAttribute('spineWindow',new T.InstancedBufferAttribute(new Float32Array(size*4),4).setUsage(T.DynamicDrawUsage));
   obj=new T.InstancedMesh(g,near,size);obj.frustumCulled=false;obj.visible=false;
   obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
   obj.instanceColor=new T.InstancedBufferAttribute(new Float32Array(size*3),3).setUsage(T.DynamicDrawUsage);
   obj.name='逐册书脊与书口';obj.receiveShadow=true;obj.castShadow=false;group.add(obj);
   obj.userData.total=count;
  }
  let visible=0;
  const windows=obj.geometry.getAttribute('spineWindow'),p=obj.instanceMatrix.array,col=obj.instanceColor.array,u=windows.array;
  for(const s of rows){
   const x0=x-s.x,z0=z-s.z;
   if(Math.abs(y-s.y)>3.1||x0*x0+z0*z0>8.9*8.9||x0*s.nx+z0*s.nz<-.083)continue;
   if(visible+s.entries.length>obj.instanceMatrix.count)break;
   for(const t of s.entries){
    const k=visible*16,r=visible*4,d=visible*3;
    const w=(t.right-t.x)/s.width,start=(t.x-s.left)/s.width;
    const dep=s.depth,front=t.offset*dep*3.07;
    p[k]=s.dx*w;p[k+1]=0;p[k+2]=s.dz*w;p[k+3]=0;
    p[k+4]=0;p[k+5]=t.h*s.h;p[k+6]=0;p[k+7]=0;
    p[k+8]=s.nx*dep;p[k+9]=0;p[k+10]=s.nz*dep;p[k+11]=0;
    p[k+12]=s.ax+s.dx*start+s.nx*front;p[k+13]=s.y;p[k+14]=s.az+s.dz*start+s.nz*front;p[k+15]=1;
    u[r]=s.U+s.W*t.x+.00044;u[r+1]=s.V+.00055;
    u[r+2]=s.W*(t.right-t.x)-.00088;u[r+3]=s.H*t.h-.00117;
    col[d]=s.hue.r*t.coverTint;col[d+1]=s.hue.g*t.coverTint;col[d+2]=s.hue.b*t.coverTint;
    visible++;
   }
  }
  obj.count=visible;obj.visible=visible>0;
  if(visible)for(const attr of [obj.instanceMatrix,obj.instanceColor,windows]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,visible*attr.itemSize);attr.needsUpdate=true;
  }
 }
 return {add,update};
}

