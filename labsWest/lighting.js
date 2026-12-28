// Dynamic lights are selected by the main renderer at dusk. Baking handles indoor surfaces.
export function lampAt(K,p,intensity=23,radius=8,c=0xffe5b4){
 const [x,y,z]=K.world(...p);
 K.out.lights.push({x,y,z,intensity,radius,c})
}
