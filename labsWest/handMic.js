// Handheld microphone seen in the university's oblique lecture photograph.
// One lathed mesh for the ribbed grille, collar, barrel and silver trim.
export function handMic(T,speaker,scope){
 const dark=0x13171e,band=0x9297a1,grille=0x323640;
 const profile=[[0,-.136,dark],[.015,-.136,dark],[.017,-.133,band],[.017,-.127,band],
   [.017,-.126,dark],[.019,.067,dark],[.021,.072,band],[.021,.077,band],[.022,.079,dark],
   [.026,.088,grille],[.027,.096,grille],[.028,.099,dark],[.027,.101,dark],
   [.026,.111,grille],[.021,.122,grille],[.012,.128,grille],[0,.129,grille]];
 const geo=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),20);
 const colors=[],tint=new T.Color();
 for(let i=0;i<geo.attributes.position.count;i++)tint.set(profile[i%profile.length][2]).toArray(colors,i*3);
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const material=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.61});
 const mic=new T.Mesh(geo,material);mic.receiveShadow=true;mic.name='讲者 · 手持话筒';
 // personRenderer copies the same world transform used to draw the actor.
 // Undo the enclosing building transform once and retain its room visibility.
 scope.updateWorldMatrix(true,false);
 const anchor=new T.Group(),pose=new T.Group();
 anchor.matrixAutoUpdate=pose.matrixAutoUpdate=false;
 anchor.matrix.copy(scope.matrixWorld).invert();scope.add(anchor);anchor.add(pose);pose.add(mic);
 pose.visible=false;speaker.child=pose;
 const left={p:new T.Vector3(),dir:new T.Vector3(),amount:1,grip:.089};
 const right={p:new T.Vector3(),dir:new T.Vector3(.90,.016,.429).normalize(),length:.078,amount:1,grip:.978};
 // The right hand shares the grip basis used for bicycle handlebars.
 // Place the handle through the closed palm, along the actual finger curl.
 const up=new T.Vector3(0,1,0),axis=new T.Vector3();
 const handle=new T.Vector3(.265,.302,.552).normalize();
 const side=new T.Vector3(-.471,-.538,.793).cross(handle).normalize();
 const grip=new T.Vector3().crossVectors(handle,side).multiplyScalar(.079)
  .addScaledVector(side,-.039).addScaledVector(handle,.023);
 speaker.hands=[left,right];
 speaker.attach=(a,rig)=>{
   const wrist=rig[10];
   mic.position.copy(grip).applyQuaternion(wrist.q).add(wrist.p);
   mic.quaternion.setFromUnitVectors(up,axis.copy(handle).applyQuaternion(wrist.q))
 };
 return {material,present(a,t){
   const glance=a.head,wave=a.gesture;
   right.p.set(-.026+.082*Math.sin(glance),1.394+.007*Math.sin(t*1.71),.395+.009*Math.cos(t*.848));
   left.p.set(.109+.136*wave,1.137+.251*wave+.024*Math.cos(.83*t),.293+.164*wave);
   left.dir.set(-.696+.791*wave,-.037+.203*wave,.689).normalize();
   left.grip=.21-.136*wave
 }}
}
