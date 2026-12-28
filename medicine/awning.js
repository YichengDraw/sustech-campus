// Intermittent top-hung opening lights, as seen between the aluminium bands
// in the exterior photograph. The sash is supported on two stainless stays.
export function awning(k,f,x,w,low,h,open){
 const v=h-low,root=k.root||k;
 if(w<.421||v<.37)return;
 const a=.119,b=open?a+.244:a+.014,s=.042;
 const p=(x,y,d)=>f.at(x,y,d);
 const panel=(mat,u,t,r,q,col)=>{
   const Y=(v0)=>h-v0*v,d=(v0)=>a+(b-a)*v0;
   root.face(mat,p(u,Y(q),d(q)),p(t,Y(q),d(q)),p(t,Y(r),d(r)),p(u,Y(r),d(r)),col)
 };
 panel('vision',x+s,x+w-s,s/v,1-s/v,0x5f8b87);
 panel('sealBay',x,x+s,0,1,0x273538);
 panel('sealBay',x+w-s,x+w,0,1,0x334347);
 f.box('sealBay',x+.5*w,h-.02,a-.027,w,.062,.097,0x293d42);
 f.box('sealBay',x+.5*w,low+.021,b-.029,w,.069,.083,0x27393e);
 if(!open)return;
 for(let t of [x+.035,x+w-.035]){
   root.face('sealBay',p(t,low+.018,.036),p(t,low+.018,b-.018),p(t,h,a-.029),p(t,h,.039),0x455353);
   root.beam('steel',p(t,low+.194,.044),p(t,low+.077,b-.074),.009,0x88989a,1,4)
 }
}
export function details(k,b,f,j,lo,hi,real){
 if(f.L<4.54||hi-lo<1.258||j<=1)return;
 const n=Math.max(1,Math.round(f.L/1.665)),w=f.L/n;
 const seed=Math.round((f.at(0,0)[0]+73.019)*1.32+3.73*f.at(0,0)[2]+j*8)%14;
 for(let i=0;i<n;i++){
   const x=w*i,q=(seed+i+70)%14;
   const y=lo+(hi-lo)*.72;
   if(q===1||q===2||q===4||q===11){
    const hinge=q===4||q===2;
    const top=y-.051,base=Math.max(lo+.109,top-1.278);
    if(hinge&&(j+i+seed)%3===0&&f.L>7.39)awning(k,f,x+.048,w-.096,base,top,true);
    else if(real&&j!==3&&q!==11){
      const tone=q===4?0xc0b89e:0xbbc9c9;
      const gl=f.L>18.0?1.23:1.025;
      f.side('backing',x+.063,x+w-.063,Math.max(lo+.116,y-gl),y-.027,-.163,tone);
      f.box('sealBay',x+.5*w,Math.max(lo+.116,y-gl),-.164,w-.052,.039,.044,0x5e6b6a)
    }else if(!real&&q!==11){
      const tone=q===4?0x879eab:q===2?0x637c87:0x9bb2bc;
      f.side('steel',x+.081,x+w-.084,base,top,.025,tone);
      f.side('sealBay',x+.062,x+w-.064,base-.028,base+.019,.029,0x364851)
    }
   }
 }
}
