import {T,D,bytes} from './base.js';

// Exterior light samples projected onto the triangles of the distant shell.
// Each little chart starts at the corner nearest a right angle. The long
// axis is stored horizontally and transposed back when binding the mesh.
export function windowAtlas(blocks){
 const entries=new Map(),read=new TextDecoder();
 let W=1,H=1,texels=new Uint8Array(4),buf;
 if(D.data['vigil.bin']){
   buf=bytes('vigil.bin');delete D.data['vigil.bin'];
   const dv=new DataView(buf);
   if(dv.getUint32(0,true)===0x56494731){
    W=dv.getUint32(4,true);H=dv.getUint32(8,true);let p=16;
    for(let j=0;j<dv.getUint32(12,true);j++){
     const id=read.decode(new Uint8Array(buf,p,24)).replace(/\0.*/,'');
     const reg=blocks.get(id),n=dv.getUint32(p+40,true);
     if(reg&&n===reg.n&&reg.s===dv.getFloat32(p+36,true)&&reg.c.every((x,k)=>x===dv.getFloat32(p+24+4*k,true)))
       entries.set(id,p+48);
     p+=48+n*6;
    }
    texels=new Uint8Array(buf,p,W*H*4);
   }
 }
 const tex=new T.DataTexture(texels,W,H,T.RGBAFormat,T.UnsignedByteType);
 tex.magFilter=tex.minFilter=T.LinearFilter;
 tex.generateMipmaps=false;
 tex.name='夜间窗面光照';tex.needsUpdate=true;
 D.farReport.surveys=entries.size;
 return {
   uniforms:{facadeRadiance:{value:tex},inversePage:{value:new T.Vector2(1/W,1/H)}},
   bind(id,geo,n){
    const off=entries.get(id);
    if(!off)return;
    const raw=new Uint16Array(buf,off,n*3),uv=new Uint16Array(n*6);
    for(let i=0,j=0;i<n;i++,j+=3){
     const x=raw[j]&4095,y=raw[j+1],u=raw[j+2]&255,v=raw[j+2]>>8,r=raw[j]>>12;
     const a=j*2,b=a+r%3*2,c=a+(r+(r<3?1:2))%3*2,d=a+(r+(r<3?2:1))%3*2;
     uv[b]=x;uv[b+1]=y;uv[c]=x+u;uv[c+1]=y;uv[d]=x;uv[d+1]=y+v;
    }
    geo.setAttribute('after',new T.BufferAttribute(uv,2));
   }
 }
}

// Keep the light behind actual glazing when the renderer has left a lecture
// room's furnishing distance. A single indexed pass replaces hundreds of
// room-detail draws; it shares texels, dimensions and switches with the shell.
export function roomGlazing(shell,U){
 if(!shell.geometry.attributes.after||!shell.parent)return;
 const arrays=shell.geometry.attributes,index=[];
 for(let i=0;i<arrays.position.count;i+=3){
   if((arrays.lot.array[i*4+3]&7)===1)index.push(i,i+1,i+2)
 }
 if(!index.length)return;
 const geo=new T.BufferGeometry();
 for(let [key,att]of Object.entries(arrays))geo.setAttribute(key,att);
 geo.setIndex(index);
 const source=shell.material,mat=source.clone();
 Object.assign(mat,{transparent:true,polygonOffset:true,polygonOffsetFactor:-1.12,polygonOffsetUnits:-2,depthWrite:false,forceSinglePass:true});
 mat.name='教学楼 · 窗后灯光';
 mat.customProgramCacheKey=()=> 'window-proxy-3';
 mat.onBeforeCompile=s=>{
  source.onBeforeCompile(s);
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 span=worldLot-cameraPosition;
    float outside=max(smoothstep(41.,62.,length(span.xz)),smoothstep(9.,15.,abs(span.y)));
    diffuseColor.a=outside*smoothstep(.035,.934,latePhase);
    #include <opaque_fragment>
  `)
 };
 const o=new T.Mesh(geo,mat);o.name='教学楼窗光接续';o.renderOrder=3;
 o.position.copy(shell.position);o.scale.copy(shell.scale);
 shell.parent.add(o);
 D.updates.push(()=>{o.visible=U.night.value>.035&&!shell.visible})
}
