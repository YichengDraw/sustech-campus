// One vertical glazing light, in mm and microlitres (1 µL = 1 mm³).
// Contact-angle hysteresis follows a Furmidge balance, with empirical glass
// properties rather than site measurements. Water reaching a bar leaves this pane.
const g=9.80665, sigma=.072, rho=998, pitch=17.4;
const cos=x=>Math.cos(x*Math.PI/180);
const retain=2e6*sigma*(cos(38)-cos(65))/(rho*g); // µL per mm of base radius
const capHeight=.535; // tan(theta/2)
export const footprint=(v,h=capHeight)=>Math.cbrt(6*v/(Math.PI*h*(3+h*h)));
const fit=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
export function flux(plane,mm,wx,wz){
 const cross=wx*plane.u+wz*plane.v;
 const inward=-(plane.nx*wx+plane.nz*wz),incidence=inward/(5.6+.019*mm);
 if(mm<=0||incidence<=0)return [0,0,0];
 const {height:h,width:w,lip,cover,head,efficiency}=plane;
 // A rain ray that would have hit the head casing before the pane is rejected.
 const shade=fit(Math.max(lip/incidence,cover/incidence-head,0),0,h);
 let wind=incidence*efficiency;
 if(plane.court){
   // Top of the opposite gallery screens the lower part of the light well.
   wind*=fit((plane.top+13.3/incidence-13.85)/3.8,0,1)
 }
 const area=(h-shade)*w; // mm²
 return [area*mm*wind/3600,shade,cross]
}
export class RainPane{
 constructor(width,height,key){
  this.width=width;this.height=height;this.key=key>>>0||41;
  this.cols=Math.ceil(width/pitch);this.rows=Math.ceil(height/pitch);
  const n=this.rows*this.cols;
  this.pinned=new Array(n).fill(null);this.micro=new Array(n).fill(null);this.free=[];this.damp=new Array(n).fill(null);
  this.busy=new Int32Array(n);this.mobile=0;
  this.wet=0;this.next=0;this.wait=.4-((key*8311)>>>0)%347*.001;
  this.age=0;this.carry=0;
  this.input=0;this.runoff=0;this.lost=0;this.time=0;this.merges=0;this.started=0
 }
 rand(){
  let x=this.key;
  x^=x<<13;x^=x>>>17;x^=x<<5;
  this.key=x>>>0;return this.key/4294967296
 }
 pin(i,v,x,y){
  let d=this.pinned[i];
  if(d){
    // A cell also acts as a sub-pixel capillary catchment. New liquid
    // grows the pinned contact patch without sliding it across the glass.
    d.v+=v;d.r=footprint(d.v,d.cap);this.merges++
  }else{
    const u=this.rand(),cap=capHeight*(.81+.29*this.rand());
    this.pinned[i]=d={x,y,v,r:footprint(v,cap),grip:.77+.49*u,cap,seed:this.rand()};
    this.wet++
  }
  if(d.v>d.r*d.grip*retain){
   this.pinned[i]=null;this.wet--;this.started++;
   d.speed=0;d.vx=0;d.age=0;d.row=i;d.link=-1;
   this.free.push(d)
  }
 }
 feed(q,shade){
  if(q<=0)return;
  this.input+=q;this.carry+=q;
  if(!this.next)this.next=.48+7.24*this.rand()**2;
  while(this.carry>=this.next){
    const v=this.next;this.carry-=v;
    const x=this.rand()*this.width,y=this.rand()*(this.height-shade);
    const i=(x/pitch|0)+this.cols*(y/pitch|0);
    let mist=0;
    if(!this.micro[i]&&v>.83&&this.rand()<.55){
     mist=v*(.013+.056*this.rand());
     const a=6.283185*this.rand(),r=4.7+7.1*this.rand(),cap=.47+.12*this.rand();
     const u=x+r*Math.cos(a),b=y+r*Math.sin(a);
     if(u<0||u>this.width||b<0||b>this.height)this.runoff+=mist;
     else this.micro[i]={x:u,y:b,v:mist,r:footprint(mist,cap),cap,seed:this.rand()}
    }
    this.pin(i,v-mist,x,y);
    this.next=.48+7.24*this.rand()**2
  }
 }
 evaporate(dt,sun){
  // Diffusion-limited evaporation is approximated as proportional to contact radius.
  const a=dt*(.008+.021*sun);
  if(!a)return;
  const {pinned,damp}=this;
  for(let i=0;i<pinned.length;i++){
   let d=pinned[i];
   if(d){
    let v=d.v-a*d.r;
    if(v<.056){this.lost+=d.v;this.wet--;pinned[i]=null}
    else{this.lost+=d.v-v;d.v=v;d.r=footprint(v,d.cap)}
   }
   let tiny=this.micro[i];
   if(tiny){
    let v=tiny.v-a*tiny.r;
    if(v<.006){this.lost+=tiny.v;this.micro[i]=null}
    else{this.lost+=tiny.v-v;tiny.v=v;tiny.r=footprint(v,tiny.cap)}
   }
   let f=damp[i];
   if(f){
    const amount=Math.min(f.v,a*(.84+.051*(f.top-f.bottom)));
    f.v-=amount;this.lost+=amount;
    if(f.v<=0)damp[i]=null
   }
  }
 }
 pickup(d,x,y,lo,hi){
  const col=x/pitch|0,row=y/pitch|0,cols=this.cols;
  const l=Math.max(0,col-1),r=Math.min(cols-1,col+1);
  let a=Math.max(0,row-1)*cols,b=Math.min(this.rows-1,(hi/pitch|0)+1)*cols;
  for(;a<=b;a+=cols)for(let p=a+l;p<=a+r;p++){
   const v=this.pinned[p];
   if(v&&Math.abs(v.x-x)<d.r+v.r&&v.y>=lo-d.r-v.r&&v.y<=hi+d.r+v.r){
    this.pinned[p]=null;this.wet--;
    d.speed*=d.v/(d.v+v.v);d.v+=v.v;d.r=footprint(d.v,d.cap);this.merges++
   }
   const tiny=this.micro[p];
   if(tiny&&Math.abs(tiny.x-x)<d.r+tiny.r&&tiny.y>=lo-d.r&&tiny.y<=hi+d.r){
    this.micro[p]=null;d.v+=tiny.v;d.r=footprint(d.v,d.cap);this.merges++
   }
   // Longitudinal footprint also sweeps up a pre-existing wet streak.
   const f=this.damp[p];
   if(f&&f.source!==d.seed&&p!==d.row&&f.bottom<hi+d.r&&f.top>lo-d.r&&Math.abs(f.x-x)<d.r+1.1){
    this.damp[p]=null;d.v+=f.v;d.r=footprint(d.v,d.cap);this.merges++
   }
   // Moving fronts collide with fronts already integrated in this substep.
   for(let j=this.busy[p]-1;j>=0;){
    const c=this.free[j];
    if(Math.abs(c.y-y)<1.38*(c.r+d.r)&&Math.abs(c.x-x)<.91*(c.r+d.r)){
     const w=d.v/(d.v+c.v);c.speed+=w*(d.speed-c.speed);c.vx+=w*(d.vx-c.vx);
     c.v+=d.v;c.r=footprint(c.v,c.cap);this.merges++;return false
    }
    j=c.link
   }
  }
  return true
 }
 move(h,wind){
  const {free,cols}=this;
  if(!free.length)return;
  this.busy.fill(0);
  let n=0;
  for(let j=0;j<free.length;j++){
   const d=free[j];
   d.age+=h;
   const drag=19+15/d.r,decay=Math.exp(-h*drag);
   const pin=retain*d.r*d.grip*(d.speed<16?.87:.56);
   const accel=g*1000*(1-pin/d.v);
   const speed=Math.max(0,d.speed*decay+accel/drag*(1-decay));
   const dy=.5*(speed+d.speed)*h;d.speed=speed;
   if(d.age>.04&&speed<1.3){
    let i=(d.x/pitch|0)+cols*(d.y/pitch|0);
    this.pin(i,d.v,d.x,d.y);continue
   }
   const drift=.0085*wind+.052*Math.sin(d.seed*16+d.y*.037)+.027*Math.sin(.081*d.y);
   d.vx+=(speed*drift-d.vx)*(1-decay);
   const y=d.y-dy,x=d.x+h*d.vx;
   if(y<=0||x<=0||x>=this.width){this.runoff+=d.v;continue}
   if(!this.pickup(d,x,y,y,d.y))continue;
   // Leave a thin path, funded by the moving drop's own volume.
   const left=Math.min(.19*d.v,.0126*dy*d.r);
   const i=(x/pitch|0)+cols*(y/pitch|0);
   if(left>.000001){
    let f=this.damp[i];
    if(!f)this.damp[i]=f={x,bottom:y,top:d.y,v:0};
    f.x+=(x-f.x)*left/(f.v+left);f.bottom=Math.min(f.bottom,y);f.top=Math.max(f.top,d.y);
    f.source=d.seed;f.v+=left;d.v-=left;d.r=footprint(d.v,d.cap)
   }
   d.x=x;d.y=y;d.row=i;
   d.link=this.busy[i]-1;free[n]=d;this.busy[i]=++n
  }
  free.length=n;this.mobile=n
 }
 step(dt,feed,shade,cross,sun){
  this.time+=dt;
  this.feed(feed*dt,shade);
  this.wait-=dt;this.age+=dt;
  if(this.wait<=0){this.evaporate(this.age,sun);this.wait=.4;this.age=0}
  if(this.free.length){
   const steps=Math.max(1,Math.ceil(dt*60-1e-6));
   for(let j=0;j<steps;j++)this.move(dt/steps,cross)
  }
 }
 stats(){
  let still=0,mobile=0,paths=0,speed=0;
  for(let d of this.pinned)if(d)still+=d.v;
  for(let d of this.micro)if(d)still+=d.v;
  for(let d of this.damp)if(d)paths+=d.v;
  for(let d of this.free){mobile+=d.v;speed=Math.max(speed,d.speed)}
  const {input,runoff,carry,lost,wet,started,merges}=this;
  return {input,runoff,still,mobile,paths,carry,lost,wet,started,merges,sliding:this.free.length,speed,
    balance:input-runoff-still-mobile-paths-carry-lost}
 }
}
