export const frame={x:-491.65,z:-497.222,a:8.42*Math.PI/180,name:'工学院'};
export const {x:X,z:Z,a:Turn}=frame,C=Math.cos(Turn),S=Math.sin(Turn);
export const project=(u,v)=>[X+C*u+S*v,Z-S*u+C*v];
export const inverse=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C];
export const G=.078, level=i=>i<=1?G:G+6+4.5*(i-2);
