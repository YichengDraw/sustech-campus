import {readingLight,readingSurface as litSurface,worktop} from './desk-material.js';
import {attachLibrarySeats} from './seat-reading.js';
import {pageReach} from './turning-hand.js';
// A standing reading desk shared by the two libraries. Dimensions in metres.
// The visitor brings a physical copy from the display, rests it on the hinged
// board, opens it and turns through three original illustrated spreads.
import {D} from '../src/base.js';
import {editions} from './binding.js';
import {printFolio,pageRect,PAGE_W,PAGE_H} from './fieldnotes.js';

const PI=Math.PI, TAU=PI*2;
const cloth='#194d45',brass='#c5a36b',walnut='#88603f',bone='#e8d6aa';
const top=1.006,depth=.354,hinge=.216,pad=top+.013,leaf=.01635,cover=.00284;
const posZ=hinge-depth/2,bookZ=posZ+.003,bookX=.1017,rise=.294;
const limit=v=>Math.min(1,Math.max(0,v)),ease=q=>{const u=limit(q);return u*u*u*(10+u*(6*u-15))};
const localBooks=new WeakMap();
const title=o=>o?.reading?.title;
const chinese='"Noto Serif CJK SC","Songti SC","STSong","Noto Sans CJK SC",serif';
const sans='"Noto Sans CJK SC","Microsoft YaHei",sans-serif';

function matDesign(canvas,name){
 const c=canvas(1536,1080);if(!c)return;
 c.fillStyle=cloth;c.fillRect(0,0,1536,1080);
 let seed=428;
 const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)>>>0)/4294967296;
 for(let k=0;k<31740;k++){
  const x=rng()*1536,y=rng()*1080;
  c.fillStyle=k%3?'#d1c5a111':'#152d3578';c.fillRect(x,y,rng()*5+.5,rng()*1.6+.4);
 }
 c.lineWidth=4;c.strokeStyle='#936f3b';c.strokeRect(11,11,1514,1058);
 c.strokeStyle='#dcb677';c.lineWidth=2;
 c.strokeRect(16,16,1504,1048);c.setLineDash([7,5]);c.strokeRect(32,32,1472,1016);
 c.setLineDash([]);c.strokeStyle='#e0c27d69';c.lineWidth=2.5;
 const x=768,y=119,w=626,h=852;
 for(const v of [0,w])for(const u of [0,h]){
   c.beginPath();c.moveTo(x+v,y+u+(u?-59:59));c.lineTo(x+v,y+u);c.lineTo(x+v+(v?-59:59),y+u);c.stroke();
 }
 c.fillStyle='#dbc390';c.font='500 48px '+chinese;c.textAlign='center';c.fillText('图 书 放 置 区',x+w/2,544);
 c.font='23px Georgia,serif';c.fillText('P L A C E    O N E    B O O K',x+w/2,612);
 c.fillStyle='#e4c68e';c.font='600 65px '+chinese;c.fillText('读 书 札 记',393,548);
 c.font='500 34px '+sans;c.fillStyle='#f1d8a5';c.fillText(name+'图书馆',393,628);
 c.font='23px Georgia,serif';c.fillText('R E A D I N G     T A B L E',393,918);
 c.strokeStyle='#d29c56aa';c.lineWidth=2.15;
 for(let k=0;k<75;k++){
  const a=k/75*TAU;c.beginPath();
  c.ellipse(393+64*Math.cos(a),329+54*Math.sin(a),56,31,a*2,0,TAU);c.stroke();
 }
 c.fillStyle='#1429206d';for(let j=0;j<106;j++)c.fillRect(753+rng()*8,49+rng()*957,1+rng()*2,rng()*56);
 return c;
}

function tabDesign(canvas){
 const c=canvas(1040,200);if(!c)return;
 c.fillStyle='#332c24';c.fillRect(0,0,1040,200);
 c.fillStyle='#e5c08a';c.fillRect(18,14,1004,3);c.fillRect(18,181,1004,3);
 c.font='600 57px '+chinese;c.textAlign='center';c.fillText('取一本书，平放到右侧',520,94);
 c.font='500 40px '+sans;c.fillStyle='#f3dcaf';c.fillText('翻开封面   ·   左右翻页   ·   合书取走',520,158);
 return c;
}

function addMesh(T,group,geometry,material,name,x=0,y=0,z=0){
 const o=new T.Mesh(geometry,material);o.position.set(x,y,z);group.add(o);
 o.name=name;o.receiveShadow=true;return o;
}
const vec=(T,a)=>new T.Vector3(...a);

function cradleShape(ctx,x,y,z,yaw){
 const {T,local,world,box,bar,stamp,shadow,collider,materials,canvas,map,group,name}=ctx;
 const base=new T.Group();base.name=name+'图书馆 · 图文阅读桌';base.position.set(x,y,z);base.rotation.y=yaw;group.add(base);
 const pt=(u,h,v)=>{const [i,j]=local(x,z,yaw,u,v);return [i,h+y,j]};
 const W=(...a)=>world(pt(...a));
 const b=(u,h,v,w,H,d,k,c,solid=false,pitch=0)=>box(...pt(u,h,v),w,H,d,k,c,yaw,solid,pitch);
 const rod=(a,b,r,c=brass)=>bar(pt(...a),pt(...b),r,'metal',c,14);
 const cyl=(u,h,v,r,H,k,c,N=24)=>stamp('cyl'+N,k,c,...pt(u,h,v),r,H,r,yaw);
 const south=C=>{const s=W(...C);return vec(T,s)};
 const emitter=south([-.163,1.58,-.233]);
 const G=(D,M,k,u,h,v)=>addMesh(T,base,D,M,k,u,h,v);
 // Walnut veneer and two narrow brass bands around the table edge.
 for(const dir of [-1,1]){
   const X=dir*.507;
   b(X,.484,-.074,.091,.918,.45,'oak',walnut,true);
   b(X,.045,-.042,.121,.052,.587,'metal','#49473a',true);
   b(X,.081,-.047,.125,.016,.511,'metal',brass);
   for(const s of [-1,1])cyl(X,.013,-.042+.249*s,.042,.026,'inside','#2e302c',12);
   b(dir*.46,.538,-.153,.012,.742,.011,'metal',brass);
 }
 b(0,.512,-.194,.989,.337,.032,'oak','#6b4b32',true);
 b(0,.272,-.187,.988,.034,.047,'metal','#90765a',true);
 b(0,.917,-.079,1.043,.091,.46,'oak','#836146');
 b(0,.965,-.008,1.166,.044,.68,'metal','#62492c');
 b(0,top-.049,0,1.168,.038,.69,'inside','#7c5636');
 // Extend the maple worktop 3 mm beyond its bullnose.
 worktop(ctx,emitter,G,top);
 b(0,top-.028,0,1.185,.004,.699,'metal',brass);
 collider(...pt(0,top-.034,0),1.183,.068,.696,yaw);
 rod([-.579,top-.007,.349],[.579,top-.007,.349],.0049,'#90603c');
 shadow(...pt(0,.001,0),1.694,1.24,yaw);
 // A shade offset to the rear leaves space for the raised cover.
 cyl(-.459,top+.009,-.197,.103,.019,'metal','#29372f');
 cyl(-.459,top+.022,-.197,.097,.009,'metal',brass);
 cyl(-.459,top+.029,-.197,.082,.007,'metal','#3e4540');
 for(let k=0;k<2;k++){
  const d=.012*(k-.5);
  rod([-.459+d,top+.035,-.192],[-.459+d,1.512,-.201],.0055,'#493832');
  rod([-.459+d,1.512,-.201],[-.207+d,1.633,-.231],.0055,'#4b4941');
 }
 for(const [u,h,v]of [[-.459,1.511,-.201],[-.207,1.633,-.231]]){
   cyl(u,h,v,.024,.038,'metal',brass);
   cyl(u,h+.021,v,.012,.007,'metal','#51473c');
 }
 for(let j=0;j<6;j++)b(-.156,1.614+.018*Math.cos(j*PI/5),-.230+.031*(j/5-.5),.461,.012,.053,'metal',j===0?brass:'#34443f');
 b(-.156,1.614,-.234,.47,.052,.111,'metal','#34443f');
 for(const s of [-1,1]){
   b(-.156+s*.234,1.612,-.234,.01,.051,.113,'metal',brass);
   b(-.156,1.592,-.234+s*.054,.463,.008,.006,'metal',brass);
 }
 collider(...pt(-.156,1.614,-.234),.469,.051,.11,yaw);
 collider(...pt(-.459,1.279,-.195),.032,.49,.035,yaw);
 const led=litSurface(ctx,emitter,{},'led');
 G(new T.BoxGeometry(.453,.006,.084),led,'暖光灯罩',-.156,1.586,-.234);
 for(let j=0;j<10;j++)b(-.363+j*.046,1.641,-.234,.022,.002,.005,'inside','#242826');
 cyl(-.472,top+.008,.093,.047,.016,'metal','#233732');
 cyl(-.472,top+.017,.093,.042,.006,'metal',brass);
 const metal=new T.MeshStandardMaterial({metalness:.42,roughness:.434,color:'#e2bc78'});
 ctx.lightMaterial(metal,'metal',.27,.39);materials.add(metal);
 const button=G(new T.CylinderGeometry(.026,.029,.019,24),metal,'灯光按钮',-.472,top+.029,.093);
 // A freestanding brass inscribed plate lies behind the spine.
 b(.35,top+.012,-.263,.419,.021,.132,'metal','#826740');
 b(.35,top+.072,-.265,.407,.087,.009,'metal',brass,false,-.286);
 const tab=G(new T.PlaneGeometry(.392,.075),litSurface(ctx,emitter,{map:map(tabDesign(canvas))}),'说明铭牌',.35,top+.074,-.259);
 tab.rotation.x=-.286;
 collider(...pt(.35,top+.064,-.264),.41,.112,.044,yaw);
 // Pen well. Contact shadows below the cast base and small pencil cup.
 cyl(.464,top+.004,.093,.059,.01,'metal','#926438');
 cyl(.464,top+.062,.093,.054,.108,'metal','#42665b');
 cyl(.464,top+.118,.093,.055,.007,'metal',brass);
 cyl(.464,top+.122,.093,.05,.003,'inside','#243730');
 collider(...pt(.464,top+.059,.093),.106,.122,.106,yaw);
 for(let j=0;j<6;j++){
   const a=j*TAU/6,s=j%2?.25:.193,sx=Math.sin(a),sz=Math.cos(a);
   const P=(r,h)=>pt(.464+sx*r,top+h,.093+sz*r);
   bar(P(.034,.103),P(.052,s),.0045,'inside',['#8a1e17','#23342c','#e6d3af','#ca9629','#1a353e','#9c3424'][j],6);
   bar(P(.052,s),P(.053,s+.006),.0047,'metal',brass,7);
   bar(P(.053,s+.006),P(.055,s+.014),.0042,'inside','#c67a6a',7);
 }

 const carriage=new T.Group();carriage.name='枢轴 · 阅读托板';base.add(carriage);carriage.position.set(0,pad,hinge);
 const bronze=metal.clone();bronze.color.set('#8c6b46');bronze.onBeforeCompile=metal.onBeforeCompile;bronze.customProgramCacheKey=metal.customProgramCacheKey;materials.add(bronze);
 addMesh(T,carriage,new T.BoxGeometry(.511,.012,depth),bronze,'黄铜边框',0,-.0064,-depth*.5);
 const mat=litSurface(ctx,emitter,{map:map(matDesign(canvas,name)),roughness:.65},'pad');
 const clothPlane=addMesh(T,carriage,new T.PlaneGeometry(.503,depth-.004),mat,'布面书托',0,0,-depth*.5);
 clothPlane.rotation.x=-PI*.5;
 for(const side of [-1,1]){
   rod([side*.217,pad-.006,hinge],[side*.269,pad-.006,hinge],.0075);
   addMesh(T,carriage,new T.BoxGeometry(.026,.012,.0065),bronze,'止口',side*.178,.005,-.021);
 }
 const straps=[];
 for(const s of [-1,1]){
   const hold=G(new T.CylinderGeometry(.0047,.0055,1,12),bronze,'活动支架',0,0,0);
   const pin=G(new T.CylinderGeometry(.006,.007,1,12),metal,'伸缩杆',0,0,0);
   straps.push([hold,pin,s]);
 }
 return {W,base,button,carriage,bronze,emitter,pt,tilt(angle){
    carriage.rotation.x=angle;ctx.angle.value=angle;
    for(const [hold,pin,s]of straps){
      const r=.264;
      const lower=vec(T,[.221*s,top+.002,-.246]),upper=vec(T,[.221*s,pad+r*Math.sin(angle)-.008,hinge-r*Math.cos(angle)]);
      const axis=upper.clone().sub(lower),L=axis.length();axis.normalize();
      for(const [o,v,w]of [[hold,0,.61],[pin,.61,1]]){
        o.position.copy(lower).lerp(upper,(v+w)*.5);o.scale.y=L*(w-v);o.quaternion.setFromUnitVectors(vec(T,[0,1,0]),axis);
      }
    }
 }};
}

// Lower cover (right) and upper cover (left while unfolded) share the same
// image as the handheld copy. The two halves pivot about the linen hinge.
function bindingHalf(ctx,side){
 const {T,bindery}=ctx;
 const g=new T.BufferGeometry(),obj=new T.Mesh(g,bindery.mat);
 obj.name=side<0?'前封 · 折页书板':'后封 · 内页纸口';obj.receiveShadow=true;
 const p=[],uv=[],k=[],cs=[];let plate;
 const band=(a,b,d,e,map,shade='#ffffff')=>{
  const i=p.length/3,tint=new T.Color(shade);
  for(const [j,v] of [a,b,d,e].entries()){p.push(...v);uv.push(...map[j]);cs.push(...tint.toArray())}
  k.push(i,i+1,i+2,i,i+2,i+3);
 };
 function reset(I,issue){
   p.length=uv.length=k.length=cs.length=0;
   const tint=(issue?.meta||editions[I])[3];plate=issue?.faces||bindery.uv[I];
   obj.material=issue?.material||bindery.mat;
   const x0=side>0?.2039:-.0002,x1=side>0?.0002:-.2039;
   const lo=-leaf,hi=lo+cover,z=.1385;
   band([x0,lo,z],[x1,lo,z],[x1,lo,-z],[x0,lo,-z],side>0?plate.back:plate.face);
   band([x1,hi,z],[x0,hi,z],[x0,hi,-z],[x1,hi,-z],plate.solid,tint);
   for(const s of [-1,1]){
    const a=s>0?x1:x0,b=s>0?x0:x1,h=z*s;
    band([a,lo,h],[b,lo,h],[b,hi,h],[a,hi,h],plate.solid,tint);
   }
   const sidePanel=(x,dir,H,b,t,map,col)=>{
    band([x,b,H*dir],[x,b,-H*dir],[x,t,-H*dir],[x,t,H*dir],map,col);
   };
   sidePanel(.2039*side,side,z,lo,hi,plate.solid,tint);
   sidePanel(.0002*side,-side,z,lo,-.00012,plate.spine);
   const textEdge=.2009*side,H=.1358;
   sidePanel(textEdge,side,H,hi,-.00003,plate.paper);
   for(const sign of [-1,1]){
    const front=(m,n,patch,color)=>{
      const a=sign>0?m:n,b=sign>0?n:m,Z=H*sign;
      band([a,hi,Z],[b,hi,Z],[b,0,Z],[a,0,Z],patch,color);
    };
    front(Math.min(textEdge,0),Math.max(textEdge,0),plate.paper);
    const l=Math.min(.001*side,.008*side),r=Math.max(.001*side,.008*side);
    const a=sign>0?l:r,b=sign>0?r:l;
    band([a,hi,H*sign*1.006],[b,hi,H*sign*1.006],[b,-.00015,H*sign*1.006],[a,-.00015,H*sign*1.006],plate.head);
   }
   // Reuse the same buffers when another visitor opens a different book.
   if(!g.index){
    g.setIndex(k.slice());
    for(const [a,list,d]of [['position',p,3],['uv',uv,2],['color',cs,3]])g.setAttribute(a,new T.Float32BufferAttribute(list,d));
    g.computeVertexNormals();g.computeBoundingSphere();
   }else{
    g.attributes.uv.array.set(uv);g.attributes.uv.needsUpdate=true;
    g.attributes.color.array.set(cs);g.attributes.color.needsUpdate=true;
   }
 }
 return {obj,reset};
}

// Distance s is developed paper length, not projected width. Integrating the
// varying tangent keeps the moving edge attached and preserves strip length.
function paperSheet(ctx,material,side,back=false){
 const {T}=ctx,m=40,n=16,st=(m+1)*(n+1),g=new T.BufferGeometry();
 const pos=new T.BufferAttribute(new Float32Array(st*3),3);
 const uv=new T.BufferAttribute(new Float32Array(st*2),2);
 const color=new T.BufferAttribute(new Float32Array(st*3),3);
 const index=[];
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
  const a=j*(m+1)+i,b=a+1,d=a+m+1,e=d+1;
  if((side>0)!==back)index.push(a,b,d,b,e,d);
  else index.push(a,d,b,b,d,e);
 }
 g.setAttribute('position',pos);g.setAttribute('uv',uv);g.setAttribute('color',color);g.setIndex(index);
 const mesh=new T.Mesh(g,material);mesh.receiveShadow=true;
 mesh.name=side<0?'图版':back?'纸背':'正文';mesh.frustumCulled=false;
 let textureKey=-1;
 function print(spread,face){
   const key=spread*2+(face>0?1:0);
   if(key===textureKey)return;
   textureKey=key;
   const [A,B,C]=pageRect(spread,face,face<0);
   for(let j=0;j<=n;j++)for(let i=0;i<=m;i++)uv.setXY(j*(m+1)+i,A[0]+(B[0]-A[0])*i/m,B[1]+(C[1]-B[1])*j/n);
   uv.needsUpdate=true;
 }
 const W=.20068,H=.13568;
 const ridge=s=>.0059*Math.sin(PI*Math.min(1,s/.32))*Math.exp(-s*5.4);
 const ripple=(s,t)=>.00021*Math.sin(s*17.523+t*8.2)*Math.sin(s*PI);
 // Turning-sheet geometry is sampled above the open page blocks. The top
 // margin follows slightly later than the outer corner being lifted.
 function turn(phase){
   const bend=Math.sin(phase*PI),alpha=phase*PI;
   for(let j=0;j<=n;j++){
    const t=j/n,z=H*(1-2*t),k0=j*(m+1);
    let x=0,h=0;
    for(let i=0;i<=m;i++){
     const s=i/m;
     if(i){
       const u=s-.5/m;
       const a=alpha+bend*(.63*Math.cos(PI*u)-.204*(t-.5)*(.5+1.5*u)-.043);
       x+=Math.cos(a)*W/m;h+=Math.sin(a)*W/m;
     }
     const shift=back?-.00009:.00009;
     const q=s*(1-s),u=.0024*4*q*bend*Math.cos(t*PI);
     const Y=Math.max(.00094,h+ridge(s)+ripple(s,t)+.00095+u);
     pos.setXYZ(k0+i,x-shift*Math.sin(alpha),Y+shift*Math.cos(alpha),z+.00097*q*bend);
     const a=.793+.19*(1-Math.exp(-s*30))+.051*bend;
     color.setXYZ(k0+i,a,a,a);
    }
   }
   pos.needsUpdate=color.needsUpdate=true;g.computeVertexNormals();
 }
 function flat(open=1,phase=-1){
   const cast=phase>0&&phase<1,alpha=PI*phase;
   const projected=cast?Math.cos(alpha)*side:0,degree=cast?Math.sin(alpha):0;
   for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
     const s=i/m,t=j/n,k=j*(m+1)+i;
     pos.setXYZ(k,side*W*s,-.00006+(.00042+ridge(s)+ripple(s,t))*open,H*(1-2*t));
     let occlusion=0;
     if(cast){
      const edge=projected+.065*degree*side+.108*(t-.5)*degree;
      occlusion=(.085+.49*(1-degree))*limit((edge-s)/(.015+.25*degree)+.45)*ease(Math.min(phase,1-phase)*16);
     }
     const shade=(.613+.387*(1-Math.exp(-s*31)))*(.981+.019*Math.cos(t*PI))*(1-occlusion);
     color.setXYZ(k,shade,shade,shade);
   }
   pos.needsUpdate=color.needsUpdate=true;g.computeVertexNormals();
 }
 return {mesh,print,turn,flat};
}

function atlasSurface(ctx){
 const {canvas,map}=ctx;
 let image=null,texture=null,index=-1;
 return {bind(i,issue){
   if(i===index)return texture;
   if(!image)image=canvas(PAGE_W*3,PAGE_H*2);
   index=i;if(!image)return;
   if(issue)issue.print(image);else printFolio(image,i);
   if(!texture){texture=map(image);texture.anisotropy=8}
   texture.needsUpdate=true;
   return texture;
 }};
}

function buildBook(ctx,table,index,issue){
 const {T,bindery}=ctx,{emitter,carriage}=table;
 const guide=atlasSurface(ctx);
 const mat=litSurface(ctx,emitter,{map:guide.bind(index,issue),roughness:.831,vertexColors:true});
 const root=new T.Group();root.name='展开阅读 · 两面印刷';root.position.set(0,leaf+.00076,bookZ-hinge);
 carriage.add(root);
 const left=bindingHalf(ctx,-1),right=bindingHalf(ctx,1);
 const L=paperSheet(ctx,mat,-1),R=paperSheet(ctx,mat,1),front=paperSheet(ctx,mat,1),back=paperSheet(ctx,mat,1,true);
 left.obj.add(L.mesh);right.obj.add(R.mesh);
 root.add(right.obj,left.obj,front.mesh,back.mesh);
 const spineMat=new T.MeshStandardMaterial({roughness:.74,color:(issue?.meta||editions[index])[3]});
 ctx.lightMaterial(spineMat,'inside',.21,.349);ctx.materials.add(spineMat);
 const binding=addMesh(T,root,new T.CylinderGeometry(.003,.003,.277,16),spineMat,'穿线脊',-.001,0,0);
 binding.rotation.x=PI*.5;
 const book={root,left,right,L,R,front,back};
 function reset(i,issue){
   index=i;
   root.visible=true;
   const meta=issue?.meta||editions[i];
   root.name=(issue?'馆内合订本 · ':'读书札记 · ')+meta[0];mat.map=guide.bind(i,issue);
   left.reset(i,issue);right.reset(i,issue);spineMat.color.set(meta[3]);
   ctx.data.sheets=3;
 }
 function pose(openness,current,next,progress){
   const flying=current!==next;
   left.obj.rotation.z=-PI*(1-openness);
   binding.scale.x=1-.44*openness;
   binding.position.y=-(leaf-.003)*openness;
   const phase=flying?(next>current?progress:1-progress):-1;
   L.print(Math.min(current,next),-1);R.print(Math.max(current,next),1);
   L.flat(openness,phase);R.flat(openness,phase);
   front.mesh.visible=back.mesh.visible=flying;
   if(flying){
    front.print(Math.min(current,next),1);back.print(Math.max(current,next),-1);
    front.turn(phase);back.turn(phase);
   }
 }
 return Object.assign(book,{reset,pose});
}

// The support and the two stacks have their own narrow contact surfaces.
// While the binding is open, the original movable body is parked. A closed
// book returns to the same body and keeps its barcode and borrowing status.
function contacts(ctx,table,deskAngle){
 const {T,colliders}=ctx,{W,carriage}=table;
 const make=(u,h,v,size,active)=>{
    const row={center:W(u,h,v),size,yaw:deskAngle,track:true,active,readingSupport:true};
    colliders.push(row);return row;
 };
 const rest=make(0,pad-.006,posZ,[.509,.012,depth],true);
 const left=make(-bookX,pad+.008,bookZ,[.202,.0161,.277],false);
 const right=make(bookX,pad+.008,bookZ,[.202,.0161,.277],false);
 const at=new T.Vector3(),rot=new T.Quaternion();
 function set(row,obj,u,h,v){
   if(!row.col)return;
   obj.updateWorldMatrix(true,false);
   at.set(u,h,v).applyMatrix4(obj.matrixWorld);obj.getWorldQuaternion(rot);
   row.col.setTranslation(at);row.col.setRotation(rot);
   row.col.setEnabled(true);row.active=true;
 }
 const off=row=>{
   if(!row.active)return;
   row.col?.setEnabled(false);row.active=false;
 };
 return (book)=>{
   set(rest,carriage,0,-.006,-depth/2);
   if(book){
     set(left,book.left.obj,-bookX,-.00805,0);
     set(right,book.right.obj,bookX,-.00805,0);
   }else{off(left);off(right)}
 };
}

function bindBook(o,desk){
 let tables=localBooks.get(o);
 if(!tables){
   tables=[];
   localBooks.set(o,tables);
   const kick=o.kick,support=o.supportTarget;
   o.kick=(p,tell)=>{
     for(const d of tables)if(d.ready(o)&&d.pending!==o){
       const reply=d.open(o,p);tell?.(reply);return;
     }
     if(kick)kick(p,tell);else p.pick(o);
   };
   o.supportTarget=(eye,look)=>{
     const b=support?.(eye,look);
     if(b)return b;
     for(const d of tables){const a=d.support(eye,look);if(a)return a}
   };
 }
 if(!tables.includes(desk))tables.push(desk);
}

// Parent groups may have a campus yaw of their own. All interactions use
// world positions from W, and the book geometry itself remains local.
export function addReadingDesk(parts,name,x,y,z,yaw=0){
 const {T,interact,toys}=parts;
 const data={name,phase:'idle',age:0,lit:true,current:0,next:0,item:null,pending:null,waiting:null};
 const ctx={...parts,name,data,...readingLight(T)},knob=ctx.knob;
 attachLibrarySeats(ctx,buildBook);
 const table=cradleShape(ctx,x,y,z,yaw),{W,base}=table;
 const reach=pageReach(T,ctx,W);
 const [X,Y,Z]=W(0,pad,0),along=W(0,pad,1),s=along[0]-X,c=along[2]-Z;
 const orientation=Math.atan2(s,c);
 const rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),orientation);
 const zero=new T.Vector3(),target=vec(T,W(bookX,pad+.01725,bookZ));
 const contact=contacts(ctx,table,orientation);
 const raw=({x,y,z})=>[c*(x-X)-s*(z-Z),y-Y,s*(x-X)+c*(z-Z)];
 const normal=(q)=>1-2*(q.x*q.x+q.z*q.z);
 const level=(p)=>Math.abs(p.y-Y-.0165)<.007;
 const front=p=>{
   if(!p?.feet)return false;
   const [u,h,v]=raw(p.feet);
   return v>.382&&v<1.29&&Math.abs(u)<.754&&Math.abs(h+pad)<.397;
 };
 const acceptable=o=>o.reading&&Number.isInteger(o.reading.index)&&(o.issue?.meta||editions[o.reading.index])?.[0]===title(o);
 const readable=o=>{
    if(!o.body?.isEnabled()||o.enabled===false||!acceptable(o))return false;
    const at=o.body.translation(),[u,h,v]=raw(at);
    if(!level(at)||Math.abs(u-bookX)>.136||Math.abs(v-bookZ)>.102)return false;
    const q=o.body.rotation(),w=o.body.angvel(),speed=o.body.linvel();
    return normal(q)>.985&&Math.hypot(speed.x,speed.y,speed.z)<.076&&Math.hypot(w.x,w.y,w.z)<.36;
 };
 data.W=W;data.point=target.toArray();data.pad=pad;data.location=base;
 data.ready=o=>data.phase==='idle'&&o===data.waiting&&readable(o);
 data.support=(eye,look)=>{
   if(data.phase!=='idle'||data.waiting)return;
   const [u,h,v]=raw(eye);
   if(h>.967||h<.339||Math.abs(u)>.335||v<.488||v>.934||s*look.x+c*look.z>-.29)return;
   return data.point;
 };
 let volume,from,orientation0,bookLabel,elapsed=0,offsite=0;
 const mess='带一本展架上的书来，面向桌前按 G 放下，等书放稳后按 E 翻开。';
 function undoLabel(){
   const o=data.waiting;
   if(o?.label?.startsWith('翻开《'))o.label=bookLabel;
   data.waiting=null;
 }
 function enable(o){
   o.enabled=true;o.mesh.visible=true;o.reading.open=false;
   o.mesh.position.copy(target);o.mesh.quaternion.copy(rot);
   if(o.shadow)o.shadow.visible=true;
   const b=o.body;
   b.setTranslation(target,true);b.setRotation(rot,true);
   b.setLinvel(zero,true);b.setAngvel(zero,true);b.setEnabled(true);o.last?.copy(target);
   o.label=o.reading.borrowed?'拿走已借的'+o.mesh.name:'拿起'+o.mesh.name;
   data.pending=o;
 }
 function set(phase){
   data.phase=phase;data.age=0;
 }
 function finish(){
   const o=data.item;
   volume.root.visible=false;
   table.tilt(0);contact(null);enable(o);
   data.item=null;data.current=data.next=0;
   set('idle');
 }
 function open(o,p){
   if(!front(p))return '请站到阅读桌正面。';
   if(!readable(o))return '把书平放在右侧的金色角标内，稍等它放稳。';
   if(data.item)return '请先合上当前的书。';
   if(!o.col)return '书托正在准备。';
   // Leave room for the front cover and reject a second copy on top.
   for(const U of [-.103,.103]){
     const location=vec(T,W(U,pad+.024,bookZ));
     const w=p.world;
     if(w.world.intersectionWithShape(location,rot,o.col.shape,undefined,undefined,o.col,w.player))
       return '托板上还有物件，请先腾出翻页空间。';
   }
   undoLabel();data.pending=null;
   data.item=o;data.current=data.next=0;
   if(!volume)volume=buildBook(ctx,table,o.reading.index,o.issue);
   volume.reset(o.reading.index,o.issue);volume.root.visible=false;
   volume.pose(0,0,0,0);
   from=o.mesh.position.clone();orientation0=o.mesh.quaternion.clone();
   if(o.shadow)o.shadow.visible=false;
   o.reading.open=true;o.enabled=false;o.body.setEnabled(false);
   reach.begin(p);offsite=0;set('align');
   return '《'+title(o)+(o.issue?'》馆内合订本':'》读书札记')+' · 对准左右页按 E 翻页，滚轮放大，Z 恢复。';
 }
 data.open=open;
 const shown=()=>data.phase==='reading';
 function turn(dir,p){
   if(!shown())return '正在翻页。';
   const goal=data.current+dir;
   if(goal<0||goal>=3)return close(p);
   reach.begin(p);
   data.next=goal;set('turn');
   return '《'+title(data.item)+'》 · 第 '+(goal+1)+' 组，共 3 组';
 }
 function close(p){
   if(!shown())return '正在整理书页。';
   reach.begin(p);set('close');return '合上《'+title(data.item)+'》，稍后按 E 取走。';
 }
 const guide=(key,p,label,when,action,reach=1.49)=>{
   interact.push({label,pos:p,reach,when,action,readingDesk:data,key});
 };
 const pagePoint=u=>W(u,pad+leaf+(hinge-bookZ)*Math.sin(rise),hinge+(bookZ-hinge)*Math.cos(rise));
 guide('previous',pagePoint(-.114),()=>data.current?'翻回上一页':'合上书',p=>shown()&&front(p),p=>turn(-1,p));
 guide('next',pagePoint(.114),()=>data.current<2?'翻到下一页':'合上书',p=>shown()&&front(p),p=>turn(1,p));
 guide('close',W(0,pad,.262),'合书取阅',p=>shown()&&front(p),close);
 guide('reopen',W(-.124,pad,bookZ),'重新翻阅',p=>!!data.pending&&data.waiting===data.pending&&front(p),p=>open(data.pending,p));
 guide('help',W(.35,top+.077,-.248),'查看阅读桌用法',p=>!data.item&&front(p),()=>mess,1.696);
 guide('lamp',W(-.472,top+.033,.093),()=>data.lit?'关掉阅读灯':'打开阅读灯',p=>front(p),()=>{
    data.lit=!data.lit;elapsed=0;return data.lit?'阅读灯已打开。':'阅读灯已熄灭。';
 });
 function board(openness,angle,turn){
   ctx.openAmount.value=openness;
   table.tilt(angle);volume.pose(openness,data.current,data.next,turn);contact(volume);
 }
 let seen=0,pool;
 table.tilt(0);
 data.update=(dt,camera)=>{
   const v=camera?.position;
   if(!v||!Number.isFinite(dt))return;
   const near=Math.abs(v.y-Y)<3.4&&Math.hypot(v.x-X,v.z-Z)<4.2;
   if(!near&&!data.item&&!data.waiting&&elapsed>.38)return;
   if(elapsed<=.38){
     elapsed+=dt;knob.value+=(Number(data.lit)-knob.value)*(1-Math.exp(-dt*39));
     table.button.position.y=top+.029-.007*Math.sin(PI*limit(elapsed/.163));
   }
   if(data.phase==='idle'){
     const list=D.toys?.length?D.toys:toys;
     if(near&&(list!==pool||seen!==list.length)){
       pool=list;seen=list.length;
       for(const o of list)if(acceptable(o))bindBook(o,data);
     }
     if(data.waiting&&!readable(data.waiting)){undoLabel();ctx.hasVolume.value=0}
     if(data.pending&&!readable(data.pending))data.pending=null;
     if(!near||data.waiting)return;
     const o=list.find(readable);
     if(!o)return;
     data.waiting=o;bookLabel=o.label;ctx.hasVolume.value=1;
     if(data.pending!==o)o.label='翻开《'+title(o)+'》';
     return;
   }
   const o=data.item;data.age+=dt;
   if(data.phase==='align'){
     const a=ease(data.age/.16);
     o.mesh.position.copy(from).lerp(target,a);
     o.mesh.quaternion.copy(orientation0).slerp(rot,a);
     reach.place(camera,volume,1,ease(data.age/.307),0);
     if(a>=1){o.mesh.visible=false;volume.root.visible=true;set('open');board(0,0,0)}
   }else if(data.phase==='open'){
     const a=limit(data.age/.918);
     const progress=ease((a-.156)/.708);
     board(progress,rise*ease(a/.639),0);
     reach.place(camera,volume,1,ease((data.age+.16)/.307)*ease((1-a)/.211),progress);
     if(a>=1){reach.release();board(1,rise,0);set('reading')}
   }else if(data.phase==='turn'){
     const a=limit(data.age/.969),progress=ease((a-.157)/.651);
     board(1,rise,progress);
     reach.place(camera,volume,data.current<data.next?1:-1,ease(a/.205)*ease((1-a)/.232),progress,true);
     if(a>=1){reach.release();data.current=data.next;board(1,rise,0);set('reading')}
   }else if(data.phase==='close'){
     const a=limit(data.age/.958),progress=ease((a-.161)/.647);
     board(1-progress,rise*(1-ease((a-.453)/.547)),0);
     reach.place(camera,volume,-1,ease(a/.192)*ease((1-a)/.231),progress);
     if(a>=1){reach.release();finish()}
   }else{
     offsite=near?0:offsite+dt;
     if(offsite>3.24)close();
   }
 };
 return data;
}
