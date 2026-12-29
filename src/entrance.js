import {grain,chisel,crystalFields} from './stoneGrain.js'
import {cutInscription} from './inscription.js'
import {T,D,H,V,PI,TAU,textured,signal as U,point,col,standard,rng,spawn,addBox,lightDot,landmarkGroup,edges,clamp,flatMesh} from './base.js';
import {Batch,Soup,sign,CN,paintTexture,block,billboard,place,pivotDoor,setObjectRange} from './geom.js';
import {bench,bin,local,crosswalk,stripe} from './streets.js';
import {firstPass,entranceArm} from './firstPass.js';
import {verges} from './gateVerge.js';
import {flowers} from './gateFlowers.js';
import glyph from './letters.json';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const outlines={};
export function letters(type,width,x,y,z,a,material,depth=.063){
 const key=type+'_'+width+'_'+depth;
 let shapeList=outlines[key];
 if(!shapeList){
  let shapes=[];
  function add(path,points){
   points.forEach(([px,py],j)=>j===0?path.moveTo(px*width,py*width):path.lineTo(px*width,py*width));
   path.closePath();return path
  }
  for(let [main,...holes] of glyph[type].shapes){
    let s=add(new T.Shape(),main);for(let ring of holes)s.holes.push(add(new T.Path(),ring));
    shapes.push(s)
  }
  shapeList=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:false,steps:1,curveSegments:1});
  shapeList.computeBoundingSphere();outlines[key]=shapeList;
 }
 let mesh=new T.Mesh(shapeList,typeof material==='string'?D.mats[material]:material);mesh.position.set(x,y,z);mesh.rotation.y=a;
 mesh.castShadow=mesh.receiveShadow=true;return mesh
}
function landscapeBed(root,loc,a){
 const f=new Batch('一号桥花境'),r=rng(19),soil=new Soup();
 const data=[[-.49,1.227,18.36,.792,.625],[1.226,1.764,18.946,.624,.533],[1.763,2.725,19.69,.53,.382],[2.725,4.309,20.11,.354,.142],[4.309,4.617,19.28,.161,.099]];
 const leaves=standard('花圃叶片',0xffffff,.93,.01,{vertexColors:true,side:T.DoubleSide});
 for(let [i,[u,v,L,h1,h2,c]] of data.entries()){
  let contour=[];
  for(let sign of [1,-1])for(let s=0;s<=34;s++){
   let t=sign*(s/34*2-1),x=t*L*.5;
   let zz=(sign>0?v:u)+.34*(1-t*t)-t*t*.43;
   let p=loc(x,zz,(sign>0?h2:h1)-.03);contour.push(p)
  }
  let center=loc(0,(u+v)*.5+.27,(h1+h2)*.5-.04);
  for(let k=0;k<contour.length;k++){
   let a0=contour[k],q=contour[(k+1)%contour.length];
   soil.tri(a0,q,center,0x3d5723);soil.quad(a0,[a0[0],loc(0,0,-.06)[1],a0[2]],[q[0],loc(0,0,-.06)[1],q[2]],q,0x364f21)
  }
 }
 flowers(root,loc);f.group.add(soil.toMesh(leaves,true));
 for(let j=0;j<21;j++){
  let xx=(j-10)*.887+(r()-.5)*.26,zz=-1-r()*.74,[x,y,z]=loc(xx,zz,-.027);
  (D.extraTrees??=[]).push([x,z,5,(j<10?2.64:1.65)+.28*r(),(j<10?.746:1.083)+.14*r(),y,false])
 }
 // The tall clipped return on the left casts a triangular shadow on the slab.
 for(let [u,v,h,w] of [[-7.512,-.23,2.62,.739],[-7.672,.513,2.33,.851],[-7.182,.754,2.051,.816],[-8.049,-.83,2.345,.812]]){
  const [x,y,z]=loc(u,v,-.048); (D.extraTrees??=[]).push([x,z,5,h,w,y,false])
 }
 root.add(f.flush())
}
function nameStone(parent){
 const a=.425,x=-82.1,z=421.4,g=H(x,z),l=local(a,x,z,g);
 let obj=new T.Group();obj.name='校名石与校训';parent.add(obj);
 const baseGeo=new T.BoxGeometry(14.75,2.07,1.34,246,44,26);
 let p=baseGeo.attributes.position;
 for(let i=0;i<p.count;i++){
  let u=p.getX(i),y=p.getY(i),v=p.getZ(i),f=Math.abs(u/7.375);
  const r=.192+.038*Math.sin(u*3.57-y*1.48+v*7.815)+.034*Math.cos(y*4.17-u*3.19);
  let a=clamp(u,r-7.375,7.375-r),b=clamp(y,r-1.035,1.035-r),c=clamp(v,r-.67,.67-r);
  let q=r/Math.hypot(u-a,y-b,v-c);
  u=a+(u-a)*q;y=b+(y-b)*q;v=c+(v-c)*q;
  const nick=.0089*Math.sin(u*29.12+y*34+3.152*v)*Math.sin(u*4.387-y*16+v*47.587)
    +.0123*Math.cos(u*15.86+y*7.1-11.871*v)*Math.cos(y*16.98-u*18.75+v*9.32);
  y+=nick*Math.pow(Math.abs(y/1.035),6)-.04*Math.pow(f,6);
  y+=.065*Math.cos(.48*u+.8)+.027*Math.sin(u*1.98)+.055*Math.sin(v*2.3)-f**7*(u>0?.078:.26);
  u+=.113*y+.017*Math.cos(y*3.78+u);
  const variance=grain(u,y,v);
  p.setXYZ(i,u,y,v+variance*(.2+.8*clamp((Math.abs(v)-.32)/.35,0,1)));
  baseGeo.attributes.uv.setXY(i,u*.482+v*.018,y*.498+v*.44)
 }
 const calligraphy=standard('题字',0x0d1c23,.316,.117);
 const names=cutInscription(baseGeo,calligraphy,chisel);
 baseGeo.computeVertexNormals();
 let m=standard('浅色花岗岩',0xffffff,.89,.026,{map:D.tex.plaster,normalMap:textured('pebbleN',1.96,false),normalScale:new T.Vector2(.28,.28)});
 m.normalScale.set(.246,.246);m.color.setRGB(1.701,1.545,1.366);
 m.onBeforeCompile=s=>{
  s.uniforms.crystals={value:D.tex.pebble};s.uniforms.slabRain=U.wet;
  s.fragmentShader=crystalFields+'uniform sampler2D crystals; uniform float slabRain;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec3 grain=texture2D(crystals,vMapUv*2.41).rgb;
   float mica=clamp(dot(grain,vec3(.29,.57,.14))-.173,-.19,.38);
   float pepper=texture2D(crystals,vMapUv*5.32+vec2(.54,.32)).b;
   float glint=texture2D(crystals,vMapUv.yx*17.1+vec2(.463,.272)).r;
   float pore=mix(.56,1.,smoothstep(.027,.089,glint));
   float occlusionChip=1.-.085*smoothstep(.27,.43,pepper);
   // 4-9 mm speckle in world space. The crystal profile becomes its area
   // average as the footprint grows beyond one grain.
   vec2 slabUv=mat2(.823,-.569,.569,.823)*vMapUv*285.;
   vec2 slabPixel=fwidth(slabUv);
   float footprint=max(slabPixel.x,slabPixel.y);
   float slabClose=1.-smoothstep(.52,1.92,footprint);
   vec2 minerals=inclusions(slabUv,footprint*.63)*slabClose;
   vec2 salt=inclusions(mat2(.453,.891,-.891,.453)*slabUv*1.83+.535,footprint)*(1.-smoothstep(.183,.893,footprint));
   float fleck=minerals.y+.77*salt.y;
   float rootDirt=1.-smoothstep(-.191,.176,vMapUv.y+mica*.167);
   float slabWet=slabRain*(.837+.14*smoothstep(.05,.28,pepper));
   diffuseColor.rgb*=(.981+.76*minerals.x+.296*salt.x)*(.976-.268*slabWet);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.759,.786,.644),rootDirt);
   diffuseColor.rgb*=(1.055+mica*.892)*(.856+clamp(pepper*.997,.0,.46))*pore*occlusionChip;`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(.849-.318*slabWet-.32*fleck+.07*mica,.273,.991);`)
 };
 let rock=new T.Mesh(baseGeo,m);place(rock,a,...l(0,0,1.57));rock.castShadow=rock.receiveShadow=true;obj.add(rock);
 addBox(...l(0,0,1.31),14.71,2.62,1.45,a);
 place(names,a,...l(0,0,1.57));obj.add(names);
 let slab=new RoundedBoxGeometry(5.74,.535,.728,4,.026),pos=slab.attributes.position;
 for(let k=0;k<pos.count;k++){
  const j=pos.getY(k)/.535+.5;
  pos.setXYZ(k,pos.getX(k)*(1.-.048*j),pos.getY(k),pos.getZ(k)*(1.-.266*j))
 }
 slab.computeVertexNormals();
 const motto=(u,v,h)=>l(u-1.318,v,h);
 let plinth=new T.Mesh(slab,D.mats.chalk);place(plinth,a,...motto(0,6.02,.276));plinth.receiveShadow=plinth.castShadow=true;obj.add(plinth);
 let enamel=standard('校训橙',0xdd4803,.346,.087,{emissive:0xd94a10,emissiveIntensity:.011});
 let words=letters('motto',5.242,...motto(0,6.377,.117),a,enamel,.074);words.rotateX(-.071);words.scale.y=.84;obj.add(words);
 addBox(...motto(0,6.08,.51),5.76,1.026,.9,a);
 for(let j=-4;j<=4;j++){
  obj.add(block('darkMetal',...motto(j*.612,6.151,.721),.019,.61,.032,a,false));
 }
 landscapeBed(obj,l,a); verges(obj,l,a);
 for(let k of [-1,1])for(let i=0;i<7;i++){
  let [u,v,w]=l(k*(i+1)*1.46,4.28,.225);
  addBox(u,v,w,1.41,.53,.61,a)
 }
 let bb=new Batch('石碑铺装与灯具');
 for(let j of [-5.3,-2.55,2.55,5.3]){
   bb.box('slate',...l(j,4.77,.115),.271,.22,.23,a);
   bb.box('lamp',...l(j,4.76,.22),.232,.034,.187,[-.27,a,0]);
   D.lights.push(spot(l(j,4.64,.326),l(.81*j,.68,1.6),18.6,8.6,0xffead0,.56,.972))
 }
 const soft=standard('校名石低位灯',0xcad4cf,.32,.1,{emissive:0xffdec0,emissiveIntensity:.15});
 D.updates.push(()=>{soft.emissiveIntensity=.15+6.2*U.night.value+.82*U.sky.value});
 for(let j of [-1.86,1.86]){
   bb.box('steel',...l(j,7.89,.014),.418,.031,.147,a,0x343739,false,false);
   bb.box(soft,...l(j,7.89,.031),.367,.011,.069,a,0xffffff,false,false);
   D.lights.push(spot(l(j,7.88,.085),motto(.73*j,6.38,.46),2.36,4.26,0xffebdb,.38,.925))
 }
 // Split-arm lighting visible at the right edge of the stone plaza.
 const pr=local(a,-68.93,417.7),top=8.368;
 bb.disk('steel',...pr(0,0,top*.5),.095,top,0,0xe5edee,12,true,.52);
 bb.disk('darkMetal',...pr(0,0,.323),.132,.646,0,0x90979a,12,true,.83);
 bb.disk('steel',...pr(0,0,.049),.216,.098,0,0x939694,8);
 bb.beam('darkMetal',pr(-.908,0,top+.076),pr(.926,0,top+.081),.066,.47,0x8e9496);
 bb.box('tint',...pr(0,0,top+.122),1.76,.052,.447,[.19,a,0],0x303d4a);
 for(let k of [-1,1]){
   let h=top-.112;
   bb.rod('steel',pr(0,0,h-1.06),pr(k*1.31,.166,h-.21),.046,0xeceff1,10);
   bb.box('steel',...pr(k*1.45,.19,h-.18),.66,.074,.346,[.12,a,k*.235],0xd9deda);
   bb.box(soft,...pr(k*1.45,.19,h-.236),.557,.04,.29,[.12,a,k*.235],0xffffff,false,false);
   D.lights.push(spot(pr(k*1.45,.19,h-.297),pr(k*5,2.2,.2),87,17.85,0xfff3d9,.096,.641))
 }
 D.colliders.push({center:pr(0,0,1.77),cylinder:[3.55,.122],group:'lamp'});
 obj.add(bb.flush());
 const [px,py,pz]=l(1.26,11.37,1.697);
 spawn('校名石',px,py,pz,...l(-.08,0,2.16),'地标',{desc:'一号桥北侧的校名石，背后是理学院。'});
 spawn('校训花坛',...l(-8.4,13.15,1.66),...l(-.62,1.6,2.03),'地标');
 D.sensors.push({pos:motto(0,6.83,1.2),label:'读校训',action:()=> '明德求是 · 日新自强'});
 landmarkGroup(obj,x,z,555)
}
function spot([x,y,z],aim,intensity,radius,c,cone,inner){return {x,y,z,aim,intensity,radius,c,cone,inner}}
function gateBuilding(parent){
 let x=-39.51,z=508.87,a=.489,g=H(x,z),l=local(a,x,z,g);
 const front=new Batch('一号门 · 入口'),root=front.group;
 let stone=new Soup(),glazing=new Soup();
 const w=13.75;
 for(let side of [-1,1]){
  let start=8.06;
  let map=(dist,deep,high)=>l(side*(start+dist),-.73+deep+Math.sin(dist*.179)*1.42,high);
  for(let i=0;i<22;i++){
   let p=i*w/22,q=(i+1)*w/22;
   let y1=8.86+1.58*Math.sin(.91+p*.143)-p*.041,y2=8.86+1.58*Math.sin(.91+q*.143)-q*.041;
   let left=map(p,.855,0),right=map(q,.855,0);
   stone.quad(left,right,map(q,.855,y2),map(p,.855,y1),0xfaf3df,(q-p)/3.2,y1/3.2,p/3.2,.2);
   // The low horizontal return window belongs to the wall itself.
   if(i<7){
    stone.quad(map(q,-.78,0),map(p,-.78,0),map(p,-.78,1.078),map(q,-.78,1.078),0xfcf9ec,(q-p)/3.2,.337,p/3.2);
    stone.quad(map(q,-.78,2.114),map(p,-.78,2.114),map(p,-.78,y1),map(q,-.78,y2),0xfcf9ec,(q-p)/3.2,(y1-2.114)/3.2,p/3.2);
    glazing.quad(map(q,-.706,1.043),map(p,-.706,1.043),map(p,-.706,2.14),map(q,-.706,2.14),0xe3ece6);
    for(let y of [1.086,2.099]){
      stone.quad(map(p,-.829,y),map(q,-.829,y),map(q,-.656,y),map(p,-.656,y),0xe8e6df);
      front.rod('ink',map(p,-.745,y),map(q,-.745,y),.029,0x383c3a,6)
    }
    if(i%2===0||i===5)front.box('darkMetal',...map(p,-.74,1.607),.038,1.032,.089,a);
   }else stone.quad(map(q,-.78,0),map(p,-.78,0),map(p,-.78,y1),map(q,-.78,y2),0xfcf9ec,(q-p)/3.2,y1/3.2,p/3.2);
   stone.quad(map(p,-.78,y1),map(p,.855,y1),map(q,.855,y2),map(q,-.78,y2),0xe9e5dc);
   if(!i||i===21){
    let d=i===0?0:w,yy=i===0?y1:y2;
    glazing.quad(map(d,-.779,0),map(d,.854,0),map(d,.854,yy),map(d,-.779,yy),0xb0bac4);
    for(let v of [-.78,.855])front.box('chalk',...map(d,v,yy*.5),.092,yy,.14,a,0xd7cdbb);
    for(let j=1;j<6;j++)front.box('darkMetal',...map(d,.023,yy*j/6),.04,.045,1.517,a)
   }
   if(i%2===1)front.rod('cement',map(q,.862,0),map(q,.862,y2),.006,0xd8cdb2,4,1,false);
   let mid=map((p+q)*.5,0,4.4);addBox(...mid,.76,9.05,1.62,a)
  }
  for(let j=1;j<8;j++)for(let k=0;k<11;k++)front.rod('cement',map(k*w/11,.86,j*1.09),map((k+1)*w/11,.86,j*1.09),.0065,0xddd2bc,4,1,false);
  for(let i=0;i<5;i++){
   const u=1.22+i*2.828,[fx,_,fz]=map(u,3.34,0),floor=H(fx,fz)-g;
   front.box('darkMetal',...map(u,3.34,floor+.045),.51,.104,.212,a,0x76716c,false,false);
   front.box('lamp',...map(u,3.34,floor+.099),.46,.022,.133,[.48,a,0],0xffedd9,false,false);
   D.lights.push(spot(map(u,3.27,floor+.173),map(u,.88,5.59),67,13.4,0xffe0b9,.462,.978))
  }
  // Letter backs follow the curved support across all six calligraphic glyphs.
  const at=w*.493;
  function mounted(mesh){
    const g=mesh.geometry=mesh.geometry.clone(),v=g.attributes.position;
    for(let j=0;j<v.count;j++){
      const t=at+side*v.getX(j);
      v.setZ(j,v.getZ(j)+1.42*(Math.sin(t*.179)-Math.sin(at*.179)));
    }
    g.computeVertexNormals();g.computeBoundingSphere();root.add(mesh)
  }
  if(side===1){
   mounted(letters('name',9.25,...map(at,.896,5.18),a,'ink',.108));
   const engrave=new T.Mesh(new T.PlaneGeometry(10.17,.408,72,1),sign('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','',{color:'#1b2b2c',ratio:25,weight:700,pixels:2048}));
   engrave.receiveShadow=true;mounted(place(engrave,a,...map(at,.873,4.27)))
  }else mounted(letters('emblem',3.984,...map(at,.904,4.66),a,standard('校徽铜色',0xc4652c,.4,.43),.081))
 }
 const slot=standard('校门 · 转角窄窗',0x28323d,.172,.576,{vertexColors:true,side:T.DoubleSide,envMapIntensity:1.28});
 root.add(glazing.toMesh(slot));
 let wall=standard('校门石料',0xffffff,.91,.01,{map:D.tex.plaster,side:T.DoubleSide,vertexColors:true,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.18,.18)});
 wall.color.setRGB(2.41,2.376,2.346);wall.normalScale.set(.106,.106);root.add(stone.toMesh(wall));
 for(let i of [-1,1]){
  front.box('lamp',...l(i*6.694,-.64,2.101),.079,.054,1.04,a);
  D.lights.push(spot(l(i*6.694,-.643,2.028),l(i*6.683,-.57,0),5.48,4.8,0xffefd6,.28,.862));
  entranceArm(front,l,a,i);
  for(let j=0;j<9;j++){
   front.disk('chalk',...l(i*(.77+j*.065),-3.4+.574*j,.385),.092,.77,0,0xf17736,8,false,.64);
   front.disk('aluminium',...l(i*(.77+j*.065),-3.4+.574*j,.58),.079,.116,0,0xffffff,8,false)
  }
  const k=l(i*3.201,i*6.406,0),f=H(k[0],k[2])-g;
  front.box('white',...l(i*3.201,i*6.406,f+.024),4.073,.057,.389,a,0xd8a126);
  for(let j=0;j<5;j++)front.box('tint',...l(i*(1.369+j*.913),i*6.406,f+.033),.4,.061,.398,a,0x151713);
 }
 front.box('cement',...l(0,-.28,.129),1.25,.261,6.36,a,0xe7ddcb,true);
 front.box('darkMetal',...l(0,-.27,1.578),1.32,2.64,2.21,a,0xffffff,true);
 front.box('glass',...l(0,.85,1.991),1.26,1.44,.047,a);
 front.box('aluminium',...l(0,-.27,3.012),1.83,.315,2.74,a);
 front.box('lamp',...l(0,1.123,2.947),1.65,.083,.077,a);
 D.lights.push(spot(l(0,1.21,2.841),l(0,1.63,.56),6.8,4.8,0xffe4b9,.34,.79));
 firstPass(root,l,a);
 const m=front.flush();parent.add(m);landmarkGroup(m,x,z,585);
 spawn('一号门',...l(5.12,23.37,1.7),...l(3.5,-.5,4.3),'校门',{desc:'沿一号桥向北，经过校名石进入理学院。'});
 if(D.modules?.gateways?.buildGateways){
  let batch=new Batch('校园出入口 · 二至八号门',new T.Group(),155);
  D.modules.gateways.buildGateways({H,root:parent,front:batch});parent.add(batch.flush());return
 }
 for(let q of D.g.poi.filter(q=>q.t==='gate'&&!['一号门'].includes(q.name)&&q.k!=='9007446715')){
  let [u,v]=q.p,dy=H(u,v),alpha={'二号门':.588,'三号门':.21,'四号门':.1,'五号门':-1.62,'六号门':-.99,'七号门':-1.7,'八号门':-1.48}[q.name]||0;
  let l=local(alpha,u,v,dy),a=new Batch('校园出入口 · '+q.name);
  const num='一二三四五六七八'.indexOf(q.name[0])+1;
  a.box('white',...l(-5.26,0,1.84),2.87,3.77,4.18,alpha,0xc2b193,true);
  a.box('glass',...l(-5.26,2.13,1.796),2.514,1.61,.12,alpha);
  a.box('steel',...l(-5.26,0,3.826),3.23,.15,5.36,alpha);
  a.box('steel',...l(5.87,.27,1.11),.31,2.19,.42,alpha,0xffffff,true);
  a.label(sign(q.name,'GATE   '+num,{ratio:2.5,color:'#283536',pixels:512}),...l(-5.26,2.137,3.13),1.97,.735,alpha);
  for(let side of [-1,1]){
   a.disk('darkMetal',...l(side*3.3,.8,.51),.103,1,alpha,0xffffff,8);
   a.disk('lamp',...l(side*3.3,.8,.84),.114,.152,alpha,0xffffff,8);
  }
  parent.add(a.flush());landmarkGroup(a.group,u,v,239);
  let fwd=l(0,-7,1.66),s=l(0,5.35,1.67);s[1]=H(s[0],s[2])+1.665;spawn(q.name,...s,...fwd,'校门')
 }
}
export function entrance(root){nameStone(root);gateBuilding(root)}

