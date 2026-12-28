// Raised enamel numbers drawn from the proportions of the stone entrance signs.
// Coordinates are measured in cap heights, with the baseline at y=1.
import {T,PI} from '../../src/base.js';
export function numberPlate(num,location,a,tone){
 const shapes=[];
 function character(x,y,w,h){
   return function outline(ring,...holes){
     const convert=points=>points.map(([u,v])=>new T.Vector2(x+w*u,y-h*v));
     const shape=new T.Shape(convert(ring));
     for(let sub of holes)shape.holes.push(new T.Path(convert(sub)));
     shapes.push(shape)
   }
 }
 function number(draw){
   if(num===4)draw([[.642,0],[.82,0],[.82,.646],[1,.646],[1,.759],[.82,.759],[.82,1],[.643,1],[.643,.759],[0,.759],[0,.645]],[[.18,.646],[.643,.646],[.643,.188]]);
   else{
     const points=[],line=(x,y)=>points.push([x,y]);
     function arc(b,c,d){
       const a=points.at(-1);
       for(let k=1;k<=8;k++){
         const t=k/8,f=1-t;
         points.push([0,1].map(i=>f**3*a[i]+3*f*f*t*b[i]+3*f*t*t*c[i]+t**3*d[i]))
       }
     }
     line(.032,.186);arc([.128,-.082],[.898,-.062],[.93,.217]);
     arc([.969,.373],[.812,.424],[.73,.462]);
     arc([1.143,.519],[1.043,.971],[.539,.993]);
     arc([.232,1.021],[.08,.921],[.006,.798]);line(.172,.743);
     arc([.288,.924],[.792,.959],[.817,.699]);
     arc([.837,.531],[.582,.53],[.357,.533]);line(.357,.421);
     arc([.733,.439],[.796,.288],[.746,.203]);
     arc([.674,.064],[.288,.063],[.202,.23]);
     draw(points)
   }
 }
 number(character(0,0,.201,.325));
 const hao=character(.282,0,.278,.347),men=character(.628,0,.266,.347);
 hao([[.114,0],[.884,0],[.884,.388],[.114,.388]],[[.221,.084],[.221,.302],[.774,.302],[.774,.084]]);
 hao([[.001,.47],[1,.47],[1,.56],[.369,.56],[.31,.656],[.864,.656],[.817,.904],[.781,.966],[.701,1],[.475,1],[.441,.904],[.668,.904],[.705,.883],[.728,.745],[.157,.745],[.248,.56],[.001,.56]]);
 men([[.043,.029],[.152,-.006],[.296,.159],[.196,.203]]);
 men([[.01,.211],[.132,.211],[.132,.993],[.01,.993]]);
 men([[.315,.054],[.991,.054],[.991,.917],[.972,.962],[.9,.99],[.663,.99],[.636,.894],[.842,.894],[.867,.873],[.867,.143],[.315,.143]]);
 const cap=-.141,h=.196;
 const arc=(start,end,radius)=>Array.from({length:24},(_,i)=>{const angle=start+(end-start)*i/23;return [.51+radius*Math.cos(angle),.5+radius*Math.sin(angle)]});
 character(.966,cap,.164,h)([...arc(-.701,-2*PI+.799,.505),[.996,.806],[.996,.439],[.53,.439],[.53,.615],[.798,.615],[.798,.734],...arc(.77,2*PI-.696,.312)]);
 character(1.149,cap,.171,h)([[0,1],[.386,0],[.61,0],[1,1],[.765,1],[.698,.796],[.295,.796],[.22,1]],[[.36,.614],[.63,.614],[.505,.22]]);
 character(1.317,cap,.143,h)([[0,0],[1,0],[1,.177],[.615,.177],[.615,1],[.374,1],[.374,.177],[0,.177]]);
 character(1.48,cap,.137,h)([[0,0],[1,0],[1,.169],[.246,.169],[.246,.407],[.902,.407],[.902,.577],[.246,.577],[.246,.824],[1,.824],[1,1],[0,1]]);
 number(character(1.657,cap,.133,h));
 const geo=new T.ExtrudeGeometry(shapes,{depth:.023,bevelEnabled:true,bevelThickness:.0015,bevelSize:.0016,bevelSegments:1,steps:1});
 const mesh=new T.Mesh(geo,tone);mesh.position.set(...location);mesh.rotation.y=a;mesh.castShadow=mesh.receiveShadow=true;return mesh
}
