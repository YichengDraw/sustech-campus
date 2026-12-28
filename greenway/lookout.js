// Public photo pair art-hike-1 and art-detail-sina-6. Local x follows the
// viaduct towards the hill, z runs from the kerb to the glazed edge.
import {timber,evenly,quadCollision,wideBeam} from './course.js';
import {rand} from '../science/kit.js';

const brass=0xb77732,ash=0xd69b53,bronze=0x5c4836,stainless=0xc1c1bb;
const grain=[0xb67a3d,0xc38949,0xb9773a,0xb37738,0xc18442,0xb3773e,0xb87a37];
export function timberLookout(k,r){
 const {a,b,w}=timber,mid=(a+b)/2,L=(b-a)/2,inset=1.795,B=inset+w;
 const {dx,dz,x,z,y:g,yaw}=r.basis(mid),f=k.axis(x,z,x+dx,z+dz);
 const A=(s,v,h=0)=>f.at(s,g+h,v),axis=(s,v,t,u)=>{
   let p=A(s,v),q=A(t,u);return k.axis(p[0],p[2],q[0],q[2])
 };
 const box=(id,s,v,h,W,D,H,t,solid=false)=>f.box(id,s,g+h,v,W,H,D,t,solid);
 const at=(s,v,h=0)=>r.at(s+mid,v,h),bevel=(s,v,h=0)=>{
   const q=at(s,v,h),p=A(s,v,h),u=Math.min(1,Math.max(0,(v-1.745)/3.14));
   return [p[0]*u+q[0]*(1-u),p[1]*u+q[1]*(1-u),p[2]*u+q[2]*(1-u)]
 };
 const W=(s,v)=>bevel(s,v,.024),top=3.243,ceiling=3.039;
 const collision=quadCollision(k),rng=rand(9229518);
 const tone=()=>grain[Math.floor(rng()*grain.length)];
 const near=fn=>k.nearby(x,z,'metal',fn);
 const detail=fn=>k.nearby(x,z,'fix',fn);
 const strip=(id,s,t,v,u,y,h,d,color)=>wideBeam(k,id,A(s,v,y),A(t,u,y),d,h,color);
 const post=(id,s,v,S,V,c)=>{
    let low=W(s,v)[1]-g-.054;
    box(id,s,v,(top+low)/2,S,V,top-low,c)
 };
 // The orthogonal gallery lands on a short tapered floor. It meets both the
 // curved road and the level outer edge, keeping the transverse slope gentle.
 const ramps=evenly(-L,L,.484),zCuts=[1.772,2.86,4.888,B];
 for(let i=1;i<ramps.length;i++){
    const s=ramps[i-1],t=ramps[i];
    for(let j=1;j<zCuts.length;j++){
       let v=zCuts[j-1],u=zCuts[j];
       const rect=dy=>[bevel(s,u,dy),bevel(t,u,dy),bevel(t,v,dy),bevel(s,v,dy)];
       collision.quad(...rect(.024));collision.quad(...rect(-.432).reverse());
       k.face('joints',...rect(.011),0x5a5045);k.face('web',...rect(-.432).reverse(),0x9a9a92);
    }
    const lo=mid+s,hi=mid+t;
    k.face('paint',r.at(lo,1.879,.009),r.at(hi,1.879,.009),r.at(hi,-1.758,.009),r.at(lo,-1.758,.009),0xab5137,
       k.uv((hi-lo)/1.861,1.97,s*.45,.172));
 }
 for(let [v,u]of [[1.772,2.86],[2.86,4.888],[4.888,B]]){
    const n=Math.round((u-v)/.137),q=(u-v)/n;
    for(let j=0;j<n;j++){
       let l=v+j*q,e=l+q-.006;
       const left=-(j%2?.53:1.84),right=j%2?1.922:.752;
       for(let [s,t]of [[-L,left],[left+.004,right],[right+.004,L]]){
          const tone=[0x89847a,0x857e78,0x79756c,0x918579,0x877f71][Math.floor(5*rng())];
          k.face('oak',W(s,e),W(t,e),W(t,l),W(s,l),tone,k.uv((t-s)/2.734,q/.786,rng()*2,rng()))
          // A flush, dark seam closes the narrow reveal over the backing.
          // Keep its elevation continuous with both sloped board surfaces.
          const E=l+q;
          k.face('joints',W(s,E),W(t,E),W(t,e),W(s,e),0x4f483f);
          if(t<L)k.face('joints',W(t,E),W(t+.004,E),W(t+.004,l),W(t,l),0x544d43);
       }
    }
 }
 // Deck edge, support at the service end and visible steel cross beams.
 for(let s of [-1,1]){
    let a=s*L;
    const lo=bevel(a,1.843,-.211),hi=bevel(a,B,-.211);
    wideBeam(k,'slats',lo,hi,.106,.452,0x845834);
    wideBeam(k,'web',bevel(a,1.834,-.448),bevel(a,B,-.448),.121,.086,0x737379);
    f.solid(a,g+1.57,(inset+B)*.5,.169,3.5,B-inset+.061);
    post('terracotta',a,inset+.079,.155,.214,ash);post('terracotta',a,B-.088,.152,.165,ash);
 }
 box('terracotta',0,B,-.199,2*L+.18,.11,.434,brass);
 box('web',0,B,-.448,2*L+.21,.148,.058,0x706c64);
 for(let s of [-L+.16,-1.136,.709,L-.16]){
    wideBeam(k,'web',bevel(s,1.586,-.495),A(s,B,-.495),.168,.244,0x828481);
    if(s<.2)wideBeam(k,'web',bevel(s,1.203,-.614),A(s,6.167,-.484),.179,.204,0x787c7e)
 }
 const base=A(1.671,3.972),lower=k.H(base[0],base[2])-g-.124;
 if(lower<-.76){
    let h=-.362-lower;
    box('wall',1.671,3.972,lower+.128,2.879,3.683,.689,0xc3c1b7,true);
    box('terracotta',1.671,3.972,lower+h*.5,2.192,3.314,h,0x757674,true);
    for(let i=0;i<6;i++){
       const u=2.318+i*.613;
       if(u<5.62)for(let s of [.54,2.804])box('web',s,u,lower+h*.5,.09,.111,h,0x696c6d)
    }
    for(let j=1;j<4;j++)box('web',1.671,3.972,lower+j*h*.25,2.247,3.386,.064,0x4d5458);
    wideBeam(k,'web',A(-2.511,5.009,-.413),A(.564,4.828,Math.max(lower+.417,-2.716)),.224,.281,0x727776)
 }
 // The low reflective canopy runs continuously over the bay. The taller
 // louvred box is inset to leave the slatted wall visible at its front.
 const caseCenter=1.682,caseDepth=3.487,caseWidth=2.081,caseZ=3.971;
 // A wider lower plinth is concealed by the boards; only the upper
 // equipment enclosure rises above the horizontal soffit.
 box('terracotta',1.519,4.482,1.447,2.389,4.481,3.191,0x604129,true);
 box('terracotta',caseCenter,caseZ,(4.466+ceiling)*.5,caseWidth,caseDepth,4.466-ceiling,0x76472d,true);
 box('slats',0,(B+inset)*.5,(top+ceiling)*.5,2*L+.152,w+.168,top-ceiling,0xcb8c46,true);
 box('web',0,(B+inset)*.5,top+.011,2*L-.042,w-.024,.023,0x9b988f);
 for(let u of [inset+.191,B-.186])box('terracotta',0,u,top+.038,2*L-.074,.053,.065,0x9b785a);
 for(let v=inset+.533;v<B-.114;v+=.487)box('web',0,v,top+.034,2*L-.054,.035,.035,0x82766a);
 box('slats',caseCenter,caseZ,4.503,caseWidth+.112,caseDepth+.128,.104,0xc9863d);
 box('web',caseCenter,caseZ,4.561,caseWidth+.035,caseDepth+.045,.022,0x968c7a);
 for(let v of [2.136,5.827])for(let j=0;j<3;j++){
    let s=.992+j*.692;
    box('terracotta',s,v,3.875,.634,.059,1.096,0x86684a);
    box('acoustic',s,v-(v<4?.033:-.033),3.879,.564,.047,1.038,0x928272)
 }
 for(let j=0;j<7;j++)for(let s of [.594,2.769]){
    const U=3.341+j*.166;
    box('oak',s,caseZ,U,.121,caseDepth+.081,.126,tone())
 }
 // Shiplap boards on the lift enclosure, with recess shadow behind each joint.
 for(let j=0;j<18;j++){
    const h=.107+j*.168;
    box('oak',.302,4.509,h,.11,4.601,.144,k.tint(tone(),.939));
    box('joints',.297,4.513,h+.079,.042,4.588,.012,0x423323);
    if(j<3||j===9||j===10){
       box('oak',.261,4.509,h-.067,.028,4.608,.016,0xb38853)
    }
    box('oak',1.532,6.748,h,2.344,.104,.143,tone());
    if(j%2)for(let v of [3.15,4.022,4.994,6.094]){
       box('rivets',.318,v,h-.084,.021,.053,.043,0x34281b)
    }
 }
 for(let s of [1.124,2.152]){
    box('acoustic',s,2.089,1.262,.998,.082,2.583,0x545b60);
    for(let i=1;i<7;i++)box('rivets',s-.497+i*.144,2.046,1.262,.014,.012,2.58,0x6b6b68);
 }
 // Bronze fins. Counts follow the 2026 exterior photograph, including the
 // slight double width at the service door and the recessed trim.
 for(let s of [-L,L]){
    let a=s>0?31:29;
    for(let j=1;j<a;j++){
       let v=inset+.108+j*(w-.219)/a;
       post('upright',s,v,.167,j===19?.16:.091,tone())
    }
    for(let v of [inset+.917,inset+2.329,inset+3.719,B-.936]){
       if(s<0&&v>inset+1.136)continue;
       post('upright',s*.962,v,.171,.086,tone())
    }
 }
 for(let h of [.107,1.145,2.46,3.025])box('slats',1.762,B-.079,h,2.148,.127,.096,ash);
 for(let j=0;j<5;j++)post('upright',.867+j*.413,1.936,.147,.168,0xbb7335);
 for(let s of [-L,L]){
    post('slats',s,2.011,.19,.361,ash);
    post('slats',s,B-.251,.181,.318,0xad7137)
 }
 box('slats',0,1.835,2.879,2*L+.16,.226,.319,ash);
 box('slats',0,1.796,2.707,2*L+.162,.116,.043,0x774a27);
 for(let s=.819;s<L-.027;s+=.212)post('upright',s,B-.116,.086,.145,tone());
 f.solid(1.754,g+1.521,B-.087,2.091,3.159,.183);
 for(let u of [inset+.096,B-.088])post('terracotta',u<4?.469:.804,u,.191,.201,0xb87938);
 // A fixed bench and stainless glass shoe. Metal brackets clamp the panes
 // without a timber pier in the sight line.
 // An independent fit of 48 observations in two portrait views gives a
 // 1.291 m post pitch, a 1.19 m upper rail, and a short return at the bench.
 const seat=-2.506;
 post('slats',-2.678,B-.219,.337,.321,0xac713a);
 box('slats',-2.666,7.52,1.533,.311,.636,3.007,0x965b2f,true);
 for(let y of [.732,2.359])box('joints',-2.507,7.531,y,.013,.641,.007,0x56402a);
 k.beam('rivets',A(-2.482,7.117,1.046),A(-2.482,7.882,1.046),.018,stainless,1,12);
 for(let z=2.857;z<7.119;z+=.115){
    let y=.423+W(seat,z)[1]-g-.024;
    box('oak',seat,z,y,.491,.101,.064,tone());
    box('upright',seat+.222,z,y-.184,.044,.101,.348,tone())
 }
 f.solid(seat,g+.229,(7.119+2.857)*.5,.492,.452,7.119-2.857+.095);
 for(let z of [3.376,4.488,5.641,6.686]){
    let [px,py,pz]=W(seat+.039,z);
    k.seat(px,py+.431,pz,Math.atan2(dx,-dz),'林冠桥木廊长椅')
 }
 const panes=[-2.513,-1.222,.069,.728],V=B-.084;
 const glass=axis(.728,V,-2.513,V);
 const clips=0xb1b2ad;
 for(let i=0;i<panes.length;i++){
    let s=panes[i];
    k.beam('rivets',A(s,V,.026),A(s,V,1.182),.014,clips,1,12);
    if(!i)continue;
    let t=panes[i-1];
    k.face('clear',A(s-.015,V,.098),A(t+.015,V,.098),A(t+.015,V,1.158),A(s-.015,V,1.158),0xdaecf3);
    for(let h of [1.046,1.19])k.beam('rivets',A(s,V,h),A(t,V,h),h===1.19?.017:.019,stainless,1,12);
    box('slats',(s+t)*.5,V,.069,s-t,.072,.062,bronze)
 }
 f.solid((panes[0]+panes.at(-1))*.5,g+.602,V,panes.at(-1)-panes[0],1.204,.064);
 near(()=>{
   for(let s of panes){
      box('rivets',s,V,.061,.108,.086,.067,0xb2aea5);
      for(let t of [-1,1])for(let h of [.298,.874]){
         box('rivets',s+.032*t,V-.002,h,.055,.036,.078,0x9d9f99)
      }
   }
   k.print('railNotice',glass,1.305,g+.736,.381,.237,.007);
   for(let u=2.325;u<B;u+=1.102)
       strip('joints',-L+.03,L-.036,u,u,ceiling-.004,.009,.01,0x694936);
   for(let s=-L+.036;s<L-.05;s+=1.346)
       strip('joints',s,s,inset+.024,B-.073,ceiling-.004,.009,.01,0x694936);
   for(let i=0;i<4;i++){
      const s=-2.616+i*.731;
      box('joints',s,2.126,ceiling-.052,.004,.076,.094,0x734f35)
   }
 });
 detail(()=>{
   for(let s of panes){
      for(let v of [-.024,.024])k.shape('rivets','cyl1_6',A(s+.021,V+v,.101),[.007,.012,.007],0xb4aca3,yaw)
   }
   for(let h of [.298,.874])for(let s of panes)
      k.shape('rivets','sphere',A(s,V-.021,h),[.009,.009,.007],0x73746f,yaw);
   for(let u=3.104;u<7.142;u+=.69)for(let v of [seat-.156,seat+.184])
     k.shape('rivets','cyl1',A(v,u,W(v,u)[1]-g+.433),[.004,.003,.004],0x4f4137,yaw)
 });
 for(let u of [6.103,7.479]){
   const s=-1.1;
   k.shape('enamel','cyl1_20',A(s,u,ceiling-.006),[.084,.018,.084],0x494c45,yaw);
   k.shape('rivets','cyl1_20',A(s,u,ceiling-.014),[.072,.004,.072],0x948979,yaw);
   k.shape('led','cyl1_20',A(s,u,ceiling-.017),[.061,.006,.061],0xfff2de,yaw);
   const [x,y,z]=A(s,u,ceiling-.168);
   k.out.lights.push({x,y,z,intensity:16.75,radius:5.191,c:0xffe8cb,aim:[x,y-2.872,z],cone:.417,inner:.806})
 }
 k.out.samples.seats.push({pos:W(seat+.936,5.641),focus:W(seat+.037,5.641).map((v,i)=>v+(i===1?.457:0))});
 k.out.samples.lookout=[at(-1.066,0),W(-1.066,3.498),W(-1.066,6.692),W(-1.866,6.612)];
 k.out.gallery={A,W,at,g,f,mid,L,V};
 collision.commit()
}
