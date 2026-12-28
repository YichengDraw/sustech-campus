// Pycnonotus sinensis, in metres. The primary frame follows the trunk.
// Feet stay on the twig while the body breathes and the head swivels.
import * as T from 'three';
import {TAU,clamp,smooth,lerp,rng} from '../../src/base.js';
import {Sculpt,solid,tone,section,facialDetails} from './sculpt.js';
import {lychee,perch,twig} from './lychee.js';
import {observation} from '../watch.js';
const c=Math.cos,s=Math.sin,abs=Math.abs,pi=Math.PI;
const torso=[
 [-.073,-.003,.0006,.0005],[-.062,-.0031,.0075,.0064],[-.048,-.001,.0114,.01],
 [-.035,-.002,.016,.0165],[-.017,-.0041,.022,.0229],[0,-.003,.025,.0265],
 [.017,-.001,.0241,.0256],[.032,.0011,.0206,.0215],[.041,.003,.0158,.0177],
 [.048,.0058,.0104,.0111],[.051,.007,.0056,.0079],[.053,.008,.0003,.0002]
];
function plumage(){
  const a=new Sculpt(),r=rng(7422);
  a.body(torso,42,34,(x,h,n,u,v)=>{
    const w=h+.050*s(5*n+u*72)+.038*c(118*v+27*u);
    let hue=w>.27?0x877855:w>-.38?0x917f62:w>-.67?0xc3ac83:0xf8eccc;
    if(x>.012&&h<.3)hue=x>.037+.002*c(19*n)&&w<-.34?0xf8f3de:0x998769;
    if(x<-.046)hue=w<0?0xeee6c6:0x66533b;
    return tone(hue,1+.079*c(x*1291+v*TAU*13)+.04*s(u*49+v*TAU*9))
  },{uv:3.4});
  function feather(sign,x0,x1,a0,a1,width,base,hue,tip){
    a.patch(7,6,(u,v)=>{
      const e=2*v-1,k=Math.max(.003,s(pi*(.15+.85*u)))**.492;
      const x=lerp(x0,x1,u)+width*.008*k*e*e;
      const [y,W,H]=section(torso,x),theta=lerp(a0,a1,u)+e*k*width;
      const lift=(base+.00055*(1-e*e))*smooth(0,.176,u)+tip*u;
      const light=.84+.136*u+.42*abs(e)**4+.24*(1-smooth(0,.39,abs(e)));
      const col=tip>.0013&&e<-.83?0x423728:hue;
      a.point(x,y+(H+lift)*c(theta),sign*(W+lift)*s(theta),tone(col,light),u*.63+abs(e)*.09,v*.102)
    },sign>0)
  }
  for(let side of [-1,1]){
    for(let k=0;k<8;k++){
      const t=k/7;
      feather(side,.009-.017*t,-.057+.017*t,.93+.911*t,.79+1.15*t,.21,.0017,
        [0x635432,0x8d7432,0xb9a54a,0xc8ad4d,0xb19b3d,0xa88d39,0x8b7331,0x70603d][k],.0015)
    }
    for(let row=0;row<4;row++)for(let j=0;j<6;j++){
      const a=.26+.221*j+.065*r();
      const x=.021-row*.007+r()*.008;
      feather(side,x,x-.022-.004*row-r()*.005,a,a+.16+r()*.198,.187+r()*.074,
        .00215+.00069*r(),[0x8f805f,0x86774d,0x7d765d,0x9e8c6f,0xa79369][Math.floor(5*r())],.00062)
    }
  }
  return a.finish()
}
function rectrices(){
  const a=new Sculpt();
  // Dense overlapping vanes keep the tail opaque in an edge-on view.
  a.body([[-.116,-.0145,.0002,.0002],[-.113,-.0145,.0056,.003],
    [-.101,-.012,.0086,.0033],[-.081,-.009,.0084,.003],[-.059,-.0065,.008,.0034],
    [-.036,-.0043,.0068,.0021]],13,10,(x,h)=>h>.37?0x625138:0x88703c,{uv:1.2});
  for(let i=-4;i<=4;i++){
    const h=i/4;
    a.patch(8,4,(u,v)=>{
      const e=2*v-1,width=Math.max(.002,s(pi*(.16+.84*u)))**.315;
      const x=-.036-u*(.081-.003*abs(h));
      const z=h*(.0044+.0042*u)+.0032*e*width;
      const y=-.0041-.0092*u+.003*s(pi*u)-.0057*h*h+.0009*width*(1-e*e);
      const hue=u>.935?0xada27a:abs(e)>.77?0xb99a42:abs(h)>.27?0x806d33:0x625331;
      a.point(x,y,z,tone(hue,.8+.18*c(u*7)+.21*e*e),u*.62, v*.11)
    })
  }
  return a.finish()
}
function face(){
  const a=new Sculpt(),b=new Sculpt(),jaw=new Sculpt(),eyes=new Sculpt();
  const skull=[[-.022,.0003,.0003,.001],[-.019,.0015,.009,.0091],[-.015,.002,.0129,.0142],
    [-.009,.0012,.0154,.0165],[-.001,.0004,.0154,.0162],[.006,-.0009,.0133,.0142],
    [.011,-.002,.0092,.0115],[.015,-.003,.0041,.0068],[.016,-.003,.0005,.0002]];
  let last,axis,H;
  a.body(skull,48,45,(x,h,n,u,v)=>{
    if(x!==last){last=x;const q=section(skull,x);axis=q[0];H=q[2]}
    // Pigment boundaries follow the eye and beak, independent of head yaw.
    // Feather edges transition over a fraction of a millimetre.
    const y=axis+h*H+.00027*s(71*u+n*4)+.00019*c(u*178+TAU*v*7);
    let rgb=tone(0x332e2d,.91+.35*h);
    function glaze(hue,k){
      if(k<=0)return;
      const dest=tone(hue,1);
      for(let i=0;i<3;i++)rgb[i]=lerp(rgb[i],dest[i],k)
    }
    glaze(0x6e5440,1-smooth(-.007,.0003,y));
    glaze(0x2d231f,smooth(-.016,-.008,x)*(1-smooth(.002,.006,abs(y-.23*x))));
    const left=(x+.0115)/.00954,top=(y-.0027+.306*(x+.0115))/.0055;
    glaze(0xfff8eb,1-smooth(.633,1.35,left*left+top*top));
    const ear=((x+.0084)/.0043)**2+((y+.007)/.0028)**2;
    glaze(0xffeed1,1-smooth(.37,1.4,ear));
    glaze(0xfff9e9,smooth(-.0023,.0026,.89*x-.0103-y));
    return tone(rgb,1+.077*c(141*u+48*v)+.052*c(13*u+104*v))
  },{uv:1.882});
  // Slightly decurved tip, paler nostril and lower mandible.
  const upper=[[.007,.0029,.005,.0021],[.0135,.00444,.0041,.00327],[.019,.00566,.0026,.00248],
    [.023,.006,.0014,.00154],[.0263,.00568,.00061,.00086],[.0272,.005,.0001,.00012]];
  b.body(upper,17,12,(x,h)=>tone(0x494140,.51+1.07*smooth(.08,.95,h)));
  const lower=[[0,0,.003,.00165],[.004,.0003,.0038,.00156],[.011,.00265,.0021,.0009],
    [.015,.0042,.0011,.00055],[.0168,.0047,.0001,.0001]];
  jaw.body(lower,12,9,(x,h)=>h>.5?0x66534a:0x262221);
  for(let i of [-1,1]){
    b.ellipse(.0161,.0059,.0033*i,.00129,.00053,.00021,0x121113,10,5,.155*i,.31)
  }
  facialDetails(eyes,[.00018,.0001,.015,.00249],0x563422,tone(0xfffefa,4.8));
  return {skull:a.finish(),mask:b.finish(),jaw:jaw.finish(),eyes:eyes.finish()}
}
function feet(){
  const a=new Sculpt();
  for(let sign of [-1,1]){
    const z=sign*.0052+sign*.001;
    const x=sign*.0067;
    const top=.0069;
    twig(a,7,[[x-.0035,.029,z*.67,.00174],[x-.0055,.014,z*.75,.00127],[x,top,z*.23,.00127]],0x483e32);
    for(let digit=-1;digit<=1;digit++){
      const xx=x+digit*.0026,sg=sign;
      twig(a,5,[[x,top,z*.21,.00082],[xx+.0014,.006,sg*.0039,.00076],
        [xx+.0019,.0028,sg*.0059,.00066],[xx+.002,-.0009,sg*.00586,.00049],
        [xx+.0016,-.00235,sg*.00489,.00012]],0x39352d)
    }
    twig(a,6,[[x,top,.0008*sign,.00089],[x-.0031,.0057,-sign*.0028,.00072],
      [x-.004,.0016,-sign*.006,.00052],[x-.0034,-.0012,-sign*.0058,.0001]],0x1f1e1d)
  }
  return a.finish()
}
function spread(sign){
  const a=new Sculpt();
  // Arched secondaries give way to the narrower, dark-tipped primaries.
  for(let i=0;i<14;i++){
    const t=i/13;
    a.patch(6,4,(u,v)=>{
      const e=2*v-1,width=Math.max(.001,s(pi*(.12+.88*u)))**.38;
      const x=-.013+.021*t-.063*u+.071*u*t+.011*width*e;
      const y=.006*s(pi*u)+.002*s(t*4)+.0015*(1-e*e)*width;
      const z=sign*(.01+u*(.036+.095*t-.030*t**6)+e*.004*width);
      const col=u>.76?0x453c31:t>.5?0x918139:0x837355;
      a.point(x,y,z,tone(col,.87+.35*e*e),u,v*.29)
    },sign>0)
  }
  return a.finish()
}

function buildBird(m){
  const bird=new T.Group(),torso=new T.Group(),head=new T.Group(),faceParts=face();
  bird.name='步道公园 · 白头鹎';
  const tail=solid(rectrices(),m.body,'白头鹎 · 尾羽');
  const crown=solid(faceParts.skull,m.body,'白头鹎 · 白枕与颊羽');
  const mask=solid(faceParts.mask,m.head,'白头鹎 · 上喙');
  const eyes=solid(faceParts.eyes,m.head,'白头鹎 · 双眼');
  const lower=solid(faceParts.jaw,m.head,'白头鹎 · 下喙');
  const claws=solid(feet(),m.feet,'白头鹎 · 爪趾');
  lower.position.set(.0097,-.0008,0);
  head.add(crown,mask,lower,eyes);head.scale.setScalar(1.052);
  torso.add(solid(plumage(),m.body,'白头鹎 · 体羽与折翼'),tail,head);
  const wings=[-1,1].map(z=>{
    const wing=solid(spread(z),m.body,'白头鹎 · 展翼');
    wing.position.set(.013,.009,.008*z);
    torso.add(wing);return wing
  });
  bird.add(torso,claws);
  function pose(t,alert,flight,hop,nap,yaw,pitch){
    const beat=TAU*11.4*t;
    const look=alert*(.51+.49*s(t*3.16));
    const bob=.0011*s(t*6.2)-.0062*nap+.0026*alert+.0013*c(t*4.17);
    torso.position.set(-.004,.0494+bob,0);
    torso.rotation.z=.701+.028*s(t*4.91)-.103*nap+.035*look-.345*flight+pitch;
    head.position.set(.0548-.006*nap,.0121+.0012*alert,0);
    const turn=.36*s(t*1.6)+.137*c(t*.72)+.179*c(t*3.5);
    const blink=1-smooth(.012,.074,abs((t+.21*s(t*2.3))%4.74-2.26));
    eyes.scale.y=.999-.97*Math.max(blink,nap);
    const glance=lerp(turn,.016-.147*c(4.6*t)-.53*Math.max(0,s(3.17*t))**7,alert);
    head.rotation.set(.077*s(t*3)+.101*look,(1-flight*.82)*glance,
      -torso.rotation.z-.043+.099*s(t*5.1)-.479*nap+.077*alert,'ZYX');
    const tick=((t+.47)%4.93);
    const phrase=(1-smooth(.7,.968,tick))*(1-nap);
    lower.rotation.z=-.228*Math.max(phrase,.8*alert)*Math.max(0,s(23*t))**1.5;
    tail.rotation.z=.052*c(t*3.4)+.27*flight-.117*hop+.105*Math.max(0,s(t*1.79))**18;
    claws.rotation.z=-.473*flight;claws.rotation.y=-yaw*(1-flight);
    for(let i=0;i<2;i++){
      const wing=wings[i];wing.visible=flight>.097;
      if(wing.visible){
        wing.rotation.x=(i?1:-1)*(-.21-c(beat)*.981);
        wing.scale.z=.09+.91*flight;
      }
    }
    bird.rotation.y=yaw;
  }
  return {bird,pose}
}

export function buildBulbul(m,H){
  const treeX=555.33,treeZ=-409.65,y=H(treeX,treeZ);
  const X=558.64,Z=-409.16;
  const group=new T.Group(),support=lychee(m),{bird,pose}=buildBird(m);
  group.name='步道公园 · 荔枝树低枝';
  group.position.set(treeX,y,treeZ);
  group.rotation.y=Math.atan2(X-treeX,Z-treeZ);
  group.add(support);support.add(bird);
  const center=new T.Vector3(...perch(-.355)),focus=new T.Vector3();
  const aim=group.localToWorld(center.clone()).toArray();aim[1]+=.027;
  const spawn={name:'步道公园 · 白头鹎',kind:'风景',pos:[X,H(X,Z)+1.65,Z],target:aim,
    aliases:['白头翁','白头鹎','麻坑窝','荔枝林'],
    desc:'沿麻坑窝北侧的小路看荔枝树。低枝上的白头鹎有一块白色后枕，枝间还挂着几串夏日的荔枝。'};
  let t=0,alertEnd=-1,back=0,away=0,leave=false;
  const lens=observation({name:'白头鹎',pos:[X-.57,spawn.pos[1],Z-.084],range:2.28,zoom:3.1,point:aim,
    hint:'留意眼后连到后脑的白斑，按 E 收起望远镜',onUse:()=>{alertEnd=t+3.02}});
  function update(dt,world,camera,night=0){
    lens.update(dt);
    const p=camera.position;
    if(p.distanceToSquared(group.position)>24**2){group.visible=false;return}
    group.visible=true;
    const wind=.0029*s(world*1.74)+.0018*s(world*3.11+.73);
    support.rotation.x=wind;
    bird.visible=p.distanceToSquared(group.position)<15**2;
    if(!bird.visible)return;
    dt=Math.min(.1,dt);t+=dt;
    const dist=p.distanceToSquared(focus.set(...aim));
    if(!leave&&dist<.78**2){leave=true;back=t+1.64}
    if(leave&&t>back&&dist>1.17**2)leave=false;
    away=clamp(away+(leave?1:-1)*dt/.455,0,1);
    const rise=s(pi*away),a=smooth(0,1,away);
    const nap=smooth(.51,.88,night);
    const alert=(1-smooth(alertEnd-.62,alertEnd,t))*smooth(alertEnd-3.02,alertEnd-2.82,t)*(1-nap);
    const phase=t%11.487;
    const jump=(start)=>clamp((phase-start)/.174,0,1);
    const j=jump(4.13),k=jump(7.17);
    const hop=(s(pi*j)+s(pi*k))*(1-nap)*(1-a);
    const hopX=.066*(j-k)*(1-nap);
    const [x,h,z]=perch(-.372+hopX);
    // The second contact point is a fork on the same bough, behind the bird.
    bird.position.set(lerp(x,-.407,a)-.128*rise,
      lerp(h,1.72,a)+.0371*hop+4*.254*away*(1-away),
      lerp(z,.96,a));
    pose(t,alert,smooth(0,.47,rise),hop,nap,
      -.089+.081*s(t*1.16)+1.37*rise*(leave?1:-1),.051*s(t*2.43)-.073*hop);
  }
  return {group,update,spawn,sensor:lens.sensor,reset:lens.reset}
}
