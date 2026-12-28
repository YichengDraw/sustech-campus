import {T,D,V,H,PI,TAU,point,relative,spawn,addBox,lightDot,clamp,lerp,standard,landmarkGroup,signal as U} from './base.js';
import {Batch,Soup,sign,paintTexture} from './geom.js';
import {frame,fence,ink} from './sportsKit.js';
import {bench} from './streets.js';

// Parametrise the straight sections separately from the turns. The measuring
// line sits 30 cm inside lane one. Successive runners start further into the bend.
function course(big){
 const A=big?42.195:24.075,R=big?(400-4*A)/TAU-.30:16.33,lanes=big?8:5,laneW=big?1.22:1.104;
 const r0=R+.30,lap=4*A+TAU*r0,Rout=R+lanes*laneW;
 function q(d,r=r0){
   const circle=r*PI,lap=4*A+2*circle;
   d=((d%lap)+lap)%lap;
   if(d<circle)return [A+r*Math.sin(d/r),r*Math.cos(d/r)];
   d-=circle;
   if(d<2*A)return [A-d,-r];
   d-=2*A;
   if(d<circle)return [-A-r*Math.sin(d/r),-r*Math.cos(d/r)];
   d-=circle;return [-A+d,r]
 }
 function onTrack(u,v){
   let a=Math.abs(u),r=Math.hypot(Math.max(0,a-A),v);
   if(r<R-.275||r>Rout+.271)return -1;
   if(u>=A)return Math.atan2(u-A,v)*r0;
   if(u<=-A)return PI*r0+2*A+Math.atan2(-u-A,-v)*r0;
   if(v<0)return A-u+PI*r0;
   return lap-A+u
 }
 return {A,R,Rout,r0,lap,lanes,laneW,onTrack,q}
}
function watch(f,track){
 let {a,l,x,z,y,spot,b}=f,{q,A,R,lap,Rout,onTrack}=track;
 const n=Rout-.82,start=[A-1.684,n],origin=l(...start,1.694);
 const name='松禾体育场 · 400 米跑道';
 spawn(name, ...origin,...l(A+10,n-2.06,1.459),'运动',{desc:'在起跑点按 E，越过白线开始计时。沿红色跑道绕场一圈。'});
 let near0=null,passed=0,clock=0,off=0,last=-1,active=true,sent=0,best;
 const counter='SUSTech.runRecord';
 try{best=+localStorage.getItem(counter)||null}catch{}
 const time=u=>(u/60|0)+'′'+(u%60).toFixed(2).padStart(5,'0')+'″';
 const game={name:'跑圈',get best(){return best},get elapsed(){return clock},get meters(){return passed},
   label(){return !active?'越过白线开始计时':off>.07?'请回到跑道':time(clock)+'  ·  '+Math.min(400,Math.floor(passed))+' m'},
   enter(p){
    p.game=game;active=false;clock=passed=off=sent=0;last=-1;
    return '起跑后沿右前方弯道跑一圈 · G 取消'
   },
   interact(p,tell){tell(active?'计时中 · G 取消':'越过白线后开始计时')},
   tick(p,dt,tell){
     if(p.fly||p.bike||p.seat||p.swim){game.exit(p);return}
     const [u,v]=relative(x,z,a,p.feet.x,p.feet.z),s=onTrack(u,v);
     if(active)clock+=dt;
     if(s<0){
       off+=dt;if(off>3.45){tell('已离开跑道，计时结束');game.exit(p,true)}
       return
     }
     off=0;
     if(!active&&s<12&&((last>lap-20)||last<0||s<1.25)){
       active=true;last=0;tell('开始 · 400 米')
     }
     if(!active){last=s;return}
     const step=((s-last+lap*1.5)%lap)-lap*.5;
     if(Math.abs(step)>2.6){tell('离开跑道过远，计时结束');game.exit(p,true);return}
     passed+=step;last=s;
     if(passed>=(sent+1)*100&&sent<3){sent++;tell(100*sent+' 米　'+time(clock))}
     if(passed>=lap-.03){
       let record=!best||clock<best;
       if(record){best=clock;try{localStorage.setItem(counter,String(best))}catch{}}
       game.exit(p,true);tell('400 米　'+time(clock)+(record?' · 新纪录':' · 最好 '+time(best)));D.sound?.point()
     }
   },
   exit(p,quiet){if(p.game===game)p.game=null;if(!quiet)D.ui?.tell('已结束跑圈')},
   view(){}
 };
 let hook={pos:l(A-.537,n,.772),label:()=>best?'开始跑圈 · 最快 '+time(best):'开始 400 米计时',action:p=>game.enter(p),reach:3.536};
 D.sensors.push(hook);D.sports.watch=game;D.sports.course={...track,f};
}
export function running(root,spec,big){
 spec.name=big?'松禾体育场 · 跑道':'教师公寓球场 · 跑道';
 if(!big){spec.x=320.91;spec.z=-112.499}
 let group=new T.Group(),f=frame(spec,group,big?868:547);
 const {l,a,b,fill,arc,rect,line,addSolid,spot,x,z}=f,t=course(big),{A,R,Rout,lanes,laneW,q,r0}=t;
 const red=big?0xb74a40:0xa14c41,teal=0x428e68,mark=0xf0ecdf;
 // The track surface receives repeating rubber grain, including across the curves.
 const surf=(h,r0,r1,c)=>{
   fill(-A,r0,A,r1,c,h,3.287);fill(-A,-r1,A,-r0,c,h,3.287);
   for(let s of [-1,1]){
    const p=(t,r)=>l(s*(A+r*Math.cos(t)),s*r*Math.sin(t),h);
    let n=big?143:93;
    for(let i=0;i<n;i++){
      let a=-PI/2+i*PI/n,b=a+PI/n;
      let points=[p(a,r0),p(b,r0),p(b,r1),p(a,r1)];
      // Use world-space lengths on both radii to keep grain scale nearly constant.
      f.A.quad(...points,c,Math.PI*(r1+r0)*.5/(n*3.287),(r1-r0)/3.287,Math.PI*(r1+r0)*.5*i/(n*3.287),0)
    }
   }
 };
 surf(.009,big?R-.278:R-.076,Rout+1.014,red);
 if(!big)for(let i=0;i<=lanes;i++){
  let v=R+i*laneW;
  for(let s of [-1,1]){
    line(A,s*v,-A,s*v,i===0?.081:.051,mark,.041);
    let ang=s===1?0:PI;
    arc(A*s,0,v,ang-PI/2,ang+PI/2,i===0?.081:.051,mark,.041,0,big?174:114)
  }
 }
 function tick(dist,i,c=ink,w=.05){
   let r=R+(i+.5)*laneW;
   let p=q(dist,r-.5*laneW),v=q(dist*(dist>0?(r+.5*laneW)/(r-.5*laneW):1),r+.5*laneW);
   line(...p,...v,w,c,.042)
 }
 const face=(num)=>sign(String(num),'',{color:'#fffdf4',ratio:.719,weight:900,pixels:104,font:'Arial'});
 for(let i=0;i<lanes;i++){
   let v=R+(i+.5)*laneW,d=i===0?0:TAU*(i*laneW-.1);
   tick(0,i);tick(d,i);
   b.label(face(i+1),...l(A-.948,v,.052),laneW*.608,laneW*1.018,[-PI*.5,a-PI*.5,0]);
   tick(-4.92,i,0xacedeb,.056);tick(-22.2,i,0xeab54a,.061);
   if(i>0){
     let r=R+i*laneW+.61,p=q(d-.877,r);
     b.label(face(i+1),...l(...p,.048),laneW*.483,laneW*.807,[-PI*.5,a-PI/2+(d-.877)/r,0]);
   }
   for(let s of [-1,1]){
    if(!big)line(-A-.095,v*s,A+.053,v*s,.028,mark,.044);
    line((A-7.72)*s,(v+.212)*s,(A-7.72)*s,(v-.212)*s,.031,0xffff9a,.046);
    line(-A*s,s*(v-.61),-A*s,s*(v+.61),.053,mark,.043)
   }
 }
 if(!big)for(let s of [-1,1]){
   line(A,s*(R-.172),-A,s*(R-.172),.18,0xdce2da,.028);
   let ang=s===1?0:PI;arc(A*s,0,R-.172,ang-PI*.5,ang+PI*.5,.18,0xdce2da,.028,0,121)
 }
 if(big){
   // Straight sprint extension on the side of the grandstand.
   fill(-60.96,R-.03,50.2,Rout+.759,red,.022,3.287);
   for(let i=0;i<lanes;i++){
    let v=R+(i+.5)*laneW;
    b.label(face(i+1),...l(-59.045,v,.042),.763,1.23,[-PI*.5,a-PI/2,0])
   }
   watch(f,t);
   for(let s of [-1,1]){
     // Football goals on the training side, a jump pit and standard poles.
     addSolid(68.226*s,2,.184,3.72,6.11,.361,0x38547b,'tint',true);
     addSolid(68.226*s,2,.404,3.77,6.153,.084,0x4094b0,'tint',true);
     for(let j of [-1,1]){
       addSolid(s*66.312,2+2.98*j,1.222,.086,.095,2.449,0xdddddb,'tint',true);
       addSolid(s*66.312,2+2.98*j,.092,.711,.407,.147,0x41484e);
     }
     b.rod('tint',l(s*66.31,2-2.96,1.29),l(s*66.31,2+2.96,1.29),.016,0xf4c34c);
     for(let v of [-2.047,.004,2.016])b.box('white',...l(s*68.226,2+v,.451),3.551,.009,.023,a,0x247698,false,false)
   }
   for(let u of [-47,49])for(let v of [-49.944,49.974]){
    let [x,y,z]=l(u,v,.024);
    let height=22.18;
    b.disk('tint',x,y+height*.5,z,.262,height,0,0xbcc1c3,12,true,.516);
    b.disk('white',x,y+.72,z,.456,1.61,0,0xc1c3ba,12);
    D.colliders.push({center:l(u,v,1.16),cylinder:[2.36,.43]});
    const yaw=Math.atan2(f.x-x,f.z-z),cc=(u,h,v)=>{let [X,Z]=point(x,z,yaw,u,v);return [X,y+height+h,Z]};
    for(let i=-2;i<=2;i++){
     for(let j=0;j<3;j++){
      b.box('tint',...cc(.704*i,.538*j,.105),.654,.457,.199,[.689,yaw,0],0x454e4b);
      b.box('lamp',...cc(.704*i,.538*j-.082,.208),.605,.405,.064,[.689,yaw,0],0xfffaf3,false,false)
     }
    }
    for(let j=-1;j<3;j++)b.box('steel',...cc(0,.531*j+.06,-.157),3.74,.088,.114,yaw);
    lightDot(...cc(0,0,3.34),1367,73,0xf4f3ff);D.lights.at(-1).noHalo=true
   }
   spot('松禾体育场',11.247,46.936,.059,-9.77,-45.98,9.973,'站在西看台下望向润杨体育馆。400 米计时起点在同侧直道尽头。')
 }else{
   spot('教师公寓球场',-18.486,17.677,.052,13.738,-1.842,1.034);
   for(let u of [-18.244,11.464])for(let s of [-1,1]){
     const p=l(u,s*24.224,0);bench(b,...p,a+(s>0?PI:0),'运动场边的长椅')
   }
 }
 root.add(f.finish('hardcourt',big?t:null))
}
