// Each XY slice shares a single set of three byte planes. The channel
// differences reset at each scanline. Reuse the loaded byte array for the
// GPU source to avoid keeping a second full-size copy of the campus volume.
import * as T from 'three';
export function field(raw,offset,ground) {
 if(raw.byteLength<offset+40)return;
 const view=new DataView(raw.buffer,raw.byteOffset+offset,raw.byteLength-offset);
 const kind=view.getUint32(0,true);
 if(kind!==0x32504c4c&&kind!==0x33504c4c)return;
 const nx=view.getUint32(4,true),ny=view.getUint32(8,true),nz=view.getUint32(12,true);
 const area=nx*ny,length=3*area* nz;
 if(length<=0||length+40>view.byteLength)return;
 const pixels=raw.subarray(offset+40,offset+40+length);
 if(kind===0x32504c4c){
  const slice=new Uint8Array(area*3);
  for(let z=0;z<nz;z++){
   const start=z*slice.length;
   slice.set(pixels.subarray(start,start+slice.length));
   let i=0,dst=start;
   for(let y=0;y<ny;y++){
    let a=0,b=0,c=0;
    const end=i+nx;
    for(;i<end;i++){
     a=(a+slice[i])&255;
     b=(b+slice[area+i])&255;
     c=(c+slice[2*area+i])&255;
     pixels[dst++]=(a*255/63+.5)|0;
     pixels[dst++]=(b*255/31+.5)|0;
     pixels[dst++]=(c*255/31+.5)|0;
    }
   }
  }
  view.setUint32(0,0x33504c4c,true);
 }
 const t=new T.Data3DTexture(pixels,nx,ny,nz);
 t.type=T.UnsignedByteType;t.format=T.RGBFormat;t.internalFormat='RGB8';t.minFilter=t.magFilter=T.LinearFilter;
 t.wrapS=t.wrapT=t.wrapR=T.ClampToEdgeWrapping;t.unpackAlignment=1;t.needsUpdate=true;
 const f=i=>view.getFloat32(i,true);
 return {t,origin:new T.Vector3(f(16),f(20)+ground,f(24)),inv:new T.Vector3(1/(nx*f(28)),1/(ny*f(32)),1/(nz*f(36))),next:offset+40+length};
}

// Lamp positions in a component's sampled light volume already illuminate
// static materials. Keep switchable or out-of-bounds lamps on the live pass.
export function markBaked(lights,fields,allow=()=>true){
 for(const lamp of lights){
  if(lamp.intensity<=.33||!allow(lamp))continue;
  for(const {origin:o,inv:v} of fields){
   const x=(lamp.x-o.x)*v.x,y=(lamp.y-.106-o.y)*v.y,z=(lamp.z-o.z)*v.z;
   if(x>=0&&x<=1&&y>=0&&y<=1&&z>=0&&z<=1){lamp.baked=true;break;}
  }
 }
}
