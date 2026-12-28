import {points} from './catalog.js';
import {roads,water} from './points.js';
const color='#daff87', RAD=Math.PI/180;
function path(pts) {
 const path=new Path2D();
 if(pts.length){path.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)path.lineTo(...pts[i]);}
 return path;
}
function lineSet(lines) {
 const set=new Path2D();
 for(const line of lines)set.addPath(path(line));
 return set;
}
export function mapLayer() {
 let roadLines, waterLines;
 const labels=[];
 const anchors=[100,238,1013,965,899,856,-448,595,458,397];
 let coords;
 function paint(canvas,point,theta,year,small) {
   if(!roadLines){
    roadLines=lineSet(roads);waterLines=lineSet(water);
    for (const i of anchors){const p=points.find(q=>q.key===i);if(p)labels.push(p);}
   }
   const box=canvas.getBoundingClientRect();
   if(!box.width||!box.height)return;
   const w=Math.round(box.width),h=Math.round(box.height),dpr=Math.min(devicePixelRatio||1,2);
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   }
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   const s=small?Math.min(w/185,h/137):Math.min((w-24)/1370,(h-30)/1850);
   const cx=small?point.x:108,cz=small?point.z:-335;
   const tx=w/2-cx*s,tz=h/2-cz*s;
   if(!small)coords={s,tx,tz,year};
   ctx.setTransform(dpr,0,0,dpr,0,0);
   ctx.fillStyle='#142c26';ctx.fillRect(0,0,w,h);
   ctx.save();ctx.translate(tx,tz);ctx.scale(s,s);
   ctx.lineCap=ctx.lineJoin='round';
   ctx.strokeStyle='#3c6668';ctx.fillStyle='#244948';
   ctx.lineWidth=(small?3:1.5)/s;
   ctx.fill(waterLines);ctx.stroke(waterLines);
   ctx.strokeStyle='#70877a';ctx.lineWidth=(small?2.2:1.15)/s;ctx.stroke(roadLines);
   ctx.fillStyle='#a3c4ae';
   ctx.beginPath();
   const radius=(small?1.8:1.18)/s;
   for(const p of points){
    if(p.date!==year||small&&(Math.abs(p.x-cx)>w/s*.6||Math.abs(p.z-cz)>h/s*.6))continue;
    ctx.moveTo(p.x+radius,p.z);ctx.arc(p.x,p.z,radius,0,Math.PI*2);
   }
   ctx.fill();ctx.restore();
   if(!small) {
     ctx.font='500 10px -apple-system, sans-serif';ctx.lineWidth=3;ctx.textBaseline='middle';ctx.strokeStyle='#13251ff0';ctx.fillStyle='#f0f4eb';
     const boxes=[];
     for(const p of labels){
       const name=p.name.replace('图书馆','').replace('前广场','');
       const size=ctx.measureText(name).width,x=Math.max(3,Math.min(w-size-3,p.x*s+tx-size/2)),z=p.z*s+tz-10;
       if(boxes.some(([l,t,r])=>l<x+size&&r>x&&Math.abs(t-z)<12))continue;
       ctx.strokeText(name,x,z);ctx.fillText(name,x,z);boxes.push([x,z,x+size]);
     }
   }
   const x=point.x*s+tx,z=point.z*s+tz;
   ctx.save();ctx.translate(x,z);ctx.rotate(theta*RAD);
   const rad=small?Math.min(w*.31,h*.55):22;
   const grad=ctx.createRadialGradient(0,0,3,0,0,rad);
   grad.addColorStop(0,'#daff87a8');grad.addColorStop(1,'#daff8708');
   ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,rad,-2.32,-.82);ctx.closePath();ctx.fill();
   ctx.fillStyle=color;ctx.strokeStyle='#071d17';ctx.lineWidth=1.5;
   ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(6,6);ctx.lineTo(0,3);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
   ctx.fillStyle='#dfeee3';ctx.font='600 9px -apple-system,sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('N',10,9);
   if(!small) {
     ctx.strokeStyle='#dfeee3';ctx.lineWidth=1;
     ctx.beginPath();ctx.moveTo(10,h-15);ctx.lineTo(10,h-11);ctx.lineTo(10+200*s,h-11);ctx.lineTo(10+200*s,h-15);ctx.stroke();
     ctx.fillText('200 m',15+200*s,h-17);
   }
 }
 function nearest(event,canvas) {
   if(!coords)return;
   const box=canvas.getBoundingClientRect(),{s,tx,tz,year}=coords;
   const x=(event.clientX-box.left-tx)/s,z=(event.clientY-box.top-tz)/s;
   let best,dist=25/s;
   for (const p of points)if(p.date===year) {
     const d=Math.hypot(p.x-x,p.z-z);if(d<dist){dist=d;best=p;}
   }
   return best;
 }
 return {paint,nearest};
}
