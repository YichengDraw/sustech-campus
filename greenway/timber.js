// True metric grain on each slanted board. A separate face for the sunlit
// and shaded sides also lets the narrow fins receive indirect illumination.
export function timber(k,start,end,w,d,t,ex=null){
 const v=end.map((x,i)=>x-start[i]),length=Math.hypot(...v);
 if(length<.003)return;
 const y=v.map(q=>q/length),flat=Math.hypot(y[0],y[2]);
 const x=ex||[y[2]/flat,0,-y[0]/flat];
 const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
 const vtx=(a,u,b)=>a.map((q,i)=>q+(x[i]*u*w+z[i]*b*d)*.5);
 let p=vtx(start,-1,1),q=vtx(start,1,1),e=vtx(start,1,-1),f=vtx(start,-1,-1);
 let P=vtx(end,-1,1),Q=vtx(end,1,1),E=vtx(end,1,-1),F=vtx(end,-1,-1);
 const [su,sv]=k.mat.upright.userData.units;
 let u=.372*start[0]+.593*start[2],v0=.33*start[1]+.823*start[0];
 const face=(a,b,c,d,w,h)=>k.face('upright',a,b,c,d,t,k.uv(w/su,h/sv,u+=.33,v0+=.71));
 face(p,q,Q,P,w,length);face(e,f,F,E,w,length);
 face(q,e,E,Q,d,length);face(f,p,P,F,d,length);
 face(P,Q,E,F,w,d);face(f,e,q,p,w,d)
}
