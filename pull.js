/* Pull the brooch to untie the bow: the satin is bent on a canvas mesh. */
(()=>{
const s1=$('#s1'),bow=$('#bow'),cvs=document.createElement('canvas'),x=cvs.getContext('2d'),img=new Image(),state={p:0};
cvs.id='rib';s1.insertBefore(cvs,$('#full'));
const names=['tailL','tailR','loopL','loopR','brooch'],polys=[tail,mir(tail),loop,mir(loop),[[451,646],[482,664],[522,678],[548,740],[522,802],[488,816],[468,850],[480,902],[468,945],[461,1010],[442,1010],[434,945],[422,902],[434,850],[414,816],[380,802],[354,740],[380,678],[420,664]]];
names.forEach(n=>P[n].style.display='none');
let parts=[],start=null,moved=false,done=false,auto,sx=0,ux=0,uy=1;
const ease=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)};
// everything swells towards the viewer as it loosens
function bend(n,px,py,p){const [qx,qy]=shape(n,px,py,p),z=1+.28*ease(0,.65,p)+.55*ease(.65,1,p),fall=ease(.65,1,p)**2*1100;
return[450+(qx-450)*z,740+fall+(qy-fall-740)*z]}
function shape(n,px,py,p){const a=ease(0,.65,p),b=ease(.65,1,p),side=n.endsWith('L')?-1:1,dx=px-450,dy=py-740,wave=Math.sin(Math.PI*a);
if(n==='brooch')return[450+(px-450)*(1+.3*a)+ux*a*190,740+(py-740)*(1+.3*a)+uy*a*190+b*b*1100];
if(n[0]==='l'){const r=Math.min(1,Math.abs(dx)/300); // loop is drawn through the knot and droops
return[450+dx*(1-.82*a*(1-.25*r))+side*b*70,740+dy*(1-.55*a)+a*r*r*150+Math.sin(dx*.03+p*14)*18*wave*r+b*b*1150]}
const r=Math.min(1,Math.max(0,dy)/440); // tail slides down and ripples
return[px-dx*.28*a+Math.sin(dy*.022-p*16)*30*wave*r+side*b*110*r,py+a*(40+r*150)+b*b*1100]}
function tri(c,s,d){const [x0,y0,x1,y1,x2,y2]=s,[u0,v0,u1,v1,u2,v2]=d,den=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0),cx=(u0+u1+u2)/3,cy=(v0+v1+v2)/3;
const a=((u1-u0)*(y2-y0)-(u2-u0)*(y1-y0))/den,b=((v1-v0)*(y2-y0)-(v2-v0)*(y1-y0))/den,cc=((u2-u0)*(x1-x0)-(u1-u0)*(x2-x0))/den,dd=((v2-v0)*(x1-x0)-(v1-v0)*(x2-x0))/den;
x.save();x.beginPath();for(let i=0;i<6;i+=2){const ex=d[i]-cx,ey=d[i+1]-cy,l=Math.hypot(ex,ey)||1;x.lineTo(d[i]+ex/l*1.2,d[i+1]+ey/l*1.2)}x.clip();
x.transform(a,b,cc,dd,u0-a*x0-cc*y0,v0-b*x0-dd*y0);x.drawImage(c,0,0);x.restore()}
function draw(){const w=s1.clientWidth,h=s1.clientHeight,r=Math.min(devicePixelRatio,2),p=state.p;
if(cvs.width!==Math.round(w*r)){cvs.width=w*r;cvs.height=h*r}x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cvs.width,cvs.height);x.setTransform(cvs.width/900,0,0,cvs.height/1600,0,0);
for(const q of parts){const N=q.n==='brooch'?2:8,pts=[];
for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const lx=q.w*i/N,ly=q.h*j/N;pts.push([lx,ly,...bend(q.n,q.x+lx,q.y+ly,p)])}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const A=pts[j*(N+1)+i],B=pts[j*(N+1)+i+1],C=pts[(j+1)*(N+1)+i],D=pts[(j+1)*(N+1)+i+1];
for(const t of[[A,B,C],[B,D,C]])tri(q.c,t.flatMap(v=>[v[0],v[1]]),t.flatMap(v=>[v[2],v[3]]))}}}
img.onload=()=>{parts=names.map((n,k)=>{const xs=polys[k].map(v=>v[0]),ys=polys[k].map(v=>v[1]),q={n,x:Math.min(...xs),y:Math.min(...ys)};
q.w=Math.max(...xs)-q.x;q.h=Math.max(...ys)-q.y;q.c=document.createElement('canvas');q.c.width=q.w;q.c.height=q.h;const g=q.c.getContext('2d');
g.beginPath();polys[k].forEach(([a,b])=>g.lineTo(a-q.x,b-q.y));g.clip();g.drawImage(img,-q.x,-q.y,900,1600);return q});draw()};img.src=BG;
const reveal=on=>{gsap.set('#full',{autoAlpha:on?0:1});gsap.set('#tap',{autoAlpha:on?0:1})};
function finish(){if(done||!tl)return;done=true;reveal(true);
auto=gsap.to(state,{p:1,duration:still?.3:2.2*(1-state.p)+.3,ease:'power1.inOut',onUpdate:draw,onComplete:()=>{playing=true;tl.play(2.9)}})}
bow.onpointerdown=e=>{if(done||!tl)return;gsap.killTweensOf(state);start=e.clientY;sx=e.clientX;moved=false;ux=0;uy=1;bow.setPointerCapture(e.pointerId)};
bow.onpointermove=e=>{if(start===null||done)return;const dx=e.clientX-sx,dy=e.clientY-start,d=Math.hypot(dx,dy);if(d>6){moved=true;reveal(true)}if(!moved)return;ux=dx/(d||1);uy=dy/(d||1);
state.p=Math.min(.65,Math.max(0,d/(s1.clientHeight*.22))*.65);draw();if(state.p>=.65){start=null;finish()}};
bow.onpointerup=bow.onpointercancel=()=>{if(start===null)return;start=null;if(!moved||state.p>.3)finish();
else gsap.to(state,{p:0,duration:.7,ease:'elastic.out(1,.5)',onUpdate:draw,onComplete:()=>reveal(false)})};
bow.onclick=e=>{if(!e.detail)finish()};$('#tap').onclick=finish;
$('#replay').addEventListener('click',()=>{auto&&auto.kill();done=false;state.p=0;ux=0;uy=1;draw()});
addEventListener('resize',draw);
})();
