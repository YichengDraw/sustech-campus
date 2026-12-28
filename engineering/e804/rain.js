// The public 2022 views establish the size and mounting of the projection
// screen. This original demonstration conserves water on a one-square-metre
// collecting plate. Storage capacities are teaching inputs, not site data.
import {CN} from '../../science/materials.js';
import {Y,H,screen,room} from './space.js';
const depths=[5,15,30],capacity=[2,12,24];
const themes=['一平方米能接住多少雨','雨水流向哪里','比较两块地面'];
const TAU=Math.PI*2;
function graphic(c,e){
 const {page,rainIndex,elapsed}=e;
 const w=1200,h=820,total=depths[rainIndex],held=capacity[e.holdIndex];
 const stamp=(s,x,y,n,col='#163453',align='left',bold=500,limit=1000)=>{
    c.fillStyle=col;c.font=bold+' '+n+'px '+CN;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,limit)
 };
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const line=(x,y,u,v,d,col)=>{
    c.strokeStyle=col;c.lineWidth=d;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 };
 const ring=(x,y,r,d,col,b=0,t=TAU)=>{
    c.strokeStyle=col;c.lineWidth=d;c.beginPath();c.arc(x,y,r,b,t);c.stroke()
 };
 const polygon=(points,col)=>{
    c.fillStyle=col;c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();c.fill()
 };
 box(0,0,w,h,'#262429');box(16,76,w-32,h-92,page===0?'#33415e':'#faf9f6');
 if(page===0){
    const gradient=c.createRadialGradient(285,415,6,388,401,777);
    gradient.addColorStop(0,'#6393aa');gradient.addColorStop(.42,'#334565');gradient.addColorStop(1,'#464760');
    box(16,76,w-32,h-92,gradient);
    for(let j=0;j<27;j++){
       const x=308+204*Math.sin(j*1.07),y=344+188*Math.cos(j*1.464);
       line(x,y,x-17,y+33,1,'#779fbe')
    }
    for(let n=0;n<9;n++)ring(305,419,99+n*14,n===4?4:1.17,n%4===0?'#97dbdc':'#599fb8',n*.247,n*.647+2.67);
    for(let n=0;n<48;n++)line(305+197*Math.cos(n*TAU/48),419+197*Math.sin(n*TAU/48),305+206*Math.cos(n*TAU/48),419+206*Math.sin(n*TAU/48),2,'#9ccad7');
    c.beginPath();c.moveTo(305,304);c.bezierCurveTo(248,399,223,427,251,471);
    c.bezierCurveTo(278,519,343,521,366,472);c.bezierCurveTo(388,434,355,385,305,304);
    c.fillStyle='#d1f0ee';c.fill();
    stamp('南方科技大学    环境科学与工程学院',589,245,26,'#b1c9dd');
    stamp(themes[0],583,359,51,'#f4f4f3','left',650,568);
    line(587,417,1104,417,2,'#7ec0c4');
    stamp('降雨、蓄水与地表径流',589,478,31,'#d8e5ee');
    stamp('课堂演示    /    804 会议室',589,621,21,'#b8cddc');
    return
 }
 const f=Math.min(1,elapsed/8);
 const volume=total*f;
 const tone='#147674',sky='#4a85ac',ink='#203951';
 box(16,76,w-32,10,tone);
 stamp('环境科学与工程学院',63,127,26,tone,'left',640);
 stamp('课堂演示    /    0'+(page+1),1137,127,23,'#71949c','right',440);
 stamp(themes[page],59,211,51,ink,'left',680);
 stamp('面积 1 平方米      降雨量 '+total+' 毫米      接到雨水 '+volume.toFixed(1)+' 升',64,286,28,'#426478');
 function tray(x,k,caption){
    const amount=Math.min(volume,k),drain=volume-amount;
    const h1=amount*6.41,h2=drain*6.41;
    stamp(caption,x+177,354,26,ink,'center',610,488);
    for(let j=0;j<2;j++){
       const u=x+j*213,h=j?h2:h1,n=j?drain:amount;
       box(u,419,139,199,'#eaf0f1');box(u,618-h,139,h,j?sky:tone);
       line(u,418,u,619,3,ink);line(u+139,418,u+139,619,3,ink);line(u,619,u+139,619,3,ink);
       stamp(n.toFixed(1)+' L',u+69,591-h/2,25,h>53?'#ffffff':ink,'center',600);
       stamp(j?'外流':'留存',u+69,659,25,'#45646e','center',570);
       if(f<1&&(!j||drain>0)){
          for(let i=0;i<(j?11:19);i++){
             const q=(elapsed*1.31+.271*i)%1;
             const px=u+11+(i*43)%117,py=386+q*(204-h);
             line(px,py,px-3,py+13,2.8,'#6cacca')
          }
       }
    }
    line(x-11,618-6.41*k,x+151,618-6.41*k,3,'#eb964d');
    polygon([[x+160,512],[x+189,512],[x+189,503],[x+204,518],[x+189,533],[x+189,524],[x+160,524]],'#9bb3b5')
 }
 if(page===1){
    tray(104,held,'最大留存量  '+held+' 升');
    stamp('1 毫米 × 1 平方米 = 1 升',564,412,35,ink,'left',620,541);
    stamp('雨量超过留存量后，剩下的水向外流。',565,488,26,'#49616c','left',460,521);
    stamp('留存 + 外流 = '+volume.toFixed(1)+' 升',565,563,29,tone,'left',600)
 }else{
    tray(92,2,'地面 A    最多留住 2 升');
    tray(721,held,'地面 B    最多留住 '+held+' 升')
 }
 line(63,702,1137,702,1.3,'#acc4c7');
 stamp('简化模型    忽略蒸发，留存量为演示设定。',64,751,21,'#627d83');
 stamp(f===1?'完成':(elapsed*1).toFixed(1)+' s',1134,751,22,ink,'right',575)
}
export function rain(k,actions){
 const root=k.root,{T}=root;
 const draw=document.createElement('canvas');draw.width=1200;draw.height=820;
 const c=draw.getContext('2d');
 const texture=new T.CanvasTexture(draw);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=6;
 const mat=k.mat.eseScreen=new T.MeshBasicMaterial({name:'804 · 雨水与地表',map:texture,toneMapped:false});
 const state={page:0,rainIndex:1,holdIndex:1,elapsed:8,paper:1,goal:1,velocity:0};
 root.out.eseLab=state;
 const old=root.materials.dispose;
 root.materials.dispose=()=>{old();texture.dispose()};
 const refresh=()=>{graphic(c,state);texture.needsUpdate=true};
 const next=(instruction)=>{
    if(instruction==='rain')state.rainIndex=(state.rainIndex+1)%depths.length;
    if(instruction==='hold')state.holdIndex=(state.holdIndex+1)%capacity.length;
    const dial=instruction==='rain'||instruction==='hold';
    state.page=dial?Math.max(1,state.page):(state.page+1)%3;
    state.elapsed=0;state.goal=1;refresh();
    return dial?'降雨 '+depths[state.rainIndex]+' 毫米，最多留住 '+capacity[state.holdIndex]+' 升':'804 会议室 · '+themes[state.page]
 };
 refresh();
 const {x,z,w,h,top,bottom}=screen;
 k.box('inside',x,top+.053,z,w+.293,.093,.096,0xd7d6cd);
 k.box('seatBase',x,top+.005,z,w+.043,.012,.044,0x29292b);
 for(let s of [-1,1]){
    k.box('trim',x+s*(w/2+.103),top+.043,z,.037,.124,.12,0xaba9a0);
    k.box('inside',x+s*(w/2+.119),top+.061,z-.035,.071,.087,.074,0xdad6d0)
 }
 const group=new T.Group();group.name='804 · 电动幕布';root.group.add(group);
 const screenPanel=new T.PlaneGeometry(w,h),paper=new T.Mesh(screenPanel,mat),uv=screenPanel.attributes.uv,position=screenPanel.attributes.position;
 paper.position.fromArray(room.v(x,top-h/2,z));paper.frustumCulled=false;group.add(paper);
 const weight=new T.Group();group.add(weight);
 weight.position.fromArray(room.v(x,bottom,z));
 root.under(weight,()=>root.box('seatBase',0,0,0,w+.037,.027,.026,0x242422));
 const cord=x+w/2+.082;
 for(const d of [-.003,.003])k.beam('inside',[cord+d,top+.019,.038],[cord+d,Y+1.093,.038],.003,0xe8e1d5);
 k.box('inside',cord,Y+1.716,.04,.041,.109,.031,0xe5ddd2);
 k.box('trim',cord,Y+1.702,.057,.021,.024,.006,0xbab4a6);
 k.interact([cord,Y+1.708,.076],()=>state.goal?'升起 804 投影幕':'降下 804 投影幕',()=>{
    state.goal=1-state.goal;
    return state.goal?'投影幕下降':'投影幕上升'
 },2.259);
 k.out.interact.at(-1).when=()=>k.out.eseBoard?.phase>.93;
 let frame=-1;
 actions.push((dt,t,u,y,v)=>{
    group.visible=u>-.347&&u<21.285&&y>Y-.183&&y<H+.845&&v>47.774&&v<71.618;
    if(state.paper!==state.goal||state.velocity){
       // The drive accelerates, coasts, then brakes over a finite distance.
       const dir=state.goal-state.paper;
       const goal=Math.sign(dir)*Math.min(.436,Math.sqrt(2*1.164*Math.abs(dir)));
       const d=Math.min(.13,dt);
       state.velocity+=Math.max(-1.164*d,Math.min(1.164*d,goal-state.velocity));
       state.paper+=state.velocity*d;
       if(state.paper<=0||state.paper>=1){state.paper=Math.max(0,Math.min(1,state.paper));state.velocity=0}
       for(const j of [2,3]){
          position.setY(j,h*.5-h*state.paper);uv.setY(j,1-state.paper)
       }
       position.needsUpdate=uv.needsUpdate=true;weight.position.y=top-h*state.paper;
       paper.visible=state.paper>.005;
       const ith=k.out.lightingGroups?.findIndex(o=>o.name==='804 会议室');
       const p=root.circuit?.uniforms?.scDisplays?.value[ith];
       if(p){p.w=w*Math.sqrt(state.paper);p.y=top-.5*h*state.paper}
    }
    if(state.elapsed<8&&state.page>0){
       state.elapsed=Math.min(8,state.elapsed+dt);
       let tick=Math.trunc(state.elapsed*12);
       if(tick!==frame&&group.visible&&state.paper>.004){refresh();frame=tick}
       else if(state.elapsed===8){refresh();frame=tick}
    }
 });
 return {next,id:'eseScreen',state,rain:depths,capacity}
}
