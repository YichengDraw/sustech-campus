import {D,T,PI,addBox,standard,spawn,lightDot,col,rng} from '../../src/base.js';
import {Batch,Soup,paintTexture,sign,CN} from '../../src/geom.js';
import {retract,bollard} from '../kit.js';
import {frame,plot,fence,gateStone,hedge,foliage} from './landscape.js';

function artwork(key,w,h,draw){
 const map=paintTexture('四号门 / '+key,w,h,draw);
 return standard('四号门 / '+key,0xffffff,.73,.063,{map})
}
function path(g,fill,...points){
 g.beginPath();g.moveTo(...points[0]);
 for(let p of points.slice(1))g.lineTo(...p);
 g.closePath();g.fillStyle=fill;g.fill()
}
function spot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
function crossing(G,x,z,a){
 const at=frame(x,z,a).fix(),b=G.b;
 const picture=artwork('行人过街',384,384,(g,w,h)=>{
   g.fillStyle='#1556a3';g.fillRect(0,0,w,h);
   path(g,'#f8f9ee',[192,22],[366,347],[18,347]);
   const c='#14191a';
   for(let i=0;i<5;i++){
      let x=64+i*47;
      path(g,c,[x,273],[x+28,273],[x+62,324],[x+32,324])
   }
   spot(g,201,130,18,c);
   g.lineCap=g.lineJoin='round';g.strokeStyle=c;
   for(let [t,...nodes] of [[21,[198,161],[179,221],[148,240],[131,284]],[21,[179,221],[202,244],[213,289]],[15,[144,209],[169,179],[198,161],[221,198],[249,213]]]){
     g.lineWidth=t;g.beginPath();g.moveTo(...nodes[0]);for(let p of nodes.slice(1))g.lineTo(...p);g.stroke()
   }
 });
 b.disk('white',...at(0,0,1.655),.071,3.313,a,0xe0e1d9,10);
 addBox(...at(0,0,1.634),.129,3.293,.129,a);
 b.disk('tint',...at(0,0,.057),.128,.078,a,0xb3aea0,10,false,.83);
 b.disk('tint',...at(0,0,.19),.091,.222,a,0xd4d2c5,10,false,.85);
 for(let i=0;i<4;i++)G.fine.disk('tint',...at(.078*Math.cos(PI*i/2),.078*Math.sin(PI*i/2),.103),.012,.041,a,0x595b56,6,false);
 for(let s of [-1,1]){
   b.box('tint',...at(0,.105*s,2.912),.817,.811,.024,a,0xb2b7ba);
   b.label(picture,...at(0,.123*s,2.912),.8,.8,a+(s<0?PI:0));
   for(let h of [2.663,3.151])G.fine.box('tint',...at(0,.082*s,h),.673,.037,.023,a,0x9b9a91,false,false)
 }
}
// The campus-facing steel screen is set back behind the older pointed fence.
function hoarding(G,l,u0,u1,v){
 const {b,fine}=G,a=l.a,N=Math.ceil((u1-u0)/4.075),step=(u1-u0)/N;
 const visual=artwork('分类宣传',768,307,(g,w,h)=>{
   g.fillStyle='#147e90';g.fillRect(0,0,w,h);
   g.fillStyle='#f5f5e9';g.font='700 53px '+CN;
   g.fillText('垃圾分类',54,122);g.font='500 33px '+CN;g.fillText('从我做起',57,178);
   path(g,'#79b9b0',[0,253],[189,225],[444,247],[672,198],[w,220],[w,h],[0,h]);
   let i=0;
   for(let c of ['#515658','#cf3332','#28825b','#21609a']){
     let x=322+96*i++;
     path(g,c,[x,132],[x+79,132],[x+74,241],[x+5,241]);
     g.fillStyle=c;g.fillRect(x-5,116,89,10);
     spot(g,x+18,243,7,'#303538');spot(g,x+66,243,7,'#303538');
     g.fillStyle='#f0eee4';g.fillRect(x+29,162,23,22)
   }
 });
 for(let i=0;i<=N;i++){
    let u=u0+step*i,h=2.994,m=l.fix(u,v);
    b.box('tint',...m(0,0,h*.5-.046),.187,h+.226,.162,a,0x494d4f,true);
    b.box('tint',...m(0,0,h+.088),.291,.052,.267,a,0x333c40);
    b.box('lamp',...m(0,0,h+.195),.201,.155,.204,a,0xfff6dc,false,false);
    b.box('tint',...m(0,0,h+.296),.294,.049,.278,a,0x333b40);
    for(let k of [-1,1])for(let j of [-1,1])fine.box('tint',...m(.099*k,.1*j,h+.19),.018,.177,.017,a,0x2e383e,false,false);
    if(i===N)break;
    let at=l.fix(u+.5*step,v);
    b.box('white',...at(0,0,1.384),step-.065,3.081,.099,a,0xe9e9e0,true);
    b.box('tint',...at(0,0,2.94),step-.07,.072,.136,a,0x444b47);
    const alt=sign('文明形象','文明城市  你我同行',{ratio:2.71,bg:'#85406f',pixels:512,color:'#fff7f1'});
    for(let s of [-1,1])b.label(i%3===1?alt:visual,...at(0,s*.057,1.721),step-.617,1.381,a+(s>0?0:PI));
    for(let k of [-1,1])fine.box('white',...at(.35*k*step,-.064,1.456),.016,2.899,.026,a,0xcbcbc4,false,false)
 }
}
function notice(G,l){
 const a=l.a,fine=G.fine,b=G.b,m=l.fix(-2.19,.807);
 const board=artwork('取餐指示',320,512,(g,w,h)=>{
   g.fillStyle='#ee932a';g.fillRect(0,0,w,h);
   g.textAlign='center';g.fillStyle='#fffbed';g.font='700 39px '+CN;
   g.fillText('南方科技大学',w/2,93);g.fillText('外卖点出入口',w/2,157);
   const ink='#453c30';
   path(g,ink,[124,328],[173,331],[159,372],[122,421],[85,450],[69,431],[119,380]);
   path(g,'#343335',[148,333],[190,329],[184,408],[158,408]);
   path(g,'#ffe594',[142,256],[168,254],[219,288],[235,336],[217,342],[185,302],[193,343],[123,337],[130,303],[86,311],[45,287],[51,271],[88,282]);
   spot(g,154,234,21,ink);spot(g,149,241,17,'#ffe1a6');
   path(g,'#fcedc4',[121,227],[137,211],[170,212],[178,230]);
   path(g,'#ffe8ad',[207,350],[260,350],[273,404],[201,405]);
   g.fillStyle=ink;g.fillRect(226,371,24,4)
 });
 b.box('tint',...m(0,0,.528),.644,1.026,.053,a,0x383932,true);
 b.label(board,...m(0,.036,.532),.593,.971,a);
 for(let u of [-.294,.294]){
   fine.box('tint',...m(u,0,.051),.034,.055,.368,a,0x292e2e);
   fine.box('tint',...m(u,-.086,.39),.027,.737,.023,[.236,a,0],0x373937,false,false)
 }
 fine.contact(...l.floor(-2.19,.817,.002),.94,.796,a);
 const post=l.fix(-4.136,0);
 b.box('white',...post(0,0,.936),.532,1.943,.48,a,0xe9debf,true);
 b.label(sign('学苑大道','1088',{color:'#202326',bg:'#f4f1e6',pixels:384,ratio:1.1,weight:680}),...post(0,.248,1.558),.467,.424,a);
 fine.box('tint',...post(-.088,0,2.027),.11,.267,.126,a,0x333e40);
 fine.box('tint',...post(-.088,.109,2.098),.106,.079,.261,[.183,a,0],0x273436);
 b.box('white',...l.floor(-5.211,.106,1.11),1.252,1.046,.043,a,0xf4f4ed);
 fine.label(sign('施工区域  注意安全','',{ratio:8,bg:'#7dcbd8',color:'#1d4451',pixels:384}),...l.floor(-5.211,.14,1.537),1.247,.193,a);
 for(let i=0;i<11;i++)fine.box('white',...l.floor(-5.266,.132,1.369-i*.061),i%3?.996:.764,.017,.009,a,i===0?0x434b49:0x97978b,false,false)
}
// A folded paper bag next to the orange delivery sign. Keep it independent of
// site visibility since it can travel away from the gate with the player.
function takeaway(parent,pos,a){
 const b=new Batch('四号门 · 取餐袋'),kraft=0xd59b57;
 b.box('white',0,0,0,.265,.239,.163,0,kraft);
 b.box('white',0,.12,0,.268,.028,.167,0,0xb27942);
 for(const s of [-1,1]){
   for(let t of [-1,1])b.box('white',.057*t,.168,.028*s,.009,.085,.012,0,0x935624);
   b.box('white',0,.209,.028*s,.122,.009,.012,0,0x935624);
   b.box('white',-.022,.039,.083*s,.121,.096,.003,0,0xf7ead7,false,false);
   for(let i=0;i<4;i++)b.box('white',-.034,.063-i*.016,.086*s,.073,.003,.003,0,0x967854,false,false)
 }
 const mesh=b.flush();mesh.position.set(...pos);mesh.rotation.y=a;parent.add(mesh);
 D.toys.push({mesh,pos,yaw:a,name:'外卖袋',label:'拿起外卖袋',size:[.265,.26,.166],mass:.68,bounce:.094,drag:.19})
}

function forecourt(G,l){
 // The cycleway curves north near the end of the apron. These breakpoints
 // follow the inside of its 2.6 m ribbon in the plaque's local frame.
 const nodes=[[-14.02,9.32],[-4.497,10.278],[-1.789,10.049],[-.47,9.524],[1.233,7.195],[2.168,6.664],[4.122,6.754]];
 const s=new Soup(),r=rng(2110);
 for(let i=1;i<nodes.length;i++){
   const [x,lo]=nodes[i-1],[X,hi]=nodes[i],n=Math.ceil((X-x)/.441);
   for(let j=0;j<n;j++){
      const a=x+(X-x)*j/n,b=a+(X-x)/n,v=lo+(hi-lo)*j/n,V=v+(hi-lo)/n;
      const m=Math.ceil((Math.max(v,V)-1.221)/.413);
      for(let k=0;k<m;k++){
        const u=1.221+(v-1.221)*k/m,U=1.221+(V-1.221)*k/m,y=u+(v-1.221)/m,Y=U+(V-1.221)/m;
        const A=s.uv.length;
        s.quad(l.floor(a,u,.016),l.floor(a,y,.016),l.floor(b,Y,.016),l.floor(b,U,.016),col(0xf5dfc6).multiplyScalar(.977+.034*r()));
        s.uv.splice(A,8,a/2.61,u/2.61,a/2.61,y/2.61,b/2.61,Y/2.61,b/2.61,U/2.61)
      }
   }
 }
 const mat=standard('四号门广场石材',0xffffff,.84,.025,{map:D.tex.tiles,normalMap:D.tex.tilesN,normalScale:new T.Vector2(.263,.263),vertexColors:true});
 mat.color.setRGB(4.09,4.496,5.161);
 G.b.group.add(s.toMesh(mat,false));
 // Rust-red stone inlay and a narrow channel drain at the edge of the planted bed.
 for(let i=-13.03;i<=2.5;i+=3.91)for(let j=0;j<16;j++){
   let n=j*.432+1.426;
   G.fine.beam('white',l.floor(i,n,.024),l.floor(i,n+.438,.024),.009,.108,0xb4937a,false)
 }
 for(let i=0;i<34;i++){
   let x=-13.861+i*.517,at=l.floor;
   G.fine.beam('tint',at(x,1.232,.026),at(x+.517,1.232,.026),.019,.066,0x514842,false);
   G.fine.beam('tint',at(x,1.202,.038),at(x+.517,1.202,.038),.006,.009,0x928374,false)
 }
}
function workFlags(G,l){
 const cloth=new Soup();
 for(let [i,x] of [-11.551,-4.936].entries()){
   const at=l.fix(x,-2.531);
   G.b.disk('tint',...at(0,0,3.41),.019,3.181,l.a,0xa5aaaa,8);
   const pt=(u,v)=>at(-u*(.183+.38*v)+.036*Math.cos(v*16),.016+.093*Math.sin(6*u-2*v),4.962-.167*u-1.285*v);
   for(let k=0;k<8;k++)for(let j=0;j<8;j++){
     const u=k/8,v=j/8;
     cloth.quad(pt(u,v),pt(u+.125,v),pt(u+.125,v+.125),pt(u,v+.125),i?0x226b99:0xeaece4)
   }
 }
 G.fine.group.add(cloth.toMesh(standard('四号门施工旗',0xffffff,.833,.018,{side:T.DoubleSide,vertexColors:true})))
}

// Cast-iron grates keep the path edges legible where the two existing
// avenue trees meet the paving. The local coordinates follow the live trees.
function treeWell(G,x,z){
 const t=D.g.trees.find(([X,Z])=>Math.hypot(x-X,z-Z)<.46);
 if(!t)return;
 const [X,Z]=t,m=frame(X,Z).fix(),{fine}=G;
 fine.box('white',...m(0,0,.032),1.149,.021,1.149,0,0x423522,false,false);
 for(let k of [-1,1]){
   fine.box('tint',...m(k*.58,0,.043),.042,.031,1.198,0,0x59544d,false,false);
   fine.box('tint',...m(0,k*.58,.043),1.126,.031,.042,0,0x59544d,false,false);
   for(let i=0;i<22;i++){
     let u=(i-10.5)*.05,L=Math.abs(u)>.314?.55:.55-Math.sqrt(.314**2-u**2);
     fine.box('tint',...m(u,k*(.551-.5*L),.049),.026,.018,L,0,0x555147,false,false)
   }
   fine.box('tint',...m(0,k*.385,.049),1.084,.024,.021,0,0x534d46,false,false)
 }
 fine.contact(...m(0,0,.045),1.391,1.391)
}

// Street blades visible together in the June 2021 walk (542). They
// occupy the planted parcel, outside the through lane of the later gate.
function wayfinding(G){
 const {b,fine}=G,a=PI+.081;
 const p=frame(772.942,39.416,a).fix();
 const blue=artwork('沙河西路与丽水路',768,437,(g,w,h)=>{
   g.fillStyle='#175299';g.fillRect(0,0,w,h);
   g.beginPath();g.roundRect(7,7,w-14,h-14,32);g.strokeStyle='#e6eae4';g.lineWidth=9;g.stroke();
   g.fillStyle='#f3f7fe';g.textAlign='center';g.textBaseline='middle';
   for(const [z,name,label]of [[88,'沙 河 西 路','Shahe West Rd'],[286,'丽 水 路','Lishui Rd']]){
     g.font='600 82px '+CN;g.fillText(name,235,z,371);
     g.font='46px Arial';g.fillText(label,235,z+72,349)
   }
   g.fillRect(446,32,5,h-65);
   g.strokeStyle=g.fillStyle;g.lineWidth=31;g.beginPath();g.moveTo(539,348);g.lineTo(539,181);
   g.arcTo(539,124,605,124,49);g.lineTo(660,124);g.stroke();
   path(g,g.fillStyle,[644,64],[719,124],[644,184]);
 });
 b.disk('white',...p(0,0,2.614),.077,5.225,a,0xcfd3d2,12,false,.789);
 addBox(...p(0,0,2.577),.158,5.229,.158,a);
 for(let y of [4.242,5.103])b.box('tint',...p(-1.094,0,y),2.334,.087,.094,a,0xb6baba);
 b.box('tint',...p(-1.367,.067,4.664),2.471,1.412,.071,a,0xd7d8d4,false,false);
 b.label(blue,...p(-1.367,.111,4.664),2.447,1.391,a);
 for(let h of [4.23,5.103])for(let t of [-.408,-1.033,-1.915,-2.349]){
   fine.box('white',...p(t,-.039,h),.047,.156,.025,a,0x757e82,false,false)
 }
 crossing(G,772.576,35.337,a);
}
export function fourth(parent){
 const G=plot('四号门 · 至善路口',771,30.49),{b,fine,floor,strip,patch,xy}=G;
 const l=frame(758.282,39.791,.244);
 gateStone(G,4,l);notice(G,l);
 fence(b,l.xy(-14.167,0),l.xy(-4.376,0));
 fence(b,l.xy(-3.89,0),l.xy(-2.177,0));
 fence(b,l.xy(2.175,0),l.xy(3.962,0));
 hoarding(G,l,-14.007,3.65,-2.424);
 hedge(G,l,-8.069,.586,7.62,1.029,.591);
 hedge(G,l,.43,.692,4.368,.756,.157);
 hedge(G,l,3.138,.42,1.462,.56,.347);
 const east=frame(780.106,34.812,.178);
 fence(b,east.xy(0,0),east.xy(14.172,0));hoarding(G,east,.3,14.17,-1.796);
 hedge(G,east,7.288,.584,13.684,.946,.491,941);
 // Paving stays inside the cycleway edge, beneath the entire pedestrian route.
 forecourt(G,l);workFlags(G,l);
 patch(G,-7.548,-2.22,2.124,35.218,0xecdabe,.03);
 patch(G,7.214,-3.346,1.536,31.443,0xecdabe);
 treeWell(G,762.29,26.19);
 treeWell(G,779.06,28.76);
 for(let x of [-7.704,7.265])strip(x,-3.03,.221,30.269,0xe1b153,.044);
 // The two tagged gates are the two directions of the same entrance.
 patch(G,0,0,4.893,4.431,0xccc7b8);
 for(let s of [-1,1]){
   let v=.093*s,x=s*4.46;
   retract(b,floor(s*.673,v,.032),0,s,5.578,{parked:1.538,height:1.408,color:0xc8cdcb});
   for(let k of [-1,1]){
     strip(x+k*1.699,1.64,.084,24.639,0xf2c03a);
     bollard(b,floor(s*2.119,k*1.342,.022),{r:.074,h:.792,band:0xc04223});
   }
   strip(x,3.418*s,3.2,.228,0xf3eddf);
   strip(x,7.542*s,.126,2.892,0xe7e4dc);
   const t=floor(x,6.081*s,.035);
   for(let k of [-1,1]){
     const q=floor(x+.452*k,6.692*s,.035);
     fine.beam('white',t,q,.018,.146,0xeae7db,false)
   }
 }
 const middle=G.fix();
 b.box('tint',...middle(0,0,1.188),1.082,2.36,.53,0,0x465457,true);
 for(let s of [-1,1]){
   b.box('white',...middle(0,s*.281,1.32),.954,1.893,.049,0,0xe7e3d7);
   b.label(sign('4号门','GATE  4',{ratio:1.419,color:'#243942',pixels:384}),...middle(0,s*.314,1.771),.871,.662,s<0?PI:0);
   b.label(sign(s===1?'↑  入校':'出校  ↑','',{ratio:3.215,bg:'#13606a',color:'#fffdf0',pixels:384}),...middle(0,s*.315,.954),.872,.269,s<0?PI:0);
   b.box('lamp',...middle(0,s*.316,2.214),.847,.055,.014,0,0xfff6e0,false,false)
 }
 b.box('tint',...middle(0,0,2.41),1.212,.1,.743,0,0x95a3a4);
 for(let s of [-1,1]){
   lightDot(...middle(0,s*1.806,2.129),4.29,6.679,0xffecc5);
   for(let t of [-1,1]){
     const at=G.fix(t*1.962,s*2.573);
     b.box('tint',...at(0,0,.293),.136,.59,.136,0,0x3d4643,true);
     b.box('lamp',...at(0,0,.59),.129,.119,.129,0,0xfffaeb,false,false);
     b.box('tint',...at(0,0,.667),.147,.032,.147,0,0x3d4643)
   }
 }
 for(let v of [-8.693,7.644])hedge(G,frame(...xy(0,v),PI*.5),0,0,v>0?9.362:10.886,3.978,v>0?.907:.688,810+Math.round(v));
 wayfinding(G);
 crossing(G,764.253,43.114,PI/2-.195);
 crossing(G,777.973,45.615,PI*1.5-.195);
 takeaway(parent,l.floor(-2.882,1.196,.161),.37);
 foliage(G);G.finish(parent);
 spawn('四号门',...floor(-6.14,16.369,1.654),...l.floor(1.959,0,1.74),'校门',{desc:'沿学苑大道走到紫花垂藤下，取餐牌旁有一只可以拿起的纸袋。'})
}
