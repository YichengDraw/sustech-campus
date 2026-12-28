// Library print stations. Cabinet and touchscreen proportions follow the
// library service photograph. The map, terminal screens and print jobs are
// local to the simulation. No accounts, submission endpoints or real billing.
import mark from '../src/letters.json';
const chart={
  lynn:{name:'琳恩图书馆',en:'LYNN LIBRARY',ink:'#186254',shade:'#477473',
    rows:[
      ['01','安静学习区与报刊区','入口服务台、思库推荐、协作学习区','G101–G105  讨论间    110、111  报告厅'],
      ['02','阅览区与数字媒体空间','视听资料、扫描与 3D 打印演示','204  录音棚    205  数字媒体空间'],
      ['03','讨论间与特藏室','展览空间、电脑区和培训教室','G301–G306  讨论间    G307  特藏室    G309  培训教室']
    ]},
  hanyong:{name:'涵泳图书馆',en:'HANYONG LIBRARY',ink:'#15737a',shade:'#2e6773',
    rows:[
      ['01','阶梯阅览区与协作学习区','展览区、茶水间、电脑区与教师活动室','101  报告厅    105、106  讨论间'],
      ['02','安静学习区','书架、阅览桌与露台花园','201、202  讨论间']
    ]}
};
function emblem(c,x,y,w,col){
  const shape=mark.emblem;
  c.save();c.translate(x+.5*w,y+shape.h*w*.5);c.scale(w,-w);c.fillStyle=col;
  for(const q of shape.shapes){
    c.beginPath();
    for(const seq of q){
      for(let i=0;i<seq.length;i++)c[i?'lineTo':'moveTo'](...seq[i]);
      c.closePath();
    }
    c.fill('evenodd');
  }
  c.restore();
}
const font='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
function welcome(c,book,which){
  const stripe=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const type=(s,x,y,h,weight=400,col='#fbfffb')=>{
    c.textAlign='left';c.font=weight+' '+h+'px '+font;c.fillStyle=col;c.fillText(s,x,y,755-x);
  };
  stripe(0,0,768,1086,'#fffef9');
  stripe(26,26,716,245,book.ink);stripe(26,271,716,8,'#db9353');
  emblem(c,58,86,63,'#fbfff3');type('南方科技大学图书馆',142,101,27,500);
  type(book.name,59,195,54,700);
  type(book.en+'      /      VISITOR GUIDE',60,235,18,500,'#dfebe4');
  type('楼层导览',54,365,34,600,book.ink);
  type('当前楼层   '+which+'F',526,364,23,500,book.shade);
  for(let i=0;i<book.rows.length;i++){
    const [n,title,a,b]=book.rows[i],y=406+190*i;
    stripe(56,y,654,2,i+1===which?'#d0874b':'#cbd4ce');
    stripe(56,y+32,90,90,i+1===which?'#c57543':book.ink);
    type(n,76,y+93,40,700);
    type(title,177,y+54,30,600,book.ink);
    type(a,177,y+98,22,400,'#373f3e');type(b,177,y+133,19,500,book.shade);
  }
  stripe(55,992,655,3,book.ink);
  type('南方科技大学     ·     校园漫游',56,1038,19,500,book.shade);
  type('模拟导览页',603,1038,17,400,'#747c79');
}
function paintPanel(c,book,pct,phase){
  if(!c)return;
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const type=(s,x,y,h,b=400,col='#f0fbf9')=>{
    c.textAlign='left';c.fillStyle=col;c.font=b+' '+h+'px '+font;c.fillText(s,x,y,596-x);
  };
  const g=c.createLinearGradient(0,0,512,409);
  g.addColorStop(0,'#173443');g.addColorStop(1,'#235369');
  rect(0,0,608,436,g);
  emblem(c,34,49,42,'#eff5ef');type(book.name+'   /   自助文印',96,59,24,500);
  rect(35,90,537,2,'#557979');
  type(phase===1?'正在打印':phase===2?'请取走导览页':'楼层导览',36,167,43,600);
  type('A4 彩色       1 份',39,219,24,400,'#b5d7d6');
  if(phase===1){
    rect(40,282,516,19,'#355e69');rect(40,282,pct*516,19,'#f3a463');
    type((pct*100|0)+'  %',39,353,24,500);
  }else{
    rect(40,258,233,69,phase===2?'#417c71':'#be763b');
    type(phase===2?'打印完成':'打印导览页',74,303,29,600);
  }
  type('校内漫游    ·    文印演示',38,400,18,400,'#b3c7c9');
}
export function addPrinter(p,site,floor,x,y,z,yaw=0){
  const {T,world,local,box,stamp,bar,shadow,collider,canvas,map,loose,toys,group,materials,interact,lightMaterial,angle=0}=p;
  const guide=chart[site],base=new T.Group();
  base.name=guide.name+' · '+floor+'F 自助文印';base.position.set(x,y,z);base.rotation.y=yaw;
  group.add(base);
  const pos=(u,h,v)=>{const q=local(x,z,yaw,u,v);return [q[0],h+y,q[1]]};
  const b=(u,h,v,w,H,d,key,c,pitch=0)=>box(...pos(u,h,v),w,H,d,key,c,yaw,false,pitch);
  const oc=(u,h,v,w,H,d)=>collider(...pos(u,h,v),w,H,d,yaw);
  const rail=(a,b,r,c)=>bar(pos(...a),pos(...b),r,'metal',c,10);
  const screen=(u,h,v,w,H,key,c,tilt=0)=>{
    const paint=map(c),m=new T.MeshStandardMaterial({map:paint,roughness:.408,metalness:.076});
    if(key==='screen'){m.emissive.set(0xffffff);m.emissiveMap=paint;m.emissiveIntensity=.536;}
    lightMaterial(m,'inside',.14,.19);materials.add(m);
    const plane=new T.Mesh(new T.PlaneGeometry(w,H),m);
    plane.position.set(u,h,v);plane.rotation.x=tilt;base.add(plane);return plane;
  };
  const silver='#b2afa4',gun='#373938',cream='#e8e4db',grey='#958f82',blue='#1e4e9b';
  // Powder-coated cabinet with an arched two-colour bezel and recessed
  // contactless target. Arc chords follow the bends of the sheet metal.
  const L=-.387;
  b(L,.024,-.042,.458,.043,.409,'metal','#939392');
  b(L,.49,-.056,.474,.922,.395,'metal',silver);
  b(L,.949,-.07,.458,.379,.329,'metal','#949485');
  b(L,.793,.144,.124,.092,.009,'inside','#1f1e21');
  for(const d of [1,-1])for(let i=0;i<3;i++){
    const r=.021+.006*i;
    for(let j=0;j<4;j++){
      const a=(j-2)*.361,at=t=>[L+d*r*Math.cos(t),.793+r*Math.sin(t),.149];
      rail(at(a),at(a+.36),.00112,'#dedfd4');
    }
  }
  b(L,.793,.148,.021,.019,.003,'metal','#939697',.3);
  const label=canvas(232,232);
  if(label)emblem(label,5,116,222,'#eb9c49');
  const logo=screen(L,.522,.1425,.241,.241,'inside',label);
  logo.material.alphaTest=.21;logo.material.roughness=.681;
  const slope=-.303,origin=[L,1.231,.083];
  // Smooth the rolled blue lip with a radius that widens towards the display.
  // Successive rings use the measured taper on the pictured sign-in terminal.
  const bezel=(rows,paint,back)=>{
    const P=[],I=[];
    for(const [w,h,v] of rows){
      const r0=Math.min(.014,Math.abs(v-back)*.55);
      for(const side of [-1,1])for(let k=0;k<5;k++){
        const a=(side<0?4-k:k)*Math.PI*.125;
        P.push(L+side*(w*.5-r0+r0*Math.sin(a)),h,v-r0+r0*Math.cos(a));
      }
      P.push(L+w*.5,h,back,L-w*.5,h,back);
    }
    for(let j=0;j+1<rows.length;j++)for(let k=0;k<12;k++){
      const a=j*12+k,b=j*12+(k+1)%12;
      I.push(a,b,b+12,a,b+12,a+12);
    }
    for(let k=1;k<11;k++){
      const a=(rows.length-1)*12;
      I.push(0,k+1,k,a,a+k,a+k+1);
    }
    const g=new T.BufferGeometry();g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));
    g.computeVertexNormals();
    const m=new T.MeshStandardMaterial({color:paint,roughness:.311,metalness:.254,side:T.DoubleSide});
    lightMaterial(m,'metal',.185,.245);materials.add(m);
    const obj=new T.Mesh(g,m);obj.receiveShadow=true;obj.castShadow=true;base.add(obj);
  };
  bezel([[.472,.904,.137],[.473,1.001,.147],[.471,1.091,.132],[.466,1.278,.079],[.452,1.401,.042],
         [.449,1.437,.028],[.402,1.452,.026],[.324,1.468,.024],[.227,1.477,.024],[.089,1.484,.024]],cream,-.212);
  bezel([[.226,.891,.142],[.257,.896,.146],[.279,.911,.148],[.311,.933,.152],[.341,.961,.157],
        [.375,.997,.164],[.399,1.031,.17],[.407,1.068,.174],[.405,1.121,.162],
        [.398,1.224,.133],[.392,1.374,.083],[.378,1.421,.066],[.339,1.448,.059],
        [.272,1.466,.051],[.142,1.482,.046],[.037,1.486,.045]],blue,-.04);
  const shifted=r=>[L,origin[1]-Math.sin(slope)*r,origin[2]+Math.cos(slope)*r];
  b(...shifted(.059),.374,.279,.014,'inside','#152124',slope);
  const panel=canvas(608,436);
  paintPanel(panel,guide,0,0);
  const image=screen(...shifted(.0668),.359,.258,'screen',panel,slope);
  oc(L,.711,-.025,.481,1.413,.444);
  // Paper drawers, tray and exit rollers.
  const R=.256;
  b(R,.018,-.018,.592,.036,.579,'inside',gun);
  b(R,.203,-.031,.636,.373,.603,'metal','#97907f');
  for(const d of [-1,1]){
    b(R+d*.157,.205,.28,.309,.359,.034,'metal',silver);
    b(R+d*.157,.348,.297,.142,.014,.012,'metal','#726f6a');
  }
  stamp('cyl12','metal','#655f55',...pos(R+.051,.203,.302),.009,.009,.009,yaw,Math.PI*.5);
  b(R,.557,-.035,.619,.334,.612,'inside',cream);
  b(R,.724,-.028,.622,.023,.611,'inside',gun);
  b(R,.849,-.278,.611,.241,.113,'inside','#343433');
  b(R-.288,.849,-.101,.037,.238,.277,'inside',gun);
  b(R+.209,.838,-.012,.208,.195,.527,'inside',cream);
  b(R+.265,.841,.254,.049,.055,.008,'inside','#b0afa7');
  b(R+.266,.84,.26,.031,.046,.007,'screen','#b6d6cb');
  b(R-.065,.741,.217,.339,.012,.379,'inside','#484948');
  for(let j=0;j<5;j++){
    b(R-.198+j*.064,.758,-.112,.025,.041,.041,'inside','#575755');
    rail([R-.212+j*.064,.76,-.097],[R-.183+j*.064,.76,-.097],.019,'#313632');
  }
  b(R,.957,-.032,.617,.094,.585,'inside',cream);
  b(R,1.017,-.035,.614,.019,.571,'inside',gun);
  b(R,1.046,-.044,.601,.045,.571,'inside',cream);
  b(R-.178,1.107,-.068,.243,.108,.518,'inside','#d4d1ca');
  b(R-.177,1.169,-.068,.248,.031,.523,'inside','#4b4849');
  b(R+.102,1.092,-.123,.308,.026,.394,'inside',cream,-.166);
  b(R+.069,1.131,-.138,.276,.021,.346,'metal','#4f4a48',.217);
  for(const d of [-1,1])b(R+.075,1.128,-.138+d*.121,.242,.053,.017,'inside','#55524d',.168);
  // Inclined operation console with a touch panel and mechanical keypad.
  b(R,.934,.301,.476,.044,.165,'inside',cream,.335);
  b(R,.955,.308,.449,.013,.151,'metal','#41413e',.335);
  b(R-.048,.968,.308,.232,.009,.126,'metal','#203437',.335);
  const monitor=canvas(440,226);
  function readout(phase,progress){
    const c=monitor;if(!c)return;
    const draw=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h)};
    draw(0,0,440,226,'#cedad9');draw(0,0,438,45,'#305264');
    c.textAlign='left';c.fillStyle='#f3faf7';c.font='500 24px '+font;
    c.fillText(['待机','正在处理','打印完成'][phase],17,32);
    c.font='500 18px '+font;c.fillText('1 / 1',365,31);
    draw(17,61,111,146,'#728893');draw(19,63,107,142,'#edf3eb');
    draw(24,69,97,32,guide.ink);
    for(let n=0;n<3;n++){
      draw(25,109+30*n,18,18,guide.ink);
      draw(51,109+30*n,61,4,'#405151');
      draw(51,118+30*n,51,2,'#5e6d72');
    }
    c.font='600 25px '+font;c.fillStyle='#233c4b';
    c.fillText('A4     210 × 297 mm',151,94);
    c.font='400 22px '+font;
    c.fillText('彩色    单面    100 %',151,133);
    draw(151,155,250,12,'#91a1a9');draw(151,155,250*progress,12,'#4a8a9b');
    for(let i=0;i<4;i++)draw(151+i*25,183,19,8,['#212121','#cc5772','#cec359','#429fac'][i]);
  }
  readout(0,0);
  const status=screen(R-.048,.97345,.31,.221,.115,'screen',monitor,-Math.PI*.5+.335);
  const digits=canvas(334,342);
  if(digits){
    digits.textAlign='center';digits.fillStyle='#e8ede9';digits.font='500 44px sans-serif';
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)
      digits.fillText(['1','2','3','C','4','5','6','+','7','8','9','−','*','0','#','▶'][j*4+i],41.75+i*83.5,56+j*85.5);
  }
  const keys=screen(R+.1455,.9807,.312,.124,.139,'inside',digits,-Math.PI*.5+.335);
  keys.material.alphaTest=.25;
  b(R-.236,.961,.261,.061,.024,.009,'metal','#b9b3a3');
  b(R-.236,.961,.267,.043,.008,.004,'inside','#68685f');
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    const v=.259+j*.033,h=.991-j*.0115;
    b(R+.099+i*.031,h,v,.024,.009,.023,'inside',j===3?(i===3?'#5eafab':i===2?'#c25b51':'#8d8b86'):'#777772',.335);
  }
  for(let i=0;i<4;i++)b(R-.197,.991-.0115*i,.259+.033*i,.033,.009,.022,'inside',i===0?'#71a6be':'#787978',.335);
  rail([L,.08,-.221],[R-.138,.06,-.293],.006,'#59564e');
  oc(R,.36,-.021,.627,.721,.635);
  oc(R-.064,.731,.137,.346,.032,.536);
  oc(R,.856,-.258,.607,.25,.124);
  oc(R-.276,.819,-.095,.043,.184,.312);
  oc(R+.207,.84,-.031,.206,.197,.563);
  oc(R,1.052,-.011,.631,.287,.658);
  oc(R,.966,.301,.463,.071,.158);
  shadow(x,y+.013,z,1.796,1.069,yaw,.91);
  // The folded sheet has an independent body after it clears the rollers.
  // It remains readable when carried and can be put down on any table.
  const leaf=canvas(768,1086);
  if(leaf)welcome(leaf,guide,floor);
  const white=new T.MeshStandardMaterial({color:'#f9f8ed',roughness:.885});
  const ink=new T.MeshStandardMaterial({map:map(leaf),roughness:.767});
  for(const m of [white,ink]){lightMaterial(m,'paper',.286,.377);materials.add(m)}
  const obj=new T.Mesh(new T.BoxGeometry(.210,.0045,.297),[white,white,ink,white,white,white]);
  obj.name=guide.name+'楼层导览';obj.frustumCulled=false;obj.visible=false;obj.castShadow=true;obj.receiveShadow=true;
  const rest=[R-.065,.7527,.251];
  const at=(u,h,v)=>world(pos(u,h,v));
  const paper={name:obj.name,label:'拿起'+obj.name,mesh:obj,pos:at(...rest),yaw:yaw+angle,
    size:[.210,.0045,.297],radius:.131,mass:.025,drag:.901,friction:.76,bounce:.016,enabled:false};
  obj.position.fromArray(paper.pos);obj.rotation.y=paper.yaw;
  loose.add(obj);toys.push(paper);
  let t=0,phase=0,last=-1;
  const busy=()=>phase===1;
  const inTray=()=>paper.enabled&&Math.hypot(...obj.position.toArray().map((v,j)=>v-paper.pos[j]))<.16;
  const emit=(u)=>{
    const k=Math.round(u*40);
    if(k!==last){readout(phase,u);if(status.material.map)status.material.map.needsUpdate=true;paintPanel(panel,guide,u,phase);if(image.material.map)image.material.map.needsUpdate=true;last=k;}
  };
  const finish=()=>{
    phase=2;last=-1;emit(1);
    obj.scale.z=1;obj.visible=true;paper.enabled=true;
    obj.position.fromArray(paper.pos);obj.rotation.set(0,paper.yaw,0);
    paper.reset?.();paper.body?.setAdditionalSolverIterations?.(7);
  };
  interact.push({
    printStation:true,pos:at(...shifted(.085)),reach:1.867,
    label:()=>busy()?'正在打印 · '+Math.min(99,Math.floor(t*41))+'%':inTray()?'请取走右侧的导览页':paper.enabled?'回收上一份，重印导览页':'打印'+guide.name+'楼层导览',
    action:person=>{
      if(busy())return '导览页正在出纸';
      if(inTray())return '瞄准右侧出纸托盘，按 E 取走导览页。';
      if(person?.held===paper)return '请先把导览页放下。';
      t=0;phase=1;last=-1;paper.enabled=false;obj.visible=false;
      paper.reset?.();emit(0);
      return '正在打印'+guide.name+'楼层导览';
    }
  });
  return dt=>{
    if(!busy()){
      const next=inTray()?2:0;
      if(next!==phase){phase=next;last=-1;emit(0);}
      return;
    }
    t+=dt;const u=Math.max(0,Math.min(1,(t-.432)/1.784));
    emit(Math.min(1,t/2.44));
    if(t>=2.44){finish();return}
    if(u===0)return;
    const eased=u*u*(3-2*u),fall=Math.min(1,Math.max(0,(t-2.203)/.228));
    const atZ=rest[2]-.383*(1-eased);
    obj.visible=true;obj.scale.z=1;
    obj.position.fromArray(at(rest[0],.774-.0213*fall*fall,atZ));
    obj.rotation.set(-.021*eased*(1-fall),paper.yaw,0,'YXZ');
  };
}
