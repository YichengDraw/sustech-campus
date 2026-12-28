// A curved blade for the broad-leaved indoor plants in the room photographs.
// Four leaf whorls per stem share a single cutout, with a crease down its midrib.
function bladeTexture(J){
 const cv=document.createElement('canvas');cv.width=128;cv.height=256;
 const c=cv.getContext('2d'),path=new Path2D();
 path.moveTo(64,256);path.bezierCurveTo(53,229,7,202,7,144);
 path.bezierCurveTo(6,79,51,38,64,2);
 path.bezierCurveTo(76,41,124,87,121,149);
 path.bezierCurveTo(119,211,75,229,64,256);
 c.clip(path);
 const g=c.createLinearGradient(7,79,121,76);
 for(const [f,col] of [[0,'#d9daaa'],[.43,'#acba9b'],[.49,'#b7c6a0'],[.51,'#ecf3d3'],[.76,'#e9f0cb'],[1,'#d7dfb7']])g.addColorStop(f,col);
 c.fillStyle=g;c.fillRect(0,0,128,256);
 for(let i=0;i<16;i++)for(let s of [-1,1]){
   const h=247-14.7*i+2*s;
   c.strokeStyle='rgba(239,244,207,.49)';c.lineWidth=1.3;
   c.beginPath();c.moveTo(64,h);c.quadraticCurveTo(64+s*21,h-8,64+s*63,h-56);c.stroke()
 }
 c.strokeStyle='#f5ffd4';c.lineWidth=1.84;c.beginPath();c.moveTo(64,256);c.lineTo(64,22);c.stroke();
 const tex=new J.T.CanvasTexture(cv);tex.colorSpace=J.T.SRGBColorSpace;tex.anisotropy=2;
 tex.name='盆栽叶脉';J.dynamic.push(tex);J.mat.interiorPlant.map=tex;
 J.mat.interiorPlant.color.setRGB(1.18,1.14,1.06);
 J.mat.interiorPlant.emissive.setHex(0x142311);J.mat.interiorPlant.userData.blades=true
}
export function frond(J,x,y,z,h,r,a,col,t){
 if(!J.mat.interiorPlant.userData.blades)bladeTexture(J);
 for(let j=0;j<5;j++){
   const q=.36+.16*j,dx=x+r*q*Math.sin(a),dz=z+r*q*Math.cos(a),dy=y+.46+(h-.46)*q;
   const phase=a+(j-4)*2.39+t*.45,co=Math.cos(phase),si=Math.sin(phase),u=(.214+.063*Math.sin(phase*4.25+t))*(.89+.24*q);
   const rise=.67*q-.37+t*.46,tilt=.41*Math.sin(phase*1.131);
   function v(b,w){
     const width=u*.321*w,along=b*u;
     return [dx+si*along+co*width,dy+along*(rise+.46-.682*b)+width*tilt+Math.abs(width)*.213,dz+co*along-si*width]
   }
   for(let i=0;i<3;i++)for(let s=-1;s<1;s++){
    const b=i/3,e=(i+1)/3,q=(s+1)*.5;
    J.face('interiorPlant',v(b,s),v(e,s),v(e,s+1),v(b,s+1),col,[q,b,q,e,q+.5,e,q+.5,b])
   }
 }
}
