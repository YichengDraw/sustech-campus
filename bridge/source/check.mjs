// Stand-alone numerical checks. Run with Node.js and Python, no browser needed.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {Car,course,station,loopLength,stepTime,intersect,vehicle} from './vehicle.mjs';

const pack=fileURLToPath(new URL('pack.py',import.meta.url));
const raw=execFileSync(process.env.PYTHON||'python3',['-B',pack],{maxBuffer:16<<20,encoding:'utf8'});
const {verts,triangles,boxes,bytes}=JSON.parse(raw);
const payload=Buffer.from(bytes,'base64');
assert.equal(payload.length,verts*28+6*triangles);
assert.ok(verts>0&&verts<=65535&&triangles>0);
for(let i=0;i<verts;i++){
  const n=[];
  for(let j=0;j<6;j++){
    const f=payload.readFloatLE(i*28+j*4);
    assert.ok(Number.isFinite(f));
    if(j>=3)n.push(f);
  }
  assert.ok(Math.abs(Math.hypot(...n)-1)<1e-5);
}
for(let i=0;i<triangles*3;i++)assert.ok(payload.readUInt16LE(28*verts+2*i)<verts);
assert.ok(boxes.every(b=>b.length===7&&b[3]>0&&b[4]>0&&b[5]>0));
const car=new Car(boxes);
const free=()=>assert.equal(intersect(car.boxes,car.x,car.y,car.a),null);
function run(steps,input){
  for(let i=0;i<steps;i++){
    car.step(input);
    free();
  }
}
console.log('Bridge',verts,'vertices,',triangles,'triangles,',boxes.length,'boxes.');

// Hold forward throughout. Steer for 3.6 s at the centre of the north pad,
// straighten the wheels and drive the full length of the opposite lane.
car.slow=true;
run(2539,{up:true});
assert.ok(Math.abs(car.y-44.31)<.01);
run(Math.round(3.6/stepTime),{up:true,left:true});
assert.ok(Math.abs(car.wheels[2].turn)>Math.abs(car.wheels[3].turn));
run(2376,{up:true});
assert.ok(Math.abs(car.x+vehicle.spawnX)<.02&&Math.abs(car.y+40)<.06);
assert.ok(Math.abs(car.a+Math.PI)<.0005);
assert.ok(Math.abs(car.speed*3.6-15)<.001);
assert.equal(car.impacts,0);
assert.equal(car.cruise,false);
console.log('U-turn end',car.x.toFixed(4),car.y.toFixed(4),'heading',(car.a*180/Math.PI).toFixed(4),'degrees.');
run(95,{brake:true});
assert.equal(car.speed,0);

car.reset(true);
let gap=0;
for(let i=0;i<Math.round(120/stepTime);i++){
  car.step({});
  free();
  const [x,y]=course(station(car.rx,car.ry));
  gap=Math.max(gap,Math.hypot(x-car.rx,y-car.ry));
  const sum=car.wheels[0].spin+car.wheels[1].spin;
  assert.ok(Math.abs(sum*vehicle.tire+2*car.distance)<1e-6);
}
assert.ok(car.cruise&&car.impacts===0&&car.distance/loopLength>5&&gap<.25);
console.log('Cruise',car.distance.toFixed(2),'metres, max path error',gap.toFixed(4),'metres.');
for(let i=0;i<32;i++){
  car.reset();
  car.pose(0,0,Math.PI*i/16);
  run(1100,{up:true});
  assert.equal(car.impacts,1);
  assert.equal(car.speed,0);
  run(120,{down:true});
  assert.ok(car.speed< -2.5);
}
console.log('32 barrier approaches and reversals passed.');
