import {rand,PI,TAU} from '../../science/kit.js';
import {Y,R,table,room,colors as c} from './room.js';

// The cantilever base follows the chrome tube around the front, armrest,
// back supports and floor. The back panel has a convex lumbar pad and three
// upholstery channels with inset seams, as seen in the 2023 seminar photos.
function visitorChair(k,x,z,a){
 const ca=Math.cos(a),sa=Math.sin(a);
 const p=(u,h,v)=>[x+ca*u-sa*v,Y+h,z+sa*u+ca*v];
 const body=(shape,pt,size,t,pitch=0,id='cseLeather')=>k.shape(id,shape,p(...pt),size,t,-a,pitch);
 const rod=(A,B,r=.012,t=c.silver,id='cseMetal')=>k.beam(id,p(...A),p(...B),r,t,1,10);
 const tube=(points,r,t,id)=>{for(let i=1;i<points.length;i++)rod(points[i-1],points[i],r,t,id)};
 const box=(at,dim)=>k.collision(...p(...at),...dim,-a);
 body('cushion',[0,.401,.011],[.479,.092,.456],0x212327);
 body('cushion',[0,.442,-.013],[.473,.074,.437],0x292b2e,.033);
 body('box',[0,.358,0],[.423,.039,.385],0x1d2227,0,'seatBase');
 body('cushion',[0,.699,.234],[.462,.076,.552],0x191c21,-1.421);
 body('cushion',[0,.686,.178],[.447,.372,.127],0x23262b,-.083);
 body('cushion',[0,.875,.194],[.459,.238,.138],0x272932,-.112);

 for(const s of [-1,1]){
    const u=s*.252,v=s*.261;
    tube([[u,.023,.194],[u,.023,-.151],[u,.026,-.19],[u,.041,-.217],[u,.068,-.226],
       [u,.1,-.224],[u,.348,-.172],[u,.556,-.129],[u,.619,-.116],[u,.644,-.104],
       [u,.654,-.083],[v,.654,.131],[v,.652,.171],[v,.635,.2],[u,.593,.216],
       [u,.472,.212],[u,.435,.187],[u,.427,.103]],.0129);
    for(const y of [.359,.457]){
       const z=-.183+(y-.29)*.19;
       rod([u,y,z],[s*.203,y,z],.011,0xa9afb5)
    }
    for(const t of [-.146,.146])body('box',[u,.011,t],[.034,.021,.041],0x14191d,0,'seatBase');
    body('cushion',[v,.666,.027],[.071,.039,.282],0x24272d);
    rod([u,.399,.159],[u,.623,.184],.009,c.silver);
    rod([u,.466,.168],[s*.213,.466,.168],.01,c.silver);
    body('cushion',[s*.218,.753,.164],[.043,.475,.074],0x1d2227,-.169)
 }
 tube([[-.256,.023,.194],[-.25,.023,.219],[-.23,.023,.232],[.23,.023,.232],[.25,.023,.219],[.256,.023,.194]],.0129);
 rod([-.232,.374,-.145],[.232,.374,-.145],.012);
 rod([-.242,.396,.161],[.242,.396,.161],.011);
 box([0,.383,-.004],[.48,.175,.436]);
 box([0,.716,.218],[.453,.516,.106]);
 k.floor('shadow',x-.395,z-.37,x+.395,z+.37,Y+.002,0x211f1f,.79,.74,0,0)
}
function upholstery(k,g,seats){
 const T=k.T,geometry=new T.BufferGeometry(),pos=[],uv=[],col=[],idx=[];
 // Moulded leather with three stitched channels. A shared indexed patch
 // gives continuous normals as the highlight crosses a raised channel.
 const nx=36,ny=20;
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const t=j/ny,u=i/nx*2-1,m=Math.abs(u);
    const rounded=.008*(1-u*u)*Math.sin(t*PI);
    const h=.533+t*.426;
    const roll=.039*Math.sin(t*PI)+.019*Math.sin(t*2*PI);
    const join=Math.exp(-((m-.333)**2)/.00091),pinch=join*Math.sin(t*PI)**.44;
    const lobes=Math.sin((u+.333)*PI*1.5)**2;
    const v=.131+.035*t-.028*u*u-roll+pinch*.014+.011*lobes+rounded;
    pos.push(u*(.213+.004*Math.sin(t*PI)),h,v);uv.push(.418*u,.864*t);
    const vcol=.024-.014*pinch;
    col.push(vcol,vcol*1.014,vcol*1.083);
    if(i<nx&&j<ny){
       const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;
       idx.push(a,c,b,b,c,d)
    }
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));
 geometry.setIndex(idx);geometry.computeVertexNormals();
 const mesh=new T.InstancedMesh(geometry,k.mat.cseLeather,seats.length);
 const M=new T.Matrix4();
 for(const [i,{x,z,a}]of seats.entries()){
    M.makeRotationY(room.a-a);M.setPosition(...room.v(x,Y,z));
    mesh.setMatrixAt(i,M)
 }
 mesh.name='443B · 软包绗线';mesh.receiveShadow=true;mesh.computeBoundingSphere();g.add(mesh)
}
export function chairs(k,g){
 const rng=rand(443042);
 const seats=[],patches=[];
 const add=(x,z,a,row,no,bank,edge)=>{
    visitorChair(k,x,z,a);patches.push({x,z,a});
    k.seat(x,Y+.477,z,a,row<3?'443B 会议席':'443B 旁听席');
    const s=k.out.seating.at(-1);
    Object.assign(s,{rowBank:bank,rowIndex:no,cseSeat:[row,no],cseEdge:edge,essStationery:true});
    seats.push(s)
 };
 const {x,w,z,end}=table;
 for(const side of [-1,1]){
    const bank={depth:.543};
    for(let j=0;j<8;j++){
       const d=.346+.019*(rng()-.5);
       const a=-side*(PI/2-.036)+.049*(rng()-.5);
       add(x+side*(w*.5+d),z+(j+.5)*(end-z)/8,a,side<0?0:1,side<0?j:7-j,bank,d)
    }
 }
 const bank={depth:.51};
 for(let j=0;j<3;j++)add(x+(j-1)*.656,end+.351,.041*(rng()-.5),2,j,bank,.351);
 const rows=[[3,-R+.319,1.912,12,.658],[4,R-.319,3.488,8,.645]];
 for(const [row,x,z,n,pitch]of rows){
    const bank={depth:.504};
    for(let j=0;j<n;j++){
       const a=(x<0?1:-1)*(PI/2-.043)+.039*(rng()-.5);
       add(x,z+pitch*j,a,row,x<0?j:n-1-j,bank,0)
    }
 }
 upholstery(k,g,patches);return seats
}

