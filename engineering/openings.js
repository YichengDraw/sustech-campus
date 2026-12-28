// Offsets in metres from each straight facade's first tangent point.
// Rectified architect photographs in qa/strip-*.jpg, including the
// non-repeating windows under the sloped north parapet.
const repeat=(start,count,spacing=6.02)=>Array.from({length:count},(_,i)=>start+i*spacing);
const rich=(xs,width=4.339)=>xs.map(x=>[x,width]);
function outerNorth(j){
 const narrow=rich([3.48,11.788,18.21,22.212],1.612);
 if(j<3){
    const tall=rich(repeat(25.394,30,3.052),1.542);
    return [...narrow,...tall];
 }
 const endGroup=rich(repeat(79.924,6,6.338));
 if(j===10)return endGroup;
 if(j===9)return [...rich([47.325,53.348,65.416,71.454]),...endGroup];
 const field=rich(repeat(28.67,8,6.079));
 if(j===3)return [...narrow,...field,...rich([79.94,86.28]),...rich(repeat(91.417,8,3.141),1.536)];
 return [...narrow.slice(j===8?2:j===7?1:0),...field,...endGroup]
}
function outerWest(j){
 if(j===10)return rich([8.667,14.49],4.307);
 const inner=rich([32.024,37.488,45.733],1.803);
 const strip=rich(repeat(2.865,5,5.817),4.262);
 const rear=rich(repeat(51.979,8,5.932));
 if(j===9)return [...strip,...inner.slice(0,2),...rich([51.979,57.911,69.775])];
 if(j===8)return [...strip,...inner,...rear];
 if(j>=4)return [...strip,...inner,...rear];
 if(j===3)return [...rich(repeat(1.647,10,2.942),1.541),...inner,...rich(repeat(50.696,16,2.98),1.541)];
 return [...rich(repeat(1.647,10,2.942),1.541),...inner,...rich(repeat(50.696,16,2.98),1.541)];
}
const northCourt=j=>{
 if(j<=2)return null;
 let start=rich([2.938,8.857,14.776]);
 let shaft=rich([19.784,23.016,26.868],1.553);
 let first=rich(repeat(31.434,8,6.038));
 let last=rich([79.619,85.645,91.688,97.719]);
 if(j===10)return [...start,...shaft];
 if(j===9)return [...start,...shaft,first[0],first[1],first[3]];
 if(j===8)return [...start,...shaft,...first,last[1]];
 if(j===3)return [...rich(repeat(1.477,9,3.056),1.54),...first,...last];
 return [...start,...shaft,...first,...last]
};
const southCourt=j=>{
 if(j<=3)return null;
 let slots=rich(repeat(3.123,14,6.197));
 if(j>=10)return [];
 if(j===9)return slots.slice(-2);
 if(j===8)return [slots[5],slots[6],...slots.slice(-5)];
 if(j===7)return [slots[0],...slots.slice(2)];
 return slots
};
export function bays(edge,j,a,b){
 const seq=(edge===7?outerNorth:edge===0?outerWest:edge===5?northCourt:edge===3?southCourt:null)?.(j);
 if(!seq)return null;
 const keep=seq.filter(([m,w])=>m-w/2>a+.082&&m+w/2<b-.081);
 if(!keep.length)return [];
 return keep.map(([m,w],i)=>[i?(keep[i-1][0]+m)/2:a,i+1<keep.length?(keep[i+1][0]+m)/2:b,m,w])
}
export function paleBase(edge,j,m){
 if(j>3)return false;
 if(edge===7)return j===3?m>89.1:m>17.1;
 if(edge===0)return true;
 if(edge===5)return j===3?m<29.18:m<87.3;
 return j<=2||m>66.17
}
