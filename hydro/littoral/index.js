import {promenade} from './plaza.js';
import {installBanks} from './banks.js';
import {installSupport} from './support.js';
import {createSunbeams} from './sunbeams.js';
import {makeShore} from './shore.js';
import {installSubmerged} from './submerged.js';
import {installWalls} from './walls.js';
import {installFringe} from './fringe.js';
import {installBottom} from './bottom.js';

// Called once by hydro.installWater. The caller forwards its simulation clock.
export function installLittoral(args){
 const plaza=promenade(args);
 const banks=installBanks(args);
 const shore=makeShore(args);
 const beams=createSunbeams(args,shore);
 const plants=installSubmerged(args,shore,beams);
 const bed=installBottom(args,shore,plants,beams);
 const support=installSupport(args,shore,bed);
 const walls=installWalls(args,shore,banks.pieces);
 const fringe=installFringe(args,shore);
 const api={plaza,banks,shore,support,plants,bed,walls,beams,fringe,update(dt,t){
  args.D.floraFloat?.update(t);
  walls?.lap?.update(dt,t);
  beams?.update(dt,t);
  banks.update();
  bed.update(dt,t);
  support.update();
  plants?.update?.(dt,t);
  fringe?.update();
 }};
 if(__DEV__)args.D.littoral=api;
 return api;
}
