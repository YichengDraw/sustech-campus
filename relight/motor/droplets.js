import {T,D,clamp,signal as U,rng} from '../../src/base.js';

// Work in millimetres, in the tilt frame of the moving wiper pivots.
// Keep one aggregate per 1 cm cell. New impacts transfer volume and
// momentum to a pinned drop. Above breakaway a rivulet can drain or merge.
const rake=.8871,gDown=9810*Math.cos(rake),sqrt=Math.sqrt;
const widths=218,heights=151,scale=1e-3;
const c0=1090,r0=298,edge=883;
const rim=y=>722-.084*y;
const classes=Array.from({length:32},(_,i)=>{
  const d=.21+i*.173,r=d/2;
  const v=9.65-10.3*Math.exp(-.6*d);
  const volume=(4/3)*Math.PI*r*r*r;
  return {d,v,volume,packet:Math.max(.813,volume)}
});
function sheet(){
  let a=new Float32Array(widths*heights*4),b=new Float32Array(a.length);
  const rand=rng(16781),ledger=new Float64Array(classes.length);
  const count={landed:0,wiped:0,drained:0,merged:0,dried:0,live:0,retained:0};
  function deposit(buf,x,y,m,vy){
    if(y<7||y>edge||Math.abs(x)>rim(y)){count.drained+=m;return}
    const k=4*(Math.floor(.1*(x+c0))+Math.floor(.1*(y+r0))*widths),prior=buf[k+2];
    if(prior){
      const f=prior/(m+prior);
      x+=f*(buf[k]-x);y+=f*(buf[k+1]-y);vy+=f*(buf[k+3]-vy);count.merged++
    }
    buf[k]=x;buf[k+1]=y;buf[k+2]=prior+m;buf[k+3]=vy
  }
  const distribution=new Float64Array(classes.length);
  let last=-1,ratio=0;
  function impacts(rate,head,dt){
    if(rate<.028)return;
    if(last!==rate){
      const lambda=4.1*rate**(-.21);
      let gauge=0;
      for(let k=0;k<classes.length;k++){
        const {d,v,volume}=classes[k];
        distribution[k]=Math.exp(-lambda*d)*volume;gauge+=distribution[k]*v
      }
      last=rate;
      // Normalize the distribution to the horizontal rain gauge.
      ratio=rate*(1.464*.888)*1e6/(3600*gauge)
    }
    const cs=Math.cos(rake),sn=Math.sin(rake);
    for(let k=0;k<classes.length;k++){
      const {v,packet}=classes[k];
      ledger[k]+=ratio*dt*distribution[k]*Math.max(0,head*cs+v*sn);
      for(;ledger[k]>=packet;ledger[k]-=packet){
        count.landed+=packet;
        deposit(a,(rand()-.5)*1464,rand()*888,packet,rand()*22)
      }
    }
  }
  function advance(dt,head,across,rate,from,to){
    if(dt<=0)return;
    const steps=Math.max(1,Math.min(9,Math.ceil(dt*48))),h=Math.min(.027,dt/steps);
    const drag=.45*across*Math.abs(across),sweep=to-from;
    for(let step=0;step<steps;step++){
      b.fill(0);
      const f=from+step*sweep/steps,t=f+sweep/steps;
      const lo=Math.min(f,t)-.012,hi=Math.max(f,t)+.012;
      const a0=Math.sin(lo),b0=Math.cos(lo),a1=Math.sin(hi),b1=Math.cos(hi);
      const inSweep=(dx,dy)=>{
        const rr=dx*dx+dy*dy;
        return rr>137*137&&rr<696*696&&dy*b0>=dx*a0&&dy*b1<=dx*a1
      };
      impacts(rate,head,h);
      for(let i=4*(widths*30+34),stop=4*(widths*118+182);i<stop;i+=4){
        let m=a[i+2];
        if(!m)continue;
        let x=a[i],y=a[i+1],vy=a[i+3];
        if(Math.abs(sweep)>.000021&&(inSweep(x+606,y-15)||inSweep(x-12,y-15))){
          count.wiped+=m;
          continue
        }
        const evap=Math.min(m,h*(rate>.01?.012:.405)*Math.sqrt(m));
        m-=evap;count.dried+=evap;
        if(m<.022){count.dried+=m;continue}
        const r=Math.cbrt(1.5*m/Math.PI);
        const capillary=2*r*scale*.072*(vy>17?.102:.231);
        const accel=gDown-1e9*capillary/m-23*head;
        if(accel>0||vy>0){
          vy=clamp((vy+accel*h)/(1+h*(9.7+.028*vy)),0,610);
          y-=vy*h;x+=drag*h*clamp(vy*.012,0,1)
        }
        deposit(b,x,y,m,vy)
      }
      const temp=a;a=b;b=temp
    }
  }
  function send(data){
    let n=0,m=0;
    data.fill(0);
    for(let i=0;i<a.length;i+=4){
      const volume=a[i+2];
      if(!volume)continue;
      n++;m+=volume;
      data[i]=(a[i]+c0)*scale;data[i+1]=(a[i+1]+r0)*scale;
      // A sessile drop spreads over the glass. For a spherical cap of
      // 55 degrees, V = pi r^3 k(3 + k^2)/6, k = tan(55°/2).
      const k=.520567;
      data[i+2]=clamp(Math.cbrt(6*volume/(Math.PI*k*(3+k*k)))*scale,.00012,.00496);
      data[i+3]=a[i+3]*scale
    }
    count.live=n;count.retained=m;
    return n
  }
  return {advance,send,count}
}

// Rotate the actual windscreen into the host's existing optical pane.
// This is a rigid transform. Its camera-space depths are unchanged, so
// the mirror, steering wheel, pillars and wiper arms mask the refraction.
export function movingGlass(api,plane,q){
  const original=D.driverGlass;
  const flat=new T.Matrix4().makeRotationX(.079);
  flat.setPosition(0,1.793-.457*.99688,-4.195-.457*.07892);
  const inverse=new T.Matrix4();
  let film=null,inside=false,begin=.044,end=.044,hookSeen=false;
  function collect(cam,dt,uniforms){
    hookSeen=true;
    if(!inside)return false;
    const rate=U.rainRate.value;
    if(!film&&rate<.028)return true;
    const map=uniforms.wcDrops.value;
    const across=q.wind.dot(q.right)-q.side,head=q.v-q.wind.dot(q.front);
    if(!film){
      film=sheet();
      film.advance(.18,head,across,rate,begin,begin);
    }
    film.advance(dt,head,across,rate,begin,end);
    if(__DEV__)q.rainFilm=film.count;
    if(!film.send(map.image.data)){
      if(rate<.028)film=null;
      return true
    }
    map.needsUpdate=true;
    plane.updateWorldMatrix(true,false);
    inverse.copy(plane.matrixWorld).invert();
    uniforms.wcView.value.copy(flat).multiply(inverse).multiply(cam.matrixWorld);
    uniforms.wcPane.value.set(0,0,end,1);
    return true
  }
  D.driverGlass=collect;
  return {
    update(cabin,from,to,dt){
      inside=cabin;
      begin=from;end=to;
      if(!inside&&film){
        if(U.rainRate.value<.02)film=null;
        else film.advance(dt,q.v-q.wind.dot(q.front),q.wind.dot(q.right)-q.side,U.rainRate.value,begin,end)
      }
      return hookSeen&&api.quality>0&&api.post.enabled
    },
    dispose(){if(D.driverGlass===collect){if(original)D.driverGlass=original;else delete D.driverGlass}}
  }
}
