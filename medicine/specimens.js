// Stylised didactic models for an exhibit. They are original illustrations.
import {PI,TAU} from '../science/kit.js';
const ivory=0xe8d8b5,shade=0xcda776,enamel=0xf8f2df,cartilage=0x8ab4c3;
function toolkit(k){
 function ball(p,w,h=w,d=w,color=ivory,pitch=0,yaw=0,roll=0){
   k.shape('model','sphere',p,[w,h,d],color,yaw,pitch,roll)
 }
 function stem(p,q,r,c=ivory){k.beam('model',p,q,r,c,1,10)}
 function chain(points,r,c=ivory){for(let i=1;i<points.length;i++)stem(points[i-1],points[i],r,c)}
 function bone(a,b,r,heads=true,col=ivory){
    const v=t=>a.map((p,i)=>p+(b[i]-p)*t);
    stem(a,b,r,col);
    if(!heads)return;
    k.beam('model',v(.21),a,r,col,1.604,10);
    k.beam('model',v(.79),b,r,col,1.604,10);
    ball(a,3.27*r,2.64*r,2.94*r,col);
    ball(b,3.18*r,2.64*r,3*r,col);
 }
 return {ball,stem,chain,bone}
}
export function human(k){
 const {ball,stem,chain,bone}=toolkit(k);
 // A reference standing pose. +Z is anterior and the midsagittal plane is X=0.
 const p=(x,y,z=0)=>[x,y,z];
 const spinal=t=>[0,.949+t*.623,-.057+.033*Math.cos(10.3*t-2.1)];
 const brass=0xaa814e;
 k.beam('steel',[0,0,-.172],[0,1.547,-.172],.008,0x757778);
 for(let h of [.918,1.236,1.475])k.beam('steel',[0,h,-.17],[0,h,-.036],.006,0x767571);
 ball([0,.954,-.012],.094,.112,.046,ivory,-.127);
 for(let j=0;j<24;j++){
   let t=j/23,[x,y,z]=spinal(t),r=.042-.015*t;
   stem([0,y-.014,z],[0,y+.01,z],r*.493);
   ball([0,y,z-.011],r*1.594,.023,r*.825);
   ball([0,y-.013,z],r*.988,.007,r*.968,cartilage);
   stem([0,y,z-.008],[0,y-.009,z-.058],r*.142)
 }
 stem(spinal(1),p(0,1.613,-.033),.018);
 ball(p(0,1.672,-.005),.16,.184,.191,ivory,-.236);
 ball(p(0,1.614,.045),.133,.128,.112);
 ball(p(0,1.561,.072),.096,.043,.073,shade);
 ball(p(0,1.558,.076),.093,.039,.066,ivory);
 ball(p(0,1.632,.084),.021,.059,.039);
 ball(p(0,1.608,.104),.022,.027,.008,0x6d5536);
 ball(p(0,1.582,.102),.081,.019,.017,0x8c7046);
 ball(p(0,1.333,.114),.035,.164,.019,ivory,-.083);
 for(let s of [-1,1]){
   const a=(x,y,z=0)=>[s*x,y,z];
   ball(a(.034,1.64,.094),.042,.034,.012,0x715b40);
   ball(a(.034,1.64,.1),.034,.029,.006,0x564835);
   ball(a(.057,1.612,.077),.034,.024,.023);
   bone(a(.061,1.617,.021),a(.048,1.562,.062),.0076,false);
   for(let i=0;i<5;i++)for(let d of [-1,1])ball(a(.0036+i*.0071,1.582+.0049*d,.111-i*i*.00039),.0064,.009,.0068,enamel);
   const hip=a(.081,.899,.022),knee=a(.082,.488,.007),ankle=a(.097,.092,-.008);
   ball(a(.089,.978,-.029),.105,.166,.051,ivory,.429,-.469*s,.481*s);
   chain([a(.011,.927,-.057),a(.072,.963,-.02),hip,a(.064,.85,.035),a(.012,.846,.059),a(.003,.901,.048),a(.078,.92,.037)],.012);
   bone(a(.047,.972,-.04),a(.116,.987,-.017),.014);
   ball(hip,.053,.057,.066);
   bone(hip,a(.133,.872,0),.016);
   bone(a(.127,.874),knee,.0161);
   ball(a(.106,.478,.009),.047,.054,.058);
   ball(a(.066,.478,.009),.041,.054,.054);
   ball(a(.084,.453,.003),.072,.013,.058,cartilage);
   ball(a(.083,.478,.044),.041,.044,.023);
   bone(a(.079,.437,.001),ankle,.0148);
   bone(a(.111,.427,-.013),a(.121,.079,-.009),.0067);
   ball(a(.096,.055,-.005),.063,.059,.087);
   ball(a(.098,.034,.036),.062,.047,.084);
   for(let j=0;j<5;j++){
     const toe=[.069,.091,.111,.13,.143][j];
     const joint=a(toe,.022,.153-j*.009);
     bone(a(.079+j*.009,.045,.039),joint,j===0?.0055:.0045);
     bone(joint,a(toe,.018,.2-j*.016),j===0?.0053:.0039)
   }
   // Rib cage and scapula.
   ball(a(.122,1.333,-.075),.082,.146,.026,ivory,.122,.61*s,-.278*s);
   for(let i=0;i<12;i++){
      const y=1.397-i*.0221,j=Math.min(1,i/5),w=.09+.055*Math.sin(i*.218),depth=.068+.034*Math.sin(.371+i*.17);
      const points=[];
      for(let n=0;n<=14;n++){
        const t=n/14,u=t*(i<8?PI-.164:PI-.164-(i-7)*.384);
        points.push(a(.007+w*Math.sin(u),y-.03*Math.sin(u*.88)-.043*t,.017-depth*Math.cos(u)))
      }
      chain(points,.00465,i<9?ivory:0xdecba8);
      if(i<8)stem(points.at(-1),a(.016,1.369-i*.015,.11),.00495,cartilage)
   }
   const shoulder=a(.193,1.381,-.008),elbow=a(.247,1.089,.012),wrist=a(.277,.849,.067);
   chain([a(.008,1.416,.077),a(.061,1.423,.07),a(.139,1.415,.015),a(.192,1.401,-.019)],.0097);
   bone(shoulder,elbow,.0131);ball(a(.248,1.072,.017),.051,.041,.039,ivory);ball(shoulder,.05,.046,.046);
   bone(a(.237,1.055,.009),a(.257,.847,.062),.0083);
   bone(a(.259,1.059,.02),a(.284,.853,.072),.0086);
   ball(wrist,.057,.028,.028);
   for(let j=0;j<5;j++){
      const d=(j-2)*.0193;
      let q=a(.277+d,.779+Math.abs(d)*.44,.083);
      bone(a(.278+d*.59,.834,.067),q,.0039);
      const len=[.061,.079,.082,.076,.067][j],num=j===0?2:3;
      for(let n=0;n<num;n++){
        const t=(n+1)/num,p=a(.277+d*(1+.279*t),.779+Math.abs(d)*.44-t*len,.083-.017*t*t);
        bone(q,p,.00357);q=p
      }
   }
 }
}
export function knee(k){
 const {ball,stem,chain,bone}=toolkit(k);
 k.beam("sealBay",[.076,0,0],[.076,.06,0],.163,0xb9a88b,1,24);
 ball([0,.921,.024],.218,.287,.241,ivory);
 bone([.026,1.481,0],[0,.908,0],.081,false);
 k.beam('model',[.011,1.134,0],[.002,.929,-.014],.079,ivory,1.604,14);
 for(let s of [-1,1]){
   ball([.101*s,.827,-.028],.209,.259,.299,ivory,-.149,0,-s*.106);
   ball([.101*s,.746,-.035],.207,.133,.296,cartilage,-.139,0,-s*.107);
   ball([.102*s,.649,-.025],.192,.058,.217,0x84a6af);
   ball([.102*s,.594,-.013],.211,.103,.227,ivory);
   chain([[.163*s,.86,.033],[.178*s,.829,.052],[.163*s,.591,.063],[.128*s,.464,.051]],.013,0xebbc69);
   chain([[.057*s,.747,.011],[-.042*s,.672,.059],[-.047*s,.592,.021]],.018,0xc18254);
 }
 ball([.011,.518,-.014],.289,.231,.201);
 k.beam('model',[.021,.061,.013],[0,.523,0],.076,ivory,1.179,14);
 k.beam('model',[.007,.371,.012],[0,.56,-.008],.085,ivory,1.727,14);
 bone([.167,.049,-.049],[.221,.519,-.077],.034);
 ball([.236,.519,-.049],.079,.111,.09);
 ball([.012,.807,.156],.173,.214,.08,0xe6c58a,.098);
 for(let j=0;j<10;j++){
   const x=(j-4.5)*.0119;
   chain([[x*.94,1.289,.088],[x,1.071,.104],[x,.892,.164],[x,.742,.154],[x*.63,.471,.105]],.005,0xf0d6a9)
 }
}
export function eye(k){
 const {ball,stem,chain}=toolkit(k);
 const y=.888,R=.526;
 const shell=(a,b,r,tint,side=1)=>{
   let f=(i,j)=>[r*Math.sin(i)*Math.cos(j),y+r*Math.sin(i)*Math.sin(j),r*Math.cos(i)];
   for(let i=0;i<18;i++)for(let j=0;j<30;j++){
     const t=a+(b-a)*i/18,u=t+(b-a)/18,v=-1.12+j*5.58/30,w=v+5.58/30;
     const quad=[f(t,v),f(u,v),f(u,w),f(t,w)];
     if(side<0)quad.reverse();
     k.face('model',...quad,tint)
   }
 };
 shell(.434,PI-.047,R,0xefedda);
 shell(.426,PI-.037,R-.029,0x924342);
 shell(.426,PI-.055,R-.055,0xe7b081,-1);
 const lid=(a,r,s,c)=>{
   let f=(i,q)=>[q*Math.sin(i)*Math.cos(a),y+q*Math.sin(i)*Math.sin(a),q*Math.cos(i)];
   for(let i=0;i<32;i++){
     const t=.426+(PI-.46)*i/32,u=t+(PI-.46)/32;
     k.face('model',f(t,r),f(t,s),f(u,s),f(u,r),c)
   }
 };
 for(let t of [-1.12,4.46]){lid(t,R,R-.023,0xdfd1ba);lid(t,R-.023,R-.055,0xb0725b)}
 k.beam('model',[0,y,.454],[0,y,.486],.229,0x517877,.975,48);
 for(let i=0;i<142;i++){
   const a=TAU*i/142;
   const v=t=>[t*Math.sin(a),y+t*Math.cos(a),.488];
   stem(v(.092),v(.196+Math.sin(31*a)*.021),i%3?.0026:.0048,i%11===0?0xbc9054:i%2?0x244954:0x77a5a4)
 }
 k.beam('model',[0,y,.486],[0,y,.502],.087,0x14222a,1,36);
 k.shape('window','sphere',[0,y,.478],[.457,.457,.211],0x9cadbe);
 ball([-.034,y+.056,.503],.041,.039,.014,0xf7f8e5);
 chain([[0,y,-.419],[.019,y-.029,-.59],[.117,y-.118,-.747],[.16,y-.148,-.775]],.043,0xe2c289);
 for(let j=0;j<5;j++){
   const a=Math.cos(j*1.26)*.64+.12;
   let pts=[];
   for(let m=0;m<=14;m++){
      const t=m/14,u=-.029+t*1.914,r=R-.071;
      pts.push([r*Math.sin(u)*Math.cos(a),y+r*Math.sin(u)*Math.sin(a),-r*Math.cos(u)])
   }
   chain(pts,.006,j%2===0?0xa9423d:0x674d77)
 }
 stem([0,.006,0],[0,.416,0],.039,0x9a9786);
 k.beam('steel',[0,0,0],[0,.068,0],.184,0xb8a082,1,24)
}
