import {switches} from '../science/switches.js';
import {base,deck,upper,hallEast} from './frame.js';
import {northEdge} from './lab.js';

const pi=Math.PI,half=pi/2;
const east={a:half,p:(u,v)=>[v,-u]};

export function newLight(k){
 const {T,mat,out}=k;
 // Separate materials keep the pilot light visible even when the ceiling is off.
 mat.trim=mat.edge.clone();
 mat.trim.name='二教 · 灯控面板压框';
 mat.beacon=new T.MeshBasicMaterial({name:'二教 · 档位指示灯',vertexColors:true,toneMapped:false});
 const y=deck+1.316;
 // Local metres. Plates are set on the interior faces of the wall solids.
 // The two slide planes in display.js sit 39 mm in front of their cases.
 switches(k,[
  {name:'101 多功能厅',space:east,range:[-11.899,10.508,-3.0155,35.889,deck,upper-.28],
   beam:deck+3.56,display:[-7.322,deck+2.179,10.965,4.786,'hallScreen'],
   buttons:[[-11.8435,y,17.547,half],[-11.8435,y,31.483,half]]},
  // Include both open anterooms. Their light is supplied by the meeting room.
  {name:'M101 会议室',range:[4.2325,northEdge(4.2325),18.598,-45.905,base,base+2.62],
   beam:base+2.252,display:[11.678,base+1.38,-47.159,-3.451,'m101Slides'],
   buttons:[[16.321,base+1.316,-45.977,pi]]},
  {name:'设计工坊',range:[35.955,29.964,hallEast(30.0195)-.178,38.8125,upper,upper+3.58],
   buttons:[[40.771,upper+1.316,30.0195]]},
  {name:'慕课演播室',range:[12.0435,29.969,26.4675,38.876,deck,upper-.28],
   beam:deck+2.216,buttons:[[24.319,y,30.0245],[26.3675,y,35.147,-half]]}
 ]);
 // The workshop east wall and the outer wall behind M101 both run on
 // a diagonal. Cut the rectangular fields inside the wall thickness.
 const eastSlope=(hallEast(0)-hallEast(42))/42;
 const northSlope=northEdge(1)-northEdge(0);
 k.circuit.code='#define scPowerAt secRectPower\n'+k.circuit.code+`
 #undef scPowerAt
 float scPowerAt(vec3 p,vec3 n,float lamp,out vec3 spill){
   float power=secRectPower(p,n,lamp,spill);
   if(power>=1.)return power;
   bool outside=p.x+${eastSlope.toFixed(7)}*p.z>${(hallEast(0)-.108).toFixed(4)}
             || p.z-${northSlope.toFixed(7)}*p.x<${northEdge(0).toFixed(5)};
   // The two luminous window diffusers face the room from the north wall.
   bool sky=abs(p.z+62.447)<.015 && abs(p.y-1.929)<.405
            && min(abs(p.x-8.316),abs(p.x-14.309))<.416;
   if(outside||sky){spill=vec3(0.);return 1.;}
   return power;
 }
 `;
 for(const room of out.lightingGroups){
  const project=room.screen,cycle=room.toggle;
  // The studio preview and the printer have their own independent controls.
  const caption=s=>s.replace('投影照明','低亮照明');
  if(!project)room.toggle=()=>caption(cycle());
  for(const {pos,normal} of room.buttons){
   const item=out.interact.find(s=>s.pos===pos);
   const nx=Math.sin(normal),nz=Math.cos(normal);
   // The generic focus test allows a little wall thickness near the target.
   // A visitor on the corridor side should still get the door, not this plate.
   item.when=({feet})=>(feet.x-pos[0])*nx+(feet.z-pos[2])*nz>0;
   if(!project){
    const label=item.label;
    item.label=()=>caption(label());
    item.action=room.toggle
   }
  }
 }
}
