// Cross-corridors visible on P-01. All four retain their paired end doors.
// The laboratories and offices shown on the same plan are closed.
import {one} from './frame.js';
import {den,mid,pad,entry,vents,closed,glassBay,strip,label,ink,cream,steel,white} from './details.js';

export const galleries=[
 [24.363,4.343,57.212,6.135,'北区外廊',4,3],
 [24.363,16.685,57.212,18.416,'北区内廊',3,4],
 [15.103,48.167,57.212,49.975,'南区内廊',5,4],
 [15.103,60.375,57.212,62.124,'南区外廊',4,6]
];
const y=one[1],H=one[2]-y;
function facing(J,f,n,lab,i){
 pad(J,f,0,f.L,y,H,0,lab?0xdedfd9:0xd8d7cf,'plaster',.156);
 f.box('trim',f.L/2,y+.056,.081,f.L,.115,.029,0x717675);
 f.box('trim',f.L/2,y+2.941,.081,f.L,.042,.029,0xb0aeae);
 let bay=f.L/n;
 for(let j=0;j<n;j++){
   const l=bay*j+.087,r=bay*(j+1)-.074,p=l+bay*(j%2?.405:.315);
   if(l>.5)f.box('trim',l,y+1.521,.079,.019,3.042,.014,steel);
   if(lab){
     for(let s of [-1,1])closed(J,f,p+s*.418,y,.773,.098,2.308,-s,0x919389);
     // A dark glass vision panel and open return grille, as read from the corridor.
     const a=p+1.772,b=Math.min(a+2.624,r-.289);
     f.box('inside',mid(a,b),y+1.689,.095,b-a,1.252,.032,0x344346);
     glassBay(J,f,a,b,y+1.068,1.242,{offset:.148,bar:ink,weight:.039,solid:false});
     vents(J,f,p,y+2.644,.112,1.415,.171)
   }else{
     closed(J,f,p,y,.954,.097,2.298,j%2?1:-1,0xac7950);
     const X=.5*(p+r+1.141);
     f.box('inside',X,y+1.694,.088,1.514,1.061,.038,0x455459);
     glassBay(J,f,X-.753,X+.753,y+1.167,1.058,{bar:ink,offset:.134,solid:false})
   }
   const plaque=p+(lab?1.244:.88);
   f.box('trim',plaque,y+1.566,.121,.45,.214,.039,0xa9acaa);
   f.box('inside',plaque,y+1.571,.146,.418,.167,.017,lab?0x346061:0x536369);
   f.box('matt',plaque-.071,y+1.582,.158,.198,.019,.006,0xe4e1d8);
   if(!((j+i)%3))f.box('inside',plaque,y+1.182,.109,.113,.185,.062,0x3b4342)
 }
}
function hall(J,x,z,u,v,name,n,m,i){
 let w=u-x,h=v-z,c=mid(z,v),p=i<2?0:1;
 facing(J,J.axis(x,z,u,z),n,i===1||i===3,i);
 facing(J,J.axis(u,v,x,v),m,i===0||i===2,i);
 for(let f of [J.axis(x,v,x,z),J.axis(u,z,u,v)]){
   entry(J,f,y,2.948,[[h/2,h-.115,name,-1]],{bar:ink});
   pad(J,f,0,h,y+2.953,H-2.953,0,cream,'plaster',.157);
   f.box('beacon',h*.5,y+2.861,.049,.461,.128,.071,0x4dbd9a)
 }
 J.block('hall',x-.062,z,u+.062,v,y+3.04,y+3.11,white);
 for(let j=0;j<=Math.floor(w/1.2);j++){
   let X=x+.124+j*1.2;
   J.box('trim',X,y+3.037,c,.016,.015,h,0x96999a);
   if(j%3===1)strip(J,X,y+3.008,c,.93,.193);
   if(j%6===3)J.shape('inside','cyl1_10',[X,y+3.011,c],[.066,.052,.066],0xe3dfd4)
 }
 for(let s of [-1,1]){
   J.box('inside',mid(x,u),y+.009,c+.672*s,w,.013,.052,0x565c5a);
   J.box('trim',mid(x,u),y+3.036,c+.45*s,w,.019,.015,steel)
 }
 for(let f of [J.axis(x,z,x,v),J.axis(u,v,u,z)]){
   label(J,f,h*.5,y+2.699,.122,1.352,.271,p?'南区  ·  2F':'北区  ·  2F')
 }
}
export function crossGalleries(J){
 for(let side=0;side<2;side++){
    let [x,z,u]=galleries[side*2],v=galleries[side*2+1][3];
    for(let X of [x,u]){
      let oz=side?44.91:.99,f=J.axis(X,oz,X,side?65.3:21.48);
      for(let [l,r] of [[0,z-oz],[galleries[side*2][3]-oz,galleries[side*2+1][1]-oz],[v-oz,f.L]]){
        pad(J,f,l,r,y,H,0,0x6a7173,'plaster',.176);
        for(let t=l+2.997;t<r-.656;t+=4.947){
          if(X===x)
            closed(J,f,t,y,1.021,.119,2.327,-1,0x976943);
          else closed(J,J.axis(u,oz+f.L,u,oz),f.L-t,y,1.021,.119,2.327,1,0x916752)
        }
      }
    }
    den(J,side?'一科 · 南区横廊':'一科 · 北区横廊',[x,z,u,v],y-.681,one[2]+.277,7.58,()=>{
      for(let j=side*2;j<side*2+2;j++)hall(J,...galleries[j],j)
    })
 }
}
