import {$,clamp} from '../../src/base.js';
import {tolerance} from './drive.js';
import {coachStyles} from './style.js';

function guide(q,touch){
  const b=q.bus, d=q.remaining, v=b.speed;
  if(q.noteFor>0)return [q.note,'note'];
  if(q.wantsOpen){
    if(b.door<1)return ['正在开门','wait'];
    if(q.last?.served&&q.station?.index===q.last.index){
      const e=q.last.error;
      return [(Math.abs(e)<.25?'精准停靠':e>0?'停过':'提前')+' '+Math.abs(e).toFixed(2)+' 米 · '+q.last.precision+' 分','done']
    }
    return ['先关门，再按住加速发车','go']
  }
  if(b.door>0)return ['车门关闭中','wait'];
  if(q.yielding)return ['自动避让，等前方通行','wait'];
  if(q.station)return v>0?['已发车，沿班线自动转向','go']:['门已关，按住加速发车','go'];
  if(!v&&Math.abs(d)<=tolerance)return ['已停稳，请开门','done'];
  if(!v)return [d<11?'轻点加速，向前靠站':'已驻车，按住加速继续','go'];
  if(d<=2.4)return [d<0?'立即刹停，靠站开门':'刹停后，按开门键','urgent'];
  const delta=d-q.braking;
  if(delta<-.55)return [q.hard?'紧急制动中':touch?'立即按住刹车':'按空格紧急制动','urgent'];
  if(delta<.48+v*.236)return [q.slow||q.hard?'保持制动，停车后开门':'现在刹车','brake'];
  if(d<29)return ['再行 '+delta.toFixed(delta<10?1:0)+' 米刹车','wait'];
  if(q.hard||q.slow)return [q.hard?'紧急制动中':'制动中','brake'];
  if(Math.abs(q.turn)>.56)return [(q.turn>0?'前方右转':'前方左转')+'，自动限速','turn'];
  return ['沿班线自动转向','go']
}

const pad=(id,hot,label,title)=>'<button type="button" data-k="'+id+'" title="'+title+'"><kbd>'+hot+'</kbd><span>'+label+'</span></button>';
const svg=(d)=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
const trip=svg('M4 3H20V19L18 17L15 20L12 17L9 20L6 17L4 19Z M8 8H16M8 12H14');
const xicon=svg('M5 5L19 19M19 5L5 19');
const busIcon=svg('M5 18V7Q5 4 8 4H16Q19 4 19 7V18H5Z M5 13H19M5 8H19 M8 15.5H9M15 15.5H16M7 18V20M17 18V20M3 8V11M21 8V11');
const centre=svg('M9 4V3H4V8M15 4V3H20V8 M4 16V21H9M15 21H20V16M9 12H15M12 9V15');

export function dashboard(q,act,hold,signal){
  const b=q.bus,hud=$('hud'),sheet=document.createElement('style'),root=document.createElement('section');
  const touch=matchMedia('(pointer:coarse)').matches;
  sheet.textContent=coachStyles;document.head.append(sheet);hud.classList.add('coachActive');
  root.id='drivingCoach';root.className='chrome';root.style.setProperty('--bus-line',b.line===1?'#87efc4':'#ffabb7');
  root.innerHTML='<button class="panel" id="driverTrip" title="班次和停靠记录（?）">'+
    '<span class="busLine">'+busIcon+'<b>'+b.line+'</b></span>'+
    '<span class="busNames"><small><span class="circleWay">'+(b.line===1?'顺时针':'逆时针')+'环线　·　</span><span id="busFrom"></span></small>'+
    '<span class="stopName"><i>下一站</i><b id="busNext"></b></span></span>'+
    '<span class="busRemaining"><b id="busMetres"></b><small>m</small></span>'+
    '<span id="busProgress"></span></button>'+
    '<div class="panel" id="driverControls">'+
    '<div class="busReadout"><span class="busSpeed"><b id="busKmh">0</b><small>km/h</small></span>'+
    '<span class="busGuide"><b id="busAction"></b><span id="busDetail"></span></span></div>'+
    '<div class="busPedals">'+pad('slow','S','刹车','按住制动，空格紧急制动')+pad('go','W','加速','按住加速，松开滑行')+pad('KeyE','E','关门','停稳后开关车门')+'</div>'+
    '<div class="busExtras">'+pad('KeyC','C','车外','切换驾驶位或车外跟随')+
      '<button type="button" data-k="KeyR" title="回正视角（R）">'+centre+'<span>回正</span></button>'+
      '<button type="button" data-k="Slash" title="操作和交班（?）">'+trip+'<span>班次</span></button>'+
    '</div></div>'+
    '<div id="busInfo" class="panel" hidden><header><h2>'+b.line+' 路校巴</h2><button title="关闭">'+xicon+'</button></header>'+
    '<p>校巴沿环线自动转向、弯道限速，在路口让行。每圈停靠 '+b.stops.length+' 站。交班后，可点右上角「驾驶」再次接手。</p>'+
    '<div class="busLog"><span>行程<b id="busTrip"></b></span><span>停靠<b id="busServed"></b></span><span>错过<b id="busMissed"></b></span><span>均分<b id="busGrade"></b></span></div>'+
    '<div id="busPrev"></div>'+
    '<p><kbd>E</kbd> 关门后，按住 <kbd>W</kbd> 发车。松开滑行，<kbd>S</kbd> 刹车，<kbd>空格</kbd> 紧急制动。触屏可按住踏板。</p>'+
    '<p>留意制动提示，离停车点前后 2.4 米内停稳，按 <kbd>E</kbd> 开门。越靠近停车点，得分越高。</p>'+
    '<p><kbd>A</kbd> <kbd>D</kbd> 左右看　<kbd>R</kbd> 回正　<kbd>C</kbd> 换视角<br><kbd>T</kbd> 天气　<kbd>M</kbd> 地图　<kbd>H</kbd> 隐藏界面</p>'+
    '<footer>'+pad('KeyG','G','交班，回乘客席','按 G 将驾驶交还系统')+'<button class="primary">继续驾驶</button></footer></div>';
  hud.insertBefore(root,$('notice'));
  const get=k=>root.querySelector('[data-k="'+k+'"]');
  const drive=get('go'),brake=get('slow'),door=get('KeyE'),seat=get('KeyC'),info=$('busInfo');
  function help(on=info.hidden){
    if(on&&document.pointerLockElement)document.exitPointerLock?.();
    if(on&&$('smalls')&&!$('smalls').hidden)$('closePop')?.click();
    info.hidden=!on;
  }
  const buttons=new Map();
  for(let k of ['go','slow']){
    const btn=get(k);
    const push=ev=>{
      ev.preventDefault();btn.setPointerCapture(ev.pointerId);
      buttons.set(ev.pointerId,k);hold(k,true);show()
    };
    const pop=ev=>{
      if(buttons.delete(ev.pointerId)&&![...buttons.values()].includes(k))hold(k,false);
      show()
    };
    btn.addEventListener('pointerdown',push);
    for(const event of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(event,pop);
    btn.oncontextmenu=e=>e.preventDefault()
  }
  for(let k of ['KeyE','KeyC','KeyR','KeyG','Slash'])get(k).onclick=()=>act(k);
  info.querySelector('header button').onclick=()=>help(false);
  info.querySelector('footer .primary').onclick=()=>help(false);
  $('driverTrip').onclick=()=>act('Slash');
  $('help').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();act('Slash')},{capture:true,signal});
  const text=(id,str)=>{const n=$(id);if(n.textContent!==str)n.textContent=str};
  let prevProgress=NaN,lastStatus='',lastLog=-1;
  function show(){
    const [cue,status]=guide(q,touch),close=q.remaining<26;
    text('busFrom',q.station?q.station.name:(q.served?'已停靠 '+q.served+' 站':q.origin+'出发'));
    text('busNext',b.stops[b.next].name);
    text('busMetres',(q.remaining<-.01?'−':'')+Math.abs(q.remaining).toFixed(close?1:0));
    text('busKmh',String(Math.round(b.speed*3.6)));
    text('busAction',cue);
    if(status!==lastStatus){root.dataset.cue=status;lastStatus=status}
    const hint=q.wantsOpen?(touch?'停车后点按开关车门':'停车后按 E 开关车门'):b.door>0?'关门后可以起步':
      close?'停车范围 ±2.4 米　制动 '+q.braking.toFixed(1)+' 米':
      q.yielding?'跟车制动已介入':'限速 '+Math.round(q.limit*3.6)+' km/h　·　'+(touch?'松开滑行':'空格急刹');
    text('busDetail',hint);
    const progress=Math.round(1000*clamp(1-q.remaining/q.leg,0,1));
    if(progress!==prevProgress){
      $('busProgress').style.transform='scaleX('+(progress/1000)+')';prevProgress=progress;
    }
    drive.classList.toggle('pedalDown',q.go&&!q.slow&&!q.hard);
    brake.classList.toggle('pedalDown',q.slow||q.hard);
    door.classList.toggle('stationDoor',q.wantsOpen||!b.speed&&(q.station||Math.abs(q.remaining)<=tolerance));
    const what=q.wantsOpen?'关门':'开门';
    if(door.lastElementChild.textContent!==what)door.lastElementChild.textContent=what;
    const place=b.seat===4?'驾驶位':'车外';
    if(seat.lastElementChild.textContent!==place)seat.lastElementChild.textContent=place;
    if(!info.hidden){
      text('busTrip',(q.metres/1000).toFixed(2)+' km');
      text('busServed',String(q.served));text('busMissed',String(q.missed));
      text('busGrade',q.served?String(Math.round(q.points/q.served)):'—');
      if(lastLog!==q.served+q.missed){
        lastLog=q.served+q.missed;
        text('busPrev',q.history.slice(-3).map(a=>a.name+' '+(a.served?a.precision+'分':'驶过')).join('　'))
      }
    }
  }
  return {show,help,get open(){return !info.hidden},rest(){buttons.clear()},
    dispose(){root.remove();sheet.remove();hud.classList.remove('coachActive')}}
}
