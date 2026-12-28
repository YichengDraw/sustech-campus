import {CN} from '../science/materials.js';
import {PI,TAU} from '../science/kit.js';

const latin='Arial, "Helvetica Neue", sans-serif';
function type(c,text,x,y,size,color,align='left',face=CN,weight=500,max=1970){
 c.fillStyle=color;c.font=weight+' '+size+'px '+face;
 c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y,max)
}
function arrow(c,x,y,w,h,col='#fdc163'){
 c.strokeStyle=col;c.fillStyle=col;c.lineWidth=Math.max(1,w/4);
 c.beginPath();c.moveTo(x,y);c.lineTo(x,y+h*.83);c.stroke();
 c.beginPath();c.moveTo(x,y+h);c.lineTo(x-w,y+h*.76);c.lineTo(x+w,y+h*.76);c.fill()
}
export function signs(k){
 const {T,mat,materials:{sticker}}=k;
 mat.glyph=mat.sign.clone();mat.glyph.name='工学院立体字';mat.glyph.alphaTest=.354;
 const panels={};
 function label(title,sub='',variant=0,w=382,h=96){
   return sticker('工程导视_'+title+sub+variant,w,h,(c,w,h)=>{
     const bg=['#145462','#f4efe4','#973e25','#494b4e','#278478'][variant]||'#304a54';
     const fg=variant===1?'#184559':'#fffdf5';
     c.fillStyle=bg;c.fillRect(0,0,w,h);
     c.fillStyle=variant===1?'#c57d36':'#f4c27e';c.fillRect(11,13,4,h-26);
     type(c,title,32,sub?h*.363:h*.5,sub?32:36,fg,'left',CN,600,w-47);
     if(sub)type(c,sub,33,h*.758,16,fg,'left',latin,500,w-46)
   })
 }
 function place(f,x,y,w,h,title,sub='',variant=0,d=.104){
   f.box('trim',x,y,d,w+.046,h+.053,.038,0x888b89);
   f.side('sign',x-w/2,x+w/2,y-h/2,y+h/2,d+.023,0xffffff,label(title,sub,variant))
 }
 function emblem(f,x,y,w,h,north=false,vertical=false,d=.09){
   const key=(north?'北楼':'南楼')+(vertical?'竖':'横');
   const uv=sticker('工学院'+key,vertical?122:722,vertical?687:168,(c,u,v)=>{
     for(let pass=0;pass<2;pass++){
       const col=pass===0?'#252f32':'#126378',dx=(1-pass)*2.65;
       if(vertical){
         // A narrow dark English line is set vertically to the left of the
         // blue school name on the courtyard end wall.
         c.save();c.translate(16+.4*dx,v-12+dx);c.rotate(-Math.PI/2);
         type(c,'COLLEGE OF ENGINEERING',0,0,34,'#263537','left',latin,800,v-24);
         c.restore();
         for(let [i,t] of [...'工学院'+(north?'北楼':'南楼')].entries())type(c,t,u*.617+dx,70+i*125+(i>2?15:0)+dx,i<3?119:77,col,'center',CN,700,u-31)
       }else{
         type(c,'工 学 院',11+dx,54+dx,92,col,'left',CN,700,388);
         type(c,north?'北楼':'南楼',415+dx,60+dx,63,col,'left',CN,600,218);
         type(c,'COLLEGE OF ENGINEERING',12+dx,138+dx,39,col,'left',latin,700,690)
       }
     }
   });
   f.side('glyph',x-w/2,x+w/2,y-h/2,y+h/2,d,0xffffff,uv)
 }
 function slide(offset){
   const {screen:c,projector}=k.materials;
   const t=offset%4,load=[12,22,32,42][t],sag=load*1.31;
   const grad=c.createLinearGradient(0,0,1120,736);
   grad.addColorStop(0,'#11324b');grad.addColorStop(1,'#0c7082');
   c.fillStyle=grad;c.fillRect(0,0,1280,720);
   type(c,'南方科技大学  /  工学院',64,64,26,'#c2e7ea');
   type(c,'ENGINEERING   •   813',1214,66,25,'#d4e8e3','right',latin,700);
   c.fillStyle='#7dd1cb';c.fillRect(64,105,1152,1);
   type(c,'连廊在荷载下怎样弯曲？',62,185,63,'#fff8dc','left',CN,700);
   type(c,'简支梁的跨中挠度',66,269,30,'#c0dee3');
   type(c,'PL³',184,396,59,'#ffce88','center',latin,500);
   type(c,'48EI',184,485,53,'#ffce88','center',latin,500);
   c.fillStyle='#ffce88';c.fillRect(93,438,181,3);
   type(c,'模型集中力  '+load+' kN',65,590,27,'#ffeece');
   type(c,'刚度不变时，荷载与挠度成正比。',66,649,25,'#a6d2df');
   const x0=473,x1=1160,ym=427;
   c.setLineDash([11,9]);c.strokeStyle='#90bac3';c.lineWidth=3;
   c.beginPath();c.moveTo(x0,ym);c.lineTo(x1,ym);c.stroke();c.setLineDash([]);
   for(let x of [x0,x1]){
     c.fillStyle='#add3de';c.beginPath();c.moveTo(x,ym);c.lineTo(x-33,ym+52);c.lineTo(x+33,ym+52);c.fill();
     c.fillRect(x-49,ym+57,98,5);
   }
   c.beginPath();c.strokeStyle='#ffebcd';c.lineWidth=13;
   for(let i=0;i<180;i++){
     const t=i/179,a=Math.min(t,1-t),v=a*(3-4*a*a);
     c.lineTo(x0+(x1-x0)*t,ym+v*sag)
   }
   c.stroke();arrow(c,(x0+x1)/2,284,17,132+sag);
   type(c,'P',860,294,40,'#ffce88','center',latin,700);
   type(c,'模拟变形已放大',x1,595,24,'#b4d8e2','right')
   projector.needsUpdate=true
 }
 slide(0);
 let n=0;
 function next(){n=(n+1)%4;slide(n);return '连廊受力演示 · 跨中荷载 '+[12,22,32,42][n]+' kN'}
 function board(key,title,sub,color){
   const context=document.createElement('canvas');context.width=960;context.height=540;
   const c=context.getContext('2d');
   c.fillStyle='#edece3';c.fillRect(0,0,960,540);
   c.fillStyle=color;c.fillRect(0,84,960,312);
   for(let x=0;x<71;x++){
     c.strokeStyle='rgba(255,255,255,.17)';c.lineWidth=2;c.beginPath();
     c.moveTo(x*14,396);
     c.bezierCurveTo(235+x*4.2,300+95*Math.sin(.12*x),700,203,620+x*4.7,84);
     c.stroke()
   }
   type(c,'南方科技大学   工学院',43,41,27,color);
   type(c,title,44,245,55,'#fffcf3','left',CN,600,880);
   type(c,sub,45,465,29,color,'left',CN,500,855);
   const tex=new T.CanvasTexture(context);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   const m=mat[key]=new T.MeshBasicMaterial({map:tex,vertexColors:true,toneMapped:false,name:title});
   const retire=k.materials.dispose;
   k.materials.dispose=()=>{retire();tex.dispose()};
   return m
 }
 const model=board('collab','材料与结构的协同设计','材料科学与工程系    /    学术交流','#14606a');
 board('meeting','连接与协作','工程设计讨论会    /    工学院南楼 812','#26384c');
 const medallion=sticker('工学院讲台饰章',195,195,(c,w,h)=>{
   c.translate(w/2,h/2);
   c.lineWidth=2;c.strokeStyle='#db9b5b';c.fillStyle='#623827';
   for(let r of [95,89,72]){c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.stroke()}
   type(c,'南方科技大学',0,-18,20,'#efb276','center',CN,700,137);
   type(c,'SUSTech',0,12,23,'#efb276','center',latin,600,125);
   type(c,'2010',0,43,14,'#efb276','center',latin,500,85);
   for(let i=0;i<48;i++){
     c.fillStyle='#e7ab6b';c.rotate(TAU/48);c.fillRect(-1.42,78,2.84,5.22)
   }
 });
 const card=model.map.image.getContext('2d');
 let size=0;
 function drawSize(){
   const h=[100,125,150,200][size],p=h/100;
   const c=card;
   c.fillStyle='#f1efe6';c.fillRect(0,0,960,540);
   c.fillStyle='#156775';c.fillRect(0,0,960,103);
   type(c,'材料与结构 · 矩形梁的抗弯刚度',35,52,36,'#fffdf9','left',CN,600);
   type(c,'工学院协作中心',919,56,23,'#cfe4dc','right');
   type(c,'矩形截面',42,165,32,'#243f46','left',CN,700);
   type(c,'宽度  b  =  100 mm',43,229,28,'#35565c');
   type(c,'高度  h  =  '+h+' mm',43,284,28,'#35565c');
   type(c,'I  =  b h³ / 12',43,366,37,'#995326');
   type(c,'抗弯刚度为原来的 '+Number((p*p*p).toFixed(3))+' 倍',43,453,29,'#185e6b','left',CN,700);
   c.fillStyle='#176877';c.fillRect(643,302-65*p,130,130*p);
   c.fillStyle='#338693';c.beginPath();c.moveTo(643,302-65*p);c.lineTo(711,262-65*p);c.lineTo(841,262-65*p);c.lineTo(773,302-65*p);c.fill();
   c.fillStyle='#0f4758';c.beginPath();c.moveTo(773,302-65*p);c.lineTo(841,262-65*p);c.lineTo(841,262+65*p);c.lineTo(773,302+65*p);c.fill();
   type(c,'b',708,326+65*p,25,'#264655','center',latin);
   type(c,'h',618,302,25,'#264655','center',latin);
   c.setLineDash([8,7]);c.strokeStyle='#e1a548';c.lineWidth=3;c.beginPath();c.moveTo(599,302);c.lineTo(799,302);c.stroke();c.setLineDash([]);
   type(c,'相同材料，绕水平中性轴弯曲',729,508,21,'#34545b','center');
   model.map.needsUpdate=true
 }
 drawSize();
 function deeper(){size=(size+1)%4;drawSize();return '截面高 '+[100,125,150,200][size]+' 毫米 · 抗弯刚度 '+[1,1.953,3.375,8][size]+' 倍'}
 return {place,emblem,next,label,medallion,deeper}
}
