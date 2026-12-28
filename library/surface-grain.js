// Seamless non-colour finish map. Red is an isotropic fine grain, green a
// low-frequency density variation, blue the growth rings of a veneer cut,
// alpha the much finer longitudinal pores. Coordinates are in real metres.
export function grainStock(T,N=512){
 let state=170713;
 const drand=()=>((state=(1664525*state+1013904223)>>>0)/4294967296)-.5;
 const band=(xCount,yCount)=>{
  const values=Float32Array.from({length:xCount*yCount},drand);
  return (x,y)=>{
   const a=x*xCount,b=y*yCount;
   const i=Math.floor(a),j=Math.floor(b);
   let s=a-i,t=b-j;s=s*s*(3.-2.*s);t=t*t*(3.-2.*t);
   const u=i&(xCount-1),v=(i+1)&(xCount-1);
   const c=(j&(yCount-1))*xCount,d=((j+1)&(yCount-1))*xCount;
   return (values[c+u]*(1.-s)+values[c+v]*s)*(1.-t)+(values[d+u]*(1.-s)+values[d+v]*s)*t;
  }
 };
 const cloud=band(8,8),soft=band(32,32),fine=band(128,128),rings=band(16,4);
 const saw=band(64,8),branch=band(32,8),pores=band(512,32),medulla=band(256,8);
 const pixels=new Uint8Array(N*N*4);
 const byte=x=>Math.min(255,Math.max(0,127.5+x*255));
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=i/N,y=j/N,k=4*(i+j*N),n=drand();
  const warp=x+.017*rings(x,y)+.0065*branch(x,y)+.00127*saw(x,y);
  const grain=warp*29+saw(warp,y)*.247,phase=6.28318530718*grain;
  const early=Math.sin(phase),late=Math.pow(.5+.5*early,11);
  const line=saw(warp,y),fibre=pores(warp,y),shard=medulla(warp,y);
  pixels[k]=byte(.75*n+.355*fine(x,y));
  pixels[k+1]=byte(.593*cloud(x,y)+.416*soft(x,y)+.226*fine(x,y));
  pixels[k+2]=byte(.536*line+.377*shard-.223*(late-.159)+.039*early+.147*branch(x,y));
  pixels[k+3]=byte(.78*fibre+.374*shard-.329*(Math.pow(.5+fibre,7)-.075)+.139*n);
 }
 let t=new T.DataTexture(pixels,N,N);
 t.name='横切纹与漆面微粒';
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;return t;
}
export const edgeSpecular=`
 float grStrip(float p,float h,float w){
  vec2 d=(h+vec2(-p,p))/w;return dot(d*inversesqrt(1.+d*d),vec2(.5));
 }
 float grLobe(float distance,float width){
  float u=distance/max(.0001,width);return 1./(1.+u*u);
 }
`;
