import {wall} from './tyShelf.js';
export function greatHall(t){
 const {f,k,level,zone,route}=t,[,,y,Y,top]=level;
 wall(t);
 lightBox(t);
 zone('大厅与桥',149);
 const floor=0xdab094;
 f.deck(-4.337,-11.688,7.811,-8.65,Y,floor,'tyBoards',.253,[],{uv:.29,side:'tyMatte'});
 f.rail(-4.342,-11.655,7.793,-11.655,Y,1.116,{glass:true});
 f.rail(-4.341,-11.623,-4.341,-8.73,Y,1.117,{glass:true});
 f.rail(-1.592,-8.698,7.764,-8.698,Y,1.111,{glass:true});
 f.stairs(-2.996,.557,-2.996,-8.713,2.59,y,Y,{count:27,glass:true,stone:0xdab089,stairsMat:'tyWood',side:0xeae8df});
 route('书墙楼梯上',-3.01,2.176,y,[[-3.01,-10.202],[8.937,-10.221]],Y);
 route('书墙楼梯下',8.912,-10.183,Y,[[-2.991,-10.211],[-2.994,1.922]],y);
 route('外梯上层前厅',26.376,8.889,y,[[17.556,8.973],[6.152,6.086]],y);
 route('外梯四楼前厅',26.376,8.889,Y,[[17.556,8.973],[9.651,6.086]],Y);
}

// The reference shows a tall white wall to the right of the book wall,
// with a large glazed opening. Model the mullions and each coloured lite
// separately, so the view through the glass shifts as the reader walks.
function lightBox(t){
 const {f,k,level,zone,lamp,route}=t,[,,y,Y,top]=level;
 const z=-2.157,ink=0x242523,white=0xf9f7f1;
 const left=-1.22,right=7.701,lo=y+2.507,hi=top-.891;
 const x=[-.537,.694,2.492,3.894,5.444,6.834],h=[lo,lo+.569,lo+1.668,lo+2.047,lo+2.594,lo+3.618,lo+4.336,hi];
 zone('光窗与侧廊',108);
 f.wall(left,z,right,z,y,lo,.208,white,'tyMatte');
 f.wall(left,z,right,z,hi,top-.285,.208,white,'tyMatte');
 f.wall(left,z,x[0]-.017,z,lo,hi,.208,white,'tyMatte');
 f.wall(x[5]+.017,z,right,z,lo,hi,.208,white,'tyMatte');
 f.wall(left,-8.64,left,z,y,top-.284,.159,white,'tyMatte');
 f.wall(left,-8.617,right,-8.617,y,Y-.09,.158,white,'tyMatte');
 f.wall(7.61,-8.656,7.61,-6.882,y,Y,.147,white,'tyMatte');
 f.wall(7.61,-3.166,7.61,z,y,Y,.147,white,'tyMatte');
 // The bridge and the balcony occupy the upper level. Slim vertical
 // railings behind the coloured glass preserve the depth of the opening.
 f.ctr(3.261,Y+.059,-8.41,8.751,.288,.385,0xf0ece5,'tyMatte');
 f.ctr(-.883,Y+.663,-8.436,.085,1.248,.085,ink,'tyMetal');
 for(let i=0;i<64;i++){
  const u=-1.14+i*.137;
  f.ctr(u,Y+.654,-8.412,.026,1.145,.039,ink,'tyMetal');
 }
 f.ctr(3.249,Y+1.261,-8.416,8.71,.055,.097,ink,'tyMetal');
 const mullion=(a,b,A,B)=>{
  f.ctr((x[a]+x[A])/2,(h[b]+h[B])/2,z+.116,Math.max(.059,x[A]-x[a]),Math.max(.053,h[B]-h[b]),.089,ink,'tyMetal');
 };
 for(const a of [0,5])mullion(a,0,a,7);
 for(const b of [0,4,7])mullion(0,b,5,b);
 mullion(1,0,1,4);mullion(2,4,2,7);
 mullion(3,0,3,6);mullion(4,0,4,7);
 mullion(0,1,2,1);mullion(1,3,4,3);
 mullion(2,6,3,6);mullion(3,2,5,2);mullion(2,0,2,1);
 const glass=(a,b,A,B,col,dark=false)=>{
  const q=[[a,b],[A,b],[A,B],[a,B]].map(([i,j])=>f.pt(x[i],h[j],z+.103));
  k.face(q,col,dark?'tyTint':'tyReflect');
 };
 glass(0,4,2,7,0xe8e9d9);
 glass(2,6,3,7,0xd7c9b6);
 glass(2,4,3,6,0xd9241b,true);
 glass(3,4,4,7,0xe9e5dc);glass(4,2,5,7,0x9dc3cd);
 glass(4,0,5,2,0xc4d3dd);
 glass(0,1,1,4,0x123770,true);
 glass(0,0,1,1,0xa9d3d2);glass(1,0,2,1,0xb53648,true);
 glass(2,0,3,1,0xf1e6da);glass(1,1,3,3,0xddd4bd);
 glass(1,3,3,4,0xf1e2c9);
 glass(3,0,4,2,0xbd886d);glass(3,2,4,3,0xe8b321,true);glass(3,3,4,4,0xc1d991,true);
 // Light grazing the white plaster and the secluded reading room behind it.
 for(let i=0;i<5;i++){
  const u=-.779+i*1.961;
  f.ctr(u,top-.412,z+1.157,.123,.076,.116,0xfff5ee,'tyLamp');
  lamp(u,top-.565,z+1.02,1.325);lamp(u,y+3.76,z+.697,.476);
  f.ctr(u,top-.43,-5.683,1.774,.077,.126,0xffead4,'tyLamp');
  lamp(u,top-.602,-5.693,.832);
 }
 f.ctr(3.216,y+.047,z+.112,8.742,.092,.03,0xb6afa0,'tyMetal');
 // Cove reveals in the window well.
 f.ctr(3.123,hi-.042,z-.098,7.214,.038,.122,0xffe4b7,'tyLamp');
 for(const x of [-.314,1.946,4.715,6.625])lamp(x,hi-.177,z-.196,.542);
 route('白墙安静区',9.84,-4.911,y,[[6.684,-4.911],[3.538,-4.911],[.417,-5.923]]);
}
