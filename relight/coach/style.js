export const coachStyles=`
#hud.coachActive #motion,#hud.coachActive .identity,#hud.coachActive #prompt,#hud.coachActive #reticle,#hud.coachActive .touch,#hud.coachActive #pano{display:none!important}
#hud.coachActive #topBar{justify-content:flex-end}
#hud.coachActive:has(#smalls:not([hidden])) #driverControls{display:none}
#hud.coachActive:has(#smalls:not([hidden])) #busInfo{display:none}
#hud.coachActive.touchMode #bottomLeft{bottom:max(9px,calc(env(safe-area-inset-bottom) + 4px))}
#hud #drivingCoach{position:absolute;inset:0;pointer-events:none;font-variant-numeric:tabular-nums}
#drivingCoach>*{pointer-events:auto}
#drivingCoach :is(b,small){font-weight:500}
#hud #driverTrip{display:flex;gap:13px;justify-content:flex-start;text-align:left;position:absolute;top:var(--top);left:var(--gap);padding:10px 16px 10px 11px;overflow:hidden;white-space:nowrap;min-width:298px}
#hud #driverTrip:hover{background:rgba(12,31,29,.94);color:white}
#drivingCoach .busLine{display:flex;align-items:center;justify-content:center;border-radius:10px;padding:0 8px;color:#162e2b;background:var(--bus-line);height:42px;gap:5px}
#drivingCoach .busLine svg{width:17px}
#drivingCoach .busLine b{font-size:23px;font-weight:640;line-height:1}
#drivingCoach .busNames{display:grid;gap:3px;flex:1}
#drivingCoach .busNames small{font-size:11px;color:#cfddd6}
#drivingCoach .stopName{display:flex;align-items:baseline;gap:8px}
#drivingCoach .stopName b{font-size:17px;line-height:1.32;letter-spacing:.05em}
#drivingCoach .stopName i{color:var(--bus-line);font-style:normal;font-size:11px}
#drivingCoach .busRemaining{display:flex;align-items:baseline;gap:3px;min-width:52px;justify-content:flex-end}
#drivingCoach .busRemaining b{font-size:22px;font-weight:520;line-height:1.2}
#drivingCoach .busRemaining small{color:#c2d3cb;font-size:12px}
#busProgress{display:block;position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--bus-line);transform-origin:left center}
#hud #driverControls{position:absolute;right:var(--gap);bottom:max(var(--gap),env(safe-area-inset-bottom));width:298px;padding:12px 12px 5px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#driverControls .busReadout{display:flex;align-items:center;padding:0 1px 10px;gap:12px}
#driverControls .busSpeed{display:flex;gap:4px;align-items:baseline;justify-content:center;min-width:70px}
#driverControls .busSpeed b{font-size:34px;font-weight:410;line-height:1.16}
#driverControls .busSpeed small{font-size:10px;font-weight:450;color:#beccc6}
#driverControls .busGuide{display:grid;gap:3px;border-left:1px solid #cfe1d036;padding:1px 0 1px 12px;font-size:10.5px;color:#b2c8c0;min-width:0}
#drivingCoach #busAction{font-size:13px;font-weight:540;letter-spacing:.014em;color:var(--cream);text-wrap:balance}
#drivingCoach:is([data-cue=go],[data-cue=done]) #busAction{color:var(--accent)}
#drivingCoach:is([data-cue=wait],[data-cue=brake]) #busAction{color:#ffce87}
#drivingCoach[data-cue=urgent] #busAction{color:#ff9c93}
#drivingCoach :is(.busPedals,.busExtras){display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
#drivingCoach .busExtras{margin-top:4px}
#hud #drivingCoach .busPedals button{background:#e7ffe811;border-radius:9px;min-height:43px;touch-action:none;color:#f1f6e9;font-size:13px;gap:8px;transition:background .1s,color .12s}
#hud #drivingCoach .busPedals button:hover{background:#d6efdb22}
#hud #drivingCoach .busPedals [data-k=go].pedalDown,#hud #drivingCoach button.stationDoor{background:var(--accent);color:#193126;font-weight:600}
#hud #drivingCoach .busPedals [data-k=slow].pedalDown{color:#391a13;background:#ffb399}
#drivingCoach kbd{display:inline-flex;justify-content:center;align-items:center;min-width:19px;border-radius:5px;font:500 11px/18px system-ui;padding:0 4px;border:1px solid #c1d8c94a;box-shadow:none;color:inherit;background:none}
#drivingCoach :is(.pedalDown,.stationDoor) kbd{border-color:#18342466}
#hud #drivingCoach .busExtras button{font-size:12px;height:34px;color:#d7e6de;border-radius:8px}
#drivingCoach .busExtras kbd{border:none;padding:0;min-width:14px;font:520 12px/1 system-ui}
#drivingCoach .busExtras svg{width:15px}
#hud #busInfo{position:absolute;right:var(--gap);top:calc(var(--top) + 58px);width:min(370px,calc(100vw - var(--gap)*2));background:rgba(12,31,29,.97);padding:16px 18px 14px;max-height:calc(100dvh - 82px - var(--top));overflow-y:auto}
#busInfo header,#busInfo footer{display:flex;justify-content:space-between;align-items:center;gap:8px}
#busInfo p{font-size:13px;line-height:1.82;color:#d5e4d9;margin:10px 0}
#hud #busInfo button{padding:9px;border-radius:9px;font-size:13px}
#busInfo .busLog{display:flex;justify-content:space-between;padding:10px 7px;border-block:1px solid var(--line)}
#busInfo .busLog span{font-size:11px;color:#c1cec8}
#busInfo .busLog b{display:block;color:var(--accent);font-size:17px}
#busPrev{color:var(--bus-line);font-size:12px;line-height:1.8}
#busInfo footer .primary{flex:1}
@media(max-height:540px),(max-width:790px){
  #hud #driverTrip{padding:7px 11px 7px 8px;gap:9px;min-width:230px}
  #drivingCoach .circleWay{display:none}
  #drivingCoach .busLine{height:37px;gap:3px}
  #drivingCoach .busLine svg{display:none}
  #drivingCoach .busLine b{font-size:19px}
  #drivingCoach .stopName b{font-size:14px}
  #drivingCoach .busRemaining b{font-size:20px}
  #drivingCoach .busNames{gap:1px}
  #hud #driverControls{width:255px;padding:8px 8px 3px}
  #driverControls .busGuide{padding-left:7px}
  #driverControls .busReadout{gap:7px;padding-bottom:7px}
  #driverControls .busSpeed{min-width:55px}
  #driverControls .busSpeed b{font-size:26px}
  #drivingCoach #busAction{font-size:12px}
  #hud #drivingCoach .busExtras button{height:27px;font-size:11px}
  #hud #drivingCoach .busPedals button{min-height:45px}
  #hud #busInfo{top:var(--top);max-height:calc(100dvh - 2*var(--gap))}
}
@media(max-width:550px){
  #hud.coachActive #tools :is(#camera,#help,i){display:none}
  #hud.coachActive #tools #weather{padding:0 5px;gap:4px;font-size:12px}
  #hud.coachActive #tools #weather svg{display:none}
  #hud #driverTrip{min-width:0;max-width:calc(100vw - var(--gap)*2 - 94px)}
  #drivingCoach .stopName{gap:3px}
  #hud.coachActive #mini{width:clamp(78px,23vw,110px);height:98px}
  #hud.coachActive #osm{font-size:8px;max-width:112px;text-align:center}
  #hud #driverControls{width:calc(100vw - 2*var(--gap) - 115px);min-width:213px;max-width:300px}
  #hud #drivingCoach .busPedals button kbd{display:none}
  #hud #drivingCoach .busExtras button :is(kbd,svg){display:none}
  #drivingCoach .busSpeed small{font-size:9px}
  #drivingCoach #busDetail{font-size:10px}
}
@media(max-width:365px){
  #hud.coachActive #bottomLeft,#hud.coachActive.touchMode #bottomLeft{bottom:calc(var(--gap) + 151px)}
  #hud #driverControls{width:calc(100vw - 2*var(--gap));max-width:none}
  #hud.coachActive #tools #options{display:none}
  #hud #driverTrip{max-width:calc(100vw - 2*var(--gap) - 65px)}
}
@media(pointer:coarse){#drivingCoach .busPedals kbd{display:none}}
@media(max-height:495px){
 #hud #busInfo{width:min(449px,calc(100vw - var(--gap)*2));padding:8px 12px}
 #hud #busInfo p{font-size:12px;line-height:1.65;margin:7px 0}
 #hud #busInfo .busLog{padding:7px 4px}
 #hud #busInfo button{padding:6px}
}
`
