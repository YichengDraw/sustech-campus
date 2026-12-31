// Both leaves, the header, lettering, lock plates and pulls are assembled
// together. One moving opaque batch and one transparent batch per entrance.
export function carpentry(T,spec) {
  const {half,width,height:h,sill}=spec,lynn=spec.id==='lynn'
  const box=new T.BoxGeometry()
  const rod=new T.CylinderGeometry(1,1,1,12)
  const quad=new T.PlaneGeometry()
  const dot=new T.CircleGeometry(1,10)
  const solid=[],glass=[]
  let side=0
  const rgb=new T.Color(),v=new T.Vector3(),n=new T.Vector3()
  function put(geo,x,y,z,w,a,d,color,kind,tilt=0) {
    const data=kind===6 ? glass : solid
    const attr=geo.attributes,k=geo.index
    rgb.setHex(color)
    const c=Math.cos(tilt),s=Math.sin(tilt)
    for(let j=0;j<k.count;j++) {
      const i=k.array[j]
      v.fromBufferAttribute(attr.position,i)
      n.fromBufferAttribute(attr.normal,i)
      const u=attr.uv.getX(i),t=1-attr.uv.getY(i)
      data.push(x+w*v.x,y+a*c*v.y-d*s*v.z,z+a*s*v.y+d*c*v.z,
        n.x,n.y*c-n.z*s,n.y*s+n.z*c,rgb.r,rgb.g,rgb.b,
        u,kind===4?(t+(lynn?0:1))*.5:t,side,kind)
    }
  }
  const satin=0xbdc4c4,chrome=0xd7dad6,slate=lynn?0x899598:0x718080
  const charcoal=0x323c40,black=0x141b20
  const block=(x,y,z,w,a,d,col=slate,k=0)=>put(box,x,y,z,w,a,d,col,k)
  const pin=(x,y,z,r,a,col=chrome,k=1,tilt=0)=>put(rod,x,y,z,r,a,r,col,k,tilt)
  const screw=(x,y,z,r,a,col,k=1)=>pin(x,y,z,r,a,col,k,Math.PI*.5)
  for(const hand of [-1,1]){
    const jamb=hand*(half+.013)
    block(jamb,1.314,0,.061,2.628,.118,charcoal,2)
    for(const front of [-1,1]) {
      block(jamb,1.323,front*.061,.026,2.571,.009,satin)
      for(const H of [.086,.619,1.78,2.537])screw(jamb,H,front*.067,.005,.004,satin)
    }
  }
  // Flush threshold, projecting transom and the paired presence sensors.
  block(0,.009,0,half*2,.016,.162,slate)
  for(const t of [-.06,-.032,0,.032,.06])block(0,.018,t,2*half,.002,.003,charcoal,2)
  block(0,2.679,0,2*half+.11,.119,.184,charcoal,2)
  block(0,2.627,0,2*half+.12,.017,.193,satin)
  for(const front of [-1,1]){
    block(0,2.676,front*.102,.223,.057,.055,black,2)
    block(0,2.672,front*.133,.179,.039,.01,0x152830,1)
    block(0,2.672,front*.14,.026,.006,.004,0xffffff,5)
    for(const j of [-1,1])block(j*1.02,2.635,front*.105,.403,.034,.04,slate)
  }
  // Replace missing lettering from the lower-resolution facade atlas.
  const W=lynn?5.076:3.757,H=lynn?.552:.488,Y=lynn?2.986:3.066,D=lynn?.126:.219
  const rim=lynn?0x9daba9:0xb2a389
  block(0,Y,D-.048,W,H,.09,lynn?0x253438:0x392d26,2)
  for(const f of [-1,1]){
    block(0,Y+f*(H*.5-.005),D-.002,W,.009,.012,rim,1)
    block(f*(W*.5-.005),Y,D-.002,.009,H,.012,rim,1)
    block(0,Y+f*H*.5,D-.039,W-.014,.004,.037,slate,1)
    for(const edge of [-1,1])screw(f*(W*.5-.043),Y+.368*H*edge,D+.004,.008,.009,rim)
  }
  put(quad,0,Y,D+.0008,W-.016,H-.018,1,0xffffff,4)
  for(const hand of [-1,1]){
    side=hand
    const axis=side*half, mid=side*(half-width/2),edge=side*(half-width)
    const offset=lynn?.146:.16
    const x=edge+side*offset,handle=lynn?.082:.109
    const strip=lynn?.033:.064,depth=lynn?.046:.078
    const low=lynn?.417:.775,high=lynn?2.039:1.605
    const foot=lynn?.102:.15,top=lynn?.08:.104
    const bottom=sill+foot+.01,light=h+sill-top-.005
    for(const cx of [axis-side*strip/2,edge+side*strip/2]){
      block(cx,sill+h*.5,0,strip,h,depth,slate)
      for(const f of [-1,1])block(cx-side*strip*.28,sill+h*.5,f*depth*.5,.004,h,.004,satin)
    }
    block(mid,sill+.01+foot*.5,0,width,foot,depth+.003,satin)
    block(mid,sill+h-top*.5-.003,0,width,top,depth+.003,satin)
    block(mid,sill+.008,0,width-.006,.014,depth-.01,black,2)
    if(!lynn)block(mid,1.02+sill,0,width-.106,.048,.064,slate)
    for(const fy of [sill+.061,sill+h-.064]){
      block(axis-side*.098,fy,0,.193,.086,depth+.02,slate)
      pin(axis-side*.022,fy,0,.019,.119,slate,0)
      for(const f of [-1,1])for(const u of [.044,.152]){
        screw(axis-side*u,fy,f*(depth/2+.01),.008,.009,satin)
        screw(axis-side*u,fy,f*(depth/2+.016),.003,.002,black,2)
      }
    }
    const markY=sill+(lynn?1.32:1.316)
    for(let i=0;i<17;i++){
      const px=axis-side*(.092+i*(width-.184)/16)
      put(dot,px,markY,.001,.011,.011,1,0xc7dbda,3)
    }
    for(const front of [-1,1]){
      const z=front*handle
      pin(x,sill+(low+high)*.5,z,lynn?.0195:.017,high-low)
      for(const end of [-1,1]){
        const y=sill+(end<0?low:high)
        const r=y-end*(lynn?.184:.10)
        pin(x,y-end*.004,z,.0198,.006,slate,0)
        pin(x,y-end*.0005,z,.018,.001,satin,1)
        screw(x,r,z*.5,.012,handle,satin)
        screw(x,r,front*.015,.029,.006,black,2)
        screw(x,r,front*.02,.026,.01,slate,0)
        screw(x,r,front*.025,.022,.006,satin)
        screw(x,r,z-front*.017,.015,.009,chrome)
      }
    }
    const inside=width-strip*2
    for(const f of [-1,1]){
      block(mid+f*inside*.5,(bottom+light)*.5,0,.009,light-bottom,.022,black,2)
      block(mid,f<0?bottom:light,0,inside,.01,.022,black,2)
    }
    put(quad,mid,(bottom+light)*.5,0,inside,light-bottom,1,0xffffff,6)
  }

  function geometry(data) {
    const g=new T.BufferGeometry()
    const interleaved=new T.InterleavedBuffer(new Float32Array(data),13)
    for(const [key,stride,start]of [['position',3,0],['normal',3,3],['albedo',3,6],['uv',2,9],['part',2,11]]){
      g.setAttribute(key,new T.InterleavedBufferAttribute(interleaved,stride,start))
    }
    g.boundingSphere=new T.Sphere(new T.Vector3(0,1.6,0),3.15)
    return g
  }
  const result=[geometry(solid),geometry(glass)]
  box.dispose();rod.dispose();quad.dispose();dot.dispose()
  return result
}
