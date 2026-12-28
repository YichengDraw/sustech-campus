import {PI} from './kit.js';
import {Ground,Deck,Level} from './campus.js';

export function circulation(k,art){
 const {T,axis,box,block,beam,collision,face,under,uv,ramp}=k;
 const metal=0x34474b,inox=0xc6ced0,ivory=0xf1f1ea,pane=0x89b3b6;
 function plaque(f,x,y,d,w,h,tex,base='trim',col=metal){
   f.box(base,x,y,d,w+.04,h+.034,.05,col);
   f.side('sign',x-w*.5,x+w*.5,y-h*.5,y+h*.5,d+.028,0xffffff,tex)
 }
 // Both leaves share a parent and label so the player can operate a pair from either side.
 function pair(f,x,w,label,wood=false,base=Ground,open=1){
   const width=(w-.094)*.5,h=wood?2.429:2.61;
   const jamb=wood?'honey':'steel',color=wood?0x855539:metal;
   for(let sign of [-1,1])f.box(jamb,x+sign*(w*.5+.022),base+h*.5,0,.105,h+.13,.192,color);
   f.box(jamb,x,base+h+.047,0,w+.17,.121,.19,color);
   f.box('trim',x,base+.014,0,w,.023,.211,0x97a2a4);
   for(let s of [-1,1]){
     const pivot=new T.Group();pivot.name=label+(s>0?'右扇':'左扇');
     pivot.position.fromArray(f.at(x+s*(w*.5-.042),base+.016,0));pivot.rotation.y=f.a;
     k.group.add(pivot);
     under(pivot,()=>{
       const mid=-s*width*.5;
       if(wood){
         box('honey',mid,h*.5,0,width,h-.02,.079,0xb77f50);
         for(let j of [-1,1]){
           box('honey',mid,h*.5,j*.042,width-.17,h-.28,.016,0xc08b5b);
           box('trim',-s*(width-.156),1.016,j*.067,.085,.37,.041,inox);
           box('trim',-s*(width-.235),1.098,j*.115,.221,.037,.042,inox);
           box('trim',mid,.095,j*.052,width-.056,.134,.021,0x998875)
         }
       }else{
         for(let j of [-1,1]){
           box('trim',mid+j*(width*.5-.026),h*.5,0,.049,h,.078,0x435457);
           box('trim',mid,(j>0?h-.042:.066),0,width,j>0?.084:.129,.084,0x344c50);
           box('trim',-s*(width-.162),1.193,j*.106,.036,.778,.034,inox);
           for(let h of [.905,1.47])box('trim',-s*(width-.162),h,j*.061,.038,.039,.105,inox)
         }
         box('trim',mid,1.168,0,width,.039,.029,0xb3c5c2);
         face('window',[mid-width/2+.02,.061,0],[mid+width/2-.02,.061,0],
           [mid+width/2-.02,h-.046,0],[mid-width/2+.02,h-.046,0],0x6e9ba3)
       }
     });
     k.out.doors.push({pivot,angle:-open*s*1.546,size:[width,h,.092],offset:[-s*width*.5,h*.5,0],label});
   }
   return h+base+.11
 }
 function windowWall(f,slots=[],bottom=Ground,top=Level-.31,pitch=1.865){
   const cuts=[0,...slots.flatMap(r=>[r.x-r.w*.5,r.x+r.w*.5]),f.L].sort((a,b)=>a-b);
   for(let i=0;i<cuts.length-1;i++){
     const a=cuts[i],b=cuts[i+1],slot=slots.find(x=>Math.abs(x.x-(a+b)*.5)<.001);
     if(b-a<.035)continue;
     let l=bottom,r=top;
     if(slot?.door){
       l=pair(f,slot.x,slot.w,slot.door,false,bottom,slot.open||1);
       if(slot.main){
         plaque(f,slot.x,l+.48,.041,4.51,.854,art.welcome)
       }else if(slot.sign){
         plaque(f,slot.x,l+.37,.061,2.18,.598,slot.sign);
       }
     }
     if(slot?.walk)r=Deck-.14;
     const n=Math.max(1,Math.round((b-a)/pitch));
     for(let q=0;q<n;q++){
       const p=a+(b-a)*q/n,pp=a+(b-a)*(q+1)/n;
       f.side('window',p,pp,l,r,0,pane);
       f.box('steel',p,(r+l)*.5,-.008,.07,r-l,.149,metal);
       if(q===n-1)f.box('steel',pp,(r+l)*.5,-.008,.069,r-l,.149,metal);
     }
     for(const h of [l+.063,2.8,Deck-.21,6.09,r-.06]){
       if(h<l+.048||h>r-.027)continue;
       f.box('steel',(a+b)*.5,h,0,b-a,.085,.143,metal)
     }
     if(r>l+.14)f.solid((a+b)*.5,(l+r)*.5,0,b-a,r-l,.121)
   }
 }
 function balustrade(x,z,xx,zz,y0=Deck,y1=y0){
   const f=axis(x,z,xx,zz),n=Math.ceil(f.L/1.36),dy=y1-y0;
   for(let j=0;j<=n;j++){
     const start=f.L*j/n,y=y0+dy*j/n;
     f.box('rail',start,y+.54,0,.043,1.107,.05,inox);
     f.box('rail',start,y+.056,0,.152,.095,.151,0x8c9395);
     if(j<n){
       const end=f.L*(j+1)/n,h=y0+dy*(j+1)/n;
       face('window',f.at(start+.02,y+.1),f.at(end-.02,h+.1),f.at(end-.02,h+1.056),f.at(start+.02,y+1.056),0x60a0a4);
       if(Math.abs(dy)>.05)f.solid((start+end)*.5,Math.max(y,h)*.5+.55,0,end-start,Math.max(y,h)+1.1,.085)
     }
   }
   beam('rail',f.at(-.036,y0+1.095),f.at(f.L+.036,y1+1.095),.032,inox);
   beam('trim',f.at(0,y0+.137),f.at(f.L,y1+.137),.013,metal);
   if(Math.abs(dy)<.05)f.solid(f.L*.5,y0+.56,0,f.L,1.135,.092)
 }
 function stairs(x,start,end,width){
   // Two straight flights with a real landing and a separate collision ramp per flight.
   const count=13,landing=1.46,run=(start-end-landing)*.5,rise=(Deck-Ground)*.5;
   const tread=run/count,step=rise/count;
   for(let j=0;j<2;j++){
     const b=Ground+j*rise,z=start-j*(run+landing);
     for(let i=0;i<count;i++){
       const y=b+(i+1)*step;
       box('plaster',x,(y+Ground)*.5,z-(i+.5)*tread,width,y-Ground,tread+.003,0xe8e4d6);
       box('marble',x,y-.021,z-(i+.5)*tread+.011,width+.051,.049,tread+.019,0xfff7e8);
       box('trim',x,y+.006,z-i*tread-.045,width-.055,.007,.035,i===0||i===count-1?0xb9914f:0x68655b);
       if(i%3===1)box('glow',x,y-.075,z-i*tread+.002,width-.15,.023,.011,0xffebc0);
       if(y>Ground+.33)collision(x,(Ground+y-.284)*.5,z-(i+.5)*tread,width-.02,y-.284-Ground,tread)
     }
     ramp(x,z,x,z-run,width+.008,b+.061,b+rise+.056);
     for(let s of [-1,1])balustrade(x+s*width*.5,z,x+s*width*.5,z-run,b,b+rise);
     if(j===0){
       box('marble',x,Ground+rise*.5,z-run-landing*.5,width,rise,landing,0xf9f5eb,0,true);
       for(let s of [-1,1])balustrade(x+s*width*.5,z-run,x+s*width*.5,z-run-landing,b+rise);
     }
   }
 }
 function gallery(x,z,xx,zz){
   block('plaster',x,z,xx,zz,Deck-.46,Deck-.063,0xf3f2ec,true);
   block('marble',x,z,xx,zz,Deck-.066,Deck,0xf8f1df,true);
 }
 function ring(x,y,z,size){
   k.shape('glow','ring',[x,y,z],[size,size,size],0xfff1c9,0,PI*.5);
   k.shape('trim','ring',[x,y+.056,z],[size+.032,size+.032,size],0xbf9867,0,PI*.5);
   for(let j=0;j<3;j++){
     const a=j*2*PI/3,u=x+Math.cos(a)*size*.5,v=z+Math.sin(a)*size*.5;
     beam('trim',[u,y+.069,v],[u,Level-.49,v],.008,0x9c9c8e)
   }
 }
 function downlight(x,y,z,r=.076){
   beam('trim',[x,y+.016,z],[x,y-.018,z],r+.019,0xd4ccb8);
   beam('glow',[x,y-.021,z],[x,y-.029,z],r,0xfff8ed)
 }
 function consolePlant(x,z,h=1.75,y=Ground,scale=.9){
   beam('plaster',[x,y,z],[x,y+.575*scale,z],.228*scale,0xe6e5dc,1.25);
   beam('soil',[x,y+.571*scale,z],[x,y+.587*scale,z],.258*scale,0x4c3831);
   for(let i=0;i<12;i++){
     const a=k.rnd()*2*PI,r=(.16+.25*k.rnd())*scale,v=y+h*(.62+.39*k.rnd()),c=Math.cos(a),s=Math.sin(a);
     beam('bark',[x,y+.46*scale,z],[x+c*r*.61,v-.38,z+s*r*.61],.012,0x4c6538);
     const p=[x+c*r*.41,v-.58,z+s*r*.41],q=[x+c*r,v,z+s*r];
     face('interiorPlant',[p[0]+s*.155,p[1],p[2]-c*.155],[p[0]-s*.155,p[1],p[2]+c*.155],
       [q[0]-s*.245,q[1],q[2]+c*.245],[q[0]+s*.245,q[1],q[2]-c*.245],k.pick([0x639434,0x366d32,0x367943,0x49702b]))
   }
   k.floor('shadow',x-.58,z-.58,x+.58,z+.58,y+.005,0x221d18,1.16,1.16,0,0);
   collision(x,y+.33,z,.49*scale,.66,.49*scale)
 }
 function link(){
   const z0=89.16,z1=94.03,x0=53.6,x1=90.6;
   block('soffit',x0,z0,x1,z1,Deck-.345,Deck-.06,0x353e3e,true);
   block('marble',x0,z0,x1,z1,Deck-.06,Deck,0xd4d4ca,true);
   block('soffit',x0-.05,z0-.25,x1+.05,z1+.25,7.666,7.937,0xbcbab1,true);
   block('roof',x0-.064,z0-.32,x1+.064,z1+.32,7.941,8.016,0x9c9f92);
   for(const f of [axis(x0,z1,x1,z1),axis(x1,z0,x0,z0)]){
     windowWall(f,[],Deck,7.77,1.36);
     f.box('steel',f.L*.5,Deck-.09,0,f.L,.518,.134,0x303d3d);
     f.box('steel',f.L*.5,Deck+1.01,0,f.L,.065,.128,0x1b3335);
     f.box('steel',f.L*.5,7.51,0,f.L,.412,.192,0x2b3938);
     f.box('trim',f.L*.5,7.988,.243,f.L,.084,.251,0xb1b3a7);
     f.box('rail',f.L*.5,Deck+1.05,-.164,f.L,.061,.052,inox);
     for(let j=0;j<=12;j++)f.box('trim',f.L*j/12,Deck+1.01,-.091,.041,.045,.175,metal)
   }
   for(let x=x0+1.24;x<x1;x+=2.683){
     box('trim',x,7.655,91.56,.117,.056,4.62,0x847c6f);
     box('glow',x,7.609,91.56,.077,.024,1.67,0xf6e9ce)
   }
   for(let z of [89.61,93.61]){
     box('trim',72.1,Deck+.005,z,36.84,.006,.073,0x8f8c7b);
     box('strip',72.1,Deck-.354,z,36.7,.022,.096,ivory)
   }
 }
 return {pair,plaque,windowWall,stairs,balustrade,gallery,downlight,ring,consolePlant,link}
}
