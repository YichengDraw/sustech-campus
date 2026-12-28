import {fanMotor,rollingBoard} from './roomItems.js';
// The room photographs in ref/ document separate interiors. Recess depths and
// the exact order of the ceiling bays are estimates, all dimensions in metres.
import {mid,white,ink,steel,silver,closed} from './details.js';

const neutral=0xebeeee, frame=0xb2b9b9;
function ventRun(J,x,u,y,z,w=.216){
 J.box('inside',mid(x,u),y,z,u-x,.023,w,0x525c60);
 for(let i=0;i<6;i++)J.box('trim',mid(x,u),y-.018,z+w*((i+.5)/6-.5),u-x,.014,.013,0xbec4c0);
 for(let X=x+.47;X<u;X+=1.214)J.box('inside',X,y-.022,z,.023,.027,w+.024,0xd7d9d6)
}
function spot(J,x,y,z){
 J.shape('trim','cyl1_16',[x,y,z],[.092,.023,.092],0xb6bfbd);
 J.shape('roomLED','cyl1_16',[x,y-.015,z],[.078,.019,.078],neutral);
}
// Ceiling fittings visible beside the air returns in the 308 and 502-3 photographs.
function sprinkler(J,x,y,z){
 J.shape('trim','cyl1_12',[x,y-.013,z],[.048,.018,.048],silver);
 J.shape('rail','cyl1_12',[x,y-.024,z],[.023,.017,.023],steel);
 J.shape('inside','cyl1_8',[x,y-.052,z],[.008,.043,.008],0x914b3d);
 for(let s of [-1,1])J.box('trim',x+s*.017,y-.048,z,.006,.051,.009,silver);
 J.shape('trim','cyl1_12',[x,y-.078,z],[.032,.007,.032],silver)
}
// Desk-side fan in 502-3. Mount the cage on the pedestal and keep the blades behind it.
function fan(J,x,y,z,scope){
 const a=-.947,c=Math.cos(a),s=Math.sin(a),ivory=0xe5e8e5;
 const P=(u,v,w=0)=>[x+u*c+w*s,y+v,z-u*s+w*c];
 J.shape('inside','cyl.91_24',P(0,.05),[.235,.064,.235],ivory);
 J.shape('inside','cyl1_12',P(0,.46),[.033,.82,.033],ivory);
 J.shape('trim','cyl1_12',P(0,.931),[.017,.417,.017],silver);
 const h=1.295;
 J.beam('inside',P(0,h,-.147),P(0,h,.042),.079,ivory,1,16);
 J.shape('inside','ring',P(0,h),[.457,.457,.373],ivory,a);
 J.shape('trim','ring',P(0,h,.036),[.394,.394,.218],silver,a);
 J.beam('inside',P(0,h,.028),P(0,h,.077),.051,ivory,1,16);
 for(let i=0;i<32;i++){
   const t=i*Math.PI/16,x=Math.sin(t),z=Math.cos(t);
   J.beam('trim',P(x*.044,h+z*.044,.065),P(x*.226,h+z*.226,0),.0026,silver,1,5);
   if(i%4===0)J.beam('trim',P(x*.064,h+z*.064,-.096),P(x*.226,h+z*.226,0),.003,silver,1,6)
 }
 fanMotor(J,scope,P,h,a);
 J.collision(x,y+.644,z,.346,1.269,.351)
}
export function conferenceDetail(J,room){
 let {x,u,v,z,y,H,w,d,c,blinds,curtain,truss,bio,on402,west}=room;
 if(blinds)fan(J,u-1.39,y,z+.982,room.scope);
 if(blinds||curtain||truss){
   const y0=y+H-(blinds?0:.211);
   for(let a of [.181,.535,.877])for(let s of [-1,1])sprinkler(J,x+w*a,y0,c+d*.328*s);
   if(!blinds){
     const y1=y+H-.079;
     for(let k of [x+.378,u-.378]){
       for(let s of [-1,1])spot(J,k,y1,c+s*.821);
       J.box('hall',k,y1+.04,c,.75,.077,d*.535,neutral)
     }
   }
 }
 if(bio&&!on402){
   west.box('inside',1.88,y+1.812,.132,.261,.298,.091,0xd7d7cb);
   west.box('inside',1.88,y+1.849,.184,.199,.094,.018,0x646961);
   west.box('trim',1.88,y+1.617,.123,.289,.05,.111,steel)
 }
}
function projector(J,x,y,z){
 J.box('trim',x,y-.078,z,.071,.198,.068,0xb8bfbb);
 J.box('inside',x,y-.173,z,.178,.058,.222,0xabb4b8);
 J.box('inside',x,y-.269,z,.456,.162,.528,0xe3e7e4);
 J.box('inside',x-.235,y-.272,z-.011,.014,.095,.441,0x686c73);
 J.beam('trim',[x-.216,y-.261,z+.115],[x-.255,y-.261,z+.115],.066,ink,1,16);
 J.beam('glow',[x-.257,y-.261,z+.115],[x-.265,y-.261,z+.115],.047,0xcbe8ff,1,16);
 for(let i=0;i<7;i++)J.box('trim',x-.244,y-.267,z-.178+i*.029,.009,.083,.009,0xbfc2c3);
 // The cable loop and service sockets face the audience.
 J.box('inside',x+.231,y-.257,z-.071,.011,.107,.302,0xa5a9aa);
 for(let i=0;i<5;i++)J.box('inside',x+.242,y-.256,z-.182+i*.055,.012,.039,.037,i===3?0x346b89:0x384047);
 let start=[x+.032,y-.061,z-.028];
 for(let q of [[.146,-.089,-.046],[.247,-.146,-.059],[.331,-.198,-.123],[.324,-.245,-.176],[.243,-.253,-.181]]){
    const end=[x+q[0],y+q[1],z+q[2]]; J.beam('inside',start,end,.012,ink,1,7);start=end
 }
 for(let i=0;i<8;i++)J.box('inside',x+.23,y-.269,z+.129+i*.011,.011,.083,.006,0x657273);
 for(let a of [-1,1])J.box('inside',x+.03,y-.353,z+a*.19,.103,.014,.041,0x8f9396)
}
export function conferenceCeiling(J,room){
 const {x,z,u,v,c,cx,w,d,y,H,truss,curtain,blinds,math,bio}=room;
 let top=y+H;
 if(truss||curtain||math){
   // Two parallel air returns bracket the recessed strip lights. The Taizhou
   // conference room uses a broad backlit centre instead of the narrow strips.
   let width=math?d*.682:d*(truss?.484:.525);
   for(let side of [-1,1]){
     let edge=c+side*width/2,depth=(d-width)/2;
     J.box('hall',cx,top-.105,edge+side*depth/2,w,.209,depth,neutral);
     J.box('inside',cx,top-.214,edge+side*.021,w,.017,.058,0xe7e5dc);
     ventRun(J,x+.239,u-.232,top-.216,edge+side*.185,math?.147:.188);
     let count=truss?8:6;
     for(let j=0;j<count;j++)spot(J,x+w*(j+.5)/count,top-.219,edge+side*depth*.663)
   }
   if(math){
     J.box('inside',cx,top-.135,c,w-.321,.168,width+.026,0xefdcb8);
     for(let i=0;i<9;i++){
       let X=x+.364+(w-.728)*(i+.5)/9;
       J.box('lightPanel',X,top-.226,c,(w-.728)/9+.001,.017,width-.414,0xffedc6)
     }
     J.box('trim',cx,top-.256,c,w-.512,.104,.273,0xb0c2bb);
     J.box('rail',cx,top-.311,c,w-.621,.015,.086,0x616d67);
     top-=.298
   }else{
     let count=truss?7:5;
     for(let j=0;j<count;j++){
       let X=x+w*(j+.5)/count;
       J.box('trim',X,top-.031,c,truss?.196:.267,.039,width-.042,0x8f9497);
       J.box('roomLED',X,top-.059,c,truss?.135:.221,.023,width-.066,0xf0f7ff);
       if(j)J.box('inside',X-w/count*.5,top-.009,c,.015,.012,width-.027,0xbcbfbd)
     }
     J.box('trim',cx,top-.012,c,w,.031,.015,0xb8b8b5)
   }
 }else{
   const n=blinds?5:4;
   for(let i=0;i<n;i++)for(let s of [-1,1]){
     let X=x+w*(i+.5)/n,Z=c+s*d*.234;
     J.box('trim',X,top-.021,Z,.624,.021,.626,0xbec2c4);
     J.box('roomLED',X,top-.038,Z,.583,.021,.581,neutral);
   }
   for(let i=1;i<n;i++)J.box('inside',x+w*i/n,top-.003,c,.012,.005,d-.152,0xa1a8ac);
   for(let i=0;i<4;i++)J.box('inside',cx,top-.003,z+d*(i+.5)/4,w-.183,.005,.013,0xacb4b7)
 }
 if(!bio||room.on402)projector(J,cx-.941,top,c)
}
function wallClock(J,f,p,y){
 let face=J.materials.sticker('western meeting clock',192,192,(a,w,h)=>{
   a.clearRect(0,0,w,h);
   a.fillStyle='#515759';a.beginPath();a.arc(96,96,95,0,Math.PI*2);a.fill();
   a.fillStyle='#f3f1e9';a.beginPath();a.arc(96,96,87,0,Math.PI*2);a.fill();
   a.translate(96,96);a.fillStyle='#404a4c';
   for(let i=0;i<60;i++){a.fillRect(i%5?-1:-2,70,i%5?2:4,i%5?6:12);a.rotate(Math.PI/30)}
   a.rotate(-.571);a.fillRect(-2,-66,4,70);
   a.rotate(1.517);a.fillRect(-3,-39,6,46);
 });
 f.side('letters',p-.202,p+.202,y-.201,y+.201,.172,0xffffff,face)
}
function slidingBoard(J,f,x,y){
 f.box('trim',x,y+1.398,.284,2.328,1.323,.061,frame);
 f.box('inside',x,y+1.398,.319,2.271,1.253,.029,0xe1e6df);
 f.box('trim',x,y+.779,.392,2.334,.031,.156,frame);
 for(let s of [-1,1]){
   f.box('rail',x+1.05*s,y+.404,.279,.035,.803,.053,steel);
   f.box('rail',x+1.05*s,y+.075,.261,.057,.049,.456,steel);
   for(let d of [.104,.444])J.root.beam('inside',f.at(x+1.05*s-.013,y+.04,d),f.at(x+1.05*s+.013,y+.04,d),.039,ink,1,10)
 }
 for(let i=0;i<3;i++)f.box('inside',x-.898+i*.201,y+.806,.36,.148,.018,.02,[0x273a4f,0xa44637,0x355c75][i]);
}
export function conferenceWalls(J,room){
 const {x,z,u,v,c,cx,w,d,y,H,truss,curtain,blinds,math,bio,near,far,west,east,door,on402}=room;
 const sw=math?3.304:bio?3.37:blinds?3.177:truss?2.951:2.813,sh=sw*(math?.732:.646),center=truss?d*.628:curtain?d*.493:d*.5;
 const sy=y+(math?1.794:truss||curtain?1.923:1.834);
 west.box('inside',center,sy+sh*.5+.051,.194,sw+.237,.142,.182,0x24272c);
 west.box('trim',center,sy-sh*.5-.067,.207,sw+.235,.035,.084,0x3c4547);
 if(truss||curtain){
   // In 308 the curtain occupies the left wall. In 408 a run of paired
   // diagonal members frames the blinds on both sides of the long room.
   for(let f of [far,near]){
     const start=f===far&&door===1?3.234:0,len=w-start,height=H-.226;
     if(curtain&&f===near){
       rollingBoard(J,f,3.142,y,room.scope,()=>slidingBoard(J,f,3.142,y),{screen:room.screen,center:west.at(center,sy,.243),sw,sh});
       for(let i=0;i<10;i++){
         let a=w*i/10,b=w*(i+1)/10;
         f.side('blind',b,a,y+.149,y+height,-.084,0x889497);
         f.box('trim',a,y+height*.5,-.096,.043,height,.035,steel)
       }
       continue
     }
     const n=Math.ceil(len/1.793);
     f.box('trim',start+len*.5,y+height-.018,.132,len,.067,.138,silver);
     for(let i=0;i<n;i++){
       let a=start+len*i/n,b=start+len*(i+1)/n;
       const open=f===near&&truss?([.162,.164,.206,.183,.171,.147,1.332,2.509,.528][i]??.182):.133;
       f.side('blind',a+.011,b-.011,y+open,y+height-.039,.126,f===far?0xd6d3d0:0xd3e3e3);
       f.box('trim',(a+b)*.5,y+open,.129,b-a-.009,.032,.024,0xa3a9a9);
       f.box('trim',a,y+height*.5,.134,.047,height-.077,.067,0xa8adae);
       if(truss){
          let p=a+(i%2?.028:.953)*(b-a),q=a+(i%2?.953:.028)*(b-a),th=Math.hypot(p-q,height);
          J.root.shape('inside','box',f.at(mid(p,q),y+height*.5,.301),[.141,th,.176],0x4b5359,f.a,0,-Math.atan2(q-p,height));
          if(i%3===1)J.root.shape('inside','box',f.at(mid(p,q),y+height*.499,.392),[.073,.281,.008],0xc5bc5c,f.a,0,-Math.atan2(q-p,height))
       }
     }
     if(curtain){
       const N=Math.ceil(len/.057),edge=t=>f.at(start+len*t/N,y+.088,.198+.067*Math.cos(t*Math.PI*.5));
       for(let i=0;i<N;i++){
         let a=edge(i),b=edge(i+1),c=b.slice(),d=a.slice();c[1]=d[1]=y+height;
         J.root.face('fabric',a,b,c,d,i%4===1?0xb9ad9e:0xded4c5,J.uv(.117,1.39))
       }
     }
   }
   const right=curtain?d*.875:d*.214;
   closed(J,west,right,y,1.104,.128,2.212,1,curtain?0xb59a7d:0x988c80);
   wallClock(J,west,truss?d*.287:d*.796,y+2.649);
   for(let s of [-1,1]){
     let a=center+1.879*s;
     west.box('trim',a,y+2.329,.143,.084,.162,.128,0xe3e4db);
     J.shape('inside','sphere',[x+.278,y+2.326,v-a],[.132,.128,.144],0x323636)
   }
 }
 if(blinds){
    let height=H-.652;
    for(let f of [near,far,east]){
       const a=f===far?3.217:0,b=f.L,L=b-a,n=Math.ceil(L/1.432);
       for(let i=0;i<n;i++){
          const t=a+L*i/n;
          f.side('blind',t,t+L/n,y+.099,y+height,.139,0xadb9bc);
          f.box('inside',t,y+height*.5,.183,.061,height,.075,0xe0e2df)
       }
       for(let t of [height-.073,height+.004,.116])f.box('inside',mid(a,b),y+t,.169,L,.05,.079,0xe3e5e0);
       f.side('window',a,b,y+.117,y+height,.192,0xadbac2)
    }
    slidingBoard(J,near,4.981,y);
    near.solid(4.981,y+.999,.244,2.346,1.995,.316)
 }
 if(math){
    for(let s of [-1,1]){
       const p=d*.5+s*3.518;
       west.box('panel',p,y+1.529,.142,2.431,3.023,.075,0x743f2f);
       for(let i of [-1,1]){
         west.box('honey',p+.534*i,y+1.146,.206,1.06,2.289,.049,0x78452e);
         west.box('rail',p+.024*i,y+1.146,.237,.013,2.289,.008,0x825f3e);
         west.box('rail',p+.152*i,y+1.144,.264,.025,1.489,.036,silver)
       }
       west.box('inside',d*.5+s*2.154,y+2.604,.174,.145,.559,.157,0x303739)
    }
    for(let f of [far,near]){
       let start=f===far?3.23:0;
       for(let j=0;j<4;j++){
         f.box('plaster',mid(f.L,start),y+.386+j*.774,.141,f.L-start,.765,.099,j%2?0xd5c7b6:0xd4c6b5);
         f.box('trim',mid(f.L,start),y+.765+j*.774,.182,f.L-start,.009,.024,0xb1aba2)
       }
    }
 }
 if(bio){
   for(let s of [-1,1])west.box('inside',center+s*1.866,y+2.446,.157,.039,.701,.052,0xb7bebf);
   if(on402){
     near.box('honey',1.828,y+.441,.404,3.023,.864,.543,0xd7c7a1,true);
     near.box('inside',1.828,y+.883,.419,3.084,.041,.554,0xded6bd);
     for(const i of [-1,0,1])near.box('rail',1.829+i*.997,y+.528,.684,.044,.225,.026,silver);
     west.box('honey',.971,y+.563,1.029,.921,1.124,.564,0x653728,true);
     west.box('inside',.981,y+1.127,1.039,1.047,.041,.604,0x231f27);
    }else closed(J,west,1.039,y,1.139,.128,2.289,1,0xe6e5de)
 }
 return {sw,sh,center,sy}
}
