import glyphs from './letters.json';
import sites from './sites.json';
import {rand} from '../science/kit.js';
import {wideBeam} from './course.js';

const ink='#295b46',cream='#f6eed1',edge='#463929';
const edgeUV=(x,y,w,h)=>[x,y,x+w,y,x+w,y+h,x,y+h];
export function printWorkshop(k){
 const T=k.T,S=2048,V=1664,canvas=document.createElement('canvas');canvas.width=S;canvas.height=V;
 const c=canvas.getContext('2d'),pages={};
 function page(key,x,y,w,h,paint){
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
    paint(w,h);c.restore();
    pages[key]=edgeUV((x+.61)/S,1-(y+h-.61)/V,(w-1.22)/S,(h-1.22)/V)
 }
 function text(s,x,y,size,fill=ink,bold=600,align='left',family='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif'){
   c.fillStyle=fill;c.font=bold+' '+size+'px '+family;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
 }
 function rect(x,y,w,h,t){c.fillStyle=t;c.fillRect(x,y,w,h)}
 function dot(x,y,r,t){c.fillStyle=t;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function outline(stroke,width){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 function path(points,color,width){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.lineJoin='round';c.lineCap='round';outline(color,width)
 }
 page('map',0,0,1152,735,()=>{
   const rnd=rand(1405);
   const g=c.createLinearGradient(0,0,770,731);g.addColorStop(0,'#50ab8f');g.addColorStop(.65,'#b8d899');g.addColorStop(1,'#d9e3a5');
   c.fillStyle=g;c.fillRect(0,0,1152,735);
   // Map the foreshortened scheme directly from the trail's geographical turns.
   for(let i=0;i<39;i++){
      const x=rnd()*761,y=rnd()*718;dot(x,y,rnd()*72+10,i%3?'#93c68e':'#7dbf94')
   }
   for(let j=0;j<19;j++){
      let v=[];
      for(let i=0;i<104;i++)v.push([i*8-30,17+j*42+Math.cos(i*.091)*26+Math.sin(.16*i+j*.41)*36]);
      path(v,'#f0eace5b',1.45)
   }
   c.beginPath();c.moveTo(-15,617);c.bezierCurveTo(130,566,205,617,366,581);c.lineTo(301,716);c.lineTo(8,764);c.fillStyle='#75bec9';c.fill();
   c.beginPath();c.moveTo(411,-5);c.lineTo(463,78);c.lineTo(437,178);c.lineTo(524,169);c.lineTo(578,106);c.lineTo(688,77);c.lineTo(650,0);c.fillStyle='#76bfc3';c.fill();
   for(const [x,y]of [[205,370],[86,481],[316,346],[538,301],[98,79],[399,556],[604,441],[669,352],[461,270]]){
      for(let j=0;j<10;j++){
        let a=x+rnd()*59,b=y+rnd()*34;
        rect(a-1,b-13,2,19,'#877450');dot(a,b-14,rnd()*5+4,j%2?'#338567':'#4d9f76')
      }
   }
   const pos=(x,z)=>[69+(x+138)*.531,67+(z+1410)*.533];
   for(let f of k.out.routes){
      const pts=f.points.map(p=>pos(...p));path(pts,'#47765a',8.8);
      path(pts,f.bridge?'#fbc975':'#fffada',5.2);
   }
   const marker=(p,name,x,y)=>{let [a,b]=pos(...p);dot(a,b,10,'#fff6d6');dot(a,b,6,'#bd5c3b');
     text(name,a+x+1,b+y+1,22,'#f1f5c9',700);text(name,a+x,b+y,22,'#264f3a',700)};
   marker([-110,-1236],'翠鸣堂',-52,32);
   marker([241,-1341],'月光桥',-40,-31);
   marker([505,-815],'林冠桥',27,3);
   marker([1054,-416],'野趣厅',-93,-14);
   marker([1089,-309],'长岭陂站',-113,5);
   text('南方科技大学',265,454,31,'#457951',650);
   text('长岭陂水库',467,77,20,'#226a86');
   text('N',42,40,23,'#ffffd7',800,'center');path([[42,60],[42,100]],cream,3);path([[34,74],[42,54],[50,74]],cream,4);
   rect(783,0,369,735,'#e2ebc7');
   text('西丽湖',816,67,30);text('国际科教城绿道',814,121,40);text('XILIHU SCIENCE CITY GREENWAY',817,171,15);
   path([[817,205],[1115,205]],'#7daf86',2);
   text('示范段',814,259,26);text('长岭陂站 至 翠鸣堂',815,303,24);
   text('2.1 km',815,379,56);text('步行及骑行共用路段',816,443,22);
   path([[816,486],[1116,486]],'#79a386',1.5);
   for(let [i,s] of ['林冠桥','月光桥','翠鸣堂'].entries()){
      dot(834,544+54*i,10,'#5f9669');text(s,866,542+54*i,23)
   }
 });
 for(let i=0;i<5;i++)page('post'+i,1156+i%3*288,Math.floor(i/3)*400,280,392,(w,h)=>{
    c.beginPath();c.moveTo(w/2,6);c.bezierCurveTo(194,11,205,36,264,44);c.lineTo(270,338);c.bezierCurveTo(181,351,168,387,140,385);
    c.bezierCurveTo(97,387,72,355,10,338);c.lineTo(14,44);c.bezierCurveTo(67,37,96,12,140,6);
    c.fillStyle='#f0eee9';c.fill();outline('#342e28',4);
    for(let [x,y]of [[26,58],[250,58],[26,328],[250,328]]){dot(x,y,4,'#312e28');dot(x,y,2,'#caaf95')}
    dot(145,49,12,edge);path([[137,69],[125,105],[153,121],[164,152]],edge,11);
    path([[129,102],[115,122],[92,144]],edge,10);path([[127,91],[148,98],[178,78]],edge,8);
    path([[181,77],[174,154]],edge,4);path([[79,153],[194,153]],edge,3);
    text('深圳远足径',140,177,22,edge,660,'center');text('Shenzhen Hiking Trail',140,200,12,edge,550,'center');
    text('鲲鹏径五段',140,243,36,edge,770,'center');text('Kunpeng Trail (Section 5)',140,270,16,edge,560,'center');
    text('Y  K0'+(89+i),140,321,44,'#25241f',670,'center','serif')
 });
 const timber=(key,x,y,w,h,zh,en)=>{
    page(key,x,y,w,h,()=>{
     rect(0,0,w,h,'#6d4832');
     let rnd=rand(x+y);for(let i=0;i<112;i++)rect(0,h*rnd(),w,.5+rnd()*2,'#b5906e2a');
     text(zh,28,h*.399,h*.355,cream,700);text(en,30,h*.772,h*.148,cream,400)
    })
 };
 timber('east',0,747,541,126,'野趣厅    →','Yequ Pavilion');
 timber('west',0,878,541,126,'←    翠鸣堂','BIRDSONG HALL');
 timber('moon',0,1009,541,126,'←    月光桥','MOONLIGHT BRIDGE');
 timber('crown',0,1140,541,126,'林冠桥    →','Canopy Bridge');
 timber('campus',0,1271,541,126,'南方科技大学','Southern University of Science and Technology');
 timber('wc',0,1402,541,126,'洗手间    →','TOILET');
 page('railNotice',1733,410,274,186,()=>{
    const red='#bd522c',brown='#612615';
    for(let j of [0,1]){
       let x=66+j*138;
       c.strokeStyle=red;c.lineWidth=3.9;c.strokeRect(x-63,6,126,165);
       dot(x,60,46,red);dot(x,60,39,'#e7c96e55');
       dot(x+4,34,6,brown);path([[x+4,41],[x+4,63],[x-8,84]],brown,7);
       path([[x+4,58],[x+17,69],[x+21,88]],brown,6);
       if(!j){path([[x-23,66],[x-23,48],[x+6,53]],brown,5);path([[x-28,91],[x-28,42]],brown,4)}
       else {path([[x-16,57],[x+10,46],[x+24,49]],brown,5);dot(x+27,62,4,brown)}
       path([[x-31,29],[x+31,91]],red,7);
       text(j?'文明游览':'请勿攀爬',x,135,24,red,700,'center')
    }
 });
 page('basin',557,748,532,104,()=>{
    rect(0,0,532,104,'#26717d');text('直饮水',34,49,39,'#ffffff');text('DRINKING WATER',221,55,27,'#dcf7ee')
 });
 page('notice',558,856,537,160,()=>{
    rect(0,0,537,160,'#d6dfcf');text('绿道示范段',36,43,41,'#244f34');text('前方施工  请原路返回',36,114,35,'#335340')
 });
 page('access',556,1021,484,143,()=>{
    rect(0,0,484,143,'#374e48');text('无障碍卫生间',29,45,37,'#f3f4e5');text('Accessible toilet',30,102,24,'#f6f0cb')
 });
 page('shop',556,1170,456,151,()=>{
    rect(0,0,456,151,'#d3e3da');text('自助饮品',38,54,44,'#2f5f55');text('DRINKS',37,112,24,'#52766b')
 });
 page('art',555,1329,479,295,()=>{
    rect(0,0,479,295,'#163d40');
    text('饮 用 水',32,47,36,'#d9f7f8');text('DRINKING WATER',34,97,17,'#8ecfbe');
    rect(34,134,410,2,'#528387');text('取货口在下方',34,192,25,'#d2edf1');text('COLLECT BELOW',34,248,15,'#99c6c8')
 });
 page('welcome',1112,819,892,405,()=>{
    rect(0,0,892,405,'#f4f1ed');rect(0,0,892,72,'#7ba571');
    text('西丽湖国际科教城绿道',41,38,29,'#f5f6dc');text('林冠桥',39,159,74,'#315a41',780);
    text('CANOPY BRIDGE',45,237,25);text('长岭陂站    ·    野趣厅    ·    月光桥    ·    翠鸣堂',45,338,30,ink)
 });
 page('route',1112,1239,892,402,()=>{
    rect(0,0,892,402,'#f1f0e2');rect(0,0,892,70,'#53845e');
    text('西丽湖国际科教城绿道',41,36,29,'#f5f6dc');text('月光桥',39,159,74,'#315a41',780);
    text('MOONLIGHT BRIDGE',45,237,25);text('观景平台    ·    长岭陂水库',45,341,31,ink)
 });
 const atlas=new T.CanvasTexture(canvas);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=6;k.materials.own.push(atlas);
 const mat=k.materials.surface('print','绿道信息牌',.636,.074,[1.13,1.14,1.119],
   {map:atlas,alphaTest:.33,emissiveMap:atlas,emissive:0xffedc7,emissiveIntensity:.048},undefined,false);
 k.print=(key,ax,center,y,w,h,z,t=0xffffff)=>ax.side('print',center-w*.5,center+w*.5,y-h*.5,y+h*.5,z,t,pages[key]);
 k.pages=pages;
}

export function raised(k,text,x,y,z,yaw,height,thick,porous=false,colour=0x784836){
 const T=k.T,shapes=[],pitch=height*1.027;
 for(let [i,char]of [...text].entries()){
   let off=pitch*(i-(text.length-1)/2);
   for(let [rim,...holes] of glyphs[char]){
     const trace=p=>p.map(([q,r])=>new T.Vector2(off+q*height,r*height));
     const outline=new T.Shape(trace(rim));outline.holes=holes.map(p=>new T.Path(trace(p)));
     shapes.push(outline)
   }
 }
 const geom=new T.ExtrudeGeometry(shapes,{depth:thick,bevelEnabled:true,bevelThickness:Math.min(.0043,height*.007),
    bevelSize:Math.min(.0043,height*.007),bevelSegments:1,steps:1,curveSegments:2});
 const attr=geom.getAttribute('position'),normal=geom.getAttribute('normal');
 const col=new T.Color(colour),cols=[];
 for(let i=0;i<attr.count;i++){
   const t=normal.getZ(i)>.85?1.04:.61;cols.push(t*col.r,t*col.g,t*col.b)
 }
 geom.setAttribute('color',new T.Float32BufferAttribute(cols,3));
 let m=k.mat.slats;
 if(porous){
   if(!k.mat.core){
      const wood=k.materials.surface('core','格框木段嵌字',.681,.167);
      wood.onBeforeCompile=s=>{
        s.vertexShader='varying vec2 localXY; varying float frontFace;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalXY=position.xy;frontFace=normal.z;');
        s.fragmentShader='varying vec2 localXY; varying float frontFace;\n'+s.fragmentShader.replace('#include <color_fragment>',`
         #include <color_fragment>
         if(frontFace>.76){
           vec2 p=localXY/.041;
           p.x+=.34*step(.5,fract(p.y*.5));
           p.y+=.032*sin(p.x*2.17);
           vec2 cell=floor(p);
           float seed=fract(13.715*sin(dot(cell,vec2(67.22,44.149))));
           vec2 drift=vec2(seed,fract(seed*8.519))-.5;
           float r=length(fract(p)-.5+drift*.117);
           float disk=1.-smoothstep(.309+.076*seed,.381+.073*seed,r);
           float rings=.73+.205*sin(35.*r+seed*4.);
           vec3 tone=mix(vec3(1.54,1.78,1.98),vec3(1.34,.93,.75),seed)*(.48+1.37*fract(3.487*seed))*rings;
           diffuseColor.rgb*=mix(vec3(.19),tone,disk);
         }`)
      };
      wood.customProgramCacheKey=()=> 'greenway_inlaid_letter'
   }
   m=k.mat.core
 }
 const mesh=new T.Mesh(geom,m);mesh.name='绿道立体字 · '+text;mesh.position.set(x,y,z);mesh.rotation.y=yaw;
 mesh.castShadow=mesh.receiveShadow=true;k.group.add(mesh);k.animate((_dt,_t,X,_y,Z)=>{mesh.visible=(X-x)**2+(Z-z)**2<188**2})
}

export function entranceSign(k){
 const [x,z,,y]=sites.pads.sign,yaw=.554;
 const at=(a,h,d)=>[x+Math.cos(yaw)*a+Math.sin(yaw)*d,y+h,z-Math.sin(yaw)*a+Math.cos(yaw)*d];
 const L=5.76,axis=k.axis(...[at(-L/2,0,0),at(L/2,0,0)].flatMap(q=>[q[0],q[2]]));
 axis.box('wall',L/2,y+.13,0,L,.475,.49,0xdedbcf,true);
 axis.box('wall',L/2,y+.378,0,L+.096,.105,.522,0xfcf7e9,true);
 raised(k,'国际科教城绿道',...at(0,.781,.038),yaw,.718,.147,true,0x654735);
 raised(k,'西丽湖',...at(-1.701,1.371,.039),yaw,.434,.145,true,0x694531);
 for(let i=0;i<16;i++){
   let shade=k.pick([0xbaafa2,0xcdc5ba,0xe1dacd]),l=i*.357+.021,r=l+.355;
   let p=(d,h,delta)=>axis.at(d,y+h,.272+delta);
   let a=p(l,-.069,.035*k.rnd()),b=p(r,-.069,.024*k.rnd()),c=p(r,.319,.012*k.rnd()),d=p(l,.319,.023*k.rnd());
   let e=p((l+r)*.5,.137,.046+k.rnd()*.049);
   for(let [P,Q]of [[a,b],[b,c],[c,d],[d,a]])k.face('wall',P,Q,e,e,shade,k.uv(.241,.179,k.rnd(),k.rnd()))
 }
 for(let t of [-1,1]){
    let a=at(t*1.56,.044,.723),b=at(t*1.56,.271,.456);
    k.beam('web',a,b,.068,0x465044);
    k.beam('led',b,b.map((v,i)=>v+[0,.012,-.013][i]),.061,0xb6a891);
    let [x,y,z]=at(t*1.56,.388,.389);
    k.out.lights.push({x,y,z,intensity:1.28,radius:2.54,c:0xffe3b2,aim:at(t*1.56,.895,.09),cone:.391,inner:.699})
 }
 k.spawn('绿道东入口',at(.645,1.603,5.175),at(-.446,.829,0),'西丽湖绿道示范段从长岭陂站附近出发，经过野趣厅和林冠桥。','公园')
}
