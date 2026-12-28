import {rng} from './tyShelf.js';
import {mix} from '../center/kit.js';
const PI=Math.PI;
export function readers(t){
 const {k,f}=t,r=rng(82431);
 const tops=[0x673f37,0x274748,0x252223,0x4c5456,0x877466,0xc79577,0xbbd5bc,0xe1decf,0x87533b,0x69483a,0xb66638,0x323c47,0x544e5a];
 let n=0;
 for(const s of k.seating){
  if(!s.label.startsWith('桃源之光')||s.hallCrowd)continue;
  // Use one independent sequence. Adding chairs in this building must not
  // move people already seated at desks on the campus.
  s.hallCrowd=()=>false;
  const [x,z]=f.uv([s.x,s.z]);
  if(/听众|嘉宾|高脚|阶|坐凳/.test(s.label)||x>-10.622&&x< -8.226&&z>1||x>31.48&&z<1.892||x>5&&x<6.014&&z<.59||x< -15.33&&z< -2)continue;
  if(r()>(s.label.includes('阅览')?.213:.183))continue;
  const reading=r()<.813;
  const human={x:s.x,y:s.y+.008,z:s.z,yaw:PI-s.a+(r()-.5)*.177,place:s,type:[0,1,3,4,5,6,7,9][Math.floor(r()*8)],activity:reading?'read':'sit',reading,scale:.879+r()*.067,width:.96+r()*.066,standing:false,key:98371+n++,id:-1,seed:r(),active:r()*.836+.024,top:tops[Math.floor(r()*tops.length)]};
  s.hallCrowd=()=>human;
 }
 t.readerCount=n;
}
export function ceiling(t){
 const {k,f,level,zone,lamp}=t,[g,m,y,Y,top]=level;
 const edge=0x545657,trim=0x243336,pearl=0xedeae1;
 zone('阅览照明',111);
 const spot=(x,h,z,room)=>{
  k.cyl(f.p(x,z),h-.004,.079,.015,edge,'tyMetal',false,false,'tube');
  k.cyl(f.p(x,z),h-.016,.056,.018,0xffedca,'tyLamp',false,false,'tube');
  if(room==='atrium')lamp(x,h-.177,z,2.658);
  else if(room==='theatre')lamp(x,h-.179,z,.361);
  else lamp(x,h-.186,z,.893);
 };
 // Small, dim downlights on the mezzanine and gently brighter fittings
 // above the high hall. The individual emitters are traced into the room.
 for(let a=0;a<18;a++){
  const x=mix(-20.101,34.528,a/17);
  for(let i=0;i<11;i++){
   const z=mix(-22.317,9.872,i/10);
   const void3=x>-19.056&&x<7.872&&z>-21.952&&z<8.965;
   const auditorium=x>13.309&&z<-11.816;
   const tower=x>11.044&&x<18.911&&z>0&&z<3.887;
   const stair=x>22.559&&x<27.664&&z>-.783&&z<6.933;
   if(!void3&&!tower&&!stair&&(!auditorium||z>-19.109)){
    spot(x,Y-.282,z,auditorium?'theatre':'lower');
   }
   const kids=x>20.11&&z<-9.13;
   const wall=x> -1.413&&x<7.715&&z> -8.597&&z<.426;
   const book=Math.abs(Math.hypot(x+4.983,z+5.521)-13.715)<.626&&x<-.55&&z<-5.014;
   if(!kids&&!tower&&!wall&&!book)spot(x,top-.345,z,void3?'atrium':'upper');
   if(void3&&z> -12.953)lamp(x,y+3.109,z,.204);
   if((a+5*i)%7===3&&!tower&&!wall&&!book&&!kids){
    f.ctr(x,top-.354,z+.337,.281,.033,.61,0x5e635d,'tyMetal');
    for(let n=0;n<7;n++)f.ctr(x,top-.379,z+.093+.082*n,.271,.027,.039,0xb0aea5,'tyMetal');
   }
  }
 }
 // Slim linear tracks over the gallery. Indirect bounce light beneath
 // them keeps the tables legible without exposing a point source at eye level.
 for(const x of [-15.973,-10.683,-5.219]){
  f.ctr(x,top-.364,-1.563,.092,.049,15.316,trim,'tyMetal');
  for(let i=0;i<6;i++){
   const z=-8.68+i*2.659;
   f.beam(x,top-.375,z,x-.087,top-.561,z,.064,trim,'tyMetal','round');
   f.beam(x-.084,top-.554,z,x-.093,top-.569,z,.053,0xffe5b7,'tyLamp','round');
   lamp(x-.147,top-.652,z,1.094);
  }
 }
 // Backlit strips, wood returns and hairline gaps follow the gallery edge.
 for(const [x,z,X,Z,h]of [[-18.873,-21.411,-18.873,8.728,Y],[-18.741,8.656,7.356,8.656,Y],[-18.821,-21.663,7.524,-21.663,Y],
    [7.738,-21.531,7.738,-11.854,Y],[7.738,-8.411,7.738,8.556,Y],[7.682,-21.483,7.682,8.611,top]]){
  const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/2.583);
  f.wall(x,z,X,Z,h-.275,h-.193,.126,0xb69e79,'tyWood',false,false);
  f.wall(x,z,X,Z,h-.306,h-.269,.076,0xffe8bc,'tyLamp',false,false);
  for(let j=0;j<n;j++){
   const t=(j+.5)/n;lamp(mix(x,X,t),h-.449,mix(z,Z,t),.384);
  }
 }
 for(let i=0;i<3;i++){
  const x=25.117;
  lamp(x,level[i+1]-.461,4.672,.68);
 }
}
