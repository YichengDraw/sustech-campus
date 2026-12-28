// The lane and the recess are visible from 610, 611 and 612 in the
// 2022 spring survey. Distances behind the screens are inferred.
import {PI,col,rng,addBox,addSeat} from '../src/base.js';
import {ivy} from '../src/ivy.js';
import {tendrils} from '../src/floraVine.js';

export function poolPorch(ctx,beam) {
 const {k,P,p,a,sand,plinth,roof}=ctx,{b,trim,box,wall,panel}=k;
 const west=a-PI/2;
 const canopy=(x,z,X,Z,y)=>k.floor([ctx.rect(x,z,X,Z)],y,'inStone',
   {depth:.256,finish:0xb4ab98,ceiling:0x766955,rim:0x9b8568});
 canopy(-35.73,16.735,-26.206,25.721,5.014);
 canopy(-35.73,29.78,-25.968,32.687,5.018);
 canopy(-35.728,25.721,-34.81,29.78,5.022);
 const part=(x,z,y,w,h,d,c,hit=false,m='white',shadow=true,kit=trim)=>kit.box(m,...p(x,z,y),w,h,d,a,c,hit,shadow);
 // West portal. The outer header hangs below the bay of columns, with
 // a shallow vertical seam at each precast panel. A sliver of lit court
 // is visible in the space between the rear beams.
 wall(P(-35.74,16.714),P(-35.74,32.54),4.873,5.866,'white',sand,.376,false);
 wall(P(-35.723,16.694),P(-35.723,32.575),4.842,4.873,'tint',0x644c36,.354,false);
 for (let t=17.146;t<32.542;t+=2.98){
   part(-35.934,t,5.418,.008,.885,.013,0xbba378,false,'tint',false);
 }
 for (let u of [-33.16,-26.107]){
    for (let v of [17.664,24.739])beam(u,v);
    wall(P(u,17.634),P(u,31.78),4.47,4.781,'white',0xaf9162,.384,false);
 }
 for (let v of [17.664,24.739]){
   wall(P(-35.823,v),P(-26.117,v),4.39,4.795,'white',0xb29b76,.384,false);
 }
 // A small frosted booth and a linked row of three-place steel benches.
 const x=-31.704,z=18.673,end=25.141,side=-27.32;
 const milk=0x9cb0b0,frame=0x424a49;
 const glazing=(x0,z0,x1,z1,n)=>{
   const X=x1-x0,Z=z1-z0;
   wall(P(x0,z0),P(x1,z1),.09,3.514,'white',milk,.067,true);
   for(let i=0;i<=n;i++)part(x0+X*i/n,z0+Z*i/n,1.814,.09,3.437,.097,frame,false,'tint');
   for (let y of [.164,1.032,2.248,3.477])wall(P(x0,z0),P(x1,z1),y-.021,y+.021,'tint',frame,.113,false)
 };
 glazing(x,z,x,end,6);glazing(x,end,side,end,4);glazing(side,z,side,end,4);
 wall(P(x,z),P(side,z),.087,3.472,'white',0xa79c80,.134,true);
 part((x+side)*.5,(z+end)*.5,3.741,4.79,.469,end-z+.37,0x71614d,false,'white',true,b);
 for (let i=0;i<3;i++){
   const z0=19.865+i*1.731,u=x-.452;
   for(let sign of [-1,1]){
     part(u,z0+.689*sign,.236,.083,.31,.054,0x596161,false,'tint');
     part(u,z0+.689*sign,.125,.444,.051,.097,0x505b5e,false,'tint');
   }
   part(u,z0,.419,.411,.071,1.692,0x51686b,false,'tint');
   addBox(...p(u,z0,.272),.42,.433,1.691,a,{group:'seat'});
   for(let q=-1;q<=1;q++){
    const row=z0+.558*q;
    part(u,row,.487,.428,.073,.524,0x96a5a3,false,'tint');
    addSeat(...p(u-.036,row,.517),PI-west,'在门廊休息');
   }
   b.contact(...p(u,z0,.095),1.46,2.41,a);
 }
 // The blue tent is a temporary event fixture in April 2022.
 const u=-34.783,v=31.122,w=1.459,eave=2.453;
 const corners=[[-1,-1],[-1,1],[1,1],[1,-1]];
 const canvas=k.layer('whiteWall','trim');
 for(let j=0;j<4;j++){
   const [i,m]=corners[j],[I,M]=corners[(j+1)%4];
   const xt=u+i*w,zt=v+m*w,xt1=u+I*w,zt1=v+M*w;
   const L=p(xt,zt,eave),R=p(xt1,zt1,eave);
   trim.rod('aluminium',p(xt,zt,.092),L,.014,0x24323b,6);
   addBox(...p(xt,zt,1.106),.042,2.061,.042,a);
   if(j===2)continue;
   wall(P(xt,zt),P(xt1,zt1),2.094,2.11,'white',0x42abd4,.017,false,trim);
   wall(P(xt,zt),P(xt1,zt1),2.11,eave,'white',0x1780a9,.015,false,trim);
   for(let t=0;t<3;t++){
    let lo=[1,.783,.279][t],hi=[.783,.279,.013][t],h0=[eave,2.605,3.075][t],h1=[2.605,3.075,3.42][t];
    const C=(x,z,r,h)=>p(u+x*r*w,v+z*r*w,h);
    canvas.quad(C(i,m,lo,h0),C(I,M,lo,h0),C(I,M,hi,h1),C(i,m,hi,h1),j===0?0x236b90:0x0e5c86);
    trim.rod('white',C(i,m,lo,h0),C(i,m,hi,h1),.008,0xa4d5e9,6,1,false)
   }
 }
 // rear canopy panel
 canvas.tri(p(u+w,v+w,eave),p(u+w,v-w,eave),p(u,v,3.423),0x19739c);
 panel('花粉俱乐部','',P(u-w-.011,v+.118),2.293,1.448,.287,west,{pixels:384,color:'#f2f8fb'});
 panel('honor','',P(u-w-.012,v-.922),2.284,.49,.206,west,{pixels:128,color:'#fff'});
 for(let i=-2;i<=2;i++){
   const x=u-w+.218,vv=v+.242*i;
   part(x,vv,2.208,.042,.018,.433,0x08617f,false,'tint',false);
 }
 // The green and grey outer paths continue to the colonnade. The white
 // strip is the edge of the light paving, the raised yellow rods the guide.
 k.floor([ctx.rect(-37.451,17.191,-35.804,33.336)],.042,'outdoorFloor',
   {depth:.023,solid:false,finish:0xb3afa3});
 k.floor([ctx.rect(-44.432,17.19,-37.456,33.29)],.036,'inStone',
   {depth:.004,solid:false,finish:0xb5907a});
 const paver=k.layer('whiteWall','trim'),pick=rng(562211);
 // Small, running-bond blocks. The red bands are paired rows of clay
 // brick set into a grey field, with individual weathering at each joint.
 for(let j=0;j<135;j++){
   const v=17.208+j*.119,z=v+.115;
   const c=j%9<2?0x936560:j%9===2?0x958777:0x8c8781;
   for(let i=0;i<27;i++){
     const u=-37.693-i*.237+(j%2?.118:0),x=Math.min(-37.457,u+.229);
     const m=col(c).multiplyScalar(.881+.273*pick());
     paver.quad(p(u,v,.049),p(u,z,.049),p(x,z,.049),p(x,v,.049),m);
   }
 }
 part(-37.523,25.212,.047,.328,.013,16.09,0xc6a255,false,'white',false);
 for(let q=-1;q<3;q++)part(-37.562+.071*q,25.212,.058,.031,.012,16.09,0xdab965,false,'white',false);
 for(let q=0;q<3;q++)part(-35.97-q*.684,25.095,.047,.013,.005,15.612,0x88867f,false,'tint',false);
 // A narrow return and a red machine, with the operating face visible
 // in the shaded recess below the tent.
 for(let i=0;i<2;i++){
   const x=-32.31-1.181*i,z=31.963,c=i?0xbb2528:0xdddeda;
   part(x,z,1.051,1.162,1.94,.879,c,true,'white',true,b);
   part(x,z-.45,.25,1.024,.188,.029,0x252d2e,false,'tint');
   part(x+.133,z-.459,1.273,.742,1.234,.031,i?0x305161:0x607378,false,'tint');
   part(x-.377,z-.459,1.368,.171,.31,.034,0x141e25,false,'tint');
   part(x-.377,z-.48,1.388,.124,.133,.014,0xb3dbdc,false,'tint');
   for(let r=0;r<5;r++)for(let a=0;a<6;a++){
     const y=.781+r*.222,u=x-.162+a*.117;
     trim.disk('tint',...p(u,z-.467,y),.032,.161,0,[0xb7d6de,0x087abe,0xfc7259,0xddaf49][(a+3*r+i)%4],6,false);
     trim.disk('white',...p(u,z-.467,y+.089),.016,.02,0,0xece4cf,5,false);
   }
 }
 // Slim lobes of climbing vine around the lintel. Preserve both windows
 // and the cut-out sign at the centre of the beige wall.
 ivy(k,P(-35.973,10.723),P(-35.973,24.112),10.612,s=>Math.min(10.516,3.464+7.172*Math.pow(s,1.96)+.933*Math.cos(11.22*s)),{trail:1.291,offset:.091});
 // Discontinuous shoots crossing the sand-coloured panel joint.
 const vine=tendrils(k,(u,y,d)=>p(-35.956-d,15.511+u,y),1551,18.687);
 for(let i=0;i<11;i++){
   const u=i<6?5.74+.419*i:12.85+.715*(i-6),top=i<6?7.521-.392*i:4.926;
   vine.spray(u,top,u+.469,.047,.345+.232*Math.cos(i*2.42),.183,.085,.771);
 }
 for(let j=0;j<6;j++)vine.spray(17.226,5.863-j*.823,17.33+.212*Math.cos(j*2.4),.115,.889,.324,.073,.834);
 vine.finish();
 part(-36.053,32.622,5.476,.242,.277,.187,0xcbd2ce,false,'white',true);
 trim.rod('white',p(-36.199,32.608,5.322),p(-36.202,32.785,5.841),.074,0xbcc3bc,10);
 wall(P(-35.761,32.518),P(-26.341,32.518),.227,5.291,'white',0x827f76,.165,false);
 ivy(k,P(-35.939,32.591),P(-35.947,38.411),5.86,s=>.126+2.92*s,{trail:.586});
 // Open strips of the awning continue to the east under the flat roof.
 for(let j=0;j<5;j++) {
   const x=-23.778+j*1.968;
   part(x,32.46,5.167,1.963,1.216,.056,0x99764b,false,'tint')
 }
}

