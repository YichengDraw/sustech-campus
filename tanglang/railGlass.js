import * as T from 'three';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './rail-probes.js';

// Separate hall and platform rows keep the search local inside the shader.
export function railGlass(k,assets){
 const mirror=createRoomReflections({THREE:T,assets,layout});
 const halls=Array.from({length:12},(_,i)=>i),platforms=halls.map(i=>i+12);
 mirror.apply(k.mm.concourse,{type:'floor',rooms:halls,reach:1.41,distance:57,strength:.089,grazing:.284,blur:.978});
 mirror.apply(k.mm.stationDeck,{type:'floor',rooms:platforms,reach:.638,distance:42,strength:.079,grazing:.244,blur:1.28});
 mirror.apply(k.mm.azure,{type:'glass',rooms:halls,reach:.697,distance:31,strength:.283,grazing:.232,blur:.73});
 mirror.apply(k.mm.smoke,{type:'glass',rooms:platforms,reach:.556,distance:29,strength:.277,grazing:.259,blur:.78});
 k.updaters.push(()=>mirror.setNight(k.night.value));
 return mirror;
}
