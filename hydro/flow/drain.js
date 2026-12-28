// Visible concrete chute on the far bank immediately west of bridge 4, viewed
// from panorama 202106/541, cf_1. Its dimensions follow the existing slope.
export function outfall(T,D,mesh,camera){
 const p=mesh.geometry.attributes.position.array,ids=mesh.geometry.index.array
 const tris=[]
 for(let j=0;j<ids.length;j+=3){
  const i=ids[j]*3,b=ids[j+1]*3,c=ids[j+2]*3
  if(Math.abs(p[i]-754)>9||Math.abs(p[i+2]+56)>10)continue
  const ax=p[b]-p[i],az=p[b+2]-p[i+2],bx=p[c]-p[i],bz=p[c+2]-p[i+2]
  const inv=1/(ax*bz-az*bx)
  tris.push([p[i],p[i+1],p[i+2],ax*inv,az*inv,bx*inv,bz*inv,p[b+1]-p[i+1],p[c+1]-p[i+1]])
 }
 function at(u,d,y=0){
  const x=753+.9375*u+.348*d,z=-54.2+.348*u-.9375*d
  for(let i=0;i<tris.length;i++){
   const [a,h,b,ax,az,bx,bz,ay,by]=tris[i]
   const e=(x-a)*bz-(z-b)*bx,f=(z-b)*ax-(x-a)*az
   if(e>=-.00001&&f>=-.00001&&e+f<=1.00001)return [x,h+ay*e+by*f+y,z]
  }
  return null
 }
 if(!at(0,.25)||!at(-1.17,3.86)||!at(1.17,3.86))return ()=>{}
 const xyz=[],rgb=[],uv=[],indices=[]
 function face(a,b,c,d,s){
  const i=xyz.length/3
  for(let pt of [a,b,c,d]){
   xyz.push(...pt)
   const tint=s*(.78+.061*Math.sin(pt[0]*7.96+pt[1]*8.13)+.077*Math.cos(pt[2]*3.03-pt[1]*3.79))
   rgb.push(tint*1.036,tint,tint*.929)
   uv.push(pt[0]+.347*pt[2],pt[1]*.727+pt[2]*.21)
  }
  indices.push(i,i+1,i+2,i,i+2,i+3)
 }
 // Draped kerbs and transverse concrete baffles. Each strip follows the
 // same bank triangles, so the ornaments clear the public walking surface by cm.
 function lip(u,v,a,b,h,s,n=1,m=1){
  for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   let r=u+(v-u)*j/n,t=u+(v-u)*(j+1)/n
   let l=a+(b-a)*k/m,o=a+(b-a)*(k+1)/m
   const A=at(r,l,h),B=at(t,l,h),C=at(t,o,h),E=at(r,o,h)
   if(!(A&&B&&C&&E))continue
   face(A,B,C,E,s)
   if(!j)face(at(r,l,-.028),A,E,at(r,o,-.028),s*.64)
   if(j===n-1)face(B,at(t,l,-.028),at(t,o,-.028),C,s*.728)
   if(!k)face(at(r,l,-.028),at(t,l,-.028),B,A,s*.68)
   if(k===m-1)face(E,C,at(t,o,-.028),at(r,o,-.028),s*.65)
  }
 }
 for(let u of [-1.01,.874]){
  lip(u,u+.136,.257,3.86,.134,.292,2,28)
  lip(u-.009,u+.145,.257,3.86,.148,.367,2,28)
 }
 for(let i=0;i<5;i++)lip(-.875,.875,.285+.196*i,.413+.196*i,.062,.289+i*.018,15,1)
 lip(-.86,.86,3.034,3.66,.034,.016,16,7)
 for(let j=-5;j<=5;j++)lip(j*.144-.014,j*.144+.014,3.041,3.658,.071,.064,1,6)
 lip(-.875,.875,3.021,3.092,.103,.203,15)
 lip(-1.068,1.068,3.658,3.886,.156,.484,18,3)
 for(let u of [-.88,.769])lip(u,u+.111,3.031,3.699,.125,.333,2,6)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.81,side:T.DoubleSide,
  normalMap:D.tex.concreteN,normalScale:new T.Vector2(.81,.81)})
 material.onBeforeCompile=s=>{
  s.uniforms.culvertSurface={value:D.tex.pebble}
  s.fragmentShader='uniform sampler2D culvertSurface;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 stain=texture2D(culvertSurface,vNormalMapUv*1.231).rgb;
   diffuseColor.rgb*=.615+1.14*stain;
  `)
 }
 material.customProgramCacheKey=()=> '四号桥西 · 泄水槽' 
 const obj=new T.Mesh(geo,material)
 obj.name='四号桥西 · 北岸泄水槽';obj.receiveShadow=true
 mesh.parent.add(obj)
 return ()=>{
  const p=camera.position
  obj.visible=(p.x-754)**2+(p.y-22)**2+(p.z+56)**2<141**2
 }
}
