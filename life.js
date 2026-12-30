/* Moving fountain water and flickering lamps, painted over the pictures. */
(()=>{
// positions in each picture's own pixels
const jets=(l,r,top,bowl,base,w)=>[[l,top,bowl,base,w],[r,top,bowl,base,w]];
const court={W:900,H:1600,water:jets(170,737,790,905,962,80),
 lamps:[[153,335,75],[755,335,75],[117,1145,55],[787,1145,55],[40,1340,70],[862,1340,70],[280,1112,35],[638,1110,35],[310,915,28],[598,915,28]],
 flames:[[328,140],[358,128],[404,108],[454,95],[505,108],[549,128],[578,145]]};
const hero={W:900,H:1600,water:jets(128,772,730,822,868,62),
 lamps:[[152,305,72],[748,305,72],[132,1135,58],[775,1135,58],[38,1340,68],[862,1340,68]],
 flames:[[343,150],[372,140],[412,122],[449,112],[488,122],[528,140],[556,150]]};
const cal={...court,W:756,H:1344,water:jets(143,619,664,760,808,67),
 panel:[136,498,490,374],lamps:court.lamps.slice(0,6).map(v=>v.map(n=>n*.84)),flames:court.flames.map(v=>v.map(n=>n*.84))};
const frame={W:756,H:1344,lamps:[[127,290,62],[632,290,62],[95,955,42],[662,955,42]],flames:[[278,120],[305,108],[343,90],[381,82],[420,90],[458,108],[485,122]]};
const venue={W:900,H:1600,lamps:[[148,320,75],[765,320,75],[118,1150,60],[785,1150,60],[38,1340,72],[862,1340,72]]};
const thanks={W:900,H:1600,lamps:[[148,300,70],[755,300,70],[88,1075,42],[812,1075,42],[118,1345,58],[785,1345,58],[35,1525,65],[868,1525,65]]};
const scenes=[];
function add(host,art,after,view){if(!host)return;const c=document.createElement('canvas');c.className='life';
after?after.after(c):host.prepend(c);const s={c,x:c.getContext('2d'),art,view:view||[0,0,art.W,art.H],on:false};scenes.push(s);
new IntersectionObserver(([e])=>s.on=e.isIntersecting).observe(c)}
add($('#hero'),hero);add($('#royal'),court);
add($('#swing'),{W:900,H:1600,flames:court.flames},$('#swing img'),[295,0,317,335]);
for(const [sel,art] of[['.full.arch',frame],['#wcal',cal],['#venue',venue],['#thanks',thanks]])add($(sel),art,$(sel+' .page-img'));
function glow(x,X,Y,r,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,214,110,${a})`);g.addColorStop(.45,`rgba(255,160,50,${a*.35})`);g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}
function paint(s,t){const c=s.c,x=s.x,r=Math.min(devicePixelRatio,2),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(!w)return;
if(c.width!==w||c.height!==h){c.width=w;c.height=h}x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
const [vx,vy,vw,vh]=s.view;x.setTransform(w/vw,0,0,h/vh,-vx*w/vw,-vy*h/vh);x.globalCompositeOperation='lighter';
const flick=k=>.5+.28*Math.sin(t*9+k*2.3)+.16*Math.sin(t*23+k*5.1)+.06*Math.sin(t*41+k);
(s.art.lamps||[]).forEach(([X,Y,R],k)=>{const f=flick(k);glow(x,X,Y,R*(.85+.3*f),.25+.4*f)});
(s.art.flames||[]).forEach(([X,Y],k)=>{const f=flick(k+7),sway=Math.sin(t*7+k)*2.5,H=18+10*f;glow(x,X,Y,26+10*f,.35+.35*f);
 x.fillStyle=`rgba(255,200,80,${.75})`;x.beginPath();x.moveTo(X+sway,Y-H);x.quadraticCurveTo(X+9,Y-2,X,Y+6);x.quadraticCurveTo(X-9,Y-2,X+sway,Y-H);x.fill();
 x.fillStyle='rgba(255,255,220,.8)';x.beginPath();x.ellipse(X,Y,2.5,5,0,0,7);x.fill()});
x.lineCap='round';x.save();
if(s.art.panel){x.beginPath();x.rect(0,0,s.art.W,s.art.H);x.rect(...s.art.panel);x.clip('evenodd')}
(s.art.water||[]).forEach(([cx,top,bowl,base,W],k)=>{
 // jet: up from the bowl and arcing out; curtain: spilling from the bowl to the pool
 for(let i=0;i<150;i++){const jet=i<90,seed=(i*.618+k*.37)%1,dir=((i*.381)%1)*2-1,u=(t*(jet?.75:1.1)+seed)%1;
  const at=q=>{if(jet){const H=(bowl-top)*(.8+.2*((i*.27)%1));return[cx+dir*W*.75*q,bowl-4*H*q*(1-q)+(base-bowl)*q*q]}
   return[cx+(dir<0?-1:1)*W*(.34+.5*Math.abs(dir)*q),bowl+(base-bowl)*q*q]};
  const [a,b]=at(u),[d,e]=at(Math.max(0,u-.05));x.strokeStyle=`rgba(225,215,255,${jet?.85-.4*u:.6})`;x.lineWidth=jet?2.6:2;x.beginPath();x.moveTo(d,e);x.lineTo(a,b);x.stroke()}
 for(let i=0;i<4;i++){const u=(t*.6+i/4)%1;x.strokeStyle=`rgba(230,225,255,${.6*(1-u)})`;x.lineWidth=2;x.beginPath();x.ellipse(cx,base+4,W*(.2+u),7+12*u,0,0,7);x.stroke()}
 glow(x,cx,top+8,16,.25)});
x.restore();
x.globalCompositeOperation='source-over'}
let last=0;(function tick(now){if(now-last>32){last=now;for(const s of scenes)if(s.on)paint(s,still?0:now/1000)}requestAnimationFrame(tick)})(0);
})();
/* The night sky behind the function cards repeats and drifts, so its lamps are placed tile by tile. */
(()=>{
const func=$('#func'),c=document.createElement('canvas'),x=c.getContext('2d'),scroller=$('#s7');
c.className='night';func.prepend(c);let on=false,last=0;
new IntersectionObserver(([e])=>on=e.isIntersecting).observe(func);
const lamps=[[127,288,62],[633,288,62],[98,950,44],[234,935,36],[537,935,36],[660,950,44],[32,1140,58],[728,1140,58]];
function paint(t){const r=Math.min(devicePixelRatio,2),w=func.clientWidth,h=scroller.clientHeight;if(!w)return;
if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=w*r;c.height=h*r;c.style.height=h+'px'}
const top=Math.max(0,Math.min(func.offsetHeight-h,scroller.getBoundingClientRect().top-func.getBoundingClientRect().top));
c.style.top=top+'px';x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';
const s=w/756,tile=1344*s,shift=parseFloat(func.style.backgroundPositionY)||0;
for(let n=Math.floor((top-shift)/tile);n*tile+shift<top+h;n++)lamps.forEach(([X,Y,R],k)=>{
const f=.5+.28*Math.sin(t*9+k*2.3+n)+.16*Math.sin(t*23+k*5.1)+.06*Math.sin(t*41+k),px=X*s,py=n*tile+shift+Y*s-top,rad=R*s*(.85+.35*f);
const g=x.createRadialGradient(px,py,0,px,py,rad);g.addColorStop(0,`rgba(255,220,120,${.3+.5*f})`);g.addColorStop(.45,`rgba(255,160,50,${.12+.18*f})`);g.addColorStop(1,'rgba(255,150,40,0)');
x.fillStyle=g;x.fillRect(px-rad,py-rad,rad*2,rad*2)})}
(function tick(now){if(on&&now-last>32){last=now;paint(still?0:now/1000)}requestAnimationFrame(tick)})(0);
})();
