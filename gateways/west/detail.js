import {T,D,TAU,point,relative,landmarkGroup,standard,col} from '../../src/base.js'

// The street-tree scatter changes when other campus blocks are rebuilt.
// Shift only poles or trunks in a specific conflict zone, before streets()
// and buildTrees() create their visual meshes and physics proxies.
const offsets={
 6:[
  ['lights',-4.62,-.21,1.28,1.61,-6.133,-2.104],
  ['trees',-6.217,-.673,1.062,.847,-7.594,-1.661],
  ['trees',-13.92,-1.515,1.36,.584,-14.42,-2.378],
  ['trees',6.487,6.345,.664,.491,8.327,6.526]
 ],
 7:[['trees',4.926,-4.029,1.397,1.293,7.458,-2.967]],
 8:[
  ['trees',6.72,-.59,1.106,1.789,8.203,-1.315],
  ['lights',-4.341,2.42,.83,1.344,-6.117,4.264],
  ['lights',4.741,1.776,.93,1.42,6.416,2.735]
 ]
}
export function clearApproach(c){
 for(const [type,u,v,w,d,U,V] of offsets[c.n]){
  for(const item of D.g[type]){
   if(Math.abs(item[0]-c.x)>23||Math.abs(item[1]-c.z)>23)continue
   const [s,t]=relative(c.x,c.z,c.a,item[0],item[1])
   if(Math.abs(s-u)>w||Math.abs(t-v)>d)continue
   const dist=Math.hypot(s-U,t-V)
   if(dist>3||dist<.05)continue
   const [x,z]=point(c.x,c.z,c.a,U,V)
   if(D.g[type].some(o=>o!==item&&Math.hypot(x-o[0],z-o[1])<1.15))continue
   item[0]=x;item[1]=z
  }
 }
}

// Ground-contact decals follow short spans instead of intersecting a sloped surface.
export function shadow(c,u,v,w,d,h=.027,da=0){
 const n=Math.max(1,Math.floor(Math.max(w,d)/1.22))
 for(let j=0;j<n;j++){
  let i=(j+.5)/n-.5
  const p=point(u,v,da,w>d?i*w:0,w>d?0:i*d)
  c.fine.contact(...c.G(...p,h),w>d?w/n*1.85:w*1.82,w>d?d*1.82:d/n*1.85,c.a+da)
 }
}
export function shadePlinth(c,u,v,w,d){
 shadow(c,u,v,w+.51,d+.48,.028)
 for(let j of [-1,1]){
  shadow(c,u+j*w*.483,v,.318,d+.115,.04)
  shadow(c,u,v+j*d*.486,w+.121,.281,.036)
 }
}
export function verge(c,A,B,h=.56,red=false){
 const {G,fine:r,green,litter,random}=c
 const [u,v]=A,dx=B[0]-u,dz=B[1]-v,len=Math.hypot(dx,dz)
 const aa=Math.atan2(-dz,dx),n=Math.ceil(len/.462)
 shadow(c,u+dx/2,v+dz/2,len,1.033,.019,aa)
 const hh=(j,t)=>h*(.823+.213*Math.sin(j*.739)+t*.123)
 const p=(t,side,y)=>G(u+t*dx-side*dz/len,v+t*dz+side*dx/len,y)
 const shade=red?0x622c35:0x334a22,fol=red?[0xb94e58,0x8c4550,0xc76878,0x80404d,0x58742c]:[0x607d31,0x3a682c,0x8ba64c,0x41601f,0x73933d]
 for(let k=0;k<n;k++){
  let t=(k+.5)/n,ht=hh(k,random()),rad=.341+.095*random()
  r.oval('white',...p(t,0,ht*.365),.4,ht*.564,rad,c.a+aa,col(shade).multiplyScalar(.79+.351*random()),7,false)
  // Curved leaf pairs on the illuminated top and both faces of the hedge.
  for(let j=0;j<58;j++){
   let theta=(random()-.5)*3.684,top=Math.cos(theta),s=Math.sin(theta)
   const offset=rad*s*(.89+.2*random()),d=(k+random())/n,high=ht*(.403+.562*top)
   let [x,y,z]=p(d,offset,high)
   const phase=random()*TAU,width=.032+.041*random(),tall=.028+.069*random()
   const leaf=col(fol[Math.floor(random()*fol.length)]).multiplyScalar(.55+random()*.56+top*.256)
   for(let f of [-1,1]){
    const x1=Math.sin(phase+f*.896)*width,z1=Math.cos(phase+f*.896)*width
    const a=[x-x1*.511,y-.053,z-z1*.511],b=[x+x1*.65-z1*.556,y+tall*.348,z+z1*.65+x1*.556],d=[x+x1*.62+z1*.524,y+tall*.286,z+z1*.62-x1*.524]
    green.quad(a,b,[x+1.94*x1,y+tall,z+1.94*z1],d,leaf)
   }
  }
  for(let i=0;i<3;i++){
   const [x,y,z]=p((k+random())/n,(random()>.5?1:-1)*(.45+random()*.21),.016)
   const t=random()*TAU,dx=Math.sin(t)*.04,dz=Math.cos(t)*.04
   litter.quad([x-dx,y,z-dz],[x+dz*.41,y+.009,z-dx*.41],[x+dx,y,z+dz],[x-dz*.52,y+.007,z+dx*.52],i?0x8e753a:0xc2a353)
  }
 }
}
export function garden(c){
 if(c.n===6){
  verge(c,[-19.68,-2.963],[-10.823,-1.306],.58,true)
  verge(c,[7.36,3.374],[15.71,6.878],.483)
  verge(c,[12.79,5.378],[18.61,7.92],.531)
 }else if(c.n===7){
  verge(c,[-19.65,-.664],[-14.31,-.798],.52)
  verge(c,[6.84,-1.879],[17.331,-2.147],.612)
  verge(c,[8.765,-2.478],[14.236,-2.753],.38)
 }else{
  verge(c,[-14.157,-.521],[-8.066,.096],.571)
  verge(c,[7.97,.509],[16.218,.934],.469)
  verge(c,[10.361,-.844],[18.753,-.573],.562)
 }
 const mat=standard('西门 · 红叶与沿阶草',0xffffff,.863,.011,{side:T.DoubleSide,vertexColors:true})
 c.fine.group.add(c.green.toMesh(mat,false),c.litter.toMesh(mat,false))
 c.b.group.add(landmarkGroup(c.fine.flush(),c.x,c.z,74))
}
