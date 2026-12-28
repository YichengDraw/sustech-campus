import {bays,paleBase} from './openings.js';
import {wingBays,wingHeights,stoneSkirt} from './wingOpenings.js';
import {clamp,PI,rand} from '../science/kit.js';
import {G,level} from './frame.js';
import {Nouter,Souter,Ncurve,Scurve,north,south,glassShade,ceramic,cream,frameColor,Nroof,Sroof,roofs} from './geometry.js';

export function facade(k) {
 const {axis,under,far,face,pick,tint}=k;
 const rnd=rand(9462),reserve=rand(55091);
 let paneCount=0;
 const path=(pts,i)=>axis(...pts[i],...pts[(i+1)%pts.length]);
 const passage=(a,b,y=14.61)=>[a,b,-.8,y];
 const stack=(x)=>[passage(x-2.19,x+2.19,3.54),...[3,5,7].map(j=>[x-2.04,x+2.04,level(j)-.05,level(j)+3.26])];
 // Portal distances are expressed in the facade's positive horizontal direction.
 function reverse(L,arr){return arr.map(([a,b,...d])=>[L-b,L-a,...d])}
 function append(f,N,slots=[],o={}){
   const roof=N?Nroof:Sroof,n=N?10:9;
   const L=f.L,[x0,,z0]=f.at(0,0),[x1,,z1]=f.at(f.L,0);
   const p=roof(x0,z0),q=roof(x1,z1);
   const H=x=>p+(q-p)*x/L;
   const shift=Math.floor(rnd()*73);
   const lowTint=o.warm?ceramic:cream;
   let origin=0,span=1,at=0,tileY;
   function wall(a,b,y,t,col){
     if(b-a<.001||t<=y)return;
     // A continuous parapet can cross a storey line even when neither
     // endpoint coincides with it. Split at both exact intersection points.
     const stop=[a,b];
     if(Math.abs(q-p)>.0001)for(const v of [y,t]){
       const x=(v-p)*L/(q-p);
       if(x>a+1e-5&&x<b-1e-5)stop.push(x)
     }
     stop.sort((x,z)=>x-z);
     for(let i=1;i<stop.length;i++){
       const l=stop[i-1],r=stop[i];
       const ta=Math.max(y+.00001,Math.min(H(l),t)),tb=Math.max(y+.00001,Math.min(H(r),t));
       if(Math.max(ta,tb)<y+.0001)continue;
       const u0=at+(l-origin)/span,u1=at+(r-origin)/span;
       face('blockStone',f.at(l,y),f.at(r,y),f.at(r,tb),f.at(l,ta),col,
          [u0,tileY(y),u1,tileY(y),u1,tileY(tb),u0,tileY(ta)])
     }
   }
   function recess(a,b,y,t,j,col,open,service=false,edgeL=true,edgeR=true){
     paneCount++;
     const mid=(a+b)*.5,w=b-a,low=j<4&&w<2.763;
     const dep=low?(o.plane===7?.365:.302):.319,cap=low?.073:.092;
     const d=-dep,fr=frameColor;
     const V=(u,v,w)=>f.at(u,v,w);
     const rfill=tint(col,.823),lf=tint(col,.682);
     const u0=at+(a-origin)/span,u1=at+(b-origin)/span;
     const heights=[.11,tileY(y),.11+dep/.73,tileY(y),.11+dep/.73,tileY(t),.11,tileY(t)];
     if(edgeL)face('blockStone',V(a,y,0),V(a,y,d),V(a,t,d),V(a,t,0),rfill,heights);
     if(edgeR)face('blockStone',V(b,y,d),V(b,y,0),V(b,t,0),V(b,t,d),rfill,heights);
     face('blockStone',V(a,t,d),V(b,t,d),V(b,t,0),V(a,t,0),lf,[u0,.31,u1,.31,u1,.57,u0,.57]);
     face('trim',V(a,y-.011,.052),V(b,y-.011,.052),V(b,y,d),V(a,y,d),0xcfcdca);
     f.side('trim',a,b,y-.051,y-.011,.052,0xbcbec0);
     // Thin folded metal reveals. Projection is measured independently of
     // the stone reveal, visible on the south side of the road at node 724.
     if(o.southStreet&&low&&!open&&!service&&w>1.052){
       const h=t-y,lip=.143;
       for(const X of [a+.017,b-.017]){
          f.box('trim',X,(y+t)*.5,lip*.5,.069,h+.13,lip+.038,0xdadbd7);
          f.box('trim',X,(y+t)*.5,lip+.02,.078,h+.126,.018,0xe8e7df)
       }
       for(const hi of [y-.032,t+.031])f.box('trim',mid,hi,lip*.5,w+.049,.063,lip+.087,0xd9dad1)
     }
     let shade=paneCount<=2696?pick(glassShade):glassShade[Math.floor(reserve()*glassShade.length)],seed=rnd(),paneUV;
     if(o.corner){
       // One curved office wraps the masonry corner. All glass leaves share
       // one room seed, continuous aperture and reflected depth.
       const n=low?4:o.corner.split,g=Math.floor(o.corner.index/n);
       const i=o.corner.index%n-1,u=i/(n-1),v=(i+1)/(n-1);
       seed=rand(19031+g*341+j*767+(N?132:246))();
       shade=glassShade[Math.floor(seed*glassShade.length)];
       paneUV=[u,0,v,0,v,1,u,1]
     }
     const div=low?(w<1.375?1:2):w<1.53?1:w<2.6?2:w<3.6?3:4;
     const split=i=>a+.034+(w-.068)*(div===4?[0,.189,.5,.811,1][i]:i/div);
     if(!service&&(open||j<=2)){
       // The glass backing and outside cool coat share one water film.
       // Top rails and horizontal bars stop runoff between panes.
       for(let i=0;i<div;i++){
          const hi=low?t:t-.316;
          const bands=low?[t-(j===1?.874:.444)]:[];
          k.pane?.(f,split(i),split(i+1),y,hi,d+(open?.012:0),{
            bars:bands,stile:.074,bar:.078,lip:low?.242:.479,cover:dep,efficiency:.641
          })
       }
     }
     const cut=low?t-(j===1?.874:.444):t-.19;
     // Ground-level fresh-air intake, seen from the 2022 north lane.
     const shaft=o.plane===7 && mid>64.8 && mid<65.24 && j<=2;
     if(shaft){
       const x0=split(0)+.05,x1=split(1)-.047,top=j===1?cut:t-.154;
       f.side('soffit',x0,x1,y+.038,top,d+.022,0x515952);
       for(let x of [x0,x1])f.box('trim',x,(top+y)*.5,d+.039,.025,top-y,.074,0xa9afa8);
       const seg=Math.ceil((top-y-.103)/.088);
       for(let n=0;n<seg;n++){
        const h=y+.054+n*(top-y-.104)/seg;
        face('trim',V(x0,h,d+.076),V(x1,h,d+.076),V(x1,h+.066,d+.037),V(x0,h+.066,d+.037),0xc1c6be);
        f.side('trim',x0,x1,h-.009,h+.004,d+.076,0xd6d8d5);
       }
     }
     // Pale vertical blind panels are legible on the return windows in all
     // four aerials. Leave the central mullion and a narrow clear casement.
     const near=(x,centres)=>centres.some(c=>Math.abs(c-x)<.824);
     const banks=o.plane===0?[26.13,69.82]:o.plane===7?[28.67,71.215]:
         o.wing==='sw'?[26.886,88.665,94.592]:o.wing==='court'?[15.529,44.244]:
         o.wing==='swCourt'?[34.602,40.488,101.96]:null;
     if(!open&&!service&&w>3.61&&j>=3&&banks&&near(mid,banks)){
       let pair=o.wing==='sw'||o.wing==='swCourt'||mid>40&&o.wing==='court';
       const leaves=pair?[1,2]:[1];
       for(const i of leaves){
         const x0=split(i)+.024,x1=split(i+1)-.024;
         const drop=y+.073+(j===6?seed*.151:seed*.023);
         f.side('matt',x0,x1,drop,t-.189,d+.019,seed>.78?0xb2b4b7:0xcccdd1);
         f.side('trim',x0,x1,drop,drop+.033,d+.023,0x9c9da2);
       }
     }
     const horizontal=[0,0,0,1,1,1,1,0];
     if(open){
       f.side('window',a,b,y,t,d,0x6c9ba3);
       f.side('coolPane',a,b,y,t,d+.012,0x1b393f);
       for(let i=0;i<=div;i++)f.box('trim',split(i),(y+t)/2,d-.019,.072,t-y,.084,fr);
       for(let u of [y+.041,t-.047])f.box('trim',mid,u,d-.026,w,.078,.091,fr);
       if(low)f.box('trim',mid,cut,d-.016,w,.064,.092,fr);
       f.box('matt',mid,y-.045,d-.064,w+.021,.088,.229,0xdcd7cb)
     }
     else f.side('glass',a,b,y,t,d,shade,paneUV,[f.c,f.s,seed,1]);
     if(!open&&!service&&low&&o.wing==='sw'&&mid<29.2&&[22.45,28.34].some(x=>Math.abs(x-mid)<.42)){
       f.side('soffit',a,b,y+.027,t-.032,d+.071,0x4b5154);
       for(let j=1;j<28;j++){
        const yy=y+(t-y)*j/28;
        f.side('trim',a,b,yy,yy+.052,d+.082,0x686e72)
       }
     }
     if(service){
       f.side('soffit',a,b,y,t,d+.023,0x636a67);
       for(let yy=y+.033;yy<t;yy+=.158)f.side('trim',a,b,yy,yy+.044,d+.086,0x919994)
     }else{
       if(low)f.side('anodized',a,b,cut-.043,cut+.041,d+.045,fr,horizontal);
       f.side('anodized',a,b,t-.051,t,d+.022,0xbcbdba,horizontal);
       for(let i=0;i<=div;i++){
         if(i===0&&!edgeL||i===div&&!edgeR){
           if(i===0&&o.corner){
             f.box('anodized',a,(y+t)/2,d+.045,.086,t-y,.095,0xd9d8d1);
             f.side('trim',a-.012,a+.012,y+.024,t-.078,d+.106,0x8b9194)
           }
           continue
         }
         let x=split(i),inner=i>0&&i<div,zw=inner?(low?.055:.046):.039;
         f.side('anodized',x-zw,x+zw,y,inner&&low?cut:t,d+.04,fr);
         if(low&&inner){
           face('trim',V(x-zw,y,d),V(x-zw,y,d+.04),V(x-zw,cut,d+.04),V(x-zw,cut,d),0x898b8a);
           face('trim',V(x+zw,y,d+.04),V(x+zw,y,d),V(x+zw,cut,d),V(x+zw,cut,d+.04),0x898b8a);
         }
       }
       f.side('anodized',a,b,y,y+.056,d+.041,fr,horizontal);
       if(low&&!open&&div===2&&!o.corner){
         // Paired top and bottom hinge plates sit proud of the aluminium casement.
         if(j===1)for(let x of [a+.03,b-.03]){
           for(let h of [y+.187,cut-.227])f.side('trim',x-.019,x+.019,h-.052,h+.052,d+.055,0x899293)
         }
         const propped=o.wing==='portal'&&j===2&&[8.42,11.432,14.45].some(v=>Math.abs(v-mid)<.46);
         if(j>1&&(propped||seed>.919)&&w>1.32){
           const angle=propped?.572+.143*seed:.418+.263*seed;
           const run=(mid-a-.104);
           const p=V(a+.041,0,d+.05),q=V(a+.041+run*Math.cos(angle),0,d+.05+run*Math.sin(angle));
           const win=axis(p[0],p[2],q[0],q[2]),l=win.L;
           win.side('coolPane',0,l,y+.034,cut-.034,0,0x65a3bd);
           for(let s of [.023,l-.023])win.box('trim',s,(y+cut)/2,0,.046,cut-y-.064,.061,fr);
           for(let s of [y+.053,cut-.053])win.box('trim',l/2,s,0,l,.043,.061,fr);
           for(let h of [y+.224,cut-.228])win.box('steel',.017,h,.032,.026,.112,.029,0x929a9a);
           win.box('trim',l-.031,y+.942,-.043,.029,.159,.063,0x8b908c);
         }
       }
       if(!low||j===3){
         const ext=low?.131:.22,yt=t-(low?.061:.186);
         if(!low){
           f.side('soffit',a+.009,b-.009,t-.207,t-.021,d+.087,0x2b2c2e);
           f.side('trim',a+.003,b-.003,yt-cap-.071,yt-cap-.026,d+.107,0x434744);
         }
         f.side('trim',a-.007,b+.007,yt-cap,yt,ext,0xb9b9b4);
         face('trim',V(a,yt,ext),V(b,yt,ext),V(b,yt,-dep),V(a,yt,-dep),0xd2d8d5);
         face('trim',V(a,yt-cap,-dep),V(b,yt-cap,-dep),V(b,yt-cap,ext),V(a,yt-cap,ext),0x7d7a73);
       }
     }
     under(far,()=>f.side('seal',a,b,y,t,.057,shade))
   }
   for(let j=1;j<=n;j++){
     const base=level(j),low=j<4,h=j===1?-.59:base;
     const top=j===n?60:level(j+1),typ=low?lowTint:ceramic;
     if(h>Math.max(p,q))break;
     const sill=base+(j===1?.656:j===2?.877:j===3?1.04:1.052);
     const head=base+(j===1?4.023:j===2?3.695:3.08);
     const prior=j<=2?(j-1)*6:j===3?11:15+8*(j-4);
     const below=low?1:2,within=j<3?3:j===3?2:4,after=j===1||!low?2:1;
     tileY=y=>prior+(y<sill?(y-base)*below/(sill-base):
       y<head?below+(y-sill)*within/(head-sill):below+within+(y-head)*after/(level(j+1)-head));
     const cuts=slots.filter(([a,b,l,t])=>l<top-.02&&t>h+.02);
     const bounds=[0,L,...cuts.flatMap(r=>[clamp(r[0],0,L),clamp(r[1],0,L)])].sort((a,b)=>a-b);
     for(let m=1;m<bounds.length;m++){
       const a=bounds[m-1],b=bounds[m],len=b-a,mid=(a+b)/2;
       if(len<.001)continue;
       origin=a;at=shift+Math.round(a/.71);span=len/Math.max(1,Math.round(len/.71));
       const voids=cuts.filter(s=>s[0]<=mid&&s[1]>=mid);
       if(voids.length){
         const lower=Math.max(h,Math.min(...voids.map(s=>s[2]))),upper=Math.min(top,Math.max(...voids.map(s=>s[3])));
         const bands=[[h,lower],[upper,top]];
         for(let [bottom,t] of bands)if(t-bottom>.002){
           wall(a,b,bottom,t,typ);
           if(Math.min(H(mid),t)>bottom+.006)f.solid(mid,(Math.min(H(mid),t)+bottom)/2,-.138,len,Math.min(H(mid),t)-bottom,.304)
         }
         under(far,()=>wall(a,b,h,top,typ));
         continue
       }
       const tmax=Math.min(top,H(mid));
       if(tmax>h+.02)f.solid(mid,(h+tmax)/2,-.145,len,tmax-h,.31);
       under(far,()=>wall(a,b,h,top,typ));
       if(o.corner){
         const R=o.corner;
         const filled=low?R.index%4===0:R.index%R.split===0;
         const bottom=base+(j===1?.64:j===3?1.06:.971),t=base+(j===1?4.12:j===2?3.634:3.08);
         if(filled||Math.min(H(a),H(b))<t+.86){wall(a,b,h,top,typ);continue}
         wall(a,b,h,bottom,typ);wall(a,b,t,top,typ);
         recess(a,b,bottom,t,j,typ,false,false,(R.index-1)%(low?4:R.split)===0,(R.index+1)%(low?4:R.split)===0);
         continue
       }
       const measured=o.wing?wingBays(o.wing,j,a,b):bays(o.plane,j,a,b);
       if(measured&&!measured.length){wall(a,b,h,top,typ);continue}
       const spacing=o.short?3.53:low?2.75:5.44,count=measured?.length??Math.max(1,Math.round(len/spacing)),bayW=len/count;
       span=measured?len/Math.max(1,Math.round(len/.736)):bayW/(o.short?5:low?4:8);
       for(let t=0;t<count;t++){
         const [l,r,x,observed,dh=0]=measured?measured[t]:[a+bayW*t,a+bayW*(t+1),a+bayW*(t+.5),null];
         const w=r-l,[xp,,zp]=f.at(x,0);
         const kind=o.kind?.(x,j,xp,zp) || '';
         const service=kind==='vent';
         const color=o.wing?(stoneSkirt(o.wing,j,x)?cream:ceramic):measured?paleBase(o.plane,j,x)?cream:ceramic:kind==='terminal'||(o.tip&&(o.tip<0?x<-o.tip:x>o.tip))?ceramic:typ;
         let width=observed??(low?Math.min(1.58,w*.55):Math.min(4.18,w*.776));
         if(!measured&&(kind==='small'||o.short))width=Math.min(width,1.58);
         if(service)width=Math.min(width,1.31);
         const xL=x-.5*width,xR=x+.5*width;
         let y=base+(j===1?.656:j===2?.877:j===3?1.04:1.052),u=base+(j===1?4.023:j===2?3.695:j===3?3.08:3.08);
         if(o.wing)[y,u]=wingHeights(o.wing,j,x,y,u,dh);
         if(o.lab&&j===1&&kind==='open')y=.54;
         const allowed=Math.min(H(xL),H(xR))-u;
         if(!measured&&j>3&&allowed<2.4&&allowed>1.11&&(t+1)%4!==0)u+=4;
         if(kind==='solid'||w<1.255||Math.min(H(xL),H(xR))<u+1.0){
           wall(l,r,h,top,color);continue
         }
         wall(l,r,h,y,color);wall(l,r,u,top,color);wall(l,xL,y,u,color);wall(xR,r,y,u,color);
         if(kind==='open'){
           const liner=(a,b,h,t)=>{
             if(t>h)face('plaster',f.at(b,h,-.301),f.at(a,h,-.301),f.at(a,t,-.301),f.at(b,t,-.301),0xf0ebe0)
           };
           liner(l,r,h,y);liner(l,r,u,Math.min(top,H(l),H(r)));
           liner(l,xL,y,u);liner(xR,r,y,u);
           f.box('trim',(l+r)*.5,base+.067,-.313,r-l,.132,.016,0x958c80)
         }
         recess(xL,xR,y,u,j,color,kind==='open',service)
       }
     }
   }
   const edges=()=>{face('trim',f.at(0,p,.03),f.at(L,q,.03),f.at(L,q,-.247),f.at(0,p,-.247),0xe1ded0)};
   edges();under(far,edges);
   face('matt',f.at(L,q-5.1,-.178),f.at(0,p-5.1,-.178),f.at(0,p,-.178),f.at(L,q,-.178),0xbec3c5);
   if(!o.corner){
     const count=Math.floor(L/2.04);
     for(let i=0;i<count;i++){
       const u=(i+.5)*L/count;
       f.box('trim',u,H(u)-1.5,-.257,.063,3.01,.116,0x818b8e)
     }
   }
 }
 const N=i=>path(Nouter,i),S=i=>path(Souter,i);
 append(N(0),true,[passage(82-7.65,88.48-7.65),passage(88.48-7.65,96.35-7.65,4.45)],{plane:0,
   kind:(x,j,u,v)=>j===10&&v>12&&v<26||v>73&&v<82||v>81&&v<96&&j===3?'open':v>47&&v<53?'small':''});
 append(N(1),true,stack(17.17),{kind:(x,j)=>x>11.1&&x<21&&j<=3?'open':x>89&&x<98?'small':''});
 append(N(2),true,[],{short:true,warm:true});
 append(N(3),true,[passage(111.2-29.32,111.2-23.7)],{plane:3,tip:-10});
 append(N(4),true,[passage(0,4.55)],{kind:(x,j,u,v)=>v>=40&&v<=81&&j<=3?'open':''});
 append(N(5),true,[passage(36.64-23.7,43.45-23.7,10.02)],{plane:5,tip:84,lab:true,kind:(x,j,u)=>j===1&&u>43.45?'open':''});
 append(N(6),true,[],{short:true,warm:true,lab:true,kind:(x,j)=>j===1?'open':''});
 append(N(7),true,[passage(124.2-43.45,124.2-36.64,10.02)],{plane:7,tip:-14,lab:true,kind:(x,j,u)=>j===1&&u>43.45?'open':u>93&&u<104?'small':''});
 for(let j=0;j<16;j++)append(axis(...Ncurve(j/16),...Ncurve((j+1)/16)),true,[],{corner:{index:j,split:8}});
 append(S(0),false,[passage(154.87-136.55,161.46-136.55),passage(161.46-136.55,165.78-136.55,4.51)],{wing:'portal',
   kind:(x,j,u,v)=>v>165&&v<177||j===4&&v>181&&v<185?'open':''});
 for(let j=0;j<18;j++)append(axis(...Scurve(j/18),...Scurve((j+1)/18)),false,[],{corner:{index:j,split:9}});
 append(S(2),false,[passage(39.241,43.583,10.571),[6.664,17.28,8.311,10.394],[18.717,27.45,8.311,10.394]],{wing:'sw'});
 append(S(3),false,[],{wing:'swEnd',warm:true});
 append(S(4),false,[passage(92.531,97.079,10.571),[99.6,108.79,8.311,10.394],[110.1,120.62,8.311,10.394]],{wing:'swCourt'});
 append(S(5),false,[passage(192.89-161.46,192.89-157.44)],{
   kind:(x,j,u,v)=>j<=3||j===4||j===5||j===8?'open':v>168&&v<174?'small':''});
 append(S(6),false,[passage(0,4.58),passage(74.4,85,10.01)],{wing:'court'});
 append(S(7),false,[passage(0,6.53,4.52)],{wing:'seCourt',kind:(x,j)=>x<20&&j===1?'open':''});
 append(S(8),false,[],{wing:'seEnd',warm:true});
 append(S(9),false,[passage(S(9).L-7.28,S(9).L,4.55)],{tip:-13.5});
 const f=S(10);
 append(f,false,reverse(f.L,[...stack(16.53),passage(98,104.68),passage(104.68,114,4.51)]),{
   southStreet:true,kind:(x,j,u)=>u>11.2&&u<21&&j<=3?'open':u>24&&u<30?'small':''});
 roofs(k,10,Nroof,north);roofs(k,9,Sroof,south);
 // Furniture and activities consume the shared sequence after the shell.
 for(let i=paneCount;i<2696;i++)k.rnd();
 k.out.windowCount=paneCount;
}
