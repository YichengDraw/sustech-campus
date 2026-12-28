import {botanical,seasons} from './foliage.js';
// Six azimuths at each of three elevations, and one polar image. Each group
// stores the same mast, branches and leaves as the instanced close model.
export const bearings=6,faces=3*bearings+1,rows=2*faces;
export const views=Array.from({length:faces},(_,i)=>[
  i%bearings*Math.PI*2/bearings,
  i===faces-1?Math.PI*.5-.00001:Math.floor(i/bearings)*Math.PI/6
]);
// Colour, normals and nearest-surface depth all use the same three taps.
// The camera and the solar shadow map share this exact directional lookup.
export const directionVary=`
 varying vec4 crown0,crown1,crown2;
 varying vec2 poleRotation;
`;
export const directionVertex=directionVary+`
 #define TREE_CLASSES ${botanical.length}
 vec4 crownCoord(vec2 q,float col,float k,float shift,float weight,float pole) {
   q.y+=shift;
   vec2 zenith=vec2(dot(q,poleRotation*vec2(1.,-1.)),dot(q,poleRotation.yx));
   q=mix(q,zenith,pole);
   vec2 coord=clamp(q*${1/15.8}+vec2(.5),vec2(.003),vec2(.997));
   return vec4((coord+vec2(col,k))/vec2(${botanical.length+seasons.length}.,${rows}.),pole,weight);
 }
 // Returns the plane scale in metres for a 10 m tree. Vectors in q use
 // canonical tree metres and receive the very same elliptical spread as the
 // close solid branches. At the pole the UV basis rotates in the other sense.
 vec2 orientCrown(vec3 front,vec2 st,float tile,vec4 form){
   float width=abs(form.w);
   float eye=dot(front.xz,front.xz)>.0000000001?atan(front.x,front.z):0.;
   float angle=eye-form.z*6.28318530718;
   float cs=cos(angle),sn=sin(angle);
   poleRotation=vec2(cs,sn);
   float sector=fract(angle*.159154943092)*${bearings}.;
   float ix0=floor(sector),ix1=mod(ix0+1.,${bearings}.);
   float el=clamp(asin(clamp(front.y,0.,1.))*1.909859317,0.,2.99999);
   float level=floor(el),top=step(1.99,level);
   float block=step(.21,form.z)*step(form.z,.74)*${faces}.;
   float r0=block+level*${bearings}.;
   float r1=r0+${bearings}.;
   vec2 t=smoothstep(vec2(.061),vec2(.939),fract(vec2(sector,el)));
   float corner=step(1.,t.x+t.y);
   vec3 w=vec3(abs(1.-t.x-t.y),min(t.x,1.-t.y),min(t.y,1.-t.x));
   float spread=(form.x==4.||form.x==12.?.021:form.x==5.?.061:.098)*sin(form.z*58.731+4.61);
   float ratio=cos(2.*angle)*spread*(1.-top*t.y);
   float h=mix(1.,width*(1.-ratio),front.y*front.y);
   vec2 q=st*15.8;
   float cosV=sqrt(max(0.,1.-front.y*front.y));
   float dy0=2.34*(cos(.523598776*level)-cosV);
   float dy1=2.34*(cos(.523598776*(level+1.))-cosV);
   float ur=r1+(1.-top)*ix1;
   crown0=crownCoord(q,tile,mix(r0+ix0,ur,corner),mix(dy0,dy1,corner),w.x,top*corner);
   crown1=crownCoord(q,tile,r0+ix1,dy0,w.y,0.);
   crown2=crownCoord(q,tile,r1+(1.-top)*ix0,dy1,w.z,top);
   return vec2(width*(1.+ratio),h);
 }
`;
export const directionFragment=directionVary+`
 vec4 colorAt(sampler2D data) {
   return texture2D(data,crown0.xy)*crown0.w+texture2D(data,crown1.xy)*crown1.w+
          texture2D(data,crown2.xy)*crown2.w;
 }
 // Normal texels are unorm RGB stored against transparent black. Undo the
 // polar rotation in premultiplied space before averaging the local normals.
 vec4 orientNormal(vec4 n,vec4 info,float alpha){
   vec2 basal=n.xy-.5*alpha;
   vec2 tilt=vec2(dot(basal,poleRotation),dot(basal,poleRotation.yx*vec2(-1.,1.)));
   n.xy=mix(n.xy,tilt+.5*alpha,info.z);
   return n*info.w;
 }
 vec4 shapeAt(sampler2D data,vec3 a){
   return orientNormal(texture2D(data,crown0.xy),crown0,a.x)
         +orientNormal(texture2D(data,crown1.xy),crown1,a.y)
         +orientNormal(texture2D(data,crown2.xy),crown2,a.z);
 }
`;

