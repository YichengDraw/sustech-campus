import {T,D,PI,TAU,col,addSeat,addBox,point,lerp,clamp,landmarkGroup,standard,signal as U} from './base.js';
import {Batch,Soup,sign,paintTexture,CN} from './geom.js';
import {deskGeo,seatGeo,pcGeo} from './eduFixtures.js';
import {local} from './streets.js';
// Support spaces whose floor outlines are known but for which the classroom
// tour has no furniture survey. Each interior has a genuine access door.
export function support(kit){
 const {P,F,a,r,f,b,k,box,wall,pos,ground,panel,shaft,doorway,inside:g,trim:t}=kit;
 function module(X,Z,B,L,A,index,o={}){
   const base=F[index],ht=F[index+1]-base-.284,w=B,d=L;
   let label=o.label,style=o.style||'table',half=w*.5;
   const l=local(A,X,Z,ground+base),q=(u,v)=>point(X,Z,A,u,v);
   const y=base,top=y+ht;
   if(o.glass){
    shaft(q(half,0),q(-half,0),y,top,{material:'bentGlass',door:true,w:1.734,center:o.center,pitch:1.629,label:label||'讨论室门',bars:[y+.861,y+2.4]});
    for(let side of [-1,1])wall(q((half-.148)*side,.035),q(.914*side,.035),y+1.127,y+1.269,'tint',0xcfd3cf,.014,false,g,false);
    if(label)panel(label,'',q(half-.61,-.083),y+1.67,.708,.267,A+PI,{bg:'#36504b',color:'#f1f1e9',pixels:256})
   }else{
    doorway(q(half,0),q(-half,0),y,top,{w:o.door||1.067,center:o.center??(w>.3?1.116:half),tag:false,wood:true,label:label?label+' 门':'研讨室门',d:.129,edge:0x53514a});
    if(label){
      let at=o.center??1.116;
      panel(label,'',q(half-at-1.092,-.096),y+1.625,Math.min(1.17,label.length*.153+.255),.242,A+PI,{color:'#f4f5f1',bg:'#354044',pixels:256})
    }
   }
   for(let u of [half,-half]){
    if(o.skipL&&u<0||o.skipR&&u>0)continue;
    wall(q(u,0),q(u,d),y,top,'white',0xdfded6,.1,true,g,false);
    wall(q(u,0),q(u,d),y,y+.089,'tint',0x7f7c73,.121,false,t,false)
   }
   if(o.rear)wall(q(-half,d),q(half,d),y,top,'white',0xebeae4,.135,true,g,false);
   let count=Math.max(1,Math.floor(d/2.63)),NX=Math.max(1,Math.round(w/3.683));
   for(let i=0;i<count;i++)for(let j=0;j<NX;j++)f.ceiling(q(w*((j+.5)/NX-.5),(i+.5)*d/count),top,A,1.242,.277);
   if(!o.rear&&d>=4.01){
    let N=Math.max(2,Math.floor(w/1.619));
    for(let i=0;i<N;i++){
      let u=w*((i+.5)/N-.5),sz=.45+1.19*r();
      box('tint',q(u,d-.53),w/N-.041,.018,top-sz,top-.036,0xdad7cc,A,false,g,false);
      box('tint',q(u,d-.522),w/N-.021,.038,top-sz,top-sz+.039,0x535450,A,false,t,false)
    }
   }
   function chair(u,v,ang=0,seat=0x374844,h=0){
     const p=l(u,v,h+.023);
     g.put(seatGeo('office',seat,seat),'equipment',...p,1,1,1,A+ang,0xffffff,false);
     addSeat(p[0],p[1]+.424,p[2],-(A+ang),'在桌边坐下');
     addBox(p[0],p[1]+.346,p[2],.446,.681,.412,A+ang,{group:'座椅'});
     t.contact(...p,.713,.826,A+ang)
   }
   if(style==='office'){
     const stations=o.count||Math.max(1,Math.floor((w-1.62)/1.863));
     const rows=d>7.91?2:1;
     for(let i=0;i<stations;i++){
       let x=(i-(stations-1)*.5)*Math.min(2.221,(w-1.14)/stations);
       for(let j=0;j<rows;j++){
        let v=2.127+j*2.687;
        if(d-v<1.132)v=d-1.18;
        f.desk(q(x,v),y,A,1.498,.721,{slab:true,c:0xdcccb2});
        f.monitor(q(x-.091,v-.079),y+.765,A);
        chair(x+.02,v+.674,(r()-.56)*.393,r()<.57?0x353d42:0x557065);
        box('tint',q(x+.522,v+.013),.332,.267,y+.762,y+.827,0xecdcc4,A-.089,false,t,false)
       }
     }
     if(w>4.071){
      let ref=q(-half+.334,1.164);
      box('tint',ref,.553,1.521,y,y+1.857,0x9d9a8c,A,false,g,false);
      for(let j=-1;j<2;j++){
       box('white',q(-half+.661,1.164+j*.494),.044,.485,y+.042,y+1.826,0xdddcd6,A,false,g,false);
       box('tint',q(-half+.708,.966+j*.494),.061,.023,y+.812,y+1.076,0x707573,A,false,t,false)
      }
     }
   }else if(style==='studio'){
     let stacks=Math.floor((w-1.14)/3.67);
     for(let i=0;i<stacks;i++)for(let j=0;j<Math.floor((d-.54)/3.301);j++){
       let x=(i-(stacks-1)*.5)*Math.min(4.068,(w-.78)/stacks),v=j*3.28+2.245;
       f.desk(q(x,v),y,A,2.14,1.263,{wood:true}); 
       for(let side of [-1,1])for(let u of [-.646,0,.646])chair(x+u,v+side*.905,side===1?0:PI,side<0?0x5e7870:0x7a6c57);
       box('tint',q(x+.232,v+.163),.301,.239,y+.76,y+.787,0xc8c8bb,A+.235,false,t,false)
     }
   }else{
     let cx=.05,cz=d*.545,length=Math.max(1.584,Math.min(d-3.01,w*1.395,7.611)),width=Math.min(1.771,Math.max(.98,w-.999-1.626)),n=Math.floor(length/.768);
     f.desk(q(cx,cz),y,A+PI/2,length,width,{c:0xddcbb5,slab:true});
     for(let j=0;j<n;j++)for(let side of [-1,1]){
       let v=(j+.5)*length/n+cz-length*.5,ang=side*PI/2+(r()-.5)*.178;
       chair(cx+side*(width*.5+.291),v,ang,r()<.8?0x455459:0x556365);
       if(r()<.349)box('tint',q(cx+side*(width*.5-.226),v),.293,.212,y+.765,y+.776,0xe1dace,A+.123,false,t,false)
     }
     for(let j=0;j<n;j+=2)box('tint',q(cx,cz+(j+.82-n*.5)*length/n),.112,.229,y+.766,y+.785,0x353534,A,false,t,false);
     let sz=Math.max(1,Math.min(3.05,w-3.372));
     box('ink',q(-.671,.136),sz, .124,y+1.688-sz*.282,y+1.688+sz*.282,0xffffff,A,false,g,false);
     box('smoked',q(-.671,.207),sz-.048,.018,y+1.715-sz*.282,y+1.661+sz*.282,0xe3f3ee,A,false,g,false);
     t.label(sign('SUSTech','南方科技大学',{ratio:3.86,pixels:256,color:'#f1eddf'}),...l(-.671,.221,1.688),.682,.186,A)
   }
   if(w>5.3&&d>4.9)f.foliage(q(-half+.681,d-.897),base,1.327);
   return {q,l,y}
 }
 function rect(j,u,t,U,T,front,options={}){
  const w=U-u,d=T-t,x=(u+U)*.5,v=(t+T)*.5;
  const [cx,cz,scale,len,ang]={west:[u,v,d,w,PI/2],east:[U,v,d,w,-PI/2],north:[x,T,w,d,0],south:[x,t,w,d,PI]}[front];
  return module(...P(cx,cz),scale-.119,len-.112,a+ang,j,options)
 }
 return {rect,module}
}
