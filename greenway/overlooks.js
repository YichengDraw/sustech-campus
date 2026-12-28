import {crescents,evenly,quadCollision,wideBeam,widths} from './course.js';


function arcShade(k,r,region){
 const {a,b,side:s}=region, top=3.389;
 const P=(d,u,h)=>r.at(d,s*u,h), collision=quadCollision(k);
 const stations=evenly(a,b,5.1),areas=[];
 const glassTint=0xd8ddda;
 for(let i=1;i<stations.length;i++){
    const l=stations[i-1],m=stations[i];
    const sides=[-1.938,3.281,4.923],roof=v=>top+(v+1.938)*.017;
    // Radial rafters and alternating diagonal stiffeners. Use a single
    // triangulation for the canopy glass and its upper collision surface.
    for(let j=1;j<sides.length;j++){
       const u=sides[j-1],v=sides[j];
       const A=P(l,u,roof(u)),B=P(m,u,roof(u)),C=P(m,v,roof(v)),D=P(l,v,roof(v));
       k.face('shade',A,B,C,D,glassTint);
       collision.quad(A,B,C,D);
       const diag=(i+j)%2===0?[A,C]:[B,D];
       wideBeam(k,'enamel',...diag,.092,.138,0xc1beb8);
       if(j===1)wideBeam(k,'enamel',A,D,.195,.255,0xb0ada6);
       else wideBeam(k,'enamel',A,D,.183,.192,0xb2afa8);
       if(i===stations.length-1)wideBeam(k,'enamel',B,C,.196,.237,0xbcbbb6)
    }
    for(let u of sides){
       let v=roof(u),rightmost=u===sides[2],edge=u<0||rightmost;
       for(let [n,q] of [[l,(l+m)*.5],[(l+m)*.5,m]]){
          const t=edge?0xbab9b3:0xa4a19a;
          wideBeam(k,'enamel',P(n,u,v),P(q,u,v),edge?.124:.162,edge?.225:.3,t);
          wideBeam(k,'web',P(n,u,v+.117),P(q,u,v+.117),edge?.136:.193,.018,0x898c8c)
       }
    }
 }
 for(let d of stations){
    const theta=r.basis(d).yaw;
    k.box('enamel',...P(d,3.281,top*.5),.217,top+.036,.308,0xcfcac1,theta,true);
    k.box('web',...P(d,3.281,.145),.255,.289,.371,0x979694,theta);
    wideBeam(k,'enamel',P(d,3.279,top-.43),P(d,2.321,top-.058),.158,.14,0xa8a59f)
 }
 // Parallel bench arcs. Each board is shorter at the inner radius, with
 // radial seams and a slim fascia that catches direct sunlight below the roof.
 for(let i=1;i<stations.length;i+=2){
    const d=stations[i];
    const [x,y,z]=P(d,1.662,top-.314);
    k.shape('enamel','cyl1',P(d,1.662,top-.161),[.082,.071,.082],0x6e6a64);
    k.shape('led','cyl1',P(d,1.662,top-.199),[.074,.008,.074],0xe8e2d4);
    k.out.lights.push({x,y,z,intensity:14.15,radius:7.68,c:0xffebcb,aim:P(d,.121,.027),cone:.307,inner:.713});
 }
 const rows=evenly(a+1.42,b-1.41,.51);
 const seatBase=2.67;
 for(let i=1;i<rows.length;i++){
    let d=rows[i-1],e=rows[i];
    let ends=1-Math.max(0,1-Math.min(i,rows.length-i)/3.6)**2;
    const front=seatBase-.345*ends,rear=seatBase+.376*ends;
    const at=(v,h,u=0)=>P(v,front+u*(rear-front),h);
    let t=k.pick([0xb8825c,0xc28366,0xae704a,0xbb7850]);
    for(let j=0;j<3;j++){
      const d1=d+(e-d)*j/3,d2=d+(e-d)*(j+1)/3-.006;
      const p=at(d1,.447,1),q=at(d2,.447,1),a0=at(d2,.447),b0=at(d1,.447);
      if(s===1)k.face('planks',p,q,a0,b0,t,k.uv(.22,.433,d1*.55));
      else k.face('planks',b0,a0,q,p,t,k.uv(.22,.433,d1*.55))
    }
    wideBeam(k,'slats',at(d,.411),at(e,.411),.046,.077,0xaf684a);
    wideBeam(k,'slats',at(d,.406,1),at(e,.406,1),.038,.086,0xa66b45);
    wideBeam(k,'web',at(d,.341,.51),at(e,.341,.51),.384,.103,0x614236);
    let mid=(d+e)*.5,theta=r.basis(mid).yaw;
    if(i%3===1)k.box('web',...P(mid,seatBase,.186),.123,.344,.325,0x6e5344,theta);
    k.collision(...P(mid,seatBase,.217),e-d+.025,.434,rear-front,theta);
    if(i>2&&i<rows.length-3&&i%5===0){
       const [x,y,z]=P(mid,seatBase-.076,.445),target=P(mid,-.8,.51);
       k.seat(x,y,z,Math.atan2(target[0]-x,z-target[2]),'月光桥弧形木凳');
       areas.push({pos:P(mid,1.576,0),focus:[x,y,z]})
    }
 }
 // Additional expansion seams make the curved plank apron readable underfoot.
 for(let d=a-.07;d<b+.14;d+=.143){
   const paint=k.rnd()>.67?0x76412d:0x86543a;
   wideBeam(k,'joints',P(d,1.69,.003),P(d,4.65,.003),.007,.003,paint)
 }
 collision.commit();
 k.out.samples.seats.push(...areas.slice(2,3))
}
export function crescentsOfMoon(k,r){
 for(const arc of crescents)arcShade(k,r,arc)
}

