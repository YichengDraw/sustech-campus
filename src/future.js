import {eastTerrace,underGallery} from '../science/grandPlace.js';
import {T,D,V,H,PI,TAU,point,rng,col,standard,lightDot,addBox,spawn,landmarkGroup} from './base.js';
import {Batch,Soup,sign,paintTexture,CN} from './geom.js';
import {campusXY as P,plane as a} from './college.js';
import {local,bin,bench} from './streets.js';

const smoke=0x353e42,zinc=0x707b7a,clay=0x9a7953,grey=0xc0bbb4;
export function youngTree(b,x,z,h,yaw,height=6.36,kind=2,width=.776,staking=false,grate=true,near=b){
 const L=local(yaw,x,z,h),dark=0x303939;
 if(grate){
  b.box('tint',...L(0,0,.0098),1.62,.018,1.62,yaw,0x565958,false,false);
  for(let u of [-1,1]){
   b.box('white',...L(0,.805*u,.02),1.619,.009,.014,yaw,smoke,false,false);
   b.box('white',...L(.805*u,0,.02),.014,.009,1.619,yaw,smoke,false,false);
   near.box('tint',...L(0,u*.583,.023),1.612,.017,.021,yaw,dark,false,false);
   near.box('tint',...L(u*.585,0,.023),.019,.017,1.612,yaw,dark,false,false);
   for(let v of [-1,1]){
    near.disk('aluminium',...L(u*.476,v*.476,.028),.056,.012,yaw,0xbfc0b8,8,false);
    for(let i=0;i<4;i++){
     near.box('ink',...L(u*.686,(.521+i*.045)*v,.021),.18,.005,.017,yaw,0xaaaaaa,false,false);
     near.box('ink',...L((.12+i*.053)*u,.698*v,.021),.028,.005,.154,yaw,0xaaaaaa,false,false);
    }
   }
  }
  b.disk('tint',...L(0,0,.025),.343,.014,0,dark,18,false);
  b.disk('white',...L(0,0,.032),.272,.012,0,0x655342,18,false);
 }
 (D.extraTrees??=[]).push([x,z,kind,height,width,h-.039,true]);
 if(staking){
   for(let i=0;i<3;i++){
    const t=i*TAU/3,c=Math.cos(t),s=Math.sin(t);
    b.rod('white',L(c*.954,s*.954,.012),L(.131*c,.131*s,1.84),.032,clay,6);
    b.rod('white',L(c*.227,s*.227,1.572),L(Math.cos(t+TAU/3)*.227,Math.sin(t+TAU/3)*.227,1.572),.033,clay,6);
   }
   near.disk('darkMetal',...L(0,0,1.714),.207,.065,yaw,0xffffff,8)
 }
 b.contact(x,h+.022,z,1.96,1.84,yaw)
}
export function firePoint(b,x,z,y,a,paired=false){
 let L=local(a,x,z,y),red=0xb4251b;
 for(let i=0;i<(paired?2:1);i++){
  const u=i*.571;
  b.disk('tint',...L(u,0,.29),.080,.576,0,red,12);
  b.disk('tint',...L(u,0,.615),.136,.291,0,red,12);
  b.disk('tint',...L(u,0,.823),.15,.123,0,red,12,true,.47);
  b.disk('tint',...L(u,0,.891),.045,.047,0,0x656361,6);
  for(let t of [.047,.417,.771])b.disk('tint',...L(u,0,t),.159,.046,0,red,12);
  for(let i of [-1,1])b.rod('tint',L(u,0,.576),L(u+i*.216,0,.576),.062,red,8);
  b.rod('tint',L(u,0,.587),L(u,.178,.587),.098,red,10);
  b.rod('tint',L(u,.177,.587),L(u,.211,.587),.093,0x77756c,8);
  b.contact(...L(u,0,.002),.928,.855);
  D.colliders.push({center:L(u,0,.45),cylinder:[.89,.152]})
 }
}
export function recessed(b,n,x,y,z,a,w=5.171,d=2.626,frit=false){
 let L=local(a,x,z,y),v=w*.5,t=d*.5;
 standard('wellVision',0xe8f0ed,.11,.081,{transparent:true,opacity:.135,side:T.FrontSide,depthWrite:false});
 const glass=frit?standard('智华 · 采光井夹胶玻璃',0x73af9a,.137,.088,{transparent:true,opacity:.448,envMapIntensity:1.145,side:T.FrontSide,depthWrite:false}):'wellVision';
 for(let s of [-1,1]){
  b.box('white',...L(v*s,0,.167),.215,.339,d+.199,a,0xccc9c1,true);
  b.box('tint',...L(v*s,0,.36),.24,.05,d+.199,a,zinc);
  b.box('white',...L(0,s*t,.162),w,.325,.149,a,grey,true);
  b.box('darkMetal',...L(0,s*t,.352),w+.022,.053,.158,a);
  b.box(glass,...L(v*s,0,.907),.025,1.081,d,a,0xd4e3df,true,false);
  b.box(glass,...L(0,s*t,.907),w,1.081,.027,a,0xdde6df,true,false);
  b.box('darkMetal',...L(v*s,0,1.456),.052,.051,d,a);
  b.box('darkMetal',...L(0,s*t,1.456),w+.056,.051,.052,a);
  for(let j=-2;j<=2;j++){
    b.box('darkMetal',...L(v*j*.5,t*s,.894),.029,1.128,.046,a);
    if(Math.abs(j)===1)n.box('steel',...L(v*s,t*j*.5,.89),.032,1.09,.042,a)
  }
 }
 b.box('ink',...L(0,0,.038),w,.04,d,a,0xffffff,false,false);
 for(let j=0;j<9;j++)b.box('white',...L(.217*j,.115,.056+.028*j),.217,.076,d-.432,a,0x897f72,false,false);
 for(let j=0;j<19;j++)n.box('tint',...L(-.32-.106*j,0,.091),.051,.055,d-.073,a,zinc,false,false);
 addBox(...L(0,0,.511),w,1.02,d,a);
 b.contact(x,y+.001,z,w*1.7,d*1.9,a)
}
export function futurePlaza(root){
 eastTerrace(root);underGallery(root);
 let group=landmarkGroup(new T.Group(),...P(47.2,-21),490);root.add(group);
 const b=new Batch('未来广场 · 草地、庭院与石径',group,136),small=landmarkGroup(new T.Group(),...P(43.8,-26.5),205),n=new Batch('广场 · 树池与排水',small,52);
 group.add(small);
 const seed=rng(7315),pt=(u,v,h)=>{let [x,z]=P(u,v);return [x,H(x,z)+h,z]},box=(m,u,v,h,w,t,d,c=0xffffff,o=b,solid=false,shadow=false)=>o.box(m,...pt(u,v,h),w,t,d,a,c,solid,shadow);
 const lamp=(u,v)=>{
   const [x,z]=P(u,v),y=H(x,z);
   b.box('tint',x,y+2.36,z,.188,4.73,.188,a,0x677477,true);
   b.box('steel',x,y+.087,z,.287,.178,.287,a);
   b.box('lamp',x,y+5.124,z,.147,.815,.147,a,0xffffef,false,false);
   b.box('steel',x,y+5.565,z,.203,.076,.203,a);
   for(let s of [-1,1])box('steel',u+.078*s,v,5.119,.021,.882,.161);
   lightDot(x,y+4.946,z,39,12.86,0xffdead)
 };
 function trees(u,v,braces=false,grate=false,mature=false){
  let [x,z]=P(u,v);
  const heightRoll=seed(),formRoll=seed();
  // 2025 summer lawn panorama. The upper edge of these clipped crowns
  // meets the soffit of the second bridge floor. Keep long exposed trunks.
  if(grate&&u>-33&&u<145){
   youngTree(b,x,z,H(x,z),a,7.316+heightRoll*1.385+(mature?.236:0),
    formRoll<.83?3:2,formRoll<.83?.634:.604,braces,true,n)
  }else youngTree(b,x,z,H(x,z),a,(mature?6.9:4.925)+heightRoll*1.995,(formRoll*3)|0,mature?.794:.808,braces,grate,n)
 }
 // Perforated gutter at the edge of the paved ribbon. The line of young
 // deciduous trees opens at the intersection of the two passages.
 for(let front of [true,false]){
  const v=front?-8.842:-79.017;
  for(let i=0;i<29;i++){
    const u=68.41+(i-17)*8.292;
    if(front&&i>=13&&i<=19){
      // Registered 403 shot. The four trees in front of the link are
      // separated by a broad crossing. The pair to the west sits behind
      // the areaway when seen from 397. Preserve the other planting seeds.
      const row=[
       [39.417,-11.126,6.762,.826,10],[47.632,-12.274,7.491,.972,11],
       [57.192,-12.438,7.916,.894,10],[65.272,-12.272,8.061,1.074,11],
       null,[73.361,-12.061,7.788,.967,10],[81.611,-12.081,8.134,1.021,11]
      ][i-13];
      if(row){
        const [u,v,height,width,kind]=row,[x,z]=P(u,v);
        youngTree(b,x,z,H(x,z),a,height,kind,width,false,false,n);
        seed();seed()
      }
    }else if(i!==17)trees(u,v+(front?1.01:.779),!front&&i%4===0,front,i%3===2);
    if((i-1)%3===0&&Math.abs(u-65)>8)lamp(u+4.016,v+(front?(i===13?-5.325:-.713):1.329));
    if(i%4===1){
      let [x,y,z]=pt(u+2.914,v+(front?3.81:-2.817),.012);
      b.disk('tint',x,y,z,.372,.017,0,0x737572,28,false);
      b.disk('tint',x,y+.011,z,.34,.014,0,0x99968e,28,false);
      for(let j=0;j<13;j++){
        let r=(j-6)*.046;
        n.box('tint',...pt(u+2.914+r,v+(front?3.81:-2.817),.024),.017,.004,.595*Math.sqrt(1-r*r/.106),a,0x666b67,false,false)
      }
    }
    if(i===28)continue;
    let dir=front?1:-1;
    let from=u,to=u+8.292;
    if(i===16)to-=2.037;if(i===17)from+=2.037;
    let mid=(from+to)*.5;
    box('white',mid,v,.009,to-from,.018,.242,0x534f47);
    box('tint',mid,v+.186*dir,.007,to-from,.014,.113,0xaaa394);
    for(let j=0;j<3;j++)box('ink',mid,v+.067*(j-1),.022,to-from,.011,.031,0x878b87,n);
    for(let j=0;j<8;j++)box('tint',from+(to-from)*j/8,v,.027,.021,.014,.224,0x797675,n);
    for(let i=0;i<3;i++){
     let x=from+(to-from)*seed(),t=v-dir*(1.22+seed()*7.281);
     box('white',x,t,.006,.135,.026,.128,0x808173,n);
     n.disk('ink',...pt(x,t,.021),.039,.012,0,0xffffff,6,false)
    }
  }
 }
 // The 373 panorama shows a glazed areaway in the grass. Its top rail
 // is seen through the fork of the tree; the stair nosings turn to the west.
 {
   const u=33.25,v=-66.58,w=5.388,d=2.71;
   recessed(b,n,...pt(u,v,.167),a,w,d,true);
   box('white',u,v,.064,w+.343,.196,d+.309,0xbebeb2,b,true);
   for(let j=0;j<3;j++){
    const z=v+.567-j*.339,y=.055+j*.056;
    box('white',u-3.697,z,y-.053,2.221,.106,.355,0xd2d1c9,b,true);
    box('tint',u-3.697,z-.138,y+.004,2.173,.007,.015,0x4f5655,n);
   }
   box('white',u-3.697,v+.995,.107,2.221,.126,.56,0xd2d1c9,b,true);
 }
 for(let [u,v] of [[-39,-16],[-11.72,-12.41],[19.99,-7.019],[55.42,-9.136],[89.96,-4.48],[147.27,-4.5],[56,-72.48],[13.717,-73.58],[134.18,-74.845]]){
   if(u===55.42)recessed(b,n,...pt(u,v,.057),a,5.843,3.424,true);
   else recessed(b,n,...pt(u,v,0),a)
 }
 for(let [u,v] of [[-52,-10.16],[3.137,-10.43],[56.762,-77.216],[78.2,-10.427],[120.23,-77.754],[151,-10.383]]){
   let [x,y,z]=pt(u,v,.017);firePoint(b,x,z,y,a,u>40&&u<70)
 }
 for(let side of [-1,1]){
  for(let i=0;i<10;i++){
    let u=68.41+side*9.41,v=18.31+i*7.834;
    trees(u,v,true,false);
    if(i%3!==0)continue;
    let [x,y,z]=pt(u,v+2.43,.013);
    bench(b,x,y,z,a-side*PI*.5,'连廊下的长椅');
    lamp(68.41+8.109*side,v-2.124);
    bin(b,...pt(u,v+4.937,.018),a-side*PI*.5);
  }
  for(let i=0;i<14;i++){
    box('white',68.41+7.12*side,18.33+i*5.56,.074,.209,.151,5.57,0xb1aa98);
    for(let j=0;j<6;j++){
      let [x,y,z]=pt(68.41+side*(7.744+seed()*.536),16.72+i*5.56+j*.843,-.086);D.extraTrees.push([x,z,5,.683+seed()*.34,1.61,y,false])
    }
  }
 }
 for(let u of [-45.441,-15.572,6.724,105.2,132.27,158.28]){
   let [x,y,z]=pt(u,-81.125,0);
   bench(b,x,y,z,a+PI,'未来广场长椅');
   bin(b,...pt(u+2.023,-81.214,.014),a+PI);
 }
 for(let [u,v] of [[-15,-10.4],[30.41,-10.52],[38.66,-75.8],[95,-77.17],[148.86,-11.32]]){
  box('tint',u,v,.476,.98,.928,.472,0xbf291b,b,true,true);
  box('tint',u,v,.98,1.011,.065,.501,0x8e231d);
  n.label(sign('消防器材','FIRE EQUIPMENT',{ratio:3,pixels:256}),...pt(u,v-.244,.566),.654,.214,a);
  box('tint',u,v-.242,.476,.007,.862,.009,0x751e10,n)
 }
 b.flush();n.flush();
 let [x,y,z]=pt(68.41,-59.856,1.674);
 spawn('未来广场',x,y,z,...pt(68.41,9,4.98),'风景',{desc:'草坪中间的石径连接理学院与智华、商学院之间的连廊。'});
 spawn('未来广场 · 理学院一侧',...pt(68.413,-14.123,1.668),...pt(69.98,-89,6.659),'风景')
}
