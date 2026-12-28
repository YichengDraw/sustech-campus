import {T,V,D,PI,TAU,spawn,clamp,relative,rng,standard,signal as U} from './base.js';
import {paintTexture} from './geom.js';
import {gameBall} from './sportsKit.js';

// Independent rubber panels, recessed seams and dimpled grip. The
// circumference is 69.1 cm and dry mass 430 g.
function polo(){
 return paintTexture('polo-grip',768,384,(c,w,h)=>{
  const rand=rng(41341);
  for(let j=-3;j<15;j++){
   c.beginPath();
   for(let dir=0;dir<2;dir++){
    for(let i=0;i<=160;i++){
     let v=dir?1-i/160:i/160;
     let x=(j+dir)*w/12+Math.sin(v*TAU-.4)*54+Math.cos(PI*v)*61;
     c.lineTo(x,h*v)
    }
   }
   c.closePath();c.fillStyle=['#ffda21','#ffdd17','#147bb7','#205ea7'][(j+12)%4];
   c.fill();c.lineWidth=1.83;c.strokeStyle='#583920';c.stroke();
   c.lineWidth=.61;c.strokeStyle='#ffffd6';c.stroke()
  }
  c.globalCompositeOperation='source-over';
  for(let i=0;i<65000;i++){
    let x=rand()*w,y=rand()*h;
    c.fillStyle='rgba(38,23,18,.24)';c.fillRect(x,y,.99,.95);
    c.fillStyle='rgba(255,254,222,.24)';c.fillRect(x,y+.97,.89,.89)
  }
  c.fillStyle='#202124';c.beginPath();c.arc(373,180,4.4,0,TAU);c.fill();
  c.fillStyle='#131e30';c.font='bold 15px Arial';c.fillText('5',371,202)
 })
}
function plank(group,l,a,u,v,top){
 let shape=new T.Shape();
 shape.moveTo(-.122,.21);shape.bezierCurveTo(-.158,.221,-.141,.115,-.133,.064);
 shape.lineTo(-.142,-.064);shape.bezierCurveTo(-.154,-.26,.154,-.26,.142,-.064);
 shape.lineTo(.133,.064);shape.bezierCurveTo(.141,.115,.158,.221,.122,.21);
 shape.quadraticCurveTo(0,.155,-.122,.21);
 for(let s of [-1,1]){
  let hole=new T.Path();hole.absellipse(.061*s,-.102,.041,.019,0,TAU,true,.048*s);shape.holes.push(hole)
 }
 const core=new T.Group();
 function slab(y,h,color,id){
  const g=new T.ExtrudeGeometry(shape,{depth:h-.003,curveSegments:16,bevelEnabled:true,bevelSegments:3,bevelSize:.0014,bevelThickness:.0015});
  g.rotateX(-PI*.5);g.translate(0,y+.0015,0);
  let mat=standard('eva-'+id,color,.732,.028,{normalMap:D.tex.concreteN,normalScale:new T.Vector2(.228,.228)});
  const m=new T.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;core.add(m)
 }
 slab(-.0195,.013,0x10629a,1);slab(-.0065,.008,0xe6eed9,2);slab(.0015,.018,0x17adbd,3);
 group.add(core);
 const pos=l(u,v,top+.027);
 core.position.set(...pos);core.rotation.y=a+.052;
 const o={pos,yaw:a+.052,size:[.287,.039,.422],mass:.232,bounce:.23,friction:.66,mesh:core,drag:.25,game:'kickboard',sport:'kickboard',floatable:true,name:'游泳浮板',label:'拿起游泳浮板'};
 D.toys.push(o);return o
}
export function training(group,f,top){
 const {x,z,y,a,W,l}=f,R=.5*W,u=-10.18;
 const ball=gameBall(group,{key:'waterpolo',radius:.11,mass:.43,bounce:.59,drag:.108,tex:polo},l(u,-R-.753,top+.116),
 {floatable:true,sport:'waterpolo',label:'拿起水球',name:'水球',hint:'瞄准水面按 E，或按住鼠标蓄力投球'});
 const board=plank(group,l,a,u+.571,-R-.874,top);
 D.pool.equipment=[ball,board];
 spawn('风雨操场 · 水球训练',...l(u,-R-2.031,top+1.651),...ball.pos,'运动',{aliases:['水球','浮板','游泳训练','浮力'],desc:'对准水球或浮板按 E 拿起，朝泳池再按 E 投出。游到旁边可以捡回，按 C 潜水，空格浮起。'})
}

