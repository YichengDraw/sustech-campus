import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';

// A demonstration slide deck drawn for the model. The cylinder and contour
// plots show the ideal two-dimensional potential flow, not experiment data.
export function lectureBoard(k){
 const {T}=k,s=document.createElement('canvas');
 s.width=1536;s.height=890;
 const g=s.getContext('2d'),t=new T.CanvasTexture(s);
 t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;
 const m=k.mat.forum=new T.MeshBasicMaterial({map:t,toneMapped:false,vertexColors:true});
 m.name='1019 · 流线演示';
 const dispose=k.materials.dispose;
 k.materials.dispose=()=>{t.dispose();dispose()};
 let page=0;
 const text=(s,x,y,size,col,align='left',w=1370,weight=500)=>{
    g.font=weight+' '+size+'px '+CN;g.textAlign=align;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y,w)
 };
 function path(points,c,w=3){
    if(points.length<2)return;
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();
    for(const [x,y]of points)g.lineTo(x,y);
    g.stroke()
 }
 function arrow(x,y,u,v,c){
    const a=Math.atan2(v,u);
    path([[x,y],[x+u,y+v]],c,4);
    g.fillStyle=c;g.beginPath();
    for(let dir of [1,0,-1])g.lineTo(x+u-(dir?17*Math.cos(a+dir*.51):0),y+v-(dir?17*Math.sin(a+dir*.51):0));
    g.fill()
 }
 const title=['圆柱绕流','沿流线的速度','压力分布','流线与等势线'];
 const subtitle=['FLOW AROUND A CIRCULAR CYLINDER','VELOCITY ALONG A STREAMLINE','SURFACE PRESSURE','STREAMLINES AND EQUIPOTENTIALS'];
 const hint=['理想流体从左侧流入，中心流线在前驻点分开。','流线间距越小，流速越大。箭头表示速度方向。','上、下两侧速度最高，表面静压最低。','蓝色的流线与金色的等势线垂直相交。'];
 const formula=['ψ = U (r − a²/r) sin θ','uθ = −U (1 + a²/r²) sin θ','Cp = 1 − 4 sin² θ','φ = U (r + a²/r) cos θ'];
 function draw(){
   const wash=g.createLinearGradient(0,0,0,890);
   wash.addColorStop(0,'#565866');wash.addColorStop(.73,'#414751');wash.addColorStop(1,'#535961');
   g.fillStyle=wash;g.fillRect(0,0,1536,890);
   text('力学与航空航天工程系     /     学术讲座',63,53,24,'#97c2d0');
   text('SUSTech      1019',1473,53,24,'#accbd8','right');
   path([[62,88],[1474,88]],'#808999',1);
   text(title[page],767,170,65,'#f2e693','center',1230,600);
   text(subtitle[page],767,232,26,'#c9d4d7','center');
   g.save();
   g.translate(765,475);g.scale(.965,.869);
   const A=115;
   // Solve y(1-a^2/(x^2+y^2))=constant outside the cylinder, one
   // branch on each side of the incoming centreline, by bisection.
   for(const sign of [-1,1])for(let h=7;h<175;h+=18.3){
      let pts=[];
      for(let x=-556;x<=556;x+=3){
         let lo=Math.sqrt(Math.max(0,A*A-x*x)),hi=h+A;
         for(let j=0;j<16;j++){let y=(lo+hi)*.5;if(y*(1-A*A/(x*x+y*y))>h)hi=y;else lo=y}
         pts.push([x,sign*(lo+hi)*.5])
      }
      path(pts,'#8cd9ee',2.45);
      if(page===1&&h<120){
        for(let x of [-415,-234,0,207,402]){
          const [u,v]=pts[Math.round((x+556)/3)],r2=u*u+v*v,dx=1-A*A*(u*u-v*v)/(r2*r2),dy=-2*A*A*u*v/(r2*r2);
          arrow(u,v,dx*33,dy*33,'#ffda7f')
        }
      }
   }
   for(let sign of [-1,1])path([[sign*A,0],[sign*556,0]],'#8ddbe7',2.6);
   if(page===3){
     for(let phi=-527;phi<555;phi+=39){
        const pts=[];
        for(let y=-183;y<=183;y+=2){
          let lo=Math.sqrt(Math.max(0,A*A-y*y)),hi=Math.abs(phi)+1;
          if(lo>0&&lo*2>Math.abs(phi)){path(pts,'#edbd77',2);pts.length=0;continue}
          for(let j=0;j<16;j++){const x=(lo+hi)*.5;if(x*(1+A*A/(x*x+y*y))>Math.abs(phi))hi=x;else lo=x}
          pts.push([Math.sign(phi)*(lo+hi)*.5,y])
        }
        path(pts,'#edbd77',2)
     }
   }
   const metal=g.createLinearGradient(-A,-A,A,A);
   metal.addColorStop(0,'#a3bbc9');metal.addColorStop(.3,'#d5dce2');metal.addColorStop(1,'#808fa2');
   g.fillStyle=metal;g.strokeStyle='#ecf0e4';g.lineWidth=2;
   g.beginPath();g.arc(0,0,A,0,TAU);g.fill();g.stroke();
   if(page===2){
      for(let n=0;n<160;n++){
         const a=n*TAU/160,c=1-4*Math.sin(a)**2,p=(c+3)*.25;
         g.strokeStyle='hsl('+(205*(1-p)+11)+', 71%, 57%)';g.lineWidth=26;
         g.beginPath();g.arc(0,0,A-14,a,a+.043);g.stroke()
      }
      text('−3',0,-62,23,'#183a68','center');
      text('+1',63,0,21,'#89271e','center');
   }else{
      path([[0,0],[82,-79]],'#4e6479',2.5);
      text('a',37,-66,26,'#263850','center')
   }
   for(let [x,y] of [[-622,17],[595,17]]){arrow(x-34,y,68,0,'#e4cd83');text('U',x,y-37,27,'#d9d7b4','center')}
   if(page===0||page===2)for(let x of [-A,A]){
     g.fillStyle='#ffd771';g.beginPath();g.arc(x,0,6,0,TAU);g.fill()
   }
   g.restore();
   text(formula[page],768,714,37,'#ebe8dc','center');
   text(hint[page],768,784,26,'#bedde2','center');
   text('二维 · 定常 · 无黏 · 无旋     /     教学示意',63,851,21,'#a1b1c2');
   text('0'+(page+1)+'    /    04',1473,851,23,'#d9c28a','right');
   for(let i=0;i<4;i++){g.fillStyle=i===page?'#e5ce87':'#798693';g.fillRect(650+i*62,852,49,3)}
   t.needsUpdate=true
 }
 draw();return ()=>{page=(page+1)%4;draw();return '1019 报告厅 · '+title[page]+'  '+(page+1)+' / 4'}
}

// Dedicated directory sheet to avoid reducing the existing science and
// engineering signs. The latter were packed to the original 2048px atlas.
export function courseNotice(k){
 const {T,mat}=k,canvas=document.createElement('canvas');
 canvas.width=2048;canvas.height=1024;
 const c=canvas.getContext('2d'),labels=new Map();
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const m=mat.courseSign=mat.sign.clone();m.name='北楼 · 教学区标识';m.map=t;
 const retire=k.materials.dispose;
 k.materials.dispose=()=>{retire();t.dispose()};
 let id=0;
 function label(title,sub='',variant=0){
    const key=title+'|'+sub+'|'+variant;
    if(labels.has(key))return labels.get(key);
    if(id>=32)throw new Error('Teaching wing directory atlas full');
    const x=(id%4)*512,y=Math.floor(id/4)*128;id++;
    const colour=['#145462','#f4efe4','#923d2c','#414753','#267261'][variant];
    c.fillStyle=colour;c.fillRect(x,y,512,128);
    c.fillStyle=variant===1?'#c06d34':'#e8bc6d';c.fillRect(x+16,y+20,5,85);
    c.fillStyle=variant===1?'#1f515d':'#fdfbf5';
    c.font='600 39px '+CN;c.textBaseline='middle';
    c.fillText(title,x+41,y+(sub?48:65),450);
    if(sub){c.font='500 22px '+CN;c.fillText(sub,x+43,y+94,448)}
    const u=(x+4)/2048,v=1-(y+124)/1024,U=(x+508)/2048,V=1-(y+4)/1024,uv=[u,v,U,v,U,V,u,V];
    t.needsUpdate=true;labels.set(key,uv);return uv
 }
 function place(f,u,h,w,l,title,sub='',variant=0,d=.104){
    f.box('trim',u,h,d,w+.031,l+.033,.037,0x82888b);
    f.side('courseSign',u-w*.5,u+w*.5,h-l*.5,h+l*.5,d+.021,0xffffff,label(title,sub,variant))
 }
 return {label,place}
}
