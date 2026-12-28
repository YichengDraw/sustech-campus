// Public reference images show one speaker pointing at the mobile panel and
// two speaking from a fixed lectern. Use the walker's actor hand constraints
// so a page key is reachable from the corresponding side of each lectern.
import {PI,TAU,clamp} from '../kit.js';
export function mobilePose(t){
 const a=t*t*(3-2*t);
 return [.311-.045*a,11.367-.25*a,.258*a]
}
export function explain(T,id,e){
 function palm(){return {p:new T.Vector3(),dir:new T.Vector3(),amount:1,grip:.079,roll:0}}
 let left,right;
 return function(a,time){
    if(!a.hands){
      left=palm();right=palm();a.hands=[left,right]
    }else [left,right]=a.hands;
    const wave=.5+.5*Math.sin(time*.893+id),idle=Math.sin(time*1.872+id*1.227);
    const lift=(.5+.5*Math.cos(time*.764+id*2.097))**3;
    const press=a.press||0;
    const set=(h,x,y,z,dx,dy,dz,g)=>{
      h.p.set(x/a.scale,y/a.scale,z/a.scale);h.dir.set(dx,dy,dz).normalize();h.grip=g
    };
    if(id!==2){
       const y=id===1?1.193:1.071,buttonX=id===1?.27:.348;
       const reach=id===1?.399:.412,idleY=.031*wave;
       // The near hand stays clear of the two raised microphones. A
       // descending wrist meets the small key only at the end of its path.
       const select=id===0?.285:.246;
       set(left,select+(buttonX-select)*press,
          y+(1-press)*(.041+idleY)+.039*Math.sin(PI*press),
          .327+.033*wave+(reach-.327-.033*wave)*press,-.219,-.021-.406*press,.944,.107+.057*wave);
       set(right,-.284-.089*lift,y+.02+.263*lift+.011*idle,.358+.087*lift,-.128,.43*lift-.021,.968,.07+.056*wave);
       a.head=.229*Math.sin(time*.561+id*2.211)+.226*press;
       a.nod=.037+.059*idle+.377*press;
       a.posture=.023+.021*lift+.118*press;
    }else{
       // The screen moves on casters. Aim at the right side of the active
       // picture in both orientations, stopping a few centimetres short of
       // the glass. Transform this target into the presenter's shoulder frame.
       const point=(.5+.5*Math.cos(time*.873-.177))**2;
       const reach=Math.max(point,.938*press),swing=e.cart?.phase||0;
       const [screenX,screenZ,tilt]=mobilePose(swing);
       const x=screenX-(.639-.238*tilt)*Math.cos(tilt);
       const z=screenZ+(.639-.238*tilt)*Math.sin(tilt);
       const dx=x+1.007-.133,dz=z-11.001-.115;
       const c=Math.cos(.479),s=Math.sin(.479);
       const px=-dx*c-dz*s,pz=dx*s-dz*c;
       a.pointing=true;
       set(left,.127+.057*wave,.919+.073*wave,.164+.064*wave,-.59,-.453,.445,.323);
       const bend=Math.sin(PI*reach);
       set(right,-.281+(px+.281)*reach,
           1.043+.414*reach+.032*idle,.258+(pz-.258)*reach+.087*Math.sin(PI*reach),
           -.148-.733*reach+.229*bend,.381*reach+.149*bend+.032,.947-1.051*reach+.29*tilt*reach+.226*bend,.28*(1-reach));
       right.wrap=clamp((reach-.18)*1.352,0,1);
       a.head=.287-.927*reach+.094*idle;
       a.nod=.063-.127*reach;
       a.posture=.018+.034*reach
    }
 }
}
