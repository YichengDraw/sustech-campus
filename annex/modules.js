import {PI,rand} from '../science/kit.js';
import {B,stairN,stairS,stairHole,hole,rect,ringB,ink,white,teal,railGrey} from './frame.js';
import {edges,slab,rail,stair,solidPanel,stripLight} from './shellkit.js';
const marine=0x285e73,al=0xd3d8d9,board=0xe6e6e0;
const innerX=9.075,innerY=11.39;
const edgeRooms=[[21.775,24.47],[69.73,72.469]];
function casing(k,f,j,i,left,right,mid,show,post,rng,curve=false){
 const y=B[j],top=B[j+1]-.163,w=right-left,m=(right+left)/2;
 const ac=j>0&&w>2.52&&rng()<.181;
 const ceramic=k.tint(board,.984+.035*rng());
 function panel(a,b,u,v,c=ceramic){
   if(b-a<.01||v-u<.008)return;
   f.box('siding',(a+b)/2,(u+v)/2,0,b-a,v-u,.122,c)
 }
 f.box('fascia',left,(y+top)/2,.081,.113,top-y,.16,marine);
 f.box('trim',left,top-.151,.174,.108,.173,.037,0x688288);
 if(right>=f.L-.02)f.box('fascia',right,(y+top)/2,.081,.113,top-y,.16,marine);
 f.solid(m,(y+top)/2,0,w,top-y,.124);
 if(!show||w<1.599){
   panel(left,right,y,top);
   if(i===3&&j<2){
     const u=top-.68;
     f.box('trim',m,u,.114,.726,.487,.076,0xa6b4b7);
     for(let t=0;t<6;t++)f.box('trim',m,u-.181+t*.072,.153,.629,.033,.09,0x657477);
   }
   return
 }
 const lightY=y+.893,h=top-.532;
 const width=Math.min(w*.618,post?1.384:1.872);
 const x=mid||m,a=x-width/2,b=x+width/2;
 panel(left,a,y,top);panel(b,right,y,top);
 panel(a,b,y,lightY);panel(a,b,h,top);
 if(post)f.side('glass',a,b,lightY,h,.022,k.pick([0x6d8390,0x8197a6,0x91adb6]),undefined,[f.c,f.s,rng(),.849]);
 else f.side('window',a,b,lightY,h,.019,0x8aaeb3);
 for(let u of [a,x,b])f.box('trim',u,(lightY+h)/2,.041,.059,h-lightY+.066,.116,0xb6c5c8);
 for(let t of [lightY,h])f.box('trim',x,t,.021,width+.092,.057,.148,0xb8bfc0);
 f.box('trim',x,lightY-.051,.083,width+.17,.055,.219,0xa9b2b1);
 f.box('trim',x,h-.368,.044,width+.009,.038,.086,0x89989b);
 f.box('trim',x-.056,lightY+.539,.106,.038,.172,.041,0x40515b);
 if(ac){
    f.box('lintel',x+.158,y+.428,.251,.918,.539,.392,0xe0ded3);
    const [X,Y,Z]=f.at(x+.268,y+.421,.464);
    k.beam('trim',[X,Y,Z],f.at(x+.268,y+.421,.45),.202,0x686f6d,1,16);
    for(let q=0;q<9;q++)f.box('trim',x+.268,y+.257+q*.041,.477,.21+.16*Math.sin(PI*q/8),.012,.017,0xc2c5bc);
    for(let s of [-.171,.491])f.box('trim',x+s,y+.124,.284,.045,.06,.546,0x68716e)
 }
}
function outer(k){
 const rng=rand(941);
 edges(k,ringB,(f,i,p,q)=>{
   const L=f.L;
   for(let j=0;j<3;j++){
     const y=B[j],top=B[j+1];
     const pos=j!==0?null:i===0?10.18-p[0]:i===1?p[1]-71.10:i===3?p[1]-46.935:i===9?46.935-p[1]:null;
     const w=i===0?2.182:1.968;
     function span(a,b){
       if(b-a<.043)return;
       const n=Math.max(1,Math.round((b-a)/3.102));
       for(let t=0;t<n;t++){
         const l=a+t*(b-a)/n,r=a+(t+1)*(b-a)/n;
         const [x,,z]=f.at((l+r)/2,0);
         const continuous=i===9||i===3||i===7;
         const office=continuous&&(z<43.51||z>49.37||j>0)&&i!==9?true:
            i===9&&(z<42.25||z>50.71||j>0)||i===8||
            (i===0||i===2||i===4||i===6||i===1||i===5)&&(
              !(i===0&&x>11.3&&j<3||i===6&&x>11.4&&j===0||
                (i===1&&(z>70&&z<73||z>73&&j<3))||i===5&&z<24.269&&j===0));
         const plain=i===8&&t%2===0||i===3&&t%5===3||i===9&&t%6===0;
         casing(k,f,j,i,l,r,0,!plain,office,rng)
       }
     }
     if(pos!==null){
       span(0,pos-w/2);span(pos+w/2,L);
       const name=i===0?'临建南门':i===1?'东端侧门':i===3?'内院门':'沿街门';
       const a=k.doors.pair(f,pos,w,name,false,y,1);
       f.box('fascia',pos,(top+a)/2,0,w,top-a,.173,marine);
       f.box('fascia',pos,y+2.879,.834,w+1.418,.122,1.746,0x1e6474);
       f.box('lintel',pos,y+2.955,.834,w+1.442,.048,1.773,0xd5dcd8);
       const s=f.at(pos,y+2.795,1.17);stripLight(k,...s,1.04,f.a);k.pole(s[0],s[1]-.194,s[2],15.4,6.713);
       k.art.place(f,pos,y+2.712,w+.883,.419,i===0?'施工配套 · 展示室':name,i===0?'PROJECT GALLERY':'SITE OFFICE',1,1.729)
     }else span(0,L);
     f.box('fascia',L/2,y+.038,.012,L+.08,.129,.262,marine);
     f.box('fascia',L/2,top-.069,.015,L+.084,.168,.287,marine);
     f.box('trim',L/2,top-.157,.114,L+.076,.037,.207,0x93a7ae);
     k.under(k.far,()=>{
       f.side('lintel',0,L,y,top,0,board);
       f.side('seal',.194,L-.194,y+.789,top-.622,.024,0x67818f);
       f.side('fascia',0,L,top-.151,top,.033,marine)
     })
   }
   const top=B[3];
   f.box('fascia',L/2,top+.182,0,L+.073,.486,.243,0x3f687b);
   f.box('trim',L/2,top+.463,.117,L+.103,.076,.331,0x98a9b0);
   k.under(k.far,()=>f.side('seal',0,L,top,top+.473,0,marine));
   for(let a of [L-.09]){
     k.beam('trim',f.at(a,B[0]+.094,.227),f.at(a,top+.393,.227),.061,0xc3c9c8,1,8);
     for(let y of [1.15,3.685,4.901,6.894,8.471])f.box('fascia',a,y,.192,.153,.054,.214,0x355365)
   }
 });
}
function partition(k,f,y,opening=[],shade=0xeeeae1){
 const L=f.L;
 let l=0;
 for(let t of [...opening,[L,0]]){
   const [u,w,label]=t,x=u-w/2;
   if(x-l>.01){
      solidPanel(f,(x+l)/2,0,2.896,x-l,y,shade,'plaster');
      f.box('inside',(x+l)/2,y+2.244,.066,x-l,.049,.031,0x909d9b)
   }
   if(label){
     const h=k.doors.pair(f,u,w,label,true,y,-1);
     f.box('plaster',u,(h+y+2.91)/2,0,w,y+2.91-h,.144,shade)
   }
   l=u+w/2
 }
}
function modules(k){
 const w=6.098;
 for(let j=0;j<3;j++){
   const y=B[j],top=B[j+1];
   for(let x of [innerX,innerY]){
     for(let [z,Z] of (x===innerX?[[.151,42.691],[50.813,80.112]]:[[.141,21.762],[24.51,43.12],[50.382,69.71],[72.451,80.019]])){
       if(x===innerY&&z>72&&j===0)continue;
       const list=[[z,Z]];
       if(x===innerY&&z<30&&Z>30)list.splice(0,1,[z,25.296],[30.016,Z]);
       if(x===innerY&&z>45&&z<68.824&&Z>68)list.splice(0,1,[z,63.995],[68.824,Z]);
       for(let [a,b] of list){
         if(b-a<.094)continue;
         const f=x===innerX?k.axis(x,b,x,a):k.axis(x,a,x,b);
         partition(k,f,y);
         const n=Math.max(1,Math.round(f.L/w));
         for(let i=0;i<n;i++){
           const u=(i+.5)*f.L/n;
           if(f.L/n<1.863)continue;
           f.box('inside',u,y+1.101,.081,1.061,2.205,.05,0x688384);
           f.box('trim',u,y+1.111,.116,1.006,2.17,.042,0x95a8a9);
           f.box('inside',u,y+1.123,.142,.96,2.097,.015,0xcad1ce);
           f.box('inside',u+.154,y+1.581,.167,.327,.611,.021,0x466269);
           f.box('trim',u-.361,y+1.016,.196,.156,.043,.093,ink)
         }
       }
     }
   }
   for(let [a,b] of [[21.775,24.47],[69.73,72.469]]){
      const north=a<40;
      const test=north&&j===0;
      partition(k,k.axis(north?innerY:14.656,a,29.884,a),y,test?[[10.371,2.073,'教学样板间']]:[]);
      if(north)partition(k,k.axis(29.884,b,14.656,b),y);
      if(!north){
        if(j>0)partition(k,k.axis(29.884,b,innerY,b),y,[[7.602,1.996,j===1?'临建会议室':'资料室']]);
        else{
           partition(k,k.axis(29.872,b,25.96,b),y);
           partition(k,k.axis(16.233,b,13.607,b),y)
        }
      }
      for(let t=0;t<4;t++)stripLight(k,13.177+t*4.636,top-.268,(a+b)/2,1.248)
   }
   for(let x of [15.19,21.06,27.567])for(let z of [13.972,32.329,61.905,80.032]){
     k.box('fascia',x,(y+top)*.5,z,.157,top-y,.159,marine,0,true)
   }
   for(let z=3.2;z<80;z+=4.841)stripLight(k,10.236,top-.276,z,1.202,PI*.5);
   if(j===0)for(let z of [42.758,50.7]){
     partition(k,k.axis(5.57,z,9.064,z),y);
     partition(k,k.axis(11.454,z,15.08,z),y)
   }
   if(j!==0){
     for(let x of [innerX,innerY])partition(k,k.axis(x,42.594,x,50.876),y)
   }
   for(let a of [stairN,stairS]){
     const {x,z,width,dir}=a;
     if(j<2)stair(k,a,y,top,{metal:true,publicLanding:j===0});
     const right=x+2*width+.078;
     partition(k,k.axis(right,z,right,z+dir*(a.run+a.landing)),y);
     const sign=dir===1?k.axis(17.005,24.47,14.745,24.47):k.axis(14.745,69.73,17.005,69.73);
     k.art.place(sign,1.135,y+1.754,1.466,.351,(j+1)+' F  ·  楼梯','STAIRS',2,.098)
   }
 }
}
export function temporary(k){
 const openings=[stairN,stairS].map(t=>hole(stairHole(t)));
 for(let j=0;j<=3;j++)slab(k,ringB,j===0||j===3?[]:openings,B[j],
   j===3?'roof':'marble',j===3?0xadbcc3:0xcac9be,.163,'plaster',0xe2e4de,'fascia');
 outer(k);modules(k);
 k.under(k.far,()=>{
   for(let [x,z,X,Z] of [[5.52,.012,15.168,80.26],[15.168,13.74,29.895,32.56],[15.168,61.666,29.895,80.26]])
     k.floor('roof',x,z,X,Z,B[3],0xaab8ba,3.748)
 });
 k.spawn('二号门北侧临建',[7.663,k.Y(7.663,86.879)+1.655,86.879],[12.648,2.061,80.164],
    '临建的平面按公开底图配准，三层金属板房及展示室按施工场景估建。','建筑');
 k.spawn('临建 · 东院',[25.321,k.Y(25.321,53.684)+1.658,53.684],[15.276,3.243,46.726],
    '沿廊外穿过内院，可从侧门进入南北走廊。','室外')
}
