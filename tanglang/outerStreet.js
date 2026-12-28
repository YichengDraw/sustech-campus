import {hillsideBuildings} from './hillside.js';
import {cuigu} from './cuigu.js';
import {kindergarten} from './kindergarten.js';
import {hanlin} from './hanlin.js';
export const streetKeys=['1187613472','919008908','919021692','1590391298','919022453'];
export function outerStreet(city){
 hanlin(city);kindergarten(city);cuigu(city);hillsideBuildings(city);
}
