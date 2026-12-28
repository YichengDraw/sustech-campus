// Soft canvas bags by occupied seats, kept within the desk's clear zone.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {shift} from './kit.js';
function zip(k){
 const pieces=[];
 const tube=(pts,d)=>{
  const c=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));
  pieces.push(new T.TubeGeometry(c,pts.length*2,d,6,false))
 };
 tube([[-.044,.421,.014],[-.049,.445,.014],[-.027,.46,.014],[.03,.46,.014],[.053,.439,.014],[.048,.421,.014]],.0078);
 tube([[-.147,.119,.045],[-.143,.337,.045],[-.121,.404,.045],[-.081,.424,.045],[.081,.424,.045],[.121,.404,.045],[.143,.336,.045],[.148,.113,.045]],.0048);
 tube([[-.127,.149,.094],[-.122,.229,.094],[-.081,.24,.094],[.079,.24,.094],[.117,.229,.094],[.127,.182,.094]],.0031);
 for(const s of [-1,1])tube([[s*.099,.038,-.043],[s*.107,.17,-.139],[s*.082,.317,-.127],[s*.057,.397,-.033]],.015);
 k.geos.bagEdge=mergeGeometries(pieces);
 pieces.forEach(g=>g.dispose());
 k.geos.bookbag=new RoundedBoxGeometry(.3,.422,.182,2,.067);
 k.geos.bagPouch=new RoundedBoxGeometry(.262,.209,.081,1,.038);
}
function bag(k,x,y,z,r,tint){
 const p=[x,z],P=(a,b)=>shift(p,r,a,b);
 const c=new T.Color(tint),mid=c.clone().multiplyScalar(.764);
 k.primitive('bookbag',p,y+.212,1,1,1,c,'textile',r);
 k.primitive('bagPouch',P(0,.084),y+.138,1,1,1,mid,'textile',r);
 k.primitive('bagEdge',p,y,1,1,1,0x262423,'read',r);
 k.box(P(-.036,.125),y+.197,.082,.023,.004,0x917754,'read',r);
 k.box(P(-.094,.121),y+.204,.009,.039,.005,0xbab9ab,'steel',r);
 k.shadow(p,y,.556,.481,r)
}
export function bags(k){
 zip(k);
 for(const [x,z,r,c] of [[-191.34,-17.462,-1.814,0x273137],[-188.18,-15.569,-1.705,0x88764f],[-186.641,-16.21,.863,0x353044],[-184.725,-17.511,-2.181,0x524635],[-181.486,-16.337,-.391,0x344756]])bag(k,x,.059,z,r,c);
 for(const [x,z,a,c] of [[-175.444,-13.115,3.54,0x2e383c],[-172.69,-13.085,2.98,0x866441],[-169.716,-13.164,2.552,0x6c747a],[-173.623,-10.04,.131,0x455a57],[-168.761,-9.986,.803,0x8a4031],[-171.815,-7.106,2.798,0x41434e],[-177.785,-23.452,3.62,0x424342],[-169.567,-42.041,3.341,0xb38d57]])bag(k,x,15.005,z,a,c)
}
