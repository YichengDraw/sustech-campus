// Typical sections shared by the second research building and its southern neighbours.
// B has a roof-lit atrium. C and D consist of two wings and a recessed glass link.
import {junction} from './portico.js';
import {panelPins} from './courtDetail.js';
import {arcadeFloor,lobbyBounds} from './grounds.js';
import {stair2,frontZ,pilotis,bridgeGallery} from './piloti.js';
import {B,C,D,tiers,G,shaft} from './frame.js';
import {mid,glassBay,wall,stoneStairs,plane,deck,core,post,entry,den,pad,strip,skylight,terrace,guard,letters,closed,vents,label,lights,cream,ink,steel,white,silver} from './details.js';
import {seminar,settee,bowl,lowDesk,reception} from './furniture.js';
const y1=tiers[1],top=tiers[5],atrium=[41.34,9.667,56.423,22.384];
const dark=0x32434b,cornerX=78.804,cornerZ=35.486;
const bays=[[5.93,7.875,1],[8.48,9.024,2],[12.30,12.941,2],
  [16.821,17.582],[18.064,18.871],[19.316,20.028],[21.214,22.302],
  [23.92,24.637],[25.453,26.348],[26.814,27.788],[28.145,29.096],[33.885,37.63,2]];
// The north-facing curtain wall is set 1.19 m back from the facade.
export const room2=[41.26,1.353,56.49,7.212],roomC=[32.159,5.483,43.892,14.162],roomD=[29.091,4.526,43.892,14.162];
function section(J){
 let {t}=J,{w,d}=t,twin=t!==B;
 for(let i=0;i<=5;i++){
  let roof=i===5,holes=roof?[]:[shaft(t)];
  if(i&&!roof)holes.push(t.stairs);
  if(i&&twin)holes.push([44.85,0,57.84,4.169],[44.85,d-5.26,57.84,d]);
  if(i===1&&twin)holes.push(stair2);
  if(i&&!twin)holes.push(atrium);
  // Above the flower walk the Biology corner steps in behind the planter.
  if(i>1&&t===C)holes.push([cornerX,cornerZ,w,d]);
  if(i===1&&t===C)holes.push([81.324,cornerZ,w,d]);
  if(i===1&&!twin)holes.push([w-1.197,d-7.875,w,d-5.93]);
  if(twin&&i&&!roof)holes.push(t===D?[w-.491,d-8.859,w,d-5.779]:[w-1.021,d-9.387,w,d-8.826]);
  // Only cut the exposed slab in the tall reveals. The rest of the corridor remains level.
  if(!twin&&(i===2||i===4))for(const [a,b,kind] of bays){
    if(!kind)holes.push([w-1.998,d-b,w,d-a])
  }
  deck(i?J:arcadeFloor(J),[0,0,!twin&&i>1?w-1.21:w,d],tiers[i],holes,roof?'roof':i?'marble':'pave',roof?0xc8c5be:i?0xe6e4dc:0xc7c8bf,.298)
 }
 if(!twin){
  let [x,z,u,v]=atrium;
  skylight(J,x,z,u,v,top+.211,.726,1.538);
  for(let i=1;i<5;i++){
   let y=tiers[i];
   for(let [p,q,a,b] of [[x,z,u,z],[u,z,u,v],[u,v,x,v],[x,v,x,z]]){
     let f=J.axis(p,q,a,b);
     // The contractor's 2023 photographs of the upper floors show clear
     // panels with paired fasteners and recessed grilles in the white fascia.
     guard(J,f,y,1.162,'glass',0x56616a);
     panelPins(J,f,0,f.L,Math.ceil(f.L/1.39),y+.06,y+1.126,0);
     f.box('plaster',f.L*.5,y-.385,0,f.L,.784,.32,white);
     if(i>=2)for(const u of [.194,.5,.806])vents(J,f,f.L*u,y-.458,.139,.708,.117);
     f.box('glow',f.L*.5,y-.662,.171,f.L-.332,.034,.031,0xfff7d4)
   }
  }
  for(let X of [x-.271,u+.271])for(let Z of [z-.228,v+.228])post(J,X,Z,G,top-G,.46,.466,false);
  J.spawn('二科 · 天井门厅',[58.214,1.734,17.839],[44.981,7.234,11.654],'穿过中庭可到达会议区，靠东有通向生物楼的二层平台。','室内')
 }
 core(J)
}
function major(J){
 let {t}=J,{w,d}=t,Y=y1+.774,T=top+1.545;
 const f=J.axis(w,d,w,0);
 // Deep reveals, the two narrow ventilators and the slot at the gallery (174, 175).
 pad(J,f,0,5.93,y1-.376,1.151,-.316,white,'pier',.684);
 pad(J,f,5.93,7.875,y1-.702,1.651,-1.128,white,'pier',.651);
 for(let j of [5.93,7.875])f.box('pier',j,y1-.064,-.485,.074,.624,1.126,cream);
 f.box('trim',2.964,y1-.36,-.146,5.926,.031,.33,0xbab9b0);
 f.box('soffit',2.964,y1-.321,-.348,5.928,.115,.843,0xaba89e);
 pad(J,f,7.875,d,y1-.641,1.559,-.217,white,'pier',.703);
 for(let j=0;j<2;j++){
    let y=Y+j*8.57,finish=y+7.821,n=0;
    for(let [a,b,kind] of bays){
      pad(J,f,n,a,y,finish-y,-.651,white,'pier',1.348);
      const h=finish-y,deep=kind===1?1.354:kind===2?.492:1.991;
      if(kind===2){
        const low=b>35&&j===0;
        if(low)pad(J,f,a,b,y,.97,-.651,white,'pier',1.349);
        f.side('inside',a,b,low?y+.966:y,finish,-.404,0x191f1e);
        const count=Math.round((b-a)/.174);
        for(let i=0;i<count;i++)f.box('steel',a+(i+.5)*(b-a)/count,mid(y,finish)+(low?.485:0),-.118,.074,h-(low?.97:0),.308,0x26292c)
      }else{
        glassBay(J,f,a,b,y,h,{glazing:'glass',pitch:1.896,bar:ink,transom:3.99,offset:-deep,tint:0x3d5352});
        if(kind===1){
          for(let u=a+.16;u<b;u+=.4)f.box('steel',u,mid(y,finish)-.558,-.546,.095,h+1.115,.599,0x212527)
        }else{
          for(let e of [.861,2.12,4.943,6.26])f.box('steel',mid(a,b),y+e,-deep+.084,b-a,.057,.092,ink);
          // Return panels on the east elevation are deep and flared.
          for(let sign of [-1,1]){
            let t=sign<0?a:b;
            f.box('pier',t-.021*sign,mid(y,finish),-1.545,.196,h,.869,0xf0f0e8);
            for(let part=0;part<8;part++)
             f.box('pier',t+sign*(.004+.005*part),mid(y,finish),-.086-.164*part,.043,h,.174,0xf5f5f2)
          }
          // Sloped precast sill and light returns.
          f.box('pier',mid(a,b),y+.032,-.61,b-a,.09,1.276,cream)
        }
      }
      n=b
    }
    pad(J,f,n,d,y,finish-y,-.651,white,'pier',1.348);
    pad(J,f,0,d,finish,j?T-finish:.755,-.656,white,'pier',1.357);
    for(let x of [0.053,5.909,7.914,12.274,14.862,16.708,20.069,22.427,25.294,29.177,31.491,33.841])
      f.box('trim',x,mid(y,finish),.024,.012,finish-y,.008,0x8c8883)
 }
 junction(J,w+.128,5.269,35.824,.807);
 letters(J,f,11.95,y1+.076,.257,7.28,1.729,'第二科研楼','#193337','',true);
 letters(J,f,22.34,y1+.049,.257,14,1.486,'RESEARCH BUILDING 2','#1c3337');
 for(let [q,side] of [[J.axis(w,0,0,0),-1],[J.axis(0,d,w,d),1]]){
   // Exterior horizontal strips frame runs of dark vertical sun-breakers.
   for(let i=0;i<4;i++){
     const y=tiers[i+1],h=tiers[i+2]-y;
     let breaks=side<0?[0,20,25.67,40.83,47.02,66.53,w]:[0,21.86,43.16,56.55,72.641,w];
     for(let j=0;j<breaks.length-1;j++){
       const l=breaks[j],r=breaks[j+1],rear=side<0&&j===2;
       if(rear){
         // B308 and B408 have actual room shells, blinds and fittings behind this glass.
         glassBay(J,q,l,r,y,h,{glazing:'glass',seminar:i===1||i===2,pitch:1.506,transom:3.152,bar:ink,offset:-1.19,tint:0x5a727c});
         for(let a of [l,r])q.box('pier',a,y+h*.5,-.603,.177,h,1.421,white,true);
         if(i===0)q.box('pier',mid(l,r),y,-.542,r-l,.438,1.39,white,true);
         continue
       }
       if(i===0&&side>0&&j===breaks.length-2){
         entry(J,J.axis(l,d,w,d),y,h-.642,[[76.638-l,2.621,'二科花廊南门']],{pitch:1.379,bar:ink});
         break
       }
       pad(J,q,l,r,y-.661,1.454,-.167,white,'pier',.498);
       glassBay(J,q,l,r,y+.769,h-1.405,{glazing:'glass',pitch:1.375,transom:2.55,offset:-.331,tint:0x425f69,bar:ink});
       for(let a=l+.09;a<r;a+=4.416){
         q.box('pier',a,y+h*.515,-.14,.227,h-1.285,.408,cream);
         let full=j%2===0||i%2===0;
         for(let m=a+.209;m<Math.min(a+(full?2.759:1.061),r-.101);m+=.244)q.box('steel',m,y+h*.518,-.059,.061,h-1.447,.428,0x343f43)
       }
     }
   }
   pad(J,q,0,w,top-.66,T-top+.66,-.181,white,'pier',.564)
 }
 const west=J.axis(0,0,0,d);
 pad(J,west,0,d,y1-.44,T-y1+.44,-.251,white,'pier',.533);
 for(let j=1;j<5;j++)for(let i=0;i<10;i++){
   let x=2.43+3.65*i;
   glassBay(J,west,x-1.073,x+1.073,tiers[j]+.841,2.31,{glazing:'glass',pitch:.93,bar:ink,tint:0x587482,offset:.034,solid:false})
 }
 letters(J,west,16.081,y1+.225,.163,16.492,.924,'第二科研楼  RESEARCH BUILDING 2')
}
function punches(J,f,y,count,offset=0,grid=2.16,slot=1.364,skip=false){
 let h=4.28,m=grid*.5,base=skip?(J.t===C?1.065:y<7?.161:.416):.462,cap=.372;
 let left=offset,r=left+count*grid;
 const lowerBio=skip&&J.t===C&&y===y1;
 if(lowerBio)pad(J,f,left,r,y-.297,base+.298,-.266,white,'pier',.612);
 else pad(J,f,left,r,y-.325,base+.327,-.287,white,'pier',.579);
 for(let i=0;i<count;i++){
   let X=left+m+grid*i,w=slot*.5,C=J.tint(white,.972+.039*J.rnd());
   let x1=Math.max(left,X-m),x2=X-w,x3=X+w,x4=Math.min(r,X+m);
   pad(J,f,x1,x2,y+base,h-base-cap,-.287,C,'pier',.577,false);
   pad(J,f,x3,x4,y+base,h-base-cap,-.287,C,'pier',.577,false);
   if(!skip){
     f.side('glass',x2,x3,y+base,y+h-cap,-.414,J.tint(0x466574,.755+.494*J.rnd()),[0,0,1,0,1,1,0,1],[f.c,f.s,J.rnd(),1]);
     for(let h1 of [1.337,3.201])f.box('steel',X,y+h1,-.379,slot,.061,.097,ink);
     f.box('steel',X,y+base+.033,-.33,slot,.078,.181,0x3f4b50)
   }else{
     f.side('inside',x2,x3,y+base,y+h-cap,-.392,0x131717);
     for(let h1=base+.083;h1<h-cap;h1+=.094){
       f.side('steel',x2,x3,y+h1,y+h1+.032,-.16,0x303432);
       if(y<10)f.box('steel',X,y+h1+.035,-.119,slot,.018,.093,0x838781);
       f.side('matt',x2,x3,y+h1+.032,y+h1+.057,-.081,0x8b8f87)
     }
   }
 }
 f.solid(mid(left,r),y+h*.5,-.426,r-left,h,.169);
 pad(J,f,left,r,y+h-cap,.056,-.289,white,'pier',.581,false)
}
function twin(J){
 let {t}=J,{w,d}=t,ta=t===D,Y=top+1.748;
 let F=J.axis(w,d,w,0),W=J.axis(0,0,0,d),returnDepth=ta?0:d-cornerZ;
 let sides=[[J.axis(w,0,57.84,0),11],[J.axis(44.85,0,0,0),20],[J.axis(0,d,44.85,d),20],[J.axis(57.84,d,ta?w:cornerX,d),ta?11:9]];
 for(let i=1;i<5;i++){
   let y=tiers[i];
   for(let [q,count] of sides){
     if(i===1&&(q===sides[0][0]||q===sides[3][0]&&!ta)){
        let start=q===sides[0][0],gap=start?w-74.428:74.428-57.84;
        const l=gap-2.16,r=gap+2.16;
        let a=q.at(l,0),b=q.at(r,0);
        entry(J,J.root.axis(a[0],a[2],b[0],b[2]),y,3.791,[[2.16,2.433,t.label+(start?'花廊北门':'花廊南门')]],{pitch:1.46,bar:ink});
        for(let [x,u] of [[0,l],[r,q.L]]){
          let n=Math.round((u-x)/2.256);
          punches(J,q,y,n,x,(u-x)/n,1.291)
        }
        pad(J,q,0,q.L,y+3.791,.232,-.161,white,'pier',.319,false);
        continue
     }
     let r=q.L-.692;
     punches(J,q,y,count,.692,(r-.692)/count,1.296);
     pad(J,q,0,.692,y-.331,4.286,-.266,white,'pier',.543,false);
     pad(J,q,r,q.L,y-.331,4.286,-.266,white,'pier',.543,false)
   }
   // East intake banks. There is a blank end panel above both name signs.
   const start=ta?10.077:9.487, pitch=ta?2.417:2.297, count=ta&&i<=2?8:9;
   punches(J,F,y,count,start,pitch,1.52,i<=2);
   const lo=ta?5.776:8.825, hi=ta?8.862:9.391;
   pad(J,F,returnDepth,lo,y-.331,4.284,-.266,white,'pier',.576);
   pad(J,F,hi,start,y-.331,4.284,-.59,white,'pier',1.197);
   pad(J,F,start+count*pitch,d,y-.331,4.284,-.268,white,'pier',.551);
   glassBay(J,F,lo,hi,y-.314,4.269,{glazing:'glass',pitch:1.004,bar:ink,transom:2.11,offset:ta?-.481:-1.012,tint:0x364b51});
   for(let q of [lo+.023,hi-.021])F.box('pier',q,y+1.802,-.671,.104,4.292,1.35,cream);
   for(let k=0;k<4;k++){
     const s=lo+.166+(hi-lo-.332)*k/3;
     F.box('steel',s,y+1.823,-.339,.086,4.28,.519,0x2f3436);
     F.box('trim',s,y+1.823,-.082,.09,4.28,.028,0x434645)
   }
   if(i<3){
     // Seen through the vertical fins in 184, the air grilles cover the top of the blue glazing.
     for(let a=ta&&i===1?2.963:ta?.629:2.249;a<3.897;a+=.093)
       F.box('steel',mid(lo,hi),y+a,ta?-.368:-.602,hi-lo-.064,.048,.11,0x292e2f);
     if(ta)for(let j=1;j<=3;j++)F.box('steel',lo+(hi-lo)*j/4,y+1.788,-.305,.064,4.25,.162,0x1b2426)
   }
   F.box('steel',mid(lo,hi),y-.134,ta?-.377:-.872,hi-lo,.317,.164,0x2d3335);
   pad(J,W,0,d,y-.335,4.289,-.417,white,'pier',.446);
   if(!ta){
     for(let n=0;n<3;n++){
        let a=5.04+n*9.34;
        glassBay(J,W,a,a+2.379,y+.528,2.935,{glazing:'glass',offset:-.133,tint:0x547789,solid:false})
     }
   }
   for(let q of [J.axis(57.84,4.169,44.85,4.169),J.axis(44.85,d-5.26,57.84,d-5.26)]){
     glassBay(J,q,0,q.L,y-.256,4.286,{pitch:1.269,bar:ink,transom:3.53,glazing:'glass',tint:0x536d79});
     q.box('steel',q.L*.5,y-.196,0,q.L,.132,.212,dark)
   }
 }
 const perimeter=[[44.85,4.169,44.85,0],[57.84,0,57.84,4.169],[44.85,d,44.85,d-5.26],[57.84,d-5.26,57.84,d]];
 for(let [x,z,u,v] of perimeter){
   let f=J.axis(x,z,u,v);
   pad(J,f,0,f.L,y1-.318,Y-y1+.318,-.126,white,'pier',.253);
 }
 if(!ta){
   for(const q of [J.axis(cornerX,d,cornerX,cornerZ),J.axis(cornerX,cornerZ,w,cornerZ)])
     pad(J,q,0,q.L,y1-.317,Y-y1+.317,-.114,white,'pier',.302)
 }
 for(let f of [F,W,...sides.map(a=>a[0])]){
    const at=f===F?returnDepth:0;
    pad(J,f,at,f.L,top-.325,Y-top+.325,-.291,white,'pier',.584);
    if(f===F){
      for(const [s,e] of ta?[[0,5.776],[8.862,d]]:[[at,8.825],[9.391,d]]){
        const corner=!ta&&s===at;
        const base=ta?y1-.735:corner?4.735:y1-.293;
        if(!corner&&!ta){
          f.side('trim',s,e,base+.001,base+.014,.042,0x9d9e9a);
          continue
        }
        pad(J,f,s,e,base,y1-.324-base,-.287,white,'pier',.579,false);
        f.box('trim',mid(s,e),base+.018,.007,e-s,.033,.062,0xbabbb5);
        // The narrow construction joint is flush with the rendered panel.
        if(corner||ta&&s!==0)f.side('trim',s,e,y1+.047,y1+.056,.004,0x8d908c)
      }
    }
    else if(f===sides[0][0]||f===sides[3][0]&&!ta)pad(J,f,0,f.L,y1-.298,.295,-.291,white,'pier',.589,false)
    else pad(J,f,0,f.L,y1-.298,.771,-.291,white,'pier',.589,false)
 }
 if(ta){
   // The north roof edge is seen above the flower walk from 178 and 179.
   // Screen the services within the recessed central bay, preserving the original floors.
   const bay=J.axis(44.85,.387,57.84,.387),cap=28.657,base=top+1.319;
   const spans=7,period=bay.L/spans;
   bay.box('pier',bay.L*.5,cap-.389,0,bay.L,.778,.43,white);
   bay.box('pier',bay.L*.5,base-.029,0,bay.L,.934,.431,white);
   bay.box('steel',bay.L*.5,cap+.033,0,bay.L+.054,.072,.487,0x969892);
   for(let j=0;j<spans;j++){
     const s=period*(j+.5);
     bay.box('matt',s,mid(cap-.772,base+.39),.297,period-.334,cap-base-1.14,.094,0x252e31);
     for(let k=0;k<11;k++)bay.box('steel',s,base+.611+k*.323,.162,period-.433,.038,.14,0x566261);
   }
   for(let j=0;j<=spans;j++)bay.box('pier',j*period,mid(cap,base),0,.512,cap-base,.421,white);
   for(const x of [44.851,57.836]){
     J.box('pier',x,mid(cap,base),2.329,.423,cap-base,4.104,white);
     J.box('steel',x,cap+.031,2.329,.469,.064,4.313,0x969892)
   }
   J.box('pier',51.345,base-.656,2.219,13.09,.331,4.12,white);
   J.box('roof',51.345,cap-.131,2.385,13.239,.216,4.114,0xc8c5bd);
   J.box('matt',51.345,mid(cap,base),4.275,12.754,cap-base,.149,0x808483);
   for(let i=0;i<7;i++){
     const x=45.852+i*1.831;
     J.box('trim',x,cap+.022,2.384,.039,.113,4.167,0xacb2b0);
     for(let j=0;j<9;j++)J.box('steel',x,base+.248+j*.402,4.412,1.623,.186,.235,0x7a8185);
   }
   letters(J,F,d-5.542,y1-.238,.151,11.724,1.061,'台州楼  TAIZHOU HALL','#212733');
   letters(J,sides[3][0],13.901,top+.777,.246,18.821,1.353,'台州·深圳创新中心','#1b3952','TAIZHOU · SHENZHEN INNOVATION CENTER');
   letters(J,sides[2][0],34.843,top+.754,.267,15.614,1.083,'南 方 科 技 大 学','#91322a');
   letters(J,W,18.973,top-2.218,.199,17.81,2.864,'台 州 楼','#21435a','TAIZHOU HALL')
 }
}
function piloti(J){
 let {t}=J,{w,d}=t,twin=t!==B,y=G,h=y1-y-.638;
 let [left,a,p,b]=lobbyBounds(t),cc=d*.5;
 let f=J.axis(p,b,p,a);
 entry(J,f,y,h,[[b-frontZ(t),2.466,t.label+'正门']],{pitch:1.583,bar:ink,weight:.074,tint:0x3b4a46,transom:2.948});
 let west=J.axis(left,a,left,b);
 entry(J,west,y,h,[[cc-a,2.296,t.label+'西门']],{pitch:1.629,bar:ink,tint:0x45616b});
 for(let [q,s] of [[J.axis(p,a,left,a),-1],[J.axis(left,b,p,b),1]]){
   let x=twin?51.687:48.725;
   entry(J,q,y,h,[[s>0?x-left:p-x,2.195,t.label+(s>0?'南门':'北门')]],{pitch:1.813,bar:ink,tint:0x497480,transom:2.931})
 }
 if(twin){
    pilotis(J);
    // In the 2022 side elevation the timber slats return over the first 12
    // steps. A plenum masks the bright return from the second-floor deck.
    J.box('soffit',78.018,y+h+.163,16.938,3.277,.209,4.304,0x55443b,0,true);
    J.box('wood',78.019,y+h+.019,19.094,3.274,.114,.071,0x835f45);
    J.zone(t.label+'架空木格栅',73,19,99,()=>{
      for(const [x,z,u,v] of [[69.913,.53,76.334,d-.53],[79.623,.53,w-.439,t===C?cornerZ:d-.53],...(t===C?[[79.623,cornerZ,81.313,d-.53]]:[]),[76.334,.53,79.623,14.792],[76.334,25.32,79.623,d-.53]])
        J.box('soffit',mid(x,u),y+h+.132,mid(z,v),u-x,.079,v-z,0x413d37);
      for(let z=.541;z<d-.501;z+=.158){
         let stop=z>=stair2[1]+4.287&&z<=stair2[3];
         for(let [l,r] of stop?[[69.913,76.338],[79.601,w-.277]]:[[69.913,t===C&&z>cornerZ?81.313:w-.544]])
           J.box('wood',mid(l,r),y+h+.008,z,r-l,.154,.082,0x94684b);
      }
      for(let z=1.72;z<d;z+=3.805)for(let X of [73.684,80.296])strip(J,X,y+h-.043,z,1.362,.073,false)
    })
 }else{
    for(let V of [1.432,8.02,15.047,22.668,29.67,d-1.072])post(J,80.752,V,y,h,.878,.907,false);
    for(let i=0;i<7;i++)strip(J,79.513,y+h-.064,2.53+i*5.289,1.63,.096,false);
    // Slim fins over the bicycle racks cast narrow, cool shadows.
    for(let x=74.195;x<77.81;x+=.184)J.box('soffit',x,y+h-.027,d*.5,.041,.13,d-1.318,0x57433e);
    let Q=J.axis(81.981,26.269,81.981,18.931);
    // The low rail edges the short ramp at the lobby, north half remains clear.
    terrace(J,J.axis(81.497,14.947,81.497,9.074),y,1.01);
    J.box('porchStone',80.21,y+.094,12.021,2.657,.185,5.97,0xc5c4be,0,true);
    label(J,Q,6.814,3.448,-3.887,2.548,.428,'第二科研楼','RESEARCH BUILDING 2')
 }
 for(let Z of [1.3,d-1.324])for(let i=0;i<9;i++)post(J,2.185+8.087*i,Z,y,h,.742,.809,false);
 // Use the local elevation, independent of each building's campus rotation.
 const east=J.axis(w,d,w,0),south=J.axis(0,d,w,d);
 for(let q of [east,J.axis(0,0,0,d),J.axis(w,0,0,0),south]){
   const eastBio=twin&&q===east;
   if(eastBio){
     if(t===D){
       const x=t.w;
       J.box('trim',x+.078,5.084,37.534,.146,.341,.254,0xccc6ad);
       const P=[[x+.115,5.145,37.498],[x+.112,5.354,37.57],[x+.084,5.472,37.812],[x+.062,6.31,37.807]];
       for(let i=1;i<P.length;i++)J.beam('rail',P[i-1],P[i],.016,0x494841,1,6);
       for(let k=0;k<19;k++){
         const p=a=>[x+.135+.02*Math.sin(a),5.147+.137*Math.cos(a),37.797+.116*Math.sin(a)];
         J.beam('rail',p(k*.68),p((k+1)*.68),.0114,0x403b2e,1,6)
       }
     }
     const spans=t===D?[[.426,5.805,.48,4.538,3.659],[5.805,8.945,.76,4.581,3.397],[8.945,q.L-.083,.25,4.545,3.743]]:[[.016,2.142,.395,4.866,3.969],[2.142,8.825,.178,4.758,3.918],[8.825,q.L-.082,.22,4.983,3.738]];
     for(let [s,e,inset,high,low]of spans){
       q.box('soffit',mid(s,e),mid(low,high),-inset-.276,e-s,high-low,.55,0xaaaead);
       q.box('steel',mid(s,e),low+.011,-inset-.257,e-s,.046,.544,0x353937);
       for(let i=s+.18;i<e;i+=1.735)q.box('trim',i,mid(low,high),-inset+.007,.012,high-low,.013,0x5f6767)
     }
     if(t===C){
       // White rain leader at the return, below the projecting flower trough.
       const pts=[[82.349,4.739,35.451],[82.349,5.746,35.451],[82.317,5.848,35.477],
                  [82.233,5.906,35.493],[81.631,5.906,35.565]];
       for(let j=1;j<pts.length;j++)J.beam('trim',pts[j-1],pts[j],.049,0xe3e3da,1,12);
       for(const h of [4.817,5.327,5.715]){
         J.shape('trim','cyl1_12',[82.349,h,35.451],[.058,.022,.058],0xb4b7ae);
         J.box('steel',82.318,h,35.45,.075,.028,.148,0xa5a99f)
       }
       // Return of the fascia at the recessed parapet, immediately above the downpipe.
       J.box('soffit',81.956,4.367,35.503,.381,.887,.151,0x999f9e);
       J.box('pier',81.916,4.81,35.492,.732,.196,.161,0xe0e1db)
     }
     if(t===D){
       q.box('pier',7.325,y1-.335,-.749,3.131,1.161,.923,0x969a99);
       for(let i=0;i<4;i++)q.box('steel',5.866+i*.994,y1-.093,-.251,.078,1.389,.369,0x363b3b)
     }
     continue
   }
   if(!twin&&q===east){
      J.box('soffit',79.916,y+h+.105,d*.5,4.067,.079,d-1.149,0x353333);
      for(let i=0;i<225;i++){
        const z=.541+i*.163;
        const edge=z>d-7.875&&z<d-5.93?w-1.233:w-.454;
        J.box('wood',mid(77.83,edge),y+h-.141,z,edge-77.83,.127,.054,0x70492d)
      }
      continue
   }
   // At the Biology setback the transverse beam finishes behind the fascia.
   const end=q===south&&twin?q.L-(t===D?.465:1.117):q.L;
   q.box('soffit',end*.5,y+h+.179,-.29,end,.81,.502,twin?0x646b70:0xeeeae2);
   q.box('steel',end*.5,y+h-.218,-.273,end,.072,.576,twin?0x45494b:0xc9c6bd);
   if(twin)for(let i=.318;i<end;i+=1.319)q.box('trim',i,y+h+.178,-.032,.017,.781,.023,0x333d42)
 }
}
function fronts(J,i){
 const {t}=J,{w,d}=t,y=tiers[i],h=tiers[i+1]-y,twin=t!==B,bio=t===C,Y=y+Math.min(3.272,h-.544);
 let room=null;
 if(!twin&&[2,3].includes(i))room=[room2,i===2?'308 会议室':'408 会议室',i===2?'curtain':'truss'];
 if(bio&&[1,3].includes(i))room=[roomC,i===1?'202-2 会议室':'402-2 会议室','bio'];
 if(t===D&&[3,4].includes(i))room=[roomD,i===4?'502-3 会议室':'创新中心会议室',i===3?'math':'blinds'];
 if(room)seminar(J,room[0],y,h,room[1],room[2]);
 // Seal private wings around the accessible paths. Doors and glazing follow the corridor side.
 const west=6.584,le=room&&twin?room[0][0]:twin?44.187:38.297,minz= i?.555:4.775;
 const serviceX=(!i&&twin)?65.647:69.188;
 const segments=[
 [west,14.162,le,14.162],[west,minz,west,14.162],[le,14.162,le,twin?5.46:minz],
 [59.281,i?.338:4.738,59.281,14.183],[64.424,14.183,serviceX,14.183],[serviceX,14.183,serviceX,minz],
 [69.055,23.266,63.691,23.266],[59.113,23.266,56.932,23.266],[69.055,d-minz,69.055,23.266],
 [twin?44.197:38.218,23.266,west,23.266],[west,23.266,west,d-minz],[twin?44.197:38.218,d-minz,twin?44.197:38.218,23.266]
 ];
 if(twin&&room)segments.splice(2,1);
 if(i>1&&twin)segments.push([69.595,14.216,80.922,14.216],[80.922,14.216,80.922,.442],[69.667,23.243,69.667,d-.447]);
 if(i>1&&!twin)segments.push([69.194,13.173,80.677,13.173],[80.677,24.252,69.154,24.252],[69.154,24.252,69.154,37.262]);
 if(i&&!twin)segments.push([38.18,25.662,56.992,25.662]);
 for(let [x,z,u,v] of segments){
   let f=J.axis(x,z,u,v);
   pad(J,f,0,f.L,y,h,0,0xd7d8d4,'plaster',.153);
 }
 if(!twin&&!room&&i)pad(J,J.axis(38.329,7.047,59.164,7.047),0,20.835,y,h,0,0xc9ccc6,'plaster',.176);
 den(J,t.label+' '+(i+1)+' 层走廊',[4,0,w,d],y-.25,y+h+.297,5.34,()=>{
   for(let [x,z,u,v] of segments){
     let f=J.axis(x,z,u,v),n=Math.round(f.L/5.472);
     f.box('inside',f.L*.5,y+.078,.072,f.L,.148,.038,0x627073);
     for(let j=0;j<n;j++){
       let p=(j+.5)*f.L/n;
       closed(J,f,p,y,1.105,.137,2.268,j%2?1:-1,bio?0xa67a5b:0x9d734d);
       let left=p+.875,right=(j+1)*f.L/n-.198;
       if(right-left>.615){
         f.box('inside',mid(left,right),y+1.735,.117,right-left,1.424,.081,0x405760);
         glassBay(J,f,left,right,y+1.036,1.398,{glazing:'window',bar:steel,pitch:.803,solid:false,offset:.19});
       }
     }
   }
   for(let [x,z,u,v] of [[7.31,15.48,twin?56.676:37.899,22.07],[1.592,5.417,6.167,32.431],[57.084,15.416,69.206,20.669],[twin?45.315:39.98,23.776,56.189,twin?31.74:25.573]]){
      if(twin||z>14||x<38)lights(J,x,z,u,v,y+h-.37,4.163,3.311,1.309,.176);
   }
   if(i){
     settee(J,[11.116,14.997],[15.641,14.997],y,3,t.label+'走廊长椅',bio?0x466969:0x664c36);
     lowDesk(J,13.47,y,16.324);bowl(J,16.739,y,15.358,1.425);
     let f=J.axis(60.925,17.188,65.447,17.188);
     f.box('trim',2.31,y+3.491,0,3.128,.449,.085,ink);
     label(J,f,2.31,y+3.458,.041,3.178,.471,(i+1)+'F    '+t.label,t.en);
     for(let s of [-1,1])f.box('trim',2.31+s*1.13,y+3.78,0,.027,.528,.027,ink)
   }
 })
}
function lobby(J){
 let {t}=J,twin=t!==B,g=twin?66.339:72.374,y=G;
 den(J,t.label+'一层大厅',[39,4,79,32],-.52,6.811,18,()=>{
    let f=J.axis(g,19.038,g,14.52);
    reception(J,f,3.234,y,4.441,t.label,t.en,t===D);
    bowl(J,g+.041,y,12.681,1.81);
    bowl(J,g+.116,y,23.628,1.62);
    J.floor('carpet',g+1.028,frontZ(t)-1.863,g+3.434,frontZ(t)+2.213,y+.021,0x4a6365);
    settee(J,[54.614,28.827],[54.614,24.323],y,4,'一楼等候席',twin?0x7a4c34:0x41545b);
    lowDesk(J,56.081,y,26.448,.682,1.296,false);
    bowl(J,54.51,y,29.571);
    if(twin){
      let f=J.axis(44.837,21.729,44.837,15.817);
      pad(J,f,0,f.L,y,y1-y-.223,0,t===D?0xcf935d:0x87a1a8,t===D?'panel':'plaster',.234);
      letters(J,f,2.948,2.252,.215,4.744,.801,t===D?'台 州 楼':'生 物 楼','#f8efe1',t.en);
      for(let X of [47.719,50.704,53.703])strip(J,X,y1-.424,18.763,.085,5.321)
    }else{
      settee(J,[43.54,11.926],[48.555,11.926],y,4,'二科中庭长椅',0x69523c);
      lowDesk(J,46.044,y,13.209,1.102,.638,false)
    }
 });
 J.spawn(t.label,[84.746,J.Y(84.746,frontZ(t))+1.657,frontZ(t)],[g,2.378,frontZ(t)+.689],twin?'架空层下找玻璃门，南侧有楼梯通花廊。':'白色竖向遮阳板下，沿玻璃门进入中庭。')
}
export function research2(J){
 section(J);if(J.t===B)major(J);else twin(J);
 piloti(J);lobby(J);bridgeGallery(J);
 for(let i=0;i<5;i++)fronts(J,i)
}
