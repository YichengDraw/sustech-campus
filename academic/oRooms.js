import {PI,TAU} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
import {G,F,admin,oriented} from './frame.js';
import {W,D,Y0,Y1,Y2,Y3,front,entrance,court,eastCourt,offices,well,levels,shaftO,R101,R201,R209} from './officeData.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {bottle,pad,machine,indoorBromeliads,seat,sound,dais} from '../engineering/furnishings.js';
import {edgeBench} from './landscape.js';
import {guestChair,table} from './salons.js';
import {officeChair,clock,dials,tissue,phones,placard,screenRoom,wallDrapes} from './av.js';

export const use=[
 {id:1,f:R101,y:Y1,height:4.146,width:6.348,z:3.474,Z:15.374,n:11,monitor:4.867,head:2.237,chairs:5,top:0x955b42,open:true},
 {id:2,f:R201,y:Y2,height:5.151,width:6.328,z:2.355,Z:10.216,n:8,monitor:5.413,head:2.856,chairs:4,top:0x704934},
 {id:3,f:R209,y:Y2,height:3.797,width:3.524,z:2.098,Z:11.272,n:10,monitor:3.736,head:1.984,chairs:3,top:0x915a40}
];
function walls(k,p,art,control){
 const {id,f:R,y,height:h}=p;
 const w=R.w,d=R.d,x=w*.5,front=k.axis(0,.194,w,.194),back=k.axis(w,d-.149,0,d-.149);
 const left=k.axis(.136,d,.136,0),right=k.axis(w-.148,0,w-.148,d),board=0xb67f4e,small=id===3,full=id===2;
 const tone=full?0x8a6748:0xbf966e;
 const edge=x-p.monitor*.5-.782,middle=full?0x979ca2:0xcecbc7;
 const bottom=y+.014,top=y+h-.305;
 // The public room photographs show grey acoustic panel grids, walnut returns and a suspended screen.
 for(let u of [front,back]){
   const cut=u===front?edge:w*.185;
   for(let [a,b] of [[.038,cut],[w-cut,w-.038]]){
     u.box('panel',mid(a,b),mid(bottom,top),.019,b-a,top-bottom,.085,tone);
     for(let i=1;i<=4;i++)u.box('trim',a+(b-a)*i/5,mid(bottom,top),.063,.011,top-bottom,.016,0x795d47)
   }
   u.box('inside',x,mid(bottom,top),.013,w-cut*2,top-bottom,.103,0x776f68);
   const n=full?5:6,N=small?2:3;
   for(let i=0;i<n;i++)for(let j=0;j<N;j++){
     const a=cut+(w-cut*2)*(i+.5)/n,b=bottom+(top-bottom)*(j+.5)/N;
     u.box('acoustic',a,b,.071,(w-cut*2)/n-.012,(top-bottom)/N-.009,.053,u===front?middle:0xbeb4a5)
   }
   u.box('trim',x,y+.108,.126,w-.07,.184,.042,0x5e5149);
   u.box('inside',x,y+h-.181,.067,w-.061,.343,.116,tone);
 }
 control.monitor(front,x,y+p.head,p.monitor,.161);
 front.box('inside',x,y+p.head+p.monitor*.281+.176,.261,p.monitor+.343,.162,.221,0x2a2c30);
 front.box('seatBase',x,y+p.head-p.monitor*.281-.111,.277,p.monitor+.269,.063,.081,0x16181a);
 control.attach(front,x+p.monitor*.5+.432,y+1.306,.161);
 const extra=small?.288:.554;
 for(let s of [-1,1]){
   const u=x+s*(p.monitor*.5+extra);
   sound(k,front,u,y+p.head+.27,.245,small?.142:.315,small?.711:.687);
   if(full)clock(k,front,x+s*(x-1.581),y+3.994,.639,.219)
 }
 if(id===1){
   wallDrapes(k,left,.165,d-.214,y,h-.41,3,0xb7ada0,.152);
   for(let [a,b] of [[.166,1.734],[4.169,5.197],[8.182,8.981],[12.995,13.967],[15.406,16.46],[18.818,d-.064]]){
     wallDrapes(k,right,a,b,y,h-.427,1,0xd7b99e,.176)
   }
   for(let [f,u] of [[left,d-4.955],[right,5.042]]){
     f.box('inside',u,y+1.861,.197,1.211,3.723,.357,0xbebeb9);
     clock(k,f,u,y+3.032,.691,.435);
     art.plate(f,u,y+1.644,.384,.695,.359,'会议室','101',false,181,84)
   }
   for(let s of [-1,1])for(let z of [6.952,10.763,14.861]){
     const u=s<0?1.185:w-1.185;
     k.box('panel',u,y+.702,z,.546,.065,3.61,0x8f5336);
     for(let m of [-1.425,1.425])k.box('seatBase',u,y+.339,z+m,.436,.669,.139,0x47433f);
     k.collision(u,y+.372,z,.548,.741,3.593);
     for(let dz of [-1.012,0,1.012])officeChair(k,u+.555*s,y,z+dz,-s*PI*.5,'旁听席');
     k.collision(u+.555*s,y+.407,z,.474,.814,2.635)
   }
 }else if(full){
   for(let [f,u,v] of [[left,.111,1.086],[left,4.891,5.463],[left,10.639,d-.283],[right,2.506,4.78],[right,6.863,9.216]]){
      if(f===left)wallDrapes(k,f,u,v,y,h-.395,1,0x998979,.193);
      else f.box('panel',mid(u,v),y+2.29,.052,v-u,4.566,.096,0xa57b52)
   }
   for(let [a,b] of [[.052,2.499],[9.23,d-.134]]){
     right.box('panel',mid(a,b),y+3.631,.064,b-a,2.063,.13,0x9a754f);
     right.box('trim',mid(a,b),y+2.609,.142,b-a,.07,.041,0x624326)
   }
   for(let [f,u] of [[left,7.343],[right,5.92]]){
     f.box('acoustic',u,y+2.294,.029,2.39,4.571,.099,0x817762);
     sound(k,f,u+.28,y+3.656,.214,.299,.513)
   }
   for(let u of [1.497,w-1.492]){
     front.box('honey',u,y+1.195,.101,1.792,2.387,.118,0x9a734b);
     front.box('honey',u,y+1.177,.168,1.669,2.291,.025,0x967251);
     front.box('rail',u+.64,y+1.07,.196,.072,.382,.047,0x9e9d96)
   }
   for(let z of [3.291,4.24,5.149,6.057,6.975,7.894,8.792]){
     for(let x of [.96,2.039,w-1.797])officeChair(k,x,y,z,x<w*.5?PI*.5:-PI*.5,'会议旁听席')
   }
   for(let x of [.96,2.039,w-1.797])k.collision(x,y+.414,6.035,.48,.828,6.092)
 }else{
   for(let [f,u] of [[left,d-4.317],[right,4.317]]){
     control.monitor(f,u,y+2.346,1.895,.221);
     f.box('seatBase',u,y+2.312,.181,.451,.296,.135,0x313435)
   }
   wallDrapes(k,right,.084,1.635,y,h-.429,1,0xb99d83,.127);
   wallDrapes(k,right,5.037,5.651,y,h-.429,1,0xc2ad94,.124);
   wallDrapes(k,right,d-1.318,d-.145,y,h-.426,1,0xbfa78c,.124);
   clock(k,left,d-2.946,y+2.607,.536,.171);
   k.box('honey',w-.751,y+.883,.736,1.006,1.761,.751,0x72543b,0,true);
   k.box('window',w-.751,y+1.189,1.118,.959,1.058,.029,0x6c9199);
   for(let j=0;j<4;j++)k.box('trim',w-.753,y+.758+j*.29,1.142,.932,.019,.041,0x89877f)
 }
 const exits=id===1?[[right,2.934],[right,17.666]]:full?[[right,1.396],[right,10.851]]:[[left,d-1.724]];
 const exitId=k.materials.sticker('way-out',214,71,(c,w,h)=>{
    c.fillStyle='#173734';c.fillRect(0,0,w,h);
    art.letters(c,'安全出口',w*.508,h*.356,32,w*.9,CN,'#73f4b3',700);
    art.letters(c,'E X I T',w*.508,h*.773,18,w*.72,CN,'#68e4a4',650)
 });
 for(let [f,u] of exits){
    const h0=y+(id===1?2.991:2.81);
    f.box('seatBase',u,h0,.225,.668,.242,.052,0x182626);
    f.side('sign',u-.311,u+.311,h0-.102,h0+.102,.254,0xf4ffff,exitId)
 }
 const indicator=k.axis(0,.32,w,.32);
 indicator.box('inside',x,y+h-.624,.195,.172,.196,.143,0xb7b6ad);
 indicator.box('seatBase',x,y+h-.618,.262,.111,.11,.034,0x373a3b);
 for(let i of [1,2])back.box('trim',x+(i===1?1:-1)*.517,y+1.617,.169,.183,.111,.076,0xf1ece7);
 if(!small){
   const at=x-p.monitor*.5-1.137,z=full?1.697:2.634;
   dais(k,at,y,z,{next:control.next});
   const f=k.axis(at-.55,z+.243,at+.55,z+.243);
   art.text(f,.552,y+1.118,.048,1.027,.13,'南方科技大学',0xefe6d1,{n:231,m:42,depth:.012,shadow:false});
   indoorBromeliads(k,x+p.monitor*.5+1.529,y,.994,.824,.583,false)
 }
}
function furniture(k,p,art,control,items){
 const {f:R,y,open,id,z,Z,width,n,chairs,top:color}=p;
 const x=R.w*.5,w=width*.5,right=x+w,left=x-w,t=y+.777,deep=Z-z;
 const edge=.869,small=id===3,full=id===2;
 function surface(a,b,c,d){
   const mx=mid(a,c),mz=mid(b,d);
   k.box('auburn',mx,t-.031,mz,c-a,.06,d-b,color);
   k.box('panel',mx,t-.088,mz,c-a-.044,.062,d-b-.044,k.tint(color,.611));
   k.collision(mx,mid(y,t),mz,c-a,.777,d-b);
   k.floor('shadow',a-.184,b-.149,c+.185,d+.186,y+.018,0x34291e,c-a+.369,d-b+.335,0,0)
 }
 if(open){
   surface(left,z,right,z+edge);
   for(let u of [left,right-edge])surface(u,z+edge+.005,u+edge,Z)
 }else{
   surface(left,z,right,Z);
   k.box('panel',x,y+.334,mid(z,Z),width-1.766,.667,deep-1.387,k.tint(color,.718));
   for(let q of [-1,1])k.box('inside',x+q*(w-edge),t+.001,mid(z,Z),.015,.005,deep-.053,0x574239);
   for(let u of [-1,1])k.box('inside',x,t+.002,mid(z,Z)+u*(deep*.5-.874),width-.083,.009,.013,0x523f30)
 }
 const zStart=z+(open?.931:.169),zStop=Z-.12,step=(zStop-zStart)/n;
 for(let s of [-1,1]){
   const a=x+s*w;
   for(let i=0;i<n;i++){
     const u=a+s*.357,v=zStart+step*(i+.5),ink=0x574039;
     officeChair(k,u,y,v,-s*PI*.5,'会议席');
     k.box('auburn',a-s*.234,y+.512,v,.032,.386,step-.014,k.tint(color,.796));
     if(i%2===0||i===n-1){
        k.box('seatBase',a-s*.435,y+.349,v-.196,.667,.682,.052,0x262a2b);
        k.box('trim',a-s*.423,y+.051,v-.195,.758,.053,.058,0x3c3e3d)
     }
     if(i%2===0)phones(k,a-s*.462,t,v-.072,s);
     if(i%3===0)tissue(k,a-s*.693,t+.003,v+.217);
     if(i%2===0||i%3===0)bottle(k,a-s*.27,t+.005,v+.321,true);
     if(i!==2&&i!==n-3&&(i%2===0||k.rnd()>.39)){
       pad(k,a-s*.198,t+.004,v-.031,0x394047,PI*s*.5+(k.rnd()-.5)*.269);
     }
     if(!small&&i%2===1)placard(k,a-s*.731,t+.003,v-.219,s);
     if(i%4===1){
       k.box('trim',a-s*.599,t+.004,v-.151,.183,.018,.068,0x927154);
       k.box('seatBase',a-s*.598,t+.016,v-.152,.134,.012,.041,0x211f1e)
     }
   }
   k.collision(a+s*.349,y+.407,mid(zStart,zStop),.482,.796,zStop-zStart-.301)
 }
 if(open){
   for(let i=0;i<4;i++){
     const u=x+(i-1.5)*.969;
     officeChair(k,u,y,z-.327,PI,'主持席');
     k.box('panel',u,y+.483,z+.482,.947,.369,.042,0x8c553a);
     k.box('seatBase',u,y+.316,z+.462,.097,.624,.274,0x28292a)
   }
   k.collision(x,y+.394,z-.34,4.091,.786,.462)
 }else{
   for(let i=0;i<chairs;i++){
     const xx=x+(i-(chairs-1)*.5)*.879;
     officeChair(k,xx,y,Z+.369,0,'会议席');
     k.box('seatBase',xx,t+.008,Z-.412,.159,.016,.119,0x352f2c);
     k.box('inside',xx,t+.017,Z-.415,.124,.009,.071,0x625845);
     if(i%2===1)pad(k,xx,t+.007,Z-.208,0x45372f)
   }
   k.collision(x,y+.404,Z+.354,chairs*.814,.807,.443)
 }
 const label=id===1?'校园空间':id===2?'山水与校园':'课堂与空间';
 items.book(k,right-.204,t+.003,zStart+step*2.464,-PI*.473,label,id===1?'#22564b':full?'#7d4631':'#244663','会议材料');
 items.tumbler(k,left+.27,t+.006,zStart+step*(n-2.47),full?0x444844:0x9cb7ba);
 const u=open?x:right-(full?.531:.471),v=open?z+edge-.235:Z-.316;
 k.box('seatBase',u,t+.026,v,.314,.052,.158,0x29292a);
 k.shape('inside','box',[u,t+.083,v-.011],[.235,.025,.143],0x474e51,0,.441);
 k.shape('inside','box',[u,t+.094,v-.007],[.222,.014,.124],0x455f70,0,.44);
 k.interact([u,t+.126,v],'切换 '+(id===1?'101':full?'201':'209')+' 会议演示',control.next,2.535);
 if(open)machine(k,x+.96,t+.026,z+.422,PI);
}
function details(k,art){
 const x=14.947,z=9.626;
 // Small soft-seating group and standing signs in the public lobby shown in the ground-floor plan.
 for(let [x,z,n] of [[15.431,8.335,4],[22.765,8.812,4],[13.335,33.034,3],[24.641,32.816,3]]){
   const h=Y1;
   k.beam('honey',[x,h+.398,z],[x,h+.46,z],.699,0x99704f,1,24);
   k.beam('seatBase',[x,h,z],[x,h+.411,z],.383,0x4a4946,.461,16);
   k.out.colliders.push({center:k.world(x,h+.219,z),cylinder:[.451,.687]});
   for(let i=0;i<n;i++){
     const a=i*TAU/n+.458,s=Math.sin(a),c=Math.cos(a),X=x-1.209*s,Z=z+1.209*c;
     guestChair(k,X,h,Z,a,'等候椅',0x8e857b);
     k.collision(X,h+.378,Z,.476,.759,.519,-a)
   }
 }
 for(let [x,z] of [[25.654,3.11],[10.09,12.563],[18.269,33.226],[49.923,43.196],[29.095,44.816]]){
    indoorBromeliads(k,x,Y1,z,.987,.671,false)
 }
 for(let y of [Y1,Y2,Y3]){
   const f=k.axis(10.018,3.769,18.093,3.769);
   f.box('trim',1.731,y+1.451,.002,1.844,2.426,.142,0x574032,true);
   f.box('panel',1.731,y+1.451,.097,1.793,2.382,.061,0x996b4f);
   art.plate(f,1.731,y+2.198,.144,1.478,.449,'办公楼   '+(levels.indexOf(y)+1)+'F','ADMINISTRATION',true,302,98);
   for(let [j,name,en] of [[0,'一层   101 会议室','MAIN LOBBY'],[1,'二层   201 · 209','MEETING ROOMS'],[2,'三层   研讨室','TERRACE']]){
     art.plate(f,1.731,y+1.694-.312*j,.135,1.472,.28,name,en,false,264,62)
   }
   const arrow=k.axis(15.702,17.687,15.702,12.632);
   if(y===Y1)art.plate(arrow,2.653,y+2.814,.004,2.746,.481,'←   电梯   ·   会议室   →','LIFT        MEETING  ROOMS',true,384,89)
 }
 const x3=22.061,z3=14.443;
 table(k,x3,Y3,z3,5.272,1.741,6,1,{wood:0x9f6841});
 machine(k,x3+.686,Y3+.764,z3-.648,PI);
 bottle(k,x3-.825,Y3+.764,z3+.679);
 k.box('hall',x3,Y3+3.823,z3,8.204,.241,7.029,0xe8e5dc);
 lampArray(k,[18.315,11.315,25.654,17.641],Y3+3.69,4,2,false);
 const f=k.axis(17.893,17.944,17.893,10.943);
 f.box('panel',3.532,Y3+1.826,.077,6.618,3.651,.141,0xb17c50);
 f.box('inside',3.514,Y3+1.733,.174,3.861,1.622,.085,0x28292c);
 f.box('inside',3.514,Y3+1.733,.221,3.81,1.575,.034,0x292f32)
}
export function meetingRooms(K,art,controls,items){
 for(let q of use){
   const k=oriented(K,q.f),{id,f,y,height}=q,ctrl=controls[id];
   group(k,f.label+' · 会场',[0,0,f.w,f.d],y,y+height,id===1?11.925:7.913,()=>{
     screenRoom(k,f,y,height,id,ctrl);
     walls(k,q,art,ctrl);
     furniture(k,q,art,ctrl,items)
   },2.157);
   const desc=id===1?'参照校方照片布置 U 形桌、顶挂投影和两侧挂钟，讲台和桌面可切换演示。':
     id===2?'按活动照片还原木格栅吊顶、两排皮椅和深色会议桌，侧方两道门通向环廊。':
     '凹槽吊顶、长桌与侧屏按会议照片布置，房间位于二层北翼的推定位置。';
   const pos=id===1?[f.w*.496,y+1.663,13.863]:id===2?[f.w*.492,y+1.654,11.447]:[f.w*.46,y+1.654,12.712];
   k.spawn(f.label,pos,[f.w*.5,y+(id===2?2.081:1.808),.318],desc,'室内')
 }
 const k=oriented(K,admin);
 group(k,'办公楼 · 会议间与候客席',[10.423,3.17,51.146,45.287],Y1,Y3+3.8,9.494,()=>details(k,art),2.3)
}
