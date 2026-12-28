import {T,D,V,col,TAU,PI,rng,standard} from '../src/base.js';
import {Soup,paintTexture} from '../src/geom.js';

// At close range each plant has a different habit. Fine boxwood foliage uses
// clustered cutouts. Long blades, folded pinnae, flowers and figures are solid meshes.
const {sin,cos,sqrt,pow}=Math,up=V(0,1,0);
const pos=(p,x=0,y=0,z=0)=>V(p.x+x,p.y+y,p.z+z);
const radial=(theta,r,h=0)=>V(cos(theta)*r,h,sin(theta)*r);
const mix=(a,b,t)=>a.clone().lerp(b,t);
const tint=(c,f=1)=>col(c).multiplyScalar(f);
const sites=new Set(['banyan','police','west','north','diamond','business','slope','school','gongpo','palms']);

function hedgeMaterial(){
 if(D.mats.markerLeaves)return D.mats.markerLeaves;
 const map=paintTexture('小叶黄杨 · 末梢',384,384,(g,w,h)=>{
   const r=rng(84902);
   for(let k=0;k<65;k++){
     const th=k*2.39996,x=186+cos(th)*128*sqrt(r()),y=188+sin(th)*132*sqrt(r());
     g.save();g.translate(x,y);g.rotate(th+PI*.5);
     g.strokeStyle='#858479';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(0,-41);g.stroke();
     for(let j=0;j<7;j++){
       const a=(1-j*.115)*(j%2===0?-1:1)*1.45;
       g.save();g.translate(0,-j*5.8);g.rotate(a);
       const L=21+18*r(),W=L*(.24+r()*.13),tone=Math.floor(162+r()*66+j*4);
       g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-W,-L*.23,-W,-L*.71,0,-L);
       g.bezierCurveTo(W,-L*.74,W,-L*.27,0,0);
       const grad=g.createLinearGradient(-W,0,W,0);
       for(let [v,val] of [[0,.49],[.49,.78],[.51,1.04],[.99,.84]]){
         let n=Math.min(255,Math.round(tone*val));grad.addColorStop(v,'rgb('+n+','+n+','+n+')');
       }
       g.fillStyle=grad;g.fill();g.restore()
     }
     g.restore()
   }
 });
 return standard('markerLeaves',0xffffff,.84,0,{side:T.DoubleSide,alphaTest:.36,map,vertexColors:true});
}
function vertex(g,p,n,c){
 let i=g.p.length/3;g.p.push(p.x,p.y,p.z);g.n.push(n.x,n.y,n.z);g.uv.push(0,0);
 g.c.push(c.r,c.g,c.b);return i
}
function ring(g,lo,hi,n){
 for(let i=0;i<n;i++){
   const j=(i+1)%n;g.i.push(lo+i,hi+i,hi+j,lo+i,hi+j,lo+j)
 }
}
// Coloured ceramic and stone, with smooth profiles. A section is [height, radius].
function turn(g,o,profile,c,n=14,stretch=1,Q=null){
 let off=g.p.length/3;
 for(let j=0;j<profile.length;j++){
   const [h,r,f=1]=profile[j],a=profile[Math.max(0,j-1)],b=profile[Math.min(profile.length-1,j+1)];
   const cc=tint(c,f);
   for(let k=0;k<n;k++){
     let t=TAU*k/n,p=V(cos(t)*r,h,sin(t)*r*stretch);
     let v=V(cos(t)*(b[0]-a[0]),a[1]-b[1],sin(t)*(b[0]-a[0])/stretch).normalize();
     if(Q){p.applyQuaternion(Q);v.applyQuaternion(Q)}
     vertex(g,p.add(o),v,cc)
   }
   if(j)ring(g,off+(j-1)*n,off+j*n,n)
 }
}
function ell(g,p,x,y,z,c,n=10,Q=null){
 const m=Math.max(4,Math.round(n*.6)),profile=[];
 for(let j=0;j<=m;j++){
   const a=PI*j/m;
   profile.push([-y*cos(a),Math.max(.00005,x*sin(a)),.92-.12*cos(a)])
 }
 turn(g,p,profile,c,n,z/x,Q)
}
function segment(g,a,b,r,c,r2=r,n=6){
 const d=b.clone().sub(a),h=d.length();if(h<.0001)return;
 turn(g,a,[[0,r,.86],[h,r2]],c,n,1,new T.Quaternion().setFromUnitVectors(up,d.normalize()))
}
// Curved, tapering leaf blade. Midrib and margin have separate colours and normals.
function blade(g,p,q,side,w,bend,c,steps=4,sharp=.58){
 let last=0;
 const v=q.clone().sub(p),dir=side.clone().normalize();
 for(let i=0;i<=steps;i++){
   let t=i/steps,m=mix(p,q,t).addScaledVector(bend,4*t*(1-t));
   let u=dir.clone().multiplyScalar(w*pow(Math.max(.001,sin(PI*t)),sharp));
   let nor=V().crossVectors(v.clone().addScaledVector(bend,4-8*t),dir).normalize();
   const flip=nor.y<0;if(flip)nor.negate();
   const cc=tint(c,.5+.66*t),k=vertex(g,m.clone().sub(u),nor,cc);
   vertex(g,m.addScaledVector(nor,u.length()*.27),nor,tint(cc,1.37));
   vertex(g,m.clone().add(u).addScaledVector(nor,-u.length()*.27),nor,tint(cc,.8));
   if(i){const ids=[last,k,k+1,last,k+1,last+1,last+1,k+1,k+2,last+1,k+2,last+2];g.i.push(...(flip?ids.reverse():ids))}
   last=k
 }
}
function ribbon(g,points,r,c,n=6){
 for(let i=1;i<points.length;i++)segment(g,points[i-1],points[i],r,c,r,n)
}
function rabbit(g,foot,yaw,basket){
 // BMSBridge, 23 Jun 2025. The left figure holds the straps of its pack.
 // Its companion has a red bow, a woven pot and stitched carrot pockets.
 const start=g.p.length,center=V(),ivory=0xf5f2e9,cream=0xdad3bb,eye=0x211d27;
 const blue=basket?0xb42548:0x274577,gold=0xd3a96d;
 const rot=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z));
 const ball=(x,h,z,rx,rh,rz,c,n=12,Q)=>ell(g,V(x,h,z),rx,rh,rz,c,n,Q);
 turn(g,center,[[-.009,.104,.43],[.003,.136,.58],[.025,.16,.7],[.069,.176,.88],[.13,.174,.95],[.207,.147,.98],[.307,.11],[.416,.087],[.48,.065,.78],[.497,.002,.53]],ivory,26,.85);
 ball(0,.524,0,.117,.104,.108,ivory,24);
 ball(0,.125,-.15,.052,.051,.048,cream);
 for(let s of [-1,1]){
   const tilt=rot(-.077,.13*s,s*(basket?-.286:-.44));
   ball(.052*s,.659,-.011,.042,.104,.028,ivory,16,tilt);
   ball(.052*s,.66,.001,.031,.092,.02,0xd8c8bd,14,tilt);
   ball(.052*s,.66,.004,.026,.082,.019,0xefe3d9,12,tilt);
   ball(.036*s,.54,.102,.007,.009,.005,eye);
   ball(.036*s-.001,.542,.1065,.00186,.0024,.0012,ivory,7);
   ball(.074*s,.016,.112,.046,.028,.046,cream);
   ball(.077*s,.019,.126,.041,.026,.042,ivory);
   ball(.036*s,.421,.087,.042,.032,.014,blue,12,rot(.12,.28*s,s*.17));
   ball(.036*s,.42,.099,.031,.007,.005,tint(blue,1.54),9,rot(.11,.24*s,s*.17));
   ball(.03*s,.399,.089,.021,.03,.007,tint(blue,.81),9,rot(.04,.18*s,s*.62));
   for(let i=0;i<2;i++)ball(.055*s+i*.021*s,.022,.16,.002,.016,.003,cream,6);
   if(basket){
     for(let j=0;j<3;j++)segment(g,V((.036+.002*j)*s,.544,.106),V((.036+.004*j)*s,.55-j*.001,.105),.0009,eye,.0004);
   }
 }
 ball(0,.422,.103,.0145,.0145,.008,gold);ball(0,.422,.11,.0058,.0058,.003,0x97694c,8);
 ball(0,.52,.108,.011,.007,.005,eye);
 ball(-.003,.522,.112,.003,.0016,.001,ivory,6);
 const smile=[];
 for(let i=0;i<17;i++){
   const t=i/8-1;
   smile.push(V(t*(basket?.026:.013),basket?.506-.008*sin(PI*Math.abs(t)):.484+.005*t*t,basket?.107-.003*t*t:.101))
 }
 ribbon(g,smile,.00128,eye,4);
 if(basket)segment(g,V(0,.519,.11),V(0,.506,.108),.0014,eye);
 for(let s of [-1,1]){
   const arm=[V(.058*s,.417,.018),V(.093*s,.38,.055),V(.105*s,.339,.095),
     basket?V(.08*s,.294,.192):V(.076*s,.341,.114)];
   ribbon(g,arm,.025,ivory,10);
   ell(g,arm[2],.025,.025,.025,ivory);
   const hand=arm[3];ell(g,hand,.031,.027,.026,ivory,11);
   for(let i=-1;i<=1;i++)ell(g,pos(hand,-.004*s,.011*i,.018),.017,.007,.009,ivory,8);
   if(!basket){
     ribbon(g,[V(.101*s,.347,-.106),V(.069*s,.45,-.029),V(.064*s,.435,.068),V(.076*s,.344,.109),V(.088*s,.29,.086),V(.141*s,.252,-.04)],.0086,0xa2917e,8)
   }
 }
 if(basket){
   turn(g,V(0,0,.173),[[.216,.001,.51],[.218,.044,.6],[.23,.054,.8],[.352,.083],[.355,.074,.82],[.274,.049,.49],[.273,.001,.22]],0xb19378,24);
   for(let j=0;j<10;j++){
     const y=.224+j*.013,l=.053+j*.00316;
     for(let k=0;k<21;k++){
       const a=TAU*(k+.5*(j%2))/21;
       segment(g,pos(radial(a,l,y),0,0,.173),pos(radial(a+.289,l,y+.006),0,0,.173),.0048,0xe0c6aa,.005,4)
     }
   }
   for(let i=0;i<32;i++)ell(g,pos(radial(i*TAU/32,.079,.354),0,0,.173),.008,.009,.008,0xe1cbb1,6);
 }else{
   ball(0,.325,-.098,.128,.102,.066,0x9d8262);
   ball(0,.395,-.088,.134,.042,.063,0xcabb9d)
 }
 for(let s of (basket?[-1,1]:[0])){
   const a=s*.67,x=sin(a)*.165,z=cos(a)*.144;
   const patchRot=rot(.17,a,0);
   ball(x,.166,z,.056,.046,.009,0xa38f7e,14,patchRot);
   const carrot=(x,y,z)=>V(x,y,z).applyQuaternion(patchRot).add(V(sin(a)*.165,.166,cos(a)*.144));
   const tip=carrot(-.031,-.021,.016),cap=carrot(.02,.012,.016);
   segment(g,tip,cap,.0026,0xd46430,.013,8);
   ell(g,cap,.013,.012,.011,0xd46430);
   for(let i=-1;i<=1;i++)segment(g,cap,carrot(.037,.023+i*.01,.015),.0035,0x354e45,.0026,5)
 }
 const Q=rot(0,yaw,0),work=V();
 for(let i=start;i<g.p.length;i+=3){
   work.fromArray(g.p,i).applyQuaternion(Q).add(foot).toArray(g.p,i);
   work.fromArray(g.n,i).applyQuaternion(Q).toArray(g.n,i)
 }
}

export function markerGarden(S,border,site,F){
 if(!sites.has(site.id))return false;
 const seed=rng((site.hill*32824+site.id.charCodeAt(0)*123)^5202);
 const geo=new Soup(),leaves=new Soup(),shadow=new Soup();
 const point=(u,v,h=0)=>{
   const [x,z]=F.xy(u,v);
   return V(u,S.H(x,z)-F.y+h,v)
 };
 function shade(u,v,w,d){
   const a=(x,z)=>point(u+x*w,v+z*d,.026).toArray();
   shadow.quad(a(-1,1),a(1,1),a(1,-1),a(-1,-1))
 }
 function flower(p,c,size=1,petals=4){
   const a=seed()*TAU;
   for(let j=0;j<petals;j++){
     let t=a+j*TAU/petals,d=.021*size*(.65+seed()*.65);
     let end=p.clone().add(radial(t,d,d*(.28+.6*seed())));
     let width=radial(t+PI*.5,d*.47),m=mix(p,end,.7);
     geo.quad(p.toArray(),m.clone().sub(width).toArray(),end.toArray(),m.clone().add(width).toArray(),tint(c,.66+seed()*.63))
   }
   if(size>.77)geo.tri(pos(p,-.004,.006,0).toArray(),pos(p,.004,.006,0).toArray(),pos(p,0,.011,.006).toArray(),0xf7d594)
 }
 function bush(u,v,rx,rz,h,c,bloom=0,shape=1,anchor=null){
   const o=anchor||point(u,v,h*.39),ratio=.6;
   shade(u,v,rx*1.43,rz*1.48);
   // Dark interior keeps the clipped forms dense even at a skimming angle.
   const profile=[];
   for(let k=0;k<=8;k++){
     const t=k*PI/8;
     profile.push([-cos(t)*h*.535,Math.max(.001,rx*.9*pow(sin(t),shape)),.31-.11*cos(t)])
   }
   turn(geo,o,profile,c,11,rz/rx);
   const count=Math.floor(72+257*(rx*rz+h*(rx+rz)*.48));
   for(let k=0;k<count;k++){
     const a=k*2.3999,t=(k+.5)/count*1.64-.64,rad=pow(1-t*t,shape*.5);
     const n=V(cos(a)*rad,t,sin(a)*rad);
     const q=pos(o,n.x*rx,n.y*h*ratio,n.z*rz);
     n.normalize();
     const L=(.201+seed()*.129)*Math.min(1.86,.576+rx*1.01);
     
     const side=V().crossVectors(up,n).normalize().applyAxisAngle(n,(seed()-.5)*2.12).multiplyScalar(.59*L);
     const axis=V().crossVectors(n,side).normalize().lerp(n,.12+.33*seed()).normalize();
     const A=q.clone().addScaledVector(axis,-L*.5),B=q.clone().addScaledVector(axis,L*.49);
     const cc=tint(c,(1.13+.81*seed())*(.94+.49*t));
     cc.r*=1.14;cc.b*=.88;
     leaves.quad(A.clone().sub(side).toArray(),A.clone().add(side).toArray(),B.clone().add(side).toArray(),B.clone().sub(side).toArray(),cc);
     let offset=leaves.n.length-12;
     const norm=pos(n,0,.76,0).normalize();
     for(let j=0;j<4;j++)norm.toArray(leaves.n,offset+j*3);
     if(bloom&&seed()<(bloom===0xfffdf0?.198:.254)&&t>-.21){
       q.addScaledVector(n,.039+.04*seed());
       for(let j=0;j<3;j++)flower(pos(q,.052*(seed()-.5),.021+seed()*.027,.053*(seed()-.5)),bloom,bloom===0xfffdf0?.7:1.09+seed()*.68,bloom===0xffc225?8:4)
     }
   }
 }
 function fern(u,v,size,palm=false){
   const p=point(u,v,-.047),frondCount=palm?12:9;
   shade(u,v,size*.77,size*.61);
   for(let j=0;j<frondCount;j++){
     const angle=j*2.399963+.4*seed(),f=j/frondCount,len=size*(.55+.37*seed()+.21*f);
     const unit=radial(angle,1),right=radial(angle+PI/2,1),rise=(palm?.49:.24)+f*.45;
     const peak=palm?.85:.62,slump=palm?.84:.72;
     const stem=t=>p.clone().addScaledVector(unit,(.95-.4*f)*len*t).addScaledVector(up,len*((rise+peak)*t-slump*t*t*t));
     const base=col(palm?0x537334:0x3d6b30).lerp(col(0x96b34c),seed()*.68);
     let last=p;
     for(let l=1;l<=7;l++){
       let t=l/7,q=stem(t);
       segment(geo,last,q,len*.005,tint(base,1.38),len*.0037,4);last=q;
     }
     const N=palm?18:13;
     for(let i=0;i<N;i++)for(let s of [-1,1]){
       let t=.22+(i+.26*s)/N*.78,a=stem(t),stretch=pow(sin((t-.12)*PI/.9),.62);
       let width=stretch*len*(palm?.155:.11);
       let end=a.clone().addScaledVector(right,s*width).addScaledVector(unit,.08*len+.104*width).addScaledVector(up,(-.14+(.5-t)*.66)*width);
       if(palm)end.y-=.13*width;
       let side=unit.clone().addScaledVector(up,.77*(.84-t));
       const shade=tint(base,(.74+.32*seed())*(.76+t*.44));
       blade(geo,a,end,side,len*(palm?.014:.017),V(0,width*.24,0),shade,palm?3:2)
     }
   }
 }
 function tuft(u,v,r,h,c,count=11){
   let p=point(u,v,-.018);
   for(let j=0;j<count;j++){
     const a=j*2.4,rad=r*(.32+.73*seed()),ht=h*(.45+.53*seed());
     const from=p.clone().add(radial(a,rad*.18));
     const end=p.clone().add(radial(a,rad,ht*.66));
     blade(geo,from,end,radial(a+PI*.5,1),Math.min(r*.07,.013+seed()*.009),radial(a,-rad*.13,ht*.55),tint(c,.56+.77*seed()),6,.52)
   }
 }
 function broad(u,v,l,c,n=10){
   const p=point(u,v,-.01);
   shade(u,v,l*.7,l*.7);
   for(let k=0;k<n;k++){
     const a=k*2.4+seed(),h=l*(.32+seed()*.63),d=l*(.31+.39*seed());
     const end=p.clone().add(radial(a,d,h)),root=mix(p,end,.47);
     segment(geo,p,root,.008,tint(c,.66),.005,4);
     blade(geo,root,end,radial(a+PI*.5,1),l*.16,V(0,.15*l,0),tint(c,.67+.64*seed()),7,.73)
   }
 }
 function aloe(u,v,l,pale){
   const p=point(u,v,-.024);
   for(let i=0;i<19;i++){
     let t=i/19,a=i*2.399+.11*seed(),d=l*(.55-.5*t),h=l*(.18+.77*t)*(.72+.3*seed());
     let color=tint(pale?0x8d9a5b:0x3f6455,.5+.66*seed());
     let b=p.clone().add(radial(a,d,h)),s=radial(a+PI*.5,1);
     blade(geo,p,b,s,l*.066,radial(a,-d*.23,h*.24),color,7,.42)
   }
 }
 function gravel(){
   // Thin light aggregate in front of the clipped tea hedge, not a garden kerb.
   const edge=t=>[.776+1.289*cos(t),.755+.738*sin(t)+.036*sin(4*t)];
   let last;
   for(let j=0;j<=96;j++){
     let a=-.48+(PI+.79)*j/96,[x,z]=edge(a);
     const b=point(x,z,.012),d=point(x-.081*cos(a),z-.077*sin(a),.013);
     if(last)geo.quad(last[0].toArray(),last[1].toArray(),d.toArray(),b.toArray(),0xb8ae9e);
     last=[b,d];
     for(let m=0;m<5;m++){
       let t=a+seed()*.046,[u,v]=edge(t),w=.083*seed();
       const p=point(u-w*cos(t),v-w*sin(t),.014+seed()*.009);
       let scale=.012+.015*seed();
       ell(geo,p,scale,scale*(.36+.39*seed()),scale*(.49+.6*seed()),tint(0xeee7d9,.51+.61*seed()),5)
     }
   }
 }
 function vine(u,v,dx,h,c,n=18){
   const p=point(u,v);
   let prev=p;
   for(let j=1;j<=n;j++){
     let t=j/n,q=pos(p,t*dx+sin(t*7)*.105,h*t,.032*cos(11*t));
     segment(geo,prev,q,.006,tint(c,.56),.004,5);prev=q;
     let s=j%2?1:-1;
     blade(geo,q,pos(q,.096*s,.078*seed(),.074),V(1,-s,.4),.043,V(0,.021,.014),tint(c,.68+.73*seed()),4)
   }
 }
 function saplings(u,v,span,height,n,thin=false){
   // Trailing sprays and forked stems breaking the canopy along the bank.
   for(let j=0;j<n;j++){
     const x=u+span*((j+.5)/n-.5),o=point(x,v-seed()*.395,-.04);
     const stem=pos(o,seed()*.25-.125,height*(.42+.204*seed()),.066);
     const d=(thin?.008:.023)*(1+seed());
     segment(geo,o,stem,d,0x6c5840,d*.75);
     for(let k=0;k<3;k++){
       let dir=k*2.4+seed()*1.69;
       const fork=pos(stem,cos(dir)*.28,.14+seed()*.22,sin(dir)*.165);
       const tip=pos(fork,cos(dir)*.36,.37+seed()*.345,.115+sin(dir)*.231);
       segment(geo,stem,fork,d*.619,0x63503c,d*.371);
       segment(geo,fork,tip,d*.371,0x7d714b,d*.128);
       for(let l=0;l<9;l++){
         const a=l*2.4+dir,p=mix(fork,tip,(l+.718)/9),len=.137+.117*seed();
         const q=p.clone().add(radial(a,len,(seed()-.536)*.151));
         const hue=col(0x335534).lerp(col(0x74923d),seed()*.87);
         blade(geo,p,q,radial(a+PI/2,1),len*(thin?.139:.242),V(0,.037+.026*seed(),0),hue,4,.79)
       }
     }
   }
 }
 const moss=0x425e29,jade=0x3e6731,leaf=0x6d8b36,lime=0xa8bb2a;
 switch(site.id){
 case 'banyan':{
   for(let [x,z,r,h,c,f,shape] of [
     [-1.72,.47,.554,.351,jade,0xdf4b59],[-1.1,.66,.43,.344,0x4f7538,0xe85c7d],
     [-.674,.65,.246,.485,lime],[-.411,.747,.257,.374,0x466129],[-.218,.67,.281,.38,moss],
     [.19,.91,.228,.334,lime],[.58,.631,.391,.52,0x5a772c,0xe72c76],[.42,.84,.29,.344,0x547b2c],
     [1.04,.355,.502,.529,jade],[1.494,.408,.426,.444,moss],[1.196,.848,.51,.403,jade],
     [1.638,.796,.336,.361,0x396229,0xfffdf0,.52],[.923,1.02,.467,.324,0x395f2c,0xfffdf0,.53],
     [.46,1.09,.29,.256,0x3d652a,0xfffdf0,.51],[-.649,1.011,.249,.25,0x90ac27],
     [-.24,.995,.261,.262,0x57812f],[.011,1.061,.218,.245,0x407330]
   ])bush(x,z,r,r*.91,h,c,f,shape);
   aloe(.073,.439,.704,false);aloe(-1.66,.023,.68,true);
   gravel();
   for(let [x,z,angle,basket] of [[-1.74,1.64,.17,false],[-.912,1.79,-.582,true]]){
     shade(x,z,.355,.27);shade(x,z,.24,.214);
     const p=point(x,z,-.006);rabbit(geo,p,angle,basket);
     S.solid(F,x,z,p.y+.249,.302,.255,.502);
   }
   for(let i=0;i<52;i++){
     let a=i*.081-.145,x=.761+1.347*cos(a),v=.79+.812*sin(a);
     tuft(x,v,.051,.036+.062*seed(),i%2?0x658139:0x7d8f4d,6)
   }
   for(let i=0;i<21;i++){
     const p=point(-1.36+.63*seed(),.87+.19*seed());
     let q=pos(p,.07-.16*seed(),.35+.226*seed(),.023);
     segment(geo,p,q,.0044,0x695233,.002,4);
     for(let j=0;j<3;j++){
       const e=pos(q,.14*seed()-.07,.041+.07*seed(),.092*seed()-.043);
       segment(geo,q,e,.003,0x927a48,.0018,4);
       if(seed()<.62)flower(e,0xd73b5c,1.42);blade(geo,mix(q,e,.29),pos(q,seed()*.08-.043,.071,.048),V(1,.6,.02),.019,V(0,.027,.01),0x718637,3)
     }
   }
   break;
 }
 case 'police':{
   for(let k=0;k<9;k++)bush((k%5)*1.29-2.54,-1.42-.73*(k>4),.721,.639,1.23+.48*seed(),k%2?moss:jade);
   for(let i=0;i<8;i++)fern(-2.62+i*.74,-.66-.128*seed(),.83+.676*seed());
   for(let k=0;k<7;k++)tuft(k*.724-2.34,-.676,.28,.429,jade);
   for(let j=0;j<5;j++)fern(-2.438+1.16*j,-.849,1.57+.32*seed());
   saplings(0,-1.124,4.471,2.295,8,true);
   const p=point(-1.079,.42,-.007);
   segment(geo,p,pos(p,0,.13,0),.009,0x3e4c33);
   segment(geo,pos(p,0,.095,0),pos(p,.036,.144,-.034),.029,0x485139,.036,7);
   break;
 }
 case 'palms':
   for(let i=0;i<7;i++)bush(-1.71+i*.844,-2.36,.855,.676,1.47+.64*seed(),i%2?moss:jade);
   for(let i=0;i<6;i++)fern(-1.43+.988*i,-1.81-.43*seed(),1.78+.69*seed(),true);
   for(let k=0;k<11;k++)tuft(-1.93+k*.52,-.933,.49,.772,jade);
   for(let k=0;k<4;k++)fern(-1.991+1.16*k,-1.164,1.079+.24*seed());
   break;
 case 'school':
   for(let j=0;j<12;j++)bush(-2.96+j*.56,-2.117-.16*cos(j),.51,.42,.68+.09*seed(),0x63852d,0,.48);
   for(let side of [-1,1]){
     let u=side*1.841,p=point(u,-.265,-.088),q=pos(p,-side*.23,3.39,-.143);
     segment(geo,p,q,.052,0x75614d,.042,9);
     S.solid(F,u-side*.064,-.295,p.y+.943,.134,.13,1.97);
     const bridge=mix(p,q,.452);
     for(let a of [0,2.095,4.19]){
       let x=u+cos(a)*.709,v=-.427+sin(a)*.762;
       segment(geo,point(x,v,-.047),bridge,.017,0x525649,.015,6)
     }
     segment(geo,pos(bridge,0,-.055,0),pos(bridge,0,.043,0),.076,0x3f5348,.073,9);
     for(let j=0;j<3;j++){
       const a=side*j*2.4+.68;
       let tip=q.clone().add(radial(a,.57,.42*seed()));
       segment(geo,mix(p,q,.76),tip,.032,0x74604d,.014,6);
       bush(tip.x,tip.z,.781,.779,1.428,jade,0,.86,tip)
     }
   }
   break;
 case 'west':
   bush(-1.078,-.055,.365,.383,.373,leaf);
   for(let j=0;j<4;j++)vine(-1.31+j*.15,-.023-.083*j,.071,.462+.294*seed(),jade);
   break;
 case 'north':
   for(let i=0;i<6;i++)bush(-2.19+i*.906,-1.315,.77,.741,1.32+.49*seed(),i%2?moss:jade);
   for(let i=0;i<10;i++)bush(-2.032+i*.456,.863,.367,.269,.268+.054*seed(),0x597c28);
   broad(-1.847,.259,1.13,0x517832);broad(-2.252,-.081,.93,jade);
   bush(1.831,.28,.571,.354,.369,leaf,0xffc225);
   bush(2.126,-.233,.511,.559,.971,moss);
   vine(1.617,.106,-.244,.737,jade);
   vine(1.69,-.102,.212,1.299,0x436232,12);
   saplings(0,-.71,3.97,1.738,6);
   broad(-1.762,-.51,1.066,0x7b6237,8);
   break;
 case 'diamond':
   for(let i=0;i<7;i++)bush(-2.16+i*.758,-.815,.542,.445,.678+.3*seed(),i>3?leaf:jade,0,.5);
   for(let i=0;i<9;i++)bush(-2.182+i*.563,.804,.46,.339,.308+.033*seed(),0x69902f,0,.45);
   bush(.89,.183,.411,.34,.508,0x643e48);
   bush(-1.59,-.273,.562,.514,.745,moss);
   saplings(.21,-1.136,4.19,1.41,5);
   bush(.121,-.679,.624,.364,.876,jade,0xee7787,.67);
   ell(geo,point(1.605,.194,.172),.464,.179,.282,0xc8b197,9);
   for(let j=0;j<6;j++)tuft(2.227+.08*j,.25+.25*seed(),.206,.46,j%2?lime:0x884f3e);
   break;
 case 'business':
   for(let i=0;i<8;i++)bush(-1.756+.56*i,-1.135,.593,.512,.721+.244*seed(),i%2?jade:moss);
   for(let i=0;i<31;i++)tuft(-2.739+i*.18,.713+.16*seed(),.192,.262+.11*seed(),i%2?0xa8af73:0x759451,8);
   broad(1.163,-.406,.912,0x528138);fern(1.81,-.469,1.003);
   saplings(.416,-1.05,4.16,1.787,7);
   for(let k=0;k<7;k++)broad(-2.127+.624*k,-.589,.631+.246*seed(),k%2?0x526925:0x6f8236,7);
   break;
 case 'slope':{
   for(let j=0;j<8;j++)bush(-3.788+j*1.03,-2.178,.798,.553,.487+.097*seed(),moss,0,.47);
   const path=[];
   for(let j=0;j<5;j++){
     let u=-4.19+2.11*j,v=-1.49-.225*cos(j);
     let p=point(u,v,-.076),q=pos(p,0,.964,0);
     segment(geo,p,q,.056,0x483a2c,.049,8);ell(geo,q,.054,.019,.054,0x635142,8);
     const here=[mix(p,q,.48),mix(p,q,.924)];
     if(j)for(let i=0;i<2;i++){
       segment(geo,path[j-1][i],here[i],.035,0x544331,.033,8);
     }
     if(j){
       const mid=mix(path[j-1][0],here[0],.5);
       const theta=Math.atan2(path[j-1][0].z-here[0].z,2.11);
       S.solid(F.move(mid.x,mid.z,mid.y,theta),0,0,.026,2.132,.102,.881);
     }
     path.push(here)
   }
   break;
 }
 case 'gongpo':
   for(let i=0;i<12;i++)bush(-2.28+i*.428,-.742,.405,.418,.757+.028*seed(),i<4?leaf:jade,0,.34);
   for(let i=0;i<4;i++)bush(-1.841+.424*i,.691,.409,.411,.42+.11*seed(),jade,0,.54);
   vine(.32,.32,-.417,.606,0x467337);
   bush(-1.13,-.217,.449,.67,.931,leaf);
   for(let j=0;j<5;j++)tuft(-2.3+.49*j,-1.06,.381,.913,jade);
   for(let j=0;j<6;j++)bush(-1.944+.741*j,-1.691,.847,.685,1.04+.606*seed(),jade);
   saplings(.46,-1.086,3.736,1.697,6,true);
   break;
 }
 const body=new T.Group();body.name='碑前花木 · '+site.id;
 body.position.set(F.x,F.y,F.z);body.rotation.y=F.a;border.add(body);
 if(geo.i.length)body.add(geo.toMesh(standard('markerUnglazed',0xffffff,.821,.028,{vertexColors:true,side:T.DoubleSide}),true,true));
 if(leaves.i.length)body.add(leaves.toMesh(hedgeMaterial(),false,true));
 if(shadow.i.length)body.add(shadow.toMesh(D.mats.contact,false,false));
 return true
}
