import {rand} from '../science/kit.js'
// Physical sizes in metres. Open profiles include lip, interior and bottom. Each
// fragment is a short irregular patch of a convex shell, with a fractured edge.
const profiles=[
 [[.0,.002],[.058,.002],[.058,.012],[.07,.022],[.099,.059],[.114,.104],[.12,.131],[.123,.137],[.121,.139],[.113,.137],[.107,.117],[.102,.091],[.078,.052],[.043,.028],[0,.024]],
 [[0,0],[.079,.0],[.078,.01],[.026,.043],[.021,.103],[.029,.139],[.101,.184],[.115,.216],[.111,.219],[.1,.217],[.087,.187],[.018,.158],[0,.153]],
 [[0,0],[.079,0],[.083,.012],[.114,.054],[.147,.123],[.157,.191],[.149,.227],[.128,.253],[.09,.283],[.077,.298],[.078,.331],[.088,.343],[.086,.353],[.079,.354],[.067,.34],[.064,.302],[.074,.277],[.122,.24],[.139,.208],[.141,.162],[.076,.032],[0,.019]],
 [[0,0],[.057,0],[.059,.009],[.075,.018],[.114,.025],[.149,.044],[.154,.051],[.151,.058],[.145,.059],[.132,.045],[.103,.034],[.052,.026],[0,.021]],
 [[0,0],[.071,0],[.084,.019],[.122,.102],[.124,.149],[.1,.186],[.047,.231],[.041,.274],[.058,.287],[.059,.298],[.045,.298],[.034,.272],[.035,.234],[.056,.209],[.094,.167],[.098,.094],[.061,.027],[0,.02]],
 [[0,.002],[.074,.002],[.074,.016],[.081,.022],[.094,.071],[.104,.178],[.13,.269],[.127,.311],[.113,.339],[.066,.372],[.052,.397],[.048,.434],[.057,.444],[.057,.454],[.048,.454],[.039,.448],[.033,.396],[.05,.367],[.106,.32],[.111,.262],[.08,.158],[.067,.049],[0,.026]],
 [[0,0],[.058,0],[.062,.016],[.079,.026],[.109,.083],[.141,.104],[.147,.119],[.136,.126],[.101,.097],[.059,.04],[0,.023]]
]
const colours=[0xb27958,0x73645a,0x98654d,0xc5976c,0x785545,0x65615a,0x9e7254,0x715747]
export function stock(k){
 const {T}=k
 const r=rand(43500)
 const cn=document.createElement('canvas');cn.width=cn.height=384
 const g=cn.getContext('2d'),t=g.createImageData(384,384)
 for(let i=0;i<t.data.length;i+=4){
  const grain=(r()+r()+r()-1.5)*36,h=r()
  let v=(h<.006?117:h<.08?198:222)+grain
  t.data[i]=v;t.data[i+1]=v;t.data[i+2]=v;t.data[i+3]=255
 }
 g.putImageData(t,0,0)
 const map=new T.CanvasTexture(cn);map.wrapS=map.wrapT=T.RepeatWrapping
 const common={map,vertexColors:true,bumpMap:map,bumpScale:.002,metalness:.008,roughness:.803}
 k.mat.shard=new T.MeshStandardMaterial({...common,name:'陶说 · 粗陶与胎土'})
 k.mat.celadon=new T.MeshStandardMaterial({...common,name:'陶说 · 釉面',bumpScale:.0006,roughness:.21,envMapIntensity:.91})
 const store=[]
 for(const m of [k.mat.shard,k.mat.celadon])m.userData.cast=true
 // Batches stay inside a single panel or tray so a hundred objects can move
 // with a single hinge or drawer front and its collider.
 function batch(host,seed,glazed=false){
  const random=rand(seed),pos=[],uv=[],col=[],idx=[]
  const add=([x,y,z],c,u,v,a=1)=>{
   let j=pos.length/3;pos.push(x,y,z);uv.push(u,v)
   const h=k.color(c);col.push(h.r*a,h.g*a,h.b*a)
   return j
  }
  const q=(a,b,c,d)=>idx.push(a,b,c,a,c,d)
  function shard(x,y,z,span,hue=null,thick=.017,tilt=0){
   const n=8+Math.floor(random()*7),w=span*(.66+.37*random()),angle=random()*Math.PI*2
   const rgb=hue||colours[Math.floor(random()*colours.length)],ca=Math.cos(angle),sa=Math.sin(angle)
   const P=(u,h,v)=>[x+ca*u+sa*v,h+y+tilt*u,z+ca*v-sa*u]
   const top=add(P(0,thick,0),rgb,.55,.5),bot=add(P(0,.001,0),rgb,.55,.5,.57)
   let a=[],b=[],s=[]
   for(let j=0;j<n;j++){
    const th=(j+.59*random())*2*Math.PI/n
    const rr=.61+.385*random(),u=rr*span*Math.cos(th),v=rr*w*Math.sin(th)
    const base=.002+1.7*u*u+random()*.07*thick
    const p0=P(.974*u,base,.974*v),p1=P(u,base+thick*(.89+.26*random()),v)
    const p2=P(u*(1+.036*random()),base+thick*.35,v*(1+.075*random()))
    const U=.5+u/span*.49,V=.5+v/span*.49
    const a0=.76+random()*.33
    b.push(add(p0,rgb,U,V,.61));a.push(add(p1,rgb,U,V,.96+random()*.27))
    s.push([add(p0,rgb,U,V,.6),add(p2,rgb,U*.91,V,a0),add(p1,rgb,U,V,a0)])
   }
   for(let j=0;j<n;j++){
    const h=(j+1)%n
    idx.push(top,a[h],a[j],bot,b[j],b[h])
    for(let e=0;e<2;e++)q(s[j][e],s[j][e+1],s[h][e+1],s[h][e])
   }
  }
  function assemblage(x,y,z,scale,hue,spread){
   // Two contours share every crack boundary. Start at the centre of the foot
   // and follow the outside and inside of the jar all the way to its rim.
   const rim=[
    [.0001,0,.0001,.021],[.078,0,.061,.021],[.081,.013,.071,.028],[.118,.063,.105,.066],
    [.15,.132,.134,.133],[.157,.178,.144,.178],[.153,.211,.14,.211],[.139,.244,.126,.244],
    [.108,.27,.095,.27],[.078,.298,.066,.298],[.077,.32,.066,.32],[.087,.34,.073,.341],[.086,.353,.078,.353]
   ]
   const TAU=Math.PI*2,W=96,H=72
   const seam=(u,v)=>{
    const a=TAU*u/W,d=v/6
    const t=a+.119*Math.sin(3*a-.79*d)+.099*Math.sin(1.72*d+a)+.009*Math.sin(7.71*d+4*a)+.016*Math.cos(19.63*d+3*a)
    const l=Math.max(0,Math.min(12,d+Math.sin(Math.PI*d/12)*(.341*Math.sin(a*4-1.72*d)+.081*Math.sin(11*a+.31*d)+.052*Math.sin(a*26+.932*d))))
    const j=Math.min(11,Math.floor(l)),p=l-j
    const row=rim[j].map((r,i)=>r*(1-p)+rim[j+1][i]*p)
    return [t,...row]
   }
   // Vary the size, azimuth and height of the pieces across the four courses.
   const seams=[[0,28,59,78,96],[0,16,35,58,75,96],[0,11,33,50,69,87,96],[0,23,47,61,80,96]]
   const heights=[0,17,31,53,72]
   for(let i=0;i<4;i++)for(let j=1;j<seams[i].length;j++){
    const u0=seams[i][j-1],u1=seams[i][j],v0=heights[i],v1=heights[i+1]
    const [theta,rad,h]=seam((u0+u1)*.5,(v0+v1)*.5)
    const width=u1-u0+1,tone=.924+random()*.146,sp=spread*(i===0?.453:.74+random()*.26)
    const piece=(a,r,l)=>[
      x+Math.cos(theta)*(sp+.008*scale*rad)+scale*r*.992*Math.cos(a),
      y+scale*(l*.992+h*.008)+i*spread*.255,
      z+Math.sin(theta)*(sp+.008*scale*rad)+scale*r*.992*Math.sin(a)]
    const pts=[]
    for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){
     const [t,r,l,R,L]=seam(u,v)
     let col=tone*(.976+.028*Math.cos(208*l)+.016*Math.cos(457*l))
     if(l>.208&&l<.214||l>.266&&l<.272||l>.316&&l<.321)col*=.637
     if(l>=.223&&l<=.254&&Math.abs(l-.239-.012*Math.sin(t*22))<.0026)col*=.594
     const a=add(piece(t,r,l),hue,u/W*1.78,v/H*.76,col)
     add(piece(t,R,L),hue,u/W*1.78,v/H*.76,tone*.67)
     pts.push(a)
     if(u>u0&&v>v0){
      const b=a-2*width
      q(b-2,a-2,a,b)
      q(b+1,a+1,a-1,b-1)
     }
    }
    // Flat breaks expose the porous body. Use a separate set of vertices
    // so the clay's curvature does not smooth across the cut.
    const side=(a,b)=>{
     const onRim=i===3&&pos[3*a+1]>y+.341*scale+3*spread*.255&&pos[3*b+1]>y+.341*scale+3*spread*.255
     const cs=[b,a,a+1,b+1].map((o,n)=>add(pos.slice(o*3,o*3+3),onRim?hue:0x915536,n%2*.1,Math.floor(n/2)*.172,(onRim?.94:.69)+random()*.17))
     q(...cs)
    }
    const last=pts.length-width
    for(let u=1;u<width;u++){side(pts[u],pts[u-1]);side(pts[last+u-1],pts[last+u])}
    for(let t=width;t<=last;t+=width){side(pts[t-width],pts[t]);side(pts[t+width-1],pts[t-1])}
   }
  }
  function vessel(no,x,y,z,scale=1,hue=null,broken=false,spread=0){
   if(broken&&no===2)return assemblage(x,y,z,scale,hue||0x9d6241,spread)
   const pr=profiles[no%7],steps=76
   const rgb=hue||(glazed?0x8eaea6:colours[no%8]),phi=random()*6.28,TAU=Math.PI*2
   const pat=(j,level)=>.5+.38*Math.sin(j*52+level*.9)+.12*Math.cos(6.722*j-4.6*level)
   const column=[]
   for(let i=0;i<=steps;i++){
    const s=i/steps,b=s*TAU,row=[]
    for(let l=0;l<pr.length;l++){
     const [radius,height]=pr[l]
     let rad=radius*(1+.0056*Math.sin(b*3+phi)+.005*Math.sin(b*7+.1))
     let h=height*(1+.002*Math.sin(b*3+phi))
     const at=[x+scale*rad*Math.cos(b),y+h*scale,z+scale*rad*Math.sin(b)]
     let value=(.955+.105*pat(b,l))*(l===0||l===pr.length-1?.53:1)
     if(!glazed&&(no===2||no===4||no===5||no===0)&&(l===5||l===2))value*=.765
     row.push(add(at,rgb,b/TAU*1.8,.29+h*1.3,value))
    }
    column.push(row)
    if(i>0)for(let l=1;l<pr.length;l++)q(column[i-1][l-1],column[i-1][l],row[l],row[l-1])
   }
  }
  function finish(label='陶片与器形'){
   if(!idx.length)return
   const geo=new T.BufferGeometry()
   for(const [name,values,size]of [['position',pos,3],['uv',uv,2],['color',col,3]])geo.setAttribute(name,new T.Float32BufferAttribute(values,size))
   geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere()
   const m=new T.Mesh(geo,k.mat[glazed?'celadon':'shard'])
   m.name=label;m.castShadow=true;m.receiveShadow=true;host.add(m)
   store.push(m);return m
  }
  return {shard,vessel,finish}
 }
 return batch
}
