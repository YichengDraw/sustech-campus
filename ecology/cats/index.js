import {guardFur} from './guard.js';
import {readForms,noiseMap,coat,deform} from './coat.js';
import {add,features,pawPads,bell} from './detail.js';
import {stroll,contact,tail,angle,clamp} from './motion.js';

// The two source dates are deliberately visible in the map descriptions.
const profiles=[
  {name:'榴莲',place:'湖畔 1 栋',coat:0,pose:'sit',x:-110.72,y:34.832,z:-224.145,yaw:-.76,
   fur:0xc99157,scale:.958,phase:5.8,
   note:'《南科新知》2020 年校猫列传里的橘白猫。白背右边有橘斑，尾巴末端泛白。',response:'榴莲慢慢眨眼，尾尖轻轻扫了一下。'},
  {name:'老吴',place:'湖畔超市',coat:1,pose:'stand',x:-122.79,y:34.832,z:-327.31,yaw:-.178,walk:[-1.13,1.38,-.71,.31],
   fur:0x7b715d,viewer:[.53,1.49],scale:1.03,phase:1.7,
   note:'《南科新知》2020 年记录了这只狸花猫在湖畔宿舍和超市门口等人的往事。',response:'老吴竖起尾巴，朝你望了过来。'},
  {name:'麻酱',place:'一教大台阶',coat:2,pose:'loaf',x:-248.136,y:23.444,z:136.45,yaw:.28,
   fur:0xba9f79,scale:.92,phase:2.4,
   note:'《南科新知》2020 年记载，一教的麻酱清晨迎来上课的同学，白天爱打盹。',response:'麻酱从瞌睡里抬起头。'},
  {name:'小乖',place:'致诚书院',coat:3,pose:'loaf',x:-111.197,y:34.832,z:-273.311,yaw:-.53,
   fur:0x362c25,scale:.897,phase:8.8,
   note:'2015 年迎新手册《南科猫志》里的小乖有一双绿眼睛，脸上分成两色，尾巴很短。',response:'小乖眯了眯绿眼睛。'},
  {name:'芝麻',place:'行政楼庭院',coat:4,pose:'stand',x:-191.5,y:22.196,z:308.41,yaw:.743,walk:[-.95,1.6,-.48,.81],shy:true,
   fur:0x6e6451,viewer:[.52,-1.79],scale:1.02,phase:3.5,
   note:'2015 年迎新手册《南科猫志》记录了行政楼附近的黑狸花芝麻。它见到人有点害羞。',response:'芝麻转过耳朵，留心听着动静。'}
];
const pivots={stand:[0,279,209],sit:[0,288,112],loaf:[0,152,158]};
function buildOne(T,forms,map,profile){
  const {name,pose,x,y,z,yaw,scale,phase,fur}=profile;
  const root=new T.Group();root.name='校猫 · '+name;root.position.set(x,y,z);root.rotation.y=yaw;
  const pet=new T.Group();root.add(pet);pet.scale.setScalar(.001*scale);
  const drive={value:new T.Vector4(0,0,0,0)},face={value:new T.Vector4(0,0,0,0)};
  const body=add(pet,T,forms[pose],coat(T,map,profile.coat,1,drive),true);
  const head=new T.Group();pet.add(head);
  const [hx,hy,hz]=pivots[pose];
  head.position.set(hx,hy,hz);const hs=pose==='stand'?1.095:1.07;head.scale.set(hs*1.035,hs*.957,hs);head.rotation.order='YXZ';
  const skull=add(head,T,forms.head,coat(T,map,profile.coat,0,drive),true);
  const {ears,fine,parts}=features(T,head,fur,profile.coat,face);
  const padding=profile.walk?deform(parts.clone(),drive):parts;
  const pads=add(pet,T,pawPads(T,pose,profile.coat),padding);
  const flick=tail(T,pet,profile,coat(T,map,profile.coat,2,drive));
  const chime=profile.coat===1?bell(T,pet,padding):null;
  if(profile.walk)body.customDepthMaterial=deform(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),drive);
  const pad=contact(T,root,pose,drive,scale);
  let sideFur,cheekFur;
  function coatDetail(near){
    if(near&&!sideFur){
      const outer=pose+'Fringe';
      forms[outer]??=guardFur(T,forms[pose],pose);
      forms.cheeks??=guardFur(T,forms.head,'head');
      sideFur=add(pet,T,forms[outer],body.material);
      cheekFur=add(head,T,forms.cheeks,skull.material);
    }
    if(sideFur)sideFur.visible=cheekFur.visible=near;
  }
  const walk=profile.walk&&stroll(root,profile);
  const cock=Math.sin(phase*3.9)>.05 ? 1 : -1;
  const mobile=!!walk;
  let hello=0,ready=false,observer=null;
  const interact={pos:[x,y+.001*hy*scale,z],mobile,reach:mobile?3.68:3.12,
    label:()=>hello>.2?'蹲下看'+name:'轻声招呼'+name,
    action:p=>{
      const second=hello>.2;hello=4.65;
      if(second&&p?.sit&&p.grounded&&!p.lift){
        const headWeight=profile.shy ? .54 : .86;
        const dx=root.position.x-p.feet.x+headWeight*(interact.pos[0]-root.position.x);
        const dz=root.position.z-p.feet.z+headWeight*(interact.pos[2]-root.position.z);
        const d=Math.hypot(dx,dz);
        if(d<.29)return '往后退半步，给'+name+'留点位置。';
        // Borrow the existing seated posture at the visitor's own feet. The
        // controller handles standing up, movement, camera rotation and exit.
        const squat={x:p.feet.x,y:p.feet.y-.073,z:p.feet.z,a:Math.atan2(dx,-dz),label:'蹲下看猫'};
        if(p.sit(squat)){
          p.pitch=Math.atan2(interact.pos[1]-.041-squat.y-.786,d-.065);
          const portraitZoom=p.zoom===1 ? clamp(d*(profile.shy ? 1.23 : 1.56),1,2.59) : 0;
          if(portraitZoom)p.zoom=portraitZoom;
          observer={p,squat,portraitZoom};
          return '蹲下来看看'+name+'。移动就能起身。';
        }
      }
      return profile.response;
    }};
  // Keep the walking route clear of the map arrival, including on a revisit.
  const [forward,side]=profile.viewer||[1.031,.536];
  const cx=x+Math.sin(yaw)*forward+Math.cos(yaw)*side;
  const cz=z+Math.cos(yaw)*forward-Math.sin(yaw)*side;
  const spawn={name:'校猫回忆 · '+name+'（'+profile.place+'）',kind:'风景',
    pos:[cx,y+1.65,cz],target:[x,y+.001*hy*scale-.05,z],desc:profile.note,aliases:['猫','校猫',name,profile.place]};
  function update(dt,t,camera,night=0){
    const pos=camera.position;
    const far2=(pos.x-x)**2+(pos.y-y)**2+(pos.z-z)**2;
    root.visible=far2<38*38;
    if(observer&&observer.p.seat!==observer.squat){
      const {p,portraitZoom}=observer;
      if(portraitZoom&&p.zoom===portraitZoom)p.zoom=1;
      observer=null;
    }
    if(!root.visible){hello=0;ready=false;return}
    const k=t+phase;
    const near=far2<4.5*4.5;
    const detailed=far2<10*10;
    body.geometry=detailed?forms[pose]:forms[pose+'Far'];
    skull.geometry=detailed?forms.head:forms.headFar;
    fine.visible=detailed;
    coatDetail(near);
    body.castShadow=skull.castShadow=far2<22*22;
    pad.visible=far2<30*30;
    const past=4.65-hello;
    const greet=clamp(hello*1.5)*clamp(5.5*past);
    const [step,pace,bob]=mobile?walk(dt,pos,greet,k,!!observer):[0,0,0];
    pads.visible=near;
    const dx=pos.x-root.position.x,dz=pos.z-root.position.z,dy=pos.y-y-.001*scale*hy;
    const d=Math.hypot(dx,dz),r=Math.hypot(d,dy);
    const target=angle(Math.atan2(dx,dz)-root.rotation.y);
    const awareness=clamp((5.18-r)*.47)*clamp((2.89-Math.abs(target))*1.4);
    const loaf=pose==='loaf';
    const attention=clamp(greet*1.13+awareness*(loaf ? .63:.83)+(observer ? .15:0))*(1-.36*pace);
    const yawTarget=clamp(target*attention,-1.262,1.262)+(1-attention)*(.32*Math.sin(.94*k)+.128*Math.sin(2.22*k));
    const pitchTarget=-attention*clamp(Math.atan2(dy,Math.max(.28,d)),-.29,.82)+(loaf ? .19:.064)*(1-attention)+.041*Math.cos(1.612*k);
    const m=ready?1-Math.exp(-dt*(greet?8.9:4.76)):1;
    head.rotation.y+=(yawTarget-head.rotation.y)*m;
    head.rotation.x+=(pitchTarget-head.rotation.x)*m;
    // The initial ear turn comes first, followed by one questioning tilt.
    head.rotation.z=.036*Math.sin(1.487*k)+cock*.181*greet*Math.exp(-((past-.57)**2)*1.73);
    const breath=1.76*Math.sin(2.26*k)+.38*Math.sin(5.11*k);
    const lift=loaf?greet*12+attention*5:2.31*greet;
    head.position.y=hy+breath+bob+lift;
    head.position.z=hz+greet*3.14;
    const eyeClose=a=>Math.exp(-a*a);
    const cycle=k%(5.623+.035*phase);
    const sleepy=loaf ? .81*(1-greet)*(1-.49*awareness)+.062:.028+.024*Math.sin(k*1.56);
    const blink=Math.max(sleepy,eyeClose((cycle-1.25)/.092),eyeClose((cycle-1.59)/.097)*.58,greet*eyeClose((past-.52-.051*phase)/.26));
    face.value.set(clamp(blink),clamp(.176+.78*night+greet*.167),clamp(target-head.rotation.y,-1,1),clamp(-head.rotation.x));
    drive.value.set(step,pace,breath,bob);
    for(let i=0;i<2;i++){
      const s=i*2-1,ear=ears[i],tw=Math.pow(Math.max(0,Math.sin(k*1.3+2.15*i)),17);
      ear.rotation.y=s*(.336+.141*tw+.362*Math.sin(t*22.)*tw-.16*greet);
      ear.rotation.z=-s*(.038+.049*tw+.105*(1-attention));
      ear.rotation.x=-.028+.148*tw-.085*greet;
    }
    flick(k,greet,pace,bob,near);
    chime?.(k,bob,pace,breath);
    interact.pos[0]=root.position.x+.001*scale*hz*Math.sin(root.rotation.y);
    interact.pos[1]=y+.001*scale*head.position.y;
    interact.pos[2]=root.position.z+.001*scale*hz*Math.cos(root.rotation.y);
    if(mobile){
      spawn.target[0]=interact.pos[0];spawn.target[2]=interact.pos[2];
    }
    hello=Math.max(0,hello-dt);ready=true;
  }
  return {root,spawn,update,interact};
}

export function buildCats({THREE:T}){
  const group=new T.Group();group.name='校猫回忆';
  const forms=readForms(T),noise=noiseMap(T);
  const cats=profiles.map(c=>buildOne(T,forms,noise,c));
  for(const item of cats)group.add(item.root);
  return {group,spawns:cats.map(c=>c.spawn),interact:cats.map(c=>c.interact),
    update(dt,t,camera,night){for(const c of cats)c.update(dt,t,camera,night)}};
}
