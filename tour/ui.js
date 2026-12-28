import styles from './style.js';
const paths = {
 back:'M20 12H4m7-7-7 7 7 7',
 close:'M6 6l12 12M18 6 6 18', north:'M12 3 5 21l7-4 7 4z',
 collapse:'M8 4v4H4m16 0h-4V4M4 16h4v4m8 0v-4h4',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',
 prev:'M14.5 5 7.5 12l7 7',next:'M9.5 5l7 7-7 7',
 forward:'m5 14 7-7 7 7',reverse:'m5 10 7 7 7-7',
 ext:'M14 4h6v6M20 4 9 15M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
 search:'M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 1 0 15 0Zm-2.3 5.2L21 21',
 map:'m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14',
 album:'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M16 9h.01',
 clock:'M4 10 2 6m2 4 4-2m-4 2a8.5 8.5 0 1 1 .2 5M12 7v5l3 2',
 reset:'M4 9a9 9 0 1 1 1 8M4 4v5h5',
 arrow:'m4 15 8-6 8 6',
 info:'M12 12v5m0-10v.1M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
};
export function icon(name) {
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='arrow'?'3.2':'1.6')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
function button(key,img,title,text='',cls='round'){
 return '<button type="button" id="'+key+'" class="'+cls+'" title="'+title+'" aria-label="'+title+'">'+icon(img)+text+'</button>';
}
export function createInterface(container) {
 const host=document.createElement('div');
 host.dataset.sustechTour='';
 host.style.cssText='display:none;position:fixed;inset:0;z-index:2147483000;pointer-events:auto;isolation:isolate;';
 host.hidden=true;
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>${styles}</style>
 <section class="tour" id="tour" role="dialog" aria-modal="true" aria-label="校园实景" tabindex="-1">
   <canvas id="canvas" class="layer viewer" aria-label="拖动环视，滚轮缩放"></canvas>
   <div class="layer shade hideable"></div>
   <div id="nav" class="directions hideable"></div>
   <div class="top">
    <div class="pair place glass">
      ${button('exit','back','返回三维校园 (Esc)')}
      <div>
       <span class="eyebrow"><span id="kind">校园街景</span><i></i><em id="date"></em></span>
       <h1 id="name"></h1>
      </div>
    </div>
    <div class="pair">
      <button type="button" id="north" class="round glass compass hideable" title="朝北" aria-label="朝北"><span id="needle">
       <svg aria-hidden="true" viewBox="-22 -22 44 44" fill="none">
        <path d="M0-13 -4 2 0 0 4 2Z" fill="#daff87"/><path d="M0 14 -4 2 0 0 4 2Z" fill="#f6f9ed" opacity=".82"/>
        <path d="M-1.9 -15v-5l3.8 5v-5" stroke="#e5ffc7" stroke-width=".95" stroke-linecap="round"/>
       </svg>
      </span></button>
      ${button('hide','expand','隐藏控件 (H)','','round glass')}
    </div>
   </div>
   <div class="zoom glass hideable">
    ${button('in','plus','放大 (+)')}<span class="rule"></span>${button('out','minus','缩小 (−)')}
   </div>
   <div class="bottom hideable">
    <button type="button" id="mini" class="mapToggle glass" title="点位地图 (M)" aria-label="点位地图"><canvas id="minimap"></canvas><span>${icon('expand')}</span></button>
    <div class="credit">
      <button type="button" id="pair" class="pad glass">附近对照</button>
      <button type="button" id="year" class="pad glass">${icon('clock')}<span id="other"></span></button>
      <a id="source" target="_blank" rel="noopener noreferrer"><span id="byline">南科手册 · 实景原站</span>${icon('ext')}</a>
    </div>
   </div>
   <div class="controls glass hideable">
    ${button('backward','reverse','向后移动 (↓)')}
    ${button('forward','forward','向前移动 (↑)')}
    <span class="rule" id="moveRule"></span>
    ${button('spots','map','选地点 (M)','选地点','pad strong')}
    ${button('exhibits','album','室内与航拍','室内与航拍','pad')}
    <span class="rule"></span>
    ${button('help','info','操作与来源')}
   </div>
   <div id="toast" class="toast glass hideable" role="status" hidden></div>
   <div id="loading" class="status glass" role="status" hidden><i class="spinner"></i><span>正在打开实景</span></div>
   <div id="error" class="status glass fail" role="alert" hidden><div>
     <h2 id="failTitle">当前网络未能载入实景</h2>
     <p id="failText">影像由南科手册在线提供。可以重试，或在原站查看这个点位。</p>
     <div class="row">
       <button type="button" id="retry" class="pad strong">重试</button>
       <a id="external" class="pad quiet" target="_blank" rel="noopener noreferrer">去原站${icon('ext')}</a>
       <button type="button" id="fallback" class="pad quiet">返回校园</button>
     </div>
   </div></div>
   <div id="shutter" class="shutter" hidden></div>
   <section id="drawer" class="panel glass" role="dialog" aria-label="选择实景" hidden>
    <header class="row"><h2>探索校园</h2>${button('dismiss','close','关闭选地点','','round sm quiet')}</header>
    <nav aria-label="实景类型">
     <button type="button" id="placesTab">地点</button>
     <button type="button" id="mapTab">地图</button>
     <button type="button" id="galleryTab">室内</button>
     <button type="button" id="airTab">航拍</button>
     <button type="button" id="aboutTab">说明</button>
    </nav>
    <div class="content" id="content"></div>
   </section>
   <section id="gallery" role="dialog" aria-label="图书馆实拍与空间示意图" class="gallery" hidden>
     <header><div>
      <span class="eyebrow" id="galleryTitle"></span><h2 id="imageName"></h2>
      </div>${button('endGallery','close','关闭图库','','round quiet')}
     </header>
     <div class="still" id="still"><img alt="" id="photo" referrerpolicy="no-referrer" draggable="false"/><div class="status glass" role="status" id="imageState"></div></div>
     <footer>
       <div class="row">${button('previous','prev','上一张','','round quiet')}<span id="count" class="dim"></span>${button('next','next','下一张','','round quiet')}</div>
       <div id="captions" class="thumbs"></div>
       <a id="photoSource" target="_blank" rel="noopener noreferrer">南科大图书馆原站${icon('ext')}</a>
     </footer>
   </section>
 </section>`;
 container.append(host);
 const ui={host,root};
 root.querySelectorAll('[id]').forEach(el=>{ui[el.id]=el;});
 return ui;
}
