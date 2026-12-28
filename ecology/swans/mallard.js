// Folded mallard proportions and cheek pattern from NZ DOC, Braided river
// field guide, p.36. Both the drake and the hen have a white-edged speculum.
import * as T from 'three';
import {smooth,rng,clamp} from '../../src/base.js';
import {Sculpt,facialDetails,section,solid,tone} from './sculpt.js';
const sin=Math.sin,cos=Math.cos;
const torso=[
 [-.232,.066,.001,.001],[-.217,.064,.033,.009],[-.169,.041,.055,.022],[-.125,.026,.068,.048],
 [-.075,.022,.087,.074],[-.007,.019,.094,.078],[.063,.025,.093,.079],[.117,.031,.079,.076],
 [.151,.031,.054,.063],[.171,.025,.026,.037],[.177,.026,.001,.001]
];
const skull=[
 [-.049,-.005,.001,.001],[-.044,.001,.02,.021],[-.033,.002,.032,.033],
 [-.014,.003,.039,.040],[.005,.002,.039,.038],[.025,.001,.032,.03],
 [.038,-.002,.022,.022],[.044,-.004,.012,.016],[.048,-.006,.001,.001]
];
const bill=[
 [.022,-.006,.016,.011],[.033,-.006,.024,.016],[.043,-.006,.021,.014],[.056,-.008,.016,.011],
 [.076,-.012,.016,.008],[.090,-.014,.017,.0065],[.096,-.015,.014,.005],[.101,-.016,.006,.003],[.103,-.018,.0004,.0005]
];
function mallardTorso(male,low){
  const a=new Sculpt(),r=rng(7714);
  a.body(torso,low?23:57,low?14:36,(x,c,s,u,v)=>{
    const pattern=sin(u*71+1.4*sin(44*v))*.16+cos(v*63-u*17)*.13;
    let hue=0;
    if(male){
      if(x<-.163)hue=c>.1?0x464034:0xf6efdb;
      else if(x<-.09+.01*c)hue=0x202224;
      else if(x>.071-.037*c)hue=0x7a4535;
      else hue=c>.7?0x645342:0xc3bdb4;
      return tone(hue,.86+.18*c+.23*pattern)
    }
    hue=c>.64?0x685240:0x9d7a50;
    return tone(hue,.87+.16*c+pattern);
  },{uv:4});
  for(let s of [-1,1]){
    const feather=(x0,x1,a0,a1,w,h,color,pattern,tilt)=>{
      a.patch(low?4:7,low?4:6,(u,v)=>{
        let e=2*v-1,f=sin((.1+.9*u)*Math.PI)**.53;
        let x=x0-(x0-x1)*u+tilt*e*f;
        if(w>.12)x+=(x0-x1)*(.025*sin(9*u+a0*22)+.066*u*e*e-.1*(1-u)*e*e);
        let [cy,W,H]=section(torso,x);
        let theta=a0+(a1-a0)*u+w*e*f+.023*f*sin(5*u+17*a0);
        let lift=h*(.21+.73*sin(2.03*u))+.0014*(1-e*e)-.002*(1-smooth(0,.28,u));
        let hue=color;
        let lum=.79+.22*u+.14*(1-Math.abs(e))+.19*e**4;
        if(pattern){
          if(Math.abs(e)>.74||u>.94)hue=0xb18d5e;
          if(Math.abs(e)<.095)hue=0x96744b;
          lum*=.84+.22*sin(6*u+3*Math.abs(e))**2;
        }
        a.point(x,cy+(H+lift)*cos(theta),(W+lift)*sin(theta)*s,tone(hue,lum),u*.58+Math.abs(e)*.33,v*.23)
      },s>0)
    };
    if(!low&&!male)for(let i=0;i<9;i++)for(let j=0;j<6;j++){
      let x=.133-i*.027+r()*.018+(.014*(j%2)),t=.31+j*.232+(i%2)*.092+r()*.088;
      feather(x,x-.039-r()*.014,t,t+.061,.192,.0014,r()>.5?0x785334:0x68452e,true,.002);
    }
    // The trailing wing panel is almost horizontal with the wing folded.
    for(let i=0;i<6;i++){
      const theta=.96+i*.071;
      const col=[0x333338,0xe3e4da,0x182f74,0x274695,0x1f2335,0xf9f3e6][i];
      feather(-.033,-.15+.003*i,theta,theta-.18,.111,.0058,col,false,-.0025)
    }
    for(let i=0;i<(low?3:6);i++){
      let x=.095-.026*i;
      for(let j=0;j<(low?2:5);j++){
        let t=(low?.47:.20)*j+.08+(i%2)*.061,a1=t+.19;
        let end=x-.071-r()*.023;
        feather(x,end,t,a1,low?.33:.217,.0045+.003*r(),male?(r()<.5?0x796f62:0x8d826f):r()<.5?0x795335:0x70573d,!male,.0042)
      }
    }
    if(male)for(let j=0;j<2;j++){
      // Distinctive curled tail feathers on the drake.
      a.patch(16,4,(u,v)=>{
        const t=4.52*u,x=-.129-.027*(1-cos(t));
        a.point(x,.061+.021*u-.012*sin(t)+j*.003,(.006+.007*j+.009*(v-.5))*s,0x1c2524,u,v);
      },s<0)
    }
  }
  return a.finish()
}
function portrait(male,low){
  const a=new Sculpt(),b=low?a:new Sculpt();
  const crown=(x,h)=>{
    if(male)return tone(h>-.23?0x126551:0x063831,.42+.73*smooth(-.46,.8,h)+.12*cos(x*113));
    if(h>.65+.049*sin(x*161))return 0x583c29;
    if(h>.23+.078*sin(x*27)&&h<.55+.058*sin(x*27))return tone(0xdbba87,.95+.091*sin(247*x+h*11));
    if(Math.abs(h-.126+x*.66)<(.11+.034*sin(258*x))&&x<.035)return 0x513c2b;
    return tone(0xcda572,.86+.095*sin(x*460+h*38));
  };
  a.body(skull,low?13:36,low?16:40,crown,{uv:1.7,warp:(x,y,z)=>[x,y+.095,z]});
  const throat=[[-.052,.002,.025,.034],[-.025,0,.047,.044],[.008,.002,.039,.04],[.035,.007,.029,.031],[.059,.01,.026,.027],[.081,.01,.032,.028],[.097,.013,.021,.027]];
  a.body(throat,low?17:36,low?12:26,(y,c,s,u)=>{
    if(!male)return tone(0xb9915a,.82+.2*sin(27*s+3*y)+.14*cos(u*33));
    if(y>.053)return tone(0x0d5245,.73+.28*s);
    if(y>.043)return 0xfff8e4;
    return 0x7b4533;
  },{uv:1.8,warp:(a,b,z)=>[-b,a,z]});
  b.body(bill,low?10:26,low?10:22,(x,c,s,u)=>{
    if(x>.094&&c>.1)return 0x292925;
    if(!male&&c>.15&&x<.074+.012*s)return 0x554338;
    return tone(male?0xffbb32:0xe2773a,.85+.21*c);
  },{warp:(x,y,z)=>[x,y+.095,z]});
  if(!low){
    facialDetails(b,[.012,.102,.03755,.0047],0x492a20,0xfff8ed);
    for(let side of [-1,1]){
      b.ellipse(.056,.092,.0142*side,.0043,.00132,.0016,0x493825,12,6,.27*side,-.15);
      b.patch(14,2,(u,v)=>{
        const x=.031+u*.066,[Y,W,H]=section(bill,x),a=1.93+.082*v;
        b.point(x,.095+Y+H*cos(a),side*(W+.00016)*sin(a),0x462818)
      },side<0)
    }
  }
  return {face:a.finish(),beak:low?null:b.finish()}
}
export function mallardRig(m,male){
  const root=new T.Group(),bird=new T.Group(),head=new T.Group();
  root.name='阅湖 · 绿头鸭'+(male?'雄鸟':'雌鸟');
  bird.scale.setScalar(male?1:.947);root.add(bird);bird.add(head);
  head.position.set(.111,.067,0);
  const a=portrait(male,false),b=portrait(male,true);
  const torso=solid(mallardTorso(male,false),m.body,'绿头鸭 · 体羽');
  const far=solid(mallardTorso(male,true),m.low,'绿头鸭 · 远景体羽');
  const green=male?m.body.clone():m.body;
  if(male){green.name='绿头鸭 · 铜绿颈羽';green.roughness=.48;green.metalness=.12}
  const face=solid(a.face,green,'绿头鸭 · 头颈'),beak=solid(a.beak,m.head,'绿头鸭 · 扁喙');
  const silhouette=solid(b.face,m.low,'绿头鸭 · 远景头部');
  const tip=new T.Object3D();tip.position.set(.102,.078,0);
  bird.add(torso,far);head.add(face,beak,silhouette,tip);
  function pose(t,d,dip,attention,gaze,speed,turn){
    const near=d<12.8;
    torso.visible=face.visible=beak.visible=near;
    far.visible=silhouette.visible=!near;
    const stroke=t*6.31;
    bird.position.y=.0035*sin(2.73*t)-dip*.004;
    bird.rotation.z=.015*sin(stroke)-.129*dip;
    bird.rotation.x=.026*cos(.5*stroke)-clamp(turn*.037,-.074,.074);
    head.rotation.set(.05*sin(2*t),.85*gaze,-.163-1.13*dip+.055*sin(t*3.87)+.164*attention,'YZX')
  }
  const info=male?'雄鸟的绿头和栗色胸羽之间，有一道很细的白色颈环。':'雌鸟通体褐色，眼后有一道深纹，两翅也藏着蓝紫色翼镜。';
  return {root,pose,tip,info}
}
