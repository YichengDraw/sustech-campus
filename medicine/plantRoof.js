// The continuous white upstand and dark louvres are traceable on the
// September oblique views. Plant groupings and duct runs inside this line
// are approximated, keeping the atrium, masonry cores and parapets clear.
import {inside,path} from './geometry.js';
import {rand} from '../science/kit.js';
const cast=0xc3cdd1,alloy=0xa7b5bd,deep=0x394958,ivory=0xedece5,roof=0xd8d8cd,silver=0xd8dcdd;
export function mechanical(k,b,f,top,offset,housings,far){
 const edge=f.at(offset-1.16), atrium=b.hole?path(b.hole,3.2,12).at(.91):null;
 const key=b.t.key;
 const seed=rand(2401+key.charCodeAt(0));
 const reserves=housings.map(([x,z,w,d,h])=>[x-w*.5-.22,z-d*.5-.14,x+w*.5+.22,z+d*.5+1.77]);
 if(key==='D')for(let j=0;j<8;j++){
   const x=31+j*4.26,z=-50.07-j*1.913;reserves.push([x-2.15,z-2.15,x+2.15,z+2.15])
 }
 const accepts=(x,z,w,d)=>{
   const l=x-w*.5,r=x+w*.5,a=z-d*.5,c=z+d*.5;
   if(reserves.some(([u,v,y,h])=>r>u&&l<y&&a<h&&c>v))return false;
   if(![[l,a],[l,c],[r,a],[r,c],[x,z]].every(p=>inside(p,edge)&&!(atrium&&inside(p,atrium))))return false;
   reserves.push([l-.18,a-.22,r+.18,c+.22]);return true
 };
 const box=(x,y,z,w,h,d,t=cast,mat='backing')=>k.box(mat,x,y+top,z,w,h,d,t);
 const post=(x,z,h,y,r,c,div=8)=>k.beam('backing',[x,y+top,z],[x,h+top,z],r,c,1,div);
 function plenum(x,y,z,w,d,h,n,tint){
   const q=y+h;
   box(x,y+h*.5,z,w,h,d,tint);
   if(far){
    box(x,q+.013,z,w*.76,.042,d*.69,0x7a898e);
    return
   }
   for(const a of [-1,1]){
    box(x+w*.503*a,y+h*.47,z,.019,h*.75,d*.852,0x3a4b53);
    if(d>1.24)box(x+w*.516*a,y+h*.47,z,.055,h*.851,.086,silver)
   }
   const r=Math.min(.393*d,.368*w/n);
   box(x,q-.043,z,w+.079,.112,d+.065,ivory);
   for(let j=0;j<n;j++){
    const xx=x+w*((j+.5)/n-.5);
    post(xx,z,q+.053,q+.009,r*1.05,deep,12);
    post(xx,z,q+.078,q+.044,r*.72,0x495762,12);
    post(xx,z,q+.125,q+.071,r*.241,0x99a7a9);
    box(xx,q+.11,z,1.84*r,.024,.046,alloy);
    box(xx,q+.11,z,.046,.024,1.81*r,alloy)
   }
   box(x+.409*w,y+h*.5,z+.506*d,.061,h,.058,alloy);
   box(x-.407*w,y+h*.5,z+.506*d,.061,h,.058,alloy)
 }
 for(const [x,z,w,d,h]of housings){
   if(far){
    box(x,h*.5,z,w,h,d,0xb9bdbe);box(x,h+.066,z,w,.13,d,0xe2e5e4);
   }else{
    const n=Math.floor(w/1.16);
    for(let i=1;i<n;i++)box(x+(i/n-.5)*w,h*.507,z+d*.5+.006,.028,h*.98,.026,0x828b8f);
    for(let m of [-1,1]){
     box(x+w*.5*m,h*.49,z+.02,.052,h*.81,d*.67,0x85959a);
     box(x+(w*.5+.047)*m,h*.49,z,.07,h*.81,d*.67,0xb0b7ba,'slotted')
    }
    for(let m of [-.4,.4])box(x+m*w,h+.177,z,.089,.16,d+.149,0xc4cbce);
    box(x-w*.299,h+.153,z+d*.112,1.042,.115,.895,0xb8c1bd)
   }
   const n=Math.max(1,Math.min(4,Math.floor(w/3)));
   for(let i=0;i<n;i++){
    const p=x+w*(i+.51)/n-w*.5;
    const h1=h+.637+(i%2)*.374,q=.344+i%2*.126;
    if(h<3.2&&i%2===1)plenum(p,h+.137,z,2.02,1.249,.714,2,silver);
    else{
     post(p,z,h1,h+.121,q,alloy);
     post(p,z,h1+.148,h1,q*1.253,ivory);
     if(!far)post(p,z,h1+.183,h1+.145,q*.83,deep)
    }
   }
 }
 // Pack short groups inside the rounded roof. Adjacent condensers share
 // a riser, two insulated lines, a raised duct and a recessed plinth.
 const bounds=[0,2].map(j=>Math.min(...edge.map(p=>p[j/2]))), [x0,z0]=bounds;
 const x1=Math.max(...edge.map(p=>p[0])),z1=Math.max(...edge.map(p=>p[1]));
 for(let z=z0+2.25;z<=z1-1.61;z+=4.733){
  for(let x=x0+2.95;x<x1-2.;x+=5.937){
   const a=seed(),b=seed(),c=seed(),g=seed(),r=seed();
   if(c<.18||!accepts(x,z,5.69,3.72))continue;
   if(!far){
    box(x,.057,z-.54,5.48,.114,2.43,0x92999b);
    box(x,.103,z-.54,5.39,.111,2.369,0xb5bec0)
   }
   const h=1.143+.94*c;
   if(a<.36){
    plenum(x-.88,.16,z-.471,3.164,1.664,h,2,silver);
    plenum(x+1.731,.16,z-.529,1.251,1.501,h*.778,1,0xc7ced0)
   }else if(a<.78){
    for(let j=-1;j<2;j++){
     const m=x+j*1.65;plenum(m,.163,z-.726,1.434,1.689,h*(j===1?.91:1),1,j===-1?ivory:0xced5d9)
    }
   }else{
    box(x-.583,h*.442+.157,z-.652,3.843,h*.88,1.822,roof);
    if(!far){
     box(x-.77,h*.427+.157,z+.263,2.921,h*.682,.063,0x5a676c);
     box(x-.77,h*.427+.157,z+.312,2.921,h*.682,.047,alloy,'slotted')
    }
    box(x-.586,h*.881+.224,z-.652,3.997,.14,1.959,silver);
    box(x+1.947,.547,z-.638,.826,1.091,.886,alloy)
   }
   const height=2.091+1.434*b;
   if(g>.378){
     for(let j=0;j<(r>.55?2:1);j++){
      const m=x+2.051-j*.804;
      post(m,z+1.083,height,.02,.31,alloy);
      post(m,z+1.083,height+.128,height,.387,ivory);
      if(!far){
       post(m,z+1.083,height+.147,height+.118,.258,deep);
       post(m,z+1.083,height-.226,height-.299,.345,deep)
      }
     }
   }
   if(far)continue;
   box(x-.67,.533,z+.872,3.645,.594,.551,silver);
   for(let i=0;i<5;i++)box(x-2.421+.86*i,.546,z+.884,.05,.652,.63,alloy);
   for(let s of [-1,1]){
    const o=z+1.427+.109*s;
    k.beam('backing',[x-2.42,top+.376,o],[x+2.423,top+.376,o],.087,s===1?alloy:ivory);
    for(let i of [-1.95,0,1.94])box(x+i,.197,o,.081,.385,.176,deep)
   }
   for(let i of [-2.02,.753])box(x+i,.262,z+.872,.235,.52,.354,0x858e93)
  }
 }
}
