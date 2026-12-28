import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';
function title(c,x,y,text,n,col,max,align='left'){
 c.font='600 '+n+'px '+CN;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(text,x,y,max)
}
export function objects(k){
 const {out,world,worldYaw,under,T,box,face}=k;
 const loose=out.loose=new T.Group(),toys=out.toys=[];
 loose.name='工学院 · 可拿取物品';
 const old=k.materials.dispose;
 k.materials.dispose=()=>{
   old();
   const geometries=new Set();
   loose.traverse(m=>{
     if(m.geometry)geometries.add(m.geometry);
     if(m.isInstancedMesh)m.dispose()
   });
   for(const g of geometries)g.dispose()
 };
 function item(x,y,z,a,size,config,fn){
   const pos=world(x,y+.003+size[1]/2,z),yaw=worldYaw(a);
   const mesh=new T.Group();mesh.name=config.name;
   mesh.position.fromArray(pos);mesh.rotation.y=yaw;loose.add(mesh);
   under(mesh,fn);
   toys.push({...config,mesh,pos,yaw,size})
 }
 // The paper sleeve and the lid are revolved around a vertical axis.
 function vessel(y,h,r0,r1,col,material='inside',label=null){
   const count=28,P=(r,t,v)=>[r*Math.sin(t),v,r*Math.cos(t)];
   for(let i=0;i<count;i++){
     const a=TAU*i/count,b=TAU*(i+1)/count,u=i/count,v=(i+1)/count;
     const p=P(r0,a,y),q=P(r0,b,y),r=P(r1,b,y+h),s=P(r1,a,y+h);
     if(label){
       const [u0,v0,u1,,,v1]=label;
       const x0=u0+(u1-u0)*u,x1=u0+(u1-u0)*v;
       face('sign',p,q,r,s,col,[x0,v0,x1,v0,x1,v1,x0,v1])
     }else face(material,p,q,r,s,col);
     if(!label){
       face(material,[0,y+h,0],s,r,r,col);
       face(material,[0,y,0],q,p,p,col)
     }
   }
 }
 const wrap=k.materials.sticker('咖啡杯纸套',392,127,(c,w,h)=>{
   c.fillStyle='#183f94';c.fillRect(0,0,w,h);
   for(let i of [.25,.75]){
     title(c,i*w,48,'COFFEE',27,'#f2f4ff',138,'center');
     title(c,i*w,91,'瑞幸咖啡',18,'#f2f4ff',114,'center')
   }
 });
 function cup(x,y,z,a=0){
   const h=.154,r=.047;
   item(x,y,z,a,[r*2,h,r*2],{
     name:'咖啡杯',label:'拿起咖啡杯',radius:r,cylinder:[h,r],mass:.36,friction:.59,bounce:.059,drag:.175
   },()=>{
     vessel(-.077,.135,.032,.045,0xf1eee9);
     vessel(-.068,.116,.0332,.04445,0xffffff,'sign',wrap);
     vessel(.057,.009,.048,.048,0xf2efe9);
     vessel(.066,.008,.044,.042,0xd8d4cb);
     vessel(.074,.003,.041,.041,0xe8e5dd);
     box('inside',0,.0774,-.032,.014,.001,.005,0x3a3739)
   })
 }
 function book(x,y,z,a,text,col,sub){
   const cover=k.materials.sticker('讲义 '+text,216,294,(c,w,h)=>{
     c.fillStyle=col;c.fillRect(0,0,w,h);
     title(c,15,22,'南方科技大学    工学院',11,'#e9efdf',188);
     c.fillStyle='#dfb263';c.fillRect(16,39,w-32,2);
     title(c,16,73,text,25,'#fffaef',184);
     title(c,16,109,sub,14,'#c4e6dd',184);
     for(let j=0;j<12;j++){
       c.lineWidth=1.2;c.strokeStyle='rgba(254,234,184,.72)';c.beginPath();
       c.moveTo(16,254-j*2.61);c.bezierCurveTo(32,141+j*7,141,271-j*6,202,164+j*4.5);c.stroke()
     }
     title(c,17,274,'研讨资料',11,'#fbf3d9',159)
   });
   const w=.208,h=.027,d=.282;
   const tint=parseInt(col.slice(1),16);
   item(x,y,z,a,[w,h,d],{name:'讲义',label:'拿起《'+text+'》',radius:.126,mass:.451,friction:.753,bounce:.052,drag:.182},()=>{
     for(let j of [-1,1])box('inside',0,j*(h*.5-.001),0,w,.002,d,tint);
     box('inside',-.101,0,0,.007,h,d,tint);
     box('inside',.001,0,0,w-.008,h-.0036,d-.003,0xf3f1e6);
     box('inside',-.104,.002,-.019,.001,.006,.159,0xe5d0af);
     const H=h*.5+.0007;
     face('sign',[-w/2,H,d/2],[w/2,H,d/2],[w/2,H,-d/2],[-w/2,H,-d/2],0xffffff,cover)
   })
 }
 return {cup,book}
}
