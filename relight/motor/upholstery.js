import {T} from '../../src/base.js';

// Scaled in metres, not screen coordinates. A seam-free field of irregular
// hide follicles and a second, perforated version for the seat facings.
// The normals and reflectance follow the same height field at every mip.
export function upholstery(){
  const side=192,count=side*side,repeat=.096;
  const grain=new Float32Array(count),pores=new Float32Array(count);
  const wrap=(n,s)=>((n%s)+s)%s;
  const at=(x,y)=>wrap(y,side)*side+wrap(x,side);
  let state=1993;
  const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)>>>0)/4294967296;
  function field(n,amount){
    let sites=[];
    for(let i=0;i<n*n;i++)sites.push([.124+.749*rand(),.126+.75*rand(),rand()-.5]);
    for(let y=0;y<side;y++)for(let x=0;x<side;x++){
      const a=x*n/side,b=y*n/side;
      let best=9,next=10,h=0;
      for(let i=Math.floor(a)-1;i<=Math.floor(a)+1;i++){
        for(let j=Math.floor(b)-1;j<=Math.floor(b)+1;j++){
          const loc=sites[wrap(j,n)*n+wrap(i,n)];
          const dx=i+loc[0]-a,dy=j+loc[1]-b,dist=dx*dx+dy*dy;
          if(dist<best){next=best;best=dist;h=loc[2]}else next=Math.min(next,dist)
        }
      }
      const edge=Math.min(1,4.9*(Math.sqrt(next)-Math.sqrt(best)));
      grain[y*side+x]+=amount*(edge-.49-.31*best+.41*h)
    }
  }
  field(32,.42);field(13,.17);
  for(let i=0;i<count;i++){
    grain[i]+=.118*(rand()-.5);
    const x=i%side,y=Math.floor(i/side);
    const j=Math.floor(y/8),dx=(x+4*(j%2))%8-4,dy=y%8-4;
    pores[i]=Math.max(0,Math.min(1,2.09-Math.hypot(dx,dy)))
  }
  const texs=[],mats=[];
  const tex=bytes=>{
    const data=new T.DataTexture(bytes,side,side,T.RGBAFormat,T.UnsignedByteType);
    data.generateMipmaps=true;data.anisotropy=4;
    data.wrapS=data.wrapT=T.RepeatWrapping;
    data.minFilter=T.LinearMipmapLinearFilter;data.magFilter=T.LinearFilter;
    data.needsUpdate=true;texs.push(data);return data
  };
  function make(perforated){
    const shade=new Uint8ClampedArray(count*4),bump=new Uint8ClampedArray(count*4);
    const z=(x,y)=>{const i=at(x,y);return grain[i]-(perforated?.73*pores[i]:0)};
    for(let y=0;y<side;y++)for(let x=0;x<side;x++){
      const i=y*side+x,k=i*4,depth=perforated?pores[i]:0;
      const v=249+49*grain[i]-167*depth;
      shade[k]=shade[k+1]=shade[k+2]=v;shade[k+3]=255;
      const dx=z(x-1,y)-z(x+1,y),dy=z(x,y-1)-z(x,y+1);
      const h=127/Math.hypot(.89,dx,dy);
      bump[k]=128+h*dx;bump[k+1]=128+h*dy;bump[k+2]=128+h*.89;bump[k+3]=255
    }
    return {map:tex(new Uint8Array(shade.buffer)),normalMap:tex(new Uint8Array(bump.buffer))}
  }
  const trim=make(false),seat=make(true);
  function material(perforated=false,roughness=.611){
    const m=new T.MeshStandardMaterial({...(perforated?seat:trim),vertexColors:true,
      metalness:.019,roughness,normalScale:new T.Vector2(.515,.515),envMapIntensity:.77});
    mats.push(m);
    return m
  }
  function project(mesh,pitch=repeat){
    const g=mesh.geometry,pos=g.attributes.position,n=g.attributes.normal;
    const uvs=new Float32Array(pos.count*2);
    // One orthogonal projection per face, including the rounded perimeter.
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      const A=Math.abs(n.getX(i)),B=Math.abs(n.getY(i)),C=Math.abs(n.getZ(i));
      uvs[2*i]=(A>B&&A>C?z:x)/pitch;uvs[2*i+1]=(B>A&&B>C?z:y)/pitch
    }
    g.setAttribute('uv',new T.BufferAttribute(uvs,2));
    return mesh
  }
  return {material,project,dispose(){for(const t of texs)t.dispose();for(const m of mats)m.dispose()}}
}
