// One local reader per campus session. The owner of each copy is recorded
// on its book tag. A foreign volume can be read and queried at a different
// library, but check-in and check-out are routed to the original library.
import {D} from '../src/base.js';
export function readerAccount(location,toys){
 let source,count,cache;
 function allBooks(){
  const shelf=D.toys?.length?D.toys:typeof toys==='function'?toys():toys;
  if(source!==shelf||count!==shelf.length){
    source=shelf;count=shelf.length;cache=shelf.filter(o=>o.reading);
  }
  return cache;
 }
 const account=()=>allBooks().filter(o=>o.reading.borrowed);
 const foreign=list=>list.find(o=>o.reading.library&&o.reading.library!==location);
 function onTray(centre,co,si,belt){
  const current=[];
  for(const book of allBooks()){
   if(book.enabled===false||!book.body?.isEnabled())continue;
   const p=book.body.translation();
   if(p.y<centre[1]-.004||p.y>centre[1]+.195)continue;
   const dx=p.x-centre[0],dz=p.z-centre[2],u=dx*co-dz*si,v=dx*si+dz*co;
   if(Math.abs(u)>(belt?.348:.373)||v<-.061||v>.494)continue;
   const r=book.body.rotation();
   if(Math.abs(1-2*(r.x*r.x+r.z*r.z))<.89)continue;
   current.push(book);
  }
  return current;
 }
 const homeName=o=>o.reading.library+'图书馆';
 const redirect=o=>o.reading.library==='涵泳'?'请在涵泳图书馆内阅览':'请回'+homeName(o)+'办理';
 function connectTrays(counters){
  const local=typeof toys==='function'?toys():toys;
  connectBorrowingPads(local,counters);
 }
 return {allBooks,account,foreign,onTray,homeName,redirect,location,connectTrays};
}

// The WeakMap keeps object references out of saved reading records and lets
// the complete set of counters go away when the current scene is unloaded.
const branchPads=new WeakMap();
function nearbyPads(book){
 const branches=new Set(),result=[];
 const include=source=>{
  if(source&&!branches.has(source)){branches.add(source);result.push(...source)}
 };
 include(branchPads.get(book));
 for(const o of D.toys||[])if(o.reading)include(branchPads.get(o));
 return result;
}
export function connectBorrowingPads(toys,counters=[]){
 const guides=counters.map(m=>{
   const a=m.W(0,m.top,0),b=m.W(0,m.top,1);
   return {m,center:m.W(0,m.top,m.belt?.198:.239),s:b[0]-a[0],c:b[2]-a[2]};
 });
 for(const book of toys){
   if(!book.reading)continue;
   branchPads.set(book,guides);
   let rest=null;
   book.supportTarget=(eye,look)=>{
        rest=null;
        book.col?.setContactSkin?.(0);
        // Find all branches that belong to this active campus, including
        // a branch instantiated after this particular book was constructed.
        for(const {m,center,s,c} of nearbyPads(book)){
          const [x,y,z]=center;
          const dx=eye.x-x,dz=eye.z-z;
          const along=s*dx+c*dz,side=c*dx-s*dz;
          if(eye.y<y+.431||eye.y>y+1.211||Math.abs(side)>.318||
             along<.347||along>.789||s*look.x+c*look.z>-.46)continue;
          // A 1.45 mm contact margin limits accumulated compression in piles.
          if(!m.belt)book.col?.setContactSkin?.(.00145);
          const pile=m.onTray();
          if(!pile.length)return center;
          if(m.belt||pile.length>=5)return;
          // Only the top, nearly level book on a flatbed can support a second.
          const a=pile.reduce((a,b)=>a.body.translation().y>b.body.translation().y?a:b);
          const p=a.body.translation(),q=a.body.rotation(),v=a.body.linvel(),w=a.body.angvel();
          if(q.x*q.x+q.z*q.z>.00044||Math.hypot(v.x,v.y,v.z)>.021||Math.hypot(w.x,w.y,w.z)>.108)return;
          if(Math.hypot(x-p.x,z-p.z)>.136||p.y-y>.142)return;
          rest=a.col;
          return [p.x,p.y+.0165,p.z];
        }
   };
   book.isBookSupport=col=>rest!=null&&rest.handle===col.handle;
 }
}
