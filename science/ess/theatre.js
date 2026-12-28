import {loose,paper} from './desks.js';
import {palm} from './palm.js';
// E3153. Dimensions in metres relative to the recessed projection wall.
// References and least-squares fit in qa/ess/hallfit.py and hall.json.
import {oriented} from '../../academic/frame.js';
import {schedule} from '../activities.js';
import {PI,rand} from '../kit.js';
import {wingSection} from './irradiance.js';
import {hall,Y,ink,grey,metal} from './frame.js';
import {content,keyboard} from './lessons.js';
import {leaf,cameraHead,horn,ceiling,vent,duct} from './fittings.js';
import {rakedSeats} from './seats.js';
const w=hall.w*.5,D=hall.d,h=7.272,top=Y+h,oak=0xe79c74,honey=0xc57943;
const jamb=3.672,stone=0xece8df,dent=.484,opening=1.151,dH=2.266;
function lining(k,atlas,tools){
 const {box,block,axis,beam}=k,random=rand(1768);
 const low=Y-.004;
 const front=axis(-w,0,w,0);
 const corridor=axis(w,0,-w,0);
 const panel=(f,start,end,bot,high,d=.011,p=.912)=>{
    const count=Math.ceil((end-start)/p),dx=(end-start)/count;
    const m=Math.ceil((high-bot)/2.449),dy=(high-bot)/m;
    for(let i=0;i<count;i++)for(let j=0;j<m;j++){
      const u=start+dx*(i+.5),v=bot+dy*(j+.5);
      f.box('honey',u,v,d,dx-.0037,dy-.0037,.018,k.tint(oak,.966+.048*random()))
    }
 };
 // Recessed timber screen wall with two wood doors facing the poster walk.
 block('plaster',-2.676,-.144,2.674,.004,low,top,0xb37b54,true);
 panel(front,w-2.638,w+2.638,low,top,.012,.891);
 for(let s of [-1,1]){
   const x=s*jamb;
   const side=axis(s*w,s>0?0:D,s*w,s>0?D:0);
   const wing=axis(s*2.632,s>0?0:dent,s*2.632,s>0?dent:0);
   const f=axis(-w,dent,w,dent);
   block('plaster',Math.min(s*w,s*(w+.128)),-.142,Math.max(s*w,s*(w+.128)),D+.113,low,top,0x935d40,true);
   panel(side,0,D,low,top,.011,.974);
   for(const [a,b] of [[2.632,jamb-opening/2],[jamb+opening/2,w]]) {
      const l=Math.min(s*a,s*b),r=Math.max(s*a,s*b);
      block('plaster',l,-.132,r,.416,low,top,grey,true);
      block('honey',l,.412,r,dent,low,Y+dH,0xba7952,true);
      panel(f,w+l,w+r,low,Y+dH)
   }
   const l=Math.min(s*w,s*2.632),r=Math.max(s*w,s*2.632);
   block('honey',l,-.128,r,dent,Y+dH,top,0x9d6d4a,true);
   panel(f,w+l,w+r,Y+dH,top);
   wing.box('honey',dent*.5,Y+h*.5,.001,dent,h,.019,oak);
   // Infill and soffit above each recessed portal, transparent through clear opening.
   for(let i of [-1,1]){
      box('honey',x+i*(opening/2+.009),Y+dH*.5,.142,.024,dH,.579,honey);
      box('trim',x+i*(opening/2+.004),Y+dH*.5,-.126,.049,dH,.035,metal)
   }
   box('honey',x,Y+dH+.032,.17,opening,.079,.621,honey);
   box('plaster',(l+r)/2,Y+(h+dH)/2,-.144,r-l,h-dH,.044,grey);
   const tagName='E3153 报告厅'+(s<0?'西门':'东门');
   leaf(k.root,f,w+x,opening,dH,tagName,-s,-1.483,0xd18d54);
   const exitY=Y+dH+.236;
   f.box('steel',w+x,exitY,.036,.413,.146,.042,0x76695f);
   f.box('beacon',w+x,exitY,.066,.171,.126,.021,0x79c787);
   f.side('essBadge',w+x-.081,w+x+.081,exitY-.056,exitY+.056,.078,0xffffff,atlas.led);
   atlas.sign(corridor,w-x,Y+2.561,.189,1.295,'E3153 学术报告厅','EARTH AND SPACE SCIENCES');
   horn(k,f,w+s*(s>0?4.32:4.535),Y+3.496,.165,.339,.218);
   const z=s<0?D-6.339:6.339;
   horn(k,side,z,Y+3.544,.174,.387,.241);
   horn(k,side,s>0?12.229:D-12.229,Y+3.997,.166,.368,.24);
   // Three silver acoustic fins are prominent on the inner return of the hall.
   for(let i=0;i<3;i++){
      const x=s*(w-.046),z=.771+i*.694;
      box('trim',x,Y+h*.5,z,.057,h,.416,stone,0,true);
      for(let y of [2.281,4.595])box('inside',x-s*.029,Y+y,z,.005,.004,.415,0x797974)
   }
   box('trim',s*(w-.046),Y+.055,2.474,.034,.109,3.901,0xae8b66);
   box('trim',s*(w-.044),Y+.932,D-1.085,.043,.13,2.181,0x93705a);
   if(s<0)atlas.sign(side,D-1.897,Y+1.466,.089,.351,'请保持安静','','#ece9e3','#4b4741');
   palm(k,s*4.381,1.356,1.733,s+3,.886)
 }
 for(let i of [-1,1])box('plaster',i*2.644,Y+dH*.5,-.149,.236,dH,.014,grey);
 block('plaster',-w,D,w,D+.151,low,top,0xbf8f69,true);
 const rear=axis(w,D,-w,D);
 panel(rear,0,2*w,low,top);
 for(let i=-3;i<=3;i++){
    rear.box('honey',w+i*1.304,Y+4.03,.07,1.289,3.848,.118,0xdb995f);
    for(let j=-5;j<=5;j++)rear.box('inside',w+i*1.304+j*.108,Y+4.023,.133,.009,3.83,.008,0x8e5e39);
 }
 cameraHead(k,rear,w,Y+3.497,.282);
 block('plaster',-w-.09,-.211,w+.111,D+.118,top,top+.181,0xedeae4,true);
 // Front cove from the 2023 summer-school photo. Four concealed strips and
 // downlights provide the other side of the room outside that photograph.
 box('plaster',0,top-.148,.383,2*w-.063,.304,.785,0xf7f3ed);
 box('glow',0,top-.307,.691,2*w-.133,.026,.138,0xffebe0);
 for(let s of [-1,1]){
    box('plaster',s*(w-.441),top-.151,D/2+.203,.881,.307,D-.403,0xece7dc);
    for(let x of [1.063,3.816])box('glow',s*x,top-.074,D/2+.618,.088,.064,D-1.824,0xfff5ea);
    for(let z of [1.694,3.818,5.941,8.064,10.184,12.316,14.425]){
       ceiling(k,s*2.268,top,z,.098);
       ceiling(k,s*4.345,top-.303,z,.075)
    }
    for(let z of [3.286,9.511,13.996])vent(k,s*2.748,top,z,.767,.536)
 }
 for(let z of [2.719,11.328,14.323])duct(k,0,top,z,.19,2.105);
 for(let z of [1.106,6.856,9.212,13.779])box('trim',0,top-.013,z,2*w-1.786,.015,.012,0xc5c3bf)
}
// Narrow desks beside the entrance doors hold teaching handouts. A
// visitor may pick up the top handbook or a water bottle on the opposite side.
function checkIn(k,atlas){
 const {box}=k;const table=Y+.756;
 const print=atlas.print;
 for(let s of [-1,1]){
   const x=s*4.389,z=2.196;
   box('essLacquer',x,table-.024,z,.512,.048,1.057,0xbd6938,0,true);
   box('essLacquer',x+s*.187,Y+.597,z,.037,.251,1.016,0xa55932);
   for(let d of [-1,1]){
     box('essLacquer',x,Y+.373,z+d*.464,.456,.714,.038,0xb7683c,0,true);
     for(let j of [-1,1])box('seatBase',x+j*.195,Y+.024,z+d*.465,.052,.021,.044,ink);
   }
   if(s<0){
      loose(k,print,x-.073,table,z-.292,.2);
      loose(k,print,x+.046,table,z-.144,-1.9);
      paper(k,x,table+.005,z+.202,-1.618,print.sheets[1]);
   }else{
     const l=x+.012,v=z-.218;
     for(let j=0;j<8;j++){
        const y=table+j*.025+.0125,u=l+Math.sin(j*.773)*.012,b=v+.008*Math.cos(j*.81);
        const a=.035*Math.sin(j*1.705);
        box('inside',u,y,b,.336,.022,.231,0xb11c19,a);
        box('inside',u,y+.009,b,.338,.007,.233,0xbf2c21,a);
        box('trim',u,y,b+.115,.078,.008,.003,0xe1c183,a);
     }
     box('inside',l+.047,table+.202,v-.022,.129,.001,.05,0xddac77);
     k.collision(l,table+.1,v,.336,.197,.232);
     loose(k,print,x-.016,table,z+.23,1.678,true);
   }
 }
}
function equipment(k,atlas,ctrl){
 checkIn(k,atlas);
 const {shape,beam,axis,box}=k;
 const front=axis(-w,0,w,0);
 const x=-2.011,z=1.421;
 const bottom=Y+1.323,screenW=4.368;
 front.box('inside',w,bottom+1.449,.065,screenW,2.899,.027,0x282829);
 front.box('inside',w,bottom+1.402,.087,screenW-.064,2.706,.015,0xf3f1eb);
 front.side(ctrl.key,w-2.142,w+2.142,bottom+.097,bottom+2.762,.096,0xffffff);
 front.box('trim',w,bottom+2.953,.094,4.566,.097,.128,0xe0dfdb);
 front.box('trim',w,bottom,.082,4.57,.037,.059,0xd1d1ce);
 for(let side of [-1,1]){
   front.box('inside',w+side*2.302,bottom+2.956,.066,.038,.117,.14,0xd3d3ce);
   front.box('steel',w+side*2.287,bottom+2.942,.162,.047,.086,.023,0xeeeae6)
 }
 cameraHead(k,axis(-w,dent,w,dent),w-2.952,Y+2.99,.169);
 // Ceiling projector, black intake grille, lens barrel and strain-relief loops.
 const vz=9.368,vy=Y+4.181,px=.251;
 beam('seatBase',[px,vy+.073,vz],[px,top,vz],.044,0x282929,1,12);
 box('seatBase',px,top-.024,vz,.407,.059,.354,0x272726);
 box('seatBase',px,vy+.108,vz,.294,.085,.287,0x272729);
 shape('seatBase','cushion',[px,vy,vz],[.695,.277,.817],0x383836);
 for(let i=-6;i<=6;i++)box('steel',px+i*.033,vy-.013,vz+.406,.023,.115,.009,0x18191a);
 box('trim',px,vy+.073,vz+.401,.589,.019,.034,metal);
 for(let i of [-1,1])box('trim',px+i*.223,vy-.138,vz+.039,.091,.004,.296,0x484b53);
 box('inside',px-.151,vy-.139,vz+.088,.117,.008,.043,0x9f8466);
 beam('seatBase',[px+.143,vy,vz-.385],[px+.143,vy,vz-.421],.062,0x191a1b,1,16);
 beam('trim',[px+.143,vy,vz-.421],[px+.143,vy,vz-.434],.048,0x334a51,1,16);
 box('beacon',px+.247,vy-.041,vz+.42,.02,.009,.011,0x717f91);
 for(let i=0;i<2;i++){
    const path=t=>[px-.13-.31*Math.sin(PI*t),vy+.088-.25*Math.sin(PI*t*1.74+i*.234),vz+.22*t-i*.031];
    for(let j=0;j<16;j++)beam('seatBase',path(j/16),path((j+1)/16),.0053,ink,1,6)
 }
 const f=axis(x-.52,z,x+.52,z);
 box('honey',x,Y+.056,z,.84,.084,.542,0xbf7a46);
 box('essLacquer',x,Y+.459,z,.614,.809,.341,honey,0,true);
 box('essLacquer',x,Y+.783,z,.769,.102,.409,0xa26031);
 box('essLacquer',x,Y+.811,z,.846,.031,.456,0xdb9551);
 box('essLacquer',x,Y+.958,z,.893,.167,.458,honey);
 box('essLaminate',x,Y+1.037,z,.899,.029,.462,0xe1a563);
 f.solid(.52,Y+.929,0,.892,.247,.458);
 f.side('essBadge',.312,.728,Y+.866,Y+1.023,.231,0xffffff,atlas.emblem);
 for(let s of [-1,1]){
    box('trim',x+s*.244,Y+.462,z+.168,.017,.539,.014,0x936238);
    beam('seatBase',[x+s*.317,Y+1.058,z+.104],[x+s*.317,Y+1.173,z+.114],.014,ink,1,10);
    beam('seatBase',[x+s*.317,Y+1.173,z+.114],[x+s*.29,Y+1.289,z-.041],.008,0x242324,1,8);
    shape('seatBase','sphere',[x+s*.29,Y+1.289,z-.042],[.029,.029,.043],0x222525)
 }
 // Linked screen and the next-page key, both accessible without entering
 // the speaker's space. A page change from either pauses automatic advance.
 box('seatBase',x,Y+1.068,z,.418,.03,.261,ink);
 box('seatBase',x,Y+1.178,z+.092,.413,.232,.017,ink,-.001);
 const notebook=axis(x+.243,z+.071,x-.243,z+.071);
 notebook.side(ctrl.key,.047,.439,Y+1.079,Y+1.278,.001,0xffffff);
 box('beacon',x+.348,Y+1.058,z-.081,.047,.013,.068,0x89c3aa);
 k.interact([x+.348,Y+1.078,z-.081],'E3153 讲台翻页',ctrl.next,2.164);
 const right=axis(w,0,w,D);
 keyboard(k,atlas,right,3.111,Y+1.433,.044,ctrl,[
   [['北移','top','震中北移 3 千米'],['南移','bottom','震中南移 3 千米']],
   [['西移','left','震中西移 3 千米'],['东移','right','震中东移 3 千米']],
   [['换震源','source','切换震源'],['复位','reset','恢复震中练习']]
 ],.846,.283);
 atlas.sign(right,3.111,Y+2.033,.043,1.039,'三站测震中','SEISMIC WAVES');
 right.box('seatBase',2.315,Y+1.498,.082,.24,.417,.032,0x23363a);
 right.box('inside',2.315,Y+1.592,.108,.186,.131,.022,0xb0a483);
 right.box('inside',2.315,Y+1.408,.108,.186,.131,.022,0x838e88);
 for(let i of [0,1]){
    const h=Y+1.592-.184*i;
    right.side('essBadge',2.224,2.406,h-.035,h+.035,.120,0xffffff,atlas.keys[i])
 }
 k.interact([w-.126,Y+1.592,2.315],'切换 E3153 投影',ctrl.next,2.017);
 k.interact([w-.126,Y+1.408,2.315],'暂停或继续波形',()=>ctrl.press('play'),2.017);
}
export function lectureHall(K,tools,atlas,actions){
 const k=oriented(K,hall);
 let ctrl;
 const group=wingSection(K,hall.label,[96.003,84.17,105.798,100.25],Y,top,24.381,g=>{
   ctrl=content(k,0,actions,g);
   lining(k,atlas,tools);
   equipment(k,atlas,ctrl);
   rakedSeats(k,atlas)
 });
 schedule(K,{key:'ess3153',id:13,frame:hall,scope:group.name,base:Y,formal:false,x0:-w,
     seats:54,hours:[[9.2,10.4],[15.13,16.36]],stage:[-2.011,Y+.02,.929],
     screen:[0,Y+2.787,.095],desk:1.04,aim:1,speaker:4,shirt:0x48515d,label:/^E3153 /,
     assign(x,z,j,s){return {weight:s.essWeight,pose:s.posture}}},ctrl);
 k.spawn('理学院 · E3153 报告厅',[-2.632,rowsEye(),11.622],[-.465,Y+2.231,.71],
   '三层地球与空间科学系报告厅。讲台可翻页，右墙按键可根据三个台站的到时练习定位震中。','教室');
 return [{name:'E3153 报告厅',space:hall,range:[-w,0,w,D,Y,top],buttons:[[-2.819,Y+1.281,.509],[2.829,Y+1.284,.509]],display:[0,Y+2.772,.101,4.37,ctrl.key]}]
}
function rowsEye(){return Y+.811+1.641}
