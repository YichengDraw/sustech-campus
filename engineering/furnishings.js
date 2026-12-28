import {PI,TAU,rand} from '../science/kit.js';
import {steel,ivory,mid} from './common.js';

const dark=0x252b32;
export function textiles(k){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d'),random=rand(384);
 g.fillStyle='#858176';g.fillRect(0,0,512,512);
 for(let stripe=0;stripe<12;stripe++){
   let z=0;
   while(z<512){
     let l=Math.floor(random()*121)+57;
     const p=Math.round(135+random()*81);
     g.fillStyle='rgb('+p+','+(p-2)+','+(p-8)+')';
     g.fillRect(Math.floor(stripe*512/12),z,44,l);
     for(let i=0;i<19;i++){
       let u=random()*42;
       g.fillStyle=random()<.55?'rgba(65,62,52,.26)':'rgba(254,250,234,.25)';
       g.fillRect(stripe*512/12+u,z,random()*3.1+.5,l)
     }
     z+=l
   }
 }
 const im=g.getImageData(0,0,512,512),pixels=im.data;
 for(let i=0;i<pixels.length;i+=4){
   const d=(random()+random()-1)*43;
   for(let j=0;j<3;j++)pixels[i+j]+=d
 }
 g.putImageData(im,0,0);
 const {T,mat,materials}=k,map=new T.CanvasTexture(c);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=6;map.colorSpace=T.SRGBColorSpace;
 mat.carpet.map=map;mat.carpet.userData.units=[2.47,2.47];
 mat.carpet.name='灰色拼接条毯';
 const ac=document.createElement('canvas');ac.width=512;ac.height=256;
 const pa=ac.getContext('2d');
 pa.fillStyle='#eeeae6';pa.fillRect(0,0,512,256);
 for(let i=0;i<32;i++){
   pa.fillStyle='#9f9993';pa.fillRect(i*16,0,2.3,256);
   pa.fillStyle='#fcfbf5';pa.fillRect(i*16+3,0,3.2,256);
   for(let j=0;j<12;j++){
     pa.fillStyle='rgba(129,113,84,.116)';pa.fillRect(i*16+3+random()*13,random()*256,.5+random(),61+random()*88)
   }
 }
 const acoustic=new T.CanvasTexture(ac);
 acoustic.colorSpace=T.SRGBColorSpace;acoustic.wrapS=acoustic.wrapT=T.RepeatWrapping;acoustic.anisotropy=8;
 const veneer=mat.acoustic=mat.auburn.clone();veneer.name='竖向微孔吸音板';veneer.map=acoustic;
 veneer.userData.units=[1.145,2.63];veneer.onBeforeCompile=mat.auburn.onBeforeCompile;
 veneer.customProgramCacheKey=()=> 'engineering_batten';
 const dispose=materials.dispose;
 materials.dispose=()=>{map.dispose();acoustic.dispose();dispose()};
}
export function seat(k,x,y,z,a=0,style='lecture',label='坐下听讲'){
 const c=Math.cos(a),s=Math.sin(a),meeting=style==='board',mesh=style==='mesh';
 const P=(dx,dy,dz)=>[x+dx*c-dz*s,y+dy,z+dx*s+dz*c];
 const chair=meeting?0x282726:mesh?0x344751:k.pick([0x6d7a86,0x727d89,0x6b7580,0x677587]);
 const back=meeting?.684:.55,wide=meeting?.535:.478;
 const b=(id,dx,h,d,w,t,l,col)=>k.shape(id,'box',P(dx,h,d),[w,t,l],col,-a);
 k.shape('fabric','cushion',P(0,.435,0),[wide,.105,.456],chair,-a);
 k.shape('fabric','cushion',P(0,.439+.5*back,.212),[wide,.082,back],chair,-a,PI*.5-.134);
 if(mesh){
    for(const q of [-1,1])b('seatBase',q*.203,.711,.244,.033,.424,.046,dark);
    b('seatBase',0,.887,.257,.448,.037,.048,dark);
    b('seatBase',0,.631,.235,.467,.054,.061,dark);
 }
 if(meeting){
   b('inside',0,1.008,.287,.113,.021,.012,0xc3b08a);
   b('fabric',0,.876,.178,.457,.014,.031,0x3b3735)
 }
 for(let d of [-1,1]){
   b('seatBase',d*wide*.52,.559,.123,.022,.255,.031,steel);
   b('seatBase',d*wide*.52,.592,-.136,.021,.178,.034,steel);
   b('seatBase',d*wide*.52,.671,-.008,.041,.031,.326,meeting?dark:steel)
 }
 b('seatBase',0,.243,0,.058,.324,.066,0x606264);
 b('seatBase',0,.357,0,.21,.076,.21,dark);
 const offset=k.rnd()*.55;
 for(let i=0;i<5;i++){
   const a=TAU*i/5+offset,c=Math.cos(a),s=Math.sin(a);
   k.shape('seatBase','box',[x+c*.121,y+.115,z-s*.121],[.243,.027,.039],mesh?dark:0xadb1b2,a,0,-.151);
   k.shape('seatBase','box',[x+c*.226,y+.052,z-s*.226],[.08,.084,.053],dark,a+.35)
 }
 k.floor('shadow',x-.492,z-.426,x+.492,z+.426,y+.006,0x201911,.984,.852,0,0);
 if(label)k.seat(x,y+.487,z,a,label)
}
export function dais(k,x,y,z,art){
 const {box,face,beam,axis}=k,col=0x69402f;
 const f=axis(x-.58,z+.217,x+.58,z+.217);
 // Walnut lectern's feet, tapered fluted front and writing ledge.
 box('panel',x,y+.071,z,.838,.142,.531,col);
 box('panel',x,y+.164,z,.735,.055,.429,0x744634);
 box('panel',x,y+.607,z,.576,.894,.414,col);
 for(let d of [-1,1]){
   const p=[x+d*.289,y+.19,z+.214],q=[x+d*.473,y+1.036,z+.238];
   const xx=[x+d*.289,y+.19,z-.214],zz=[x+d*.473,y+1.036,z-.238];
   if(d>0)face('panel',p,xx,zz,q,col);
   else face('panel',xx,p,q,zz,col)
 }
 const side=dir=>[[x-dir*.295,y+.18,z+dir*.213],[x+dir*.295,y+.18,z+dir*.213],[x+dir*.473,y+1.035,z+dir*.238],[x-dir*.473,y+1.035,z+dir*.238]];
 for(let d of [-1,1])face('panel',...side(d),0x87503c);
 box('panel',x,y+1.062,z,.98,.092,.537,col);
 box('panel',x,y+1.125,z+.24,1.118,.161,.071,0x83513e);
 for(let d of [-1,1])box('panel',x+d*.537,y+1.125,z,.041,.155,.5,col);
 // Original ring motif with university initials. No third-party crest image.
 const seal=art.medallion;
 if(seal)f.side('glyph',.332,.828,y+.421,y+.917,.035,0xffffff,seal);
 box('inside',x,y+1.125,z-.071,.369,.027,.232,dark);
 k.shape('inside','box',[x,y+1.235,z+.063],[.375,.242,.017],0x242628,0,.182);
 for(let dx of [-.34,.34]){
   beam('seatBase',[x+dx,y+1.11,z+.019],[x+dx,y+1.408,z-.022],.007,dark);
   beam('seatBase',[x+dx,y+1.408,z-.022],[x+dx*.63,y+1.45,z-.164],.009,dark);
   beam('seatBase',[x+dx*.63,y+1.45,z-.164],[x+dx*.5,y+1.463,z-.212],.017,0x141619)
 }
 k.collision(x,y+.582,z,.957,1.164,.527);
 k.interact([x,y+1.26,z-.163],'切换报告厅演示',art.next,2.33)
}
export function sound(k,f,u,y,d=.18,w=.36,h=.39){
 f.box('inside',u,y,d,w,h,.276,dark);
 f.box('seatBase',u,y,d+.137,w-.041,h-.043,.012,0x141516);
 f.box('inside',u,y-h*.39,d+.15,w*.102,.015,.007,0xd99248);
 f.box('trim',u,y+.023,d-.17,w*.38,h*.5,.18,0x494646)
}
export function acoustic(k,f,x0,x1,y,h,d=.106,base=0xdac7ad){
 if(x1-x0<.01)return;
 const count=Math.max(1,Math.round((x1-x0)/1.412)),step=(x1-x0)/count;
 f.box('inside',mid(x0,x1),y+h*.5,d,x1-x0,h,.024,0x4c4844);
 for(let i=0;i<count;i++){
   const x=x0+(i+.5)*step;
   f.box('acoustic',x,y+h*.5,d+.019,step-.019,h,.031,k.tint(base,.972+.071*k.rnd()));
 }
}
export function bottle(k,x,y,z,red=false){
 const c=red?0xcc3325:0x256a6f;
 k.shape('window','cyl1',[x,y+.087,z],[.033,.164,.033],0xcbdede);
 k.shape('window','cyl0.43',[x,y+.18,z],[.033,.035,.033],0xe4edf0);
 k.shape('inside','cyl1',[x,y+.2,z],[.017,.019,.017],c);
 k.shape('inside','cyl1',[x,y+.087,z],[.034,.056,.034],c);
 k.shape('inside','cyl1',[x,y+.103,z],[.0344,.006,.0344],0xf3f0db);
 k.floor('shadow',x-.109,z-.098,x+.109,z+.098,y+.002,0x281810,.218,.196,0,0)
}
export function pad(k,x,y,z,col=0x373e47,a=0){
 k.shape('inside','box',[x,y+.008,z],[.214,.014,.29],col,a);
 k.shape('inside','box',[x+.003,y+.017,z],[.205,.004,.284],0xf6f2e6,a);
 k.shape('inside','box',[x+.021,y+.025,z+.039],[.134,.008,.009],0x1d2c38,a-.15)
}
export function machine(k,x,y,z,a=0){
 const c=Math.cos(a),s=Math.sin(a);
 k.shape('trim','box',[x,y+.011,z],[.339,.02,.232],0xb2b6bc,a);
 k.shape('inside','box',[x,y+.023,z],[.299,.004,.135],dark,a);
 k.shape('trim','box',[x-s*.144,y+.125,z-c*.144],[.342,.247,.01],0x677277,a,-.26);
 k.shape('inside','box',[x-s*.137,y+.125,z-c*.137],[.332,.235,.008],0x172833,a,-.26);
 k.shape('inside','box',[x-s*.13,y+.125,z-c*.13],[.308,.205,.005],0x29506a,a,-.26)
}
export function indoorBromeliads(k,x,y,z,length,width,flowers=true){
 const {box,beam,rnd,pick,face}=k;
 const long=length>width,n=Math.round(Math.max(length,width)*3.43);
 box('panel',x,y+.233,z,length,.462,width,0x51392d);
 box('inside',x,y+.423,z,length+.033,.093,width+.036,0x372921);
 box('soil',x,y+.473,z,length-.056,.019,width-.052,0x28221d);
 k.collision(x,y+.321,z,length,.642,width);
 for(let i=0;i<n;i++){
   const u=x+(long?((i+.5)/n-.5)*length:(rnd()-.5)*length*.69),v=z+(long?(rnd()-.5)*width*.77:((i+.5)/n-.5)*width);
   const height=.254+rnd()*.253;
   for(let j=0;j<12;j++){
     const a=j*2.4+i*2.91,c=Math.cos(a),s=Math.sin(a),r=.098+rnd()*.172;
     const h=height*(1.17-r*2.53);
     const leaf=(t,yy,w,sn)=>[u+c*r*t-sn*w*s,y+.47+yy,v+s*r*t+sn*w*c];
     const b=[u,y+.452,v],p=[u+c*r*.458,y+.45+h*.872,v+s*r*.458];
     const q=leaf(.82,h*.83,.021,-1),f=leaf(.82,h*.83,.021,1),tip=leaf(1,h*.716,.002,1);
     const col=pick([0x3c722c,0x214b2d,0x436537,0x4e772c]);
     face('bloom',b,leaf(.54,h*.811,.031,-1),q,p,col);
     face('bloom',p,f,leaf(.54,h*.811,.031,1),b,k.tint(col,1.32));
     face('bloom',q,tip,f,p,col)
   }
   if(flowers&&i%2===1){
      beam('bloom',[u,y+.487,v],[u,y+.487+height,v],.014,0x586e35);
      for(let j=0;j<13;j++){
        const d=j*2.41,c=Math.cos(d),s=Math.sin(d),u0=u+c*.021,u1=u+c*.131,v0=v+s*.021,v1=v+s*.131;
        const b=y+.291+height+j*.009;
        const col=pick([0xd52e21,0xb92522,0xd44426,0xa62417]);
        face('bloom',[u,b,v],[u0-s*.022,b+.061,v0+c*.022],[u1,b+.106,v1],[u0+s*.022,b+.061,v0-c*.022],col)
      }
   }
 }
}
