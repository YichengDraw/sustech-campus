import {$} from '../../src/base.js';

const wheel='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.7"/><circle cx="12" cy="12" r="2"/><path d="M3 10.6Q12 7.6 21 10.6M3 12L9 13.1Q11 13.6 11 21M21 12L15 13.1Q13 13.6 13 21"/></svg>';
const button=(key,name,title='',pedal=false)=>'<button type="button" data-key="'+key+'"'+(pedal?' data-hold':'')+' title="'+(title||name)+'"><kbd>'+(key==='Space'?'空格':key==='Slash'?'?':key.slice(-1))+'</kbd><span>'+name+'</span></button>';
const css=String.raw`
#hud.motorActive #motion,#hud.motorActive .identity,#hud.motorActive #prompt,#hud.motorActive #reticle,#hud.motorActive .touch,#hud.motorActive #pano,#hud.motorActive #coachLauncher,#hud.motorActive #coachMenu{display:none!important}
#hud.motorActive #topBar{justify-content:flex-end}
#hud #motorHUD{position:absolute;inset:0;pointer-events:none;font-variant-numeric:tabular-nums}
#motorHUD>*{pointer-events:auto}
#motorHUD :is(b,i,small){font-style:normal;font-weight:500}
#motorHUD kbd{display:inline-grid;place-items:center;min-width:18px;padding:0 4px;color:inherit;border:1px solid currentColor;border-radius:4px;font:550 10.5px/16px system-ui}
#hud #motorStreet{position:absolute;top:var(--top);left:var(--gap);padding:10px 14px 10px 10px;text-align:left;display:flex;gap:11px;max-width:calc(100vw - 282px);height:59px}
#motorStreet>i{width:38px;height:38px;display:grid;place-items:center;color:#193124;background:var(--accent);border-radius:10px;flex:0 0 auto}
#motorStreet>span{min-width:0;display:grid;gap:2px}
#motorStreet :is(b,small){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#motorStreet b{font-size:15px;color:var(--cream);letter-spacing:.03em}
#motorStreet small{font-size:11px;color:#cbdfd6}
#hud #motorWiper{position:absolute;top:calc(var(--top) + 66px);left:var(--gap);display:flex;align-items:center;gap:8px;border-radius:10px;padding:8px 11px;font-size:12px;white-space:nowrap;color:#e0ede5}
#hud #motorWiper[data-mode="3"]{color:#ffcb9b}
#hud #motorWiper svg{color:var(--accent)}
#hud.touchMode #motorWiper kbd{display:none}
@media(max-width:720px){#hud #motorWiper{top:calc(var(--top) + 54px)}}
#hud #motorPanel{position:absolute;right:var(--gap);bottom:max(var(--gap),env(safe-area-inset-bottom));width:316px;padding:12px 12px 6px;user-select:none;-webkit-user-select:none}
#hud:not(.touchMode) #motorHUD[data-inside] #motorPanel:not(:hover){padding:5px 8px}
#hud:not(.touchMode) #motorHUD[data-inside] #motorPanel:not(:hover) :is(.pedals,.dial){display:none}
#hud:not(.touchMode) #motorHUD[data-inside] #motorPanel:not(:hover) .aux{margin-top:0}
#motorPanel .dial{display:grid;grid-template-columns:26px 71px 1fr;align-items:center;column-gap:8px}
#motorGear{display:grid;place-items:center;font:650 16px/26px system-ui;background:var(--accent);color:#17362c;border-radius:7px}
#motorGear[data-r]{background:#ffd08b}
#motorPanel .km{white-space:nowrap}
#motorSpeed{font-size:35px!important;font-weight:425!important;line-height:1;letter-spacing:-.023em}
#motorPanel small{font-size:10px;color:#aec3b9}
#motorPanel .read{display:grid;gap:3px;padding:0 0 0 13px;border-left:1px solid #e6ffdc33;min-width:0;text-align:left}
#motorGuide{font-size:13px;color:var(--cream);line-height:1.3;text-wrap:balance}
#motorGuide[data-warn]{color:#ffd398}
#motorPanel .pedals,#motorPanel .aux,#motorWheel{display:flex;align-items:stretch;gap:5px}
#motorPanel .pedals{margin-top:11px}
#motorHUD .pedals button,#motorWheel button{height:44px;flex:1 1 0;min-width:0;gap:4px;padding:0 6px;font-size:12px;background:#d1e6df0e;color:var(--cream);border-radius:9px;touch-action:none}
#motorHUD .pedals button:hover,#motorHUD #motorWheel button:hover{background:#d1e6df20}
#motorPanel .aux{margin-top:4px}
#motorPanel .aux button{height:32px;color:#d8e3dd;gap:4px;flex:1 1 auto;border-radius:7px;padding:0 3px;font-size:12px}
#motorPanel .aux kbd{font-size:12px;line-height:1;border:0;min-width:12px;padding:0}
#motorHUD .pedals #motorWheel{flex:1.31 1 0}
#motorHUD .pedals #motorWheel button{gap:3px;font-size:14px}
#motorHUD .pedals [data-key=Space]{flex:1.13;white-space:nowrap}
#motorHUD .pedals [data-key=Space] kbd{border:0;font-size:11px;min-width:0;padding:0}
#motorHUD .pedals button.down,#motorHUD .pedals #motorWheel button.down,#motorHUD .aux button.down{background:var(--accent);color:#143428}
#motorHUD .pedals :is([data-key=KeyS],[data-key=Space]).down{background:#ffbd99;color:#3b271c}
#hud #motorInfo{position:absolute;right:var(--gap);top:calc(var(--top) + 63px);width:min(368px,calc(100vw - 2 * var(--gap)));background:rgba(11,30,27,.97);padding:15px 17px;max-height:calc(100dvh - var(--top) - 77px);overflow-y:auto;z-index:5;animation:appear .16s}
#motorInfo header,#motorInfo footer{display:flex;align-items:center;justify-content:space-between;gap:12px}
#motorInfo h2{font-size:16px}
#motorInfo p{font-size:13px;color:#d5e4dc;line-height:1.87;margin:9px 0 10px}
#motorInfo .closeMotor{width:27px;height:27px;font-size:18px;border-radius:5px}
#motorInfo footer button{font-size:13px;height:36px;gap:7px}
#motorInfo .primary{padding:0 15px}
#motorHUD:has(#motorInfo:not([hidden])) #motorPanel,#hud.motorActive:has(#smalls:not([hidden])) #motorPanel,#hud.motorActive:has(#smalls:not([hidden])) #motorInfo{display:none}
@media(max-width:720px){#hud #motorStreet{max-width:calc(100vw - 219px);gap:7px;padding:8px;height:49px}#motorStreet>i{width:33px;height:33px}#motorStreet b{font-size:13px}}
@media(max-width:568px){#hud #motorStreet{max-width:calc(100vw - 150px)}#hud #motorPanel{width:246px}}
@media(max-width:480px){#hud #motorStreet{max-width:calc(100vw - 133px)}#hud #motorPanel{width:calc(100vw - 2 * var(--gap))}#hud.motorActive #bottomLeft{bottom:162px}}
#hud.motorActive.touchMode #bottomLeft{bottom:max(113px,calc(env(safe-area-inset-bottom) + 102px))}
#hud.touchMode #motorPanel{width:263px}
#hud.touchMode #motorPanel .pedals{margin-top:9px}
#hud.touchMode #motorPanel .pedals button{height:54px;font-size:14px;white-space:nowrap}
#hud.touchMode #motorPanel .pedals #motorWheel{position:absolute;left:calc(2 * var(--gap) + 100% - 100vw);bottom:0;width:150px}
#hud.touchMode #motorPanel .pedals #motorWheel button{font-size:22px;height:69px;backdrop-filter:blur(8px);background:#132d28e8;border:1px solid #edffee42;border-radius:15px}
#hud.touchMode #motorPanel .pedals #motorWheel button.down{background:var(--accent);color:#143428}
#hud.touchMode #motorPanel kbd{display:none}
@media(max-width:477px){
 #hud.touchMode #motorPanel{width:clamp(161px,53.5vw,235px);padding:9px 8px 4px}
 #hud.touchMode #motorPanel .dial{column-gap:6px;grid-template-columns:20px 49px auto}
 #hud.touchMode #motorPanel #motorSpeed{font-size:27px!important}
 #hud.touchMode #motorGear{font-size:13px;line-height:21px}
 #hud.touchMode #motorPanel .read{padding-left:7px}
 #hud.touchMode #motorPanel .read small{display:none}
 #hud.touchMode #motorPanel small{font-size:9px}
 #hud.touchMode #motorPanel #motorGuide{font-size:11px}
 #hud.touchMode #motorPanel .pedals #motorWheel{width:calc(46.5vw - 3 * var(--gap))}
 #hud.touchMode #motorPanel .pedals #motorWheel button{height:60px}
 #hud.touchMode #motorPanel .pedals button{font-size:12px;height:52px;padding:0 3px}
 #hud.touchMode #motorPanel .aux button{font-size:11px;padding:0;white-space:nowrap}
 #hud.touchMode #motorPanel .aux{gap:2px}
}
@media(max-height:395px){
 #hud.motorActive.touchMode #bottomLeft{bottom:92px}
 #hud #motorPanel .pedals{margin-top:6px}
 #hud #motorPanel .pedals button{height:42px}
}
@media(max-width:366px){
 #hud.touchMode.motorActive #mini{width:100px;height:76px}
 #hud.touchMode.motorActive #bottomLeft{bottom:max(88px,calc(env(safe-area-inset-bottom) + 82px))}
}
`;

export function cockpit(q,view,act,hold,signal){
  const root=document.createElement('section'),hud=$('hud');
  if(!$('motorStyle')){
    const style=document.createElement('style');style.id='motorStyle';style.textContent=css;document.head.append(style)
  }
  hud.classList.add('motorActive');
  root.id='motorHUD';root.className='chrome';
  root.innerHTML='<button id="motorStreet" class="panel" title="自由驾驶操作说明"><i>'+wheel+'</i><span><small>自由驾驶　·　<span id="motorMetres"></span></small><b id="motorRoad"></b></span></button>'+
    '<button id="motorWiper" class="panel" hidden title="切换雨刷速度"><svg width="19" height="16" viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M2 5Q13-1 24 5L20 16H6ZM13 18 8 7M6 9 10 6"/></svg><kbd>X</kbd><span>自动雨刷</span></button>'+
    '<div id="motorPanel" class="panel"><div class="dial"><span id="motorGear"></span><span class="km"><b id="motorSpeed">0</b> <small>km/h</small></span>'+
    '<div class="read"><b id="motorGuide">按住 W 加速</b><small id="motorAdvice">A、D 转向　·　S 刹车</small></div></div>'+
    '<div class="pedals"><div id="motorWheel">'+button('KeyA','‹','左转',true)+button('KeyD','›','右转',true)+'</div>'+
    button('KeyS','刹车','刹停后松开，再按住倒车',true)+button('KeyW','加速','前进',true)+button('Space','驻车','紧急制动',true)+'</div>'+
    '<div class="aux">'+button('KeyC','车内')+button('KeyQ','后看','按住回看',true)+button('KeyR','复位')+button('KeyG','下车')+button('Slash','操作')+'</div></div>'+
    '<section id="motorInfo" class="panel" hidden><header><h2>自由驾驶</h2><button aria-label="关闭" class="closeMotor">×</button></header>'+
    '<p>按住 <kbd>W</kbd> 加速，<kbd>A</kbd> <kbd>D</kbd> 转向。<kbd>S</kbd> 刹停，松开后再按住就会倒车。<kbd>空格</kbd> 制动并驻车。触屏可同时按住方向和踏板。</p>'+
    '<p><kbd>C</kbd> 切换车内和跟随镜头。拖动画面可以环顾，按住 <kbd>Q</kbd> 看后方。<kbd>R</kbd> 回到附近道路。</p>'+
    '<p>倒车时，中控屏会显示引导线和后方障碍的距离。中、高画质还会显示实时影像。</p>'+
    '<p>雨天点左上角的雨刷，或按 <kbd>X</kbd>，依次切换自动、慢速、快速和关闭。</p>'+
    '<p><kbd>G</kbd> 停车下车。在车门旁按 <kbd>E</kbd> 重新上车。走远后，可从「驾驶」菜单在附近公路重新出发。</p>'+
    '<footer>'+button('KeyG','停车下车')+'<button class="primary">继续驾驶</button></footer></section>';
  hud.insertBefore(root,$('notice'));
  const get=k=>root.querySelector('[data-key="'+k+'"]');
  const info=$('motorInfo'),pointers=new Map();
  function help(open=info.hidden){
    if(open&&document.pointerLockElement)document.exitPointerLock?.();
    if(open&&$('smalls')&&!$('smalls').hidden)$('closePop')?.click();
    info.hidden=!open
  }
  function close(){help(false)}
  info.querySelector('.closeMotor').onclick=close;
  info.querySelector('.primary').onclick=close;
  $('motorStreet').onclick=()=>act('Slash');
  const wiper=$('motorWiper'),state=wiper.querySelector('span');
  wiper.onclick=()=>{wiper.blur();act('KeyX')};
  for(const b of root.querySelectorAll('[data-key]')){
    const key=b.dataset.key;
    if(b.hasAttribute('data-hold')){
      const release=e=>{
        if(!pointers.delete(e.pointerId))return;
        if(![...pointers.values()].includes(key))hold(key,false);
      };
      b.addEventListener('pointerdown',e=>{
        e.preventDefault();b.setPointerCapture(e.pointerId);pointers.set(e.pointerId,key);
        hold(key,true)
      },{signal});
      for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,release,{signal});
    }else{
      b.onclick=()=>{b.blur();act(key)}
    }
  }
  const reverse=$('motorGear'),readout=$('motorGuide'),brake=get('KeyS').querySelector('span'),switchSeat=get('KeyC').querySelector('span');
  const set=(node,text)=>{if(node.textContent!==String(text))node.textContent=text};
  const tab={};
  for(const name of ['motorSpeed','motorMetres','motorAdvice','motorRoad'])tab[name]=$(name);
  function show(){
    root.toggleAttribute('data-inside',view.inside());
    wiper.hidden=!q.wiperCaption;
    if(!wiper.hidden){set(state,q.wiperCaption);wiper.dataset.mode=q.wiperMode}
    set(reverse,q.gear);reverse.toggleAttribute('data-r',q.gear==='R');
    set(tab.motorSpeed,Math.round(q.speed*3.6));set(tab.motorRoad,q.road||'校园道路');
    set(tab.motorMetres,q.mileage<999.5?Math.round(q.mileage)+' m':(q.mileage/1e3).toFixed(2)+' km');
    set(brake,q.gear==='R'||(q.park&&!q.input.brake)?'倒车':'刹车');
    set(switchSeat,view.inside()?'车外':'车内');
    let note='A、D 转向　·　S 刹车',line='按住 W 加速',warn=false;
    if(q.pendingExit){line='停稳后下车';note='按住 W 取消';warn=true}
    else if(q.tip){line=q.tip;note='R 回到附近道路';warn=true}
    else if(q.tilt<.57){line='按 R 复位';note='回到附近道路';warn=true}
    else if(q.park&&q.input.brake){line='已刹停';note='松开再按 S 倒车'}
    else if(q.park&&q.mileage>1){line='已驻车';note='W 前进　·　S 倒车'}
    else if(q.gear==='R'){
      line=q.rearRange<2.8?'车后 '+q.rearRange.toFixed(1)+' m':'正在倒车';
      note=q.rearRange<.45?'注意后方障碍':'按住 Q 看后方';warn=true
    }
    else if(q.wet>.411&&!q.park){line='湿滑路面';note='请留出制动距离';warn=true}
    else if(!q.park){line=view.inside()?'驾驶位':'车外跟随';note='空格驻车　·　按住 Q 后看'}
    if(hud.classList.contains('touchMode')){
      line=q.park&&!q.input.brake?'按住加速或倒车':line;
      note='按住方向和踏板'
    }
    readout.toggleAttribute('data-warn',warn);
    set(readout,line);set(tab.motorAdvice,note)
  }
  return {show,help,get open(){return !info.hidden},
    mark(k,active){get(k)?.classList.toggle('down',active)},
    clear(){pointers.clear();for(const b of root.querySelectorAll('.down'))b.classList.remove('down')},
    dispose(){hud.classList.remove('motorActive');root.remove()}
  }
}

