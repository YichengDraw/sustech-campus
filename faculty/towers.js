import {PI,I,TAU,edge,seeded} from './frame.js';

const cream=0xe9e7e3,white=0xf2f2ed,steel=0x596265,grey=0x676d70;
const deep=0x21363b,shadow=0x3c454d,ochre=0xd28d28,green=0x60a042;
const clothes=[0x387384,0x453a34,0xc75969,0x7b92bf,0xf3e8d5,0xd2d4d0,0xcaa7a1,0xe58bac,0xf0eae9,0x3d5461];

// Each drawn elevation follows the two distinct surveyed facades. Balconies are on
// the east and west sides. Each storey's wings bend into a shallow concave profile.
function facadeLayout(b,side){
 const even=side===1;
 let p=b.guest?[0,.219,.385,.553,.711,.855,1]:
  b.no<3?[0,.253,.391,.528,.766,1]:
  [0,.201,.439,.637,.786,1];
 if(!even)p=p.map(a=>1-a).reverse();
 return p.map(t=>(t-.5)*b.d)
}
// Only the two photographed elevations receive these near-field additions.
// Positions follow campus panorama 480 (T2 east) and 494 (T3 west).
// Use an independent sequence, preserving the rest of the district.
function shadeFabric(c,k){
 return (Math.round((c>>>16)*k)<<16)|(Math.round(((c>>>8)&255)*k)<<8)|Math.round((c&255)*k)
}
function drape(s,x,y,z,w,h,c,phase,folds=7,draw=0){
 const n=2*folds,loose=draw<0&&folds>3;
 const point=(i,upper)=>{
  const f=Math.sin(i*2.451+phase),crease=(i%2 ? .5 : -.5)+.143*f;
  const u=i/n+(loose ? .022*f*Math.sin(i*PI/n) : 0);
  const hem=loose ? .062*Math.sin(phase+u*6.8)+.015*f : .025*f;
  return [x+(u-.5)*w+(upper?0:draw*(.5-u)+.016*f),y+(upper?h:hem),z+crease*(loose?.03:.066)+(upper?0:.027*f)]
 };
 for(let i=0;i<n;i++){
  const dim=((i%2)?.77:.91)+.043*Math.sin(i*8.612+phase);
  s.quad([point(i,0),point(i+1,0),point(i+1,1),point(i,1)],
   [shadeFabric(c,dim*.83),shadeFabric(c,.86),shadeFabric(c,.98),shadeFabric(c,dim)],'paint')
 }
}
function sash(s,x,y,z,w,t,entry=false){
 const flip=entry||t()<.5?-1:1,open=entry||t()<.41;
 const c=t()<.47?0xb7b2a0:t()<.47?0x9da593:0x8e9da5;
 if(open){
  // Slide a panel sideways over the fixed pane, revealing a dark recess.
  const gap=w*(.14+.174*t()),a=x+flip*((w-gap)*.5-.022);
  s.box(a,y+1.052,z+.025,gap,1.976,.022,0x1e2424,'trim');
  const edge=x+flip*(w*.5-gap);
  s.box(edge,y+1.052,z+.079,.049,1.964,.063,0x313735,'trim');
  s.box(edge-flip*.048,y+1.015,z+.123,.019,.198,.028,0xb6bcb5,'trim');
  s.box(x+flip*.18*w,y+2.039,z+.056,w*.634,.042,.055,0x364145,'trim')
 }
 if(t()<.64){
  const size=w*(.181+.223*t());
  drape(s,x-flip*(w*.5-size*.5-.043),y+.11,z+.09,size,2.185,c,t()*6,5,.059*t());
  s.box(x-flip*(w*.5-size-.03),y+1.194,z+.144,.035,2.284,.046,steel,'trim')
 }
}
function compressor(s,x,y){
 const unit=s.sub(x,y+2.086,-.758,-.965);
 unit.box(0,0,0,.826,.568,.354,0xd8d4c0,'trim');
 unit.box(-.071,.004,.18,.491,.449,.021,0x495550,'trim');
 unit.box(.268,0,.184,.147,.426,.032,0xc8cac1,'trim');
 unit.box(.271,.139,.203,.107,.031,.007,0x396481,'trim');
 for(let n=0;n<10;n++)unit.box(-.073,.207-.046*n,.194,.496,.013,.014,0xc8c9b8,'trim');
 for(let i of [-1,1]){
  unit.box(i*.304,-.306,-.248,.044,.046,.918,0x6b726b,'trim');
  unit.beam(i*.304,-.314,.152,i*.304,-.559,-.174,.028,.026,0x6b726b,'trim')
 }
 unit.box(.394,-.469,.019,.031,1.189,.035,0xd2c7ae,'trim')
}
function airing(s,x,y,z,count,seed,dy,shade=false){
 const r=seeded(seed*17111+301),w=count*.362+.203;
 for(const a of [-1,1]){
  const h=x+a*(w*.5-.053);
  s.box(h,y+(dy+2.142)*.5,z,.017,dy-2.483,.017,steel,'trim')
 }
 s.box(x,y+2.316,z,w,.026,.034,0x596262,'trim');
 if(shade){
  const pink=shade==='pink';
  drape(s,x+(pink?.231:0),y+.964,z+.017,w*(pink?.524:.86),1.351,pink?0xe2c7be:0xe2dfce,r()*6,5,-.031);
  if(pink)airing(s,x-.409,y,z-.246,3,seed+74,dy);
  return
 }
 for(let i=0;i<count;i++){
  const cx=x+.359*(i-.5*(count-1)),h=.483+.438*r(),d=z+(r()-.5)*.107;
  const c=clothes[(((r()*clothes.length)|0)+seed+3*i)%clothes.length],y0=y+2.134;
  s.box(cx,y+2.269,d,.012,.114,.014,0xb9b7ae,'trim');
  for(let side of [-1,1]){
   s.beam(cx,y+2.217,d,cx+side*.149,y0,d,.011,.013,0x959da1,'trim');
   if(i%3!==1)s.beam(cx+side*.116,y0-.064,d,cx+side*.173,y0-.214,d-.017,.105,.089,c,'trim')
  }
  drape(s,cx,y0-h,d,.273,h,c,r()*6,3,-.026)
 }
}
function pot(s,x,y,z,seed,tall=.69,flowers=false){
 const r=seeded(2217*seed+171);
 y-=.046; // Set the clay base on the slab at +0.049 m.
 s.box(x,y+.235,z,.434,.281,.298,0x885442,'trim');
 s.box(x,y+.36,z,.456,.05,.312,0xc68d65,'trim');
 s.box(x,y+.387,z,.408,.012,.274,0x392e24,'trim');
 for(let i=0;i<13;i++){
  const lean=(r()-.5)*.667,h=(.44+.605*r())*tall,w=.071+.052*r(),v=z+(r()-.5)*.178;
  const p=x+lean*.45,Y=y+.376;
  s.beam(p,Y,v,x+lean,Y+h,v+.036,.009,.011,0x48502a,'trim');
  if(flowers&&i%3!==1){
   const dx=x+lean,top=Y+h+.023,dz=v+.173;
   for(let b=0;b<4;b++){
    const a=b*PI/2+i;
    const bloom=(u,t,j)=>[dx+u*Math.cos(a)-t*Math.sin(a),top+u*Math.sin(a)+t*Math.cos(a),dz+j];
    s.quad([bloom(0,-.006,0),bloom(.039,-.033,.027),bloom(.068,.004,0),bloom(.029,.031,.015)],
      [0x762636,0xb43355,0xf68c9e,0xde5b6d],'paint')
   }
  }
  for(let level=0;level<3;level++){
   const side=(level+i)%2?-1:1;
   const ratio=.45+.228*level+.08*r(),t=Y+h*ratio,u=p+.55*ratio*lean,tip=u+side*(.182+.145*r());
   const a=[u,t,v],b=[u+side*.132,t+w+.051,v+.105],c=[tip,t+.10,v+.058],d=[u+side*.111,t-w+.067,v+.127];
   s.quad(side<0?[a,b,c,d]:[a,d,c,b],[0x395b2e,0x698d37,0x98a744,0x557334],'paint')
  }
 }
}
function lantern(s,x,y,z,dy){
 const a=y+2.181;
 s.box(x,(y+dy+a+.015)*.5,z,.011,dy-2.494,.011,0x5f4330,'trim');
 s.box(x,a-.246,z,.025,.192,.025,0xad472d,'trim');
 const levels=[[-.167,.088,0x89381f],[-.058,.184,0xbf4942],[.068,.179,0xc57858],[.169,.076,0xddaa63]];
 const at=(i,l)=>[x+Math.cos(i*TAU/10)*levels[l][1],a+levels[l][0],z+Math.sin(i*TAU/10)*levels[l][1]];
 for(let i=0;i<10;i++)for(let l=0;l<3;l++){
  const low=levels[l][2],high=levels[l+1][2];
  s.quad([at(i+1,l),at(i,l),at(i,l+1),at(i+1,l+1)],[low,low,high,high],'paint')
 }
}
function occupied(q,y,B,i,j,east,dy){
 const seed=57*i+19*j+(east?19:739);
 if(east){
  if(j===4&&i!==4)compressor(q,B.len*.5-1.279,y);
  if((j===4&&(i===1||i===4))||(j===1&&i===3)||(j===0&&i===2))
   airing(q,j===4?.219:.42,y,-.476,j===4?5:3,seed,dy);
  if((i===0&&(j===0||j===1||j===3))||(i===3&&j===4)){
   pot(q,j===0?1.198:.506,y,-.442,seed,1.259);
   pot(q,j===0?.491:-.197,y,-.587,seed+9,.597)
  }
 }else{
  if(j===2&&i===0){
   pot(q,-.875,y,-.436,seed,1.252);
   lantern(q,-.394,y,-.898,dy);
   // A low stool and stacked green boxes by the balcony door.
   q.box(-.339,y+.497,-.452,.357,.049,.307,0xd1b45b,'trim');
   for(let dx of [-.126,.126])q.box(-.339+dx,y+.259,-.452,.045,.427,.266,0xbaa554,'trim');
   for(let l=0;l<3;l++){
    q.box(.431,y+.161+l*.264,-.442,.628,.225,.353,0x699444,'trim');
    q.box(.431,y+.293+l*.264,-.442,.634,.041,.361,0xacbe86,'trim')
   }
  }
  if(i===1&&j===2){
   airing(q,-.396,y,-.825,6,seed,dy);
   for(let n=0;n<3;n++)pot(q,-1.231+n*.69,y,-.364,seed+n,1.255-.15*n,true)
  }
  if(j===3&&i===0)airing(q,-.485,y,-.617,5,seed,dy,'pink');
  if((j===0&&i===1)||(j===1&&i===3))airing(q,-.505,y,-.611,4,seed,dy,i===1)
 }
}


// Only the open sides of a recess receive light. Each surface uses the
// very same transform origin as its window; moving the camera never changes
// which room it belongs to. All spill quads share one night-only draw.
function reveal(s,x,y,z,width,drop,rise,depth,left,right){
 const glow=(w,dist,d,c,angle)=>s.shape('reveal',x,y,z,w,dist,d,c,'roomSpill',0,0,angle);
 glow(width,drop,depth,0xf9f1e6,0);
 glow(width,rise,depth,0xb8afa8,PI);
 glow(2*drop,left,depth,0xc4b5aa,-PI*.5);
 glow(2*drop,right,depth,0xc4b5aa,PI*.5)
}
function balcony(k,b,side,near,detail,cheap,rand){
 const east=b.id==='T2'&&side===1,west=b.id==='T3'&&side===3;
 const f=b.sides[side],{upper:H,interval:dy,stories:n,d,w,roof}=b;
 const depth=b.guest?2.21:2.38;
 const breaks=facadeLayout(b,side);
 const cheapView=k.scope(cheap,f),face=k.scope(near,f),details=k.scope(detail,f);
 const points=breaks.map((x,i)=>[x,(i===0||i===breaks.length-1)?0:
   (-1.01*(1-Math.pow(x*2/d,2))-.135*Math.sin(i*3.+b.no))]);
 // Terminal wing walls overlap the adjacent slot elevations.
 for(let i=0;i<points.length;i++){
  const [u,v]=points[i],end=i===0||i===points.length-1;
  let t=end?.219:.181;
  const x=u+(end?(i===0?1:-1)*t*.5:0);
  face.box(x,H+dy*n/2,(v-depth)*.5,t,dy*n+.122,v+depth+.098,cream,'coat');
  cheapView.box(x,H+dy*n/2,(v-1.77)*.5,t,dy*n+.122,v+1.81,cream,'screen')
 }
 for(let j=0;j<points.length-1;j++){
   const [left,v0]=points[j],[right,v1]=points[j+1],u=(right+left)*.5,span=right-left;
   const B=edge(f.p(left,v0),f.p(right,v1),f.y);
   const s=k.scope(near,B),q=k.scope(detail,B),far=k.scope(cheap,B);
   const cap=Math.max(.72,depth+(v0+v1)*.5);
   const dark=b.no<3&&!b.guest&&j===2;
   let screenW=dark?.052:Math.min(1.23,span*.273);
   let direction=(j===points.length-2&&side===1||j===0&&side===3)?1:-1;
   if(!b.guest&&b.no>=3&&side===3)direction=1;
   if(east&&j===4)direction=-1;
   const service=direction*(B.len*.5-screenW*.5-.112);
   const c=dark?0x4c5552:0xabaea7;
   // Back wall follows the true straight load-bearing core.
   face.box(u,H+dy*n*.5,-depth,span,dy*n,.196,c,'coat');
   if(screenW>.18){
    s.box(service,H+dy*n*.5,-.061,screenW,dy*n,.083,0x566368,'trim');
    s.box(service+screenW*.47,H+dy*n*.5,-.01,.035,dy*n,.06,steel,'trim')
   }
   far.box(0,H+dy*n*.5,-.369,B.len,dy*n,.422,0x8e9691,'screen');
   if(screenW>.18)far.box(service,H+dy*n*.5,-.036,screenW,dy*n,.087,0x535d62,'screen');
   for(let i=0;i<=n;i++){
     let y=H+dy*i;
     // Thick edge of each white slab. The inner overlap hides the varying setback.
     s.box(0,y-.056,-cap*.49,B.len+.096,i===0?.374:.209,cap*1.029,white,'coat');
     far.box(0,y-.037,-.12,B.len+.127,i===0?.349:.217,.323,white,'screen');
     if(i===n)continue;
     const furnished=(east||west)&&i<7;
     const noRail=b.guest&&b.id==='G2'&&side===1&&i<2&&j>0&&j<4;
     let x0=left+.31,x1=right-.31;
     if(direction<0)x0+=screenW*.607;else x1-=screenW*.607;
     let ww=Math.min(x1-x0,span<3.93?2.12:2.79);
     if(noRail){
       s.box(0,y+dy*.5,-.202,B.len-.053,dy-.136,.31,0xe4e3df,'coat');
       s.skin(0,y+1.55,-.038,B.len*.744,1.816,0x586465,'pane');
       s.box(0,y+.493,-.032,B.len*.765,.312,.064,0x848f97,'trim')
     }else if(dark){
       if(east){
        face.box(u,y+1.45,-depth+.115,span-.186,dy-.176,.031,0x222a29,'trim');
        details.box(u-.825,y+1.345,-depth+.182,1.216,2.491,.098,0x323938,'trim');
        details.box(u+.112,y+1.451,-depth+.282,.054,dy-.155,.048,0x939491,'trim');
        if(i%3!==1){
         const vent=i===3||i===5?u+.713:u-.924;
         details.box(vent,y+.451,-depth+.321,.651,.808,.341,0x687370,'trim');
         for(let l=0;l<4;l++)details.box(vent,y+.404+l*.089,-depth+.502,.568,.038,.033,0xacafa3,'trim')
        }
        if(i===2||i===5||i===7){
         q.box(.756,y+.43,-.49,1.247,.77,.074,0x888f88,'trim');
         q.box(.757,y+.83,-.49,1.248,.033,.107,0xb6baba,'trim')
        }
       }else face.skin(u,y+1.45,-depth+.108,span-.201,dy-.194,deep,'pane');
       s.box(0,y+1.58,-.159,B.len-.083,.189,.231,white,'coat');
       s.box(0,y+1.47,-.167,.106,2.93,.162,cream,'coat')
     }else{
       let win=(x0+x1)*.5+.12*(rand()-.5),wcol=rand()<.51?0x526267:rand()<.53?0x687979:0x424f57;
       face.skin(win,y+1.217,-depth+.108,ww,2.351,wcol,'pane');
       const roomDepth=depth+Math.min(v0,v1)-.103;
       const leftReveal=win-left-(j===0?.227:.10),rightReveal=right-win-(j===points.length-2?.227:.10);
       reveal(face,win,y+1.217,-depth+.108,Math.min(ww+.741,leftReveal*2,rightReveal*2),
         i===0?1.079:1.161,dy-1.387,roomDepth,leftReveal,rightReveal);
       if(furnished){
        sash(details,win,y,-depth+.108,ww,seeded(4913*i+173*j+(east?31:213)),west&&i===0&&j===2);
        occupied(q,y,B,i,j,east,dy);
       }
       details.box(win,y+2.392,-depth+.119,ww+.073,.053,.095,0x596464,'trim');
       details.box(win,y+.066,-depth+.125,ww+.053,.067,.139,0xc4c6c2,'trim');
       for(let r of [-1,1])details.box(win+r*(ww*.5+.013),y+1.193,-depth+.123,.051,2.38,.117,steel,'trim');
       if(i<7&&rand()<.91&&!(east&&j===4)){
        let pos=direction*(B.len*.5-.493);
        q.box(pos,y+2.221,-.659,.737,.446,.355,0xd3d0c1,'trim');
        q.box(pos-.1,y+2.226,-.472,.372,.359,.017,0x627074,'trim');
        for(let j=0;j<6;j++)q.box(pos-.107,y+2.084+j*.055,-.462,.341,.017,.009,0xcdd0cb,'trim')
       }
       // The anodized slats shade the exterior A/C stack and cast fine local bands.
       if(screenW>.18)for(let b0=0;b0<19;b0++)q.box(service,y+.138+b0*.147,-.011,screenW-.016,.032,.035,0x8a9191,'trim');
       if(rand()<.133&&i<n-1){
         const c0=(.5-rand())*.46;
         if(!furnished)q.box(c0,y+2.323,-.673,Math.min(2.07,B.len-.41),.033,.033,steel,'trim');
         for(let k=0,num=Math.floor(rand()*4)+2;k<num;k++){
           const x=c0+(k-num*.5+.5)*.278,ht=.457+rand()*.526;
           const c=clothes[Math.floor(rand()*clothes.length)];
           const roll=(rand()-.5)*.49;
           if(furnished)continue;
           q.box(x,y+2.146-ht*.5,-.658,.269,ht,.048,c,'trim',false,roll);
           q.box(x,y+2.091,-.658,.312,.11,.049,c,'trim');
           q.box(x,y+2.236,-.658,.019,.155,.018,0xd0d1c3,'trim');
         }
       }else if(rand()<.171){
         const pos=(rand()-.5)*(B.len-screenW-.77)-direction*screenW*.33;
         if(!furnished)q.box(pos,y+.221,-.379,.497,.259,.317,0xbd754d,'trim');
         for(let a=-1;a<=1;a++){
          const height=.225+rand()*.245;
          if(!furnished)q.box(pos+a*.134,y+.482,-.397,.175,height,.177,0x5e7942,'trim',false,a*.45)
         }
       }
     }
     const marker=rand()<.38?'beacon':'screen';
     far.box(0,y+dy*.467,-.142,B.len-screenW-.45,dy*.688,.026,marker==='beacon'?0x576365:0x3f535e,marker);
     if(!noRail&&!dark){
       const rail=(B.len-screenW-.213),ctr=-direction*screenW*.5;
       s.box(ctr,y+1.136,-.113,rail,.049,.058,grey,'trim');
       s.box(ctr,y+.152,-.113,rail,.051,.046,grey,'trim');
       const count=Math.max(4,Math.round(rail/.138));
       for(let j0=0;j0<=count;j0++){
        const thick=j0%8===0?.034:.018;
        q.box(ctr+rail*(j0/count-.5),y+.638,-.113,thick,1.,thick+.001,0x667177,'trim')
       }
     }
   }
 }
}
// Painted stair and corridor reveals are set behind the front plane.
function slots(k,b,side,near,detail,cheap,rand){
 const f=b.sides[side],{upper:H,interval:dy,stories:n,w}=b;
 const a=k.scope(near,f),s=k.scope(detail,f),far=k.scope(cheap,f);
 const flip=(side===0?1:-1)*(b.no%2?1:-1);
 let spec=b.guest?[[.137,.062,1],[.274,.102,0],[.439,.116,2],[.605,.129,2],[.753,.106,0],[.904,.057,1]]:
 [[.149,.054,1],[.244,.056,1],[.324,.063,2],[.409,.089,1],[.602,.214,2],[.839,.18,2],[.969,.027,1]];
 if(b.id==='G2'&&side===0)spec=[[.095,.062,1],[.186,.052,1],[.286,.055,1],[.387,.055,1]];
 const slots=spec.map(([loc,width,style])=>({x:(loc-.5)*w*flip,wide:w*width,t:style})).sort((p,q)=>p.x-q.x);
 const top=H+n*dy;
 a.box(0,(top+H)/2,-.753,w-.145,top-H,.192,0xcccdc5,'coat');
 far.box(0,(top+H)/2,-.136,w-.09,top-H,.264,cream,'screen');
 let prev=-w/2+.013;
 for(const it of [...slots,{x:w/2-.013,wide:0}]){
   const l=it.x-it.wide/2;
   if(l-prev>.05)a.box((l+prev)/2,(top+H)*.5,-.339,l-prev,top-H,.678,cream,'coat');
   prev=it.x+it.wide/2;
   if(it.wide===0)continue;
   const {x,wide,t}=it;
   for(let i=0;i<n;i++){
    let y=H+i*dy;
    let tall=t===1?1.774:(i%2===1?1.596:1.886);
    const accent=((i+Math.round(x*10))%2===0)?ochre:green;
    let low=.584+(t===2?(i%2)*.272:.049);
    if(b.guest&&t===2)low=.695;
    let h=low+tall;
    a.box(x,y+low*.5,-.339,wide,low,.678,cream,'coat');
    a.box(x,y+(dy+h)*.5,-.339,wide,dy-h,.678,cream,'coat');
    if(t===2){
      const isFlat=(i+Math.round(x))%4===0;
      a.box(x,y+low+.5*tall,-.633,wide-.022,tall-.017,.076,isFlat?0x727e7c:accent,'coat');
      a.skin(x+.04,y+low+tall*.396,-.579,wide*.816,tall*.813,0x3d4948,'pane');
      reveal(a,x+.04,y+low+tall*.396,-.579,wide*.888,tall*.396-.005,tall*.604-.073,.537,
        wide*.5-.037,wide*.5-.115);
      a.box(x,y+h-.032,-.359,wide,.068,.662,accent,'coat');
      for(let g of [-1,1])a.box(x+g*(wide-.069)*.5,y+(low+h)*.5,-.363,.079,tall,.68,isFlat?0x9d9d96:accent,'coat');
      s.box(x,y+low+.374,-.091,wide-.073,.038,.05,grey,'trim');
      for(let j=1;j<wide/.167;j++)s.box(x-wide/2+j*.167,y+low+.189,-.091,.018,.412,.018,grey,'trim')
    }else{
      a.skin(x,y+(low+h)*.5,-.138,wide-.043,tall-.02,rand()<.5?0x536673:0x607379,'pane');
      s.box(x,y+low-.014,-.078,wide+.083,.061,.253,0xc4c8c6,'trim');
      if(i%3===0)s.shape('box',x,y+h-.232,-.049,wide-.085,.434,.045,0x44606a,'trim',0,-.337)
    }
    far.box(x,y+(low+h)*.5,.004,wide,tall,.024,t===2?0x384341:0x536b72,rand()<.26?'beacon':'screen');
    if(t===2)far.box(x,y+h-.233,.022,wide,.372,.02,accent,'screen')
   }
 }
 // A full-height blade at the corner stands in front of the balcony's outer frame.
 for(let dir of [-1,1])a.box(dir*(w*.5-.103),H+(top-H)*.5,.004,.208,top-H+.122,.058,cream,'coat');
 const signWidth=b.guest?3.26:2.65,px=(w*.5-signWidth*.63-.664)*(side===0?-1:1);
 a.box(px,top-.705,.052,signWidth+.461,1.473,.119,cream,'coat');
 a.sign(b.tag.replace('栋',''),px,top-.734,.137,signWidth,.771,{sub:(b.guest?'Guest House ':'Faculty Apartment ')+b.no,color:'#154d3b',density:133,weight:800})
}
function rooftop(k,b,near,detail,cheap){
 const f=b.base.sub(0,b.roof,0),s=k.scope(near,f),r=k.scope(detail,f),v=k.scope(cheap,f);
 const {d,w}=b;
 s.box(0,-.053,0,w-.245,.214,d-.13,0x969e9b,'coat');
 // Lift and stair overrun, roof waterproofing, exhausts. Their exact service layout is inferred.
 const x=b.no%2?1.513:-1.074,z=b.guest?-.91:1.5,dw=b.guest?6.7:7.84;
 for(let side of [1,-1]){
  s.box(0,.218,side*(d*.5-.069),w,.369,.142,white,'coat');
  s.box(side*(w*.5-.16),.218,0,.161,.369,d-.143,cream,'coat')
 }
 s.box(x,1.469,z,8.25,2.938,dw,0xe4e5dd,'coat');
 s.box(x,2.997,z,8.57,.16,dw+.3,0xa7a9a4,'coat');
 v.box(x,1.472,z,8.384,2.946,dw,0xdee0da,'screen');
 v.box(0,.055,0,w-.015,.157,d,0x8b9391,'screen');
 for(let s0 of [-1,1]){
  s.box(x,1.649,z+s0*(dw*.5+.017),4.249,.875,.037,0x727b7b,'trim');
  for(let i=0;i<15;i++)r.box(x,1.252+i*.058,z+s0*(dw*.5+.063),4.224,.021,.045,0xafb1ac,'trim')
 }
 for(let i=0;i<6;i++){
  const px=-w*.38,pz=-6.73+2.51*i;
  s.box(px,.437,pz,1.55,.728,1.798,0xc0c3bb,'coat');
  r.box(px,.826,pz,1.272,.037,1.451,0x697273,'trim');
  for(let j=0;j<11;j++)r.box(px,.859,pz-.63+j*.126,1.25,.031,.028,0xa0a79d,'trim')
 }
 for(let i=0;i<5;i++)s.box(w*.277,.27,-6.4+i*3.1,1.32,.469,1.123,0xc4cac6,'coat');
 s.box(0,.128,0,w-.82,.044,d-.741,0x919695,'trim');
}
export function tower(k,b){
 const {base,tag,w,d,upper:H,roof}=b;
 const center=base.sub(0,15,0);
 const near=k.layer(tag+' · 立面',center,162),detail=k.layer(tag+' · 百叶和护栏',center,66);
 const cheap=k.layer(tag+' · 中景',center,1e6,162);
 const s=k.scope(near,base),v=k.scope(cheap,base);
 const rand=seeded(Number(b.key)%64759+51);
 // Enclosed residential storeys exclude the ground-floor public rooms.
 s.box(0,(H+roof)*.5,0,w-4.65,roof-H,d-1.513,0x969b96,'coat');
 s.solid(0,(H+roof)*.5,0,w-.19,roof-H+.19,d-.085);
 s.box(0,H-.195,0,w+.013,.409,d+.031,cream,'coat');
 v.box(0,(H+roof)*.5,0,w-2.27,roof-H,d-.342,0x898f8f,'screen');
 v.box(0,H*.49,0,w-.53,H*.95,d-.31,0x9daba6,'screen');
 v.box(0,H-.181,0,w,.46,d,cream,'screen');
 for(let side of [1,3])balcony(k,b,side,near,detail,cheap,rand);
 for(let side of [0,2])slots(k,b,side,near,detail,cheap,rand);
 rooftop(k,b,near,detail,cheap);
}
