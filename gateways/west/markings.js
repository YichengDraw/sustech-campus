// Original type and markings laid out here. The university wordmark and seal
// use the outlines already bundled for gate one.
import {PI,standard} from '../../src/base.js'
import {CN,paintTexture} from '../../src/geom.js'
import glyph from '../../src/letters.json' with {type:'json'}

const cells={
 brand:[0,0,1024,366],cash:[0,372,1024,164],guard:[0,544,1024,164],side:[0,716,1024,206],
 6:[1030,0,492,182],7:[1030,188,492,182],8:[1030,376,492,182],
 entry:[1532,0,250,340],exit:[1788,0,250,340],cross:[1532,350,250,250],
 blue:[1030,566,492,66],pink:[1030,638,492,66],slow:[1532,610,250,278],
 direction:[1030,710,492,244],look:[0,928,1024,94],code:[1788,610,250,278]
}
const white='#f4f4ec',green='#004e47',ink='#142829',yellow='#e3b64e'
export function sheet(){
 let map=paintTexture('西侧校门 · 腰封与标识',2048,1024,(ctx)=>{
  for(const [name,[x,y,w,h]] of Object.entries(cells)){
   ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
   function rect(c,x=0,y=0,b=w,d=h){ctx.fillStyle=c;ctx.fillRect(x,y,b,d)}
   function text(s,xx,yy,sz,c=white,max=w*.935,weight=600){
    ctx.font=weight+' '+sz+'px Arial,'+CN;ctx.fillStyle=c
    ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(s,xx,yy,max)
   }
   function outline(key,xx,yy,sz,c){
    ctx.fillStyle=c
    for(const part of glyph[key].shapes){
     ctx.beginPath()
     for(const ring of part){
      ring.forEach(([u,v],k)=>ctx[k===0?'moveTo':'lineTo'](xx+u*sz,yy-v*sz))
      ctx.closePath()
     }
     ctx.fill('evenodd')
    }
   }
   function circle(x,y,r,c){
    ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fillStyle=c;ctx.fill()
   }
   switch(name){
    case 'brand':
     rect(white);rect(green,0,0,w,202)
     outline('emblem',224,172,140,'#ee742c')
     text('SUSTech',500,109,102,white,396,500)
     text('SOUTHERN UNIVERSITY',790,73,15,white,164);text('OF SCIENCE AND',790,98,15,white,164);text('TECHNOLOGY',790,123,15,white,164)
     outline('name',514,328,468,ink);break
    case 'cash':case 'guard':{
     const a=name==='cash'
     rect(green)
     text(a?'微信支付   无现金收费':'南方科技大学    校园安保',512,58,64,white,753)
     text(a?'WeChat Pay    ·    Cashless Payment':'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',512,114,24,white,738,500)
     break
    }
    case 'side':rect(green);outline('name',512,184,768,white);break
    case '6':case '7':case '8':
     rect('#154d46');outline('emblem',90,150,118,'#e77e43')
     text('六七八'[+name-6]+'号门',314,64,80)
     text('G A T E    '+name,314,142,34,white,218,500);break
    case 'entry':case 'exit':{
     const e=name==='entry'
     rect(ink);rect(white,6,6,w-12,h-12)
     if(e){circle(125,89,72,'#b51721');rect(white,62,73,126,31)}
     text(e?'仅入口':'仅出口',125,e?199:54,63,ink)
     text(e?'ENTRY':'EXIT',125,e?259:119,44,ink)
     text('ONLY',125,e?303:165,44,ink)
     if(!e)text('↙',125,253,123,ink)
     break
    }
    case 'blue':case 'pink':
     rect(name==='blue'?'#254883':'#ba3679')
     text('南 方 科 技 大 学',246,36,35);break
    case 'cross':
     rect(white);rect('#1751a0',6,6,238,238)
     ctx.beginPath();ctx.moveTo(20,216);ctx.lineTo(125,27);ctx.lineTo(230,216);ctx.fillStyle=white;ctx.fill()
     for(let i=-3;i<=3;++i)rect(ink,120+i*24,199,13,16)
     circle(135,90,12,ink)
     ctx.lineWidth=12;ctx.strokeStyle=ink
     for(const v of [[98,191,120,157,130,110],[118,155,143,171,156,195],[95,148,114,118,130,110,143,137,160,149]]){
      ctx.beginPath();ctx.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)ctx.lineTo(v[i],v[i+1]);ctx.stroke()
     }
     break
    case 'direction':
     rect('#18525b');rect('#b5d2c6',12,121,468,2)
     for(const [i,s,e]of [[0,'工学院','COLLEGE OF ENGINEERING'],[1,'南科大中心','SUSTech CENTER']]){
      let u=i*246+123
      text(i?'→':'↑',u,35,58);text(s,u,83,33)
      text(e,u,108,14,white,212,400)
     }
     text('停车场   →',372,162,36);text('PARKING',372,207,20);break
    case 'look':rect('#454644');text('向左看     LOOK LEFT',512,50,72,yellow);break
    case 'slow':case 'code':
     rect(name==='slow'?'#d06937':'#1d8e9a')
     text(name==='slow'?'车辆慢行':'行人通道',125,70,48)
     text(name==='slow'?'SLOW':'PEDESTRIANS',125,121,25)
     text(name==='slow'?'15':'→',125,210,111);break
   }
   ctx.restore()
  }
 })
 return standard('西侧校门 · 丝印',0xffffff,.57,.12,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.09})
}
// World-space corners in reading order starting with lower left.
export function printQuad(s,key,A,B,C,E,u=0,v=1){
 const [x,y,w,h]=cells[key]
 s.quad(A,B,C,E,0xffffff,(w-3)*(v-u)/2048,(h-3)/1024,
        (x+1.5+(w-3)*u)/2048,1-(y+h-1.5)/1024)
}
