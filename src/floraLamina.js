// Photographic close-up refinement. Repurpose the leaf grid and woody axis
// stored in twigs.bin instead of drawing separate hero leaves over the shot.
// A low position and its curved offset are stored for every new sample. The
// same blend and the same displaced triangles also carry the water beads.
import {T,V,clamp,smooth,signal as U} from './base.js';
const weight=(a,b,u)=>a+(b-a)*u;
const phase=i=>((Math.imul(i+117,2246822519)>>>9)&255)/255;

// A continuous bend field acts on stem, petiole, lamina and dew together.
// On ordinary shots the low-order guide remains the geometric reference.
export const twigFlexion=`
 vec3 twigSpring(vec3 q,vec4 guide,float magnification){
   float t=q.y;
   float shape=1.-abs(2.*t-1.);
   if(magnification>.000001){
     float v=guide.z;
     float gain=magnification*smoothstep(.0,.127,t);
     vec3 bend=vec3(
       .0087*sin(dot(q,vec3(7.33,10.53,-6.12))+v),
       .0056*sin(dot(q,vec3(-13.97,3.19,8.04))-.378*v),
       .0117*sin(dot(q,vec3(6.28,12.74,-3.88))+.761*v));
     q+=bend*gain;
     // The low-frequency guide has a slope discontinuity at the
     // midpoint. Here a smooth arc carries both the wood and attached
     // blades. The petioles never switch tack at the centre of a spray.
     shape=mix(shape,4.*t*(1.-t),magnification);
   }
   q.z+=guide.x*shape+.83*guide.w*q.x*t;
   q.y-=guide.y*t*t;
   return q;
 }
`;

// Match each strip in the exported branch geometry. Leaflets have two or
// three rails, rounded green shoots are separate four-rail segments.
export function lamina(g,kind){
 const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array;
 const faces=g.index.array,params=g.attributes.leafPanel.array;
 const panels=[];let vertices=0,elements=0;
 for(let i=0;i<faces.length;){
    const first=faces[i],width=faces[i+1]-first-1;
    const tag=params[first*4+2];
    const rows=width===9?6:width===3?(tag===170?4:1):width===2?6:3;
    const fine=tag===85;
    // Four stations per original longitudinal interval, twice across a
    // blade. The first and last stations at a twig joint remain shared.
    const R=rows*(fine&&kind!==3?4:fine?3:tag===0?9:1),W=width*(fine||tag===0?2:1);
    panels.push({first,width,rows,W,R,tag});
    vertices+=(W+1)*(R+1);elements+=W*R*6;i+=width*rows*6
 }
 const pos=new Float32Array(vertices*3),norm=new Int8Array(vertices*3);
 const color=new Float32Array(vertices*3),delta=new Float32Array(vertices*3);
 const uv=new Uint8Array(vertices*4),E=vertices>65535?new Uint32Array(elements):new Uint16Array(elements);
 const strips=[],segments=[];
 // A weighted combination of the original 0, 144 and 216 degree samples
 // recovers each stem centre. Link adjacent rings by this measured point.
 const centre=i=>V(
   p[3*i]*.447213595+(p[3*i+3]+p[3*i+6])*.276393202,
   p[3*i+1]*.447213595+(p[3*i+4]+p[3*i+7])*.276393202,
   p[3*i+2]*.447213595+(p[3*i+5]+p[3*i+8])*.276393202
 );
 const P=V(),N=V(),temp=V(),core=V(),east=V(),south=V(),tangent=V(),bend=V(),ab=V();
 // The canonical start of a new shoot may be anywhere along the previous
 // stem. Keep that parameter rather than snapping a petiole to a nearby tip.
 // Spatial buckets are unnecessary on the short (4–14 node) sprigs.
 function nearest(q){
    let score=1.37e-6,best;
    for(let j=segments.length-1;j>=0;j--){
       const line=segments[j];
       const t=clamp(temp.copy(q).sub(line.a).dot(line.axis)/line.l2,0,1);
       let d=temp.addScaledVector(line.axis,-t).lengthSq();
       // In twigs.bin the petiole is written immediately after each node.
       // At a fork the following internode must bind to the end of the
       // parent stem, not to the coincident start of the lateral petiole.
       if(t<.006)d+=4.31e-7;
       else if(t<.993)d+=1.53e-9;
       if(d>=score)continue;
       score=d;best={line,t};
       if(t>.994&&score<8.75e-10)break
    }
    return best;
 }
 function centerline(out,line,t){
    let u=1.-t,k=t*u;
    return out.copy(line.a).lerp(line.b,t*t*(3.-2.*t))
      .addScaledVector(line.inward,u*k).addScaledVector(line.outward,-t*k)
      .addScaledVector(line.bow,16.*k*k)
 }
 for(const panel of panels){
    const {first,tag,width}=panel;
    if(tag===0){
       const a=centre(first),b=centre(first+4),axis=b.clone().sub(a),l2=axis.lengthSq();
       if(l2<1e-11)continue;
       const r=a.distanceTo(V().fromArray(p,first*3)),len=Math.sqrt(l2);
       // A slight compound bend under the weight of the leaflets.
       const lateral=V().fromArray(p,first*3).sub(a).normalize();
       const sign=phase(first)>.5?1:-1;
       const bow=lateral.clone().multiplyScalar(len*(.003+.0046*phase(first))*sign);
       const link=nearest(a);
       let seg={a,b,axis,l2,r,len,bow,lateral,inward:axis.clone(),outward:axis.clone(),link};
       if(link&&link.t>.22&&link.t<.997){
          // The rachis can finish above the last lateral bud. Retain a
          // tapered short node there, not the original long open stub.
          const prev=link.line;
          if(!prev.knot||link.t>prev.knot.t)prev.knot={t:link.t,young:seg};
       }
       if(link){
          const prev=link.line;
          const cosine=axis.dot(prev.axis)/(len*prev.len);
          if(link.t>.988&&cosine>-.486){
            const align=axis.clone().divideScalar(len).addScaledVector(prev.axis,1/prev.len).normalize();
            seg.inward.lerp(align.clone().multiplyScalar(len),.976);
            // Keep a smooth axis through the strongest connected shoot,
            // while allowing the shorter axillary shoots to depart.
            // Distinguish the main shoot from nearby buds. Weak branches
            // depart from the parent without redirecting its tangent.
            const fav=cosine-.416*Math.abs(Math.log(r/prev.r))-.21*Math.abs(Math.log(len/prev.len));
            if(prev.fav===undefined||fav>prev.fav){
              prev.outward.copy(prev.axis).lerp(align.multiplyScalar(prev.len),.991);prev.fav=fav;prev.next=seg
            }
            seg.prev=prev
          }
       }
       panel.stem=seg;segments.push(seg)
    }else if(tag===85){
       const base=V().fromArray(p,3*first).lerp(temp.fromArray(p,3*(first+width)),.5);
       panel.link=nearest(base)
    }
 }
 // A terminal bud usually occurs shortly before the final reference
 // point of the rachis. Join that point directly to the bud and carry
 // its tangent across the fork. Carry existing ties by the same ratio.
 for(const stem of segments){
    const join=stem.knot;
    if(stem.next||!join||join.t<.35)continue;
    const q=join.young;
    const cos=stem.axis.dot(q.axis)/(stem.len*q.len);
    if(cos<-.48)continue;
    const end=join.t;
    stem.axis.multiplyScalar(end);
    stem.b.copy(stem.a).add(stem.axis);
    stem.len*=end;
    stem.inward.multiplyScalar(end);
    stem.bow.multiplyScalar(end);
    const D=stem.axis.clone().divideScalar(stem.len).addScaledVector(q.axis,1/q.len).normalize();
    q.inward.copy(D).multiplyScalar(q.len);
    stem.outward.copy(D).multiplyScalar(stem.len);
    stem.next=q;q.prev=stem;
    for(const branch of segments)if(branch.link?.line===stem)branch.link.t/=end;
    for(const blade of panels)if(blade.link?.line===stem)blade.link.t=Math.min(1,blade.link.t/end)
 }
 // A mid-stem leaf was tied to the straight coarse axis. Transfer that tie
 // to the cubic axis before skinning, including the entire child shoot.
 for(const stem of segments)if(stem.link){
    const {line,t}=stem.link;
    const shift=centerline(core,line,t).sub(stem.a);
    stem.a.add(shift);stem.b.add(shift)
 }
 let off=0,ei=0;
 const low=(u,v,w,h,first)=>{
    const col=Math.min(w-1,Math.floor(u)),row=Math.min(h-1,Math.floor(v)),nx=first+row*(w+1)+col;
    const s=u-col,t=v-row;
    const i=nx,j=t>=s?nx+w+1:nx+1,k=nx+w+2;
    const A=1.-Math.max(s,t),B=Math.abs(t-s),C=Math.min(s,t);
    for(let a=0;a<3;a++){
       const o=off*3+a;
       pos[o]=p[3*i+a]*A+p[3*j+a]*B+p[3*k+a]*C;
       norm[o]=Math.round(n[3*i+a]*A+n[3*j+a]*B+n[3*k+a]*C);
       color[o]=c[3*i+a]*A+c[3*j+a]*B+c[3*k+a]*C
    }
    for(let a=0;a<4;a++)uv[4*off+a]=Math.round(params[4*i+a]*A+params[4*j+a]*B+params[4*k+a]*C)
 };

 // Recover the continuous parametric model from the original six rail
 // pairs. The compact mesh stores 0,2,4,6,7,9,11 of the original stations.
 // Midlines are a line plus a sinusoid and a vertical quadratic. The
 // transverse vectors are constant plus a small cosine twist.
 const root=V(),tip=V(),arc=V(),axis=V(),span=V(),turn=V(),fold=V(),mid=V(),wing=V();
 const lf=V(),rt=V(),dihedral=V();
 const profile=(t)=>.008+Math.pow(Math.max(0,Math.sin(Math.PI*t)),kind===7?.57:.687);
 const bias=kind===0?-.196:.25;
 function midline(out,index,width){
    if(width===2)return out.fromArray(p,3*(index+1));
    return out.fromArray(p,3*index).lerp(temp.fromArray(p,3*(index+1)),.5)
 }
 function gridT(v,rows){return Math.round(11*v/rows)/11}
 function shape(panel,seed){
    const {first,width,rows}=panel;
    midline(root,first,width);midline(tip,first+rows*(width+1),width);
    axis.copy(tip).sub(root);
    arc.setScalar(0);span.setScalar(0);turn.setScalar(0);fold.setScalar(0);
    let a=0,b=0,d=0,u=0,v=0,w=0,sa=0,sb=0;
    for(let j=1;j<rows;j++){
       const t=gridT(j,rows),k=first+j*(width+1);
       const s=Math.sin(Math.PI*t),h=t*(1.-t);
       midline(mid,k,width).sub(root).addScaledVector(axis,-t);
       a+=s*s;b+=s*h;d+=h*h;sa+=s*mid.y;sb+=h*mid.y;
       arc.addScaledVector(mid,s);
       const f=profile(t)*(1.+(t-.5)*bias),r=f*Math.cos(7.4*t);
       u+=f*f;v+=f*r;w+=r*r;
       lf.fromArray(p,k*3);rt.fromArray(p,(k+width)*3);
       wing.copy(rt).sub(lf).multiplyScalar(.5);
       span.addScaledVector(wing,f);turn.addScaledVector(wing,r);
       if(width===2)fold.addScaledVector(lf.lerp(rt,.5).sub(mid.fromArray(p,(k+1)*3)),f)
    }
    arc.divideScalar(a);
    let bow=0;
    if(a*d-b*b>1e-7){
       arc.y=(d*sa-b*sb)/(a*d-b*b);bow=(a*sb-b*sa)/(a*d-b*b)
    }
    temp.copy(span);
    const det=Math.max(1e-6,u*w-v*v);
    span.multiplyScalar(w/det).addScaledVector(turn,-v/det);
    turn.multiplyScalar(u/det).addScaledVector(temp,-v/det);
    fold.divideScalar(u);
    dihedral.copy(turn).normalize().multiplyScalar(span.length());
    if(dihedral.dot(fold)<0)dihedral.negate();
    // Correct the 1–2 mm separation where the recovered woody stem bows.
    if(panel.link)centerline(root,panel.link.line,panel.link.t);
    const length=axis.length();
    // Temper the tightest folds on the leaf base and apical drip tip.
    arc.clampLength(0,.181*length);
    fold.clampLength(0,.341*span.length());
    return clamp(bow,-.227*length,.271*length)
 }
 for(const panel of panels){
    const {tag,first,width,rows,W,R,stem}=panel;
    const start=off,seed=phase(first);
    const palm=kind===6;
    const bow=tag===85?shape(panel,seed):0;
    if(tag===85)strips.push({start,W,R,width,rows});
    if(stem)ab.fromArray(p,3*(first+1)).sub(temp.fromArray(p,3*first));
    let tLeaf=0,depth=0;
    for(let j=0;j<=R;j++){
       const t=j/R,v=t*rows;
       if(tag===85){
          const cell=Math.min(rows-1,Math.floor(v));
          tLeaf=weight(gridT(cell,rows),gridT(cell+1,rows),v-cell);
          const a=tLeaf,curve=Math.sin(Math.PI*a);
          mid.copy(root).addScaledVector(axis,a).addScaledVector(arc,curve);
          mid.y+=bow*a*(1-a);
          // Green petiole at the attachment, asymmetric broad shoulder
          // and gradual narrowing to the apical drip tip.
          const petiole=palm?.064+.026*seed:.039+.026*seed;
          const b=Math.max(0.,(a-petiole)/(1.-petiole));
          let power=palm?.549+.109*seed:kind===0?.701+.067*seed:.68;
          const shoulder=Math.pow(Math.max(0,Math.sin(Math.PI*b)),power);
          const tipTaper=1.-(palm?.218:.234)*smooth(.65,.96,b);
          const bendTip=smooth(.872,.999,b);
          mid.addScaledVector(dihedral,-(.052+.113*seed)*bendTip);
          mid.addScaledVector(span,.088*Math.sin(37.2*seed)*bendTip);
          const strength=(palm?1.081:kind===0?.947:1.)*(1.+bias*(b-.5));
          depth=.027*(1.-a)+.002+strength*shoulder*tipTaper;
          wing.copy(span).addScaledVector(turn,.924*Math.cos(7.4*a));
       }else if(stem){
          centerline(core,stem,t);
          tangent.copy(stem.axis).multiplyScalar(6*t-6*t*t)
            .addScaledVector(stem.inward,3*t*t-4*t+1).addScaledVector(stem.outward,3*t*t-2*t)
            .addScaledVector(stem.bow,32.*t*(1.-t)*(1.-2.*t)).normalize();
          // Carry the circular seam around changes in growth direction.
          // The terminal axes of two fused segments now share one ring.
          const joined=stem.prev?.next===stem;
          if(j===0)east.copy(joined?stem.prev.seam:stem.lateral);
          east.addScaledVector(tangent,-east.dot(tangent)).normalize();
          south.crossVectors(tangent,east).normalize();
          if(j===0)stem.flip=joined?stem.prev.flip:south.dot(ab)<0;
          if(stem.flip)south.negate();
          if(j===R){
             stem.seam=east.clone();stem.tipRing=off
          }
       }
       for(let i=0;i<=W;i++){
          low(i*width/W,v,width,rows,first);
          if(tag===85){
             const u=2*i/W-1,r=Math.abs(u),a=tLeaf;
             const tooth=.009*Math.sin(24.4*a+seed*7.)+.007*Math.sin(41.7*a+u);
             const rim=(1.+tooth)*(1.+.059*u*Math.sin(9.1*a+seed*7.));
             P.copy(mid).addScaledVector(wing,u*depth*rim)
               .addScaledVector(fold,depth*r*(.512+.488*r))
               .addScaledVector(dihedral,depth*(.191*r*(1.-r)+.072*r*r*Math.sin(16.47*a+seed*8.)+.019*(1.-r)));
             P.sub(temp.fromArray(pos,3*off)).toArray(delta,off*3)
          }else if(stem){
             // Correctly round the three original sections. Use the same
             // centre at connected ends and taper toward the terminal bud.
             const phi=Math.PI*2.*i/W;
             const r0=stem.prev?.717*stem.r+.283*stem.prev.r*.705:stem.r*1.044;
             const r1=stem.next?.717*stem.next.r+.283*stem.r*.705:stem.r*(.473-.447*smooth(.818,1.,t));
             // The previous and next section meet in one swollen node.
             // Fade the longitudinal grain near both rings, but keep a
             // slightly asymmetric collar below the bud.
             const groove=t*(1.-t);
             const scar=.091*Math.exp(-89.*t*t)+.091*Math.exp(-137.*(1.-t)*(1.-t))
               +.114*groove*Math.sin(4.37*t+5.7*seed);
             const radius=weight(r0,r1,t)*(1.+scar);
             N.copy(east).multiplyScalar(Math.cos(phi)).addScaledVector(south,Math.sin(phi));
             P.copy(core).addScaledVector(N,radius).sub(temp.fromArray(pos,3*off));
             P.toArray(delta,3*off);
             N.multiplyScalar(127).round().toArray(norm,3*off);
             if(j===0&&stem.prev?.next===stem&&stem.prev.tipRing!==undefined){
               // The low-resolution mesh has independently tapered ends.
               // Join their refined forms at a common ring, even through
               // an acute bend seen against the solar disc.
               const right=3*off,left=3*(stem.prev.tipRing+i);
               for(let q=0;q<3;q++){
                 delta[right+q]=pos[left+q]+delta[left+q]-pos[right+q];
                 norm[right+q]=norm[left+q];
               }
             }
          }
          if(i&&j){
             const a=off-W-2,b=off-1;
             E[ei++]=a;E[ei++]=b;E[ei++]=off;E[ei++]=off;E[ei++]=a+1;E[ei++]=a
          }
          off++
       }
    }
 }
 const h=new T.BufferGeometry();
 h.setAttribute('position',new T.BufferAttribute(pos,3));h.setAttribute('normal',new T.BufferAttribute(norm,3,true));
 h.setAttribute('color',new T.BufferAttribute(color,3));h.setAttribute('closeShape',new T.BufferAttribute(delta,3));
 h.setAttribute('leafPanel',new T.BufferAttribute(uv,4,true));
 h.setIndex(new T.BufferAttribute(E,1));
 h.userData.strips=strips;return h;
}


// Raised main veins, oblique secondary veins and a net of transverse
// capillaries. Scale references: CUHK P4280625 (palmate leaflets) and
// University of Florida IFAS ST364 (Litchi). The two types have different
// shoulders, surface gloss, vein counts and margins.
const stain=`
 float leafThin=0.,leafRib=0.,leafSkin=0.,leafBlade=0.,leafAge=0.,leafPigment=1.;
 if(tissueKind<.5){
    // Narrow longitudinal ridges; at a leaf socket the epidermis gives
    // way to a darker lenticel collar with amber specks in the soft wood.
    float u=botanicalUV.x,y=botanicalUV.y;
    float phase=botanicalUV.w*31.417;
    float fib=sin(25.13274*u+.461*sin(7.56*y+phase))+.461*sin(75.39822*u-2.811*y+phase);
    float speckle=sin(43.9823*u+13.29*y-phase)*sin(25.13274*u+111.87*y);
    float detail=leafMark.x*(1.-smoothstep(.038,.177,warpWidth.x+warpWidth.y));
    float scar=exp(-166.*(y-.087)*(y-.087))+.284*exp(-220.*(1.-y)*(1.-y));
    float fleck=smoothstep(.69,.927,speckle);
    vec3 timber=diffuseColor.rgb*vec3(1.218,1.076,.983);
    timber*=1.+.127*fib+.064*speckle-.216*scar+.157*fleck;
    timber+=vec3(.048,.031,.009)*fleck;
    diffuseColor.rgb=mix(diffuseColor.rgb,timber,detail);
 }else if(tissueKind<1.5){
    float growth=leafMark.x;
    float palm=step(5.5,leafMark.y);
    float kindSeed=fract(botanicalUV.w*39.417+leafMark.z);
    vec2 uvSt=leafST;
    float margin=abs(uvSt.x);
    float stem=uvSt.y;
    float seen=growth*(1.-smoothstep(.015,.098,.55*warpWidth.x+warpWidth.y));
    float side=max(.0,sign(uvSt.x));
    float pathID=fract(kindSeed*8.639+.179*leafMark.z+side*.598);
    float curl=1.-abs(1.-2.*stem);
    float wetline=uvSt.x+.0154*sin(12.71*stem+kindSeed*23.)*curl;
    float rx=abs(wetline);
    float frequency=8.07+floor(.997+kindSeed*3.731)+.55*(1.-palm);
    float phase=stem-.213*pow(rx+.0001,1.137)+.017*sin(14.*stem+pathID*4.82);
    phase+=.041*rx*rx*(.4+sin(27.*stem+kindSeed*4.3));
    float tangent=phase*frequency+.113+pathID*.519;
    float arc=fract(tangent+.5)-.5;
    float rootWidth=mix(.037,.011,stem);
    float core=1.-smoothstep(.0,rootWidth+.426*warpWidth.x,rx);
    float aside=(1.-smoothstep(.008,.053+.761*warpWidth.y*frequency,abs(arc)));
    aside*=(1.-smoothstep(.47,1.03,rx))*smoothstep(.014,.119,stem)*(1.-smoothstep(.871,1.,stem));
    float net=rx*(5.07+pathID*3.1)+1.57*arc+.168*sin(9.4*tangent+6.*rx+kindSeed*5.);
    float link=(1.-smoothstep(.017,.12,abs(fract(.5+net)-.5)));
    link*=smoothstep(.036,.136,abs(arc))*(1.-smoothstep(.379,.491,abs(arc)));
    float lateral=1.-smoothstep(.009,.111,abs(fract(tangent*3.419+.41*net+.52)-.5));
    lateral*=.74+.26*sin(9.6*net);
    float speck=sin(151.471*wetline+141.677*stem)*sin(83.71*wetline-51.73*stem);
    float thinMargin=smoothstep(.842,1.,margin);
    float ridge=sin(7.814*stem+pathID*3.41)+.267*sin(23.117*stem+pathID);
    float petiole=1.-smoothstep(.041,.139,stem);
    float mid=1.-smoothstep(.099,.838,rx);
    float saw=fract(38.77*stem+.197*sin(71.*stem+kindSeed*7.41)+pathID);
    float tooth=mix(.196,.819,palm)*.041*(1.-smoothstep(.016,.069,warpWidth.y));
    float edge=1.-margin-seen*tooth*(1.-saw)*(.49+.461*sqrt(max(.0,curl)));
    // Small bite marks at scattered margins plus a pale desiccated rim.
    float damage=fract(kindSeed*18.727+.378*side);
    float along=fract(leafMark.z*3.31+botanicalUV.w*9.817);
    vec2 tear=vec2(margin-.997,(stem-(.171+.545*along))*3.16);
    float bite=length(tear)-(.086+.131*pathID)*smoothstep(.855,.905,damage);
    bite+=.012*sin(127.*stem+11.*margin);
    if(damage>.854)edge=min(edge,bite+1.-seen);
    vec2 puncture=vec2(margin-(.467+.23*kindSeed),(stem-.168-.578*along)*2.83);
    float mark=length(puncture)-(.051+.024*pathID)*smoothstep(.903,.967,pathID);
    mark+=.003*sin(213.*stem+.81*margin);
    if(pathID>.903&&growth>.01)edge=min(edge,mark+1.-seen);
    if(edge<.0)discard;
    float scab=(1.-smoothstep(.0,.037,edge))*step(.0,edge)*(.38+.62*pathID);
    float seal=(1.-smoothstep(.007,.071,edge))*step(.0,edge);
    float age=.504+.346*sin(kindSeed*41.+leafMark.y*.741)+.137*sin(stem*4.39+kindSeed*.93);
    vec3 living=diffuseColor.rgb;
    living*=mix(vec3(1.172,1.374,.733),vec3(1.231,1.186,.819),age);
    living*=1.+.109*ridge*margin+.048*speck+.074*link+.051*lateral+.131*aside-.087*thinMargin;
    living+=vec3(.041,.033,.012)*(core*.815+aside*.337+link*.133+lateral*.101);
    living=mix(living,vec3(.281,.206,.047),seal*(.176+.154*age));
    living=mix(living,vec3(.188,.099,.021),scab*.343);
    // Pigment has a lighter, slightly yellower strip in new growth.
    float edgeGlow=smoothstep(.586,.993,rx);
    float freckles=sin(stem*73.+wetline*21.)*sin(wetline*6.489-stem*49.37);
    living*=1.+.034*freckles+.026*mid+.022*lateral;
    living=mix(living,vec3(.113,.184,.052),petiole*.41);
    living+=vec3(.019,.018,.001)*edgeGlow*(.314+.64*age);
    diffuseColor.rgb=mix(diffuseColor.rgb,living,seen);
    leafThin=seen*(1.-.314*aside-.413*core+.143*thinMargin+.092*link);
    leafRib=seen*(aside+.44*link+core);
    leafSkin=seen*(1.-.571*palm);
    leafBlade=seen;leafAge=age;
    // Transmittance varies along each lamina as its cells and the waxy
    // cuticle mature. Smoother longitudinal mottling bridges the fine veins.
    float chlorophyll=.69+.29*sin(kindSeed*9.15+1.9*stem)+.061*ridge;
    chlorophyll*=.939+.146*smoothstep(.213,.796,stem);
    float growthCloud=sin(3.49*wetline+5.667*stem+3.62*phase)
                     +.371*sin(9.956*stem-10.33*rx+kindSeed*113.);
    leafPigment=clamp(1.099-.501*chlorophyll+.105*growthCloud+.049*speck,.341,1.139);
    taperGradient+=seen*vec2(
        .121*wetline+.077*sin(9.47*rx+5.27*stem+pathID*4.3)+sign(wetline)*core*.169+.045*link,
        -.073*ridge+.128*sign(arc)*aside+.034*speck);
 }
`;
export function leafLens(s){
 s.uniforms.laminaSky=U.sky;s.uniforms.laminaCloud=U.cloud;
 s.fragmentShader='uniform float laminaSky,laminaCloud; varying vec3 leafMark;\n'+s.fragmentShader
   .replace('#include <alphamap_fragment>',stain+'\n #include <alphamap_fragment>')
   .replace('normal=normalize(normal+signJ',`
      // Correct a folded vertex normal at extreme view angles with the
      // local view-space face. Preserve the normal-map rib response.
      vec3 rayLeaf=normalize(vViewPosition);
      vec3 directLeaf=normalize(cross(dx,dy)+vec3(0.,0.,1e-13));
      directLeaf*=dot(directLeaf,rayLeaf)<0.?-1.:1.;
      vec3 softLeaf=normal*(dot(normal,directLeaf)<0.?-1.:1.);
      normal=normalize(mix(normal,mix(softLeaf,directLeaf,.417),leafBlade));
      normal=normalize(normal+signJ`)
   .replace('roughnessFactor*=1.-wetScale;',`roughnessFactor*=1.-wetScale;
     roughnessFactor=max(.295,roughnessFactor*(1.-.132*leafSkin)+leafRib*.032);
   `)
   .replace('reflectedLight.directDiffuse+=collimated*thin;',`
      float sheen=pow(backlit,6.);
      // Daylight transmission uses the shadowed solar beam plus a narrow
      // lobe of incident sky. The latter weakens with haze and twilight.
      // Veins, dry margins and the petiole have a larger optical thickness.
      float incidence=mix(transmitted,abs(face),sheen*.658);
      float cloud=1.-.883*laminaCloud;
      vec3 spectrum=mix(vec3(.127,.15,.021),vec3(.061,.109,.021),leafAge);
      vec3 young=spectrum+min(vec3(.164,.271,.244),material.diffuseColor)*vec3(.936,1.093,.316);
      float spread=leafThin*leafPigment*(.117+.798*incidence+.239*graze)*(.122+.897*sheen);
      vec3 source=collimated;
      #if NUM_DIR_LIGHTS > 0
        vec3 skyHalo=directionalLights[0].color;
        source+=max(vec3(.0),skyHalo-collimated)*(.128*sheen*cloud);
      #endif
      reflectedLight.directDiffuse+=collimated*thin+source*young*spread*RECIPROCAL_PI;
      float halo=leafThin*leafPigment*sheen*(.211+.821*incidence+.247*graze)*laminaSky*cloud;
      reflectedLight.indirectDiffuse+=young*(.152+.091*leafSkin)*halo;
   `)
   .replace('#include <opaque_fragment>',`
      outgoingLight+=reflectedLight.indirectDiffuse*leafThin*vec3(.115,.178,.036);
      #include <opaque_fragment>
   `);
}

