import plants from './plants.json';
import {rand,TAU,PI} from '../science/kit.js';

export function spray(k,p,q,w,cell,col,twist=0,curve=.095){
 let A=new k.T.Vector3(...p),B=new k.T.Vector3(...q),d=B.clone().sub(A).normalize();
 const right=d.clone().cross(Math.abs(d.y)>.981?new k.T.Vector3(0,0,1):new k.T.Vector3(0,1,0)).normalize();
 right.applyAxisAngle(d,twist).multiplyScalar(w*.5);
 const fold=right.clone().cross(d).multiplyScalar(curve);
 const s=A.clone().sub(right).add(fold).toArray(),t=B.clone().sub(right).add(fold).toArray();
 const u=A.clone().add(right).add(fold).toArray(),v=B.clone().add(right).add(fold).toArray();
 k.face('botany',s,p,q,t,col,k.materials.leafUV(cell,0,.501));
 k.face('botany',p,u,v,q,k.tint(col,1.057),k.materials.leafUV(cell,.499,1));
}
const green=[0xd7e599,0xf9e8b1,0xf7fcd8,0xcfe196,0xfbffe7];
function clump(k,x,z,variant,rng,scale=1){
 const h=k.H(x,z),count=variant===1?7:variant===7?8:6;
 for(let i=0;i<count;i++){
    let size=(.456+rng()*.36)*scale,a=TAU*rng(),d=size*(.321+rng()*.392);
    let f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
    let y0=h-.074,top=h+size*(.447+rng()*.551);
    let p=f.at(d*.57,top-.217*size),q=f.at(1.18*d,top+.19*size);
    if(variant===1||variant===7){
       k.beam('rail',f.at(.015,y0),p,.009,0x67793b,.63,5);
       spray(k,p,q,(variant===1?.517:.444)*size,variant,k.pick(green),rng()*.88-.44,.281)
    }else{
       spray(k,f.at(d*.1,y0),q,size*.823,i<2?variant:0,k.tint(k.pick(green),.88+rng()*.265),rng()*.783-.4,.156);
       if(i<2){
          const start=f.at(d*.91,top-.162*size);
          spray(k,start,f.at(1.249*d,top+.25*size),size*.481,variant,0xfff4df,rng()*2-.96)
       }
    }
 }
}
function limb(k,x,z,theta,reach,rng){
 const y=k.H(x,z),f=k.axis(x,z,x+Math.cos(theta),z+Math.sin(theta));
 const dark=0xb5a78f,c=0x998369;
 let y0=y+1.721+rng()*.59;
 // Extra multi-stem limbs connect the retained tree bases with the hanging fruit.
 const pts=[f.at(.01,y-.057),f.at(.196,y+.417,.077),f.at(.335,y+1.278,-.041),f.at(.663,y0-.147,-.058),f.at(1.176,y0+.254,.067)];
 const radius=[.087,.074,.061,.045];
 for(let i=1;i<pts.length;i++)k.beam('branch',pts[i-1],pts[i],radius[i-1],dark,.79);
 for(let side of [-1,1]){
    let a=f.at(1.44,y0+.22,side*.37),b=f.at(Math.min(reach-1.12,1.87),y0+.083,side*.528);
    k.beam('branch',pts[4],a,.031,dark,.62,6);
    k.beam('branch',a,b,.019,dark,.62,6);
    for(let j=0;j<6;j++){
       let s=(j+.13)*.166,p=a.map((v,i)=>v+(b[i]-v)*s),q=f.at(1.67+rng()*.397,y0+.36+rng()*.627,side*(.719+rng()*.43));
       if(j%2)q=f.at(1.39+rng()*.394,y0+.094+rng()*.321,side*(.125+rng()*.297));
       spray(k,p,q,.499,0,k.pick(green),rng()*2.7-1.35,.19)
    }
    if(side<0&&rng()<.56)continue;
    let m=[b[0],b[1]-.084,b[2]];
    k.beam('branch',b,m,.0053,c,.62,5);
    const fruit=k.pick([0xc95034,0xab3320,0x923120,0xb75728,0xb94023,0xab9235]);
    for(let j=0;j<11;j++){
       let t=j*2.4,rad=.048*Math.sqrt((11-j)/11),r=.035+rng()*.013;
       let p=[m[0]+Math.cos(t)*rad,m[1]-.036-.013*j,m[2]+Math.sin(t)*rad];
       k.beam('branch',m,p,.0029,c,.62,5);
       k.shape('fruit','shrub',p,[r,r*1.16,r],k.tint(fruit,.72+rng()*.58),t,.056,.16)
    }
 }
}
function westrim(k,rng){
 // Ornamental planting on the bend of Mingde Road by the faculty residences.
 const axis=k.axis(342.225,-217.022,341.790,-217.922);
 for(let i=0;i<88;i++){
   let u=-19.2+i*.419,v=6.36+Math.sin(i*.111)*.72+.004*u*u;
   for(let j=0;j<4;j++){
     let [x,,z]=axis.at(u+rng()*.18,0,v+j*.463+rng()*.177);
     const y=k.H(x,z),h=.64+(j===1?.16:0)+rng()*.21+.1*Math.sin(.19*i);
     if(j===3&&i%2===0)k.out.extraTrees.push([x,z,5,h*1.52,1.34,y-.116,false]);
     k.nearby(x,z,()=>{
       for(let t=0;t<3;t++){
          const a=TAU*rng(),dx=Math.cos(a),dz=Math.sin(a);
          const p=[x,y-.08,z],q=[x+dx*.313,y+h,z+dz*.313];
          spray(k,p,q,.792,0,k.tint(0xc6cd85,.83+rng()*.33),a,.151);
          if(j===0&&t===1&&rng()>.29){
            const us=axis.at(u+rng()*.31,0,v-.213),hh=k.H(us[0],us[2])+h*.793;
            spray(k,[us[0],hh-.086,us[2]],[us[0]-.06,hh+.114,us[2]+.033],.21,6,0xe0ceb4,a*.211)
          }
          if(j<2&&rng()>.42)spray(k,[x-dx*.092,y+h-.036,z-dz*.092],[x+dx*.147,y+h+.095,z+dz*.147],.272,6,0xe6d3bb,a*.13)
       }
     },1)
   }
 }
 for(let q of [-16.4,-14.5,-9.2,-6.31,1.2,3.86,8.72,10.41,15.07]){
   let [x,,z]=axis.at(q,0,10.005+.635*Math.cos(q));
   k.out.extraTrees.push([x,z,5,1.48+rng()*.416,1.73,k.H(x,z)-.04,false])
 }
}
export function orchard(k){
 const rng=rand(752);
 for(let [x,z,type,h,w] of plants.new)k.out.extraTrees.push([x,z,type,h,w,k.H(x,z)-.042,true]);
 for(let [j,[x,z,bearing,d]] of plants.fruit.entries())k.nearby(x,z,()=>limb(k,x,z,bearing,d,rng),2);
 for(let [i,[x,z,a]] of plants.flora.entries()){
    k.nearby(x,z,()=>{
      let f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a)),variant=[1,7,2,3,7][i%5];
      for(let j=0;j<3+i%4;j++){
         const [p,,q]=f.at(.433*(j-2),0,(rng()-.5)*.698);
         clump(k,p,q,variant,rng,.81+rng()*.664)
      }
    },2)
 }
 westrim(k,rng);
}
