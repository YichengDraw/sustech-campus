// Six glyphs set out independently on the stone. The inner and outer rings share
// vertices with the granite so the enamel sits below a sloping cut, not on a plane.
import {T} from './base.js'
import relief from './mottoRelief.json'
function decode(text,Type){
 const s=atob(text),b=new Uint8Array(s.length)
 for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i)
 return new Type(b.buffer)
}
export function cutInscription(rock,ink,profile=null){
 const p=rock.attributes.position,uv=rock.attributes.uv,old=rock.index.array
 const [l,r,t,b]=relief.box,face=rock.groups[4],origin=old[face.start]
 const mask=decode(relief.verts,Int32Array),slab=decode(relief.slab,Uint16Array),mark=decode(relief.mark,Uint16Array)
 const size=mask.length/3,border=relief.seam.length,base=p.count
 const labels=new Uint32Array(size),v=new Float32Array((base+size-border)*3),st=new Float32Array((base+size-border)*2)
 v.set(p.array);st.set(uv.array)
 let k=base
 for(let i=0;i<size;i++){
  if(i<border){labels[i]=origin+relief.seam[i];continue}
  const x=mask[3*i]*1e-5,y=mask[3*i+1]*1e-5,depth=mask[3*i+2]*1e-5,z=profile?profile(x,y,depth):depth
  v[3*k]=x;v[3*k+1]=y;v[3*k+2]=z
  st[2*k]=x*.482+z*.018;st[2*k+1]=y*.498+z*.44
  labels[i]=k++
 }
 const idx=new Uint32Array(old.length-6*(r-l)*(b-t)+slab.length)
 idx.set(old.subarray(0,face.start))
 let j=face.start
 for(let y=0;y<44;y++)for(let x=0;x<246;x++){
  if(x>=l&&x<r&&y>=t&&y<b)continue
  let h=face.start+6*(246*y+x)
  for(let m=0;m<6;m++)idx[j++]=old[h+m]
 }
 for(let i=0;i<slab.length;i++)idx[j++]=labels[slab[i]]
 idx.set(old.subarray(face.start+face.count),j)
 rock.clearGroups();rock.setIndex(new T.BufferAttribute(idx,1))
 rock.setAttribute('position',new T.BufferAttribute(v,3))
 rock.setAttribute('uv',new T.BufferAttribute(st,2))
 rock.deleteAttribute('normal')
 // The floor of the cut has its own ceramic pigment, its rim retains the stone.
 const remap=new Uint16Array(size),coords=new Float32Array(size*3)
 let n=0
 for(let i=0;i<mark.length;i++){
  const rec=mark[i]
  if(!remap[rec]){
   const a=labels[rec]*3
   coords[n*3]=v[a];coords[n*3+1]=v[a+1];coords[n*3+2]=v[a+2]
   remap[rec]=++n
  }
  mark[i]=remap[rec]-1
 }
 const glyphs=new T.BufferGeometry()
 glyphs.setAttribute('position',new T.BufferAttribute(coords.subarray(0,n*3),3))
 glyphs.setIndex(new T.BufferAttribute(mark,1));glyphs.computeVertexNormals()
 const letters=new T.Mesh(glyphs,ink);letters.castShadow=letters.receiveShadow=true
 return letters
}
