import {pan,seam,gutter} from './standingSeam.js';
import {timber} from './timber.js';
// The public map supplies a triangular building outline on the ridge.
// A covered walk and an open garden interpolate the spaces between the
// photographed bronze fin screen and the drinking point near the trail end.
import {hall,panel,grille,column,label,seats,downlight} from './pavilion.js';
import {bubbler} from './provisions.js';
import {TAU,rand,clamp} from '../science/kit.js';
import {wideBeam} from './course.js';
import {spray} from '../grove/orchard.js';

const bronze=0x624a35,black=0x3f3931;
const mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t);
function edgeBay(k,base,j,C){
 const U=base.rim[j],V=base.rim[(j+1)%3],f=base.ax(...U,...V),g=base.g;
 const c=(V[0]-U[0])/f.L,s=(V[1]-U[1])/f.L;
 const xi=(C[0]-U[0])*c+(C[1]-U[1])*s,R=(C[0]-U[0])*s-(C[1]-U[1])*c;
 const p=(u,v,y=0)=>f.at(u,g+y,v);
 const ax=(x,z,u,v)=>{let a=p(x,z),b=p(u,v);return k.axis(a[0],a[2],b[0],b[2])};
 const box=(id,u,v,h,w,d,t,tone,solid=false)=>f.box(id,u,g+h,v,w,t,d,tone,solid);
 const h={p,f,g,ax,box,zone:base.zone,spec:base.spec,R,xi};
 const ext=1.047,aperture=.341;
 const D=v=>3.957-1.885*v/R;
 const Y=(u,v)=>D(v);
 const outerL=mix(C,U,ext),outerR=mix(C,V,ext),innerL=mix(C,U,aperture),innerR=mix(C,V,aperture);
 const pos=t=>[xi*(1-t),xi*(1-t)+f.L*t,R*(t-1)];
 const [ol,or,ov]=pos(ext),[il,ir,iv]=pos(aperture);
 const localH=(u,v)=>D((v-U[1])*c-(u-U[0])*s);
 h.zone('base',()=>{
   panel(k,base,[outerL,outerR,innerR,innerL],localH,.168,null,['soffit',0xaf895f],['terracotta',0x786241]);
   for(let [l,r,v]of [[ol,or,ov],[il,ir,iv]]){
      box('terracotta',(l+r)*.5,v,D(v)-.219,r-l,.165,.492,0x775337);
      box('oak',(l+r)*.5,v,D(v)-.49,r-l+.045,.174,.054,0xae865a);
      box('web',(l+r)*.5,v,D(v)+.061,r-l,.113,.123,0x77634c)
   }
   for(let v of [-.334,-2.916,-5.19]){
      let [l,r]=pos(1+v/R);
      box('oak',(l+r)*.5,v,D(v)-.388,r-l,.228,.372,0x916a3f)
   }
   const N=Math.floor((or-ol)/.971);
   for(let i=0;i<=N;i++){
      let t=i/N,x=ol+(or-ol)*t,y=il+(ir-il)*t;
      let A=(m,n)=>p(x,ov,D(ov)+m+n),B=(m,n)=>p(y,iv,D(iv)+m+n);
      timber(k,A(-.256,0),B(-.256,0),i?.106:.226,i?.196:.384,i?0x916740:bronze);
   }
   const roll=rand(519+j*413),at=(x,z)=>p(x,z,D(z));
   const count=N*2,outer=(i)=>ol+(or-ol)*i/count,inner=(i)=>il+(ir-il)*i/count;
   for(let i=0;i<count;i++){
      const a=outer(i),b=inner(i),c=outer(i+1),d=inner(i+1);
      const uv=(u,v)=>u===a||u===b?[0,ov-v]:[1,ov-v];
      pan(k,at,[[a,ov],[c,ov],[d,iv],[b,iv]],uv,k.tint(0x6b5c50,.883+roll()*.18));
      seam(k,at(a,ov),at(b,iv),i?0x72675e:0x7d6855,i?.033:.074)
   }
   gutter(k,h,[[[ol,ov],[or,ov]]],Y,[[2.246,-.279,2.246,ov+.121],[28.949,-.279,28.949,ov+.121]]);
   for(let u of [2.246,6.286,11.101,20.304,25.032,28.949])column(k,h,Y,u,-.445,.209);
   column(k,h,Y,il+.574,iv+.226,.221);
   for(let u of [3.156,8.603,13.583,j?18.697:15.598,23.706,27.93])downlight(k,h,u,-.936,D(-.936)-.476,13.57,5.979);
   for(let u of [10.677,15.466,20.889])downlight(k,h,u,-4.488,D(-4.488)-.47,18.302,7.112);
 });
 // Exterior boards run across the direction of travel. Each end is trimmed
 // to the mitre where this sector meets the next one.
 h.zone('park',()=>{
   const pitch=.167,n=Math.ceil(f.L/pitch),du=f.L/n,rng=rand(397+j*501);
   if(j===0){
      let rows=Math.ceil(.721*R/.154),dz=.721*R/rows;
      for(let i=0;i<rows;i++){
         const v=-dz*i-.0017,z=v-dz+.0034;
         const [a,b]=pos(1+v/R),[c,d]=pos(1+z/R);
         const n=Math.round((b-a)/3.821),tone=0x8f816f;
         // A thin joint and a staggered cut separate neighbouring boards.
         for(let t=0;t<n;t++){
           const span=a+(b-a)*t/n,end=a+(b-a)*(t+1)/n;
           const rise=c+(d-c)*t/n,far=c+(d-c)*(t+1)/n,uv=rng();
           k.face('oak',p(span+.001,v,.018),p(end-.001,v,.018),p(far-.001,z,.018),p(rise+.001,z,.018),
              k.tint(tone,.83+rng()*.216),k.uv((end-span)/2.876,.132,uv*.61,uv));
         }
         k.face('joints',p(a,v+.0034,.01791),p(b,v+.0034,.01791),p(b,v,.01791),p(a,v,.01791),0x675c51);
         if(i%3===1)for(let u of [a+.164,b-.173]){
            k.shape('rivets','cyl1_6',p(u,(v+z)*.5,.019),[.007,.004,.007],0x847d70)
         }
      }
   }else
   for(let i=0;i<n;i++){
      let l=i*du+.0025,r=l+du-.005;
      let a=Math.max(-.721*R,-R*uFactor(l)),b=Math.max(-.721*R,-R*uFactor(r));
      function uFactor(u){return u<xi?u/xi:(f.L-u)/(f.L-xi)}
      if(Math.min(a,b)>-.035)continue;
      const hue=k.tint(0x96816a,.79+rng()*.29),s=rng();
      k.face('oak',p(l,0,.018),p(r,0,.018),p(r,b,.018),p(l,a,.018),hue,
        [s,0,s,.217,s-b/2.97,.217,s-a/2.97,0]);
      // A dark rubber separator nearly flush with the deck stops the
      // 5 mm seam from aliasing as a hole when viewed at a grazing angle.
      if(i>0){
         let q=l-.005,t=Math.max(-.721*R,-R*uFactor(q));
         k.face('joints',p(q,0,.01791),p(l,0,.01791),p(l,a,.01791),p(q,t,.01791),0x655343)
      }
      if(i%3===1){
         for(let v of [-.131,Math.max(a,b)+.133]){
            if(v>-.061)continue;
            k.shape('rivets','cyl1_6',p((l+r)*.5,v,.019),[.007,.004,.007],0x847d70)
         }
      }
   }
   const A=p(.027,-.015,.021),B=p(xi*.721,-.721*R,.021);
   wideBeam(k,'terracotta',A,B,.087,.019,black)
 });
 if(j===0){
   // Looking toward the trees in the visitor photograph, the screens
   // open through the outer edge of the triangle rather than running
   // toward its far corner. Keep the georeferenced shell unchanged.
   const az=-33.5*Math.PI/180,C=Math.cos(az),S=Math.sin(az);
   const Q=(u,v)=>[18.46+(u-19.46)*S-(v+1.63)*C,-.762+(u-19.46)*C+(v+1.63)*S];
   const q=(u,v,y=0)=>p(...Q(u,v),y);
   const exit={p:q,f:ax(...Q(0,0),...Q(1,0)),g,ax:(u,v,s,t)=>ax(...Q(u,v),...Q(s,t))};
   h.exit=exit;
   h.zone('park',()=>{
      grille(k,h,Y,3.515,-.192,15.946,-.192,-.539,.283,.029,.092,.236);
      grille(k,h,Y,24.513,-.229,29.941,-.229,-.419,.409,.029,.083,.164);
      wall(k,h,Y,6.678,16.103,-3.048);
      seats(k,h,16.317,-3.452,13.013,-3.452,0,1);
      seats(k,h,28.039,-1.222,26.103,-1.222,0,1);
      galleryExit(k,exit,(u,v)=>Y(...Q(u,v)));
      // Narrow warm gravel shoulder visible beyond the timber doorway.
      // Place it on the graded ground, preserving adjacent forest and roots.
      const foot=(u,v)=>{let t=p(u,v);t[1]=k.H(t[0],t[2])+.013;return t};
      for(let i=0;i<9;i++){
        const u=15.837+i*.497,x=u+.497;
        const z=d=>.957+.15*Math.sin(d*1.73);
        k.face('paver',foot(u,z(u)),foot(x,z(x)),foot(x,0),foot(u,0),0xe3bc82,k.uv(.311,.613,u*.622))
      }
      for(let i=0;i<14;i++){
         let v=-i*.317,y=D(v)-.349;
         wideBeam(k,'terracotta',p(15.161-i*.061,v,y),p(20.278+i*.221,v,y),.037,.053,0x95623c)
      }
      for(let u of [18.214,20.298]){
         const P=v=>p(u,v,D(v)-.441);
         wideBeam(k,'oak',P(-4.588),P(.334),.086,.133,0xa16b3a)
      }
   });
   k.out.samples.corridor=[13.688,14.043,15.391,16.868,18.443,19.774,20.139].map(u=>q(u,-1.968,.018));
   k.out.samples.sideAisle=[5.392,7.922,10.964,14.416,16.619].map(u=>p(u,-1.936,.018));
   k.spawn('翠鸣堂木廊',q(15.208,-1.941,1.676),q(22.048,-1.54,2.003),'木廊朝向山林，格栅向外倾斜。回身经过树池和饮水台，可以绕回绿道。','公园')
 }
 if(j===1){
   h.zone('park',()=>{
      grille(k,h,Y,1.441,-.166,6.919,-.166,-.53,.287,.05,.088,.154);
      grille(k,h,Y,11.427,-.202,17.478,-.202,-.39,.363,.05,.083,.19);
      grille(k,h,Y,22.412,-.181,28.312,-.181,-.526,.349,.05,.093,.196);
      wall(k,h,Y,8.312,15.829,-3.97);
      seats(k,h,9.479,-3.514,13.824,-3.514,0,1);
      seats(k,h,16.751,-1.211,12.766,-1.211,0,1);
      seats(k,h,26.162,-1.393,23.01,-1.393,0,1);
      const a=ax(10.495,-3.796,13.431,-3.796);
      a.box('terracotta',1.468,g+1.657,.092,2.129,1.412,.092,bronze);
      k.print('map',a,1.468,g+1.668,2.074,1.323,.147)
   })
 }
 if(j===2){
   h.zone('park',()=>{
      grille(k,h,Y,2.883,-.173,5.701,-.173,-.414,.264,.027,.093,.183);
      grille(k,h,Y,7.243,-.143,11.442,-.143,-.541,.245,.027,.096,.193);
      grille(k,h,Y,20.073,-.149,24.447,-.149,-.487,.287,.027,.097,.17);
      grille(k,h,Y,26.743,-.161,29.054,-.161,-.341,.264,.027,.081,.163);
      label(k,h,12.711,-.199,18.641,-.199,2.949,'翠鸣堂',.591);
      box('terracotta',15.688,-.445,3.211,9.456,.228,.893,0x724e31);
      seats(k,h,23.67,-1.256,20.772,-1.256,0,1)
   });
   const [x,,z]=p(9.641,-2.855);
   k.out.westFountain=bubbler(k,x,z,g+.018,f.a,'西');
   let eye=p(14.231,2.039,1.59);
   k.spawn('翠鸣堂',eye,p(15.669,-7.179,1.738),'示范段西端的林下休息点。可坐在木凳上，或从格栅旁的双高水台取水。','公园');
   k.out.samples.westEntry=[p(15.876,2.338,-.059),p(15.876,.46,-.059),p(15.876,-.317,.018),p(15.82,-3.52,.018),p(15.74,-5.93,.018)]
 }
 return h
}

function galleryExit(k,h,Y){
 const {p,ax,g}=h,l=14.375,r=19.437,v=-3.052,a=ax(l,v,r,v);
 const H=(x)=>Y(x,v)-.372;
 const cross=2.381,low=H(r)-.005;
 // Bronze-faced return wall, with flat lock joints and a stepped soffit.
 a.solid(a.L*.5,g+low*.5,.0,a.L,low,.192);
 for(let side of [-1,1]){
    const Q=(u,y,z=.111)=>p(u,v+z*side,y);
    for(let j=0;j<5;j++){
       let from=l+(r-l)*j/5,to=l+(r-l)*(j+1)/5;
       const face=(a,b,y,Y0,Y1,d,col)=>{
         const poly=[Q(a,y,d),Q(b,y,d),Q(b,Y1,d),Q(a,Y0,d)];
         if(side<0)poly.reverse();
         k.face('terracotta',...poly,col,k.uv((b-a)/1.49,(Y1-y)/1.414))
       };
       face(from,to,.008,H(from),H(to),.097,0x29221b);
       face(from+.004,to-.004,.033,cross-.005,cross-.005,.107,j%3===0?0x615134:0x624d32);
       face(from+.004,to-.004,cross+.005,H(from),H(to),.107,j%2?0x6c5331:0x79572d)
    }
 }
 for(let [x,d] of [[r,.037],[l,-.025]])a.box('terracotta',x-l+d*.5,g+H(x)*.5,0,Math.abs(d),H(x),.218,0x755535);
 a.box('web',a.L/2,g+.028,0,a.L,.048,.224,0x463a2a);
 grille(k,h,Y,14.417,-.192,20.047,-.192,-.943,.286,.029,.092,.236,[.099,.647]);

}

function wall(k,h,Y,l,r,v){
 const y=Y(l,v)-.337,sz=r-l,n=Math.ceil(sz/1.039),height=y*.576;
 h.box('terracotta',(l+r)/2,v,y*.5,sz,.179,y,0x493826,true);
 for(let i=0;i<n;i++){
   const w=sz/n;
   h.box('terracotta',l+w*(i+.5),v+.104,(height+.131)/2,w-.009,.039,height-.15,k.pick([0x55482e,0x514128,0x5d4a31]));
   h.box('terracotta',l+w*(i+.5),v+.102,(y+height)/2,w-.009,.039,y-height-.011,0x654c2d);
   if(i%4===0)downlight(k,h,l+w*(i+.35),v+.56,y-.211,2.635,3.453,false,0xffe5ba,h.p(l+w*(i+.35),v+.176,1.314))
 }
 h.box('web',(l+r)/2,v+.073,.091,sz,.126,.156,0x524730)
}

function court(k,h,C){
 const {p,g}=h;
 const [x,,z]=p(...C),n=28,r=1.601;
 const Q=(i,R,y)=>[x+R*Math.cos(TAU*i/n),g+y,z+R*Math.sin(TAU*i/n)];
 h.zone('park',()=>{
   k.shape('aggregate','cyl1_32',[x,g+.199,z],[r,.394,r],0x765637);
   for(let i=0;i<n;i++){
      const [u,,v]=Q(i+.5,r,.201),yaw=-Math.PI/2-TAU*(i+.5)/n;
      k.box('aggregate',u,g+.216,v,.374,.432,.193,k.pick([0xb8ac99,0xb7aa97,0xb9b2a5]),yaw);
      k.box('aggregate',u,g+.466,v,.379,.096,.275,0xddd1bd,yaw)
   }
   k.out.colliders.push({center:[x,g+.257,z],cylinder:[.514,1.721]})
 });
 k.out.extraTrees.push([x,z,2,6.497,.749,g+.376,true]);
 h.zone('leaf',()=>{
    for(let i=0;i<71;i++){
       const r=.539+1.002*k.rnd(),a=i*2.3997;
       const o=Q(a,r,.355);
       for(let j=0;j<5;j++){
          const b=TAU*k.rnd(),d=.18+.289*k.rnd(),q=[o[0]+d*Math.cos(b),g+.553+.463*k.rnd(),o[2]+d*Math.sin(b)];
          spray(k,o,q,d*1.175,i%9===0&&j<2?2:i%4===1?7:0,k.pick([0xe4ebbc,0xdaef9d,0xfffbd7]),k.rnd()*1.081-.485,.201)
       }
    }
 })
}
export function westStation(k){
 const base=hall(k,true),{rim}=base;
 const C=rim.reduce(([x,z],[u,v])=>[x+u/3,z+v/3],[0,0]);
 base.zone('base',()=>panel(k,base,rim,0,.277,['aggregate',0x94826b],['aggregate',0xb59e7e],['web',0x795c45]));
 let bays=[0,1,2].map(i=>edgeBay(k,base,i,C));court(k,base,C);
 return {...base,bays}
}
