import {data, names} from './points.js';
export {galleries} from './galleries.js';
export const mod=a=>((a%360)+360)%360;
export const difference=(a,b)=>mod(a-b+180)-180;
export const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
export const azimuth=(p,q)=>mod(Math.atan2(q.x-p.x,p.z-q.z)*180/Math.PI);
const mirror='https://mirrors.sustech.edu.cn/site/';
const idOf=n=>n<0?'202106:node'+(-n):'node'+n;

export function sourceUrl(point,bearing=point.bearing,pitch=point.pitch){
  if(point.aerial)return point.url;
  const pan=mod(point.heading-bearing).toFixed(1);
  return point.base+'#node'+Math.abs(point.key)+','+pan+','+Math.round(pitch)+',90,0';
}

export const points=data.map(([key,x,y,a,h,name,adj,b,pitch=0,levelPitch=0,levelRoll=0])=>{
  const lon=114+x/1e8, lat=22.6+y/1e8, alt=a/100, heading=h/1000;
  const date=key<0?'202106':'202204';
  const base=mirror+'sustech-pano/'+date+'/';
  const point={
    id:idOf(key),key,lon,lat,alt,heading,name:names[name],
    x:(lon-113.995)*102800,z:(22.6-lat)*110750,
    date,stamp:date==='202204'?'2022.04':'2021.06',
    bearing:b??heading,pitch,levelPitch,levelRoll,featured:b!=null,
    neighbors:adj.map(idOf),base,path:base+'tiles/node'+Math.abs(key)+'/'
  };
  point.url=sourceUrl(point);
  return point;
});
const cities=new Map(points.map(p=>[p.id,p]));
const airBase=mirror+'sustech-online/panolens/';
export const aerials=[
  ['underhill','一期校园'],['lakeside','湖畔'],['liyuan','荔园与二期宿舍'],
  ['huiyuan','慧园与欣园'],['aoe','工学院'],['night','校园夜景']
].map(([key,name])=>({
  key,id:'air:'+key,name,stamp:'2019.07',date:'201907',aerial:true,
  heading:0,bearing:0,pitch:-24,neighbors:[],url:airBase+key+'.html',path:airBase+'assets/'+key+'.jpg'
}));
aerials.forEach(p=>cities.set(p.id,p));
export function lookup(id) {
  if(id&&typeof id==='object')id=id.id;
  if(typeof id==='number'||/^-?\d+$/.test(String(id)))id=idOf(Number(id));
  if(id==='gate1')id='node238';
  if(String(id).startsWith('202204:'))id=id.slice(7);
  return cities.get(id);
}
export const highlights=[
  ['教学与科研',[100,86,1013,421,134,117,126,168,358,373,179,397,401,178,230,458,738]],
  ['山水与运动',[564,595,600,123,611,915,-448,-257]],
  ['书院与园区',[568,1000,965,899,856,520,1005,666,724]],
  ['校门与周边',[238,254,286,-542,957,55,31]]
];
export const sources=[
  ['校方 360° 全景','打开后，点左下角四格按钮，选图书馆、教学楼、食堂或书院活动室。','https://www.sustech.edu.cn/upload/VR/'],
  ['校园植物图鉴','生命科学学院的 VR 植物导览，由 720 云提供。','https://www.720yun.com/vr/b53jOrwfsu7'],
  ['校方校园导览','学校官网的新全景，720 云可能显示广告。','https://www.sustech.edu.cn/vr.html'],
  ['图书馆虚拟导览','馆方互动导览需要校园统一身份认证。','https://vrlib.sustech.edu.cn/?libid=sustech'],
  ['南科手册','为校园街景和航拍提供原始影像与地点索引。','https://sustech.online/facility/']
];
