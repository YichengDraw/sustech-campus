import {D,signal} from '../src/base.js';
import sites from './sites.json';
import {halls} from './course.js';
import {rand,TAU,clamp} from '../science/kit.js';
import {leafAtlas} from '../grove/leaves.js';
import {spray} from '../grove/orchard.js';
import {contactMap} from '../grove/roots.js';

function inside(poly,x,z){
 let ok=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [a,b]=poly[i],[c,d]=poly[j];
   if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)ok=!ok
 }
 return ok
}
function lineDist(poly,x,z){
 let best=1e7;
 for(let j=1;j<poly.length;j++){
   let [u,v]=poly[j-1],dx=poly[j][0]-u,dz=poly[j][1]-v;
   let t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1),0,1);
   best=Math.min(best,(u+dx*t-x)**2+(v+dz*t-z)**2)
 }
 return Math.sqrt(best)
}
const wild=(x,z)=>['lawn','forest','grass'].includes(D.surface(x,z,1));
const greens=[0xe4f699,0xeefab2,0xddea90,0xdeefae,0xf6fff8,0xf9fed9];
function botany(k){
 const T=k.T,{texture:leaf,uv}=leafAtlas(T),soil=contactMap(T);
 k.materials.own.push(leaf,soil);k.materials.leafUV=uv;
 let m=k.materials.surface('botany','旱溪与驿站林下宿根植物',.751,.006,[1.14,1.25,1.043],
    {map:leaf,side:T.DoubleSide,alphaTest:.387,forceSinglePass:true});
 m.onBeforeCompile=s=>{
   s.uniforms.uT=signal.time;s.uniforms.gust=signal.wind;s.uniforms.sunDir=signal.sun;s.uniforms.nightT=signal.night;
   s.vertexShader='uniform float uT,gust;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float lean=sin(uT*1.63+position.x*.637+position.z*.883)*.36+sin(uT*.857+position.z*.402)*.55;
     transformed.xz+=vec2(.016,-.009)*lean*clamp(gust,.19,2.3)*(.31+.69*fract(uv.y*2.));
   `);
   s.fragmentShader='uniform vec3 sunDir;uniform float nightT;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 normBack=inverseTransformDirection(normal,viewMatrix);
     float trans=clamp(dot(-normBack,sunDir),.0,1.)*.369+.046;
     outgoingLight+=diffuseColor.rgb*trans*(1.-nightT);
     #include <opaque_fragment>
   `)
 };
 m.customProgramCacheKey=()=> 'greenway_plant_1';
 k.materials.surface('duff','浅褐土壤与草根',.96,.009,[1.49,1.57,1.63],
    {map:k.materials.tex.pebble,alphaMap:soil,transparent:true,depthWrite:false,opacity:.889,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1},[1,1],false);
 k.materials.surface('bark','原木枝干',.824,.03,[1.1,1.12,1.13],{map:k.materials.tex.bark})
}
function patch(k,x,z,r,tint){
 const f=k.axis(x,z,x+.941,z+.377),h=(a,b)=>{
    let [u,,v]=f.at(a*r,0,b*r);return [u,k.H(u,v)+.013,v]
 };
 const pts=[-1,0,1].map(j=>[-1,0,1].map(i=>h(i,j)));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)
    k.face('duff',pts[j+1][i],pts[j+1][i+1],pts[j][i+1],pts[j][i],tint,k.uv(.5,.5,.5*i,.5-.5*j))
}
function tuft(k,x,z,cell,scale,rng,dense){
 const g=k.H(x,z);
 if(!Number.isFinite(g))return;
 k.nearby(x,z,'leaf',()=>{
   if(cell===5){
      for(let j=0;j<(dense?4:2);j++){
        let a=rng()*TAU,f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a)),h=scale*(.83+rng()*.52);
        let shade=k.tint(dense?0xddf39c:0xf6ffcc,.78+rng()*.49);
        f.side('botany',-h*.653,h*.653,g-.032,g+h,.11*rng(),shade,k.materials.leafUV(5))
      }
      return
   }
   let n=cell===1?7:dense?6:4;
   for(let i=0;i<n;i++){
      let h=scale*(.675+rng()*.477),a=TAU*rng(),d=h*(.322+rng()*.341);
      const f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
      let y=g+(.56+rng()*.516)*h,p=f.at(.039,g-.046),q=f.at(1.101*d,y);
      let w=h*(.487+rng()*.293);
      if(cell===1){
         let u=f.at(.492*d,g+(y-g)*.56);
         k.beam('seatMat',p,u,.009,0x64792f,.76,5);
         p=u;w*=.779
      }
      const style=cell===0||cell===7||cell===1?cell:(i%3===0?cell:0);
      spray(k,p,q,w,style,k.tint(k.pick(greens),.825+rng()*.518),rng()*.916-.472,.291)
   }
 })
}
function stems(k,x,z,h,a,rng){
 const g=k.H(x,z),f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
 patch(k,x,z,Math.min(1.253,h*.167),k.tint(0x936d48,.73+rng()*.55));
 const node=(u,v,d)=>f.at(u*h,g+v*h,d*h),pairs=[[0,0,.0],[.044,.07,.012],[.078,.142,.032],[.087,.25,.061],[.151,.372,.093]];
 const q=pairs.map(p=>node(...p));
 for(let j=1;j<q.length;j++)k.beam('bark',q[j-1],q[j],h*[0,.0143,.0111,.0085,.0055][j],0xc7bba8,.771,6);
 for(let s of [-1,1]){
    let b=node(.208,.451,.117+s*.049);
    k.beam('bark',q[4],b,h*.004,0xc6b6a7,.661,6);
    for(let j=0;j<9;j++){
       let len=h*(.068+rng()*.083),az=TAU*rng();
       spray(k,b,[b[0]+len*Math.cos(az),b[1]+len*(rng()-.19),b[2]+len*Math.sin(az)],len*.73,0,k.pick(greens),rng()*2.5-1.25,.175)
    }
 }
}

function greenCorridor(k,rng){
 const [X,Z]=sites.pads.sign;
 const hall=halls.find(h=>h.name==='野趣厅').ring;
 const wall=[...hall,hall[0]],crowns=D.g.trees.filter(([x,z])=>x>977&&x<1180&&z< -361&&z> -515);
 for(const b of k.out.extraTrees)if(b[0]>978&&b[1]>-513&&b[1]<-355&&b[2]<5)crowns.push(b);
 const occupied=([x,z],tree=true)=>{
   if(!inside(sites.park,x,z)||!wild(x,z))return true;
   if(inside(hall,x,z)||lineDist(wall,x,z)<(tree?3.723:1.597))return true;
   if(lineDist(sites.gully,x,z)<(tree?1.994:1.173))return true;
   if(x>1036.54&&x<1048.27&&z> -437.21&&z< -432.04)return true;
   if(x>1009.76&&x<1020.58&&z>-409.88&&z<-405.61)return true;
   if(inside(sites.garden,x,z)&&tree&&rng()<.617)return true;
   for(let [u,v,r]of Object.values(sites.pads))if((x-u)**2+(z-v)**2<(r+(tree?1.69:.847))**2)return true;
   if((x-X)**2+(z-Z)**2<(tree?7.219:3.216)**2)return true;
   if(!tree&&x>1054.11&&x<1063.61&&z<-402.812&&z>-410.3)return true;
   if((x-1093.16)**2+(z+449.28)**2<(tree?4.72:2.27)**2)return true;
   for(let i=0;i<6;i++){
      let b=i*TAU/6,r=tree?1.11:.52;
      if(!wild(x+Math.cos(b)*r,z+Math.sin(b)*r))return true
   }
   return false
 };
 const candidates=[[1049.174,-417.411],[1053.972,-419.273],[1044.31,-419.093],[1035.04,-433.089],[1023.39,-424.512],[1049.975,-430.784]];
 for(let j=0;j<2340;j++)candidates.push([987.15+rng()*186.321,-491.17+rng()*119.496]);
 let budget=0;
 for(let [x,z]of candidates){
   const u=.4471*(x-1063.651)+.8945*(z+448.283),v=.4471*(z+448.283)-.8945*(x-1063.651);
   if(u>16&&u<26.47&&v>2.1&&v<15.323)continue;
   if(occupied([x,z]))continue;
   let h=5.45+Math.pow(rng(),.638)*5.714,dx=h*.274+1.889;
   if(crowns.some(([u,v])=>(x-u)**2+(z-v)**2<dx**2))continue;
   const t=(rng()*4)|0,g=k.H(x,z);
   crowns.push([x,z,t,h]);k.out.extraTrees.push([x,z,t,h,.947+rng()*.235,g-.081,false]);
   budget++;if(budget>=171)break
 }
 for(const [x,z,t,h]of crowns){
   if(x>948&&inside(sites.park,x,z)){
      const y=k.H(x,z);
      k.out.colliders.push({group:'tree',center:[x,y+h*.175,z],cylinder:[h*.35,h*.0187]});
      if(rng()<.413&&x<1135)k.nearby(x,z,'metal',()=>stems(k,x,z,h,TAU*rng(),rng))
   }
 }
 let shrub=[];
 for(let j=0;j<1700;j++){
    let x=987.12+rng()*178.66,z=-487.73+rng()*112.17;
    if(occupied([x,z],false))continue;
    if(shrub.some(([u,v])=>(x-u)**2+(z-v)**2<1.661))continue;
    let r=.56+rng()*.84;
    if(x>1025&&x<1054&&z< -409&&z> -423)r*=.689;
    k.out.extraTrees.push([x,z,5,r,1.34+rng()*.97,k.H(x,z)-.064,false]);shrub.push([x,z]);
    if(rng()<.867)tuft(k,x+.298,z+.211,rng()<.29?7:0,r*.737,rng,true);
    if(shrub.length===386)break
 }
 // Red path, wood-chip pits and the small timber bridge have thicker borders.
 const rough=(x,z)=>wild(x,z)&&Math.hypot(x-X,z-Z)>4.23&&lineDist(wall,x,z)>2.44;
 for(let [x,z,r]of [sites.pads.net,sites.pads.swing]){
   for(let j=0;j<47;j++){
      let a=rng()*TAU,r0=r+.131+rng()*.793,u=x+r0*Math.cos(a),v=z+r0*Math.sin(a);
      if(rough(u,v))tuft(k,u,v,rng()<.36?7:5,.314+.46*rng(),rng,true)
   }
 }
 const g=sites.gully;
 for(let j=1;j<g.length;j++){
    const a=k.axis(...g[j-1],...g[j]);
    for(let b of [-1,1])for(let d=.26+rng();d<a.L;d+=.312+rng()*1.154){
       let [x,,z]=a.at(d,0,b*(1.257+rng()*.698));
       if(rough(x,z))tuft(k,x,z,rng()<.156?7:5,.412+rng()*.627,rng,true)
    }
 }
 for(let r of [k.out.routes[6],k.out.routes[7]])for(let side of [-1,1]){
    for(let u=.453;u<r.L;u+=.231+rng()*.621){
       let [x,,z]=r.at(u,(r.width*.5+.156+.649*rng())*side);
       if(rough(x,z)){
         tuft(k,x,z,rng()<.84?5:7,.252+rng()*.526,rng,false);
         if(rng()<.212)tuft(k,x+.071,z-.034,0,.512+rng()*.562,rng,false)
       }
    }
 }
 k.out.samples.planted={trees:budget,bushes:shrub.length}
}
function signBed(k,rng){
 const [x,z]=sites.pads.sign;
 const a=k.axis(x,z,x+Math.cos(.554),z-Math.sin(.554));
 for(let j=0;j<261;j++){
   let u=rng()*8.016-4.008,v=.303+rng()*1.431,[x,,z]=a.at(u,0,v);
   tuft(k,x,z,j%8?5:7,.144+rng()*.279,rng,true)
 }
 for(let j=0;j<72;j++){
   let u=rng()*7.78-3.89,v=-.423-rng()*1.69,[x,,z]=a.at(u,0,v);
   tuft(k,x,z,j%4===0?1:j%4===3?7:0,.514+rng()*(j%4?.563:.922),rng,true)
 }
 for(let u of [-3.644,-3.96,3.451,3.873]){
    let [x,,z]=a.at(u,0,-.02);tuft(k,x,z,1,.711+rng()*.662,rng,true)
 }
}
export function forestGardens(k){
 const rng=rand(3729);botany(k);greenCorridor(k,rng);signBed(k,rng)
}

// Woodland immediately behind the open ridge pavilion. Keep the signed
// entrance clear and the rest of the public walk at its original width.
export function ridgeGarden(k,base){
 const rnd=rand(7584);
 for(let [j,h] of base.bays.entries()){
    const {f,p}=h;
    for(let d=.968;d<f.L-.36;d+=.272+.43*rnd()){
       if(j===2&&(d>10.936&&d<19.536||d<2.46||d>25.317))continue;
       if(j!==2&&(j===0&&d>20&&d<24.042||j===1&&d>18.77&&d<20.78))continue;
       const [x,,z]=p(d,.283+rnd()*(j===2?.46:1.753));
       if(!wild(x,z))continue;
       let size=(j===2?.31:.84)+rnd()*.686;
       tuft(k,x,z,rnd()<.20?1:rnd()<.27?7:0,size,rnd,true);
       if(d<6.7||d>20)tuft(k,x+.244,z+.149,5,size*.744,rnd,true)
    }
    if(j===0){
       // Looking down the photographed gallery, an additional low layer
       // of forest covers the toe of the slope between the larger trunks.
       const under=rand(2278);
       for(let d=21.213;d<39.2;d+=1.417)for(let v=3.326;v<18.72;v+=1.592){
         let [x,,z]=p(d+under()*.941,v+under()*.851);
         if(!wild(x,z))continue;
         let h=k.H(x,z);
         k.out.extraTrees.push([x,z,5,.81+under()*1.338,1.088+under()*.996,h-.096,false]);
         if(under()<.294)tuft(k,x+.203,z-.163,under()>.5?1:5,.863+under()*.74,under,true)
       }
    }
    if(j===2){
       // Regrowth beyond the signed track, broken up into low, naturally
       // overlapping clumps. Retain the open line of sight to the entrance.
       const under=rand(531);
       for(const [a,b,w,l,span]of [[-1.36,7.82,7.15,3.23,1.0],[6.055,10.835,5.6,3.41,.854],
                [10.713,5.846,3.765,1.78,.355],[17.586,9.741,5.821,4.196,.247],
                [24.181,7.881,5.429,3.18,.853],[31.159,9.227,6.858,4.464,1.02]]){
          for(let i=0;i<24;i++){
             const r=Math.sqrt(under()),t=under()*TAU,u=a+r*w*Math.cos(t),v=b+r*l*Math.sin(t);
             if(v<4.084+.022*u)continue;
             let [x,,z]=p(u,v);
             if(!wild(x,z))continue;
             const scale=(1-r*.473)*span*(.887+under()*.791),shade=under();
             if(i%3===0&&scale>.38){
                k.out.extraTrees.push([x,z,5,.495+.688*scale,1.015+under()*.924,k.H(x,z)-.069,false]);
                if(r<.49)k.nearby(x,z,'leaf',()=>patch(k,x,z,scale*.96,0x97794c))
             }
             tuft(k,x+.159,z-.092,shade<.13?1:shade<.42?7:shade<.71?5:0,.125+scale*.671,under,i%3===1)
          }
       }
       for(let [u,v,rise,kind]of [[-1.141,13.629,7.885,1],[5.24,16.71,9.724,2],[24.347,16.45,8.696,1],[31.375,9.842,6.314,0]]){
          const [x,,z]=p(u,v);
          if(wild(x,z))k.out.extraTrees.push([x,z,kind,rise,.986,k.H(x,z)-.057,true])
       }
       continue
    }
    for(let i=0;i<51;i++){
       let [x,,z]=p(rnd()*f.L,2.848+rnd()*6.258);
       if(!wild(x,z))continue;
       k.out.extraTrees.push([x,z,5,.662+rnd()*1.238,1.401+rnd()*.618,k.H(x,z)-.074,false]);
       if(i%2===0)tuft(k,x+.273,z-.19,i%4===0?1:0,.727+rnd()*.974,rnd,true);
       if(i%14===0){
          let a=p(rnd()*(f.L-1.93)+.961,3.749+rnd()*2.843);
          if(wild(a[0],a[2]))k.out.extraTrees.push([a[0],a[2],i%3,6.113+3.124*rnd(),.93,k.H(a[0],a[2])-.072])
       }
    }
    for(let i=0;i<96;i++){
       let [x,,z]=p(14.4+17.28*rnd(),1.822+5.768*rnd());
       if(wild(x,z))tuft(k,x,z,i%3?5:1,.65+rnd()*.878,rnd,false)
    }
 }
}

// A woven scarecrow and planted rounds at the north bend of the education
// garden. The colour pattern and broad straw hat follow the field photograph.
export function fieldGarden(k){
 const rnd=rand(71643),x=1093.16,z=-449.28,g=k.H(x,z),a=2.247;
 const f=k.axis(x,z,x+Math.cos(a),z-Math.sin(a));
 const p=(u,y,v=0)=>f.at(u,g+y,v);
 const straw=0xa18059,burlap=0xa26f4c;
 k.nearby(x,z,'park',()=>{
    k.beam('post',p(0,-.237),p(0,1.736),.048,straw,1,12);
    k.beam('post',p(-1.086,1.219),p(1.138,1.22),.036,straw,1,12);
    k.shape('post','cyl0.911_20',p(0,1.003),[.241,.709,.151],0x257436,a);
    k.shape('post','cyl1_18',p(0,.437),[.217,.458,.15],0x784878,a);
    k.shape('post','cyl1_18',p(0,1.318),[.156,.106,.133],0x165531,a);
    k.shape('post','shrub',p(0,1.537),[.326,.386,.298],burlap,a);
    k.shape('post','cyl1_28',p(0,1.696),[.363,.027,.339],0x916640,a);
    k.shape('post','cyl0.154_28',p(0,1.923),[.168,.439,.173],0xae8558,a);
    for(let s of [-1,1]){
      k.beam('post',p(.158*s,1.192),p(.394*s,1.223),.116,0x1689b6,.899,12);
      k.beam('post',p(.967*s,1.228),p(1.083*s,1.233),.038,straw,1.156);
      k.beam('post',p(1.05*s,1.235),p(1.138*s,1.285),.016,0xae8766);
      k.shape('seatMat','shrub',p(.061*s,1.553,.14),[.026,.027,.018],0x3b2e22,a)
    }
    k.out.colliders.push({center:p(0,.831),cylinder:[1.662,.209]});
    f.solid(0,g+1.22,0,2.17,.077,.091)
 });
 k.nearby(x,z,'leaf',()=>{
    for(let j=0;j<18;j++){
       let y=1.723+j*.022,r=.161-.137*j/19;
       k.shape('cord','ring',p(0,y),[r*2,r*2,.261],j%3?0xd2b58c:0x8d633f,a,Math.PI*.5)
    }
    for(let j=0;j<36;j++){
       let t=j*TAU/36,c=Math.cos(t),s=Math.sin(t);
       for(let i=0;i<5;i++){
          let f=.718+i*.119,rr=.235-.019*i*.2;
          let b=p((rr+.013*rnd())*c,f,s*.152);
          k.beam('post',b,p(rr*c+.018*(rnd()-.5),f+.141,s*.153),.0063,k.pick([0x256b35,0x4f8d42,0x226039]),.68,5)
       }
       k.beam('post',p(c*.16,1.711,s*.152),p((.347+rnd()*.038)*c,1.699,s*.334),.0078,straw,.61,5)
    }
    for(let s of [-1,1])for(let j=0;j<17;j++){
       const cy=1.217+(rnd()-.5)*.041;
       k.beam('post',p(s*.995,cy),p(s*(1.066+rnd()*.138),cy+(rnd()-.5)*.09,(rnd()-.5)*.062),.0054,0xc6a37d,.817,5)
    }
 });
 for(let j=0;j<317;j++){
    const t=rnd()*TAU,r=(2.496+rnd()*.253)*Math.sqrt(rnd());
    let [x,,z]=p(Math.cos(t)*r,0,Math.sin(t)*r*.614);
    if(!wild(x,z))continue;
    tuft(k,x,z,j%26===0?3:5,.172+rnd()*.266,rnd,true)
 }
 for(let j=0;j<74;j++){
    let t=TAU*j/74,[x,,z]=p(2.704*Math.cos(t),0,1.817*Math.sin(t));
    if(!wild(x,z))continue;
    k.nearby(x,z,'leaf',()=>{
       k.shape('post','cyl1_10',[x,k.H(x,z)+.037,z],[.091,.264,.091],k.pick([0x997049,0xbc9465,0xa67852]))
    })
 }
 const seq=sites.spurs[5];
 for(let i=2;i<seq.length;i++){
    const f=k.axis(...seq[i-1],...seq[i]);
    for(let u=.251;u<f.L;u+=.237+rnd()*.813)for(let s of [-1,1]){
       let [x,,z]=f.at(u,.01,s*(1.19+rnd()*.312));
       if(wild(x,z))tuft(k,x,z,i%3===0?3:i%3===1?5:0,.317+rnd()*.248,rnd,false)
    }
 }
 const eye=p(-.231,0,4.416);eye[1]=k.H(eye[0],eye[2])+1.655;
 k.spawn('野趣厅北侧花园',eye,p(0,1.126),'路边有戴草帽的稻草人，顺着花园小径可走回直饮水点。','公园');
 k.out.samples.garden=seq.map(([u,v])=>[u,k.H(u,v),v]);
 return {p,eye}
}
