import {T,D,V,PI,TAU,point,relative,addBox,spawn,standard,rng,configureTexture,landmarkGroup,signal as U} from './base.js';
import {Batch,Soup,paintTexture,CN,block} from './geom.js';
import {stringNet} from './cotton.js';
import {frame,ink,gameBall} from './sportsKit.js';

function leather(){
 return paintTexture('leatherBall',1024,512,(g,w,h)=>{
  const img=g.createImageData(w,h),rand=rng(494),d=img.data;
  for(let j=0,i=0;j<h;j++){
    let phi=j*PI/h,y=Math.cos(phi),r=Math.sin(phi);
    for(let k=0;k<w;k++,i+=4){
      let a=TAU*k/w,x=Math.cos(a)*r,z=Math.sin(a)*r;
      let ar=Math.abs(y)-.733+.502*x*x-.028*z*z;
      let seam=Math.min(Math.abs(z),Math.abs(x),Math.abs(ar)*.955);
      let jitter=rand()-.5;
      let h=(rand()*.063+.941)*(y>0&&z<0||y<0&&z>0?1:.861);
      let shade=seam<.037?.81:seam<.047?1.097:1;
      if(seam<.021){d[i]=30+14*jitter;d[i+1]=29+12*jitter;d[i+2]=26+9*jitter}
      else{d[i]=212*h*shade+16*jitter;d[i+1]=93*h*shade+17*jitter;d[i+2]=39*h*shade+16*jitter}
      d[i+3]=255
    }
  }
  g.putImageData(img,0,0);
  for(let j=0;j<137;j++){
   const v=Math.round((j+.5)*h/137),n=Math.round(280*Math.sin((j+.5)*PI/137));
   for(let i=0;i<n;i++){
    let u=w*(i+(j%2?.75:.25))/n;
    g.beginPath();g.fillStyle='rgba(24,12,4,.34)';g.ellipse(u,v+.6,w/n*.375,1.56,0,0,TAU);g.fill();
    g.beginPath();g.fillStyle='rgba(255,221,175,.27)';g.ellipse(u-.35,v-.35,w/n*.268,.89,0,0,TAU);g.fill();
   }
  }
  g.textAlign='center';g.fillStyle='#31201b';
  for(let u of [138,632]){
   g.font='italic 900 35px Georgia,serif';g.fillText('SUSTech',u,259,149);
   g.font='600 10px '+CN;g.fillText('B A S K E T B A L L    /    7',u,278)
  }
 })
}
const regs={key:'basket',radius:.1195,mass:.616,bounce:.824,drag:.071,tex:leather};
const rR=.2286,H=3.05;
const ringG=new T.TorusGeometry(rR,.0097,7,40);
export function equipHoops(root,spec){
 let both=new T.Group(),far=new T.Group(),fine=new T.Group();
 root.add(far);far.add(both);both.add(fine);
 landmarkGroup(far,spec.x,spec.z,spec.style==='indoor'?176:408);
 landmarkGroup(fine,spec.x,spec.z,72);
 const f=frame(spec,both),{x,z,y,a,l,P,b,L,W,addSolid}=f;
 const indoor=spec.style==='indoor',variable=indoor||!!spec.toggle;
 const start=D.colliders.length,green=indoor?0x13535b:0x218164,pad=indoor?0x205673:0x1f8062,ring=standard('rim',0xeb5023,.436,.286);
 const hoops=[];
 for(let s of [-1,1]){
  let back=L*.5,go=back-1.575;
  let u=s*go,glass=go+.376,front=go+.184;
  const C=(distance,v,h)=>l(s*distance,v,h);
  const cg=(q,r,h,w,d,t,c,mat='tint',hit=false,cast=true)=>addSolid(s*q,r,h,w,d,t,c,mat,hit,cast);
  const p=C(go,0,H),h={x:p[0],y:p[1],z:p[2],radius:rR,enabled:spec.enabled!==false,name:spec.name};
  D.hoops.push(h);hoops.push(h);
  const base=back+2.133;
  cg(base,0,.248,1.776,1.34,.483,pad,'tint',true);
  cg(base+.273,0,.536,1.197,1.22,.13,green);
  cg(base-.497,0,1.266,.565,.993,1.968,green,'tint',true);
  cg(base-.815,0,1.239,.119,1.02,1.858,pad,'tint',true);
  for(let i of [-1,1]){
   let v=i*.346;
   b.beam('tint',C(base-.335,v,.513),C(back+.355,v,3.347),.124,.099,green);
   b.beam('tint',C(base-.934,v,.588),C(back-.092,v,3.255),.112,.122,green);
   b.rod('steel',C(back+.346,v,2.24),C(glass+.051,v,3.608),.026,0xf1f1ed,6);
   b.rod('white',C(back+.536,v,2.147),C(glass+.031,i*.762,3.821),.031,0xdddacf,6);
   b.rod('tint',C(base+.459,v,.077),C(base+.459,v+i*.17,.077),.074,0x393933,8)
  }
  cg((glass+base-.831)*.5,0,3.215,base-.831-glass,.666,.231,green,'tint',true);
  cg(glass+.014,0,3.427,.026,1.798,1.052,0xe8fffa,'glass2',true,false);
  for(let k of [-1,1]){
   cg(glass, k*.885,3.426,.05,.053,1.05,0xedeff1);
   cg(glass-.026,k*.276,3.245,.012,.045,.448,0xffffff,'white',false,false)
  }
  for(let y of [2.924,3.927])cg(glass,0,y,.049,1.818,.05,0xf0f0ea,'white');
  for(let y of [3.044,3.45])cg(glass-.026,0,y,.016,.597,.047,0xffffff,'white',false,false);
  cg(glass,0,2.906,.068,1.825,.071,indoor?0x176275:0x1a5947);
  cg(glass-.066,0,3.026,.143,.164,.067,0xe34b2a);
  const rim=new T.Mesh(ringG,ring);
  rim.rotation.x=-PI/2;rim.position.fromArray(p);rim.castShadow=rim.receiveShadow=true;both.add(rim);
  D.colliders.push({mesh:rim,friction:.325,restitution:.689,group:'ring'});
  h.outdoor=!indoor;stringNet(fine,h,indoor);
  b.contact(...C(base,0,.011),2.713,1.978,a)
 }
 b.flush();
 if(indoor)spec.applyVenueLight?.(both);
 if(far.visible)far.updateMatrixWorld(true);
 const shapes=D.colliders.slice(start);
 for(let o of shapes)if(variable){o.track=true;o.original=o.center||[0,0,0]}
 const ball=gameBall(root,regs,l(6.934,.124,regs.radius+.032),{home:spec,enabled:spec.enabled!==false});
 function enable(on){
   spec.enabled=!!on;both.visible=!!on;
   for(let p of hoops)p.enabled=!!on;
   for(let o of shapes)if(variable){
    o.active=!!on;
    if(o.col){let [x,y,z]=o.original;o.col.setTranslation({x,y:on?y:y-218,z})}
   }
   let p=D.player;
   if(!on&&p&&p.held===ball)p.drop(true);
   ball.enabled=!!on;ball.mesh.visible=ball.shadow.visible=!!on;
   if(ball.body)ball.reset();
 }
 spec.hoops=hoops;spec.ball=ball;spec.setEnabled=enable;
 enable(spec.enabled!==false)
}
export function outdoorBasket(parent,spec,spotName,style){
 let group=new T.Group(),f=frame(spec,group,452),{a,l,P,L,W,fill,box,line,arc,spot}=f,b=spec.length*.5,w=W*.5;
 const blue=style==='lake'?0x34729c:0x408591,green=style==='lake'?0xc6504c:0x429178,red=style==='lake'?0xb54843:0x307463;
 fill(-b-2.66,-w-1.25,b+2.66,w+1.25,green);
 fill(-b,-w,b,w,blue,.012);
 box(-b,-w,b,w);line(0,-w-.15,0,w+.15);arc(0,0,1.8);
 for(let s of [-1,1]){
  let e=b*s,mid=(b-5.8)*s,hoop=(b-1.575)*s,theta=s>0?PI:0,alpha=Math.asin(6.6/6.75);
  fill(e,-2.45,mid,2.45,red,.015);
  box(e,-2.45,mid,2.45);
  arc(mid,0,1.8,theta-PI*.5,theta+PI*.5);
  arc(mid,0,1.8,theta+PI*.5,theta+1.5*PI,.05,ink,.024,4,72);
  arc(hoop,0,6.75,theta-alpha,theta+alpha);
  arc(hoop,0,1.25,theta-PI*.5,theta+PI*.5);
  for(let k of [-1,1]){
   line(hoop-s*6.75*Math.cos(alpha),6.6*k,e,6.6*k);
   line(hoop,1.25*k,hoop+s*.397,1.25*k);
   line(hoop-s*6.75,k*w,hoop-s*6.75,k*(w+.173));
   for(let q of [1.75,2.65,3.05,3.95,4.85])line(e-s*q,2.453*k,e-s*q,2.606*k)
  }
 }
 if(spotName)spot(spotName,5.509,1.026,.043,b-1.575,0,2.23,'看向脚边的球按 E 拿起。面向篮球筐按 E 投篮，按住鼠标左键可自己控制力度。');
 parent.add(f.finish());D.basketball.push(spec)
}
