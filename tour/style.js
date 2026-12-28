export default `
:host { all:initial; color-scheme:dark; }
* { box-sizing:border-box; }
[hidden] { display:none!important; }
.tour { --ink:#10231f; --glass:#0c1b18df; --wash:#ffffff12; --hair:#f5f8eb32; --accent:#daff87; --white:#fbfaf0; --muted:#d1dcd4;
  --top:max(env(safe-area-inset-top),22px); --bottom:max(env(safe-area-inset-bottom),20px);
  --side:max(env(safe-area-inset-left),24px);
  position:absolute;inset:0;overflow:hidden;background:#0b1916;color:var(--white);
  font:14px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC","Microsoft Yahei",sans-serif;
  font-weight:450;letter-spacing:.025em;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;
}
button,a,input {font:inherit;color:inherit;letter-spacing:inherit;}
button,a {touch-action:manipulation;-webkit-tap-highlight-color:transparent;text-decoration:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;}
button { border:none;background:transparent;padding:0; }
button:disabled { cursor:default;opacity:.44; }
button:focus-visible,a:focus-visible,input:focus-visible { outline:2px solid var(--accent);outline-offset:2px; }
svg {width:20px;height:20px;flex:none;display:block;pointer-events:none;}
em { font-style:normal; }
h1,h2,h3,p {margin:0;font-size:inherit;font-weight:inherit;}
.layer { position:absolute;inset:0; }
.viewer { width:100%;height:100%;display:block;touch-action:none;cursor:grab;opacity:1;transition:opacity .2s; }
.viewer:active {cursor:grabbing;}
.tour[data-state=loading] .viewer { opacity:.64; }
.tour[data-state=error] .viewer { opacity:0; }
.shade { pointer-events:none;background:linear-gradient(180deg,#0613115c,transparent 25%,transparent 68%,#0717157c); }
.top,.bottom,.tools,.row,.caption,.pair {display:flex;align-items:center;gap:10px;}
.top,.bottom {position:absolute;right:var(--side);left:var(--side);justify-content:space-between;pointer-events:none;}
.top {top:var(--top);align-items:flex-start;}
.bottom {bottom:var(--bottom);align-items:flex-end;}
.top>* ,.bottom>* {pointer-events:auto;}
.glass {border:1px solid var(--hair);background:var(--glass);backdrop-filter:blur(20px) saturate(110%);-webkit-backdrop-filter:blur(20px) saturate(110%);box-shadow:0 4px 18px #081a161f;}
.round {width:45px;height:45px;flex:none;border-radius:50%;}
.round.sm {width:35px;height:35px;}
.pad {padding:0 16px;border-radius:40px;min-height:42px;font-size:13px;white-space:nowrap;}
.strong {color:#11261e;background:var(--accent);font-weight:600;}
.quiet {background:#f7ffee0e;border:1px solid #f7ffee23;}
.pair {gap:9px;}
.place {align-items:flex-start;padding:10px 15px 11px 10px;gap:13px;border-radius:17px;max-width:min(60vw,400px);}
.place .round {width:39px;height:39px;background:#fff1;border-radius:11px;}
.place h1 {font-size:17px;font-weight:590;line-height:1.25;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.place>div {min-width:0;}
.eyebrow {display:flex;align-items:center;gap:7px;color:var(--accent);font-size:10px;letter-spacing:.12em;line-height:1.45;}
.eyebrow em {font-size:11px;letter-spacing:.075em;font-variant-numeric:tabular-nums;opacity:.96;}
.eyebrow i {width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.8;}
.compass {display:grid;position:relative;width:49px;height:49px;}
.compass span {position:absolute;inset:3px;display:flex;align-items:center;flex-direction:column;justify-content:center;}
.compass svg {width:38px;height:38px;}
.compass::after {content:'';width:2px;height:5px;background:var(--accent);position:absolute;top:-1px;left:calc(50% - 1px);border-radius:4px;}
.controls {position:absolute;bottom:calc(var(--bottom) + 5px);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:5px;border-radius:36px;padding:6px;}
.controls .round {width:37px;height:37px;}
.controls .pad {height:37px;min-height:37px;gap:7px;}
.controls .pad svg {width:17px;height:17px;}
.rule {width:1px;height:17px;flex:none;background:var(--hair);margin:0 4px;}
.zoom {position:absolute;right:var(--side);top:50%;transform:translateY(-50%);border-radius:28px;display:flex;flex-direction:column;padding:4px;}
.zoom .round {width:35px;height:38px;}
.zoom .rule {height:1px;width:18px;margin:0 auto;}
.mapToggle {width:165px;height:119px;border-radius:17px;position:relative;overflow:hidden;display:block;}
.mapToggle canvas {width:100%;height:100%;display:block;}
.mapToggle span {display:grid;place-items:center;position:absolute;right:6px;bottom:6px;width:24px;height:24px;border-radius:7px;background:#0a1b18da;}
.mapToggle svg {height:14px;width:14px;}
.credit {display:flex;flex-direction:column;align-items:flex-end;gap:8px;text-shadow:0 1px 4px #0a1b18dd;max-width:30vw;}
.credit a {gap:5px;font-size:11px;line-height:1.35;color:#fffff7;}
.credit svg {width:13px;height:13px;}
.credit .pad {min-height:34px;gap:6px;font-size:12px;font-variant-numeric:tabular-nums;padding:0 13px;}
.credit .pad svg {width:15px;height:15px;}
.credit small {font-size:11px;opacity:.8;}
.directions {position:absolute;inset:0;overflow:hidden;pointer-events:none;}
.direction {position:absolute;top:0;left:0;pointer-events:auto;width:68px;height:53px;gap:0;flex-direction:column;will-change:transform;transition:opacity .18s;}
.direction i {display:flex;align-items:center;justify-content:center;width:52px;height:29px;border-radius:56%;border:1px solid #f8ffefa6;background:#0b231c94;color:#fcfff8;box-shadow:0 2px 7px #10251e45;transition:background .16s,color .16s,transform .16s;}
.direction i svg {width:35px;height:21px;transform-origin:50% 50%;}
.direction span {position:absolute;top:43px;border-radius:12px;padding:3px 7px;font-size:11px;line-height:15px;text-align:center;white-space:nowrap;opacity:0;color:var(--white);background:#10231fdb;pointer-events:none;transition:.13s ease;}
.direction:hover i,.direction:focus-visible i {color:#071715;background:var(--accent);transform:scale(1.08);}
.direction:hover span,.direction:focus-visible span {opacity:1;transform:translateY(2px);}
.tour[data-state=loading] .direction,.tour[data-state=error] .direction {visibility:hidden;}
.status {position:absolute;top:50%;left:50%;display:flex;align-items:center;gap:12px;transform:translate(-50%,-50%);border-radius:20px;padding:15px 20px;max-width:min(400px,89vw);}
.status .spinner {width:18px;height:18px;border-radius:50%;border:2px solid #e0ff972a;border-top-color:var(--accent);animation:turn 1s linear infinite;}
@keyframes turn {to { transform:rotate(360deg); }}
.fail {width:min(340px,84vw);padding:24px;}
.fail h2 {font-size:18px;font-weight:600;}
.fail p {font-size:13px;color:var(--muted);margin:8px 0 17px;line-height:1.7;}
.fail .row {gap:7px;flex-wrap:wrap;}
.fail .row svg {width:15px;height:15px;}
.toast {position:absolute;top:calc(var(--top) + 4px);left:50%;transform:translateX(-50%);border-radius:30px;padding:10px 18px;font-size:12px;min-width:max-content;pointer-events:none;}
.shutter {position:absolute;inset:0;background:#06110f80;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);}
.panel {position:absolute;left:var(--side);top:var(--top);bottom:var(--bottom);display:flex;flex-direction:column;width:min(390px,calc(100% - 2 * var(--side)));border-radius:23px;overflow:hidden;background:#0b1b18ed;animation:enter .16s ease-out;}
@keyframes enter {from{opacity:.4;transform:translateY(10px)}}
.panel header {padding:19px 21px 14px;}
.panel h2 {font-size:21px;font-weight:575;letter-spacing:.04em;}
.panel .row {justify-content:space-between;}
.panel nav {padding:4px 16px 13px;display:flex;gap:5px;border-bottom:1px solid var(--hair);}
.panel nav button {height:36px;flex:1;border-radius:30px;font-size:13px;}
.panel nav button[aria-pressed=true] {background:var(--accent);color:var(--ink);font-weight:570;}
.content {padding:18px 21px 26px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ffffff2a transparent;min-height:0;}
.content h3 {color:var(--accent);font-size:12px;letter-spacing:.08em;margin:0 0 8px;}
.content h3:not(:first-child) {margin-top:24px;}
.content p {color:#d3dfd6bf;font-size:12px;line-height:1.7;margin:0 0 15px;}
.content .grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;}
.grid button {border-radius:10px;padding:11px 10px;font-size:13px;justify-content:flex-start;background:#efffef0b;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
.grid button.selected {background:#dafe8726;color:var(--accent);}
.content .entry {width:100%;text-align:left;padding:14px 0;border-bottom:1px solid #f8fff51a;justify-content:space-between;gap:15px;line-height:1.35;}
.entry div {display:flex;flex-direction:column;gap:5px;}
.entry small {font-size:12px;line-height:1.55;color:var(--muted);opacity:.78;}
.entry svg {width:17px;height:17px;color:var(--accent);}
.search {display:flex;align-items:center;gap:10px;width:100%;border-radius:13px;padding:0 12px;margin-bottom:16px;height:41px;background:#ffffff0b;border:1px solid #ffffff16;}
.search input {width:100%;background:none;border:none;outline:none;min-width:0;font-size:13px;user-select:text;}
.search input:focus-visible {outline:none;}
.search:focus-within {border-color:#daff8780;}
.search svg {width:17px;color:#d5e8ddaa;}
.map {position:relative;display:flex;flex-direction:column;align-items:stretch;max-height:100%;}
.map canvas {display:block;touch-action:manipulation;width:100%;height:clamp(220px,calc(100dvh - 295px),475px);min-height:220px;border-radius:14px;background:#10241f;cursor:crosshair;}
.map .row {font-size:11px;color:#c7dace;margin:10px 0 0;}
.map .pad {min-height:35px;margin-bottom:10px;font-size:12px;padding:0 12px;}
.map .pad.selected {background:var(--accent);color:var(--ink);}
.gallery {position:absolute;inset:0;background:#081511fa;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;gap:16px;padding:var(--top) var(--side) var(--bottom);}
.gallery header,.gallery footer {display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}
.gallery h2 {font-size:17px;font-weight:540;}
.gallery .still {position:relative;display:flex;justify-content:center;align-items:center;overflow:hidden;min-height:0;touch-action:pan-x pan-y;}
.still img {object-fit:contain;width:100%;height:100%;}
.still .status {font-size:13px;line-height:1.7;}
.gallery .dim {font-size:12px;color:var(--muted);min-width:52px;text-align:center;white-space:nowrap;}
.gallery footer a {font-size:12px;color:var(--muted);}
.gallery footer svg {height:16px;width:16px;}
.gallery .row {gap:8px;}
.gallery .thumbs {min-width:0;display:flex;align-items:center;gap:6px;overflow:auto;max-width:48%;scrollbar-width:thin;scrollbar-color:#ffffff20 transparent;}
.gallery .thumbs button {border-radius:24px;flex:none;height:36px;padding:0 13px;font-size:12px;color:var(--muted);background:#ffffff08;}
.gallery .thumbs button.selected {background:var(--accent);color:var(--ink);}
.immersive .hideable {display:none;}
.immersive .top {pointer-events:none;opacity:.55;}
.immersive .place {display:none;}
.immersive .pair:last-child {margin-left:auto;}
@media(hover:hover){
 button:not(:disabled):not(.direction):not(.mapToggle):hover,a:hover { color:var(--accent);background-color:#243e34;}
 button.strong:not(:disabled):hover, button[aria-pressed=true]:hover {background:#e7ffb1!important;color:#11251d!important;}
 .credit a:hover,.gallery footer a:hover,.content .entry:hover { background:transparent;color:var(--accent); }
 .mapToggle:hover {border-color:var(--accent);}
}
@media(max-width:820px) {
 .tour {--side:max(env(safe-area-inset-left),15px);--top:max(env(safe-area-inset-top),14px);--bottom:max(env(safe-area-inset-bottom),14px);}
 .mapToggle {width:115px;height:86px;border-radius:14px;}
 .controls {bottom:calc(var(--bottom) + 2px);gap:1px;}
 .controls .pad {padding:0 12px;font-size:12px;}
 .controls .round {width:35px;}
 .credit a {font-size:10px;}
 .zoom {right:var(--side);}
 .toast {top:calc(var(--top) + 79px);}
}
@media(max-width:640px) {
 .top .pair {gap:6px;}
 .place {border-radius:15px;max-width:calc(100vw - 148px);gap:10px!important;padding:8px 11px 8px 8px;}
 .place h1 {font-size:15px;}
 .place .round {width:36px;height:36px;}
 .pair .round {width:40px;height:40px;}
 .compass svg {width:31px;height:31px;}
 .tour:has(.mapToggle[hidden]) .bottom {justify-content:flex-end;}
 .controls {bottom:calc(var(--bottom) + 26px);width:max-content;max-width:calc(100% - 20px);gap:3px;}
 .controls .round {width:37px;}
 .controls .pad {padding:0 14px;}
 .bottom {bottom:calc(var(--bottom) + 89px);}
 .mapToggle {width:94px;height:79px;border-radius:14px;}
 .credit {max-width:50vw;}
 .credit a {position:fixed;bottom:var(--bottom);right:50%;transform:translateX(50%);white-space:nowrap;font-size:10px;}
 .credit .pad {font-size:11px;min-height:33px;padding:0 11px;}
 .zoom {display:none;}
 .content {padding:16px 17px 24px;}
 .gallery {gap:10px;}
 .gallery .thumbs {order:-1;max-width:100%;width:100%;padding-bottom:8px;}
 .gallery h2 {font-size:15px;}
 .gallery footer a {font-size:11px;}
 .gallery .round {width:38px;height:38px;}
 .gallery .row {gap:5px;}
 .gallery .dim {font-size:11px;min-width:40px;}
 .map canvas {height:clamp(220px,calc(100dvh - 273px),485px);}
 .toast {font-size:11px;white-space:nowrap;}
 .panel {width:calc(100% - 2 * var(--side));}
}
@media(max-width:370px){
 .controls {gap:0;}
 .controls .pad {padding:0 10px;}
 .rule {margin:0 2px;}
 .place {max-width:calc(100vw - 132px);}
 .pad {font-size:12px;}
 .controls .round {width:34px;}
}
@media(max-height:490px){
 .tour {--top:9px;--bottom:10px;--side:12px;}
 .mapToggle {height:70px;width:100px;}
 .zoom {display:none;}
 .panel header {padding:8px 15px 6px;}
 .panel h2 {font-size:17px;}
 .panel nav {padding:2px 12px 8px;}
 .panel nav button {height:32px;}
 .content {padding:10px 15px;}
 .gallery {gap:6px;}
 .gallery .round {width:34px;height:34px;}
 .gallery .thumbs button {height:30px;}
 .map canvas {height:340px;}
}
@media(prefers-reduced-motion:reduce){* {transition:none!important;animation:none!important;}}
`;
