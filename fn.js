/* Functions reveal, photo slots, background parallax and the last screen. */
(()=>{
// photos, dates and places come from details.js
for(const f of document.querySelectorAll('[data-photo]')){const d=(window.WEDDING||{})[f.dataset.photo]||{},card=f.closest('.fcard');
const info=document.createElement('div');info.className='info';
for(const t of['📅 तारीख: '+(d.date||'जल्द बताई जाएगी'),'📍 स्थान: '+(d.place||'जल्द बताया जाएगा')]){const p=document.createElement('p');p.textContent=t;info.append(p)}
card.append(info);if(!d.photo)continue;
const i=new Image();i.alt=card.querySelector('h3').textContent;i.onload=()=>f.replaceChildren(i);i.src=d.photo}
const scroller=$('#s7'),func=$('#func');
if('IntersectionObserver'in window){scroller.classList.add('js-r');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||e.target.classList.contains('in'))return;e.target.classList.add('in');
if(!still&&e.target.classList.contains('fcard')){const r=e.target.getBoundingClientRect(),o=cv.getBoundingClientRect();for(let i=0;i<30;i++)mk(r.left-o.left+Math.random()*r.width,Math.max(0,r.top-o.top),0,(Math.random()-.5)*2,Math.random()*1.5,60)}}),{root:scroller,rootMargin:'0px 0px -15% 0px'});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
$('#replay').addEventListener('click',()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.remove('in')))}
// the night sky repeats and drifts more slowly than the cards
let queued=false;
scroller.addEventListener('scroll',()=>{if(queued||still)return;queued=true;requestAnimationFrame(()=>{queued=false;
func.style.backgroundPositionY=-(func.getBoundingClientRect().top-scroller.getBoundingClientRect().top)*.4+'px'})},{passive:true});
// guests get the invitation's own address, or the claude.ai link when viewed there
const link=/claude/.test(location.hostname)?'https://claude.ai/artifact/8HjZTf4rFREKFzeApKPk1p':location.href;
$('#share').href='https://wa.me/?text='+encodeURIComponent(NAMES.groomHindi+' ❤️ '+NAMES.brideHindi+' के शुभ विवाह (21 अप्रैल 2027) का निमंत्रण: '+link);
})();
