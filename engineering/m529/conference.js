import {PI,TAU,rand} from '../../science/kit.js';
import {Y,desk,room,palette as c} from './room.js';
const {x:X,z:front,end:back,w:W,y:T}=desk,mid=(front+back)*.5,depth=back-front;
function conference(k){
 const central=.628;
 k.box('panel',X,T-.049,mid,W-.025,.036,depth-.019,0x281d20);
 k.box('meeTable',X,T-.021,front+.305,W,.042,.608,0x502d29);
 k.box('meeTable',X,T-.021,back-.397,W,.042,.791,0x512d27);
 const f=front+.611,b=back-.795,d=b-f;
 for(const sign of [-1,1]){
    const w=(W-central)*.5;
    for(let j=0;j<3;j++){
       const x=X+sign*(central+w)*.5,z=f+d*(j+.5)/3;
       k.box('meeTable',x,T-.021,z,w-.003,.042,d/3-.002,j%2?0x4e2d29:0x4e2d2a);
       k.box('meeTable',X+sign*(W/2-.005),T-.017,z,.012,.032,d/3-.003,0x392021)
    }
    for(let offset of [.694,depth-.694]){
       k.box('meeTable',X+sign*.473,Y+.35,front+offset,.081,.68,.677,0x3f2123);
       k.collision(X+sign*.473,Y+.35,front+offset,.081,.695,.677);
       k.box('trim',X+sign*.473,Y+.022,front+offset,.117,.044,.691,0x4c4c50)
    }
 }
 k.box('meeTable',X,T-.022,(f+b)*.5,central-.003,.042,d,0x4a2d2c);
 k.collision(X,T-.025,mid,W,.05,depth);
 k.block('panel',X-.316,front+.502,X+.316,back-.502,Y+.002,T-.054,0x351c1c,true);
 // Floor shadow, satin metal outlet plates, recessed contacts.
 k.floor('shadow',X-W*.5-.37,front-.33,X+W*.5+.37,back+.36,Y+.0021,0x574a45,W+.74,depth+.69,0,0);
 for(let z of [front+.271,mid,back-.649]){
    k.box('trim',X,T+.001,z,.357,.006,.131,c.chrome);
    k.box('inside',X,T+.004,z,.303,.004,.089,0x211f24);
    for(let i=0;i<3;i++){
       const x=X+(i-1)*.096;
       k.box('inside',x,T+.007,z,.079,.004,.078,0x353336);
       for(let j of [-1,1])k.shape('inside','box',[x+.011*j,T+.01,z+.007],[.006,.004,.014],0x0b0d10,-j*.526);
       k.box('inside',x,T+.01,z-.012,.005,.004,.015,0x0b0d10)
    }
 }
}
function water(k,x,y,z,atlas){
 const pale=0xaac0c3;
 k.beam('inside',[x,y,z],[x,y+.014,z],.03,0x94a6a6,1,14);
 k.beam('window',[x,y+.013,z],[x,y+.129,z],.033,0xc9eee1,1,14);
 k.beam('trim',[x,y+.016,z],[x,y+.108,z],.027,pale,1,14);
 k.beam('window',[x,y+.129,z],[x,y+.157,z],.033,0xebbdb7,.48,14);
 k.beam('inside',[x,y+.157,z],[x,y+.172,z],.017,0xf3eee0,1,14);
 const uv=atlas.bottle;
 for(let j=0;j<16;j++){
    const p=(i,h)=>[x+.0337*Math.sin(i*PI/8),y+h,z+.0337*Math.cos(i*PI/8)];
    const u=i=>uv[0]+(uv[2]-uv[0])*i/16,l=uv[1],v=uv[5];
    k.face('meePrint',p(j,.043),p(j+1,.043),p(j+1,.104),p(j,.104),0xffffff,[u(j),l,u(j+1),l,u(j+1),v,u(j),v])
 }
 for(let h of [.017,.029,.121,.132])k.beam('window',[x,y+h,z],[x,y+h+.005,z],.034,pale,1,14)
}
function plants(k,z,rng){
 const x=X,y=T+.013;
 k.beam('inside',[x,T,z],[x,y,z],.129,0xc1b7a9,1,18);
 k.beam('inside',[x,y,z],[x,y+.124,z],.112,0xf2ebe2,1.067,20);
 k.beam('inside',[x,y+.122,z],[x,y+.127,z],.106,0x3f3628,1,16);
 k.collision(x,T+.078,z,.219,.157,.217);
 // Fold each lanceolate leaf along its central vein.
 for(let i=0;i<18;i++){
    const angle=i*2.3997+rng()*.21,cs=Math.cos(angle),sn=Math.sin(angle);
    const length=.133+rng()*.069,limb=.021+.067*rng(),h=.153+.147*rng(),rise=.054+.081*rng(),span=.033+.017*rng();
    const pt=(r,d,t)=>[x+r*cs-d*sn,y+t,z+r*sn+d*cs];
    const leaf=(u,v)=>pt(limb+length*u,span*v*Math.pow(Math.sin(PI*u),.816),
       h+rise*u+.027*Math.sin(PI*u)+.009*Math.abs(v)*Math.sin(PI*u));
    const shade=[0x913c50,0x8e404b,0x7c3a4c,0x675140,0x657348,0x9e585e,0x764c46][i%7];
    k.beam('inside',pt(.021,0,.115),leaf(0,0),.0022,0x554c30,1,5);
    k.beam('inside',leaf(0,0),leaf(.62,0),.0017,0xb98362,1,5);
    for(let j=0;j<4;j++)for(let side of [-1,1]){
       const a=j/4,b=(j+1)/4;
       const A=leaf(a,0),B=leaf(a,side),C=leaf(b,side),D=leaf(b,0);
       if(j===0){B[0]+=.0008;B[1]+=.0007}
       k.face('green',A,B,C,D,k.tint(shade,side<0?.858:1.113))
    }
 }
}
function write(k,x,z,a,pattern){
 const ca=Math.cos(a),sa=Math.sin(a);
 const p=(u,v,h)=>[x+u*ca+v*sa,T+h,z-u*sa+v*ca];
 k.shape('inside','box',p(0,0,.002),[.211,.004,.294],0xeae7e1,a);
 k.face('meePrint',p(-.105,.145,.0044),p(.105,.145,.0044),p(.105,-.145,.0044),p(-.105,-.145,.0044),0xffffff,pattern);
 k.beam('seatBase',p(.065,-.071,.012),p(.081,.052,.012),.0053,0x1a2a31);
 k.beam('meeChrome',p(.081,.052,.012),p(.083,.068,.012),.0052,c.chrome,.12,7)
}
function card(k,x,z,a,pattern){
 const ca=Math.cos(a),sa=Math.sin(a),p=(u,h,v)=>[x+u*ca+v*sa,T+h,z-u*sa+v*ca];
 for(let s of [-1,1]){
    k.face('meePrint',p(-s*.122,.003,s*.033),p(s*.122,.003,s*.033),p(s*.122,.073,0),p(-s*.122,.073,0),0xffffff,pattern)
 }
 k.beam('trim',p(-.123,.074,0),p(.123,.074,0),.0018,0xcbc8bf)
}
function movable(k,x,z,a,atlas,book){
 const K=k.root,T3=K.T,h=book?.026:.172;
 const pos=k.world(x,T+h*.5+.003,z),yaw=k.worldYaw(a),mesh=new T3.Group();
 mesh.position.fromArray(pos);mesh.rotation.y=yaw;mesh.name=book?'机械臂 · 平面运动':'会议用水';K.out.loose.add(mesh);
 const o={mesh,pos,yaw,name:mesh.name,label:'拿起'+mesh.name,friction:.56,bounce:.063,drag:.19};
 if(book){
    Object.assign(o,{size:[.203,h,.27],mass:.328,radius:.133});
    K.under(mesh,()=>{
       K.box('inside',0,0,0,.199,h-.005,.267,0xf8f2e6);
       for(let j of [-1,1])K.box('inside',0,j*(h*.5-.0015),0,.203,.003,.27,0x1c424c);
       K.box('inside',-.101,0,0,.004,h,.27,0x203841);
       const y=h*.5+.0007;K.face('meePrint',[-.101,y,.134],[.101,y,.134],[.101,y,-.134],[-.101,y,-.134],0xffffff,atlas.cover)
    })
 }else{
    const hull=[];
    for(const [y,r]of [[0,.029],[.014,.033],[.124,.033],[.172,.017]])for(let j=0;j<14;j++)hull.push(r*Math.sin(TAU*j/14),y-.086,r*Math.cos(TAU*j/14));
    Object.assign(o,{radius:.033,mass:.366,cylinder:[.172,.033],hull:new Float32Array(hull)});
    K.under(mesh,()=>water(K,0,-.086,0,atlas))
 }
 K.out.toys.push(o)
}
function microphone(k,root,x,z,a,index,control,all){
 const cs=Math.cos(a),sn=Math.sin(a),p=(u,h,v)=>[x+cs*u+sn*v,T+h,z-sn*u+cs*v];
 const chrome=0xd6d9dd;
 // The microphone base follows an oval racetrack. A chrome bevel
 // catches the ceiling strip independently of the dark top insert.
 function shell(r,len,y){
    const ring=[];
    for(let s of [1,-1])for(let j=0;j<=8;j++){
      const t=-PI*.5+j*PI/8;
      ring.push(p(s*(len+Math.cos(t)*r),y,s*r*Math.sin(t)))
    }
    return ring
 }
 const rings=[shell(.056,.047,.003),shell(.066,.048,.011),shell(.063,.047,.031),shell(.053,.046,.046),shell(.051,.046,.049)];
 for(let j=1;j<rings.length;j++)for(let n=0;n<18;n++){
    let i=(n+1)%18,r=rings[j-1],s=rings[j];
    k.face(j===4?'seatBase':'meeChrome',r[n],s[n],s[i],r[i],j===4?0x303235:chrome)
 }
 k.shape('seatBase','cushion',p(0,.042,0),[.181,.016,.1],0x414348,a);
 for(let side of [-1,1])k.beam('seatBase',p(side*.045,.036,0),p(side*.045,.049,0),.049,0x404247,1,16);
 k.shape('inside','box',p(0,.051,.005),[.121,.004,.052],0xb5b9b6,a);
 for(let j of [-1,1])k.beam('trim',p(.065*j,.047,.005),p(.065*j,.053,.005),.022,0x9c9e9e,1,14);
 k.shape('inside','box',p(0,.053,.042),[.046,.007,.015],0xd9d9d9,a);
 k.collision(...p(0,.029,0),.226,.056,.128,a);
 const arm=[[0,.055,-.043],[0,.089,-.047],[0,.118,-.039],[0,.138,-.017],[0,.224,.243],[0,.238,.294]];
 for(let i=1;i<arm.length;i++)k.beam('meeChrome',p(...arm[i-1]),p(...arm[i]),i===1?.008:.0048,chrome,1,8);
 k.beam('seatBase',p(0,.235,.271),p(0,.248,.332),.0148,0x1a1b23,1,11);
 k.beam('inside',p(0,.247,.329),p(0,.25,.343),.0144,0x1a1b23,.53,10);
 const K=k.root,indicator=new K.T.Group();indicator.name='会议话筒 '+index;root.add(indicator);
 K.under(indicator,()=>{
    k.beam('meeSignal',p(0,.218,.231),p(0,.226,.252),.008,0xfe6342,1,10);
    k.shape('meeSignal','box',p(0,.058,.042),[.033,.003,.01],0xff6f47,a)
 });
 indicator.visible=false;
 all.push(indicator);
 const points=[[0,.011,-.061],[-.025,.008,-.097],[-.053,.007,-.134],[-.092,.006,-.147],[-.137,.005,-.148]];
 for(let j=1;j<points.length;j++)k.beam('inside',p(...points[j-1]),p(...points[j]),.0038,0x20232b,1,7);
 k.beam('trim',p(-.137,.0004,-.148),p(-.137,.004,-.148),.014,0x6b6663,1,10);
 k.interact(p(0,.245,.301),()=>control.state.active===index?'关闭 '+index+' 号话筒':'打开 '+index+' 号话筒',()=>{
    const on=control.state.active===index?null:index;
    control.state.active=on;
    all.forEach((node,j)=>node.visible=(j+1===on));
    control.refresh();
    return on===null?'话筒均已静音':on+' 号话筒指示灯亮起'
 },2.016)
}
export function conferenceTable(k,group,atlas,control){
 conference(k);
 const rng=rand(529237),all=[];
 k.mat.meeSignal=new k.T.MeshBasicMaterial({vertexColors:true,toneMapped:false,name:'529 · 话筒指示灯'});
 for(const sign of [-1,1])for(let i=0;i<8;i++){
    const a=sign*PI/2,v=desk.first+i*desk.step;
    microphone(k,group,X+sign*.428,v,a,all.length+1,control,all);
    if((i+sign+1)%3===0)card(k,X+sign*.59,v+.138,a,atlas.name(i%4));
    if((i+sign)%3===1)water(k,X+sign*.752,T+.002,v-.138,atlas);
    if(i%2===0&&!(i===0&&sign<0))write(k,X+sign*.956,v,a+.112*(rng()-.5),atlas.worksheet)
 }
 microphone(k,group,X,front+.457,PI,17,control,all);
 microphone(k,group,X,back-.861,0,18,control,all);
 for(const v of [3.824,5.452,7.04])plants(k,v,rng);
 movable(k,X+.877,back-.227,PI/2+.092,atlas,true);
 movable(k,X-.888,front+.201,-PI/2,atlas,false);
 return all
}
