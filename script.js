const $=s=>document.querySelector(s),BG="ribbon.jpg",CLEAN="ribbon-back.jpg";
const mir=p=>p.map(([x,y])=>[900-x,y]);
const loop=[[160,700],[175,655],[235,562],[322,572],[425,672],[388,705],[388,765],[405,792],[345,882],[222,898],[175,800],[215,770],[165,728]];
const tail=[[72,1008],[225,888],[345,875],[400,788],[450,812],[435,885],[385,955],[300,1085],[198,1182],[172,1032]];
const band=[[0,662],[166,682],[166,728],[216,770],[178,800],[182,822],[0,840]];
const broochP=[[358,635],[544,635],[546,800],[482,852],[482,1012],[420,1012],[420,852],[356,800]];
const P={};
Object.entries({bandL:band,bandR:mir(band),tailL:tail,tailR:mir(tail),loopL:loop,loopR:mir(loop),brooch:broochP}).forEach(([k,p])=>{
const d=document.createElement('div');d.className='l pc';d.style.backgroundImage=`url(${BG})`;
d.style.clipPath=`polygon(${p.map(([x,y])=>x/9+'% '+y/16+'%').join()})`;d.style.transformOrigin='50% 46%';$('#pieces').append(d);P[k]=d});
$('#full').style.backgroundImage=`url(${BG})`;$('#clean').style.backgroundImage=`url(${CLEAN})`;
const cv=$('#fx'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,a=[];
function size(){W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight}addEventListener('resize',size);size();
const mk=(x,y,petal,vx,vy,life)=>a.push({x,y,petal,vx,vy,life,r:Math.random()*6,s:petal?5+Math.random()*5:1+Math.random()*2});
if(!still)for(let i=0;i<44;i++)mk(Math.random()*W,Math.random()*H,i<22,(Math.random()-.5)*.4,i<22?.6+Math.random()*.5:-.25,1e9);
(function draw(){c.clearRect(0,0,W,H);a=a.filter(p=>p.life-->0);for(const p of a){if(p.top)continue;p.x+=p.vx;p.y+=p.vy;p.r+=.02;
if(p.y>H+12)p.y=-10;if(p.y<-12&&p.life>1e6)p.y=H;c.beginPath();
if(p.petal&&p.s>6.5&&bloom(p)){continue}if(p.petal){c.fillStyle=['#b57be0d9','#f29ac4d9','#fff6fbe6'][Math.floor(p.s*7)%3];c.ellipse(p.x+Math.sin(p.r)*14,p.y,p.s,p.s*.55,p.r,0,7)}
else{c.fillStyle=`rgba(255,226,140,${.45+.5*Math.sin(p.r*4)})`;c.arc(p.x,p.y,p.s,0,7)}c.fill()}spare();rain();requestAnimationFrame(draw)})();
const gates=['L','R'].map(s=>{const g=document.createElement('div'),bg=document.createElement('div');g.className='l gate '+s;bg.className='l';bg.style.backgroundImage=`url(${CLEAN})`;g.append(bg,P['band'+s]);$('#pieces').prepend(g);return g});
let tl,raf,playing=false;
const dup=$('#dup'),d=dup.getContext('2d'),silk={p:0};
// Sheer silk veil: one translucent shape with moving folds, lifted by silk.p
function cloth(now=0){const w=dup.clientWidth,h=dup.clientHeight,r=Math.min(devicePixelRatio,2),p=silk.p,t=still?0:now/900,lift=Math.sin(Math.PI*p);
if(dup.width!==Math.round(w*r)){dup.width=w*r;dup.height=h*r}d.setTransform(r,0,0,r,0,0);d.clearRect(0,0,w,h);
const hem=x=>h*1.06*(1-p)-h*.15*p+Math.sin(x*.04+t*2)*(3+9*lift)+Math.sin(Math.PI*x/w)*lift*h*.14;
const edge=()=>{d.beginPath();for(let x=-6;x<=w+6;x+=6)d.lineTo(x,hem(x))};
const g=d.createLinearGradient(0,0,w,0);for(let i=0;i<=24;i++){const s=Math.sin(i*1.9+Math.sin(i+t)*.8);g.addColorStop(i/24,`hsla(274,65%,${78+s*9}%,${.66-s*.07})`)}
edge();d.lineTo(w+6,-20);d.lineTo(-6,-20);d.fillStyle=g;d.fill();d.save();d.clip();
for(let i=0;i<7;i++){const x=(i+.5)*w/7;d.beginPath();d.moveTo(x,0);d.bezierCurveTo(x+22*Math.sin(t+i),h*.3,x-22*Math.sin(t+i*2),h*.6,x+12*Math.sin(t+i),h);d.lineWidth=7;d.strokeStyle='rgba(255,255,255,.17)';d.stroke()}
for(let row=0;row<10;row++)for(let col=0;col<5;col++){const x=(col+(row%2?.75:.25))*w/5+Math.sin(t+row)*4,y=(row+.5)/10*hem(x);
d.fillStyle='rgba(212,160,60,.55)';for(let k=0;k<5;k++){d.beginPath();d.arc(x+Math.cos(k*1.256)*5,y+Math.sin(k*1.256)*5,2.4,0,7);d.fill()}
d.fillStyle=`rgba(255,255,255,${Math.max(0,Math.sin(t*3+row*3+col))})`;d.fillRect(x+w/11,y+14,2,2)}
d.restore();
const gold=(width,color,dash)=>{d.lineWidth=width;d.strokeStyle=color;d.setLineDash(dash||[]);d.lineCap='round';d.stroke();d.setLineDash([])};
for(const x of[9,w-9]){d.beginPath();d.moveTo(x,0);d.lineTo(x,hem(x));gold(11,'#d2a047cc');gold(4,'#fff0b8',[1,11])}
d.save();d.translate(0,-10);edge();gold(16,'#cc9838');gold(7,'#ffe6a0',[2,9]);d.translate(0,-15);edge();gold(2,'#f4d27a');d.translate(0,31);edge();gold(6,'#ffd978',[1,10]);d.restore();
if(p<1)raf=requestAnimationFrame(cloth)}
const words='#s7 header>*,#hint';
function reset(){cancelAnimationFrame(raf);silk.p=0;gsap.set('#veil',{autoAlpha:1});gsap.set('#bless',{y:0});gsap.set(words,{autoAlpha:0});cloth()}
function build(){const t=gsap.timeline({paused:true,defaults:{ease:'power2.inOut'}});
t
// gates open from the middle
.to(gates[0],{rotationY:-108,duration:2,ease:'power2.inOut'},3).to(gates[1],{rotationY:108,duration:2,ease:'power2.inOut'},3)
.set('#s1',{autoAlpha:0},5.05)
.fromTo('#heart',{scale:0},{scale:1,duration:1.2,ease:'back.out(1.4)'},4.2)
.fromTo('.door.left',{rotationY:0},{rotationY:-108,duration:1.1},5.4).fromTo('.door.right',{rotationY:0},{rotationY:108,duration:1.1},5.4)
.fromTo('#bless h3,.flw,#gayatri',{autoAlpha:0},{autoAlpha:1,duration:.8},5.8)
// short blessing, then the veil rises
.call(()=>window.startSong&&startSong(),null,11.4)
.to(silk,{p:1,duration:4,ease:'power1.inOut'},11.4).to('#bless',{y:()=>-dup.clientHeight*1.15,duration:4,ease:'power1.inOut'},11.4)
.set('#veil',{autoAlpha:0},15.4)
.fromTo(words,{y:16},{autoAlpha:1,y:0,duration:.7,stagger:.22},14.9);
return t.timeScale(still?3:1)}
function open(){if(playing)return;playing=true;if(!still)for(let i=0;i<60;i++){const g=Math.random()*7,v=1+Math.random()*4;mk(W/2,H*.46,0,Math.cos(g)*v,Math.sin(g)*v,70)}tl.play()}
$('#bow').onclick=$('#tap').onclick=open;
$('#hint').onclick=()=>$('#royal').scrollIntoView({behavior:'smooth',block:'start'});
$('#replay').onclick=()=>{closeLetter();playing=false;tl.pause(0);$('#s7').scrollTop=0;reset();gsap.set('#s1,#tap,#full,#clean',{autoAlpha:1})};
Promise.all([BG,CLEAN,'ganesha.jpg','hero.jpg','court-sky.jpg','jhumar.png'].map(src=>new Promise((ok,no)=>{const i=new Image();i.onload=ok;i.onerror=no;i.src=src}))).then(()=>{
if(!window.gsap)throw 0;tl=build();reset();$('#load').remove()}).catch(()=>$('#load').textContent='Could not load. Check your connection and refresh.');

// Hanging ornament and royal letter
const letter=$('#letter'),orn=$('#orn');let sway;
function swing(a){sway&&sway.kill();sway=gsap.timeline()
.to('#swing',{rotation:a,duration:.35,ease:'sine.out'}).to('#swing',{rotation:0,duration:2.4,ease:'elastic.out(1,.25)'})}
let unfold;const paper=$('#paper'),rodEnd=$('#rodEnd'),page=$('#s7');
function closeLetter(){unfold&&unfold.kill();page.style.scrollBehavior='';letter.hidden=true;orn.setAttribute('aria-expanded','false')}
function sparkle(){const box=rodEnd.getBoundingClientRect(),s=cv.getBoundingClientRect();
for(let i=0;i<30;i++)mk(box.left-s.left+Math.random()*box.width,box.top-s.top,0,(Math.random()-.5)*2,-Math.random()*1.6,45+Math.random()*40)}
// The paper is revealed from the top while the lower rod rolls down with it
const roll={p:0};
function draw(){const rest=(1-roll.p)*paper.offsetHeight;paper.style.clipPath=`inset(0 -5% ${(1-roll.p)*100}% -5%)`;
gsap.set(rodEnd,{y:-rest,scaleY:1+(1-roll.p)*.9});gsap.set(paper,{rotationX:-14*Math.sin(Math.PI*roll.p)})}
orn.onclick=()=>{swing(8);if(!letter.hidden)return;
letter.hidden=false;orn.setAttribute('aria-expanded','true');roll.p=0;draw();page.style.scrollBehavior='auto';
unfold=gsap.timeline({onComplete:()=>page.style.scrollBehavior=''})
.fromTo('#rodTop',{scaleX:0,autoAlpha:0},{scaleX:1,autoAlpha:1,duration:.8,ease:'back.out(1.5)'},.6)
.fromTo(rodEnd,{autoAlpha:0},{autoAlpha:1,duration:.4},1)
.to(page,{scrollTop:()=>$('#royal').offsetTop+letter.offsetTop-page.clientWidth*.03,duration:1.6,ease:'power2.inOut'},.9)
.to(roll,{p:1,duration:4.2,ease:'power1.inOut',onUpdate:draw},1.5)
.call(sparkle,null,2).call(sparkle,null,3.5).call(sparkle,null,5.6);
if(still)unfold.timeScale(5)};

// keep petals off text, people, buttons and the calendar
function spare(){const o=cv.getBoundingClientRect(),veiled=getComputedStyle(document.getElementById('veil')).visibility!=='hidden';
for(const e of document.querySelectorAll('.keep,#letter,#s7 header,#bless h3,#heart,.pill,#hint,#orn')){
if(veiled&&e.closest('#s7')||getComputedStyle(e).visibility==='hidden')continue;const r=e.getBoundingClientRect();if(r.height)c.clearRect(r.left-o.left,r.top-o.top,r.width,r.height)}}

// real blossoms from the garlands (var: the first frame runs before this line)
var sprites=new Image();sprites.src='flowers.png';
function flower(p,size){if(!sprites||!sprites.complete||!sprites.naturalWidth)return false;c.save();c.translate(p.x+Math.sin(p.r)*14,p.y);c.rotate(p.r);
c.drawImage(sprites,(Math.floor(p.s*13)%4)*96,0,96,96,-size/2,-size/2,size,size);c.restore();return true}
function bloom(p){c.closePath();return flower(p,p.s*2.6)}
// the chandelier shower is drawn last so it can fall across the opening letter
function rain(){for(const p of a){if(!p.top)continue;if(p.wait>0){p.wait--;p.life++;continue}p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.r+=.04;c.globalAlpha=Math.max(0,Math.min(1,p.life/40));flower(p,p.s*2.4);c.globalAlpha=1}}
