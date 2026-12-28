// Deep reveals. Light comes from both ends of the slotted SW gallery.
// Heights and widths are measured after rectifying the two opposite photographs.
import {G} from './frame.js';
const warm=0xe3dccf;
function hood(k,f,mid,y,w,d,style=0){
  const thick=d>3.8?.248:.205;
  f.box('trim',mid,y,.5*d-.037,w,thick,d+.14,style?0xc4c6c4:0xd9dada);
  f.box('trim',mid,y+thick*.49,.5*d-.012,w-.113,.04,d-.068,0x979e9f);
  f.box('trim',mid,y+thick*.27,d+.032,w+.017,.034,.024,0xeeeae4);
  f.box('trim',mid,y-thick*.5,d-.028,w-.07,.028,.056,0x82867e);
  if(style===2){
   for(let u=-w/2+.087;u<=w/2-.037;u+=.103)
     f.box('honey',mid+u,y-thick*.5-.028,.5*d-.039,.064,.061,d-.177,0xc39675)
  }else {
   const n=Math.max(3,Math.round(w/.947)), m=Math.max(1,Math.round(d/.862));
   for(let i=0;i<n;i++)for(let j=0;j<m;j++)
     f.box('matt',mid+((i+.5)/n-.5)*(w-.08),y-thick*.5-.014,(j+.5)*(d-.087)/m,(w-.08)/n-.012,.032,(d-.087)/m-.011,0xcecdc8);
  }
  for(let u=-w/2+.079;u<w/2-.22;u+=1.566)
     f.box('inside',mid+u,y-thick*.26,d+.034,.014,.084,.019,0x535455)
}
function returns(k,f,left,right,open){
  const m=.5*(left+right),w=right-left;
  for(const side of [-1,1]){
    const x=side<0?left:right;
    f.box('pier',x+side*.146,5.188,-.709,.309,10.744,1.398,warm,true);
    f.box('trim',x+side*.026,5.204,-.12,.067,10.607,.228,0xb7b6af);
    f.box('trim',x+side*.02,.184,-.38,.076,.211,.641,0xaaa9a5);
  }
  f.box('matt',m,10.609,-.803,w+.043,.204,1.612,0xcac6bc);
  for(let n=0;n<12;n++)f.box('honey',m,10.502,-.105-.131*n,w,.127,.073,0xb68a69);
  hood(k,f,m,10.81,w+1.124,open?2.966:1.586);
  // Recessed graphite-framed vision panel above the open passage.
  const a=5.924,b=10.437;
  f.box('soffit',m,(a+b)*.5,-1.327,w,b-a,.063,0x233339,true);
  f.side('coolPane',left,right,a,b,-1.285,0x303c40);
  for(let i=0;i<=4;i++)f.box('trim',left+w*i/4,(a+b)*.5,-1.275,.053,b-a,.129,0x646767);
  for(let y of [a,7.725,9.582,b])f.box('trim',m,y,-1.254,w,.075,.148,0x535b59);
  f.box('matt',m,a-.125,-1.331,w+.168,.267,.48,0x656867);
}
function vent(k,f,l,r,y,top){
 const m=(l+r)*.5,w=r-l,th=.814;
 f.box('soffit',m,(y+top)*.5,-th,w+.03,top-y+.064,.052,0x23282a,true);
 for(let x of [l,r])f.box('pier',x,(y+top)/2,-th*.5,.092,top-y+.027,th,warm);
 for(let h of [y,top])f.box('pier',m,h,-th*.5,w,.071,th,warm);
 f.box('trim',m,y+.024,-.216,w,.044,.486,0x90908d);
 const n=Math.ceil((top-y-.051)/.096);
 for(let i=0;i<n;i++){
   const h=y+.049+(top-y-.091)*i/n;
   k.face('trim',f.at(l,h,-.424),f.at(r,h,-.424),f.at(r,h+.082,-.492),f.at(l,h+.082,-.492),0x454b4c);
   f.side('inside',l,r,h-.011,h+.009,-.419,0x5b5f60);
 }
 const cols=Math.max(2,Math.round(w/1.327));
 for(let j=0;j<=cols;j++)f.box('trim',l+w*j/cols,.5*(top+y),-.41,.034,top-y,.078,0x444949)
}
// Keep the gallery perpendicular to its openings. The inside and outside
// face of this wedge have different bearings, hence a splayed jamb at each end.
function through(k,passage,f,inner){
 const [x,,z]=f.at(41.412,0),[X,,Z]=inner.at(94.805,0);
 const a=k.axis(x,z,X,Z),w=5.65,cut=3.15,height=10.44;
 const [p,,q]=a.at(cut,0),[r,,t]=a.at(a.L-cut,0);
 passage(k,[p,q],[r,t],w,height,G);
 for(const [wall,left,right,s,v] of [[f,39.241,43.583,cut,1],[inner,92.531,97.079,a.L-cut,-1]]){
   const A=wall.at(left,G,-1.375),B=wall.at(right,G,-1.375);
   const C=a.at(s,G,v*w*.5),D=a.at(s,G,-v*w*.5);
   const gap=right-left;
   // Project a single floor grid over both splayed thresholds. Its origin
   // matches the top face of the slab in passage() including the .06 m lip.
   const step=k.mat.marble.userData.units||[3.6,3.6];
   const paving=ring=>ring.flatMap(([x,,z])=>[
      ((x-p)*a.c+(z-q)*a.s+.06)/step[0],
      ((x-p)*a.s-(z-q)*a.c+w*.5)/step[1]]);
   const ring=[A,B,C,D],apron=[wall.at(left,G,.018),wall.at(right,G,.018),B,A];
   wall.solid(.5*(left+right),G-.084,-.68,gap,.167,1.396);
   k.face('marble',...apron,0xe7c8a3,paving(apron));
   k.face('marble',A,B,C,D,0xe7c8a3,paving(ring));
   wall.box('trim',.5*(left+right),G-.01,.012,gap,.025,.03,0xaaa599);
   k.ramp(A[0],A[2],D[0],D[2],gap,G,G,ring);
   const ceiling=ring.map(([x,,z])=>[x,height+G,z]).reverse();
   k.face('matt',...ceiling,0xbbb7b0);
   for(const [P,Q] of [[A,D],[C,B]]){
     const g=k.axis(P[0],P[2],Q[0],Q[2]);
     g.box('pier',g.L*.5,G+height*.5,-.071,g.L+.088,height+.09,.17,0xd5cfc1,true);
     g.box('trim',g.L*.5,G+.061,.017,g.L+.052,.124,.033,0x989690)
   }
 }
}
// An opaque staff entrance, seen only from the outer path in the source
// photographs. The narrow transom above it belongs to the surrounding facade.
function serviceLeaf(f,x,w,panels=1){
 const top=2.188,low=G+.033,l=x-w/2,m=(top+low)/2;
 f.box('trim',x,m,.031,w+.111,top-low+.083,.11,0xb2b4af);
 f.side('inside',l,x+w/2,low,top,.091,0x353d42);
 for(let i=0;i<panels;i++){
   const m=l+(i+.5)*w/panels,ww=w/panels;
   f.side('trim',m-.5*ww+.012,m+.5*ww-.012,low+.029,top-.019,.096,0x828a8b);
   f.side('coolPane',m-.5*ww+.056,m+.5*ww-.056,.367,top-.079,.097,0x303839);
   const pull=m+(i===1?-.5:.5)*(ww-.193);
   f.box('trim',pull,1.156,.148,.031,.549,.037,0xd2d2cb);
   for(let y of [.927,1.385])f.box('trim',pull,y,.127,.034,.046,.078,0xc9c6c0);
 }
 f.box('trim',x,low-.019,.143,w+.135,.036,.314,0xb1b5b4);
 f.box('trim',x,top+.061,.143,w+.15,.113,.321,0xc7caca)
}
export function porchRoof(k,f,opp,north){
 if(north){
   hood(k,f,.5*f.L,14.535,f.L+.476,1.643);
   hood(k,f,.5*opp,4.568,opp+.355,2.34,2);
   return
 }
 // The mouth of the three-storey west hall is narrower than its atrium.
 // Jamb and front-edge anchors are reprojected from the ground photo.
 f.box('pier',.731,7.268,-1.236,1.477,14.544,2.424,0xe8decb,true);
 f.box('pier',6.134,9.535,-1.063,.918,10.125,2.082,0xe8decb,true);
 f.box('trim',1.451,G+.055,-1.241,.058,.121,2.426,0xa09a93);
 f.box('trim',.727,G+.054,-.011,1.459,.116,.057,0x9b9387);
 // Return the aluminium wrap around the inside footbridge. The fascia
 // conceals the middle slab, leaving oblique views through the open lobby.
 f.box('matt',3.287,5.793,-6.922,6.539,1.629,.121,0xd3d0c7);
 for(let j=0;j<=6;j++)f.box('trim',.036+j*1.083,5.804,-6.858,.019,1.617,.018,0x706f69);
 for(let y of [4.974,6.622])f.box('trim',3.284,y,-6.86,6.564,.047,.072,0xd5d2cd);
 hood(k,f,3.918,14.524,5.956,1.592);
 hood(k,f,8.479,4.237,7.365,1.791,2);
 f.box('trim',8.479,4.191,.037,7.319,.177,.187,0xb6b2a9);
 for(let u of [5.539,11.54]){
   f.box('trim',u,4.119,1.671,.158,.071,.137,0x858581);
   f.box('strip',u,4.072,1.668,.118,.022,.113,0xf5e6cf)
 }
}
export function portalReturns(k,passage){
 const f=k.axis(4.667,204.741,88.54,307.46);
 const inward=k.axis(100.4,293.16,23.52,192.89);
 through(k,passage,f,inward);
 k.zone('南楼 · 架空层叠檐',36,220,940,()=>{
   serviceLeaf(f,104.719,1.431,2);
   serviceLeaf(k.axis(0,136.55,0,191.56),48.382,1.351,2);
   returns(k,f,39.241,43.583,false);returns(k,inward,92.531,97.079,true);
   for(let [l,r] of [[6.664,17.28],[18.717,27.45]])vent(k,f,l,r,8.311,10.394);
   for(let [l,r] of [[99.6,108.79],[110.1,120.62]])vent(k,inward,l,r,8.311,10.394);
 });
 k.zone('南北楼 · 出入口雨棚',54,99,982,()=>{
    hood(k,k.axis(124.2,0,7.65,0),84.15,9.928,7.595,5.363);
    hood(k,k.axis(23.7,19.8,124.2,19.8),16.36,9.93,7.373,2.088);
    const x=k.axis(23.52,157.44,105.85,155.03);
    hood(k,x,77.84,10.026,7.627,3.399);
 })
}
