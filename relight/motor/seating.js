import {T} from '../../src/base.js';
import {solid,arcWire,rings} from '../../src/parts.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Full-depth cabin for the driveable model. The parking models are unmodified.
const trim=0x202a2d,vinyl=0x3e4445,bolster=0x76523c,cushion=0x947159,seam=0xc9af92,black=0x171c1f;
const box=(b,x,y,z,w,h,d,c,r=.02,rx=0,rz=0)=>{
  b.put(new RoundedBoxGeometry(w,h,d,r>.026?2:1,r),'white',x,y,z,1,1,1,[rx,0,rz],c)
};
function base(b){
  box(b,0,.432,.231,1.68,.098,2.725,black);
  box(b,0,.643,1.38,1.61,.487,.752,trim,.068);
  box(b,0,.644,-.163,.294,.357,1.23,black,.031);
  box(b,0,.828,-.213,.277,.064,.811,vinyl,.028);
  box(b,0,.869,-.067,.217,.072,.389,bolster,.029);
  for(const side of [-1,1]){
    box(b,side*.777,.753,.312,.116,.521,2.658,trim,.049);
    box(b,side*.707,.815,-.373,.071,.085,.738,vinyl,.033);
    box(b,side*.719,.951,-.298,.012,.011,.821,0xbab8ad,.003);
    box(b,side*.759,1.017,.436,.132,.078,2.412,black,.031);
    box(b,side*.738,.979,.796,.048,.059,.157,0xabaeac,.017);
    box(b,side*.74,1.26,.094,.078,.673,.144,vinyl,.027,0,side*.175);
    const x=side*.415;
    for(const u of [-1,1])box(b,x+.171*u,.53,-.302,.044,.084,.684,black,.013);
    box(b,x,.574,-.378,.41,.115,.51,black,.047);
    box(b,x,.643,-.407,.483,.124,.542,trim,.054);
    box(b,x-side*.285,.72,-.078,.039,.133,.057,black,.008);
    box(b,x-side*.285,.785,-.078,.036,.011,.042,0xc64f35,.005);
    // Three-point seat-belt webbing on the inboard face of the pillar.
    b.beam('white',[side*.667,1.381,.052],[side*.632,.667,-.026],.039,.004,0x202424);
    box(b,side*.678,1.394,.054,.048,.086,.055,black,.013);
    box(b,side*.674,1.423,.112,.049,.025,.076,vinyl,.009);
  }
  box(b,0,1.096,1.695,1.54,.071,.593,0x242a2b,.032);
  box(b,0,.836,-.849,1.347,.348,.209,black,.049)
}
function cabinDetails(b){
  // Door pockets and recessed pulls, ceiling hems, coat hooks and grab bars.
  const linen=0x746e65,edge=0x999180,steel=0x848584;
  // The cup rings sit wholly on the centre tunnel, forward of the armrest.
  box(b,0,.858,-.436,.236,.01,.317,0x252d2d,.005);
  for(const z of [-.487,-.361]){
    b.rod('white',[.053,.86,z],[.053,.866,z],.0475,0x0c1112,23);
    for(const [w,y,c] of [[.0485,.868,steel],[.044,.867,black],[.04,.866,0x2a3031]])
      rings(b,[.053,y,z],w,.0024,c,[Math.PI*.5,0,0],6,28)
  }
  box(b,-.059,.872,-.464,.079,.023,.167,black,.009);
  box(b,-.059,.886,-.464,.067,.006,.115,steel,.003);
  box(b,-.059,.892,-.464,.062,.006,.108,0x1a1f1e,.003);
  box(b,-.063,.912,-.464,.041,.046,.065,0x394244,.012,.12);
  box(b,-.063,.936,-.463,.034,.004,.041,steel,.002,.12);
  for(let n=0;n<4;n++)box(b,-.031,.897,-.493+n*.021,.006,.001,.003,n===0?seam:edge,.0003);
  box(b,-.059,.872,-.335,.071,.018,.046,black,.006);
  box(b,-.059,.882,-.345,.041,.006,.009,steel,.002);
  // Front seat-backs and belts meet the floor at the metal rails.
  for(const d of [-1,1]){
    for(let i=0;i<22;i++)b.rod('white',[d*.087,.905,-.222+.015*i],[d*.087,.905,-.214+.015*i],.00065,seam,5);
    for(const u of [-1,1]){
      const x=d*.415+u*.171;
      box(b,x,.497,-.516,.048,.035,.261,0x282d2c,.011);
      box(b,x,.499,-.101,.049,.042,.095,0x262b2b,.006)
    }
  }
  for(const d of [-1,1]){
    for(const u of [-.392,.681]){
      box(b,d*.709,.933,u,.057,.108,.334,trim,.022);
      box(b,d*.681,.932,u,.017,.064,.186,black,.008);
      box(b,d*.671,.943,u+.007,.017,.021,.162,steel,.008);
      box(b,d*.707,.699,u,.112,.035,.467,black,.016);
      box(b,d*.646,.736,u,.024,.093,.526,bolster,.019,.038);
      box(b,d*.679,.845,u-.142,.076,.014,.093,vinyl,.006);
      box(b,d*.675,.856,u-.142,.035,.012,.059,black,.004);
      box(b,d*.675,.862,u-.122,.036,.004,.006,steel,.0015);
    }
    for(const v of [-.101,.774]){
      const grip=[[-.114,1.603],[-.099,1.555],[-.077,1.548],[.077,1.548],[.099,1.555],[.114,1.603]];
      arcWire(b,grip.map(([z,y])=>[d*.598,y,v+z]),.0123,edge,8,15);
      for(const f of [-1,1])box(b,d*.598,1.597,v+.114*f,.04,.043,.042,linen,.013)
    }
    b.rod('white',[d*.633,1.604,-.42],[d*.615,1.6,1.248],.0095,linen,7);
    b.beam('white',[d*.624,1.425,1.338],[d*.571,1.029,1.168],.044,.01,0x282827);
    box(b,d*.216,.823,.922,.039,.084,.057,black,.007,-.23);
    box(b,d*.216,.866,.912,.032,.009,.047,0xd05240,.004,-.23)
  }
  box(b,0,1.617,.247,.178,.045,.152,linen,.023);
  box(b,0,1.594,.247,.147,.009,.101,0xbbb5a8,.004)
}
function soft(b,faces){
  for(let row=0;row<2;row++){
    const z=row?1.086:-.127,w=row?.538:.507,h=row?1.294:1.374;
    const centers=row?[-.492,0,.492]:[-.415,.415];
    for(const x of centers){
      const rear=row===1,mid=rear&&x===0;
      box(b,x,.710,z-.286,w,.139,.544,bolster,.065,-.068);
      box(faces,x,.768,z-.294,w*.694,.063,.458,cushion,.03,-.089);
      box(b,x,1.009,z,w,.651,.173,bolster,.073,.162);
      box(faces,x,1.006,z-.079,w*.734,.541,.067,cushion,.028,.162);
      for(const s of [-1,1]){
        if(!mid){
          box(b,x+s*w*.408,1.002,z-.048,.095,.544,.174,bolster,.042,.174);
          box(b,x+s*w*.416,.781,z-.294,.086,.075,.377,bolster,.033,-.087)
        }
        if(!mid)b.rod('white',[x+s*.066,1.269,z+.043],[x+s*.066,h+.029,z+.073],.0078,0xabb3ad,10);
        const sx=x+s*w*.279;
        b.rod('white',[sx,.802,z-.151],[sx,1.237,z-.08],.0018,bolster,5);
        for(let t=0;t<39;t++){
          const yy=.803+t*.0111,ox=sx-.0031*s;
          const u=z-.1155+(yy-1.006)*.1635;
          b.rod('white',[ox,yy,u],[ox,yy+.0068,u+.00111],.00055,seam,4)
        }
      }
      for(let j=-2;j<=2;j++){
        const y=.994+j*.064,off=(y-1.006)*.164;
        b.rod('white',[x-.155,y,z-.114+off],[x+.155,y,z-.114+off],.0018,bolster,4)
      }
      if(mid)continue;
      box(b,x,h+.034,z+.059,.253,.201,.153,bolster,.058,.134);
      box(b,x,h+.046,z+.002,.238,.148,.058,cushion,.028,.128);
      box(b,x,1.282,z-.025,.128,.045,.073,bolster,.017,.161);
      for(const s of [-1,1])arcWire(b,[[x+s*.104,h-.014,z-.032],[x+s*.109,h+.051,z-.026],[x+s*.102,h+.111,z-.016]],.0013,seam,4,6)
    }
  }
}
export function seating(car,leather){
  const finish=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.037});
  const cabin=solid('内门拉手与座椅骨架',b=>{base(b);cabinDetails(b)},finish,false);
  let seats;
  const surface=leather.project(solid('透气坐垫',faces=>{
    seats=leather.project(solid('座椅与头枕',b=>soft(b,faces),leather.material(),false));
  },leather.material(true,.646),false));
  car.add(cabin,seats,surface);
  return {dispose(){finish.dispose();for(const m of [cabin,seats,surface])m.geometry.dispose()}}
}

