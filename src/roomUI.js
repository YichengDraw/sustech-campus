import {T,D,$,clamp} from './base.js';
import {renderBoard} from './classrooms.js';
function item(name,kind='button',cls=''){
 let e=document.createElement(kind);e.textContent=name;e.className=cls;if(kind==='button')e.type='button';return e
}
export function classControls(api,ui,menu){
 const hud=$('hud'),panel=$('smalls'),c=api.camera;
 const strip=item('','div','classStrip panel chrome');strip.id='classStrip';strip.hidden=true;hud.append(strip);
 const info=item('','span'),choose=item('教室操作  L');strip.append(info,choose);
 let current,canvas=null;
 function near(){let {x,y,z}=c.position;return D.classAt?.(x,y,z)}
 function pop(type,head){
   if(hud.classList.contains('clean'))ui.immersive(false);
   if(!menu(type))return false;
   panel.querySelector('h2').textContent=head;return true
 }
 function update(){
  const a=near();
  if(current===a)return;
  current=a;strip.hidden=!a;
  if(!a)return;
  info.textContent=a.type+(a.seats?'  ·  '+a.seats+' 座':'');
  $('pano').title='打开校方教室全景  V';
 }
 function showGuide(q=near()){
  if(!q||!pop('roomGuide',q.tag+'　·　校方全景'))return;
  const guide=document.createElement('iframe');
  guide.src=q.vr;guide.title=q.tag+' 教室全景';
  guide.referrerPolicy='no-referrer';guide.allow='fullscreen';guide.allowFullscreen=true;
  const links=item('','div','guideLinks'),source=item('打开校方原页 ↗','a'),tag=item(q.shared>1?'校方为 '+q.shared+' 间教室共用这组参考全景':'实景来自南方科技大学教室导览','span');
  source.href=q.link;source.target='_blank';source.rel='noreferrer noopener';
  const back=item('回到教室','button','primary');back.onclick=()=>menu('');
  links.append(tag,source,back);
  panel.append(guide,links);
 }
 function options(q=near()){
  if(!q||!pop('classMenu',q.tag))return;
  let label=item(q.type+(q.seats?'　·　'+q.seats+' 座':''),'span','lessonCaption');
  let stack=item('','div','lessonStack');panel.append(label,stack);
  function add(title,key,action){
    let row=item('','button','lessonItem');row.append(item(title,'span'),item(key,'b'));stack.append(row);
    row.onclick=()=>{menu('');action()}
  }
  add(q.on?'收起投影幕':'开启投影幕','↕',()=>{q.on=!q.on;D.sound?.projector?.(q.on);ui.tell(q.on?'投影已开启':'已收起投影幕')});
  if(q.toggleLight)add(q.circuit.dimmer>.8?'调低顶灯':q.circuit.dimmer?'关闭顶灯':'打开顶灯','☼',()=>ui.tell(q.toggleLight()));
  if(q.mode!=='pc')add(q.board.chalk?'写板书':'使用白板','✎',()=>{q.on=false;writeBoard(q)});
  if(q.monitor)add(q.monitor.visible?'关闭显示器':'打开显示器','◫',()=>{q.monitor.visible=!q.monitor.visible});
  add('查看校方实景','V',()=>showGuide(q));
  if(!api.player.seat)add('从后排看讲台','↗',()=>{
   let cells=D.seats.filter(s=>s.label==='坐在 '+q.code+' 教室'&&q.inside(s.x,s.y,s.z));
   if(!cells.length)return;
   let at=q.l(0,q.d*.85,1),target=cells.sort((s,t)=>Math.hypot(s.x-at[0],s.z-at[2])-Math.hypot(t.x-at[0],t.z-at[2]))[0];
   api.player.sit(target);ui.tell('按 E 起身')
  });
  else add('回到过道','E',()=>api.player.stand())
 }
 function writeBoard(q){
  if(!pop('boardWrite',q.tag+(q.board.chalk?'　·　黑板':'　·　白板')))return;
  let ink=renderBoard(q);canvas=ink.canvas;
  let {width:w,height:h}=canvas;
  const ctx=canvas.getContext('2d'),black=q.board.chalk;
  const tools=item('','div','inkTools'),swatch=item('','div','chalks');
  let pen=black?'#fffaec':'#172525',erase=false;
  canvas.className=black?'drawHere slateBoard':'drawHere plainBoard';
  let stack=[],changed=()=>{ink.map.needsUpdate=true};
  const stash=()=>{stack.push(ctx.getImageData(0,0,w,h));if(stack.length>6)stack.shift()};
  let moving=false,old;
  function xy(e){
    let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)/r.width*w,(e.clientY-r.top)/r.height*h]
  }
  function draw(e){
    if(!moving)return;
    let p=xy(e),f=e.pressure>0?Math.min(1,.47+e.pressure):.914;
    ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=pen;ctx.lineWidth=(erase?47:5.6*f)*Math.min(1.38,Math.max(1,w/1300));
    ctx.globalCompositeOperation=erase?'destination-out':'source-over';
    ctx.globalAlpha=erase?1:black?.91:1;
    ctx.beginPath();ctx.moveTo(...old);ctx.lineTo(p[0]+.058,p[1]+.052);ctx.stroke();
    if(!erase&&black){
      // Powder marks break up the edge of a chalk stroke.
      let len=Math.hypot(old[0]-p[0],old[1]-p[1]);
      ctx.fillStyle=pen;ctx.globalAlpha=.44;
      for(let i=0;i<len*1.86;i++){
       let t=Math.random();ctx.fillRect(old[0]*(1-t)+p[0]*t+Math.random()*11-5,old[1]*(1-t)+p[1]*t+Math.random()*11-5,.98,.89)
      }
    }
    old=p;changed()
  }
  canvas.onpointerdown=e=>{e.preventDefault();e.stopPropagation();canvas.setPointerCapture(e.pointerId);stash();moving=true;old=xy(e);draw(e)};
  canvas.onpointermove=draw;canvas.onpointerup=canvas.onpointercancel=()=>{moving=false};
  for(let v of [pen,black?'#ffe578':'#165499',black?'#89e1fc':'#117461',black?'#ff9880':'#cd3c34']){
    let chip=item('','button','chalk');chip.style.backgroundColor=v;chip.title='画笔 '+v;
    chip.onclick=()=>{erase=false;pen=v;for(let e of tools.querySelectorAll('.chalk,#inkErase'))e.classList.toggle('current',e===chip)};
    swatch.append(chip)
  }
  const rubber=item('板擦'),undo=item('撤回'),clear=item('擦净'),done=item('完成','button','primary');
  rubber.id='inkErase';rubber.onclick=()=>{erase=true;for(let e of tools.querySelectorAll('.chalk,#inkErase'))e.classList.toggle('current',e===rubber)};
  undo.onclick=()=>{let mark=stack.pop();if(mark)ctx.putImageData(mark,0,0);changed()};
  clear.onclick=()=>{stash();ctx.clearRect(0,0,w,h);changed()};
  done.onclick=()=>{menu('');ui.tell('板书已留在 '+q.tag)};
  tools.append(swatch,rubber,undo,clear,done);
  panel.append(canvas,tools);swatch.children[0].click()
 }
 choose.onclick=()=>options();
 return {near,update,showGuide,writeBoard,options}
}

