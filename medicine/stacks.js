import {PI} from '../science/kit.js';
import {A,B,W,D,oriented,floor} from './frame.js';
import {rect,path} from './geometry.js';
import {shaft,stairSlot,liftSlot,switchback} from '../academic/corridors.js';
import {group} from '../academic/fabric.js';
export const stacks={
 A:{lift:{x:7.51,z:7.15,yaw:0,label:'医学院行政楼'},stair:{x:2.17,z:10.15,dir:-1}},
 B:{lift:{x:-39.84,z:10.76,yaw:0,label:'医学院西南楼'},stair:{x:-36.15,z:14.44,dir:-1}},
 C:{lift:{x:75.15,z:45.85,yaw:0,label:'医学院西北楼'},stair:{x:69.34,z:49.89,dir:-1}},
 D:{lift:{x:28.97,z:-26.42,yaw:0,label:'医学院教学楼'},stair:{x:33.47,z:-17.41,dir:-1}}
};
for(let s of Object.values(stacks))Object.assign(s.stair,{run:4.82,landing:1.82,width:1.714});
export function floors(b){
 return Array.from({length:b.n-b.lo+1},(_,i)=>floor(i+b.lo))
}
export function slabHoles(b,j){
 const s=stacks[b.t.key];
 const holes=b.hole?[path(b.hole,3.2,10).at(0)]:[];
 if(j<=b.n){
   holes.push(rect(...liftSlot(s.lift)));
   if(j>b.lo)holes.push(rect(...stairSlot(s.stair)))
 }
 if(b.t===D&&j===2)holes.push(rect(42.75,-25.25,54.51,-13.45));
 return holes
}
export function stairs(k,b,art){
 const s=stacks[b.t.key],ys=floors(b);
 shaft(k,s.lift,ys);
 const p=stairSlot(s.stair);
 group(k,'医学院 · '+b.t.label+'楼梯',p,ys[0],ys.at(-1)+3.17,39,()=>{
  switchback(k,s.stair,ys,b.lo?art:{...art,plate(f,x,y,z,w,h,text,...args){
    art.plate(f,x,y,z,w,h,text.replace(/(\d+)F/g,(_,number)=>Number(number)===1?'B1':(+number-1)+'F'),...args)
  }})
 });
}
function onX(f,x,width,door=null,open=1){return {u:f.byX(x),w:width,door,open}}
function onZ(f,z,width,door=null,open=1){return {u:f.byZ(z),w:width,door,open}}
export function openings(t,j,f){
 const i=f.i,slots=[];
 if(t===A){
  if(i===3){
   if(j===0)slots.push(onZ(f,21,2.686,'庭院东侧入口'));
   if(j===1)slots.push(onZ(f,30.4,3.45,'阅览大厅西门'));
   if(j===2||j===3)slots.push(onZ(f,12.4,2.86,j===2?'行政楼二楼环廊':'行政楼花园门'));
   if(j===6)slots.push(onZ(f,40.74,4.87))
  }
  if(i===0&&j===6)slots.push(onX(f,8.315,5.525));
  if(i===1&&j===0)slots.push(onZ(f,27.72,2.76,'行政楼东门'));
 }
 if(t===B){
  if(i===1){
   if(j===0)slots.push(onZ(f,21.75,2.56,'庭院西侧入口'));
   if(j===1)slots.push(onZ(f,40.66,3.23,'西南楼门厅'));
   if(j===2||j===3)slots.push(onZ(f,15.17,2.78,j===2?'西南楼二楼环廊':'西南楼花园门'));
   if(j===6)slots.push(onZ(f,46.41,4.73))
  }
  if(i===0&&(j===6||j===7))slots.push(onX(f,-41.995,9.015))
 }
 if(t===W){
  if(i===3&&(j===6||j===7))slots.push(onX(f,80.831,9.018));
  if(i===2){
   if(j===6)slots.push(onZ(f,22.63,4.98));
   if(j===2||j===3)slots.push(onZ(f,49.44,2.846,j===2?'西北楼二楼环廊':'西北楼花园门'))
  }
  if(i===1&&j===1)slots.push(onX(f,51.76,2.81,'西北楼北门'))
 }
 if(t===D){
  if(i===7){
   if(j===1)slots.push(onZ(f,-31.7,2.86,'教学楼西门'));
   if(j===2||j===3)slots.push(onZ(f,-18.22,2.98,j===2?'教学楼二楼环廊':'教学楼花园门'));
   if(j===6)slots.push(onZ(f,-48.144,4.71))
  }
  if(i===6&&j===6)slots.push(onX(f,32.599,5.438));
  if(i===6&&j===1)slots.push(onX(f,57.45,3.26,'教学楼南门'))
 }
 return slots.map(p=>({...p,l:p.u-.5*p.w,r:p.u+.5*p.w}))
}
