/* The wedding scroll stays rolled until its cord is pulled. */
(()=>{
const card=$('#vcard'),dori=$('#dori'),rod=$('#rod2'),o={p:0};const after=$('#after');after.classList.add('tied');
let start=null,moved=false,opened=false;
function draw(){const edge=8+92*o.p;card.style.clipPath=`inset(-5% -10% ${100-edge}% -10%)`;
dori.style.top=edge+'%';rod.style.top=(edge-8)/100*card.offsetHeight+'px';
rod.style.opacity=o.p<.96?1:0;dori.style.opacity=o.p<.96?1:0;dori.style.pointerEvents=o.p<.96?'':'none'}
const to=(p,extra)=>gsap.to(o,{p,onUpdate:draw,...extra});
function open(){opened=true;after.classList.remove('tied');to(1,{duration:still?.3:2.2*(1-o.p)+.4,ease:'power2.inOut',onComplete:()=>{if(still)return;
const r=card.getBoundingClientRect(),c=cv.getBoundingClientRect();
for(let i=0;i<60;i++)a.push({petal:1,top:true,wait:0,x:r.left-c.left+Math.random()*r.width,y:Math.max(0,r.top-c.top)+Math.random()*r.height*.3,vx:(Math.random()-.5)*4,vy:-Math.random()*2,r:Math.random()*6,s:4+Math.random()*5,life:130})}})}
dori.onpointerdown=e=>{if(opened)return;gsap.killTweensOf(o);start=e.clientY;moved=false;dori.setPointerCapture(e.pointerId)};
dori.onpointermove=e=>{if(start===null)return;const d=e.clientY-start;if(d>6)moved=true;o.p=Math.min(.6,Math.max(0,d/(card.offsetHeight*.6)));draw()};
dori.onpointerup=dori.onpointercancel=()=>{if(start===null)return;start=null;
if(o.p>.2)open();else to(0,moved?{duration:.6,ease:'elastic.out(1,.5)'}:{keyframes:{p:[0,.1,0]},duration:.8})};
dori.onclick=e=>{if(!e.detail&&!opened)open()};
const reset=()=>{gsap.killTweensOf(o);o.p=0;opened=false;after.classList.add('tied');draw()};
$('#replay').addEventListener('click',reset);
// the card has no size until the section is revealed
new ResizeObserver(draw).observe(card);draw();
})();
