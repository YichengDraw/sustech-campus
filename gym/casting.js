import * as T from 'three'
// Dimensions match the two 97 mm castings and the profiled shaft used by
// wetProfile. The shallow rolled edges and the moulding marks are visual.
export function dumbbell(){
 const g=new T.BufferGeometry(),P=[],N=[],C=[],U=[],I=[],tau=Math.PI*2
 const profile=[
   [.0160,0,0xbabfc0,'grip'],[.016,.009,0xc5c8c8,'grip'],[.01545,.0094,0x747c7d,'metal'],[.01545,.011,0x6e797a,'metal'],
   [.016,.0115,0xd4d7d8,'grip'],[.016,.0645,0xb4babc,'grip'],[.01545,.065,0x656e6f,'metal'],[.01545,.0666,0x768082,'metal'],
   [.016,.067,0xbbc1c2,'grip'],[.016,.079,0xbfc6c7,'metal'],[.016,.088,0xaeb7b8,'metal'],[.019,.09,0x768082,'metal'],
   [.023,.091,0x303637],[.024,.093,0x181d20],[.088,.093,0x292e30],[.0925,.0941,0x383f40],
   [.096,.0976,0x33383a],[.097,.101,0x343a3b],[.097,.11,0x2d3336],[.0964,.111,0x1f2426],
   [.0964,.1121,0x2a3031],[.097,.113,0x373d40],[.097,.159,0x303638],[.0964,.16,0x1b1d1e],
   [.0964,.1611,0x242a2b],[.097,.162,0x343839],[.097,.171,0x333739],[.096,.1746,0x373b3d],
   [.092,.178,0x373d40],[.0885,.179,0x323638],[.077,.179,0x22272b],[.0755,.178,0x161819],
   [.0724,.178,0x1a1e20],[.071,.179,0x393f42],[.071,.188,0x44494c],[.0697,.1904,0x454b4e],
   [.0664,.1925,0x3e4749],[.062,.1925,0x303638],[.061,.1916,0x121719],[.0597,.1916,0x191c1d],
   [.0587,.1922,0x33383a],[.0574,.1925,0x4b5152],[.016,.1925,0xffffff,'cap'],[.0153,.1941,0xffffff,'cap'],
   [.013,.1957,0xffffff,'cap'],[0,.1957,0xffffff,'cap']
 ]
 for(const sign of [1,-1]){
  const path=profile.map(([r,z,c,t])=>[r,z*sign,c,t])
  if(sign<0)path.reverse()
  for(let j=1;j<path.length;j++){
   const [r,z,c,t]=path[j-1],[q,d,col,tag]=path[j],mat=sign<0?t:tag
   const round=Math.max(q,r)<.025||mat==='cap',n=round?48:12
   const m=new T.Color(sign<0?c:col)
   for(let k=0;k<n;k++){
    const first=P.length/3
    for(let [a,h,f]of [[r,z,k],[r,z,k+1],[q,d,k+1],[q,d,k]]){
     const angle=tau*f/n,face=round?angle:tau*(k+.5)/n
     const x=Math.sin(angle)*a,y=-Math.cos(angle)*a,b=(d-z),v=r-q
     const il=1/Math.hypot(b,v*(round?1:Math.cos(Math.PI/n)))
     P.push(x,y,h);N.push(Math.sin(face)*b*il,-Math.cos(face)*b*il,v*il*(round?1:Math.cos(Math.PI/n)))
     C.push(m.r,m.g,m.b)
     if(mat==='cap')U.push(.25+x*sign*3.94,.5+y*7.88)
     else if(mat==='grip')U.push(.52+.202*f/n,.5+h*2.15)
     else if(mat==='metal')U.push(.781,.5)
     else U.push(.82+.167*f/n,.5+h*2.27)
    }
    I.push(first,first+1,first+2,first,first+2,first+3)
   }
  }
 }
 for(let [k,a,n]of [['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,n))
 g.setIndex(I)
 function map(draw,display=false){
  const c=document.createElement('canvas');c.width=1024;c.height=512
  const p=c.getContext('2d');p.fillStyle='#fff';p.fillRect(0,0,1024,512);draw(p)
  const t=new T.CanvasTexture(c);t.anisotropy=4;if(display)t.colorSpace=T.SRGBColorSpace;return t
 }
 const face=map(p=>{
  p.fillStyle='#272d30';p.fillRect(0,0,512,512)
  p.translate(256,256)
  function ring(r,w,k){p.strokeStyle=k;p.lineWidth=w;p.beginPath();p.arc(0,0,r,0,tau);p.stroke()}
  ring(221,3,'#5a5b56');ring(215,2,'#0c1112');ring(180,2,'#454a49')
  p.textAlign='center'
  function text(s,y,font){
   p.font=font;p.fillStyle='#151716';p.fillText(s,1.5,y+3);p.fillStyle='#e3e1d5';p.fillText(s,0,y)
  }
  text('7.5',34,'bold 138px Arial,sans-serif');text('K G',103,'600 47px Arial,sans-serif')
  p.fillStyle='#d69a4b'
  for(let k of [-1,1]){p.fillRect(147*k-10,-7,20,14)}
 },true)
 const orm=map(p=>{
  p.fillStyle='#ffac13';p.fillRect(0,0,1024,512)
  p.fillStyle='#ff67da';p.fillRect(512,0,308,512);p.fillStyle='#ff8108';p.fillRect(0,0,512,512)
 })
 const height=map(p=>{
  p.fillStyle='#737373';p.fillRect(0,0,1024,512)
  p.drawImage(face.image,0,0,512,512,0,0,512,512)
  p.beginPath()
  for(let k=-64;k<64;k++){
   p.moveTo(520,k*5);p.lineTo(772,k*5+252);p.moveTo(520,k*5+252);p.lineTo(772,k*5)
  }
  p.lineWidth=1.68;p.strokeStyle='#242424';p.stroke()
  let seed=92
  for(let i=0;i<16023;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   p.fillStyle=seed&1?'#757575':'#666';p.fillRect(832+((seed>>7)&255)*.75,seed>>>23,1,1)
  }
 })
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,map:face,roughnessMap:orm,metalnessMap:orm,bumpMap:height,bumpScale:.00036})
 m.name='镀铬握柄和包胶配重'
 return {g,m}
}
