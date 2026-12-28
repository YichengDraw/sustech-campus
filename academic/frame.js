import {PI} from '../science/kit.js';
// The origin is grid C, line 9 of the middle humanities wing. Building axes and rooflines
// follow AS drawings 2Ca, 2Cb and the north-facing site plan.
const deg=v=>v*PI/180;
export const frame={x:184.177,z:-47.118,a:deg(-7.308104),name:'人文社会科学学院与办公楼'};
export const {x:X,z:Z,a:Turn}=frame,C=Math.cos(Turn),S=Math.sin(Turn);
export const project=(u,v)=>[X+C*u+S*v,Z-S*u+C*v];
export const inverse=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C];
export const G=.141; // first floor center elevation above the graded middle platform
export const F=(wing,i)=>G+wing.dy+4*(i-1);
export function axes(key,label,x,z,beta,dy,w,d=14.4){
 const a=deg(-beta),c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
 const q=(u,v)=>[(u-x)*c-(v-z)*s,(u-x)*s+(v-z)*c];
 const v=(u,y,t)=>[x+c*u+s*t,y,z-s*u+c*t];
 return {key,label,x,z,a,dy,w,d,p,q,v}
}
export const center=axes('B','人文社会科学学院 B 栋',0,0,0,0,40.5);
export const west=axes('A','人文社会科学学院西翼',-45.051165,26.994712,-37.5,2,38.4);
export const east=axes('C','人文社会科学学院东翼',55.942499,4.324206,42.5,-2,38.4);
export const admin=axes('O','办公楼',-71.342278,-81.897208,-39.014693,.9,70.356,47.177);
export const human=[west,center,east];
export const officeFloor=i=>[1.094,3.066,7.764,12.178][i];
export function oriented(K,t){
 const {a,v,p}=t;
 const box=(id,x,y,z,w,h,d,color,yaw=0,solid=false)=>K.box(id,...v(x,y,z),w,h,d,color,a+yaw,solid);
 const q={...K,t,root:K,
   world:(x,y,z)=>K.world(...v(x,y,z)),worldYaw:yaw=>K.worldYaw(a+yaw),
   axis:(x,z,u,w)=>K.axis(...p(x,z),...p(u,w)),
   box,
   block:(id,x,z,u,w,y,h,color,solid=false)=>box(id,(x+u)*.5,(y+h)*.5,(z+w)*.5,u-x,h-y,w-z,color,0,solid),
   collision:(x,y,z,w,h,d,yaw=0)=>K.collision(...v(x,y,z),w,h,d,a+yaw),
   ramp:(x,z,u,w,width,y,h)=>K.ramp(...p(x,z),...p(u,w),width,y,h),
   face:(id,A,B,C,D,...args)=>K.face(id,v(...A),v(...B),v(...C),v(...D),...args),
   beam:(id,A,B,...args)=>K.beam(id,v(...A),v(...B),...args),
   shape:(id,geo,pt,size,color,yaw=0,pitch=0,roll=0)=>K.shape(id,geo,v(...pt),size,color,yaw+a,pitch,roll),
   spawn:(name,A,B,...args)=>K.spawn(name,v(...A),v(...B),...args),
   seat:(x,y,z,angle,label)=>K.seat(...v(x,y,z),angle-a,label),
   interact:(pos,...args)=>K.interact(v(...pos),...args),
   zone:(name,x,z,d,fn)=>K.zone(name,...p(x,z),d,fn)
 };
 q.floor=(id,x,z,u,w,y,c,tw=1,th=tw,ux=x,uz=z)=>q.face(id,[x,y,w],[u,y,w],[u,y,z],[x,y,z],c,K.uv((u-x)/tw,(w-z)/th,ux/tw,-uz/th));
 q.Y=(x,z)=>K.Y(...p(x,z));
 return q
}
