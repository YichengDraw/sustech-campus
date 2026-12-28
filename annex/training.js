import {PI,TAU,rand} from '../science/kit.js';
import {B,teal,ink,white,railGrey,hazard} from './frame.js';
import {near,shadow} from './details.js';
import {siteModel} from './display.js';
import {stripLight} from "./shellkit.js";
const oak=0xc0a382;
function switchgear(k,f,u,y){
 f.box('inside',u,y+1.192,.079,.189,.111,.032,0xe7e5da);
 for(let s of [-1,1]){
    f.box('trim',u+s*.041,y+1.192,.099,.054,.081,.018,0x979f9e);
    f.box('inside',u+s*.041,y+1.194,.11,.048,.071,.019,0xdadfdb)
 }
}
function panel(k,f,u,y,w,h,lesson){
 const uv=k.materials.sticker('annex/screen/'+lesson,592,336,(c,m,n)=>{
   const text=(s,x,z,size,col,limit)=>k.art.text(c,s,x,z,size,col,limit,600);
   c.fillStyle=lesson?'#254457':'#1f4d4d';c.fillRect(0,0,m,n);
   c.fillStyle='#d8b16e';c.fillRect(30,27,5,54);
   text(lesson?'采光庭院与室内光线':'建设进度讨论',51,47,30,'#eff3ef',491);
   text(lesson?'DAYLIGHT     /     SECTION':'SCHEDULE     /     REVIEW',50,78,12,'#aad1d7',389);
   if(lesson){
     c.fillStyle='#e8e9d9';c.fillRect(54,144,489,9);
     for(let x of [54,122,372,438,508]){
       c.fillRect(x,154,7,69);c.fillRect(x,226,7,67)
     }
     for(let x of [46,359])for(let z of [141,219])c.fillRect(x,z,181,8);
     c.fillRect(49,293,493,8);
     c.fillStyle='#234455';c.fillRect(228,136,131,32);
     c.fillStyle='rgba(252,215,119,.56)';c.beginPath();
     for(let [i,v] of [[0,[267,112]],[1,[358,112]],[2,[451,293]],[3,[260,293]]]){if(i)c.lineTo(...v);else c.moveTo(...v)}
     c.closePath();c.fill();
     text('采光庭院',235,201,19,'#fff7ee',126);
   }else{
     let phases=['主体结构','幕墙围护','室内装修','场地景观'];
     for(let j=0;j<4;j++){
       text(phases[j],33,132+j*44,18,'#e9efe9',107);
       c.fillStyle='#3b6a67';c.fillRect(157,120+j*44,391,22);
       c.fillStyle=j>1?'#d1a25f':'#a1c8bd';c.fillRect(161+j*78,124+j*44,[110,156,139,122][j],14)
     }
   }
 });
 f.box('inside',u,y,.109,w+.116,h+.112,.099,0x242f34);
 f.side('sign',u-w/2,u+w/2,y-h/2,y+h/2,.16,0xffffff,uv);
 f.box('inside',u,y-h*.5-.023,.164,.221,.019,.014,0x718588);
 f.box('beacon',u+w*.454,y-h*.5-.033,.165,.01,.01,.012,0x4ca167);
}
function hallway(k){
 const {art,box}=k;
 for(let j=0;j<3;j++){
   const y=B[j],h=B[j+1]-y;
   near(k,'临建 '+(j+1)+'F 导向照明',[8,0,15,80],y,B[j+1],23,()=>{
     for(let z of [7.29,19.481,35.112,55.314,66.624,78.287]){
       if(j===0&&z===78.287)continue;
       box('trim',10.259,y+h-.204,z,1.329,.041,.03,0xb7b6a7);
       k.art.place(k.axis(9.269,z,11.269,z),1.025,y+h-.384,1.043,.231,'←  安全出口','EXIT',2,.017);
       k.art.place(k.axis(11.269,z,9.269,z),1.0,y+h-.384,1.043,.231,'安全出口  →','EXIT',2,.017)
     }
     for(let z of [12.55,38.814,62.926,71.322]){
       const f=k.axis(9.075,z+1,9.075,z-1);
       f.box('inside',1,y+.525,.175,.591,1.054,.23,0xa44739,true);
       f.box('inside',1,y+.661,.307,.522,.699,.044,0x84382b);
       f.box('screenGlass',1,y+.655,.338,.472,.61,.015,0x85a39f);
       f.box('trim',.841,y+.571,.371,.036,.163,.037,0xc0c4c3);
       art.place(f,1,y+.192,.46,.131,'消防器材','',3,.312);
       switchgear(k,f,1.594,y)
     }
     for(let x of [9.145,11.335]){
        for(let z=1.271;z<79.58;z+=3.152){
          box('trim',x,y+h-.209,z,.043,.058,3.155,railGrey);
          box('inside',x,y+h-.229,z,.062,.079,.069,white)
        }
     }
     if(!j){
       k.doors.consolePlant(6.648,44.177,1.567,y,.879);
       k.doors.consolePlant(14.137,49.484,1.43,y,.84);
       k.art.place(k.axis(5.604,42.823,8.974,42.823),1.645,y+1.64,2.643,.511,'南翼展示室    →','SOUTH WING     /     PROJECT GALLERY',1,.101);
       k.art.place(k.axis(11.499,42.823,15.054,42.823),1.734,y+1.64,2.713,.511,'←    北翼教学样板间','NORTH WING     /     CLASSROOM',0,.101)
     }
   })
 }
}
function classRoom(k){
 const y=B[0],F=k.F;
 near(k,'北翼 · 教学样板间',[11.4,13.71,29.9,21.76],B[0],B[1],29,()=>{
   const f=k.axis(29.566,14.308,29.566,21.31),u=f.L/2;
   f.box('plaster',u,y+1.458,-.06,6.931,2.892,.116,0xdedfd8,true);
   f.box('inside',u,y+1.548,.039,6.216,1.681,.058,0x3d6160);
   for(let s of [-1,1]){
     f.box('trim',u+3.146*s,y+1.541,.084,.071,1.721,.076,0xacb6b5);
     f.box('trim',u,y+1.548+.856*s,.087,6.331,.062,.091,0xb9c0bf)
   }
   f.box('inside',u,y+.683,.143,6.347,.041,.163,0xd7d7cf);
   f.box('inside',u-.752,y+.716,.168,.135,.043,.069,0x394c42);
   for(let i=0;i<5;i++)f.box('inside',u+1.79+i*.113,y+.721,.165,.078,.019,.021,0xf4e8da);
   panel(k,f,u,y+1.574,2.587,1.451,true);
   const platform=F.table(27.541,y,18.268,.791,2.16,'woodBoard',oak);
   F.paperwork(27.484,platform,17.638,-PI/2);
   F.monitor(27.517,platform,18.837,PI/2);
   k.items.binder(27.59,platform,18.164,.14,'采光设计','#425872');
   for(let x of [16.213,18.141,20.069,22.069,24.071,25.972])for(let z of [15.952,18.893]){
      const t=F.table(x,y,z,.617,1.912,'woodBoard',0xc2a980);
      for(let v of [-.456,.456]){
        F.chair(x-.652,y,z+v,PI*.5,'教学样板间座位','mesh');
        if(k.rnd()>.33)F.paperwork(x-.023,t,z+v,PI*.5+k.rnd()*.106,k.rnd()>.49?0x53646c:0x66786c)
      }
   }
   F.shelves(11.736,y,17.405,6,PI/2);
   for(let h of [16.328,19.784])k.doors.consolePlant(12.471,h,1.703,y,.887);
   k.art.place(k.axis(20.081,21.777,23.469,21.777),.081,y+1.753,1.107,.291,'教学样板间','CLASSROOM',4,.109);
   F.lights(12.081,13.912,29.458,21.771,B[1]-.275,6,3,true);
 });
 k.spawn('临建 · 教学样板间',[13.849,y+1.658,19.733],[29.353,y+1.537,17.786],
    '这里用采光剖面图、课桌和书架演示一间教学样板间。','室内')
}
function gallery(k){
 const {F}=k,y=B[0];
 near(k,'南翼 · 展示室',[11.3,72.42,29.93,80.23],B[0],B[1],31,()=>{
    siteModel(k);
    const h=F.table(15.25,y,78.119,3.738,.862,'woodBoard',0xb59871);
    k.box('fascia',15.25,y+.442,77.673,3.708,.611,.049,0x296154);
    k.box('trim',15.25,y+.742,77.654,3.69,.042,.026,0xb3a680);
    F.monitor(14.424,h,78.202);
    F.paperwork(15.288,h,78.036,.273);
    F.chair(14.652,y,78.996,0,'展示室办公椅','mesh');
    k.items.hat(16.353,h,77.966,.378);
    k.items.binder(13.948,h,77.919,.135,'项目概况');
    const f=k.axis(17.078,77.632,13.442,77.632);
    k.art.place(f,1.681,y+.433,1.397,.289,'项目展示','SITE INFORMATION',0,.017);
    F.shelves(27.903,y,72.831,4,0);
    for(let x of [25.585,26.944,28.332])F.chair(x,y,79.135,-.177,'展示室座椅');
    for(let [x,z] of [[12.469,77.793],[28.771,78.871],[24.277,73.029]])k.doors.consolePlant(x,z,1.696,y,.936);
    F.lights(11.508,72.707,29.522,80.012,B[1]-.27,6,3);
    for(let x=13.137;x<29;x+=2.885){
       k.box('inside',x,B[1]-.198,76.388,.048,.067,7.528,0xa9b3ac)
    }
 });
 k.spawn('二号门 · 施工展示室',[18.173,y+1.658,74.251],[23.679,y+1.311,76.001],
   '靠近桌上的模型，可以切换主体结构、幕墙和屋面三个阶段。','室内')
}
function meeting(k){
 const {F}=k,y=B[1];
 near(k,'南翼 · 讨论室',[11.34,72.37,29.966,80.264],y,B[2],25,()=>{
   const f=k.axis(29.554,73.222,29.554,79.722),u=f.L/2;
   f.box('woodBoard',u,y+1.45,-.022,5.828,2.831,.042,0xc4a478,true);
   panel(k,f,u,y+1.617,3.131,1.762,false);
   F.shelves(11.728,y,76.117,6,PI/2);
   const z=76.531,t=F.table(20.611,y,z,9.706,2.432,'woodBoard',0x965c3f);
   k.box('inside',20.611,t+.01,z,8.731,.023,.232,0x544e43);
   for(let i=0;i<8;i++)for(let side of [-1,1]){
     const x=16.442+i*1.182;
     F.chair(x,y,z+side*1.844,side===1?0:PI,'讨论室座椅','board');
     if(i!==5||side>0)F.paperwork(x-.078,t,z+side*.884,side>0?.065:PI-.07,0x262d38);
     k.box('inside',x,t+.02,z+side*.104,.207,.042,.082,0x303643);
     k.beam('trim',[x,t+.027,z+side*.107],[x+.052,t+.27,z+side*.319],.008,0x424646);
     k.shape('seatBase','sphere',[x+.052,t+.27,z+side*.319],[.033,.042,.052],0x22292a)
   }
   k.items.binder(22.376,t,75.659,-.13,'材料手册','#914936');
   F.lights(12.03,72.672,29.625,80.042,B[2]-.271,6,3,true);
   k.doors.consolePlant(28.974,73.544,1.727,y);
   k.doors.consolePlant(28.974,79.319,1.632,y)
 });
 k.spawn('临建 · 二层讨论室',[13.464,y+1.656,74.625],[27.292,y+1.048,76.418],
     '长桌和两排座椅围绕施工进度示意屏布置。桌上的材料手册可以拿起。','室内')
}
function reading(k){
 const {F}=k,y=B[2];
 near(k,'南翼 · 资料室',[11.3,72.378,29.982,80.25],y,B[3],24,()=>{
    F.shelves(15.065,y,72.837,6,0);F.shelves(27.116,y,72.837,5,0);
    F.shelves(29.496,y,77.006,6,-PI/2);
    for(let x of [14.542,17.571,20.656]){
      const z=76.631,t=F.table(x,y,z,2.933,1.433,'woodBoard',0xba9068);
      for(let a of [-.711,.711]){
        F.chair(x+a,y,z-1.303,PI,'资料室阅览位');
        F.chair(x+a,y,z+1.303,0,'资料室阅览位');
        F.paperwork(x+a-.119,t,z-.469,PI+.064);
        if(x!==20.656||a<0)F.paperwork(x+a,t,z+.418,-.146);
        const q=x+a+.162;
        k.beam('trim',[q,t,z],[q,t+.553,z],.014,0x414b4b);
        stripLight(k,q,t+.544,z,.721)
      }
    }
    k.items.binder(21.346,y+.7715,77.019,-.194,'校园图册','#384f6d');
    const a=F.table(25.356,y,77.913,3.889,1.257);
    F.monitor(24.447,a,77.772);F.monitor(26.406,a,77.772);
    for(let x of [24.447,26.406])F.chair(x,y,78.969,0,'资料室工作位');
    F.lights(12.74,72.757,29.11,80.132,B[3]-.281,5,3);
    k.doors.consolePlant(28.824,79.519,1.832,y);
    k.doors.consolePlant(12.117,79.223,1.619,y)
 });
 k.spawn('临建 · 三层资料室',[23.421,y+1.654,75.213],[16.416,y+1.139,76.546],
     '靠窗的长桌是阅览区，沿墙摆着成排资料架。','室内')
}
export function interiorB(k){
 hallway(k);classRoom(k);gallery(k);meeting(k);reading(k)
}
