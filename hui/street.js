import * as T from 'three';
import {PI,TAU,at,clamp,p3,seedRand,distance,yaw} from '../center/kit.js';
import {frame,texture,surface} from '../gym/frame.js';
import {tuft} from '../lakeside/planting.js';
import {waterBottle} from '../lakeside/appliances.js';
import {sheet} from './finishes.js';
import {car} from './fleet.js';
import {route} from './body.js';

export const road=0x7e888f,mark=0xe6e6d9,yellow=0xe5bd68,edge=0xb7bbb6,paving=0xf1edef;
const lampGray=0x667573,low=0x4d7136;
// One continuous leaf texture for compact, rounded shrubs. Deriving the tint
// from each plant keeps the burgundy leaves off the green branch palette.
function paintedLeaves(c,w,h){
 const r=seedRand(52167);
 c.fillStyle='#8c8684';c.fillRect(0,0,w,h);
 for(let i=0;i<3750;i++){
  const u=r()*w,v=r()*h,size=3.149+5.567*r(),a=r()*TAU;
  const t=122+148*r(),dim=t*(.582+.217*r());
  for(const x of [u,u+(u<12?w:-w)])for(const y of [v,v+(v<12?h:-h)]){
   if(x< -11||x>w+11||y< -11||y>h+11)continue;
   c.setTransform(1,0,0,1,x,y);c.rotate(a);c.scale(size,size);
   c.beginPath();c.ellipse(0,.217,1.174,.614,0,0,TAU);c.fillStyle='#1b18278d';c.fill();
   c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-.43,-.873,.46,-.638,1,0);
   c.fillStyle='rgb('+[t,t,t].join(',')+')';c.fill();
   c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-.394,.688,.41,.758,1,0);
   c.fillStyle='rgb('+[dim,dim,dim].join(',')+')';c.fill();
  }
 }
 c.setTransform(1,0,0,1,0,0);
}
export function streetMat(k){
 // Tapered frosted luminaires are grey in the midday photographs. Keep
 // their original warm source and night-time falloff at the same location.
 const shade=k.mm.litShade=new T.MeshStandardMaterial({roughness:.364,metalness:.085,emissive:0xe7f6ff,emissiveIntensity:1.06});
 shade.onBeforeCompile=program=>{
  program.uniforms.lanternNight=k.night;
  program.fragmentShader='uniform float lanternNight;\n'+program.fragmentShader.replace('#include <emissivemap_fragment>',
   'totalEmissiveRadiance*=smoothstep(.014,.81,lanternNight);');
 };
 shade.customProgramCacheKey=()=>'hui-matte-lantern';
 const privet=texture(512,256,paintedLeaves);
 k.mm.roundLeaves=new T.MeshStandardMaterial({roughness:.898,map:privet,bumpMap:privet,bumpScale:.014});
 k.geos.roundCrown=new T.SphereGeometry(.5,21,12);

 k.geos.coil=new T.TorusGeometry(.457,.046,5,21).rotateY(PI/2);
 k.geos.urn=new T.CylinderGeometry(.5,.168,1,17,1,true);
 k.geos.dome=new T.SphereGeometry(.5,14,6,0,TAU,0,PI/2);
 k.mm.refreshments=new T.MeshStandardMaterial({roughness:.61,metalness:.08,emissive:0xa5d7de,emissiveIntensity:.054,map:texture(512,768,(c,w,h)=>{
   c.fillStyle='#222e30';c.fillRect(0,0,w,h);
   const tones=['#c94033','#5d9394','#e7ad31','#75a15b','#be465a','#b7ced9','#b7ced9','#3182c2','#726855','#997455','#dbbc4c','#4b6862'];
   let rand=seedRand(876);
   for(let j=0;j<4;j++)for(let i=0;i<7;i++){
    let x=i*w/7+5,y=j*h/4+11,can=(i+j)%5<2;
    let color=tones[~~(rand()*tones.length)];
    c.fillStyle=can?'#c1c7b9':'#c9e0e3';
    c.fillRect(x+7,y+(can?28:35),48,can?110:100);
    if(!can){c.beginPath();c.moveTo(x+7,y+36);c.lineTo(x+24,y+10);c.lineTo(x+35,y+10);c.lineTo(x+55,y+36);c.fill();c.fillStyle=color;c.fillRect(x+20,y,22,11);}
    c.fillStyle=color;c.fillRect(x+6,y+(can?33:48),50,can?99:68);
    c.fillStyle='#efece1';c.fillRect(x+13,y+66,35,9);c.fillRect(x+18,y+82,28,2);
    c.fillStyle='#fff5';c.fillRect(x+12,y+33,4,92);
    c.fillStyle='#17252568';c.fillRect(x+43,y+34,11,99);
    c.fillStyle='#63706d';c.fillRect(x-5,y+141,w/7+.5,38);
    c.fillStyle='#e4d3aa';c.fillRect(x+4,y+147,56,19);
    c.fillStyle='#35403b';c.font='600 13px sans-serif';c.fillText(String(11+i+j*7),x+22,y+162);
   }
 })});
}
export function decal(q,x,z,y,w,d,c=mark,r=0){
 const {k}=q;
 k.primitive('blur',q.p(x,z),y+.006,w,1,d,c,'roadmark',q.a+r);
}
export function stripe(q,x,z,X,Z,b,w=.113,c=yellow,dash=0){
 const {k}=q,P=q.p(x,z),Q=q.p(X,Z),l=distance(P,Q),r=yaw(P,Q);
 if(l<=.025)return;
 const n=dash?Math.max(1,Math.round(l/dash)):1,span=l/n;
 for(let i=0;i<n;i++)k.primitive('blur',at(P,Q,(i+.5)/n),b+.006,span*(dash?.543:1),1,w,c,'roadmark',r);
}
export function arrow(q,x,z,b,dx=1,scale=1){
 const points=[[-1.742,-.091],[.317,-.091],[.221,-.319],[1.316,0],[.221,.319],[.317,.091],[-1.742,.091]];
 const path=points.map(([u,v])=>q.p(x+dx*u*scale,z+v*scale));
 q.k.slab(path,b+.007,.0,mark,'roadmark',[],{cast:false,collision:false});
}
export function drain(q,x,z,b,r=.303){
 const {k}=q;
 k.cyl(q.p(x,z),b+.004,r,.011,0x373f3e,'pole',false,false,'disc');
 k.cyl(q.p(x,z),b+.009,r*.88,.013,0x525a56,'pole',false,false,'disc');
 const v=frame(k,q.p(x,z),q.a+.42);
 for(let i=-3;i<=3;i++){
  const d=r*i*.19;
  v.ctr(d,b+.017,0,.017,.005,1.95*Math.sqrt(r*r*.571-d*d),0x3a3c39,'pole');
 }
 for(let t of [-1,1])v.ctr(0,b+.018,t*r*.393,r*.885,.005,.023,0x4d5452,'pole');
}
export function pave(q,x,z,X,Z,b,mat='tar',tint=mat==='tar'?road:paving,opts={}){
 const {k}=q;k.zone='aprons';
 const {u=mat==='tar'?.253:.416,t=0,hit=false}=opts;
 if(t)q.deck(x,z,X,Z,b,tint,mat,t,[],{cast:false,collision:hit,uv:u,edge:0x989e9d});
 else surface(q,x,z,X,Z,b,tint,mat,u);
}
export function blendPaving(q,x0,z0,x1,z1,b0,b1,mat='pavers',color=paving,follow=false){
 const {k}=q;k.zone='aprons';
 const n=Math.max(1,Math.ceil(Math.abs(x1-x0)/1.41)),l=Math.max(1,Math.ceil(Math.abs(z1-z0)/1.63));
 const points=[],uv=[],inds=[],r=mat==='tar'?.243:.416;
 for(let j=0;j<=l;j++)for(let i=0;i<=n;i++){
  const x=x0+i/n*(x1-x0),z=z0+j/l*(z1-z0);
  const p=q.p(x,z),s=j/l,c=b0+s*(b1-b0);
  const y=follow&&k.H?Math.max(c-.68,k.H(...p)-k.ground+.036):c;
  points.push(p3(p,y));uv.push([x*r,z*r]);
  if(i&&j){
   const d=j*(n+1)+i;
   for(let a of [[d-n-2,d-1,d],[d-n-2,d,d-n-1]]){
    if((x1-x0)*(z1-z0)<0)a.reverse();
    k.face(a.map(v=>points[v]),color,mat,a.map(v=>uv[v]));
    inds.push(...a);
   }
  }
 }
 if(!follow)k.hit.collision(points,inds);
}
export function stalls(q,x0,z0,z1,count,pitch,b,id,{skip=[],angle=0,jitter=.048,paint=mark,cars=true}={}){
 const {k}=q;k.zone='parking';
 const s=Math.sign(z1-z0),g=seedRand((id+327)*197);
 for(let i=0;i<=count;i++){
  const x=x0+i*pitch;
  stripe(q,x,z0,x,z1,b,.096,paint);
  stripe(q,x-(i>0?.387:.026),z1,x+(i<count?.387:.026),z1,b,.096,paint);
  if(i===count)break;
  const px=x+pitch/2,h=z1+s*.231;
  k.face([q.pt(px-.205,b+.008,h),q.pt(px+.205,b+.008,h),q.pt(px,b+.008,h+s*.236)],paint,'roadmark');
  if(skip.includes(i)||!cars)continue;
  const dx=(g()-.5)*.184,dz=(g()-.5)*.169;
  const a=(g()<.69?s>0?PI:0:s>0?0:PI)+(g()-.5)*jitter+angle;
  car(q,px+dx,(z0+z1)*.5+dz,a,b,id+i);
 }
}
export function tree(q,x,z,b,h=6.8,t=1,sw=.98,ties=false,flat=true){
 const {k}=q,p=q.p(x,z);
 k.extraTrees.push([p[0],p[1],t,h,sw,b+k.ground-.027,true]);
 const old=k.zone;k.zone='grove';
 if(ties){
  const y=b+Math.min(h*.316,2.393);
  for(let j=0;j<3;j++){
   const a=TAU*j/3+.481,r=.56;
   q.beam(x+Math.cos(a)*r,b-.034,z+Math.sin(a)*r,x+.031*Math.cos(a),y,z+.031*Math.sin(a),.027,0x9ba3a4);
  }
  k.cyl(p,y-.054,h*.024,.079,0x475053,'pole');
 }
 if(flat)k.shadow(p,b,2.727,2.824,q.a);
 k.zone=old;
}
export function bed(q,l,r,z,b,w=.983,{h=.521,c=0x57823a,buds=true,offset=0,trim=true}={}){
 const {k}=q,L=r-l,m=(r+l)*.5;
 if(L<.15)return;
 k.zone='grove';
 q.ctr(m,b+.034,z,L,.117,w,0x65734c,'render');
 if(trim){
  for(let s of [-1,1])q.ctr(m,b+.058,z+s*w*.5,L,.145,.093,edge,'render');
  for(let x of [l,r])q.ctr(x,b+.058,z,.105,.145,w+.101,edge,'render');
 }
 if(h<=.02)return;
 const n=Math.max(1,Math.round(L/(w*.718)));
 for(let i=0;i<n;i++){
  const x=l+(i+.461)*L/n,y=b+.147,zc=z+offset;
  const d=.88+k.rand()*.213;
  tuft(k,q.p(x,zc),y,L/n*1.556,w*d,h*(.851+k.rand()*.39),c,q.a+(k.rand()-.5)*.212);
  if(buds&&k.rand()>.254){
   for(let n=0;n<4;n++){
    const p=q.p(x+(k.rand()-.5)*.444,zc+(k.rand()-.5)*w*.75),s=.053+k.rand()*.054;
    k.primitive('globe',p,b+.161+h*.654+k.rand()*.081,s,s*.761,s*.854,k.blend(0xd13934,.21),'leaf',q.a);
   }
  }
 }
 k.solidBox(q.p(m,z),b+h*.356,L,.143+h*.592,w*.763,q.a);
}
export function topiary(f,x,z,b,r,seed,colour){
 const {k}=f,rand=seedRand(seed),p=f.p(x,z),base=b+.475*r;
 const red=((colour>>16)&255)>((colour>>8)&255);
 const leaves=red?[0x80464c,0xa54b55,0x86454e,0xad645b,0x954d56]:[0x7f9d46,0x88b247,0x75a548,0x9cc856,0x749b42];
 k.primitive('roundCrown',p,base,1.86*r,1.371*r,1.79*r,red?0xa1505c:0x789b44,'roundLeaves',f.a,true);
 for(let i=0;i<158;i++){
  const a=i*2.399+rand()*.154,l=r*(.118+.107*rand());
  const t=i/158*1.497-.497,s=Math.sqrt(1-t*t);
  const h=base+t*.655*r;
  const turn=new T.Quaternion().setFromEuler(new T.Euler(-.413*t+rand()*.753-.34,a,.841*(.5-rand()),'YXZ'));
  const pos=[p[0]+.843*r*s*Math.sin(a),p[1]+.843*r*s*Math.cos(a)];
  k.primitive('blade',pos,h,l*.531,l*.793,l,leaves[Math.floor(rand()*leaves.length)],'leaf',turn);
 }
 k.shadow(p,b-.013,2.7*r,2.685*r,f.a);
}
export function ballplant(q,x,z,b,r=.5,c=0x6f3544){
 const {k}=q,p=q.p(x,z);
 k.cyl(p,b+.329,.036,.658,0x7a695a,'pole');
 k.primitive('smooth',p,b+.28+r*.698,r*1.756,r*1.589,r*1.756,k.blend(c,.069),'leaf',q.a);
 for(let i=0;i<9;i++){
  const a=i*2.39;
  tuft(k,q.p(x+r*.559*Math.cos(a),z+r*.559*Math.sin(a)),b+r*.932,r*1.367,r*1.078,r*1.568,c,q.a+a);
 }
}
export function lamp(q,x,z,b,scale=1,finish=lampGray){
 const {k}=q,p=q.p(x,z),s=scale;
 k.zone='lanterns';
 const section=(y,r,h,c,m='pole')=>k.cyl(p,b+y*s,r*s,h*s,c,m,false,false,'round');
 section(.183,.105,.366,finish===lampGray?0x475555:0x939c9b);
 section(1.874,finish===lampGray?.052:.038,3.674,finish);
 section(3.617,.112,.113,finish);
 const frosted=finish!==lampGray;
 k.primitive('urn',p,b+3.806*s,.451*s,.398*s,.451*s,frosted?0x888a7d:0xe3e0c7,frosted?'litShade':'line',q.a);
 section(4.021,.254,.055,finish);
 k.primitive('dome',p,b+4.035*s,.489*s,.193*s,.489*s,finish===lampGray?0x576361:finish,'pole',q.a);
 for(let j=0;j<3;j++){
  const u=Math.cos(TAU*j/3),v=Math.sin(TAU*j/3);
  q.beam(x+u*.071*s,b+3.588*s,z+v*.071*s,x+u*.226*s,b+4.023*s,z+v*.226*s,.013,finish,'pole');
 }
 k.solidBox(p,b+s*1.767,.142,s*3.534,.142,q.a);
 k.light(p,b+3.746*s,27,13.75,0xffdb9c);
}
export function vending(q,x,z,b,a=0,k=q.k){
 const r=frame(k,q.p(x,z),q.a+a),s=0xaa3428;
 k.zone='kiosk';
 r.ctr(0,b+.975,0,1.241,1.854,.722,s,'trim',0,true,true);
 r.ctr(0,b+1.267,.371,.892,1.026,.078,0x252e2e,'trim');
 sheet(r,-.025,b+1.302,.415,.786,.938,'refreshments');
 r.ctr(0,b+1.317,.424,.887,.995,.004,0xb1c8c8,'glass');
 r.ctr(.523,b+1.233,.389,.15,.686,.077,0x313637,'trim');
 r.ctr(.522,b+1.405,.428,.129,.198,.012,0x9ecbcd,'line');
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)r.ctr(.487+.036*i,b+1.249-.042*j,.435,.023,.024,.015,0x8b9895,'trim');
 r.ctr(.521,b+1.013,.431,.128,.022,.023,0xd3d1c5,'trim');
 r.ctr(.517,b+1.63,.427,.072,.142,.015,0xd7ded2,'read');
 r.ctr(0,b+.579,.374,.846,.333,.043,0x333e3f,'trim');
 r.ctr(0,b+.427,.552,.834,.089,.378,0x585959,'pole',0,false,true);
 for(let s of [-1,1])r.ctr(s*.394,b+.549,.532,.057,.216,.324,0x5f6260,'pole');
 r.sign(-.52,.38,.51,.38,b+1.844,.093,'自 助 售 货','#fae9d5');
 r.sign(-.438,.388,.456,.388,b+.292,.096,'取 货 口','#f6e1cd');
 for(let j=0;j<4;j++)r.ctr(.408,b+.115+.039*j,.373,.326,.028,.017,0x652e29,'trim');
 for(let s of [-1,1])r.ctr(s*.473,b+.043,.223,.079,.084,.081,0x343738,'rubber');
 if(k.rawBake)return;
 waterBottle(r,0,.521,b+.553);
 const item=k.toys.at(-1);item.mesh.visible=false;item.enabled=false;
 item.hint='已拿起饮用水 · G 放下，E 抛出';item.name='饮用水';
 k.action(r.p(.52,.432),b+1.37,'取一瓶饮用水',()=>{
  if(item.enabled){
   if(!item.body?.isEnabled())return '饮用水已拿起';
   const p=item.body.translation();
   if(Math.hypot(p.x-item.pos[0],p.z-item.pos[2])<.34)return '请从下方取货口拿起饮用水';
  }
  item.enabled=true;item.mesh.visible=true;item.reset?.();
  return '饮用水已落到取货口';
 },1.59);
}
