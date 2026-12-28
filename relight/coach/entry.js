import {$} from '../../src/base.js';

const style=`
#hud #tools #coachLauncher{gap:7px;height:36px;padding:0 11px;border-radius:10px;white-space:nowrap}
#hud #coachLauncher svg{color:var(--accent)}
#hud.coachActive #coachLauncher,#hud.coachActive #coachMenu{display:none}
#hud #coachMenu{position:absolute;z-index:6;top:calc(var(--top) + 58px);right:var(--gap);background:rgba(12,31,29,.954);padding:11px 13px 13px;width:min(359px,calc(100vw - var(--gap)*2));max-height:calc(100dvh - var(--top) - 70px);overflow-y:auto;animation:appear .17s}
#hud #coachMenu header{display:flex;justify-content:space-between;align-items:center;margin:0 0 7px 4px}
#hud #coachMenu h2{font-size:16px}
#coachMenu p{margin:3px 5px 10px;font-size:12px;line-height:1.6;color:#bed2c8}
#hud #coachMenu .lineChoice{padding:10px;display:grid;grid-template-columns:39px auto 17px;align-items:center;justify-content:stretch;gap:11px;background:#d5f5ed0d;border-radius:10px;text-align:left;margin-top:6px;width:100%}
#hud #coachMenu .lineChoice:hover,#hud #coachMenu .lineChoice:focus-visible{background:#e3fdda21;color:var(--cream)}
#coachMenu .lineChoice i{display:grid;place-items:center;border-radius:8px;height:38px;font-size:18px;font-style:normal;font-weight:650;background:#87efc4;color:#123124}
#coachMenu .lineChoice b{display:block;font-size:14px;font-weight:530;letter-spacing:.04em}
#coachMenu .lineChoice small{display:block;font-size:11px;color:var(--muted);margin-top:4px}
#coachMenu .lineChoice i[data-line="2"]{background:#ffabb7}
#coachMenu .lineChoice i[data-line="0"]{background:var(--accent)}
#coachMenu .lineChoice>svg{color:var(--muted)}
#hud #coachMenu #coachResume{margin-bottom:11px;background:#d6ff911a}
@media(max-width:945px),(max-height:500px){
 #coachLauncher .try{display:none}
 #hud #tools #coachLauncher{padding:0 9px;gap:5px}
}
@media(max-width:730px){
 #hud #tools #coachLauncher{height:34px;padding:0 7px}
 #hud #coachLauncher svg{display:none}
}
@media(max-width:496px){
 #hud #topBar .identity{max-width:calc(100vw - 249px)}
 #hud #topBar #place{max-width:calc(100vw - 304px)}
}
@media(max-width:369px){
 #hud #topBar #place{max-width:calc(100vw - 243px)}
 #hud #topBar .identity{max-width:calc(100vw - 218px)}
 #hud #tools #weather #skyIcon{display:none}
}
@media(max-height:420px){
 #hud #coachMenu{top:calc(var(--top) + 43px);max-height:calc(100dvh - var(--top) - 49px);padding:5px 10px 10px}
 #hud #coachMenu .lineChoice{padding:6px}
 #hud #coachMenu header{margin-bottom:2px}
 #hud #coachMenu p{margin:0 3px 5px}
}
`;

const svg=d=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="'+d+'"/></svg>';
const bus=svg('M5 18V7Q5 4 8 4H16Q19 4 19 7V18H5Z M5 13H19M5 8H19 M8 15.5H9M15 15.5H16M7 18V20M17 18V20M3 8V11M21 8V11');
const arrow=svg('M9 5L16 12L9 19'),cross=svg('M5 5L19 19M19 5L5 19');

const wheel=svg('M21.5 12a9.5 9.5 0 1 0-19 0 9.5 9.5 0 1 0 19 0 M3 10.6Q12 7.6 21 10.6M3 12L9 13.1Q11 13.6 11 21M21 12L15 13.1Q13 13.6 13 21');
export function coachMenu(api,activate,parked){
  const {ui,player:p,D}=api;
  const menu=document.createElement('section'),btn=document.createElement('button'),sheet=document.createElement('style');
  sheet.textContent=style;document.head.append(sheet);
  btn.id='coachLauncher';btn.className='wordBtn';btn.type='button';
  btn.title='自由驾驶与校巴试驾';btn.setAttribute('aria-label','驾驶');
  btn.setAttribute('aria-controls','coachMenu');btn.setAttribute('aria-expanded','false');
  btn.innerHTML=wheel+'<span>驾驶</span>';
  $('tools').insertBefore(btn,$('camera'));
  menu.id='coachMenu';menu.className='panel chrome';menu.hidden=true;
  menu.setAttribute('aria-labelledby','coachTitle');
  menu.innerHTML='<header><h2 id="coachTitle">校园驾驶</h2><button id="closeCoach" class="iconBtn" aria-label="关闭">'+cross+'</button></header>';
  $('hud').insertBefore(menu,$('notice'));
  function choose(id,line,main,subtitle){
    const node=document.createElement('button');
    node.type='button';node.id=id;node.className='lineChoice';
    node.innerHTML='<i data-line="'+line+'">'+(line==='car'?wheel:line||bus)+'</i><span><b>'+main+'</b><small>'+subtitle+'</small></span>'+arrow;
    menu.append(node);
    node.onclick=()=>{
      close();
      const n=line||p.bus?.line;
      if(n)activate(n,line===0);
      $('view').focus({preventScroll:true})
    };
    return node;
  }
  const auto=choose('driveCar','car','自由驾驶','附近道路出发 · 自己转向、加速和刹车');
  auto.firstElementChild.style.background='var(--accent)';
  menu.insertAdjacentHTML('beforeend','<p style="margin-top:11px">校巴试驾沿环线自动转向。你来加速、刹车和开关门，停准后再出发。</p>');
  const here=choose('coachResume',0,'接手当前校巴','');
  for(let line of [1,2]){
    const route=D.shuttle.paths.find(r=>r.line===line),i=route.stops.findIndex(s=>s.name==='一号门');
    const itinerary=[0,1,2].map(k=>route.stops[(i+k)%route.stops.length].name).join('　›　');
    choose('coachLine'+line,line,line+' 路　'+(line===1?'顺':'逆')+'时针 · '+route.stops.length+' 站',itinerary)
  }
  function close(){
    if(menu.hidden)return;
    menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.classList.remove('open')
  }
  function open(){
    if(!menu.hidden){close();return}
    if(ui.paused&&!ui.panel)return;
    if(ui.panel)ui.show('');
    if(ui.locked)document.exitPointerLock?.();
    p.clear();menu.hidden=false;btn.classList.add('open');btn.setAttribute('aria-expanded','true');
    here.hidden=!p.bus;
    auto.querySelector('small').textContent=parked()?'回到刚刚停下的车内':'附近道路出发 · 自己转向、加速和刹车';
    if(p.bus)here.querySelector('small').textContent=p.bus.line+' 路　·　继续前往'+p.bus.stops[p.bus.next].name
  }
  $('closeCoach').onclick=()=>{close();btn.focus()};
  btn.onclick=open;
  window.addEventListener('pointerdown',ev=>{
    if(!menu.hidden&&!menu.contains(ev.target)&&!btn.contains(ev.target))close()
  },true);
  window.addEventListener('keydown',ev=>{
    if(menu.hidden)return;
    if(ev.code==='Escape'){close();btn.focus();ev.stopImmediatePropagation();ev.preventDefault();return}
    if(ev.code==='Tab'||ev.code==='ShiftLeft'||ev.code==='ShiftRight')return;
    if(['Enter','Space'].includes(ev.code)&&(menu.contains(ev.target)||btn.contains(ev.target)))return;
    close()
  },true)
}
