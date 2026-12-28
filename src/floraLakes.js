// Heart Lake and Reading Lake. The 202204 panoramas 594, 595, 543 show
// open grassy banks with taller vegetation above. Keep the tree positions
// from the site model in the transition and beyond the ridge footpaths.
const heart=[[-2.087,-411.735],[5.541,-428.06],[9.54,-448.316],
 [15.029,-464.685],[26.42,-476.535],[42.405,-488.341],[71.066,-508.187]];
const foot=[...heart].reverse();
const path=[[81.633,-468.893],[74.396,-465.637],[68.259,-461.695],
 [61.988,-456.135],[54.206,-446.09],[49.909,-440.73],[43.906,-436.599],
 [41.727,-435.104],[40.359,-432.523],[39.331,-427.982],[38.314,-424.383],
 [36.946,-420.717],[35.445,-417.328],[34.356,-414.072],[34.017,-411.292],
 [33.533,-405.589],[32.104,-399.819]];
const toe=[[47.226,-374.125],[62.944,-376.927],[76.36,-374.169],[89.045,-367.546],
 [94.391,-362.252],[105.524,-365.852],[117.254,-363.526],[126.074,-359.317],
 [132.91,-355.242],[143.879,-354.998],[162.023,-364.445],[165.58,-369.927]];
const north=[[54.206,-446.09],[74.9,-442.612],[85.046,-434.062],
 [99.109,-422.81],[122.137,-416.597],[141.278,-413.873],[159.155,-416.985]];
function between(p,k,a){
 let j=1;
 while(j+1<p.length&&p[j][a]<k)j++;
 const u=p[j-1],v=p[j];
 const f=Math.min(1,Math.max(0,(k-u[a])/(v[a]-u[a])));
 return u[1-a]+(v[1-a]-u[1-a])*f
}
function bank(x,z){
 let dist=1e6;
 for(let i=1;i<heart.length;i++){
   const a=heart[i-1],b=heart[i],dx=b[0]-a[0],dz=b[1]-a[1],u=x-a[0],v=z-a[1];
   const f=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz)));
   dist=Math.min(dist,(u-f*dx)**2+(v-f*dz)**2)
 }
 return Math.sqrt(dist)
}
// Low spreading crowns just below the Heart Lake ridge. 595 eastward
// view and 594 locate their footings approximately. The actual grass grade
// supplies y and moves both the trunk and its collision body together.
export const slopeOrchard=[
 [18.433,-432.592,595,2,6.954,1.541],
 [21.488,-441.222,595,1,7.883,1.257],
 [24.437,-451.06,595,2,6.826,1.302]
];
export function lakeside(x,z,t,h,w){
 if(x>=18&&x<25&&z> -452&&z< -432&&slopeOrchard.some(p=>p[0]===x&&p[1]===z))return;
 if(x< -2.1||x>164||z> -350||z< -491||t===4||t===5)return;
 const phase=Math.sin(x*1.818+z*4.22),curve=Math.sin(x*.191-z*.084);
 if(z< -409.3&&x<between(path,z,1)-.8&&x>between(foot,z,1)){
   const f=bank(x,z),edge=16.65+1.217*Math.cos(z*.116+x*.063)+1.316*Math.sin(z*.176);
   if(f<edge&&h>4.8)return [x,z,595,-1];
   if(f<edge+14&&h>7.22){
     const growth=Math.min(1,(f-edge)/14);
     const size=Math.min(h,5.73+growth*4.9+phase*.83+curve*.63);
     return [x,z,595,t,size,w*1.081]
   }
 }
 if(x>54&&x<160&&z< -351&&z>between(north,x,0)+1.72){
    const d=between(toe,x,0)-z;
    if(d< -1.8&&d> -5.2&&h<4.57)
        return [x,z,543,10,h*(.883+.117*curve),w*.844];
    if(d<0||h<4.95)return;
    const clear=20.3+curve*1.675+phase*1.883;
    if(d<clear)return [x,z,543,-1];
    const blend=Math.max(0,Math.min(1,(d-clear-7.67)/16));
    const size=Math.min(h,6.47+phase*1.218+curve*.413+5.7*blend);
    if(size<h)return [x,z,543,t,size,w*(1.27-.24*blend)]
 }
}
