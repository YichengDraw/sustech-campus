import {pendulum} from './pendulum.js';
import {kit} from './kit.js';
import {structure,facade} from './shell.js';
import {plaza,garden} from './gardens.js';
import {rooms} from './rooms.js';
import {utility} from './utility.js';
export function buildThirdLab(args){
 const k=kit(args);
 structure(k);facade(k);plaza(k);garden(k);rooms(k);utility(k);pendulum(k);
 return k.finish();
}
