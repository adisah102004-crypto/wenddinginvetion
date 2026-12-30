/* Arch scratch card: the couple photo sits under the glitter. Shown after the scroll unrolls. */
(()=>{
const after=$('#after'),sc=$('#scratch'),g=sc.getContext('2d'),touch=document.querySelector('.touch'),art=new Image();
let last=null,down=false,found=false,total=1;art.src='glitter.jpg';
const solid=()=>{const d=g.getImageData(0,0,466,780).data;let n=0;for(let i=3;i<d.length;i+=64)if(d[i]>128)n++;return n};
function paint(){found=false;after.classList.add('sealed');sc.closest('.arch').classList.remove('alive');sc.style.opacity=1;sc.style.pointerEvents='';touch.style.opacity=1;
g.globalCompositeOperation='source-over';g.clearRect(0,0,466,780);g.drawImage(art,0,0,466,780);total=solid()}
function rub(e){const r=sc.getBoundingClientRect(),p=[(e.clientX-r.left)*466/r.width,(e.clientY-r.top)*780/r.height];
g.globalCompositeOperation='destination-out';g.lineWidth=80;g.lineCap='round';g.beginPath();g.moveTo(...(last||p));g.lineTo(p[0]+.1,p[1]);g.stroke();last=p}
function check(){if(!down)return;down=false;last=null;if(found||solid()>total*.5)return;found=true;sc.style.opacity=0;sc.style.pointerEvents='none';after.classList.remove('sealed');sc.closest('.arch').classList.add('alive');
const r=sc.getBoundingClientRect(),o=cv.getBoundingClientRect();for(let i=0;i<60;i++){const a=Math.random()*7;mk(r.left-o.left+r.width/2,r.top-o.top+r.height/2,0,Math.cos(a)*3,Math.sin(a)*3,60)}}
sc.onpointerdown=e=>{down=true;touch.style.opacity=0;sc.setPointerCapture(e.pointerId);rub(e)};
sc.onpointermove=e=>{if(down)rub(e)};sc.onpointerup=sc.onpointercancel=check;
const openLetter=orn.onclick;
orn.onclick=()=>{const fresh=letter.hidden;openLetter();if(fresh)unfold.eventCallback('onComplete',()=>{page.style.scrollBehavior='';
(art.decode?art.decode():Promise.resolve()).then(()=>{paint();after.hidden=false;gsap.fromTo(after,{autoAlpha:0,y:60},{autoAlpha:1,y:0,duration:1.5,ease:'power2.out'})})})};
$('#replay').addEventListener('click',()=>{after.hidden=true});
})();
