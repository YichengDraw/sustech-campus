// The 2023 public entrance rendering shows a flared first tread, flush dark
// stringer, pale grooved wall below the flight and clear balustrade above.
import {wideBeam,quadCollision} from './course.js';

export function entranceFlight(k,h,geom){
 const {baseX,topX,landing,lo,hi,N}=geom;
 const {p,box,g}=h,W=hi-lo,depth=(baseX-topX)/N,rise=landing/N;
 const K=(i,r)=>baseX-depth*i+.79*r*Math.max(0,1-i/5.5);
 const F=(i,r,y)=>p(K(i,r),hi-W*r,y);
 const top=x=>landing*(baseX-x)/(baseX-topX);
 const shell=quadCollision(k),stone=0xc8b9ac,oxidized=0x583825;
 const tread=(k0,x,u)=>p(x,k0,u);
 // Each top face and the collision ramp follow the widening of the first
 // steps separately, so the usable width agrees at the open side.
 for(let j=0;j<N;j++){
    let y=(j+1)*rise;
    const P=(r,a=0,b=0)=>tread(hi-W*r,K(j,r)+a,y+b);
    let a=F(j+1,0,y),b=P(0),c=P(1),d=F(j+1,1,y);
    // Upper and outward faces. The bottom riser runs out into the hall.
    k.face('aggregate',a,b,c,d,j%2?stone:0xcdc0b2,k.uv(depth/1.65,W/1.65,j*.219,.415));
    k.face('aggregate',P(0,0,-rise),P(1,0,-rise),c,b,0xaf9885,k.uv(W/1.93,rise/1.93,.684,j*.136));
    for(let m of [.034,.057])k.face('joints',P(.052,-m-.006,.002),P(.052,-m,.002),P(.948,-m,.002),
      P(.948,-m-.006,.002),0x655a4f,k.uv(.1,1));
    wideBeam(k,'satin',P(.011,.003,-.011),P(.988,.003,-.011),.014,.021,0x755039);
    let low=j*rise+.046,high=y+.046;
    shell.quad(F(j+1,0,high),F(j,0,low),F(j,1,low),F(j+1,1,high));
 }
 // Sloped channels, recessed joint lines and the continuous low plinth.
 for(let [v,sgn]of [[lo,-1],[hi,1]]){
    const Q=(x,y,d=0)=>p(x,v+d*sgn,top(x)+y);
    const x1=v===hi?baseX:baseX+.79;
    const at=(x,d,y)=>p(x,v+d*sgn,y);
    shell.quad(at(x1,0,0),at(topX,0,0),Q(topX,.13),at(x1,0,.09));
    if(v===hi){
       const mat=0xd6b796;
       // A second point close to the tip avoids a degenerate quadrilateral.
       function face(id,a,b,low,H,T=mat,offset=.001){
          const y=x=>typeof H==='number'?H:H(x);
          const span=Math.max(y(a),y(b))-low;
          const uv=[a*.55,low*.43,b*.55,low*.43,b*.55,y(b)*.43,a*.55,y(a)*.43];
          if(span>.0001)k.face(id,at(a,offset,low),at(b,offset,low),at(b,offset,y(b)),at(a,offset,y(a)),T,uv)
       }
       face('upright',topX,baseX-.016,.0,x=>Math.max(.016,top(x)+.051));
       const cut=baseX-.871*(baseX-topX)/landing;
       face('aggregate',topX,cut,0,.871,0xbdb4ac,.008);
       face('aggregate',cut,baseX-.008,0,x=>Math.max(.01,top(x)),0xbdb4ac,.008);
       face('web',topX,baseX-.045,0,.058,0x49423d,.014);
       for(let j=1;j<6;j++){
          let a=topX+(baseX-topX)*j/6;
          face('joints',a-.0015,a+.0013,.06,top(a),0x786654,.012)
       }
       const span=baseX-topX;
       for(let [id,L,U,t,offset]of [
          ['satin',-.404,.148,0x835237,.044],
          ['terracotta',.152,.167,0x432b20,.046],
          ['satin',-.416,-.394,0x95705a,.047]]){
           const last=Math.min(baseX,baseX+L*span/landing);
           k.face(id,Q(topX,L,offset),Q(last,L,offset),Q(last,U,offset),Q(topX,U,offset),
             t,k.uv((last-topX)/2.43,(U-L)/.934));
           if(last<baseX-.001&&U>0){
              k.face(id,Q(last,L,offset),at(baseX,offset,0),Q(baseX,U,offset),Q(last,U,offset),t,k.uv(.264,.62))
           }
       }
       wideBeam(k,'terracotta',Q(topX,.143),Q(baseX,.143),.102,.029,oxidized)
    }
    // The inner side meets the timber wall. A continuous handrail returns
    // from the open landing. Clear panels occur on the exposed edge only.
    let offset=v===hi?.023:-.058;
    wideBeam(k,'satin',Q(x1,1.147-top(x1),offset),Q(topX,1.147,offset),.047,.044,0x50341f);
    // A slightly recessed return below the handrail and two different
    // finishes make the top cap legible against both the wall and the glazing.
    wideBeam(k,'satin',Q(x1,1.17-top(x1),offset),Q(topX,1.17,offset),.043,.009,0x93694e);
    wideBeam(k,'satin',Q(x1,1.119-top(x1),offset),Q(topX,1.119,offset),.032,.016,0x2c211a);
    if(v===lo){
       wideBeam(k,'satin',Q(x1,1.147-top(x1),offset),Q(x1,1.147-top(x1),.11),.033,.039,0x50341f);
       for(let j=0;j<5;j++){
          const x=topX+(x1-topX)*j/5,H=landing*(1-j/5)+1.147;
          wideBeam(k,'satin',at(x,offset,H),at(x,.119,H-.086),.028,.024,0x67462c)
       }
       shell.quad(at(x1,0,0),at(x1,0,1.142),Q(topX,1.142),Q(topX,0));continue
    }
    for(let j=0;j<5;j++){
       let u=baseX-(baseX-topX)*j/5,q=baseX-(baseX-topX)*(j+1)/5;
       k.face('clear',Q(u-.008,.148,offset),Q(q+.008,.148,offset),Q(q+.008,1.14,offset),Q(u-.008,1.14,offset),0xc1d2ce);
       wideBeam(k,'satin',Q(u,.131,offset),Q(u,1.146,offset),.035,.026,oxidized);
       wideBeam(k,'rivets',Q(q+.024,.174,offset),Q(u-.024,.174,offset),.012,.011,0xb59b80)
    }
    shell.quad(Q(baseX,0),Q(baseX,1.14),Q(topX,1.14),Q(topX,0))
 }
 shell.commit()
}
