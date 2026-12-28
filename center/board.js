// Annotation is independent of the lesson. The projector can advance while
// the visitor's own writing stays on the board, just as with a pen overlay.
import * as T from 'three';
import {V} from '../src/base.js';
const PX=1536,PY=768,W=3.122,H=1.551,centreY=11.6985;
const inkList=[
 ['蓝色白板笔',0x24509e,'#174995',1.310],
 ['黑色白板笔',0x23303c,'#1c2733',.986],
 ['红色白板笔',0xa93e2c,'#ac382a',.664],
 ['板擦',0x33494c,null,.274]
];
const axis=V(1,0,0),up=V(0,1,0);
function stamp(k,f,name,color,eraser,offset){
 const root=new T.Group();
 root.name=name;k.getZone().add(root);
 const tilt=V(Math.sin(f.a)*-1,0,-Math.cos(f.a));
 const normal=V(Math.cos(f.a),0,-Math.sin(f.a));
 const cuboid=(x,y,z,w,h,d,c,m)=>k.box([x+point.x,z+point.z],y+point.y,w,h,d,c,m);
 const point=V().fromArray(f.pt(.774,eraser?10.904:10.894,4.426-offset));
 const dock=eraser?new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(tilt,up,normal)):
  new T.Quaternion().setFromUnitVectors(up,tilt);
 const attach=new T.Group();root.add(attach);attach.position.copy(point);
 const binding=k.bind(attach,()=>{
  if(eraser){
   cuboid(0,0,.011,.136,.061,.021,0x262526,'textile');
   cuboid(0,0,.029,.133,.063,.014,color,'read');
   cuboid(0,0,.041,.118,.056,.013,0x989c98,'textile');
   for(const x of [-.031,0,.031])cuboid(x,0,.048,.004,.044,.004,0xd0d0cc,'alum');
  }else{
   const rod=(y,r,h,c,m='read')=>k.cyl([point.x,point.z],point.y+y,r,h,c,m,false,false,'disc');
   rod(.004,.0027,.008,color);
   rod(.008,.0044,.006,0x333330,'rubber');
   rod(.013,.0069,.008,0xc1bba8,'alum');
   rod(.022,.0081,.018,color);
   rod(.076,.009,.097,0xf1f1e3);
   rod(.039,.0093,.003,color);
   rod(.109,.0094,.006,color);
   rod(.139,.0098,.036,color);
   rod(.155,.0093,.006,0xcdcdbf);
   cuboid(0,.133,.010,.004,.036,.003,color,'read');
  }
 });
 // Compute the local transform relative to its initial, unrotated binding.
 function park(){
  attach.position.copy(point);attach.quaternion.copy(dock);
  if(eraser){
   attach.quaternion.multiply(new T.Quaternion().setFromAxisAngle(axis,-Math.PI/2));
   attach.position.y=10.884;
  }else attach.position.addScaledVector(tilt,-.077);
  binding.dirty=true;
 }
 park();
 return {name,attach,binding,park,point,ink:!eraser};
}
function scratch(){
 const c=document.createElement('canvas');
 c.width=PX;c.height=PY;
 return c.getContext('2d');
}
export function writeOnBoard(k,f,q,texture){
 if(k.rawBake)return null;
 const canvas=q.canvas,normal=V(Math.cos(f.a),0,-Math.sin(f.a)),across=V(-Math.sin(f.a),0,-Math.cos(f.a));
 const origin=V().fromArray(f.pt(.697,centreY,4.426));origin.y+=k.ground;
 const local=V(),ray=V(),hit=V(),tip=V(),pointer=V(),grasp=V(),v=V();
 const pose=new T.Quaternion(),basis=new T.Matrix4();
 const palm={x:V(),y:V(),position:V(),S:V(),bend:V(),shape:'grip',next:'rest',blend:.145,scale:.957,sleeve:true};
 let base=null,layer=null,visitor=null,current=null,down=false,near=false,last=null,count=0;
 const rack=[];
 function show(x=0,y=0,w=PX,h=PY){
  q.drawImage(base.canvas,x,y,w,h,x,y,w,h);
  q.drawImage(layer.canvas,x,y,w,h,x,y,w,h);texture.needsUpdate=true;
 }
 function paper(){
  if(base){base.drawImage(canvas,0,0);show();}
 }
 function refresh(){
  if(base)return;
  layer=scratch();base=scratch();paper();
 }
 function stroke(a,b){
  if(!down){last=null;return;}
  if(last&&Math.abs(last[0]-a)+Math.abs(last[1]-b)<.307)return;
  if(last&&Math.hypot(last[0]-a,last[1]-b)>170)last=null;
  const [x,y]=last||[a-.11,b-.11];
  if(current.ink){
   layer.globalCompositeOperation='source-over';
   layer.strokeStyle=current.color;layer.lineCap='round';layer.lineJoin='round';
   layer.lineWidth=3.31;
   layer.beginPath();layer.moveTo(x,y);layer.lineTo(a,b);layer.stroke();
  }else{
   // Sweep the felt rectangle, 136 × 61 mm, across the ink layer only.
   const sizeX=.136*PX/W,sizeY=.061*PY/H;
   const N=Math.max(1,Math.ceil(Math.hypot(a-x,b-y)/3.4));
   for(let i=0;i<=N;i++)layer.clearRect(x+(a-x)*(i/N)-sizeX*.5,y+(b-y)*(i/N)-sizeY*.5,sizeX,sizeY);
  }
  last=[a,b];count++;
  const l=Math.max(0,Math.floor(Math.min(a,x))-39),t=Math.max(0,Math.floor(Math.min(b,y))-22);
  show(l,t,Math.min(PX,Math.ceil(Math.max(a,x))+39)-l,Math.min(PY,Math.ceil(Math.max(b,y))+22)-t);
 }
 function leave(p){
  if(!current||p!==visitor)return;
  current.park();current=null;down=near=false;last=null;visitor=null;
  if(p.game===game)p.game=null;
  texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;texture.needsUpdate=true;
 }
 const label=()=>!current?'书写':!near?'对准白板 · E 放回':down?'移动视线 · E 抬手 · G 放回':current.ink?'E 落笔 · G 放回':'E 擦除 · G 放回';
 function position(camera){
  if(!visitor||!current)return;
  const p=visitor,c=camera.position;
  const localDepth=local.copy(c).sub(origin).dot(normal);
  camera.getWorldDirection(ray);
  const dist=-normal.dot(ray);
  const t=localDepth/Math.max(.13,dist);
  hit.copy(c).addScaledVector(ray,t);
  local.copy(hit).sub(origin);
  const u=local.dot(across),h=local.y;
  palm.S.copy(c).addScaledVector(across,.158).addScaledVector(normal,-.049);palm.S.y-=.203;
  palm.bend.copy(across).multiplyScalar(.828).addScaledVector(normal,.357);palm.bend.y=-.802;
  if(current.ink){
   pointer.copy(across).multiplyScalar(.666).addScaledVector(normal,.679);pointer.y=.307;pointer.normalize();
   pose.setFromUnitVectors(up,pointer);
   grasp.copy(pointer).multiplyScalar(.083);
   palm.x.copy(pointer).negate();palm.y.copy(up).applyAxisAngle(palm.x,-1.797);
   palm.blend=.107;palm.scale=.952;
  }else{
   pose.setFromRotationMatrix(basis.makeBasis(across,up,normal));
   grasp.copy(normal).multiplyScalar(.031);
   palm.x.copy(across).negate();palm.y.copy(normal);
   palm.blend=.128;palm.scale=1;
  }
  const slack=down?0:.019;
  tip.copy(hit).addScaledVector(normal,slack+.00064);
  v.copy(tip).add(grasp).sub(palm.S);
  const span=v.length(),edge=current.ink?0:.019;
  near=dist>.33&&localDepth>.134&&Math.abs(u)<W/2+edge&&Math.abs(h)<H/2+edge&&span<.667;
  if(!near){
   down=false;last=null;
   tip.copy(c).addScaledVector(ray,.321).addScaledVector(across,.198);tip.y-=.161;
   const gap=v.copy(tip).sub(origin).dot(normal);
   if(gap<.076)tip.addScaledVector(normal,.076-gap);
  }else{
   // Lean from the shoulder by up to 14 cm. A pen outside that arc lifts
   // instead of leaving a line from the other side of the room.
   if(span>.537)palm.S.addScaledVector(v,(span-.537)/span);
   stroke((.5+u/W)*PX,(.5-h/H)*PY);
  }
  palm.position.copy(tip).add(grasp);
  current.attach.position.copy(tip);current.attach.position.y-=k.ground;
  current.attach.quaternion.copy(pose);current.binding.dirty=true;
 }
 const game={
  name:'白板',hand:palm,label,
  exit:leave,view:position,
  interact(p,tell){
   if(near){down=!down;last=null;}
   else{const name=current.name;leave(p);tell?.('已放回'+name+'。');}
  },
  tick(p){
   local.copy(p.feet).sub(origin);
   if(p.fly||p.bike||p.bus||p.swim||p.seat||Math.abs(local.y+1.69)>.23||Math.abs(local.dot(across))>2.403||
       local.dot(normal)>1.96||local.dot(normal)<.051)leave(p);
  }
 };
 for(const [name,color,strokeColor,x]of inkList){
  const tool=stamp(k,f,name,color,!strokeColor,x);tool.color=strokeColor;
  rack.push(tool);
  const action={label:'拿起'+name,reach:1.631,pos:tool.point.clone().addScaledVector(up,k.ground+.031).toArray(),
   when:p=>!p.game&&!p.bike&&!p.fly&&!p.held&&!p.seat,
   action(p){
    if(!p||!action.when(p))return;
    refresh();visitor=p;current=tool;down=false;near=false;
    texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;
    p.game=game;
    return tool.ink?name+' · 靠近白板，按 E 落笔或抬手，按 G 放回。':'按 E 擦除或抬手，按 G 放回板擦。';
   }};
  tool.action=action;k.interact.push(action);
 }
 // A physical reset key sits below the speaker. A single key erases the
 // handwritten layer only; the lecture image underneath stays intact.
 const clear=()=>{
  if(layer){layer.clearRect(0,0,PX,PY);show();}
  count=0;last=null;
  return '已擦净手写内容。';
 };
 f.ctr(.779,11.57,2.716,.037,.147,.119,0x304044,'desk');
 f.ctr(.799,11.57,2.716,.012,.084,.078,0xf0eee9,'read');
 for(let i=0;i<3;i++)f.ctr(.807,11.55+.018*i,2.716,.005,.005,.056,0x67736b,'alum');
 k.action(f.p(.817,2.716),11.57,'擦净手写内容',clear,1.544);
 const panel={origin,normal,across,rack,paper,game,clear,
  get ink(){return layer},get marks(){return count},get active(){return current},get near(){return near},get down(){return down}};
 k.group.board302=panel;
 return panel;
}


// Three curved metal straps between the perforated storage tray and the
// seat pan, and the soft corner radius of the folding tabletops.
export function seatShell(k){
 const v=[],idx=[];
 const list=[[.253,.147,.023,.035],[.243,.19,.022,.036],[.208,.269,.022,.036],[.174,.318,.022,.035],[.141,.347,.022,.034],[.095,.367,.022,.034],[.031,.382,.022,.032]];
 for(let i=0;i<list.length;i++){
  const [x,y,h,w]=list[i];
  let [x0,y0]=list[Math.max(0,i-1)],[x1,y1]=list[Math.min(list.length-1,i+1)];
  const n=h/Math.hypot(x1-x0,y1-y0);
  for(let j=0;j<8;j++){
   const a=2*Math.PI*j/8;
   const b=Math.cos(a),c=Math.sin(a),dx=Math.sign(b)*Math.sqrt(Math.abs(b));
   v.push(x+(y1-y0)*n*dx,y+(x0-x1)*n*dx,w*Math.sign(c)*Math.sqrt(Math.abs(c)));
   if(i){
    let p=i*8+j,q=i*8+(j+1)%8;
    idx.push(p-8,p,q,q,q-8,p-8);
   }
  }
 }
 const g=k.geos.arm302=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();
 const shape=new T.Shape();
 for(let i=0;i<4;i++){
  const x=i===0||i===3?.436:-.436,y=i<2?.482:-.482;
  for(let j=0;j<=5;j++){
   const a=(i+j/5)*Math.PI*.5,X=x+.064*Math.cos(a),Y=y+.018*Math.sin(a);
   if(i+j)shape.lineTo(X,Y);else shape.moveTo(X,Y);
  }
 }
 shape.closePath();
 const table=new T.ExtrudeGeometry(shape,{steps:1,depth:.79,bevelEnabled:true,bevelThickness:.105,bevelSize:.005,bevelSegments:2});
 table.translate(0,0,-.395);table.rotateX(-Math.PI/2);
 const uv=table.getAttribute('uv');
 for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+.5)*1.44,(uv.getY(j)+.5)*2.8);
 k.geos.maple302=table;
 if(k.rawBake||typeof document==='undefined')return;
 const c=document.createElement('canvas');c.width=c.height=384;
 const a=c.getContext('2d');
 a.fillStyle='#a3a19d';a.beginPath();a.arc(192,192,190,0,Math.PI*2);a.fill();
 for(let i=1;i<13;i++){
  const n=i*6,r=i*14.64;
  for(let j=0;j<n;j++){
   const phi=j/n*Math.PI*2+i*.011;
   const x=192+r*Math.cos(phi),y=192+r*Math.sin(phi);
   a.fillStyle='#c7c7c6';a.beginPath();a.arc(x,y+1,4.23,0,Math.PI*2);a.fill();
   a.fillStyle='#494c4c';a.beginPath();a.arc(x,y,4.07,0,Math.PI*2);a.fill();
  }
 }
 const map=new T.CanvasTexture(c);
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;
 k.mm.footpad=new T.MeshStandardMaterial({color:0xffffff,map,alphaTest:.35,roughness:.662,metalness:.19});
}

