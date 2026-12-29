import {classSupplies106} from './zhihuaNotes.js';
import {chalk106} from './lectureNotes.js';
import {tierChair} from './zhihuaChair.js';
import {amphitheatre,steppedCarpet} from './zhihuaTier.js';
import {T,D,V,col,PI,TAU,point,relative,rng,clamp,addBox,addSeat,spawn,standard,signal as U,lerp} from './base.js';
import {Batch,Soup,sign,block,place,paintTexture,CN} from './geom.js';
import {local} from './streets.js';
import {fitRoom,tierDesk,numberPlace,finishNumbers,netback} from './hallInteriors.js';
import {deskGeo,seatGeo,pcGeo} from './eduFixtures.js';
import {tutorial} from './lessons.js';
import {registerRoom} from './practicals.js';
import {init,orientRoom,lectern,profiles,teachingNames} from './classroomShell.js';
import rooms from './classrooms.json';
export {teachingNames};
export const sheets=rooms;
function furnishing(room,b,detail){
 const {l,w,d,a,h,y,mode,school,half,seats:total,code,name,theme,ref,rand:r}=room;
 const podium=mode==='fan'||mode==='tier',pc=mode==='pc',pod=mode==='pod',group=mode==='group',oak=mode==='oak'||mode==='study',arc=mode==='fan';
 const monitor=new Batch('工作站显示器'),Y0=room.y;
 const addChair=(u,v,dY,yaw,style,seat,back=seat,scale=1,solid=true)=>{
   let [x,y,z]=l(u,v,.015+dY),t=a+yaw;
   if(room.design?.sweep)tierChair(b,x,y,z,t,scale,dY>=.428?'rear':'front');
   else{
    b.put(seatGeo(style,seat,back),'equipment',x,y,z,scale,1,scale,t,0xffffff,false);
    if(style==='meshGrey'||style==='meshInk')netback(b,room,x,y,z,t,scale,style)
   }
   if(solid)addBox(x,y+.334,z,.431*scale,.699,.389*scale,t,{group:'椅'});
   addSeat(x,y+.436,z,-t,'坐在 '+code+' 教室');
   detail.contact(x,y,z,.793*scale,.789*scale,t);
   room.seatCount++;
 };
 const station=(u,v,dY,t,span)=>{
  let [x,y,z]=l(u,v,.775+dY),ang=a+t,s=clamp(span/.698,.781,1);
  b.put(pcGeo(),'equipment',x,y,z,s,s,s,ang,0xffffff,false);
  let P=point(x,z,ang,0,-.072*s);
  monitor.label(D.mats.terminal,P[0],y+.245*s,P[1],.489*s,.274*s,[-.122,ang,0])
 };
 function board(u,v,y0,t,width,depth,k,tone,state){
  let p=l(u,v,y0+.013);
  if(state&&k==='fixed'&&room.interior)tierDesk(b,detail,room,u,v,y0,t,width,depth,state);
  else b.put(deskGeo(width,depth,k,tone),'equipment',...p,1,1,1,a+t,0xffffff,false);
  if(state?.curve){
    // The socket shelf is open below knee height. Keep the desk height and
    // the front modesty panel separate so the rolling chair tucks underneath.
    addBox(...l(u,v,y0+.746),width-.002,.042,depth,a+t,{group:'桌'});
    const front=-depth*.5+.0195;
    addBox(...l(u+front*Math.sin(t),v+front*Math.cos(t),y0+.465),width-.002,.5,.031,a+t,{group:'桌'})
  }else addBox(...l(u,v,y0+.419),width-.016,.714,depth-.022,a+t,{group:'桌'});
  detail.contact(p[0],p[1],p[2],width*1.18,depth+.494,a+t)
 }
 let capacity=total||1;
 if(!total){
  board(.03,d*.69,.03,0,Math.min(2.44,w-.75),.762,'standard',0xd2bc9b);
  addChair(.02,d*.69+.655,0,0,'office',0x45484d);station(.15,d*.69,.03,0,.7);
  for(let s of [-1,1]){
   let u=s*(half-.69),Z=d*.414;
   for(let i=0;i<3;i++){
    let v0=i*TAU/3;
    b.rod('ink',l(u+.389*Math.cos(v0),Z+.352*Math.sin(v0),.01),l(u,Z,.846),.017)
   }
   b.disk('ink',...l(u,Z,1.371),.017,1.194,0,0xffffff,6,false);
   b.box('ink',...l(u,Z,1.942),.545,.424,.156,[.294,a,0],0xffffff,false,false);
   b.box('luminaire',...l(u,Z+.084,1.942),.493,.379,.031,[.294,a,0],0xffffff,false,false)
  }
 }else if(mode==='debate'||mode==='round'){
  // Seminar tables seat two facing banks of students. Room 120 uses round islands.
  let circle=mode==='round';
  let ng=Math.ceil(total/6),cols=w>7.897?3:2,rows=Math.ceil(ng/cols);
  let du=(w-1.342)/cols,dv=(d-1.937)/rows;
  let span=Math.min(1.809,du-.314),depth=Math.min(.877,dv-1.046);
  room.design={pitch:dv,rows,cols,rise:0,span:span/3};
  for(let n=0;n<ng;n++){
    let i=n%cols,j=Math.floor(n/cols),nr=Math.min(cols,ng-j*cols);
    let u=(i-(nr-1)*.5)*du,v=1.817+(j+.5)*dv;
    if(circle){
     let R=Math.min(.634,du*.305,dv*.29);
     b.disk('tint',...l(u,v,.753),R,.036,0,0xf5ede4,24,false);
     b.disk('tint',...l(u,v,.378),.081,.725,0,0xbfc1c1,12,false);
     b.disk('tint',...l(u,v,.046),.363,.058,0,0xa4a4a4,14,false);
     D.colliders.push({center:l(u,v,.381),cylinder:[.764,R],group:'圆桌'});
     for(let j=0;j<6;j++){
      let t=j*TAU/6+PI/6,rr=R+.257;
      addChair(u+rr*Math.sin(t),v+rr*Math.cos(t),0,t,'tube',0xc26c35,0xf0eee4,.95)
     }
    }else{
     for(let s of [-1,1]){
       let by=v+s*depth*.242;
       board(u,by,0,0,span,depth*.481,'wood',0xe7e5da);
       for(let dx of [-1,0,1])addChair(u+dx*span*.332,v+s*(depth*.5+.282),0,s>0?0:PI,'tube',0xdaddd6,0xf4f1ed,.981)
     }
    }
  }
 }else{
  // In the second floor oak classrooms the camera sees two banks of
  // three-seat desks. Keep both the central and the door-side aisles.
  const six=school==='index'&&(ref===201||ref===204);
  const rowWidth=w-(six?1.913:podium?1.829:w>7.67?1.643:1.407);
  let split=six?1:podium&&rowWidth>10.2?2:rowWidth>6.18?1:0;
  const aisles=split*(six?.788:podium?.84:pc?.767:.73);
  let minPitch=pc?.686:pod?.769:group?.676:podium?.625:.613;
  let cols=Math.max(2,Math.floor((rowWidth-aisles)/minPitch)),rows=Math.ceil(capacity/cols);
  // Keep a minimum desk depth even in the smaller rooms. The centre aisle
  // runs all the way from the board to the rear wall.
  const margin=podium?2.391:pc?2.008:1.979;
  let maxSpan=d-margin-(mode==='video'?1.12:room.side?.565:.35);
  let best=Infinity;
  for(let j=2;j<=Math.min(25,capacity);j++){
   let c=Math.ceil(capacity/j),du=(rowWidth-aisles)/c,dv=maxSpan/j;
   let err=Math.abs(du-(podium?.778:pc?.839:pod?.913:.774))*1.18+Math.abs(dv-(podium?.977:pc?1.136:1.035))+.019*(j*c-capacity);
   if(du<minPitch)err+=19*(minPitch-du);
   if(dv<(podium?.823:pc?.932:.862))err+=15*((pc?.932:.862)-dv);
   if(err<best){best=err;rows=j;cols=c}
  }
  if(six){cols=6;rows=Math.ceil(capacity/6)}
  const sweep=amphitheatre(room,rowWidth);
  if(sweep){rows=8;cols=22}
  let rise=podium?Math.min(.165,(h-2.31)/(rows-.55)):0;
  rise=Math.max(.0095,rise)*(+podium);
  let pitch=maxSpan/rows,front=margin;
  let maxCurvature=arc?Math.min(.68,(room.interior==='walnut'?.68:room.interior?.476:.389)*pitch):0;
  let u0=.5*rowWidth;
  let span=(rowWidth-aisles)/cols;
  const surfaceTone=room.interior==='seminar'?0xe9e6d7:school==='sxy'?(podium?0xc59b6c:0xe4d5bf):school==='index'?(ref<=111?0xf1f0ec:0xdbbf99):podium?(+code<200?0x988a87:0xf3f2ed):0xf1f0ee;
  if(sweep){rise=.161;pitch=1.138}
  room.design={pitch,rows,cols,rise,span};
  if(sweep){room.design.sweep=sweep;steppedCarpet(room,b,sweep)}

  for(let j=0;j<rows;j++){
    let count=Math.floor(capacity*(j+1)/rows)-Math.floor(capacity*j/rows);
    let v0=front+j*pitch,Y=j*rise,lower=j===0;
    if(sweep)v0=sweep.anchor(j)-pitch*.288;
    const vDesk=v0+pitch*(arc?.288:pc?.31:.257);
    let seatV=v0+pitch*(pod?.45:.755);
    if(podium&&!sweep){
     let vL=j===rows-1?d-.191:v0+pitch;
     const wood=room.interior==='walnut';
     const fabric=room.interior&&!wood;
     b.box(wood?'veneer':'tint',...l(0,(v0+vL)*.5,(Y+.024)/2),w-.197,Y+.024,vL-v0,a,wood?0xc28b55:fabric?0x413c43:j%2?0x938b82:0x989184,j>0,false);
     if(fabric){
      let top=new Soup(),p=room.corners(.111,v0+.02,w-.222,vL-v0-.02);
      top.slab([p],y+Y+.0259,j%2?0x69656a:0x69656b,2.149);b.group.add(top.toMesh('eduCarpet',false,true));
      if(j)for(const s of [-1,1])b.box('luminaire',...l(s*(half-.611),v0-.004,Y+.009),.902,.014,.012,a,0xf79f3f,false,false)
     }
     b.box('tint',...l(0,v0+.028,Y+.031),w-.198,.012,.05,a,fabric?0xe0b56f:wood?0xa47953:0xc4bdab,false,false);
     b.box('darkMetal',...l(0,v0+.073,Y+.032),w-.209,.012,.015,a,0xffffff,false,false)
    }
    let parts=split+1,cuts=[];
    for(let k=0;k<parts;k++){
      let n=Math.floor((k+1)*count/parts)-Math.floor(k*count/parts);
      if(sweep){
       // 7 banks of 8 in the centre and 50/51 seats on the wings.
       n=k===1?(j===0?0:8):6+(j>=(k===0?6:5)?1:0)
      }
      let align=(cols-count)*.5*span;
      let left=-u0+align+Math.floor(k*count/parts)*span+k*(aisles/Math.max(1,split));
      if(sweep)left=k===1?-4*span:k===0?-(4+n)*span-.84:4*span+.84;
      let right=left+n*span;
      if(n<1)continue;
      const curve=sweep;
      const arcD=curve?.z??(x=>maxCurvature*(.45-1.78*(x/rowWidth)**2));
      if(room.interior==='walnut'){
       let top=new Soup(),p=room.corners(half+left-.027,v0+.098,n*span+.054,pitch-.117);
       top.slab([p],y+Y+.0263,0x666461,2.171);b.group.add(top.toMesh('eduCarpet',false,true))
      }
      const yaw=curve?.yaw??(x=>Math.atan(3.56*maxCurvature*x/rowWidth**2));
      let travel=podium?1:pc?1:n%2?Math.min(3,n):2;
      const firstNumber=!sweep?room.seatCount:k===1?(j-1)*8:56+12*j+Math.max(j-6,0)+Math.max(j-5,0)+(k===0?0:6+(j>=6?1:0));
      for(let off=0;off<n;off+=travel){
        let m=Math.min(n-off,travel),xx=left+(off+.5*m)*span,ang=yaw(xx);
        if(!pod){
         let width=m*span/(podium?Math.cos(ang):1)-(podium&&room.interior?.0009:.022),depth=pc?Math.min(.625,.565*pitch):sweep?.511:podium?.414:.463;
         if(group)depth=Math.min(.481,pitch*.526);
         board(xx,vDesk+arcD(xx),Y,ang,width,depth,pc?'computer':podium?'fixed':oak?'wood':'standard',surfaceTone,{curve,first:!off,last:off===n-m,socket:sweep?off%3===0:off%3===1,raised:sweep?(k===1&&off===3&&[3,4,5].includes(j))||(k!==1&&j===0&&off===0):(off+j)%4===0});
         numberPlace(detail,room,xx,vDesk+arcD(xx),Y,ang,width,depth,firstNumber+off,curve)
        }
      }
      const rowBank={depth:pod?0:seatV-vDesk};
      for(let i=0;i<n;i++){
       let xx=left+(i+.5)*span,ang=yaw(xx),zz=vDesk+arcD(xx);
       let tone=0xf4f4ef,back=0xe2e5e8,person=pc?'caster':'tube';
       if(podium){
        person='fixed';
        if(room.interior==='maple'){person='meshGrey';tone=sweep?0x999298:0x88838b;back=sweep?0xb2a9b0:0x9b949b}
        else if(room.interior==='walnut'){person='meshInk';tone=0x263e65;back=0x292d32}
        else if(school==='index'){person='tube';tone=0xc5c6be;back=0xeee9df}
        else if(school==='sj'){person='ice';tone=back=0xb1c7d1}
        else if(school==='sxy')tone=back=0x243651;else tone=back=0x444b51
       }else if(pod){
        person='pod';tone=back=(ref===112||ref>400&&r()<.43)?0xe7af41:0x3f8fa9;
       }else if(pc){
        person='caster';tone=0xf08646;back=room.interior?0xf38d44:0xeeece4;
        station(xx,zz,Y,ang,span)
       }else if(group){
        person='caster';tone=back=r()<.29?0xf5a232:0xf6f5ea;
       }else if(room.interior==='seminar'){person='meshInk';tone=back=0x2c3034}
       else if(oak){person='ply';tone=back=ref===206?0xe7eee3:0xb7af94}
       else{
        tone=school==='sj'?(+code>=300?0xeb823f:+code>200?0xbcc465:0x7598ba):0xc2ab89;
        back=school==='sj'?0xf0f0ed:0xd6c6ab
       }
       if(school==='index'&&!podium){
        person='tube';tone=ref===108?0xc38855:0xe0dfd9;back=0xf1efeb;
        if(ref===323||ref===523||ref===527||ref===327){let flip=r();if(flip<.143)tone=back=0xe56819;else if(ref===327&&flip<.475)tone=back=0x8fad44}
        if(ref>=121){
          detail.box('tint',...l(xx,zz-.086,.78),.177,.028,.117,a,0x636965,false,false);
          detail.box('tint',...l(xx,zz-.119,.796),.132,.014,.036,a,0xa0a1a1,false,false)
        }
       }
       const shift=group?((i%2?.098:-.107)*r()):0;
       const twist=sweep?.047*Math.sin(xx*7.98+3*j):group?(.5-r())*.44:room.interior?.092*Math.sin(j*9.1+xx*56.13):0;
       // Tuck the last three rolling chairs in along the arc. Their backs
       // must stay behind the white outer edge of the stair landing.
       if(sweep){
         // A few swivel chairs are set to the side under the socket shelf.
         if(k===1&&(j===2||j===4))xx+=(j===2?[-.015,-.089,-.168,-.221,.026,.068,.042,.012]:[-.015,-.02,-.025,.041,.203,.134,.08,.003])[i];
         xx-=Math.sign(xx)*.168*clamp((Math.abs(xx)-6.08)/1.9,0,1);
         ang=yaw(xx);zz=vDesk+arcD(xx)
       }
       const offset=sweep?sweep.seatOffset(xx,j,twist):0;
       const seatZ=sweep?zz+offset*Math.cos(ang):seatV+arcD(xx)+shift;
       addChair(xx+offset*Math.sin(ang),seatZ,Y,ang+twist,person,tone,back,clamp(span/.567,.815,1.01),true);
       const place=D.seats[D.seats.length-1];
       place.rowBank=rowBank;place.rowIndex=i;
       if(!pod&&!pc&&!group)place.desktop={top:podium&&room.interior?.3145:.315,reach:sweep?offset:seatZ-zz};
       if(!pod&&!podium&&!pc&&r()<.095){
        place.desktop=null;
        detail.box('tint',...l(xx-.091,zz-.039,Y+.771),.167,.025,.218,[0,a+ang+r()*.45-.19,0],r()<.4?0xd1cbbd:0x795b47,false,false)
       }
      }
    }
  }
 }
 finishNumbers(room,detail);
 if(pc||!total){room.monitor=monitor.flush();room.monitor.visible=!!pc;b.group.add(room.monitor)}
}
export function classroom(k,school,code,frontCentre,a,w,d,lo,hi,options={}){
 init();
 const key=String(code),meta=rooms[school]?.[key];if(!meta)throw Error('未知教室 '+school+key);
 let [seats,type,link,vr,ref,shared]=meta;
 let name=teachingNames[school],profile=profiles[school][ref],id=Number(code);
 let [mode,theme,doorColor]=profile||(type==='直播间'?['studio',0xd7d2c8,0x956854]:id===111||seats>=87?['tier',0xc59966,0xac7342]:['wood',0xded8ca,0x9a6742]);
 if(options.mode)mode=options.mode;
 let rotated=options.side||0,access={l:local(a,...frontCentre,k.ground+lo),a,w,d};
 if(rotated){
   frontCentre=point(...frontCentre,a,-Math.sign(rotated)*w*.5,d*.5);a+=rotated*PI*.5;[w,d]=[d,w];
   options.entry=rotated<0
 }
 let y=k.ground+lo,h=hi-lo,[x,z]=point(...frontCentre,a,0,d*.5),l=local(a,...frontCentre,y),half=w*.5,deep=d*.5;
 const room={access,code:key,school,name,tag:name+' '+code,seats,type,link:'https://guide-cr.tao.sustech.edu.cn/'+link,vr:'https://guide-cr.tao.sustech.edu.cn/'+vr,ref:+ref,shared,
  x,y,z,w,d,h,l,a,half,theme,mode,doorColor,seatCount:0,doors:[],thick:.153,back:'window',entry:false,k,clear:h,view:Math.hypot(half,deep),rand:rng(31253*id),
  corners(u,v,w,d){return [[u,v],[u+w,v],[u+w,v+d],[u,v+d]].map(([s,t])=>point(...frontCentre,a,s-half,t))},
  inside(X,Y,Z){if(Y<y-.14||Y>y+h+.12||Math.abs(x-X)>w+d||Math.abs(z-Z)>w+d)return false;
   let dx=X-x,dz=Z-z,U=dx*Math.cos(a)-dz*Math.sin(a),W=dx*Math.sin(a)+dz*Math.cos(a);
   return Math.abs(U)<half&&Math.abs(W)<deep},
  ...options};
 let B=new Batch(room.tag+' · 隔墙'),F=new Batch(room.tag+' · 教具'),J=new Batch(room.tag+' · 细节');
 room.door=new T.Group();room.door.name=room.tag+' · 门';
 fitRoom(room);orientRoom(room,B,true);lectern(room,F,J);const seat0=D.seats.length;furnishing(room,F,J);
 room.shell=B.flush();room.furnishing=F.flush();room.detail=J.flush();
 k.all.add(room.shell,room.door,room.furnishing,room.detail);
 if(room.design?.sweep){
  chalk106(renderBoard(room).canvas,rng(10913));
  classSupplies106(room)
 }
 registerRoom(room);tutorial(room,seat0);
 D.classes.push(room);
 let at=room.enter;
 // In the first three tiered Zhihua lecture halls, stand between the
 // lectern and the door run. The other entrances retain their centreline.
 const lecternGap=school==='sj'&&id>=106&&id<=108?-.672:0;
 // Arrive in the front cross aisle, clear of the lectern and the door travel.
 const q=rotated?l(rotated*(half-1.422),mode==='debate'?1.258:1.584,1.666):l(at*.812+lecternGap,1.538,1.665),eye=l(.056,d*.621,1.36+(room.design?.rise||0)*(room.design?.rows||0)*.628);
 let alias=school==='sj'?'三教 第三教学楼 智华':school==='index'?'一教 第一教学楼':'商院 商学院';
 let desc=(seats?seats+' 座 · ':'')+type+' · '+alias+' '+code+' · 按 V 看校方教室全景';
 room.spot=spawn(room.tag,...q,...eye,'教室',{classId:room.tag,desc,district:name,level:Number(key[0]),aliases:alias.split(' ').map(s=>s+code)});
 if(__DEV__&&seats&&seats!==room.seatCount)console.warn('席位差异',room.tag,room.seatCount,seats);
 return room
}
export function renderBoard(room){
 let o=room.board;
 if(o.ink)return o.ink;
 const canvas=document.createElement('canvas');canvas.width=room.design?.sweep?2388:1592;canvas.height=Math.round(canvas.width*o.height/o.width);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const material=room.design?.sweep?T.MeshStandardMaterial:T.MeshBasicMaterial;
 const ink=new material({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,name:'板书'});
 if(room.design?.sweep){
   // The writing sits two millimetres off the moving chalk plate. Share
   // its six asymmetric white light pools even when drawing into the canvas.
   ink.emissive.setHex(0xfffde6);
   ink.emissiveMap=map;
   D.updates.push(()=>{
     const s=room.circuit?.level;
     ink.emissiveIntensity=s?1.212*s.x*s.w*(1-.798*room.openAmount):.904
   });
 }
 const mesh=new T.Mesh(new T.PlaneGeometry(o.width,o.height),ink);place(mesh,room.a,...room.l(o.x,o.z,o.y));room.wall.add(mesh);
 o.ink={canvas,map};return o.ink
}

