import {publicPaths} from "./paths.js"
import {garden} from './garden.js'
import {builders} from './kit.js'
import {houses} from './residence.js'
import {nursery} from './nursery.js'
import {service} from './service.js'
export function buildStaffHome(args){
 const k=builders(args)
 houses(k)
 nursery(k)
 service(k)
 garden(k)
 return {...k.finish(),pathHints:publicPaths(k)}
}
