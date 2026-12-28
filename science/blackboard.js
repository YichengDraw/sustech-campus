import {PI,rand,clamp} from './kit.js';
// A counterweighted two-track blackboard and motorised projection screen.
// The screen crops the projected frame as the hem rolls up. It does not scale the image.
export function blackboard(k,ink){
 const {T,t,box,beam}=k;
 const root=k.root||k;
 const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=596;
 const c=canvas.getContext('2d'),r=rand(3747443);
 const hue=['#144338','#24473c','#234236','#1b4236'];
 const texts=[
   ['1.  The unit circle','x = cos t        y = sin t','x² + y² = 1'],
   ['Area of a triangle','S = ½ a b sin θ','Aₙ = n sin(2π/n) / 2'],
   ['A continuous curve','γ(t) = (sin 3t, sin 2t)','0 ≤ t ≤ 2π'],
   ['A point on a circle','v(t) = (−sin t, cos t)','‖ v(t) ‖ = 1']
 ];
 for(let j=0;j<4;j++){
   c.save();c.translate((j%2)*768,(j>>1)*298);
   c.fillStyle=hue[j];c.fillRect(0,0,768,298);
   for(let m=0;m<95;m++){
     c.save();c.translate(r()*740,r()*285);c.rotate(r()*.2-.1);
     c.fillStyle='rgba(240,246,202,'+(.002+r()*.022)+')';c.fillRect(0,0,45+r()*214,r()*24);c.restore()
   }
   const col=['#e1dec4','#edebdb','#e0c884'];
   for(let i=0;i<3;i++){
     const x=35,y=64+i*87,s=texts[j][i];
     c.save();c.translate(x,y);c.rotate(r()*.024-.012);c.fillStyle=col[i];
     c.font='italic '+(i===0?38:41)+'px Georgia, "Times New Roman", serif';
     let w=0;
     for(let q of s){
       c.save();c.translate(w,-2+r()*4);c.rotate(-.05+r()*.1);c.globalAlpha=.84+r()*.16;
       c.fillText(q,0,0);c.restore();w+=c.measureText(q).width+1.6*r()
     }
     c.restore()
   }
   c.save();c.translate(626,148);c.strokeStyle='#ccdbca';c.lineWidth=2.66;
   c.beginPath();c.arc(0,0,94,0,2*PI);c.stroke();c.strokeStyle='#e6c582';
   c.beginPath();
   for(let i=0;i<=96;i++){
     let a=PI*2*i/96;
     const n=j===2?Math.sin(3*a):Math.cos(a),m=j===2?Math.sin(2*a):Math.sin(a);
     if(j===1&&i%12)continue;if(j===0&&i%32)continue;if(j===3&&i%24)continue;
     c.lineTo(92*n+(r()-.5)*1.23,-92*m+(r()-.5)*1.24)
   }c.stroke();c.restore();
   for(let i=0;i<7350;i++){
     c.fillStyle='rgba(41,60,44,'+(.164+r()*.597)+')';c.fillRect(762*r(),295*r(),1.34,1.74)
   }
   c.restore()
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;
 k.mat.chalk=new T.MeshStandardMaterial({map,name:'M1001 粉笔板',roughness:.872});
 const retire=k.materials.dispose;k.materials.dispose=()=>{retire();map.dispose()};
 const field=new T.Group();field.name='M1001 · 书写板与投影幕';
 field.position.fromArray(t.v(0,0,0));field.rotation.y=t.a;root.group.add(field);
 const track=(id,x,y,z,w,h,d,col)=>{
   const geo=new T.BoxGeometry(w,h,d),m=new T.Mesh(geo,k.mat[id]);
   const colors=[];const color=new T.Color(col);
   for(let i=0;i<geo.attributes.position.count;i++)colors.push(color.r,color.g,color.b);
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   m.position.set(x,y,z);field.add(m);m.receiveShadow=true;
   return m
 };
 const width=6.122,low=.863,high=3.449,H=(high-low)*.5;
 box('inside',0,(high+low)*.5,-.18,width+.169,high-low+.147,.124,0x252e2b);
 for(let x of [-width*.5,0,width*.5]){
   box('trim',x,(high+low)*.5,-.279,.092,high-low+.183,.13,0xc3c4bc);
   box('inside',x,(high+low)*.5,-.352,.038,high-low+.142,.018,0x878a82)
 }
 for(let y of [low,high])box('trim',0,y,-.282,width+.209,.073,.126,0xc6beb1);
 box('rail',0,low-.043,-.307,width+.211,.026,.239,0xb5b6ab);
 for(let i=0;i<8;i++)beam('inside',[1.3+i*.101,low-.018,-.384],[1.374+i*.101,low-.018,-.394],.011,i===2?0xeac294:0xecefe8);
 for(let s of [-1,1])box('inside',2.633*s,low+.008,-.37,.174,.072,.086,0xc69445);
 const boards=[];
 for(let j=0;j<4;j++){
   const geo=new T.PlaneGeometry(width*.5-.098,H-.038),uv=geo.attributes.uv;
   for(let i=0;i<4;i++)uv.setXY(i,(j%2+.009+.982*uv.getX(i))/2,(1-(j>>1)+.012+.976*uv.getY(i))/2);
   const mesh=new T.Mesh(geo,k.mat.chalk);
   mesh.rotation.y=PI;mesh.receiveShadow=true;
   mesh.position.set(j%2?-width*.25:width*.25,low+H*.5+(j>>1)*H,j<2?-.329:-.271);
   field.add(mesh);
   const bar=track('trim',mesh.position.x,mesh.position.y-H/2,mesh.position.z-.015,width*.5-.05,.041,.031,0xc5c4b9);
   boards.push({mesh,bar})
 }
 const w=4.83,h=w*9/16,top=3.537;
 box('plaster',0,3.663,-.45,w+.41,.135,.23,0xe6e2da);
 box('inside',0,3.599,-.481,w+.326,.034,.108,0x303434);
 const geo=new T.PlaneGeometry(w,h),screen=new T.Mesh(geo,k.mat[ink.M1001.id]);
 const colors=new T.Float32BufferAttribute([1,1,1,1,1,1,1,1,1,1,1,1],3);
 geo.setAttribute('color',colors);geo.computeBoundingSphere();
 screen.position.set(0,top-h*.5,-.506);screen.rotation.y=PI;field.add(screen);
 const bar=track('seatBase',0,top-h,-.496,w+.044,.051,.044,0x363839);
 const event={paper:1,requested:1,track:[0,0],goal:[0,0]};
 const project=()=>{
   event.requested=1-event.requested;
   return event.requested?'投影幕下降':'幕布上升，露出升降黑板'
 };
 k.interact([3.297,1.306,-.28],()=>event.requested?'升起投影幕':'降下投影幕',project,2.418);
 for(let i=0;i<2;i++){
   const x=i?-3.178:3.178;
   box('trim',x,1.592,-.263,.087,.187,.085,0xd2cabc);
   box('inside',x,1.592,-.315,.063,.109,.03,0x4f5153);
   k.interact([x,1.592,-.339],()=>event.requested?'升起投影幕':'交换上下黑板',()=>{
     if(event.requested)return project();
     event.goal[i]=1-event.goal[i];return '书写板沿轨道对向移动'
   },2.451)
 }
 box('inside',3.293,1.301,-.222,.129,.155,.121,0x494947);
 for(let j=0;j<2;j++)box('trim',3.295,1.276+j*.06,-.284,.079,.05,.012,0xd0c9bc);
 function follow(dt,localX,y,localZ){
   const [x,z]=t.q(localX,localZ);
   field.visible=x*x+z*z+(y-2)*(y-2)<29*29;
   const approach=(v,target,speed)=>v+clamp(target-v,-speed*dt,speed*dt);
   if(event.paper!==event.requested){
     event.paper=approach(event.paper,event.requested,.393);
     const uv=geo.attributes.uv,p=geo.attributes.position;
     p.setY(2,h*.5-h*event.paper);p.setY(3,h*.5-h*event.paper);
     uv.setY(2,1-event.paper);uv.setY(3,1-event.paper);
     uv.needsUpdate=p.needsUpdate=true;
     bar.position.y=top-h*event.paper;
     screen.visible=event.paper>.002;
     const i=k.out.lightingGroups?.findIndex(q=>q.name.startsWith('M1001'));
     const panel=root.circuit?.uniforms.scDisplays.value[i];
     if(panel){panel.w=-w*Math.sqrt(event.paper);panel.y=top-.5*h*event.paper}
   }
   for(let i=0;i<2;i++)if(event.track[i]!==event.goal[i]){
     const t=event.track[i]=approach(event.track[i],event.goal[i],.602);
     for(let j of [0,1]){
       const {mesh,bar}=boards[i+2*j];
       mesh.position.y=low+H*(.5+(j?1-t:t));
       bar.position.y=mesh.position.y-H*.5
     }
   }
 }
 return {follow,width:w,height:top-h*.5,event}
}
