// World-space takes for the primary cut. Y is absolute height. Vertical FOV
// is in degrees, focus distances in metres. Curves use seconds at 24 fps.
export const takes={
  pages:{
    name:'G307 · 特藏导览',duration:100/24,hour:11.14,
    frames:[
      [[-194.226,33.258,204.731],[-194.943,32.752,204.438],28.4,.919],
      [[-194.342,33.363,204.532],[-194.944,32.768,204.502],28.8,.846],
      [[-194.419,33.443,204.385],[-194.946,32.743,204.518],31.8,.851]
    ]
  },
  coffee:{
    name:'0122 · 两杯饮品',duration:5,hour:11.75,
    frames:[
      [[-194.326,24.151,203.09],[-194.174,23.954,204.478],34.2,1.423],
      [[-194.141,24.106,203.278],[-194.112,23.901,204.401],34.9,1.123],
      [[-194.014,24.128,203.163],[-194.083,23.951,204.355],37.2,1.219]
    ]
  },
  coffeeSide:{
    name:'0122 · 低机位沿拿铁侧推近',duration:5,hour:11.75,stop:4.9,
    frames:[
      [[-193.462,23.98,203.493],[-193.998,23.854,204.349],24.2,1.038],
      [[-193.522,24.021,203.642],[-193.988,23.797,204.302],23.5,.782],
      [[-193.602,23.898,203.64],[-194.014,23.802,204.259],21.1,.736]
    ]
  },
  coffeeTea:{
    name:'0122 · 低机位沿冰茶侧推近',duration:5,hour:11.75,stop:4.8,
    frames:[
      [[-194.596,24.032,203.681],[-194.257,23.859,204.353],27.3,1.122],
      [[-194.553,23.992,203.765],[-194.249,23.807,204.343],26.9,.849],
      [[-194.421,23.836,203.528],[-194.187,23.813,204.251],25.4,.675]
    ]
  },
  coffeeLow:{
    name:'0122 · 低机位向西横移',duration:5,hour:11.75,stop:5.5,
    frames:[
      [[-193.593,23.973,203.775],[-193.935,23.84,204.335],29.6,.631],
      [[-193.631,24.053,203.708],[-194.032,23.771,204.321],24.6,.626],
      [[-193.795,23.887,203.552],[-194.113,23.79,204.236],23.6,.695]
    ]
  },
  coffeeMacro:{
    name:'0122 · 拿铁杯落台',duration:5,hour:11.75,stop:6.3,
    frames:[
      [[-193.668,23.948,203.726],[-193.918,23.864,204.386],27.6,.605],
      [[-193.653,24.018,203.751],[-193.915,23.801,204.276],26.7,.529],
      [[-193.628,23.909,203.796],[-193.928,23.778,204.251],26.7,.498]
    ]
  },
  canteen:{
    name:'二餐 · 海南鸡饭窗口',duration:5,hour:17.63,
    frames:[
      [[-157.918,44.627,-517.26],[-157.202,44.239,-519.447],38.6,2.494],
      [[-157.081,44.532,-517.816],[-156.896,44.246,-519.474],39.8,1.732],
      [[-156.718,44.537,-518.029],[-156.677,44.022,-518.645],31.5,.801]
    ]
  },
  canteenNear:{
    name:'二餐 · 低机位跟向青叶盘',duration:5,hour:17.63,stop:4.8,
    frames:[
      [[-157.918,44.655,-517.26],[-157.202,44.239,-519.447],37.8,2.494],
      [[-157.178,44.517,-517.823],[-156.896,44.246,-519.474],39.2,1.733],
      [[-156.935,44.39,-518.201],[-156.677,44.022,-518.645],30.6,.633]
    ]
  },
  reader:{
    name:'琳恩三楼 · 窗前阅读',duration:5,hour:11.14,
    frames:[
      [[-149.093,32.892,241.304],[-147.856,32.527,242.808],35.7,1.962],
      [[-148.392,32.692,241.153],[-147.821,32.622,242.831],31.7,1.797]
    ]
  },
  dialogue:{
    name:'琳恩一楼 · 协作区',duration:5,hour:11.14,
    frames:[
      [[-142.051,23.811,238.341],[-142.571,23.489,236.174],39.8,2.154],
      [[-143.315,23.673,238.14],[-142.514,23.57,236.155],37.4,2.155]
    ]
  },
  journal:{
    name:'琳恩三楼 · 南窗读者',duration:5,hour:11.14,
    frames:[
      [[-164.52,33.174,241.625],[-161.917,32.595,242.856],33.3,2.971],
      [[-163.03,32.87,241.137],[-161.935,32.632,242.983],28.8,2.184]
    ]
  },
  windows:{
    name:'琳恩北广场 · 夕照',duration:100/24,hour:18.86,
    frames:[
      [[-177.224,24.025,156.606],[-166.537,28.973,205.117],36,48.8],
      [[-172.198,24.138,162.37],[-165.434,28.221,204.871],33.8,43.21]
    ]
  },
  shelves:{
    name:'琳恩三楼 · 工具书架',duration:5,hour:11.14,
    frames:[
      [[-160.701,33.191,216.721],[-159.688,33.377,211.672],48,4.812],
      [[-160.314,33.1,215.006],[-159.506,33.154,210.986],46,4.128],
      [[-160.101,32.945,213.385],[-159.385,33.027,210.182],43.4,3.382]
    ]
  },
  reading:{
    name:'琳恩三楼 · 南侧长窗',duration:5,hour:11.14,
    frames:[
      [[-164.477,33.162,240.601],[-158.035,32.936,242.962],44.5,5.992],
      [[-160.47,33.049,240.442],[-155.318,32.816,243.021],42.1,5.534]
    ]
  },
  stacks:{
    name:'琳恩三楼 · 书架尽头',duration:4.5,hour:11.14,
    frames:[
      [[-146.872,33.012,232.156],[-146.968,33.036,239.68],42.6,5.724],
      [[-146.778,32.867,236.815],[-146.61,32.895,241.421],44.7,4.881]
    ]
  },
  entrance:{
    name:'琳恩一楼 · 报刊阅览区',duration:5,hour:11.14,
    frames:[
      [[-172.813,24.103,226.714],[-165.193,24.323,224.513],45,5.398],
      [[-170.319,24.171,227.283],[-164.27,24.089,224.106],43,5.268]
    ]
  }
};
// Two or three controls; a symmetric quadratic passes through the middle key.
export function poseAt(id,t){
  const spec=takes[id],g=spec.frames;
  const u=Math.min(1,Math.max(0,t/spec.duration));
  const v=u+.067*u*(1-u)*(2*u-1);
  const a=g[0].flat(),b=g.at(-1).flat(),mid=g[1].flat();
  const k=a.map((x,i)=>x+(b[i]-x)*v+(g.length===3?4*v*(1-v)*(mid[i]-(x+b[i])*.5):0));
  if(id==='pages'){
    // Keep the turning page inside the upper crop. Focus follows its raised edge.
    const turns=Math.exp(-((t-1.25)**2)/.427)+Math.exp(-((t-3.004)**2)/.414);
    k[4]+=.042+.012*turns;
    k[6]+=2.964;
    k[7]=Math.max(.622,Math.hypot(k[0]+194.935,k[1]-32.76,k[2]-204.521)-.113*turns);
  }
  // Open beneath the espresso spout and stay just inside the counter
  // opening at the canteen. Fade out the small dolly offsets before the
  // hand-over. All service clocks and the landing frames stay unchanged.
  const entry=duration=>{
    const q=Math.min(1,Math.max(0,1-t/duration));
    return q*q*(3-2*q);
  };
  if(id==='coffeeLow'){
    const q=entry(54/24);
    k[0]-=.082*q;k[1]+=.051*q;k[2]+=.014*q;
    k[3]+=.003*q;k[4]-=.0395*q;k[6]-=.39*q;
    // Sweep above the cup as it leaves the spout. Keep the counter edge as the foreground.
    const dip=(1-entry(2.83))*(.858+.142*entry(4.82));
    k[1]+=.867*dip+.124*entry(2.42);k[2]+=.194*dip+.018*entry(2.74);k[4]-=.084*dip;k[6]-=3.9*dip;
    k[3]+=.038*dip;k[5]-=.041*dip;
    // Reveal both drinks before following the hand back.
    let show=Math.min(1,Math.max(0,(t-1.29)/1.586));show*=show*(3.-2.*show)
    k[1]+=.092*show;k[6]+=4.35*show;k[3]-=.039*show;k[4]+=.022*show;k[5]+=.032*show;
    if(t>3.71){const a=Math.max(0,Math.min(1,(t-3.71)/1.29)),z=a*a*(3-2*a);k[3]-=.111*z;k[4]+=.028*z;k[5]+=.076*z;k[6]+=4.9*z;}
  }
  if(id.startsWith('canteen')){
    // Tip down ahead of the tray reaching the front edge of the steel slide.
    let q=Math.min(1,Math.max(0,(t-2.376)/1.017));q=q*q*(3-2*q);
    k[3]=(-157.202+.631*v)*(1-q)-156.677*q;
    k[4]=(44.303-.054*v)*(1-q)+44.022*q;
    k[5]=(-519.447-.132*v)*(1-q)-518.645*q;
    if(id==='canteen'){
      const p=entry(64/24);
      k[0]+=.608*p;k[1]+=.022*p;k[2]-=.061*p;
      k[3]+=.064*p;k[4]+=.009*p;k[6]-=1.35*p;
    }
    k[7]=Math.hypot(k[0]-k[3],k[1]-k[4],k[2]-k[5]);
  }
  if(id.startsWith('coffee')&&id!=='coffee'){
    const iced=id==='coffeeTea';
    const u=t+3.773-3.2*60/72-(iced?.625:0);
    const smooth=(x,a,b)=>{const f=Math.max(0,Math.min(1,(x-a)/(b-a)));return f*f*(3-2*f)};
    const offer=smooth(u,3.126,3.773);
    const x=-194.121+(iced?-1:1)*(.188+.041*offer),z=204.383-.128*offer;
    const y=23.847+.028*Math.sin(offer*Math.PI);
    const distance=Math.hypot(k[0]-x,k[1]-y,k[2]-z);
    const wall=id==='coffeeLow'?1-smooth(u,3.82,5.98)*.8:1;
    k[7]=wall*distance+(1-wall)*k[7];
  }
  return [k.slice(0,3),k.slice(3,6),k[6],k[7]];
}
// Reset only props touched by a take. Omit id to reset all three scenes.
export function resetTake(site,id){
  if(id?.startsWith('canteen'))id='canteen';
  if(id?.startsWith("coffee"))id="coffee";
  const target=id==='coffee'?'点一杯':id==='pages'?'特藏导览册':id==='canteen'?'海南鸡饭窗口取餐':null;
  if(id!=null&&!target)return 0;
  let count=0;
  for(const e of site.D.landmarks){
    if(e.name!=='library'&&e.name!=='collegeLife')continue;
    for(const o of e.result.interact){
      if(!o.resetTake)continue;
      const label=typeof o.label==='function'?o.label():o.label;
      if(target?!label.includes(target):!/(点一杯|特藏导览册|海南鸡饭窗口取餐)/.test(label))continue;
      o.resetTake();count++;
    }
  }
  return count;
}
// Call once after your warm-up, just before drawing the shot. For actions
// pass the shot-local time *before* site.draw(1/24,true) on each output frame.
export function perform(site,id){
  if(typeof id!=='string')id=id.id;
  if(id.startsWith('coffee'))id='coffee';
  if(id.startsWith('canteen'))id='canteen';
  resetTake(site,id);
  const lib=site.D.landmarks.find(o=>o.name==='library').result;
  const life=site.D.landmarks.find(o=>o.name==='collegeLife').result;
  const nameOf=o=>typeof o.label==='function'?o.label():o.label;
  const lookup=(b,s)=>b.interact.find(o=>nameOf(o).includes(s));
  const fire=o=>o.action(site.player);
  const queue=[];
  if(id==='pages'){
    const o=lookup(lib,'特藏导览册');
    queue.push([.94,o],[2.694,o]);
  }
  if(id==='coffee'){
    // Offset the cold drink by 15 frames. The latte lands at beat 161.2.
    const hot=lookup(lib,'点一杯热拿铁'),cold=lookup(lib,'点一杯冰红莓茶');
    const lead=3.773-3.2*60/72;
    fire(hot);
    function pre(d){for(let t=0;t<d-1e-7;t+=1/60)lib.update(Math.min(1/60,d-t),t,site.camera,0);}
    pre(.625);fire(cold);pre(lead-.625);
  }
  if(id==='canteen')queue.push([2.011,lookup(life,'海南鸡饭窗口取餐')]);
  function trigger(elapsed){
    const messages=[];
    while(queue.length&&queue[0][0]<=elapsed+1e-7)messages.push(fire(queue.shift()[1]));
    return messages;
  }
  // The studio can seek directly to a later first frame. Advance the affected
  // props through the missing interval without drawing or rerunning the scene.
  let cursor=0;
  const model=id==='canteen'?life:lib;
  const active=['coffee','canteen','pages'].includes(id);
  function act(elapsed,dt){
    if(!active)return [];
    if(dt===undefined)return trigger(elapsed);
    const end=elapsed-dt;
    if(end>cursor+.0001){
      const notes=[];
      while(cursor<end-1e-7){
        notes.push(...trigger(cursor));
        const delta=Math.min(1/144,end-cursor,queue.length?queue[0][0]-cursor:Infinity);
        if(id!=='pages')site.player.tick(delta);
        model.update(delta,cursor+delta,site.camera,site.U?.night?.value||0);
        cursor+=delta;
      }
      cursor=elapsed;notes.push(...trigger(elapsed));return notes;
    }
    cursor=elapsed;return trigger(elapsed);
  }
  act.act=act;act.reset=()=>resetTake(site,id);
  return act;
}
