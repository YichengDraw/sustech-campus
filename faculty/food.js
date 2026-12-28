import {PI,TAU,I,seeded} from './frame.js';
import {screen,potted,fern,planter,graphite,chrome,dark,chalk,ivory,grey} from './architecture.js';

const maple=0xcd9855,walnut=0x683e2a,espresso=0x572b24,leather=0x2d4571;
const milk=0xebe6dd,coffee=0x553122,lime=0x789341,broth=0xb77229;
const pepper=0xb73925,earth=0x76503d,brass=0xcc9b4d,foam=0xf0e6ca;
const chairTypes={
 faculty:[espresso,leather,'教工餐厅座位'],
 club:[0x282928,0x333536,'Faculty Club 座位'],
 tea:[0x979a93,0xefede6,'茶餐厅座位'],
 west:[0xb06b36,0xe2decf,'西餐厅座位']
};
export function chair(s,x,z,a=0,type='faculty',opt={}){
 const [frame,cushion,title]=chairTypes[type],q=s.sub(x,0,z,a),soft=type==='west',tea=type==='tea';
 const special=type==='faculty'&&Math.sin(q.f.x*1.32+q.f.z*5.17)>.988;
 const c=opt.color||(special?0xe8e2ce:cushion),w=soft?.497:.451,thickness=soft?.083:.062;
 const finish=tea?'steel':type==='club'?'inside':'lacquer';
 if(soft)q.shape('westTimber',0,0,0,1,1,1,frame,finish);
 else for(let l of [-1,1])for(let f of [-1,1]){
   q.beam(l*(w*.5-.017),.02,f*.224,l*(w*.5-.057),.44,f*.159,tea?.024:.036,tea?.024:.037,frame,finish)
 }
 if(soft){
  q.box(0,.36,0,w-.052,.043,.344,frame,'inside');
  for(const side of [-1,1])q.box(0,.361,side*.16,.497,.03,.037,frame,'lacquer')
 }else q.box(0,.389,0,w-.033,.046,.396,frame,'inside');
 q.shape('cushion',0,.421,0,w,thickness,.44,c,'velvet');
 if(type==='faculty'){
   for(let i of [-1,1]){
    q.beam(i*.193,.362,.137,i*.211,.723,.156,.038,.041,frame,finish);
    q.beam(i*.183,.377,-.162,i*.221,.644,-.188,.033,.039,frame,finish)
   }
   q.shape('yoke',0,0,0,1,1,1,frame,finish);
   if(special)q.shape('back',0,.765,.222,.275,.115,.047,c,'velvet',0,.11)
 }else if(soft){
  q.shape('westLinen',0,.686,.232,.524,.472,.117,c,'velvet',0,.192)
 }else{
  for(let i of [-1,1])q.beam(i*.179,.363,.145,i*.213,.795,.192,.027,.031,frame,finish);
  q.shape('back',0,.7,.228,w+.021,.293,.065,tea?c:frame,tea?'velvet':'inside',0,.17);
 }
 q.solid(0,.291,0,w-.021,.583,.445);
 q.seat(0,.453,-.031,0,opt.label||title)
}
export function teacup(s,x,y,z,r=.045,h=.082){
 s.shape('teacup',x,y,z,r*2,h,r*2,0xfbf7ed,'fitting');
 s.pipe(x,y+h*.728,z,r*.811,.003,0x76421d,'lacquer',18)
}
export function tray(s,x,y,z,style='faculty'){
 s.box(x,y+.013,z,.404,.026,.266,style==='club'?0x323838:0x834532,'inside');
 s.pipe(x-.066,y+.049,z,.084,.059,0xede7d9,'inside',12,1.264);
 for(let j=0;j<3;j++){
  const u=x+.074,v=z-.079+j*.077;
  s.box(u,y+.047,v,.095,.038,.073,0xeee9dc,'inside');
  s.box(u,y+.069,v,.081,.014,.06,[lime,pepper,broth][j],'inside')
 }
}
export function meal(s,x,z,type='faculty',opt={}){
 const tea=type==='tea',club=type==='club',west=type==='west',q=s.sub(x,0,z,opt.a||0);
 const random=seeded(Math.floor((q.f.x*10342.61+q.f.z*26151.42)));
 const w=opt.w||(tea?1.32:club?1.437:1.518),d=opt.d||.772,n=opt.n??2;
 let tint=opt.c||(club?0xe7dfd0:tea?0xe1d3b6:west?0xb78050:0x59271b);
 const legs=west?0x3d403d:tea?0x9e9d8e:club?0x434442:0x77736a;
 q.shape('table',0,.737,0,w,.054,d,tint,club||tea?'fitting':'lacquer');
 q.box(0,.701,0,w-.022,.023,d-.022,type==='faculty'?0x4d2b22:legs,'inside');
 for(let u of [-1,1]){
  q.box(u*w*.326,.35,0,.059,.705,.109,legs,'steel');
  q.box(u*w*.326,.025,0,.346,.042,.559,legs,'steel')
 }
 q.solid(0,.372,0,w,.758,d);
 for(let side of [1,-1])for(let a=0;a<n;a++){
  let xx=w*((a+.5)/n-.5);
  chair(q,xx+(random()-.5)*.053,side*(d*.5+.251+random()*.054),(side>0?0:PI)+(random()-.5)*.153,type)
 }
 q.contact(0,.007,0,w*1.58,d*2.64);
 if(!west){
   const c=q.sub((random()-.5)*w*.613,.765,(random()-.5)*d*.378,(random()-.5)*.437);
   const caseColor=tea?0xe5e2db:([0xe5b347,0xecba53,0xe2b954,0xf5cb6a][Math.floor(random()*4)]);
   c.shape('table',0,.047,0,.19,.093,.106,caseColor,tea?'fitting':'lacquer');
   c.box(0,.095,0,.116,.003,.029,0x80582b,'inside');
   if(!tea){
    c.box(0,.021,0,.192,.005,.109,0xaf8036,'inside');
    c.box(0,.074,0,.192,.004,.108,0xffdf95,'lacquer')
   }
   if(random()>.183)c.shape('box',0,.107,0,.093,.025+random()*.021,.012,0xfff9e8,'inside',.05,0,(random()-.5)*.32)

 }else{
  const plate=q.sub(.098+(random()-.5)*.26,.764,0,(random()-.5)*.093);
  plate.contact(0,-.006,0,.461,.279);
  plate.box(0,.009,0,.267,.018,.15,0x77472a,'lacquer');
  for(let j of [-1,1])plate.box(0,.019,.071*j,.267,.009,.006,0x976b41,'lacquer');
  plate.shape('westSauces',0,.018,0,1,1,1,0xffffff,'lacquer');
  plate.box(.04,.06,.014,.074,.084,.077,0x958574,'steel');
  plate.box(.04,.103,.014,.068,.003,.071,0x584637,'inside');
  for(let j=-1;j<=1;j++){
   const paper=plate.sub(.04,.1,.014+j*.014,(random()-.5)*.154);
   const h=.109+random()*.023,r=(random()-.5)*.236;
   paper.shape('box',0,.051,j*.01,.057,h,.009,0xfff6df,'inside',0,j*.163,r);
   paper.shape('box',-.002,.05,j*.01+.005,.061,h+.003,.002,0xfbf6e9,'inside',0,j*.163,r+.033)
  }
  for(let side of [-1,1])for(let j=0;j<n;j++){
   const v=q.sub(w*((j+.5)/n-.5)+(random()-.5)*.018,.764,side*d*.275,(side<0?PI:0)+(random()-.5)*.045);
   v.box(0,.001,0,.413,.002,.267,0xe7ba53,'inside');
   v.box(0,.002,0,.35,.002,.266,0xfff5d9,'inside');
   v.box(-.12,.005,0,.081,.004,.206,0xfbf8ed,'inside');
   v.contact(.164,-.0035,0,.036,.225);
   v.contact(-.12,.0006,0,.032,.214);
   v.shape('westFlatware',0,0,0,1,1,1,0xd5d5cb,'steel')
  }
 }
 if(!club&&!tea&&!west){
  q.box(.5*w-.115,.766,d*.5-.064,.13,.003,.085,0xca5036,'inside');
  q.box(.5*w-.115,.769,d*.5-.064,.057,.003,.057,0xe9e9e1,'inside')
 }
}
export function roundMeal(s,x,z,opt={}){
 const q=s.sub(x,0,z),n=opt.n||10,r=opt.r||1.141;
 q.pipe(0,.376,0,r*.49,.753,0xdbcab4,'inside',24,1.03);
 q.pipe(0,.543,0,r,.395,0xe9e5df,'inside',24,.989);
 q.pipe(0,.747,0,r,.052,0xf5f2ea,'inside',24,1,true);
 q.pipe(0,.406,0,r-.106,.72,0xe7e4de,'inside',24,.96);
 q.solid(0,.361,0,r*1.47,.708,r*1.47);
 q.pipe(0,.792,0,.275,.041,chrome,'inside',24);
 q.pipe(0,.82,0,r*.566,.027,0x849e91,'fitting',42);
 q.contact(0,.004,0,r*3.8,r*3.8);
 for(let j=0;j<n;j++){
   const a=TAU*j/n,p=q.sub(0,0,0,a);
   chair(p,0,r+.241,0,'tea');
   p.shape('saucer',0,.776,r-.212,.218,.021,.218,chalk,'fitting');
   p.shape('bowl',.009,.784,r-.216,.132,.063,.132,0xf4f2ec,'fitting');
   teacup(p,.204,.776,r-.292,.037,.077);
   p.box(-.166,.778,r-.266,.053,.019,.017,0xdadcd3,'fitting');
   for(let t of [-.174,-.16])p.box(t,.788,r-.193,.008,.009,.224,0x4b3529,'inside')
 }
 const control=q.sub(.093,.834,.326,.31);
 control.box(0,.084,0,.112,.17,.048,0x373633,'inside');
 control.sign('茶',0,.091,.027,.08,.09,{color:'#fffce0',density:220});
}
export function counter(s,x,z,w,d=.782,h=.928,c=maple,top=0xefeae0,hit=true,mat='inside'){
 const q=s.sub(x,0,z);
 q.box(0,.047,0,w-.085,.094,d-.081,0x433c31,'inside');
 q.box(0,h*.5,0,w-.027,h-.129,d-.028,c,mat);
 q.box(0,h-.031,0,w,.062,d,top,mat);
 if(hit)q.solid(0,h*.5,0,w,h,d)
}
export function register(s,x,z,y=.926){
 const g=s.sub(x,y,z);
 g.box(0,.021,0,.271,.042,.164,0x515556,'inside');
 g.box(0,.126,0,.072,.216,.074,chrome,'inside');
 g.shape('box',0,.241,0,.315,.211,.055,dark,'inside',0,-.16);
 g.box(0,.236,.042,.263,.146,.017,0x698683,'inside');
 g.sign('欢迎光临',0,.233,.051,.219,.073,{density:241,color:'#fff7d5'})
}
export function cupboard(s,x,z,w,h=2.8,n=5,c=0x936443){
 s.box(x,h*.5,z,w,h,.087,0xe0cdac,'inside');
 s.box(x,.388,z+.185,w,.77,.39,c,'inside',true);
 for(let j=0;j<=n;j++)s.box(x+w*(j/n-.5),h*.5,z+.125,.048,h,.246,c,'inside');
 const layers=5,step=(h-.769)/layers;
 for(let k=0;k<=layers;k++){
  const y=.769+step*k;
  s.box(x,y,z+.139,w,.024,.266,c,'lacquer');
  if(k)s.box(x,y-.016,z+.068,w-.066,.007,.018,0xffd296,'glow')
 }
 for(let j=0;j<n;j++){
  const x0=x+w*((j+.5)/n-.5),width=w/n;
  s.box(x0,.399,z+.39,width-.028,.696,.043,c,'inside');
  s.box(x0+.043,.698,z+.425,.168,.021,.041,0xcbb78d,'inside');
  for(let k=0;k<layers;k++){
   const y=.781+step*k;
   s.shape('westPanel',x0,y+step*.5-.012,z+.046,width-.042,step-.017,1,0xfffbed,'inside');
   if(k===0&&j%4===1){
    for(let a=0;a<5;a++)s.shape('westPlate',x0+.027,y+.013*a,z+.158,.198,.038,.198,ivory,'fitting')
   }else if(k<2&&(j+k*2)%5===3){
    for(let a=-1;a<=1;a++)s.shape('westCup',x0+.106*a,y,z+.145,.083,.072,.083,ivory,'fitting')
   }else if(k<3&&(j+3*k)%5===4){
    for(let a=0;a<=1;a++){
     const u=x0-.073+.087*a;
     s.pipe(u,y+.081,z+.152,.038,.162,(j+k+a)%2?0x655647:0x273d34,'lacquer',10);
     s.pipe(u,y+.178,z+.152,.038,.033,0x524634,'lacquer',10,.45);
     s.pipe(u,y+.219,z+.152,.017,.058,0x3f3b30,'lacquer',10);
     s.pipe(u,y+.246,z+.152,.0175,.017,0xb8914d,'steel',10);
     s.pipe(u,y+.083,z+.152,.0384,.071,0xeddec4,'inside',10)
    }
   }
  }
 }
}
export function drinkCase(s,x,z,w=1.226){
 s.box(x,1.024,z,w,2.044,.678,0xb8bdb9,'inside',true);
 s.box(x,1.034,z+.344,w-.138,1.674,.038,0x424f56,'inside');
 s.sign('冷饮',x,1.959,z+.341,w*.76,.135,{color:'#295a5b'});
 let n=Math.floor((w-.17)/.133);
 for(let j=0;j<6;j++){
  for(let m=0;m<n;m++){
    let u=x+(m-(n-1)*.5)*.128,y=.256+j*.26;
    s.pipe(u,y+.086,z+.409,.044,.174,[0x638174,0x874135,0x9f703e,0xe3e3cf,0x516781][(j+Math.floor(m/3))%5],'inside',10);
    s.pipe(u,y+.18,z+.409,.028,.036,0xebe6cf,'inside',10)
  }
  s.box(x,.235+j*.26,z+.401,w-.149,.028,.15,0xcfcac5,'inside')
 }
 s.box(x,1.017,z+.473,.038,1.723,.05,0x303431,'inside');
 s.skin(x,1.018,z+.494,w-.131,1.716,0xcbdfdd,'window')
}
export function foodBar(s,x,z,w,opts={}){
 const {n=Math.round(w/1.31),board=true,front=0xc19972,show=true,raise=1}=opts;
 counter(s,x,z,w,.986,.893,front,0xd7d6cb);
 const rand=seeded(12434);
 for(let j=0;j<n;j++){
  let xx=x+w*((j+.5)/n-.5),width=w/n;
  s.box(xx,.441,z+.477,width-.035,.677,.039,front,'inside');
  for(let t of [-1,1]){
   const cx=xx+t*width*.231,pw=width*.426;
   s.box(cx,.945,z,pw,.115,.546,0x8f9590,'inside');
   s.box(cx,1.006,z,pw-.056,.013,.489,0x5e5950,'inside');
   if(!show)continue;
   for(let ii=0;ii<13;ii++){
    let u=cx+(rand()-.5)*(pw-.133),v=z+(rand()-.5)*.394;
    const c=[0x839142,0xb06434,0xc0a34f,0x805432,0x879b42,0xe1c780][(j+(t===-1?2:0))%6];
    s.shape('berry',u,1.029+rand()*.028,v,.091+rand()*.103,.045+rand()*.061,.088+rand()*.04,c,'inside',rand()*1.2)
   }
  }
 }
 if(raise){
  let cols=Math.ceil(w/2.16);
  for(let i=0;i<=cols;i++)s.box(x+w*(i/cols-.5),1.19,z+.278,.038,.603,.044,chrome,'inside');
  s.box(x,1.518,z,w+.046,.061,.712,chrome,'inside');
  s.box(x,1.48,z-.034,w-.092,.016,.043,0xffeca8,'glow');
  s.skin(x,1.32,z+.286,w,.35,0xd3e9ed,'window')
 }
 if(board){
   s.box(x,2.183,z-.23,w,.49,.064,0x495047,'inside');
   for(let j=0;j<n;j++)s.sign(['清炒时蔬','客家小炒','白切鸡','水煮鱼','自选小菜','今日例汤','杂粮饭','家常菜'][j%8],x+w*((j+.5)/n-.5),2.186,z-.196,w/n-.108,.187,{color:'#fff4cd',density:110})
 }
}
// A station can prepare one persistent physics object. A second serving returns
// the item to the counter once it has been put down elsewhere.
export function serve(k,s,x,y,z,kind,action,label,feedback,options={}){
 const cup=['coffee','tea','juice'].includes(kind),bread=kind==='bread',parcel=kind==='parcel',size=cup?[.129,.171,.129]:bread?[.262,.164,.161]:parcel?[.356,.214,.262]:[.402,.102,.266];
 const f=s.f,at=[x,y+size[1]/2+.009,z];
 const o=k.loose(f,at,label,{size,mass:cup?.251:bread?.184:parcel?.378:.653,drag:cup?1.56:.176,friction:cup?.796:.64,bounce:.055,enabled:options.enabled??false,...cup?{cylinder:[size[1],size[0]/2]}:{}},g=>{
   if(cup){
    g.pipe(0,0,0,.057,.157,kind==='tea'?0xd0d997:kind==='coffee'?0xdac6a1:0xf1c180,'inside',14,1.127);
    g.pipe(0,.075,0,.067,.017,0xedece2,'inside',14);
    g.pipe(0,.082,0,.052,.011,kind==='coffee'?0x684334:kind==='tea'?0x8d6a32:0xfbb835,'inside',14);
    g.pipe(0,-.007,0,.064,.064,kind==='coffee'?0x643a26:0x376852,'inside',14)
   }else if(bread){
    g.box(0,-.014,0,.26,.135,.157,0xce995c,'inside');
    for(let j=-1;j<=1;j++)g.shape('berry',j*.069,.046,0,.109,.078,.136,0xe0a154,'inside');
    g.box(0,-.007,0,.06,.156,.163,0xede4c6,'inside')
   }else if(parcel){
    g.box(0,0,0,.353,.21,.26,0xaa8354,'inside');
    g.box(0,0,0,.055,.215,.264,0x8e6a46,'inside');
    g.box(-.067,.109,.034,.097,.005,.129,0xe2e0d6,'inside');
    for(let m=0;m<11;m++)g.box(-.101+m*.006,.113,.013,.0021,.003,.057,0x4b4f4d,'inside')
   }else tray(g,0,-.05,0,kind)
 });
 o.mesh.visible=!!o.enabled;
 if(action){
  const pos=options.button||[x,y+.267,z+.125];
  s.action(...pos,()=>!o.enabled?action:'重新取用'+(options.name||''),()=>{
    o.enabled=true;o.mesh.visible=true;o.mesh.position.fromArray(o.pos);o.reset?.();
    return feedback
  },options.reach||2.28,p=>{
   if(o===p.held)return false;
   if(!o.enabled)return true;
   const b=o.body?.translation()||o.mesh.position;
   return Math.hypot(b.x-o.pos[0],b.z-o.pos[2])>.659||Math.abs(b.y-o.pos[1])>.285
  });
 }
 return o
}
export function station(k,s,x,z,kind='coffee'){
 const tea=kind==='tea',juice=kind==='juice',label=tea?'热茶':juice?'橙汁':'咖啡',q=s.sub(x,0,z);
 counter(q,0,0,.892,.64,.904,0xa48058,0xd9d2bd);
 q.box(0,1.232,-.109,.634,.659,.33,0x2d302f,'inside');
 q.box(0,1.45,.094,.627,.197,.148,0x929891,'inside');
 q.box(0,.93,.134,.654,.052,.329,0x636965,'inside',true);
 q.sign(label,-.088,1.447,.172,.254,.12,{density:235,color:'#ffffef'});
 q.pipe(.107,1.318,.137,.026,.067,0x454a49,'inside',10);
 q.pipe(.221,1.475,.175,.027,.058,0xd3c281,'inside',10);
 q.box(.153,1.448,.183,.14,.064,.021,0x788951,'inside');
 if(juice)q.pipe(0,1.753,-.07,.152,.379,0xf1a62d,'inside',16);
 serve(k,q,.105,.957,.169,kind,'接一杯'+label,'拿起'+label,label+'已经接好，伸手取杯。',{button:[.153,1.448,.195],name:label})
}
export function display(k,s,x,y,z,title,sub,action,choices,w=1.41,h=.92){
 const r=s.sub(x,y,z);
 r.box(0,0,0,w+.063,h+.06,.085,0x303431,'inside');
 const arr=[{title,sub},...choices];
 let state=0,groups=arr.map((item,j)=>{
  const g=new k.T.Group();s.l.g.add(g);g.visible=j===0;
  const l=k.layer(item.title,s.f,1e6,0,g);
  k.scope(l,r.f).sign(item.title,0,0,.046,w,h,{style:'menu',sub:item.sub,color:'#fff2cb',bg:j%2?'#165446':'#4a352b',density:171});
  return g
 });
 r.action(0,0,.094,action,()=>{
  groups[state].visible=false;state=(state+1)%arr.length;groups[state].visible=true;
  return arr[state].title+' · '+arr[state].sub.replaceAll('|','、')
 },2.83)
}

