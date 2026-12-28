// Brushed tubes, stand-offs and rebated pivot plates on the frameless
// leaves. One instanced draw per moving leaf, including the fasteners.
export function glassPulls(T,pivot,geometry,material,sign,w,h,style,add){
 const tall=style==='hy'||style==='ly',low=tall?.417:.632,
       high=tall?Math.min(h-.392,2.039):1.479,
       u=sign*(w-(tall?.146:.116)),radius=tall?.0195:.016,
       stand=tall?.082:.071;
 const parts=[];
 const metal='#dee0dc',base='#949b9c',shine='#faf2da',rubber='#282d30';
 const pin=(x,y,z,r,l,col,rx=0,rz=0)=>parts.push([x,y,z,r,l,col,rx,rz]);
 for(const s of [-1,1]){
   pin(u,(low+high)*.5,s*stand,radius,high-low,metal);
   for(const f of [-1,1]){
     const y=f<0?low:high,ys=y-f*(tall?.184:.109);
     pin(u,y-f*.004,s*stand,radius+.0003,.003,base);
     pin(u,y-f*.001,s*stand,radius-.001,.002,shine);
     pin(u,ys,s*(stand/2+.009),.012,stand-.013,metal,Math.PI/2);
     if(s===1)pin(u,ys,0,.0085,.033,base,Math.PI/2);
     pin(u,ys,s*.014,.028,.004,rubber,Math.PI/2);
     pin(u,ys,s*.019,.026,.007,base,Math.PI/2);
     pin(u,ys,s*.023,.021,.003,metal,Math.PI/2);
     pin(u,ys,s*(stand-.016),.015,.009,base,Math.PI/2);
   }
 }
 for(const k of [-1,1]){
  const yy=k>0?h-.054:.055;
  add(.098*sign,yy,0,.193,.079,.047);
  pin(sign*.023,yy,0,.018,.106,base);
  for(const s of [-1,1]){
    for(const x of [.044,.152]){
     pin(x*sign,yy,s*.025,.0075,.006,metal,Math.PI/2);
     pin(x*sign,yy,s*.029,.0033,.004,rubber,Math.PI/2);
    }
  }
 }
 const g=new T.InstancedMesh(geometry,material,parts.length);
 const matrix=new T.Matrix4(),scl=new T.Vector3(),pos=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),color=new T.Color();
 parts.forEach(([x,y,z,r,l,col,rx,rz],j)=>{
  matrix.compose(pos.set(x,y,z),q.setFromEuler(e.set(rx,0,rz)),scl.set(r,l,r));
  g.setMatrixAt(j,matrix);g.setColorAt(j,color.set(col));
 });
 g.name='玻璃门 · 对拉把手和门夹';g.receiveShadow=true;
 pivot.add(g);
}

export function brushedMetal(T,materials,lightMaterial){
 const steel=new T.MeshStandardMaterial({name:'双拉手 · 拉丝钢',color:0xd0d8d6,metalness:.856,roughness:.258});
 lightMaterial(steel,'latch',.088,.128);
 // Mill marks run around the tube. Fade out detail below two pixels.
 const shader=steel.onBeforeCompile,cache=steel.customProgramCacheKey;
 steel.onBeforeCompile=(s,r)=>{
   shader(s,r);
   s.vertexShader='varying vec2 pullUV;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     pullUV=uv;
     #ifdef USE_INSTANCING
       pullUV.y*=length(instanceMatrix[1].xyz);
     #endif
   `);
   s.fragmentShader='varying vec2 pullUV;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     float lathe=pullUV.y+.00037*sin(pullUV.x*9.31);
     float grain=(sin(lathe*2587.4)+.49*sin(lathe*3578.1))*(1.-smoothstep(.00042,.00109,fwidth(lathe)));
     float tooth=.011*sin(lathe*573.54+sin(pullUV.x*35.))*(1.-smoothstep(.0014,.005,fwidth(lathe)));
     float oils=.5+.5*cos(6.28318*pullUV.x+sin(lathe*11.146));
     normal=normalize(normal+mat3(viewMatrix)*vec3(0.,.027*grain+tooth,0.));
     roughnessFactor=clamp(roughnessFactor+.018*grain+tooth+.035*oils,.182,.363);
   `).replace('#include <opaque_fragment>',`
     outgoingLight*=vec3(.761,.794,.816)*(.941+grain*.057+tooth+.019*oils);
     #include <opaque_fragment>
   `);
 };
 steel.customProgramCacheKey=()=>cache()+'_pullgrain2';
 materials.add(steel);
 return steel;
}

