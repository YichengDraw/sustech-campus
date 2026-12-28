import {T,V,rng} from '../src/base.js';
import {Soup,Batch,CN,paintTexture} from '../src/geom.js';
import {along,half,pi} from './kit.js';
import {letters} from '../src/entrance.js';

// One shared curved leather shell. The two vertical seams taper outwards near the seat.
export function backrest(){
 const p=[],index=[];
 const rings=[
  [.421,.201,.927,.44],[.448,.203,.977,.89],[.51,.207,1,1],[.646,.208,1,1],
  [.826,.242,.996,.956],[1.067,.275,.988,.97],[1.107,.279,.976,.896],
  [1.124,.28,.952,.57],[1.13,.28,.928,.231]
 ];
 let n;
 for(let [h,depth,w,thick] of rings){
  const s=.132+(1.13-h)*.067;
  const wing=[[s-.008,-.07],[s-.003,-.066],[s,-.059],[s+.004,-.068],[.221,-.079],[.243,-.078],[.254,-.068],[.257,-.032],[.254,.013],[.246,.029],[.19,.041]];
  const contour=[[0,-.072],...wing,[0,.055],...wing.map(([x,z])=>[-x,z]).reverse()];
  n=contour.length;
  for(let [x,z] of contour)p.push(w*x,h,depth+thick*z)
 }
 const top=n*(rings.length-1);
 for(let i=0;i<n;i++){
   const j=(i+1)%n;
   for(let r=0;r<top;r+=n)index.push(r+i,r+i+n,r+j+n,r+i,r+j+n,r+j);
   if(i>0&&j)index.push(0,i,j,top,top+j,top+i)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(index);g.computeVertexNormals();
 return g
}

// The photographs are references. The stationery uses fictional programme items and roles.
// Shared ink atlas: 6 folded cards, two agendas and the small wrap on the bottles.
function meetingPrints(){
 return paintTexture('thirdLab-819-print',1024,1024,(g)=>{
   g.textAlign='center';g.textBaseline='middle';
   for(let i=0;i<6;i++){
     let x=i%2*512,y=(i>>1)*160;
     const wash=g.createLinearGradient(0,y,0,y+160);
     wash.addColorStop(0,'#ffbdc1');wash.addColorStop(1,'#ea8e9d');
     g.fillStyle=wash;g.fillRect(x,y,512,160);
     g.fillStyle='#482735';g.font='500 74px '+CN;
     g.fillText(['主持人','记录人','报告人','交流代表','校内代表','参会嘉宾'][i],x+256,y+82,438)
   }
   for(let page=0;page<2;page++){
     const x=page*344;
     g.fillStyle=page?'#fbf8f0':'#f4acb6';g.fillRect(x,480,344,544);
     g.fillStyle='#393237';g.font='bold 20px '+CN;
     g.fillText(page?'会议纪要':'学术交流座谈会议程',x+172,541);
     g.fillStyle='#625d61';g.fillRect(x+34,566,276,1);
     for(let i=0;i<11;i++){
       const y=599+i*34;
       if(page||i>8){g.fillStyle='#9e9690';g.fillRect(x+38,y+7,268,1);continue}
       g.fillStyle='#59424a';g.font='14px '+CN;g.textAlign='left';
       g.fillText(['地点　第三科研楼 819 会议室','主题　研究与合作','议程','一　参会人员介绍','二　研究方向分享','三　开放讨论','四　讨论小结','五　会后交流','备注'][i],x+45,y);
       g.textAlign='center'
     }
   }
   const grad=g.createLinearGradient(690,0,1024,0);
   for(let i=0;i<5;i++)grad.addColorStop(i*.25,['#4394ce','#d3edff','#8ce4f2','#f1f6ff','#4394ce'][i]);
   g.fillStyle=grad;g.fillRect(690,480,334,129);
   g.fillStyle='#395fa0';g.font='bold italic 34px Georgia';
   g.fillText('Spring',780,537);g.fillText('Spring',932,537);
   g.fillStyle='#b3286a';g.font='16px '+CN;
   g.fillText('饮用水',780,572);g.fillText('饮用水',932,572);
   g.fillStyle='#1c2020';g.fillRect(690,610,334,414);
   for(let i=0;i<36;i++)for(let j=0;j<42;j++){
      g.fillStyle=i%2?'#36383a':'#424345';g.fillRect(692+i*9,612+j*10+i%2*4,5,4)
   }
 })
}
// The moulded flutes run diagonally around a shared, instanced PET shell.
function bottleShape(){
 const profile=[[0,.025],[.003,.031],[.011,.033],[.018,.032],[.072,.032],[.074,.033],[.083,.033],[.086,.031],[.092,.033],[.101,.033],[.105,.031],[.11,.033],[.12,.032],[.124,.029],[.131,.03],[.138,.026],[.151,.017],[.153,.014],[.164,.014]];
 const g=new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),14);
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++){
   const y=p.getY(i),a=Math.atan2(p.getX(i),p.getZ(i));
   if(y>.074&&y<.14)p.setY(i,y+.0046*Math.sin(2*a+y*31));
   if(y<.015)p.setY(i,y+.00163*(Math.cos(6*a)+1))
 }
 g.computeVertexNormals();return g
}
export function conferenceKit(k,x,y,z,entry){
 const {box,rod,disk,contact,action,animated,m,ground,group,W,P,layer}=k;
 const batch=new Batch('第三科研楼 / 819'),prints=new Soup(),random=rng(98719);
 const ink=new T.MeshStandardMaterial({name:'819 · 会务印刷品',color:0xffffff,side:T.DoubleSide,vertexColors:true,map:meetingPrints(),roughness:.7});
 const PET=new T.MeshStandardMaterial({name:'819 · 瓶身',color:0xcfdeff,metalness:.38,roughness:.081,opacity:.59,transparent:true,depthWrite:false,envMapIntensity:2.4});
 const bottle=bottleShape();
 const uv=(x,y,w,h)=>[(w-4)/1024,(h-4)/1024,(x+2)/1024,1-(y+h-2)/1024];
 // Reuse the same box and cylinder batches for painted surfaces and trim.
 const put=batch.put.bind(batch);
 batch.put=(geometry,material,...values)=>put(geometry,
   material===m.matte?m.satin:material===m.smoke?m.alloy:material,...values);
 layer(batch);k.meetingBatch=batch;
 function water(X,Y,Z){
   batch.put(bottle,PET,...W(X,Y,Z),1,1,1,random()*pi,0xffffff,false);
   disk(X,Y+.163,Z,.0168,.015,0x8caadc,'satin',8);
   disk(X,Y+.154,Z,.017,.0031,0x506794,'satin',8);
   disk(X,Y+.17,Z,.007,.0021,0x6681c3,'satin',8);
   const at=(t,h)=>W(X+Math.sin(t)*.0331,Y+h,Z+Math.cos(t)*.0331);
   for(let i=0;i<16;i++){
     const a=i*pi/8,b=a+pi/8;
     prints.quad(at(a,.021),at(b,.021),at(b,.071),at(a,.071),0xffffff,...uv(690+i*20.81,480,20.81,129))
   }
   contact(X,Y-.0156,Z,.143,.137)
 }
 function agenda(X,Y,Z,a,white){
   const f=along(X,Z,a),v=(u,d)=>P(f(u,d),Y+.003);
   prints.quad(v(-.105,.148),v(.105,.148),v(.105,-.148),v(-.105,-.148),0xffffff,...uv(white?344:0,480,344,544));
   box(X,Y+.0006,Z,.211,.004,.297,white?0xe6e1d9:0xdf8e96,'satin',a);
   const pen=(u,d)=>{let [xx,zz]=f(u,d);return [xx,Y+.008,zz]};
   rod(pen(-.067,-.134),pen(.061,-.134),.0046,0x363334);
   rod(pen(-.041,-.134),pen(.021,-.134),.005,0xa0a7ac);
   rod(pen(.062,-.134),pen(.071,-.134),.003,0x7c7772)
 }
 function place(s,j,Z){
   const Y=y+.772;
   let phase=random()-.5,role=j===0?(s===1?0:1):j===1?2:3+(j%3);
   const X=x+s*(.398+phase*.063);
   for(let f of [-1,1]){
     let U=X+f*.033;
     prints.quad(W(U,Y,Z+f*.122),W(U,Y,Z-f*.122),W(X,Y+.095,Z-f*.122),W(X,Y+.095,Z+f*.122),0xffffff,...uv(role%2*512,(role>>1)*160,512,160))
   }
   box(X,Y+.001,Z,.064,.002,.244,0xd6808d,'satin');
   contact(X,Y-.015,Z,.21,.465);
   agenda(x+s*(.80+.037*phase),Y,Z+.055+phase*.094,s*half+phase*.154,j%4===1);
   if(j===1||j===5){
     let xx=x+s*.847,zz=Z-.228;
     box(xx,Y+.005,zz,.084,.011,.152,0xb7ada2,'alloy',.03+phase*.374);
     box(xx,Y+.011,zz,.078,.002,.145,0x1f2229,'satin',.03+phase*.374)
   }
   water(x+s*(.594+.097*random()),Y,Z-.306+.178*phase)
 }
 function cable(nodes,r=.006,c=0x252524){
   let curve=new T.CatmullRomCurve3(nodes.map(([u,h,v])=>V(x+u,y+h,z+v)));
   let samples=curve.getPoints(14);
   for(let i=1;i<samples.length;i++)rod(samples[i-1].toArray(),samples[i].toArray(),r,c,'satin')
 }
 function rig(){
   // The right hand outlet and the loose power lead are visible in both room photographs.
   for(const [u,h] of [[.11,.332],[1.952,1.343]]){
     box(x+u,y+h,z+.121,.09,.096,.019,0xe4dcce,'satin');
     box(x+u,y+h-.007,z+.146,.036,.043,.049,0x262422,'satin')
   }
   cable([[.11,.329,.158],[.09,.173,.167],[.165,.064,.279],[.484,.205,.32],[.471,.759,.338],[.735,.984,.463]]);
   cable([[1.952,1.326,.164],[1.894,1.067,.159],[1.731,.73,.188],[1.241,.49,.272],[.721,.692,.331],[.097,.991,.469]]);
   cable([[.843,.992,.467],[1.271,.665,.369],[1.788,.96,.284],[1.93,1.164,.225]],.0049);
   cable([[-.888,.998,.475],[-.654,.711,.315],[-.06,.279,.284],[.536,.395,.319],[.566,.98,.429]],.0051);
   for(let j=0;j<3;j++)cable(Array.from({length:7},(_,i)=>[1.977+.103*Math.cos(i*pi/3+j*.77),1.12+.138*Math.sin(i*pi/3+j*.77),.193+.014*j+.02*Math.cos(i*pi/3)]),.0046,0x3b3733);
   box(x,y+2.206,z+.527,.346,.021,.052,0x373e43,'satin');
   box(x,y+2.231,z+.524,.064,.052,.058,0x292e33,'satin');
   rod([x,y+2.231,z+.544],[x,y+2.231,z+.561],.019,0x1f3647,'smoke');
   box(x,y+.649,z+.404,1.014,.045,.291,0x353638,'satin');
   box(x-.12,y+.693,z+.411,.288,.045,.23,0x29282a,'matte');
   box(x-.206,y+.698,z+.529,.016,.004,.009,0x57dcb1,'lamps');
   for(let s of [-1,1])for(let d of [-1,1])disk(x+s*.618,y+.066,z+.367+d*.19,.047,.096,0x303337,'satin');
   contact(x,y,z+.385,2.323,1.322);
   // Narrow reveal returns, indirect light slot and black skirting.
   box(x,y+3.022,z+.4,5.826,.152,.089,0xefe9de,'satin');
   box(x,y+3.055,z+.243,5.67,.014,.049,0xffecd0,'lamps');
   box(x,y+1.12,z+.113,6.18,.007,.005,0x907c67,'satin');
   box(x,y+.046,z+.127,6.165,.086,.04,0x454442,'satin');
   for(let s of [-1,1]){
     const X=x+s*2.882,Z=z+4.462;
     prints.quad(W(X-.095,y+2.26,Z+.217),W(X+.095,y+2.26,Z+.217),W(X+.095,y+2.739,Z+.217),W(X-.095,y+2.739,Z+.217),0xffffff,...uv(690,610,334,414));
     box(X,y+2.295,Z+.218,.022,.011,.001,0xf4ecd6,'satin');
     rod([X,y+2.721,Z-.109],[X-.015,y+2.94,Z-.164],.008,0xb52f28,'satin')
   }
   // Ceiling occupancy sensor and recessed access point.
   disk(x-.062,y+3.065,z+6.765,.074,.073,0xd8d6d2,'satin',8);
   disk(x-.062,y+3.026,z+6.765,.051,.019,0xbabcbe,'satin',8);
   box(x+.195,y+3.083,z+7.078,.202,.058,.171,0xecebe8,'satin');
   box(x+.195,y+3.053,z+7.131,.038,.005,.006,0x72cbe3,'lamps')
 }
 function cabinet(){
   const X=x+2.815;
   box(X,y+.428,z+1.87,.55,.866,3.09,0xd0b591,'veneer',0,true);
   box(X-.008,y+.877,z+1.87,.58,.032,3.151,0xead3b4,'veneer');
   box(X+.186,y+.961,z+1.87,.029,.152,3.107,0xe5d1ae,'veneer');
   for(let j=0;j<6;j++){
     let Z=z+.599+j*.507;
     box(X-.293,y+.72,Z,.047,.205,.496,0xd3be9f,'veneer');
     box(X-.326,y+.729,Z,.047,.012,.128,0x999894,'alloy');
     box(X-.293,y+.338,Z,.048,.544,.496,0xd8bf9c,'veneer');
     box(X-.32,y+.337,Z,.01,.411,.359,0x6d6255,'satin');
     box(X-.328,y+.337,Z,.011,.02,.356,0xaf977c,'veneer');
     box(X-.337,y+.43,Z+(j%2?-.204:.204),.023,.103,.018,0x979797,'alloy')
   }
   water(X-.081,y+.897,z+2.183);
   agenda(X-.05,y+.896,z+1.012,half-.09,true);
   box(X-.038,y+.901,z+1.71,.238,.013,.372,0x9b9d9d,'alloy');
   box(X+.05,y+1.021,z+1.71,.014,.239,.372,0x272d35,'satin',[0,0,-.238]);
   box(X+.041,y+1.024,z+1.71,.011,.214,.341,0x5f839b,'satin',[0,0,-.238])
 }


 // Vary only materials local to this room. A single uniform fades the ceiling strips,
 // the reflected ceiling light and the wall wash. No extra shadow maps or point lights.
 const intensity={value:1};
 let level=0;
 function finish(){
   rig();cabinet();
   // The school motto and torch are the same relief lettering as at the entrance.
   const title=letters('motto',1.723,0,0,0,0,m.satin,.021).geometry;
   batch.put(title,m.satin,...W(x-.163,y+2.373,z+.118),1,1,1,0,0xf7f5ef,false);
   batch.put(title,m.satin,...W(x-.154,y+2.356,z+.115),1,1,.1,0,0x745e4c,false);
   // Recessed credenza, downstand and the room controls on the opposite wall.
   box(x+2.819,y+1.49,z+3.57,.54,2.982,.261,0xeae8e2,'satin',0,true);
   box(x+2.83,y+2.817,z+1.738,.582,.441,3.51,0xece9e3,'satin');
   box(x+2.81,y+.066,z+3.712,.56,.12,.025,0x535351,'satin');
   box(x-3.09,y+1.379,z+4.75,.048,.174,.16,0x474647,'satin');
   box(x-3.065,y+1.383,z+4.75,.004,.141,.135,0x595d60,'satin');
   box(x-3.062,y+1.413,z+4.75,.003,.043,.084,0x7a8b95,'satin');
   const panel=[x+3.053,y+1.285,entry-1.031];
   box(...panel,.047,.226,.168,0x38383c,'satin');
   for(let j=0;j<3;j++)box(panel[0]-.024,panel[1]+.068-.066*j,panel[2],.015,.051,.121,j===0?0x9baeb0:0x7a8286,'satin');
   // Near the door, well clear of its interaction point.
   action(panel,'调节会议照明',()=>{
     level=(level+1)%3;
     return ['会议照明 · 日常','会议照明 · 演示','会议照明 · 暖光'][level]
   },2.16);
   const objects=batch.flush();group.add(objects);objects.add(prints.toMesh(ink,false,true));
   objects.userData.brightness=intensity;
   k.meetingBatch=null;
   const cache=new Map(),origin={value:V(x,y+ground,z)};
   for(let o of objects.children){
     const source=o.material;
     if(!source.isMeshStandardMaterial)continue;
     if(cache.has(source)){o.material=cache.get(source);continue}
     const mat=source.clone(),led=source===m.lamps,wood=source===m.veneer;
     cache.set(source,mat);o.material=mat;
     mat.name='819 · '+source.name;
     mat.onBeforeCompile=program=>{
       program.uniforms.light819=intensity;program.uniforms.origin819=origin;
       program.vertexShader='varying vec3 rel819;uniform vec3 origin819;\n'+program.vertexShader.replace('#include <project_vertex>',`
         #include <project_vertex>
         vec4 p819=vec4(transformed,1.);
         #ifdef USE_INSTANCING
            p819=instanceMatrix*p819;
         #endif
         rel819=(modelMatrix*p819).xyz-origin819;`);
       program.fragmentShader='varying vec3 rel819;uniform float light819;\n'+program.fragmentShader.replace('#include <opaque_fragment>', `
         vec3 q819=rel819;
         float lit=clamp(light819,0.,1.);
         float gap819=min(3.122-abs(q819.x),min(q819.z-.094,12.005-q819.z));
         float floor819=1.-.47*exp(-max(0.,q819.y)*6.9);
         float edge819=(1.-.31*exp(-max(gap819,0.)*5.4))*floor819;
         float recess819=smoothstep(2.34,2.96,q819.x)*(1.-smoothstep(3.63,4.,q819.z));
         float speaker819=exp(-2.85*length(vec2(q819.z-4.46,q819.y-2.47)))*smoothstep(2.85,3.08,abs(q819.x));
         edge819*=1.-.27*recess819-.47*speaker819;
         edge819*=1.-.25*exp(-abs(q819.y-2.92)*8.)*smoothstep(2.61,3.08,abs(q819.x));
         float strip819=exp(-pow(abs(fract((q819.z-1.55)/2.13+.5)-.5)*2.,2.)*4.5);
         float front819=exp(-max(0.,q819.z-.08)*4.3);
         float glow819=front819*exp(-abs(3.14-q819.y)*2.56);
         float screen819=front819*exp(-pow(abs(q819.y-1.47),2.)*.83)*exp(-abs(q819.x)*.728);
         float desk819=exp(-pow(abs(q819.x)*.61,4.))*smoothstep(.6,.83,q819.y)*(1.-smoothstep(.85,1.66,q819.y));
         vec3 hue819=mix(vec3(1.24,.902,.617),vec3(.985,1.035,1.098),smoothstep(.5,1.,lit));
         vec3 bounce819=hue819*(.064+.243*lit+.128*lit*strip819+.124*desk819*lit);
         bounce819+=vec3(1.,.826,.597)*glow819*(.955+.815*lit);
         bounce819+=vec3(.17,.196,.271)*screen819*(1.-.5*lit);
         outgoingLight*=mix(.21,.899,lit);
         outgoingLight=outgoingLight*edge819+diffuseColor.rgb*bounce819*edge819;
         ${wood?'outgoingLight*=mix(vec3(1.),vec3(.742,.694,.675),front819*.98);':''}
         ${led?'outgoingLight+=diffuseColor.rgb*hue819*(.11+2.01*lit);':''}
         #include <opaque_fragment>`);
     };
     mat.customProgramCacheKey=()=> 'room819-'+Number(led)+'-'+Number(wood)
   }
   animated.push((t,night,p,dt)=>{
     objects.visible=Math.abs(p.y-origin.value.y)<6.55&&Math.hypot(p.x-x,p.z-z-6)<39;
     const target=[1,.103,.535][level];
     intensity.value+=(target-intensity.value)*(1-Math.exp(-8.19*dt))
   })
 }
 return {place,finish}
}
