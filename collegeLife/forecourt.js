// Exterior at the lower dormitory court. The two trims use the survey coordinates of the dormitories.
// A continuous grade follows the existing bus street. No elevated sheets overlap the terrain.
export function courtyards({blockZone,Y,deck18,hedgeLine,terrain,beam,cylinder,quad,collider,to3}){
  const bone='#e3e3d9',concrete='#cdbfae',dark='#3b403d';
  function pole(f,x,z){
     const q=f.p(x,z),g=terrain(q,Y(38.36));
     cylinder(q[0],g+2.614,q[1],.076,5.228,'metal',bone,true,16);
     cylinder(q[0],g+.244,q[1],.138,.481,'metal','#787a75',false,16);
     for(let y of [.062,.443,4.907,5.12])cylinder(q[0],g+y,q[1],y<1?.147:.092,.043,'metal','#9f9e94');
     f.b(x-.531,g+4.981,z,1.082,.073,.074,'metal',bone);
     beam(f.pt(x,g+4.527,z),f.pt(x-.659,g+4.981,z),.054,.056,'metal',bone);
     const at=f.p(x-1.013,z);
     for(let [r,d,h,t] of [[.038,.273,4.853,bone],[.093,.04,4.731,bone],[.117,.126,4.663,bone],[.09,.083,4.566,'#454746'],[.054,.038,4.516,'#353839']])
        cylinder(at[0],g+h,at[1],r,d,'metal',t,false,13);
     f.b(x-.023,g+2.466,z-.16,.253,.428,.211,'metal','#deddd4');
     f.b(x-.025,g+2.468,z-.275,.246,.408,.025,'metal','#b7b8ae');
  }
  // Rubber bases and weathered plastic cones spaced on the shopping court.
  // The bands are continuous frusta, not superimposed painted discs.
  function bollard(f,x,z,turn,red=false) {
    const q=f.p(x,z),y=terrain(q,Y(38.37));
    f.b(x,y+.021,z,.394,.057,.392,'metal','#343637',false,turn);
    f.b(x,y+.052,z,.348,.023,.346,'metal','#44423e',false,turn);
    f.c(x,y+.296,z,.254,.622,.254,turn);
    const base=red?'#a64638':'#636061';
    const color=red?'#da664c':'#ded8cc';
    // The rubber cone narrows toward the rounded cap.
    const at=(i,t)=>{const a=i*Math.PI/10,r=.145-.114*t/29;return [q[0]+r*Math.cos(a),y+.067+.563*t/29,q[1]+r*Math.sin(a)]};
    for(const [u,v,tone] of [[0,4,base],[4,9,color],[9,15,'#e9e9df'],[15,21,color],[21,26,'#edede3'],[26,29,base]]){
      for(let i=0;i<20;i++)quad('pearl',tone,at(i,u),at(i,v),at(i+1,v),at(i+1,u))
    }
    cylinder(q[0],y+.627,q[1],.038,.021,'metal',base,false,16);
  }
  blockZone(13,'walk',f=>{
    pole(f,6.157,20.791);
    // The vending terrace is protected by a low hedge that continues toward the eastern portal.
    hedgeLine(f.p(6.528,20.581),f.p(18.508,24.91),.557,.784,{stone:'#c0b7a6',col:'#d3da9e'});
    for(let [x,z] of [[-15.58,28.295],[-12.43,29.668],[-9.38,30.914],[-6.364,32.38],[-3.611,33.37],[-1.144,34.682]]){
        bollard(f,x,z,x*.049);
    }
    // The shop glass has a dark reveal, narrow transoms and a broad jamb to the activity room.
    for(let i=0;i<34;i++) {
      const x=-13.372+i*.729;
      f.b(x,Y(45.105),9.172,.035,2.166,.123,'metal','#34444a')
    }
    f.b(-1.35,Y(44.033),9.176,24.058,.069,.133,'metal','#36444a');
    for(let i=0;i<3;i++){
      const x=-8.9+7.344*i;
      f.b(x,Y(44.203),8.87,.437,3.881,.377,'clad','#b9c4c3');
    }
  })
  blockZone(11,'walk',f=>{
    // The side towards Lixin Road is screened with a hedge beside the directory.
    pole(f,-7.636,39.671);
    hedgeLine(f.p(-6.811,42.359),f.p(-17.568,46.617),.589,2.221,{stone:'#b5b3aa',col:'#c5db76'});
    hedgeLine(f.p(-4.201,41.353),f.p(5.017,37.859),.736,1.978,{stone:'#b5b3aa',col:'#b2cd86'});
    const x=-8.149,z=40.479,y=terrain(f.p(x,z),Y(42.17));
    f.b(x,y+.871,z,.832,1.737,.232,'metal','#d2d0c8',true,-.38);
    f.b(x-.068,y+1.396,z+.124,.845,.526,.036,'metal','#6b7771',false,-.38);
    f.t('学生宿舍',x-.071,y+1.41,z+.151,.691,.342,'#efeede',-.38,{sub:'11     12     13',px:66});
    for(let u of [0,2.343]){
       const x=-28.42+.237*u,z=42.305+u;
       bollard(f,x,z,z*.258,true)
    }
  })
  blockZone(18,'station',f=>{
     // The lintel spans the car ramp behind the stairs. The visible soffit clears the barrier below.
     const a=Y(43.413),upper=deck18+.02,B=f.b;
     B(16.938,(upper+a)*.5,-18.155,.312,upper-a,8.544,'clad',concrete,true);
     B(14.036,a-.09,-18.009,5.95,.186,6.08,'stone','#4b4a44',true);
     // Recessed tunnel entrance. The retainer of the raised stair follows
     // the change in level down to the ramp. Preserve vehicle headroom.
     // The inner cheek of the stair and the parking retaining wall share a
     // continuous stone face. Its coping follows both flights and the landing.
     const x1=30.538,x2=25.334,x3=24.074,x4=18.926;
     const cheek=[ [16.773,deck18-.027],[x4,deck18-.027],[x3,Y(45.358)],[x2,Y(45.358)],[x1,Y(42.533)] ];
     const edge=-13.785,inner=-13.501;
     for(let j=1;j<cheek.length;j++){
       const [x0,y0]=cheek[j-1],[x1,y1]=cheek[j],lg=x1-x0;
       const s=Math.hypot(lg,y1-y0),pitch=Math.atan2(y1-y0,lg);
       const yy=Math.min(y0,y1),h=yy-Y(42.457);
       const w=inner-edge;
       if(h>0)B((x0+x1)/2,yy-.062-h/2,(inner+edge)/2,lg,h,w-.048,'clad','#a89f8d',true);
       const point=(x,y,z)=>f.pt(x,y,z),q0=Y(42.191);
       const q=(z,j)=>point(j?x1:x0,(j?y1:y0)-.05,z);
       for(const z of [edge,inner]){
          const p0=point(x0,q0,z),p1=point(x1,q0,z),s0=q(z,false),s1=q(z,true);
          quad('clad','#b0a68e',p0,p1,s1,s0,[[0,q0],[lg,q0],[lg,y1-.05],[0,y0-.05]]);
       }
       B((x0+x1)/2,(y0+y1)/2-.036,(inner+edge)/2,s+.003,.094,w+.033,'stone','#a09583',false,0,0,pitch);
       B((x0+x1)/2,(y0+y1)/2+.014,(inner+edge)/2,s,.018,w+.047,'stone','#8e856d',false,0,0,pitch);
     }
     // End cheek behind the lower parapet, with a flat, draining shelf at
     // the height of the garage beam. The narrow sloping stone cap only
     // covers the thickness of the stair cheek itself.
     B(18.051,Y(45.206),-14.388,1.88,5.761,1.572,'clad',concrete,true);
     B(21.213,Y(42.828),-14.471,8.452,1.073,1.404,'clad','#b2a693',true);
     B(21.213,Y(43.381),-14.471,8.458,.074,1.44,'stone','#7d7362');
     B(27.894,Y(42.947),-14.47,5.102,.082,1.439,'stone','#726c5e',false,0,0,-.1828);
     for(let j=0;j<11;j++)B(19.015,Y(43.383)+j*.443,-14.454,.028,.011,1.442,'stone','#625d54');
     B(26.126,Y(42.57),-15.086,8.476,.241,.187,'stone','#847a67');

     B(17.337,Y(45.387),-13.74,1.016,5.564,.927,'clad',concrete,true);
     B(27.947,Y(42.39),-14.194,5.202,.177,1.919,'stone','#a19782',true);
     B(17.314,Y(50.079),-14.663,.754,3.772,1.641,'vision','#444944');
     B(16.076,Y(50.103),-14.183,.363,3.671,.145,'metal','#414749');
     B(17.145,Y(50.273),-14.554,.366,.22,1.503,'metal','#414749');
     B(17.145,Y(49.001),-14.554,.366,.145,1.503,'metal','#414749');

     for(let s of [-20.897,-15.41])B(14.543,Y(41.817),s,5.171,2.862,.212,'clad','#5a5751',true);
     for(let j=0;j<3;j++){
       B(16.79-.341*j,a-.161,-18.009,.087,.31,5.798,'metal','#373431');
       B(17.119-.115*j,a-.194,-18.027, .111,.321,5.812,'metal','#2c2c2b')
     }
     for(let j=0;j<5;j++){
        const x=11.527+j*1.252;
        B(x,a-.247,-18.009,.141,.168,5.811,'metal','#343638')
     }
     B(26.336,Y(45.616),-21.641,7.664,4.645,1.33,'clad',concrete,true);
     B(19.534,Y(45.754),-21.641,6.126,4.951,1.336,'clad',concrete,true);
     B(29.873,Y(47.297),-21.733,.646,9.677,1.411,'clad','#e1ded5',true);
     for(let z of [-21.88,-22.08])B(30.207,Y(49.273),z,.103,5.672,.079,'metal','#787771');
     for(let i=0;i<11;i++){
        B(17.102,Y(43.385)+i*.445,-18.158,.021,.009,8.103,'stone','#968f81');
        B(23.595,Y(43.385)+i*.445,-20.967,13.065,.008,.025,'stone','#968f81')
     }
     for(let i=0;i<6;i++){
       const x=18.457+i*1.924,y=Y(41.559)+i*.252;
       B(x,y,-20.76,.338,.29,.081,'metal','#45484b');
       B(x,y-.074,-20.71,.227,.032,.024,'metal','#e5d0a8');
     }
     // The entrance blade is fixed to the underside of the stone panel.
     B(17.108,Y(43.353),-18.041,.085,.36,5.903,'metal','#383e3e');
     B(30.703,Y(52.273),-16.196,.316,.582,12.704,'clad','#ddd9ca');
     for(let i=0;i<9;i++)B(30.865,Y(52.282),-10.032-i*1.545,.02,.577,.019,'metal','#928e7f');

     for(let j=0;j<5;j++)B(17.181+j*2.43,Y(47.974),-21.776,2.45,.165,1.95,'stone','#a19a8f');
     B(22.916,Y(50.05),-21.286,13.97,3.947,.169,'vision','#373b3b');
     for(let j=0;j<12;j++)B(16.042+j*1.25,Y(50.055),-21.156,.083,3.966,.197,'metal',dark);
     B(16.812,Y(48.195),-18.027,.671,.171,8.439,'stone','#b8b3a6');
     // Frame a clear high-level opening through to the cross gallery.
     for(const z of [-14.426,-19.007,-21.997]){
       B(16.701,Y(50.084),z,.236,3.897,.31,'metal','#73756c');
     }
     for(const [y,h] of [[48.356,.312],[48.947,.242],[50.405,.342],[51.544,.574]]){
       B(16.748,Y(y),-18.014,.208,h,8.144,'metal','#454c49');
     }
     B(16.707,Y(50.064),-20.202,.269,3.707,3.515,'vision','#454947');
     for(let u=0;u<7;u++)B(16.641,Y(48.606),-14.248-u*.758,.052,.904,.047,'metal','#494f4e');
  })
}
