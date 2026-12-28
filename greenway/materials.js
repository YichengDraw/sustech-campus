import {signal} from '../src/base.js';

export function greenMaterials({THREE:T,textures:tex={}}){
 const mat={},own=[],wet=[],lit=[];
 function surface(id,label,r,m,c=[1,1,1],extras={},units=[1,1],cast=true){
   const item=mat[id]=new T.MeshStandardMaterial({vertexColors:true,name:'科教城绿道 · '+label,roughness:r,metalness:m,...extras});
   item.userData={units,cast}; item.color.setRGB(...c);
   wet.push([item,r,m,item.color.clone()]);return item
 }
 function light(id,label,color,max){
    const mat=surface(id,label,.41,.12,[1,1,1],{emissive:color},[1,1],false);
    lit.push([mat,max]);return mat
 }
 const norm=q=>new T.Vector2(q,q);
 surface('deck','环氧石英砂铺地',.826,.021,[2.51,2.52,2.81],{map:tex.asphalt,normalMap:tex.asphaltN,normalScale:norm(.45)},[2.8,2.8]);
 surface('paver','浅色花岗岩路缘',.737,.04,[2.31,2.78,3.64],{map:tex.pebble,normalMap:tex.pebbleN,normalScale:norm(.284)},[1.6,1.6],false);
 surface('wall','浅灰清水混凝土',.739,.038,[2.97,3.37,5.03],{map:tex.concrete,normalMap:tex.concreteN,normalScale:norm(.266)},[2.7,2.7]);
 surface('web','钢箱梁与支承',.514,.37);
 surface('enamel','烤漆钢板、不锈钢',.344,.397);
 surface('rivets','栏杆托座与压条',.295,.749,[1,1,1],{},undefined,false);
 surface('offwhite','粉末喷涂护栏',.548,.083,[1.018,1.015,1.026],
    {normalMap:tex.concreteN,normalScale:norm(.046)});
 surface('hand','棕红扶手',.258,.061,[1.018,.993,.996],
    {normalMap:tex.pebbleN,normalScale:norm(.031)});
 surface('paint','细砂耐候涂层',.646,.124,[1,1,1],{normalMap:tex.pebbleN,normalScale:norm(.215)});
 surface('slats','户外木纹铝方通',.533,.16,[1,1,1],{normalMap:tex.concreteN,normalScale:norm(.155)},[2,2]);
 surface('planks','红色防腐木',.603,.038,[6.86,12.26,15.71],{map:tex.wood,normalMap:tex.pebbleN,normalScale:norm(.131)},[2.4,2.4]);
 surface('joints','伸缩缝与排水槽',.762,.026,[1,1,1],{},undefined,false);
 surface('clear','平台夹胶玻璃',.141,.26,[.83,.97,1.05],{transparent:true,opacity:.201,depthWrite:false,side:T.DoubleSide,forceSinglePass:true},undefined,false);
 surface('shade','弧形夹胶棚顶',.243,.152,[.94,.948,1.035],{transparent:true,opacity:.545,depthWrite:false,side:T.DoubleSide,forceSinglePass:true},undefined,false);
 light('led','庭园灯罩',0xffedcc,4.04);light('strip','板下灯带',0xffd9a1,3.29);
 // Coverage from the pickets at distance. The solid metal section viewed
 // obliquely occupies a larger fraction of the strip than it does face on.
 const veil=surface('veil','栏栅远景',.46,.283,[1,1,1],{transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide,forceSinglePass:true},undefined,false);
 veil.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float inc=abs(dot(normal,normalize(vViewPosition)));
    diffuseColor.a=clamp(.124+.32*sqrt(max(0.,1.-inc*inc))/max(.058,inc),.12,.91);
   `)
 };
 veil.customProgramCacheKey=()=>'greenway_bar_coverage';
 return {mat,tex,own,surface,light,update(night){
   const w=signal.wet.value;
   for(const [m,r,metal,color]of wet){
     m.roughness=r*(1-w*(metal>.18?.29:.516));m.color.copy(color).multiplyScalar(1-(metal>.23?.055:.231)*w)
   }
   for(const [m,power]of lit)m.emissiveIntensity=.018+night*power
 },dispose(){for(let t of own)t.dispose()}}
}
