import {rng} from '../../src/base.js';
const PI=Math.PI,TAU=PI*2, {cos,sin,pow,abs}=Math;
const TA=2.399963229728653;
const radiate=(x,y,z,a,r)=>[x+r*cos(a),y,z+r*sin(a)];
const tile=(n,u,v)=>[((n%2)+.027+u*.946)*.5,((n>>1)+.027+v*.946)*.5];

class Form {
  constructor(T,level,seed){
    this.T=T;this.level=level;this.r=rng(seed);
    this.hi=level===0;this.low=level===2;
    this.p=[];this.c=[];this.i=[];this.f=[];this.uv=[];this.colors=new Map();
    this.fold=[];this.hinge=[0,0,0];
  }
  v(x,y,z,color,shade,u=.75,v=.75,sway=0,bob=0){
    let col=this.colors.get(color);
    if(!col){col=new this.T.Color(color);this.colors.set(color,col)}
    this.p.push(x,y,z);this.c.push(col.r*shade,col.g*shade,col.b*shade);
    this.f.push(sway,bob);this.uv.push(u,v);this.fold.push(...this.hinge);return this.p.length/3-1;
  }
  // Parameterised curved surface, j along the plant and i across a blade.
  patch(rows,cols,point){
    let base=this.p.length/3;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      point(j/rows,i/cols);
      if(i*j){
        const n=base+j*(cols+1)+i, m=n-cols-1;
        this.i.push(m-1,n-1,m, m,n-1,n);
      }
    }
  }
  // A hollow stalk (or seed head), with a pair of tapered end sections.
  stalk(a,b,r,R,col,shade=1,sw=.034,tube=4){
    const f=this;
    if(this.low||tube<=2){
      const [x,y,z]=a,[u,v,w]=b;
      const i=this.v(x-r,y,z-r*.5,col,.62*shade,.3,.71,sw*Math.max(y,0)**2);
      this.v(x+r,y,z+r*.5,col,.62*shade,.36,.71,sw*Math.max(y,0)**2);
      this.v(u-R,v,w-R*.5,col,shade,.3,.76,sw*v*v);
      this.v(u+R,v,w+R*.5,col,shade,.36,.76,sw*v*v);
      this.i.push(i,i+2,i+1,i+1,i+2,i+3);return;
    }
    this.patch(1,tube,(t,s)=>{
      const [x,y,z]=t?b:a,rr=t?R:r,q=TAU*s;
      f.v(x+rr*cos(q),y,z+rr*sin(q),col,shade*(.68+.32*t),.33,.73,sw*Math.max(y,0)**2);
    });
  }
  // A longitudinal blade with a bowed midrib and recurved outer margin.
  blade(origin,a,run,rise,width,droop,col,options={}){
    const {bend=0,twist=.1,shade=1,sw=.034,tissue=1,profile=.72,mid=.19,end=.016,
           root=.045,roll=.31,rows=this.hi?5:this.low?1:2,cols=this.hi?2:1,skew=0,bob=0}=options;
    const [x,y,z]=origin,ca=cos(a),sa=sin(a);
    this.patch(rows,cols,(t,s)=>{
      let side=s*2-1;
      const h=rows===1?(t?end:1):root*(1-t)+end*t+pow(Math.max(0,sin(PI*pow(t,1+skew))),profile);
      const rr=run*t,across=bend*sin(t*PI),dx=side*width*h*.5,dA=twist*t;
      const py=y+rise*t-droop*t*t+dx*(dA+side*roll);
      const px=x+rr*ca-(across+dx)*sa,pz=z+rr*sa+(across+dx)*ca;
      const k=rows===1?.81+.19*t:.61+.41*t+mid*sin(PI*t)-abs(side)*.038;
      this.v(px,py,pz,col,k*shade,...tile(tissue,s,1-t),sw*pow(Math.max(py,0),1.72),bob);
    });
  }
  finish(){
    const T=this.T,g=new T.BufferGeometry();
    for(let [name,arr,size] of [['position',this.p,3],['color',this.c,3],['flex',this.f,2],['uv',this.uv,2]])
      g.setAttribute(name,new T.Float32BufferAttribute(arr,size));
    g.setAttribute('corolla',new T.Int8BufferAttribute(this.fold,3,true));
    g.setIndex(this.i);g.computeVertexNormals();g.computeBoundingSphere();return g;
  }
}

// The petiole enters at the sinus and curves under the patch. The thin distal
// part is softer and lighter near the surface. Keep it below the blade.
function petiole(f,flower=false){
 const L=flower?.497:.428,n=flower?8:6;
 const col=flower?0x907342:0x96734b;
 let prev;
 for(let i=0;i<=n;i++){
   let t=i/n,reach=flower?.193:.282;
   let ph=.914+1.48*t,rad=reach*t*(.13+.87*t);
   const v=[rad*cos(ph),.0004-L*t+.067*sin(t*PI),rad*sin(ph)],r=(flower?.0049:.0034)*(1-.29*t);
   if(prev)f.stalk(v,prev,r,r+.00014,col,.95-.32*t,0,5);
   prev=v
 }
}
function pad(f,dry=false){
  // Keep four close rings for the translucent rim which turns into the water.
  const rings=[0,.16,.321,.496,.66,.784,.878,.938,.974,.992,1];
  const n=f.hi?176:f.low?12:32,m=f.hi?rings.length-1:1;
  const col=dry?0x777f34:0x4f812d;
  // Negative values of the petal channel select the floating-leaf surface.
  f.hinge=[0,0,dry?-127:-63];
  const centre=f.v(0,-.001,0,col,.88,...tile(0,.5,.5),.004,1);
  for(let j=1;j<=m;j++)for(let i=0;i<=n;i++){
    const r=m===1?1:rings[j];
    const t=i/n,gap=.029+r*.073,a=gap+t*(TAU-2*gap);
    let scallop=.982+.016*cos(6*a)+.011*cos(a*13)+.024*sin(a*3)+.009*sin(a*20);
    if(dry)scallop*=.967+.059*sin(a*13.6)+.029*sin(a*23);
    if(dry&&abs(t-.61)<.027)scallop*=1-.32*(.5+.5*cos(PI*(t-.61)/.027));
    const d=r*.168*(j===m&&f.hi?.9983:1)*scallop;
    const x=cos(a)*d,z=sin(a)*d;
    let y=.0022*r*r*(.38+sin(6*a)+.42*cos(3*a))+.00068*pow(r,4);
    if(f.hi){
      const edge=r**5;
      // Shallow radial ribs and the irregular lip of a mature floating leaf.
      const rib=pow(.5+.5*cos(14*a+sin(3*a)*.48+.21*cos(19*r)),7);
      const fold=.38*sin(a*26+sin(17*r))+.41*cos(a*37)-.25*cos(21*a+r*8);
      y+=.00033*r*rib+edge*(.00063*fold+.0003*sin(17*a));
      if(j===m-1)y-=.00034;
      if(j===m)y-=.0021;
    }
    if(dry)y+=.013*pow(r,3)*(.86+cos(a*5.3));
    const shade=(.959+.055*sin(a*4+.3)+.061*sin(a*7)+r*.041)*(j===m&&f.hi?.73:1.015);
    const ix=f.v(x,y,z,j===m&&f.hi?0x623925:j===m-1&&dry?0x865030:col,shade,...tile(0,.5+x*2.81,.5+z*2.81),.0045,1);
    if(i){
      if(j===1)f.i.push(centre,ix,ix-1);
      else f.i.push(ix-n-2,ix,ix-1,ix-n-2,ix-n-1,ix);
    }
  }
  f.hinge=[0,0,0];
  if(f.hi)petiole(f);
}
function lily(f){
  if(f.hi)petiole(f,true);else if(!f.low)f.stalk([.134,-.36,-.092],[0,.013,0],.0043,.0052,0x92743f,.96,0,4);
  const rings=f.hi?[[6,.077,.021,.029,.029,0xe8e5c6],[8,.068,.029,.009,.032,0xf6f3e1],
    [9,.049,.048,.0045,.029,0xfffdf1],[7,.031,.052,-.004,.021,0xfff9dc]]:
    f.low?[[6,.071,.045,.01,.063,0xfffef1]]:[[7,.075,.031,.02,.042,0xfffef3],[7,.054,.047,.005,.036,0xffffec]];
  for(let k=0;k<rings.length;k++){
    const [num,rad,h,drop,w,color]=rings[k];
    for(let i=0;i<num;i++){
      const a=i*TAU/num+k*1.68+f.r()*.126;
      const origin=radiate(0,.007+.0016*k,0,a,.0069+k*.0013);
      // The hinge encodes the petal's radial direction and elevation change.
      const turn=f.hi?[1.496,1.196,.754,.428][k]:k?.68:1.22;
      f.hinge=[Math.round(127*cos(a)),Math.round(127*sin(a)),Math.round(82*turn)];
      f.blade(origin,a,rad*(.85+.23*f.r()),h*(.79+f.r()*.34),w,drop,color,
       {tissue:3,bob:1,sw:.006,rows:f.hi?9:f.low?1:2,cols:f.hi?6:1,twist:(f.r()-.5)*.49,
        shade:.94+f.r()*.22,roll:.341,root:.24,profile:.64,skew:.14,mid:.111,bend:f.r()*.006-.003});
    }
  }
  if(f.hi){
    for(let i=0;i<4;i++){
      const a=i*PI*.5+.39;
      f.hinge=[Math.round(127*cos(a)),Math.round(127*sin(a)),116];
      f.blade(radiate(0,.006,0,a,.006),a,.052,.015,.022,.018,0xb1b569,
        {tissue:3,sw:.006,bob:1,rows:5,cols:2,roll:.17,twist:.04,root:.41,profile:.81});
    }
  }
  f.hinge=[0,0,0];
  const n=f.hi?52:f.low?3:11;
  if(f.hi)f.patch(2,12,(t,s)=>{
    const r=.011*(1-.99*t);
    f.v(r*cos(TAU*s),.019+.015*t,r*sin(TAU*s),0xffc43c,1.42,.88,.79,0,1);
  });
  for(let i=0;i<n;i++){
    const r=Math.sqrt((i+.4)/n)*.0178,a=i*TA;
    f.blade(radiate(0,.023,0,a,r*.55),a,r*.67,.023+f.r()*.016,
      f.hi?.0058:f.low?.015:.012,.0035,i%3?0xf8ab04:0xffcd25,
      {tissue:3,sw:.006,bob:1,rows:f.hi?3:1,cols:1,shade:1.39,root:.57,end:.24});
  }
}
function litter(f){
  f.blade([-.068,.002,0],0,.132,.028,.024,.025,0x98622d,
    {tissue:1,sw:.043,bob:1,rows:f.hi?6:2,cols:f.hi?2:1,twist:.3,roll:.59});
}
function fringe(f){
  const n=f.hi?26:f.low?6:12,r=f.r;
  for(let j=0;j<n;j++){
    const green=[0x69853c,0x829c42,0x749e51,0xa0ae58,0x658433,0xa69052][j%6];
    const a=(r()-.5)*2.74,dx=(r()-.5)*.081,dz=.32*(r()-.5);
    const h=.063+.24*r();
    const len=.074+r()*.17;
    f.blade([dx,.005,dz],a,len,h,(f.hi?.015:f.low?.094:.037)*(.71+.56*r()),
      h*(j%4?.61+r()*1.71:r()*.42),green,
      {sw:.084,tissue:2,root:.73,shade:.88+r()*.41,
        bend:(r()-.5)*.104,rows:f.hi?5:f.low?1:2,cols:1});
  }
}
function grass(f,bulrush){
  const blades=bulrush?11:14, n=f.hi?blades:f.low?4:7;
  for(let i=0;i<n;i++){
    const a=i*TA;
    let len=(bulrush?.74:.38)*(.67+f.r()*.8),reach=(bulrush?.36:.22)*(.48+.73*f.r());
    f.blade(radiate(0,-.08,0,a,f.r()*.105),a,reach,len*1.46,(f.hi?.015:f.low?.071:.028)*(1+f.r()*.52),
      len*(.42+f.r()*.61),i%5===1?0x7fa441:i%5===2?0x9bbf48:i%9===6?0xb7a064:0x618e34,
      {sw:bulrush?.043:.089,profile:.69,tissue:2,root:.69,shade:.78+f.r()*.57,
       bend:.078*(f.r()-.5),rows:f.hi?5:f.low?1:3,cols:1});
  }
  if(bulrush){
    const n=f.hi?2:1;
    for(let i=0;i<n;i++){
      const y=i?.77:1.08,x=i?.105:-.04,z=i?-.034:.071;
      const h=.194-.024*i,dy=.013*i, u=x+dy;
      f.stalk([i*.031,-.136,0],[x,y,z],.0064,.0037,0x9aac54,.91,.041,f.hi?4:2);
      f.stalk([x,y,z],[u,y+h,z],f.low?.032:.0156,f.low?.029:.0145,i?0xbf7d3d:0x99531f,1,.041,f.hi?9:4);
      if(!f.low){
        f.stalk([u,y+h,z],[u,y+h+.012,z],.0144,.0054,0xa86332,.94,.041,f.hi?9:3);
        f.stalk([u,y+h,z],[u,y+h+.151,z],.0032,.0018,0xc9ae71,.93,.041,f.hi?3:2);
      }
    }
  }else if(!f.low){
    const a=.43, p=[.046,.452,.082];
    f.stalk([0,-.03,0],p,.0025,.0023,0xaab36b,.89,.068,2);
    for(let j=0;j<(f.hi?9:3);j++)
      f.blade([p[0],p[1]+j*.009,p[2]],a+j*TA,.024,.081,.006,.022,0xc4bd75,
        {sw:.068,tissue:2,rows:1,cols:1,end:.08});
  }
}

function penny(f) {
  const count=f.hi?26:f.low?6:16;
  for(let k=0;k<count;k++){
    const p=TA*k, d=.216*Math.sqrt((k+.1)/count),h=.065+f.r()*.103, r=(f.hi?.031:f.low?.066:.044)+f.r()*.028;
    const [x,y,z]=radiate(0,h,0,p,d),tilt=f.r()*.78-.49,n=f.hi?16:f.low?5:8;
    if(f.hi)f.stalk([x*.74,-.068,z*.74],[x,y,z],.0012,.001,0x679334,.87,.081,2);
    const shade=.71+f.r()*.51, col=k%4===0?0x91b635:0x6caa35;
    let mid=f.v(x,y,z,col,shade*.92,...tile(0,.5,.5),.0018);
    for(let i=0;i<=n;i++){
      const a=TAU*i/n,a0=r*(i%2?.94:1),dx=a0*cos(a),dz=a0*sin(a);
      let j=f.v(x+dx,y+.009+tilt*dx,z+dz,col,shade*(1.07+sin(a*3)*.11),
        ...tile(0,.5+.44*cos(a),.5+.44*sin(a)),.0022);
      if(i)f.i.push(mid,j,j-1);
    }
  }
}
function umbrella(f){
  const stems=f.low?2:4;
  for(let i=0;i<stems;i++){
    const a=i*TA,h=[1.34,.86,1.12,1][i],reach=.06+i*.056;
    const p=radiate(0,h,0,a,reach);
    f.stalk([p[0]*.52,-.1,p[2]*.52],p,.0073,.0052,0x94ab47,1.15,.037,f.hi?4:2);
    const count=f.hi?15:f.low?5:9;
    for(let k=0;k<count;k++){
      const angle=a+k*TA,d=.139+.133*f.r();
      f.blade(p,angle,d,.058+f.r()*.102,(f.hi?.021:f.low?.068:.035),.142+f.r()*.164,
       k%4===3?0x9fbd51:0x75aa3e,{tissue:2,sw:.037,root:.64,rows:f.hi?5:f.low?1:2,cols:1,profile:.71,
        bend:(f.r()-.5)*.042,shade:.9+.28*f.r()});
      if(f.hi&&k%2){
        const bud=radiate(p[0],h+.054,p[2],angle,d*.37);
        f.stalk(p,bud,.0014,.0013,0xc7b971,.89,.037,2);
        for(let t=0;t<5;t++)f.blade(bud,t*TA,.013,.015,.004,.005,t%2?0xb2a35a:0xcfc081,
          {tissue:2,sw:.037,rows:1,cols:1});
      }
    }
  }
}
function cannaFlowers(f,tip){
  const count=f.hi?6:f.low?2:4;
  for(let i=0;i<count;i++){
    const h=tip[1]+i/count*.124,a=i*TA;
    const at=radiate(tip[0],h,tip[2],a,.03+.031*(1-i/count));
    if(!f.low)f.stalk([tip[0],h-.08,tip[2]],at,.006,.0031,0x953b18,.95,.034,f.hi?4:2);
    for(let j=0;j<(f.hi?6:f.low?2:4);j++){
      const b=a+TA*j;
      f.blade(at,b,.028+.036*f.r(),.058+.059*f.r(),(f.hi?.042:f.low?.087:.061),
        .008+.051*f.r(),[0xf33322,0xcf211d,0xfd412a,0xfe5530,0xd81c15,0xf0441c][j],
        {tissue:3,shade:1.26+f.r()*.3,rows:f.hi?4:f.low?1:2,cols:f.hi?2:1,
          twist:f.r()-.55,roll:.45,profile:.57,bend:(f.r()-.5)*.061});
    }
    if(f.hi)for(let j=0;j<3;j++)
      f.blade(at,a+j*.71,.026,.069,.004,.012,j?0xffae27:0xffdb48,
        {rows:2,cols:1,shade:1.39,tissue:3});
  }
}
function pickerelFlowers(f,tip) {
  const [x,y,z]=tip;
  f.stalk(tip,[x+.018,y+.161,z],f.low?.027:.015,.005,0x7c73be,1.36,.034,f.hi?5:3);
  if(f.low)return;
  const m=f.hi?28:10;
  for(let j=0;j<m;j++){
    const t=j/m,a=j*TA;
    const origin=radiate(x+.018*t,y+.15*t,z,a,.009);
    const b=1-t*.44;
    for(let l=0;l<(f.hi?3:1);l++){
      f.blade(origin,a+(l-1)*.59,.019*b,.021+.01*l,.023*b,.007,
        l===1?0x8f83ec:j%2?0xa49be8:0x6b5bce,
        {tissue:3,rows:f.hi?2:1,cols:1,shade:1.44,twist:(l-1)*.6});
    }
    if(f.hi)f.blade(origin,a,.022*b,.018,.005,.003,0xffd45a,{rows:1,cols:1,shade:1.5});
  }
}
function thaliaFlowers(f,tip){
  const [x,y,z]=tip;
  const n=f.low?2:f.hi?6:4;
  for(let i=0;i<n;i++){
    const a=i*TA*.76,r=.182-f.r()*.073;
    let prev=tip;
    const steps=f.hi?7:f.low?1:4;
    for(let j=0;j<steps;j++){
      const t=(j+1)/steps;
      const next=radiate(x,y+(.24*t-.18*t*t)*(1+i*.21),z,a,r*t);
      f.stalk(prev,next,.0036,.0031,0xba9956,1,.032,2);
      if(t>.34){
        for(let l=0;l<(f.hi?4:2);l++)
          f.blade(next,a+l*TA,.009+f.r()*.012,.008,f.low?.033:.012,.029,l===2?0x854b84:0x9a77ac,
            {tissue:3,rows:f.hi?2:1,cols:1,end:.19,shade:1.21});
      }
      prev=next;
    }
  }
}
function broad(f,kind){
  const canna=kind==='canna',pickerel=kind==='pickerel';
  const h=canna?1.08:pickerel?.72:1.4;
  const stems=f.hi&&pickerel?2:1;
  const n=f.hi?10:f.low?4:7;
  const palette=canna?[0x798f32,0x8bbd4d,0xa1cc51]:pickerel?[0x43802d,0x659e37,0x81ae41]:[0x46753e,0x619644,0x629951];
  for(let i=0;i<n;i++){
    const a=TA*i,t=i/n,r=(.17+f.r()*.24)*(1-.30*t);
    const origin=radiate(0,-.074,0,a,.021+f.r()*.078);
    const base=canna?[.05*t,.02+.73*t,0]:radiate(0,(.11+t*.28)*h,0,a,.07+.11*f.r());
    if(!canna)f.stalk(origin,base,.0056,.0044,0x548333,1,.034,f.hi?3:2);
    const run=r*(canna?1:pickerel?.55:.87);
    f.blade(base,a,run,(canna?.54:pickerel?.33:.61)*(.76+f.r()*.51),
      (canna?.19:pickerel?.129:.191)*(f.low?1.4:.87+f.r()*.31),(.17-.11*t)*(pickerel?.61:1),
      palette[i%3],{root:.153,bend:f.r()*.086-.043,roll:.29,mid:.28,
        skew:pickerel?-.31:.086,twist:(f.r()-.5)*.6,profile:canna?.86:.69,
        rows:f.hi?6:f.low?1:3,cols:f.hi?4:1,shade:.95+.31*f.r()});
  }
  for(let i=0;i<stems;i++){
    const tip=i?[.126,h*.83,-.084]:[.067,h,0];
    f.stalk([0,-.102,0],tip,canna?.021:.007,canna?.009:.004,canna?0x6e8731:0x6f9043,.89,.034,f.hi?6:2);
    if(canna)cannaFlowers(f,tip);
    else if(pickerel)pickerelFlowers(f,tip);
    else thaliaFlowers(f,tip);
  }
}
export function plantGeometry(T,kind,level){
  const f=new Form(T,level,781+kind.length);
  switch(kind){
    case 'pad':case 'fading':pad(f,kind==='fading');break;
    case 'litter':litter(f);break;
    case 'bloom':lily(f);break;
    case 'bank':fringe(f);break;
    case 'sedge':case 'cattail':grass(f,kind==='cattail');break;
    case 'penny':penny(f);break;
    case 'umbrella':umbrella(f);break;
    default:broad(f,kind);
  }
  return f.finish();
}
