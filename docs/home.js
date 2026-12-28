const find=s=>document.querySelector(s);
const scenes=[['03','大沙河谷'],['08','校名石'],['07','一号桥'],['25','一丹南立面'],['28','一丹图书馆'],['51','阅湖'],['56','四号桥'],['68','一丹夜色']];
let index=0;
function show(step){
 index=(index+scenes.length+step)%scenes.length;
 const [code,name]=scenes[index];
 find('#still').src=code==='07'?'landscapes/gate.jpg':'landscapes/'+code+'.webp';
 find('#still').alt=name;
 find('#still').dataset.code=code;
 find('#caption').textContent='0'+(index+1)+'　/　'+name;
}
find('#prev').onclick=()=>show(-1);
find('#next').onclick=()=>show(1);
const cinema=find('#cinema'),video=find('video');
find('#watch').onclick=()=>{
 cinema.showModal();
 if(!video.src)video.src='intro.mp4?v=4';
 video.play().catch(()=>{});
};
cinema.onclose=()=>video.pause();
find('#how').onclick=()=>find('#guide').showModal();
for(const button of document.querySelectorAll('.close'))button.onclick=()=>button.closest('dialog').close();
document.addEventListener('keydown',e=>{
 if(find('dialog[open]'))return;
 if(e.key==='ArrowLeft')show(-1);
 if(e.key==='ArrowRight')show(1);
});
