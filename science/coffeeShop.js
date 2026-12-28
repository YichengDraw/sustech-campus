import {Ground,Deck} from './campus.js';
import {PI} from './kit.js';
import {reader} from './lectureKit.js';
import {coffeeService} from './coffeeService.js';
const inkBlue=0x243f69,ivory=0xeee8dc,iron=0x343c3d,oak=0xbf9062,chrome=0xc5c7c3;

// The host's floor plan places the coffee concession beside the west lobby.
// The equipment, menu and loose seating are representative furnishings.
export function coffeeShop(k,art,tools,ink,actions){
 const {axis,box,block,beam,floor,shape,interact}=k;
 const deck=1.054,wall=101.327,run=8.024,x0=46.408,x1=x0+run,cx=(x0+x1)*.5;
 const face=axis(x1,98.411,x0,98.411);
 const back=axis(x1,wall,x0,wall);
 const d=Deck-.49;
 // Recessed service bar, slatted oak lining and solid worktop.
 box('honey',cx,.543,98.858,run,.901,.817,oak,0,true);
 box('marble',cx,deck-.044,98.858,run+.091,.088,.956,ivory,0,true);
 box('panel',cx,.162,98.838,run-.092,.137,.839,iron);
 for(let j=0;j<83;j++)face.box('honey',.062+j*.0963,.559,.007,.072,.737,.111,k.tint(oak,.869+.246*k.rnd()));
 face.box('glow',run*.5,.944,.022,run-.168,.028,.041,0xffdeaa);
 face.box('inside',run*.5,.2,.019,run-.022,.031,.038,0x785435);
 face.box('panel',5.336,.569,.07,2.139,.518,.031,inkBlue);
 ink.sign(face,5.332,.583,.106,1.997,'咖啡区','COFFEE',0);
 back.box('honey',run*.5,1.659,.074,run,3.158,.096,0xd6a46e);
 back.box('panel',run*.5,.562,.391,run,.91,.622,0xb47946,true);
 back.box('marble',run*.5,.996,.401,run+.035,.067,.707,ivory,true);
 back.box('seatBase',run*.5,3.243,.112,run+.29,.233,.607,inkBlue);
 back.box('glow',run*.5,3.119,.399,run,.022,.052,0xffeabd);
 back.box('inside',4.036,2.149,.15,2.435,1.753,.071,iron);
 back.side('conference',2.86,5.212,1.308,3.003,.192,0xffffff,ink.menu);
 for(let side of [1,6.303]){
   back.box('honey',side+.263,2.839,.241,2.286,.071,.321,0x8b5d39);
   back.box('honey',side+.263,2.236,.241,2.286,.071,.321,0x8b5d39);
   back.box('glow',side+.263,2.791,.343,2.067,.025,.028,0xffe0ad);
   for(let i=0;i<7;i++){
     const u=side-.649+i*.287;
     const c=[0xa26443,0x2e6055,0xe9dab8][i%3];
     back.box('panel',u,2.444,.273,.174,.296,.121,c);
     back.box('inside',u,2.607,.264,.168,.037,.066,0xb9955d);
     back.box('inside',u,2.44,.342,.098,.076,.014,0xe8d8bd);
     for(let j=0;j<4;j++){
       beam('plaster',back.at(u,1.101+j*.119,.253),back.at(u,1.198+j*.119,.253),.061,ivory,1.127,10);
       beam('inside',back.at(u+.057,1.143+j*.119,.253),back.at(u+.082,1.143+j*.119,.253),.019,ivory)
     }
   }
 }
 for(let a=0;a<4;a++){
   const x=x0+1.08+a*1.92;
   beam('seatBase',[x,2.687,98.789],[x,d,98.789],.012,iron);
   beam('panel',[x,2.358,98.789],[x,2.705,98.789],.238,inkBlue,.359,18);
   beam('glow',[x,2.337,98.789],[x,2.359,98.789],.226,0xffedcd,1,18)
 }
 const placard=axis(59.379,90.591,59.379,98.068);
 placard.side('conference',2.853,4.611,.871,2.899,.015,0xffffff,ink.pattern);
 // Register, menu, pastry display and cup dispensers at the pickup end.
 const display=axis(48.028,98.355,46.628,98.355);
 display.box('inside',.7,1.103,-.543,1.439,.112,.873,inkBlue,true);
 display.box('rail',.7,1.831,-.543,1.432,.047,.869,chrome);
 for(let u of [.021,1.389])for(let d of [-.944,-.131])display.box('trim',u,1.481,d,.029,.657,.029,chrome);
 display.side('window',.024,1.386,1.147,1.814,-.134,0xdce6de);
 display.solid(.7,1.473,-.532,1.431,.674,.826);
 for(let z of [1.167,1.496]){
   display.box('trim',.7,z,-.544,1.398,.031,.763,chrome);
   display.box('glow',.709,z+.282,-.189,1.321,.019,.023,0xffe6bf);
   for(let j=0;j<8;j++){
     const u=.215+.326*(j%4),v=j<4?-.329:-.659;
     const p=display.at(u,z+.069,v);
     shape('fabric','cushion',p,[.244,.116,.191],j%3===1?0xc7894d:0xb86936,(j%3)*.137);
     for(let m=0;m<3;m++)beam('inside',[p[0]-.052+m*.044,p[1]+.053,p[2]-.045],[p[0]-.037+m*.044,p[1]+.057,p[2]+.035],.006,0xe4c28b)
   }
 }
 box('seatBase',48.631,deck+.121,98.692,.071,.233,.125,iron);
 box('inside',48.631,deck+.303,98.754,.481,.314,.051,iron,0,true);
 axis(48.879,98.723,48.39,98.723).side('conference',.021,.476,deck+.162,deck+.449,.005,0xffffff,ink.menu);
 interact([48.622,1.387,98.697],'查看咖啡区菜单',()=> '美式、拿铁、卡布奇诺、冷萃与茶饮。杯子放在咖啡机接水台上，按机身按钮即可萃取。');
 for(let i=0;i<8;i++){
   const x=52.616+(i%4)*.21,z=98.941+Math.floor(i/4)*.176;
   const amount=3+(i*7)%5;
   for(let j=0;j<amount;j++){
     beam('plaster',[x,deck+j*.018,z],[x,deck+.105+j*.018,z],.045,0xf0e8d8,1.293,12);
     beam('panel',[x,deck+.019+j*.018,z],[x,deck+.078+j*.018,z],.055,inkBlue,1.055,12);
   }
 }
 for(let i=0;i<4;i++){
   const x=i%2?55.48:49.831,z=i<2?91.603:95.573;
   const top=.85;
   beam('honey',[x,top-.048,z],[x,top,z],.461,0xdaaf80,1,32);
   beam('trim',[x,top-.065,z],[x,top-.048,z],.452,0x95775a,1,24);
   beam('seatBase',[x,.133,z],[x,top-.067,z],.061,iron,.837,12);
   beam('seatBase',[x,Ground+.007,z],[x,.146,z],.29,0x303637,.846,20);
   k.out.colliders.push({center:k.world(x,top-.031,z),cylinder:[.064,.451]});
   k.collision(x,.45,z,.163,.666,.163);
   floor('shadow',x-.566,z-.561,x+.566,z+.561,Ground+.006,0x28221c,1.132,1.122,0,0);
   for(let j=0;j<4;j++){
     let a=PI*j*.5,c=Math.cos(a),s=Math.sin(a);
     const p=(u,y,v)=>[x+c*u-s*(v+.794),Ground+y,z+s*u+c*(v+.794)];
     const wood=i%2?0xaf714b:0x985f40,cloth=i%2?0x476673:0x718384;
     shape('honey','cushion',p(0,.419,0),[.461,.061,.471],wood,-a);
     shape('fabric','cushion',p(0,.464,0),[.439,.061,.436],cloth,-a);
     shape('honey','cushion',p(0,.793,.214),[.459,.047,.289],wood,-a,-1.474);
     k.collision(...p(0,.255,0),.411,.461,.42,-a);
     k.collision(...p(0,.711,.207),.433,.429,.057,-a);
     for(let t of [-1,1]){
       beam('honey',p(t*.208,.01,.189),p(t*.174,.891,.222),.019,wood,.839,8);
       beam('honey',p(t*.201,.01,-.188),p(t*.169,.429,-.155),.021,wood,.893,8);
       beam('honey',p(t*.194,.235,-.172),p(t*.194,.235,.191),.011,wood)
     }
     k.seat(...p(0,.49,0),a,'在咖啡区休息');
     k.out.seating.at(-1).posture={floorY:k.elevation+Ground,kneeY:k.elevation+top-.065,deskY:k.elevation+top,deskEdge:.333};
     reader(k.out.seating.at(-1),2420+i*4+j,true,i===0&&j===1||i===3&&j===2)
   }
   for(let side of [-1,1]){
     const u=x+side*.182;
     beam('inside',[u,.852,z],[u,.978,z],.032,0xe4dcca,1.154,12);
     for(let j=-1;j<=1;j++)beam('bark',[u+.006*j,.946,z],[u+.036*j,1.148+j*.016,z],.003,0x637743);
     shape('interiorPlant','sphere',[u+.018,1.121,z],[.072,.061,.073],0x699051)
   }
 }
 tools.consolePlant(46.216,96.24,1.693);
 tools.consolePlant(58.088,100.436,1.589);
 coffeeService(k,ink,actions,deck);
 k.spawn('理学院 · 咖啡区',[54.139,1.735,93.749],[50.451,1.649,99.4],'一层西侧。桌边可以休息，吧台咖啡机可操作。','室内')
}
