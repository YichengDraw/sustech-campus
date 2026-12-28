import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PI,p3,at,clamp,mix} from '../center/kit.js';
import {frame,grade,surface,graphite,steel,texture} from './frame.js';
import {floor2,floor3,tY} from './training.js';
import {row} from './seats.js';
const floorRed=0xbe453a,slate=0x30464f;
function paddle(f,x,z,y){
 const {k,p}=f;
 const shapes=[];
 for(const [h,dy,c]of [[.006,0,0xd19d68],[.003,.0045,0xa1352e],[.003,-.0045,0x26272b]]){
  const g=new T.CylinderGeometry(.084,.084,h,24).scale(.946,1,1.078).translate(0,dy,-.041);
  shapes.push([g,c]);
 }
 shapes.push([new T.BoxGeometry(.026,.021,.121).translate(0,0,.076),0xddac71]);
 shapes.push([new T.BoxGeometry(.016,.023,.104).translate(0,0,.078),0x445c70]);
 for(const [g,c]of shapes){
  const count=g.attributes.position.count,tint=new T.Color(c),colors=new Float32Array(count*3);
  for(let i=0;i<count;i++)tint.toArray(colors,i*3);
  g.setAttribute('color',new T.BufferAttribute(colors,3));
 }
 const mesh=new T.Mesh(mergeGeometries(shapes.map(q=>q[0])),k.mm.weight);
 for(const [g]of shapes)g.dispose();
 const rot=f.a-.507;
 mesh.position.fromArray(p3(p(x,z),k.ground+y+.043));mesh.rotation.y=rot;
 mesh.name='乒乓球拍';mesh.castShadow=mesh.receiveShadow=true;k.loose.add(mesh);
 k.toys.push({mesh,pos:mesh.position.toArray(),yaw:rot,size:[.146,.022,.23],label:'拿起乒乓球拍',mass:.185,friction:.86,bounce:.124,drag:.186});
}
function table(f,x,z,b,play=false){
 const {k,p,a}=f,t=b+.76,c=0x14658a,w=1.525;
 // A rigid 2.74 m × 1.525 m playing surface and 15.25 cm net.
 f.ctr(x,t-.041,z,2.74,.082,w,c,'sport',0,false,true);
 for(const d of [-1,1]){
  const u=x+d*1.36;
  f.ctr(u,t+.003,z,.02,.006,w,0xe6efe9,'paint');
  f.ctr(x,t+.003,z+d*(w*.5-.01),2.74,.006,.02,0xe6efe9,'paint');
  f.ctr(x,t-.109,z+d*(w*.5-.027),2.67,.072,.039,0x1e414e,'alum');
  f.ctr(x+d*.847,b+.316,z,.083,.532,1.024,0x243945,'alum');
  for(const s of [-1,1]){
   f.ctr(x+d*.847,b+.386,z+s*.508,.085,.549,.077,0x375065,'alum');
   f.beam(x+d*.854,b+.088,z+s*.527,x+d*.854,b+.088,z+s*.585,.074,0x1e2427,'rubber','round');
   f.beam(x+d*.836,b+.143,z+s*.535,x+d*.408,t-.101,z+s*.535,.022,0x7b898f,'alum');
  }
  f.ctr(x,t+.042,z+d*(w/2+.126),.025,.222,.026,0x25383c,'alum');
  f.ctr(x,t-.079,z+d*(w/2+.055),.065,.029,.184,0x233338,'alum');
 }
 f.ctr(x,t+.003,z,2.737,.006,.005,0xf5f7f2,'paint');
 f.ctr(x,t+.147,z,.013,.011,w+.258,0xf3f4e9,'paint');
 k.face([f.pt(x,t,z-.89),f.pt(x,t,z+.89),f.pt(x,t+.148,z+.89),f.pt(x,t+.148,z-.89)],0x273742,'net',[[0,0],[9,0],[9,.75],[0,.75]]);
 k.solidBox(p(x,z),t+.076,.022,.153,w+.234,a);
 for(const d of [-1,1])k.solidBox(p(x+d*.845,z),b+.346,.105,.691,1.157,a);
 k.shadow(p(x,z),b,4.456,2.794,a);
 if(!play)return;
 const ball=new T.Mesh(new T.SphereGeometry(.02,16,12),new T.MeshStandardMaterial({color:0xffce76,roughness:.61}));
 ball.castShadow=ball.receiveShadow=true;ball.position.fromArray(p3(p(x-1.159,z),k.ground+t+.034));k.loose.add(ball);
 const prop={mesh:ball,pos:ball.position.toArray(),radius:.02,sport:'table',label:'拿起乒乓球',mass:.0027,friction:.37,bounce:.864,drag:.226};
 k.toys.push(prop);
 paddle(f,x-.854,z+.432,t);paddle(f,x+.921,z+.393,t);
 // A small ball feeder on the free end. The sphere uses the same dynamic
 // world as the basketballs, including gravity, collision and spin.
 f.ctr(x+1.197,t+.087,z-.55,.251,.174,.228,0x263841,'alum');
 f.ctr(x+1.061,t+.132,z-.55,.088,.094,.109,0x6d7b81,'alum');
 f.ctr(x+1.188,t+.184,z-.604,.099,.027,.057,0x79b58b,'line');
 k.action(p(x+1.176,z-.63),t+.319,'发一颗乒乓球',()=>{
  if(!prop.body)return;
  prop.reset();const v=p(x+1.051,z-.532);
  prop.body.setTranslation({x:v[0],y:k.ground+t+.216,z:v[1]},true);
  prop.body.setLinvel({x:-4.362,y:2.007,z:.719},true);
  prop.body.setAngvel({x:12,y:1,z:77},true);
  return '训练机发球';
 },1.98);
}
function overhead(f,b,H,stage=false){
 const {k}=f;
 for(let j=0;j<5;j++){
  const z=-17.759+j*4.68;
  f.ctr(8.291,H-.307,z,42.447,.231,.326,stage?0x464e52:0xc1c6c4,'alum');
  for(let i=0;i<8;i++){
   const x=-10.981+i*5.377;
   f.ctr(x,H-.503,z,1.632,.122,.188,0x778180,'alum');
   f.ctr(x,H-.577,z,1.515,.045,.147,0xf2f8fb,'lamp');
   if(j%2===1&&i%2===0)k.light(f.p(x,z),H-.707,6.77,7.136,0xe8f1ff);
  }
 }
 for(let i=0;i<6;i++){
  const x=-12.113+i*8.36;
  f.ctr(x,H-.188,-8.829,.31,.371,22.854,stage?0x414846:0xdadcd5,'alum');
 }
 for(const v of [-15.37,-5.637]){
  f.ctr(8.842,H-.256,v,42.82,.36,.58,stage?0x656f70:0xb5bfbc,'alum');
  for(let i=0;i<9;i++){
   const x=-11.172+i*4.971;
   f.ctr(x,H-.458,v,.763,.077,.443,0x68767b,'alum');
   for(let j=-2;j<=2;j++)f.ctr(x,H-.503,v+.071*j,.715,.025,.019,0x9ca8a6,'alum');
  }
 }
}
function tennis(f){
 const {k}=f,b=grade;
 k.zone='pong';
 f.ctr(8.07,b+.012,-8.768,43.726,.024,24.514,floorRed,'sport',0,false,true);
 for(let j=0;j<3;j++){
  const z=-16.359+j*7.527;
  for(let i=0;i<4;i++){
   const x=-6.474+i*9.912;
   table(f,x,z,b+.024,j===1&&i===0);
   for(const d of [-1,1]){
    f.ctr(x+4.819,b+.376,z+d*.442,.042,.701,.847,0x18535a,'sport',0,false,true);
    f.ctr(x+4.819,b+.736,z+d*.442,.054,.034,.892,0x788b8b,'alum');
    f.ctr(x+4.819,b+.068,z+d*.837,.223,.071,.184,0x394a4e,'rubber');
   }
  }
 }
 f.wall(-13.776,-20.945,-13.776,3.514,b,4.277,.142,0xd1dbd8,'solid',false,true);
 f.wall(29.942,-20.944,29.942,3.514,b,4.277,.149,0xc7ceca,'solid',false,true);
 f.wall(-13.744,-20.911,29.953,-20.911,b,4.274,.16,0xbfc7c9,'solid',false,true);
 for(const [u,U]of [[-13.837,-9.46],[-5.667,9.894],[13.346,29.962]]){
  f.gate(u,3.467,U,3.467,b,4.136,{pitch:1.356,split:2.445,sill:.451});
 }
 for(const x of [-7.588,11.631]){
  f.ctr(x,3.61,3.467,3.835,1.153,.187,slate,'alum');
  f.sign(x-1.269,3.582,x+1.269,3.582,3.354,.327,'乒乓球室','#e8eded');
 }
 const x=29.809;
 f.ctr(x,2.155,-8.708,.117,3.144,12.321,0x186e9c,'alum');
 f.sign(x-.069,-13.891,x-.069,-3.52,2.203,.89,'南方科技大学  ·  乒乓球','#e8f0ed');
 for(let i=0;i<3;i++){
  const z=-15.876+i*7.416;
  f.ctr(-13.164,b+.215,z,.491,.435,3.518,0x875e49,'wood',0,false,true);
  for(let j=0;j<5;j++)k.seat(f.p(-13.04,z-1.348+j*.674),b,-PI/2,'乒乓球馆长椅',.445);
 }
 overhead(f,b,floor2-.297);
 f.spawn('综合训练馆 · 乒乓球室',-3.468,-7.418,b+.024,-6.521,-8.842,1.043);
}
export function piano(f,x,z,b,featured){
 const {k,p,a}=f,dark=0x222423;
 f.ctr(x,b+.64,z,1.497,1.28,.44,dark,'alum',0,false,true);
 f.ctr(x,b+1.292,z,1.533,.058,.468,0x181e1f,'steel');
 f.ctr(x,b+.68,z+.319,1.523,.071,.265,0x1d1f21,'alum',0,false,true);
 f.ctr(x,b+.902,z+.229,1.282,.187,.036,0x272928,'alum');
 for(let i=0;i<52;i++){
  const u=x+(i-25.5)*.0244;
  f.ctr(u,b+.739,z+.331,.02284,.045,.156,0xfcf3df,'read');
  if(![1,4].includes(i%7)&&i<51)f.ctr(u+.0122,b+.767,z+.292,.013,.028,.102,0x161b1e,'rubber');
 }
 for(let i=-1;i<=1;i++)f.ctr(x+i*.095,b+.083,z+.312,.047,.031,.171,0xad8953,'steel');
 for(const d of [-1,1]){
  f.ctr(x+d*.673,b+.337,z+.354,.071,.65,.068,0x1e2324,'alum');
  f.ctr(x+d*.663,b+.042,z+.137,.137,.074,.656,0x1b1a1a,'alum');
  f.ctr(x+d*.263,b+.216,z+.975,.058,.427,.312,0x292622,'wood');
 }
 f.ctr(x,b+.456,z+.975,.693,.093,.399,0x513c33,'rubber',0,false,true);
 k.shadow(p(x,z+.201),b,2.078,1.038,a);k.shadow(p(x,z+.958),b,1.184,.729,a);
 k.seat(p(x,z+.999),b,-a,'琴凳',.496);
 if(featured){
  const pivot=new T.Group();pivot.position.fromArray(f.pt(x,b+.803,z+.223));pivot.rotation.y=a;k.getZone().add(pivot);
  const hinge=k.bind(pivot,()=>{
   f.ctr(x,b+.803,z+.333,1.316,.023,.221,0x272726,'alum');
   f.ctr(x,b+.807,z+.448,1.307,.043,.018,0x765729,'alum');
  });
  let open=false,phase=0;
  k.action(p(x,z+.412),b+.952,()=>open?'合上琴键盖':'掀开琴键盖',()=>{open=!open;return open?'琴键盖已打开':'琴键盖已合上';},1.97);
  k.updaters.push(dt=>{
   const t=open?1:0;if(phase===t)return;
   phase=clamp(phase+(open?1:-1)*dt*1.74,0,1);
   pivot.rotation.x=-phase*phase*(3-2*phase)*1.468;hinge.dirty=true;
  });
 }else f.ctr(x,b+.917,z+.237,1.306,.225,.027,0x2b2d2c,'alum');
}
function practice(f){
 const {k}=f;
 k.zone='pianos';
 for(const [b,h]of [[grade,floor2-.282],[floor2,floor3-.32]]){
  for(let j=0;j<4;j++){
   const x=-9.277+j*9.52,X=x+9.52,back=Math.min(tY(x),tY(X))-.438,mid=(x+X)*.5;
   f.gate(x,10.091,X,10.091,b,h-b,{pitch:1.426,doors:{width:2.392,label:'琴房入口',fixed:true,sign:'琴房 '+(j+1)},sill:.897,ratio:.42,wallColor:0xb9a68c});
   f.wall(x,10.111,x,tY(x)-.032,b,h,.162,0xceba96,'solid',false,true);
   f.ctr(mid,b+.014,(10.191+back)*.5,X-x-.116,.027,back-10.191,0xe9d0a4,'wood');
   if(b===grade){
    piano(frame(k,f.p(mid+1.459,back-1.477),PI),0,0,b+.027,j===0);
    f.ctr(x+.169,b+1.82,(back+10.24)/2,.158,1.798,back-11.864,0x5e6b69,'textile');
    for(let q=0;q<12;q++)f.ctr(x+.259,b+1.82,mix(11.448,back-1.543,q/11),.035,1.787,.038,0x947658,'wood');
   }else{
    // Flexible club rooms above the rehearsal suites.
    f.ctr(mid,b+.776,14.594,5.059,.114,1.31,0xcead81,'wood',0,false,true);
    for(const d of [-1,1]){
     f.ctr(mid+d*2.077,b+.37,14.594,.116,.734,1.129,0x60625c,'alum');
     for(let i=-2;i<=2;i++){
      const u=mid+i*.859,v=14.594+d*1.102;
      f.ctr(u,b+.448,v,.486,.134,.447,0x40625b,'textile',0,false,true);
      f.ctr(u,b+.727,v+d*.211,.472,.557,.079,0x49655e,'textile');
      f.posts(u,v,b,b+.39,.044,steel,false);
      k.seat(f.p(u,v),b,d===1?0:PI,'活动室座位',.51);
     }
    }
   }
   for(const d of [-1,1])f.ctr(mid+d*1.952,h-.11,14.848,1.782,.091,.174,0xffeed4,'lamp');
   k.light(f.p(mid,14.436),h-.224,7.78,6.38,0xffe9cc);
  }
  f.wall(28.803,10.112,28.803,18.752,b,h,.142,0xbd9773,'solid',false,true);
 }
 f.spawn('综合训练馆 · 琴房',-4.44,15.988,grade,-3.164,19.132,1.136);
}
function hall(f){
 const {k}=f,b=floor2,t=floor3-.333;
 k.zone='activity';
 f.ctr(6.621,b+.017,-8.962,46.78,.032,23.509,0x8d7867,'textile');
 for(const x of [-16.665,29.981])f.wall(x,-20.821,x,3.514,b,t,.149,0x49565b,'solid',false,true);
 for(const z of [-20.894,3.47]){
  const ranges=z>0?[[-16.675,-12.068],[-8.367,14.624],[18.53,29.954]]:[[-16.688,29.979]];
  for(const [u,U]of ranges){
   f.wall(u,z,U,z,b,t,.172,0xb5a184,'solid',false,true);
   const n=Math.max(1,Math.round((U-u)*2.062));
   for(let i=0;i<n;i++)f.ctr(mix(u,U,(i+.5)/n),(b+t)/2,z-Math.sign(z)*.145,.083,t-b-.05,.139,0x986a43,'wood');
  }
 }
 for(const x of [-10.127,16.607]){
  f.ctr(x,t-.642,3.466,3.998,1.285,.244,slate,'alum');
  f.sign(x-1.591,3.603,x+1.591,3.603,t-.91,.316,'多功能活动中心','#eee4cf');
 }
 f.ctr(24.584,b+.233,-8.4,9.32,.466,15.511,0x9d6a42,'wood',0,false,true);
 f.stairs(18.682,-8.158,19.932,-8.158,2.778,b+.032,b+.466,{count:3,edge:false,stone:0x9d6942,stairsMat:'wood'});
 for(let j=0;j<11;j++)for(const [z,Z]of [[-16.68,-9.58],[-7.2,-.1]]){
  row(f,.57+j*1.416,z,Z,b+.032,1,[0x5b6564,0x536764,0x526c6b],'多功能活动中心座席',.586);
 }
 // A retractable projection screen above the low stage.
 const x=28.62,z=-8.308;
 f.ctr(x+.21,b+2.238,z,.348,3.593,11.238,0x384143,'alum');
 f.ctr(x-.12,b+3.801,z,.194,.173,8.764,0x8d9496,'alum');
 const map=texture(1024,400,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#143e43');g.addColorStop(1,'#255555');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<22;i++){c.strokeStyle='rgba(133,189,156,.34)';c.lineWidth=1.5;c.beginPath();c.ellipse(858,240,240-i*5,107+i*1.72,-i*.064,0,PI*2);c.stroke();}
  c.textBaseline='middle';c.textAlign='left';c.fillStyle='#eee3ba';
  c.font='500 30px Arial,sans-serif';c.fillText('SUSTech',85,104);
  c.fillStyle='#ecf2f1';c.font='600 60px "Noto Sans CJK SC",sans-serif';c.fillText('学生活动中心',82,197);
  c.font='400 27px Arial,sans-serif';c.fillText('Student Activity Center',86,281);
 });
 const panel=new T.Mesh(new T.PlaneGeometry(8.503,2.774),new T.MeshBasicMaterial({map,toneMapped:false}));
 panel.position.fromArray(f.pt(x-.154,b+2.355,z));panel.rotation.y=-PI*.5;k.getZone().add(panel);
 f.ctr(21.562,b+1.01,-3.215,.711,1.132,.792,0x73503a,'wood',0,false,true);
 f.ctr(21.562,b+1.593,-3.215,.79,.082,.901,0xae8769,'wood');
 let visible=true;
 k.action(f.p(21.47,-3.187),b+1.718,()=>visible?'关闭投影':'开启投影',()=>{panel.visible=visible=!visible;return visible?'投影已开启':'投影已关闭';},2.5);
 for(const s of [-1,1]){
  const v=z+s*6.385;
  f.ctr(27.312,b+1.433,v,.812,1.926,.773,0x292d30,'alum',0,false,true);
  for(const y of [b+1.094,b+1.853])f.beam(26.891,y,v,26.855,y,v,.287,0x11171b,'rubber','disc');
  f.ctr(24.188,b+3.933,v,2.495,.147,.198,0xddd3ad,'lamp');
 }
 overhead(f,b,t,true);
 f.spawn('综合训练馆 · 多功能活动中心',-6.865,-8.966,b,25.977,-8.613,b+1.823);
}
export function trainingRooms(f){
 tennis(f);practice(f);hall(f);
}
