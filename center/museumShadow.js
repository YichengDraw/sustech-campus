// Project the current, rotated sculpture triangles through each nearby lamp.
// Only a changed showcase redraws. The receiver is a white square pedestal
// (101) or the two small patches on the concrete floor (212).
import * as T from 'three';
const W=512,H=256;
function raster(sheet,offset,n,geom,pos,scale,yaw,power,target){
 const cos=Math.cos(yaw),sin=Math.sin(yaw),[sx,sy,sz]=scale,[x,y,z]=pos;
 const e=geom.attributes.position,idx=geom.index?.array;
 const coords=new Float32Array(e.count*2);
 const [x0,z0,l,h]=target,step=n/l;
 const [X,Y,Z]=power;
 for(let i=0;i<e.count;i++){
  const u=e.getX(i)*sx,v=e.getZ(i)*sz;
  const t=(Y-h)/(Y-y-sy*e.getY(i));
  coords[i*2]=(X-x0+t*(x-X+cos*u+sin*v))*step;
  coords[i*2+1]=(Z-z0+t*(z-Z+cos*v-sin*u))*step;
 }
 let count=idx?.length??e.count;
 for(let j=0;j<count;j+=3){
  const ia=(idx?idx[j]:j)*2,ib=(idx?idx[j+1]:j+1)*2,ic=(idx?idx[j+2]:j+2)*2;
  let x0=coords[ia],y0=coords[ia+1],x1=coords[ib],y1=coords[ib+1],x2=coords[ic],y2=coords[ic+1];
  if(y1<y0){let t=x0;x0=x1;x1=t;t=y0;y0=y1;y1=t;}
  if(y2<y0){let t=x0;x0=x2;x2=t;t=y0;y0=y2;y2=t;}
  if(y2<y1){let t=x1;x1=x2;x2=t;t=y1;y1=y2;y2=t;}
  if(y2-y0<1e-7||y2<0||y0>=n)continue;
  const a=(x1-x0)/((y1-y0)||1),b=(x2-x0)/(y2-y0),c=(x2-x1)/((y2-y1)||1);
  const end=Math.min(n,Math.ceil(y2-.5));
  for(let row=Math.max(0,Math.ceil(y0-.5));row<end;row++){
   const y=row+.5,u=x0+(y-y0)*b,v=y<y1?x0+(y-y0)*a:x1+(y-y1)*c;
   let stop=Math.min(n,Math.ceil(Math.max(u,v)-.5)),dst=offset+row*W;
   for(let col=Math.max(0,Math.ceil(Math.min(u,v)-.5));col<stop;col++)sheet[dst+col]=1;
  }
 }
}
export function miniatureShadows(k,G){
 if(k.rawBake)return;
 const viewport=[
  [-270.24,26.848,2.54,.439,0,256],
  [-275.61,28.361,4.84,5.009,256,128],
  [-267.215,21.73,4.84,5.009,256+128*W,128]
 ];
 const lamps=G.objectSpots;
 const mask=new Uint8Array(W*H),light=new Uint8Array(W*H),accum=new Uint8Array(W*H);
 const map=G.shadow=new T.DataTexture(mask,W,H,T.RedFormat,T.UnsignedByteType);
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.generateMipmaps=true;
 map.unpackAlignment=1;map.needsUpdate=true;
 const sets=viewport.map((v,i)=>{
  const cast=G.casters.filter(o=>o.target===i);
  const sources=i?[lamps[i+2]]:lamps.slice(0,3);
  return {cast,sources,v};
 });
 let elapsed=1;
 function rebuild(set){
  const {cast,sources,v}=set,start=v[4],n=v[5];
  if(!cast.length||!cast.some(o=>o.axis.rotation.y!==o.previous))return false;
  accum.fill(0);
  for(const power of sources){
   light.fill(0);
   for(const c of cast){
    c.previous=c.axis.rotation.y;
    raster(light,start,n,c.geo,c.pos,c.scale,c.previous+c.a,power,v);
   }
   const lum=Math.floor(218/sources.length);
   for(let y=0;y<n;y++){
    const row=start+y*W;
    for(let j=row;j<row+n;j++)accum[j]+=lum*light[j];
   }
  }
  // Tent filter for the finite LED aperture. Preserve nearby contact points.
  for(let y=1;y<n-1;y++){
   const row=start+y*W;
   for(let j=row+1;j<row+n-1;j++)mask[j]=(accum[j]*4+2*(accum[j-1]+accum[j+1]+accum[j-W]+accum[j+W])+accum[j-1-W]+accum[j-1+W]+accum[j+1-W]+accum[j+1+W])>>4;
  }
  return true;
 }
 k.updaters.push((dt,t,camera)=>{
  elapsed+=dt;
  if(!camera||elapsed<.047||!k.zones.museum.visible)return;
  const p=camera.position;
  if(p.z<20.2||p.z>38||p.x< -280||p.x> -261)return;
  elapsed=0;
  let fresh=false;
  for(let i=0;i<3;i++)if((p.y-k.ground>4.77)===(i>0))fresh=rebuild(sets[i])||fresh;
  if(fresh)map.needsUpdate=true;
 });
}
export const shade=`
 if(mCached&&cN.y>.911) {
   if(!up&&abs(height-.381)<.012){
    vec2 v=(mp.xz-vec2(-270.24,26.848))*(1./2.54);
    if(min(v.x,v.y)>.0&&max(v.x,v.y)<1.)litWall*=1.-.887*textureLod(mCasters,v*vec2(.5,1.),.669).r;
   }else if(up&&height<.037){
    vec2 v=(mp.xz-(mp.x< -269.0?vec2(-275.61,28.361):vec2(-267.215,21.73)))*(1./4.84);
    if(min(v.x,v.y)>.0&&max(v.x,v.y)<1.){
     vec2 uv=vec2(.5,mp.x < -269. ? .0:.5)+v*vec2(.25,.5);
     litWall*=1.-.871*textureLod(mCasters,uv,.144).r;
    }
   }
 }
`;

