import {T,V} from '../../src/base.js';
import {VehicleParts} from '../../hui/vehicles.js';

// Additional stamped panels, the two continuous cant rails and the glass
// surround are unique to the moving car. Shape stations match its roof skin.
export function tailgate(root,paint){
  const b=new VehicleParts(2),trim=0x1d2426,steel=0x8c9798,gasket=0x171c1f;
  const corner=(point,r)=>b.put('paint',new T.SphereGeometry(r,15,11).translate(...point));
  const route=(key,points,rad,c)=>{
    const geom=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V().fromArray(p))),Math.max(8,points.length*4),rad,8,false);
    b.put(key,geom,c)
  };
  for(const side of [-1,1]){
    const s=(x,y,z)=>[side*x,y,z];
    const upper=[s(.717,1.626,1.314),s(.723,1.609,1.573),s(.766,1.497,1.857),s(.749,1.124,2.021)];
    for(const p of upper)corner(p,.072);
    for(const p of [s(.785,1.049,-1.218),s(.773,1.167,-1.081),s(.741,1.637,-.496),s(.705,1.673,-.351)])corner(p,.044);
    b.box('paint',...s(.751,1.095,2.013),.147,.117,.132,0xffffff,0,.17,0,.049);
    route('paint',[s(.783,1.055,1.921),s(.788,1.279,1.839),s(.763,1.52,1.719),s(.722,1.629,1.506)],.067,0xffffff);
    route('body',[s(.685,1.608,1.591),s(.703,1.598,1.655),s(.721,1.501,1.829),s(.716,1.109,2.049)],.012,trim);
    b.box('paint',...s(.821,1.047,1.779),.063,.077,.447,0xffffff,0,-.035,0,.022);
    route('body',[s(.659,1.117,2.034),s(.707,1.071,2.072),s(.742,1.019,2.151),s(.743,.956,2.262)],.005,gasket);
    route('body',[s(.701,.783,2.323),s(.699,.693,2.334),s(.652,.511,2.35),s(.565,.462,2.36)],.005,gasket);
    route('body',[s(.748,1.071,2.06),s(.538,1.08,2.068),s(.03,1.081,2.072)],.013,trim);
    b.box('body',...s(.573,1.717,-.358),.044,.034,.133,trim,0,-.079,0,.014);
    b.box('body',...s(.577,1.719,.665),.048,.038,.168,trim,0,.013,0,.011);
    b.box('body',...s(.582,1.668,1.459),.047,.063,.174,trim,0,.153,0,.011);
    route('body',[s(.884,.389,2.089),s(.799,.379,2.26),s(.734,.349,2.33),s(.447,.346,2.404),s(.0,.348,2.412)],.036,trim);
    b.box('body',...s(.606,.393,2.352),.245,.084,.029,trim,.297*side,0,0,.012);
    b.box('detail',...s(.62,.412,2.368),.182,.023,.016,0xad231e,.297*side,0,0,.006);
    b.box('chrome',...s(.623,.31,2.375),.213,.036,.017,steel,.29*side,0,0,.006);
    // Side quarter window edging follows its own, sloped weather seal.
    route('body',[s(.858,1.103,1.27),s(.849,1.074,1.57),s(.848,1.091,1.793),s(.792,1.216,1.841)],.018,trim);
    route('body',[s(.823,1.036,-1.079),s(.837,1.011,-.514),s(.852,1.026,.137),s(.86,1.061,.745),s(.849,1.077,1.44)],.008,trim);
    // Rounded wheel arch edging and paired panels across the egress.
    for(const axle of [-1.418,1.411]){
      const loop=[];
      for(let j=0;j<=17;j++){
        const angle=j*Math.PI/17;
        loop.push(s(.933+.005*(axle>0?1:0),.347+.42*Math.sin(angle),axle+.393*Math.cos(angle)))
      }
      route('body',loop,.019,trim)
    }
    b.box('body',...s(.923,.22,0),.046,.071,1.957,trim,0,0,0,.018)
  }
  b.box('body',0,1.627,1.616,1.447,.064,.218,trim,0,.148,0,.027);
  b.box('paint',0,1.658,1.589,1.483,.058,.207,0xffffff,0,.166,0,.024);
  b.box('detail',0,1.614,1.726,.494,.02,.011,0x901812,0,.09,0,.0035);
  b.box('body',0,.323,2.346,1.097,.108,.173,trim,0,0,0,.038);
  b.box('chrome',0,.285,2.414,.844,.021,.029,steel,0,0,0,.009);
  b.box('body',0,.451,2.327,1.166,.024,.087,gasket,0,0,0,.011);
  b.box('body',0,.643,2.334,.503,.187,.126,trim,0,0,0,.023);
  b.box('paint',0,.749,2.379,.593,.041,.056,0xffffff,0,.133,0,.017);
  b.box('chrome',0,.766,2.406,.565,.012,.014,steel,0,0,0,.006);
  b.line('detail',[-.019,.727,2.4],[.019,.727,2.4],.012,gasket,9);
  // Rear window wiper and the motor pivot under its short rubber cap.
  b.line('body',[-.278,1.125,2.045],[-.278,1.125,2.101],.019,trim,12);
  b.line('body',[-.277,1.125,2.099],[.081,1.188,2.012],.009,gasket,8);
  b.line('body',[-.185,1.168,2.042],[.381,1.207,2.027],.007,trim,8);
  // Segmented tail reflectors, continuous running light and brake bars.
  const ray=(x,y,d=0)=>{
    const a=Math.abs(x),s=Math.max(0,a-.518);
    return [x,y-.273*s*s,2.377-.937*s*s-.034*Math.pow(a/.855,8)+d]
  };
  const points=Array.from({length:29},(_,i)=>ray(-.854+1.708*i/28,.896));
  for(let i=1;i<points.length;i++){
    const A=points[i-1],B=points[i],yaw=Math.atan2(A[2]-B[2],B[0]-A[0]);
    const x=(A[0]+B[0])*.5;
    b.box('body',...ray(x,.896,-.045),Math.hypot(B[0]-A[0],A[2]-B[2])+.019,.135,.103,gasket,yaw,0,0,.009);
    if(Math.abs(x)>.342){
      b.box('detail',...ray(x,.915,.009),Math.hypot(B[0]-A[0],A[2]-B[2])+.008,.086,.021,0x6c1216,yaw,0,0,.007);
      b.box('brake',...ray(x,.921,.022),Math.hypot(B[0]-A[0],A[2]-B[2])-.007,.038,.016,0xcb2821,yaw,0,0,.005);
    }
  }
  route('detail',points.map(p=>ray(p[0],.861,.019)),.006,0xcc1c18);
  route('brake',points.map(p=>ray(p[0],.862,.026)),.005,0xdc3024);
  const group=new T.Group();group.name='后风窗与尾灯总成';b.finish(group);root.add(group);
  group.getObjectByName('paint').material=paint;
  const brake=group.getObjectByName('brake');
  brake.material=brake.material.clone();
  return {update(parked,active,q){
    brake.material.emissiveIntensity=parked?.007:.065+active*.467+q.brake*1.011
  },dispose(){
    group.traverse(m=>m.geometry?.dispose());brake.material.dispose();group.removeFromParent()
  }}
}

