import {TAU,clamp} from '../science/kit.js';
import {D} from '../src/base.js';

const height=.107,base=.04,lip=.055,segments=28;
export const capacity=Math.PI*height*(base*base+base*lip+lip*lip)/3*Math.sin(TAU/segments)/(TAU/segments);
export function depth(f){
 const r=Math.cbrt(base**3+clamp(f,0,1)*(lip**3-base**3));
 return -.048+height*(r-base)/(lip-base)
}

export function waterWeight(k,cup){
 inflowWaves(k,cup);
 // Water in the lake is already accounted for by vesselCut. Above water
 // the mass of the retained contents belongs to the moving rigid body.
 const dry=cup.mass;
 let prev=dry,last=dry,held=false;
 const set=()=>{
    if(!cup.col||!cup.body)return;
    let point=cup.mesh.position,wet=false;
    if(D.hydro&&point.y<55){
       const w=D.hydro.sample(point.x,point.z);
       wet=w&&point.y<w.y+.107
    }
    let f=cup.vessel.fill;
    let m=wet?dry:dry+capacity*997*f;
    // Recompute precisely when flow settles, including a short hand-tap.
    // Skip sub-0.15 g changes only while a sloshing surface is still moving.
    const stable=last===m,hand=!cup.body.isEnabled(),released=held&&!hand;
    last=m;held=hand;
    if(!released&&(prev===m||!stable&&Math.abs(prev-m)<.00015&&m!==dry&&f<1))return;
    cup.col.setMass(m);
    if(!hand)cup.body.recomputeMassPropertiesFromColliders();
    prev=m
 };
 k.animate(set);
 return set
}

// A falling stream hitting a full cup forms small rivulets on its downhill
// side. Each strand is emitted with the residual flow, independently of the
// stream above it. The last beads still fall after the valve closes.
export function rivulets(k,drain,material){
 const T=k.T;
 const mesh=new T.InstancedMesh(new T.SphereGeometry(1,7,5),material,45);
 mesh.visible=false;mesh.frustumCulled=false;mesh.name='杯沿流下的余水';
 k.group.add(mesh);
 const marker=new T.Object3D(),active=[],rnd=()=>k.rnd();
 const phases=[.576,2.781,4.446];
 let clock=0;
 return (cup,dt,remaining,near)=>{
    clock+=dt;
    if(cup&&remaining>1e-9&&near){
       const p=cup.mesh.position,q=cup.mesh.quaternion;
       const nx=2*(q.x*q.y-q.z*q.w),nz=2*(q.y*q.z+q.x*q.w),ny=1-2*(q.x*q.x+q.z*q.z);
       if(ny>.84&&Math.hypot(p.x-drain[0],p.z-drain[2])<.19){
         const downhill=Math.atan2(nz,nx),s=1-clamp(Math.hypot(nx,nz)*9,0,1);
         const count=Math.min(4,Math.max(1,Math.round(dt*174)));
         for(let i=0;i<count;i++){
           let a=downhill+s*phases[i%3]+.081*Math.sin(clock*4.5+i);
           let x=Math.cos(a),z=Math.sin(a),t=dt*i/count;
           let u=.073+.043*rnd(),speed=.11+.042*rnd();
           active.push({x:p.x+.059*nx+.062*x,y:p.y+.059*ny-.062*(nx*x+nz*z)/ny,z:p.z+.059*nz+.062*z,
             vx:u*x,vz:u*z,vy:.053-speed,t,r:Math.min(.0061,Math.sqrt(remaining/(count*.022*Math.PI)))})
         }
       }
    }
    let used=0;
    for(let i=active.length-1;i>=0;i--){
       const a=active[i],t=a.t,h=a.y+a.vy*t-4.905*t*t;
       if(h<drain[1]-.008||used>=45||!near){active.splice(i,1);continue}
       marker.position.set(a.x+a.vx*t,h,a.z+a.vz*t);
       const d=Math.min(.018,.0039+.008*9.81*t),r=a.r*Math.sqrt(.0039/d);
       marker.scale.set(r,d,r);marker.updateMatrix();
       mesh.setMatrixAt(used++,marker.matrix);a.t+=dt
    }
    mesh.visible=used>0;mesh.count=used;if(used)mesh.instanceMatrix.needsUpdate=true
 }
}

// Surface waves, in the local frame of this cup. The fluid renderer already
// computes the wetted area, tilt, slosh and meniscus. Only disturb normals
// on that surface where the incoming stream has actually met the water.
function inflowWaves(k,cup){
 const T=k.T,mat=k.mat.cupWater;
 if(!mat)return;
 const packet=new T.Vector4(),point=new T.Vector3(),inverse=new T.Quaternion();
 let drive=0,ready=false;
 cup.receiveJet=(position,force)=>{
    if(force<.0001||cup.vessel.fill<.003)return;
    inverse.copy(cup.mesh.quaternion).conjugate();
    point.fromArray(position).sub(cup.mesh.position).applyQuaternion(inverse);
    packet.x=point.x;packet.y=point.z;
    drive=Math.max(drive,Math.min(1.18,Math.sqrt(force/.304)))
 };
 k.animate(dt=>{
    if(!ready&&mat.userData.cupEdge){
       const old=mat.onBeforeCompile,key=mat.customProgramCacheKey();
       const vars='varying vec3 gwTangent,gwBitangent;\n';
       mat.onBeforeCompile=(s,r)=>{
          old.call(mat,s,r);s.uniforms.gwJet={value:packet};
          s.vertexShader=vars+s.vertexShader.replace('#include <begin_vertex>',`
            #include <begin_vertex>
            gwTangent=normalMatrix[0];
            gwBitangent=normalMatrix[2];
          `);
          s.fragmentShader=vars+'uniform vec4 gwJet;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
            #include <normal_fragment_maps>
            vec2 toJet=vCupLocal.xz-gwJet.xy;
            float dist=length(toJet);
            // Two gravity-capillary wavelengths, approximately 25 and 16 mm.
            float falloff=gwJet.w*exp(-21.*dist)*smoothstep(.001,.008,dist);
            float slope=falloff*(.182*cos(252.*dist-60.34*gwJet.z)+.081*cos(393.*dist-90.88*gwJet.z));
            normal=normalize(normal+(gwTangent*toJet.x+gwBitangent*toJet.y)*(slope/max(.001,dist)));
          `).replace('#include <opaque_fragment>',`
            // Refract the eye ray to the inner base. The lip and the bottom
            // have different radii, so a curved water surface distorts the
            // bright edge where the two porcelain surfaces meet.
            vec3 down=refract(-normalize(vViewPosition),normal,.7503);
            vec3 zAxis=normalize(gwBitangent),xAxis=normalize(gwTangent);
            vec3 cupDir=vec3(dot(xAxis,down),dot(cross(zAxis,xAxis),down),dot(zAxis,down));
            float travel=(vCupLocal.y+.048)/max(.13,-cupDir.y);
            float side=length(vCupLocal.xz+cupDir.xz*travel);
            float joint=1.-smoothstep(.0004,.008,abs(side-.040));
            float wetBottom=1.-smoothstep(.033,.04,side);
            // Light is focused on the base and inner wall by the travelling
            // crests. Dampen these terms when the surface is nearly still.
            float glint=falloff*(.54*sin(dist*252.-60.34*gwJet.z)+.21*sin(dist*393.-90.88*gwJet.z));
            float depthFade=smoothstep(.006,.042,vCupLocal.y+.048);
            outgoingLight*=1.+depthFade*(wetBottom*.103-.275*joint+glint);
            outgoingLight+=totalDiffuse*gwJet.w*.56*exp(-15000.*dot(toJet,toJet));
            diffuseColor.a=min(.983,diffuseColor.a+depthFade*(joint*.13+wetBottom*.08));
            #include <opaque_fragment>
          `)
       };
       mat.customProgramCacheKey=()=>key+'-inflow';mat.needsUpdate=true;ready=true
    }
    if(!drive&&!packet.w)return;
    packet.z+=dt;
    packet.w+=(drive-packet.w)*(1-Math.exp(-dt*(drive>packet.w?39:6.47)));
    if(packet.w<.002||cup.vessel.fill<.001){packet.z=packet.w=0}
    drive=0
 })
}
