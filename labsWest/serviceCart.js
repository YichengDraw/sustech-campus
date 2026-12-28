// Enclosed electric campus cart at the 2022 Research 2 cycle bays.
// Unmarked independent bodywork. The near edge of the entrance stays free.
import {B,oriented} from './frame.js';
export function serviceCart(K){
 const J=oriented(K,B),u=85.73,v=20.041,a=.093,c=Math.cos(a),s=Math.sin(a);
 const h=K.Y(...B.p(u,v))+.126;
 const P=(x,y,z)=>[u+x*c+z*s,h+y,v-x*s+z*c];
 const coat=0xe7ece9,iron=0x20282a,black=0x181a1d,lens=0x25313c,steel=0x939d9e;
 const box=(id,x,y,z,X,Y,Z,m)=>J.box(id,...P(x,y,z),X,Y,Z,m,a);
 const rod=(p,q,r,m=iron,id='trim',n=9)=>J.beam(id,P(...p),P(...q),r,m,1,n);
 const face=(id,m,...p)=>J.face(id,...p.map(k=>P(...k)),m);
 const cab=(x,y,z,X,Y,Z,m)=>box('blade',x,y,z,X,Y,Z,m??coat);
 const rubber=(x,y,z,X,Y,Z)=>box('seal',x,y,z,X,Y,Z,black);
 const bezel=(x,y,z,X,Y,Z,m=steel)=>box('trim',x,y,z,X,Y,Z,m);
 const circle=(x,y,z,r,dep,m,id='seal')=>rod([x,y,z-dep*.5],[x,y,z+dep*.5],r,m,id,22);
 const disc=(x,y,z,r,m,id='trim')=>rod([x-.012,y,z],[x+.012,y,z],r,m,id,16);
 // Compressed rubber sleeves, battery case, wheels and stamped hubs.
 for(let w of [-.765,.716]){
  rod([w,.233,-.504],[w,.233,.504],.041);
  for(let d of [-1,1]){
   const z=d*.486;
   circle(w,.235,z,.235,.143,0x232324);
   circle(w,.235,z+d*.074,.211,.013,0x2a2d2d);
   circle(w,.235,z+d*.082,.139,.013,0xa7a5a2,'trim');
   circle(w,.235,z+d*.089,.119,.014,0x252428);
   circle(w,.235,z+d*.095,.041,.017,0xc2c7c4,'trim');
   for(let i=0;i<8;i++){
    const q=i*Math.PI/4,f=r=>[w+r*Math.cos(q),.235+r*Math.sin(q),z+d*.099];
    rod(f(.04),f(.119),.013,steel)
   }
   for(let i=0;i<12;i++){
    let t=i*Math.PI/12;
    rod([w+.245*Math.cos(t),.233+.245*Math.sin(t),z+d*.077],[w+.245*Math.cos(t+.262),.233+.245*Math.sin(t+.262),z+d*.077],.023,coat)
   }
  }
 }
 rubber(.036,.284,0,2.08,.207,.826);
 cab(.03,.526,0,2.099,.169,1.126);
 cab(.753,.732,0,.696,.396,1.142);
 cab(-.821,.649,0,.519,.271,1.137);
 cab(-.166,.416,0,.811,.131,1.123);
 rubber(-.166,.48,0,.796,.036,1.051);
 for(let k=0;k<5;k++)bezel(-.476+k*.153,.5,0,.022,.015,1.036,0x474b49);
 // Sliding panes, the rain gutter, black seals and the little mirror
 // on each side. The open side reveals one bench, a backrest and column.
 for(let d of [-1,1]){
  let z=d*.554,poly=(id,col,x,y,x1,y1,u,v,p,q)=>face(id,col,[x,y,z],[x1,y1,z],[u,v,z],[p,q,z]);
  poly('window',0x465c5f,-.842,.794,.422,.794,.422,1.601,-.602,1.601);
  poly('screen',0x354143,.453,.932,1.024,.934,.946,1.593,.455,1.596);
  for(let [x,y,x1,y1,r,m] of [[-.862,.79,-.612,1.616,.04,coat],[-.878,.762,.46,.76,.028,coat],[.424,.704,.424,1.601,.025,0x2a2c2c],[1.057,.752,.986,1.594,.043,coat],[-.603,1.624,1.,1.624,.028,iron],[-.171,.75,-.177,1.619,.013,black]])rod([x,y,z],[x1,y1,z],r,m);
  cab(-.173,.601,z,.76,.224,.025);
  bezel(.274,.789,d*.576,.143,.028,.026,iron);
  bezel(-.776,1.171,d*.61,.039,.028,.163,iron);
  rubber(-.794,1.203,d*.711,.061,.101,.126);
  cab(.986,1.257,z,.042,.694,.066)
 }
 cab(.173,1.659,0,1.733,.063,1.181);
 bezel(.198,1.624,0,1.762,.024,1.192,0x6c7373);
 cab(.189,1.696,0,1.536,.019,1.092);
 for(let i=-2;i<=2;i++)bezel(.183,1.71,.143*i,1.372,.012,.021,0xcccfcd);
 // Two rounded corners interrupt the white band at the lower edge of the rear window.
 const rear=(y,z)=>[1.089-.107*(y-.875),y,z];
 for(let d of [-1,1]){
   const q=[[.872,0],[.876,.309],[.904,.416],[.942,.463],[1.459,.463],[1.521,.437],[1.531,.387],[1.531,0]];
   const w=q.map(([y,z])=>rear(y,d*z));
   for(let i=1;i<w.length;i++)rod(w[i-1],w[i],.019,iron);
 }
 face('window',0x22353f,rear(.876,.465),rear(1.529,.465),rear(1.529,-.465),rear(.876,-.465));
 face('window',0x3d5760,[-.863,.765,-.529],[-.621,1.612,-.529],[-.621,1.612,.529],[-.863,.765,.529]);
 cab(1.023,1.559,0,.129,.072,1.073);
 cab(1.086,.908,0,.058,.085,1.098);
 rubber(.249,.697,0,.466,.134,.986);rubber(.442,.936,0,.127,.448,.998);
 bezel(.461,1.134,0,.13,.039,.88,0x3d3a36);
 rod([-.63,.568,.288],[-.397,.913,.288],.026);
 for(let i=0;i<17;i++){
  let p=t=>[-.403+.05*Math.sin(t),.926-.102*Math.sin(t),.288+.115*Math.cos(t)];
  rod(p(i*.37),p((i+1)*.37),.013)
 }
 rubber(-.693,.817,0,.423,.078,.96);
 rubber(1.111,.733,0,.039,.274,.628);
 bezel(1.146,.89,0,.032,.027,.741,0x9ba1a5);
 cab(1.118,.446,0,.169,.228,1.115);
 rubber(1.107,.291,0,.203,.087,1.09);
 bezel(1.213,.44,0,.016,.106,.31,0xbfad82);
 for(let d of [-1,1]){
   bezel(1.13,.834,d*.193,.031,.036,.057);
   for(let [y,m] of [[.822,0x9c131b],[.71,0xd0601a],[.584,0xafb9bc]])disc(1.118,y,d*.488,.035,m,'seal');
   disc(1.208,.443,d*.347,.054,0x931526,'seal');
   disc(-1.086,.647,d*.366,.086,0xbabeb9,'trim');
 }
 J.collision(...P(.045,.888,0),2.299,1.642,1.18,a);
 J.floor('shadow',u-1.785,v-.959,u+1.887,v+.957,h+.012,0x2e292a,3.671,1.916,0,0)
}
