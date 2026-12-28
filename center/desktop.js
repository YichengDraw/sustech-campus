// Screen graphics and printed loose books share texture atlases. All
// diagrams, notes and the small plotting example are original to the scene.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,TAU,shift,seedRand} from './kit.js';
import {tileW,tileH,CW,CH} from './catalogue.js';
const w=512,h=304;
const font='"Noto Sans CJK SC",sans-serif';
function paper(k){
 const c=document.createElement('canvas');c.width=1536;c.height=1216;
 const g=c.getContext('2d',{alpha:false}),rnd=seedRand(725);
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
 const word=(x,y,txt,n,col,face=font)=>{g.fillStyle=col;g.font=n+'px '+face;g.fillText(txt,x,y);};
 function path(points,colour,s=1){
  g.lineWidth=s;g.strokeStyle=colour;g.beginPath();for(const p of points)g.lineTo(...p);g.stroke();
 }
 const titles=['南方树木观察','水面的倒影','空间里的光','小组讨论提纲','湖畔笔记','窗口的色彩','课后阅读','屋面与树冠','静态力学'];
 for(let j=0;j<12;j++){
  g.save();g.translate(j%3*w,Math.floor(j/3)*h);
  if(j<9){
   const night=j%3===0,acc=['#e4c283','#b35638','#ab4538'][j%3];
   const ink=night?'#d1e3e8':'#2e4349';
   rect(0,0,w,h,night?'#152837':j%3===1?'#eef3f5':'#f9f4df');
   rect(0,0,w,22,night?'#243e54':'#426676');word(13,16,titles[j],12,'#ffffff');
   for(let n=0;n<3;n++)rect(467+n*14,8,6,6,['#a4b3d8','#dbc082','#da8369'][n]);
   if(night){
    const lines=['import numpy as np','from matplotlib import pyplot as plt','','x = np.linspace(0, 8, 256)','y = np.sin(x)','fig, ax = plt.subplots()','ax.plot(x, y)','ax.set_xlabel("Distance")','ax.set_ylabel("Height")','plt.show()'];
    for(let l=0;l<lines.length;l++){
     const y=54+l*20;
     word(12,y,String(l+1),12,'#75919d','monospace');
     word(36,y,lines[l],12,l<2?'#9cd1aa':l%2===0?'#ecc483':'#dee9f1','monospace');
    }
   }else{
    rect(14,36,224,250,'#ffffff');word(31,68,titles[j],19,ink);word(32,88,'READING NOTES   /   '+(18+j),9,acc,'serif');
    for(let i=0;i<12;i++)rect(i%5===0?39:29,111+i*12,i%5===4?141:170+rnd()*19,1.9,i%5===0?'#536977':'#8b9597');
   }
   rect(266,38,226,223,night?'#203749':'#ffffff');
   for(let i=0;i<7;i++)path([[284,70+i*25],[478,70+i*25]],night?'#314d5b':'#dce3de');
   for(let i=0;i<2;i++){
    const p=[];
    for(let q=0;q<112;q++){
     const x=284+q*1.71,y=149+52*Math.sin((j+1)*.018*q+i*1.79)*Math.sin(q*.012+.371);
     p.push([x,y]);
    }
    path(p,i===0?acc:ink,2.37);
   }
   word(289,244,'time (s)',12,ink,'monospace');
   rect(0,h-12,w,12,night?'#1b3941':'#43686d');
  }else if(j===9){
   // Laptop keyboard, key channels and trackpad.
   rect(0,0,w,h,'#979c9c');rect(4,3,w-8,188,'#505454');
   for(let l=0;l<6;l++){
    const chars=['1234567890-+=','QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,.'][l-1];
    let start=9;
    const widths=l===0?Array(14).fill(35.31):l===5?[36,35,40,47,182,46,38,37,32]:[36+4*l,...Array(chars.length).fill(31.5),452-4*l-31.5*chars.length];
    for(const [m,len] of widths.entries()){
     rect(start,7+30*l,len-3,26,'#181a1f');rect(start+1,8+30*l,len-5,3,'#282d2f');
     const key=l===0?'F'+(m+1):l===5?'':(m>0&&m<=chars.length?chars[m-1]:'');
     word(start+7,27+l*30,key,13,'#e7e8e3','sans-serif');start+=len;
    }
   }
   rect(145,199,219,100,'#63676b');rect(147,201,215,96,'#a5a9ac');
  }else{
   rect(0,0,w,h,j===10?'#edece4':'#f1eee4');
   for(let i=0;i<10;i++)rect(29,35+i*26,457,.74,'#b3c9cc');
   for(let i=0;i<7;i++)rect(43+i*60,29,.7,242,'#d3dbd9');
   word(42,52,j===10?'∫ f(x) dx   =   F(b) − F(a)':'Sketch     03     /     27',25,'#234868','serif');
   for(let t=0;t<3;t++){
    const p=[];for(let s=0;s<140;s++){const q=s/139*TAU; p.push([363+86*Math.cos(q+t*.419),150+58*Math.sin(2*q)]);}
    path(p,t===0?'#943f42':'#385b73',1.83);
   }
   for(let l=0;l<6;l++){
    let x=41;const p=[];
    while(x<196+35*rnd()){
     p.push([x,86+26*l-11*rnd()]);x+=rnd()*4+.9;
    }
    path(p,l===2?'#8d4634':'#365070',1.6);
   }
  }
  g.restore();
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 k.mm.keyCap=new T.MeshStandardMaterial({map:tex,roughness:.672,metalness:.041});
 k.mm.displayPixel=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xdbedff,emissiveIntensity:.467,roughness:.318,metalness:.124});
 for(let j=0;j<12;j++){
  const g=new T.PlaneGeometry(1,1),uv=g.attributes.uv;
  for(let i=0;i<4;i++)uv.setXY(i,(j%3+.005+uv.getX(i)*.99)/3,(3-Math.floor(j/3)+.005+uv.getY(i)*.99)/4);
  k.geos['paper'+j]=g;
 }
 k.geos.laptop=new RoundedBoxGeometry(.322,.014,.223,1,.0045);
 k.geos.lid=new RoundedBoxGeometry(.322,.211,.008,1,.0038);
}
function choice(p,id){return Math.abs(Math.round(p[0]*37+p[1]*43))%id;}
function rotation(rx,rot){return new T.Quaternion().setFromEuler(new T.Euler(rx,rot,0,'YXZ'));}
function looseCopy(k,p,y,rot,col,w,d,h){
 const j=choice(p,64),name='cover'+j;
 if(!k.geos[name]){
  const g=new T.BoxGeometry(),uv=g.attributes.uv,normal=g.attributes.normal;
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=uv.getY(i),NX=normal.getX(i),NY=normal.getY(i);
   const x=NY>.5?38+121*u:NX<-.5?3+28*v:166+23*u;
   const z=NY>.5?251-246*v:NX<-.5?5+246*u:7+240*v;
   uv.setXY(i,(j%8*tileW+x)/CW,1-((j>>3)*tileH+z)/CH);
  }
  k.geos[name]=g;
 }
 k.primitive(name,p,y+h*.5,w,h,d,0xf4f1eb,'boundCopy',rot);
 k.shadow(p,y-.011,1.63*w,1.441*d,rot);
}
function computer(k,p,y,rot,mat){
 const P=(x,z)=>shift(p,rot,x,z);
 const scale=choice(p,8),angle=-.187-.019*scale,hinge=rotation(angle,rot);
 k.primitive('laptop',p,y+.008,1,1,1,mat,'alum',rot);
 k.primitive('paper9',P(0,.003),y+.0157,.295,.194,1,0xefefef,'keyCap',rotation(-PI/2,rot));
 const z=-.102+.105*Math.sin(angle),cy=y+.014+.105*Math.cos(angle);
 k.primitive('lid',P(0,z),cy,1,1,1,mat,'alum',hinge);
 k.box(P(0,z+.0036),cy,.311,.202,.0029,0x16191c,'read',hinge);
 k.primitive('paper'+choice(p,9),P(0,z+.0058),cy,.303,.184,1,0xf7f9fa,'displayPixel',hinge);
 k.box(P(0,z+.0056+.098*Math.sin(angle)),cy+.098*Math.cos(angle),.004,.004,.0019,0x333436,'alum',hinge);
 k.shadow(p,y-.011,.541,.405,rot);
}
function notes(k,p,y,rot){
 const q=rot+.042;
 k.box(p,y+.004,.208,.008,.293,0xe5dfcc,'desk',q);
 k.primitive('paper'+(10+choice(p,2)),p,y+.0083,.205,.287,1,0xf7f4ee,'keyCap',rotation(-PI/2,q));
 k.shadow(p,y-.011,.324,.422,q);
 const a=shift(p,q,.122,-.079),b=shift(p,q,.137,.094);
 k.rod([a[0],y+.006,a[1]],[b[0],y+.006,b[1]],.0048,0x3c5656);
 const u=shift(p,q,.126,-.037);
 k.rod([a[0],y+.006,a[1]],[u[0],y+.006,u[1]],.0057,0x80928e);
}
function flask(k,p,y,rot,col){
 k.cyl(p,y+.003,.033,.006,0x282b2e,'rubber',false,false,'round');
 k.cyl(p,y+.086,.034,.161,col,'alum',false,false,'round');
 k.cyl(p,y+.153,.0345,.013,0x94988e,'steel',false,false,'round');
 k.cyl(p,y+.169,.035,.018,0xe3e0d9,'desk',false,false,'round');
 k.cyl(p,y+.179,.029,.003,0xc4bfb5,'alum',false,false,'round');
 k.shadow(p,y-.011,.139,.153,rot);
}
export function stationery(k){
 if(k.rawBake)return;
 paper(k);
 k.stationery={computer,flask,looseCopy,notes};
}
