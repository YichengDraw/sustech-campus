// Metres, seconds and radians. X east, Y north, Z up. Positive yaw turns right.
// Integrating at the rear axle keeps the inside rear wheel on its own radius.
export const vehicle = {
  base:2.74, track:1.614, tire:.344, width:1.976, length:4.648, height:1.379,
  rear:1.37, spawnX:4.772, spawnY:-41.51, maxSteer:34.7*Math.PI/180
};
const V=vehicle, dt=1/120;
export const stepTime=dt;
const limit=(v,a,b)=>Math.min(b,Math.max(a,v));
const toward=(x,target,d)=>x+limit(target-x,-d,d);
const abs=Math.abs;
const turnRadius=4.7595; // At 15 km/h, holding a turn for 3.6 s then releasing gives 180°.
const R=V.spawnX, Y=43.0, STRAIGHT=Y*2, HALF=STRAIGHT+Math.PI*R;
export const loopLength=2*HALF;

export function course(s){
  s=(s%loopLength+loopLength)%loopLength;
  const sign=s<HALF?1:-1;
  const l=s%HALF;
  if(l<STRAIGHT)return [sign*R,sign*(l-Y)];
  const t=(l-STRAIGHT)/R;
  return [sign*R*Math.cos(t),sign*(Y+R*Math.sin(t))];
}
export function station(x,y){
  if(y>Y)return STRAIGHT+R*Math.atan2(y-Y,x);
  if(y<-Y)return HALF+STRAIGHT+R*Math.atan2(-y-Y,-x);
  return x>0?y+Y:HALF+Y-y;
}

// Vehicle envelope against each actual exported collision box. The deck
// carries the wheels, and the tall bridge structure only matters below the roof.
export function blockers(boxes){
  return boxes.filter(b=>b[2]+b[5]/2>.001&&b[2]-b[5]/2<V.height)
    .map(([x,y,z,w,l,h,kind])=>({x,y,hx:w/2,hy:l/2,kind,mirror:z+h/2>.908&&z-h/2<1.035}));
}
export function intersect(solids,x,y,a){
  const s=Math.sin(a),c=Math.cos(a), sa=abs(s),ca=abs(c);
  const w=V.width/2,h=V.length/2;
  const ex=w*ca+h*sa,ey=w*sa+h*ca;
  for(const b of solids){
    let u=x-b.x,v=y-b.y;
    if(b.mirror&&abs(u)<b.hx+1.346&&abs(v)<b.hy+1.346){
      for(const sign of [-1,1]){
        const x=u+sign*.966*c+.604*s,y=v-sign*.966*s+.604*c;
        if(abs(x)<b.hx+.112*ca+.068*sa&&abs(y)<b.hy+.112*sa+.068*ca&&
           abs(x*c-y*s)<.112+b.hx*ca+b.hy*sa&&abs(x*s+y*c)<.068+b.hx*sa+b.hy*ca)return b;
      }
    }
    if(abs(u)>=b.hx+ex || abs(v)>=b.hy+ey)continue;
    if(abs(u*c-v*s)>=w+b.hx*ca+b.hy*sa || abs(u*s+v*c)>=h+b.hx*sa+b.hy*ca)continue;
    return b;
  }
  return null;
}
export function advance(rx,ry,a,d,k){
  const half=d*k*.5;
  const travel=abs(half)<1e-6?d:d*Math.sin(half)/half;
  const x=rx+travel*Math.sin(a+half),y=ry+travel*Math.cos(a+half), heading=a+2*half;
  return {rx:x,ry:y,a:heading,x:x+V.rear*Math.sin(heading),y:y+V.rear*Math.cos(heading)};
}
function autoControl(v){
  const p=station(v.rx,v.ry);
  const speed=Math.max(0,v.speed);
  const look=limit(speed*.36+.88,1.8,4.75);
  const [x,y]=course(p+look);
  const dx=x-v.rx,dy=y-v.ry;
  const k=2*(dx*Math.cos(v.a)-dy*Math.sin(v.a))/Math.max(.08,dx*dx+dy*dy);
  const remain=Math.max(0,STRAIGHT-(p%HALF));
  const desired=Math.min(12.8,Math.sqrt(4.34*4.34+2*4.65*Math.max(0,remain-2.15)));
  return {target:Math.atan(V.base*k),accel:limit((desired-speed)*4.2,-5.6,3.8)};
}

export class Car {
  constructor(boxes){
    this.boxes=blockers(boxes);
    this.reset();
  }
  reset(cruise=false){
    Object.assign(this,advance(V.spawnX,V.spawnY-V.rear,0,0,0),{
      speed:0,steer:0,k:0,dir:1,distance:0,angleRate:0,accel:0,lateral:0,hit:0,
      impacts:0,braking:false,cruise,loops:0,lock:0,delay:0,slow:false,impactSpeed:0,elapsed:0,
      wheels:[0,1,2,3].map(i=>({front:i>=2,x:(i%2?1:-1)*V.track/2,turn:0,spin:0}))
    });
  }
  pose(x,y,a,speed=0){
    Object.assign(this,advance(x-V.rear*Math.sin(a),y-V.rear*Math.cos(a),a,0,0),{speed});
  }
  step(input){
    const prev=this.speed, speed=abs(prev);
    this.elapsed+=dt;
    this.hit=Math.max(0,this.hit-dt);
    let accel, target;
    const gas=(input.up?1:0)-(input.down?1:0);
    if(this.cruise){
      ({accel,target}=autoControl(this));
      this.dir=1;
    }else{
      target=(this.slow?Math.atan(V.base/turnRadius):V.maxSteer)*((input.right?1:0)-(input.left?1:0));
      if(gas===0)this.lock=0;
      const friction=.22+.037*speed+.0036*speed*speed;
      this.delay=Math.max(0,this.delay-dt);
      if(input.brake||(input.up&&input.down)){
        accel=-Math.sign(prev)*Math.min(9.6,speed/dt);
        this.delay=0;
      }else if(gas&&gas!==this.lock){
        if(prev*gas<0){
          accel=gas*Math.min(8.2,speed/dt);
          if(speed<=8.2*dt)this.delay=.18;
        }else if(!this.delay){
          this.dir=gas;
          this.lock=0;
          const cap=gas>0?16.67:5.3;
          const drive=(gas>0?5.23:3.28)*(1-Math.pow(Math.min(1,speed/cap),3.3));
          const limitSpeed=gas>0?15/3.6:2.78;
          accel=gas*(this.slow?limit((limitSpeed-speed)*6.34,-5.4,3.781):drive-friction);
        }else accel=0;
      }else{
        const slowDown=this.slow&&speed>15/3.6?Math.max(.61+friction,Math.min(5.4,(speed-15/3.6)*6.34)):.61+friction;
        accel=-Math.sign(prev)*Math.min(speed/dt,slowDown);
      }
    }
    const max=Math.min(V.maxSteer,Math.atan(V.base*7.65/(prev*prev+.01)));
    const rate=this.cruise?2.05:this.slow?2.184:(target===0?2.08:1.67)/(1+speed*.051);
    this.steer=toward(this.steer,limit(target,-max,max),dt*rate);
    this.k=Math.tan(this.steer)/V.base;
    let v=prev+dt*accel;
    if(abs(v)<1e-7)v=0;
    this.braking=input.brake||accel*Math.sign(prev)<-1.9||this.hit>0;
    let distance=(v+prev)*dt*.5;
    const k=this.k, move=d=>advance(this.rx,this.ry,this.a,d,k);
    const blocked=p=>intersect(this.boxes,p.x,p.y,p.a);
    let p=move(distance);
    if(distance&&blocked(p)){
      let low=0,high=1;
      for(let j=0;j<13;j++){
        const middle=(low+high)*.5;
        if(blocked(move(distance*middle)))high=middle;else low=middle;
      }
      distance*=low;
      p=move(distance);
      if(this.hit===0)this.impacts++;
      this.hit=.48;
      this.braking=true;
      this.lock=Math.sign(v||prev);
      this.cruise=false;
      this.impactSpeed=prev;
      v=-Math.sign(prev)*Math.min(.43,.054*abs(prev));
    }
    this.angleRate=(p.a-this.a)/dt;
    this.accel+=(limit((v-prev)/dt,-15,15)-this.accel)*.086;
    this.lateral+=(v*v*k-this.lateral)*.085;
    this.speed=v;
    for(const wheel of this.wheels){
      const radiusScale=1-wheel.x*k;
      const lateral=wheel.front?V.base*k:0;
      wheel.turn=Math.atan2(lateral,radiusScale);
      wheel.spin-=distance*Math.hypot(radiusScale,lateral)/V.tire;
    }
    if(this.rx>0&&this.ry<0&&p.ry>=0)this.loops++;
    this.distance+=abs(distance);
    Object.assign(this,p);
  }
}
