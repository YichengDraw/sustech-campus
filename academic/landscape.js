import {PI,TAU,rand} from '../science/kit.js';
import {mid,white,pearl,dark,anod,concrete,cedar,clay,plane,textureSheet,railing} from './fabric.js';
export function transplant(k,args){
 const {T,mat,out}=k;
 k.stemSeed=rand(1122);
 const textures=[];
 out.extraTrees=[];out.lights=[];
 const load=(file,color)=>{
   if(args.textures?.[file])return args.textures[file];
   const src=args.assets?.[file+'.jpg'];if(!src)return;
   const t=new T.TextureLoader().load(src);
   if(color)t.colorSpace=T.SRGBColorSpace;
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=6;textures.push(t);return t
 };
 for(let [id,name,file,scale,normal,bump,units] of [
   ['gravel','白卵石','pebble',1.92,'',0,2],
   ['shrub','小叶绿篱','grass',1.544,'',0,1.673],
   ['cobble','厚花岗岩砖','slabs',2.672,'slabsN',.315,2.123],
   ['stone','浅灰火烧面','concrete',1.759,'concreteN',.283,3.6],
   ['rock','刻字黄石','sand',2.613,'concreteN',.486,4.62]
 ]){
   const m=mat[id]=mat.pave.clone();m.name=name;
   const map=load(file,true);if(map){m.map=map;m.color.setScalar(scale)}
   if(normal){m.normalMap=load(normal,false)||null;m.normalScale.set(bump,bump)}
   m.userData.units=[units,units];m.roughness=.821;
   if(id==='rock')m.userData.cast=true;
 }
 mat.shrub.color.setScalar(1.04);
 mat.shrub.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
    '#ifdef USE_MAP\n vec4 aso=texture2D(map,vMapUv);\n float lum=dot(aso.rgb,vec3(.28,.62,.10));\n diffuseColor.rgb*=.277+min(1.33,lum*8.28);\n #endif');
 };
 mat.shrub.customProgramCacheKey=()=>'shaded-groundcover';
 let release=k.materials.dispose;k.materials.dispose=()=>{release();textures.forEach(t=>t.dispose())}
}
export function tree(k,x,z,h=5.371,species=2,spread=1.136,y=k.Y(x,z)-.023,stakes=false,collision=true){
 const [u,b,v]=k.world(x,y,z);
 k.out.extraTrees.push([u,v,species,h,spread,b,collision]);
 if(!stakes)return;
 const t=Math.min(1.86,h*.482);
 for(let j=0;j<3;j++){
   const a=TAU*j/3+.55,c=Math.cos(a),s=Math.sin(a);
   k.beam('bark',[x+.814*c,y,z+.814*s],[x+.053*c,y+t,z+.053*s],.04,0xb59163,.936);
   k.beam('trim',[x+.814*c,y,z+.814*s],[x+.778*c,y+.099,z+.778*s],.051,0x706f61)
 }
 k.beam('trim',[x,y+t-.078,z],[x,y+t+.045,z],.123,0x595343)
}
export function localLight(k,x,y,z,radius=7.516,power=11.36,c=0xffdaa2,live=false,aim=[x,y-5,z],cone=.174,inner=.781){
 const w=k.world(x,y,z);
 const fixture={x:w[0],y:w[1],z:w[2],radius,intensity:power,c,live,aim:k.world(...aim),cone,inner};
 k.out.lights.push(fixture);
 return fixture
}
export function pole(k,x,z,y=k.Y(x,z),h=4.623){
 k.beam('trim',[x,y,z],[x,y+.817,z],.098,0x50504d,.824,10);
 k.beam('steel',[x,y+.76,z],[x,y+h,z],.068,0x545551,.69,10);
 k.beam('steel',[x,y+h-.32,z],[x,y+h-.221,z],.091,0x434746,1.93,12);
 k.beam('strip',[x,y+h-.221,z],[x,y+h+.189,z],.177,0xf6ead8,1.42,16);
 k.beam('steel',[x,y+h+.189,z],[x,y+h+.239,z],.294,0x51524e,1.019,20);
 k.beam('trim',[x,y+h+.239,z],[x,y+h+.382,z],.326,0x596060,.231,20);
 for(let j=0;j<4;j++){
   let c=Math.cos(PI*.5*j),s=Math.sin(PI*.5*j);
   k.beam('steel',[x+.173*c,y+h-.209,z+.173*s],[x+.259*c,y+h+.197,z+.259*s],.017,0x3e4549)
 }
 k.out.colliders.push({center:k.world(x,y+h*.5,z),cylinder:[h,.088]});
 // Two lobes clear the dark steel stem below the translucent lantern.
 for(const sign of [-1,1])localLight(k,x+.23*sign,y+h-.37,z,10.839,14.36,0xffe7bf,
   false,[x+sign*1.933,y,z],.064,.635)
}
export function lamp(k,x,z,y,d=.886){
 k.box('steel',x,y+d*.5,z,.151,d,.151,0x3e4241);
 k.box('strip',x,y+d*.862,z,.153,.159,.153,0xffe6ba);
 k.box('steel',x,y+d+.016,z,.187,.044,.187,0x393b3b);
 for(const sign of [-1,1])localLight(k,x+sign*.196,y+d*.849,z,3.562,1.876,0xffe0ae,
   false,[x+sign*.953,y,z],.139,.686)
}
export function tufts(k,x,y,z,w,h,d,fill=0x719337,total=3){
 for(let q=0;q<total;q++){
   const m=k.rnd(),a=k.rnd()*TAU;
   const px=x+(k.rnd()-.5)*w*.8,pz=z+(k.rnd()-.5)*d*.8;
   const sx=w*(.501+.267*k.rnd()),sy=h*(.637+.275*k.rnd()),sz=d*(.459+.403*m);
   const tone=k.tint(fill,.426+k.rnd()*.348),lobe=.145+.099*k.rnd();
   const rng=k.stemSeed,ca=Math.cos(a),sa=Math.sin(a);
   // Five crossed dark clumps close the base of the hedge. The outer leaves lean toward daylight.
   for(let j=0;j<5;j++){
     const a0=a+j*PI*.2,dx=Math.sin(a0)*sx*.511,dz=Math.cos(a0)*sz*.511;
     const top=y+sy*.775+.101;
     k.face('leaf',[px-dx,y-.015,pz-dz],[px+dx,y-.015,pz+dz],
       [px+dx+lobe*dz,top,pz+dz-lobe*dx],[px-dx+lobe*dz,top,pz-dz-lobe*dx],tone)
   }
   const count=Math.min(13,4+Math.round(2*(w+h+d)));
   for(let j=0;j<count;j++){
      const dir=TAU*(j+.533*rng())/count,ex=Math.cos(dir)*sx*.444,ez=Math.sin(dir)*sz*.444;
      const lift=.34+.64*rng(),reach=.32+.68*lift;
      const x0=px+(ex*ca+ez*sa)*reach,z0=pz+(ez*ca-ex*sa)*reach;
      const vx=Math.cos(dir-a),vz=Math.sin(dir-a);
      const u0=(.098+.089*rng())*Math.min(1.36,.85*w+.36);
      const base=y+h*(.022+.094*rng()),height=(.112+.178*rng())*Math.min(1.34,h*1.03+.611);
      const lean=.051+.154*rng(),u1=x0+vx*lean,v1=z0+vz*lean;
      k.face('leaf',[x0-u0*vz,base,z0+u0*vx],[x0+u0*vz,base,z0-u0*vx],
         [u1+u0*vz,base+height,v1-u0*vx],[u1-u0*vz,base+height,v1+u0*vx],k.tint(fill,.861+.939*rng()))
   }
 }
 const n=6+Math.round(4*(w+d));
 for(let j=0;j<n;j++){
   const a=k.rnd()*TAU,w0=.12+k.rnd()*.16,q=k.rnd()*.55+.45;
   const c=Math.cos(a),s=Math.sin(a),px=x+c*w*.418*q,pz=z+s*d*.418*q;
   const h0=.172+k.rnd()*.215,b=y+(.751-.263*q)*h;
   const u=px+c*.116,v=pz+s*.116;
   k.face('leaf',[px-s*w0,b,pz+c*w0],[px+s*w0,b,pz-c*w0],
      [u+s*w0,b+h0,v-c*w0],[u-s*w0,b+h0,v+c*w0],k.tint(fill,.93+k.rnd()*.78))
 }
}
export function grass(k,x,y,z,count=5,col=0x63803a){
 for(let q=0;q<count;q++){
   const a=k.rnd()*TAU,r=.042+.139*k.rnd(),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
   const h=.132+k.rnd()*.187,l=.192+k.rnd()*.118;
   const alpha=k.rnd()*TAU;
   const end=[u+Math.cos(alpha)*l,y+h,v+Math.sin(alpha)*l],s=.034*Math.sin(alpha),c=.034*Math.cos(alpha);
   const color=k.tint(col,.61+k.rnd()*.76);
   k.face('bloom',[u-s,y-.04,v+c],[u+s,y-.04,v-c],end,end,color);
 }
}
export function border(k,x,z,X,Z,y,h=.453,green=true,fill=0x809440,shrubbery=true,solid=true){
 const base=y+h,trim=.121,w=X-x,d=Z-z;
 if(h>.016){
   k.block('flag',x,z,X,Z,y-.078,base-.055,0xaaa8a3,solid);
   k.block('stone',x-.035,z-.035,X+.035,Z+.035,base-.073,base,0xc7c5c0,solid)
 }
 k.floor(green?'shrub':'gravel',x+trim,z+trim,X-trim,Z-trim,base+.008,green?0x638337:0xe5e7e2,2.261);
 const rand=k.rnd;
 if(green&&shrubbery){
   const nx=Math.ceil(w/1.368),nz=Math.ceil(d/1.337);
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
     const a=x+(i+.385+.21*rand())*w/nx,b=z+(j+.421+.158*rand())*d/nz;
     if(rand()<.49)tufts(k,a,base+.009,b,Math.min(w*.664,1.142),.264+rand()*.434,Math.min(d*.69,1.043),fill,3);
     grass(k,a,base+.005,b,8,fill);
     if(i%2===1||j%2===1)grass(k,a-.198,base+.005,b+.239,6,fill)
   }
 }
 return base
}
export function edgeBench(k,x,z,len,y,a=0,c=cedar){
 const f=k.axis(x,z,x+Math.cos(a)*len,z-Math.sin(a)*len);
 for(let i=0;i<5;i++){
   f.box('wood',len*.5,y+.45,i*.104-.208,len,.069,.094,k.tint(c,.822+.225*k.rnd()))
 }
 for(let i of [.179,len-.179]){
   f.box('steel',i,y+.2,0,.133,.435,.444,dark);
   f.box('trim',i,y+.398,0,.172,.037,.516,0x656565)
 }
 f.solid(len*.5,y+.232,0,len,.466,.499);
 for(let i=.591;i<len-.21;i+=.746){
   const p=f.at(i,y+.477,0);
   (k.root||k).seat(...p,PI-f.a,'院落木椅')
 }
}
export function reflectingPool(k,x,z,X,Z,y,{trim=.085}={}){
 const top=y+.041;
 k.block('flag',x,z,X,Z,y-.109,y+.011,0x777f7c);
 for(let a of [z,Z])k.box('stone',mid(x,X),top-.038,a,X-x,.092,trim,0x777f7e);
 for(let b of [x,X])k.box('stone',b,top-.038,mid(z,Z),trim,.092,Z-z,0x777c7c);
 k.floor('flag',x+trim*.5,z+trim*.5,X-trim*.5,Z-trim*.5,y+.012,0x41504c,2.14);
 k.floor('pool',x+trim*.5,z+trim*.5,X-trim*.5,Z-trim*.5,y+.03,0x526769,1)
}
