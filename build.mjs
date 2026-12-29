import {introduction} from './infra/opening.mjs';
import {inlineArchive} from './infra/island.mjs';
import * as esbuild from 'esbuild';
import {openSync,closeSync,fstatSync,readFileSync as read,writeFileSync as write,existsSync as exists,mkdirSync,statSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {archive as makeArchive} from './infra/pack.mjs';
process.chdir(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)));
const web=process.argv.includes("--web"),repack=process.argv.includes("--repack");
const dev=process.argv.includes('--dev'), fast=process.argv.includes('--code'), dir=web?'docs':dev?'site':process.env.CAMPUS_RELEASE||'dist';
mkdirSync(dir,{recursive:true});
const version=process.env.BUILD_ID||new Date().toISOString().slice(5,16).replace('T',' ');
function modules(){
 const items=[['library','buildLibrary'],['science','buildScience'],['center','buildCenter'],['hanyong','buildHanyong'],['gym','buildGym'],['engineering','buildEngineering'],['academic','buildAcademic'],['hall','buildHall'],['lakeside','buildLakeside'],['collegeLife','buildCollegeLife'],['medicine','buildMedicine'],['hui','buildHui'],['second','buildSecond'],['labsWest','buildLabsWest'],['gardens','buildGardens'],['faculty','buildFaculty'],['thirdLab','buildThirdLab'],['staffHome','buildStaffHome'],['annex','buildAnnex'],['hospital','buildHospital'],['oldCampus','buildOldCampus'],['fuguang','buildGallery'],['tanglang','buildTanglang'],['changyuan','buildChangyuan'],['hydro','installWater'],['ecology','buildEcology'],['grove','buildGrove'],['greenway','buildGreenway'],['gateways','buildGateways'],['bridges','bridge'],['tour','createTour']];
 let imports='',list=[];
 for(const [k,func] of items) if (exists(k+'/index.js')&&exists(k+'/READY')){
   const entry='index.js';
   imports+="import * as "+k+" from '../"+k+"/"+entry+"';\n";list.push(k);
 }
 write('src/features.js',imports+"export const modules={"+list.join(',')+"};\n");
 console.log('included',list.join(' '));
 return list
}
const active=modules(),assets={},assetPaths={};
function folder(dir,base=''){
 for(let f of readdirSync(dir)){
  if(f.startsWith('.'))continue;
  // No character rig, texture, pedestrian route, or animated hands in this edition.
  if (['residents.bin','fingers.bin','hands.bin','scribe.bin','gesture.bin','gesture.webp','crowd.webp','visage.bin','life-jaw.bin','life-tableware.bin','lanes.json'].includes(f))continue;
  let p=dir+'/'+f;
  if(statSync(p).isDirectory()) folder(p,base);
  else if(/\.(?:bin|webp|png|jpg|json|hdr|glb|mp3|ogg|aac|woff2|wav|jpeg)$/i.test(f)){
  if(assets[base+f]) throw new Error('Duplicate '+base+f);
  assetPaths[base+f]=p;
  assets[base+f]=[read(p), {mtime:new Date(2026,11,26),level:/\.(?:bin|json|glb)$/.test(f)?6:0}];}
 }
}
if((!web||repack)&&(!fast||!dev||!exists(dir+'/pack.js'))){
 if(!exists('data/world.json'))throw Error('Run npm run restore before rebuilding assets.');
 folder('assets');folder('data');
 for(const k of active)if(exists(k+'/assets'))folder(k+'/assets');
 const archive=await makeArchive(assets);
 if(repack){
  const parts=[],step=8*1024*1024;
  mkdirSync('docs/packs',{recursive:true});
  for(let i=0;i<archive.length;i+=step){
   const name='river-'+String(parts.length).padStart(2,'0')+'.bin';
   const chunk=archive.subarray(i,i+step);
   write('docs/packs/'+name,chunk);parts.push([name,chunk.length]);
  }
  write('docs/packs/index.json',JSON.stringify(parts));
  write('infra/files.json',JSON.stringify(assetPaths,null,2)+'\n');
 }
 if(dev)write('site/sent.zip',archive);
 const zip=dev?archive.toString('base64'):archive;
 var pack=dev?'window.campusData="'+zip+'";\n':zip;
 if(dev && !process.argv.includes('--separate'))write(dir+'/pack.js',pack);
}
const probe=dev&&process.env.CAMPUS_PREVIEW;
const plugins=probe&&active.includes(probe)&&exists(probe+'/index-next.js')?[{name:'rehearsal',setup(b){
  b.onLoad({filter:/src\/features\.js$/},args=>({contents:read(args.path,'utf8').replace("../"+probe+"/index.js","../"+probe+"/index-next.js")}))
}}]:[];
// The far plane used for visibility tests only. Leave all projection and
// depth matrices and the frusta of shadows and reflections unchanged.
plugins.push({name:'camera-volume',setup(b){
 b.onLoad({filter:/\/three\/build\/three\.module\.js$/},a=>{
  const key='_frustum.setFromProjectionMatrix( _projScreenMatrix, WebGLCoordinateSystem, camera.reversedDepth );';
  const src=read(a.path,'utf8');
  if(!src.includes(key))return {contents:src};
  return {contents:src
    .replace("const program = gl.createProgram();","")
    .replace("const glVertexShader = WebGLShader( gl, gl.VERTEX_SHADER, vertexGlsl );","const eager=renderer._entranceProgram?.(vertexGlsl,fragmentGlsl,parameters);\n const program=eager?.program||gl.createProgram();\n const glVertexShader = eager?.vertex || WebGLShader( gl, gl.VERTEX_SHADER, vertexGlsl );")
    .replace("const glFragmentShader = WebGLShader( gl, gl.FRAGMENT_SHADER, fragmentGlsl );","const glFragmentShader = eager?.fragment || WebGLShader( gl, gl.FRAGMENT_SHADER, fragmentGlsl );\n if(!eager){")
    .replace("gl.linkProgram( program );","gl.linkProgram( program ); }")
    .replaceAll('if ( object.visible === false ) return;', 'if ( object.visible === false || object._campusFar === true ) return;').replace(key,key+'\n if(camera.indoorFar){const f=_frustum.planes[4];f.constant=camera.indoorFar-f.normal.dot(camera.position);}')};
 })
}});
const build=await esbuild.build({metafile:!!process.env.CAMPUS_INPUTS,plugins,entryPoints:['src/main.js'],format:'iife',bundle:true,minify:!dev,charset:'utf8',target:['es2021','safari16'],write:false,define:{__DEV__:String(dev),__BUILD__:JSON.stringify(version)},legalComments:'inline',loader:{'.txt':'text','.png':'dataurl','.jpg':'dataurl','.webp':'dataurl','.svg':'dataurl','.glb':'binary'}});
if(process.env.CAMPUS_INPUTS){
 const list=Object.keys(build.metafile.inputs).filter(p=>!p.includes('node_modules/'))
 write(process.env.CAMPUS_INPUTS,JSON.stringify({list,assetPaths,active},null,1))
}
let js=build.outputFiles[0].text;
const brand=name=>'data:image/png;base64,'+read('docs/'+name+'.png').toString('base64');
const template=read('src/shell.html','utf8').replace('@@SEAL@@',brand('seal')).replace('@@LOCKUP@@',brand('sustech')).replace('/*style*/',()=>(read('src/style.css','utf8')+read('src/lens.css','utf8')).replace('@@MIRROR@@',()=>read('src/lakeshore.webp').toString('base64')));
if(web){
 const launcher='<script src="load.js?v=6" defer></script>';
 const page=template.replace('<!--app-->',launcher).replace('<head>', '<head><link rel="preload" href="program.js?v=6" as="script">');
 write('docs/play.html',page);write('docs/program.js',js);
}else if(dev){
 write(dir+'/program.js',js);write(dir+'/index.html',template.replace('<!--app-->','<script src="pack.js"></script><script src="program.js"></script>'))
}else{
 const first=!process.env.NO_TRAILER&&exists('docs/intro.mp4')?introduction(read('docs/intro.mp4').toString('base64')):'';
 const [head,tail]=template.split('<!--app-->');
 const out=dir+'/南方科技大学·校园漫游.html',fd=openSync(out,'w');
 try{
  write(fd,head);write(fd,first);
  for(const part of inlineArchive(pack))write(fd,part);
  write(fd,'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>');write(fd,tail);
  console.log(out,(fstatSync(fd).size/1048576).toFixed(2),'MiB')
 }finally{closeSync(fd)}
}
console.log((js.length/1e6).toFixed(2)+'M JS', pack?.length?(pack.length/1e6).toFixed(2)+'M data':'');

