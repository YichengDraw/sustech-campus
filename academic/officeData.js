import {admin,officeFloor as H,axes} from './frame.js';
import {PI} from '../science/kit.js';
import {stairSlot,liftSlot} from './corridors.js';
export const W=admin.w,D=admin.d,[Y0,Y1,Y2,Y3]=[H(0),H(1),H(2),H(3)];
export const levels=[Y1,Y2,Y3],bridge=[52.401,57.887],court=[18.155,18.178,52.231,29.087],eastCourt=[58.033,18.178,69.874,29.087];
export const front=39.555,entrance=[25.754,53.478],southWest=[0,29.112,17.873,D],southEast=[26.069,29.112,W,D];
export const northwest=[0,0,35.571,18.131],northeast=[43.671,0,W,18.131];
export function subframe(key,x,z,angle,w,d){
 return axes(key,key,...admin.p(x,z),angle-admin.a*180/PI,0,w,d)
}
export const offices={
 west:{f:subframe('办公楼北楼梯',18.856,3.689,-90,3.2,6.086),a:{x:0,z:0,dir:1,width:1.602,run:4.236,landing:1.672},n:3},
 east:{f:admin,a:{x:52.852,z:7.171,dir:-1,width:1.53,run:4.219,landing:1.688},n:3},
 south:{f:subframe('办公楼南楼梯',8.443,43.485,90,3.2,6.08),a:{x:0,z:0,dir:1,width:1.601,run:4.226,landing:1.634},n:2}
};
for(let s of Object.values(offices)){
 const [a,b,c,d]=stairSlot(s.a),[x,z]=admin.q(...s.f.p(a,b)),[u,v]=admin.q(...s.f.p(c,d));
 s.slot=[Math.min(x,u),Math.min(z,v),Math.max(x,u),Math.max(z,v)]
}
export const shaftO={x:14.711,z:1.912,w:2.864,d:2.767,yaw:0,label:'办公楼'},well=liftSlot(shaftO);
export const R101=subframe('办公楼 101 会议室',49.122,.161,90,12.796,19.045);
export const R201=subframe('办公楼 201 会议室',.173,29.313,0,13.694,12.057);
export const R209=subframe('办公楼 209 会议室',30.798,7.476,-90,7.312,13.362);
