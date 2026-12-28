// Electric step-through from the covered charging row at Chuang Yuan 4.
// Parent +Y, riding direction -Z. Wheel groups turn about local X.
import * as T from 'three';
import {VehicleParts,vehicleFinish} from './vehicles.js';
const cache=new Map(),PI=Math.PI,TAU=2*PI;
const rubber=0x242a2a,trim=0x303636,chromed=0xabb6b5,leather=0x343739;
function wheel(detail,back){
 const b=new VehicleParts(detail),node=new T.Group();node.name=back?'wheelR':'wheelF';
 const n=detail>1?21:detail?14:9;
 if(detail){
  b.put('tyre',new T.TorusGeometry(.178,.037,detail>1?7:4,n).rotateY(PI/2),0x202726);
  b.put('rim',new T.TorusGeometry(.144,.017,4,n).rotateY(PI/2),chromed);
  b.put('body',new T.CylinderGeometry(.147,.147,.023,n,1,true).rotateZ(PI/2),trim);
 }else{
  b.put('tyre',new T.CylinderGeometry(.215,.215,.069,n).rotateZ(PI/2),rubber);
  b.put('rim',new T.CylinderGeometry(.147,.147,.083,n).rotateZ(PI/2),0x838c8c);
 }
 if(detail){
  const r=back?.093:.047;
  b.put('body',new T.CylinderGeometry(r,r,.109,n).rotateZ(PI/2),trim);
  b.put('rim',new T.CylinderGeometry(r*.663,r*.663,.113,n).rotateZ(PI/2),0x889391);
  const spokes=detail>1?9:5;
  for(let i=0;i<spokes;i++){
   const t=TAU*i/spokes;
   b.line('rim',[0,Math.cos(t)*r,Math.sin(t)*r],[0,Math.cos(t+.34)*.148,Math.sin(t+.34)*.148],.009,chromed,4);
  }
  b.put('chrome',new T.CylinderGeometry(.021,.021,.174,9).rotateZ(PI/2),0x8b999b);
 }
 b.finish(node);return node;
}
function trimBody(b){
 const d=b.detail;
 b.box('paint',0,.197,-.027,.285,.13,.606,0xffffff,0,0,0,.058);
 b.box('tyre',0,.262,-.028,.306,.047,.604,rubber,0,0,0,.022);
 b.box('body',0,.419,.212,.213,.367,.263,0x303638,0,.019,0,.04);
 b.box('paint',0,.39,.193,.245,.207,.284,0xffffff,0,0,0,.026);
 b.box('tyre',0,.451,.195,.249,.034,.311,0x292d2f);
 b.box('body',0,.566,.204,.239,.072,.277,trim);
 b.line('body',[0,.594,.207],[0,.751,.242],.03,0x424648);
 b.line('paint',[0,.205,-.264],[0,.778,-.383],.056);
 b.line('body',[0,.553,-.316],[0,.83,-.395],.035,rubber);
 b.box('cabin',0,.746,.202,.266,.116,.348,leather,0,-.013,0,.054);
 b.box('cabin',0,.711,.516,.249,.089,.299,0x32383a,0,.048,0,.044);
 b.box('paint',0,.626,.526,.264,.078,.358,0xffffff,0,0,0,.028);
 b.box('brake',0,.651,.704,.173,.057,.036,0xc33228);
 if(d){
  b.box('body',0,.721,.195,.271,.015,.333,0x202323);
  b.box('detail',0,.522,.181,.222,.043,.311,0x525754);
  b.box('body',0,.567,.689,.181,.109,.018,rubber,0,-.337);
  b.box('detail',0,.567,.703,.158,.083,.013,0xabc7b0,0,-.337);
  b.box('detail',0,.572,.714,.119,.018,.009,0x618880,0,-.337);
  b.box('tyre',0,.823,.667,.216,.114,.079,leather,0,.017,0,.034);
  b.box('body',0,.877,.698,.213,.031,.061,trim,0,.032,0,.014);
  for(let t of [-1,1]){
   b.path('chrome',[[t*.088,.557,.362],[t*.138,.615,.626],[t*.075,.741,.686],[t*.075,.828,.68]],.011,0x7f8885,5);
   b.line('body',[t*.08,.206,.524],[t*.099,.238,.112],.025,trim,6);
   b.line('body',[t*.084,.22,.542],[t*.119,.614,.412],.019,rubber,6);
   b.line('chrome',[t*.084,.279,.526],[t*.115,.553,.439],.014,chromed,6);
   if(d>1){
    b.line('body',[t*.113,.497,.451],[t*.137,.494,.644],.014,trim);
    for(let i=0;i<6;i++){
     const y=.292+.034*i,z=.526-.329*(y-.279);
     b.put('rim',new T.TorusGeometry(.027,.006,4,7).rotateX(PI*.427).translate(.098*t,y,z),0x4a5050);
    }
   }
  }
  b.line('body',[-.084,.237,.052],[-.231,.007,.175],.011,rubber);
  b.box('body',-.226,.011,.165,.065,.014,.071,rubber);
  b.line('chrome',[-.179,.28,.145],[.179,.28,.145],.014,chromed);
  for(let t of [-1,1]){
   b.line('body',[.175*t,.28,.145],[.175*t,.304,.145+.117*t],.012,trim);
   b.box('tyre',.194*t,.3,.145+.117*t,.083,.029,.066,0x262d2c);
  }
 }
 for(let t of [-1,1]){
  b.line('body',[.076*t,.219,.503],[.113*t,.617,.296],.019,trim);
  b.line('paint',[.056*t,.23,-.282],[.057*t,.697,-.379],.033);
 }
 if(d>1)for(let i=-5;i<=5;i++)b.box('tyre',.023*i,.286,-.082,.008,.009,.339,0x363a38);
}
function guard(b,x,y,z,r){
 const a=(u)=>[x,y+Math.cos(u)*r,z+Math.sin(u)*r],n=b.detail>1?11:6;
 for(let j=0;j<n;j++){
  const theta=(j+.5)*2.202/n-.842;
  b.box('paint',...a(theta),.114,.022,2.327*r/n,0xffffff,0,theta);
 }
}
function handlebar(b){
 const d=b.detail,r=.022;
 for(let s of [-1,1]){
  const x=s*.067;
  b.line('chrome',[x,.211,-.509],[x,.472,-.459],.018,chromed);
  b.line('body',[x,.388,-.477],[x,.693,-.384],.026,trim);
  b.path('rim',[[0,.929,-.373],[s*.178,.979,-.357],[s*.307,1.004,-.302]],.013,chromed);
  b.line('tyre',[s*.19,.981,-.351],[s*.317,1.007,-.296],.019,rubber);
  if(d){
   b.line('body',[s*.158,.96,-.381],[s*.29,.995,-.374],.008,rubber);
   b.line('body',[s*.172,.976,-.363],[s*.174,1.038,-.377],.011,rubber);
   b.path('rim',[[s*.171,1.034,-.377],[s*.224,1.123,-.382],[s*.266,1.139,-.385]],.008,chromed);
   b.box('body',s*.276,1.157,-.39,.116,.076,.025,0x2f3635,-s*.342,0,s*.226,.012);
   b.box('chrome',s*.276,1.157,-.375,.106,.066,.009,0x6d8b94,-s*.342,0,s*.226,.004);
   b.path('body',[[s*.164,.952,-.383],[s*.124,.899,-.491],[s*.058,.823,-.472],[s*.054,.718,-.384]],.005,rubber,4);
  }
 }
 b.line('body',[0,.697,-.383],[0,.967,-.372],.047,rubber);
 b.box('paint',0,.937,-.377,.217,.108,.113,0xffffff,0,-.262,0,.036);
 b.box('tint',0,.97,-.322,.126,.046,.017,0x465252,0,-.614);
 b.box('body',0,.886,-.448,.139,.122,.116,trim,0,0,0,.048);
 b.put('chrome',new T.CylinderGeometry(.066,.066,.039,14).rotateX(PI/2).translate(0,.894,-.496),chromed);
 b.put('lights',new T.CylinderGeometry(.051,.051,.019,14).rotateX(PI/2).translate(0,.894,-.519),0xedefdd);
 b.box('body',0,.548,-.579,.318,.019,.264,trim,0,.048);
 if(!d){
  b.box('body',0,.656,-.587,.326,.206,.267,rubber);
  return;
 }
 for(let s of [-1,1]){
  for(let y of [.583,.797]){
   b.line('body',[s*.168,y,-.44],[s*.168,y,-.725],.006,rubber,4);
   b.line('body',[-.168,y,-.581+s*.145],[.168,y,-.581+s*.145],.006,rubber,4);
  }
  const n=d>1?9:5;
  for(let i=0;i<=n;i++){
   const x=i/n-.5;
   b.line('body',[x*.316,.549,-.581+.129*s],[x*.334,.797,-.581+.145*s],.004,rubber,4);
   b.line('body',[.159*s,.549,-.581+x*.259],[.168*s,.797,-.581+x*.285],.004,rubber,4);
  }
 }
}
function prototype(d){
 if(cache.has(d))return cache.get(d);
 const base=new T.Group();base.name='校园电动车';
 const body=new VehicleParts(d);
 trimBody(body);guard(body,0,.214,.507,.236);body.finish(base);
 const ctrl=new T.Group();ctrl.name='steering';ctrl.position.set(0,.681,-.384);base.add(ctrl);
 const steer=new VehicleParts(d);
 handlebar(steer);guard(steer,0,.214,-.509,.237);
 const stem=new T.Group();stem.name='frontFork';stem.position.copy(ctrl.position).negate();ctrl.add(stem);steer.finish(stem);
 const F=wheel(d,false),R=wheel(d,true);
 F.position.set(0,.215,-.509);R.position.set(0,.215,.507);stem.add(F);base.add(R);
 base.userData={length:1.468,width:.647,height:1.213,radius:.215,front:-.509,rear:.507,detail:d,moped:true};
 cache.set(d,base);return base;
}
export function makeMoped(color=0x374345,detail=2){
 const d=detail===false?0:detail===true?2:Math.min(2,Math.max(0,Math.round(detail)));
 const mesh=prototype(d).clone(),hex=color?.isColor?color.getHex():new T.Color(color).getHex();
 mesh.userData.paint=hex;
 mesh.traverse(o=>{if(o.material?.userData.carPart==='paint')o.material=vehicleFinish('paint',hex);});
 return mesh;
}
