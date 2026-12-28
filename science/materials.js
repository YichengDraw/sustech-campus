import {rand,TAU,clamp} from './kit.js';
export const CN='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei","Heiti SC",sans-serif';
export const Song='"Songti SC","Noto Serif CJK SC","SimSun",serif';
const rgb=(r,g,b)=>'rgb('+r+','+g+','+b+')';
function canvas(w,h=w){
 const node=document.createElement('canvas');node.width=w;node.height=h;
 return node.getContext('2d')
}
// Procedural, seam-free PBR base colours. Each tile contains a small per-panel cast and joint bevel.
function stone(size,nx,nz,warm,grain,seed,gloss=false){
 const a=canvas(size),s=rand(seed),im=a.createImageData(size,size),p=im.data,n=nx*nz;
 const off=Array.from({length:n},()=> (s()+s()-1)*warm),w=size/nx,h=size/nz;
 let k=0;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const i=Math.floor(x/w),j=Math.floor(y/h),u=(x+.5)-i*w,v=(y+.5)-j*h;
   const edge=Math.min(u,v,w-u,h-v),noise=(s()+s()+s()-1.5);
   const base=238+off[j*nx+i]+noise*grain+(s()<.014?-grain*2:0);
   const factor=edge<.81?.61:edge<1.75?((u<2||v<2)?.9:1.054):1;
   p[k++]=base*factor;p[k++]=(base-2.5+noise*2)*factor;p[k++]=(base-7.3+noise*2)*factor;p[k++]=255
 }
 a.putImageData(im,0,0);
 if(gloss){
   a.lineWidth=.8;a.strokeStyle='rgba(84,79,71,.09)';
   for(let j=0;j<60;j++){
     let x=s()*size,y=s()*size;
     a.beginPath();a.moveTo(x,y);
     for(let m=0;m<13;m++){x+=6*s();y+=(s()-.45)*11;a.lineTo(x,y)}
     a.stroke()
   }
 }
 return a
}
function wood(){
 const a=canvas(512,768),s=rand(972),im=a.createImageData(512,768),p=im.data;
 const grain=Array.from({length:512},()=>s()+s()-1);
 let k=0;
 for(let y=0;y<768;y++)for(let x=0;x<512;x++){
   const p1=x+1.5*Math.cos(y*.012+x*.06)+1.1*Math.sin(y*.0041+x*.017);
   const g=grain[Math.round(p1+512)%512];
   const v=231+Math.cos((Math.floor(x/64)+2)*11)*5+11*g+4*Math.sin(p1*.7)+6*(s()-.5)-(x%128===0?16:0);
   p[k++]=v+8;p[k++]=v-10-g*5;p[k++]=v-26-g*11;p[k++]=255
 }
 a.putImageData(im,0,0);
 for(let i=0;i<60;i++){
   const x=s()*512,y=s()*768,r=1+s()*2;
   a.strokeStyle='rgba(155,99,56,.1)';a.beginPath();a.ellipse(x,y,r,13*r,.02,0,TAU);a.stroke()
 }
 return a
}
function leafCluster(){
 const a=canvas(256),s=rand(17);
 const leaf=(x,y,ang,l,w)=>{
   a.save();a.translate(x,y);a.rotate(ang);
   a.fillStyle='rgb('+[(.74+s()*.24)*255,(.79+s()*.2)*255,(.68+s()*.29)*255].map(Math.round).join(',')+')';
   a.beginPath();a.moveTo(0,0);a.bezierCurveTo(w*.42,-l*.22,w*.8,-l*.66,0,-l);a.bezierCurveTo(-w*.66,-l*.71,-w*.61,-l*.29,0,0);a.fill();
   a.fillStyle='rgba(15,43,0,.22)';a.beginPath();a.moveTo(0,0);a.bezierCurveTo(w*.32,-l*.26,w*.76,-l*.63,0,-l);a.closePath();a.fill();
   a.restore()
 };
 for(let j=-2;j<=2;j++){
   const x0=128,y0=250,dx=j*46+(s()-.5)*18,dy=-205+Math.abs(j)*28+s()*28;
   a.strokeStyle='rgb(106,103,88)';a.lineWidth=2;a.beginPath();a.moveTo(x0,y0);a.lineTo(x0+dx,y0+dy);a.stroke();
   for(let i=1;i<=9;i++){
     const f=i/9,x=x0+f*dx,y=y0+f*dy;
     for(let dir of [-1,1])leaf(x,y,(.44+s()*.98)*dir+j*.14,23+s()*32,13+s()*16)
   }
 }
 return a
}
function gradient(radial){
 const a=canvas(128),v=radial?a.createRadialGradient(64,64,0,64,64,64):a.createLinearGradient(0,128,0,0);
 for(let [t,o] of [[0,1],[.37,.64],[.69,.21],[1,0]])v.addColorStop(t,'rgba(255,255,255,'+o+')');
 a.fillStyle=v;a.fillRect(0,0,128,128);return a
}

export function palette(T,compact=false){
 const mat={},maps=[],night={value:0},time={value:0},signs=canvas(2048),textures={},expose={};
 const texture=(name,ctx,repeat=true)=>{
   const tex=new T.CanvasTexture(ctx.canvas);tex.name='理学院 '+name;
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;
   if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping;
   maps.push(tex);textures[name]=tex;return tex
 };
 const standard=(id,name,rough=.74,metal=.015,cast=false,extra={},units=null)=>{
   const m=mat[id]=new T.MeshStandardMaterial({name,roughness:rough,metalness:metal,vertexColors:true,...extra});
   m.userData.cast=cast;if(units)m.userData.units=units;return m
 };
 const basic=(id,name,options={})=>mat[id]=new T.MeshBasicMaterial({name,vertexColors:true,...options});
 const paper=texture('微纹石材',stone(512,4,4,6,6,4));
 const woodgrain=texture('枫木饰面',wood());
 const concrete=texture('火烧麻面',stone(512,6,6,12,27,837));
 const red=texture('陶土砖',stone(512,10,16,11,19,851));
 const terrazzo=texture('水磨石',stone(512,4,4,4.5,10,12,true));
 const bark=texture('木纹',stone(256,32,1,16,35,122));
 standard('pier','浅米色挂板',.64,.038,true,{map:paper},[3.36,4.66]);
 standard('blade','砂岩遮阳翼',.53,.09,true);
 standard('trim','金属包边',.39,.49);
 standard('steel','深色铝合金',.42,.48);
 standard('matt','混凝土',.84,.01,true);
 standard('soffit','深钛金吊顶',.59,.19,true);
 standard('roof','屋面防水板',.86,.025,true,{map:concrete},[5.4,5.4]);
 standard('window','超白玻璃',.112,.077,false,{side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,opacity:.23,envMapIntensity:1.13});
 standard('screen','车棚夹胶玻璃',.21,.13,false,{side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,opacity:.5});
 standard('seal','窗框压条',.6,.071);
 const curtain=standard('glass','隔热幕墙',.18,.314,true,{envMapIntensity:1.53});
 curtain.customProgramCacheKey=()=> 'science_panes_4';
 curtain.onBeforeCompile=shader=>{
   shader.uniforms.scNight=night;
   shader.vertexShader=`
   attribute vec4 panel;
   varying vec4 scPane;
   varying vec3 scView;
   `+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 scToEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
   vec3 scTan=mat3(modelMatrix)*vec3(panel.x,0.,panel.y);
   scView=vec3(dot(scToEye,scTan),scToEye.y,dot(scToEye,cross(scTan,vec3(0.,1.,0.))));
   scPane=vec4(uv,panel.zw);
   `);
   shader.fragmentShader=`
   varying vec4 scPane;
   varying vec3 scView;
   uniform float scNight;
   `+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 scUv=scPane.xy;
   float scId=scPane.z;
   float scKind=scPane.w;
   float scGlass=step(.1,scKind);
   vec2 scRay=clamp(scView.xy/max(2.,scView.z),vec2(-4.),vec2(4.));
   float scF=1.-clamp(normalize(scView).z,0.,1.);
   vec2 scRoom=scUv-scRay*vec2(.86,.39);
   vec2 scM=fract(scRoom*vec2(.52,1.)+vec2(scId,0.));
   float scCurtain=smoothstep(.19,.24,scId)*(1.-smoothstep(.38,.41,scId));
   float scLamp=step(.58,scId)*max(0.,1.-abs(scM.y-.8)*22.)*step(abs(scM.x-.45),.34);
   float scBeams=1.-smoothstep(.013,.022,abs(scM.x-.95));
   float scLit=smoothstep(.36,.41,scM.y)*(.25+.5*scM.y);
   float scSlat=.97+.08*sin(290.*scRoom.y+scRay.x*.34);
   float scBlind=step(.37+scId*.56,scUv.y-.042*scRay.y)*scCurtain;
   float scBand=step(.71,scUv.y)*(.16+.23*scId);
   float scAA=max(.001,fwidth(scUv.y));
   float scRail=1.-smoothstep(.006,.013+scAA,abs(scUv.y-.66));
   float scGrid=1.-smoothstep(.004,.008+scAA,abs(scUv.y-.295));
   vec2 scE=min(scUv,1.-scUv);
   float scBorder=smoothstep(.002,.023,min(scE.x,.36*scE.y));
   float scEdge=.70+.30*smoothstep(.02,.19,min(scE.x,scE.y));
   float scUnit=clamp(scKind,0.,1.);
   float scDark=max(scRail,scGrid)*scUnit;
   diffuseColor.rgb*=scEdge*(.7+.31*scLit+.26*scId-.14*scBeams-scBand);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.36,.33)*scSlat,scBlind*.56*scUnit);
   diffuseColor.rgb=mix(vec3(.009,.015,.018),diffuseColor.rgb,scBorder*(1.-.67*scDark));
   `).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   float scFloorOn=smoothstep(.38,.42,scId)*scUnit;
   vec3 scLight=mix(vec3(.87,.73,.53),vec3(.73,.91,.96),step(.81,scId));
   float scInterior=(.07+scLit*.12-.05*scBeams+.37*scLamp+.071*scBlind)*(1.-scBand*2.2);
   totalEmissiveRadiance+=scBorder*(1.-.84*scDark)*(
     scLight*scFloorOn*scInterior*scNight+
     (vec3(.009,.017,.022)+vec3(.047,.072,.103)*pow(scF,1.15)+.055*scLamp*vec3(.97,1.,1.))*(1.-scNight));
   `);
 };
 standard('pave','灰白花岗岩',.77,.014,false,{map:concrete});
 standard('brick','烧结砖',.83,.012,false,{map:red});
 standard('soil','种植土',.96,.005);
 standard('leaf','桂树与灌木',.91,.002,false,{side:T.DoubleSide,map:texture('叶簇',leafCluster(),false),alphaTest:.42,forceSinglePass:true});
 standard('bark','香樟树干',.95,.01,true,{map:bark});
 const leaves=standard('interiorPlant','室内绿植',.521,.009,false,
   {side:T.DoubleSide,map:mat.leaf.map,alphaTest:.42,forceSinglePass:true});
 leaves.color.setHex(0xe3f5cf);
 standard('green','树冠',.94,.005,true,{side:T.DoubleSide});
 standard('bloom','花境',.84,.003,false,{side:T.DoubleSide});
 standard('wood','木坐凳',.49,.07,true,{map:woodgrain},[1.24,2.6]);
 standard('rail','不锈钢',.229,.73);
 standard('glow','室内灯带',.27,.11,false,{emissive:0xffe3b6,emissiveIntensity:2.6});
 standard('strip','檐下线灯',.38,.23,false,{emissive:0xffeed0,emissiveIntensity:.14});
 standard('beacon','导向灯',.29,.14,false,{emissive:0x34d98a,emissiveIntensity:.48});
 standard('fabric','座椅织物',.79,.018);
 standard('plaster','白色乳胶漆',.82,.01,true);
 standard('inside','室内细部',.54,.06);
 standard('marble','大厅浅色石材',.25,.041,false,{map:terrazzo},[3.6,3.6]);
 standard('honey','浅色实木饰面',.51,.038,true,{map:woodgrain},[1.2,3.0]);
 standard('panel','吸音板',.65,.037,true,{map:woodgrain},[2.44,3.0]);
 standard('auburn','报告厅侧墙',.59,.031,false,{map:woodgrain},[1.62,2.44]);
 standard('hall','报告厅吊顶',.61,.021,true);
 standard('seatBase','冲孔钢板',.53,.32);
 standard('carpet','隔声织物',.89,.011);
 // Ambient bounce approximates indirect lighting at the permanently illuminated public rooms.
 for(const [id,bounce,n,spots] of [
   ['fabric',.164,.39,0],['honey',.42,.71,0],['panel',.44,.73,1],['auburn',.37,.61,1],
   ['inside',.15,.25,0],['plaster',.3,.63,0],['marble',.21,.48,0],['hall',.43,.77,2],
   ['seatBase',.21,.34,0],['carpet',.24,.45,0]
 ]){
   const m=mat[id];
   m.customProgramCacheKey=()=> 'science_inside_'+id;
   m.onBeforeCompile=shader=>{
     shader.uniforms.scNight=night;
     shader.vertexShader='varying vec3 scLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       scLocal=position;
       #ifdef USE_INSTANCING
       scLocal=(instanceMatrix*vec4(position,1.)).xyz;
       #endif
     `);
     const extra=spots===1?`
       float pool=.23*pow(abs(cos(scLocal.x*1.27+scLocal.z*.98)),6.)*smoothstep(1.8,7.15,scLocal.y);
       scBounce*=.89+.18*smoothstep(.2,4.,scLocal.y)+pool;
     `:spots===2?`
       vec2 q=fract(vec2((scLocal.x-91.65)/1.85,(scLocal.z-53.65)/2.65))-.5;
       scBounce+=.19*exp(-dot(q,q)*23.);
     `:'';
     shader.fragmentShader='varying vec3 scLocal;\nuniform float scNight;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       float scBounce=mix(${bounce},${n},scNight);
       ${extra}
       totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.92,.803)*scBounce;
     `);
   };
 }
 const sheet=texture('标识与展板',signs,false);
 basic('sign','空间导视',{map:sheet,toneMapped:false});
 basic('shadow','接触阴影',{map:texture('接触',gradient(true),false),transparent:true,opacity:.58,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 basic('fade','檐下阴影',{map:texture('边界',gradient(false),false),transparent:true,opacity:.59,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 mat.shadow.userData.order=-1;mat.fade.userData.order=-1;
 const screen=canvas(1280,720),projector=texture('学术活动屏幕',screen,false);
 basic('projector','报告厅屏幕',{map:projector,toneMapped:false});
 const slots=new Map();let tx=2,ty=2,th=0;
 const skyline=[{left:2,right:2046,top:2}];
 function reserve(w,h){
   let bestY=Infinity,bestX=0;
   for(let i=0;i<skyline.length;i++){
     let left=skyline[i].left,right=left+w+4,y=0;
     if(right>2046)continue;
     for(let j=i;j<skyline.length&&skyline[j].left<right;j++)y=Math.max(y,skyline[j].top);
     if(y<bestY){bestY=y;bestX=left}
   }
   tx=bestX;ty=bestY;
   let stop=tx+w+4;
   const next=[];
   for(let s of skyline){
     if(s.left>=stop||s.right<=tx)next.push(s);
     else if(s.right>stop)next.push({...s,left:stop})
   }
   next.push({left:tx,right:stop,top:ty+h+4});
   skyline.length=0;skyline.push(...next.sort((a,b)=>a.left-b.left))
 }
 function sticker(key,w,h,draw){
   if(slots.has(key))return slots.get(key);
   if(compact)reserve(w,h);
   else if(tx+w+3>2048){tx=2;ty+=th+4;th=0}
   if(ty+h>2046)throw new Error('Science graphic atlas full at '+key);
   signs.save();signs.translate(tx,ty);signs.beginPath();signs.rect(0,0,w,h);signs.clip();draw(signs,w,h);signs.restore();
   const x=(tx+.5)/2048,y=1-(ty+h-.5)/2048,r=(tx+w-.5)/2048,t=1-(ty+.5)/2048;
   const uv=[x,y,r,y,r,t,x,t];
   slots.set(key,uv);tx+=w+4;th=Math.max(th,h);sheet.needsUpdate=true;
   return uv
 }
 return {mat,textures,sticker,screen,projector,night,expose,
   update(n,t){night.value=n;time.value=t;mat.strip.emissiveIntensity=.061+2.4*n},
   dispose(){maps.forEach(m=>m.dispose())}
 }
}
