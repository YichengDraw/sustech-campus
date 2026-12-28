import {T,D,PI,standard,addBox} from '../../src/base.js'
import {Soup} from '../../src/geom.js'
import {printQuad} from './markings.js'

// Rounded roadside cabin as seen in 202204 node55 and node35.
// Half-round corners and the printed fascia have the same arc length.
export function kiosk(ctx,u,v){
 const {a,b,G,ink,n}=ctx,bronze=n===6
 const base=G(u,v,.104)
 const {sin,cos}=Math
 function p(x,z,y){return [base[0]+cos(a)*x+sin(a)*z,base[1]+y,base[2]-sin(a)*x+cos(a)*z]}
 const lamp=standard(n+'号门 · 值班灯',0xfffae3,.28,.18,{emissive:0xffdb9b,emissiveIntensity:.16})
 const r=.679,l=.724,skin=new Soup(),glass=new Soup()
 function box(m,x,z,y,w,d,h,c=0xffffff,shadow=true){b.box(m,...p(x,z,y),w,h,d,a,c,false,shadow)}
 function face(sign,r,t,y){return p(sign*sin(t)*r,sign*(l+cos(t)*r),y)}
 const bands=[
  [0,.063,r-.039,0x59605e],[.064,.79,r,0xf0eee4],[.79,.835,r+.018,0xc2c4bc],
  [.835,1.966,r-.012,bronze?0x606857:0x57918d],[1.966,2.008,r+.022,0xadaea7],[2.01,2.414,r,0x135c54],
  [2.414,2.461,r+.021,0xc4c3b2]
 ]
 for(let s of [-1,1]){
  for(let [lo,hi,r0,c] of bands){
   let sheet=lo===.835?glass:skin
   for(let i=0;i<18;i++){
    const t=i/18,q=(i+1)/18,A=PI*(t-.5),B=PI*(q-.5)
    let corners=[face(s,r0,A,lo),face(s,r0,B,lo),face(s,r0,B,hi),face(s,r0,A,hi)]
    if(lo===.064||lo===2.01)printQuad(ink,lo===.064?'brand':(n===8||n===5?'guard':'cash'),...corners,t,q)
    else sheet.quad(...corners,c)
    if(i%6===0&&lo===.835)b.rod('aluminium',face(s,r0,A,.82),face(s,r0,A,2.016),.016,0xdce0d8,7,1,false)
   }
   const z=s*l
   const corners=[p(s*r0,z,lo),p(s*r0,-z,lo),p(s*r0,-z,hi),p(s*r0,z,hi)]
   if(lo===2.01)printQuad(ink,'guard',...corners)
   else if(lo===.064){
    skin.quad(...corners,0x074e48)
    printQuad(ink,'side',p(s*(r+.002),z,.262),p(s*(r+.002),-z,.262),p(s*(r+.002),-z,.593),p(s*(r+.002),z,.593))
   }else sheet.quad(...corners,c)
  }
  for(let z of [-l,0,l])box('aluminium',s*r,z,1.411,.045,.038,1.22,0xf0efe8,false)
  box('aluminium',s*r,0,1.51,.044,1.46,.021,0xffffff,false)
  box('steel',s*(r+.023),s*.109,1.283,.038,.038,.23,0xffffff,false)
  b.disk('white',...p(0,s*l,.04),r-.028,.063,a,0x343935,20)
  b.disk('aluminium',...p(0,s*l,.805),r+.014,.041,a,0xaeb1a7,20)
  b.disk('white',...p(0,s*l,2.411),r,.043,a,0xf9eddc,20)
  box(lamp,0,s*.652,2.115,.848,.116,.069)
  // Grilles on the stepped stainless crown.
  if(!bronze)for(let z of [-.53,.53]){
   box('steel',s*.749,z,2.757,.042,.731,.286,0x646b6d)
   for(let i=0;i<5;i++)box('aluminium',s*.788,z,2.644+.056*i,.058,.667,.018,0xe9e5dc,false)
  }
  if(!bronze)for(let z of [-1.224,1.224]){
   box('aluminium',s*.616,z,2.756,.136,.103,.434)
   box('darkMetal',s*.65,z,2.53,.075,.096,.029)
  }
  if(!bronze)for(let j=0;j<9;j++)box('steel',-.44+j*.11,s*1.53,2.715,.02,.026,.361,0xe6e4db,false)
 }
 b.group.add(skin.toMesh(standard('西门亭 · 合金',0xffffff,.41,.48,{vertexColors:true})))
 b.group.add(glass.toMesh(standard('西门亭 · 弧形玻璃',0xffffff,.13,.29,{
   transparent:true,opacity:bronze?.352:.454,envMapIntensity:bronze?1.79:1.32,depthWrite:false,vertexColors:true,side:T.DoubleSide,forceSinglePass:true
 }),false))
 if(bronze){
  // Shallow vertical seams and two bright lips on the sheet-metal canopy.
  const m=standard('六号门 · 缎面顶罩',0xcfc8b6,.237,.731,{envMapIntensity:.89})
  box(m,0,0,2.784,1.526,3.006,.736,0xaca99a)
  box(m,0,0,2.449,1.572,3.037,.055,0x746c5e)
  box(m,0,0,3.094,1.553,3.022,.147,0xbab5a3)
  box(m,0,0,3.176,1.576,3.041,.029,0xa6a28e)
  for(const s of [-1,1]){
   for(const y of [2.493,3.008])box(m,0,0,y,1.544,3.019,.016,0x605b51)
   box('steel',s*.756,.314,2.75,.018,.012,.513,0xbcbcb2,false)
   box(m,s*.763,.042,2.756,.006,.018,.507,0x847c70)
   box(m,s*.751,-1.468,2.754,.034,.049,.696,0x8d8876)
   box('steel',s*.676,0,2.397,.066,1.574,.046,0x7a756f)
  }
  box('steel',-.704,-1.28,1.301,.038,.038,2.427,0x979583)
  box('ink',-.714,-1.297,1.975,.153,.083,.293)
  box('tint',-.713,-1.341,1.975,.118,.007,.263,0x293530,false)
  box('steel',-.702,-1.28,.124,.104,.117,.037,0x8a877d)
  const shelf=standard('六号门 · 弧窗工作台',0x4b5049,.361,.472)
  b.disk(shelf,...p(.004,-.729,.848),.651,.043,a,0xffffff,28,false)
  box('ink',.034,-.973,1.082,.461,.051,.374)
  box('steel',.034,-.983,.919,.061,.042,.152,0x78736b)
  box('ink',.034,-.932,.867,.212,.173,.032)
  box('white',.37,-.87,.918,.102,.109,.117,0xdcd8c7)
  box('steel',.367,-.88,.98,.112,.106,.012)
 }else{
 box('white',0,0,2.47,1.846,3.256,.11,0xa5a79b)
 box('steel',0,0,2.532,1.812,3.215,.028)
 box('aluminium',0,0,2.754,1.508,3.041,.433,0xccc9bb)
 box('steel',0,0,2.981,1.552,3.092,.055,0xdad7ce)
 box('white',0,0,3.042,1.46,2.97,.089,0x9c9c94)
 }
 box('darkMetal',0,0,.808,1.317,1.455,.047)
 // Visible through the glass: monitor, keyboard, spill light, register and chair.
 const d=n===6?-1:1
 box('white',0,-d*.55,.967,1.241,.583,.049,0xd1c7ad)
 box('steel',-.1,-d*.52,1.076,.056,.058,.207)
 box('ink',-.1,-d*.52,1.297,.533,.057,.307)
 box('glass',-.1,-d*.483,1.297,.507,.013,.279)
 box('ink',-.1,-d*.35,1.006,.425,.127,.024)
 box('white',.374,-d*.563,1.014,.272,.328,.042,0xd9d8d3)
 box('white',.374,-d*.563,1.04,.232,.288,.016)
 box('darkMetal',.031,d*.42,1.124,.441,.113,.552)
 box('steel',0,-1.197,3.186,.047,.053,.222)
 b.disk('ink',...p(0,-1.197,3.303),.103,.045,a,0xffffff,12,false)
 b.disk(standard('西门亭 · 红色示位灯',0x9c231a,.29,.28,{emissive:0xe51a07,emissiveIntensity:.43}),...p(0,-1.197,3.38),.094,.119,a,0xffffff,12,false,.89)
 b.disk('darkMetal',...p(0,-1.197,3.447),.088,.021,a,0xffffff,12,false)
 const [x,y,z]=p(0,0,1.764)
 const light={x,y,z,c:0xffebc7,intensity:5.4,radius:3.79,live:false}
 D.lights.push(light)
 const side=n===6?1:-1
 box('steel',side*(r+.035),-.58,1.148,.064,.149,.225,0xe5e6de,false)
 box('white',side*(r+.079),-.58,1.15,.033,.095,.133,0xf3eedf,false)
 let manual=null,enabled=false
 function illuminate(on){
  enabled=on;light.live=manual===true
  light.intensity=on?8.03:0
  lamp.emissiveIntensity=on?4.12:.021
 }
 D.sensors.push({
  pos:p(side*(r+.126),-.58,1.151),reach:1.49,label:()=>enabled?'关闭值班灯':'打开值班灯',
  action(){manual=!enabled;illuminate(manual);return enabled?'值班灯已打开':'值班灯已关闭'}
 })
 D.updates.push((_dt,_t,_cam,night)=>{
  if(manual===null&&enabled!==(night>.133))illuminate(night>.133)
 })
 b.contact(...G(u,v,.08),3.09,4.29,a)
 // The two capsule ends use narrower solids so the corners remain walkable.
 addBox(...p(0,0,1.22),r*2,2.48,2.04,a)
 addBox(...p(0,0,1.22),1.064,2.48,2.407,a)
 addBox(...p(0,0,1.22),.621,2.48,2.741,a)
 if(bronze)addBox(...p(0,0,2.807),1.576,.769,3.041,a)
 else addBox(...p(0,0,2.73),1.821,.614,3.181,a)
}
