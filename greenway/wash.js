// Section through a slip-cast basin. Both rings of the lip and the outlet
// are above the stone slab. The axis of the tap crosses that outlet.
export function handbasin(k,h){
 const {T}=k,{p}=h,u=4.332,z=2.205;
 const shape=[
    [.049,.857],[.253,.857],[.291,.862],[.317,.875],[.337,.891],[.348,.919],[.35,.931],
    [.346,.939],[.331,.941],[.322,.938],[.313,.923],[.3,.915],[.266,.904],[.203,.887],
    [.122,.877],[.055,.873],[.038,.871],[.034,.868],[.031,.858]
 ].map(([x,y])=>new T.Vector2(x,y));
 const g=new T.LatheGeometry(shape,72),m=new T.Mesh(g,k.mat.pearl),col=new T.Color(0xece8df);
 const c=new Float32Array(g.attributes.position.count*3);for(let j=0;j<c.length;j+=3)col.toArray(c,j);
 g.setAttribute('color',new T.BufferAttribute(c,3));
 const center=p(u,z);m.position.fromArray(center);m.rotation.y=h.f.a;m.scale.z=.592;
 m.name='椭圆陶瓷面盆';m.castShadow=m.receiveShadow=true;k.group.add(m);
 k.animate((_dt,_t,x,y,w)=>{m.visible=(x-center[0])**2+(y-center[1])**2+(w-center[2])**2<52**2});
 const disc=(id,x,v,y,r,L,color)=>k.shape(id,'cyl1_20',p(x,v,y),[r,L,r],color);
 const chrome=0xc6c9c4;
 disc('joints',u,z,.861,.031,.011,0x394143);
 disc('tapMetal',u,z,.87,.017,.011,chrome);
 disc('tapMetal',u,1.970,.861,.037,.014,chrome);
 disc('tapMetal',u,1.970,.969,.025,.218,chrome);
 disc('tapMetal',u,1.970,1.085,.026,.018,chrome);
 k.beam('tapMetal',p(u,1.970,1.063),p(u,z,1.063),.018,chrome,1,20);
 disc('tapMetal',u,z,1.054,.018,.029,chrome);
 disc('joints',u,z,1.038,.014,.003,0x525155);
 k.beam('tapMetal',p(u,1.969,1.092),p(u,2.051,1.108),.009,chrome,1.41,16);
 disc('paint',u,2.026,1.114,.004,.003,0x3b7cb2)
}
