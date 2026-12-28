import {D} from '../src/base.js';
import {rand} from '../science/kit.js';
const family='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
export function finishes(T){
 const mat={},own=[],r=rand(39151),night={value:0},lit=[];
 const add=(key,rough=.72,metal=.016,opts={},cast=true)=>{
   const m=new T.MeshStandardMaterial({name:'二教与检测中心 · '+key,vertexColors:true,roughness:rough,metalness:metal,...opts});
   m.userData.cast=cast;mat[key]=m;return m
 };
 const tx=(s,t)=>{if(!D.tex[s])return {};return {map:D.tex[s],...(D.tex[s+'N']?{normalMap:D.tex[s+'N'],normalScale:new T.Vector2(t,t)}:{})}};
 const make=(id,w,h,paint,repeat=true)=>{
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const ctx=cv.getContext('2d',{willReadFrequently:true});
  paint(ctx,w,h);
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
  tex.name='二教 · '+id;if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping;own.push(tex);
  return tex
 };
 // Fine variations remain stable at a distance, while the joints are explicitly laid out in metres.
 const noise=(ctx,w,h,strength)=>{
  const a=ctx.getImageData(0,0,w,h);
  for(let j=0;j<a.data.length;j+=4){const v=(r()+r()-1)*strength;
   for(let c=j;c<j+3;c++)a.data[c]+=v
  }ctx.putImageData(a,0,0)
 };
 function tile(id,cols,rows,w,d,style=0,rough=.64){
  const map=make(id,512,512,(c,N,M)=>{
   const dx=N/cols,dy=M/rows;
   c.fillStyle=style===1?'#634c42':style===2?'#766961':style===3?'#9f978d':'#908e88';c.fillRect(0,0,N,M);
   for(let j=0;j<rows;j++)for(let i=0;i<=cols;i++){
    const x=(i-(j%2&&style===2?.5:0))*dx,y=j*dy;
    let b=Math.round(241+(r()-.5)*(style===2?23:style===1?20:12));
    if(style===2){
     let gray=j%9===2||(Math.floor(j/3)+Math.floor(i/6))%3===0||r()<.123;
     c.fillStyle=gray?'rgb('+(b-71)+','+(b-70)+','+(b-68)+')':'rgb('+(b-55)+','+(b-112)+','+(b-125)+')'
    }else c.fillStyle='rgb('+b+','+(b-2)+','+(b-4)+')';
    const gap=style===1?1.9:style===3?1.0:1.2;
    c.fillRect(x+gap*.5,y+gap*.5,dx-gap,dy-gap);
    c.fillStyle='rgba(255,255,249,.25)';c.fillRect(x+gap,y+gap,dx-gap,1);
    c.fillStyle='rgba(25,21,19,.16)';c.fillRect(x+gap,y+dy-gap-1,dx-gap,1);
    if(style===1)for(let n=0;n<21;n++){
     c.fillStyle='rgba(83,48,27,'+(.026+r()*.088)+')';
     c.fillRect(x+r()*dx,y+2+r()*(dy-4),dx*(.01+r()*.96),.57+r()*.99)
    }
   }noise(c,N,M,style===2?25:style===1?13:18)
  });
  const m=add(id,rough,.02,{map});m.userData.units=[w,d];return m
 }
 tile('tile',4,4,2.4,2.4,0,.41);
 tile('deck',2,16,3.6,2.4,1,.69);
 tile('court',16,24,3.2,2.4,2,.817);
 tile('panel',2,4,2.4,2.4,3,.47);
 // VR 15, downward face. Bush-hammered warm granite; half-course stagger at 0.6 m.
 // Grain size is in world units, shared by the roughness and albedo maps.
 const granite=make('中庭花岗石',768,768,(ctx,w,h)=>{
   const M=192;
   const a=ctx.createImageData(w,h),p=a.data;
   const lot=Array.from({length:16},()=>Math.floor((r()-.5)*17));
   for(let i=0;i<h;i++)for(let j=0;j<w;j++){
     const col=(j/M)|0,x=j%M,y=(i+(col%2)*M*.5)%M,row=((i+(col%2)*M*.5)/M|0)%4;
     const joint=Math.min(x,y,M-1-x,M-1-y);
     const aggregate=r(),scrape=(r()+r()+r()-1.5)*38;
     let b=221+lot[col*4+row]+scrape-(aggregate<.071?68:aggregate>.936?-24:0)
       -Math.max(0,7-joint)*1.21-r()*Math.max(0,12-joint)*.88;
     if(joint<1)b=b*.668+(x===0||y===0?29:1);
     const offset=(i*w+j)*4;
     p[offset]=b+3;p[offset+1]=b+1;p[offset+2]=b-2;p[offset+3]=255
   }
   ctx.putImageData(a,0,0)
 });
 const flagstone=add('granite',.86,.014,{map:granite,roughnessMap:granite,bumpMap:granite,bumpScale:.0012});
 flagstone.userData.units=[2.4,2.4];
 const whitewash=(src,mix,grey,detail)=>{let spec=tx(src,detail);
   if(!spec.map)return spec;
   spec.map=make('水刷涂层 · '+src,512,512,(ctx,w,h)=>{
     ctx.fillStyle='rgb('+grey+','+grey+','+grey+')';ctx.fillRect(0,0,w,h);
     ctx.globalAlpha=mix;ctx.drawImage(spec.map.image,0,0,w,h);ctx.globalAlpha=1;noise(ctx,w,h,9)
   });
   return spec
 };
 const facade=add('lime',.86,.0,whitewash('plaster',.116,246,.108));facade.color.setRGB(1.164,1.153,1.149);facade.userData.units=[3.6,3.6];
 const base=add('stone',.69,.016,whitewash('concrete',.261,241,.171));base.color.setRGB(1.218,1.227,1.25);base.userData.units=[2.7,2.7];
 add('paint');add('inside',.7);add('edge',.5,.11,{},false);
 const oak=add('honey',.52,.022,whitewash('wood',.271,249,.081));oak.color.setRGB(1.31,1.36,1.405);oak.userData.units=[2.6,1.8];
 const soft=add('fabric',.84,0,tx('plaster',.14),false);soft.color.setRGB(1.24,1.24,1.24);
 add('metal',.394,.54,{envMapIntensity:1.15});add('rail',.37,.44,{envMapIntensity:1.25},false);
 add('dark',.412,.38,{},false);
 const shrub=add('leaf',.824,0,{...whitewash('grass',.252,235,.104),side:T.DoubleSide},true);shrub.color.setRGB(1.107,1.215,1.028);
 const seatHoles=make('工坊 · 冲孔靠背',384,288,(c,w,h)=>{
   c.fillStyle='#f4f4f2';c.fillRect(0,0,w,h);
   c.globalCompositeOperation='destination-out';
   for(let i=0;i<7;i++)for(let j=0;j<4;j++){
    c.beginPath();c.ellipse(w/2+(i-3)*39,h*.51+(j-1.5)*40,7.9,8.95,0,0,2*Math.PI);c.fill()
   }
 },false);
 add('moulded',.43,.024,{map:seatHoles,side:T.DoubleSide,alphaTest:.49},false);
 const net=make('座椅网布',128,128,(c,w,h)=>{
   c.fillStyle='#dededb';c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-out';
   for(let j=0;j<8;j++)for(let i=0;i<=12;i++){
    c.beginPath();c.ellipse((i+(j%2)*.5)*w/12,(j+.5)*h/8,3.87,6.31,.19,0,2*Math.PI);c.fill()
   }
 });
 add('net',.778,.04,{map:net,alphaTest:.395,side:T.DoubleSide},false);
 let rug=make('方块毯',384,384,(c,w,h)=>{
   c.fillStyle='#d0cfd1';c.fillRect(0,0,w,h);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    c.save();c.translate(96*i+48,96*j+48);c.rotate((i+j)%2*Math.PI*.5);
    for(let a=-48;a<48;a+=1){
     c.fillStyle='rgba(125,135,145,'+(.075+(a%3===0?.143:.071)*Math.pow(Math.cos(a*16.34),2))+')';c.fillRect(a,-48,1,96)
    }
    c.restore()
   }
   noise(c,w,h,34)
 });
 let carpet=add('carpet',.943,0,{map:rug});carpet.userData.units=[2,2];
 const leafMap=make('盆栽叶脉',256,128,(c,w,h)=>{
   let grad=c.createLinearGradient(0,0,w,0);
   grad.addColorStop(0,'#c7cfc3');grad.addColorStop(.7,'#e9ead9');grad.addColorStop(1,'#fffdf2');
   c.fillStyle=grad;c.fillRect(0,0,w,h);
   for(let s of [-1,1])for(let i=0;i<24;i++){
    const x=i*w/24;c.strokeStyle='rgba(154,168,146,.39)';c.lineWidth=.7;c.beginPath();c.moveTo(x,h*.5);
    c.quadraticCurveTo(x+13,h*.5+19*s,x+49,h*.5+s*68);c.stroke()
   }
   c.fillStyle='rgba(253,251,209,.81)';c.fillRect(0,h*.5-1,w,2)
 },false);
 const foliage=add('foliage',.51,.032,{map:leafMap,side:T.DoubleSide,envMapIntensity:.833},false);
 foliage.color.setRGB(1.55,1.54,1.36);
 const grass=add('lawn',.89,0,tx('grass',.094));grass.color.setRGB(2.09,3.98,2.45);grass.userData.units=[2.8,2.8];
 add('glass',.155,.43,{envMapIntensity:2.4,side:T.DoubleSide,transparent:true,opacity:.38,forceSinglePass:true,depthWrite:false},false);
 add('clear',.15,.21,{envMapIntensity:1.82,side:T.DoubleSide,transparent:true,opacity:.18,forceSinglePass:true,depthWrite:false},false);
 add('opaque',.198,.62,{envMapIntensity:2.33});
 function glow(key,color,day,power){
  const m=add(key,.42,.02,{emissive:color,emissiveIntensity:day},false);
  lit.push([m,day,power]);return m
 }
 glow('soffitLamp',0xfff0db,.016,3.591);
 glow('diffuser',0xe7efff,2.05,-2.042);glow('glow',0xf9f6ee,1.49,1.75);glow('streetLamp',0xffefcf,.036,3.719);glow('strip',0xf4f6ff,.16,1.6);glow('signal',0x5ee6c2,.21,.294);
 const shade=make('contact',96,96,(c,w,h)=>{
  const g=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
  for(let [v,a]of [[0,.75],[.4,.59],[.74,.13],[1,0]])g.addColorStop(v,'rgba(24,22,17,'+a+')');c.fillStyle=g;c.fillRect(0,0,w,h)
 });
 mat.shadow=new T.MeshBasicMaterial({name:'基底阴影',map:shade,transparent:true,opacity:.52,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 mat.shadow.userData.order=-2;
 // Pack bilingual legends into one atlas; public names are rendered locally.
 const atlasHeight=3072,atlas=make('导视牌',2048,atlasHeight,()=>{},false),ctx=atlas.image.getContext('2d');
 const labels=new Map();let pen=2,line=2,row=0;
 function label(s,sub='',style='name',ratio=5){
  const key=s+'|'+sub+'|'+style+'|'+(style.startsWith('title')?'wide':Math.round(ratio*4));
  if(labels.has(key))return labels.get(key);
  const large=style==='title'||style==='titleBack',h=large?144:style==='vertical'?288:style==='digit'?112:style==='key'?44:78;
  let w=Math.min(large?2026:568,Math.round(h*ratio));
  if(pen+w>2047){line+=row+4;pen=2;row=0}
  if(line+h>=atlasHeight)throw Error('二教标牌图集已满 '+key);
  ctx.save();ctx.translate(pen,line);
  let bg={name:'#1e4b49',paper:'#eff0e3',exit:'#007351',hydrant:'#efe7de',red:'#a63223',key:'#273c42',tan:'#c69d69',room:'#ebeadf',clear:null,way:'#2a555c'}[style];
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)}
  if(style==='room'){ctx.fillStyle='#16544a';ctx.fillRect(0,0,w*.055,h)}
  const fg=style==='title'||style==='digit'||style==='clear'||style==='room'||style==='paper'?'#123b3d':style==='titleBack'?'#142224':style==='hydrant'?'#a1362e':'#fffefa';
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
  if(style==='vertical'){
   ctx.fillStyle='#185e51';ctx.font='bold '+w*.857+'px '+family;
   [...s].forEach((ch,i)=>ctx.fillText(ch,w*.5,(i+.5)*h/s.length,w*.923))
  }else if(large){
   const cw=[...s].length*h*.828,pad=h*.238;
   ctx.font='900 '+h*.79+'px '+family;ctx.fillText(s,pad+cw*.5,h*.48,cw);
   ctx.font='900 '+h*.726+'px Arial,'+family;
   ctx.fillText(sub,cw+pad*2+(w-cw-pad*3)*.5,h*.512,w-cw-pad*3)
  }else{
   ctx.font='bold '+(sub?.492:.696)*h+'px '+family;ctx.fillText(s,w*.5,sub?h*.364:h*.49,w*.904);
   if(sub){ctx.font='500 '+h*.233+'px Arial,'+family;ctx.fillText(sub,w*.5,h*.766,w*.88)}
  }
  ctx.restore();atlas.needsUpdate=true;
  let o=[pen/2048,1-(line+h)/atlasHeight,(pen+w)/2048,1-line/atlasHeight];pen+=w+4;row=Math.max(h,row);labels.set(key,o);return o
 }
 const names=add('print',.49,.12,{map:atlas,alphaTest:.45,side:T.DoubleSide},false);
 const brand=add('brand',.42,.2,{map:atlas,alphaTest:.44,emissiveMap:atlas,emissive:0xe0fff7,emissiveIntensity:.13},false);
 lit.push([brand,.09,5.9]);names.userData.order=1;
 return {mat,make,label,night,update(n){night.value=n;for(const [m,d,p] of lit)m.emissiveIntensity=d+n*p},dispose(){for(const a of own)a.dispose()}}
}

