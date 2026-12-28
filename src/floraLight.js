// Thin-sheet light transport. Work in view space and read the shadowed
// directional light of the built-in physical pass. Insert the transmission
// before the campus shadow cascade, so nearby stems, other canopies and
// buildings all occlude it as they occlude diffuse light.
import {signal as U} from './base.js';
const throughLeaf=`
 #if NUM_DIR_LIGHTS > 0 && defined(RE_Direct)
 {
    vec3 collimated=directLight.color;
    vec3 toSun=directLight.direction;
    vec3 toward=normalize(vViewPosition);
    float face=dot(normal,toSun);
    float backlit=clamp(-dot(toSun,toward),0.,1.);
    float transmitted=max(0.,-face);
    float rim=1.-abs(dot(normal,toward));
    float graze=backlit*backlit*(.58+.42*backlit)*rim*rim;
    float trans=.023+.154*transmitted+.197*transmitted*backlit*backlit+.132*graze;
    vec3 tint=mix(vec3(1.073,1.19,.666),vec3(1.,1.054,.998),step(diffuseColor.g,diffuseColor.r));
    vec3 thin=material.diffuseColor*trans*tint*RECIPROCAL_PI;
    reflectedLight.directDiffuse+=collimated*thin;
    #ifdef FLOWERING
     // The crown shader interpolates an irradiance normal over an entire
     // spray. For reflection, only the fraction of facets on the visible
     // side can return direct sunlight. Never feed the below-horizon half
     // of this statistical normal into the grazing specular lobe.
     float facing=dot(normal,toward);
     reflectedLight.directSpecular*=smoothstep(.0,.205,facing);
    #endif
 }
 #endif
 #include <lights_fragment_end>
`;
// Dew and rain change reflectance and the broadness of highlights. Fixed
// variation per shoot avoids crawling noise under small camera movements.
export function thinSheet(s,vary='0.',factor=1.){
 s.uniforms.leafDamp=U.wet;
 const rough=`
    #include <roughnessmap_fragment>
    float sprayVariance=${vary};
    float dampness=leafDamp*(.924+.144*sprayVariance);
    roughnessFactor=clamp(roughnessFactor*(1.-dampness*.389)+.079*sprayVariance,.331,.877);
    #ifdef FLOWERING
     // A proxy stands for several differently oriented leaves. Add their
     // slope variance to the GGX width (alpha = roughness squared). Keep
     // the close bent-leaf surface and individual water caps unchanged.
     float aLeaf=roughnessFactor*roughnessFactor;
     roughnessFactor=min(.91,sqrt(sqrt(aLeaf*aLeaf+.051)));
    #endif
    diffuseColor.rgb*=1.-dampness*.127;
 `;
 s.fragmentShader='uniform float leafDamp;\n'+s.fragmentShader
  .replace('#include <roughnessmap_fragment>',rough)
  .replace('#include <lights_fragment_end>',throughLeaf)
  .replace('#include <opaque_fragment>',`
    outgoingLight+=reflectedLight.indirectDiffuse*(.111+${factor.toFixed(3)}*.115*(1.-abs(dot(normal,normalize(vViewPosition)))));
    #include <opaque_fragment>
  `);
}
