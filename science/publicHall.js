import {Ground,Deck} from './campus.js';
const ivory=0xf7f4e9,metal=0x364448,bronze=0x936747;

// View from the hall entrance toward the departmental flags and the exhibition wall.
// The two first-floor galleries meet at the north-west corner above the coffee area.
export function publicHall(k,art,tools,ink){
 const {box,block,axis,floor,face,beam,tint,interact}=k;
 function banner(f,u,w,i,y1=7.52,y0=4.05){
   const tex=art.bannersUV[i],n=8;
   for(let j=0;j<n;j++){
     const x=u-w*.5+w*j/n,x1=x+w/n;
     const d=.035*Math.sin(j*1.526+i*.721),d1=.035*Math.sin((j+1)*1.526+i*.721);
     const a=tex[0]+(tex[2]-tex[0])*j/n,b=tex[0]+(tex[2]-tex[0])*(j+1)/n;
     const l=f.at(x,y0,d),r=f.at(x1,y0,d1),t=f.at(x1,y1,.006),v=f.at(x,y1,.006);
     face('sign',l,r,t,v,0xffffff,[a,tex[1],b,tex[1],b,tex[5],a,tex[5]]);
     face('sign',r,l,v,t,0xe4dfcd,[tex[2]-b+tex[0],tex[1],tex[2]-a+tex[0],tex[1],tex[2]-a+tex[0],tex[5],tex[2]-b+tex[0],tex[5]])
   }
   f.box('trim',u,y1+.025,0,w+.137,.043,.048,0xbcbeb7);
   for(let d of [-1,1])f.box('trim',u+d*w*.32,(7.8+y1)*.5,0,.013,7.8-y1,.013,metal)
 }
 const {windowWall,balustrade,gallery,downlight,consolePlant,ring}=tools;
 const x0=55.164,x1=94.403,z0=84.266,z1=101.444,m=72.255;
 const j=59.561,v=88.382,h=7.799;
 block('marble',x0,z0,x1,z1,-.126,Ground,0xf7efe2,true);
 block('plaster',x0,z0,x1,z1,h,7.932,ivory,true);
 block('roof',x0-.119,z0-.139,90.442,z1+.161,7.933,8.128,0xb4b3a8,true);
 block('plaster',x0,z0-2.457,57.88,z0,h,7.952,ivory,true);
 block('roof',x0-.126,z0-2.598,57.93,z0+.009,7.963,8.131,0xb9baa9);
 gallery(x0,z0-2.457,57.85,z0);
 gallery(x0,z0,x1,v);gallery(x0,v,j,z1);
 // Glazing and rails along the ceremonial axis. The two leaves can also be operated from the courtyard.
 windowWall(axis(x0,z1,90.433,z1),[{x:m-x0,w:3.083,door:'理学院 B1 主入口',main:true}],Ground,7.91,1.823);
 windowWall(axis(90.43,z0,57.851,z0),[{x:90.43-m,w:2.745,door:'理学院北庭院门',sign:art.tag('理学院大厅','COLLEGE OF SCIENCE')}],Ground,7.924,1.819);
 windowWall(axis(57.849,z0-2.452,55.102,z0-2.452),[],Deck,7.907,1.428);
 windowWall(axis(57.852,z0,57.852,z0-2.458),[],Deck,7.911,1.327);
 windowWall(axis(57.848,z0,55.166,z0),[],Ground,Deck-.281,1.44);
 block('plaster',55.016,85.769,55.198,z1,Deck,7.946,0xeae3d3,true);
 block('plaster',55.023,81.828,55.161,82.373,Deck,7.931,0xeae3d3,true);
 block('plaster',55.039,84.975,55.182,85.812,Deck,7.948,0xeae3d3,true);
 balustrade(j,v,x1-.018,v);
 balustrade(j,v,j,z1);
 box('glow',(j+x1)*.5,Deck-.484,v-.046,x1-j,.032,.047,0xffefd3);
 box('glow',j-.058,Deck-.483,(v+z1)*.5,.055,.032,z1-v,0xffefd3);
 for(let x=60.057;x<93.92;x+=3.432)beam('trim',[x,4.074,v-.024],[x,4.074,v+.03],.063,0x696d6d);
 for(let z=88.921;z<101.01;z+=3.647)beam('trim',[j-.024,4.07,z],[j+.03,4.07,z],.078,0x737978);
 for(let x of [55.557,61.986,68.155,76.392,84.791,90.052]){
   for(let z of [z0+.406,z1-.434]){
     box('plaster',x,3.979,z,.659,7.852,.796,ivory,0,true);
     box('trim',x,.158,z,.673,.127,.817,0x958b7b)
   }
 }
 // Daylight entrance canopy with the copper B1 sign and a recessed shadow gap.
 box('blade',m,3.756,103.16,7.222,.223,3.658,0xf8f2e5);
 box('soffit',m,3.628,103.16,7.124,.102,3.575,0x424a49);
 for(let i=0;i<20;i++)box('honey',m,3.556,101.577+i*.174,7.086,.055,.144,0xbd8754);
 for(let x of [69.695,71.438,73.079,74.842])downlight(x,3.525,103.698,.067);
 ink.sign(axis(68.76,104.959,75.808,104.959),3.49,3.798,.051,1.463,'B1    主入口','ENTRANCE',1);
 const sides=[[90.44,z0,55.197,z0],[55.211,z1,90.419,z1]];
 for(let co of sides){
   const f=axis(...co);
   f.box('steel',f.L*.5,7.666,0,f.L,.419,.188,metal);
   f.box('blade',f.L*.5,7.987,.088,f.L+.086,.224,.304,0xd4cdc1);
   f.box('steel',f.L*.5,3.982,.09,f.L,.327,.147,0x405057)
 }
 for(let x of [59.762,68.259,76.255,84.379]){
   box('trim',x,.101,92.883,.017,.004,17.064,0x927966)
 }
 for(let z of [88.379,94.815,100.62])box('trim',74.825,.101,z,39.029,.004,.019,0x997b67);
 for(let z of [85.013,87.84])box('trim',74.537,Deck+.003,z,38.684,.006,.033,0x8b745c);
 // Slatted ceiling by the glass wall, paired fluorescent strips and rings.
 block('inside',x0,96.394,x1,z1,7.641,7.797,0x76593c);
 for(let i=0;i<39;i++){
   const z=96.471+i*.128;
   box('honey',74.783,7.585,z,39.206,.12,.092,tint(0xe19e61,.918+k.rnd()*.093))
 }
 for(let x=56.488;x<93.944;x+=2.528){
   const n=Math.round(x/2.528);
   box('glow',x,7.509,n%2?98.528:98.962,.087,.056,n%2?2.461:4.123,0xfff0d4)
 }
 for(let x of [63.784,72.355,80.96,89.569])ring(x,7.277,93.129,2.55);
 for(let x=56.528;x<93.723;x+=2.937){
   for(let z of [85.489,87.422])downlight(x,Deck-.471,z,.062);
   for(let z of [85.389,87.581,89.523,92.198,95.609])downlight(x,7.793,z,.057)
 }
 for(let z=89.461;z<101.039;z+=2.647)for(let x of [56.305,58.574])downlight(x,Deck-.468,z,.064);
 for(let x=56.373;x<90.119;x+=3.787)box('glow',x,h-.034,86.327,.072,.038,2.312,0xfff3d7);
 for(let x of [63.784,72.355,80.96,89.569]){
   for(let a of [-1,1])for(let b of [-1,1]){
     const u=x+a*1.183,z=93.129+b*1.226;
     beam('seatBase',[u,7.794,z],[u,7.782,z],.053,metal,1,12);
     beam('rail',[u,7.779,z],[u,7.766,z],.031,0xa98b64,1,12)
   }
   box('trim',x,7.789,90.814,2.397,.017,.217,0xb2ada2);
   for(let j=-2;j<=2;j++)box('inside',x,7.778,90.814+j*.038,2.341,.012,.015,0x575853);
   box('plaster',x,7.786,88.903,3.461,.025,.012,0xbab5ab);
   for(let z of [90.586,95.732])box('trim',x,7.787,z,8.554,.018,.013,0xaaa69c)
 }
 // Slab-supported presentation wall. Side aisles lead to the cafe behind it.
 const a=axis(59.86,98.346,59.86,90.312);
 a.box('plaster',a.L*.5,1.942,-.18,a.L,3.71,.433,ivory,true);
 a.box('honey',a.L*.5,1.991,.062,a.L-.041,3.568,.116,0xd3a774);
 // The central printed panel and its exhibition wings follow the recorded
 // relationship between the 2023 sign and the width of the ten hanging flags.
 a.box('trim',a.L*.5,2.148,.134,6.136,3.045,.046,0xc39a6a);
 a.side('sign',1.012,a.L-1.012,.677,3.602,.161,0xffffff,art.panorama);
 for(let s of [-1,1]){
   const u=a.L*.5+s*3.479;
   a.box('plaster',u,1.664,.163,.893,2.318,.113,0xe9d9b9);
   for(let j=0;j<10;j++)a.box('trim',u-.36+j*.081,1.649,.221,.022,2.253,.021,0xd6b388);
   a.box('honey',u,.368,.118,.975,.531,.207,0xbe9467);
 }
 for(let s of [-1,1])a.box('trim',a.L*.5+2.952*s,2.146,.163,.019,2.913,.014,0xaa855b);
 a.box('glow',a.L*.5,3.65,.174,a.L-.05,.039,.066,0xffedca);
 for(let d of [0,a.L])for(let j=0;j<6;j++){
   a.box('honey',d+(d===0?-1:1)*(.076+j*.091),1.958,-.083,.053,3.649,.162,0xd0a16a)
 }
 const edge=axis(59.816,100.908,59.816,88.822);
 for(let j=0;j<10;j++)banner(edge,.575+j*1.185+(j>5?.193:0),j===5?1.231:.822,j,7.542,4.214);
 const motto=axis(68.584,100.456,58.523,100.456);
 banner(motto,2.918,.94,10,7.532,4.372);banner(motto,7.733,.947,11,7.393,4.514);
 for(let [x,z]of [[60.73,99.479],[60.65,89.451],[77.041,85.712],[89.045,85.745]])consolePlant(x,z,1.88);
 for(let [x,z]of [[56.04,89.065],[56.161,100.305],[61.897,85.466],[69.553,85.516],[81.752,85.537],[89.365,85.557],[93.524,87.528]])consolePlant(x,z,1.863,Deck);
 interact([60.154,1.591,94.306],'了解理学院',()=> '理学院大楼于 2023 年 4 月启用。两幢 L 形建筑总面积约 6.6 万平方米。');
 // Semipermanent poster displays and an information counter. Preserve an unobstructed
 // sight line from B1 to the opposing glass doors.
 for(let i=0;i<6;i++){
   const x=78.111+i*1.843,z=85.68;
   box('inside',x,1.67,z,1.739,2.757,.096,0xece3d1,0,true);
   box('panel',x,.185,z,1.672,.171,.506,0xc6aa82);
   const f=axis(x-.871,z+.055,x+.871,z+.055);
   f.side('sign',.064,1.677,.418,2.906,.001,0xffffff,art.panels[i%5]);
   axis(x+.871,z-.055,x-.871,z-.055).side('conference',.229,1.514,.417,2.908,.001,0xffffff,ink.panels[i])
 }
 const front=axis(83.377,99.016,78.692,99.016);
 front.box('honey',front.L*.5,.562,-.497,front.L,.931,1.046,0xd0a16e,true);
 front.box('marble',front.L*.5,1.069,-.506,front.L+.167,.127,1.184,0xf4ead6);
 front.box('inside',front.L*.5,.184,.043,front.L+.013,.132,.064,0x6e6359);
 for(let q=0;q<36;q++)front.box('panel',.068+.13*q,.615,.057,.091,.771,.062,0xce9665);
 ink.sign(front,3.414,.617,.137,1.348,'咨询台','INFORMATION',1);
 box('trim',81.775,1.298,99.552,.104,.315,.196,0x45494c);
 box('inside',81.755,1.528,99.527,.814,.498,.093,0x303a3c);
 axis(82.161,99.476,81.351,99.476).side('conference',.023,.788,1.308,1.747,.002,0xffffff,ink.routes);
 interact([81.75,1.514,99.456],'查看一楼导览',()=> '面向大厅时，左侧经过咖啡区可达 P1078 和 C1038，右侧木门通往 1142 报告厅，沿展廊南行到 M1001。');
 const plan=axis(94.349,90.317,94.349,95.52);
 plan.box('honey',plan.L*.5,1.956,.159,4.867,3.797,.126,0xc59265);
 plan.side('conference',.699,4.517,.746,2.914,.227,0xffffff,ink.routes);
 ink.sign(plan,2.606,3.36,.241,2.142,'理学院    1F','COLLEGE OF SCIENCE',1);
 interact([94.068,1.565,92.767],'查看报告厅指引',()=> '前方左右两组木门通向 1142。门内有灯光面板，讲台上可切换讲座投影。')
}
