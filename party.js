/* The song that starts as the dupatta lifts, and fireworks when the heart reaches 21. */
(()=>{
const song=$('#song'),btn=$('#sound');let started=false,off=false,unlocked=false;
// phones only allow sound after a touch, so the first touch readies the song silently
const unlock=()=>{if(unlocked||started)return;unlocked=true;song.muted=true;song.play().then(()=>{if(!started){song.pause();song.currentTime=0}song.muted=false}).catch(()=>{unlocked=false;song.muted=false})};
for(const t of['pointerup','touchend','click','keydown'])document.addEventListener(t,unlock,true);
const show=()=>btn.textContent=song.paused?'🔇':'🔊';
window.startSong=()=>{if(started)return;started=true;btn.hidden=false;song.muted=false;if(!off)song.play().then(show).catch(show)};
btn.onclick=()=>{off=!song.paused;off?song.pause():song.play().catch(()=>{});setTimeout(show,100)};
song.addEventListener('play',show);song.addEventListener('pause',show);
document.addEventListener('visibilitychange',()=>{if(!started||off)return;document.hidden?song.pause():song.play().catch(()=>{})});
// fireworks in the night sky above the calendar
const c=document.createElement('canvas'),x=c.getContext('2d');c.className='fireworks';$('#wcal .page-img').after(c);let raf;
window.fireworks=()=>{if(still)return;cancelAnimationFrame(raf);const w=c.width=c.clientWidth,h=c.height=c.clientHeight;let parts=[],rockets=[],frame=0;
const colors=['255,215,100','255,120,190','190,140,255','140,220,255','255,255,255'];
(function step(){frame++;x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';x.lineCap='round';
if(frame<480&&frame%22===1)rockets.push({x:w*(.12+Math.random()*.76),y:h,ty:h*(.15+Math.random()*.5),c:colors[rockets.length+frame&3]});
rockets=rockets.filter(r=>{r.y-=h/45;x.strokeStyle=`rgba(${r.c},.9)`;x.lineWidth=2.5;x.beginPath();x.moveTo(r.x,r.y);x.lineTo(r.x,r.y+16);x.stroke();if(r.y>r.ty)return true;
for(let i=0;i<64;i++){const a=i/64*6.283,v=(.45+Math.random()*.55)*w*.011;parts.push({x:r.x,y:r.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:55+Math.random()*25,c:i%5?r.c:colors[4]})}return false});
parts=parts.filter(p=>--p.life>0);for(const p of parts){p.vx*=.965;p.vy=p.vy*.965+.05;p.x+=p.vx;p.y+=p.vy;x.strokeStyle=`rgba(${p.c},${Math.min(1,p.life/40)})`;x.lineWidth=2.4;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*3,p.y-p.vy*3);x.stroke()}
if(frame<480||parts.length||rockets.length)raf=requestAnimationFrame(step);else x.clearRect(0,0,w,h)})()};
$('#replay').addEventListener('click',()=>{cancelAnimationFrame(raf);x.clearRect(0,0,c.width,c.height)});
})();
