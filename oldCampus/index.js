import {lightVillage} from './illumination.js';
import {courtHints} from './hints.js';
import {knoll} from './knoll.js';
import {makeSite} from './site.js';
import {tower} from './tower.js';
import {court} from './court.js';
import {village} from './village.js';
import {boardwalk} from './boardwalk.js';
import {heritage} from './trail.js';
export function buildOldCampus(args){
 const S=makeSite(args);
 court(S);knoll(S);tower(S);village(S);
 const alignLanes=boardwalk(S);
 heritage(S);
 const built=S.finish();lightVillage(S);
 return {...built,alignLanes,pathHints(grid){courtHints(S,grid);S.deckHints?.(grid)}}
}
