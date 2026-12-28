// Directions for the shared outdoor-light manager are expressed as target
// positions. Keep sources under the luminaire, clear of the housing and trim.
export function downBeam(k,source,power,radius,colour=0xffe7c7,cone=.554,inner=.874){
 const [x,y,z]=k.world(...source),lights=k.out.lights??=[];
 lights.push({x,y,z,intensity:power,radius,c:colour,aim:[x,y-6,z],cone,inner})
}
