import {D,T,PI,TAU,rng,V,col,standard,clamp,yAxis,lerp} from './base.js';
import {Batch,Soup,sign,block,paintTexture,CN} from './geom.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const models=new Map();
const roundBox=new RoundedBoxGeometry(1,1,1,1,.083),curved=new RoundedBoxGeometry(1,1,1,1,.154);
function prototype(id,builder){
 if(models.has(id))return models.get(id);
 let g=new Batch('教学设备');
 builder(g);const solid=g.flush();
 const out=new Soup(),matrix=new T.Matrix4(),v=new T.Vector3(),n=new T.Vector3(),rgb=new T.Color(),normalMatrix=new T.Matrix3();
 solid.traverse(m=>{
  if(!m.isInstancedMesh)return;
  let {position:p,normal:a,uv}=m.geometry.attributes;
  for(let k=0;k<m.count;k++){
   m.getMatrixAt(k,matrix);normalMatrix.getNormalMatrix(matrix);
   if(m.instanceColor)m.getColorAt(k,rgb);else rgb.set(0xffffff);
   let first=out.p.length/3;
   for(let j=0;j<p.count;j++){
    v.fromBufferAttribute(p,j).applyMatrix4(matrix);n.fromBufferAttribute(a,j).applyNormalMatrix(normalMatrix);
    out.p.push(v.x,v.y,v.z);out.n.push(n.x,n.y,n.z);out.uv.push(uv.getX(j),uv.getY(j));
    let ao=.63+.31*clamp(v.y*1.72,0,1)+.08*n.y;
    out.c.push(rgb.r*ao,rgb.g*ao,rgb.b*ao)
   }
   if(m.geometry.index)for(let i of m.geometry.index.array)out.i.push(first+i);
   else for(let i=0;i<p.count;i++)out.i.push(first+i)
  }
  m.dispose()
 });
 const geo=out.toGeo();geo.name=id;models.set(id,geo);return geo
}
const rod=(b,p,q,r,c,n=5,t=1)=>b.rod('white',p,q,r,c,n,t);
const box=(b,x,y,z,w,h,d,c,a=0)=>b.box('white',x,y,z,w,h,d,a,c);
const rounded=(b,x,y,z,w,h,d,c,a=0,g=roundBox)=>b.put(g,'white',x,y,z,w,h,d,a,c);
export function seatGeo(style,seat,back=seat){
 return prototype('椅 · '+[style,seat,back],b=>{
  const fixed=style==='fixed',caster=style==='caster'||style==='ice',pod=style==='pod',office=style==='office',unit=style==='tablet',steel=style==='tube',seminar=style==='ply';
  let mesh=style==='meshGrey'||style==='meshInk',pale=style==='meshGrey';
  let frame=office||fixed?0x343c42:0xc7cacb;
  if(mesh){
   const rim=pale?0x9d99a0:0x292c30,base=pale?0xb4b5b4:0x9e9d9a;
   rod(b,[0,.113,0],[0,.366,0],.032,base,7);
   rod(b,[0,.263,0],[0,.416,0],.041,rim,7);
   box(b,0,.381,0,.205,.046,.214,rim);
   for(let j=0;j<5;j++){
    const c=Math.cos(TAU*j/5),s=Math.sin(TAU*j/5),x=c*.252,z=s*.252;
    b.beam('white',[0,.147,0],[x,.077,z],.023,.04,base);
    rod(b,[x,.086,z],[x,.049,z],.013,rim,5);
    rod(b,[x-s*.024,.034,z+c*.024],[x+s*.024,.034,z-c*.024],.032,0x302f33,7);
   }
   for(let j of [-1,1]){
    const x=.215*j;
    const line=[[x*.74,.383,.104],[x*.92,.45,.176],[x*.964,.551,.183],[x,.682,.176],[x*1.038,.824,.218],[x,.906,.249]];
    for(let i=1;i<line.length;i++)rod(b,line[i-1],line[i],.015,rim,5);
    rod(b,[x*.78,.396,-.023],[x*1.125,.478,-.026],.019,rim,5);
    rod(b,[x*1.125,.478,-.026],[x*1.125,.628,-.073],.016,rim,5);
    rod(b,[x,.589,.176],[x*1.125,.633,.071],.014,rim,5);
    box(b,x*1.125,.635,-.03,.044,.019,.247,rim,[.037,0,0])
   }
   box(b,0,.511,.19,.425,.026,.024,rim,[-.166,0,0]);
   rod(b,[-.219,.904,.25],[.219,.904,.25],.014,rim,6);
   rounded(b,0,.432,-.012,.441,.061,.422,seat,[-.042,0,0],curved);
   return
  }
  if(fixed){
   box(b,0,.094,.025,.41,.055,.28,frame);
   rod(b,[0,.08,.037],[0,.392,.065],.047,frame,8);
   for(let u of [-.215,.215]){
    box(b,u,.542,.043,.035,.293,.047,frame);
    rounded(b,u,.689,.046,.057,.053,.292,0x30363a,[.094,0,0])
   }
  }else if(office||caster||pod||unit){
   rod(b,[0,.123,0],[0,.448,0],.038,frame,7);
   for(let j=0;j<5;j++){
    let x=Math.cos(TAU*j/5)*.247,z=Math.sin(TAU*j/5)*.247;
    b.beam('white',[0,.144,0],[x,.08,z],.034,.048,frame);
    b.disk('white',x,.055,z,.033,.065,0,0x303337,6,false)
   }
   if(pod){
    b.disk('white',0,.114,0,.288,.036,0,0x737f87,15);
    b.disk('white',0,.151,0,.119,.078,0,0x8e979d,10);
    for(let k of [-1,1]){
     rod(b,[k*.213,.133,.093],[k*.253,.518,.062],.021,0x737c83,6);
     rounded(b,k*.236,.55,.03,.044,.15,.324,seat,[.18,0,0])
    }
   }
   if(style==='ice'){
    for(let s of [-1,1]){
     const x=s*.222;
     rod(b,[s*.188,.385,-.159],[x,.619,-.167],.016,0xf4f3f3,6);
     rod(b,[x,.619,-.167],[x,.601,.115],.017,0xf3f2f1,6);
     rod(b,[x,.601,.115],[x,.556,.198],.015,0xf3f2f1,6);
     rod(b,[x,.516,.17],[x,.852,.236],.012,0xf7f7f7,6)
    }
    rod(b,[-.221,.865,.241],[.221,.865,.241],.013,0xf5f5f7,6)
   }
   if(unit||pod){
    b.beam('white',[.054,.296,0],[.34,.29,-.122],.043,.044,0xa5a8ab);
    rod(b,[.34,.29,-.122],[.32,.695,-.28],.022,0x677277);
    rounded(b,.147,.707,-.345,.492,.037,.314,0xd9dad4)
   }
  }else{
   for(let s of [-1,1]){
    let x=s*.19,xf=s*.218;
    rod(b,[xf,.019,-.216],[x,.441,-.157],.013,frame);
    rod(b,[xf,.019,.23],[x,.442,.149],.013,frame);
    rod(b,[x,.402,-.16],[x,.401,.173],.015,frame);
    for(let z of [-.216,.23])b.disk('white',xf,.016,z,.016,.028,0,0x424844,6,false)
   }
  }
  let wide=fixed?.477:seminar?.41:.438;
  // A continuous pressed shell with a flared upper edge and a lumbar bend.
  const shape=seminar?[[.164,.428],[.192,.633],[.217,.838]]:[[.147,.413],[.188,.461],[.186,.558],[.21,.673],[.251,.784],[.245,.873]];
  if(fixed||office){
   rounded(b,0,.68,.226,.466,.512,.084,back,[.163,0,0],curved);
   for(let s of [-1,1])box(b,s*.125,.552,.179,.028,.218,.026,frame,[.21,0,0])
  }else{
   for(let i=1;i<shape.length;i++){
    let [z,y]=shape[i-1],[q,d]=shape[i],dx=q-z,dy=d-y;
    let ratio=pod?1.058:.89+.119*Math.pow((d-.4)/.49,2);
    const angle=Math.atan2(dx,dy);
    for(let s of [-1,1]){
     box(b,s*wide*ratio*.249,(d+y)*.5,(z+q)*.5,wide*ratio*.511,Math.hypot(dx,dy)+.008,.023,back,[angle,-s*.112,0])
    }
   }
  }
  rounded(b,0,.436,-.016,wide,fixed||office?.079:.044,.429,seat,[-.035,0,0]);
  if(!seminar&&!fixed&&!office)rounded(b,0,.441,-.202,.376,.044,.065,seat,[.31,0,0],curved)
 })
}
export function deskGeo(w,d,style='standard',tone=0xf0eeeb){
 w=+w.toFixed(2);d=+d.toFixed(2);
 return prototype('桌 · '+[w,d,style,tone],b=>{
   let panel=style==='fixed'||style==='computer'||style==='book',computer=style==='computer',stage=style==='stage',steel=style==='wood'?0x777674:0xc5cacc;
   let h=stage?.926:.732;
   rounded(b,0,h,0,w,.042,d,tone);
   box(b,0,h-.032,0,w-.07,.024,d-.048,0xb1b6b5);
   for(let u of [-w/2+.121,w/2-.121]){
    if(panel){
     box(b,u,h*.5,0,.044,h-.05,d-.055,computer?0xf4f3f2:tone)
    }else{
     box(b,u,.061,0,.04,.047,d-.048,steel);
     box(b,u,h*.491,-d*.18,.052,h-.073,.084,steel,[.154,0,0]);
     box(b,u,h-.06,0,.046,.046,d-.048,steel);
     for(let z of [-d*.389,d*.389])b.disk('white',u,.024,z,.026,.042,0,0x31383a,6)
    }
   }
   if(panel){
    box(b,0,h*.622,-d*.5+.032,w-.037,h*.664,.031,computer?0xe4e3df:tone);
    if(computer){
     box(b,0,h+.119,-d*.483,w-.015,.222,.021,0x3d4147);
     box(b,-w*.36,h*.67,0,.144,.326,d*.74,0x292f36)
    }
   }else{
    box(b,0,h-.207,-d*.5+.056,w-.244,.271,.023,0xd4d7d2);
    box(b,0,h-.131,.027,w-.29,.019,.265,steel)
   }
 })
}
export function pcGeo(){
 return prototype('键鼠与液晶屏',b=>{
  const ink=0x161c24;
  rounded(b,0,.245,-.103,.522,.31,.043,ink,[-.122,0,0]);
  box(b,0,.242,-.079,.489,.274,.006,0x1e343c,[-.122,0,0]);
  box(b,0,.246,-.13,.358,.228,.04,0x15191d,[-.122,0,0]);
  box(b,0,.098,-.157,.052,.202,.046,ink);rounded(b,0,.016,-.079,.193,.022,.193,ink);
  rounded(b,-.027,.023,.168,.361,.022,.121,ink,[-.05,0,0]);
  for(let i=0;i<5;i++)box(b,-.026,.036-i*.0008,.128+i*.019,.35,.007,.015,0x363c41);
  b.oval('white',.226,.029,.168,.032,.023,.051,0,ink,7);
  box(b,.231,.104,-.065,.008,.004,.003,0x81e0cd)
 })
}
export function acGeo(){
 return prototype('天花风口',b=>{
  box(b,0,-.025,0,.858,.051,.858,0xdbddde);
  for(let i=0;i<4;i++){
   const a=i*PI/2,dx=Math.sin(a),dz=Math.cos(a);
   box(b,dx*.331,-.057,dz*.331,.57,.021,.09,0x696967,a);
   for(let h=0;h<3;h++)box(b,dx*(.302+h*.03),-.069,dz*(.302+h*.03),.583,.009,.014,0xb3b5b5,a)
  }
  box(b,0,-.058,0,.494,.028,.494,0xc2c6ca);
  for(let i=-8;i<=8;i++)box(b,0,-.074,i*.026,.446,.007,.019,0xaaadb0)
 })
}
export function teachersDesk(){
 return prototype('讲台',b=>{
  const body=0x505861,steel=0xc4c9cc;
  for(let s of [-1,1]){
   box(b,s*.646,.049,0,.07,.079,.71,steel);box(b,s*.646,.49,-.101,.074,.872,.094,steel);
   box(b,s*.646,.896,0,.073,.063,.704,steel)
  }
  rounded(b,0,.951,0,1.49,.066,.74,0xe5e2db);
  box(b,0,.732,.285,1.361,.401,.091,body);
  box(b,0,1.042,.298,1.407,.225,.052,0x656d72);
  box(b,.113,1.133,.021,.519,.306,.049,0x23272c,[.613,0,0]);
  rounded(b,-.461,.992,-.051,.221,.04,.136,0x383d45);
  rod(b,[-.448,.981,.194],[-.448,1.216,.139],.008,0x242a2e,5);
  rod(b,[-.448,1.216,.139],[-.448,1.33,-.035],.011,0x242a2e,5);
  rod(b,[-.448,1.33,-.035],[-.448,1.354,-.089],.021,0x242a2e,6);
  box(b,.518,.506,-.072,.218,.709,.424,body);
  for(let k of [0,1,2])box(b,.524,.734-.061*k,.146,.15,.025,.009,0x171c28)
 })
}
export function classroomMaterials(){
 if(D.mats.equipment)return;
 standard('equipment',0xffffff,.638,.11,{vertexColors:true,side:T.DoubleSide});
 standard('enamel',0xffffff,.39,.08);
 standard('smokedTV',0x142026,.111,.33,{envMapIntensity:1.65});
 standard('whitePaper',0xe4e4e4,.85,.044);
 standard('eduFrame',0x292e34,.44,.38);
 let carpet=paintTexture('教室地毯',512,512,(c,w,h)=>{
   let a=c.createImageData(w,h),r=rng(8112);
   for(let z=0;z<h;z++)for(let x=0;x<w;x++){
    let j=(z*w+x)*4,grain=r()*65+(x%3)*6+Math.sin(x*12+z*.42)*7,check=(x>>7)+(z>>7),weave=(check&1?x:z)%12;
    let C=145+grain+weave*.92+((check&1)?5:0);
    if(x%128===0||z%128===0)C*=.79;
    a.data.set([C*.97,C*.995,C,255],j)
   }c.putImageData(a,0,0)
 });
 carpet.wrapS=carpet.wrapT=T.RepeatWrapping;
 standard('eduCarpet',0xffffff,.95,0,{map:carpet,side:T.DoubleSide,vertexColors:true});
 const terminal=paintTexture('教学桌面',256,144,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#083045');g.addColorStop(.62,'#137b90');g.addColorStop(1,'#92dfd9');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<9;i++){c.beginPath();c.moveTo(i*30-85,h);c.bezierCurveTo(85+i*15,35,44+i*29,112,w+18,45+i*6);c.lineTo(w,h);c.fillStyle='rgba(3,20,45,.056)';c.fill()}
  c.fillStyle='#fff';c.font='600 15px '+CN;c.fillText('SUSTech',16,124);
  c.font='10px '+CN;c.fillText('南方科技大学',17,105);
  c.fillRect(15,84,89,1)
 });
 D.mats.terminal=new T.MeshBasicMaterial({map:terminal,name:'教学桌面'});
}

