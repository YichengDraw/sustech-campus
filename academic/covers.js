// Original illustrative talks. Match the proportions and brightness of the
// public room photographs without reproducing personal names or portraits.
import {CN,Song} from '../science/materials.js';
export function coverPage(c,w,h,theme,data){
 const topic=data.topics[0];
 c.save();c.scale(w/960,h/540);
 const text=(s,x,y,size,color,weight=500,align='center',limit=850,font=CN)=>{
   c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.textAlign=align;
   c.textBaseline='middle';c.fillText(s,x,y,limit)
 };
 const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
 const stroke=(x1,y1,x2,y2,color,d=1)=>{
   c.strokeStyle=color;c.lineWidth=d;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 };
 const ribbon=(start,base,color,n)=>{
   c.beginPath();c.moveTo(0,base);
   c.bezierCurveTo(290,base-start,579,base+start,960,base-23);
   c.strokeStyle=color;c.lineWidth=n;c.stroke()
 };
 box(0,0,960,540,'#fbfbfa');
 if(theme===0){
    const cyan='#158caf',dark='#235261';
    text('人文南科',52,42,25,dark,685,'left');
    text('人文社会科学学院',181,45,17,'#7498a6',470,'left');
    box(45,82,696,97,cyan);
    text(topic[0],68,132,48,'#ffffff',720,'left',664,Song);
    box(45,189,415,37,'#47a0bd');
    text(topic[1],63,207,21,'#ffffff',565,'left',389);
    const note=[
      '从校园步道出发，顺着廊道走进庭院。',
      '留意挑檐下的阴影、墙面的反光和树冠间的天空。',
      '天气变化时，哪些地方仍适合停留、阅读和交谈？'
    ];
    note.forEach((s,i)=>text(s,48,289+35*i,18,'#476470',450,'left',555));
    text('建筑与日常',899,111,23,cyan,660,'right',153);
    // A miniature elevation of a shaded gallery with its courtyard tree.
    c.strokeStyle=cyan;c.lineWidth=3;c.beginPath();c.moveTo(631,281);
    c.lineTo(733,220);c.lineTo(893,220);c.lineTo(920,258);c.stroke();
    for(let j=0;j<6;j++){
       let x=669+43*j;
       stroke(x,272,x,369,cyan,4);
       if(j<5)box(x+5,276,34,92,j%2===0?'#dcebf0':'#eff7f9')
    }
    stroke(651,269,906,269,cyan,5);stroke(639,373,916,373,cyan,4);
    c.fillStyle='#aad3d0';c.beginPath();c.arc(799,266,58,0,Math.PI*2);c.fill();
    stroke(798,270,798,377,'#448b84',4);stroke(798,300,770,270,'#448b84',3);
    stroke(46,449,915,449,'#9ac6d0');
    text('南方科技大学  ·  人文讲堂',46,480,18,cyan,565,'left');
    text('课堂演示',916,480,15,'#7b8b93',425,'right')
 }else if(theme===2){
    const tint=c.createLinearGradient(0,0,0,540);
    tint.addColorStop(0,'#5787bf');tint.addColorStop(.52,'#74a5d6');tint.addColorStop(1,'#4679af');
    box(0,0,960,540,tint);
    for(let i=0;i<18;i++)ribbon(164-i*6,456+i*4,'rgba(209,235,251,.38)',1.3);
    for(let i=0;i<8;i++)ribbon(-99-i*5,42+i*8,'rgba(184,213,246,.27)',1);
    text('南方科技大学',480,111,26,'#f7fcff',590);
    text(topic[0],480,218,66,'#ffffff',725);
    text(topic[1],480,302,37,'#f9fbff',565);
    stroke(423,356,537,356,'#d2f1ff',2);
    text(data.title+'  ·  演示',480,402,21,'#e6f2ff',510)
 }else{
    const ink=theme===1?'#324b6b':'#3c4572',lighter='#6e7795';
    text('SUSTech',50,49,28,ink,745,'left',146,'sans-serif');
    text('南方科技大学',185,51,17,lighter,520,'left');
    stroke(48,86,905,86,'#91a2be',1.4);
    text(topic[0],480,192,53,ink,695);
    text(topic[1],480,262,25,lighter,510);
    text(data.subtitle,480,326,18,ink,445);
    if(theme===3){
      // Stylised line elevation, from low lecture rooms to science towers.
      const tones=['#86adb9','#6a96aa','#aba2bb','#807db3','#827ba0','#99c4c3'];
      const roofs=[[33,73,28],[112,67,62],[182,61,49],[266,123,35],[417,76,33],
       [550,42,48],[599,95,71],[706,49,114],[766,63,93],[833,58,161],[891,48,57]];
      for(const [k,[x,a,b]]of roofs.entries()){
         const color=tones[k%tones.length];
         box(x,490-b,a,b,color);box(x-3,490-b,a+6,3,color);
         for(let i=6;i<b-7;i+=10)box(x+3,490-b+i,a-6,3,'#dae2ea');
         for(let n=8;n<a-3;n+=13)box(x+n,490-b,2,b,color)
      }
      for(let i=0;i<13;i++)ribbon(67-i*4,498+i*3,tones[i%6],1.2);
      box(0,535,960,5,'#8195bc')
    }else{
      stroke(416,367,544,367,'#9aa7c4',2);
      text('校园漫游  ·  交流与讨论',480,417,18,lighter,415);
      box(0,513,960,27,'#e3e9f0');box(0,511,960,2,'#839cb8')
    }
 }
 c.restore()
}
