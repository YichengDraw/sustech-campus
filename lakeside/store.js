import {carton,groceries} from './packages.js';
import * as T from 'three';
import {PI,TAU,shift,seedRand} from '../center/kit.js';
import {frame,texture,surface} from '../gym/frame.js';
import {monitor,chair,plant} from '../center/furniture.js';
import {screen,white,iron,ivory} from './finishes.js';
import {waterBottle} from './appliances.js';
const milk=0xf2eee5,slate=0x41504f,tan=0xb58e69;
export function stockMaterials(k){
 k.mm.items=new T.MeshStandardMaterial({map:texture(1024,1024,groceries),roughness:.481,metalness:.074});
 for(let i=0;i<8;i++){
  k.geos['carton'+i]=carton(i);
 }
 k.geos.beer=new T.LatheGeometry([[0,-.5],[.455,-.5],[.492,-.459],[.478,.142],[.398,.238],[.196,.331],[.198,.493],[0,.494]].map(t=>new T.Vector2(...t)),8);
 k.geos.washer=new T.TorusGeometry(.44,.066,6,24);
 k.geos.bucket=new T.LatheGeometry([[0,0],[.359,0],[.499,.981],[.483,1],[.455,.956],[.322,.088],[0,.088]].map(p=>new T.Vector2(...p)),16);
 k.geos.coil=new T.TorusGeometry(.457,.046,5,21).rotateY(PI/2);
}
function aisle(q,x,z,b,L,double=false){
 const {k}=q,w=double?.86:.496;
 const shelves=5,h=1.722;
 q.ctr(x,b+.115,z,L,.229,w,0xc7c4b6,'alum');
 q.ctr(x,b+h*.493,z+(double?0:-.216),L,h,.031,0xcac8c1,'alum');
 k.solidBox(q.p(x,z),b+h/2,L,h,w,q.a);
 const n=Math.round(L/.925);
 for(let i=0;i<=n;i++){
  const u=x-L/2+i*L/n;
  q.ctr(u,b+h/2,z+(double?0:-.213),.041,h,.056,0x808d87,'alum');
 }
 for(let i=0;i<=shelves;i++){
  const level=b+.209+i*.307;
  q.ctr(x,level,z,L,.028,w,0xd5d6cb,'alum');
  for(const s of double?[-1,1]:[1]){
   const face=z+s*w*.495;
   q.ctr(x,level,face,L,.062,.031,i===5?0x557a75:0xc2c6bc,'alum');
   if(i===shelves)continue;
   const labels=Math.round(L/.493);
   for(let j=0;j<labels;j++){
    const u=x-L*.5+(j+.5)*L/labels;
    q.ctr(u,level,face+.019*s,.189,.053,.013,0xf6edc9,'read');
    q.ctr(u+.058,level,face+.027*s,.05,.033,.01,0xca7447,'read');
   }
   const count=Math.floor(L/(i<3?.143:.107));
   for(let j=0;j<count;j++){
    if(k.rand()<.081)continue;
    const u=x-L*.5+(j+.5)*L/count;
    const idx=(Math.floor(j/5)+i*3+(s>0?0:2)+Math.floor(x*.623))%8;
    const v=z+s*(w*.5-.118-k.rand()*.021),h=[.221,.19,.172,.256,.172,.219,.242,.18][idx]+k.rand()*.014;
    k.primitive('carton'+idx,q.p(u,v),level+.014+h/2,L/count-.009,h,(idx===3||idx===6)?.127:.108,k.blend(0xece9e4,.071),'items',q.a+(s>0?0:PI)+(k.rand()-.5)*.111);
   }
  }
 }
}
function refrigerator(q,x,z,b){
 const {k}=q;
 q.ctr(x,b+.975,z-.204,.976,1.953,.152,slate,'alum');
 q.ctr(x,b+.107,z+.095,.977,.218,.672,0xb5bdbc,'alum');
 q.ctr(x,b+2.057,z+.093,.977,.232,.673,0x42615a,'alum');
 q.ctr(x,b+2.053,z+.438,.947,.18,.024,0xbcdada,'line');
 q.sign(x-.401,z+.455,x+.401,z+.455,b+2.05,.141,'冷 藏 饮 品','#23514b');
 for(let t of [-1,1]){
  q.ctr(x+.473*t,b+1.06,z+.089,.032,1.783,.646,0xcacac0,'alum');
  q.ctr(x+.428*t,b+1.069,z+.346,.022,1.762,.026,0xe2f1ea,'lamp');
 }
 for(let j=0;j<6;j++){
  const y=b+.217+.287*j;
  q.ctr(x,y,z+.091,.907,.028,.551,0xc2c3b7,'alum');
  for(let m=0;m<10;m++){
   const u=x+.081*(m-4.5);
   const i=(j+Math.floor(m/5))%4;
   const col=[0x88bccc,0xe4ac4d,0xe2d9bf,0x634636][i];
   for(const t of [0,.149]){
    if(k.rand()<.129)continue;
    k.primitive('beer',q.p(u,z+.26-t),y+.132,.065,.232,.065,col,'alum',q.a);
   }
   q.posts(u,z+.26,y+.114,y+.167,.033,[0x428c96,0xa65b34,0x65927d,0xb53529][i],false);
  }
 }
 k.solidBox(q.p(x,z+.024),b+1.082,.961,2.172,.625,q.a);
 q.ctr(x,b+1.078,z+.397,.894,1.713,.023,0xafc8c8,'glass');
 q.ctr(x+.377,b+1.182,z+.442,.033,.451,.055,0x4d5353,'steel');
}
export function store(q){
 const {k,w,d,b}=q;
 k.zone='shops';
 q.sign(.267,.108,4.642,.108,3.067,.521,'湖 畔 超 市','#f4d191');
 q.ctr(w/2,b+.025,.039,2.821,.026,1.016,0xa9392b,'rubber');
 q.ctr(w+.104,3.41,-15.424,.115,.879,8.827,0x714633,'wood');
 q.sign(w+.175,-12.114,w+.175,-16.18,3.441,.553,'Young +','#f6f4dd');
 q.sign(w+.175,-16.345,w+.175,-19.319,3.462,.311,'校园生活','#f5edd4');
 // Translucent privacy band seen from the passage.
 for(const [a,v] of [[.049,8.921],[11.356,20.179]])for(const y of [.632,1.919]){
  q.ctr(w+.05,y,-(a+v)*.5,.017,.741,v-a,0x86a2a4,'glaze');
 }
 k.zone='mart';
 const left=frame(k,q.p(.421,0),q.a+PI/2),right=frame(k,q.p(w-.481,0),q.a-PI/2);
 aisle(left,4.523,0,b,7.687);
 aisle(left,11.569,0,b,4.201);
 for(let i=0;i<5;i++)refrigerator(left,14.876+i*.996,0,b);
 aisle(right,-6.733,0,b,4.373);
 aisle(right,-15.505,0,b,6.973);
 aisle(left,6.357,2.409,b,4.962,true);
 aisle(left,15.371,2.409,b,6.168,true);
 aisle(q,w*.5,-19.889,b,3.581);
 // Check-out near both doors. The two 1.35 m aisles meet an open cross
 // aisle aligned to the covered walkway, without a hidden full-height wall.
 const x=4.247,z=-2.936;
 q.ctr(x,b+.416,z,2.538,.836,.983,0x53766d,'read',0,false,true);
 q.ctr(x,b+.869,z,2.643,.071,1.023,0xddd9c7,'read',0,false,true);
 q.ctr(x-.217,b+.914,z+.071,.452,.028,.369,0x303746,'rubber');
 monitor(k,q.p(x+.488,z-.121),b+.91,q.a+PI);
 q.ctr(x-.824,b+1.034,z-.152,.169,.283,.212,0x44524d,'alum');
 q.ctr(x-.826,b+1.036,z-.041,.098,.164,.022,0x8c3d32,'read');
 q.ctr(x,b+.561,z+.502,.918,.372,.026,0x34574d,'read');
 q.sign(x-.38,z+.521,x+.38,z+.521,b+.562,.167,'收银台','#f3dfa6');
 waterBottle(q,x-.491,z+.279,b+.91);
 chair(k,q.p(3.931,-3.96),b,q.a+PI,{col:0x4d675e,label:'在收银台就座'});
 for(let i=0;i<5;i++){
  const t=-1.468-i*3.799;
  const text=['结算处','零食','日用品','休闲食品','饮料'];
  for(let a of [-1,1])q.ctr(2.893+.729*a,3.494,t,.022,.944,.021,0x64716e,'alum');
  q.ctr(2.893,2.992,t,1.856,.384,.072,0x34625a,'read');
  q.sign(2.072,t+.042,3.729,t+.042,2.993,.242,text[i],'#e7f5d9');
  q.sign(3.729,t-.042,2.072,t-.042,2.993,.242,text[i],'#e7f5d9');
 }
 const P=(x,z)=>[...q.p(x,z),b];
 k.visits.push(['超市西货架与冷柜',P(1.523,-1.437),[P(1.527,-18.66),P(4.197,-18.693),P(4.206,-10.192),P(7.174,-10.192)],b]);
 q.spawn('湖畔 3 栋 · 超市',4.409,-10.406,b,1.491,-17.338,1.414);
}
