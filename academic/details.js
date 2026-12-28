// Details measured from the built AS complex. The two banked roofs
// change the direction of their standing seams on the mitre.
import letters from './letters.json';

export function doubleLock(k,poly,H,direction,pitch,base=0x78818a){
 const i=direction,j=1-direction;
 const low=Math.min(...poly.map(q=>q[i])),high=Math.max(...poly.map(q=>q[i]));
 // Clip each lock profile at the actual ridge, edge or cut-out.
 const cap=[[-.020,.002],[-.014,.022],[-.011,.055],[.011,.055],[.014,.016],[.018,.002]];
 for(let n=Math.ceil(low/pitch);n*pitch<high;n++){
    const c=n*pitch;if(c-low<.036||high-c<.036)continue;
    const cuts=[];
    for(let index=0;index<poly.length;index++){
       const a=poly[index],b=poly[(index+1)%poly.length];
       if((a[i]>c)===(b[i]>c))continue;
       const u=(c-a[i])/(b[i]-a[i]);
       cuts.push(a[j]+u*(b[j]-a[j]))
    }
    cuts.sort((a,b)=>a-b);
    for(let m=1;m<cuts.length;m+=2){
       const a=cuts[m-1]+.045,b=cuts[m]-.045;
       if(b-a<.198)continue;
       const pt=(depth,p)=>{
         const x=i===0?c+p[0]:depth,z=i===0?depth:c+p[0];
         return [x,H(x,z)+p[1],z]
       };
       const tones=[.51,.842,1.267,.733,.518];
       for(let s=1;s<cap.length;s++){
          const l=cap[s-1],r=cap[s];
          k.face('lock',pt(a,l),pt(b,l),pt(b,r),pt(a,r),k.tint(base,tones[s-1]))
       }
    }
 }
}

export function nameplate(k,f){
 // The lettering in the completion photograph is an extruded metal sign
 // bolted to cross rails on the timber screen.
 const T=k.T,emit=k.root??k;
 const fill=0x899095,edge=0x565958,side=0x333537;
 const word=(text,c,y,width,h,d,hgap)=>{
   const a=[...text].map(v=>letters[v]);
   const sizes=a.map(parts=>{
     const rows=parts.flat(2),X=rows.map(p=>p[0]),Y=rows.map(p=>p[1]);
     return [Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y)]
   });
   const gaps=a.map((p,i)=>i>0?(hgap+(text[i]==='1'?.19:0)):0);
   const wx=(width-gaps.reduce((s,v)=>s+v,0))/sizes.reduce((s,t)=>s+t[0],0);
   const hy=h/Math.max(...sizes.map(t=>t[1]));
   let offset=c-width/2;
   for(let i=0;i<a.length;i++){
     const w=sizes[i][0]*wx;
     offset+=gaps[i];
     const center=offset+w/2;
     for(let part of a[i]){
       const rings=part.map(r=>r.map(([x,z])=>new T.Vector2(center+x*wx,y+z*hy)));
       const tri=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1));
       const p=rings.flat(),pos=(q,u)=>f.at(q.x,q.y,u);
       for(let row of tri){
          let [l,r,t]=row.map(n=>p[n]);
          const sign=(r.x-l.x)*(t.y-l.y)-(r.y-l.y)*(t.x-l.x);
          if(sign<0)[r,t]=[t,r];
          emit.face('raisedType',pos(l,d),pos(r,d),pos(t,d),pos(t,d),fill);
          emit.face('raisedType',pos(l,.004),pos(t,.004),pos(r,.004),pos(r,.004),side)
       }
       for(let ring of rings){
         for(let j=0;j<ring.length;j++){
           const l=ring[j],r=ring[(j+1)%ring.length];
           emit.face('raisedType',pos(l,.004),pos(l,d-.017),pos(r,d-.017),pos(r,.004),side);
           emit.face('raisedType',pos(l,d-.017),pos(l,d),pos(r,d),pos(r,d-.017),edge)
         }
       }
     }
     offset+=w
   }
 };
 for(let h of [15.792,14.522]){
    for(let s of [-1,1]){
       f.box('steel',9.08,h+.253*s,-.058,13.364,.069,.113,0x494849);
       for(let x=2.79;x<15.63;x+=1.718)f.box('steel',x,h+.253*s,-.108,.033,.074,.242,0x4b4847)
    }
 }
 word('ADMINISTRATION',9.084,15.792,13.261,.938,.147,.127);
 word('BUILDING1',6.563,14.522,8.272,.978,.147,.161);
 word('办公楼',13.782,14.506,3.854,1.014,.14,.292)
}

// Oblique parallax in the perforated masonry. A dark reveal is visible when
// the back of the bore no longer overlaps the opening in front.
export function brickReturns(material){
 material.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 asBrickView;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec3 asWall=normalize(inverseTransformDirection(transformedNormal,viewMatrix));
    vec3 asEye=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;
    vec3 asRight=cross(vec3(0.,1.,0.),asWall);
    asBrickView=vec3(dot(asEye,asRight),asEye.y,dot(asEye,asWall));`);
   s.fragmentShader='varying vec3 asBrickView;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 asD=-.109*asBrickView.xy/(vec2(1.528,1.04)*max(abs(asBrickView.z),.059));
    vec4 asA=texture2D(map,vMapUv),asB=texture2D(map,vMapUv+asD);
    vec2 asLarge=abs(asD);
    float asBlocked=max(smoothstep(.058,.068,asLarge.x),smoothstep(.074,.121,asLarge.y));
    float asRear=max(asB.a,asBlocked);
    vec3 asCove=vec3(.164,.17,.157)*(.844+.235*step(.0,asD.y));
    diffuseColor.rgb*=mix(asCove,asA.rgb,asA.a);
    diffuseColor.a*=max(asA.a,asRear);`)
 };
 material.customProgramCacheKey=()=> 'academic-grill-returns'
}

// The central entrance is outdoors, even though the screen and the large
// cantilever make it read as a room. Keep the fixtures on a daylight circuit.
export function atriumDaylight(k){
 k.circuit.uniforms.asNight=k.materials.night;
 k.circuit.code=k.circuit.code.replace('float scPowerAt(','float asSwitches(')+`
 uniform float asNight;
 float scPowerAt(vec3 p,vec3 n,float fixture,out vec3 reflected){
   float power=asSwitches(p,n,fixture,reflected);
   if(p.y<11.55&&p.z< -36.32&&asNight<.996){
      vec2 d=p.xz-vec2(-71.342278,-81.897208);
      vec2 a=vec2(dot(d,vec2(.7770,-.62952)),dot(d,vec2(.62952,.7770)));
      vec2 q=abs(a-vec2(39.554,41.632))-vec2(13.682,12.782);
      float inside=(1.-smoothstep(.0,1.724,max(q.x,q.y)))*(1.-smoothstep(11.03,11.544,p.y));
      power*=1.-inside*(1.-asNight)*mix(.847,.957,fixture);
   }
   return power;
 }
`
}
