// Optional movable items on the reading shelf. Their covers use the same original botanical atlas.
export function fieldProps(k){
 const {out,T,box,face,beam,shape}=k;
 const loose=out.loose=new T.Group();loose.name='步道公园 · 观察手记与水壶';
 out.toys=[];out.parkToys=[];
 const before=out.tick;
 out.tick=(dt,t,x,y,z,n)=>{
   before(dt,t,x,y,z,n);
   for(let toy of out.toys){
      const p=toy.mesh.position;
      if(toy.enabled!==false&&toy.mesh.parent===loose)toy.mesh.visible=(x-p.x)**2+(z-p.z)**2<96**2;
      else if(toy.enabled!==false)toy.mesh.visible=true
   }
 };
 function put(f,y,id,x,name,size,props,fn){
   const pos=f.at(x,y+size[1]*.5+.003,.211),mesh=new T.Group();
   mesh.name=name;mesh.position.fromArray(pos);mesh.rotation.y=f.a;loose.add(mesh);
   k.under(mesh,fn);
   out.toys.push({name,label:'拿起'+name,mesh,pos,size,yaw:f.a,friction:.644,bounce:.084,drag:.091,...props});
   out.parkToys.push({pos:f.at(x,y-.751,1.317),focus:pos,deck:id})
 }
 k.fieldShelf=(f,y,i)=>{
   if(![0,3,4,6].includes(i))return;
   let bottom=y+.749;
   f.box('boards',0,bottom-.025,.201,1.178,.05,.372,0xfce4cc,true);
   for(let d of [-.409,.409]){
      k.beam('steel',f.at(d,bottom-.074,.318),f.at(d,bottom-.291,.048),.012,0x757975);
      f.box('rail',d,bottom-.067,.191,.033,.027,.311,0x494e46)
   }
   if(i===3||i===4){
      const bg=i===3?0xb15539:0x426872,metal=0xacb4ad;
      put(f,bottom,i,.344,'运动水壶',[.074,.226,.074],{mass:.386,radius:.037,cylinder:[.226,.037]},()=>{
         const body=(y,top,r,t,c,id='steel')=>beam(id,[0,y,0],[0,top,0],r,c,t,28);
         body(-.113,-.101,.034,1.089,metal);
         body(-.102,.064,.037,1,bg,'rail');
         body(.064,.081,.037,.723,bg,'rail');
         body(.081,.09,.026,1,metal);
         body(.09,.113,.03,1,0x32393a,'rail');
         for(let a of [-.095,.059])body(a,a+.003,.0374,1,metal);
         for(let h=0;h<17;h++){
            const a=2*Math.PI*h/17;
            box('rail',.03*Math.sin(a),.101,.03*Math.cos(a),.0024,.02,.0016,0x505254,a)
         }
      })
   }else{
      const w=.162,h=.024,d=.229,c=i===0?0x365842:0x76503e;
      put(f,bottom,i,-.274,i===0?'荔枝观察簿':'林下植物手记',[w,h,d],{mass:.279,radius:.088},()=>{
         box('aggregate',0,0,0,w-.006,h-.004,d-.007,0xf8f1dc);
         box('rail',-w*.5+.003,0,0,.006,h,d,c);
         for(let s of [-1,1])box('rail',0,s*(h*.5-.0012),0,w,.0024,d,c);
         box('steel',0,.0126,-.083,.122,.001,.0017,0xc6aa75);
         box('steel',0,.0126,.081,.122,.001,.0017,0xc6aa75);
         box('rail',.064,.0131,0,.008,.0021,d+.002,0x273a30);
         face('botany',[-.058,.013,.061],[.048,.013,.061],[.048,.013,-.062],[-.058,.013,-.062],0xfff0cc,k.materials.leafUV(i===0?0:1))
      })
   }
 };
}
