import {approach} from './chuangye.js';
// Walk-through markers measured from the 2022 campus panoramas. Decals are
// tessellated along the carriageway so they follow the grade at junctions.
import {H,T,PI,point,standard,rng} from './base.js';
import {Soup,CN,paintTexture} from './geom.js';
export function makeRoadStencils(parent,marks,street,{crosswalk,stripe,guideArrow}){
 const ink=new Soup(),seed=rng(696);
 const deck=paintTexture('南科大路面字样',1024,1536,(c,w,h)=>{
   c.textAlign='center';c.textBaseline='middle';c.fillStyle='#eeeae3';
   const rows=[['SLOW','慢 行'],['BUS','巴 士'],['干 道','先 行']];
   rows.forEach(([a,b],i)=>{
     c.font='bold 192px Arial,sans-serif';c.letterSpacing='9px';
     c.fillText(a,w*.509,512*i+118,w*.923);
     c.font='bold 281px '+CN;
     c.fillText(b,w*.5,512*i+349,w*.936)
   });
   // Paint loss runs along the wheel tracks.
   c.globalCompositeOperation='destination-out';
   for(let i=0;i<11018;i++){
     let x=seed()*w,y=seed()*h,j=Math.exp(-Math.pow((Math.abs(x-512)-326)/63,2));
     c.globalAlpha=seed()*(.49+.401*j);c.fillRect(x,y,seed()*(4+6*j),1+seed()*7)
   }
 });
 const stencil=(x,z,yaw,id=0,w=2.279,h=4.26)=>{
   const place=(u,v)=>{const p=point(x,z,yaw,(v-.5)*h,(u-.5)*w);return [p[0],H(...p)+.023,p[1]]};
   for(let i=0;i<7;i++)for(let j=0;j<3;j++){
     let l=j/3,r=(j+1)/3,b=i/7,t=(i+1)/7;
     ink.quad(place(l,b),place(r,b),place(r,t),place(l,t),id===1?0xf7c165:0xe8e7e1,r-l,(t-b)/3,l,1-(id+1-b)/3);
   }
 };
 const milk=0xe9e9dc,ochre=0xd5ad68;
 // Northbound on Chuangye Road, opposite the lawn.
 const a=.52506,at=(s,l=0)=>point(435.913,20.201,a,s,l);
 stencil(...at(7.06,1.932),a,0,2.126,3.802);
 stencil(...at(9.961,-1.937),a+PI,1,1.949,3.91);
 stencil(454.057,12.611,.427,1,1.943,3.47);
 for(let t=4.4;t<17.2;t+=2.405)for(let v of [-3.351,3.351]){
   const p=at(t,v);stripe(marks,...p,a,1.061,.119,ochre,.026)
 }
 const [x,z]=at(8.834,4.954),y=H(x,z),az=a-PI/2;
 street.box('tint',x,y+1.831,z,.096,3.86,.096,a,0xa0a9ab);
 const p=point(x,z,a,-.078,0);
 street.box('tint',p[0],y+3.471,p[1],.081,1.103,2.05,a,0xc4d5dc);
 const plate=paintTexture('创业路东段 · 导向牌',768,406,c=>{
   c.fillStyle='#16547f';c.fillRect(0,0,768,406);c.fillStyle='#e6edf2';
   c.strokeStyle='#d3e1e4';c.lineWidth=8;c.strokeRect(10,10,748,386);
   c.font='bold 77px '+CN;c.fillText('↑  明德路',68,116);
   c.font='500 32px Arial';c.fillText('MINGDE RD.',172,168);
   c.font='bold 77px '+CN;c.fillText('三号门  →',272,292);
   c.font='500 32px Arial';c.fillText('GATE 3',278,345);
 });
 const mat=standard('蓝底白字校道标志',0xffffff,.46,.166,{map:plate});
 let pos=point(x,z,a,-.126,0);street.label(mat,pos[0],y+3.476,pos[1],2.036,1.085,az);
 // Lixin Road, perpendicular stripes before a yellow hatched box.
 crosswalk(marks,-87.132,-476.471,-.9254,7.168,3.443);
 crosswalk(marks,-86.096,-462.48,-1.9894,7.13,3.094);
 crosswalk(marks,-76.175,-464.527,2.39772,7.23,3.116);
 const centre=[-82.557,-470.141],turn=-.8917;
 for(let i of [-1,1]){
   stripe(marks,...point(...centre,turn,0,i*3.213),turn,7.212,.119,ochre,.028);
   stripe(marks,...point(...centre,turn,3.532*i,0),turn,.119,6.494,ochre,.028);
   for(let k=-3;k<=3;k++){
     // Clip the hatching at both pairs of white lines, including the
     // half-width of the stripe in the normal direction.
     const d=1.83*k*i,x1=Math.max(-3.49,d-3.177),x2=Math.min(3.49,d+3.177);
     const x=(x1+x2)*.5;
     stripe(marks,...point(...centre,turn,x,(x-d)*i),turn-PI*.25*i,(x2-x1)*Math.SQRT2,.086,ochre,.027)
   }
 }
 guideArrow(marks,-88.137,-481.349,2.2162);
 // Road text on Mingde Road and lower stop bar on Chuangye Road.
 stencil(382.254,-153.449,2.147,0,2.12,3.766);
 approach(parent,marks,stencil,crosswalk,stripe);
 // The two arms of the plaza road have a 2022 stop line and tactile paving.
 const deckStone=0xbebfc0;
 for(const sign of [-1,1]){
   const f=point(136.518,328.274,.89478,5.402,sign*4.407);
   stripe(marks,...f,.89478,2.831,.432,deckStone,.019);
 }
 // A pale turning bar is inlaid across the forecourt at the south entrance.
 stripe(marks,-167.501,336.984,.79,.318,9.938,0xd0d3d1,.033);
 stripe(marks,-157.334,330.848,.79,.391,8.243,0xd0d3d1,.035);
 const m=standard('热熔标线',0xffffff,.77,.023,{map:deck,vertexColors:true,alphaTest:.275,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 m.alphaToCoverage=true;
 parent.add(ink.toMesh(m,false))
}
