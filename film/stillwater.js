// A wet morning rises out of the valley. Repeat the first reflection in the
// darkening water at the end of the day. The locations exist in the map.
export function photograph({dolly,pose,card,shot,zh,proof}){
 const bronze=[1.072,1.007,.902],sky=[.994,1.006,1.027];
 const add=(id,s)=>Object.assign(dolly[id],s);
 const shift=(p,x,y,z)=>p.map((v,j)=>v+[x,y,z][j]);
 function arc(id,amount,rise,target,at,key=.5,zoom=.044){
   const k=dolly[id], a=pose(id,0),m=pose(id,key),b=pose(id,1);
   if(k.motion)return;
   k.keys=[[0,a.eye,a.at],[key,shift(m.eye,...amount),shift(m.at,...target)],[1,shift(b.eye,...rise),shift(b.at,...at)]];
   k.fov=[a.fov*(1.-zoom),b.fov*(1.-zoom*.69)]
 }
 arc('campus',[-4,4,-13],[-33,22,-13],[3,-2,4],[13,-21,27]);
 arc('terrace',[3,-5,2],[15,-18,-5],[14,1,8],[24,6,17]);
 add('valley',{hour:6.677,wet:.76,white:bronze,wind:1,travel:.16,day:263});
 add('campus',{hour:7.13,wet:.68,white:[1.073,1.002,.915],wind:1,travel:.125,day:263});
 add('terrace',{hour:7.29,wet:.57,white:[1.048,1.005,.942],wind:1,day:263});
 add('heron',{wet:.74,wind:1,travel:.21,white:bronze});
 add('wake',{wet:.63,wind:2,white:[1.056,1.006,.951]});
 add('arrival',{hour:7.858,wet:.659,wind:2,white:bronze});
 add('gate',{hour:7.906,wet:.64,wind:2,white:[1.028,1.013,.948]});
 add('motto',{hour:7.942,wet:.65,wind:2});
 add('forum',{hour:8.278,wet:.54,day:310,white:bronze,exposure:.15});
 add('crossing',{hour:8.689,wet:.41,wind:1,day:273});
 add('tree',{hour:8.91,wet:.404,wind:2,day:273});
 add('wall',{hour:8.913,wet:.34,day:273});
 add('gallery',{hour:9.32,wet:.24,day:271});
 add('threshold',{hour:9.47,day:271});
 shot('lecture',[52,46],[-28.29,24.115,112.042],[-21.6,24.32,113.394],[-26.366,23.83,113.03],[-21.894,24.185,113.55],
  {hour:9.516,day:271,travel:.14,stop:3.97,focus:[2.087,6.19]});
 // The rear aperture opens up on the chalkboard cut. Coordinates in SJ106.
 const sj=(x,v,h)=>[-21.67192714423-.620986*x-.783822*v,22.211+h,113.15282981257+.783822*x-.620986*v];
 shot('beam',41,sj(-3.16,1.477,1.374),sj(1.521,8.206,2.238),sj(-2.786,1.246,1.097),sj(1.31,8.936,2.611),
 {hour:9.57,day:271,travel:.159,focus:[2.67,6.51],stop:3.56});
 proof('rake',9.57,29.4,sj(-3.782,3.659,1.28),sj(2.198,6.322,1.46),sj(-3.164,3.723,1.188),sj(2.189,6.088,1.791),{day:271,focus:[1.87,5.41],stop:3.081,take:'beam'});
 proof('screenSJ',9.57,36,sj(2.734,2.589,1.571),sj(-2.3,9.388,2.13),sj(3.377,2.593,1.728),sj(-2.189,9.232,2.239),{day:271,focus:[7.04,3.218],stop:3.381,take:'beam'});
 proof('shadeSJ',9.57,39,sj(1.926,8.231,2.007),sj(-2.322,5.425,1.253),sj(1.022,8.373,1.976),sj(-2.171,5.42,1.329),{day:271,focus:[4.2,2.51],stop:3.697,take:'beam'});
 proof('deskSJ',9.57,36,sj(-2.906,2.133,1.621),sj(-.327,.997,1.122),sj(-2.598,2.383,1.324),sj(-.284,1.043,1.012),{day:271,focus:[2.86,2.637],stop:3.897,take:'beam'});
 arc('canopy',[.32,-.44,.7],[1.68,-1.61,-1.45],[1.13,.4,.21],[1.7,1.41,.56],.4,.106);
 for(const id of ['arcade','canopy','west','stairs','workshop','palm'])add(id,{day:274,wet:.152});
 add('centre',{day:295,hour:12.8});
 add('spiral',{hour:13.295,day:295});
 add('reading',{hour:14.32,day:309,white:[1.018,.999,.989]});
 // Planar reveals on the reading lamps tie the hall to the foreground book.
 shot('oak',[36.61,33.87],[-178.608,39.464,-12.535],[-170.475,39.673,-11.978],[-178.131,39.305,-12.764],[-170.475,39.588,-12.086],{hour:16.67,day:310,stop:3.64,focus:[3.06,2.03],travel:.13});
 shot('paper',38.15,[-177.943,39.462,-13.04],[-178.026,39.481,-12.415],[-177.971,39.489,-12.987],[-178.012,39.482,-12.366],{hour:17.18,day:310,stop:5.64,focus:[.68,.556]});
 shot('pages',30.86,[-194.275,33.069,204.644],[-194.886,32.735,204.511],[-194.389,33.284,204.426],[-194.893,32.745,204.529],{hour:13.32,day:262,stop:4.21,focus:[.742,.739]});
 // Drinks are already on the counter when the dolly starts.
 const drinks=dolly.coffee.perform;
 shot('coffee',26.2,[-193.547,23.959,203.541],[-194.008,23.733,204.361],[-193.792,23.917,203.675],[-194.097,23.736,204.317],
 {focus:[.958,.705],stop:3.982,hour:13.37,day:256,perform(S,c){
   const rig=drinks(S,c),m=S.D.landmarks.find(q=>q.name==='library').result;
   for(let i=1;i<=193;i++){rig?.act?.(i/48,1/48);m.update(1/48,S.U.time.value+i/48,S.camera,0)}
   return {reset(){rig?.reset?.()}};
 }});
 for(const id of ['hall','engineering','medical','science','cradle','blueSeats','hangar','soar','create','orb','quiet','loaf','shade','hui'])add(id,{day:282});
 add('engineering',{hour:13.78,day:282,white:[1.024,1,.982]});
 add('medical',{hour:14.966,day:274});
 add('hangar',{hour:15.021,day:272});
 add('soar',{hour:15.052,day:272});
 add('lake',{hour:15.414,day:272,wind:2});
 add('gym',{hour:15.642,day:272});
 add('ball',{hour:15.697,day:272,weather:0});
 const bk=dolly.ball;
 for(const [name,zTilt,yTilt,sign,dx,bias] of [['mesh',-1.14,-.03,1,.05,.19],['hoop',-.64,-1.12,-1,.058,.29],['rebound',-.52,-.67,1,.068,.31],['swoosh',-1.215,.28,-1,-.361,.32]]){
   const ref=439.336923;
   proof(name,15.771,34,bk.keys[0][1],bk.keys[0][2],undefined,undefined,{take:'ball'});
   card(name,33,bk.keys.map(([u,[x,y,z],[a,b,c]])=>[u,[ref+(x-ref+dx)*sign,y+yTilt,z+zTilt*(.985-.46*u)],[a,b,c]]),{hour:15.705,day:272,stop:5.6,focus:[2.4,2.22],exposure:bias,travel:0,perform:bk.perform});
 }

 add('wood',{hour:16.017,day:272});
 add('rain',{hour:16.05,day:272,wet:.666,wind:4,white:sky});
 add('lotus',{hour:16.123,day:272,wet:.968,wind:4,white:sky});
 add('afterglow',{hour:16.634,day:272,wet:.902,wind:3});
 // Return to the water. Same eyeline, two surfaces, one cut below.
 shot('deck',48,[20.25820092,35.289500000000004,-228.890750075],[13.857100724999999,35.1905,-221.28668179500002],[20.03777016,35.2185,-227.730147905],[13.340061615,35.3315,-220.195395045],
 {hour:15.462,day:346,wind:1.4,wet:.771,exposure:.035,bearing:236,stop:6.3,focus:[3.95,2.76],travel:.08});
 shot('rope',45,[24.16,34.852,-243.122],[14.116,34.885,-243.51],[23.726,34.81,-244.368],[13.68,35.154,-244.187],
 {hour:17.289,day:268,wind:1,wet:.743,exposure:.04,bearing:236,stop:4.65,focus:[2.03,4.28]});
 add('pool',{day:268,hour:17.289,wind:1,wet:.743,bearing:236});
 add('dorm',{hour:17.531,day:268,wet:.519,wind:2});
 add('stadium',{hour:17.797,day:268,wet:.442,exposure:.274,white:[1.05,1.,.958]});
 add('street',{hour:18.545,day:268,wet:.409});
 add('windows',{hour:18.768,day:268,wet:.354});
 add('departure',{hour:18.885,day:267,wet:.318,exposure:.307});
 // Additional lens tests off the editorial timeline.
 proof('lateOak',18.631,55.5,[-177.72,40.2585,-20.0524],[-173.376,42.0271,-10.1025],[-176.547,40.088,-19.624],[-172.08,41.87,-9.079],{day:210});
 proof('teleLake',15.32,24,[145,65,-325],[2,38,-335],[101,49,-328],[-12,35,-340],{day:274,travel:.18});
 proof('duskPool',17.289,44,[29.3441,35.56,-249.16],[7.0042,36.02,-218.87],[28.91,35.28,-248.45],[6.94,35.96,-218.71],{day:268,wet:.743,wind:1,bearing:236});
 proof('west130',16.517,53,[29.115309149999998, 34.756, -247.41531821],[23.94488156, 35.519, -244.04318219000004],[28.270193369999998, 34.736, -246.08617447000003],[23.09976578, 35.499, -242.71403845],{day:332,wet:.598,wind:1,bearing:236,exposure:.089,travel:.081});
 proof('flagline',7.871,45,[-16.62,36.91,-219.08],[-5.08,35.05,-227.09],[-15.17,36.518,-218.264],[-3.8,34.891,-226.729],{day:268,wet:.76,wind:1,bearing:236});
 proof('openDesk',17.68,37,[-178.975,39.498,-13.257],[-175.07,39.568,-11.168],[-178.241,39.44,-13.194],[-174.604,39.481,-11.28],{day:310});
 for (const id of ['palm','paper']){
    const t=dolly[id],a=t.keys[0],b=t.keys.at(-1);
    proof(id,t.hour||11.2,t.fov,a[1],a[2],b[1],b[2],{...t,take:'stairs'});
 }
 proof('roast',13.275,27,[-193.38,23.913,203.708],[-194.023,23.739,204.298],[-193.583,23.856,203.79],[-194.005,23.747,204.293],{day:268,focus:[.843,.626],stop:3.95,take:'coffee',perform:dolly.coffee.perform});
 proof('latte',13.29,19.2,[-193.592,23.933,203.529],[-193.912,23.746,204.365],[-193.808,23.802,203.619],[-193.995,23.757,204.371],{day:262,focus:[.839,.804],stop:4.32,take:'coffee',perform:dolly.coffee.perform});
 proof('folio',13.259,24.15,[-194.267,33.148,204.862],[-194.884,32.771,204.561],[-194.304,33.19,204.688],[-194.89,32.764,204.537],{day:262,focus:[.813,.742],stop:4.73,take:'pages'});
 // Tree tests
 proof("glheartMist",6.871,23.161,[-28.218,38.61,-416.321],[-22.967,39.462,-416.731],[-26.782,38.729,-415.881],[-23.626,39.973,-416.969],{"hour":6.871,"day":112,"weather":4,"wind":2,"bearing":236,"stop":5.6,"travel":0.13});
 proof("glbayFlash",18.106,26.71,[110.79,36.971,-336.801],[106.67,38.757,-336.61],[111.566,37.712,-337.809],[106.149,38.893,-337.927],{"hour":18.106,"day":125,"weather":0,"wind":2,"bearing":236,"stop":5.6,"travel":0.13});
 proof("glsouthLight",6.974,24.517,[-74.005,26.719,201.352],[-67.523,28.298,200.345],[-72.452,27.478,199.828],[-67.635,28.508,199.015],{"hour":6.974,"day":118,"weather":0,"wind":2,"bearing":236,"stop":5.6,"travel":0.13});
 proof("wllynnRise",7.36,22.975,[-178.044,24.878,262.953],[-173.815,26.428,261.581],[-178.542,25.51,262.148],[-173.999,26.617,261.048],{"hour":7.36,"day":135,"weather":0,"wind":2,"bearing":236,"stop":5.6,"travel":0.13});
 proof("glbreath",6.794,24.51,[-24.278,38.61,-411.874],[-18.467,39.487,-412.359],[-23.065,38.383,-411.364],[-18.532,39.514,-412.422],{"hour":6.794,"day":111,"weather":0,"wind":2,"bearing":236,"stop":5.6,"travel":0.13});
 proof("glbayLeaf",18.039,29.61,[123.547,38.461,-334.841],[118.146,39.217,-336.282],[121.338,39.04,-335.932],[117.873,39.393,-336.436],{"hour":18.039,"day":111,"weather":0,"wind":2,"bearing":236,"stop":5.6,"travel":0.13});
 // Wet leaf camera tests
 proof("cityPearls",6.794,5.895,[-22.41142,38.77251,-411.97152],[-19.6449,39.25064,-412.26851],[-21.75028,38.90856,-411.82243],[-19.6561,39.27072,-412.31236],{"hour":6.794,"day":111,"weather":0,"wind":2,"bearing":236,"stop":6.8,"travel":0.19,"wet":0.953,"focus":[2.8216,2.18292],"take":"stairs","epoch":-25.707});
 proof("wingFold",6.974,5.788,[-70.54064,27.8879,199.3368],[-67.78073,28.37751,198.99974],[-70.25173,27.94834,199.39762],[-67.78592,28.38625,198.9807],{"hour":6.974,"day":118,"weather":0,"wind":1,"bearing":236,"stop":6.8,"travel":0.19,"wet":0.953,"focus":[2.8216,2.54316],"take":"stairs","epoch":-25.707});
 proof("sunRay",18.071,9.317,[119.23988,39.74974,-336.35467],[117.52111,40.13643,-336.72358],[118.8451,39.81949,-336.59248],[117.51867,40.15745,-336.676],{"hour":18.071,"day":116,"weather":0,"wind":2,"bearing":236,"stop":6.8,"travel":0.19,"wet":0.953,"focus":[1.7985,1.37105],"take":"stairs","epoch":-25.707});
 proof("glancing",18.071,6.073,[120.61176,39.2367,-336.8827],[117.87694,39.8971,-336.64805],[119.99861,39.41469,-336.60935],[117.88091,39.91697,-336.69348],{"hour":18.071,"day":116,"weather":0,"wind":2,"bearing":236,"stop":6.8,"travel":0.19,"wet":0.953,"focus":[2.8216,2.17992],"take":"stairs","epoch":-25.707});
 proof("mistBeryl",18.071,6.6,[121.37853,38.7125,-337.38795],[118.64997,39.41105,-337.58125],[120.65964,38.93076,-337.69678],[118.65573,39.43421,-337.52819],{"hour":18.071,"day":116,"weather":0,"wind":1,"bearing":236,"stop":6.8,"travel":0.19,"wet":0.953,"focus":[2.8216,2.0711],"take":"stairs","epoch":-25.707});
 proof("baySky",18.106,5.914,[110.12565,38.05491,-337.9692],[107.35979,38.60711,-337.84459],[109.38868,38.23442,-337.67857],[107.36564,38.63057,-337.8975],{"hour":18.106,"day":125,"weather":0,"wind":2,"bearing":236,"stop":6.8,"travel":0.19,"wet":0.953,"focus":[2.8216,2.0711],"take":"stairs","epoch":-25.707});
}
