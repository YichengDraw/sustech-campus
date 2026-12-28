import {evenly,crown,moon,timber,gap,wideBeam} from './course.js';

const grip=.946,gripOffset=.084,gripRadius=.052;
const enamel=0xeeeae2, metal=0xc0bfbd, cap=0xeae4d9, foot=0xb0b0ab;
function fenceMesh(k){
 if(k.mat.wire)return;
 const T=k.T,canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;
 const g=canvas.getContext('2d');g.fillStyle='white';g.fillRect(0,0,256,256);
 g.strokeStyle='white';g.lineWidth=2.45;g.clearRect(0,0,256,256);
 for(let i=-4;i<8;i++){
  let x=64*i;
  g.beginPath();g.moveTo(x,0);g.lineTo(x+256,256);g.stroke();
  g.beginPath();g.moveTo(x,0);g.lineTo(x-256,256);g.stroke()
 }
 const t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;k.materials.own.push(t);
 k.materials.surface('wire','编织不锈钢网',.336,.69,[1,1,1],{map:t,side:T.DoubleSide,
    transparent:true,opacity:.934,forceSinglePass:true,depthWrite:false},undefined,false)
}
function panel(k,r,s,a,b,net){
 const base=.074,top=net?1.338:1.413;
 const P=(d,h,off=0)=>r.at(d,r.edge(d,s)-s*(.057+off),h);
 const A=P(a,0),B=P(b,0),w=Math.hypot(A[0]-B[0],A[2]-B[2]),n=Math.max(6,Math.round(w/.105));
 const anchor=P((a+b)*.5,0),x=anchor[0],z=anchor[2];
 const rail=(mat,y,off,width,depth,t)=>wideBeam(k,mat,P(a,y,off),P(b,y,off),width,depth,t);
 // Thin pale line and a warmer handrail remain legible from the upper campus.
 wideBeam(k,'offwhite',P(a,top+.009),P(b,top+.009),.084,.032,cap);
 wideBeam(k,'web',P(a,base),P(b,base),.067,.044,foot);
 k.nearby(x,z,'metal',()=>{
   const paint=net?0xd5d4ce:enamel;
   const post=(d,h,xOff,y,w0,d0,c)=>{
     let t=r.basis(d);
     k.shape('offwhite','box',P(d,y,xOff),[w0,h,d0],c,t.yaw)
   };
   if(net){
     let p=P(a,-.71,-.024),q=P(b,-.71,-.024),m=P((a+b)*.5,top+.017,-.024);
     wideBeam(k,'enamel',p,m,.055,.051,paint);
     wideBeam(k,'enamel',q,m,.055,.051,paint);
     wideBeam(k,'enamel',P(a,.036),P(b,.036),.069,.049,0xd6d4ce);
     k.face('wire',P(a,.058,.022),P(b,.058,.022),P(b,top,.022),P(a,top,.022),0xc6c4bf,k.uv(w/.371,(top-.058)/.371));
     post(a,1.486,0,.622,.045,.065,paint)
   }else{
     for(let i=0;i<n;i++){
       const d=a+(b-a)*i/n;
       if(i===0)post(d,top,0,top*.5+.009,.037,.073,paint);
       else post(d,top-base,0,(top+base)*.5,.018,.052,i%4===0?0xece5dd:paint)
     }
   }
   rail('enamel',top-.018,0,.062,.029,metal);
   if(!net)rail('enamel',.091,0,.052,.019,0xdbd9d1);
   // A shallow rounded extrusion with a flat crown, as in the trail photographs.
   const tone=net?0x985639:0xab5842;
   k.beam('hand',P(a-.0031,grip,gripOffset),P(b+.0031,grip,gripOffset),gripRadius,tone,1,14)
 });
 k.nearby(x,z,'veil',()=>{
    k.face('veil',P(a,base),P(b,base),P(b,top),P(a,top),net?0xb8bbc0:0xdad8d1);
    wideBeam(k,'web',P(a,grip,gripOffset),P(b,grip,gripOffset),.103,.078,0xad725d)
 });
 k.nearby(x,z,'fix',()=>{
   {
     const d=a,wall=P(d,.827,.026),bar=P(d,grip-.024,gripOffset),end=P(d,.857,gripOffset);
     k.beam('rivets',wall,end,.012,0x88877f);
     k.beam('rivets',end,bar,.012,0xa6a89f);
     k.beam('rivets',P(d,.827,.016),P(d,.827,.043),.0265,0x91918d);
     k.beam('rivets',P(d,grip-.058,gripOffset),P(d,grip-.041,gripOffset),.032,0xa6a89f)
   }
   const angle=r.basis(a).yaw;
   if(net){
     k.shape('offwhite','box',P(a,.108,-.028),[.086,.198,.079],0xcfc7bc,angle)
   }else{
     k.shape('offwhite','box',P(a,.732,.043),[.013,1.314,.019],0xcacac2,angle);
     k.shape('offwhite','box',P(a,.065,.023),[.126,.111,.084],0xbdbdb7,angle)
   }
   k.shape('rivets','box',P(a,.014,.02),[.144,.014,.127],0x787873,angle);
   for(let dir of [-1,1])k.shape('rivets','cyl1_6',P(a+dir*.054,.024,.056),[.012,.011,.012],0xa8a7a1)
 })
}
export function railing(k,r){
 if(r.k===moon)fenceMesh(k);
 for(let side of [-1,1]){
   // The bridge is wider under the two crescent roofs. The inner handrail
   // follows the widened plank deck, leaving the through lane uninterrupted.
   const bands=r.k===moon?[0,135.18,286.92,r.L]:
     side===1?[0,timber.a,timber.b,r.L]:[0,r.L];
   for(let i=1;i<bands.length;i++){
     let net=r.k===moon&&i===2;
     let breaks=evenly(bands[i-1],bands[i],net?1.743:1.561);
     for(let j=1;j<breaks.length;j++){
       let a=breaks[j-1],b=breaks[j];
       if(r.k===crown&&side===1&&a>=timber.a-.0001&&b<=timber.b+.0001)continue;
       panel(k,r,side,a,b,net)
     }
   }
 }
 for(let q=0;q<r.L;q+=.574){
    let d=Math.min(q,r.L-.05),{x,z,yaw}=r.basis(d);
    k.nearby(x,z,'fix',()=>{
      for(const s of [-1,1]){
        const pt=(dd,u,y)=>r.at(dd,r.edge(dd,s)-u*s,y);
        wideBeam(k,'joints',pt(d,.022,.0068),pt(d,.208,.0068),.008,.0022,0x736e68);
        wideBeam(k,'joints',pt(d,.205,.0076),pt(Math.min(r.L,d+.574),.205,.0076),.012,.003,0x63615a);
        k.shape('rivets','cyl1_6',pt(d+.263,.152,.0094),[.017,.005,.017],0x9a9690)
      }
    })
 }
 for(let d=8.647;d<r.L;d+=11.68){
    const {x,z,yaw}=r.basis(d);
    k.nearby(x,z,'metal',()=>{
      const style=(h)=>r.at(d,0,h);
      k.shape('joints','box',style(.0012),[.035,.003,3.343],0xb6aaa1,yaw);
      k.shape('joints','box',style(.0027),[.013,.002,3.343],0x827b73,yaw);
      for(let s of [-1,1]){
        if(r.k===crown&&s===1&&d>timber.a&&d<timber.b)continue;
        let u=r.edge(d,s)-s*(.057+gripOffset);
        k.beam('rivets',r.at(d-.024,u,grip),r.at(d+.024,u,grip),gripRadius+.002,0xa5684c)
      }
    })
 }
}
