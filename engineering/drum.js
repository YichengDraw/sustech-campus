// The circular structure below the north court sloping eave is visible on the
// 2022 walk at 731–734. Its function and interior are unknown. Model the exterior.
import {TAU,rand} from '../science/kit.js';
import {section} from './common.js';
import bed from './north-bed.json';
export const drumPoint=[101.233,38.844];
export function insideDrumGarden(u,v,h){
 const r=Math.hypot(u-drumPoint[0],v-drumPoint[1]);
 return r<8.05||v<54.1&&v>44.7&&u>95.9&&u<109.611||
  h>1.5&&(r<10.4||u>105&&u<122&&v>34.75&&v<42.6)
}
export function drumGarden(k){
 const [u,v]=drumPoint,{Y,beam,axis,box,face,world}=k;
 const base=Y(u,v),y=base+.026;
 const wall=k.mat.drumWall=k.mat.sand.clone();
 wall.name='浅砂面粉刷';wall.userData.cast=true;wall.color.setHex(0xffffff);
 wall.roughness=.857;wall.metalness=.012;wall.normalScale.set(.147,.147);
 wall.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
      'float dG=dot(texture2D(map,vMapUv).rgb,vec3(.28,.55,.17));diffuseColor.rgb*=clamp(.77+1.872*dG,.671,1.261);');
 };
 wall.customProgramCacheKey=()=> 'engDrum1';
 const pt=(a,r,h)=>[u+r*Math.cos(a),y+h,v+r*Math.sin(a)];
 const top=4.379,cols=24,radius=7.078;
 const span=(a,b,r)=>{const [x,,z]=pt(a,r,0),[X,,Z]=pt(b,r,0);return axis(X,Z,x,z)};
 function band(m,r,b,t,c,n=72){
   beam(m,[u,y+b,v],[u,y+t,v],r,c,1,n)
 }
 function cover(far){
   if(far)band('matt',radius,-.19,2.372,0xd8d6ce,24);
   else for(let i=0;i<72;i++){
     const a=TAU*i/72,b=TAU*(i+1)/72;
     const color=k.tint(0xd8d5ce,.952+.051*Math.cos((i-i%3)*1.674));
     const bands=[[.106,.284,.438,.893],[.284,1.704,.893,1.],[1.704,2.331,1.,.787]];
     for(let [l,h,t,s] of bands){
       const c=k.tint(color,t),d=k.tint(color,s);
       face('drumWall',pt(b,radius,l),pt(a,radius,l),pt(a,radius,h),pt(b,radius,h),
         [c,c,d,d],[(i+1)/4,l/2.28,i/4,l/2.28,i/4,h/2.28,(i+1)/4,h/2.28])
     }
   }
   band('seal',radius-.098,2.356,3.494,0x252b2d,far?24:72);
   band('matt',radius,3.466,3.628,0xccc8be,far?24:72);
   if(!far){
    band('matt',radius+.044,-.02,.189,0x88857d);
    band('steel',radius+.057,2.297,2.383,0xbdbebb);
    band('steel',radius+.117,3.521,3.646,0xc8d1cf);
   }
   const crown=r=>top-.76*(r/7.191)**2;
   // Shallow standing-seam curved metal cap. Every third panel is a little brighter.
   for(let i=0;i<cols;i++){
     const a=TAU*i/cols,b=TAU*(i+1)/cols,n=far?1:6;
     const tint=k.tint(0xb0c6c8,.956+(i%3)*.037);
     for(let j=0;j<n;j++){
        const r=7.213*(1-j/n),s=Math.max(.036,7.213*(1-(j+1)/n));
        face('trim',pt(a,r,crown(r)),pt(a,s,crown(s)),pt(b,s,crown(s)),pt(b,r,crown(r)),tint);
        if(!far)beam('trim',pt(a,r,crown(r)+.01),pt(a,s,crown(s)+.01),.027,0xa3b2b6,1,5)
     }
     const f=span(a,b,radius-.043);
     f.box('matt',0,y+2.913,0,.152,1.217,.185,0xe1e0d8);
   }
   band('steel',.337,top-.045,top+.089,0xabb2b3,16)
 }
 cover(false);k.under(k.far,()=>cover(true));
 k.out.colliders.push({center:world(u,y+1.818,v),cylinder:[3.836,radius+.012]});
 section(k,'北庭圆顶房格栅',[u-7.35,v-7.35,u+7.35,v+7.35],0,5.1,65,()=>{
   for(let i=0;i<cols;i++){
     const a=TAU*i/cols,b=TAU*(i+1)/cols;
     const f=span(a,b,radius-.051),w=f.L,m=w*.5;
     f.box('trim',m,y+2.931,.052,.037,1.116,.057,0x252a2b);
     for(let j=0;j<12;j++){
       const h=y+2.393+j*.087;
       face('trim',f.at(.071,h,.073),f.at(w-.071,h,.073),f.at(w-.071,h+.039,.015),f.at(.071,h+.039,.015),0x454a46)
     }
     // Thin vertical construction joints and a lower rectangular return grille.
     f.side('seal',-.009,.011,y+.195,y+2.295,.067,0xb4b2aa);
     if(i===1||i===4||i===14||i===21){
       f.box('seal',m,y+1.587,.077,1.226,.662,.094,0xa5aaa6);
       f.box('seal',m,y+1.587,.131,1.146,.583,.049,0x535752);
       for(let j=0;j<7;j++)f.box('trim',m,y+1.344+j*.081,.159,1.103,.032,.044,0xc1c2be)
     }
   }
   const f=axis(u-7.02,v-.65,u-7.02,v+.65);
   f.box('trim',.65,y+1.138,.07,1.244,2.276,.104,0x787f7b);
   f.box('seal',.65,y+1.12,.141,1.164,2.226,.037,0xb5bab6);
   f.box('steel',.225,y+1.03,.183,.145,.04,.077,0x616562)
 });
 // The stepping stones and long white metal edge run out to the lawn. The
 // public photographs show a lower, darker planting bed on their inner side.
 const rng=rand(3109571);
 for(let [key,id,c,dy,repeat] of [
   ['turf','lawn',0x9cc78a,.031,3.652],['sedges','lawn',0x73a687,.054,1.914],
   ['gravel','sand',0xffebd2,.049,2.256],['edge','matt',0xc8c5ba,.053,2.43]
 ]){
   let [pts,idx]=bed[key],p=[];
   for(let i=0;i<pts.length;i+=2){
     let x=pts[i],z=pts[i+1];p.push([x,Y(x,z)+dy,z]);
   }
   for(let i=0;i<idx.length;i+=3){
     const a=p[idx[i]],b=p[idx[i+1]],d=p[idx[i+2]],rings=[a,b,d,d];
     const tex=rings.flatMap(p=>[p[0]/repeat,-p[2]/repeat]);
     const tint=key==='turf'?rings.map(p=>k.tint(c,1.+.057*Math.cos(p[2]*.73)+.069*Math.sin(p[0]*.532))):c;
     face(id,a,b,d,d,tint,tex)
   }
 }
 section(k,'北庭下层植栽',[39,24,124,78],0,.5,24,()=>{
   for(let i=0;i<bed.seeds.length;i+=2){
     const x=bed.seeds[i],z=bed.seeds[i+1],y=Y(x,z)+.033;
     const h=.169+rng()*.083+.036*Math.cos(x*3.11);
     const t=rng()*TAU;
     const color=[0x758949,0x648846,0x426a47,0x317044,0x5b7648][Math.floor(5*rng())];
     for(let j=0;j<2;j++){
       const a=t+j*1.57,s=Math.sin(a)*.255,c=Math.cos(a)*.255;
       face('leaf',[x-s,y,z+c],[x+s,y,z-c],[x+s-c*.523,y+h,z-c-s*.523],[x-s-c*.523,y+h,z+c-s*.523],color)
     }
   }
 });
 for(let [x,z,h] of [[110.96,34.05,5.873],[115.13,40.31,5.646],[119.49,41.93,4.889],[96.576,48.91,5.391]]){
   const h0=Y(x,z);
   k.planting(x,z,2,h,.593,h0-.018);
   for(let i=0;i<3;i++){
     const a=.318+TAU*i/3;
     const c=Math.cos(a),s=Math.sin(a);
     beam('bark',[x+c*.719,h0-.026,z+s*.719],[x+c*.053,h0+1.872,z+s*.053],.024,0x978975,.866,6)
   }
 }
 // The red walk has no high back.
 function seat(x,z,X,Z){
   const f=axis(x,z,X,Z),h=Y(x,z)+.054,n=Math.ceil(f.L/1.7);
   f.box('steel',f.L/2,h+.127,0,f.L-.064,.359,.469,0x78766a);
   f.box('matt',f.L/2,h+.216,0,f.L,.302,.487,0xe0d6c8);
   for(let i=0;i<n;i++)for(let j=0;j<5;j++){
      f.box('wood',f.L/n*(i+.5),h+.392,(j-2)*.109,f.L/n-.016,.056,.103,k.tint(0x9b6849,.829+.264*rng()))
   }
   face('shadow',f.at(-.319,h+.017,.687),f.at(f.L+.319,h+.017,.687),
     f.at(f.L+.319,h+.017,-.687),f.at(-.319,h+.017,-.687),0x141809);
   for(let i=0;i<n;i++)k.seat(...f.at(f.L/n*(i+.5),h+.422,0),Math.PI-f.a,'北庭木坐凳');
   f.solid(f.L/2,h+.171,0,f.L,.486,.565)
 }
 seat(103.075,46.247,103.075,51.427);
 seat(103.421,46.247,108.502,46.247);
 k.spawn('工学院北院圆顶房',[110.684,Y(110.684,50.975)+1.673,50.975],[u,base+1.988,v],
    '曲面屋顶下有一圈深色百叶，旁边的木坐凳面向庭院。','室外')
}
