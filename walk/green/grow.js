// The numbers here are in metres. Coordinates local to each tree, +Y up.
// This function is also used by the offline shadow and crown baker. It is
// self-contained so the same growth rules can run in a transfer-only worker.
export function grow(detail = 1) {
 const sin = Math.sin, cos = Math.cos, sqrt = Math.sqrt, pi = Math.PI, tau = 2*pi
 const max = Math.max, min = Math.min, sat = x => max(0,min(x,1))
 const mix = (a,b,t) => a + (b-a)*t
 const rng = s => () => ((s = Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296
 const dist = a => sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])
 const add = (a,b,t=1) => [a[0]+t*b[0],a[1]+t*b[1],a[2]+t*b[2]]
 const unit = a => {const l = 1/(dist(a)||1);return [a[0]*l,a[1]*l,a[2]*l]}
 const lerp = (a,b,t) => [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
 const polar = (a,r,h) => [r*cos(a),h,r*sin(a)]
 const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
 const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const up = [0,1,0],side = [1,0,0]
 const orthogonal = dir => unit(cross(Math.abs(dir[1])>.9?side:up,dir))
 const meshes=[],buffers=[]
 let P=[],A=[],I=[]
 const empty = () => {P=[];A=[];I=[]}
 function done(){
  const mesh=[new Float32Array(P),new Float32Array(A),new (P.length/3>65535?Uint32Array:Uint16Array)(I)]
  meshes.push(mesh)
  buffers.push(mesh[0].buffer,mesh[1].buffer,mesh[2].buffer)
  empty()
 }
 // Interpolate the cambium, rather than cutting a rigid cylinder at each knot.
 function along(path,t) {
  const n=path.length-1,j=min(n-1,Math.floor(t*n)),f=t*n-j
  const p=path[max(0,j-1)],a=path[j],b=path[j+1],q=path[min(n,j+2)]
  const h=.5*f*(1-f)
  const s = -h*(1-f), u = h*f
  return [0,1,2].map(i => mix(a[i],b[i],f)+s*(p[i]-a[i]+b[i]-a[i])+u*(b[i]-q[i]+b[i]-a[i]))
 }
 function vein(path,r0,r1,n,steps,tone,groove=0,seed=0) {
  let axis,v=seed,p=path[0],start=0
  for(let i=0;i<=steps;i++){
   const t=i/steps,center=steps===path.length-1?path[i]:along(path,t)
   const next=i===steps?center:steps===path.length-1?path[i+1]:along(path,(i+1)/steps)
   const tangent=unit(add(next,p,-1))
   axis=axis?unit(add(axis,tangent,-dot(axis,tangent))):orthogonal(tangent)
   const ortho=cross(tangent,axis)
   v+=dist(add(center,p,-1))*.445
   start=P.length/3
   const radius=mix(r0,r1,t**.82)*(1+groove*.057*sin(t*11+seed))
   for(let j=0;j<=n;j++){
    const a=tau*j/n,c=cos(a),s=sin(a)
    const dx=axis[0]*c+ortho[0]*s,dy=axis[1]*c+ortho[1]*s,dz=axis[2]*c+ortho[2]*s
    const fold=groove*(.123*cos(3*a+t*2.7-seed)+.083*cos(6*a+t*1.8)+.065*sin(9*a-t*3.4+seed))
    const r=radius*(1+fold)
    const y=center[1]+r*dy
    const shade=(.63+.33*sat(y*.43))*(.65+.21*dy+.42*max(0,.42*dx+.804*dy+.42*dz))
    P.push(center[0]+dx*r,y,center[2]+dz*r)
    A.push(seed+j/n*max(.08,3.15*r0),v,tone*shade*(1+fold*1.05),max(0,.42*dx+.804*dy+.42*dz))
    if(i&&j){
     const k=start+j,m=k-n-1
     I.push(m-1,m,k,m-1,k,k-1)
    }
   }
   p=center
  }
  return t=>along(path,t)
 }
 // Each sprig is folded and pitches relative to its parent branch. Its tip
 // moves farther in the breeze than the wood fastening it to the crown.
 function blade(base,end,width,twist,cell,tone,fold,fall=0) {
  const d=unit(add(end,base,-1)),a=orthogonal(d),b=cross(d,a)
  const u=add([cos(twist)*a[0],cos(twist)*a[1],cos(twist)*a[2]],b,sin(twist))
  const normal=cross(d,u)
  const steps=fold?2:1,k=P.length/3
  const u0=(cell%2)*.5+.003,v0=1-Math.floor(cell/2)*.5-.497
  for(let i=0;i<=steps;i++){
   const t=i/steps,C=lerp(base,end,t)
   if(i===1&&steps===2){
    const h=fold*width;C[0]+=normal[0]*h;C[1]+=normal[1]*h+fall*.21;C[2]+=normal[2]*h
   }
   const span=.5*width*(1-.17*t)
   for(let j=0;j<2;j++){
    const bend=(i===steps?width*fold:.0)*(j-.5),s=j?span:-span
    P.push(C[0]+u[0]*s+normal[0]*bend,C[1]+u[1]*s+normal[1]*bend,C[2]+u[2]*s+normal[2]*bend)
    A.push(u0+j*.494,v0+t*.494,tone*(.78+.26*t+(j-.5)*fold),t)
   }
   if(i){const q=k+i*2;I.push(q-2,q-1,q+1,q-2,q+1,q)}
  }
 }
 // Low arcing banyan crown by the former Fuguang village. The southwest
 // scaffold, lateral roots and hanging aerial roots follow the campus
 // panoramas 137–139; individual root positions are procedural.
 function banyan(){
  const r=rng(95536),fib=rng(18078),burst=rng(21337),j=()=>2*r()-1
  const wood=.86,twine=rng(90732)
  const size=detail===0?0:1
  vein([[0,-.38,0],[.07,1.42,.026],[.32,3.17,-.15],[-.47,5.86,-.14],[.26,8.90,.28],[-.36,11.67,.63]],1.58,.28,21+size*9,15+size*5,wood,1.33)
  for(let i=0;i<33;i++){
   let a=i*2.399963,w=.128+r()**2*.35,L=2.41+r()**2*3.41,R=1.12+r()*.5,bend=j()*.41
   const end=polar(a+bend,L,-.22)
   const p=[polar(a+bend,.62,3.35+r()*2),polar(a+bend*.4,R*.93,1.67),polar(a,R+.41,.36),polar(a+bend*.16,min(L*.88,R+.83),.094),polar(a+bend*.42,L*.87,.013),end]
   const stem=vein(p,w+.06,.022,w>.30?10:6,8+size*4,wood*(.73+r()*.52),.94,a)
   const o=stem(.64)
   if(L>3.12&&(size||i%2===0))vein([o,add(o,polar(a+.35,.33,.03)),polar(a+.23,L*.86,-.012),polar(a+.175,L+.34,-.095)],w*.31,.016,4,4,.66,.42,a)
  }
  for(let i=0;i<45;i++){
   const a=i*2.4+.075*j(),bend=j()*.78,d=1.81+.3*j(),h=2.73+r()*4.07
   const p=[polar(a,d+.126,-.22),polar(a+bend*.195,d,.78),polar(a+bend*.493,d*.84,h*.56),polar(a+bend*.718,1.25,h*.853),polar(a+bend,1.04,h)]
   vein(p,.047+r()**2*.20,.05+r()*.202,5,6+size*2,wood*(.66+r()*.58),.74,a)
  }
  // Rope-like fused roots grow down from successive forks. Avoid a
  // regular picket of equally thick, vertical pillars.
  for(let i=0;i<39;i++){
   const a=i*2.4+.18*twine(),d=1.935+twine()*.347,h=2.21+4.9*twine()
   const w=.028+.094*twine()**1.3,bend=(twine()-.5)*1.33
   const p=[]
   for(let k=0;k<7;k++){
    const t=k/6,A=a+bend*t+.054*sin(8.317*t+a)
    p.push(polar(A,d-.47*t-.516*t*t+.141*sin(7.3*t+a),-.141+t*h))
   }
   if(size||i%2===0)vein(p,w,w*(.68+twine()*.58),4,6,.568+twine()*.35,.81,a)
   else {twine();twine()}
  }
  const tips=[]
  function beard(o,g,ground){
   const reach=Math.hypot(o[0],o[2])
   const rooted=ground&&reach<4.95
   const l=rooted?o[1]+.18:min(o[1]-(ground?1.79:2.5),.64+fib()*4.8)
   if(l<=.19)return
   const count=rooted?5:1+size+(fib()>.77?1:0)
   const angle=fib()*tau,lean=fib()-.5
   const dest=[o[0]*min(1,3.52/reach),-.18,o[2]*min(1,3.52/reach)]
   for(let k=0;k<count;k++){
    const R=rooted?g*(k?.215+.286*fib():1.21):min(.026,g)*(.617+.51*fib())
    const h=l*(rooted?1:.39+fib()*.61)
    const p=[o]
    for(let m=1;m<=6;m++){
     const f=m/6,off=polar(angle+k*2.44+m*.83,(rooted?.181:.051)*(.44+fib()),0)
     const center=rooted?lerp(o,dest,f):add(o,[lean*.186*f,-h*f,lean*.23*f])
     p.push(add(center,off))
    }
    if(rooted&&!k){
     for(let m=0;m<5;m++){
      const ang=m*2.397+angle
      vein([p[5],add(dest,polar(ang,.24,.32)),add(dest,polar(ang,.58,.185)),add(dest,polar(ang,1.26,.092))],R*.78,.019,4,3,.78,.73,ang)
     }
    }
    vein(p,R,R*(rooted?1.26:.084),rooted&&!k?7:3,rooted?6:3,wood*(.5+fib()*.44),.58,angle)
   }
  }
  // Keep the fork layout and the sun projection independent of mesh density.
  for(let i=0;i<25;i++){
   const a=i*2.39996+j()*.177,s=i/25,t=i%2?1:-1
   const L=mix(14.77,3.19,s**1.47)*(.878+.214*r()),Y=5.04+s*10.83+j()*.83
   const c=[polar(a-.74*t,.26,1.37+s*3.87),polar(a-.133*t,L*.165,3.42+s*3.53),polar(a+.112*t,L*.423,Y*.74+j()*.63),polar(a-.097*t,L*.754,Y*.83+j()*.31),polar(a,L,Y)]
   const limb=vein(c,.615-s*.365,.048,size?10:i<12?8:5,size?17:i<12?11:8,wood*(.83+.18*r()),.83,a)
   if(i<12){
    const point=limb(i%4===0?.62:.27+.135*r())
    beard(point,i%3===0?.125:.074,i!==2&&i!==7)
    for(let k=0;k<6;k++)beard(limb(.25+r()*.60),.011+.035*r(),false)
   }
   for(let b=0;b<9;b++){
    const t=.394+.075*b,A=limb(t),sign=b%2===0?1:-1
    const a1=a+sign*(.42+r()*.93),L1=.84+(1.04+r()*2.33)*(1.19-.428*t)
    const B=add(A,polar(a1-.245*sign,L1*.47,.45+j()*.79))
    const C=add(B,polar(a1+.121*sign,L1*.53,.68+j()*.86))
    C[1]=min(16.9,C[1])
    const arm=vein([A,B,C],.058+.14*(1-t),.025,size?5:i<12?4:3,size?4:i<12?3:2,wood*.86,.53,a1)
    if(i<12&&r()<.46)beard(arm(.41+.57*r()),.011+r()*.014,false)
    for(let k=0;k<4;k++){
     const base=arm(.27+k*.237),a2=a1+1.37*j(),tip=add(base,polar(a2,.54+r()*.82,.24+j()*.88))
     if(size||i<12&&k%2===0)vein([base,tip],.031,.006,3,1,.615)
     tips.push([tip,a2])
    }
   }
  }
  done()
  for(let i=0;i<tips.length;i++){
   const [tip,a]=tips[i],y=tip[1],rim=sat((Math.hypot(tip[0],tip[2])-6)/8),rise=sat((y-4)/12)
   const sun=sat(.46+.052*(tip[0]+tip[2]))
   const exposure=.181+.181*rise+.294*rim+.18*sun+.233*rise*sun
   const radius=.98+.61*burst()
   for(let k=0;k<8;k++){
    const dir=a+burst()*4.84-2.42,angle=k*2.39996+i*.17
    const reach=radius*(.67+.67*burst())
    const stub=polar(angle,.18+.51*burst(),(burst()-.45)*.69)
    const base=add(tip,stub,.182)
    const yshift=(k%4===0?-.63:.07)+.65*rise-.285*rim+(burst()-.47)*1.24
    const end=add(base,unit(add(polar(dir,1.,yshift),stub)),reach)
    const width=reach*(.775+.261*burst()),twist=(burst()-.5)*2.97
    const tone=exposure*(.58+burst()*.81)*(k%4===0?.85:1.)
    const bend=(burst()-.44)*.55
    if(k>(size?6:4))continue
    blade(base,end,width*(size?1:1.18),twist,k%5===0?0:1,tone,(k<(size?5:y<6.5?3:1))?bend:0,.33)
   }
  }
  done()
 }
 banyan()
 // Street trees share species meshes. Two intermediate crowns use the same
 // scaffold and silhouette, so distance changes only remove fine branches.
 function street(kind,fine){
  if(kind===3){palm(fine);return}
  if(kind===4){hedge(fine);return}
  const r=rng(13473+kind*374),u=rng(61738+kind*611),seed=rng(87512+kind*143)
  const orchard=kind===0,tall=kind===2
  const R=orchard?.193:tall?.158:.228,drift=r()*tau,turn=.12+r()*.28
  const height=tall?7.47:orchard?6.02:6.49
  const path=[[0,-.41,0],polar(drift,.033,.18),polar(drift,turn*.44,height*.205),
   polar(drift-.42,turn*.91,height*.435),polar(drift+.21,turn*1.37,height*.648),
   polar(drift-.12,turn*1.71,height*.847),polar(drift+.24,turn*2.17,height)]
  const trunk=vein(path,R*1.46,R*.32,fine?9:5,fine?8:5,.96,.53,drift)
  if(fine)for(let k=0;k<6;k++){
   const a=(k+seed()*.76)*tau/6
   vein([trunk(.15+seed()*.12),polar(a,R*(1.09+seed()*.58),.124),polar(a+.215,R*(2.15+1.58*seed()),-.25)],R*(.26+seed()*.36),R*.09,4,2,.71)
  }
  const rays=tall?4:5,tips=[]
  const spread=orchard?3.61:tall?3.06:3.86
  // Crotches start at different points on the leader. The same scaffold
  // carries three tiers of shoots in both levels of detail.
  for(let i=0;i<rays;i++){
   const az=i*2.39996+drift+(r()-.5)*.63,rr=i/(rays-1)
   const origin=trunk(.397+.338*rr+.072*r())
   const radius=spread*(.871+.247*r()+.123*cos(az-drift))
   const branchAdd=polar(az,radius*(.239+.195*r()),.91+.86*r())
   const fork=add(origin,branchAdd)
   const joint=add(lerp(origin,fork,.536),polar(az+1.37,(r()-.5)*.395,.11))
   const thickness=R*(.76-.33*rr)*(.944+.12*r())
   const link=vein([origin,joint,fork],thickness,thickness*.53,fine?6:4,fine?3:2,.844,.37,az)
   for(let k=0;k<3;k++){
    const f=(k+.116+.56*r())/3
    const a=az+(k===1?-1:1)*(.144+.501*r())
    const y=(orchard?4.13:tall?4.94:4.23)+(tall?4.61:4.8)*f+(r()-.425)*1.22
    const start=k===0?link(.54+r()*.41):fork
    const end=polar(a,radius*(1-.812*f**(tall?1.64:2.21))*(1.047+.218*r()),max(start[1]+.39,y))
    const node=add(lerp(start,end,.47),polar(a+1.45,(r()-.5)*.758,.157-.49*r()))
    const support=vein([start,node,end],thickness*(.48+.23*r()),.017,fine?4:3,2,.863,.38,a)
    const count=fine?3:2
    for(let j=0;j<count;j++){
     const t=(j+.73)/count,base=support(t)
     const side=a+(j%2?1:-1)*(.91+.83*u())
     const head=add(base,polar(side,(.42+.376*u())*(j===count-1?.638:1),.13+.713*u()))
     if(fine)vein([base,head],.028+.019*u(),.009,3,1,.682)
     tips.push([head,side,f])
    }
   }
  }
  done()
  for(const [tip,az,f] of tips){
   const n=fine?6:3
   const ex=sat((tip[1]-3.12)*.176)
   for(let k=0;k<n;k++){
    const a=az+k*2.39996+(seed()-.5)*.88
    const len=(orchard?1.54:tall?1.53:1.66)*(fine?1.:1.43)*(.765+seed()*.446)
    const pitch=(k?.41*f-.91:.26)+seed()*(k?1.468:1.032)-(orchard?.148:0)
    const end=add(tip,unit(polar(a,.762+seed()*.45,pitch)),len)
    const tone=(.419+ex*.466)*(.733+seed()*.415)
    const cell=tall?2:orchard?0:1
    blade(tip,end,len*(.84+seed()*.252),(seed()-.49)*2.75,cell,tone,fine&&k%2?(seed()-.47)*.46:0,.36)
   }
  }
  done()
 }
 function hedge(fine){
  const r=rng(725494),seed=rng(72155),tips=[]
  // Loose low shoots around the soil meet the denser, clipped top layer.
  // No visible single trunk inside the low hedges.
  for(let i=0;i<12;i++){
   const a=i*2.4+r()*.47,f=(i+r()*.71)/12
   const root=polar(a,.038+r()*.098,-.045)
   const rise=(.28+.562*f)*(.894+r()*.166)
   const knee=polar(a-.27,.144+.077*r(),.072+.451*rise)
   const tip=polar(a,(.434+.105*r())*(1-.743*f*f),rise)
   if(fine||i%3===0)vein([root,knee,tip],.021,.006,3,2,.542)
   tips.push([tip,a,f])
   if(fine)tips.push([add(lerp(knee,tip,.56),polar(a+1.19,.118,.036)),a+1.21,f])
  }
  done()
  for(const [base,a,f] of tips){
   for(let j=0;j<(fine?5:4);j++){
    const angle=a+j*2.39996+seed()*.61,L=(fine?.27:.392)*(.731+.5*seed())
    const end=add(base,unit(polar(angle,1.,j?-.63+seed()*1.21:.77+seed()*.75)),L)
    end[1]=max(.036,min(end[1],.911+.057*sin(angle+f)))
    blade(base,end,L*(1.04+.29*seed()),(seed()-.532)*2.91,j%3===0?0:1,(.411+.442*f)*(.866+.238*seed()),0)
   }
  }
  done()
 }
 function palm(fine){
  const r=rng(83463),base=[0,-.34,0],top=[.04,7.83,.08]
  vein([base,[.02,.24,.07],[.088,1.62,.104],[.061,3.7,.076],[.048,5.86,.097],[.04,6.77,.068],top],.248,.11,fine?11:7,fine?7:4,1.08,.19)
  const tips=[]
  for(let i=0;i<(fine?19:14);i++){
   const a=i*2.4,k=i/19,reach=2.46-1.65*k**2,lift=-1.54+4.883*k
   let p=top
   for(let j=1;j<=4;j++){
    const f=j/4,q=add(top,polar(a,reach*f,(lift+1.78+.18*r())*f-2.12*f*f))
    if(fine)vein([p,q],.043-.008*j,.039-.008*j,3,1,.76)
    tips.push([p,q,i,j])
    p=q
   }
  }
  done()
  for(const [p,q,i,j] of tips){
   const dir=unit(add(q,p,-1)),orth=unit(cross(dir,up))
   for(const sign of [-1,1]){
    const end=add(add(q,orth,sign*.61),dir,.19)
    end[1]-=.32
    blade(p,end,.82,1.53,3,.66+r()*.51,fine?.17:0)
   }
  }
  done()
 }
 for(let k=0;k<5;k++){street(k,true);street(k,false)}
 return {meshes,buffers}
}
