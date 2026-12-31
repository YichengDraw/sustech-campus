import * as T from 'three'
import {$,clamp,distanceLabel,dist,face,turn} from './shared.js'
const bigMapIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 11 7-7 7 7M12 4v16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const aim=new T.Vector3()
function sign(i,choose){
  const item=document.createElement('button')
  item.type='button';item.className='sign';item.hidden=true
  item.innerHTML='<span class="pin">'+bigMapIcon+'</span><span class="signcopy"><b></b><small></small></span>'
  const arrow=item.querySelector('svg'),title=item.querySelector('b'),length=item.querySelector('small')
  const state={el:item,arrow,title,length,id:'',left:0,top:0}
  item.onclick=()=>choose(state.id)
  $('directions').append(item)
  return state
}
function pathMarkers(scene,heightAt){
  // Ground chevrons stay on the footpath and are naturally hidden by walls and steps.
  const g=new T.BufferGeometry()
  const pos=[],fade=[]
  for(let j=0;j<22;j++){
    const P=[[-.185,-.097],[0,.052],[.185,-.097],[.185,-.005],[0,.151],[-.185,-.005]]
    for(const k of [0,5,4,4,1,0,1,4,3,3,2,1]){pos.push(...P[k],0);fade.push(j)}
  }
  const attr=new T.Float32BufferAttribute(pos,3)
  attr.setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',attr)
  g.setAttribute('order',new T.Float32BufferAttribute(fade,1))
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
    uniforms:{t:{value:0}},
    vertexShader:'attribute float order;varying float idx;void main(){idx=order;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader:'varying float idx;uniform float t;void main(){float pulse=.5+.5*cos(t*3.9-idx*.95);gl_FragColor=vec4(mix(vec3(.124,.862,.738),vec3(.722,1.,.946),pulse),(.68+.28*pulse)*(1.-smoothstep(9.,22.,idx)));}'
  })
  const mesh=new T.Mesh(g,mat)
  mesh.frustumCulled=false;mesh.renderOrder=6;mesh.visible=false
  scene.add(mesh)
  function set(path,station){
    if(path.length<2){mesh.visible=false;return}
    let count=0,start=1+station
    for(let i=1;i<path.length&&count<22;i++){
      const a=path[i-1],b=path[i],l=dist(a,b)
      if(l<.0001)continue
      const dx=(b.x-a.x)/l,dz=(b.z-a.z)/l
      while(start<l&&count<22){
        const x=a.x+dx*start,z=a.z+dz*start
        const y=heightAt(x,z)+.061
        for(let k=0;k<12;k++){
          const n=12*count+k
          const w=pos[n*3],h=pos[n*3+1]
          attr.setXYZ(n,x+dx*h+dz*w,y,z+dz*h-dx*w)
        }
        count++;start+=1.48
      }
      start-=l
    }
    mesh.visible=!!count
    attr.needsUpdate=true
    g.setDrawRange(0,12*count)
  }
  return {set,tick(t){mat.uniforms.t.value=t}}
}

function endLink(place){
  return 'play.html?at='+encodeURIComponent(place.at||place.name)
}
function meters(points){
  let n=0
  for(let j=1;j<points.length;j++)n+=dist(points[j-1],points[j])
  return n
}
function nextPoint(points,look=5){
  let distance=0
  for(let j=1;j<points.length;j++){
    distance+=dist(points[j-1],points[j])
    if(distance>=look){
      const t=(distance-look)/Math.max(.001,dist(points[j-1],points[j]))
      return {x:points[j].x*(1-t)+points[j-1].x*t,z:points[j].z*(1-t)+points[j-1].z*t}
    }
  }
  return points.at(-1)
}
export function guide({scene,nav,walker,camera,onSelect,heightAt}){
  const p=walker.p,signs=[sign(0,onSelect),sign(1,onSelect)],trail=pathMarkers(scene,heightAt)
  const primary=['yidan','lynn'].map(id=>nav.poi.find(t=>t.id===id))
  const sorted=[...nav.poi]
  let last={x:Infinity,z:Infinity},target,tracked=[],auto,changed=0,place=nav.poi.find(t=>t.id==='banyan')
  let previousTime=-10,wasArrived=false,street=[],near=[],arrival=null
  let indoorGoal=null
  function nextRoom(t){
    let next={yidan:'yhall',lynn:'lhall',yhall:'ybooks',ybooks:'ystudy',ystudy:'ywest',ywest:'yidan',
              lhall:'lpress',lpress:'lstudy',lstudy:'lynn'}[t?.id]
    if(!next||!nav.indoor?.length)return null
    return nav.indoor.find(a=>a.id===next)||nav.poi.find(a=>a.id===next)
  }
  const location={x:Infinity,z:Infinity}
  const proximity=a=>(p.x-a.x)**2+(p.z-a.z)**2
  function updatePlaces(active){
    location.x=p.x;location.z=p.z
    sorted.sort((a,b)=>proximity(a)-proximity(b))
    const interior=nav.inside?.(p.x,p.z)
    const room=interior?nav.indoor.filter(t=>t.library===interior).sort((a,b)=>dist(p,a)-dist(p,b)):null
    const nearest=room?.[0]||sorted[0]
    if(nearest!==place&&((place.library||null)!==interior||dist(p,nearest)<dist(p,place)*.92))place=nearest
    const loc=dist(p,place)<22?place.name:place.name+'附近'
    if($('district').textContent!==loc)$('district').textContent=loc
    arrival=dist(p,nearest)<3.85?nearest:null
    // During navigation only the destination is shown. Keep the district and
    // map list current without solving six extra paths at every intersection.
    const within=dist(p,nav.start)<25
    if(room){
      near=room.filter(t=>dist(p,t)>2.3).slice(0,2)
      const outside=primary.find(t=>t.id===interior)
      if(near.length<2||dist(p,outside)<7)near[1]=outside
    }
    else if(within)near=primary
    else if(active)near=sorted.filter(t=>proximity(t)>40).slice(0,2)
    else {
      const group=sorted.filter(t=>dist(p,t)>6.3&&nav.covers(t.x,t.z)).slice(0,6)
      const paths=nav.routes(p.x,p.z,group)
      const candidates=group.map((t,i)=>({t,w:meters(paths[i])*(t.kind==='图书馆'?.865:1)})).filter(e=>e.w>0)
      candidates.sort((a,b)=>a.w-b.w)
      near=candidates.slice(0,2).map(e=>e.t)
    }
  }
  function refresh(t,force){
    const current=p.destination
    const moving=dist(last,p)
    const reset=target!==current||auto!==p.automatic||wasArrived!==p.arrived
    if(!reset&&moving<(current?.39:1.55)&&changed>0)return
    if(!reset&&t-previousTime<.107)return
    previousTime=t
    target=current;auto=p.automatic;wasArrived=p.arrived
    if(reset||!current||dist(location,p)>=1.9||nav.inside(p.x,p.z)!==(place.library||null))updatePlaces(current)
    if(current&&p.arrived)arrival=current
    last={x:p.x,z:p.z}
    tracked=[]
    street=[]
    if(current&&!p.arrived){
      if(p.automatic){
        street=[last,...p.path.slice(p.index)]
      }else {
        const w=nav.way(p.x,p.z,current)
        p.path=w.points;p.index=1
        p.remaining=w.distance
        street=w.points
      }
      trail.set(street,1.48-((p.distance+.7)%1.48))
      if(street.length>1)tracked.push({poi:current,next:nextPoint(street),distance:p.remaining})
    }else{
      trail.set([],0)
      if(!current)for(const poi of near){
        const w=nav.way(p.x,p.z,poi)
        if(w.points.length>1)tracked.push({poi,next:w.next,distance:w.distance})
      }
    }
    $('route').hidden=!current||p.arrived
    $('arrived').hidden=!p.arrived
    document.body.classList.toggle('navigating',!!current&&!p.arrived)
    indoorGoal=nextRoom(current)
    if(current){
      const label=distanceLabel(p.remaining)
      if($('remaining').textContent!==label)$('remaining').textContent=label
    }
    if(current&&(reset||force)){
      $('enterHall').hidden=!indoorGoal
      $('visit').hidden=!!indoorGoal
      if(indoorGoal)$('enterHall').textContent=current.library?indoorGoal.library?'去'+indoorGoal.name.replace(/一丹|琳恩/g,''):'出馆':'进馆看看'
      $('goal').textContent=current.name
      $('follow').textContent=p.automatic?'暂停跟随':'自动前往'
      $('follow').dataset.playing=p.automatic?'1':'0'
      $('arriveName').textContent=current.name
      $('visit').href=endLink(current)
    }
    changed++
  }
  function markers(t,force=false){
    if(force){last.x=Infinity;location.x=Infinity;previousTime=-10}
    refresh(t,force);trail.tick(t)
    const w=innerWidth,h=innerHeight,mobile=w<690
    for(let i=0;i<signs.length;i++){
      const s=signs[i],a=tracked[i]
      if(!a||target&&p.automatic){s.el.hidden=true;continue}
      const {poi,next,distance}=a
      const rel=turn(face(p,next)-p.yaw)
      const side=rel>0?-1:1
      const offset=mobile?68:89
      const behind=Math.abs(rel)>1.35
      aim.set(next.x,nav.height(next.x,next.z)+1.03,next.z).project(camera)
      let left=clamp(!behind&&Number.isFinite(aim.x)?(.5+.5*aim.x)*w:w*.5+side*w,offset,w-offset)
      let top=clamp(!behind?(.5-.5*aim.y)*h-42:h*.53,h*.325,h*.615)
      const middle=w/2
      if(!behind){
        if(mobile){
          top=clamp(top-55,h*.286,h*.396)
          if(Math.abs(left-middle)<w*.16)left=clamp(middle+(rel>.08?-1:1)*w*.226,offset,w-offset)
        }else if(Math.abs(middle-left)<w*.13){
          left=middle+(rel>.16?-1:1)*w*.107
          top=Math.min(h*.38,top)
        }
      }
      if(i===1&&!signs[0].el.hidden&&Math.abs(left-signs[0].x)<(mobile?138:186)&&Math.abs(top-signs[0].y)<69){
        top=signs[0].y>h*.474?signs[0].y-69:signs[0].y+69
      }
      s.x=left;s.y=top
      const name=target?(behind?'转身沿路线走':'沿路线前行'):poi.name
      if(s.id!==poi.id||s.title.textContent!==name){
        s.id=poi.id;s.title.textContent=name;s.el.dataset.id=s.id
      }
      const str=distanceLabel(distance)
      if(s.length.textContent!==str)s.length.textContent=str
      s.el.classList.toggle('away',behind)
      s.el.classList.toggle('left',behind&&side<0)
      s.el.classList.toggle('right',behind&&side>0)
      s.el.classList.toggle('current',!!target)
      if(s.label!==poi.name+str){s.label=poi.name+str;s.el.setAttribute('aria-label','前往'+poi.name+'，'+str)}
      s.el.hidden=false
      s.el.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(top)+'px,0) translate(-50%,-50%)'
      s.arrow.style.transform='rotate('+(-rel).toFixed(3)+'rad)'
    }
    if(target&&!p.arrived&&tracked.length){
      $('turn').style.transform='rotate('+turn(p.yaw-face(p,tracked[0].next)).toFixed(3)+'rad)'
    }
  }
  return {markers,get route(){return street},get near(){return near},get closest(){return place},
    get target(){return target},get indoorGoal(){return indoorGoal},get entrance(){return endLink(arrival||place)},get v(){return changed}}
}
