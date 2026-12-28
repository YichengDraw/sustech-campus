import {stockShelf} from './shelf.js';
import {PI,TAU,seeded} from './frame.js';
import {potted,fern} from './architecture.js';
import {counter} from './food.js';
const walnut=0x99633b,brass=0xc69859,graphite=0x252826;
const palette=[0xcb8738,0xd38b2a,0xe9a842,0xd69629,0xb96220];
function bread(c,x,y,z,j,r,n,random){
 const k=c.sub(x,y,z,(random()-.5)*.34),color=palette[(j+2*r)%palette.length];
 if(n===0){
  k.shape('bun',0,0,0,.212,.091,.124,color,'pastry');
  for(let t of [-.056,0,.056])k.shape('ball',t,.079,0,.014,.015,.068,0xf1cf89,'pastry',.624)
 }else if(n===1){
  k.shape('croissant',0,.048,0,.198,.082,.177,color,'pastry');
 }else if(n===2){
  k.shape('bun',0,0,0,.164,.093,.164,0xe4ac61,'pastry');
  for(let i=0;i<9;i++){
   let t=random()*TAU,r=random()*.033;
   k.shape('berry',r*Math.cos(t),.095-r*.337,r*Math.sin(t),.009,.006,.016,i%2?0x6b361c:0x56331e,'inside',random()*PI)
  }
 }else if(n===3){
  k.shape('loaf',0,.043,0,.171,.081,.141,0xe6b567,'pastry');
  k.box(0,.069,0,.171,.018,.141,0xf1ce7d,'inside');
  k.shape('loaf',0,.085,0,.17,.026,.141,0xf8ca67,'pastry');
  for(let t of [-1,1])k.shape('ball',t*.036,.104,.016,.028,.017,.016,0x86451e,'inside',.47)
 }else{
  k.shape('bagel',0,.044,0,.172,.152,.172,0xd49a45,'pastry',.471,PI*.5);
  k.shape('bagel',0,.061,0,.162,.146,.108,0x974c23,'pastry',.471,PI*.5)
 }
}
function stem(c,x,y,z,colour,dir,scale,random){
 const t=c.sub(x,y,z);
 t.pipe(0,.093*scale,0,.054*scale,.186*scale,0xe8e1d6,'fitting',9,.721);
 for(let j=0;j<6;j++){
   const a=(j+.317)*2.427;
   const u=scale*(dir*.217+.328*Math.cos(a)*random()),v=scale*(.41+random()*.36),w=scale*.123*Math.sin(a);
   const middle=[.51*u,.41*v+.106*scale,w*.336];
   t.rod([0,.143*scale,0],middle,.006*scale,0x70452d,'inside',5);
   t.rod(middle,[u,v,w],.0039*scale,0x6a4329,'inside',5);
   for(let k=0;k<5;k++)t.shape('berry',u+scale*.088*(random()-.5),v+scale*.084*(random()-.5),w+scale*.068*(random()-.5),scale*.035,scale*.027,scale*.031,colour,'bloom',a+.173*k);
   t.shape('fig',.81*u,v-.079*scale,w,.048*scale,.121*scale,.141*scale,0x67802b,'broad',a,.862,.643)
 }
}
// White linework on the alternating dark panels, drawn in the frame of the
// cabinet. Join the existing furniture batch and keep the glass unobstructed.
function cabinetMark(k,c,u,y,z,r,offset=0){
 const pts=[],idx=[];
 const p=(x,h)=>pts.push(c.at(u+r*(x+.128*h*offset),y+r*(h-.16*x*offset),z));
 const line=(path,width=.069)=>{
  const start=pts.length;
  for(let j=0;j<path.length;j++){
   const a=path[Math.max(j-1,0)],b=path[Math.min(j+1,path.length-1)];
   const d=b[0]-a[0],e=b[1]-a[1],g=.5*width/Math.hypot(d,e);
   const [x,h]=path[j];
   p(x-e*g,h+d*g);p(x+e*g,h-d*g);
   if(j){let v=start+2*j;idx.push(v-2,v-1,v,v,v-1,v+1)}
  }
 };
 function arc(x,h,r,a,b,parts){
  return Array.from({length:parts+1},(_,j)=>{
   const t=PI*(a+(b-a)*j/parts);return [x+r*Math.cos(t),h+r*Math.sin(t)]
  })
 }
 line([[-.44,-.083],[-.374,-.572],[.374,-.572],[.44,-.083]]);
 line([...arc(-.453,.213,.295,1.507,.537,9),...arc(0,.301,.457,.854,.146,10),...arc(.453,.213,.295,.463,-.507,9)]);
 for(const d of [-1,1]){
   line([[d*.146,-.517],[d*.168,-.082]],.094);
   line(arc(d*.181,.317,.037,0,2,8),.052)
 }
 line(arc(0,.283,.109,1.057,1.943,8),.046);
 k.surface(c.l,'inside',pts,idx,z>0?0xf0ede4:0x978a6d)
}
export function pastryCase(i,d,x,z,w,rot=0,index=0,k=null){
 const b=i.sub(x,0,z,rot),c=d.sub(x,0,z,rot);
 const fresh=k&&stockShelf(k,c);
 // The same vase and flowers are used when display stock is omitted.
 const random=seeded(fresh?1517887424:1068+index);
 const rear=index===2,levels=rear?3:2,H=rear?1.783:1.602,h0=.642;
 counter(b,0,0,w,.661,h0,walnut,brass,true,'lacquer');
 b.solid(0,(h0+H)*.5,0,w,H-h0,.63);
 for(let side of [-1,1]){
   const f=b.sub(side*(w/2-.017),0,0,side*PI*.5);
   f.skin(0,(h0+H)*.5,0,.648,H-h0,0xd5dfdc,'window');
   for(let u of [-.316,.316])f.box(u,(h0+H)*.5,0,.041,H-h0,.044,graphite,'inside');
   b.box(0,(h0+H)*.5,side*.32,.019,H-h0,.027,graphite,'inside')
 }
 b.box(0,H,0,w,.049,.677,graphite,'inside');
 b.skin(0,(h0+H)/2,.324,w-.036,H-h0-.047,0xe1eae6,'window');
 const n=Math.max(2,Math.round(w/.59));
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5);
  b.box(u,.362,.321,w/n-.037,.487,.03,0xb88249,'lacquer');
  b.box(u,.362,.344,w/n-.084,.423,.017,0x252624,'inside');
  if(fresh){
   cabinetMark(k,c,u,.439,.357,.108,j%2);
   b.sign('BAKERY',u,.290,.355,.269,.121,{sub:j%2?'HOUSE':'sweet',color:'#edeae5',density:459});
   continue
  }
  b.sign('BAKERY',u,.306,.355,w/n-.161,.177,{sub:j%2?'HOUSE':'sweet',color:'#e8e6df',density:219});
  for(let m=-1;m<=1;m++)c.shape('thin',u+.035*m,.444+(m===0?.026:0),.356,.064,.059,.041,0xefdda9,'fitting')
 }
 for(let row=0;row<levels;row++){
  const y=h0+(H-h0)*row/levels;
  b.box(0,y,0,w-.046,.034,.623,graphite,'inside');
  b.box(0,y+.022,.027,w-.133,.024,.548,0xe4b66b,'lacquer');
  b.box(0,y+.042,.309,w-.064,.022,.024,brass,'inside');
  const h=h0+(H-h0)*(row+1)/levels-.036;
  b.box(0,h,.258,w-.139,.022,.051,0xffcc73,'glow');
  if(index===0){
    b.box(0,h-.008,-.043,w-.14,.016,.026,0xffd987,'glow');
    b.box(0,y+.045,.296,w-.067,.026,.011,0xc58f38,'lacquer')
  }
  if(fresh){
   // Bronze runners, sliding rear glass and its narrow lower rail.
   c.box(0,y+.096,-.295,w-.096,.161,.014,0x3e2e21,'lacquer');
   c.box(0,y+.179,-.295,w-.088,.009,.021,0x76644e,'steel');
   c.box(0,y+.057,.308,w-.089,.005,.026,0x958777,'steel');
   c.box(0,y+.054,.286,w-.111,.011,.01,0xc9a46b,'lacquer');
   c.skin(0,y+.302,-.288,w-.082,.249,0x8b7561,'window');
   for(let p=0;p<8;p++){
    const u=(p-3.5)*.289;
    c.box(u,y+.106,-.285,.264,.127,.008,0x1a1918,'lacquer');
    c.box(u,y+.174,-.28,.276,.004,.008,0xa58752,'steel');
    if(p%2===1)cabinetMark(k,c,u,y+.119,-.278,.043,p%4===1)
   }
   c.box(0,y+.039,.022,.018,.011,.51,0x957755,'lacquer');
   continue
  }
  const count=Math.floor((w-.149)/.225);
  for(let p=0;p<count;p++)for(let row1=0;row1<3;row1++){
    const x0=(w-.191)*((p+.5)/count-.5),z1=.02+(row1-1)*.178;
    const baked=(Math.floor(3*p/count)+row*3+index+2)%5;
    if(random()<.086&&row1===2)continue;
    bread(c,x0+random()*.017-.009,y+.037,z1+random()*.021-.01,p,row1,baked,random)
  }
  for(let j=-1;j<=1;j++){
   const a=j*w*.301;
   c.box(a,y+.061,.337,.167,.074,.012,0xf8e3b7,'inside');
   c.box(a,y+.068,.345,.123,.009,.004,0x815032,'inside');
   c.box(a,y+.048,.345,.074,.005,.004,0xa16e3d,'inside')
  }
 }
 if(rear){
   for(let j of [-1,1]){
     const a=.754*j;
     stem(c,a,H+.024,.021,j<0?0xffcf48:0xb53126,j*.9,1.069,random)
   }
   return
 }
 for(let t of [-1,1])b.pipe(t*w*.419,.052,.196,.058,.119,graphite,'inside',10);
 if(index!==0)return;
 potted(c,.342,-.106,.544,0x8a5a39,H+.029,false);
 for(let j=0;j<19;j++)c.shape('petals',.342+.142*Math.sin(j),H+.469+.073*Math.cos(j*2),-.097+.142*Math.cos(j),.108,.112,.081,j%2?0xc83826:0xef8429,'bloom',j*.71,.727);
 stem(c,-.405,H+.023,-.187,0x923328,-1,1.038,random);
 stem(c,.668,H+.023,-.163,0xffca53,.76,.969,random);
 for(let j=0;j<2;j++){
   const b=c.sub(.642+.184*j,H+.024,.152,random()*.19-.098);
   b.shape('loaf',0,.086,0,.166,.165,.162,0xe7b75e,'pastry');
   b.skin(0,.094,.081,.171,.182,0xd3ccaa,'window');
   b.pipe(0,.207,0,.061,.075,0xebe7be,'inside',7,.18);
   b.pipe(0,.252,0,.018,.058,0xf0dfb9,'inside',7,2.48);
   b.pipe(0,.237,0,.024,.011,0x7b5426,'inside',8)
 }
 c.box(-.721,H+.174,.112,.465,.242,.047,0xb74529,'inside');
 c.sign('当日烘焙',-.721,H+.175,.142,.423,.151,{sub:'DAILY BREAD',density:241,color:'#ffe1a4'});
 for(let j=-2;j<=2;j++){
  c.pipe(j*.123-.163,H+.102,.154,.049,.149,0xdda95e,'pastry',12);
  c.pipe(j*.123-.163,H+.184,.154,.051,.019,0xdbb675,'inside',12);
  c.shape('sprig',j*.121-.166,H+.211,.146,.193,.152,.183,j%2?0x627936:0x456531,'sprig',j*.691);
  c.shape('petals',j*.121-.149,H+.232,.171,.108,.073,.067,j%2?0xf7d881:0xffeee2,'bloom',j*.749)
 }
}
export function bakeryFront(k,f,n){
 const sign=k.scope(k.layer('南科麦香屋灯箱',f,46),f);
 sign.sign('南科麦香屋',2.133,2.041,.138,1.911,1.605,{style:'bakery',sub:'BreadWu',density:199});
 const a=n.sub(1.439,0,1.022,-.093);
 a.pipe(0,.631,0,.022,1.253,0x393832,'steel',10);
 a.box(0,.041,0,.288,.054,.224,0x242929,'inside');
 a.shape('table',0,.988,.057,.179,.334,.146,0x4d4742,'inside');
 a.box(0,.836,.111,.181,.025,.153,0x373838,'inside');
 a.box(0,.854,.118,.162,.007,.129,0x69675f,'steel');
 a.shape('table',0,1.229,.087,.186,.354,.162,0xf3f1e8,'fitting');
 a.box(0,1.257,.171,.063,.129,.019,0x272f31,'trim');
 a.box(0,1.134,.173,.039,.008,.01,0x427b93,'strip');
 a.box(.047,1.1,.173,.011,.011,.007,0x5884c7,'inside');
 const random=seeded(8845);
 for(let x of [1.492,2.984]){
  potted(n,x,.461,1.228,0xb7a18f);
  for(let j=0;j<67;j++){
   const t=random()*TAU,r=.399*Math.sqrt(random()),y=.301+random()*(1.106-r*r*1.681);
   n.shape('sprig',x+Math.cos(t)*r,y,.464+Math.sin(t)*r,.433,.506,.374,[0x497145,0x41603f,0x627445][j%3],'sprig',random()*TAU,.296,.221)
  }
  for(let j=0;j<62;j++){
    const t=random()*TAU,r=.379+.057*random(),h=.216+random()*1.072;
    const u=n.sub(x,.0,.447,t),size=.171+.113*random();
    u.shape('fig',0,h,r,size*.692,size,size,j%15===9?0x9d6037:j%3?0x59764b:0x476940,'broad',.19*random(),.798+.819*random(),1.337*(random()-.5))
  }
 }
 for(let x of [1.836,2.193,2.542]){
  fern(n,x,.044,.618,.727,0x658a38,10);
  for(let j=0;j<8;j++){
   const a=n.sub(x,.041,.648,random()*TAU),v=.374+random()*.196;
   a.shape('fig',-.02,.267,.189,v*.48,v,v,random()>.5?0x81953b:0xa59842,'broad',0,.79+random()*.32,.223)
  }
  for(let j=0;j<3;j++)n.shape('sprig',x+.061*Math.sin(j),.376,.676+.091*Math.cos(j),.575,.69,.528,0x6d8a3a,'sprig',random()*TAU)
 }
 n.light(2.141,2.413,.691,1.187,1.932,0xffc886,false,true)
}
