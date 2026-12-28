import {entranceFlight} from './finishStair.js';
import {handbasin} from './wash.js';
// 野趣厅. The opening follows OSM 1470172099. The mezzanine stair, dark
// stringer, glass guard, timber fins and two-height counter follow the 2023
// entrance-station perspective. Internal dimensions are fitted to that image.
import {wideBeam} from './course.js';
import {hall,panel,foldedRoof,grille,column,downlight,label,seats,ink,zinc,pale} from './pavilion.js';
import {TAU} from '../science/kit.js';

const landing=2.882,topX=8.427,baseX=13.985;
const trim=0x654537;
function gallery(k,h,Y){
 const {p,box,block,ax,coll}=h;
 const lo=7.716,hi=9.617,N=17;
 const deck=[[2.043,1.716],[2.027,8.927],[3.681,11.803],[topX,11.803],[topX,1.716]];
 panel(k,h,deck,landing,.221,['oak',0xc69974],['terracotta',0x635046],['terracotta',0x684e3a]);
 // The glazing facing the large double-height foyer has a clear stair opening.
 function glass(u,v,s,t){
    const f=ax(u,v,s,t),L=f.L,n=Math.ceil(L/1.21),y=h.g+landing;
    for(let i=0;i<n;i++){
       f.side('clear',L*i/n+.013,L*(i+1)/n-.013,y+.043,y+1.114,0,0xadcacd);
       f.box('terracotta',L*i/n,y+.566,0,.032,1.136,.047,trim)
    }
    f.box('terracotta',L,y+.577,0,.043,1.159,.053,trim);
    f.box('terracotta',L/2,y+1.122,0,L,.054,.066,0x613e2c);
    f.box('web',L/2,y+.096,0,L,.167,.064,0x554237);
    f.solid(L/2,y+.554,0,L,1.113,.079)
 }
 glass(topX,11.76,topX,hi-.016);
 glass(topX,lo+.02,topX,1.736);
 glass(8.434,1.749,2.074,1.749);
 glass(2.074,1.711,2.074,8.902);
 glass(2.074,8.902,3.714,11.743);
 glass(3.714,11.743,topX,11.743);
 seats(k,h,3.632,2.221,6.704,2.221,landing,1);
 seats(k,h,3.184,7.814,3.184,4.889,landing,1);
 for(let [u,v]of [[4.22,3.294],[6.52,6.638],[5.56,9.851]]){
    downlight(k,h,u,v,Y(u,v)-.541,8.5,4.07)
 }
 entranceFlight(k,h,{baseX,topX,landing,lo,hi,N});
 // Timber-lined foyer with the slot of glazing above a dark lintel.
 block('upright',6.532,7.31,8.365,7.534,0,landing-.223,0xc19263,true);
 block('upright',8.261,7.511,8.397,9.198,0,landing-.217,0xd2ae85,true);
 box('satin',8.396,10.688,landing-.129,.171,2.162,.231,0x5b3829);
 const v=7.449,a=8.351,b=15.653;
 block('acoustic',a,v-.09,b,v+.072,0,3.489,0x493f33,true);
 block('web',a,v-.15,b,v+.153,0,.653,0x42352c);
 block('satin',a,v-.146,b,v+.19,3.197,3.721,0x4f4c4d);
 for(let j=0;j<7;j++)box('rivets',(a+b)*.5,v+.194,3.208+j*.011,b-a,.005,.004,0x544c41);
 let count=108;
 for(let i=0;i<count;i++){
    const u=a+(i+.5)*(b-a)/count;
    box('upright',u,v+.156,1.922,.055,.094,2.536,k.pick([0xd8b28e,0xe8c8a6,0xe2c299]));
    box('upright',u,v-.126,1.911,.055,.061,2.516,0xc6996f)
 }
 for(let j=0;j<8;j++){
    let l=a+j*(b-a)/8,r=a+(j+1)*(b-a)/8;
    k.face('clear',p(l,v,3.691),p(r,v,3.691),p(r,v,Y(r,v)-.375),p(l,v,Y(l,v)-.375),0xb9ced1);
    box('upright',l,v,(Y(l,v)+3.313)*.5,.071,.111,Y(l,v)-4.063,0x936d4c)
 }
 coll(a,v-.046,b,v+.046,3.68,Y(a,v)-.291);
 // Low skirt of the mezzanine and the open area around the service counter.
 block('upright',5.142,9.048,5.329,13.935,0,Y(5.2,13.8)-.373,0xdbba94,true);
 block('aggregate',5.318,9.017,5.391,13.934,0,.871,0xc6bca7);
 block('upright',5.162,9.131,8.48,9.266,0,landing-.182,0xe0c39d,true);
 block('aggregate',5.271,9.213,8.41,9.292,0,.894,0xc9bba7);
 for(let j=0;j<4;j++){
    box('satin',5.391,10.715,1.246+.277*j,.136,1.862,.028,0x674328);
    box('satin',5.451,10.715,1.238+.277*j,.026,1.86,.036,0x815431)
 }
 box('satin',5.399,11.543,.036,.031,4.624,.072,0x594538);
 box('satin',6.825,9.303,.036,3.153,.036,.072,0x594538);
 for(let i=0;i<4;i++)box('joints',5.393,10.118+1.166*i,.428,.006,.003,.851,0x6a6861);
 for(let i=0;i<3;i++)box('joints',6.271+.97*i,9.293,.428,.003,.005,.851,0x6a6861);
 // A shadow gap seals the soffit to the side wall, with pale oak panels
 // leading to the outdoor timber screen.
 block('upright',5.193,14.683,10.848,14.763,.03,2.72,0xe0c7aa);
 for(let i=0;i<10;i++){
    const x=5.72+i*.542;
    box('joints',x,14.68,1.486,.004,.004,2.431,0xb59162);
    box('oak',x,14.651,2.682,.512,.041,.044,0xc59161)
 }
 box('aggregate',8.039,14.661,.485,5.662,.034,.968,0xc7b7a3);
 coll(5.278,14.641,10.804,14.773,-.09,2.714);
 for(let i=0;i<5;i++){
   const x=8.471+i*1.427;
   box('joints',x,11.651,.001,.003,4.108,.002,0x756e61)
 }
 for(let j=0;j<5;j++)
    box('joints',10.457,9.984+j*.851,.001,9.671,.003,.002,0x76695b);
 for(let v of [10.01,11.041])downlight(k,h,7.217,v,landing-.244,5.717,3.861,true);
 const route=[p(15.63,8.604),p(14.831,8.604),p(baseX+.403,8.649)];
 for(let d=0;d<6;d++){
    const t=(d+1)/6;
    let u=baseX-(baseX-topX)*t+.402*Math.max(0,1-t*N/5.5);
    route.push(p(u,8.649,landing*t+.024))
 }
 route.push(p(7.32,8.649,landing),p(6.612,7.162,landing),p(6.557,5.119,landing));
 k.out.samples.mezzanine=route;
 k.spawn('野趣厅夹层',p(4.687,6.531,landing+1.65),p(8.387,8.408,landing+1.396),'木梁下的休息区，沿窗边楼梯回到入口。','公园')
}

function cubicle(k,h){
 const {p,box,block,ax}=h,lo=1.758,hi=7.416,u=6.681,m=4.537,w=1.182;
 const c=0xeee5d6,zinc=0x929690;
 block('upright',1.827,lo,u,lo+.16,0,landing-.21,0xb08963,true);
 block('upright',1.827,hi-.16,u,hi,0,landing-.21,0xb08963,true);
 block('upright',1.827,lo,2.023,hi,0,landing-.21,0xb28b68,true);
 for(let [l,r]of [[lo,m-w/2],[m+w/2,hi]])block('upright',u-.184,l,u,r,0,landing-.21,0xc18f61,true);
 block('upright',u-.184,m-w/2,u,m+w/2,2.266,landing-.207,0xb38156,true);
 block('pearl',2.04,lo+.143,u-.165,lo+.17,0,2.496,c);
 block('pearl',2.04,hi-.17,u-.165,hi-.143,0,2.496,c);
 block('pearl',2.02,lo+.1,2.055,hi-.1,0,2.496,c);
 for(let i=0;i<6;i++){
   const h=.3*(i+1);
   box('joints',2.058,4.591,h,.008,5.338,.003,0xbab3a5);
   for(let v of [lo+.173,hi-.173])box('joints',4.259,v,h,4.364,.006,.003,0xbdb4a4)
 }
 block('aggregate',1.975,lo+.05,u-.12,hi-.09,2.502,2.639,0xece3d7,true);
 for(let j=0;j<10;j++){
    let v=lo+.144+j*.594;
    box('joints',4.26,v,.002,4.39,.003,.005,0x766b60);
    if(j<8)box('joints',2.058+j*.6,4.567,.002,.003,5.268,.005,0x766b60)
 }
 for(let v of [3.23,5.875])downlight(k,h,4.229,v,2.495,5.832,4.68,true,0xffeddd);
 const a=ax(u,m+w/2,u,m-w/2),d=2.211;
 for(let j of [-1,1])a.box('web',w/2+j*(w*.5+.025),h.g+1.116,.002,.075,2.241,.217,0x69513a);
 a.box('web',w*.5,h.g+2.231,.004,w+.116,.079,.211,0x69513a);
 const pivot=h.pivot(u-.029,m+w/2-.018,.019,a.a);pivot.name='野趣厅 · 无障碍洗手间门';
 k.under(pivot,()=>{
    const width=w-.053;
    k.box('upright',width*.5,d/2,0,width,d,.062,0xb17e4f);
    for(let s of [-1,1]){
       k.box('terracotta',width*.5,.105,s*.033,width-.056,.189,.015,0x716457);
       k.box('rivets',width*.823,1.044,s*.061,.115,.213,.048,0xbcb9af);
       k.box('rivets',width*.782,1.075,s*.109,.196,.022,.044,zinc);
       k.box('upright',width*.5,1.54,s*.032,width-.176,.84,.017,0xb98a5e)
    }
 });
 k.out.doors.push({pivot,label:'无障碍卫生间',angle:1.536,size:[w-.047,d,.088],offset:[(w-.053)*.5,d*.5,0]});
 k.print('access',a,w*.5,h.g+2.458,.839,.231,.024);
 const b=ax(u+.018,6.938,u+.018,5.316);
 b.box('terracotta',b.L/2,h.g+1.511,.01,1.058,.354,.046,0x625039);
 k.print('access',b,b.L*.5,h.g+1.511,1.016,.304,.036);
 const position=p(8.798,m),inside=p(4.543,m);
 k.out.samples.toilet={outside:position,inside,focus:p(u,m,1.171)};
 // Accessible washroom fittings. The mapped reference is a point, so the
 // positions of the porcelain, rails and mirrors are interpreted.
 const V=4.493;
 box('pearl',2.213,V,.508,.309,.642,.937,0xeceee9,true);
 box('pearl',2.214,V,.988,.321,.653,.053,0xf0f0f0);
 box('rivets',2.225,V,1.024,.068,.097,.023,zinc);
 k.shape('pearl','cyl1.29_24',p(2.567,V,.204),[.217,.374,.147],0xe3dfd7,h.f.a);
 k.shape('pearl','shrub',p(2.63,V,.328),[.813,.297,.494],0xf1f4ee,h.f.a);
 k.shape('pearl','cyl1_24',p(2.632,V,.472),[.398,.052,.246],0xe7e8df,h.f.a);
 k.shape('pearl','cyl1_24',p(2.67,V,.503),[.352,.031,.218],0xfcfffc,h.f.a);
 h.coll(2.309,V-.245,3.024,V+.245,0,.518);
 for(let s of [-1,1]){
   let v=V+s*.573;
   for(let y of [.634,.834])
     k.beam('rivets',p(2.057,v,y),p(3.033,v,y),.022,zinc,1,12);
   k.beam('rivets',p(3.033,v,.634),p(3.033,v,.834),.022,zinc,1,12);
   box('enamel',2.09,v,.743,.07,.086,.309,zinc)
 }
 box('enamel',2.23,5.729,.717,.321,.337,.431,0xe9e3dc);
 box('joints',2.391,5.729,.646,.011,.229,.031,0x444141);
 box('pearl',2.405,5.729,.59,.007,.127,.111,0xd9d4cd);
 box('enamel',4.356,lo+.202,1.596,1.491,.047,.893,zinc);
 box('mirrorGlass',4.356,lo+.229,1.596,1.422,.012,.814,0x86a6a6);
 box('led',4.356,lo+.27,2.093,1.388,.044,.035,0xffe8cd);
 box('aggregate',4.371,lo+.444,.796,1.646,.607,.119,0xeedec4,true);
 for(let s of [-1,1])box('web',4.372+s*.667,lo+.457,.419,.041,.433,.762,0x746859,true);
 handbasin(k,h);
}

export function eastStation(k){
 const h=hall(k),{p,box,block,zone,ax,rim,g}=h;
 let Y;
 zone('base',()=>{
    panel(k,h,rim,0,.226,['aggregate',0xd9cfc1],['aggregate',0x938473],['aggregate',0xaf9c88]);
    Y=foldedRoof(k,h,{ridge:8.372,apex:7.019,fall:.197,extension:1.076,ribSpacing:.823});
    for(let [u,v]of [[1.739,-1.408],[6.511,-1.433],[11.197,-1.364],[13.356,2.971],
        [15.808,7.735],[16.562,14.744],[10.814,14.761],[6.012,14.681],[2.37,9.617],[1.483,3.336],
        [3.913,8.377],[8.433,14.763],[8.337,1.753],[8.415,7.455]])column(k,h,Y,u,v,.224);
    grille(k,h,Y,11.115,-1.341,1.657,-1.411,.284,.331,.151,.083,.162);
    grille(k,h,Y,1.182,.034,.952,7.525,.352,.297,.034,.094,.186);
    grille(k,h,Y,1.023,7.91,5.849,14.754,.368,.238,.037,.091,.184);
    grille(k,h,Y,5.954,14.769,10.864,14.897,.415,.242,.037,.084,.202);
    grille(k,h,Y,15.891,8.172,14.397,5.108,.271,.244,.063,.089,.213);
    label(k,h,16.616,12.837,16.4,9.331,4.176,'野趣厅',.611);
    label(k,h,7.644,15.164,10.84,15.217,3.647,'野趣厅',.532)
 });
 zone('park',()=>{
    gallery(k,h,Y);cubicle(k,h);
    for(let u of [2.957,6.987,10.945])downlight(k,h,u,-.023,Y(u,0)-.496,11.2,6.621);
    for(let u of [6.748,10.771,15.091])for(let v of [13.327,4.892]){
       if(u<7&&v<7)continue;
       downlight(k,h,u,v,Y(u,v)-.552,20.684,8.031)
    }
    for(let [u,v]of [[11.93,10.89],[13.731,8.752],[9.221,11.687],[10.357,3.151]]){
       downlight(k,h,u,v,Y(u,v)-.552,19.223,7.731,true)
    }
    seats(k,h,10.129,14.293,6.317,14.221,0,1);
    seats(k,h,15.783,12.496,16.001,14.295,0,1);
    seats(k,h,11.89,2.831,13.219,5.542,0,1);
    // Warm beams over the broad, signed opening to the path.
    const f=ax(16.592,14.736,15.809,7.743);
    f.box('terracotta',f.L/2,g+4.262,0,f.L,.904,.356,0x694b36);
    const a=ax(6.023,14.839,10.896,14.894);
    a.box('terracotta',a.L/2,g+3.683,.056,a.L,.838,.157,0x6d4532)
 });
 const passage=[...sitesPassage(h)];
 k.out.samples.passage=passage;
 const eye=p(20.493,10.94);eye[1]=k.H(eye[0],eye[2])+1.65;
 k.spawn('野趣厅',eye,
  p(11.786,9.243,2.086),'穿廊通向儿童乐园。楼梯旁有双层饮水台，对准按钮按 E 开关水。拿起瓷杯后，对准接水盘按 G 放好。','公园',{aliases:['野趣厅饮水台','绿道饮水台','野趣厅直饮水']});
 return h
}
function* sitesPassage(h){
 for(let d of [-1.23,.18,1.72,3.928,6.77,9.113,11.36,13.334,15.003])yield h.p(d,0)
}
