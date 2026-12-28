// Atlas of type, wayfinding and counter labels. All text is painted locally.
const CN='"PingFang SC","Noto Sans CJK SC","Microsoft Yahei",sans-serif';
export function signage(T,materials){
 const side=2048,pad=4,entries=new Map();
 let atlas=typeof document!=='undefined'?document.createElement('canvas'):null;
 if(atlas)atlas.width=atlas.height=side;
 const ctx=atlas?.getContext('2d');
 let px=pad,py=pad,dh=0,texture,ink,led,bakery;
 function sign(l,f,label,x,y,z,w,h,opt){
   const {rotate=0,sub='',bg='',color='#264f42',weight=600,style='',size=1,track=0}=opt;
   const key=[label,sub,bg,color,style,Math.round(100*w/h),weight,size,track].join('|');
   let item=entries.get(key);
   if(!item){
    const width=Math.round(Math.min(520,Math.max(72,(opt.density||98)*w),Math.max(64,216*w/h))),height=Math.round(Math.max(32,Math.min(358,width*h/w)));
    item={x:0,y:0,w:width,h:height};entries.set(key,item);
    if(ctx)item.draw=(px,py)=>{
     ctx.save();ctx.translate(px,py);ctx.beginPath();ctx.rect(0,0,width,height);ctx.clip();
     if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,width,height)}
     const W=width,H=height;
     const txt=(str,u,v,fs,col,max=W*.974,font=CN,wt=weight)=>{
       ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=wt+' '+fs+'px '+font;ctx.fillText(str,u,v,max)
     };
     if(style==='bakery'){
      ctx.save();ctx.translate(W*.5,H*.5);ctx.scale(W/300,H/245);
      for(let f of [0,Math.PI]){
       ctx.save();ctx.rotate(f);
       ctx.strokeStyle='#ffab25';ctx.lineWidth=2;
       for(let j=0;j<4;j++){ctx.beginPath();ctx.arc(0,0,85+5*j,Math.PI*1.112,Math.PI*1.826);ctx.stroke()}
       for(let j=0;j<9;j++)for(let k of [-1,1]){
        let a=Math.PI*(1.131+j*.059),r=95+k*10;
        ctx.save();ctx.translate(r*Math.cos(a),r*Math.sin(a));ctx.rotate(a+Math.PI*.5-k*.81);
        ctx.beginPath();ctx.moveTo(-15,0);ctx.quadraticCurveTo(1,-10.4,15.7,.016);ctx.quadraticCurveTo(.51,10.4,-15,0);
        ctx.fillStyle=k>0?'#ffca21':'#ffad1b';ctx.fill();ctx.restore()
       }
       ctx.restore()
      }
      ctx.fillStyle='#253543';ctx.beginPath();ctx.roundRect(-114,-43,228,86,17);ctx.fill();
      for(let d of [-1,1]){ctx.beginPath();ctx.ellipse(109*d,0,18,28,0,0,Math.PI*2);ctx.fill()}
      ctx.restore();
      txt(label,W*.5,H*.431,H*.135,'#f5fbff',W*.659,CN,800);
      ctx.save();ctx.translate(W*.5,H*.597);ctx.transform(1,0,-.268,1,0,0);
      txt(sub,0,0,H*.159,'#f8faff',W*.676,'Georgia,serif','italic bold');
      ctx.restore()
     }else if(style==='service'){
      txt('SUSTech',W*.602,H*.066,W*.143,'#211f20',W*.696,'Arial,sans-serif',700);
      ctx.save();ctx.translate(W*.151,H*.066);ctx.scale(W*.103,W*.103);
      for(let i=0;i<6;i++){
       ctx.fillStyle=['#e56927','#ef8928','#efaa22','#eca11e','#e86424','#cd4227'][i];
       ctx.beginPath();ctx.moveTo(-.63+i*.087,-.51+i*.27);
       ctx.bezierCurveTo(-.24,-.71+i*.245,.43,-.45+i*.29,.87-i*.139,-.93+i*.308);
       ctx.bezierCurveTo(.737-i*.153,-.16+i*.242,-.136,-.32+i*.327,-.63+i*.087,-.29+i*.282);
       ctx.fill()
      }
      ctx.restore();
      const chars=Array.from(label);
      for(let i=0;i<chars.length;i++)txt(chars[i],W*.431,H*(.212+.709*i/(chars.length-1)),Math.min(H*.126,W*.452),color);
      if(sub){ctx.save();ctx.translate(W*.735,H*.564);ctx.rotate(Math.PI*.5);txt(sub,0,0,W*.12,color,H*.811,'Arial,sans-serif',500);ctx.restore()}
     }else if(style==='vertical'){
      txt('SUSTech',W*.585,H*.067,W*.158,'#211f20');ctx.fillStyle='#eb832b';ctx.beginPath();ctx.arc(W*.154,H*.064,W*.075,0,Math.PI*2);ctx.fill();
      const chars=Array.from(label);
      for(let i=0;i<chars.length;i++)txt(chars[i],W*.39,H*(.17+.75*i/(chars.length-1)),Math.min(H*.132,W*.503),color);
      if(sub){ctx.save();ctx.translate(W*.826,H*.531);ctx.rotate(Math.PI*.5);txt(sub,0,0,W*.154,color,H*.831,'Arial,sans-serif',500);ctx.restore()}
     }else if(style==='menu'){
       ctx.fillStyle='#ba763f';ctx.fillRect(0,0,W,H*.047);
       txt(label,W*.5,H*.22,H*.188,color);
       const list=sub.split('|');
       list.forEach((txt0,i)=>txt(txt0,W*.5,H*(.436+i*.511/Math.max(1,list.length-1)),Math.min(H*.135,H*.45/list.length),color,W*.85,CN,450));
     }else if(style==='club'){
       txt('Faculty',W*.455,H*.27,H*.41,color,W*.89,'Arial,sans-serif',600);
       txt('Club',W*.285,H*.735,H*.41,color,W*.56,'Arial,sans-serif',600);
     }else if(style==='screen'&&label==='教工餐厅'){
       ctx.fillStyle='#304849';ctx.fillRect(0,0,W,H);
       for(let j=0;j<8;j++){
        const x=W*(j+.5)/8,y=H*(.201+.318*Math.abs(Math.sin(j*1.43)));
        ctx.fillStyle=['#bf593d','#dda884','#d3ddaf','#699ea2'][j%4];
        ctx.beginPath();ctx.ellipse(x,y,.068*W,.34*H,-.54,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#e7e1d2';ctx.beginPath();ctx.ellipse(x,y,.049*W,.098*H,0,0,Math.PI*2);ctx.fill()
       }
       ctx.fillStyle='#57372d';ctx.fillRect(0,H*.661,W,H*.339);
       txt(sub,W*.5,H*.824,H*.151,'#fff6e7');
     }else if(style==='screen'){
       const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a7ac1');g.addColorStop(.84,'#bcdceb');g.addColorStop(1,'#536455');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
       for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(0,H);for(let j=0;j<=260;j++){const x=j/260;ctx.lineTo(W*x,H*(.72+.051*i+.039*Math.sin(x*13+2*i)+.069*Math.cos(x*8+3.4*i)+.01*Math.cos(x*77+5*i)))}ctx.lineTo(W,H);ctx.fillStyle=['#54899e','#345a65','#2f5e60','#1c3e40'][i];ctx.fill()}
       txt(label,W*.5,H*.436,H*.173,'#fff');txt(sub,W*.5,H*.608,H*.063,'#fff');
     }else{
       txt(label,W*.5,H*(sub?.351:.513),H*size*(sub?.566:.829),color,W*.97,opt.font||CN);
       if(sub)txt(sub,W*.5,H*.831,H*.236,color,W*.95,'Arial,sans-serif',500)
     }
     ctx.restore()
    }

   }
   const F=f.sub(x,y,z,rotate);
   l.signs.push({F,item,w,h})
 }
 function finish(layers){
  if(!ctx||!entries.size)return;
  for(let item of [...entries.values()].sort((a,b)=>b.h-a.h||b.w-a.w)){
   if(px+item.w+pad>=side){px=pad;py+=dh+pad*2;dh=0}
   if(py+item.h+pad>side)throw Error('教工片区标识图超过 '+side);
   item.x=px;item.y=py;item.draw(px,py);delete item.draw;
   px+=item.w+pad*2;dh=Math.max(dh,item.h)
  }
  texture=new T.CanvasTexture(atlas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
  ink=new T.MeshStandardMaterial({name:'公寓 · 标识字',roughness:.546,metalness:.066,map:texture,alphaTest:.32,emissive:0xffffff,emissiveMap:texture,emissiveIntensity:.19});
  led=ink.clone();led.name='公寓 · 发光字';
  bakery=ink.clone();bakery.name='公寓 · 麦香屋灯箱';
  for(let l of layers){
   if(!l.signs.length)continue;
   const p=[],uv=[],index=[];
   for(const {F,item,w,h} of l.signs){
     let k=p.length/3;index.push(k,k+1,k+2,k,k+2,k+3);
     for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      p.push(...F.at(w*a/2,h*b/2,0));
      uv.push((item.x+(a>0?item.w:0))/side,1-(item.y+(b<0?item.h:0))/side)
     }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);g.computeVertexNormals();g.computeBoundingSphere();
   const mesh=new T.Mesh(g,l.name.includes("麦香屋灯箱")?bakery:l.name.includes("立面")?led:ink);mesh.receiveShadow=true;mesh.name='楼名与标识';l.g.add(mesh);l.signs.length=0
  }
 }
 return {sign,finish,update(night){if(bakery)bakery.emissiveIntensity=1.56+night*.631;if(led)led.emissiveIntensity=.18+night*3.16;if(ink)ink.emissiveIntensity=.153+night*.191},dispose(){ink?.dispose();led?.dispose();bakery?.dispose();texture?.dispose()},used:()=>[(dh+py)/side,entries.size]}
}
