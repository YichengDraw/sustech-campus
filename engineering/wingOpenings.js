// Metres from the start of each straight run. Rectified south and west aerials:
// long continuous office bands stop at a stair slit. The last two side bays
// alternate between single leaves and wide lights; neither end is a regular grid.
const row=(count,x,pitch)=>Array.from({length:count},(_,i)=>x+pitch*i);
const panes=(centres,w=4.292)=>centres.map(x=>[x,w]);
const slit=(...x)=>panes(x,1.536);
function portal(j){
 const broad=panes([3.537,9.667,15.82,22.034,28.099],4.349);
 const last=j<4?slit(52.811):panes([52.648],4.037);
 const escape=[[40.607,3.029,-1.419]];
 if(j===9)return [...broad.slice(0,4),...slit(32.718)];
 if(j>3)return [...broad,...slit(32.718),...escape,...slit(48.382),...last];
 const narrow=row(11,2.375,3.019);
 return [...panes(narrow,1.492),...escape,...slit(48.382),...last]
}
function west(j){
 const large=row(5,3.338,5.887),mid=[35.573,41.649,47.302,53.106],last=row(7,59.03,5.927);
 if(j>8)return [];
 if(j===8)return panes([large[0],large[2]]);
 if(j===7)return panes([...large,...mid,last[1]]);
 const run=[...panes([...large,...mid,...last]),[104.719,1.534]];
 if(j===6)return [...run,[112.46,3.016,1.076]];
 const stairs=[...[104.719,117.084,120.583,129.395].map((x,i)=>[x,i===0?1.435:1.173]),[112.643,3.186,1.161],[125.092,4.112]];
 if(j>=3)return [...run.slice(0,-1),...stairs];
 const head=j===1?row(10,1.864,2.942):[1.864,4.806];
 return [...panes([...head,34.183,37.182,...row(18,46.044,2.96)],1.473),...stairs]
}
function westReturn(j){
 return west(j).map(([x,w,h])=>[128.631-.993*x,w,h]).filter(([x,w])=>x>w*.5+.234)
}
function southFace(j){
 if(j>5)return [];
 if(j===5)return [[3.472,4.307],[9.412,1.516],[14.369,4.157]];
 if(j===4)return [...slit(2.398,5.583),[10.639,4.313],[15.839,1.438]];
 if(j===3)return [...slit(2.398,5.583,9.864),[14.522,4.085]];
 return slit(2.398,5.583,9.864,12.951,15.968);
}
function eastFace(j){
 if(j>6)return [];
 if(j===6)return [[4.395,4.12],[12.968,1.365]];
 if(j===5||j===3)return [[4.183,4.183],...slit(8.887,13.306,16.528)];
 if(j===4)return [[2.723,1.517],[7.377,4.266],...slit(13.306,16.528)];
 return slit(2.702,5.819,8.927,13.306,16.528)
}
function eastCourt(j){
 if(j>7)return [];
 const central=row(12,10.12,6.303);
 if(j===7)return [...slit(2.163,5.437),[10.165,4.286]];
 if(j>=3)return [...slit(2.163,5.437),...panes(central.filter((_,i)=>j<6||i!==10),4.36)];
 return [...panes(row(22,2.084,3.114),1.51),...panes(central.slice(-2),4.088)]
}
function crossCourt(j){
 if(j>9)return [];
 if(j===9)return [[15.336,4.17]];
 const central=row(7,9.786,5.743);
 if(j===8)return [...slit(2.51),...panes(central)];
 const stairs=[54.27,1.537],offset=[61.4,3.21,.661],tail=panes(row(3,66.57,5.787));
 if(j>=4)return [...slit(2.547),...panes(central),stairs,offset,...tail];
 if(j===3)return [stairs,offset,...panes(row(14,8.719,2.877),1.52),...tail];
 return [stairs,offset,...panes(row(14,8.719,2.877),1.52),...panes(row(4,65.455,2.837),1.44)]
}
const rows={portal,sw:west,swCourt:westReturn,swEnd:southFace,seEnd:eastFace,seCourt:eastCourt,court:crossCourt};
export function wingBays(code,j,a,b){
 const seq=rows[code](j)
  .filter(([m,w])=>m-w/2>a+.078&&m+w/2<b-.078)
  .sort((A,B)=>A[0]-B[0]);
 const edge=i=>(seq[i-1][0]+seq[i-1][1]*.5+seq[i][0]-seq[i][1]*.5)*.5;
 return seq.map(([m,w,dh=0],i)=>[i?edge(i):a,i+1<seq.length?edge(i+1):b,m,w,dh])
}
export function stoneSkirt(code,j,t){
 if(j>3)return false;
 switch(code){
   case 'portal': return true;
   case 'sw': return t<115.1&&(j<3||t<6.037);
   case 'swCourt':return t>11.721&&(j<3||t>121.266);
   case 'court':return j<3||t<53.71;
   case 'seCourt':return t<70.19&&j<3;
   default:return false;
 }
}
export function wingHeights(code,j,x,y,t,dh){
 if(code==='portal'){
   if(dh)return j===1?[4.086,5.991]:j===2?[y+1.508,t+.492]:[y+1.073,t+1.023];
   if(j===1&&x>47&&x<50)return [2.269,4.463];
   if(j===1&&x>30&&x<35)return [.144,4.461];
   return j===1?[y+.216,t+.412]:[y+.066,t+.07]
 }
 if(code==='sw'||code==='swCourt'){
   const outer=code==='sw'?x:(128.631-x)/.993;
   const shift=outer>114?.105:.657;
   if(j===1)return [outer>107?1.681:2.264,outer>107?5.033:5.543];
   if(j===2)return [y+.754,t+.594];
   const rise=dh?-.836:shift;
   return [y+rise,t+rise];
 }
 if(code==='seEnd'&&j===6)return [y+.872,t-.031];
 if(code==='swEnd'||code==='seEnd')return [y+.133,t+.185];
 if(code==='court'&&j===9)return [y-.226,t-.255];
 if(code==='court'&&dh)return [y+.442,t+.44];
 return [y,t]
}
