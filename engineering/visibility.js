// Keep stairwells, open bridges and split-level galleries visible above and below the eye.
// A solid slab screens the lights and furniture on adjacent storeys. Visibility never
// changes the colliders, seat map or door state.
export function sectionTest(name,area,y0,y1,r){
 const [x,z,u,v]=area;
 const northStand=z>=40&&v<107;
 const floorArtwork=name.startsWith('楼梯厅饰面');
 const flatRoom=/^443B |^529 |^804 |^协作中心|^南楼一层咖啡店|^东厅玻璃门内|^八楼交流区/.test(name);
 const overhead=/办公廊|走廊照明|房门|楼梯厅饰面|办公室过道照明|学术廊|公共走廊/.test(name);
 const atrium=overhead&&!floorArtwork&&(northStand&&y0<11||!northStand&&y0>14&&y0<21);
 const pad=flatRoom?1.12:overhead?(atrium?5.53:1.465):name.includes('楼梯 ')?5.74:r*.61;
 const lecture=name.startsWith('813'),board=name.startsWith('812');
 const outside=/连廊|车棚|新植树|屋面设备|桥下植栽/.test(name);
 return (a,h,b)=>{
   if(a<x-r||a>u+r||b<z-r||b>v+r||h<y0-pad||h>y1+pad)return false;
   if(floorArtwork&&b>106.2&&b<136.2)return false;
   if(h>33&&h<37.3){
     if(lecture&&a<13.53&&b>154.51&&b<161.799)return false;
     if(board&&a<17.01&&b<154.151&&b>136.728)return false;
   }
   if(outside&&a>.43&&a<23.034){
     if(h>33.14&&h<37.1&&a<13.49&&b>137.108&&b<161.721)return false;
     if(h>13.14&&b>41.1&&b<85.1&&a<16.42)return false;
     if(h>10.65&&b>153.06&&b<189.11&&a<18.59&&name.startsWith('连廊'))return false
   }
   if(outside&&a>26.7&&a<93.21&&b>147.81&&b<153.41&&h>0&&h<10.23)return false;
   return true
 }
}
