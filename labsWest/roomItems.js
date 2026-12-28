// Meeting room details from the public 308 and 502-3 photographs. All notes,
// role cards, controls and meeting materials are original to this scene.
import {D} from '../src/base.js';
const steel=0x939a9d,ink=0x2a353d,silver=0xbac2c5,white=0xe0e3de;
function paper(J){
 if(J.mat.westPaper)return;
 const T=J.T,canvas=document.createElement('canvas');canvas.width=1024;canvas.height=768;
 const c=canvas.getContext('2d');
 function text(t,x,y,px,col='#284354',font='sans-serif'){
   c.fillStyle=col;c.font='600 '+px+'px '+font;c.fillText(t,x,y)
 }
 // Marker work for the board. The labels match the projection's cosine plot.
 c.save();c.translate(8,6);c.rotate(-.009);c.strokeStyle='#203b51';c.lineWidth=3;c.lineCap='round';
 const line=pts=>{c.beginPath();for(let [x,y]of pts)c.lineTo(x,y);c.stroke()};
 text('周期与节律',78,86,30,'#213b50','serif');
 c.strokeStyle='#8b4355';line([[75,103],[193,100],[244,102]]);
 text('y = cos x',99,173,36,'#284c7f','serif');
 text('T = 2π',129,258,33,'#494f4c','serif');
 c.strokeStyle='#28425b';line([[351,222],[813,219],[894,221],[881,212]]);
 line([[415,361],[414,66],[406,81]]);line([[414,66],[421,80]]);
 c.strokeStyle='#275788';
 line(Array.from({length:183},(_,i)=>[359+i*2.87,221-84*Math.cos((359+i*2.87-414)*Math.PI/149)+1.24*Math.sin(i*.217)]));
 c.strokeStyle='#a04144';c.lineWidth=2;
 for(let i=0;i<10;i++)line([[712,139+i*9],[712,143+i*9]]);
 for(let x of [414,712]){c.beginPath();c.arc(x,137,6.5,0,Math.PI*2);c.stroke()}
 line([[418,112],[442,110],[701,111],[693,105]]);text('2π',548,96,26,'#9b4153','serif');
 text('0',385,247,23);text('π',556,247,24);text('2π',697,247,24);text('x',903,222,23);
 c.restore();
 // Meeting labels use functions, without names from the source event.
 for(let i=0;i<4;i++){
   c.fillStyle='#eea6ad';c.fillRect(i*180,430,180,80);c.textAlign='center';
   text(['主  持','记  录','汇报人','嘉  宾'][i],90+i*180,481,30,'#5a3340','serif')
 }
 c.textAlign='left';
 for(let i=0;i<2;i++){
   c.save();c.translate(i*184,516);c.fillStyle=i?'#efefec':'#f8f8f4';c.fillRect(0,0,178,249);
   text(i?'讨论记录':'会议议程',17,30,16);c.fillStyle='#7c939c';c.fillRect(18,38,140,2);
   for(let j=0;j<11;j++){
     c.fillStyle=i?'#bcc9cb':'#989e9d';c.fillRect(17,58+15*j,i?144:70+((j*23)%72),i?1:2)
   }
   if(!i)text('南方科技大学',18,236,9);
   c.restore()
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 J.mat.westPaper=new T.MeshStandardMaterial({name:'会议纸面和板书',map,roughness:.83,alphaTest:.31});
 J.dynamic.push(map)
}
const uv=(x,y,w,h)=>[(x+1)/1024,1-(y+h-1)/768,(x+w-1)/1024,1-(y+h-1)/768,(x+w-1)/1024,1-(y+1)/768,(x+1)/1024,1-(y+1)/768];
function cable(K,path,r=.0032,color=0x192229){
 const curve=new K.T.CatmullRomCurve3(path.map(q=>new K.T.Vector3(...q)));
 let a=path[0],n=(path.length-1)*3;
 for(let j=1;j<=n;j++){
   const b=curve.getPoint(j/n).toArray();K.beam('inside',a,b,r,color,1,7);a=b
 }
}
export function wireLaptop(J,f,x,y,z,change,blinds){
 const K=J.root,p=(u,h,v)=>f.at(x+u,y+h,z+v);
 const box=(u,h,v,w,t,d,col)=>f.box('inside',x+u,y+h,z+v,w,t,d,col);
 // The adapter is behind the trackpad, with the USB lead going round it.
 box(-.189,.009,.041,.024,.009,.017,steel);
 box(-.213,.009,.041,.036,.013,.021,ink);
 box(-.237,.009,.041,.016,.009,.013,ink);
 box(-.341,.009,.267,.121,.018,.061,0x283035);
 box(-.341,.019,.267,.057,.002,.029,0x9ba6aa);
 cable(K,[p(-.245,.009,.041),p(-.309,.006,.046),p(-.35,.005,.161),p(-.437,.004,.187),p(-.423,.006,.24),p(-.401,.009,.267)]);
 box(-.269,.01,.267,.022,.014,.023,ink);
 if(!blinds){
   cable(K,[p(-.258,.01,.267),p(-.147,.005,.277),p(.103,.006,.243),p(.346,.004,.32),p(.392,.004,.479),
     p(.354,.004,.611),p(.226,.006,.671),p(.149,.01,.744),p(.133,.022,.796),p(.173,.032,-z-.052)]);
   box(.173,.031,-z-.038,.033,.018,.047,0x181f24)
 }else{
   // 502-3 has a wired mouse beside the adapter and a low tabletop outlet.
   cable(K,[p(-.258,.01,.267),p(-.183,.005,.286),p(.084,.004,.256),p(.157,.004,.344),p(.109,.005,.419),p(-.094,.005,.47),p(-.277,.008,.456),p(-.39,.012,.523)]);
   box(-.42,.009,.526,.123,.016,.084,0x444749);
   box(-.39,.016,.523,.027,.013,.036,ink);
   box(-.311,0,-.046,.184,.004,.211,0x36434e);
   K.shape('inside','sphere',p(-.296,.019,-.051),[.068,.038,.096],ink,f.a);
   cable(K,[p(-.296,.022,-.007),p(-.302,.024,.048),p(-.335,.02,.109),p(-.301,.007,.16),p(-.239,.006,.138),p(-.195,.009,.085)],.0019);
   box(-.191,.009,.085,.021,.009,.015,ink);box(-.296,.037,-.03,.006,.005,.018,0x596775)
 }
 K.interact(p(0,.126,.115),'用笔记本切换投影',change,2.18)
}



// Recessed cable hatch and a loose network lead as in the shot down the table.
export function coiledLead(J,t,x,y){
 const K=J.root,p=(u,h,v)=>t.at(x+u,y+h,v);
 t.box('inside',x,y+.813,0,.235,.009,.198,0x252c2f);
 t.box('trim',x,y+.818,0,.219,.003,.186,0x667076);
 t.box('inside',x,y+.82,0,.206,.003,.179,0x3e4549);
 K.shape('inside','cyl1_20',p(-.015,.827,-.003),[.039,.013,.039],0x222a31);
 const points=[p(-.014,.835,-.003),p(.016,.826,.037)];
 for(let i=0;i<44;i++){
   const a=i*.413;
   points.push(p(.093*Math.cos(a)+.011*Math.sin(.23*i),.8245+i*.000395,.076*Math.sin(a)+.009*Math.sin(.168*i)))
 }
 points.push(p(.124,.834,-.006),p(.143,.816,.03),p(.161,.813,.05));
 cable(K,points,.0032,0x2a549e);
 t.box('inside',x+.172,y+.814,.056,.026,.011,.013,0x254575);
 t.box('trim',x+.19,y+.814,.056,.012,.009,.011,0x9eabb2)
}

// Kit.box emits the front quad first. Once its lightmap has been bound, add
// two interior seams. Move those four vertices with the board, keeping their
// lightmap coordinates fixed. The ends of the wall and all other faces stay put.
export function boardShade(K){
 const geo=K.boardWall?.children[0]?.geometry;
 if(!geo?.attributes.westUV)return;
 const {center,width}=K.boardStrip;
 const n=geo.attributes.position.count,newFaces=[
   0,n,n+1,0,n+1,3,
   n,n+2,n+3,n,n+3,n+1,
   n+2,1,2,n+2,2,n+3
 ];
 geo.setIndex([...newFaces,...geo.index.array.slice(6)]);
 const update=(a,d)=>{
   const b=a.array,k=a.itemSize;
   for(let i=0;i<4;i++){
     const t=(center+d+(i<2?-1.54:1.54))/width;
     for(let j=0;j<k;j++)b[(n+i)*k+j]=(1-t)*b[(i%2?3:0)*k+j]+t*b[(i%2?2:1)*k+j]
   }
 };
 for(const [name,a]of Object.entries(geo.attributes)){
   const b=new a.array.constructor((n+4)*a.itemSize);b.set(a.array);
   const dst=new K.T.BufferAttribute(b,a.itemSize,a.normalized);update(dst,0);geo.setAttribute(name,dst)
 }
 K.shiftShade=d=>{
   for(const a of [geo.attributes.position,geo.attributes.uv]){update(a,d);a.needsUpdate=true}
 }
}

// The photographed enamel surface catches the illuminated screen. Reflect
// the view ray into the actual slide rectangle. No second camera or pass.
function reflectedSlide(J,f,x,y,{screen,center,sw,sh}){
 const T=J.T;
 const glass=J.mat.westSheen=new T.MeshBasicMaterial({
   name:'308 · 板面映光',map:J.mat[screen].map,transparent:true,
   depthWrite:false,toneMapped:false,blending:T.AdditiveBlending
 });
 glass.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{
     boardX:{value:new T.Vector3(f.c,0,f.s)},boardZ:{value:new T.Vector3(-f.s,0,f.c)},
     screenOrigin:{value:new T.Vector3(...J.root.world(...center))},screenSize:{value:new T.Vector2(sw,sh)}
   });
   shader.vertexShader='varying vec3 boardAt;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      boardAt=(modelMatrix*vec4(position,1.)).xyz;
   `);
   shader.fragmentShader='varying vec3 boardAt;uniform vec3 boardX,boardZ,screenOrigin;uniform vec2 screenSize;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      vec3 rayB=reflect(normalize(boardAt-cameraPosition),boardZ);
      float xB=dot(rayB,boardX);
      if(xB>=-.0001)discard;
      vec3 atB=boardAt-screenOrigin;
      vec3 hitB=atB-rayB*(dot(atB,boardX)/xB);
      vec2 uvB=vec2(-dot(hitB,boardZ),hitB.y)/screenSize+.5;
      if(any(greaterThan(abs(uvB-.5),vec2(.5))))discard;
      diffuseColor=texture2D(map,uvB,1.35);
      diffuseColor.a=.082+.187*pow(max(0.,1.-abs(dot(rayB,boardZ))),3.);
   `)
 };
 f.side('westSheen',x-1.131,x+1.131,y+.776,y+2.02,.3344)
}

// Preserve the board's original geometry and UVs. A separate pivot follows
// the rolling frame, so that its Rapier shape, handles and surface move as one.
export function rollingBoard(J,f,x,y,scope,draw,projector){
 const K=J.root,T=J.T,board=new T.Group(),pivot=new T.Object3D(),notes=new T.Group();
 K.boardStrip={center:x,width:f.L};
 board.name='308 · 带轮白板';notes.name='308 · 讨论板书';scope.add(board);board.add(pivot,notes);
 K.under(board,()=>{
   draw();
   reflectedSlide(J,f,x,y,projector);
   f.box('rail',x,y+.526,.269,2.15,.031,.025,steel);
   for(let s of [-1,1]){
     const u=x+1.109*s;
     f.box('rail',u,y+1.315,.377,.022,.246,.024,0x566369);
     for(let i of [-1,1])f.box('trim',u,y+1.315+i*.117,.352,.025,.025,.066,steel);
     for(let d of [.104,.444]){
       const axle=x+1.05*s;
       K.beam('trim',f.at(axle-.016,y+.041,d),f.at(axle+.016,y+.041,d),.021,silver,1,12)
     }
   }
   f.box('inside',x-.193,y+.812,.383,.121,.038,.067,0x414954);
   f.box('inside',x-.193,y+.836,.383,.119,.01,.066,0x7d9299)
 });
 paper(J);
 K.under(notes,()=>f.side('westPaper',x-1.017,x+1.016,y+.936,y+1.894,.3354,white,uv(0,0,1024,425)));
 notes.visible=false;
 pivot.position.fromArray(f.at(x,y+.999,.244));pivot.rotation.y=f.a;
 const body={pivot,size:[2.346,1.995,.316],offset:[0,0,0],active:false,parkWhenClosed:true};
 (J.out.kinematics??=[]).push(body);
 let offset=0,goal=0;const travel=1.118;
 const handle=f.at(x-1.109,y+1.316,.39),pen=f.at(x-.59,y+.829,.405);
 const button=(position,label,action)=>{
   const b={pos:K.world(...position),label,action,reach:2.7,mobile:true};
   J.out.interact.push(b);
   return b
 };
 const action=button(handle,()=>goal?'推回白板':'沿墙拉出白板',()=>{
   goal=goal?0:travel;
   return goal?'向右移动白板':'推回原位'
 });
 const marker=button(pen,()=>notes.visible?'擦掉板书':'在白板上画余弦曲线',()=>{
   notes.visible=!notes.visible;return notes.visible?'画出了一个周期的示意图':'板面已擦净'
 });
 J.root.roomMotion.push(dt=>{
   if(goal===offset||dt<=0)return;
   let h=Math.min(Math.abs(goal-offset),Math.min(.065,dt)*.86),next=offset+Math.sign(goal-offset)*h;
   const player=D.player;
   if(player&&!player.fly){
     const at=player.feet;
     if(at.y+1.72>K.elevation+y&&at.y<K.elevation+y+2){
       const dx=at.x-pivot.position.x,dz=at.z-pivot.position.z,u=dx*f.c+dz*f.s,v=dz*f.c-dx*f.s;
       if(Math.abs(v)<.492&&Math.abs(u-next)<1.49&&Math.abs(u-next)<Math.abs(u-offset))return
     }
   }
   offset=Math.abs(next-goal)<.0001?goal:next;
   board.position.set(f.c*offset,0,f.s*offset);body.active=true;K.shiftShade?.(offset);
   for(const [b,v] of [[action,handle],[marker,pen]]){
     b.pos[0]=v[0]+board.position.x;b.pos[2]=v[2]+board.position.z
   }
 })
}

// Five swept blades in the existing floor fan. Only the rotor and knob move.
export function fanMotor(J,scope,P,h,a){
 const T=J.T,K=J.root,carrier=new T.Group(),rotor=new T.Group();
 carrier.name='502-3 · 电扇';rotor.name='五叶转子';scope.add(carrier);carrier.add(rotor);
 carrier.position.fromArray(J.t.v(...P(0,h,-.002)));carrier.rotation.y=J.t.a+a;
 const radius=.196;
 K.under(rotor,()=>{
   for(let i=0;i<5;i++){
     const point=(u,v)=>{
       const arc=(.33+.463*Math.sin(2.8*v))*(u-.5)+.27*v+i*Math.PI*.4;
       const r=.041+(radius-.041)*v-.042*v**5*(u-.5)**2;
       return [r*Math.cos(arc),r*Math.sin(arc),(u-.5)*(.047-.03*v)]
     };
     for(let j=0;j<5;j++)for(let k=0;k<5;k++){
       const l=j/5,r=(j+1)/5,b=k/5,t=(k+1)/5;
       K.face('inside',point(l,b),point(l,t),point(r,t),point(r,b),0xd1e0df)
     }
   }
   K.beam('trim',[0,0,-.029],[0,0,.029],.052,0xaebeb7,1,24)
 });
 const button=P(0,.947,.074),knob=new T.Group();knob.name='风扇档位';
 knob.position.set(0,.947-h,.076);carrier.add(knob);
 K.under(knob,()=>{
   K.beam('trim',[0,0,-.014],[0,0,.017],.035,0x7e8c91,.955,18);
   K.box('inside',0,.018,.018,.006,.021,.004,0xf6e4d0)
 });
 J.shape('inside','box',P(0,.893,0),[.098,.314,.109],0xdfe5e3,a);
 for(let i of [-1,0,1])J.shape('inside','box',P(i*.031,.993-.01*Math.abs(i),.055),[.007,.009,.005],i?0x8a9c9c:0x364851,a);
 K.beam('inside',J.t.v(...P(-.032,.803,.056)),J.t.v(...P(.032,.803,.056)),.0025,0x789194,1,6);
 const rpm=[0,116,194];let mode=0,omega=0;
 J.interact(button,()=>['打开风扇','调到高速','关闭风扇'][mode],()=>{
   mode=(mode+1)%3;knob.rotation.z=(1-mode)*.714;
   return ['风扇已关闭','风扇低速旋转','风扇高速旋转'][mode]
 },2.08);
 knob.rotation.z=.714;
 K.roomMotion.push(dt=>{
   if(!dt||(!mode&&!omega))return;
   const target=rpm[mode]*Math.PI/30,tau=mode ? .354 : .613;
   const decay=Math.exp(-dt/tau),turn=target*dt+(omega-target)*tau*(1-decay);
   omega=target+(omega-target)*decay;
   if(!mode&&omega<.033)omega=0;
   rotor.rotation.z=(rotor.rotation.z-turn)%(Math.PI*2)
 })
}

export function meetingTable(J,t,m,y,run){
 const K=J.root;paper(J);
 const n=Math.floor(run/.95),step=run/n;
 const position=i=>m+step*(i-(n-1)*.5);
 for(const [i,s,role] of [[1,1,1],[2,-1,3],[3,1,2],[4,-1,0],[5,1,3],[6,-1,2],[7,1,1]]){
   const x=position(i),z=.594*s,top=y+.898,bottom=y+.802;
   t.box('inside',x,y+.804,z,.207,.005,.092,0x974654);
   for(let j of [-1,1]){
     const p=(u,v)=>t.at(x+u*j,v?top:bottom,z+(v?0:j*.051));
     K.face('westPaper',p(-.105,0),p(.105,0),p(.105,1),p(-.105,1),0xefdfd8,uv(180*role,430,180,80))
   }
 }
 for(const [i,s]of [[0,1],[2,-1],[6,1],[8,-1],[5,-1],[2,1]]){
   const X=position(i)+(i===5?-.253:.253),Z=.973*s;
   t.box('inside',X,y+.804,Z,.224,.008,.285,0xe2dfd2);
   for(let k=0;k<2;k++){
     const a=(i%3-1)*.071+(k ? .144 : 0),cos=Math.cos(a),sin=Math.sin(a);
     const p=(u,v)=>t.at(X+u*cos+v*sin+.019*k,y+.809+.0012*k,Z+v*cos-u*sin);
     K.face('westPaper',p(-.105,.141),p(.105,.141),p(.105,-.141),p(-.105,-.141),white,uv(184*((k+i)%2),516,178,249))
   }
   K.beam('inside',t.at(X+.061,y+.816,Z-.081),t.at(X+.074,y+.816,Z+.056),.0044,0x355270,1,9);
   K.beam('trim',t.at(X+.074,y+.816,Z+.056),t.at(X+.075,y+.816,Z+.069),.0041,silver,.173,9)
 }
 t.box('inside',m+.22,y+.847,.154,.215,.098,.119,0x2f567a);
 t.box('trim',m+.22,y+.897,.154,.129,.004,.028,0xb7ced2);
 for(let i=0;i<4;i++){
   const p=(u,v)=>t.at(m+.166+.0265*u,y+.899+.061*v,.154+.007*(u%2)+.016*v*Math.sin(1.1*u));
   K.face('trim',p(i,0),p(i+1,0),p(i+1,1),p(i,1),0xe6e9e9)
 }
 // Added to the existing pickup group after standard books are assembled.
 K.westFolder={pos:K.world(...t.at(position(6),y+.822,-1.024)),yaw:t.a+Math.PI-.041}
}

export function folder(K){
 if(!K.westFolder)return;
 const {pos,yaw}=K.westFolder,mesh=new K.T.Group();
 mesh.position.fromArray(pos);mesh.rotation.y=yaw;mesh.name='台州楼 · 会议资料夹';K.out.loose.add(mesh);
 const w=.239,d=.319,h=.022;
 K.under(mesh,()=>{
   K.box('inside',0,0,0,w-.008,h-.004,d-.012,0xdad9cc);
   for(const side of [-1,1])K.box('trim',0,side*.01,0,w,.002,d,0x406582);
   K.box('inside',-.117,0,0,.007,h,d,0x263f53);
   K.face('westPaper',[-.102,.0119,.141],[.101,.0119,.141],[.101,.0119,-.141],[-.102,.0119,-.141],white,uv(0,516,178,249));
   K.box('trim',0,.014,-.135,.076,.006,.018,steel)
 });
 K.out.toys.push({mesh,pos,yaw,size:[w,h,d],name:'会议资料夹',label:'拿起会议资料夹',radius:.151,mass:.297,friction:.695,bounce:.032,drag:.164})
}
