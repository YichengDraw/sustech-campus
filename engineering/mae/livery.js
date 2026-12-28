import {PI,clamp,print} from './hardware.js';

// The model's stripes follow the skin continuously from the lower sill into
// the tail fin. Each side has its own readable caption in local coordinates.
export function livery(k){
 const T=k.T,C=document.createElement('canvas'),W=1792,H=768;
 C.width=W;C.height=H*2;
 const c=C.getContext('2d',{alpha:false}),u=(s,z)=>((s>0?3.258-z:z+1.401)/4.659),v=y=>(1.94-y)/2.047;
 c.fillStyle='#fff';c.fillRect(0,0,W,H*2);
 const map=new T.CanvasTexture(C);map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;
 const blue='#172954';
 for(const sign of [-1,1]){
  c.save();if(sign>0)c.translate(0,H);
  const P=(z,y)=>[W*u(sign,z),H*v(y)];
  function path(color,p){
   c.beginPath();for(const [z,y] of p)c.lineTo(...P(z,y));
   c.closePath();c.fillStyle=color;c.fill();
  }
  path(blue,[[-.324,.022],[-.102,.046],[.708,.111],[2.984,.876],[3.026,.927],[3.087,1.704],[3.118,1.773],[3.172,1.777],[3.237,.739],[.391,-.105],[-.318,-.097]]);
  path(blue,[[-.226,.021],[-.105,.087],[.723,.175],[2.854,.915],[2.907,.949],[3.007,1.663],[3.071,1.728],[3.118,1.766],[3.12,1.787],[3.033,1.746],[2.985,1.706],[2.887,.963],[2.847,.932],[.723,.194],[-.119,.101]]);
  path(blue,[[.667,.341],[1.049,.482],[2.674,1.024],[2.764,1.05],[2.823,1.118],[2.986,1.623],[3.073,1.678],[3.071,1.698],[2.967,1.645],[2.797,1.123],[2.748,1.068],[1.044,.503],[.665,.349]]);
  const text0=sign>0?P(2.345,.901):P(1.052,.492);
  const text1=sign>0?P(1.052,.492):P(2.345,.901);
  const z=1.68,y=.875;
  c.save();c.translate(...P(z,y));c.rotate(Math.atan2(text1[1]-text0[1],text1[0]-text0[0]));
  print(c,'动 感 飞 行 模 拟 器',0,-9,51,'#151d32','center',493,670);
  print(c,'Dynamic aircraft simulator',0,35,28,'#15264b','center',461,500);
  c.restore();c.restore();
 }
 k.mat.maeResin.map=map;
 const dispose=k.materials.dispose;k.materials.dispose=()=>{map.dispose();dispose()};
 return (s,z,y)=>[u(s,z),1-.5*(v(y)+(s>0?1:0))];
}

export function skinProfile(T,top,aft,bottom,width){
 const upper=[...top,...aft.slice(1,10)],lower=[...bottom].reverse().concat(aft.slice(-3,-1).reverse());
 const at=(row,z)=>{
  for(let i=1;i<row.length;i++){
   const a=row[i-1],b=row[i];
   if(z<=b[0])return a[1]+(b[1]-a[1])*clamp((z-a[0])/(b[0]-a[0]),0,1);
  }
  return row.at(-1)[1]
 };
 function radius(z,y){
  const base=at(lower,z),ceiling=at(upper,z);
  const t=clamp((y-base)/(ceiling-base||1),0,1),u=clamp((z-.48)/.63,0,1);
  const amp=(.006+.041*u*u*(3-2*u))*clamp((2.79-z)/.477,0,1)*clamp((z+1.1)/.38,0,1);
  return width(z)+amp*(1-(2*t-1)**4)+.016*amp*Math.sin(PI*t*4.02);
 }
 function point(sign,[z,y],depth=0){return [sign*(radius(z,y)+depth),y,z]}
 function build(sign,contour,holes,depth,uv){
  const xy=a=>a.map(([z,y])=>new T.Vector2(z,y));
  const points=[...contour,...holes.flat()],ind=T.ShapeUtils.triangulateShape(xy(contour),holes.map(xy)),P=[],U=[],N=[],I=[];
  const n=depth?4:holes.length?7:13,h=.004,dir=depth?-1:1;
  for(let [i,j,l]of ind){
   const A=points[i],B=points[j],C=points[l];
   const flip=dir*sign*((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))>0;
   const put=(i,j,l)=>flip?I.push(i,l,j):I.push(i,j,l);
   for(let a=0;a<=n;a++){
    const first=P.length/3;
    for(let b=0;b<=n-a;b++){
     const z=(A[0]*(n-a-b)+B[0]*a+C[0]*b)/n,y=(A[1]*(n-a-b)+B[1]*a+C[1]*b)/n;
     const fy=(radius(z,y+h)-radius(z,y-h))/(2*h),fz=(radius(z+h,y)-radius(z-h,y))/(2*h);
     const scale=dir/Math.hypot(1,fy,fz);N.push(sign*scale,-fy*scale,-fz*scale);
     P.push(...point(sign,[z,y],depth));U.push(...uv(sign,z,y));
     if(a>0){
      const L=first+b-(n-a+2),R=first+b;
      put(L,R,L+1);
      if(b>0)put(L,R-1,R);
     }
    }
   }
  }
  const geom=new T.BufferGeometry();
  for(let [k,n,a] of [['position',3,P],['uv',2,U],['normal',3,N],['color',3,new Float32Array(P.length).fill(1)]])geom.setAttribute(k,new T.Float32BufferAttribute(a,n));
  geom.setIndex(I);
  return geom;
 }
 return {point,build};
}
