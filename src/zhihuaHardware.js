// Near-camera detail in 106. Mounting plate, projector, desk computer and
// teaching equipment are part of the same room circuit as the white strips.
import {D,T,PI,standard} from './base.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {sign} from './geom.js';
const coated=new RoundedBoxGeometry(1,1,1,2,.071);
const cap=new RoundedBoxGeometry(1,1,1,1,.173);
export function optics106(q,B,detail,material){
 const {l,a,h}=q;
 const x=3.926,z=4.864,y=h-.693,t=h-.148;
 const place=(u,v,f)=>l(x+u,z+v,y+f);
 const box=(m,U,V,F,W,H,L,c,soft=false)=>{
  if(soft)detail.put(coated,m,...place(U,V,F),W,H,L,a,c,false);
  else detail.box(m,...place(U,V,F),W,H,L,a,c,false,false)
 };
 const disk=(m,U,V,F,r,L,c,n=24)=>detail.disk(m,...place(U,V,F),r,L,[PI/2,a,0],c,n,false);
 B.put(coated,'tint',...place(0,0,0),.513,.169,.368,a,0xe7e5e3,false);
 box('satin',0,0,.011,.514,.004,.368,0x898589,true);
 box('satin',0,0,t-y-.012,.169,.021,.144,0xe4e1e0,true);
 detail.disk('satin',...place(0,0,.304),.027,.439,0,0xf5f4f3,16,false);
 detail.disk('alloy',...place(0,0,.119),.041,.079,0,0xd7d5d1,16,false);
 box('satin',0,0,.09,.291,.018,.271,0xcac6be);
 for(let i of [-1,1])for(let j of [-1,1]){
  detail.disk('aluminium',...place(i*.068,j*.05,t-y-.024),.006,.004,0,0x828081,8,false);
  detail.disk('satin',...place(i*.202,j*.131,-.089),.012,.011,0,0xb2afae,12,false);
 }
 box('tint',-.257,0,.002,.002,.108,.242,0xbcbcc2);
 for(let j=0;j<15;j++)box('satin',-.259,0,.046-.0063*j,.002,.0038,.239,0x787778);
 for(let i=0;i<4;i++)box('tint',-.26,-.088+i*.007,.065,.002,.003,.002,i===1?0x359743:0x888482);
 for(let j=0;j<13;j++)box('satin',-.116,-.184,.036-.0063*j,.183,.003,.003,0x88858a);
 disk('satin',.139,-.181,0,.067,.031,0xc6c1bf,32);
 disk('eduFrame',.139,-.199,0,.059,.018,0xbbbcc3,32);
 disk('satin',.139,-.212,0,.048,.021,0x69676b);
 disk('tint',.139,-.222,0,.042,.003,0x162133,32);
 disk('satin',.154,-.224,.015,.008,.001,0x676285,16);
 const lamp=standard('智华 · 投影透镜',0x413d5a,.121,.019,{emissive:0xbcd2ff,emissiveIntensity:0});
 disk(lamp,.138,-.2241,-.003,.032,.002,0xffffff,32);
 box('satin',.02,.184,.002,.237,.076,.004,0x817d7f);
 for(let i=0;i<4;i++){
  box('eduFrame',i*.056-.06,.188,.002,.037,.024,.007,0x58565a);
  box('satin',i*.056-.06,.192,.002,.032,.012,.008,0x87858e)
 }
 for(let s of [-1,1]){
  const path=[place(s*.033,.191,0),place(s*.034,.232,.012),place(s*.035,.239,.131),
   place(s*.034,.067,.207),place(s*.026,.025,.284),place(s*.026,.023,t-y-.019)];
  detail.put(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p))),19,.005,6,false),'satin',0,0,0,1,1,1,0,s===1?0xb2b0ae:0x59575b,false)
 }
 // The monitor always shows the active page of the overhead screen.
 const lit=standard('智华 · 讲台预览',0xf7f4ef,.236,.018,{map:material.map,emissiveMap:material.map,emissive:0xfffffb,emissiveIntensity:.317});
 const s=q.lectern.v,top=.157+1.013;
 const page=new T.Mesh(new T.PlaneGeometry(.556,.306),lit);
 page.rotation.set(.095,a+PI,0,'YXZ');page.position.fromArray(l(0,s+.0024,top+.244));page.visible=false;
 detail.group.add(page);
 D.updates.push(()=>{page.visible=!!q.on;lamp.emissiveIntensity=2.477*q.openAmount});
}
export function console106(q,B){
 const {l,a,lectern:{v:z}}=q,y=.157+1.013;
 const P=(x,v,h)=>l(x,z+v,y+h);
 const item=(m,x,v,h,w,H,d,c,r=a)=>B.box(m,...P(x,v,h),w,H,d,r,c,false,false);
 const low=(m,x,v,h,w,H,d,c)=>B.put(coated,m,...P(x,v,h),w,H,d,a,c,false);
 low('satin',0,-.163,.009,.431,.016,.142,0x1f2024);
 // Five independent staggered keyboard rows, function row and numeric pad.
 const gap=.0188,top=-.094;
 for(let line=0;line<6;line++){
  const v=top-.022*(line+.5);
  for(let i=0;i<22;i++){
   if(i===15||line===0&&[1,6,11,16,20].includes(i))continue;
   if(line===5&&i>=4&&i<=9&&i!==7)continue;
   const s=line===5&&i===7;
   let x=(10.5-i-(i<14?[0,0,.453,.699,.288,.03][line]:0))*gap;
   if(s)x+=gap*.5;
   B.put(cap,'tint',...P(x,v,.019),s?.110:.0168,.0086,line===0?.012:.0175,a,i===14&&line===3?0x505052:0x292a30,false);
   if(i%5!==1&&!s)item('tint',x+.002,v-.002,.0233,.0037,.0004,.0022,0xa4a2a1)
  }
 }
 for(let j=0;j<3;j++)item('satin',-.18+.009*j,-.099,.020,.005,.001,.002,j===0?0x6abd56:0x898d8d);
 B.oval('satin',...P(-.319,-.162,.014),.033,.023,.051,a,0x393b3f,16,false);
 item('satin',-.319,-.141,.031,.002,.004,.052,0x17191c);
 B.oval('satin',...P(-.319,-.145,.035),.003,.0045,.009,a,0x151617,12,false);
 const cable=(pts,r)=>{
  const path=pts.map(p=>new T.Vector3(...P(...p)));
  B.put(new T.TubeGeometry(new T.CatmullRomCurve3(path),24,r,6,false),'tint',0,0,0,1,1,1,0,0x252329,false)
 };
 cable([[-.319,-.111,.013],[-.331,-.072,.004],[-.374,.065,.004],[-.223,.18,.004],[0,.134,.006],[.017,.137,.167]],.00163);
 cable([[.044,-.09,.011],[.084,-.061,.004],[.111,.059,.004],[.124,.166,.005],[.027,.149,.012],[0,.119,.193]],.00181);
 low('tint',.536,-.029,.009,.244,.019,.254,0x24272c);
 item('satin',.536,.047,.019,.197,.002,.059,0x60656e);
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const x=.536-.047*(j-1.5),v=-.011-.047*i;
  low('satin',x,v,.023,.04,.01,.038,i===0&&j===1?0xd06731:0xdad9d4);
  const labels=['电源','投影','上升','下降','电脑','展台','画面','静音','视频','切换','音量＋','音量－'];
  const tile=sign(labels[4*i+j],'',{color:'#2d3137',ratio:2.07,pixels:128,weight:520});
  B.label(tile,...P(x,v,.0287),.031,.015,[-PI/2,a+PI,0])
 }
 item('satin',0,.067,.044,.216,.014,.142,0x37383c);
 item('satin',0,.089,.109,.074,.119,.041,0x3b3c42);
 for(let j=0;j<3;j++)item('tint',.207+j*.016,.012,.072,.008,.003,.004,j===0?0x55b076:0x81858c);
}
