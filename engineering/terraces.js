// Coordinates in the engineering block's existing 8.42 degree frame, in metres.
// Partition axes follow the transverse walls in the orthorectified CREDAWARD,
// COB and university photographs. Their heights are inferred from the window
// heads and the top occupied slab at each end of the two west stair cores.
export function bay(a,b,u,v){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L;
 const dot=p=>c*(p[0]-a[0])+s*(p[1]-a[1]);
 const along=(d,l=0)=>[a[0]+d*c-s*l,a[1]+d*s+c*l];
 function crossing(d){
  const q=(d-dot(u))/(dot(v)-dot(u));
  return [along(d),[u[0]+(v[0]-u[0])*q,u[1]+(v[1]-u[1])*q]];
 }
 return {L,c,s,along,crossing};
}
function includes([x,z],points){
 let hit=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[u,v]=points[j];
  if((b>z)!==(v>z)&&x<a+(z-b)*(u-a)/(v-b))hit=!hit;
 }
 return hit
}

export function terraces(N,footprint,ends){
 const decks=[],steps=[];
 const put=(name,y,points,turn=0)=>{decks.push({name,y,points,turn});return y};
 // From the lower platform, each step's front faces along its local +z.
 const cut=(a,b,low,high,door=.5)=>steps.push({a,b,low,high,door});
 const bar=([a,b],P,Q,door=.5)=>cut(P>Q?a:b,P>Q?b:a,Math.min(P,Q),Math.max(P,Q),door);
 let southWest,southEast,northWing;
 if(N){
  const A=put('西北角冷却塔',45.809,[[0,7.65],[0,83.974],[13.147,83.974],[13.147,46.483],
    [23.7,46.483],[23.7,19.8],[46.913,19.8],[46.913,0],[7.65,0],...footprint.slice(9)]);
  const B=put('北翼中段',41.376,[[46.913,0],[46.913,19.8],[84.239,19.8],[84.239,0]]);
  const C=put('北翼端部',37.124,[[84.239,0],[84.239,19.8],[124.2,19.8],[124.2,0]]);
  const D=put('西楼南段',41.511,[[0,83.974],[0,106],[37.037,106],[37.037,85.2],
    [23.7,85.2],[23.7,46.483],[13.147,46.483],[13.147,83.974]]);
  const E=put('连廊上部',37.131,[[37.037,85.2],[37.037,106],[78.824,106],[78.824,85.2]]);
  const F=put('连廊东端',32.697,[[78.824,85.2],[78.824,106],[111.2,106],[111.2,85.2]]);
  cut([46.913,19.8],[46.913,0],B,A,.635);
  cut([84.239,19.8],[84.239,0],C,B,.411);
  cut([0,83.974],[13.147,83.974],D,A,.447);
  cut([13.147,83.974],[13.147,46.483],D,A,0);
  cut([13.147,46.483],[23.7,46.483],D,A,.34);
  cut([37.037,106],[37.037,85.2],E,D,.362);
  cut([78.824,106],[78.824,85.2],F,E,.346);
 }else{
  const a=ends;
  const sw=southWest=bay(a[2],a[3],a[5],a[4]);
  const se=southEast=bay(a[9],a[10],a[8],a[7]);
  const ne=northWing=bay(a[10],a[0],a[7],a[6]);
  const NW=ne.crossing(83.87),NE=ne.crossing(49.241);
  const WA=sw.crossing(33.91),WB=sw.crossing(58.762),WC=sw.crossing(104.124);
  const EA=se.crossing(14.886),EQ=se.crossing(49.393),EB=se.crossing(71.494);
  const A=put('西侧楼梯厅',41.319,[a[0],[0,187.893],[15.48,187.893],[15.48,176.944],
      [23.52,176.944],a[6],NW[1],NW[0]]);
  const B=put('大弧角',37.129,[[0,187.893],...footprint.slice(1,footprint.length-8),...WA,
    a[5],[23.52,176.944],[15.48,176.944],[15.48,187.893]],Math.atan2(sw.s,sw.c));
  const C=put('西南翼上段',35.216,[WA[0],...WB,WA[1]],Math.atan2(sw.s,sw.c));
  const D=put('西南翼中段',31.713,[WB[0],...WC,WB[1]],Math.atan2(sw.s,sw.c));
  const E=put('西南翼端部',27.642,[WC[0],a[3],a[4],WC[1]],Math.atan2(sw.s,sw.c));
  const F=put('东南翼端部',24.231,[a[9],...EA,a[8]],Math.atan2(se.s,se.c));
  const I=put('东南翼中段',28.07,[EA[0],...EQ,EA[1]],Math.atan2(se.s,se.c));
  const H=put('东南翼上段',30.393,[EQ[0],...EB,EQ[1]],Math.atan2(se.s,se.c));
  const J=put('庭院东北角',34.488,[EB[0],a[10],...NE,a[7],EB[1]],Math.atan2(se.s,se.c));
  const K=put('横翼',37.106,[NE[0],...NW,NE[1]]);
  cut([0,187.893],[15.48,187.893],B,A,.529);
  cut([15.48,187.893],[15.48,176.944],B,A,0);
  cut([15.48,176.944],[23.52,176.944],B,A,0);
  bar(WA,B,C,0);bar(WB,C,D,.388);bar(WC,D,E,.622);
  bar(EA,F,I,.635);bar(EQ,I,H,.588);bar(EB,H,J,.623);bar(NE,J,K,.346);bar(NW,K,A,.641);
 }
 function surface(x,z){
  return decks.find(q=>includes([x,z],q.points))?.y
 }
 return {decks,steps,surface,southWest,southEast,northWing};
}
