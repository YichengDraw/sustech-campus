import {PI,TAU,rand} from '../kit.js';
import {CN} from '../materials.js';
import {Y,grey,ink,metal} from './frame.js';
export function sheet(k,id,name,width,height,glowing=false){
 const T=k.T,canvas=document.createElement('canvas');
 canvas.width=width;canvas.height=height;
 const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
 map.name=name;map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;
 const setup={map,name,vertexColors:true};
 k.mat[id]=glowing?new T.MeshBasicMaterial({...setup,toneMapped:false}):new T.MeshStandardMaterial({...setup,roughness:.722,metalness:.018});
 const previous=k.materials.dispose;
 k.materials.dispose=()=>{map.dispose();previous()};
 function tile(x,y,w,h,draw){
   c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();draw(c,w,h);c.restore();
   map.needsUpdate=true;
   const a=(x+.51)/width,b=1-(y+h-.51)/height,r=(x+w-.51)/width,t=1-(y+.51)/height;
   return [a,b,r,b,r,t,a,t]
 }
 return {c,map,tile}
}
export function stamp(c,t,x,y,n,col='#293337',a='left',b=500,w=1290){
 c.font=b+' '+n+'px '+CN;c.textAlign=a;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y,w)
}
export function textile(k){
 const T=k.T,random=rand(24278);
 function local(id,base,name,roughness,metalness=.067){
   const m=k.mat[id]=k.mat[base].clone();m.name=name;m.roughness=roughness;m.metalness=metalness;
   m.userData.cast=base==='honey';
   return m
 }
 const la=local('essLacquer','honey','地空系会议桌 · 半哑光红橡木',.274,.043);
 local('essLaminate','honey','地空系会议桌 · 枫木贴面',.443,.018);
 const stone=local('essTile','marble','地空系公共廊道 · 浅色石材',.292,.023);
 const carpet=local('essWeave','fabric','地空系织物地毯',.95,.017);
 const grain=local('essVelvet','fabric','地空系会议椅 · 短绒布',.837,.015);
 function cloth(m,n,amplitude,panels){
   const el=document.createElement('canvas');el.width=n;el.height=n;
   const c=el.getContext('2d'),data=c.createImageData(n,n),a=data.data;
   const blocks=Array.from({length:16},()=>({shade:.855+random()*.094,ridges:Array.from({length:n/4},()=>random()*.143),turn:random()<.562,root:random()*12}));
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=(x+y*n)*4,q=blocks[(x*4/n|0)+4*(y*4/n|0)],seam=x%(n/4)===0||y%(n/4)===0;
      const along=(q.turn?x:y)%(n/4),across=(q.turn?y:x)%(n/4);
      // Cut-and-loop carpet with streaks of a different yarn. Adjacent
      // half-metre squares are turned a quarter turn as in the conference photos.
      const stripe=.026*Math.sin(along*.181+q.root)+.017*Math.sin(along*.309+q.root*.25);
      const knot=(.5+.5*Math.cos(across*.056+q.root))*Math.sin(along*.893+q.root);
      const tint=panels?(q.shade+q.ridges[along]+stripe+.046*knot-(seam?.086:0)):1;
      const v=247*tint*(.961+random()*amplitude-.017*((x+y)%3));
      a[i]=v;a[i+1]=v;a[i+2]=v;a[i+3]=255
   }
   c.putImageData(data,0,0);
   const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
   m.map=tex;m.bumpMap=tex;m.bumpScale=panels?.0025:.0018;
   const prev=k.materials.dispose;k.materials.dispose=()=>{prev();tex.dispose()}
 }
 cloth(carpet,512,.14,true);cloth(grain,128,.082,false);
 const a=sheet(k,'essBadge','地空系门牌、设备标签和座号',2048,2048);
 const signs=new Map();
 function tag(title,caption='',bg='#174451',fg='#f9f6eb'){
   const key=title+caption;
   if(signs.has(key))return signs.get(key);
   const j=signs.size;
   if(j>47)throw new Error('地空系导视占满 '+title);
   const uv=a.tile((j%4)*512+3,(j>>2)*104+3,506,98,(g,w,h)=>{
      g.fillStyle=bg;g.fillRect(0,0,w,h);
      stamp(g,title,19,caption?33:50,caption?39:43,fg,'left',610,468);
      if(caption)stamp(g,caption,20,77,19,fg,'left',475,469)
   });
   signs.set(key,uv);return uv
 }
 function sign(f,x,y,d,w,title,caption='',bg,fg){
   const h=w*98/506;
   f.box('trim',x,y,d,w+.032,h+.031,.044,0xb6b2a9);
   f.side('essBadge',x-w/2,x+w/2,y-h/2,y+h/2,d+.024,0xffffff,tag(title,caption,bg,fg))
 }
 const serial=Array.from({length:96},(_,i)=>a.tile(1+(i%16)*128,1261+(i>>4)*56,126,53,(g,w,h)=>{
   g.fillStyle='#ece7d9';g.fillRect(0,0,w,h);
   stamp(g,'0'+(1+(i/12|0))+' 排 '+('0'+(i%12+1)).slice(-2),w/2,h/2,25,'#47433e','center',660,111)
 }));
 const writing=a.tile(3,1605,504,429,(g,w,h)=>{
   g.fillStyle='#f3f4ee';g.fillRect(0,0,w,h);
   stamp(g,'地球与空间科学系',19,38,28,'#31587f','left',640);
   stamp(g,'三站走时观测',19,84,22,'#4a646d','left',590);
   for(let i=0;i<3;i++){
      const y=142+i*93;
      stamp(g,'S'+(i+1),20,y,18);
      g.strokeStyle=['#267ca6','#b96835','#228273'][i];g.lineWidth=1.6;g.beginPath();
      for(let j=0;j<418;j++){
         const x=j-52-47*i,v=(random()-.5)*3+(x>0?Math.sin(x*.29)*Math.exp(-x*.025)*23:0)+(x>57?Math.sin((x-57)*.407)*Math.exp(-(x-57)*.016)*34:0);
         g.lineTo(55+j,y+v)
      }
      g.stroke()
   }
 });
 const led=a.tile(520,1609,768,368,(g,w,h)=>{
   g.fillStyle='#2c402c';g.fillRect(0,0,w,h);
   stamp(g,'安全出口',w/2,102,130,'#e6f0cf','center',680);
   stamp(g,'EXIT',w/2,260,84,'#e6f0cf','center',490)
 });
 const emblem=a.tile(1299,1611,742,359,(g,w,h)=>{
   g.fillStyle='#943d2d';g.fillRect(0,0,w,h);g.strokeStyle='#fbefdc';g.lineWidth=4;
   g.beginPath();g.arc(109,172,83,0,TAU);g.stroke();stamp(g,'ESS',109,172,65,'#fbefdc','center',710);
   stamp(g,'南方科技大学',240,99,46,'#fbefdc','left',620,443);
   stamp(g,'地球与空间科学系',235,172,58,'#fbefdc','left',680,466);
   stamp(g,'EARTH AND SPACE SCIENCES',239,237,25,'#fbefdc','left',540,441);
 });
 const keys=['翻页','启停'].map((name,j)=>a.tile(537+j*194,1981,182,65,(g,w,h)=>{
    g.fillStyle=j?'#39615a':'#826237';g.fillRect(0,0,w,h);
    stamp(g,name,w/2,33,44,'#fef5e3','center',660,172)
 }));
 return {sign,tag,serial,writing,led,emblem,keys}
}
export function leaf(K,f,x,w,h,label,hand=1,angle=1.482,c=0xb2784b,glass=false){
 const t=.065,q=w/2,dx=x-hand*(q-.029);
 for(let s of [-1,1]){
   f.box('honey',x+s*(q+.017),Y+h/2,0,.086,h+.112,.194,c);
   f.solid(x+s*(q+.017),Y+h/2,0,.078,h,.185)
 }
 f.box('honey',x,Y+h+.032,0,w+.128,.088,.186,c);
 f.box('trim',x,Y+.009,0,w,.017,.182,0x937760);
 const pivot=new K.T.Group();pivot.name=label;pivot.position.fromArray(f.at(dx,Y+.014,0));pivot.rotation.y=f.a;
 K.group.add(pivot);
 const b=w-.062,m=hand*b*.5,n=hand*(b-.102);
 K.under(pivot,()=>{
   K.box('honey',m,h/2,0,b,h-.023,t,c);
   if(glass)for(const s of [-1,1]){
      K.box('trim',n-hand*.187,1.582,s*.034,.184,.641,.018,0x4c5352);
      K.box('window',n-hand*.187,1.582,s*.051,.157,.607,.014,0x7a8c9a)
   }
   for(let s of [-1,1]){
      K.box('trim',n,1.016,s*.049,.067,.181,.031,metal);
      K.beam('trim',[n,1.036,s*.061],[n,1.036,s*.127],.024,0xb6bab8,1,10);
      K.beam('trim',[n,1.036,s*.128],[n-hand*.144,1.036,s*.128],.018,0xa9adad,1,10);
      K.box('seatBase',n,.975,s*.068,.012,.019,.011,0x253b40);
      for(let y of [.343,1.11,2.011])K.beam('trim',[hand*.013,y-.066,.057],[hand*.013,y+.066,.057],.011,0xa6abad,1,8)
   }
   K.box('trim',hand*.246,h-.142,-.051,.253,.066,.046,0x9b9e9c)
 });
 K.out.doors.push({pivot,angle:-hand*angle,size:[b,h-.015,.09],offset:[m,h/2,0],label});
 return pivot
}
export function ceiling(k,x,h,z,r=.082){
 k.beam('trim',[x,h+.015,z],[x,h-.015,z],r+.018,0xc6c7c5,1,16);
 k.beam('glow',[x,h-.017,z],[x,h-.026,z],r,0xfff3e5,1,16)
}
export function vent(k,x,h,z,w=.528,d=.534){
 k.box('inside',x,h-.006,z,w+.04,.032,d+.039,0xc7c9c6);
 k.box('steel',x,h-.023,z,w,.015,d,0x363a40);
 const n=Math.ceil(d/.039);
 for(let i=0;i<n;i++)k.box('trim',x,h-.038,z-d*.5+d*(i+.5)/n,w,.014,.016,0xbfc5c4)
}
export function horn(k,f,x,y,d,w=.302,h=.206){
 const root=k.root||k;
 f.box('seatBase',x,y,d,w,h,.202,0x222321);
 f.box('fabric',x,y,d+.103,w-.026,h-.017,.011,0x2b2c29);
 f.box('trim',x,y-h*.33,d+.11,.038,.009,.006,metal);
 for(let s of [-1,1])root.beam('seatBase',f.at(x+s*w*.24,y,d-.091),f.at(x+s*w*.24,y,d-.15),.023,0x303231,1,7)
}
export function cameraHead(k,f,x,y,d=.182){
 const root=k.root||k;
 f.box('seatBase',x,y-.06,d,.218,.026,.188,ink);
 f.box('seatBase',x,y-.12,d-.071,.183,.146,.037,ink);
 root.shape('seatBase','sphere',f.at(x,y+.003,d+.013),[.153,.161,.162],0x171c1f);
 root.beam('seatBase',f.at(x,y+.027,d+.041),f.at(x,y+.027,d+.142),.049,0x1a1e23,1,12);
 root.beam('trim',f.at(x,y+.027,d+.141),f.at(x,y+.027,d+.146),.041,0x334152,1,12)
}
export function clock(k,f,x,y,d,actions,r=.176){
 const K=k.root||k,p=f.at(x,y,d);
 K.beam('seatBase',p,f.at(x,y,d+.049),r,0x382b24,1,32);
 K.beam('plaster',f.at(x,y,d+.051),f.at(x,y,d+.061),r*.904,0xf9f4e7,1,32);
 for(let i=0;i<12;i++){
   const a=i*PI/6;
   K.beam('steel',f.at(x+Math.sin(a)*r*.66,y+Math.cos(a)*r*.66,d+.063),
    f.at(x+Math.sin(a)*r*.82,y+Math.cos(a)*r*.82,d+.063),i%3?.002:.0042,ink,1,6)
 }
 const q=new K.T.Group();q.position.fromArray(f.at(x,y,d+.067));q.rotation.y=f.a;K.group.add(q);
 let hands=[0,1].map(i=>{
   const g=new K.T.Group();q.add(g);
   const h=r*(i?.717:.528);K.under(g,()=>K.box('steel',0,h*.412,i*.004,i?.006:.009,h,.003,ink));return g
 });
 actions.push((_,x,y,z)=>{
   const hour=K.climate?.hour??12;
   hands[0].rotation.z=-TAU*hour/12;hands[1].rotation.z=-TAU*hour
 })
}
export function duct(k,x,y,z,w,d){
 k.box('inside',x,y-.011,z,w,.019,d,0x343838);
 for(let i of [-1,0,1])k.box('trim',x+i*w*.269,y-.021,z,.009,.023,d-.018,0xb6b1a4)
}
