// Local metres. Twelve fixed attachments at the rim, nine suspended courses.
// Distances use XPBD compliance (Macklin, Müller and Chentanez, 2016).
const count=12,rows=10,total=count*rows,fixed=3*count,L=3*total;
const down=[0,.048,.098,.144,.194,.246,.294,.344,.389,.429];
const spread=[.2286,.206,.183,.16,.143,.132,.119,.107,.099,.096];
const rest=new Float64Array(L),pairs=[];
for(let j=0;j<rows;j++)for(let i=0;i<count;i++){
 let t=Math.PI/6*(i+(j%2)*.5);
 rest.set([Math.cos(t)*spread[j],-down[j],Math.sin(t)*spread[j]],(i+count*j)*3)
}
function join(i,j,u,v,k){
 const a=(i+j*count)*3,b=((u+count)%count+v*count)*3;
 const l=Math.hypot(rest[a]-rest[b],rest[a+1]-rest[b+1],rest[a+2]-rest[b+2]);
 pairs.push({a,b,l,k})
}
for(let j=0;j<rows-1;j++)for(let i=0;i<count;i++){
 join(i,j,i,j+1,3800);join(i,j,i+(j%2?1:-1),j+1,3800)
}
const physical=pairs.length;
for(let j=1;j<rows;j++)for(let i=0;i<count;i++){
 // Bending at the first courses prevents inversion above the backboard.
 join(i,j,i+1,j,j<3?67:8);
 if(j>1)join(i,j,i,j-2,j<4?220:10);
 if(i<6)join(i,j,i+6,j,j<3?85:1.3)
}
const n=pairs.length,anchors=Int16Array.from(pairs,e=>e.a),tips=Int16Array.from(pairs,e=>e.b);
const length=Float64Array.from(pairs,e=>e.l),stiff=Float64Array.from(pairs,e=>e.k);
export const pattern={rest,anchors,tips,physical,rows,count};
const mg=.082/((rows-1)*count);
export function knit(){
 const x=rest.slice(),prev=rest.slice(),lambda=new Float64Array(n),comp=new Float64Array(n);
 const before=new Float64Array(L);
 let pace=0,settle=0,last=0;
 function stretch(h,j){
   const a=anchors[j],b=tips[j],ax=x[a]-x[b],ay=x[a+1]-x[b+1],az=x[a+2]-x[b+2];
   const len=Math.sqrt(ax*ax+ay*ay+az*az)+1e-11;
   const u=a<fixed?0:1,v=b<fixed?0:1;
   let dl=(length[j]-len-comp[j]*lambda[j])/(u+v+comp[j]);
   if(j<physical)dl=Math.min(.018*length[j],dl);
   lambda[j]+=dl;
   const l=dl/len,m=u*l,d=v*l;
   x[a]+=ax*m;x[a+1]+=ay*m;x[a+2]+=az*m;
   x[b]-=ax*d;x[b+1]-=ay*d;x[b+2]-=az*d
 }
 // Most contacts lie between knots. Project the closest point on each
 // diagonal, then share the correction between the ends and the ball.
 function contact(ball,h,rx,ry,rz,inv,impulse){
   const radius=ball.radius+.00232;
   for(let j=0;j<physical;j++){
    let a=anchors[j],b=tips[j],sx=x[a]-rx,sy=x[a+1]-ry,sz=x[a+2]-rz;
    if(sy>radius+.126||sy< -radius-.126)continue;
    let ex=x[b]-x[a],ey=x[b+1]-x[a+1],ez=x[b+2]-x[a+2];
    let t=Math.max(0,Math.min(1,-(sx*ex+sy*ey+sz*ez)/(ex*ex+ey*ey+ez*ez+1e-10)));
    let cx=sx+t*ex,cy=sy+t*ey,cz=sz+t*ez,d2=cx*cx+cy*cy+cz*cz;
    if(d2>=radius*radius)continue;
    const u=a<fixed?0:1-t,v=t;
    let dist=Math.sqrt(d2)+1e-8,nn=(radius-dist)/(inv+u*u+v*v+(a<fixed?.249:.026));
    cx/=dist;cy/=dist;cz/=dist;
    const bx=ball.tx+radius*(ball.wy*cz-ball.wz*cy),by=ball.ty+radius*(ball.wz*cx-ball.wx*cz),bz=ball.tz+radius*(ball.wx*cy-ball.wy*cx);
    let dx=bx*h-(x[a]-before[a])*u-(x[b]-before[b])*v;
    let dy=by*h-(x[a+1]-before[a+1])*u-(x[b+1]-before[b+1])*v;
    let dz=bz*h-(x[a+2]-before[a+2])*u-(x[b+2]-before[b+2])*v;
    const dot=cx*dx+cy*dy+cz*dz;dx-=cx*dot;dy-=cy*dot;dz-=cz*dot;
    const fric=Math.min(.69,.32*nn/(Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-10));
    let gx=nn*cx+fric*dx,gy=nn*cy+fric*dy,gz=nn*cz+fric*dz;
    x[a]+=gx*u;x[a+1]+=gy*u;x[a+2]+=gz*u;
    x[b]+=gx*v;x[b+1]+=gy*v;x[b+2]+=gz*v;
    rx-=gx*inv;ry-=gy*inv;rz-=gz*inv;
    const scale=mg/h;
    impulse[0]-=gx*scale;impulse[1]-=gy*scale;impulse[2]-=gz*scale;
    const torque=scale*dist;
    impulse[3]-=(cy*gz-cz*gy)*torque;impulse[4]-=(cz*gx-cx*gz)*torque;impulse[5]-=(cx*gy-cy*gx)*torque;
    impulse[6]++
   }
 }
 const reaction=new Float64Array(10);
 function tick(dt,ball,wx=0,wz=0){
  const steps=Math.max(1,Math.ceil(dt*480-1e-8)),h=dt/steps;
  if(!dt)return reaction.fill(0);
  if(h!==pace){
   pace=h;for(let j=0;j<n;j++)comp[j]=mg/(stiff[j]*h*h)
  }
  const decay=Math.exp(-3.15*h),inv=ball?mg/ball.mass:0,F=h*h;
  reaction.fill(0);
  for(let it=0;it<steps;it++){
   let cx=0,cy=0,cz=0;
   if(ball){
    const q=(it+1)/steps;
    cx=ball.x+(q-1)*dt*ball.tx+reaction[7];
    cy=ball.y+(q-1)*dt*ball.ty+reaction[8];
    cz=ball.z+(q-1)*dt*ball.tz+reaction[9]
   }
   before.set(x);lambda.fill(0);
   for(let j=fixed;j<L;j+=3){
     let row=Math.floor(j/fixed),flex=row<3?365:row<5?96:28;
     let u=(x[j]-prev[j])*decay,v=(x[j+1]-prev[j+1])*decay,w=(x[j+2]-prev[j+2])*decay;
     x[j]+=u+F*(wx+(rest[j]-x[j])*flex);
     x[j+1]+=v+F*(-9.81+(rest[j+1]-x[j+1])*flex);
     x[j+2]+=w+F*(wz+(rest[j+2]-x[j+2])*flex)
   }
   for(let k=0;k<(ball?11:4);k++){
    if(k&1)for(let j=n-1;j>=0;j--)stretch(h,j);
    else for(let j=0;j<n;j++)stretch(h,j);
    if(ball){
     let h0=reaction[0],h1=reaction[1],h2=reaction[2];
     contact(ball,h,cx,cy,cz,inv,reaction);
     cx+=(reaction[0]-h0)*h/ball.mass;cy+=(reaction[1]-h1)*h/ball.mass;cz+=(reaction[2]-h2)*h/ball.mass
    }
   }
   if(ball){
    for(let a=0;a<3;a++)reaction[7+a]+=reaction[a]*h/ball.mass
   }
   prev.set(before);
  }
  last=0;
  for(let i=fixed;i<L;i++)last=Math.max(last,Math.abs(x[i]-prev[i]));
  settle=last<.000227&&reaction[6]===0?settle+dt:0;
  return reaction
 }
 return {x,tick,get idle(){return settle>.385},get speed(){return last/pace}}
}
