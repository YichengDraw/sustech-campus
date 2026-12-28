import {tendrils} from './floraVine.js';
import {T,D,V,PI,TAU,standard,rng,point,clamp,col,configureTexture,signal as U} from './base.js';
import {Batch,Soup,paintTexture} from './geom.js';
import {line} from './architecture.js';

const plant=['#283620','#47633b','#3d522d','#375027','#567336','#628346','#314528','#4c6e3c','#5f742d','#707f43','#7b914c','#647c49','#94a353'];
function blade(ctx,w,p,scale,sun){
 const light=plant[p],c=ctx.createLinearGradient(-.5*w,0,.37*w,.21*w);
 c.addColorStop(0,plant[Math.max(0,p-3)]);c.addColorStop(.455,light);c.addColorStop(.475,plant[Math.min(plant.length-1,p+2)]);c.addColorStop(1,light);
 ctx.beginPath();ctx.moveTo(0,-.289*w);
 ctx.bezierCurveTo(-.284*w,-.562*w,-.581*w,-.247*w,-.381*w,.09*w);
 ctx.quadraticCurveTo(-.254*w,.277*w,-.075*w,.416*w);
 ctx.lineTo(.006*w,.601*w);ctx.lineTo(.094*w,.399*w);
 ctx.bezierCurveTo(.572*w,.062*w,.527*w,-.493*w,.157*w,-.382*w);ctx.closePath();
 ctx.fillStyle=c;ctx.fill();
 ctx.strokeStyle='rgba(190,190,90,.32)';ctx.lineWidth=Math.max(.6,.018*w);
 ctx.beginPath();ctx.moveTo(0,-.271*w);ctx.lineTo(0,.497*w);
 for(let v of [-.137,0,.184]){
  ctx.moveTo(0,w*v);ctx.lineTo(w*(v<0?.268:.181),w*(v+.151));
  ctx.moveTo(0,w*v);ctx.lineTo(-w*(v<0?.234:.169),w*(v+.153))
 }
 ctx.stroke()
}
function vineMaterial(){
 if(D.mats.ivy)return;
 const tex=paintTexture('creeper',1024,1024,(g,w,h)=>{
   g.fillStyle='#1b3117';g.fillRect(0,0,w,h);
   const r=rng(1541);
   for(let pass=0;pass<2;pass++){
    g.shadowColor='rgba(6,31,6,.394)';g.shadowBlur=2;g.shadowOffsetY=3;
    for(let i=0;i<4400;i++){
     let u=w*r(),v=h*r(),size=12+21*r()+pass*4;
     let a=(r()-.5)*2.229+Math.sin(u*.011+v*.042)*.36;
     let c=Math.floor(clamp(1+Math.pow(r(),1.7)*7+pass*2.19+1.79*Math.sin(u*TAU/w*6)*Math.cos(v*4*TAU/h),1,12));
     let xs=[u],ys=[v];
     if(u<38)xs.push(u+w);if(u>w-38)xs.push(u-w);
     if(v<38)ys.push(v+h);if(v>h-38)ys.push(v-h);
     for(let x of xs)for(let y of ys){g.save();g.translate(x,y);g.rotate(a);blade(g,size,c);g.restore()}
    }
   }
 });
 configureTexture(tex);const m=standard('ivy',0xd9e5d1,.739,.005,{map:tex,bumpMap:tex,bumpScale:.0069,side:T.DoubleSide,vertexColors:true});

}
export function ivy(k,A,B,top,bottom,opt={}){
 vineMaterial();
 const {L,a,at}=line(A,B),r=k.r,core=k.layer('ivy'),c=opt.color??0xffffff;
 const phase=r()*73,m=Math.max(1,Math.round(L/.387)),extra=opt.offset??.161;
 const pos=(u,h,d)=>k.pos(at(u,extra+d),h),V0=typeof bottom==='function'?bottom:()=>bottom;
 const vines=tendrils(k,pos,phase,L);
 function low(u){
  let wave=Math.sin(u*.738+phase)*.251+Math.cos(u*2.501-phase)*.18;
  return clamp(V0(u/L)+wave,.115,top-.105)
 }
 function bladePoint(u,v){
  let h=low(u)+(top-low(u))*v;
  return pos(u,h,.075*Math.sin(u*1.18)*Math.cos(h*3.05)+.039*Math.sin(u*3.414+h*2.314)+.14)
 }
 for(let i=0;i<m;i++){
  let x=L*i/m,n=L*(i+1)/m,b=low(x),y=low(n),h=top-b;
  for(let j=0;j<7;j++){
    let v=j/7,V=(j+1)/7;
    let c1=col(c).multiplyScalar(1+.147*Math.sin(x*.62+(j%2)*.1+phase)+.114*Math.cos(v*6.291-x*.471));
    core.quad(bladePoint(x,v),bladePoint(n,v),bladePoint(n,V),bladePoint(x,V),c1,(n-x)/3.294,h/7/3.43,phase+x/3.294,(b+v*h)/3.43);
  }
  let thick=opt.trail??.647;
  for(let j=0;j<Math.ceil(h/1.341)+1;j++){
   let d=.168+r()*.059,w=.38+r()*.423,l=(.38+r()*.664)*thick,t=j===0?b+.258:b+r()*h;
   let rest=x+(r()-.5)*.144,cc=col(c).multiplyScalar(.793+.343*r());
   vines.spray(x,t,rest,d,l,w,.135,cc.g)
  }
  if(r()<.42){
    let dz=.235,tip=Math.max(.08,b-(.322+Math.pow(r(),3)*1.978)*thick);
    if(tip+.092<b)vines.spray(x,b+.093,x+.022,dz+.025,b+.093-tip,.172,.139,.963)
  }
 }
 vines.finish()
}

// Mingde Road, public panorama 912 looking east. A continuous layer hangs
// from the coping and falls down individual piers. The gate and the lower
// louvres stay exposed; the tops of the strings overlap the foliage mat.
export function westWallIvy(k,A,B,foot,upper,mid){
  if(!k.group||mid>=-17)return;
  const {L,at}=line(A,B);
  if(L<.01)return;
  vineMaterial();
  const bed=new T.Group();
  bed.name='松禾体育场 · 明德路攀援带';
  bed.position.y=foot-.134;
  const rnd=rng(Math.floor(472352+mid*913));
  const offset=.377,card=new Soup();
  const top=upper-bed.position.y+.31;
  const vOf=u=>mid+u-L*.5;
  const coord=(u,y,d)=>{const p=at(u,d+offset);return [p[0],y,p[1]]};
  const growth=tendrils({trim:{group:bed}},coord,701.95+mid,L);
  function cover(x){
    const v=vOf(x);
    const lip=1.-clamp((v+31.28)/12.92,0,1);
    const rise=1.06+2.408*lip+.327*Math.sin(v*.93)-.46*Math.sin(v*1.97)
      +.361*Math.cos(4.18*v)-.145*Math.sin(7.11*v);
    const pier=(centre,w)=>1.-clamp((Math.abs(v-centre)-w*.35)/(.45*w),0,1);
    const pin=Math.max(pier(-46.22,.84),pier(-39.37,.816),pier(-32.82,1.01),.39*pier(-27.65,.64));
    const strand=Math.max(.0,Math.sin(3.67*v+.38*Math.sin(7.55*v))-.58);
    // The long central shoots live between the structural piers. Their
    // lower cluster meets the first-storey window, leaving the glazed
    // entry and head clearance open.
    const pendant=(centre,w,depth)=>depth*Math.exp(-(((v-centre)/w)**2));
    const lane=pendant(-36.231,.693,2.573)+pendant(-42.953,.491,1.481)
               +pendant(-30.855,.591,1.213);
    const a=rise+strand*(1.38+.89*Math.cos(.914*v))+lane;
    return clamp((top-a)*(1.-pin)+.053*pin,.07,top-.217)
  }
  function relief(u,y){
    const v=vOf(u);
    return .183+.064*Math.cos(1.87*v-.972*y)+.043*Math.cos(4.13*v+y*2.854)
               +.03*Math.sin(6.211*v-y*.617)+.017*Math.sin(v*16.421-y*8.554)
  }
  const n=Math.ceil(L/.152);
  for(let i=0;i<n;i++){
    const x=L*i/n,z=L*(i+1)/n,m=.5*(x+z),depth=cover(m),v=vOf(m);
    const ground=cover(x),g1=cover(z),a=top+.041*Math.sin(1.92*v),h=a-ground;
    const bloom=.911+.116*Math.sin(v*.714)+.098*Math.cos(v*2.31);
    const rows=16;
    function mark(u,j,base){
      const y=base+(a-base)*j/rows;
      return coord(u,y,relief(u,y))
    }
    for(let j=0;j<rows;j++){
      const y=ground+h*j/rows;
      const tint=col(0xe7efce).multiplyScalar((bloom+.136*j/rows)*(.94+.104*Math.sin(1.79*y+v*1.43)));
      card.quad(mark(x,j,ground),mark(z,j,g1),mark(z,j+1,g1),mark(x,j+1,ground),tint,(z-x)/3.392,h/rows/3.392,vOf(x)/3.392,y/3.392)
    }
    const bright=col(0xf1edb6).multiplyScalar(bloom*1.04);
    card.quad(mark(x,rows,ground),mark(z,rows,g1),coord(z,a-.137,-.417),coord(x,a-.137,-.417),
      bright,(z-x)/3.392,.566/3.392,vOf(x)/3.392,a/3.392);
    const stem=depth+.133+rnd()*.245;
    const length=.21+1.17*rnd()**1.7+Math.max(0,Math.sin(v*5.691))*rnd()*.847;
    growth.spray(m,stem,m+.173*(rnd()-.5),relief(m,stem)+.099,length,.37,.157,1.071*bloom);
    for(let j=0;j<Math.ceil(h/.602);j++){
       const q=rnd();
       const y=depth+.05+(top-depth)*(.673*q+.327*Math.sqrt(q));
       growth.spray(m,y,m+.184*(rnd()-.5),relief(m,y)+.101,.361+rnd()*.654,.483,.142,1.06*bloom)
    }
  }
  const broad=card.toMesh('ivy');
  broad.name='松禾 · 常绿藤幕';bed.add(broad);
  growth.finish();
  k.group.add(bed)
}

