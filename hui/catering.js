// The rear staff lane is slightly raised behind the 1043 mm high public
// counter. Keep a clear serving slot through the food warmers at every bay.
export function serveBay(f,x,i,label){
 const {k,b,a,p,pt,sign}=f;
 const u=x-.727,v=-4.339,y=b+.115,fy=k.ground+y;
 const box=(dx,h,dz,w,height,d,c,m='hatch',hit=false)=>f.ctr(u+dx,y+h,v+dz,w,height,d,c,m,0,false,hit);
 box(0,.9135,.044,.533,.029,1.365,0xc2c3bd);
 for(const side of [-1,1]){
  box(side*.264,.931,.043,.01,.012,1.362,0xc3cbd0,'steel');
  box(side*.236,.9289,.069,.0017,.0016,1.321,0x6f767a);
 }
 box(0,.942,.715,.511,.033,.019,0x9d9f9b,'alum',true);
 k.colliders.push({center:pt(u,fy+.9135,v+.044),size:[.533,.029,1.365],yaw:a,friction:.161,restitution:.002});
 for(const [A,X]of [[x-2.046,u-.282],[u+.282,x+2.046]]){
  const t=(A+X)*.5;
  f.ctr(t,b+1.111,-4.786,X-A,.128,.551,0xb9bfbc,'hatch');
  f.ctr(t,b+1.146,-4.706,X-A,.056,.514,0xe3ded0,'hatch');
  k.solidBox(p(t,-4.222),b+1.0295,X-A,.027,.843,a);
 }
 const [dish,meal]=[[8,'肠粉'],[0,'海南鸡饭'],[5,'铁板牛肉饭'],[3,'时蔬饭'],[9,'鲜汤米粉']][i];
 const [cx,cz]=p(u,v-1.029);
 const cook={x:cx,y:fy,z:cz,yaw:a,role:'cook',type:[2,1,0,5,4][i],desk:.929};
 (k.foodStaff??=[]).push(cook);
 (k.foodOrders??=[]).push({
  dish,label,meal,yaw:a,cook,base:pt(u,fy,v),serving:pt(u,fy+.928,v+.433),
  target:pt(u,fy+1.117,v+.635),queue:p(u,v+1.798)
 });
 f.ctr(u,b+1.739,-4.246,.863,.145,.027,0xf7e9d1,'food');
 const width=.044*meal.length+.023;
 sign(u-width,-4.222,u+width,-4.222,b+1.744,.093,meal,'#7a3216');
}
export function staffLane(f){
 const {k,b}=f;
 f.ctr(-2.212,b+.055,-5.479,21.408,.12,1.631,0x686b68,'rubber',0,false,true);
 for(let j=0;j<21;j++)f.ctr(-2.212,b+.118,-6.221+j*.076,21.406,.006,.022,0x555755,'rubber');
}

