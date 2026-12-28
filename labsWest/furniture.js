import {meetingTable,wireLaptop,coiledLead} from './roomItems.js';
import {frond} from './leaves.js';
import {notebook} from './study.js';
import {conferenceCeiling,conferenceWalls,conferenceDetail} from './meeting.js';
import {den,mid,oak,ink,steel,cream,white,silver,lights,vents,strip,pad,glassBay,inner,tex,label,closed} from './details.js';
import {toward} from './frame.js';
const PI=Math.PI;
function bend(J,f,id,geo,x,y,d,w,h,depth,tint,rx=0,rz=0){
 J.root.shape(id,geo,f.at(x,y,d),[w,h,depth],tint,f.a,rx,rz)
}
// All chair fronts are along the positive normal of f. Leave space before the seat for standing up.
export function chair(J,f,x,y,d,desc,col=0x27363a,kind='chair'){
 const sofa=kind==='sofa',fixed=kind==='hall',w=sofa?.835:fixed?.626:.55,z=sofa?.705:.461;
 let [X,H,Z]=f.at(x,y+.464,d);
 J.root.seat(X,H,Z,Math.PI-f.a,desc);
 if(sofa){
   f.box('inside',x,y+.158,d,w-.122,.276,z-.063,0x232527);
   bend(J,f,'fabric','cushion',x,y+.31,d,w,.286,z,col);
   bend(J,f,'fabric','cushion',x,y+.676,d-.317,w,.591,.146,col,-.128);
   f.box('seatBase',x,y+.408,d-.22,w,.011,.086,0x555c60);
   f.solid(x,y+.284,d-.081,w,.558,z-.094)
 }else{
   bend(J,f,'fabric',fixed?'box':'cushion',x,y+.405,d,w-.044,.112,z,col);
   if(fixed){
     bend(J,f,'fabric','cushion',x,y+.797,d-.198,w-.018,.132,.688,col,PI*.5-.136);
     bend(J,f,'fabric','cushion',x,y+.749,d-.254,w-.091,.082,.554,col,PI*.5-.136)
   }else bend(J,f,'fabric','cushion',x,y+.69,d-.198,w-.04,.522,.091,col,-.136);
   if(kind==='cross'){
     for(let s of [-1,1]){
       let q=x+s*(w*.5-.037);
       for(let t of [-1,1]){
         J.root.beam('trim',f.at(q,y+.054,d+t*.245),f.at(q,y+.557,d-t*.156),.022,0xe2e6e8,1,8);
         J.root.beam('seatBase',f.at(q-.021,y+.054,d+t*.245),f.at(q+.021,y+.054,d+t*.245),.048,ink,1,10)
       }
       f.box('inside',q,y+.553,d-.046,.061,.033,.331,0x333c3f)
     }
     f.solid(x,y+.345,d-.075,w*.79,.68,z*.766)
   }else if(fixed){
     f.box('inside',x,y+.605,d-.242,w-.135,.326,.068,0x8e623d);
     f.box('seatBase',x,y+.203,d-.136,.108,.407,.131,0x424441)
   }else{
     f.box('seatBase',x,y+.214,d,.068,.334,.068,0x697171);
     for(let i=0;i<5;i++){
       let a=i*2*PI/5;
       J.root.beam('seatBase',f.at(x,y+.113,d),f.at(x+.266*Math.cos(a),y+.048,d+.266*Math.sin(a)),.014,0x343b3b)
     }
     for(let i of [-1,1]){
       f.box('inside',x+i*w*.465,y+.559,d,.034,.281,.057,0x3d4241);
       f.box('inside',x+i*w*.465,y+.688,d,.054,.037,.335,0x343637)
     }
     f.solid(x,y+.341,d-.075,w*.79,.68,z*.766)
   }
 }
}
export function bowl(J,x,y,z,h=1.41){
 J.shape('inside','cyl1.34_12',[x,y+.237,z],[.196,.474,.196],0xe3ded6);
 J.shape('soil','cyl1_12',[x,y+.474,z],[.22,.024,.22],0x5a4939);
 J.collision(x,y+.31,z,.435,.622,.435);
 for(let i=0;i<12;i++){
   let a=i*2.4,b=(.14+.31*J.rnd()),dx=Math.sin(a),dz=Math.cos(a),hh=h*(.72+.32*J.rnd());
   J.beam('bark',[x,y+.46,z],[x+b*dx,y+hh,z+b*dz],.012,0x4f6435,.69);
   frond(J,x,y,z,hh,b,a,J.pick([0x63814d,0x487248,0x558456,0x809e5b]),J.rnd())
 }
}
export function settee(J,a,b,y,n,tag='休息座椅',c=0x503a2d){
 let f=J.axis(...a,...b),x=f.L*.5;
 for(let i=0;i<n;i++){
   const at=x+(i+.5-.5*n)*.837;
   chair(J,f,at,y,0,tag,c,'sofa');
   const V=(u,v)=>f.at(at+u,y+.013,v);
   J.root.face('shadow',V(-.67,.534),V(.67,.534),V(.67,-.534),V(-.67,-.534),0x473932);
   for(let s of [-1,1]){
     f.box('trim',at+s*.296,y+.052,.248,.048,.098,.041,0x6d7678);
     f.box('trim',at+s*.296,y+.052,-.246,.048,.098,.041,0x6d7678)
   }
 }
 for(let s of [-1,1])bend(J,f,'fabric','cushion',x+n*.4185*s,y+.38,0,.174,.49,.692,c)
}
export function lowDesk(J,x,y,z,w=1.102,d=.638,magazines=true){
 J.box('honey',x,y+.465,z,w,.065,d,oak,0,true);
 J.box('inside',x,y+.231,z,w-.171,.462,d-.169,0x534f45,0,true);
 if(!magazines)return;
 J.box('inside',x-.156,y+.511,z,.188,.024,.248,0x30685f,.198);
 J.box('inside',x-.175,y+.535,z,.172,.029,.209,0xe0dbce,-.203)
}
export function reception(J,f,x,y,w,cn,en,timber=false){
 f.box(timber?'honey':'marble',x,y+.521,0,w,1.008,.78,timber?0xd7ac7a:0xf4efe6,true);
 f.box('trim',x,y+.064,0,w+.056,.131,.798,0x605c54);
 f.box('inside',x,y+1.058,0,w+.135,.079,.882,0xeee9dc);
 f.box('glow',x,y+.981,.395,w-.069,.01,.045,0xffc883);
 for(let i=0;i<2;i++){
   let X=x+w*(i-.5)*.512;
   f.box('inside',X,y+1.314,-.132,.553,.36,.058,ink);
   f.box('inside',X,y+1.12,-.101,.201,.083,.201,ink);
   f.box('inside',X,y+1.257,-.099,.066,.253,.044,ink);
   f.box('inside',X+.455,y+1.122,-.08,.184,.043,.244,0x9da9af)
 }
 label(J,f,x,y+.592,.411,2.37,.423,cn,en);
 const [X,H,Z]=f.at(x,y+1.216,.368);
 J.root.interact([X,H,Z],'查看'+J.t.label+'导览',()=>{
   const tips={A:'一层报告厅在中庭西侧。沿橘红色楼梯上二层交流平台。',B:'二楼可走花廊到生物楼。三楼 308 和四楼 408 在西侧。',C:'二楼靠东有通往二科和台州楼的花廊。402-2 在四层。',D:'四楼为台州·深圳创新中心，五楼有 502-3 会议室。'};
   return tips[J.t.key]
 })
}
export function projection(J,id,topic){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=576;
 const a=canvas.getContext('2d'),tex=new J.T.CanvasTexture(canvas);
 tex.colorSpace=J.T.SRGBColorSpace;tex.anisotropy=4;
 const mat=new J.T.MeshBasicMaterial({name:topic+' · 投影',map:tex,toneMapped:false});
 J.mat[id]=mat;J.dynamic.push(tex);
 const line=(text,x,y,s,c,b=500)=>{
   a.fillStyle=c;a.font=b+' '+s+'px "Noto Sans CJK SC","PingFang SC",Arial,sans-serif';a.fillText(text,x,y)
 };
 let page=0;
 const lecture=id==='lectureWest',meeting=id.startsWith('slides');
 // The three auditorium displays share the lectern remote. Their cool white
 // output is brighter than ambient white and falls away when the beam is off.
 const power=lecture?(J.root.projectorPower={value:1}):null;
 if(lecture){
   mat.customProgramCacheKey=()=> 'west-projector';
   mat.onBeforeCompile=s=>{
     s.uniforms.westBeam=power;
     s.fragmentShader='uniform float westBeam;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float beam=westBeam*smoothstep(.24,.69,diffuseColor.g);
      diffuseColor.rgb*=vec3(1.)+vec3(.71,1.17,1.64)*beam;
     `)
   }
 }
 function draw(){
   const bright=page===1,off=page===2;
   if(power)power.value=off?0:bright?.92:1;
   a.fillStyle=off?'#25282a':bright?'#ecf8fa':'#003d46';a.fillRect(0,0,1024,576);
   if((lecture||meeting)&&!off&&!bright){
     // Original projected title, matched to the cool paper-white lecture screens.
     let bg=a.createLinearGradient(0,0,1024,576);
     bg.addColorStop(0,'#f0f9ff');bg.addColorStop(.63,lecture?'#c5e7ff':'#d2e9fb');bg.addColorStop(1,lecture?'#c6e6ff':'#ddecfa');
     a.fillStyle=bg;a.fillRect(0,0,1024,576);
     for(let i=0;i<10;i++){
       a.fillStyle='rgba(255,255,255,.117)';
       a.fillRect(31+102*i,0,16+i%3*4,576);
     }
     a.textAlign='center';
     line(topic,512,225,41,'#274761',600);
     line(lecture?'RESEARCH BUILDING 1    /    AUDITORIUM':J.t.en,512,273,19,'#456781',500);
     line('南方科技大学',512,351,23,'#405f76');
     line('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',512,386,12,'#62849c');
     a.textAlign='left';
   }else if(!off){
     let c=bright?'#104f58':'#f4f4eb',gold=bright?'#cb6346':'#fc9d69';
     line('南方科技大学   /   SUSTech',57,65,23,c,600);
     line(bright?'周期与节律':topic,57,265,54,c,700);
     line(bright?'PERIOD AND RHYTHM':'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',60,316,16,c);
     a.fillStyle=gold;a.fillRect(60,353,84,6);
     line(bright?'余弦曲线   /   y = cos x':'深 圳     S H E N Z H E N',60,520,20,c);
     for(let i=0;i<29;i++){
       a.beginPath();
       for(let j=0;j<190;j++){
         let x=474+j*3.25,t=j*.066+i*.052, y=285+148*Math.cos(t)+(i-14)*5.3;
         if(!bright){x=778+(146+2.24*i)*Math.cos(j*.033+i*.024);y=284+(89+4.0*i)*Math.sin(j*.033)}
         a.lineTo(x,y)
       }
       a.strokeStyle=i===14?gold:bright?'rgba(32,116,133,.42)':'rgba(192,222,208,.47)';
       a.lineWidth=i===14?6:1.17;a.stroke()
     }
     line('0'+(page+1)+'  /  02',898,528,18,c)
   }
   tex.needsUpdate=true
 }
 draw();
 const change=()=>{page=(page+1)%3;draw();return ['投影已开启','已切换到第二页','投影已关闭'][page]};
 return {change,id,
   panel(f,x,y,d,w,h){
     const casing=lecture?.069:.11;
     f.box('inside',x,y,d,w+casing,h+casing,.115,0x363f40);
     f.side(id,x-.5*w,x+.5*w,y-.5*h,y+.5*h,d+.061)
   },
   remote(f,x,y,d){
     f.box('inside',x,y,d,.254,.062,.169,0x363735);
     for(let i of [-1,0,1])f.box(i===0?'beacon':'inside',x+i*.075,y+.034,d,.048,.013,.079,i===0?0x56b592:0xdce1df);
     J.root.interact(f.at(x,y+.027,d),'切换投影',change)
   }
 }
}
export function mic(J,f,x,y,d,sign=1){
 f.box('inside',x,y+.021,d,.151,.045,.087,0x252a2c);
 J.root.beam('seatBase',f.at(x,y+.043,d),f.at(x+.024,y+.28,d+sign*.097),.009,0x363c3a);
 J.root.beam('inside',f.at(x+.024,y+.28,d+sign*.097),f.at(x+.021,y+.293,d+sign*.185),.018,0x24282a)
}
export function dressing(J,f,x,y,d,s,i){
 if(i%2){
   f.box('inside',x+.19,y+.009,d,.31,.018,.234,J.pick([0xeae2d5,0xd7dfe2,0xe4e6de]));
   f.box('inside',x+.034,y+.019,d,.014,.014,.14,0x2b3549)
 }
 if(i%3===1){
  const X=x-.267;
  J.root.shape('inside','cyl1_10',f.at(X,y+.106,d),[.035,.189,.035],0xc3dbda);
  J.root.shape('inside','cyl1_10',f.at(X,y+.103,d),[.036,.066,.036],0x437b67);
  J.root.shape('inside','cyl1_10',f.at(X,y+.215,d),[.02,.033,.02],0xdee4dd)
 }
 if(i%4===0)mic(J,f,x+.06,y,d+.14*s,s)
}
// 408 uses the black diagonal frames and central slot seen in the campus room photos.
// Other rooms are independently furnished from their respective photographs.
export function seminar(J,box,y,h,name,style,door=1){
 const [x,z,u,v]=box,w=u-x,d=v-z,c=mid(z,v),cx=mid(x,u),bio=style==='bio',truss=style==='truss',math=style==='math',blinds=style==='blinds';
 const curtain=style==='curtain',on402=bio&&name.startsWith('402');
 const carpet=bio?0x676964:truss?0x767e87:blinds?0x515b70:0x877c70;
 const H=Math.min(h-.33,3.341),width=truss?2.806:bio?2.06:curtain?2.493:math?3.46:2.765,run=w-5.42;
 const wallCol=math?0xe5dfd5:0xe6ebee;
 const east=J.axis(u,z,u,v),west=J.axis(x,v,x,z);
 const near=J.axis(x,z,u,z),far=J.axis(u,v,x,v);
 // Orient the sign towards the corridor and provide a clear doorway.
 let F=door===1?J.axis(x,v,u,v):J.axis(u,z,x,z);
 inner(J,F,y,h,[[door===1?w-1.976:1.976,1.922,name]],white);
 let inside=door===1?near:far;
 if(truss||curtain){
   // The floor slab and suspended ceiling meet the same north perimeter glazing.
   // The drawn screen behind the whiteboard in 308 remains closed.
   pad(J,near,0,w,y,H-3.178,.026,steel,'inside',.132,false);
   pad(J,near,0,w,y+H-.224,h-H+.224,.041,0x69777a,'inside',.194,false);
   if(curtain)J.root.boardWall=J.zone('308 · 白板墙',cx,z,129,()=>pad(J,near,0,w,y+.15,H-.372,.021,wallCol,'plaster',.129,false))
 }else pad(J,inside,0,w,y,h,0,wallCol,math?'panel':'plaster',.16);
 pad(J,west,0,d,y,h,0,wallCol,math?'panel':'plaster',.151);
 pad(J,east,0,d,y,h,0,white,'plaster',.156);
 den(J,name+' · 桌椅',box,y-.48,y+h+.183,3.8,scope=>{
   J.floor('carpet',x,z,u,v,y+.016,carpet);
   J.box('hall',cx,y+H+.057,c,w,.113,d,white);
   let t=J.axis(x,c,u,c),m=w*.5;
   let proj=projection(J,'slides'+name,name);
   const room={scope,screen:proj.id,x,z,u,v,c,cx,w,d,y,H,truss,curtain,blinds,math,bio,near,far,west,east,door,on402};
   const {sw,sh,center,sy}=conferenceWalls(J,room);
   conferenceCeiling(J,room);conferenceDetail(J,room);
   proj.panel(west,center,sy,.182,sw,sh);
   for(let s of [-1,1]){
     const offset=s*(width*.5-.507);
     t.box('honey',m,y+.754,offset,run,.092,1.028,bio?(on402?0xe9d4b0:0xf4f3ed):truss?0x613e33:curtain?0x484343:math?0x984e38:0x9c6840);
     t.box('inside',m,y+.395,offset*.74,run-.197,.684,.081,bio?0xc2b699:0x51332b);
     for(let a of [-1,1])t.box('trim',m+a*(run*.5-.136),y+.381,offset,.105,.75,.74,0x544f4c);
     t.solid(m,y+.428,offset,run,.761,1.028);
     let side=s<0?t:J.axis(u,c,x,c),n=Math.floor(run/.95);
     for(let i=0;i<n;i++){
       const p=m-run*.5+run*(i+.5)/n;
       chair(J,side,p,y,-width*.5-.516,name+'座位',truss?J.pick([0x5a879c,0x889a6e,0x525465]):0x373d40,bio?'cross':'chair');
       if((blinds&&s===1&&i===5)||(curtain&&s===-1&&i===3)||(bio&&s===1&&i===0)){
         const wired=curtain||blinds;
         notebook(J,side,p,y+.803,-width*.5+.337,i,wired?proj.id:null);
         if(wired)wireLaptop(J,side,p,y+.803,-width*.5+.337,proj.change,blinds);
       }else dressing(J,side,p,y+.805,-width*.5+.325,-1,i);
       if(math){
          mic(J,side,p+.147,y+.802,-width*.5+.76,-1);
          side.box('inside',p,y+.805,-width*.5+.23,.258,.008,.169,0xe6e5e0);
          side.box('rail',p-.141,y+.81,-width*.5+.245,.014,.012,.152,ink)
       }
     }
   }
   // The reference shows one continuous top and a central wiring trough.
   let channel=Math.max(.071,width-2.041);
   t.box('honey',m,y+.747,0,run,.102,channel,bio?0xe0dfd9:math?0x613b33:truss?0x5b463d:curtain?0x473b34:0x946445,true);
   if(math||curtain||truss){
     let l=Math.min(channel,math?.89:.293);
     t.box('seatBase',m,y+.804,0,run-.193,.011,l,math?0x344045:0x4c4e4b);
     for(let s of [-1,1])t.box('trim',m,y+.807,l*s*.5,run-.193,.015,.012,0xadaba3);
     for(let i=0;i<4;i++)t.box('inside',m+run*(i-1.5)/4,y+.818,0,.194,.017,.167,0x303937);
     if(curtain){
       coiledLead(J,t,m+run*.294,y);
       const px=m-1.109;
       J.root.shape('inside','cyl.82_24',t.at(px,y+.835,-.079),[.146,.049,.146],0x32383a);
       J.root.shape('rail','cyl1_24',t.at(px,y+.861,-.079),[.099,.007,.099],0x2c3439);
       for(let j of [-.031,0,.031])t.box('inside',px+j,y+.868,-.094,.014,.003,.014,0x8b8f90);
       let start=t.at(px+.117,y+.839,-.079);
       for(let [du,dz] of [[.226,.013],[.318,.071],[.569,.047],[.611,-.121],[.536,-.211],[.476,-.183],[.498,-.087],[.626,-.031],[.813,.01],[1.032,.011]]){
          let end=t.at(px+du,y+.824,dz);J.root.beam('inside',start,end,.004,ink,1,6);start=end
       }
       for(let i=0;i<6;i++)chair(J,west,.715+i*.614,y,.738,name+'前排',0x383d40)
     }
   }
   proj.remote(t,m+run*.5-.245,y+.832,0);
   t.box('inside',m+run*.5-.56,y+.818,.409,.46,.031,.311,0x484d4b);
   t.box('inside',m+run*.5-.756,y+.95,.409,.036,.277,.303,0x334140);
   if(blinds)meetingTable(J,t,m,y,run);
   if(blinds)bowl(J,u-.772,y,z+.773,1.741);
   else if(!bio&&!curtain)bowl(J,x+.735,y,v-.79,1.468);
   if(math)bowl(J,x+.691,y,z+2.547,1.406);
   if(bio){
     if(on402)mic(J,west,.977,y+1.158,1.07,1);
     for(let i=0;i<6;i++)chair(J,near,3.12+i*.883,y,.598,name+'旁听席',0x393e42,'cross')
   }
 });
 if(truss||curtain)J.rooms.at(-1).northView=true;
 J.spawn(J.t.label+' · '+name,[u-1.282,y+1.68,c+d*.319],[x+1,y+1.37,c-.521],'按学校公开照片布置。桌端遥控可切换投影。','室内')
}
