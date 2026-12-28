// All dimensions here are metres. The beak points along +X. The origin is at
// the waterline. A bird has a continuous body, folded wings, and a separate head.
import * as T from 'three';
import {rng,clamp,smooth} from '../../src/base.js';

const sin=Math.sin,cos=Math.cos,tau=Math.PI*2;
const color=new T.Color(),palette=new Map();
function rgb(c){
  if(!palette.has(c))palette.set(c,color.setHex(c).toArray());
  return palette.get(c);
}
export function tone(c,k){
  if(typeof c==='number') c=rgb(c);
  return [c[0]*k,c[1]*k,c[2]*k]
}

// Hermite segments with finite-difference tangents preserve the exterior
// profile along the bird's length, including fine folds at the bill tip.
export function section(curve,x){
  let i=0;
  while(i<curve.length-2&&x>curve[i+1][0])i++;
  const lo=curve[Math.max(0,i-1)],a=curve[i],b=curve[i+1],hi=curve[Math.min(curve.length-1,i+2)];
  const d=b[0]-a[0],u=clamp((x-a[0])/d,0,1),v=1-u,w=u*u*(1+2*v),m=d*u*v*v/(b[0]-lo[0]),n=d*u*u*v/(hi[0]-a[0]);
  const f=j=>a[j]*(1-w)+b[j]*w+(b[j]-lo[j])*m-(hi[j]-a[j])*n;
  return [f(1),Math.max(.0001,f(2)),Math.max(.0001,f(3))]
}

export class Sculpt{
  constructor(){this.coords=[];this.uv=[];this.colors=[];this.index=[];this.patches=[]}
  point(x,y,z,c,u=0,v=0){
    this.coords.push(x,y,z);this.colors.push(...(typeof c==='number'?rgb(c):c));this.uv.push(u,v);
  }
  patch(m,n,func,flip=false,closed=false){
    let base=this.coords.length/3;
    for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
      func(i/m,j/n,i,j);
      if(!i||!j)continue;
      let a=base+(i-1)*(n+1)+j-1,b=a+1,c=a+n+1,d=c+1;
      if(flip)this.index.push(a,c,b,b,c,d);else this.index.push(a,b,c,b,d,c)
    }
    if(closed) this.patches.push([base,m,n])
  }
  body(curve,m,n,c,opts={}){
    const {z=0,uv=1,start=curve[0][0],end=curve[curve.length-1][0],warp=null} =opts;
    let x,y,w,h;
    this.patch(m,n,(u,v,i,j)=>{
      if(!j){x=start+(end-start)*u;[y,w,h]=section(curve,x)}
      let a=v*tau,s=sin(a),c0=cos(a),dy=h*c0,dz=w*s;
      let value=typeof c==='function'?c(x,c0,s,u,v):c;
      let p=warp?warp(x,y+dy,z+dz,u,v):[x,y+dy,z+dz];
      this.point(...p,value,uv*u,v*(Math.ceil(uv)||1))
    },false,true)
  }
  ellipse(x,y,z,w,h,d,c,n=12,m=7,yaw=0,pitch=0){
    this.patch(m,n,(u,v)=>{
      const a=(u-.5)*Math.PI,b=v*tau;
      const X=sin(a)*w,Y=cos(a)*cos(b)*h,Z=cos(a)*sin(b)*d;
      const L=cos(pitch)*X-sin(pitch)*Y;
      this.point(x+cos(yaw)*L+sin(yaw)*Z,y+sin(pitch)*X+cos(pitch)*Y,z-sin(yaw)*L+cos(yaw)*Z,c,u*.05,v*.04);
    },false,true);
  }
  finish(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.coords,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3));
    g.setIndex(this.index);g.computeVertexNormals();
    const N=g.attributes.normal,t=new T.Vector3();
    for(let [base,m,n] of this.patches)for(let i=0;i<=m;i++){
      let k=base+i*(n+1),l=k+n;
      t.set(N.getX(k)+N.getX(l),N.getY(k)+N.getY(l),N.getZ(k)+N.getZ(l)).normalize();
      N.setXYZ(k,t.x,t.y,t.z);N.setXYZ(l,t.x,t.y,t.z);
    }
    g.computeBoundingSphere();
    return g
  }
}

export function plumage(){
  // Periodic, directionally combed down. The same tiny texture follows the
  // neck and the feather shafts via UVs e.g. when the bird dips its head.
  const s=256,pixels=new Uint8Array(s*s*4),random=rng(9346);
  const knots=Float32Array.from({length:s*12},()=>random());
  for(let v=0;v<s;v++)for(let u=0;u<s;u++){
    let k=v*s+u,a=u/s*tau,b=v/s*tau;
    const t=(u*12/s+.29*sin(b*5)+12)%12,h=t|0,g=t-h;
    const r=Math.floor(v+.55*sin(a*3+b*7)+s)%s;
    const nap=(1-g)*knots[r*12+h]+g*knots[r*12+(h+1)%12];
    // The scallops become smaller on the neck because their UVs are
    // compressed. Fine grooves follow the direction of each feather vane.
    const arc=sin(5*a+1.72*cos(7*b+.45*sin(a*3))+.27*sin(13*b+5*a));
    const ridge=Math.exp(-Math.abs(arc-.74)*6),shaft=Math.abs(cos(7*b+sin(a*3)))**24;
    const down=.38+.48*nap+.155*random()+.077*arc+.10*ridge+.09*shaft+.04*sin(19*b+sin(9*a));
    const c=Math.round(255*clamp(down,0,1));
    pixels[4*k]=pixels[4*k+1]=pixels[4*k+2]=c;pixels[4*k+3]=255
  }
  const grain=new T.DataTexture(pixels,s,s,T.RGBAFormat);
  grain.name='水禽 · 绒羽纹理';grain.generateMipmaps=true;grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;
  grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.anisotropy=4;grain.needsUpdate=true;
  const standard=(name,roughness,extra={})=>new T.MeshStandardMaterial({name,roughness,vertexColors:true,metalness:0,side:T.DoubleSide,...extra});
  return {
    body:standard('水禽 · 体羽',.75,{map:grain,bumpMap:grain,bumpScale:.00036,envMapIntensity:.78}),
    head:standard('水禽 · 喙与虹膜',.38,{envMapIntensity:.54}),
    feet:standard('水禽 · 蹼',.8),
    low:standard('水禽 · 中远景',.79,{envMapIntensity:.6})
  }
}

export function solid(g,m,name,cast=true){
  const o=new T.Mesh(g,m);o.name=name;o.castShadow=cast;o.receiveShadow=true;return o
}

const swanBody=[
 [-.374,.096,.002,.002],[-.334,.094,.051,.031],[-.289,.071,.077,.057],
 [-.236,.048,.105,.094],[-.169,.043,.136,.138],[-.063,.039,.162,.163],
 [.035,.04,.167,.171],[.119,.045,.15,.163],[.183,.052,.129,.145],
 [.232,.054,.108,.143],[.277,.067,.079,.107],[.3,.074,.044,.068],[.309,.071,.001,.001]
];
const swanFace=[
 [-.041,-.006,.002,.002],[-.035,-.004,.018,.022],[-.021,.003,.028,.032],[-.002,.006,.033,.0359],
 [.018,.006,.033,.035],[.038,.005,.029,.030],[.053,.003,.023,.022],[.069,.001,.014,.014],[.073,-.002,.001,.001]
];
const swanBill=[
 [.037,.004,.016,.011],[.052,.005,.025,.021],[.064,.003,.022,.02],
 [.081,-.002,.0194,.016],[.103,-.005,.018,.0122],[.123,-.007,.0186,.0096],
 [.136,-.0095,.0165,.0084],[.143,-.012,.0104,.007],[.147,-.014,.004,.004],[.148,-.016,.0003,.0008]
];

// The scapulars turn upward aft. Small coverts overlap below and in front
// of them. Distinct feather vanes provide an irregular, uncut silhouette.
function wing(b,curve,s,o){
  const {x0,x1,theta0,theta1,span,lift=0,tip=0,hue=0x353b40,roll=.0,bow=0,uvSeed=0,low=false,flank=false}=o;
  const length=x0-x1;
  b.patch(low?4:9,low?4:8,(u,v)=>{
    let h=v*2-1;
    let t=u**1.17,f=Math.max(.002,sin(Math.PI*(.15+.85*u))**(flank?.58:.44));
    let x=x0-length*u+h*bow*f*.03;
    if(flank)x+=length*(.063*h*h*u-.106*(1-u)*(h*h+.46*cos(uvSeed*19)));
    let [cy,rz,ry]=section(curve,x);
    let a=theta0+(theta1-theta0)*u+h*span*f+roll*t*t;
    if(flank)a+=.052*sin(5.6*u+uvSeed*6)*f;
    const edge=Math.abs(h);
    const rise=lift*(.18+.6*sin(u*2.1)+.21*u)+tip*u*u*u;
    const arch=f*(1-h*h)*length*.032;
    const bias=(rise+arch+.0028*length/.12)*smooth(0,.19,u)-.005*(1-smooth(0,.18,u));
    let y=cy+(ry+bias)*cos(a)+tip*t*.27;
    let z=(rz+bias)*sin(a)*s;
    let light=(.74+.40*u+.16*sin(7*u))*(1+1.04*edge**5+.24*(1-smooth(0,.24,edge)));
    if(!low)light*=1+.066*cos(12*h+u*7)+.052*sin(u*13+edge*4+uvSeed*41);
    let shade=tone(hue,light);
    if(flank){
      const base=tone(0x313840,.66+.47*smooth(-.47,.2,cos(a)));
      const mix=smooth(.002,.49,u)*(.93+.07*sin(uvSeed*41.3));
      shade=shade.map((v,k)=>v*mix+base[k]*(1-mix))
    }
    b.point(x,y,z,shade,uvSeed+u*.67+edge*.26,v*.41);
  },s>0)
}
// The breast starts at a longitudinal body section and turns into the
// horizontal ring under the neck. Matching positions and tangents at both
// ends remove the hard joint that intersecting ellipsoids would leave.
export const shoulder={x:.215,y:.195,r:.066};
function breast(b,n,m,shade){
  const start=.111,[y,w,h]=section(swanBody,start);
  const prev=section(swanBody,start-.003),next=section(swanBody,start+.003);
  const {x:X,y:Y,r:R}=shoulder;
  b.patch(m,n,(u,v)=>{
    const p=v*tau,A=cos(p),B=sin(p);
    const d=1-u,k0=d*d*d,k1=3*u*d*d,k2=3*u*u*d,k3=u*u*u;
    const y0=y+h*A,z0=w*B;
    const yD=(next[0]-prev[0]+(next[2]-prev[2])*A)/.006,zD=(next[1]-prev[1])*B/.006;
    const x3=X-R*A,z3=R*B;
    const L=.111-.093*A;
    const G=.085-.042*A;
    
    const x=start*k0+(start+L)*k1+(x3-G*.52*A)*k2+x3*k3;
    const Y1=y0+L*yD;
    const py=y0*k0+Y1*k1+(Y-G)*k2+Y*k3;
    const z=z0*k0+(z0+L*zD)*k1+(z3+G*.52*B)*k2+z3*k3;
    const ca=shade(start,A,B,1),cb=tone(0x2c3138,1.05+.15*A+.15*cos(2*p+.2)+.045*sin(5*p));
    b.point(x,py,z,ca.map((c,i)=>c*(1-u)+cb[i]*u),2*u,2*v);
  },false,true)
}
export function foldedBody(low=false){
  const b=new Sculpt(),r=rng(410);
  const n=low?12:28;
  const shade=(x,c,s,u)=>tone(x<-.3?0x2a2a30:0x323840,.66+.47*smooth(-.47,.2,c)+.05*sin(u*11));
  b.body(swanBody,low?17:42,n,shade,{uv:5,end:.111});
  breast(b,n,low?7:19,shade);
  // Dense down between the curled vanes is darker than the sunlit tips.
  b.body([[-.333,.114,.002,.003],[-.296,.134,.075,.021],[-.241,.159,.103,.052],
    [-.194,.171,.107,.058],[-.166,.172,.084,.045],[-.109,.154,.026,.016],[-.103,.143,.001,.001]],low?9:19,low?10:22,
    (x,a)=>tone(0x302f35,.88+.071*cos(x*212)+.15*a),{uv:2});
  for(let s of [-1,1]){
    // Small shoulder feathers graduate to darker overlapping flight feathers.
    if(!low){
      for(let row=0;row<6;row++){
        const count=6+(row%2),x0=.143-row*.053;
        for(let j=0;j<count;j++){
          const a=.095+j*(1.58-.055*row)/count+.065*(row%2)+r()*.034;
          wing(b,swanBody,s,{x0:x0+r()*.022,x1:x0-.087-row*.005-r()*.044,
            theta0:a,theta1:a+.066+r()*.168,span:.16+r()*.08,lift:.0028+.0055*row/5+r()*.005,
            tip:row*.0022,flank:true,bow:r()*.81,hue:[0x48464a,0x514e52,0x494c51,0x3d4145,0x4c4a51][Math.floor(r()*5)],uvSeed:r()})
        }
      }
    }
    for(let row=0;row<(low?1:3);row++){
      let count=low?4:7,dx=.036-row*.063;
      for(let j=0;j<count;j++){
        let a=.055+(.77*j/(count-1))+.06*r();
        wing(b,swanBody,s,{x0:dx-.013*r(),x1:dx-.159-.038*r(),theta0:a+.03,theta1:a*.88+.12,
          span:.18+r()*.105,lift:.012+.007*row,tip:(.006+row*.011)*(.63+r()*.56),
          roll:(r()-.5)*.2,hue:[0x44444c,0x4f4e55,0x434348,0x56545a][Math.floor(r()*4)],
          uvSeed:r(),low})
      }
    }
    // At the rear of a folded black swan wing the short feathers curve
    // back towards the shoulder. A rolled vane gives soft rounded tips.
    for(let j=0;j<(low?5:13);j++){
      const t=j/(low?4:12);
      const base=-.059-t*.062-r()*.039, length=.119+r()*.045;
      const z0=.011+.102*t, h0=.173-.061*t;
      const top=.093+r()*.031-.027*t-.044*t*t;
      const wid=.022+.008*r(), sweep=.018+r()*.018;
      const hue=[0x242431,0x38373e,0x23252a,0x444449,0x39373c][Math.floor(r()*5)];
      const seed=r(),curl=1.62+r()*.42;
      b.patch(low?6:14,low?4:8,(u,v)=>{
        const e=2*v-1,fade=Math.max(.002,sin((.13+.87*u)*Math.PI)**.35);
        const ac=curl*u,cap=smooth(.64,1,u);
        const bend=fade*e*wid;
        const arch=fade*(1-e*e)*.0094;
        const x=base-length*sin(ac)+cap*cap*sweep+arch*cap-.009*cap*e*e;
        const y=h0+top*(.16*u+.84*u*u)+.008*sin(4.6*u)+arch*(1-cap)-t*.8*bend;
        const z=s*(z0+bend+.014*sin(3.94*u)*t+.006*sin(7.5*u+seed*7));
        const lum=(.85+.25*sin(u*8+seed*4)+.26*u)*(1+.82*e**6+.18*(1-smooth(0,.3,Math.abs(e))));
        b.point(x,y,z,tone(hue,lum),u+.22*Math.abs(e)+seed,v*.4);
      },s>0);
    }
  }
  return b.finish()
}

export function facialDetails(b,eye,iris,reflex){
  const [x,y,z,d]=eye;
  for(const s of [-1,1]){
    b.ellipse(x,y,z*s,d*1.39,d*1.22,d*.49,0x111218,16,9);
    b.ellipse(x+.0002,y,(z+.0007)*s,d,d,d*.55,iris,18,12);
    b.ellipse(x+.0004,y+.0001,(z+.001)*s,d*.65,d*.65,d*.58,0x080706,16,8);
    b.ellipse(x+.0004+d*.22,y+d*.33,(z+.001+d*.49)*s,d*.154,d*.125,d*.126,reflex,7,5)
  }
}

export function headShape(low=false){
  const a=new Sculpt(),b=low?a:new Sculpt();
  a.body(swanFace,low?8:25,low?8:28,(x,c)=>tone(x>.035?0x171b21:0x2a2d33,.82+.55*smooth(.16,.91,c)),{uv:1});
  // The red shield rises onto the forehead. The pale transverse band
  // crosses both sides just before the hook, separate from the pink nail.
  let bands=[[.037,.063,0xbc2330],[.063,.115,0xee3238],[.115,.125,0xfef4e5],[.125,.137,0xe35e65],[.137,.148,0xfa9791]];
  for(let [start,end,color] of bands){
    b.body(swanBill,low?3:Math.max(4,Math.ceil((end-start)/.003)),low?8:22,
      (x,c)=>tone(color,.77+.21*smooth(-.24,.77,c)),{start,end})
  }
  if(!low){
    b.ellipse(.052,.018,0,.018,.009,.018,0xb1222c,15,9,0,-.3);
    for(let side of [-1,1]){
      b.ellipse(.080,.0045,side*.0181,.0087,.0023,.0009,0x65161a,13,5,side*.126,-.265);
      b.ellipse(.078,.0043,side*.01845,.0057,.00133,.00067,0x240f15,11,6,side*.126,-.265);
      b.patch(17,2,(u,v)=>{
        const x=.05+.092*u,[y,w,h]=section(swanBill,x),a=1.958+(.078*(v-.5));
        b.point(x,y+h*cos(a),side*(w+.00045)*sin(a),0x582127);
      },side<0);
    }
    facialDetails(b,[.028,.009,.03158,.00535],0x813122,0xfcf6e6);
  }
  return {base:a.finish(),bill:low?null:b.finish()}
}
