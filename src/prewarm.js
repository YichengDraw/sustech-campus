import {unzlibSync,strFromU8} from 'fflate';
import encoded from './shader-list.txt';

// During construction, issue the links normally needed at the start. Programs
// are claimed only when both final shaders and the index-0 binding match.
export function prepareEntrance(r,quality,params){
 const gl=r.getContext();
 if(r.getRenderTarget()!==null)return;
 const scratch=prepareScratch(r,quality);
 if(!scratch)return;
 const programs=new Map(),done=new Set();
 const end=()=>{
  delete r._entranceProgram;
  scratch.clear();
  for(const table of programs.values())for(const row of table.values()){
   gl.deleteProgram(row.program);
   gl.deleteShader(row.vertex);
   gl.deleteShader(row.fragment);
  }
  programs.clear();
 };
 try{
  const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(encoded):Uint8Array.from(atob(encoded),v=>v.charCodeAt(0));
  const [dictionary,sources,pairs,tours]=JSON.parse(strFromU8(unzlibSync(bytes)));
  const strings=[];
  const code=i=>strings[i]??=sources[i].map(n=>dictionary[n]).join('\n');
  const shader=(type,src)=>{
   const s=gl.createShader(type);
   gl.shaderSource(s,src);gl.compileShader(s);
   return s;
  };
  let order=[],previous;
  end.pulse=stage=>{
   if(stage>77)return;
   scratch.group();
   const selection=params.get('driver')||document.querySelector('#entryPlan input:checked')?.value||'walk';
   const at=params.get('at')||document.querySelector('#entryPlan #startHere:not([hidden])')?.value;
   const direct=at&&at!=='一号桥'&&at!=='0';
   const pick=(direct?tours.shared:tours[selection+(quality>1?3:1)])??tours[selection+'1']??tours.shared??tours[quality>1?'walk3':'walk1'];
   if(previous!==pick){previous=pick;order=pick.filter(n=>!done.has(n))}
   const count=({18:15,20:20,23:9,26:18,28:23,31:23,33:13,35:11,37:9,38:11,40:10,42:10,44:13,46:10,48:17,50:24,51:21,56:16,64:15})[stage]??0;
   for(const index of order.splice(0,count)){
    done.add(index);
    const [a,b,attr]=pairs[index],vs=code(a),fs=code(b);
    let bucket=programs.get(vs);
    if(bucket?.has(fs))continue;
    if(!bucket){bucket=new Map();programs.set(vs,bucket)}
    const program=gl.createProgram();
    const vertex=shader(gl.VERTEX_SHADER,vs),fragment=shader(gl.FRAGMENT_SHADER,fs);
    gl.attachShader(program,vertex);gl.attachShader(program,fragment);
    if(attr!==null)gl.bindAttribLocation(program,0,attr);
    gl.linkProgram(program);
    bucket.set(fs,{program,vertex,fragment,attr});
    scratch.add(program);
   }
   gl.flush();
  };
  r._entranceProgram=(v,f,params)=>{
   const table=programs.get(v),row=table?.get(f);
   if(!row)return;
   const key=params.index0AttributeName!==undefined?params.index0AttributeName:params.hasPositionAttribute===true?'position':null;
   if(key!==row.attr)return;
   table.delete(f);if(!table.size)programs.delete(v);
   return row;
  };
  return end;
 }catch{end()}
}

// Scratch draw preparation. Ordinary GL draws with no externally visible target.
function prepareScratch(renderer,quality){
 const g=renderer.getContext();
 if(!g.getExtension('EXT_color_buffer_float')||g.getParameter(g.MAX_SAMPLES)<4)return;
 const purge=[],puts=[];
 function create(name){
  const o=g['create'+name]();purge.push(()=>g['delete'+name](o));return o
 }
 function destination(samples){
  const f=create('Framebuffer');
  g.bindFramebuffer(g.FRAMEBUFFER,f);
  for(const [format,point] of [[g.RGBA16F,g.COLOR_ATTACHMENT0],[g.DEPTH_COMPONENT24,g.DEPTH_ATTACHMENT]]){
   const rb=create('Renderbuffer');
   g.bindRenderbuffer(g.RENDERBUFFER,rb);
   if(samples)g.renderbufferStorageMultisample(g.RENDERBUFFER,samples,format,2,2);
   else g.renderbufferStorage(g.RENDERBUFFER,format,2,2);
   g.framebufferRenderbuffer(g.FRAMEBUFFER,point,g.RENDERBUFFER,rb);
  }
  return g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE?f:null
 }
 const outputs=[destination(0),destination(quality>1?4:2)].filter(Boolean);
 g.bindRenderbuffer(g.RENDERBUFFER,null);
 const inputs=[
  [g.SAMPLER_2D,g.TEXTURE_2D,g.RGBA8],
  [g.SAMPLER_3D,g.TEXTURE_3D,g.RGBA8],
  [g.SAMPLER_2D_SHADOW,g.TEXTURE_2D,g.DEPTH_COMPONENT16],
  [g.SAMPLER_CUBE,g.TEXTURE_CUBE_MAP,g.RGBA8],
  [g.SAMPLER_CUBE_SHADOW,g.TEXTURE_CUBE_MAP,g.DEPTH_COMPONENT16],
  [g.SAMPLER_2D_ARRAY,g.TEXTURE_2D_ARRAY,g.RGBA8],
  [g.UNSIGNED_INT_SAMPLER_2D,g.TEXTURE_2D,g.RGBA8UI]
 ];
 const units=new Map();
 for(const [type,target,format] of inputs){
  const k=puts.length,tex=create('Texture');
  units.set(type,k);
  const set=flag=>{g.activeTexture(g.TEXTURE0+k);g.bindTexture(target,flag?tex:null)};
  puts.push(set);set(true);
  if(target===g.TEXTURE_3D||target===g.TEXTURE_2D_ARRAY)g.texStorage3D(target,1,format,1,1,1);
  else g.texStorage2D(target,1,format,1,1);
  g.texParameteri(target,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(target,g.TEXTURE_MAG_FILTER,g.NEAREST);
  if(format===g.DEPTH_COMPONENT16)g.texParameteri(target,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
  set(false)
 }
 const vb=create('Buffer'),ib=create('Buffer'),layouts=new Map();
 g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,256,g.STATIC_DRAW);g.bindBuffer(g.ARRAY_BUFFER,null);
 const holder=create('VertexArray');
 g.bindVertexArray(holder);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2]),g.STATIC_DRAW);g.bindVertexArray(null);
 renderer.resetState();
 function describe(program){
  if(!g.getProgramParameter(program,g.LINK_STATUS))return;
  const attribs=[],samplers=[];
  let n=g.getProgramParameter(program,g.ACTIVE_ATTRIBUTES);
  for(let j=0;j<n;j++){
   const {type,name}=g.getActiveAttrib(program,j);
   const loc=g.getAttribLocation(program,name),size=type===g.FLOAT_MAT4?4:type===g.FLOAT?1:type-g.FLOAT_VEC2+2;
   if(loc<0||size<1||size>4)return;
   attribs.push([loc,size,type===g.FLOAT_MAT4,/^instance/.test(name)])
  }
  if(!attribs.length)return;
  n=g.getProgramParameter(program,g.ACTIVE_UNIFORMS);
  for(let j=0;j<n;j++){
   const {type,name,size}=g.getActiveUniform(program,j);
   if(units.has(type))samplers.push([g.getUniformLocation(program,name),new Int32Array(size).fill(units.get(type))])
  }
  const key=JSON.stringify(attribs);
  let vao=layouts.get(key);
  if(!vao){
   vao=create('VertexArray');layouts.set(key,vao);
   g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,vb);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);
   for(const [loc,size,mat,instance]of attribs){
    for(let i=0;i<(mat?4:1);i++){
     g.enableVertexAttribArray(loc+i);g.vertexAttribPointer(loc+i,size,g.FLOAT,false,mat?64:0,i*16);
     if(instance)g.vertexAttribDivisor(loc+i,1)
    }
   }
   g.bindBuffer(g.ARRAY_BUFFER,null);g.bindVertexArray(null)
  }
  return {vao,program,samplers};
 }
 const pending=[];
 function group(){
  if(!pending.length||renderer.getRenderTarget())return;
  const draws=pending.splice(0).map(describe).filter(Boolean);
  g.viewport(0,0,2,2);
  g.enable(g.CULL_FACE);g.cullFace(g.BACK);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
  for(const set of puts)set(true);
  for(const f of outputs){
   g.bindFramebuffer(g.FRAMEBUFFER,f);
   for(const {vao,program,samplers}of draws){
    g.useProgram(program);g.bindVertexArray(vao);
    for(const [loc,v]of samplers)g.uniform1iv(loc,v);
    g.drawElements(g.TRIANGLES,3,g.UNSIGNED_SHORT,0);
    if(f===outputs.at(-1))for(const [loc,v]of samplers)if(v[0])g.uniform1iv(loc,v.fill(0))
   }
  }
  g.bindVertexArray(null);
  for(const set of puts)set(false);
  renderer.resetState();g.flush()
 }
 return {add:p=>pending.push(p),group,clear(){for(const f of purge)f()}}
}
