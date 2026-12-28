// Representative construction-stage public exhibition. The two-storey gross area
// follows the municipal funding brief. Furniture, routes and samples are estimated.
import {PI,TAU,rand} from '../science/kit.js';
import {A,stairA,atrium,lift,wing,white,railGrey,amber,hazard,ink,teal} from './frame.js';
import {stripLight,rail} from './shellkit.js';
import {near,shadow} from './details.js';
import {delivered,paintPail,liftCart,scaffold,wetPaint,bench,trough} from './equipment.js';

const sand=0xd6c7b0,steel=0xb9beb9,navy=0x294351,walnut=0xad845d;
function display(k,f,u,h,panels,button='翻看项目介绍',scale=1){
 const {art,materials,under,T}=k;
 let pages=0,angle=0,current=0;
 const flip=new T.Group();flip.position.fromArray(f.at(u,h,.063));flip.name=button;
 const parent=new T.Group();parent.rotation.y=f.a;parent.position.copy(flip.position);flip.position.set(0,0,0);
 parent.add(flip);k.group.add(parent);
 const w=2.211*scale,d=.067*scale,H=1.491*scale;
 const opts=[['#235560','#d5eae8','#f3ba62'],['#e6e6dc','#253c40','#128078']];
 under(flip,()=>{
   k.box('trim',0,0,0,w,H,.044,0x45555b);
   for(let j=0;j<2;j++){
     const [title,en,blocks,feedback]=panels[j];
     const data=materials.sticker('annex.sides/'+title,596,398,(c,width,height)=>{
       const W=699,D=468;c.scale(width/W,height/D);
       const [bg,fg,accent]=opts[j];c.fillStyle=bg;c.fillRect(0,0,W,D);
       c.fillStyle=accent;c.fillRect(34,32,6,64);
       art.text(c,title,59,51,36,fg,529,600);
       art.text(c,en,60,84,15,accent,610,500,'Arial, sans-serif');
       art.text(c,'0'+(j+1),601,65,46,accent,82,400,'Georgia');
       c.globalAlpha=.32;c.fillStyle=fg;c.fillRect(34,123,624,2);c.globalAlpha=1;
       let y=149;
       for(let [i,[key,note]] of blocks.entries()){
         art.text(c,'0'+(i+1),39,y+16,17,accent,59,600,'Arial, sans-serif');
         art.text(c,key,83,y+16,26,fg,541,600);
         art.text(c,note,84,y+53,21,fg,545,400);
         y+=84
       }
       c.fillStyle=accent;c.fillRect(39,412,621,2);
       art.text(c,'南方科技大学   /   校本部医院建设展',40,436,17,fg,513,500);
       art.text(c,'双面展板   ↻',551,436,16,fg,107,600)
     });
     const s=j?-1:1;
     k.face('sign',[-s*(w/2-.022),.021-H/2,s*.024],[s*(w/2-.022),.021-H/2,s*.024],
        [s*(w/2-.022),H/2-.021,s*.024],[-s*(w/2-.022),H/2-.021,s*.024],white,data)
   }
 });
 for(let s of [-1,1]){
   f.box('trim',u+s*(w/2+.066),h,.053,.068,H+.66,.067,navy);
   f.box('rail',u+s*(w/2+.033),h,.053,.16,.084,.07,steel);
   f.box('trim',u,h+s*(H/2+.125),.064,w+.176,.049,.056,steel);
 }
 f.solid(u,h,0,w+.211,H+.574,.145);
 const old=k.models;
 k.models=(dt,t,x,y,z,n)=>{
   old?.(dt,t,x,y,z,n);
   parent.visible=Math.hypot(x-parent.position.x,z-parent.position.z)<36&&Math.abs(y-h)<5.3;
   if(parent.visible){angle+=(pages*PI-angle)*(1-Math.exp(-dt*6.43));flip.rotation.y=angle}
 };
 for(let s of [1,-1])k.interact(f.at(u,h,s*.158),button,()=>{
   current=1-current;pages++;return panels[current][3]
 },2.645)
}
function counter(k){
 const {box,axis,beam,art,F,doors,items}=k;
 const y=A[0],f=axis(27.866,-19.255,27.866,-14.612);
 const w=f.L;
 f.box('trim',w/2,y+.074,-.087,w-.193,.148,.652,ink,true);
 f.box('woodBoard',w/2,y+.625,-.06,w-.076,1.012,.724,walnut,true);
 f.box('tread',w/2,y+1.094,-.062,w,.084,.81,0xe2e4db,true);
 f.box('inside',w/2,y+.151,.308,w-.149,.051,.031,navy);
 f.box('glow',w/2,y+1.033,.309,w-.142,.014,.013,0xfff2de);
 for(let i=0;i<43;i++)f.box('woodBoard',.106+(w-.21)*i/42,y+.584,.314,.045,.809,.04,0x87613d);
 art.place(f,1.843,y+.643,1.992,.452,'施工展示咨询','CONSTRUCTION EXHIBIT',0,.368);
 box('woodBoard',28.681,y+.753,-16.941,.841,.056,w-.23,0xceac82,0,true);
 for(let z of [-18.914,-16.961,-14.996])box('inside',28.612,y+.352,z,.846,.714,.114,sand,0,true);
 for(let z of [-17.819,-15.944]){
   F.chair(29.589,y,z,-PI/2,'展示咨询台座椅');
   F.monitor(28.476,y+.781,z,PI/2);
   F.paperwork(28.812,y+.781,z+.561,PI/2,sand)
 }
 const a=y+1.137;
 items.binder(27.776,a,-15.573,-PI/2,'附楼简介','#905535');
 items.hat(27.812,a,-18.36,.665,0xe8e5db);
 F.paperwork(27.941,a,-16.633,-1.371,teal);
 let screen=axis(30.704,-19.2,30.704,-14.661);
 screen.box('lintel',2.286,y+1.638,0,4.736,3.281,.152,0xdee1d9,true);
 screen.box('woodBoard',2.286,y+1.78,.092,4.621,2.728,.08,0xc79b70);
 screen.box('trim',2.286,y+.168,.079,4.653,.319,.086,0x63574c);
 for(let u=.103;u<4.36;u+=.582)screen.box('trim',u,y+1.78,.135,.011,2.705,.013,0x7e5d42);
 art.place(screen,2.187,y+2.242,3.321,.743,'校本部医院建设展','SUSTECH   /   CAMPUS HOSPITAL',0,.174);
 for(let z of [-19.316,-13.982])doors.consolePlant(30.456,z,1.951,y,1.125);
 shadow(k,28.233,y,-16.933,1.794,5.32);
 for(let x of [13.77,19.198])bench(k,x,y,-10.438,x<17?5:4);
 for(let z of [-12.583,-10.438])bench(k,31.042,y,z,5);
 box('carpet',22.211,y+.009,-9.63,3.772,.018,1.756,0x425754);
 for(let i=0;i<32;i++)box('inside',22.211,y+.021,-10.428+i*.051,3.689,.005,.013,0x586964);
 for(let x of [19.576,24.846])doors.consolePlant(x,-9.47,1.565,y,.99);
 for(let x of [19.246,25.211]){
   for(let j=0;j<3;j++){
     let z=-11.33-j*1.393;
     beam('rail',[x,y,z],[x,y+.053,z],.154,ink,.79,16);
     beam('rail',[x,y+.019,z],[x,y+.899,z],.034,steel);
     beam('trim',[x,y+.854,z],[x,y+.978,z],.048,teal);
     if(j>0)box('inside',x,y+.927,z+.6965,.018,.072,1.393,teal);
   }
   k.collision(x,y+.466,-12.723,.177,.937,3.013);
 }
}
function island(k){
 const {box,beam,shape}=k;
 const y=A[0],x=22.211,z=-24.69,r=1.76,rng=rand(64);
 for(let [a,b,c,d] of [[.03,1.714,.06,ink],[.242,r,.393,0xbdb7a6],[.397,1.806,.073,sand],[.44,1.649,.032,0x504336]]){
   beam(a>.43?'soil':'chip',[x,y+a-c/2,z],[x,y+a+c/2,z],b,d,1,40)
 }
 for(let i=0;i<16;i++){
   let a=i*TAU/16;
   k.collision(x+Math.sin(a)*(r-.146),y+.211,z+Math.cos(a)*(r-.146),.714,.451,.307,a)
 }
 for(let i=0;i<121;i++){
   const a=TAU*rng(),d=Math.sqrt(rng())*1.488,b=.078+rng()*.131,t=1.21+rng()*.616;
   let p=[x+Math.sin(a)*d,y+.477,z+Math.cos(a)*d];
   if(i%3===0)shape('chip','shrub',p,[.263,b,.215],k.pick([0x988774,0x665d50,0xbdb4a5]),a);
   else{
     for(let j=0;j<4;j++){
       let q=a+TAU*j/4;
       shape('leaf','shrub',[p[0]+Math.cos(q)*.076,p[1]+b*.731,p[2]-Math.sin(q)*.076],
          [.092,b*t+.116,.085],k.pick([0x719443,0x486831,0x9eac63,0x7e983d]),q,.411*rng(),-.751)
     }
   }
 }
 for(let s of [-1,1]){
   shape('tread','shrub',[x+s*.632,y+.786,z+s*.238],[1.127,.823,.807],s>0?0x727578:0x91897d,.43,s*.237,.572);
 }
 let t=[x-.104,y+.43,z-.093];
 for(let i=0;i<4;i++){
   let a=i*2.23,dx=Math.cos(a),dz=Math.sin(a),q=[x+dx*.321,y+2.183+rng(),z+dz*.328];
   beam('bark',t,q,.093,0x735c43,.476);
   for(let j=0;j<5;j++){
      let angle=a+j*.781,b=[q[0]+Math.cos(angle)*.911,q[1]+.411+.638*rng(),q[2]+Math.sin(angle)*.943];
      beam('bark',q,b,.038,0x745935,.21);
      for(let m=0;m<8;m++){
        let h=.317+.666*rng(),c=TAU*rng();
        shape('leaf','shrub',[b[0]+Math.cos(c)*.446,b[1]+.45*rng(),b[2]+Math.sin(c)*.448],
          [h,.539,h*.747],k.pick([0x477034,0x607a38,0x738f46,0x365f2c,0x496634]),angle,.231*rng(),.461*rng())
      }
   }
 }
 shadow(k,x,y,z,5.571,5.571);
}
function projectInfo(k){
 const y=A[0],f=k.axis(16.973,-32.262,26.981,-32.262);
 for(let u of [.725,4.329,6.012,9.151]){
   f.box('trim',u,y+1.337,0,.076,2.674,.087,steel);
   f.box('trim',u,y+.048,0,.133,.095,.822,ink)
 }
 display(k,f,2.531,y+1.441,[
   ['校本部医院','CAMPUS HOSPITAL',[
      ['东西两区','两侧的主体建筑均为地上五层。'],
      ['西侧独立附楼','项目表列出地上两层的独立感染楼。'],
      ['方案展示','参观施工阶段的楼板、幕墙和装修样板。']
    ],'校本部医院分为东西两区。这栋附楼按两层方案估建。'],
   ['一千六百九十八平方米','ANNEX   /   DESIGN BRIEF',[
      ['两层独立附楼','设计建筑面积约 1,698 平方米。'],
      ['采光庭院','模拟天光穿过屋顶和楼板进入公共空间。'],
      ['资料来源','深圳市 2024 年专项债券信息披露表。']
    ],'项目表记载独立感染楼为地上两层，建筑面积 1,698 平方米。']
 ],'翻看医院建设展板',1.31);
 display(k,f,7.578,y+1.441,[
   ['幕墙与立面','FACADE   /   EXHIBIT',[
     ['圆角转折','短跨玻璃和铝板沿圆角分段。'],
     ['首层','通高玻璃和木纹雨棚形成入口。'],
     ['施工阶段示意','北侧保留尚未安装玻璃的区段。']
   ],'首层的玻璃框架沿圆角转折。'],
   ['室内装修样板','FIT-OUT   /   EXHIBIT',[
     ['公共走廊','上二楼，沿内庭向东走到材料样板段。'],
     ['吊顶和收边','比较裸露管线与成品顶板的层次。'],
     ['面层','现场预览木色、金属和粗细不同的石材。']
   ],'装修样板位于二层的内庭东侧。']
 ],'翻看幕墙和装修说明',1.31);
 for(let x of [11.731,30.773])bench(k,x,y,-30.364,4,PI);
 for(let x of [12.17,29.223])trough(k,x,y,-33.631,2.179,.697);
}
function supplies(k,y,upper){
 const {box,art,axis,beam}=k;
 let f=axis(10.468,-34.804,16.402,-34.804);
 for(let u of [0,2.951,5.813]){
   f.box('trim',u,y+1.566,0,.076,3.135,.079,steel);
   f.box('trim',u,y+1.566,-.84,.074,3.135,.078,steel)
 }
 for(let q=0;q<3;q++){
   let h=y+.321+1.076*q;
   f.box('woodBoard',2.904,h,-.433,5.916,.068,.946,0xa68960);
   f.box('trim',2.904,h-.073,.016,5.915,.109,.067,hazard);
   for(let i=0;i<7;i++){
     let u=.439+i*.775;
     let tall=k.pick([.338,.613,.466,.274]);
     if(i===5&&q===1)continue;
     f.box('woodBoard',u,h+.039+tall*.5,-.45,.636,tall,.732,0xbaa37e);
     f.box('inside',u,h+.04+tall*.5,-.066,.221,.119,.012,0xf4e9d6);
     for(let j=0;j<3;j++)f.box('trim',u-.013,h+.07+tall*.5-j*.031,-.057,.129,.009,.004,ink);
     f.box('trim',u-.194,h+.042+tall*.5,-.457,.063,tall+.011,.744,0xae8762)
   }
 }
 f.solid(2.914,y+1.558,-.418,5.914,3.196,.984);
 art.place(f,2.881,y+2.401,1.96,.321,'材料样品','MATERIALS',3,.111);
 for(let i=0;i<3;i++)delivered(k,19.391+i*3.026,y,-36.746,6+(i%3)*4,0,i===0);
 let h=delivered(k,upper?35.657:32.791,y,-29.552,7,PI/2,true);
 for(let i=0;i<3;i++)paintPail(k,upper?35.648:32.782,h,-29.997+i*.434,i===1?hazard:teal);
 scaffold(k,8.936,y,-28.24,PI/2,2.126);
 if(!upper){
   scaffold(k,34.702,y,-22.969,PI/2);
   liftCart(k,31.993,y,-24.805,.121);
   wetPaint(k,29.257,y,-22.513,.311);
   for(let j=0;j<3;j++)delivered(k,34.762,y,-14.966-j*1.538,7+j*2)
 }else{
   liftCart(k,18.174,y,-30.351,-.044);
   scaffold(k,34.631,y,-14.971,PI/2,1.784);
   wetPaint(k,33.023,y,-12.881,.138);
   for(let i=0;i<3;i++)delivered(k,29.782,y,-14.619-i*1.464,6+i*2);
   for(let x of [13.714,19.543,25.18,31.401])delivered(k,x,y,-10.711,12);
   bench(k,18.313,y,-13.352,4);
 }
}
function sample(k){
 const y=A[1],top=A[2]-.256;
 const {box,axis,doors,art,beam}=k;
 const x=29.67,N=-30.841,S=-18.763;
 const plane=axis(x,N,x,S),mid=-23.32-N,w=2.124;
 const over=doors.pair(plane,mid,w,'装修样板间',false,y,1);
 for(let [a,b] of [[0,mid-w*.5],[mid+w*.5,plane.L]]){
   const total=b-a,n=Math.ceil(total/1.726),u=(a+b)/2;
   for(let t=0;t<n;t++){
     let l=a+t*total/n,r=a+(t+1)*total/n;
     plane.side('window',l,r,y+.353,y+2.658,0,0xafcecf);
     plane.box('trim',l,y+1.42,0,.058,2.401,.133,ink)
   }
   plane.box('trim',u,y+.184,0,total,.37,.152,0x8c958f);
   plane.box('trim',u,y+.931,0,total,.152,.068,teal);
   plane.box('trim',u,y+.807,0,total,.048,.082,teal);
   plane.solid(u,y+1.321,0,total,2.654,.115)
 }
 plane.box('plaster',plane.L*.5,(top+over)/2,0,plane.L,top-over,.159,0xe0dfd6);
 art.place(plane,mid,y+3.079,2.509,.442,'装修样板段','FIT-OUT   /   MOCK-UP',2,.107);
 for(let v of [S,N]){
   const f=axis(x,v,36.902,v);
   let h=top-y;
   f.box('plaster',f.L*.5,y+h*.5,0,f.L,h,.138,white,true);
   f.box('trim',f.L*.5,y+.127,0,f.L,.253,.152,0x77807d);
   f.box('trim',f.L*.5,y+.931,0,f.L,.164,.18,teal);
   f.box('trim',f.L*.5,y+.821,0,f.L,.042,.175,teal);
 }
 const samples=[['tread',0xc5b5a5,'防滑石面'],['topping',0x9fa3a0,'水泥找平'],['woodBoard',walnut,'木色饰板'],
    ['lintel',0xeae8df,'粉末喷涂'],['siding',0x608284,'压型钢板'],['chip',0xaca791,'骨料面层']];
 const f=axis(30.08,N,36.967,N);
 for(let i=0;i<samples.length;i++){
   let [mat,c,title]=samples[i],u=(i+.5)*1.086+.111;
   f.box('trim',u,y+1.72,.132,1.024,1.773,.111,ink);
   f.box(mat,u,y+1.722,.219,.971,1.697,.071,c);
   art.place(f,u,y+.674,.808,.148,title,'',4,.16)
 }
 for(let i=0;i<2;i++)box('trim',31.0+i*4.638,y+3.003,-30.175,.021,.322,.024,steel);
 box('trim',33.325,y+2.841,-30.175,5.41,.048,.053,0x3c4244);
 for(let i=0;i<6;i++){
    let x=30.734+i*1.086;
    let p=[x,y+2.718,-30.179],d=[x,y+2.619,-30.278];
    box('trim',x,y+2.779,-30.185,.033,.128,.042,0x3c454b);
    beam('trim',p,d,.054,0x2a3133,1,12);
    beam('strip',d,[x,y+2.614,-30.283],.044,0xfff0d4,1,12)
 }
 const h=y+3.164;
 box('plaster',33.202,h+.047,-24.863,7.046,.117,11.952,0xf0ede2);
 k.floor('marble',29.738,N+.075,36.923,S-.077,y+.011,0xe0dfd4,.86);
 for(let j=0;j<=12;j++){
   let v=-30.771+j*.987;
   box('trim',33.213,h-.017,v,7.079,.012,.019,0xa8b1ae)
 }
 for(let j=0;j<=9;j++){
   let x=29.753+j*.774;
   box('trim',x,h-.019,-24.832,.019,.014,11.926,0xa8b1ae)
 }
 for(let x of [31.732,34.828])for(let z of [-29.302,-26.339,-23.373,-20.416]){
   box('trim',x,h-.033,z,.64,.052,.64,0xa4adb0);
   box('glow',x,h-.066,z,.599,.018,.599,0xfff8e9)
 }
 for(let z of [-26.45,-21.687]){
   box('trim',33.197,h-.069,z,.752,.058,.587,0x797d7b);
   for(let i=0;i<11;i++)box('trim',33.197,h-.102,z+(i-5)*.051,.73,.012,.027,0xb6bbb4)
 }
 bench(k,32.658,y+.013,-19.67,5);
 doors.consolePlant(30.462,-19.661,1.912,y+.012,.948);
 k.art.place(axis(36.517,S,30.293,S),3.251,y+1.942,2.928,.483,'成品保护区','FINISHED WORK',0,.197);
 k.spawn('医院附楼 · 装修样板',[32.118,y+1.681,-24.762],[33.713,y+1.53,-30.622],
   '这里展示六种模拟建筑饰面。室内陈设按施工阶段估建。','室内')
}
function settingOut(k,j){
 const y=A[j]+.009;
 const dark=0x847e75;
 // A faint saw-cut grid on rough cast floors. Leave the lightwell aperture and
 // stair opening clear, with an unfinished perimeter on the exercise sample.
 const rects=[[7.712,-16.185,34.083,-8.706],[18.551,-20.487,25.787,-16.187],
    [9.563,-36.448,29.39,-27.391],[18.718,-38.675,27.097,-36.453]];
 for(let [x,z,X,Z] of rects){
    for(let u=x+2.553;u<X;u+=3.142)k.floor('trim',u,z,u+.009,Z,y,dark);
    for(let v=z+2.083;v<Z;v+=3.248)k.floor('trim',x,v,X,v+.009,y+.001,dark)
 }
 for(let x of [17.421,18.184,26.174,26.678]){
   k.floor('inside',x,-29.531,x+.033,-17.488,y+.007,0xc5a154);
   if(x>26){
     for(let i=0;i<7;i++)k.floor('inside',x-.133,-29.525+i*1.877,x+.117,-29.47+i*1.877,y+.009,0xd2ba7a)
   }
 }
 for(let u of [18.443,25.829])k.floor('inside',u,-31.008,u+.049,-28.311,y+.005,0xb79038)
}
function services(k,j){
 settingOut(k,j);
 const lo=A[j],hi=A[j+1],y=hi-1.092,shu=0x737e7e,al=0xbfc7c5;
 for(let [x,z,X,Z] of [[10.888,-14.198,34.59,-14.198],[18.283,-30.796,29.207,-30.796],
    [28.45,-34.471,28.45,-13.746],[9.91,-32.794,9.91,-25.272],[11.575,-28.847,17.6,-28.847]]){
   const f=k.axis(x,z,X,Z);
   const turn=x===X?.311:0,h=y-turn;
   f.box('trim',f.L/2,h,0,f.L,.331,.651,al);
   for(let u=.188;u<f.L;u+=1.421){
     f.box('trim',u,h,0,.044,.352,.689,0x9ea3a1);
     f.box('trim',u,h-.207,0,.046,.038,.78,shu);
     for(let s of [-1,1])f.box('trim',u,(h+hi)/2-.244,.382*s,.013,hi-h-.06,.014,shu)
   }
   for(let m=0;m<3;m++){
     let v=.551+m*.206,r=m===0?.078:m===1?.046:.036,col=m===0?0x9f4a3b:m===1?0x457369:shu;
     k.beam('trim',f.at(0,h,v),f.at(f.L,h,v),r,col,1,10);
     for(let u=.691;u<f.L-.02;u+=2.434)k.beam('trim',f.at(u,h,v),f.at(u+.06,h,v),r+.012,al,1,10)
   }
 }
 for(let [z,min,max,step] of [[-10.166,12,35,4.012],[-16.541,11.819,36,4.019],[-23.573,17.629,36,4.517],
     [-28.717,12.127,34.3,4.033],[-33.561,11.519,35,4.493],[-37.478,12.319,31,5.044]]){
    for(let x=min;x<max;x+=step){
      if(z===-23.573&&x>18.59&&x<25.951||j&&x>29&&z<-18.49&&z>-31.79)continue;
      stripLight(k,x,y-.454,z,1.339);
      for(let s of [-1,1])k.box('trim',x+s*.581,hi-.939,z,.012,1.282,.011,steel)
    }
 }
 for(let [x,z,name] of [[15.912,-13.28,'楼梯   ↑   电梯'],[22.162,-18.246,'←   楼梯     内庭   ↑'],[26.174,-13.561,j?'装修样板   ↑':'建设展览   ↑']]){
    const yy=lo+2.873;
    k.art.place(k.axis(x-1,z,x+1,z),1,yy,2.021,.336,name,'',j?0:2,.02);
    for(let s of [-1,1])k.box('trim',x+s*.661,(yy+hi)/2-.026,z,.016,hi-yy-.266,.016,steel)
 }
 for(let x of [11.819,19.857,31.914])k.pole(x,y-.642,-16.541,19.746,9.693);
 if(!j){
   // Narrow adjustable lights on the exhibit rail illuminate the actual boards.
   for(let [x,z,tx,tz] of [[19.504,-30.832,19.504,-32.027],[24.551,-30.832,24.551,-32.027],
       [26.241,-17.428,27.788,-17.397]]){
      const aim=[tx,lo+1.48,tz],back=[x,y-.185,z];
      const r=Math.hypot(...back.map((v,i)=>aim[i]-v));
      const at=d=>back.map((v,i)=>v+(aim[i]-v)*d/r);
      k.beam('trim',[x,hi-.151,z],back,.029,0x6c6862);
      k.beam('trim',back,at(.246),.089,0x383836,1.282,16);
      k.beam('glow',at(.246),at(.258),.092,0xfff5e2,1,16);
      k.pole(...at(.394),17.842,6.991,0xfff2de,aim,.732,.929,true)
   }
 }
 k.pole(20.193,y-.642,-28.717,22.808,10.299)
}
function roof(k){
 const y=A[2],{box,beam,rail,art}=k;
 // Lightweight corrugated cover over the returning flight, open to the south.
 box('siding',11.393,y+2.721,-21.777,4.593,.204,7.252,0x97a4a9);
 box('trim',11.416,y+2.526,-18.289,4.628,.206,.155,ink);
 for(let x of [9.315,13.475]){
    for(let z of [-18.428,-21.521,-25.057])box('trim',x,y+1.362,z,.084,2.728,.082,ink,0,true);
    box('wrap',x,y+1.639,-21.781,.033,1.793,6.626,0x548977);
    box('trim',x,y+2.542,-21.761,.078,.139,6.811,ink)
 }
 box('siding',11.428,y+1.317,-25.073,4.282,2.624,.129,steel,0,true);
 stripLight(k,11.484,y+2.462,-21.673,1.656);
 k.pole(11.46,y+2.095,-19.872,17.261,8.19);
 art.place(k.axis(9.397,-18.118,13.397,-18.118),2,y+2.577,1.469,.343,'屋面楼梯','ROOF',3,.042);
 for(let x of [15.031,18.312,21.531]){
   const z=-34.473;
   box('raw',x,y+.184,z,2.287,.368,1.929,0xb1ada3,0,true);
   box('lintel',x,y+1.084,z,2.077,1.455,1.76,0xe0dcd1,0,true);
   for(let s of [-1,1]){
     let d=z+s*.88;
     box('trim',x,y+1.159,d,1.849,1.154,.018,0x535d5c);
     for(let j=0;j<12;j++)box('trim',x,y+.653+j*.093,d+s*.044,1.853,.028,.084,0x97a09c)
   }
   beam('rail',[x,y+1.799,z],[x,y+1.91,z],.664,0xced2cc,1,20);
   beam('trim',[x,y+1.909,z],[x,y+1.918,z],.608,0x464f4d,1,20);
   for(let j=0;j<9;j++){
     let v=(j-4)*.082;
     box('trim',x,y+1.924,z+v,2*Math.sqrt(.36-v*v),.017,.023,0xc4c0b7)
   }
   shadow(k,x,y,z,3.463,3.23)
 }
 for(let x of [29.342,33.537])delivered(k,x,y,-27.231,x>32?7:11,PI/2);
 for(let z of [-30.721,-22.946,-15.155]){
   beam('rail',[35.329,y,z],[35.329,y+1.129,z],.119,steel,1,12);
   beam('trim',[35.329,y+1.056,z],[35.329,y+1.181,z],.191,0x767f80,.861,12);
   k.collision(35.329,y+.583,z,.275,1.166,.275)
 }
 wetPaint(k,26.862,y,-21.25,.55);
}
export function interiorA(k){
 const y=A[0];
 near(k,'医院附楼 · 施工展示',[7.4,-39.43,37.3,-8.4],y,A[1],51,()=>{
    counter(k);island(k);projectInfo(k);supplies(k,y,false);services(k,0)
 });
 k.spawn('医院附楼 · 建设展览',[18.991,y+1.648,-29.313],[20.256,y+1.393,-32.312],
    '可以翻看双面展板。项目规模来自公开建设资料，展览设计为情景模拟。','室内');
 k.spawn('医院附楼 · 展示咨询台',[24.497,y+1.653,-16.627],[28.068,y+1.211,-16.967],
    '可拾取模型安全帽和展览手册，窗边设有休息座位。','室内');
 near(k,'医院附楼 · 样板段',[7.4,-39.43,37.3,-8.4],A[1],A[2],49,()=>{
    sample(k);supplies(k,A[1],true);services(k,1)
 });
 k.roofDetail=k.zone('医院附楼 · 施工屋面',21.776,-23.876,1436,()=>roof(k));
}
