/* April 2027 calendar, countdown, calendar file and palace parallax. */
(()=>{
const grid=$('#grid'),unused=0;
// positions are measured on the supplied 756x1344 artwork
const px=x=>x/7.56,py=y=>(y-240)/13.44;
function put(text,x,y){const e=document.createElement('span');e.textContent=text;e.style.left=px(x)+'%';e.style.top=py(y)+'%';grid.append(e);return e}
const col=[201,260,319,377,436,496,555],first=new Date(2027,3,1).getDay(),home=[];
const days=Array.from({length:30},(_,i)=>{const n=i+first;home.push([col[n%7],[868,913,957,1002,1046][n/7|0]]);return put(i+1,...home[i])});
grid.insertAdjacentHTML('beforeend','<svg class="heart" viewBox="0 0 100 96"><path d="M50 88C20 68 6 50 6 30C6 16 17 8 29 8C39 8 47 15 50 24C53 15 61 8 71 8C83 8 94 16 94 30C94 50 80 68 50 88Z"/></svg>');
const heart=grid.lastElementChild;
// dates stay still; only the heart travels
const spot=i=>({left:`calc(${px(home[i][0])}% - 4.75cqw)`,top:`calc(${py(home[i][1])}% - 4.55cqw)`});
days.forEach(e=>e.style.zIndex=1);const place=()=>gsap.set(heart,spot(20));place();
function burst(n){const r=heart.getBoundingClientRect(),o=cv.getBoundingClientRect();for(let i=0;i<n;i++){const a=Math.random()*7;mk(r.left-o.left+r.width/2,r.top-o.top+r.height/2,0,Math.cos(a)*2,Math.sin(a)*2,45)}}
let tl2;
function play(){const hops=[1,12,27,8,16,30,5,24,14,10,23,19,22,21];
heart.classList.remove('glow');days[20].style.color='';gsap.set(heart,{autoAlpha:0});gsap.set('#wcount,#wsave',{autoAlpha:0,y:24});
tl2=gsap.timeline().set(heart,{...spot(0),autoAlpha:1,scale:1},0);
hops.forEach((n,k)=>{const wait=still?.05:.18+.5*Math.pow(k/(hops.length-1),2); // slows down
tl2.set(heart,spot(n-1),'+='+wait).fromTo(heart,{scale:.55},{scale:1,duration:.16,immediateRender:false});if(k%3===0)tl2.call(()=>burst(8))});
tl2.call(()=>{fireworks();burst(45);days[20].style.color='#5a0a45'})
.to(heart,{scale:1.3,duration:.3,yoyo:true,repeat:1})
.to(heart,{opacity:.1,duration:.35,repeat:5,yoyo:true}).call(()=>heart.classList.add('glow'))
.to('#wcount',{autoAlpha:1,y:0,duration:.8}).call(()=>$('#after').classList.remove('waiting'))
.to('#wsave',{autoAlpha:1,y:0,duration:.8})}
const seen=new IntersectionObserver(([e])=>{if(e.isIntersecting){seen.disconnect();play()}},{threshold:1});
const watch=()=>{$('#after').classList.add('waiting');heart.style.visibility='hidden';for(const id of['#wcount','#wsave'])$(id).style.visibility='hidden';seen.observe($('#wcount'))};
watch();
// real countdown to the start of 21 April 2027, India time
const end=Date.parse('2027-04-21T00:00:00+05:30'),box=$('#wcount>div');
box.innerHTML=['DAYS','HOURS','MINUTES','SECONDS'].map(n=>`<span><b></b>${n}</span>`).join('');
const tick=()=>{const s=Math.max(0,Math.floor((end-Date.now())/1000));[s/86400|0,(s/3600|0)%24,(s/60|0)%60,s%60].forEach((v,i)=>box.children[i].querySelector('b').textContent=String(v).padStart(2,'0'))};
tick();setInterval(tick,1000);
// all-day event: no time or venue has been given
const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:pawan-amrita-20270421@wedding','DTSTAMP:20261227T000000Z','DTSTART;VALUE=DATE:20270421','DTEND;VALUE=DATE:20270422','SUMMARY:'+NAMES.groom+' & '+NAMES.bride+' Wedding','LOCATION:'+window.ADDRESS.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
const name='Pawan-Amrita-Wedding.ics';
const saver=window.claude&&claude.use?claude.use('downloads'):null;
$('#ics').onclick=async()=>{const note=$('#note');note.textContent='';
try{if(saver){const d=await saver;if(!d)throw 0;await d.save({filename:name,data:ics})}
else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
note.textContent='Open the saved file to add the date to your calendar.'}
catch(e){note.textContent='The file could not be saved here. Use “Add to Google Calendar” below.'}};
$('#replay').addEventListener('click',()=>{seen.disconnect();tl2&&tl2.kill();gsap.set('#wcount,#wsave,#grid .heart',{clearProps:'all'});place();watch()});
})();
