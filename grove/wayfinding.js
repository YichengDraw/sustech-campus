import layout from './layout.json';
import routes from './route.json';
import {PI,TAU,rand} from '../science/kit.js';

const facts=[
 ['糯米糍','糯米糍的果皮以红色为主，果肉柔软多汁。'],
 ['桂味','桂味荔枝带着桂花般的香气，果皮有细小尖突。'],
 ['妃子笑','妃子笑成熟时常见红绿相间的果皮。'],
 ['白糖罂','白糖罂属于早熟荔枝，果肉清甜。']
];
const names=['West trail','Moon terrace','Dawn terrace','Lookout','Forest clearing','Panorama','Pine crest','North slope'];
export function routeBoards(T){
 const N=512,canvas=document.createElement('canvas');canvas.width=N*4;canvas.height=N*2;
 const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas);
 texture.name='步道公园导览与物候图';texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=5;
 const buf=Array(8).fill(0);
 const uv=i=>{const u=i%4*.25,v=i<4?.5:0,d=.001;return [u+d,v+d,u+.25-d,v+d,u+.25-d,v+.5-d,u+d,v+.5-d]};
 function panel(i,side){
   const curr=layout.decks[i],seed=rand(396+i);
   const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
   const circle=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=c;ctx.fill()};
   const line=(p,w,c)=>{ctx.beginPath();for(let v of p)ctx.lineTo(v[0],v[1]);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()};
   function title(t,x,y,s,c,b='500',align='left'){
     ctx.font=b+' '+s+'px "Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
     ctx.fillStyle=c;ctx.textAlign=align;ctx.fillText(t,x,y)
   }
   ctx.save();ctx.translate((i%4)*N,(i<4?0:N));ctx.beginPath();ctx.rect(0,0,N,N);ctx.clip();
   rect(0,0,N,N,'#ebe9d9');rect(0,0,N,96,'#1c4c39');
   title('步道公园',25,48,35,'#f0efe1','700');
   title('W O O D L A N D   T R A I L',28,77,14,'#d5dbcb');
   title(curr.title,486,50,29,'#faf4da','600','right');
   title(names[i].toUpperCase(),485,77,15,'#c2d1b8','500','right');
   if(side===0){
     // A north-up diagram projected from the same network and deck centres as the walkable geometry.
     const pt=([x,z])=>[241+(x-477)*.644,276+(z+366)*.578];
     for(let j=0;j<180;j++){
       let x=145+seed()*201,y=143+seed()*258;
       circle(x+Math.sin(y*.031)*31,y,seed()*33+4,'rgba(58,117,61,.041)')
     }
     for(let width of [11.3,5.4]){
       for(let [key,points] of Object.entries(routes.paths)){
         ctx.lineJoin='round';ctx.lineCap='round';
         line(points.map(pt),width,width>6?'#eddcb6':key.startsWith('north')?'#82915f':'#8c674a')
       }
     }
     const labels=[[-18,8],[ -14,3 ],[-16,9],[19,3],[89,17],[19,4],[18,-13],[21,4]];
     for(let j=0;j<8;j++){
       const q=layout.decks[j],[x,y]=pt([q.x,q.z]),[dx,dy]=labels[j],sel=j===i;
       circle(x,y,sel?12:8,'#f7f1de');circle(x,y,sel?9.5:5.5,sel?'#c0442a':'#406849');
       if(j===4)line([[x+5,y],[x+83,y+11]],1.81,sel?'#b33b24':'#426447');
       title(q.title,x+dx,y+dy,sel?22:18.5,sel?'#b33b24':'#284631',sel?'700':'500',dx<0?'right':'left');
     }
     title('N',46,139,18,'#213e2c','700','center');line([[37,170],[46,146],[55,170],[46,164],[37,170]],3,'#24402d');
     title('麻坑窝',75,247,17,'#597a52','500','center');
     title('白雀山',409,174,17,'#597a52','500','center');
     circle(36,475,7,'#be3e26');title('您在此处',54,482,19,'#873c2a','600');
     line([[313,475],[345,475]],5,'#8c674a');title('登山步道',359,482,19,'#4f5a40');
   }else{
     const [name,fact]=facts[(i+side-1)%4];
     title('荔枝',35,159,36,'#223d29','600');
     title('Litchi chinensis Sonn.',36,189,18,'#527558');
     title(name,35,276,31,'#803d2b','600');
     title('无患子科',37,309,18,'#527558');
     line([[342,125],[299,218],[324,307]],5,'#6d4c2e');
     for(let j=0;j<8;j++){
       ctx.save();let side=j%2?1:-1;ctx.translate(342-j*5,120+j*13);
       ctx.rotate(side*(1.38-j*.056));
       ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-24,16,-26,62,0,109);ctx.bezierCurveTo(21,66,27,28,0,0);
       ctx.fillStyle=j<4?'#43743b':'#32593a';ctx.fill();line([[0,3],[0,94]],1.1,'#b3be75');ctx.restore();
     }
     for(let j=0;j<9;j++){
       let x=313+Math.cos(j*2.41)*55+seed()*17,y=235+j*13;
       line([[301,198],[x,y]],2.3,'#74553e');
       circle(x,y,29,'#7e2f21');circle(x-2,y-2,26.3,j===2?'#9f9c40':'#c45134');
       for(let h=0;h<85;h++){
         let r=23*Math.sqrt(seed()),a=TAU*seed();
         circle(x-2+r*Math.cos(a),y-2+r*Math.sin(a),.6+2*seed(),seed()>.41?'#ef9161':'#952e1f')
       }
     }
     title(fact.slice(0,21),35,427,21,'#213f31');
     title(fact.slice(21),35,457,21,'#213f31');
   }
   ctx.restore();texture.needsUpdate=true;
 }
 for(let i=0;i<8;i++)panel(i,0);
 function repaint(i){
   const stage=buf[i]=(buf[i]+1)%5;panel(i,stage);
   return stage?facts[(i+stage-1)%4][1]:'步道公园游径图 · '+layout.decks[i].title
 }
 return {texture,uv,repaint}
}
export function notice(k,f,i,y){
 const frame=0x4a4940,leg=0x3c453f;
 for(let d of [-.413,.413]){
   f.box('rail',d,y+.736,0,.047,1.521,.057,leg);
   f.box('steel',d,y+.024,0,.126,.047,.168,0x78817f);
   for(let a of [-.061,.061])k.beam('steel',f.at(d,y+.044,a),f.at(d,y+.058,a),.012,0x8a8a84)
 }
 f.box('rail',0,y+1.318,0,1.196,1.193,.059,frame);
 f.box('steel',0,y+1.32,.033,1.151,1.149,.018,0x8d917e);
 f.side('map',-.56,.56,y+.76,y+1.88,.0429,0xffffff,k.materials.poster(i));
 f.box('rail',0,y+1.921,.057,1.257,.026,.196,0x473f35);
 f.box('diffuser',0,y+1.903,.116,.901,.007,.017,0xf0efe5);
 f.solid(0,y+.944,0,1.187,1.888,.102);
 k.fieldShelf(f,y,i);
 const p=f.at(0,y+1.336,.05);
 k.interact(p,'翻看步道与荔枝图鉴',()=>k.materials.repaint(i),2.45);
 k.out.parkActions.push({pos:f.at(0,y+.045,1.34),focus:p})
}
