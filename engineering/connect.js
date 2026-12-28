import {paletteForSpan,underside} from './catwalk.js';
import {downBeam} from '../science/fixtures.js';
import {eastBay} from './east.js';
import {portalReturns} from './portalReturn.js';
import {PI} from '../science/kit.js';
import {G,level} from './frame.js';
import {Nouter,Souter,polygon} from './geometry.js';
import {mid,mix,slats,guard,column,cutwall,section,deck,glazing,grille,lampArray,closedDoor,ivory,steel} from './common.js';

function threeBridges(k,art){
 paletteForSpan(k);
 const {axis}=k;
 const a=axis(17.17,105.93,16.53,136.49),L=a.L;
 for(let j of [3,5,7]){
   const y=level(j);
   if(j===3)for(let i of [1,3,6,8]){
     const source=a.at(L*(i+.45)/10,y-1.39,.103);
     downBeam(k,source,83.2,15.47,0xffecd3,.599,.908)
   }
   const shell=far=>{
     a.box('eavePlate',L/2,y-.53,0,L+.51,1.042,6.49,0xb2b1a4,!far);
     a.box('trim',L/2,y-.125,0,L+.8,.223,6.54,0xd7d6ce);
     for(let side of [-1,1]){
       a.box('trim',L*.5,y+.068,side*3.191,L+.366,.168,.192,0xd0cebf);
       a.box('rail',L*.5,y+1.159,side*3.195,L+.366,.055,.068,0xc4c9c7);
       a.box('eaveLowE',L*.5,y+.632,side*3.19,L+.328,1.032,.028,0x80a2a2);
     }
   };
   shell(false);k.under(k.far,()=>shell(true));
   for(let x of [0,1]){
     const f=x?k.axis(19.86,136.27,13.19,136.27):k.axis(13.87,106.12,20.51,106.12);
     art.place(f,3.31,y+3.63,2.1,.48,x?'工学院南楼':'工学院北楼',x?'SOUTH  /  '+j+'F':'NORTH  /  '+j+'F',1);
   }
   section(k,'连廊 '+j+' 层',[13.32,105.4,20.5,136.71],y-.97,y+1.29,70,()=>{
     const p=(v,w)=>a.at(v,y+.005,w);
     k.face('pave',p(-.15,3.13),p(L+.15,3.13),p(L+.15,-3.13),p(-.15,-3.13),0xe4ddd0,k.uv(L/4.81,1.44));
     for(let side of [-1,1]){
       const d=side*3.195;
       for(let i=0;i<=18;i++){
         a.box('eaveRail',L*i/18,y+.642,d,.012,1.024,.03,0x8e9b97)
       }
       a.solid(L/2,y+.56,d,L+.34,1.19,.1);
       // Return rails close the triangular gaps where the bridge meets the outer wall.
       for(let u of [0,L])a.solid(u,y+.56,side*2.571,.097,1.156,1.21);
     }
     underside(k,a,L,y,j);
   })
 }
 k.spawn('工学院三层连廊',[16.78,level(3)+1.65,130.85],[17.22,level(3)+1.5,103.11],'从三楼步行到北楼，楼上还有两层连廊。','建筑');
}
function passage(k,start,end,width,height,y,side=1,portal=false){
 const f=k.axis(...start,...end),L=f.L;
 const front=width*.5;
 if(portal){
    for(const [side,a,b] of [[-1,.052,2.218],[1,.052,1.942],[-1,L-1.866,L-.065],[1,L-1.313,L-.065]]){
      f.box('pier',(a+b)/2,y+height*.5,(front-.072)*side,b-a,height-.08,.198,0xe2deda,true);
      f.box('trim',(a+b)/2,y+.068,(front-.182)*side,b-a,.133,.043,0x8c8a83)
    }
 }
 f.box('marble',L/2,y-.084,0,L+.12,.167,width,0xe7c8a3,true);
 for(let i of [-1,1]){
   if(portal&&i===-1){
     cutwall(k,k.axis(43.58,-.016,43.58,19.817),y,height,[[15.18,17.806,2.731]],0xf3efe8,.231)
   }else f.box('plaster',L/2,y+height/2,i*(front+.12),L,height,.231,0xf3efe8,true);
   if(i===side){
     f.box('soffit',L*.59,y+4.01,i*(front-.11),L*.67,7.92,.141,0x3f5b61);
     f.box('window',L*.59,y+4.015,i*(front-.224),L*.66,7.82,.052,0x617478);
     for(let j=0;j<11;j++)f.box('trim',L*(.26+j*.066),y+4.083,i*(front-.264),.059,8.02,.067,0xa8afae);
     for(let j=0;j<4;j++)f.box('trim',L*.59,y+1.68*(j+1),i*(front-.263),L*.666,.057,.069,0xa8afae)
   }
 }
 f.box('matt',L*.5,y+height+.13,0,L,.26,width,0x93806c,true);
 const n=Math.round(L/.215);
 for(let i=0;i<n;i++)f.box('honey',(i+.5)*L/n,y+height-.03,0,.089,.124,width,0xc29867);
 for(let i=0;i<7;i++)f.box('strip',L*(i+.5)/7,y+height-.057,.73*(i%2?1:-1),.067,.056,1.75,0xfff2ce);
 // Deep metallic balustrade and longitudinal timber strips on the short
 // bridge through the entrance, as in the architect's entrance photograph.
 const deck=level(2);
 f.box('matt',L*.5,deck-.508,0,2.73,1.003,width,0xd2d3d0,true);
 const strips=Math.ceil(width/.146);
 for(let j=0;j<strips;j++)
   f.box('honey',L*.5,deck-1.05,(j+.5)*width/strips-front,2.743,.114,.047,0x98866e)
 for(let s of [-1,1]){
   f.box('trim',L*.5+s*1.385,deck-.46,0,.089,.911,width,0xcaccca);
   for(let j=0;j<strips;j++)f.box('inside',L*.5+s*1.447,deck+.063,width*((j+.5)/strips-.5),.057,2.146,.023,0xbec4c2);
   f.box('steel',L*.5+s*1.449,deck+1.139,0,.08,.059,width,0xb0b4b1);
   f.box('trim',L*.5+s*1.449,deck-1.024,0,.078,.027,width,0x686761);
   f.solid(L*.5+s*1.397,deck+.57,0,.077,1.144,width)
 }
}
function branches(k,art,doors){
 const {axis,box,block}=k;
 // Ground and mezzanine galleries to the south court's eastern entrance.
 for(let j of [1,2]){
   const y=level(j),hi=level(j+1);
   deck(k,[23.44,147.51,97.95,153.748],y,[],'marble',0xfff6e8);
   for(const z of [147.59,153.64]){
     block('plaster',23.46,z-.083,98,z+.083,y,hi,0xf6f0e5,true);
     box('trim',60.7,y+.063,z+(z>149?-.1:.1),74.48,.128,.018,0x968c82)
   }
   const a=axis(23.51,147.59,98,147.59),b=axis(98,153.64,23.51,153.64);
   for(let [f,n] of [[a,2],[b,5]])for(let i=0;i<8;i++){
     const t=n+9.063*i;
     closedDoor(k,f,t,y,1.423,0xe8ba8a);
     f.box('window',t+1.12,y+1.115,.13,.688,2.228,.044,0x98b8be);
     f.box('honey',t+1.491,y+1.137,.147,.077,2.321,.127,0xe8ba8a)
   }
   block('soffit',23.47,147.6,98,153.63,y+3.36,hi-.11,0x64605a,true);
   lampArray(k,[23.5,147.71,97.88,153.59],y+3.241,18,2,false);
   section(k,'南楼学术廊 '+j,[23.44,147.52,98,153.69],y,y+3.4,14,()=>{
     for(let i=0;i<391;i++)box('honey',23.5+(i+.5)*74.5/391,y+3.284,150.633,.07,.143,6.03,0xe6c39a)
   });
   for(let f of [axis(98.12,153.68,98.12,147.59),axis(23.7,147.59,23.7,153.68)]){
     f.box('trim',3.04,y+3.072,0,1.7,.55,.059,steel);
     art.place(f,3.04,y+3.091,1.72,.497,f.a>0?'西厅  ·  电梯  →':'←  东厅  ·  中庭',f.a>0?'WEST  /  LIFTS':'EAST  /  COURT',0)
   }
 }
 const y=G,h=level(2),high=level(3);
 // East open concourse, rounded metal columns and a slatted footbridge above.
 polygon(k,'marble',[[97.96,135.31],[113.59,135.31],[120.4,144.4],[109.71,160.2],[105.82,154.99],[97.96,155.24]],y+.006,0xe4c6a1,4.5);
 k.collision(105.84,y-.095,145.2,16.1,.19,20.1);
 k.collision(113.8,y-.095,147.9,7.37,.19,11.07,-.62);
 for(const [x,z] of [[104.8,138.71],[112.95,138.7],[104.8,150.63],[112.04,151.92]])column(k,x,z,y,4.474,.572,0xa6a7a9);
 const left=axis(97.981,155.43,97.981,135.54);
 cutwall(k,left,y,high-y,[[1.68,7.95,high-y]],ivory,.185);
 grille(k,left,11.72,y+2.84,.124,3.08,1.48);
 const right=axis(119.71,143.62,109.51,159.82);
 eastBay(k,art,doors,right);
 // First raised platform sits behind the road-side canopy, with the court open to the south.
 deck(k,[97.9,138.3,113.38,153.9],h,[],'pave',0xe9e5de);
 deck(k,[104.5,135.55,113.47,138.32],h,[],'pave',0xdcd6c8);
 const xwall=axis(113.46,135.6,113.46,153.88);
 cutwall(k,xwall,h,high-h,[],ivory,.14);
 cutwall(k,axis(104.5,135.65,104.5,138.45),h,high-h,[],ivory,.17);
 guard(k,axis(98.071,138.31,104.51,138.31),h,1.17);
 guard(k,axis(98.08,153.84,113.35,153.84),h,1.19);
 for(let v of [138.31,153.84]){
   const a=v<148?98:98.07,b=v<148?104.51:113.38;
   box('trim',mid(a,b),h-.883,v,b-a,1.31,.188,0xb8b6ae);
   for(let i=a;i<b;i+=.131)box('inside',i,h-1.25,v+(v<148?-.1:.1),.022,.691,.047,0x8e928f)
 }
 box('trim',110,4.52,134.96,11.25,.208,4.031,0xafb6b6);
 slats(k,[98,138.38,113.58,153.87],4.36,{ax:'z',gapA:1.94,gapB:2.89,step:.191});
 slats(k,[104.69,133.47,113.56,138.38],4.36,{ax:'z',gapA:2.16,step:.191});
 slats(k,[98.03,135.5,104.68,138.36],14.35,{gapB:2.6});
 slats(k,[98.05,138.43,113.47,155.24],9.52,{ax:'z',gapA:2.17,step:.21});
 box('matt',105.73,10.136,146.83,15.55,.816,16.92,ivory,0,true);
 box('plaster',101.26,14.61,136.95,6.56,.32,3.01,ivory,0,true);
 box('trim',101.19,14.7,134.69,6.94,.225,2.095,0xc3c2bb);
 // Continuous white return surfaces around the raised cut in the street facade.
 for(let x of [97.94,104.67])box('pier',x,11.9,136.97,.128,5.36,3.17,ivory);
 box('matt',101.24,11.984,138.45,6.45,4.95,.18,ivory);
 art.place(axis(113.62,135.23,98.1,135.23),5.32,3.775,2.76,.605,'工学院南楼','COLLEGE  OF  ENGINEERING',1);
 k.spawn('工学院南楼东厅',[99.734,1.728,137.853],[104.58,3.257,147.622],'抬头可见木格栅吊顶和二层平台。沿西侧的走廊前往电梯。','建筑');
}
export function connect(k,art,doors){
 threeBridges(k,art);
 passage(k,[40.05,-.016],[40.05,19.817],6.82,9.86,G,1,true);
 portalReturns(k,passage);
 branches(k,art,doors)
}
