import listed from './itineraries.json';
import eaves from './eaves.js';
const tours=[...listed,eaves];
import {skies} from './weather.js';
const two=x=>String(x).padStart(2,'0');
const time=h=>two(Math.floor(h))+':'+two(Math.round(60*h)%60);
export function trails(api,ui,menu){
 const {climate:sky,D}=api,doc=document;
 const el=(type,parent,cls='',text='')=>{
  const a=doc.createElement(type);a.className=cls;a.textContent=text;parent.append(a);return a
 }
 const bar=el('nav',doc.getElementById('hud'),'chrome panel');
 bar.hidden=true;bar.id='walkControl';bar.setAttribute('aria-label','校园导览');
 const btn=(p,msg,tip,f,cls)=>{
  const b=el('button',p,cls,msg);b.title=tip;b.setAttribute('aria-label',tip)
  b.onclick=e=>{e.stopPropagation();b.blur();f()};return b
 }
 const options=tours.map(t=>t[0]);
 let current=-1,index=0,ownWeather=true;
 const prev=btn(bar,'‹','上一站 [',()=>move(-1));
 const more=btn(bar,'','查看路线 J',()=>open(current),'walkIndex');
 const next=btn(bar,'›','下一站 ]',()=>move(1));
 const leave=btn(bar,'×','结束导览',exit,'leaveTrip');
 function exit(silent=false){
  current=-1;index=0;bar.hidden=true;
  if(ui.panel==='trails')menu('');
  if(silent!==true)ui.tell('已结束导览，可以自由漫游。')
 }
 function go(t,j,first=false){
  const route=tours[t];if(!route)return false;
  const stop=route[4][j];if(!stop)return false;
  const [name,h,k,desc,level,bearing,pos,target,wet]=stop;
  if(!pos&&!D.spawns.some(o=>o.name===name)){ui.tell('这个地点暂时没有开放。');return false}
  if(!first)menu('');
  ui.map.routes.cancel();
  if(ownWeather){
   sky.auto=false;
   sky.setTime(h);sky.windManual=false;sky.wet=skies[k].wet;
   if(route[0]==='rain'&&j===7)sky.wet=.74;
   sky.setWeather(k);
   if(wet!=null)sky.wet=wet;
   if(level!=null)sky.setWind(level,bearing??skies[k].bearing);
  }
  if(!api.jump(pos?{name,pos,target,kind:"影片取景地"}:name))return false;
  current=t;index=j;bar.hidden=false;
  more.textContent=route[1]+'　'+two(j+1)+' / '+two(route[4].length);
  prev.disabled=j===0;
  next.textContent=j+1===route[4].length?'✓':'›';
  let label=j+1===route[4].length?'选择其他路线':'下一站　'+route[4][j+1][0]+'　]';
  next.title=label;next.setAttribute('aria-label',label);
  ui.tell(desc,first?8450:4960);
  if(!first)ui.repaint();
  return true
 }
 function move(d){
  if(current<0)return;
  if(index+d>=tours[current][4].length){open(-1);return}
  if(index+d>=0)go(current,index+d)
 }
 function list(t){
  const holder=doc.getElementById('walkList');holder.replaceChildren();
  const group=tours[t];
  if(group)btn(holder,'‹　全部路线','返回全部路线',()=>list(-1),'allTours')
  const label=el('label',holder,'toggle');
  el('span',label,'','跟随路线切换时间和天气');
  const sw=el('input',label);sw.type='checkbox';sw.checked=ownWeather;sw.onchange=()=>ownWeather=sw.checked;el('b',label)
  if(group){
   el('h3',holder,'',group[1]);
   for(let [j,stop] of group[4].entries()){
    const [name,h,weather,tip]=stop,selected=t===current&&j===index;
    const row=btn(holder,'',name+'　'+tip,()=>go(t,j),'walkItem'+(selected?' active':''));
    el('span',row,'index',two(j+1));el('b',row,'',name);
    el('small',row,'',ownWeather?time(h)+' '+skies[weather].name:'前往');
    if(selected)row.setAttribute('aria-current','step')
   }
   sw.onchange=()=>{ownWeather=sw.checked;list(t)}
  }else{
   const ride=btn(holder,'','跟随长镜头飞进智华教学楼，可随时接管',()=>{menu('');ui.cruise.start(0)},'walkItem flyThrough');
   el('span',ride,'index','▶');const desc=el('div',ride);el('b',desc,'','飞进一间教室');el('small',desc,'','从山谷经庭院和走廊，飞到智华 106');el('small',ride,'','1′36″ ›')
   for(const [i,route] of tours.entries()){
    const row=btn(holder,'',route[1],()=>list(i),'');
    row.className='walkItem book'+(i===current?' active':'');
    el('span',row,'index',two(i+1));
    const body=el('div',row);el('b',body,'',route[1]);el('small',body,'',route[3]);
    el('small',row,'',route[4].length+' 站 ›')
   }
  }
  if(current>=0)btn(holder,'结束导览','结束导览',exit,'endTour')
  const box=doc.getElementById('smalls');box.scrollTop=0;
 }
 function open(t=current){if(menu('trails'))list(t)}
 function init(){
  const args=new URL(location.href).searchParams;
  const t=options.indexOf(args.get('walk'));if(t<0)return;
  ownWeather=args.get('preset')!=='0';
  go(t,Math.max(0,Math.min(tours[t][4].length-1,(+args.get('leg')||1)-1|0)),true)
 }
 return {init,open,go,move,exit,get active(){return current>=0},get point(){return [current,index]}}
}
