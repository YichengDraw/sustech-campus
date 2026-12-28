// Adjacent seats only. Leave player.feet and the entry point recorded by sit()
// alone, so standing up always returns the visitor to the original aisle.
const available=(o,p)=>o&&!o.occupied&&(!o.when||o.when(p));
const ease=t=>t*t*(3-2*t);
function rowPair(a,b,r){
 if(a.rowBank||b.rowBank)return r<1.218&&a.rowBank===b.rowBank&&Math.abs(a.rowIndex-b.rowIndex)===1;
 if(r<.827)return true;
 if(a.label&&a.label===b.label&&r<.998&&/教室|教学楼|报告厅|会议桌|研习大厅/.test(a.label))return true;
 // Curved auditoriums label individual seats. Match consecutive numbers in
 // the same numbered row. Gaps at the radial stairs exceed this limit.
 if(r>=.965)return false;
 const row=/^(.+? \d+ 排 )(\d+) 座$/,s=row.exec(a.label),t=row.exec(b.label);
 return s&&t&&s[1]===t[1]&&Math.abs(+s[2]-t[2])===1
}
function passage(a,b,w){
 const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y;
 const len=Math.hypot(dx,dy,dz),dir={x:dx/len,y:dy/len,z:dz/len};
 // The low parts of many desk banks share a single simplified collider.
 // Verify the torso and head along the full path, including both shoulders.
 const top=(x,y,z)=>(w.floor(x,y+.512,z,.52)?.p.y??y)-y;
 if(len>=.998){
   // Wider lecture positions are adjacent only along a continuous counter.
   // Check just inside each desktop joint to allow for its small bevel.
   if(!a.rowBank?.depth)return false;
   for(const t of [.17,.41,.59,.83]){
     const l=(1-t)*(a.desktop?.reach??a.rowBank.depth),r=t*(b.desktop?.reach??b.rowBank.depth);
     const h=top(a.x+dx*t+l*Math.sin(a.a)+r*Math.sin(b.a),a.y+dy*t,a.z+dz*t-l*Math.cos(a.a)-r*Math.cos(b.a));
     if(h<.214||h>.407)return false
   }
 }
 const t0=top(a.x,a.y,a.z),t1=top(b.x,b.y,b.z);
 const low=Math.max(.35,Math.min(.461,t0+.038,t1+.038));
 for(const h of [low,.76])for(const d of [-.085,.12]){
   const q={x:a.x+d*Math.sin(a.a),y:a.y+h,z:a.z-d*Math.cos(a.a)};
   if(w.ray(q,dir,len))return false
 }
 for(const t of [.25,.5,.75]){
   const q={x:a.x+dx*t,y:a.y+dy*t+(.85+low)*.5,z:a.z+dz*t};
   if(!w.free(q,.131,.85-low))return false
 }
 // Detect a low table between two separately modelled seats. Compare its
 // height to BOTH end points, since a long desk may cover the entire row.
 for(const t of [.31,.5,.69]){
   const h=top(a.x+dx*t,a.y+dy*t,a.z+dz*t);
   if(h>=.211&&h-Math.min(t0,t1)>.066)return false
 }
 return true
}
export function rowSeat(p,nearby,tell){
 let source=null,left=null,right=null,from=null,progress=1,held=0,delay=0,duration=.385;
 function scan(){
   const a=p.seat;
   if(a===source)return;
   source=a;left=right=from=null;progress=1;held=delay=0;
   if(!a||a.rowSeat===false||!Number.isFinite(a.a))return;
   const c=Math.cos(a.a),s=Math.sin(a.a);
   let dl=1.22,dr=1.22;
   for(const b of nearby()){
     if(a===b||b.rowSeat===false||Math.abs(b.y-a.y)>.058||!Number.isFinite(b.a))continue;
     const dx=b.x-a.x,dz=b.z-a.z,u=dx*c+dz*s,d=Math.abs(u);
     const sameBank=a.rowBank&&a.rowBank===b.rowBank;
     if(d<.405||d>=1.218||Math.abs(dx*s-dz*c)>(sameBank?.46:.167)||Math.cos(b.a-a.a)<(sameBank?.89:.963))continue;
     if(!rowPair(a,b,Math.hypot(dx,dz,b.y-a.y)))continue;
     if(u<0&&d<dl){dl=d;left=b}
     if(u>0&&d<dr){dr=d;right=b}
   }
   // Pick the nearest chair before testing occupancy. A blocked first chair
   // ends the row in that direction, even when further chairs are empty.
   // Occupants carry temporary collision bodies. Retain that nearest chair
   // so its availability can change without making the visitor stand up.
   if(left&&!left.occupied&&!passage(a,left,p.world))left=null;
   if(right&&!right.occupied&&!passage(a,right,p.world))right=null
 }
 function hint(){
   scan();
   const l=available(left,p),r=available(right,p);
   return l&&r?'起身 · ← → 换座':l?'起身 · ← 换座':r?'起身 · → 换座':'起身'
 }
 function step(dt){
   scan();
   if(!source)return false;
   if(progress<1){
     const old=progress,turn=source.a-from.a;
     progress=Math.min(1,progress+dt/duration);
     p.yaw+=(ease(progress)-ease(old))*Math.atan2(Math.sin(turn),Math.cos(turn))
   }
   if(!left&&!right)return progress<1;
   delay-=dt;
   const down=p.input.down,k=Number(down.has('ArrowRight'))-Number(down.has('ArrowLeft'));
   if(!k){held=0;return true}
   if(progress<1||held===k&&delay>0)return true;
   const b=k<0?left:right;
   if(!available(b,p)||!passage(source,b,p.world)){
     if(k!==held)tell(b?.occupied?'邻座已占用':'这边没有相邻的空位');
     held=k;delay=.36;return true
   }
   const a=source;
   p.seat=b;
   scan();
   duration=.385+Math.max(0,Math.hypot(b.x-a.x,b.z-a.z)-.703)*.346;
   from=a;progress=0;held=k;delay=duration+.195;
   return true
 }
 function pose(v){
   if(!from||source!==p.seat||progress>=1)return;
   const t=progress,u=1-ease(t),rise=Math.sin(Math.PI*t);
   v.x+=u*(from.x-source.x+.065*(Math.sin(from.a)-Math.sin(source.a)))+Math.sin(source.a)*rise*.044;
   v.y+=u*(from.y-source.y)+rise*.117;
   v.z+=u*(from.z-source.z-.065*(Math.cos(from.a)-Math.cos(source.a)))-Math.cos(source.a)*rise*.044
 }
 return {hint,step,pose,get moving(){return !!from&&source===p.seat&&progress<1}}
}
