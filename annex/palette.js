import {PI,TAU,rand} from '../science/kit.js';
import {closedRooms} from '../science/rooms.js';
import {CN} from '../science/materials.js';
export function finishes(k,args){
 const {T,mat,materials}=k,all=[],byName=new Map();
 const rng=rand(852),loader=new T.TextureLoader();
 function remember(t,repeat=true,color=true){
   if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
   if(color)t.colorSpace=T.SRGBColorSpace;
   t.anisotropy=8;all.push(t);return t
 }
 function file(name,color){
   if(args.textures?.[name])return args.textures[name];
   if(!name||!args.assets?.[name+'.jpg'])return null;
   if(!byName.has(name))byName.set(name,remember(loader.load(args.assets[name+'.jpg']),true,color));
   return byName.get(name)
 }
 function make(id,label,unit,rough=.74,metal=.013,cast=false,options={}){
    const m=mat[id]=new T.MeshStandardMaterial({name:label,vertexColors:true,roughness:rough,metalness:metal,...options});
    m.userData.units=Array.isArray(unit)?unit:[unit,unit];m.userData.cast=cast;return m
 }
 function panel(id,label,name,norm,power,balance,w=3.23,rough=.73,cast=false){
   const map=file(name,true),normalMap=file(norm,false);
   const m=make(id,label,w,rough,.013,cast,{map,normalMap});
   m.normalScale.set(power,power);
   if(map){
     m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',balance)};
     m.customProgramCacheKey=()=> 'annex_'+id+'_panel3'
   }return m
 }
 const aggregate='vec3 grain=texture2D(map,vMapUv).rgb;float ac=dot(grain,vec3(.31,.48,.21));';
 panel('raw','现浇清水混凝土','plaster','plasterN',.427,aggregate+
    'diffuseColor.rgb*=clamp(.624+ac*1.59,.536,1.42);',3.023,.846,true);
 panel('topping','找平层','concrete','concreteN',.311,aggregate+
    'diffuseColor.rgb*=clamp(.51+ac*3.59,.466,1.364);',2.853,.714,true);
 panel('pitch','铺地石','slabs','slabsN',.346,aggregate+
    'diffuseColor.rgb*=clamp(.06+ac*12.39,.197,1.46);',2.307,.768);
 panel('chip','石屑挡边','pebble','pebbleN',.471,aggregate+
    'diffuseColor.rgb*=clamp(.31+ac*3.27,.362,1.36);',1.783,.866);
 panel('woodBoard','木工样板','wood',null,0,aggregate+
    'diffuseColor.rgb*=clamp(.613+ac*17.32,.31,1.42);',[1.725,3.319],.502);
 panel('tread','防滑踏板','stone','stoneN',.222,aggregate+
    'diffuseColor.rgb*=clamp(.64+ac*13.32,.57,1.42);',1.453,.599);
 panel('lintel','浅灰喷涂铝板','plaster','plasterN',.076,aggregate+
    'diffuseColor.rgb*=clamp(.872+ac*.542,.821,1.175);',1.915,.391,true);
 mat.lintel.metalness=.15;
 mat.glow.emissive.setHex(0xfff2d8);mat.glow.emissiveIntensity=1.75;
 mat.window.color.setHex(0xd1eef1);mat.window.opacity=.197;mat.window.roughness=.103;mat.window.metalness=.082;
 mat.glass.color.setHex(0xe4f0f4);closedRooms(k,{tint:[.716,.98,1.062],sky:1.16,transmission:1.08});
 // Raised corrugations are encoded on the narrow panel pitch. Each seam has a
 // recessed fastening line and two different rolled shoulders.
 function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
 function paint(ctx,normal=false){
   const {width:w,height:h}=ctx.canvas,data=ctx.createImageData(w,h),p=data.data;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const i=(x+w*y)*4,u=(x+.5)/w,f=(u*8)%1,d=Math.abs(f-.5);
     const shoulder=d>.238&&d<.337?Math.sign(f-.5):0;
     if(normal){
       p[i]=128-shoulder*94;p[i+1]=127;p[i+2]=shoulder?213:255;
     }else{
       const edge=u<.004||u>.996;
       const tone=(edge?132:d<.24?249:shoulder?231:242)+rng()*7;
       p[i]=p[i+1]=p[i+2]=tone;
     }p[i+3]=255
   }
   ctx.putImageData(data,0,0);return remember(new T.CanvasTexture(ctx.canvas),true,!normal)
 }
 const rib=make('siding','竖向压型金属板',[.952,1.837],.472,.213,true,{
   map:paint(canvas(512,128)),normalMap:paint(canvas(512,128),true)});
 rib.normalScale.set(.264,.264);
 const net=canvas(512,512);
 net.fillStyle='rgba(236,241,238,.745)';net.fillRect(0,0,512,512);
 for(let j=0;j<128;j++){
   net.fillStyle='rgba(183,192,188,.42)';net.fillRect(j*4,0,1.11,512);net.fillRect(0,j*4,512,1.13);
 }
 for(let x of [0,248,506]){
    net.fillStyle='rgba(235,245,241,.76)';net.fillRect(x,0,7,512);
    net.fillStyle='rgba(22,49,41,.32)';net.fillRect(x+5,0,2,512)
 }
 for(let u=0;u<512;u+=16)for(let v=0;v<512;v+=16){
   net.fillStyle='rgba(16,53,41,.318)';net.fillRect(u+(v%32===0?0:5),v,3.1,2.89)
 }
 const mesh=make('wrap','绿色防护网',[3.1,3.21],.877,.012,false,{map:remember(new T.CanvasTexture(net.canvas)),
     side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,opacity:.906});
 mesh.userData.order=4;
 make('fascia','深青涂层钢板',1,.44,.276,true);
 make('screenGlass','半透夹胶玻璃',1,.21,.118,false,{transparent:true,depthWrite:false,opacity:.577,side:T.DoubleSide,forceSinglePass:true});
 const retire=materials.dispose;
 materials.dispose=()=>{retire();for(let t of all)t.dispose()}
}
export function wayfinding(k){
 const {mat,materials:{sticker}}=k;
 const inks=['#235661','#21374b','#33746e','#bb532f','#eee9dd','#864341'];
 function text(c,text,x,y,size,col,width=800,weight=600,font=CN){
   c.font=weight+' '+size+'px '+font;c.textAlign='left';c.textBaseline='middle';c.fillStyle=col;c.fillText(text,x,y,width)
 }
 function label(title,subtitle,tone=0,wide=false){
   return sticker('annex/'+title+'/'+subtitle+tone,wide?472:279,wide?79:72,(c,width,height)=>{
     const w=wide?688:381,h=wide?112:98;
     c.scale(width/w,height/h);
     const light=tone===4,ink=light?'#263946':'#fdfcf2';
     c.fillStyle=inks[tone];c.fillRect(0,0,w,h);
     c.fillStyle=light?'#05796f':'#eeb450';c.fillRect(12,13,6,h-26);
     text(c,title,34,h*(subtitle?.374:.497),wide?46:34,ink,w-49,600);
     if(subtitle)text(c,subtitle,35,h*.759,wide?18:16,light?'#547068':'#cfebed',w-55,500,'Arial, sans-serif')
   })
 }
 function place(f,u,y,w,h,title,subtitle='',tone=0,d=.103){
   const uv=label(title,subtitle,tone,w/h>4.6);
   f.box('trim',u,y,d,w+.052,h+.058,.056,0x969b98);
   f.side('sign',u-w/2,u+w/2,y-h/2,y+h/2,d+.029,0xffffff,uv)
 }
 return {place,label,text,inks}
}
