// April 2022, node 600. The planted gaps along the short axis of Lixin
// Road frame a view of the white rescue pole and the upper park path.
import {D,H,T,PI,point,addBox,standard} from '../../src/base.js';
import {perennialBed} from './riparian.js';

export function chaseShade(b){
 const bed=perennialBed(b,[39.21,-326.72],603,162);
 // Branches overhang two small electrical cabinets. Expose the two main
 // stems under the green canopy. The pink crown sits back toward the lake.
 bed.tree(41.995,-323.06,6.17,2.917,0x768e36,{limbs:21,lean:.917,rot:-.83,clear:.288});
 bed.tree(41.375,-321.476,5.49,2.626,0x5e7f25,{limbs:17,lean:.714,rot:1.782,clear:.28});
 bed.tree(38.772,-319.97,4.237,1.862,0x4b681f,{limbs:16,lean:.94,rot:-.78,clear:.17,flower:0xdc5465});
 bed.tree(36.957,-317.183,4.68,2.184,0x648639,{limbs:13,rot:.15,clear:.283,lean:.826});
 bed.border([[43.01,-322.212],[41.414,-323.665],[39.349,-323.331],[38.915,-321.825]],.72,.713,0x425930,.332);
 bed.meadow([[41.02,-323.331],[39.778,-323.694],[39.02,-323.061]],.627,.452,0x889651,.217);
 // Raised bank above the concrete coping. A hedge follows the sloping
 // upper path, with the lower stems set behind it.
 bed.trim([18.501,-320.86],[18.501,-310.09],.785,1.318,0x3d5c1e,.326);
 bed.tree(17.481,-312.114,3.46,1.28,0x6c6231,{limbs:11,lean:.165,clear:.281});
 bed.tree(16.411,-315.906,5.74,2.216,0x426329,{limbs:13,lean:.676,clear:.386});
 if(['bank','lawn','grass','forest'].includes(D.surface(14.087,-309.246,1)))
   (D.extraTrees??=[]).push([14.087,-309.246,4,8.67,.814]);
 bed.close('追光桥 · 立心路近岸树冠');

 const opposite=perennialBed(b,[58.02,-369.19],604,199);
 // The wooden handrail has an open view across the small bay. Keep the
 // lawn clear between the group of trees at left and the rescue buoy.
 opposite.tree(54.114,-369.711,4.462,1.773,0x566c2f,{limbs:10,lean:.759,rot:.422,clear:.386});
 opposite.tree(56.207,-370.143,3.617,1.421,0x718845,{limbs:9,lean:.493,rot:-2.09,clear:.431});
 opposite.tree(62.612,-370.041,5.309,2.92,0x526e24,{limbs:23,lean:1.639,rot:.197,clear:.262});
 opposite.tree(64.499,-379.261,6.386,3.16,0x718733,{limbs:19,lean:.756,rot:2.414,clear:.212});
 opposite.tree(55.935,-378.028,5.315,2.462,0x5b7532,{limbs:14,lean:.954,clear:.412});
 opposite.border([[43.318,-365.863],[48.497,-367.27],[53.09,-367.58]],.751,.513,0x435f29,.458);
 opposite.cushion([[62.587,-369.151],[64.275,-369.005],[66.982,-368.664]],.714,.556,0x56782a,.149);
 opposite.border([[82.935,-361.891],[85.291,-359.764],[87.026,-357.883],[90.072,-356.942]],.844,.532,0x526c25,.366);
 opposite.close('湖畔公园 · 追光桥北岸林缘');
 parkRescue(b);
}

// Opposite the Lixin parapet. The orange ring, a low cabinet and the white
// post are visible from nodes 545 and 600, on the water side of the path.
function parkRescue(b){
 const x=90.332,z=-356.961,y=H(x,z),a=-.811;
 const q=(u,v,h)=>{const [X,Z]=point(x,z,a,u,v);return [X,y+h,Z]};
 const ivory=0xe6e5d9;
 b.disk('white',x,y+2.113,z,.077,4.224,0,ivory,13,true,.68);
 b.disk('white',x,y+.168,z,.129,.318,0,0xdadbcf,13,true,.822);
 b.disk('tint',x,y+.053,z,.18,.085,0,0x939c8c,14);
 b.rod('white',q(0,0,4.013),q(-.841,0,4.013),.042,ivory,10);
 b.rod('white',q(0,0,3.717),q(-.423,0,4.013),.019,ivory,7);
 b.disk('tint',...q(-.772,0,3.92),.055,.198,0,0xb8c3ba,8);
 b.disk('white',...q(-.772,0,3.806),.114,.127,0,ivory,12);
 b.oval('tint',...q(-.772,0,3.761),.108,.117,.108,0,0x384041,12,false);
 b.box('white',...q(.116,-.1,2.11),.168,.301,.168,a,ivory);
 b.contact(x,y,z,.712,.629);
 D.colliders.push({center:q(0,0,2.054),cylinder:[4.136,.082],group:'pole'});
 const X=86.552,Z=-358.663,Y=H(X,Z),heading=-.744;
 const L=(u,v,h)=>{const [x,z]=point(X,Z,heading,u,v);return [x,Y+h,z]};
 const c=0xe56722;
 for(const i of [-1,1]){
  b.rod('tint',L(i*.29,0,.015),L(i*.195,0,.911),.025,c,9);
  b.disk('tint',...L(i*.29,0,.046),.071,.059,0,0x9a9285,9);
 }
 b.rod('tint',L(-.219,0,.852),L(.219,0,.852),.024,c,8);
 const ring=b.mesh(new T.TorusGeometry(.302,.074,12,48),standard('lake-rescue-ring',0xe76714,.554,.067));
 ring.position.set(...L(0,.096,.776));ring.rotation.y=heading;
 for(let i=0;i<4;i++){
   const band=b.mesh(new T.TorusGeometry(.302,.0756,10,5,.296),'white');
   band.position.copy(ring.position);band.rotation.set(0,heading,PI*.5*i+.646,'YXZ');
 }
 addBox(...L(0,.031,.567),.733,1.176,.186,heading);
 b.box('tint',...L(1.846,-.28,.317),.408,.662,.357,heading,0x42483a,true);
 b.box('tint',...L(1.846,-.28,.652),.438,.043,.377,heading,0x626758);
 b.contact(X,Y,Z,1.292,.845,heading)
}
