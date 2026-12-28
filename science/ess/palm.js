// The hall and the two meeting rooms have freestanding palms. Model individual
// arched fronds, folded leaflets and a shallow rim on each pot.
import {rand,PI,TAU} from '../kit.js';
import {Y} from './frame.js';
function palmMaterial(k){
 if(k.mat.essLeaf)return;
 const m=k.mat.essLeaf=new k.T.MeshStandardMaterial({
   name:'地空系 · 散尾葵',roughness:.614,metalness:.017,side:k.T.DoubleSide,vertexColors:true
 });
 m.userData.cast=true
}
export function palm(k,x,z,h,seed,scale=1){
 palmMaterial(k);
 const {beam,shape,face}=k,y=Y+.009;
 const random=rand(7313+seed*859);
 const pot=0xe3dfd0,r=.253*scale;
 for(let [a,b,ratio,col] of [[.005,.023,.902,0x867e6c],[.021,.493,1.109,pot],[.485,.518,1.126,0xf1ead9]]){
   beam('plaster',[x,y+a*scale,z],[x,y+b*scale,z],a<.0051?r*.84:a<.023?r*.92:r*1.011,col,ratio,23)
 }
 beam('soil',[x,y+.508*scale,z],[x,y+.536*scale,z],r*.982,0x403325,1,23);
 for(let i=0;i<19;i++){
    const a=i*2.398,radius=r*Math.sqrt(random())*.841,width=.018+.036*random();
    shape('soil','sphere',[x+radius*Math.cos(a),y+.532*scale,z+radius*Math.sin(a)],[width,.023,width*.87],k.tint(0x62523b,.591+.511*random()))
 }
 k.floor('shadow',x-.536,z-.536,x+.536,z+.536,y+.003,0x221b17,1.072,1.072,0,0);
 k.collision(x,y+.281,z,r*2,.56*scale,r*2);
 // Young, central leaves have straighter, higher rachises. Older, outer
 // branches bend lower and reach further out over the rounded rim.
 for(let i=0;i<13;i++){
    const a=i*2.39996+random()*.253,bend=.16*random()-.087,ca=Math.cos(a),sa=Math.sin(a);
    const maturity=i/12,rad=.172+maturity*.457+random()*.121;
    const apex=h*(1-maturity*.27-.099*random());
    const stem=.479+.037*random(),root=.073+.077*random();
    const pigment=k.tint([0x5f853f,0x7c963e,0x849d4b,0x526c2f,0x5f7a36][i%5],.91+.222*random()-.28*maturity);
    const axis=(t,u=0,v=0,w=0)=>{
       const along=root+(rad-root)*Math.pow(t,1.49)+u,lateral=Math.sin(PI*t)*bend+v;
       const py=stem+(apex-stem)*(1-(1-t)**1.804)-(.157+.511*maturity)*Math.max(0,t-.66)**1.088+w;
       return [x+along*ca-lateral*sa,y+py,z+along*sa+lateral*ca]
    };
    for(let j=0;j<12;j++)beam('essLeaf',axis(j/12),axis((j+1)/12),.0087-.0058*j/12,0x74843c,1,5);
    for(let j=0;j<14;j++)for(let s of [-1,1]){
       const v=(j+random()*.553)/14,t=.422+.572*v;
       const narrow=.484+.516*Math.sin(PI*v),span=.019*narrow;
       const reach=(.157+.047*random())*narrow,tip=(.071+.099*random())*narrow;
       const droop=-.178*maturity-.055+random()*.081;
       const tone=k.tint(pigment,.845+random()*.281);
       function p(f,q){
         const sw=q*span*(1-.923*f);
         return axis(t,tip*f+sw,reach*f*s-.257*sw*s,(1-v)*.023*f+.078*Math.sin(f*PI*.914)+droop*f*f+.007*Math.abs(q)*(1-f))
       }
       for(let n of [0,1,2])for(let side of [-1,1]){
         const a=n/3,b=(n+1)/3;
         face('essLeaf',p(a,0),p(a,side),p(b,side),p(b,0),k.tint(tone,side<0?.771:1.158))
       }
    }
 }
}
