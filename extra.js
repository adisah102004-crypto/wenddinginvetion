/* Editable names, scroll lock during the opening, flower shower from the chandelier. */
(()=>{
const N=window.NAMES,h=document.querySelectorAll('#hero header h2');
h[0].textContent=N.groom;h[1].textContent=N.bride;
$('#gh').textContent=N.groomHindi;$('#bh').textContent=N.brideHindi;$('.ldate').textContent=N.lastDate;
$('#gcal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(N.groom+' & '+N.bride+' Wedding')+'&dates=20270421/20270422&location='+encodeURIComponent(window.ADDRESS);
const box=$('.names'),fit=()=>{box.style.fontSize='';let s=4.6;while(box.scrollWidth>box.clientWidth&&s>2.4){s-=.2;box.style.fontSize=s+'cqw'}};
new IntersectionObserver(([e])=>{if(e.isIntersecting)fit()}).observe(box);
// no scrolling until the dupatta has lifted
const page=$('#s7'),lock=()=>{page.scrollTop=0;page.classList.add('lock')};lock();
const wait=setInterval(()=>{if(!tl)return;clearInterval(wait);tl.eventCallback('onComplete',()=>page.classList.remove('lock'))},100);
$('#replay').addEventListener('click',lock);
// flowers tumble from the chandelier when it is touched
$('#orn').addEventListener('click',()=>{if(still)return;const r=$('#swing').getBoundingClientRect(),o=cv.getBoundingClientRect();
for(let i=0;i<70;i++)a.push({top:true,wait:i*3,x:r.left-o.left+r.width*(.1+Math.random()*.8),y:r.top-o.top+r.height*(.5+Math.random()*.4),vx:(Math.random()-.5)*2.6,vy:Math.random(),r:Math.random()*6,s:5+Math.random()*5,life:220})});
// blossoms burst from the parents' names as the scroll uncovers them
$('#orn').addEventListener('click',()=>{if(still||letter.dataset.bloomed)return;letter.dataset.bloomed=1;
const left=[...document.querySelectorAll('#paper p')].filter(e=>e.textContent.includes('श्रीमती'));
const timer=setInterval(()=>{const pr=paper.getBoundingClientRect(),o=cv.getBoundingClientRect();
for(let k=left.length-1;k>=0;k--){const r=left[k].getBoundingClientRect();if((r.bottom-pr.top)/pr.height>roll.p)continue;left.splice(k,1);
for(let i=0;i<34;i++)a.push({top:true,wait:0,x:r.left-o.left+r.width*(.15+Math.random()*.7),y:r.top-o.top+r.height/2,vx:(Math.random()-.5)*6,vy:-.5-Math.random()*2,r:Math.random()*6,s:4+Math.random()*5,life:110})}
if(!left.length||letter.hidden)clearInterval(timer)},80)});
$('#replay').addEventListener('click',()=>delete letter.dataset.bloomed);
})();
