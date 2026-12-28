// Small-scale items on the first research building's lecture desks.
// The screens use new geometric sketches, never the speaker's presentation.
const ink=0x202628,aluminium=0x777f83;
function init(J){
 if(J.mat.notes)return;
 const canvas=document.createElement('canvas');
 canvas.width=1024;canvas.height=576;
 const g=canvas.getContext('2d'),T=J.T;
 const block=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const title=(x,y,t,c='#1a3440')=>{g.fillStyle=c;g.font='bold 15px sans-serif';g.fillText(t,x,y)};
 // Lower-right quadrant holds the keyboard. Three quadrants are variants of the screen.
 for(let i=0;i<3;i++){
   g.save();g.translate(512*(i%2),288*(i>>1));
   block(0,0,512,288,i===0?'#152127':'#dce2e6');
   block(0,0,512,18,i===0?'#263b43':'#367485');
   block(0,18,i===0?99:104,270,i===0?'#21323a':'#bac5c9');
   for(let j=0;j<15;j++)block(12,32+16*j,40+((j*11)%29),3,i===0?'#728185':'#707e86');
   if(i===0){
     let paint=['#88acc8','#dbbaa3','#ade0d2','#59717e','#9eabb6'];
     for(let j=0;j<23;j++){
       let x=135+(j%4)*14;
       for(let n=0;n<(j%5)+2;n++){
         let w=8+(j*11+n*23)%38;
         block(x,34+j*10,w,4,paint[(j*8+n)%5]);x+=w+9
       }
     }
     block(101,77,410,10,'#ffffff12')
   }else{
     block(112,32,389,244,'#fff');
     title(137,65,i===1?'01    MOTION STUDY':'02    OBSERVATIONS');
     for(let j=0;j<6;j++)block(137,85+11*j,106+j*11,4,'#b4bec6');
     for(let j=0;j<5;j++)block(138,188+12*j,129+(15*j)%39,4,'#9ba7ab');
     if(i===1){
       for(let j=0;j<12;j++){
         g.beginPath();
         for(let k=0;k<=128;k++){
           let t=k*Math.PI/64;
           g.lineTo(381+76*Math.cos(t*2+j*.097),156+72*Math.sin(t*3))
         }
         g.strokeStyle='#649898';g.stroke()
       }
     }else for(let j=0;j<6;j++){
         let h=55+(j*42)%91;
         block(326+j*22,211-h,13,h,j%2?'#297079':'#d49163')
     }
   }
   g.restore()
 }
 block(512,288,512,288,'#878d91');
 for(let j=0;j<6;j++)for(let k=0;k<15;k++){
   let x=533+k*31.47,y=301+j*29;
   block(x,y,28,25,'#28343a');
   block(x+4,y+5,6,5,'#a0a4aa')
 }
 block(673,500,188,61,'#585f65');block(676,503,182,55,'#80898e');
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 J.mat.notes=new T.MeshBasicMaterial({name:'听课笔记和键盘',map:tex,toneMapped:false});
 J.dynamic.push(tex)
}
export function notebook(J,f,x,y,d,i,screen){
 init(J);
 let metal=(i%2)?aluminium:0x424c50;
 const P=(u,h,v)=>f.at(x+u,y+h,d+v);
 const paper=(id,a,b,c,e)=>{
   let l=.5*(id%2)+.003,r=l+.494,n=.5-.5*(id>>1)+.006,m=n+.488;
   if(id!==3&&screen)J.root.face(screen,a,b,c,e);
   else J.root.face('notes',a,b,c,e,0xffffff,[l,n,r,n,r,m,l,m])
 };
 f.box('trim',x,y+.009,d,.361,.016,.249,metal);
 f.box('inside',x,y+.003,d,.354,.004,.243,ink);
 paper(3,P(.173,.018,-.119),P(-.173,.018,-.119),P(-.173,.018,.118),P(.173,.018,.118));
 const X=f.at(x,y+.118,d+.141);
 J.root.shape('inside','box',X,[.361,.221,.012],metal,f.a,.235);
 J.root.shape('trim','box',P(0,.118,.134),[.354,.212,.005],ink,f.a,.235);
 paper(i%3,P(.169,.022,.106),P(-.169,.022,.106),P(-.169,.212,.151),P(.169,.212,.151));
 J.root.beam('trim',P(-.154,.021,.108),P(.154,.021,.108),.011,metal);
 f.box('beacon',x+.165,y+.009,d-.126,.009,.004,.002,0x539c96);
 if(i%3===0){
   J.root.shape('inside','sphere',P(.239,.023,-.014),[.062,.038,.088],ink);
   J.root.beam('inside',P(.235,.023,.019),P(.258,.021,.114),.0029,ink);
   J.root.beam('inside',P(.258,.021,.114),P(.172,.02,.076),.0029,ink)
 }
}
