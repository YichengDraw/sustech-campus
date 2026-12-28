import * as T from 'three';
import {PI,p3,mix} from '../center/kit.js';
import {roofY} from './roof.js';
import {frame,runCenter,practiceCenter,songCenter} from './frame.js';
// The low-detail shells are also the survey model beyond the detailed
// campus radius. All three fit in a few draws, with the actual folded roof.
function distant(k){
 k.mm.outline=new T.MeshStandardMaterial({roughness:.643,metalness:.136,side:T.DoubleSide});
 const mat='outline';
 const r=frame(k),t=frame(k,practiceCenter,0),w=frame(k,songCenter);
 const block=(f,x,y,z,W,H,D,c,ang=0)=>f.ctr(x,y,z,W,H,D,c,mat,ang,false,false);
 k.zone='runFar';
 const top=[[-42.98,-19.32],[33.87,-32.37],[29.32,27.81],[-43.19,36.14]].map(([x,z])=>r.pt(x,roofY(x),z));
 const bottom=[[-38.27,9.987,-23.316],[31.69,18.174,-28.186],[28.334,19.301,28.127],[-38.456,11.353,35.791]].map(a=>r.pt(...a));
 k.face([...top].reverse(),0xb5b9bb,mat);
 k.face(bottom,0x737c80,mat);
 for(let i=0;i<4;i++){
  const j=(i+1)%4;k.face([top[i],top[j],bottom[j],bottom[i]],i===3?0x989491:0x99a0a1,mat);
 }
 for(let i=1;i<=13;i++){
  const v=-19.14+i*3.066;
  k.face([r.pt(-41.054,14.12,v-1.12),r.pt(-41.058,14.12,v+1.12),r.pt(-40.6,13.24,v)],0x3c4a4c,mat);
 }
 for(let i=-4;i<=4;i++)for(let j=-1;j<=1;j++){
  const x=-2.137+j*4.145;block(r,x,roofY(x)+.119,i*4.357,2.07,.507,2.05,0xe2e5dc,PI*.25);
 }
 block(r,.771,6.12,.093,55.938,12.24,48.41,0x607075);
 block(r,13.78,9.223,-.137,27.489,18.43,48.314,0x64757c);
 block(r,-27.085,3.62,.261,6,7.2,65.02,0x79898a);
 block(r,-35.81,7.02,1.125,14.643,.469,67.207,0xc8c9bb);
 for(let j=0;j<7;j++){
  block(r,-46.203+j*.823,4.285+j*.417,.667,.882,.492,65.953,j===1||j===4?0x788a46:0xcfcbbf);
 }
 for(let j=-3;j<=3;j++)block(r,-44.771,2.017,j*8.78,.64,4.034,.68,0xbec1b4);
 block(r,-48.421,4,-1.21,3.762,.449,63.441,0xb0b0a8);
 k.zone='trainFar';
 block(t,.003,8.75,-1.531,66.041,17.51,40.148,0x82959c);
 block(t,-9.648,8.75,17.435,46.178,17.51,9.594,0x81979d,.099);
 block(t,7.321,18.773,-2.138,46.451,3.202,34.447,0xc5c8c9);
 for(let i=0;i<20;i++)block(t,-33.184,9.013,-20.415+2.252*i,.112,17.087,.148,0xaeb4b6);
 for(let i=0;i<4;i++)block(t,-33.24,4.112+i*4.419,.66,.137,.155,44.24,0x516678);
 for(let i=0;i<13;i++)block(t,-35.243,.321+i*.544,1.05-i*2.052,2.984,.993,2.094,0xca5b35);
 block(t,-28.248,7.431,-25.66,16.201,1.127,3.106,0xbf5029);
 k.zone='standFar';
 block(w,-2.189,1.009,0,4.373,2.043,101.855,0x85959e);
 for(let i=0;i<9;i++)block(w,-1.67-i*.862,2.56+i*.345,.184,.878,.882,i>5?53.41:i>2?81.46:101.04,i<3?0x6a98ba:0xcd878d);
 block(w,-7.41,2.58,10.72,5.427,5.14,54.388,0x8a979c);
 for(const n of ['runFar','trainFar','standFar'])k.zones[n].visible=false;
}
export function visibility(k){
 if(k.rawBake)return;
 distant(k);
 const z=k.zones;
 for(const [name,g]of Object.entries(z))g.name='运动场馆 · '+name;
 const active=(name,on)=>{if(z[name])z[name].visible=on;};
 k.updaters.push((_dt,_time,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const {x,z:v,y}=camera.position,h=y-k.ground;
  const dr=Math.hypot(x-runCenter[0],v-runCenter[1],Math.max(0,h-18)*.96);
  const dc=Math.hypot(x-practiceCenter[0],v-practiceCenter[1],Math.max(0,h-12)*.96);
  const dw=Math.hypot(x-songCenter[0],Math.max(0,Math.abs(v-songCenter[1])-38),Math.max(0,h-4)*.94);
  const run=dr<281,train=dc<247,west=dw<224;
  const u=x-runCenter[0],q=v-runCenter[1],tu=x-practiceCenter[0],tq=v-practiceCenter[1];
  const inside= u> -21.211&&u<28.992&&Math.abs(q)<22.017&&h<18.6;
  const air= dr<51.39&&h<25,publicWing=u< -17.15&&u> -51&&Math.abs(q)<39.61&&h<21.9;
  const court=air&&(inside||h>5.13||dr<35.46)&&q<36;
  const front=dr<90.23&&h<26.81&&(!inside||u< -16.712||h>10.4);
  const inTraining=tu> -32.992&&tu<32.91&&tq> -21.801&&tq<21.706-.103*tu&&h<19.685;
  const insideActivity=h>4.487&&h<8.873&&tq<3.411&&tq> -20.986&&tu> -16.77&&tu<29.991;
  active('runFar',!run||insideActivity);active('trainFar',!train);active('standFar',!west);
  active('shell',run&&!insideActivity);
  active('rise',run&&!insideActivity&&(!inside||h>6.132||u< -12.87));
  active('flowers',run&&(front||dr<162.51&&h<46.2&&!inside&&!insideActivity));
  active('sideway',run&&!insideActivity);
  active('gallery',run&&(dr<106.081||u< -20.45&&dr<244.11&&h<48.85)&&!insideActivity);
  active('arena',run&&dr<127.531&&!insideActivity);
  active('trusses',air&&(h>5.18||inside||dr<33.4));
  active('club',run&&dr<86.3&&h<17.24&&!inside&&!insideActivity);
  active('runner',run&&dr<103.67&&h<42.398&&!insideActivity);
  active('badminton',court&&k.mode.training);
  active('hardwood1',court&&!k.mode.training);
  active('westClosed',court&&k.mode.training);
  active('westOpen',court&&!k.mode.training);
  active('eastStand',court);
  active('equipment',air&&(h>7.78||inside));
  active('west',west);
  active('bandWest',west&&dw>=55);
  active('seatWest',west&&dw<55);
  active('train',train&&!insideActivity||insideActivity);
  active('trainCourt',dc<71.65&&h<25.14&&(!inTraining||h>7.045||tu< -17.03));
  active('hardwood2',dc<62.25&&h<22&&(!inTraining||h>7.16));
  active('climbing',dc<58.94&&h<20.83&&(!inTraining||tu< -12.42));
  active('pianos',dc<61.52&&h<15.99&&(!inTraining||h<9.081&&tq> -1.11));
  active('pong',dc<48.962&&h<12.42&&(!inTraining||h<5.19));
  active('activity',dc<52.846&&h<13.18&&(!inTraining||h>3.586&&h<9.438));
 });
}
export function distantModel(k){
 if(k.rawBake)return null;
 const g=new T.Group();g.name='校园体育场地远景';g.position.y=k.ground;
 for(const key of ['runFar','trainFar','standFar']){
  const node=k.zones[key].clone(true);node.visible=true;g.add(node);
 }
 return g;
}
