import {$,clamp,dist,distanceLabel} from './shared.js'

const camera=(cx,cz,scale)=>({cx,cz,scale})
const easeLevel=(factor)=>clamp(factor,.26,7)
function path(points,polygon=false){
  const q=new Path2D()
  for(let i=0;i<points.length;i+=2){
    if(!i)q.moveTo(points[i]/4,points[i+1]/4)
    else q.lineTo(points[i]/4,points[i+1]/4)
  }
  if(polygon)q.closePath()
  return {q,x0:Math.min(...points.filter((_,k)=>k%2===0))/4,
    z0:Math.min(...points.filter((_,k)=>k%2===1))/4,x1:Math.max(...points.filter((_,k)=>k%2===0))/4,
    z1:Math.max(...points.filter((_,k)=>k%2===1))/4}
}
function group(polygons){
  const g=path(polygons[0],true)
  for(const p of polygons.slice(1))g.q.addPath(path(p,true).q)
  return g
}
function format(canvas){
  const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2)
  const w=r.width,h=r.height
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr)
    canvas.height=Math.round(h*dpr)
  }
  const ctx=canvas.getContext('2d',{alpha:false})
  ctx.setTransform(dpr,0,0,dpr,0,0)
  return {ctx,w,h}
}
export function campusMap(model,nav,p,guide,choose,completePaths,loadHalls){
  const destinations=[...nav.poi,...nav.indoor]
  const campus=path(model.campus,true)
  const roads=model.roads.map(([width,high,bridge,pts])=>({...path(pts),width:width/10,high,bridge}))
  const water=model.water.map(group),blocks=model.buildings.map(([,,...polys])=>group(polys))
  let big=camera(p.x,p.z,1)
  let pins=[],preview,selected,last,origin,miniStamp=-100
  const map=$('atlas'),mini=$('mini'),finder=$('find'),list=$('results')
  const buttons=new Map()
  function draw(canvas,cam,large=false){
    const {ctx:g,w,h}=format(canvas)
    if(w<2||h<2)return
    const {cx,cz,scale:s}=cam
    const left=cx-w/s/2,right=cx+w/s/2,top=cz-h/s/2,bottom=cz+h/s/2
    const culled=a=>a.x0>right||a.x1<left||a.z0>bottom||a.z1<top
    const X=x=>w/2+(x-cx)*s,Y=z=>h/2+(z-cz)*s
    g.fillStyle=large?'#dee4df':'#24433f'
    g.fillRect(0,0,w,h)
    g.save()
    g.translate(w/2,h/2);g.scale(s,s);g.translate(-cx,-cz)
    g.fillStyle=large?'#bed5be':'#30584b'
    g.fill(campus.q)
    g.fillStyle=large?'#82c5d2':'#2f777f'
    for(const a of water)if(!culled(a))g.fill(a.q,'evenodd')
    g.lineCap=g.lineJoin='round'
    for(const a of roads)if(!culled(a)){
      if(a.bridge){
        g.lineWidth=a.width+1.9
        g.strokeStyle=large?'#7d9995':'#304a4f'
        g.stroke(a.q)
      }
      g.lineWidth=Math.max(1/s,a.width)
      g.strokeStyle=large?a.high?'#fcfcf8':'#e7ecd6':a.high?'#8eb8a0':'#648775'
      g.stroke(a.q)
    }
    g.fillStyle=large?'#f4f2e8':'#bdc9b3'
    g.strokeStyle=large?'#aeb9ae':'#233f3c'
    g.lineWidth=.72/s
    for(const a of blocks)if(!culled(a)){
      g.fill(a.q,'evenodd');g.stroke(a.q)
    }
    const route=large&&preview||guide.route
    if(route.length){
      g.beginPath()
      g.moveTo(p.x,p.z)
      for(const pt of route)g.lineTo(pt.x,pt.z)
      g.lineWidth=(large?6:4.5)/s;g.strokeStyle=large?'#fff':'#163333';g.stroke()
      g.lineWidth=(large?3.75:2.6)/s;g.strokeStyle=large?'#006559':'#70f8d0';g.stroke()
    }
    g.restore()
    if(large)pins=[]
    const labels=[]
    const ordered=large?destinations.slice().sort((a,b)=>Number(selected===b)-Number(selected===a)||
      Number(b.kind==='图书馆')-Number(a.kind==='图书馆')||dist(p,a)-dist(p,b)):p.destination?[p.destination]:guide.near
    for(const obj of ordered){
      const x=X(obj.x),y=Y(obj.z)
      if(x<-10||y<-10||x>w+10||y>h+10)continue
      const goal=large?selected===obj:p.destination===obj
      g.beginPath();g.arc(x,y,large?(goal?7:3.7):3.3,0,6.29)
      g.fillStyle=goal||!large?'#fa692b':obj.kind==='图书馆'?'#bc522e':'#066358'
      g.strokeStyle='white';g.lineWidth=large?1.65:1.2;g.fill();g.stroke()
      if(!large)continue
      pins.push({x,y,obj})
      g.font=goal?'bold 14px system-ui':'600 12px system-ui'
      const l=g.measureText(obj.name).width,r=x+l+15
      if(!goal&&(x+8<0||r>w||y<11||y>h-11||labels.some(b=>r>b.x&&x<b.r&&Math.abs(y-b.y)<22)))continue
      labels.push({x,r,y})
      const a=clamp(x+9,2,w-l-4)
      g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#f7faf3';g.lineWidth=3.2
      g.strokeText(obj.name,a,y);g.fillStyle=goal?'#ae370d':'#113d36';g.fillText(obj.name,a,y)
      pins.push({x:a-2,y,right:a+l+1,obj})
    }
    const x=X(p.x),y=Y(p.z)
    if(large||!p.destination){
      g.save()
      g.translate(x,y);g.rotate(-p.yaw)
      const grad=g.createRadialGradient(0,0,0,0,0,46)
      grad.addColorStop(0,'rgba(0,243,205,.6)');grad.addColorStop(1,'rgba(0,243,205,0)')
      g.fillStyle=grad;g.beginPath();g.moveTo(0,0);g.arc(0,0,46,-2.34,-.802);g.closePath();g.fill()
      g.restore()
    }
    g.save()
    g.translate(x,y);g.rotate(-p.yaw)
    g.fillStyle='#ff6e32';g.strokeStyle='#fff';g.lineWidth=2.2;g.lineJoin='round'
    g.beginPath();g.moveTo(0,-10.5);g.lineTo(7.3,7.5);g.lineTo(0,4.7);g.lineTo(-7.3,7.5);g.closePath()
    g.stroke();g.fill();g.restore()
    if(!large){
      g.font='bold 10px system-ui';g.textAlign='center';g.fillStyle='white';g.shadowColor='#123d2e';g.shadowBlur=3
      g.fillText('N',w/2,13);g.shadowBlur=0
    }
  }
  function layout(){
    if(!$('mapPanel').open)return
    draw(map,big,true)
  }
  function miniMap(t,force=false){
    if(!force&&t-miniStamp<.133)return
    miniStamp=t
    if(!force&&last&&dist(p,last)<.42&&Math.abs(last.yaw-p.yaw)<.025&&last.v===guide.v)return
    draw(mini,camera(p.x,p.z,p.bike?.61:.83))
    last={x:p.x,z:p.z,yaw:p.yaw,v:guide.v}
  }
  function zoomTo(obj){
    const x=p.x,z=p.z
    const w=map.clientWidth,h=map.clientHeight
    const line=nav.route(x,z,obj)
    const X=line.map(t=>t.x),Z=line.map(t=>t.z)
    const left=Math.min(x,...X,obj.x),right=Math.max(x,...X,obj.x),top=Math.min(z,...Z,obj.z),bottom=Math.max(z,...Z,obj.z)
    const pad=obj.library&&Math.hypot(x-obj.x,z-obj.z)<60?36:110
    big=camera((left+right)/2,(top+bottom)/2,easeLevel(Math.min(w/(pad+right-left),h/(pad*.73+bottom-top),obj.library?7:2.45)))
    return line
  }
  function select(o){
    selected=o
    $('plot').disabled=$('auto').disabled=false
    preview=zoomTo(o)
    $('mapName').textContent=o.name
    const d=nav.way(p.x,p.z,o).distance
    $('mapDistance').textContent=!Number.isFinite(d)?'正在加载步道…':d<1.2?'已在附近':'沿步道 '+distanceLabel(d)
    if(!Number.isFinite(d)&&(!nav.covers(o.x,o.z)||o.library)){
      ensureRoute(o).then(ok=>{
        if(selected!==o||!$('mapPanel').open)return
        if(ok&&nav.route(p.x,p.z,o).length)select(o)
        else $('mapDistance').textContent='点路线重新加载'
      })
    }
    $('mapFull').href='play.html?at='+encodeURIComponent(o.at||o.name)
    for(const [obj,b] of buttons)b.classList.toggle('selected',obj===o)
    layout()
  }
  function search(reset=false){
    const query=finder.value.trim().toLowerCase()
    const matches=destinations.filter(o=>(o.id+' '+o.name+' '+o.at+' '+o.kind).toLowerCase().includes(query))
    const rank=obj=>!query?0:obj.name===query||obj.id===query?-3:obj.name.startsWith(query)&&obj.kind==='图书馆'?-2:obj.name.includes(query)?-1:0
    matches.sort((a,b)=>rank(a)-rank(b)||dist(p,a)-dist(p,b))
    list.replaceChildren()
    const priority=query?[]:guide.near
    for(const obj of new Set([...priority,...matches])){
      let b=buttons.get(obj)
      if(!b){
        b=document.createElement('button')
        b.innerHTML='<span></span><small></small>'
        b.firstChild.textContent=obj.name
        b.type='button';b.onclick=()=>select(obj)
        buttons.set(obj,b)
      }
      b.classList.toggle('selected',obj===selected)
      b.lastChild.textContent=obj.kind
      list.append(b)
    }
    $('plot').disabled=$('auto').disabled=!matches.length
    if(!matches.length){
      const note=document.createElement('p')
      note.textContent='换一个地名或关键词试试'
      list.append(note)
    }else if(reset)select(matches[0])
  }
  function open(){
    finder.value=''
    loadHalls()
    search()
    select(p.destination||guide.near[0]||nav.poi[0])
    list.scrollTop=0
  }
  function zoom(f,px=0,py=0){
    const old=big.scale
    big.scale=easeLevel(old*f)
    big.cx+=px*(1/old-1/big.scale)
    big.cz+=py*(1/old-1/big.scale)
    layout()
  }
  map.addEventListener('wheel',e=>{
    e.preventDefault();zoom(Math.exp(-.0028*e.deltaY),e.offsetX-map.clientWidth/2,e.offsetY-map.clientHeight/2)
  },{passive:false})
  // Anchor a pinch at the ground beneath its centre, even as both fingers pan.
  const fingers=new Map()
  let refresh=0
  function redraw(){
    if(!refresh)refresh=requestAnimationFrame(()=>{refresh=0;layout()})
  }
  function pivot(tap){
    const [a,b]=fingers.values()
    if(!a){origin=null;return}
    const r=map.getBoundingClientRect()
    origin={...big,tap:tap&&!b,x:a.x,y:a.y}
    if(b){
      origin.span=Math.max(2,Math.hypot(b.x-a.x,b.y-a.y))
      origin.mx=r.left+r.width*.5
      origin.my=r.top+r.height*.5
      origin.wx=big.cx+((a.x+b.x)*.5-origin.mx)/big.scale
      origin.wz=big.cz+((a.y+b.y)*.5-origin.my)/big.scale
    }
  }
  map.addEventListener('pointerdown',e=>{
    if(fingers.size>=2||e.button!==0)return
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    map.setPointerCapture(e.pointerId)
    pivot(true)
  })
  map.addEventListener('pointermove',e=>{
    const f=fingers.get(e.pointerId)
    if(!f||!origin)return
    f.x=e.clientX;f.y=e.clientY
    const [a,b]=fingers.values()
    if(b){
      big.scale=easeLevel(origin.scale*Math.hypot(a.x-b.x,a.y-b.y)/origin.span)
      big.cx=origin.wx-((a.x+b.x)*.5-origin.mx)/big.scale
      big.cz=origin.wz-((a.y+b.y)*.5-origin.my)/big.scale
    }else{
      if(origin.tap&&Math.hypot(a.x-origin.x,a.y-origin.y)<6)return
      origin.tap=false
      big.cx=origin.cx+(origin.x-f.x)/big.scale
      big.cz=origin.cz+(origin.y-f.y)/big.scale
    }
    big.cx=clamp(big.cx,-620,1100)
    big.cz=clamp(big.cz,-1340,640)
    redraw()
  })
  function release(e){
    if(!fingers.delete(e.pointerId))return
    if(e.type==='pointerup'&&origin?.tap&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)<6){
      const q=pins.find(o=>o.right?Math.abs(o.y-e.offsetY)<10&&e.offsetX>=o.x&&e.offsetX<o.right:Math.hypot(e.offsetX-o.x,e.offsetY-o.y)<12)
      if(q)select(q.obj)
    }
    pivot(false)
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])map.addEventListener(event,release)
  $('closer').onclick=()=>zoom(1.52)
  $('wider').onclick=()=>zoom(.658)
  $('recenter').onclick=()=>{big=camera(p.x,p.z,1.55);layout()}
  finder.oninput=()=>search(true)
  finder.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&list.querySelector('button')){e.preventDefault();finder.blur()}}
  async function ensureRoute(t){
    if(!nav.covers(t.x,t.z)&&!(await completePaths()))return false
    if(t.library&&!(await loadHalls()))return false
    return true
  }
  async function plot(automatic){
    const t=selected
    if(!(await ensureRoute(t)))return
    if(t===selected&&$('mapPanel').open)choose(t,automatic)
  }
  $('plot').onclick=()=>plot(false)
  $('auto').onclick=()=>plot(true)
  return {open,layout,miniMap}
}
