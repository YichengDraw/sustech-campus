// Preselect real, bounded pieces from a plate for the ensemble. For the
// chicken the skin is a second surface laid over the matching cut.
export function servingSamples(parts,choice){
  const bites=[];
  for(let j=0;j<parts.length;j++){
    const a=parts[j],{proto,x,y,z,w,h,d,offset,count}=a;
    if(!/^(roast|pakChoi|bananaPepper|poultry|fold|cyl12|crumb|roll|cracker)/.test(proto))continue;
    if(Math.max(w,d)<.0076||Math.max(w,d)>.044||h<.0038||h>.025)continue;
    if(y<-.002||x<-.123||x>.013||z<-.079||z>.077)continue;
    if(proto==='crumb'&&w>.027)continue;
    let n=count;
    if(proto.startsWith('poultry')&&parts[j+1]?.proto.startsWith('goldCoat'))n+=parts[j+1].count;
    const score=(x+.053)**2+(z-.018)**2-1.24*y*y;
    bites.push({x,y,z,w,h,d,offset,count:n,kind:proto,score});
  }
  bites.sort((a,b)=>a.score-b.score);
  return bites.slice(0,12);
}


export function followMeal(shader){
  shader.vertexShader=
  '#ifdef USE_INSTANCING\nattribute vec4 morsel;\n#endif\n'+
  shader.vertexShader.replace('#include <begin_vertex>', `
    #include <begin_vertex>
    #ifdef USE_INSTANCING
      if (culinary.w< -1.5) {
        float index=-culinary.w-1.;
        float serving=floor(morsel.w);
        if (index<serving) transformed=vec3(0.);
        else if(index==serving) transformed=transformed*fract(morsel.w)+morsel.xyz;
      }
    #endif
  `);
}

