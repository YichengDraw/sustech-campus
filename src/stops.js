import {T,D,V,H,PI,standard,spawn,point,lightDot,landmarkGroup,addBox,addSeat} from './base.js';
import {Batch,CN,sign,paintTexture} from './geom.js';
import {bench,local} from './streets.js';
const jade=0x196456,leaf=0x25766f,stainless=0xb2bdba,cream=0xf0f0e8;
const labels={'欣园总站':'Xinyuan Terminus','创园':'Chuangyuan','慧园':'Huiyuan','荔园西':'Lychee Hills W','荔园南':'Lychee Hills S','学生宿舍':'Student Dormitories','学生宿舍北':'Student Dormitories N','社康中心':'Community Health Center','教工餐厅':'Faculty Cafeteria','专家公寓':'Guest Houses','一号门':'Gate 1','二号门':'Gate 2','三号门':'Gate 3','七号门':'Gate 7','行政楼':'Administration Bldg.','科研楼':'Research Buildings','第三科研楼':'Research Building 3','工学院':'College of Engineering'};
function board(stop){
 let s=stop.name,key='乘车线路表 · '+s+' '+stop.line+' '+stop.index;
 let tex=paintTexture(key,416,704,(g,w,h)=>{
  const color=stop.line===1?'#087966':'#c74d68',main='#174940';
  g.fillStyle='#f8f6ee';g.fillRect(0,0,w,h);
  g.fillStyle=main;g.fillRect(0,0,w,142);
  function label(msg,x,y,px,c,limit,align='left',weight=500){
   g.font=weight+' '+px+'px '+CN;g.fillStyle=c;g.textAlign=align;
   g.fillText(msg,x,y,limit)
  }
  label('SUSTech    校 园 巴 士',23,34,18,'#b0e6cf',w-42);
  label(s,22,94,48,'#fffdf9',w-48,'left',700);
  label(labels[s]||'SUSTech',24,124,18,'#d7e2dc',w-48);
  label(stop.line+' 路',22,201,40,color,92,'left',700);
  label(stop.line===1?'顺时针 · 欣园环线':'逆时针 · 欣园环线',122,198,23,main,w-136);
  g.fillStyle=color;g.fillRect(36,239,5,394);g.fillRect(228,239,5,349);
  let n=0;
  for(let t of stop.circuit.stops){
   let on=t.index===stop.index,x=n<10?38:231,y=241+n%10*43.6;
   g.fillStyle=on?color:'#ffffff';g.beginPath();g.arc(x,y,on?11:6.35,0,2*PI);g.fill();g.strokeStyle=color;g.lineWidth=3;g.stroke();
   label(t.name,x+24,y+7.4,on?23:21,on?color:main,135,'left',on?800:500);
   n++
  }
  label('CAMPUS   BUS    /   XINYUAN   LOOP',w/2,h-21,15,'#69807b',w-42,'center')
 });
 return standard(key,0xffffff,.481,.121,{map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.175})
}
function poster(n){
 let key='站台展板'+n;
 let tex=paintTexture(key,320,580,(g,w,h)=>{
  const c=['#2a6989','#ac4a2d','#3c8e7f','#2e6673'][n];
  g.fillStyle='#f5f7f2';g.fillRect(0,0,w,h);
  g.fillStyle=c;g.fillRect(0,0,w,h*.425);
  g.font='600 24px '+CN;g.fillStyle='white';g.fillText('SUSTech',21,39);
  g.font='600 33px '+CN;g.fillText(['校园交通','文明乘车','绿道慢行','图书借阅'][n],21,91);
  let icon=['自行车与行人','先下车  后上车','共享绿荫','南方科技大学图书馆'][n];
  g.font='500 15px '+CN;g.fillText(icon,22,119);
  g.strokeStyle='white';g.lineWidth=3;
  for(let i=0;i<4;i++){
   g.beginPath();g.moveTo(0,194+i*16);g.bezierCurveTo(91,221-2*i,162,129+21*i,307,147+20*i);g.stroke()
  }
  g.fillStyle=c;
  for(let j=0;j<3;j++){
   g.globalAlpha=.92;g.beginPath();g.arc(31,293+88*j,12,0,2*PI);g.fill();
   g.fillRect(53,287+88*j,79+9*j,9);g.globalAlpha=.46;
   for(let k=0;k<3;k++)g.fillRect(54,312+88*j+k*12,218-(k===2?63:12*Math.sin(j)),4)
  }
 });
 return standard(key,0xffffff,.541,.035,{map:tex})
}
function paintedRoad(b,stop){
 let {x,z,a}=stop,mark=(u,v,h=.025)=>{
  let [xx,zz]=point(x,z,a,u,v);return [xx,H(xx,zz)+h,zz]
 };
 let yellow=0xffc14a;
 for(let v of [-1.324,1.313]){
   for(let u of [-5,-3,-1,1,3,5])b.beam('white',mark(u-.569,v),mark(u+.569,v),.012,.121,yellow,false);
 }
 for(let u of [-5.56,5.56])b.beam('white',mark(u,-1.317),mark(u,1.312),.012,.171,yellow,false);
 let text=sign('巴士站','BUS    STOP',{color:'#edece3',ratio:1.612,pixels:384,tracking:.097});
 let [mx,my,mz]=mark(-.227,0,.038);
 b.label(text,mx,my,mz,2.06,1.461,[-PI*.5,a-PI*.5,0]);
}
function placeShelter(parent,b,stop,wide,index){
 let {name,x,z,a}=stop,y=H(x,z),legacy=!!stop.legacy;
 let depth=wide?3.785:3.692;
 let s=local(a,x,z,y),O=(u,v,h=0)=>{
  let p=s(u,v,h);p[1]+=H(p[0],p[2])-y;return p
 };
 let len=wide?8.822:6.724,m=.431;
 // A raised turquoise and ochre paved waiting bay with a tactile warning strip.
 let platform=Array.from({length:13},(_,j)=>-len*.5-.326+(len+.652)*j/12);
 for(let j=1;j<platform.length;j++){
  let l=platform[j-1]+m,r=platform[j]+m;
  for(let [v,w,c] of [[3.602,2.846,0x347c78],[2.112,.148,0xe6bc54],[2.257,.145,0xd6b052]]){
   b.beam('white',O(l,v,.043),O(r,v,.043),.11,w,c,false)
  }
 }
 let cover=group(parent,name+' · 站台',x,z),obj=new Batch(name+' · 站牌',cover);
 function group(root,n,u,v){let g=new T.Group();g.name=n;root.add(g);landmarkGroup(g,u,v,192);return g}
 const roofY=2.756;
 for(let j=0;j<14;j++){
  let k=j*(PI*.59)/14-PI*.26,L=k+PI*.59/14;
  const pos=t=>[depth+1.697*Math.sin(t),roofY+.47*(Math.cos(t)-1)];
  let [v1,y1]=pos(k),[v2,y2]=pos(L);
  let w=Math.hypot(v2-v1,y2-y1);
  b.box('white',...s(m,(v1+v2)*.5,(y1+y2)*.5),len+.325,.073,w+.006,[Math.atan2(y1-y2,v2-v1),a,0],j%3?0xe9ece9:0xdce3df,false,true)
 }
 addBox(...s(m,depth,roofY-.061),len+.199,.146,2.569,a,{group:'候车亭'});
 b.box('steel',...s(m,depth-1.229,roofY-.159),len+.36,.089,.107,a);
 b.box('lamp',...s(m,depth-.64,roofY-.096),len-.93,.047,.144,a);
 let plinth=depth+.787,columns=wide||legacy?7:5,step=(len-.42)/columns;
 let paired=stop.options.length>1;
 for(let j=0;j<=columns;j++){
   let u=m+step*(j-columns*.5);
   b.rod('white',O(u,plinth,.058),s(u,plinth,2.115),.058,stainless,10);
   b.rod('white',s(u,plinth,2.101),s(u,depth+.346,2.487),.055,stainless,10);
   b.rod('white',s(u,depth+.346,2.482),s(u,depth-.697,2.63),.054,stainless,10);
   b.rod('white',s(u,depth-.683,2.63),s(u,depth-1.207,2.511),.043,stainless,9);
   if(j===columns)break;
   let k=u+step*.5;
   b.box('aluminium',...s(k,plinth,1.292),step-.09,1.816,.084,a);
   b.box('darkMetal',...s(k,plinth-.061,1.316),step-.17,1.731,.035,a);
   let q=legacy?null:paired&&j===columns-2?stop.options[1]:j===columns-1?stop:null;
   let mat=q?board(q):poster((j+index)%4);
   obj.label(mat,...s(k,plinth-.086,1.322),step-.226,1.632,a+PI);
   obj.label(mat,...s(k,plinth+.052,1.322),step-.217,1.644,a)
 }
 addBox(...s(m,plinth,1.136),len-.36,2.231,.143,a,{group:'站牌'});
 let title=sign(legacy?'南方科技大学':name+'　站',legacy?'SUSTech':labels[name]||'SUSTech Bus Stop',{bg:'#f9faf8',color:'#1b4e4b',ratio:5.171,pixels:512,illuminated:true});
 for(let u of [m+len*.291,m-len*.291]){
   b.box('steel',...s(u,depth-1.179,2.415),1.679,.381,.063,a);
   obj.label(title,...s(u,depth-1.219,2.415),1.657,.345,a+PI)
 }
 let badge=sign(legacy?'校园巴士':paired?'1 · 2':stop.line+' 路','SUSTech',{bg:!paired&&stop.line===2?'#a3415f':'#126b58',color:'#ffffff',ratio:2.279,pixels:192});
 obj.label(badge,...s(m,depth-1.216,2.389),.809,.354,a+PI);
 b.box('darkMetal',...s(m,depth-1.16,2.396),.824,.379,.078,a);
 obj.flush();
 for(let u of (wide?[-2.79,-.18,2.561]:[-1.996,.247])){
  let h=O(m+u,plinth-.428,.096);
  bench(b,h[0],h[1],h[2],a+PI,name+' · 候车')
 }
 if(legacy){
   // April 2022, node 31. The older curved bay is a shelter only. Route
   // 1 and 2 still call at the two stands by the entrance farther north.
   b.box('white',...s(-2.29,plinth-.114,1.669),1.588,1.02,.016,a,0xac1f2a,false,false);
   const x0=-3.977;
   b.rod('white',O(x0,depth,.048),s(x0,depth,3.11),.044,0xb7baba,10);
   b.box('white',...s(x0,depth,2.73),.511,.52,.041,a,0x215aa9);
   for(let sign of [-1,1])b.box('white',...s(x0,depth+.03*sign,2.73),.341,.124,.03,a,0xe7efea);
   const post=local(a,-467.686,322.024,H(-467.686,322.024));
   b.rod('white',post(0,0,.022),post(0,0,6.891),.071,0xbfc3bb,10,.57);
   addBox(...post(0,0,3.414),.134,6.864,.134,a);
   b.rod('white',post(0,0,5.314),post(.013,1.466,5.591),.032,0xc5c6bf,8);
   b.box('tint',...post(0,1.41,5.563),.318,.11,.633,a,0x4d5859);
   b.box('white',...post(0,1.418,5.501),.226,.036,.541,a,0xf5f4dd);
   const A=post(0,0,6.967),c=Math.cos(.419),d=Math.sin(.419);
   b.box('white',...A,1.566,.094,.821,[.419,a,0],0x636566);
   for(let i=0;i<6;i++)for(let j=-1;j<=1;j++){
     const h=j*.242,A=post((i-2.5)*.248,h*c+.062*d,6.967+.062*c-h*d);
     b.box('white',...A,.239,.034,.231,[.419,a,0],0x1e3044,false,false)
   }
   const paint=sign('慢 行','S L O W',{color:'#e2e1d9',ratio:1.232,pixels:382,tracking:.051});
   b.label(paint,...O(4.022,-3.023,.11),2.118,2.551,[-PI*.5,a-PI*.5,0]);
   paintedRoad(b,stop);
   return
 }
 for(let u of [-2.474,2.68])lightDot(...s(u,depth-.567,2.587),14.1,7.3,0xfff2c8);
 let l=O(2.331,2.771,.127);stop.platform=l;stop.bearing=Math.atan2(Math.sin(a+PI),-Math.cos(a+PI));
 for(let partner of stop.options){
  partner.place=stop;partner.platform=l
 }
 {
   let name=stop.name+' · 校巴'+(paired?'环线':stop.line+'路');
   if(stop.name==='慧园')name+=stop.index===1?'南行':'北行';
   const next=stop.circuit.stops[(stop.index+1)%stop.circuit.stops.length].name;
   const q=spawn(name,l[0],l[1]+1.601,l[2],x,y+1.491,z,'校巴',{station:index,stationName:stop.name,busLine:paired?0:stop.line,next,
    aliases:['公交','校园巴士','班车','bus',labels[stop.name]||''],desc:'按 E 上车 · '+(paired?'G 可换线':'下一站'+next)});
   stop.spawn=q
 }
 paintedRoad(b,stop);
}
export function stops(parent,circuits){
 let list=[];
 for(let c of circuits)for(let stop of c.stops){
  let similar=list.find(s=>s.name===stop.name&&Math.hypot(stop.x-s.x,stop.z-s.z)<.81);
  if(similar){similar.options.push(stop);continue}
  stop.options=[stop];list.push(stop)
 }
 let b=new Batch('校巴站 · 弧顶与候车椅',new T.Group(),172);
 for(let [i,s]of list.entries()){
  placeShelter(parent,b,s,['欣园总站','慧园','一号门','工学院','学生宿舍','荔园西'].includes(s.name),i);
 }
 placeShelter(parent,b,{name:'七号门南弯',legacy:true,x:-473.387,z:324.957,a:-.731171,options:[]},false,0);
 parent.add(b.flush());return list
}

