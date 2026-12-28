import {rand,TAU} from '../../science/kit.js';
import {CN} from '../../science/materials.js';
import {screen,X,Y,Z} from './room.js';

export function finishes(k){
 const {T,mat}=k,rng=rand(529038),all=[];
 function sheet(w,h){
    let c=document.createElement('canvas');c.width=w;c.height=h;
    return c.getContext('2d')
 }
 const map=(p,tile=false)=>{
    const t=new T.CanvasTexture(p.canvas);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;
    if(tile)t.wrapS=t.wrapT=T.RepeatWrapping;
    all.push(t);return t
 };
 const add=(key,title,source,options)=>{
    let m=mat[key]=mat[source].clone();m.name=title;m.onBeforeCompile=mat[source].onBeforeCompile;
    m.customProgramCacheKey=()=>key;Object.assign(m,options);
    return m
 };
 const oak=sheet(1024,512);
 const im=oak.createImageData(1024,512);
 for(let j=0;j<512;j++){
    const band=(rng()-.5)*6;
    for(let i=0;i<1024;i++){
       let p=4*(j*1024+i);
       const u=j/512,v=i/1024;
       const g=2.6*Math.sin(TAU*(u*44+.079*Math.sin(TAU*v)))+1.4*Math.sin(TAU*(u*16+.108*Math.cos(2*TAU*v)));
       const tone=230+band+g+10.5*(rng()-.5)+4.6*Math.sin(TAU*(u*5+v));
       im.data[p]=tone;im.data[p+1]=tone*.994;im.data[p+2]=tone*.986;im.data[p+3]=255
    }
 }
 oak.putImageData(im,0,0);
 const oakMat=add('meeTable','529 · 亮漆长桌','auburn',{map:map(oak,true),roughness:.181,metalness:.064});
 oakMat.userData.units=[1.338,.752];
 add('meeChrome','529 · 金属管与话筒支架','trim',{roughness:.149,metalness:.832});
 const cotton=sheet(256,256);
 const m=cotton.createImageData(256,256);
 for(let j=0;j<256;j++)for(let i=0;i<256;i++){
    const h=4*(i+256*j),s=234+17*(rng()-.5)+(((i>>1)+(j>>1))%2?4.6:-4.6);
    m.data[h]=m.data[h+1]=m.data[h+2]=s;m.data[h+3]=255
 }
 cotton.putImageData(m,0,0);
 const woven=add('meeCloth','529 · 织物和吸声饰面','fabric',{map:map(cotton,true),side:T.DoubleSide,roughness:.845});
 woven.userData.units=[.744,.693];
 const p=sheet(2048,1024);
 const box=(x,y,w,h,c,r=0)=>{
    p.fillStyle=c;p.beginPath();p.roundRect(x,y,w,h,r);p.fill()
 };
 const text=(s,x,y,size,c,bold='500',limit=1660,font=CN)=>{
    p.font=bold+' '+size+'px '+font;p.fillStyle=c;p.fillText(s,x,y,limit)
 };
 const ring=(x,y,r,t,c)=>{
    p.strokeStyle=c;p.lineWidth=t;p.beginPath();p.arc(x,y,r,0,TAU);p.stroke()
 };
 // Raised wall lettering. The original institutional seal is represented
 // by a typographic medallion at the same location.
 text('We Dream. We Design. We Build.',12,56,59,'#263039','700',1465,'Arial, sans-serif');
 box(22,82,215,215,'#f2ece4',108);ring(130,190,103,5,'#a7444a');
 ring(130,190,72,3,'#a7444a');p.textAlign='center';
 const label='SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY';
 for(let j=0;j<label.length;j++){
    p.save();p.translate(130,190);p.rotate((j/(label.length-1)-.5)*4.95);
    text(label[j],0,-82,13,'#a7444a','600');p.restore()
 }
 text('南科大',130,201,33,'#a7444a','600');p.textAlign='left';
 box(274,84,5,216,'#283245');
 text('MEE',317,259,217,'#123763','900',469,'Arial, sans-serif');
 text('机械与能源工程系',807,168,67,'#183859','700',651);
 text('DEPARTMENT OF MECHANICAL',812,216,34,'#25465f','600',633,'Arial, sans-serif');
 text('AND ENERGY ENGINEERING',812,259,34,'#25465f','600',633,'Arial, sans-serif');
 const cx=1812,cy=220;
 box(cx-209,cy-209,418,418,'#f1f1ec',209);ring(cx,cy,200,2,'#676969');
 for(let j=0;j<60;j++){
    p.save();p.translate(cx,cy);p.rotate(j*TAU/60);
    box(j%5?-1:-2,-196,j%5?2:4,j%5?6:15,'#51525a');p.restore()
 }
 p.textAlign='center';
 for(let j=1;j<=12;j++){
    const a=TAU*j/12;
    text(''+j,cx+144*Math.sin(a),cy-144*Math.cos(a)+17,46,'#34353a','600',84,'Arial, sans-serif')
 }
 text('QUARTZ',cx,cy+66,14,'#757575','500');p.textAlign='left';
 for(let i=0;i<4;i++){
    const y=330+i*59;box(0,y,505,57,'#edb2b9');
    p.textAlign='center';text(['主讲人','讨论席','机械与能源工程系','会议主持'][i],249,y+41,35,'#352a33','600',445);
    p.textAlign='left'
 }
 box(552,334,357,536,'#fafbf8');
 box(570,359,319,6,'#154764');
 text('双连杆机构　动作记录',575,404,23,'#274760','600');
 text('第一转角　　　　第二转角　　　　位置',575,438,15,'#526878');
 for(let j=0;j<8;j++)box(575,451+29*j,310,1,'#728391');
 for(let j=0;j<11;j++)box(582+j*25,784-65*Math.sin((j+1)*.244),19,75*Math.sin((j+1)*.244),'#4a837f');
 text('机械与能源工程系',579,844,16,'#1c5378');
 box(0,581,324,441,'#264857');box(20,619,68,4,'#c79f62');
 text('机械臂',22,712,43,'#f9f5e7','600');text('平面运动',22,771,34,'#f7f4eb','600');
 for(let i=0;i<6;i++)ring(227,934,24+i*8,2,'#839a97');
 box(967,347,513,157,'#225755');box(967,347,513,19,'#67ae84');
 text('饮 用 水',1043,442,54,'#f6fffa','700');text('350 mL',1270,436,21,'#ecf1ea');
 box(991,457,461,3,'#86cd9a');
 const captions=['关节一','关节二','切换目标','回到起点'];
 for(let j=0;j<4;j++){
    const y=555+100*j;
    box(970,y,459,94,j<2?'#174468':'#20655f');text(captions[j],1091,y+66,44,'#f3faf9','600');
    if(j<2){
       text('−',994,y+63,50,'#f9faf9','600');text('+',1354,y+62,43,'#f9faf9','600')
    }
 }
 box(1504,504,538,265,'#10171c');
 for(let i=0;i<12;i++)for(let j=0;j<5;j++){
    if(j===4&&i>2&&i<9)continue;
    const x=1510+44*i,y=511+51*j;
    box(x,y,j===4&&i===2?300:37,41,'#282c32',4);
    if(j<4)text(['1234567890-=','QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,./'][j][i]||'',x+11,y+27,15,'#e5e8ed');
 }
 box(1513,832,518,170,'#143c50');
 text('会议话筒',1554,923,43,'#efefeb','600');text('启用  /  静音',1780,920,23,'#b2dbdc');
 const paper=add('meePrint','529 · 会议资料和计时器','inside',{map:map(p),alphaTest:.246,roughness:.52,side:T.DoubleSide});
 const old=k.materials.dispose;k.materials.dispose=()=>{old();for(let t of all)t.dispose()};
 const uv=(x,y,u,v)=>[x/2048,1-v/1024,u/2048,1-v/1024,u/2048,1-y/1024,x/2048,1-y/1024];
 return {identity:uv(4,2,1490,308),time:uv(1605,13,2019,427),worksheet:uv(555,335,907,869),
    cover:uv(1,582,322,1020),bottle:uv(969,348,1478,501),name:j=>uv(2,332+j*59,502,384+j*59),
    dial:j=>uv(972,556+j*100,1427,646+j*100),keys:uv(1506,506,2040,765),mic:uv(1514,834,2029,999)}
}

// Deliberately evaluate the emitted LCD image at the specular hit. A baked
// room reflection alone cannot follow slide changes or the articulated arm.
export function finishTable(k){
 const metal=k.mat.meeChrome,prepared=metal.onBeforeCompile,id=metal.customProgramCacheKey();
 metal.onBeforeCompile=function(s,r){
    prepared.call(this,s,r);
    if(!s.fragmentShader.includes('varying vec3 sciP;'))return;
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
       {
          vec3 n=scLocalOf(inverseTransformDirection(normal,viewMatrix));
          vec3 eye=scLocalOf(cameraPosition-scRoot);
          vec3 ray=reflect(normalize(sciP-eye),n);
          float ceiling=smoothstep(.365,.819,ray.y);
          float grazing=1.-abs(dot(normalize(sciP-eye),n));
          float shade=.231+.58*ceiling+.22*smoothstep(.476,.807,-ray.y)+.14*grazing;
          outgoingLight*=shade;
          if(ray.y>.071){
             vec2 hit=sciP.xz+(22.986-sciP.y)*ray.xz/ray.y;
             vec2 coves=abs(abs(hit-vec2(5.144,58.8615))-vec2(3.936,6.2425));
             float inside=1.-smoothstep(.05,.31,max(abs(hit.x-5.144)-3.936,abs(hit.y-58.8615)-6.2425));
             float line=exp(-6.2*min(coves.x,coves.y))*inside;
             outgoingLight+=scPower*vec3(1.,.978,.938)*(1.13*line+.034*ceiling);
          }
       }
       #include <opaque_fragment>
    `)
 };
 metal.customProgramCacheKey=()=>id+'-529-nickel';
 const m=k.mat.meeTable,prior=m.onBeforeCompile,cache=m.customProgramCacheKey();
 const {x,y,z,w,h}=screen;
 m.onBeforeCompile=function(s,r){
    prior.call(this,s,r);
    if(!s.fragmentShader.includes('varying vec3 sciP;'))return;
    s.uniforms.meePanel={value:k.mat.meeScreen.map};
    s.fragmentShader='uniform sampler2D meePanel;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      {
       vec3 deskEye=scLocalOf(cameraPosition-scRoot);
       vec3 d=normalize(sciP-deskEye);
       vec3 n=scLocalOf(inverseTransformDirection(normal,viewMatrix));
       vec3 ray=reflect(d,n);
       if(n.y>.907 && ray.z<-.084 && ray.y>.013){
          vec3 hit=sciP+ray*((${(Z+z).toFixed(4)}-sciP.z)/ray.z);
          vec2 uv=vec2(.5)+(hit.xy-vec2(${(X+x).toFixed(4)},${y.toFixed(4)}))/vec2(${w.toFixed(4)},${h.toFixed(4)});
          vec2 coverage=1.-smoothstep(vec2(.456),vec2(.589),abs(uv-.5));
          float fres=pow(1.-clamp(ray.y,0.,1.),4.);
          if(coverage.x*coverage.y>.001){
             vec3 led=textureLod(meePanel,clamp(uv,.01,.99),4.67+.81*fres).rgb;
             outgoingLight+=led*coverage.x*coverage.y*(.052+.384*fres)*vec3(.92,.971,1.071);
          }
       }
      }
      #include <opaque_fragment>
    `)
 };
 m.customProgramCacheKey=()=>cache+'mech529-led'
}
