import {collectWindows} from './droplets.js';
import {rooms as wetRooms} from './probes.js';
import {earthLights,earthVisibility,woodAndCurtain} from './ess/irradiance.js';
import {closeMaterials} from './closeMaterials.js';
import {matchLanes} from './sessions.js';
import {fins} from './fins.js';
import {switches} from './switches.js';
import {recordCeilings,fitReflections,scienceFloors} from './specular.js';
import {entranceStone} from './stone.js';
import {installLightMaps} from './charts.js';
import {closedRooms} from './rooms.js';
import {reflection} from './mirror.js';
import {lightScene} from './lighting.js';
import {kit,X,Z,C,S} from './kit.js';
import {palette} from './materials.js';
import {architecture} from './campus.js';
import {garden} from './garden.js';
import {spaces} from './spaces.js';

export function buildScience(args) {
 const k=kit(args,palette(args.THREE));
 closeMaterials(k);
 const glassAtlas=reflection(k,args.data?.['science-probes.bin']);
 const weather=collectWindows(k,glassAtlas?.uniforms?.scProbeImages?.value,wetRooms,8,'理学院');
 recordCeilings(k);
 entranceStone(k,args.textures);
 fins(k);
 k.mat.glow.emissive.setHex(0xffead1);k.mat.glow.emissiveIntensity=3.57;
 closedRooms(k,{tint:[.72,.959,1.098],sky:1.24,transmission:.826,metalness:.231,roughness:.109,occupied:.565});
 const shell=architecture(k);
 garden(k,shell);
 const circuits=spaces(k,shell);
 switches(k,circuits);
 matchLanes(k);
 lightScene(k,args.data?.['science-light.bin'],{origin:[X,args.ground,Z],c:C,s:S,key:'scProbe',enclosed:['essTile','essDrape','essLaminate','essLacquer','essWeave','essVelvet','essHide','essWalnut','essPrint','essBadge','essLeaf'],fieldCoords:earthLights},glassAtlas);
 fitReflections(k,scienceFloors);
 woodAndCurtain(k);
 return weather(earthVisibility(k,installLightMaps(k,k.finish(),args.data?.['science-surface.bin'])))
}
