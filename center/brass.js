// The square steel piece at the centre of the sunken garden, tilted onto one
// corner. Rotation and scale use the seven visible corners in photo 11.
// The smaller cutouts and superscript are an interpretation of the motif.
import * as T from 'three';
import {PI,seedRand,shift,p3} from './kit.js';
import {sprig} from './foliage.js';
const base=.035;
function letters(k){
 let map=null;
 if(typeof document!=='undefined'){
  const el=document.createElement('canvas');
  const n=512;el.width=n*2;el.height=n;
  const ctx=el.getContext('2d'),img=ctx.createImageData(n*2,n),a=img.data;
  const rd=seedRand(2635);
  for(let y=0;y<n;y++){
   const stroke=2*rd()+3*Math.sin(y*.031);
   for(let x=0;x<2*n;x++){
    const i=4*(y*n*2+x);
    const tone=237+rd()*16+stroke+6*Math.sin(x*.057+Math.cos(y*.041))+1.8*Math.sin(x*.257+Math.sin(y*.038)*3);
    a[i]=tone;a[i+1]=tone*.956;a[i+2]=tone*.907;a[i+3]=255;
   }
  }
  ctx.putImageData(img,0,0);
  ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';
  ctx.translate(256,256);ctx.rotate(-PI*.25);ctx.textBaseline='middle';ctx.textAlign='center';
  ctx.font='bold 57px Georgia, "Times New Roman", serif';
  ctx.fillText('SUSTech',-21,-108,257);
  ctx.beginPath();ctx.moveTo(109,-127);ctx.lineTo(165,-127);ctx.lineTo(153,-88);ctx.lineTo(115,-88);ctx.closePath();ctx.fill();
  ctx.font='bold 111px "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
  for(let i=0;i<4;i++)ctx.fillText('创领未来'[i],(i%2)*126-17,Math.floor(i/2)*110-5,107);
  for(let i=0;i<3;i++)ctx.fillRect(-157+23*i,-48,6,117+i*24);
  ctx.restore();ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.strokeStyle='#000';
  ctx.translate(768,256);ctx.rotate(-PI*.25);ctx.lineWidth=17;ctx.lineCap='round';ctx.lineJoin='round';
  // Alternating curved slots on the adjoining planes let the opposite sky show.
  for(let i=0;i<3;i++){
   const y=(i-1)*88;
   ctx.beginPath();ctx.moveTo(-211+39*Math.abs(i-1),y+36);
   ctx.bezierCurveTo(-98,y+16,-72,y-74,-8,y);ctx.bezierCurveTo(40,y+89,98,y-59,201-41*Math.abs(i-1),y-31);
   ctx.stroke();
  }
  ctx.restore();
  map=new T.CanvasTexture(el);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 }
 k.mm.patina=new T.MeshStandardMaterial({roughness:.582,metalness:.37,map,alphaTest:.513,side:T.DoubleSide});
}
function steel(k,p){
 const q=new T.Quaternion(.37883,.893382,.226378,-.084321).normalize();
 const r=.5852,cy=1.578;
 const corner=(u,v,w,s)=>new T.Vector3(u*s,v*s,w*s).applyQuaternion(q).add(new T.Vector3(p[0],cy,p[1])).toArray();
 const names=[[1,1,1],[-1,1,1],[-1,1,-1],[1,1,-1],[1,-1,-1],[-1,-1,-1],[-1,-1,1],[1,-1,1]];
 const v=names.map(a=>corner(...a,r));
 const faces=[[3,2,1,0],[4,5,2,3],[5,6,1,2],[6,7,0,1],[7,4,3,0],[7,6,5,4]];
 const metals=[0xe07639,0xc4622f,0xd56c34,0xc6612c,0xdd7034,0xbd5a31];
 faces.forEach((ids,j)=>{
  const off=j%3?.5:0,uv=[[off+.002,.004],[off+.498,.004],[off+.498,.996],[off+.002,.996]];
  k.face(ids.map(i=>v[i]),metals[j],'patina',uv,true);
  for(const inset of [.006,.018])k.face(ids.map(i=>corner(...names[i],r-inset)),inset>.01?0x844124:0xbb5125,'patina',uv,true);
  for(let i=0;i<4;i++)if(ids[i]<ids[(i+1)%4])k.rod(v[ids[i]],v[ids[(i+1)%4]],.0068,0xf18a46,'steel');
 });
 // Small inner braces visible through the cut lettering.
 for(const [i,j]of [[0,5],[1,4],[2,7],[3,6]])k.rod(v[i],v[j],.018,0x562612,'steel');
 const a=[v[5][0],v[5][2]],angle=.359;
 k.box(a,.337,.626,.346,.647,0xb35226,'clay',angle,true);
 k.box(a,.509,.645,.039,.665,0xd76d32,'steel',angle);
 k.box(a,.572,.273,.146,.273,0xc36531,'clay',angle,true);
 for(const x of [-.234,.234])for(const z of [-.235,.235]){
  k.cyl(shift(a,angle,x,z),.534,.021,.018,0x854328,'steel',false,false,'tube');
 }
 k.solidBox(a,.401,.655,.765,.682,angle);
 k.solidBox(p,1.54,1.31,1.29,1.31,angle);
 k.solidBox(p,2.231,.655,.541,.661,angle);
}
function strip(k,p,angle,len,width,tint,floral=false){
 const m=Math.ceil(len/.203),n=Math.ceil(width/.184);
 k.box(p,.204,len,.133,width,tint,'leaf',angle);
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  const x=((i+.5)/m-.5)*len,z=((j+.5)/n-.5)*width;
  const q=shift(p,angle,x,z),size=.279+.055*k.rand();
  k.primitive('globe',q,.247+k.rand()*.044,size,.179,size,k.blend(tint,.31),'leaf',k.rand()*PI);
  if(k.rand()<.29)sprig(k,q,.31,.077+k.rand()*.044,k.rand()*PI,floral&&k.rand()<.19);
 }
}
function clippedBed(k,p,w,d,turn,ix=false){
 k.box(p,.104,w,.138,d,0x827b6c,'stone',turn,false,true);
 k.box(p,.177,w-.12,.045,d-.12,0xacb766,'lawn',turn);
 const left=ix?0x728537:0x545928,right=ix?0x49642d:0x643d31;
 for(const s of [-1,1]){
  strip(k,shift(p,turn,0,s*(d/2-.36)),turn,w-.334,.582,s>0?left:right,ix);
  strip(k,shift(p,turn,s*(w/2-.431),0),turn+PI/2,d-1.133,.576,s>0?left:right);
 }
}
export function brass(k){
 letters(k);
 const p=[-198.39,11.689],turn=-.125;
 clippedBed(k,[-195.785,12.075],10.589,4.871,turn,true);
 clippedBed(k,[-205.122,6.617],8.176,2.56,-.38);
 steel(k,p);
 k.shadow(p,.199,3.216,2.737);
 k.shadow(p,base,6.318,7.357);
 // A recessed uplight catches the ochre edge when the colonnade is in shade.
 const light=shift(p,.986,0,.872);
 k.cyl(light,.216,.114,.041,0x605c53,'steel');
 k.cyl(light,.242,.084,.012,0xffbc66,'lamp');
 k.light(light,.408,8.78,3.486,0xffad62).accent=true;
 k.action(shift(p,.883,0,.604),1.468,'查看广场导览',()=> '沿东侧种植带间的石阶上二层平台，向西北可到一丹图书馆。身后是中心餐厅。',3.4);

}
