import {principal} from './principal/index.js';
import {north} from './north/index.js';
import {southeast} from './southeast/index.js';
import {east} from './east/index.js';
import {west} from './west/index.js';

export function buildGateways({root}){
 principal(root);southeast(root);east(root);north(root);west(root)
}

export {pathHints} from './paths.js';
