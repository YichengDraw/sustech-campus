import {frame,PI,edge} from './plan.js';
// The December 2026 quartz-fibre board tender covers west 2F–5F. These
// demonstration bays show a possible sequence of work, not an as-built survey.
const zinc=0x959d9c,pipe=0x545e60,frameDark=0x354545,white=0xedece4,buff=0xb6976b,ivory=0xd9d4c6,red=0xb74735,navy=0x345a62;
const P=(f,x,y,z)=>{const [a,b]=f.p(x,z);return [a,y,b]};
const moved=(f,x,z,a=0)=>frame(...f.p(x,z),f.a+a);
function shade(K,f,x,y,z,w,d,h=0){
 const Q=(x,y,z)=>P(f,x,y,z),l=x-w/2,r=x+w/2;
 const uv=[0,.999,1,.999,1,.001,0,.001];
 K.quad('seam',Q(l,y,z),Q(r,y,z),Q(r,y+h,z+d),Q(l,y+h,z+d),white,uv)
}
function mat(K,f,x,z,y,w,d,c,k='stone',repeat=1){
 const A=(i,j)=>P(f,x+i*w/2,y,z+j*d/2);
 K.quad(k,A(-1,-1),A(-1,1),A(1,1),A(1,-1),c,[0,0,0,d/repeat,w/repeat,d/repeat,w/repeat,0])
}
function cove(K,f,x,w,y,base=.082){
 shade(K,f,x,y+.0156,base,w,.312);
 shade(K,f,x,y+.036,base+.01,w,0,.581)
}
function vent(B,x,z,y,w=.729){
 B(x,y,z,w,.083,.461,0xd2cdc0);
 B(x,y-.042,z,w-.081,.018,.376,0x596261);
 for(let j=0;j<10;j++)B(x,y-.056,z-.163+j*.036,w-.114,.015,.011,0xb7bfbb)
}
function westFinish(K,f,y,d){
 const B=K.frameBox(f);
 // Suspended service panel strips to either side of the still-open central plenum.
 for(let i=-15;i<=8;i++){
   const x=i*1.202;
   for(let q=0;q<3;q++){
     let z=.684+q*.607;
     mat(K,f,x,z,y+3.188,1.19,.599,(i+q)%3===0?0xe6e1d6:0xefebdf);
     if(q===0)mat(K,f,x,.219,y+3.188,1.19,.305,ivory)
   }
   if(i%3===0)vent(B,x,.968,y+3.213);
   B(x-.598,y+3.226,1.196,.034,.104,2.271,zinc);
   if(i%2===0){
    B(x-.596,y+3.788,2.185,.018,1.139,.017,pipe);
    B(x-.596,y+3.178,2.195,.143,.036,.125,pipe)
   }
 }
 B(-3.601,y+3.201,2.235,28.85,.122,.059,0x96a599);
 B(-3.601,y+3.177,2.193,28.86,.031,.027,white);
 // Teal and beige resilient floor return; leave the temporary route marking exposed.
 mat(K,f,0,1.072,y+.007,54.87,2.004,0xc1c6bd,'stone',1.18);
 mat(K,f,0,1.697,y+.009,54.9,.186,0x63877e);
 mat(K,f,0,1.83,y+.009,54.9,.034,0x63877e);
 for(let i=-11;i<11;i++)B(i*2.398,y+.01,1.065,.009,.005,1.954,0x82857c);
 for(let k=0;k<8;k++){
   let u=(k-4)*6.88,L=4.299;
   const x=u+L*.5;
   // Flush sheet joints, return corners, aluminium runner and a rounded handrail.
   for(let j=0;j<4;j++){
     let mid=u+(j+.5)*L/4;
     K.panel('stone',f,y+.225,2.937,L/4-.009,j%2?0xe7e4da:0xe3ded2,mid,.078,1.219);
     B(mid-L/8,y+1.674,.084,.012,2.925,.008,0x9a9a90)
   }
   B(x,y+.218,.099,L,.019,.062,0xc3c1b3);
   B(x,y+1.004,.126,L-.117,.173,.085,0x7f9c94);
   B(x,y+.901,.124,L-.165,.015,.073,0x557266);
   B(x,y+1.091,.134,L-.247,.016,.056,0x60756a);
   for(let q=0;q<5;q++)B(u+.234+q*.954,y+1.083,.178,.042,.067,.142,frameDark);
   K.pipe(P(f,u+.104,y+1.117,.224),P(f,u+L-.116,y+1.117,.224),.034,0xb98d5a,'util',true);
   for(const q of [u+.104,u+L-.116]){
     K.blob(...P(f,q,y+1.114,.224),.034,.034,.034,0xb28757);
     K.pipe(P(f,q,y+1.114,.226),P(f,q,y+1.114,.09),.034,0xb38656,'util',true)
   }
   shade(K,f,x,y+.916,.081,L-.153,0,-.342);
   shade(K,f,x,y+3.171,.082,L,0,-.612);
   B(u+6.348,y+1.651,.082,1.021,3.201,.025,0xd9d3c2);
   B(u+5.056,y+2.921,.087,1.439,.752,.044,0xb9c7bb);
   B(u+5.058,y+2.541,.111,1.54,.035,.019,0x516567);
   cove(K,f,x,L,y);
   cove(K,f,u+6.341,1.016,y);
   mat(K,f,u+5.054,0,y+.013,1.467,.223,0x9da9a6)
 }
}
function roughIn(K,f,y){
 const B=K.frameBox(f);
 // The east return is shown before its linings close. Expose channel studs,
 // alignment paint, capped conduit drops, service boxes and a partly fixed sheet.
 for(const i of [0,1,3]){
   const u=(i-2)*5.645,span=3.388;
   for(const h of [.263,1.204,2.386])B(u+span/2,y+h,.022,span,.067,.109,zinc);
   for(let j=0;j<7;j++){
     let x=u+.07+.548*j;
     B(x,y+1.311,.063,.014,2.218,.021,0xb6bfbe);
     for(let h of [.262,1.202,2.38])B(x,y+h,.082,.031,.031,.009,frameDark);
     if(j===6)continue;
     B(x+.272,y+.601,-.025,.483,.652,.061,j%2?0xac936d:0xc4a887);
     B(x+.272,y+2.375,-.014,.462,.17,.052,0xa29d8b);
     if(j%2===0){
       const h=j===2?1.421:.512;
       for(let k=0;k<2;k++){
         let q=x+.205+k*.082;
         K.pipe(P(f,q,y+h,.012),P(f,q,y+2.416,.012),.033,k?0x397787:0xae4431);
         B(q,y+h,.018,.079,.126,.069,0x43505a);
         B(q,y+h,.058,.055,.097,.017,0x9faeb5)
       }
     }
   }
   const h=i===1?2.219:1.602;
   B(u+.422,y+h*.5,.099,.837,h,.023,0xdcdad0);
   for(let k=0;k<7;k++)for(let j=0;j<2;j++)B(u+.069+j*.545,y+.099+k*h/7,.114,.013,.013,.009,0x524d41);
   cove(K,f,u+span/2,span,y);
   const q=u+span+.767;
   B(q,y+2.773,.063,1.512,.407,.053,pipe);
   B(q,y+2.776,.091,1.331,.339,.035,0xb26437);
   K.sign(...P(f,q,y+2.773,.113),f.a,1.244,.315,'封板施工中','','#A95D28');
 }
 for(let e=-5;e<5;e++){
   let x=2.23*e;
   B(x,y+3.122,.368,.045,.048,.681,zinc);
   B(x,y+3.727,.679,.019,1.215,.017,frameDark);
   B(x,y+3.127,.621,.092,.072,.111,0xc4b9a4)
 }
 for(let i=0;i<4;i++){
   const h=3.191+i*.063;
   K.pipe(P(f,-11.29,y+h,.36),P(f,11.29,y+h,.36),.044,[0x5791a5,0x796245,0x909696,0xb8633f][i],'util',true)
 }
 for(let z of [.519,.641])B(0,y+.018,z,22.37,.009,.029,0xe29930);
 for(let x=-11;x<11;x+=1.133){
   B(x,y+.019,.57,.016,.008,.214,0xbc6333);
   B(x+.02,y+.019,.57,.046,.008,.026,0xbc6333)
 }
}
function sample(K,f,y,d){
 const B=K.frameBox(f),w=K.b.west?6.88:5.645,west=K.b.west,work=-d*.626;
 // Corner trims and a service mock-up. The room is still in the hands of the fit-out team.
 for(const side of [0,1]){
   const u=side?w-.073:.073,v=side?-1:1;
   let wall=moved(f,u,-d/2,side?-PI/2:PI/2);
   cove(K,wall,0,d,y,.009);
   B(u+v*.024,y+.101,-d/2,.048,.189,d-.09,0x707d7f);
   for(let k=0;k<=Math.floor(d/1.182);k++){
     let z=-.074-k*1.18;
     B(u+v*.009,y+1.561,z,.019,3.04,.017,0xa49e92)
   }
   B(u+v*.024,y+3.041,-d/2,.069,.045,d-.09,pipe);
   shade(K,wall,0,y+3.02,.013,d,0,-.48)
 }
 const plate=moved(f,.087,work,PI/2);
 if(west){
   const G=K.frameBox(plate);
   for(let j=-2;j<3;j++){
     K.panel('stone',plate,y+.21,2.783,1.174,j%2?0xc5b493:0xd8cbb4,j*1.188,.041,1.256);
     G(j*1.188-.587,y+1.595,.043,.014,2.79,.009,0x968677)
   }
   G(0,y+1.495,.118,4.732,.453,.151,0x78938d);
   G(0,y+1.51,.198,4.688,.312,.048,0xbccac4);
   G(0,y+1.524,.226,4.599,.183,.039,0xe9e8da);
   G(0,y+1.256,.188,4.77,.025,.149,0x404f4d);
   for(let i=-1;i<2;i++){
     let x=i*1.444;
     G(x,y+2.281,.161,1.192,.127,.263,0x9a9280);
     G(x,y+2.213,.168,1.089,.02,.21,white,false,'light');
     for(let j=0;j<4;j++){
       let p=x+(j-1.5)*.134;
       G(p,y+1.523,.247,.107,.114,.026,j===2?0xc88f45:0xe1e0d7);
       for(let side of [-1,1])G(p+side*.019,y+1.534,.266,.009,.021,.004,frameDark)
     }
   }
   shade(K,plate,0,y+1.246,.044,4.72,0,-.263);
   shade(K,plate,0,y+2.177,.046,4.05,0,-.223);
   // A few fitted flooring sheets. Keep a bare strip visible against the glazing.
   mat(K,f,w*.5,-4.209,y+.007,w-.157,8.221,0xc6c3af,'stone',1.721);
   for(let j=0;j<4;j++)B(1.497*j+1.326,y+.011,-4.21,.008,.004,8.221,0x8c8c80);
   B(w*.5,y+.014,-8.31,w-.173,.009,.056,0x70918f);
   vent(B,1.643,-3.53,y+3.147);
   B(1.643,y+3.751,-3.53,.684,1.18,.356,zinc);
   for(const z of [-3.4,-5.61,-7.82])B(w/2,y+3.166,z,w-.153,.084,.047,0x70817f);
   for(const x of [1.39,3,4.62])B(x,y+3.181,-5.611,.042,.057,4.491,0x899798);
 }else{
   const G=K.frameBox(plate);
   for(let j=-2;j<=2;j++){
     G(j*.765,y+1.885,.091,.077,3.759,.092,zinc);
     G(j*.765-.032,y+1.885,.136,.019,3.76,.043,0xc4cac7)
   }
   for(let k=0;k<4;k++){
     let x=-1.53+k*.765;
     G(x+.368,y+1.927,.046,.648,1.604,.066,k%2?0x9d987e:0xb3a993);
     G(x+.368,y+2.741,.063,.734,.047,.066,0x685c4a)
   }
   for(let j=0;j<3;j++)G(.16,y+1.417+j*.096,.193,3.866,.042,.066,[0x3c686c,0x748186,0x934832][j]);
   K.sign(...P(plate,-.872,y+2.03,.165),plate.a,.89,.304,'机电样板','','#905331');
   for(let j=0;j<3;j++){
     const z=-d+.483-.062*j;
     B(w*.5,y+.581,z,2.867,1.15,.046,[0x8c9390,0x657b81,0xb4996b][j],true)
   }
   for(const x of [w*.5-.834,w*.5+.834])B(x,y+.583,-d+.427,.069,1.156,.191,0x426567)
 }
 // Replace the solid appearance of the workbench with a bank of shallow drawers
 // and weighed-down samples cut from the sheet finishes.
 const T=moved(f,1.352,work,PI/2),G=K.frameBox(T);
 G(0,y+.164,.657,2.711,.188,.047,0x514f48);
 for(let j=-1;j<=1;j++){
   let x=.862*j;
   G(x,y+.511,.66,.821,.524,.071,j%2?0xb1b1a8:0xc7bfad);
   G(x,y+.649,.719,.254,.031,.054,0x464d4a);
   for(let k=0;k<3;k++)G(x,y+.359+k*.037,.704,.422,.014,.019,0x7e7e72)
 }
 for(let i=0;i<5;i++)G(.663,y+.91+i*.022,.104,.763-i*.021,.021,.728,[0xc1c7be,0x557974,0x908374,0xb7a998,0xeee9d9][i]);
 G(.63,y+1.015,.032,.573,.008,.407,0xf1efe0);
 for(let j=0;j<7;j++)G(.486+j*.037,y+1.021,.071,.01,.003,.263,0x60736c);
 for(const end of [-1,1])G(-.71+end*.365,y+1.494,0,.011,.161,.117,0xe8dfcb);
 G(-.711,y+1.208,.284,.356,.197,.008,ivory);
 G(-.711,y+1.246,.292,.321,.031,.008,0x216272);
 G(-.721,y+1.176,.293,.239,.024,.007,0x837865);
 K.ao(...P(T,0,y+.009,.137),4.336,2.816,T.a);
 shade(K,T,0,y+.019,.682,2.695,.324);
 for(const s of [-1,1])B(w*.486+s*.8,y+3.609,-3.12,.012,1.386,.016,pipe)
}
function fourth(K,s){
 const w=K.b.west,y=K.b.floor[3],f=w?frame(0,s*20.51,s<0?0:PI):moved(frame(0,0,-.39),0,s*8.4,s<0?0:PI);
 if(w)westFinish(K,f,y);else roughIn(K,f,y);
 const N=w?8:4,L=w?6.88:5.645;
 for(let i=0;i<N;i++){
   let u=(i-N/2)*L,center=u+L*.736;
   let B=K.frameBox(f);
   for(let sign of [-1,1]){
     let x=center+sign*.784;
     B(x,y+1.223,.117,.047,2.446,.036,0xb9c9c7);
     B(x,y+.148,.139,.067,.298,.014,pipe);
     shade(K,moved(f,x,.116,sign*PI/2),0,y+.017,0,.194,.177)
   }
   B(center,y+2.44,.121,1.605,.042,.057,0x829e98);
   B(center-1.03,y+1.371,.131,.078,.113,.019,0x9ea59b);
   B(center-1.022,y+1.403,.148,.046,.013,.014,0x544f41)
 }
 sample(K,f,y,w?9.11:s<0?5.14:4.51)
}
function reception(K){
 const w=K.b.west,f=K.b.entrances[0],B=K.frameBox(f),t=moved(f,-5.77,7.14,PI),G=K.frameBox(t);
 // The temporary desk shares the control points and collision shape of the existing office.
 G(0,.052,.574,4.012,.091,.076,frameDark);
 G(0,.881,.573,4.111,.049,.094,pipe);
 for(let i=-3;i<=3;i++){
   let x=.54*i;
   G(x,.773,.574,.126,.024,.044,pipe);
   G(x,.757,.567,.141,.041,.013,0x8d9a97)
 }
 for(let d of [-1,1]){
   G(d*1.66,1.406,-.195,.409,.267,.047,0x353b3a);
   for(let i=-3;i<=3;i++)G(d*1.66+i*.041,1.46,-.168,.021,.059,.011,0x656969);
   for(let j=0;j<4;j++){
     const end=P(t,d*(1.67+.037*j),1.009,-.08);
     K.pipe(P(t,d*1.71,1.276,-.166),end,.006,0x3e4040,'util',true)
   }
   for(let i=0;i<2;i++){
     G(d*1.632,1.008+i*.069,.184,.542,.033,.302,0x839389);
     G(d*1.632,1.025+i*.069,.185,.501,.029,.27,0xdfdbcf);
     for(let j of [-1,1])G(d*1.632+.263*j,1.034+i*.061,.185,.017,.054,.304,0x395059)
   }
   K.ao(...P(t,d*1.66,1.001,-.115),1.206,.668,t.a);
   shade(K,moved(t,d*1.99,0,d*PI/2),0,.005,.016,.973,.24)
 }
 shade(K,t,0,.005,.547,4.013,.381);
 shade(K,t,0,.861,.556,3.681,0,-.286);
 K.ao(...P(t,-.516,1.001,.19),.927,.708,t.a);
 K.ao(...P(t,.31,1.003,.136),.99,.781,t.a);
 G(.411,1.045,.134,.386,.004,.256,0xf7f3e6);
 for(let i=0;i<9;i++)G(.394,1.049,.048+i*.021,.342,.002,.0025,i===0?navy:0xa49e88);
 for(let i=0;i<4;i++)G(.265+i*.077,1.049,.143,.002,.002,.153,0x7d837e);
 G(.783,1.099,.131,.153,.192,.148,navy);
 for(let i=-2;i<=2;i++)G(.788+.021*i,1.244,.122+.024*(i%2),.013,.22+.016*i,.013,i===-2?red:0x5a676d);
 // Service counter and the two fit-out packages have different sample displays.
 const sample=moved(f,-5.782,10.854,PI),M=K.frameBox(sample);
 M(0,1.247,0,4.148,1.944,.096,0x495550,true);
 M(0,1.325,.052,4.034,1.699,.058,0xdfddcd);
 for(const i of [-1,1]){
   M(i*1.747,1.127,-.056,.122,2.251,.134,0x606a65,true);
   M(i*1.747,.067,-.012,.177,.134,.952,0x666d6b)
 }
 K.sign(...P(sample,0,1.979,.09),sample.a,3.958,.312,w?'西楼    /    墙板与地面材料':'东楼    /    机电安装样板','',w?'#295d55':'#995731');
 if(w){
   const range=[0x809e9b,0xb6bfb7,0xebe8d9,0xb4986d,0x897f75,0x7b878a];
   for(let j=0;j<6;j++){
     const x=(j-2.5)*.626;
     M(x,1.304,.091,.572,.816,.052,0x636f6a);
     K.panel('stone',sample,.937,.77,.526,range[j],x,.123,1.28);
     M(x,.776,.094,.322,.068,.023,0xb1ae9f);
     for(let i=0;i<3;i++)M(x-.081+i*.046,.77,.111,.032,.018,.014,0x716a60)
   }
 }else{
   for(let j=0;j<4;j++){
     const x=(j-1.5)*.908;
     for(let i of [-1,1]){
       K.pipe(P(sample,x+i*.145,.712,.168),P(sample,x+i*.145,1.667,.168),.067,i<0?0x5f8a91:red,'util',true);
       for(let h of [.823,1.47])M(x+i*.145,h,.156,.173,.066,.194,zinc)
     }
     M(x,1.15,.168,.621,.174,.198,frameDark);M(x,1.15,.263,.54,.124,.039,0x8e9392)
   }
 }
 K.ao(...P(sample,0,0,0),6.17,1.875,sample.a);
 // Saw cuts, steel edge angles and contact darkening around the site doorway.
 for(let i=0;i<9;i++){
   B(0,.006,1.14+3.196*i,21.43,.006,.018,0x807d72);
   for(let d of [-1,1])B(5.345*d,.006,1.14+3.196*i,.017,.006,3.2,0x898377)
 }
 for(let d of [-1,1]){
   B(d*1.927,1.69,-.124,.067,3.38,.093,zinc);
   shade(K,f,d*6.347,.007,.131,7.553,.772);
   K.ao(...P(f,d*2.06,0,0),2.78,2.216,f.a)
 }
 for(let j=0;j<6;j++){
   const t=3.72+j*3.051;
   B(0,4.421,t,18.252,.394,.397,0xb0b4ae);
   for(let s of [-1,1]){
     B(4.351*s,4.23,t,.719,.31,.489,0x939890);
     B(s*2.19,3.938,t,.051,1.11,.062,zinc);
     B(s*2.19,3.421,t,.977,.077,.116,pipe)
   }
 }
}
export function installCloseups(region,b){
 const gate=b.entrances[0];
 const lobby=region(b,b.name+' · 登记台细部',58,b.world(...gate.p(0,8.1)),b.ground+1.62);
 reception(lobby);lobby.finish();
 const bays=region(b,b.name+' · 墙面和机电安装',55,b.origin,b.ground+15.76);
 for(const side of [-1,1])fourth(bays,side);
 bays.finish()
}

// Roof positions reflect a late structural phase: temporarily covered work
// areas, packages of shuttering and partly connected ventilation runs.
function bundle(K,f,w,d,mode){
 const B=K.frameBox(f),y=K.b.floor[5];
 B(0,y+.132,0,w,.263,d,mode===1?0x7c4b38:0x846c56,true);
 for(const q of [-1,1])B(q*(w*.5-.18),y+.143,0,.139,.317,d+.241,0x7e5840);
 if(mode===1){
   for(let i=0;i<9;i++)B((i-4)*w/9,y+.327,0,.028,.062,d-.13,0x835235);
   for(let i=0;i<6;i++)B(0,y+.391,(i-2.5)*d/6,w,.044,.039,0x9e7954);
   B(0,y+.268,0,w,.061,d,0x8a503f);
 }else{
   const c=mode===2?0x548779:0x566b73;
   B(0,y+.371,0,w+.097,.294,d+.081,c);
   B(-w*.071,y+.558,0,w*.681,.172,d*.973,c);
   for(let i=0;i<3;i++){
     const x=w*(i-1)*.32;
     B(x,y+.413,0,.055,.485,d+.122,0x577269);
     for(const sign of [-1,1])B(x,y+.316,sign*(d+.121)*.5,.057,.511,.04,0x334745)
   }
 }
 K.ao(...P(f,0,y,0),w*1.57,d*1.866,f.a)
}
export function roofWorks(K){
 const y=K.b.floor[5],w=K.b.west;
 const areas=w?[[-109,32,.755],[-99,-28,-.751],[86,13,-.753],[39,10,0],[30,-18,0],[-29,16,0],[1,19,0],[-56,8,0],[107,30,-.795]]
 :[[-48,-20,-.785],[47,19,-.785],[-21,-5,-.39],[34,36,-.785],[13,2,-.395]];
 for(const [i,[x,z,a]] of areas.entries()){
   let f=frame(x,z,a);
   bundle(K,moved(f,0,0),6.55,3.845,i%3);
   if(i%2===0)bundle(K,moved(f,0,-3.712),4.896,2.338,1)
 }
 // Waterproofing rolls set beside visible seams and uncoated portions of slab.
 for(let [x,z,a] of w?[[-36,7,0],[36,-7,0],[88,-10,-.761],[-11,-17,0]]:[[45,13,-.785],[-38,-11,-.785]]){
   const f=frame(x,z,a),B=K.frameBox(f);
   for(let i=0;i<7;i++){
     const u=i*1.301-4.06;
     mat(K,f,u,0,y+.008,1.299,7.252,i%3?0x787975:0x80817e,'concrete',3.07);
     B(u-.639,y+.018,0,.041,.015,7.244,0x555650)
   }
   for(let j=0;j<4;j++){
     let n=1.86+.281*j;
     K.pipe(P(f,n,y+.156,-3.351),P(f,n,y+.156,-1.404),.133,0x444644,'util',true);
     K.pipe(P(f,n,y+.156,-1.494),P(f,n,y+.156,-1.359),.046,0xab9671,'util',true);
   }
   B(2.296,y+.192,-2.355,1.209,.348,.091,0x94795b,true)
 }
}
