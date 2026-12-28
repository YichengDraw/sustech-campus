import sites from './sites.json';
import {crown,moon} from './course.js';
import {entranceSign} from './signs.js';

function board(k,r,d,side,title){
 const p=r.at(d,r.edge(d,side)+side*.978),yaw=r.basis(d).yaw+(side===1?Math.PI:0);
 const x=p[0],z=p[2],h=k.H(x,z),w=2.239;
 let a=k.axis(x-Math.cos(yaw)*w/2,z+Math.sin(yaw)*w/2,x+Math.cos(yaw)*w/2,z-Math.sin(yaw)*w/2);
 const focus=a.at(w/2,h+1.447,.097),pos=r.at(d,0,0);
 k.nearby(x,z,'park',()=>{
   for(let i of [0,w]){
      const [u,,v]=a.at(i,h,0),g=k.H(u,v);
      a.box('slats',i,(h+2.37+g)*.5-.1,0,.151,2.57+h-g,.141,0x785444,true);
      a.box('slats',i,h+2.329,0,.161,.138,.15,0x825746);
      a.box('joints',i,h+2.249,0,.149,.015,.145,0x2d241d);
      a.box('web',i,g+.091,0,.174,.194,.169,0x51534c)
   }
   a.box('web',w/2,h+1.463,0,w-.118,1.387,.082,0x4e5547,true);
   k.print('map',a,w/2,h+1.463,w-.15,1.343,.045);
   for(let t of [.162,w-.162])for(let v of [h+.899,h+2.028])
     k.beam('rivets',a.at(t,v,.044),a.at(t,v,.052),.014,0xa8b29e)
 });
 k.interact(focus,'看绿道导览图',()=>title,2.84);
 k.out.samples.actions.push({focus,pos})
}
function arrows(k,r,d,side,labels){
 let u=r.edge(d,side)+side*.704,at=r.at(d,u),x=at[0],z=at[2],y=k.H(x,z);
 let yaw=r.basis(d).yaw+(side===1?Math.PI:0),theta=yaw-.32;
 let axis=k.axis(x,z,x+Math.cos(theta),z-Math.sin(theta));
 k.nearby(x,z,'park',()=>{
    k.beam('slats',[x,y-.18,z],[x,y+2.317,z],.071,0x8a5c38,1,12);
    k.out.colliders.push({center:[x,y+1.145,z],cylinder:[2.3,.072]});
    for(let i=0;i<labels.length;i++){
      let [key,a,dir]=labels[i],b=yaw+a;
      const r=k.axis(x,z,x+Math.cos(b),z-Math.sin(b)),h=y+2.114-i*.195;
      r.box('slats',dir*.456,h,0,.821,.177,.042,0x785139);
      k.print(key,r,dir*.456,h,.783,.168,.022);
      let t=dir*.852;
      k.face('slats',r.at(t,h-.086,.02),r.at(t+dir*.109,h,.02),r.at(t,h+.086,.02),r.at(t-.043*dir,h,.02),0x6a452e)
    }
 })
}
function marker(k,r,d,idx,side=1){
 const u=(r.bridge?r.edge(d,side)-.137*side:r.edge(d,side)+.359*side),[x,h,z]=r.at(d,u),g=r.bridge?h:k.H(x,z);
 const yaw=r.basis(d).yaw+(side===1?Math.PI:0),a=k.axis(x,z,x+Math.cos(yaw),z-Math.sin(yaw));
 k.nearby(x,z,'metal',()=>{
    let center=g+(r.bridge?1.204:.831),w=r.bridge?.239:.283,sz=w*1.347;
    if(!r.bridge) a.box('slats',0,g+.39,0,.081,.99,.062,0x705441,true);
    k.print('post'+idx,a,0,center,w,sz,.029);
    for(let t of [-1,1])k.shape('rivets','sphere',a.at(.092*t,center+.102,.033),[.008,.008,.003],0xb7b4a8,yaw)
 })
}
function endBarrier(k){
 let r=k.out.routes[5],d=r.L-.24,W=3.21,{yaw}=r.basis(d);
 let a=k.axis(...[r.at(d,-W/2),r.at(d,W/2)].flatMap(p=>[p[0],p[2]])),h=k.H(...sites.gate);
 k.nearby(sites.gate[0],sites.gate[1],'park',()=>{
   for(let x of [0,W])a.box('web',x,h+1.017,0,.112,2.14,.133,0x46554a,true);
   const C=0x587267;
   a.box('paint',W/2,h+1.001,0,W-.097,1.984,.072,C,true);
   for(let i=0;i<23;i++)a.box('web',.075+i*.136,h+1.001,0,.032,1.979,.095,0x667c6b);
   for(let y of [h+.112,h+1.955])a.box('web',W/2,y,0,W-.062,.073,.122,0x536457);
   a.box('wall',W/2,h+1.30,.08,1.39,.44,.04,0xede8dc);
   k.print('notice',a,W/2,h+1.30,1.372,.424,.102)
 })
}
function plaques(k,r){
 for(let [d,side] of r.k===crown?[[46,-1],[342,1],[547,-1]]:[[151,1],[245,-1],[357,1]]){
    const yaw=r.basis(d).yaw+(side>0?Math.PI:0),[x,y,z]=r.at(d,r.edge(d,side)-.072*side);
    const a=k.axis(x,z,x+Math.cos(yaw),z-Math.sin(yaw));
    k.nearby(x,z,'metal',()=>{
       a.box('enamel',0,y+1.203,.012,.475,.209,.022,0x466c63);
       k.print(r.k===crown?'welcome':'route',a,0,y+1.204,.459,.189,.024)
    })
 }
}
export function waymarks(k){
 const [,s,c,b,m,w,e]=k.out.routes;
 entranceSign(k);
 marker(k,w,175.42,0,-1);marker(k,m,116.43,1);marker(k,c,539.42,2,-1);marker(k,c,39.62,3);marker(k,e,2.17,4,1);
 board(k,s,25.15,-1,'从长岭陂向西，沿林冠桥和月光桥到翠鸣堂，单程约 2.1 公里。');
 board(k,w,298.1,1,'翠鸣堂是示范段西端。沿原路返回，依次经过月光桥、林冠桥和野趣厅。');
 board(k,e,73.72,1,'沿小径到野趣厅和儿童乐园，或向西接林冠桥。');
 arrows(k,s,39,1,[['west',0,-1],['moon',0,-1],['east',.11,1]]);
 arrows(k,e,131,1,[['wc',1.04,1],['west',.12,-1],['campus',-.91,-1]]);
 arrows(k,b,78,-1,[['west',0,1],['moon',0,1],['crown',0,-1]]);
 plaques(k,c);plaques(k,m);endBarrier(k)
}
