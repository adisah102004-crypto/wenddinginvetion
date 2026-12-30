/* Venue address, and a light breeze through the bride's veil on the last screen. */
(()=>{
for(const line of window.VENUE||[]){const s=document.createElement('span');s.textContent=line;$('#addr').append(s)}
const host=$('#thanks'),pic=$('#thanks .page-img');
let on=false,last=0,gust=0;new IntersectionObserver(([e])=>on=e.isIntersecting,{threshold:.3}).observe(host);
const c=document.createElement('canvas');c.className='breeze';let gl,T;
function setup(){try{gl=c.getContext('webgl');if(!gl)return;
const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s},p=gl.createProgram();
gl.attachShader(p,sh(35633,'attribute vec2 a;varying vec2 p;void main(){p=vec2(60.,380.)+vec2(a.x,1.-a.y)*vec2(780.,612.);gl_Position=vec4(a*2.-1.,0,1);}'));
gl.attachShader(p,sh(35632,`precision highp float;varying vec2 p;uniform sampler2D s,m,q;uniform float t;
void main(){vec3 k=texture2D(m,p/vec2(900.,1600.)).rgb;
vec2 o=k.g*vec2(3.5*sin(p.y*.09-t*3.4),1.5*sin(p.x*.11-t*4.));
vec4 c=texture2D(s,(p+o)/vec2(900.,1600.));
// two layers of soft cloud drifting across the open sky at different speeds
float a=texture2D(q,vec2(p.x/900.-t*.016,p.y/430.)).a;
float b=texture2D(q,vec2(p.x/620.-t*.034+.37,p.y/300.+.41)).a;
c.rgb=mix(c.rgb,vec3(.80,.60,.96),k.b*a*.62);c.rgb=mix(c.rgb,vec3(.95,.76,.98),k.b*b*.38);
gl_FragColor=c;}`));
gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([0,0,1,0,0,1,1,1]),35044);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
// power-of-two copies keep every phone's graphics chip happy
const texture=(unit,img,cw,ch)=>{const copy=document.createElement('canvas');copy.width=cw;copy.height=ch;copy.getContext('2d').drawImage(img,0,0,cw,ch);
gl.activeTexture(33984+unit);gl.bindTexture(3553,gl.createTexture());for(const k of[10242,10243])gl.texParameteri(3553,k,33071);gl.texParameteri(3553,10241,9729);gl.texImage2D(3553,0,6408,6408,5121,copy)};
texture(0,pic,1024,2048);texture(1,mask,512,1024);
// a seamless sheet of cloud: soft puffs, repeated past each edge so it wraps cleanly
const sky=document.createElement('canvas');sky.width=512;sky.height=256;const k=sky.getContext('2d');let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let n=0;n<16;n++){const cx=rnd()*512,cy=rnd()*256,len=50+rnd()*70;for(let j=0;j<14;j++){const x=cx+(rnd()-.5)*len*2,y=cy+(rnd()-.5)*22,r=14+rnd()*24;
for(const dx of[-512,0,512])for(const dy of[-256,0,256]){const g=k.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=g;k.fillRect(x+dx-r,y+dy-r,r*2,r*2)}}}
texture(2,sky,512,256);for(const e of[10242,10243])gl.texParameteri(3553,e,10497);gl.uniform1i(gl.getUniformLocation(p,'q'),2);gl.uniform1i(gl.getUniformLocation(p,'m'),1);
T=gl.getUniformLocation(p,'t');pic.after(c)}catch(e){gl=null}}
const mask=new Image();mask.src='wind-mask.png';
Promise.all([pic,mask].map(i=>i.complete&&i.naturalWidth?1:new Promise(ok=>i.addEventListener('load',ok,{once:true})))).then(setup);
(function tick(now){requestAnimationFrame(tick);if(!on||still||now-last<33)return;last=now;
if(gl&&c.isConnected){const r=Math.min(devicePixelRatio,2),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);
if(w&&(c.width!==w||c.height!==h)){c.width=w;c.height=h;gl.viewport(0,0,w,h)}gl.uniform1f(T,now/1000);gl.drawArrays(5,0,4)}
// petals lifted and carried across by the breeze
if(++gust%5===0){const r=host.getBoundingClientRect(),o=cv.getBoundingClientRect(),right=Math.random()<.3;
a.push({petal:1,top:true,wait:0,x:r.left-o.left+(right?r.width:0),y:r.top-o.top+r.height*(.2+Math.random()*.75),vx:(right?-1:1)*(2.5+Math.random()*3),vy:-1-Math.random()*1.6,r:Math.random()*6,s:3.5+Math.random()*3,life:140})}
})(0);
})();
