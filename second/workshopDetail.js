// designschool.sustech.edu.cn/cn/news/569.html — tables and studio supplies.
// /cn/news/570.html — DS202 cardboard chair prototypes. Original illustrative
// scale model, net and measurements. The chair and green folio are loose.
import {turn} from './common.js';

const paper=0xf3ede2,kraft=0xb58a58,edge=0x855b37,moss=0x395c55,graphite=0x40484d;
const page=[6,6,756,475],grid=[6,494,394,266],label=[411,494,351,152],scale=[411,666,351,40];
const ink='workshopInk',atlas=1024;
const studies=[[777,342,238,221],[777,578,238,267],[777,863,238,151],[5,779,323,236],[353,782,104,222]];
const uv=([x,y,w,h],l=0,r=1)=>[(x+l*w)/atlas,1-(y+h)/atlas,(x+r*w)/atlas,1-(y+h)/atlas,
 (x+r*w)/atlas,1-y/atlas,(x+l*w)/atlas,1-y/atlas];

// One studio-only atlas for the two curved pages, cutting grid, label and rule.
function stationery(k){
 const map=k.materials.make('工坊 · 纸板椅习作',atlas,atlas,c=>{
  const fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const line=(a,col='#325861',w=1.5,bg=null)=>{
   c.beginPath();for(let [x,y] of a)c.lineTo(x,y);
   if(bg){c.closePath();c.fillStyle=bg;c.fill()}
   c.strokeStyle=col;c.lineWidth=w;c.stroke()
  };
  const text=(s,x,y,n,col='#274650')=>{
   c.font='600 '+n+'px Arial,"PingFang SC","Noto Sans CJK SC",sans-serif';
   c.fillStyle=col;c.fillText(s,x,y)
  };
  const red='#ad5632',grey='#748789';
  fill(0,0,768,768,'#eee9da');
  for(let x=16;x<761;x+=16)fill(x,20,.6,445,'#d0d5c8');
  for(let y=22;y<466;y+=16)fill(18,y,730,.6,'#d0d5c8');
  text('DS202',32,54,29);text('FORM STUDY',184,52,20,red);
  text('纸板椅   /   展开图',411,52,25);text('03',699,53,25,red);
  for(let x of [32,409])fill(x,70,323,2,'#31535a');
  const form=(x,y,s,c1,c2)=>{
   c.save();c.translate(x,y);c.scale(s,s);
   line([[0,0],[94,36],[94,133],[0,96]],'#554b36',2,c1);
   line([[94,36],[154,0],[154,98],[94,133]],'#554b36',2,c2);
   line([[0,0],[60,-36],[154,0],[94,36]],'#554b36',2,'#f6dbac');
   line([[47,-104],[140,-71],[154,0],[60,-36]],'#554b36',2,c1);
   line([[34,55],[67,68],[67,122],[34,109]],'#705b45',2,'#eadfca');
   c.restore()
  };
  form(85,218,1.18,'#d8b485','#ae8152');
  for(let i=0;i<3;i++){
   fill(36+i*105,405,87,15,['#c39662','#c55b36','#436e69'][i]);
   text('0'+(i+1),36+i*105,448,15)
  }
  line([[429,180],[515,180],[515,104],[620,104],[620,180],[710,180],[710,281],[620,281],[620,364],[590,364],[590,322],[548,322],[548,364],[515,364],[515,281],[429,281]],'#375d63',2.5,'#efd8af');
  c.setLineDash([6,5]);
  for(const x of [515,620])line([[x,180],[x,281]],red,2);
  for(const y of [180,281])line([[515,y],[620,y]],red,2);
  c.setLineDash([]);line([[432,155],[504,155]],grey);text('90',459,145,14);
  line([[631,304],[631,350]],grey);text('1 : 4',663,335,17);
  text('FOLD',428,424,18,red);text('CUT',615,424,18);
  line([[484,417],[566,417]],red,2);line([[668,417],[725,417]],grey,2);
  const seam=c.createLinearGradient(346,0,423,0);
  for(const [p,a] of [[0,0],[.4,.092],[.5,.34],[.57,.14],[1,0]])seam.addColorStop(p,'rgba(38,25,12,'+a+')');
  fill(346,6,77,475,seam);
  fill(0,488,405,280,'#33695e');
  for(let j=0;j<=36;j++)fill(23+10*j,508,j%5 ? .79 : 1.43,240,j%5?'#64927f':'#babf93');
  for(let j=0;j<=24;j++)fill(23,508+j*10,360,j%5?.79:1.43,j%5?'#64927f':'#babf93');
  for(let j=0;j<8;j++)text(''+(j*5),20+50*j,505,9,'#d9d9ae');
  line([[23,508],[263,748]],'#9aad89',1);line([[383,508],[143,748]],'#9aad89',1);
  for(let j=0;j<24;j++){
   const x=36+(j*119)%223,y=521+(j*51)%189;
   line([[x,y],[x+79,y+16*Math.cos(j)]],'rgba(22,34,27,.38)',.72)
  }
  fill(407,488,360,164,'#ecebe0');fill(411,498,10,144,'#e9b643');
  text('DS202',443,548,39);text('STUDIO',634,547,22,red);fill(444,564,291,3,grey);
  text('CARDBOARD   /   03',443,612,26);
  fill(407,660,361,50,'#c3c8bf');
  for(let i=0;i<=100;i++){
   const x=418+i*3.37;
   fill(x,668,1,i%10?i%5?8:12:17,'#32464a');
   if(!(i%10))text(''+i/10,x-3,699,12)
  }
  // The corner of the atlas contains the bag screen print and four original
  // paper studies. The remaining space carries a folded sleeve and PET label.
  fill(768,0,256,1024,'#efe1d5');fill(0,768,768,256,'#f6f3e9');
  const umber='#ac6957',dim='#797974',sky='#3e7780';
  const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()};
  for(let i=0;i<430;i++){
   const x=771+246*((i*97)%431)/431,y=4+325*((i*53)%437)/437;
   fill(x,y,1+(i%4),1.54,'rgba(125,66,35,.089)')
  }
  c.save();c.translate(896,107);c.rotate(-.072);
  c.textAlign='center';text('WORKSHOP',0,0,23,'#a45e55');
  c.translate(-65,42);c.rotate(.078);
  line([[2,33],[29,1],[86,5],[126,37],[88,67],[19,64]],umber,4,'#d98c79');
  line([[19,52],[86,54],[124,31],[116,81],[87,108],[15,106],[2,74],[3,34]],umber,3,'#f3d4bc');
  for(let x of [29,67])dot(x,78,5,umber);
  line([[44,86],[49,90],[53,86]],umber,3);line([[86,53],[88,108]],umber,4);
  for(let i=0;i<3;i++)line([[103+i*6,57],[102+i*6,82]],umber,1.5);
  text('DS 202',52,143,16,umber);c.restore();
  for(let i of [-1,1]){
   const x=896+i*86;dot(x,205,6,umber);
   line([[x-7,227],[x+7,227]],umber,3);line([[x,220],[x,234]],umber,3);
  }
  const sheetInk=(x,y,w,h,n)=>{
   fill(x,y,w,h,'#f6f4ec');
   text('STUDY   0'+n,x+16,y+26,13,grey);
   fill(x+13,y+32,w-31,1.6,grey);
   if(n===1){
    for(let i=0;i<6;i++){
     const x0=x+18+Math.floor(i/3)*109,y0=y+47+(i%3)*57;
     line([[x0,y0],[x0+35,y0+12],[x0+39,y0+36],[x0+18,y0+42],[x0+2,y0+28],[x0,y0]],dim,1.8);
     line([[x0+17,y0+7],[x0+19,y0+39],[x0+43,y0+29]],sky,1);
     for(let j=0;j<4;j++)fill(x0+49,y0+5*j+16,23+j%2*9,1,grey)
    }
   }else if(n===2){
    for(let i=0;i<4;i++){
     const l=x+21+48*i;
     line([[l,y+81],[l+18,y+88],[l+32,y+144],[l+4,y+166],[l,y+81]],i%2?umber:sky,2.5);
     line([[l+4,y+166],[l+5,y+217],[l+32,y+204],[l+32,y+144]],grey,2);
    }
    for(let i=0;i<4;i++)fill(x+28,y+237+4*i,w*.63-i*13,1.3,sky);
   }else if(n===3){
    for(let i=0;i<5;i++)fill(x+18+(w-35)*i/5,y+51,(w-54)*.2,57,['#283740','#49727a','#b25b47','#e2bd65','#aa9880'][i]);
    for(let i=0;i<3;i++)fill(x+17,y+120+i*6,77+(i*23),1.5,dim);
   }else{
    form(x+55,y+118,.741,'#ece8df','#bcc8c4');
    for(let i=0;i<16;i++)fill(x+192,y+61+i*8,80+((i*13)%27),2,i%5?dim:sky)
   }
  };
  for(const [i,rect] of studies.entries())sheetInk(...rect,i+1);
  for(let i=0;i<9;i++)fill(347,798+i*18,116,1,'#c7dbdc');
  fill(351,799,4,190,'#c6776e');
  fill(478,785,277,111,'#f8f5ed');
  fill(478,789,277,23,'#3e7968');fill(478,869,277,21,'#5c9a83');
  text('WATER',496,851,32,'#377261');text('330',677,846,22,'#788992');
  for(let j=0;j<36;j++)fill(480+j*8,908,6,104,j%2?'#ebe3d9':'#c0bcb5');
 },false);
 k.mat[ink]=new k.T.MeshStandardMaterial({name:'二教 · 工坊纸样',map,vertexColors:true,roughness:.84,side:k.T.DoubleSide});
}

export function workshopDetail(k,tables,u){
 stationery(k);
 // workshopBench has a .039 m top centred .731 m above the floor.
 // The thin binding along x=0 is two millimetres taller than the top.
 const base=u+.7505;
 for(const [x,z]of tables)k.shadow(x-.14,z-.112,base-.0081,.222,.219);
 const at=(i,x,z,a=0)=>turn(k,tables[i][0]+x,tables[i][1]+z,a);
 const sheet=(f,x,y,z,w,d,rect)=>{
  k.face(ink,f.at(x-w/2,y,z+d/2),f.at(x+w/2,y,z+d/2),f.at(x+w/2,y,z-d/2),f.at(x-w/2,y,z-d/2),0xffffff,uv(rect))
 };
 const shade=(f,x,z,w,d,y=0)=>{
  const [a,h,b]=f.at(x,base+y-.0079,z);
  k.shadow(a,b,h,w,d,f.a)
 };
 const box=(f,x,y,z,w,h,d,c,id='edge')=>f.box(id,x,base+y+h*.5,z,w,h,d,c);
 // Build small cylinders in the existing edge batch. An open centre and
 // a separate kraft liner distinguish a paper tape roll from a solid puck.
 function ring(f,x,z,y,h,r,inside,c,top=c,n=14){
  const point=(i,q,t)=>f.at(x+Math.cos(i*2*Math.PI/n)*q,base+y+t,z+Math.sin(i*2*Math.PI/n)*q);
  for(let i=0;i<n;i++){
   const j=i+1;
   k.face('edge',point(i,r,0),point(i,r,h),point(j,r,h),point(j,r,0),c);
   k.face('edge',point(i,r,h),point(i,inside,h),point(j,inside,h),point(j,r,h),top);
   if(inside)k.face('edge',point(j,inside,0),point(j,inside,h),point(i,inside,h),point(i,inside,0),edge)
  }
 }
 function roll(f,r=.042){
  shade(f,0,0,r*3,r*3);
  ring(f,0,0,0,.021,r,r*.60,0xd5bb91,0xf0dfb1,19);
  ring(f,0,0,.019,.0023,r*.648,r*.575,0xb18655,paper,19);
  box(f,r+.014,.0004,0,.037,.0016,.017,0xe0cda6)
 }
 function glue(f){
  k.out.colliders.push({center:k.world(...f.at(0,base+.051,0)),cylinder:[.102,.016]});
  shade(f,0,0,.066,.058);
  ring(f,0,0,0,.012,.016,0,0xc4c9c3);
  ring(f,0,0,.012,.062,.0145,0,paper);
  ring(f,0,0,.025,.026,.0148,0,0x385d9c);
  ring(f,0,0,.05,.005,.0149,0,0xefaa48);
  ring(f,0,0,.073,.029,.015,0,0x254781,0x4772a9);
 }

 function folio(f){
  shade(f,0,0,.374,.272);
  box(f,0,.0021,0,.288,.0055,.182,moss);
  for(let i of [-1,1])box(f,i*.071,.0076,0,.139,.009,.174,0xd7ceba);
  // A shallow double arch through the gutter. Both pages share one drawing.
  const paperAt=(t,d)=>f.at((t-.5)*.28,base+.0176+.0107*Math.sin(Math.PI*2*Math.abs(t-.5)),d);
  for(let i=0;i<16;i++){
   const l=i/16,r=(i+1)/16;
   k.face(ink,paperAt(l,.087),paperAt(r,.087),paperAt(r,-.087),paperAt(l,-.087),0xffffff,uv(page,l,r));
   for(let s of [-1,1]){
    const x=s>0?l:r,X=s>0?r:l;
    k.face('edge',f.at((x-.5)*.28,base+.015,s*.087),f.at((X-.5)*.28,base+.015,s*.087),
      paperAt(X,s*.087),paperAt(x,s*.087),[0xc4b79d,0xd3c6ad,paper,paper])
   }
  }
  box(f,.108,.009,.099,.027,.001,.029,0xcc5c37);
  box(f,-.066,.009,-.094,.019,.001,.024,0xc79b44)
 }
 // Build directly in the rigid body's local frame. k.under keeps each
 // original set of card faces in one batch per material, clear of the desk.
 function loose(f,name,y,z,size,mass,draw,hull){
  const {T,out}=k,mesh=new T.Group(),pos=k.world(...f.at(0,base+y,z)),yaw=k.worldYaw(f.a);
  const at=(x,h,d)=>[x,h-base-y,d-z];
  const local={at,box:(id,x,h,d,...args)=>k.box(id,...at(x,h,d),...args)};
  k.under(mesh,()=>draw(local));
  mesh.name=name;mesh.position.fromArray(pos);mesh.rotation.y=yaw;
  // The prop controller hides this shadow while held and projects it onto
  // the first surface below the released body. Each shadow has its own opacity.
  const shadow=new T.Mesh(new T.PlaneGeometry(size[0]*1.53,size[2]*1.45),k.mat.shadow.clone());
  shadow.name=name+' · 接触阴影';shadow.rotation.set(-Math.PI/2,yaw,0,'YXZ');
  shadow.position.set(pos[0],pos[1]-size[1]*.5+.001,pos[2]);shadow.renderOrder=-2;
  out.loose.add(mesh,shadow);
  out.toys.push({mesh,shadow,pos,size,yaw,hull,mass,name,label:'拿起'+name,friction:.76,bounce:.04,drag:.48})
 }
 function study(f){
  // Scored card side walls, doubled seat, vertical web, inclined back.
  const ground=.007;
  for(let s of [-1,1]){
   box(f,s*.062,ground,0,.005,.079,.107,kraft);
   box(f,s*.057,ground,-.034,.005,.079,.039,0xc8a275);
   box(f,s*.062,ground+.065,0,.0056,.004,.107,edge);
   box(f,s*.035,ground,.044,.055,.067,.006,0xc49c69);
   box(f,s*.039,ground+.065,.045,.044,.009,.006,edge)
  }
  box(f,0,ground,-.047,.117,.079,.006,0x99703e);
  box(f,0,ground,-.005,.004,.078,.091,0xb28957);
  box(f,0,ground+.076,0,.132,.004,.111,edge);
  box(f,0,ground+.080,0,.133,.004,.112,0xd6b280);
  for(let n=0;n<24;n++){
   box(f,-.063+n*.0054,ground+.077,.0558,.002,.0025,.0012,0xdcb988)
  }
  const p=(x,y,z)=>f.at(x,base+ground+y,z);
  const A=p(-.066,.081,-.049),B=p(.066,.081,-.049),C=p(.066,.172,-.067),D=p(-.066,.172,-.067);
  const E=p(-.066,.081,-.055),F=p(.066,.081,-.055),G=p(.066,.172,-.073),H=p(-.066,.172,-.073);
  k.face('edge',A,B,C,D,[0xab7541,0xbb8d58,0xe9c695,0xe4c08f]);
  k.face('edge',F,E,H,G,kraft);k.face('edge',D,C,G,H,edge);
  k.face('edge',B,F,G,C,edge);k.face('edge',E,A,D,H,edge);
 }
 function rule(f,y=0){
  shade(f,0,0,.321,.048,y);
  box(f,0,y,0,.261,.0024,.029,0xa2abac);
  sheet(f,0,base+y+.0034,0,.26,.028,scale)
 }
 function setSquare(f){
  // Hollow drafting triangle on the short edge of the mat.
  const p=(x,z)=>f.at(x,base+.0084,z);
  const a=[p(-.052,.058),p(.052,.058),p(-.052,-.063)];
  const b=[p(-.039,.045),p(.026,.045),p(-.039,-.035)];
  for(let i=0;i<3;i++){
   const j=(i+1)%3;k.face('edge',a[i],a[j],b[j],b[i],0xc6cbb8)
  }
 }
 // Very thin paper and raised corners use two-sided faces. Larger stacks
 // also have a physical top for items put back down on the work surface.
 function papers(j,x,z,a,w,d,drawing=0,count=2,lift=0){
  const f=at(j,x,z,a);
  shade(f,0,0,w+.076,d+.077,lift);
  const block=Math.max(0,count-3)*.00147;
  if(block){
   box(f,0,lift,0,w,block,d,0xddd9cf);
   f.solid(0,base+lift+.5*block,0,w,block,d)
  }
  const leaves=Math.min(count,3);
  for(let i=0;i<leaves;i++){
   const q=at(j,x-.009*i,z+.006*i,a+.048*i*(i%2?1:-1)),last=i===leaves-1;
   const y=base+(Math.abs(x)<w*.6?.0026:.0017)+lift+block+i*.00112;
   const rect=last?studies[drawing]:[368,784,91,205];
   const z0=d*.5,z1=d*-.5,l=-w*.5,r=w*.5;
   const liftX=last?.012:.005;
   const A=q.at(l,y,z0),B=q.at(r-.031,y,z0),C=q.at(r-.031,y,z1),D=q.at(l,y,z1);
   const sep=1-.031/w;
   k.face(ink,A,B,C,D,0xffffff,uv(rect,0,sep));
   k.face(ink,B,q.at(r,y+liftX,z0),q.at(r,y+.002,z1),C,0xffffff,uv(rect,sep,1))
  }
 }
 function pencil(j,x,z,a,c=0xe7b24a,L=.158,y=.008){
  const f=at(j,x,z,a);
  box(f,0,y,0,L,.007,.007,c);
  box(f,-L*.5-.004,y+.001,0,.009,.005,.005,0xdfbc8f);
  box(f,-L*.5-.01,y+.002,0,.004,.003,.003,0x29313b);
  box(f,L*.5-.009,y-.0003,0,.012,.008,.008,0xb7bcbe)
 }
 // Ribbed PET bottles, with the label wrapped around the body. All use
 // the existing transparent batch for the shoulder and neck.
 function bottle(f,tea=false){
  shade(f,0,0,.118,.121);
  const n=12,H=tea?.174:.196,R=tea?.035:.032;
  const p=(i,r,h)=>f.at(Math.sin(i*2*Math.PI/n)*r,base+h,Math.cos(i*2*Math.PI/n)*r);
  const band=(r,h,R,H,tint,material='edge',label=false)=>{
   for(let i=0;i<n;i++){
    const a=i%(n/2);
    k.face(material,p(i,r,h),p(i+1,r,h),p(i+1,R,H),p(i,R,H),tint,
     label?uv([478,785,277,111],a/6,(a+1)/6):undefined)
   }
  };
  const cap=tea?0xdc8838:0x315cbb;
  const shell=tea?0xe8bf64:0xc8e6e1;
  band(R*.91,0,R,.013,shell,'clear');
  band(R,.013,R,H-.055,shell,'clear');
  band(R,H-.055,.015,H-.031,shell,'clear');
  band(.015,H-.031,.015,H-.019,0xbbd5d1,'clear');
  for(const y of [.013,.029,H-.061])band(R+.0006,y,R+.0006,y+.0024,0xa9bfbb,'clear');
  ring(f,0,0,0,.011,R*.845,0,tea?0xbc7d2d:0x7f9498);
  if(tea)ring(f,0,0,.011,.061,R*.947,0,0xb57524,0xd38723);
  band(R+.0008,.049,R+.0008,.092,tea?0xffbf74:0xffffff,ink,true);
  ring(f,0,0,H-.021,.021,.016,0,cap,tea?0xd47e26:0x4878c2);
  ring(f,0,0,H-.026,.003,.016,0,0xd0dbd9);
  k.out.colliders.push({center:k.world(...f.at(0,base+H*.5,0)),cylinder:[H,R]})
 }
 function clip(f,h=.006){
  const coat=0x3a3a3d;
  box(f,0,h,0,.029,.011,.012,coat);
  for(let s of [-1,1]){
   box(f,s*.007,h+.012,.009,.002,.0018,.019,0xb2b1a5)
  }
  box(f,0,h+.012,.018,.015,.0018,.002,0xb2b1a5)
 }
 // The photographer looks across the back of the near chair. Model the
 // cloth as a folded pouch, with an irregular hem and two straps carried
 // over the rounded upper lip of the backrest.
 function tote(){
  const t=at(1,.46,-1.202,Math.PI);
  const x=(s,v)=>s*(.162+.024*v)+.012*(1-v)+.006*Math.sin(6*s+2*v);
  const height=(s,v)=>.185+.344*v+.019*s*s+.024*v*Math.sin(5*s+.6);
  function p(s,v,side){
   const crease=.009*Math.sin(s*11+v*4)+.004*Math.sin(s*24-v*5);
   const z=.053-.034*s*s+.014*(1-v)+crease;
   return t.at(x(s,v),u+height(s,v),side*z+.016*(1-v))
  }
  function cloth(a,b,c,d,colour){k.face('edge',a,b,c,d,colour)}
  const n=14,m=7;
  for(let i=0;i<n;i++){
   const l=i/n,r=(i+1)/n,a=2*l-1,b=2*r-1;
   for(let j=0;j<m;j++){
    const e=j/m,h=(j+1)/m,rect=[774+243*l,4+324*(1-h),243/n,324/m];
    k.face(ink,p(a,e,1),p(b,e,1),p(b,h,1),p(a,h,1),0xffffff,uv(rect));
    cloth(p(b,e,-1),p(a,e,-1),p(a,h,-1),p(b,h,-1),0xdbb59e);
    if(j===m-1){
     cloth(p(a,e,-1),p(b,e,-1),p(b,h,-1),p(a,h,-1),0x967366);
     cloth(p(b,e,1),p(a,e,1),p(a,h,1),p(b,h,1),0xbe9380);
    }
    if(!i)cloth(p(a,e,-1),p(a,e,1),p(a,h,1),p(a,h,-1),0xe6c3ab);
    if(i===n-1)cloth(p(b,e,1),p(b,e,-1),p(b,h,-1),p(b,h,1),0xdcb8a4)
   }
   cloth(p(a,0,-1),p(b,0,-1),p(b,0,1),p(a,0,1),0xd6b49e);
   const seam=(s,y)=>{const q=p(s,1,1);q[1]+=y;q[2]-=.0019;return q};
   cloth(seam(a,-.009),seam(b,-.009),seam(b,.001),seam(a,.001),0xf7e4d0);
   cloth(p(a,.852,1),p(b,.852,1),p(b,.852,-1),p(a,.852,-1),0x846259)
  }
  for(const side of [-1,1]){
   const path=(s)=>{
    const h=height(.594*s,1),z=side*.042;
    return [[.108*s,h-.009,z],[.092*s,.638,z*.57-.011],[.073*s,.727,z*.41-.039],
     [.06*s,.777,z*.19-.064],[.052*s,.81,-.085],[.046*s,.811,-.112],[.041*s,.791,-.135]]
   };
   const pts=[...path(-1),...path(1).reverse()];
   const strap=(i,s)=>{
    const [a,h,z]=pts[i],left=i<=6?-1:1;
    const bend=i===6||i===7?1:i===5||i===8?.29:0;
    return t.at(a-.011*s*left*(1-bend),u+h+.002*side+.009*s*bend,z+.011*side-.008*s*bend)
   };
   for(let j=0;j<pts.length-1;j++)
    k.face(ink,strap(j,-1),strap(j,1),strap(j+1,1),strap(j+1,-1),0xffffff,uv([775,26,34,166]))
  }
  k.shadow(t.at(0,0,0)[0],t.at(0,0,0)[2],u,.431,.211)
 }
 // Near the glazed partition. The mat crosses the original centre seam.
 const mat=at(0,-.003,.292,.068);
 shade(mat,0,0,.531,.364);box(mat,0,.0021,0,.398,.0044,.268,moss);
 sheet(mat,0,base+.007,0,.397,.267,grid);
 // Desk collision stops at u+.750. Include the mat up to its printed face.
 mat.solid(0,base+.002,0,.398,.010,.268);
 // Side profile follows the feet, seat overhang and thin reclining back.
 // Keep the local origin at the envelope centre for the player's hand sweep.
 const profile=[[.0645,0,-.0535],[.0645,0,.0535],[.0665,.076,.056],
  [.0665,.084,.056],[.0665,.084,-.056],[.066,.172,-.067],[.066,.172,-.073]];
 const hull=[];
 for(let [w,y,z] of profile)for(let side of [-1,1])hull.push(side*w,y-.086,z+.0085);
 loose(at(0,.075,.298,2.62),'纸板椅模型',.093,-.0085,[.133,.172,.129],.061,study,new Float32Array(hull));
 setSquare(at(0,-.118,.298,-.14));
 rule(at(0,.568,-.013,.173));roll(at(0,-.715,.009,.37));glue(at(0,.17,.015));
 // Short trial folds of buff card.
 const fold=at(0,.094,-.331,.138);
 box(fold,0,.0036,0,.229,.003,.152,kraft);
 shade(fold,0,0,.287,.217);
 for(let i=0;i<7;i++){
  const x=-.094+i*.027;
  const p=(x,y,z)=>fold.at(x,base+.007+y,z);
  const y=i%2 ? .048 : 0,Y=.048-y;
  const a=p(x,y,.065),b=p(x+.027,Y,.065),c=p(x+.027,Y,-.065),d=p(x,y,-.065);
  k.face('edge',a,b,c,d,i%2?0xd3a465:0xe4c18c);
  k.face('edge',d,c,b,a,0x9c7346)
 }
 // Printer-side table. One open process book and a shallow tool tray.
 folio(at(1,.041,-.333,3.086));glue(at(1,-.522,-.11));
 const tray=at(1,-.738,-.034,.058);
 shade(tray,0,0,.335,.165);box(tray,0,.0005,0,.232,.006,.101,0x344c66);
 for(let s of [-1,1]){
  box(tray,0,.006,s*.049,.232,.025,.005,0x496588);
  box(tray,s*.114,.006,0,.006,.025,.098,0x405a73)
 }
 for(let i=0;i<5;i++){
  const L=.169-.012*(i%3),z=-.035+i*.017;
  box(tray,.014,.007,z,L,.012,.012,[0xe9b934,0xb94432,0x67807f,0xcac3ab,0x324144][i]);
  box(tray,.008-L*.5,.007,z,.012,.012,.011,0xdcb387)
 }
 box(tray,-.013,.011,.053,.033,.014,.006,0xbdc8cc);
 const cup=at(1,.357,.276);
 shade(cup,0,0,.111,.108);
 ring(cup,0,0,0,.096,.032,.029,0x8aaba0,0xdee1d8,17);
 ring(cup,0,0,.053,.023,.0325,.032,paper,paper,17);
 ring(cup,0,0,.096,.004,.034,.029,0xbfcec3,0xeae8d9,17);
 roll(at(1,-.255,-.278,-.328));
 // Prototype materials opposite the movable cutting base; keep the entire
 // left hand side of the rear table clear around that interaction.
 const pieces=at(2,.494,.008,.078);
 shade(pieces,0,0,.387,.095);
 for(let i=0;i<5;i++){
  const w=.266+.027*(i%3);
  box(pieces,.021*(i%2),0,(i-2)*.011,w,.007,.009,[0xce9764,0xe3ba79,0xab804f][i%3],'honey')
 }
 for(let x of [-.073,.08])box(pieces,x,.007,0,.014,.001,.056,0x78583a);
 const cards=at(2,.131,.297,-.087);
 shade(cards,0,0,.213,.289);
 box(cards,0,0,0,.147,.011,.208,kraft);
 for(let i=0;i<5;i++){
  const v=at(2,.109+i*.006,.259+i*.014,-.16+.067*i);
  box(v,0,.011+i*.0023,0,.11,.002,.129,[0xe4c6a0,0xcb673b,0xd3ba55,0x54887d,0x27485a][i]);
  box(v,0,.013+i*.0023,.052,.091,.0007,.012,0xd9d5bc)
 }
 rule(at(2,.065,-.351,-.31),.0108);roll(at(2,-.468,.019,-.065),.035);
 // Return tray on the window side with upright scrap card.
 const bin=at(3,-.12,.215,.078);
 shade(bin,0,0,.253,.249);
 box(bin,0,0,0,.191,.008,.149,0x815a3b);
 for(let s of [-1,1]){
  box(bin,s*.093,.008,0,.005,.077,.145,kraft);
  box(bin,0,.008,s*.072,.185,.077,.005,0xd2ab79)
 }
 for(let i=0;i<6;i++){
  const h=[.193,.162,.155,.092,.121,.114][i];
  box(bin,.014*(i%3)-.018,.008,-.057+i*.022,.118+.01*(i%2),h,.008,[paper,0xae7952,0x798677,0xbc4f32,paper,0x796859][i]);
 }
 const pad=at(3,.084,-.341,2.961);
 // The green cover spans the raised joint of the paired desktop.
 at(3,0,0).solid(0,base-.0035,0,tables[3][2],.014,1.147);
 loose(pad,'DS202 样册',.0147,0,[.243,.0222,.161],.238,f=>{
  box(f,0,.0036,0,.237,.018,.159,0xc9aa77);
  box(f,0,.0216,0,.243,.003,.161,0x496964);
  sheet(f,0,base+.0258,0,.17,.074,label)
 });
 glue(at(3,-.56,0));roll(at(3,.589,.008,.154),.041);
 // The four benches are used differently. Keep the three movable models
 // unobstructed and place the stationery beyond their landing rectangles.
 // 0 — Cutting mat, folded test pieces and a nearly completed chair.
 papers(0,-.581,-.299,.118,.395,.297,3,3);
 papers(0,.645,-.34,-.127,.361,.218,2);
 papers(0,-.508,.326,-.162,.351,.24,1);
 papers(0,.517,.268,.117,.238,.207,0);
 bottle(at(0,.353,.024),true);
 pencil(0,.571,-.298,-.156,0x39465f,.156,.009);
 clip(at(0,-.681,-.182,.39),.008);
 // 1 — The near workbench, with a water bottle, open book and loose plans.
 tote();
 papers(1,.462,-.397,.066,.42,.268,4,2);
 // Notes and discarded colour samples between the tool tray and glue.
 papers(1,-.091,.301,.201,.263,.192,0,2);
 papers(1,-.328,.035,-.134,.146,.104,4,2);
 const scraps=at(1,-.086,.298,.35);
 box(scraps,.044,.0044,-.033,.131,.0018,.034,0xb6935c);
 box(scraps,.007,.0062,-.014,.058,.002,.029,0xb95736);
 pencil(1,-.142,.309,-.22,0x657579,.146,.0086);
 const swatch=at(1,-.335,.039,.297);
 box(swatch,0,.004,0,.091,.007,.044,0x788b76);
 box(swatch,-.009,.011,0,.072,.001,.032,0xddcba6);
 papers(1,.76,.305,-.166,.235,.212,4,2);
 papers(1,-.611,.34,-.226,.414,.239,1,2);
 papers(1,-.645,-.278,.158,.338,.161,2,2);
 bottle(at(1,-.394,-.139));
 const kit=at(1,.539,.202,-.18);
 shade(kit,0,0,.201,.147);
 ring(kit,0,0,0,.037,.066,0,0x393e48,0x35435a);
 ring(kit,0,0,.036,.008,.061,0,0xb9835a,0xe1cab0);
 ring(kit,0,0,.043,.031,.038,0,0x414561,0x5a5b62);
 ring(kit,0,0,.074,.007,.042,0,0xf3d59e);
 box(kit,.014,.08,-.011,.058,.129,.044,0xf9efda);
 box(kit,.015,.118,-.034,.044,.053,.003,0x899997);
 for(let i=0;i<8;i++)box(kit,.062*Math.sin(i*.785),.009,.062*Math.cos(i*.785),.009,.008,.008,0xdfb478);
 const scissors=at(1,.22,.074,.486);
 for(let s of [-1,1]){
  ring(scissors,-.049,s*.021,.001,.011,.022,.013,0xaf4236,0xe06545,10);
  const blade=at(1,.25,.058,.486+s*.171);
  box(blade,.007,.004+s*.001,.007*s,.116,.002,.011,0xbbbdb8)
 }
 pencil(1,.207,-.114,-.839,0x413c3a,.173,0);
 pencil(1,-.447,.135,.184,0x28456b,.189,0);
 pencil(1,.721,-.172,-.061,0x9f6d38,.173,0);
 clip(at(1,-.482,.31,-.23),.008);
 clip(at(1,.323,-.36,-.49),.009);
 // 2 — A neat pile of reference sheets and samples against the shelving.
 papers(2,-.599,-.289,-.137,.368,.246,0,22);
 papers(2,.071,-.292,.019,.204,.209,4,6);
 papers(2,.596,-.318,.156,.391,.294,3,6);
 papers(2,.592,.325,.087,.344,.229,4,7);
 bottle(at(2,.314,.121));
 pencil(2,.574,-.318,-.423,0xc99636,.16,.012);
 pencil(2,-.339,-.216,.681,0x693c35,.172,.002);
 // 3 — Tools, scrap and a bottle beside the large window.
 papers(3,.525,.313,-.04,.362,.277,3,2);
 papers(3,-.56,-.32,.211,.412,.244,1,2);
 papers(3,-.605,.284,.126,.329,.212,0,3);
 papers(3,.585,-.306,-.111,.274,.225,2,3);
 bottle(at(3,-.378,.034),true);
 glue(at(3,.395,.102));
 pencil(3,.619,.278,.239,0x234848,.16,.008);
 pencil(3,-.609,-.354,-.365,0xe5a54c,.148,.008);
 // The dark rolled portfolio on top of the cubbies in the reference.
 const tube=turn(k,36.47,37.866,Math.PI*.5);
 k.shape('inside','cushion',tube.at(0,u+2.011,0),[.679,.149,.211],0x3f3931,tube.a);
 for(const x of [-.22,.222]){
  tube.box('edge',x,u+2.088,0,.036,.006,.188,0x272c2c);
  for(let s of [-1,1])tube.box('edge',x,u+2.014,s*.105,.036,.134,.004,0x252b2d)
 }
}

