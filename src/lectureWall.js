import {T,D,PI,TAU,V,H,rng,point,addBox,col,lerp,standard,lightDot,edges} from './base.js';
import {Batch,Soup,paintTexture,sign,CN,block} from './geom.js';
import {line} from './architecture.js';
import {letters} from './entrance.js';
import {bench,bin,local} from './streets.js';
const white=0xe4e2de,chalk=0xf2f0e9,ash=0x464a48,olive=0x98b493;
// First teaching building. The April 2022 panorama records a colour-field
// slide with a salmon lower strip, and the orange wordmark below the LED.
// The date and caption change over time. This slide is an original drawing.
function lecturePoster(){
 const tex=paintTexture('第一教学楼 LED',1536,960,(c,W,H)=>{
  let r=rng(1222),g=c.createLinearGradient(0,H,W*.5,0);
  g.addColorStop(0,'#47378b');g.addColorStop(.29,'#167c95');g.addColorStop(.79,'#184581');g.addColorStop(1,'#252755');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  // Broken bands of reflected sky and the ochre hills beyond the campus.
  const bands=['#284b95','#263168','#0c526b','#0e817a','#bf3b33','#ff912b','#c63649','#461f47','#1e347d','#1b5b80','#0d464e','#06666b','#1c304e'];
  for(let i=0;i<1200;i++){
   const f=r(),x=r()*W,y=f*(H*.78)+86*Math.sin(x*.007+f*4)*Math.cos(f*2.7)+21*r()-67;
   const tone=bands[Math.min(bands.length-1,Math.floor(f*bands.length))];
   c.fillStyle=tone;c.globalAlpha=.21+r()*.46;
   c.beginPath();c.moveTo(x,y);c.lineTo(x+40+r()*215,y-31-r()*48);c.lineTo(x+r()*73,y+16);c.closePath();c.fill()
  }
  c.globalAlpha=1;c.fillStyle='#3d2230';c.beginPath();c.moveTo(0,384);c.lineTo(217,278);c.lineTo(497,636);c.lineTo(0,721);c.fill();
  for(let i=0;i<450;i++){
   const x=r()*491,y=298+Math.abs(x-212)*1.24+r()*341;
   c.fillStyle=['#c63a25','#c5652b','#f59343','#72212c'][i%4];c.globalAlpha=.29+r()*.57;
   c.beginPath();c.moveTo(x-21,y);c.lineTo(x+46,y-86);c.lineTo(x+13,y+33);c.fill()
  }
  c.globalAlpha=1;
  // Short original event mark set into the lower band of the display.
  const strip=c.createLinearGradient(0,720,W,920);
  strip.addColorStop(0,'#edb3b0');strip.addColorStop(.5,'#d9a2ba');strip.addColorStop(1,'#bd93ae');
  c.fillStyle=strip;c.fillRect(0,704,W,256);
  c.fillStyle='#bb4336';c.fillRect(27,755,142,153);
  c.fillStyle='#f8dedd';c.font='600 43px '+CN;c.fillText('校园',51,816);c.fillText('风景',51,870);
  c.fillStyle='#5b3149';c.font='600 64px '+CN;c.fillText('春归大沙河',235,813);
  c.font='500 33px Arial, sans-serif';c.fillText('Spring on the Dasha River',237,877);
  c.font='500 32px '+CN;c.fillText('南方科技大学',1261,857);
  c.fillStyle='#0f1228';c.globalAlpha=.19;
  for(let i=0;i<W;i+=5)c.fillRect(i,0,1,H);
  for(let j=0;j<H;j+=5)c.fillRect(0,j,W,1);
  c.globalAlpha=.21;
  for(let i=0;i<W;i+=48)c.fillRect(i,0,2,H);
  for(let j=0;j<H;j+=48)c.fillRect(0,j,W,2);
  c.globalAlpha=1
 });
 return standard('first-display',0x725865,.48,.034,{map:tex,emissive:0xffddd2,emissiveIntensity:.379,emissiveMap:tex,envMapIntensity:.364})
}
export function frontWall(L,R){
 const {k,P,F,a,ground,rail,panel,box,wall,b,pos,para,inside,trim}=L;
 const Q=R.P;
 for(let [idx,p,q]of [[0,P(59.836,.218),P(59.836,28.36)],[1,Q(54.307,0),Q(60.231,27.457)]]){
  const edge=line(p,q),{L:w,at,a:m}=edge,ht=F[5]-F[2]+1.129;
  const h0=F[2]-.378;
  wall(p,q,h0,F[5]+.821,'white',white,.311,true);
  for(let i=0;i<=7;i++)wall(at(w*i/7,.159),at(w*i/7+.013,.159),h0+.096,F[5]+.674,'tint',0xadaeaa,.012,false,inside,false);
  for(let y=h0+1.306;y<F[5]+.638;y+=1.53)wall(at(.004,.157),at(w-.009,.157),y,y+.012,'tint',0xb4b2af,.012,false,trim,false);
  for(let j=0;j<4;j++){
    let t=1.039+(w-2.078)/3*j,h=h0-F[0];
    b.disk('white',...pos(at(t,-1.174),h*.5+F[0]),.417,h,m,0xf4f3e9,21,true);
    D.colliders.push({center:pos(at(t,-1.174),h*.5+F[0]),cylinder:[h,.417]});
    b.disk('tint',...pos(at(t,-1.174),F[0]+.257),.438,.514,m,0xb4aea0,17,false);
    b.disk('white',...pos(at(t,-1.174),h0-.162),.605,.342,m,white,20,true,.712)
  }
  box('white',at(w*.5,-2.945),w,5.89,h0-.013,h0+.271,white,m,false);
  if(idx===0){
    const mid=w*.538,n=68,v=53,W=11.697,H=9.425,y=h0+1.236;
    let C=at(mid,.221);
    box('tint',C,W,.124,y,y+H,0x313432,m,false);
    for(let j=0;j<=n;j++){
     const u=mid-W*.5+j*W/n;
     box('white',at(u,.454),.041,.449,y,y+H,0xcacac4,m,false,inside)
    }
    for(let j=0;j<=v;j++){
     box('white',at(mid,.453),W,.457,y+j*H/v,y+j*H/v+.031,0xd3d3cc,m,false,inside);
     if(j%9===0)box('white',at(mid,.649),W+.052,.068,y+j*H/v,y+j*H/v+.063,0xbbbdb6,m,false)
    }
    panel('第一教学楼','',at(w-3.224,.207),h0+.848,5.252,1.133,m,{color:'#153c38',weight:750,pixels:896,mount:'far'})
  }else{
    const u=w*.606,W=17.644,H=9.331,Y=h0+3.021;
    box('tint',at(u,.253),W+.348,.177,h0+.815,Y+H+.203,0x1c2427,m,false);
    b.label(lecturePoster(),...pos(at(u,.374),Y+H*.5),W,H,m);
    let group=letters('emblem',1.543,...pos(at(u-3.113,.388),h0+1.069),m,standard('南科学术橙',0xe9672a,.49,.047),.129);
    k.all.add(group);
    panel('SUSTech','',at(u+.982,.396),h0+1.863,10.368,2.086,m,{color:'#fc7528',weight:660,pixels:712,mount:'far'});
    panel('LECTURE HALL 1','',at(3.85,.242),h0+.972,10.293,1.71,m,{color:'#152b2e',weight:730,pixels:896,tracking:.0,mount:'far'});
   }
 }
}
export function firstFacade(L,R){
 const {k,P,a,box,doorway,f,ground,inside,b,trim,F,floor,spot,steps,wall,panel,pos,rail,shaft}=L;
 const Q=R.P;
 function flag(c,C,W,y,n){
  let p=c.P(...C);box('white',p,W,.393,F[y],F[y+1],0xd9dbd6,c.a);
  panel(n,'',point(...p,c.a,0,.218),F[y]+1.843,W*.777,.426,c.a,{color:'#287069',pixels:448})
 }
 function ribbon(p,q,j,opts={}){
  const {L:w,at,a:A}=line(p,q),lo=F[j],top=F[j+1],bot=lo+(opts.sill??1.055),end=top-(opts.cap??.968);
  let s=opts.setback??.55;
  wall(p,q,lo,bot,'white',white,.282,true);
  wall(p,q,end,top,'white',0xeae7df,.284,true);
  for(let y of [bot-.042,end+.035])wall(at(0,.117),at(w,.117),y,y+.044,'tint',0x8e928d,.142,false,inside,false);
  const n=Math.max(2,Math.round(w/(opts.pitch||1.469))),U=w/n;
  wall(at(.012,-s),at(w-.012,-s),bot,end,'tintedGlass',0xe8e8e8,.042,true,b,false);
  for(let y of [bot,end])wall(at(0,-.4*s),at(w,-.4*s),y-.056,y+.056,'white',0xc8c8c3,s+.274,false);
  for(let i=0;i<=n;i++){
    let x=U*i;
    box('tint',at(x,-s+.032),.059,.139,bot,end,0x3e4547,A,false,b,false);
    if(i%6===0||i===n)box('white',at(x,-.172),.182,s+.251,bot,end,0xdcded8,A,false)
  }
  wall(at(0,-s+.061),at(w,-s+.061),end-.586,end-.541,'tint',ash,.087,false,inside,false)
 }
 function slit(p,q,j,tone=white,closed=false){
  let {L:w,a:A,at}=line(p,q),lo=F[j],top=F[j+1],sill=lo+(j?1.184:1.973),head=lo+(j?3.007:2.523),n=Math.max(1,Math.round(w/(j?4.432:4.568)));
  wall(p,q,lo,sill,'white',tone,.239);
  wall(p,q,head,top,'white',tone,.239);
  for(let i=0;i<n;i++){
    let W=w/n,X=(i+.5)*W,hole=W*(j?.447:.364);
    for(let s of [-1,1]){
      box('white',at(X+s*(hole+W)*.25),.5*(W-hole)+.003,.237,sill,head,tone,A,true);
      box('tint',at(X+s*(hole*.5-.024),-.025),.046,.125,sill,head,ash,A,false,inside,false)
    }
    box('tintedGlass',at(X,-.07),hole,.057,sill,head,0xe4e4e3,A,true,b,false);
    box('tint',at(X,.12),hole+.042,.112,sill-.042,sill+.008,0x636a68,A,false,inside,false);
    if(!j)box('smoked',at(X,.053),hole*.41,.06,sill+.074,head,0x828a8b,[.363,A,0],false,b,false)
  }
 }
 // The lower floors are recessed behind two-storey pilotis.
 for(let j=0;j<5;j++){
  const y=F[j],top=F[j+1]-.319;
  for(let [i,c,W,T] of [[0,L,59.836,28.36],[1,R,54.308,27.457]]){
    let farW=i?60.237:W,part=i?44.932:41.077;
    const p=c.P,m=c.a;
    if(j>=2){
      if(i===0)ribbon(p(0,.216),p(W,.216),j);
      else ribbon(p(farW,T),p(0,T),j);
      if(!i)slit(p(W,T),p(17.039,T),j);
      else slit(p(12.221,0),p(W,0),j);
      c.facade(i?p(.038,T):p(0,T),i?p(.038,0):p(0,.21),y,F[j+1],'solid',{mat:'white',depth:.244,c:white})
    }else{
      for(let x of [4.441,13.699,23.002,32.24,41.664,50.869]){
       for(let t of [1.546,T-1.472]){
        if(x>12.9&&x<41.59&&(i?t<21&&j===0:t>21&&j===0))continue;
        // Classroom 204 spans these two bays. Its 360° survey shows an
        // unobstructed view of the lectern from the centre and rear rows.
        if(!i&&j===1&&t>21&&x>21.69&&x<33.38)continue;
        if(x>4&&x<5&&i===1&&t<2.8)continue;
        if(x<40&&t<3&&i&&x<15)continue;
        if(x<41&&t>23&&i)continue;
        if(x===41.664&&t>22&&i)continue;
        b.disk('white',...c.para(x,t,y+(F[j+1]-y)*.5),.323,F[j+1]-y,m,chalk,16,true);
        D.colliders.push({center:c.para(x,t,y+(F[j+1]-y)*.5),cylinder:[F[j+1]-y,.323]})
       }
      }
      if(j===1){
        if(i)ribbon(p(46.417,T),p(.212,T),j,{setback:.267,sill:1.272,cap:1.131});
        else{
         rail(p(0,.242),p(54.355,.242),y,1.171,ash);
         slit(p(0,tlow()),p(0,.232),j);
        }
        if(i){
         // The B wing has a white fascia over the outer stair return.
         c.wall(p(53.733,-.216),p(55.776,5.834),y-.251,y+.881,'white',0xc5c4bc,.175,false);
         c.wall(p(55.776,5.793),p(55.776,T+.194),y-.255,y+.885,'white',0xc5c4bd,.183,false);
         c.wall(p(55.787,T+.193),p(46.384,T+.193),y-.255,y+.879,'white',0xd8d7ce,.17,false);
         c.wall(p(55.825,5.839),p(55.825,T+.194),y+.846,y+.91,'tint',0xa3a499,.151,false);
         rail(p(46.405,T),p(55.569,T),y,1.139,ash);rail(p(53.724,0),p(55.584,5.848),y,1.145,ash);rail(p(55.584,5.848),p(55.584,T),y,1.145,ash);
         rail(p(0,0),p(41.723,0),y,1.134,ash)
        }else rail(p(54.307,.225),p(54.307,T),y,1.137,ash);
        function tlow(){return 28.352}
      }else{
        if(!i){
          slit(p(0,T),p(0,18.61),j);
          // Perimeter bays stay open below the cantilever.
        }else{
          slit(p(.04,21.7),p(.04,.02),j);
          slit(p(40.09,T),p(.04,T),j);
        }
      }
    }
  }
  if(j>1){
    let A=P(17.041,28.344),C=Q(12.218,.049);
    shaft(A,C,y,top,{material:'tintedGlass',pitch:1.243,bars:[y+.81,y+2.87]});
    const X=line(A,C);
    for(let i=0;i<=21;i++)wall(X.at(.04,.251),X.at(X.L,.251),y+.209+.166*i,y+.241+.166*i,'tint',0x656867,.106,false,b,false)
  }
  let [p,q]=[P(0,28.36),Q(.047,.025)];
  let qa=line(p,q);
  if(j===0){
    const U=qa.L;
    for(let [l,r] of [[0,5.27],[12.93,18.91]]){
     let e=qa.at(l),s=qa.at(r);slit(s,e,j,l?olive:white);
    }
    shaft(qa.at(12.91),qa.at(5.261),y,top,{material:'tintedGlass',door:true,pitch:1.41,w:2.613,label:'第一教学楼西门',bars:[y+2.72]});
    panel('第一教学楼  LECTURE HALL 1','',qa.at(9.046,-.16),y+3.729,6.916,.628,qa.a+PI,{color:'#154842',weight:648,pixels:832});
    panel('第一教学楼  B','LECTURE HALL 1',qa.at(21.421,-.191),top+.723,3.314,.771,qa.a+PI,{color:'#006f68',weight:610,pixels:576})
  }else if(j===1){
    wall(p,q,y,y+1.249,'white',white,.302);
    for(let i=0;i<=8;i++)box('white',qa.at(i*qa.L/8),.314,.46,y,F[j+1],white,qa.a,true)
  }else{
    ribbon(q,p,j,{cap:.651,sill:1.08,setback:.363})
  }
 }
 // Carpet and warm lights mark the admissions gallery and reading edges.
 for(let t of [36.198,41.883,47.791]){
   for(let u of [3.316,7.641,14.487])f.ceiling(P(u,t),F[1]-.278,a,1.391,.239)
 }
 for(let t of [32.21,47.471]){
  bench(inside,...L.para(5.733,t,F[0]),a-PI/2,'在门厅坐下');
  f.foliage(P(5.174,t+1.729),F[0],1.912)
 }
 // Roof-top condenser housings, bronze louvres and inset service hatches.
 for(let [c,v]of [[L,4.444],[R,22.956]]){
  for(let i=0;i<7;i++){
   let u=14.196+5.31*i;
   let p=c.P(u,v);box('tint',p,3.004,1.34,F[5],F[5]+.751,0xc2c7c2,c.a);
   for(let x of [-.824,.81]){
     let v1=c.para(u+x,v,F[5]+.795);
     trim.disk('ink',...v1,.512,.056,0,0xf4f4f4,17,false);
     trim.disk('steel',...v1,.098,.068,0,0xd8d8d5,12,false);
     for(let j=0;j<5;j++)trim.box('tint',...c.para(u+x,v,F[5]+.837),.938,.016,.06,c.a+j*PI/5,0x838789,false,false)
    }
  }
 }
}
