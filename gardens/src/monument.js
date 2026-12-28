import * as T from 'three';
import glyph from '../../src/letters.json';
import {child} from './model.js';
import {hedge} from './street.js';
// Routed aluminium letters on the lawn. The two centre contours of the
// campus crest provide the flame and staff on the freestanding sign.
function alphabet(){
 const shapes=[];
 function shape(x,draw){
  const p=new T.Shape();draw(p);const pts=p.extractPoints(7);
  const q=new T.Shape(pts.shape.map(v=>new T.Vector2(v.x+x,v.y)));
  q.holes=pts.holes.map(pts=>new T.Path(pts.map(v=>new T.Vector2(v.x+x,v.y))));
  shapes.push(q);
 }
 function S(x){
  shape(x,p=>p.moveTo(.627,.955).bezierCurveTo(.338,1.094,.019,1.017,.024,.737)
   .bezierCurveTo(.029,.491,.468,.428,.46,.271)
   .bezierCurveTo(.454,.128,.221,.089,.023,.239).lineTo(.023,.058)
   .bezierCurveTo(.29,-.073,.678,-.006,.663,.297)
   .bezierCurveTo(.641,.564,.22,.611,.219,.767)
   .bezierCurveTo(.218,.895,.46,.905,.627,.793).closePath());
 }
 S(0);
 shape(.731,p=>p.moveTo(.032,1).lineTo(.232,1).lineTo(.232,.362)
  .bezierCurveTo(.232,.082,.649,.063,.649,.356).lineTo(.649,1).lineTo(.846,1).lineTo(.846,.346)
  .bezierCurveTo(.846,-.139,.032,-.125,.032,.342).closePath());
 S(1.674);
 shape(2.363,p=>p.moveTo(0,1).lineTo(.847,1).lineTo(.847,.815).lineTo(.527,.815).lineTo(.527,.002)
  .lineTo(.313,.002).lineTo(.313,.815).lineTo(0,.815).closePath());
 shape(3.141,p=>{
  p.moveTo(.651,.078).bezierCurveTo(.202,-.158,.005,.127,.002,.334)
   .bezierCurveTo(.01,.798,.703,.83,.695,.304).lineTo(.205,.304)
   .bezierCurveTo(.215,.089,.508,.118,.651,.239).closePath();
  const hole=new T.Path();hole.moveTo(.208,.429).lineTo(.492,.429).bezierCurveTo(.472,.586,.233,.583,.208,.429);p.holes.push(hole);
 });
 shape(3.892,p=>p.moveTo(.608,.623).bezierCurveTo(.276,.806,.012,.611,.012,.336)
  .bezierCurveTo(.012,.051,.263,-.092,.609,.054).lineTo(.609,.226)
  .bezierCurveTo(.389,.086,.221,.171,.221,.345).bezierCurveTo(.221,.493,.384,.582,.608,.449).closePath());
 shape(4.611,p=>p.moveTo(0,1).lineTo(.196,1).lineTo(.196,.582)
  .bezierCurveTo(.381,.774,.67,.645,.67,.43).lineTo(.67,0).lineTo(.47,0).lineTo(.47,.386)
  .bezierCurveTo(.47,.589,.196,.533,.196,.394).lineTo(.196,0).lineTo(0,0).closePath());
 return shapes;
}
export function monument(f,x,z,b){
 const {k}=f,q=child(f,x,z);
 if(!k.mm.gardenSign){
  const m=k.mm.gardenSign=new T.MeshLambertMaterial({color:0xffffff});
  m.onBeforeCompile=shader=>{
   shader.uniforms.crestNight=k.night;
   shader.fragmentShader='uniform float crestNight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*(.084+.341*crestNight);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>'gardens-sign-spot';
 }
 if(!k.geos.gardenName){
  const torch=[27,30].map(i=>new T.Shape(glyph.emblem.shapes[i][0].map(([u,v])=>new T.Vector2((u+.011)*3.45,(v-.21525)*3.45))));
  for(const [id,shapes]of [['gardenName',alphabet()],['gardenFlame',torch]]){
   k.geos[id]=new T.ExtrudeGeometry(shapes,{depth:.13,bevelThickness:.009,bevelSize:.009,bevelSegments:1,steps:1,curveSegments:6});
  }
 }
 const y=b+.779;
 k.primitive('gardenName',q.p(-2.439,0),y,1.229,1.229,1.229,0x079aa0,'gardenSign',q.a,true);
 k.primitive('gardenFlame',q.p(-3.643,-.021),y-.022,1.04,1.04,1.225,0xe45b21,'gardenSign',q.a,true);
 q.ctr(-.081,y-.069,.052,8.954,.124,.342,0x486238,'solid');
 for(let i=-4;i<=4;i++)q.ctr(i,b+.495,.072,.09,.497,.09,0x456749,'alum');
 q.ctr(0,b+.121,0,9.67,.242,1.715,0x5e6848,'solid',0,false,true);
 hedge(q,0,0,b+.117,9.771,1.756,.591,0x50732a,4);
 hedge(q,0,.974,b+.014,9.915,.536,.331,0x637c2f,2);
 hedge(q,0,-.908,b+.014,9.931,.549,.313,0x637c2f,2);
 k.solidBox(q.origin,b+.522,9.877,1.05,1.945,q.a);
 k.solidBox(q.p(-.061,.069),y+.503,8.338,1.221,.273,q.a);
}
