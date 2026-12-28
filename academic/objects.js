import {PI,TAU} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
export function objects(k,art){
 const {T,out,world,worldYaw}=k;
 const loose=out.loose=new T.Group(),toys=out.toys=[];loose.name='人文社科 · 书籍和会议用品';
 const retire=k.materials.dispose;k.materials.dispose=()=>{
   retire();
   const g=new Set();
   loose.traverse(o=>{if(o.geometry)g.add(o.geometry);if(o.isInstancedMesh)o.dispose()});g.forEach(s=>s.dispose())
 };
 function pickup(p,yaw,parts,fill){
   const mesh=new T.Group(),pos=world(...p),a=worldYaw(yaw);
   mesh.position.fromArray(pos);mesh.rotation.y=a;mesh.name=parts.name;loose.add(mesh);
   k.under(mesh,fill);toys.push({mesh,pos,yaw:a,...parts})
 }
 function book(m,x,y,z,yaw,title,color,line='人文讲堂'){
   const uv=k.materials.sticker('reading-'+title,182,249,(c,w,h)=>{
     c.fillStyle=color;c.fillRect(0,0,w,h);
     const txt=art.letters;
     txt(c,line,w*.5,h*.157,13,w*.8,CN,'#fcf0df',535);
     c.strokeStyle='#c8ab7d';c.lineWidth=1;c.strokeRect(9,9,w-18,h-18);
     txt(c,title,w*.5,h*.34,31,w*.772,Song,'#fff0d3',686);
     for(let r=0;r<6;r++){c.beginPath();c.arc(w*.5,h*.64,21+r*4,0,TAU);c.stroke()}
     txt(c,'南方科技大学',w*.5,h*.899,11,w*.8,CN,'#e8c895',570)
   });
   const col=parseInt(color.slice(1),16);
   const w=.206,d=.284,h=.0265;
   pickup(m.t?m.t.v(x,y+h*.5+.002,z):[x,y+h*.5+.002,z],yaw+(m.t?.a??0),
     {size:[w,h,d],name:'讲义',label:'拿起《'+title+'》',radius:.126,mass:.435,friction:.736,bounce:.052,drag:.177},()=>{
       k.box('inside',0,0,0,w-.005,h-.0046,d-.003,0xf2eddc);
       for(let s of [-1,1])k.box('inside',0,s*(h*.5-.00091),0,w,.0021,d,col);
       k.box('inside',-w*.49,0,0,.006,h,d,col);
       k.face('sign',[-w/2,.0138,d/2],[w/2,.0138,d/2],[w/2,.0138,-d/2],[-w/2,.0138,-d/2],0xffffff,uv)
     })
 }
 function tumbler(m,x,y,z,col=0xc5bbac){
   const h=.165,r=.042;
   pickup(m.t?m.t.v(x,y+h*.5+.002,z):[x,y+h*.5+.002,z],m.t?.a??0,
    {cylinder:[h,r],size:[r*2,h,r*2],name:'保温杯',label:'拿起保温杯',radius:r,mass:.29,friction:.572,bounce:.113,drag:.096},()=>{
      k.beam('trim',[0,-h*.5,0],[0,h*.312,0],r,col,.967,24);
      k.beam('inside',[0,h*.303,0],[0,h*.348,0],r*.967,0x303234,1,24);
      k.beam('trim',[0,h*.34,0],[0,h*.5,0],r*.995,col,.966,24);
      k.beam('seatBase',[0,h*.492,0],[0,h*.5+.001,0],.026,0x242629,.953,20)
    })
 }
 return {book,tumbler}
}
