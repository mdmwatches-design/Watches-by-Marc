// Artwork belongs to the site, independent of inventory and editorial photography.
function hands(c,x,y,unit,hour,min,sec){
 c.save();c.translate(x,y);c.scale(unit,unit);
 const tau=Math.PI*2;
 function disk(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill()}
 function polish(r){
 const grad=c.createLinearGradient(-r,-r,r,r);['#7c5235','#f2cb9b','#ffe3bd','#b1744a','#eec094','#825332'].forEach((v,i)=>grad.addColorStop(i/5,v));return grad
 }
 function hand(angle,length,r){
 c.save();c.rotate(angle);
 const edge=(sign)=>{c.bezierCurveTo(sign*r*.22,-length*.2,sign*r*1.1,-length*.37,sign*r,-length*.57);c.bezierCurveTo(sign*r*.95,-length*.7,sign*r*.25,-length*.88,0,-length)};
 const half=(sign)=>{c.beginPath();c.moveTo(0,0);c.lineTo(sign*r*.45,-3);edge(sign);c.lineTo(0,0);c.closePath()};
 const g=c.createLinearGradient(0,-length,0,0);['#ead0a6','#9a5732','#c48758','#865032','#cf9d6f'].forEach((v,i)=>g.addColorStop(i/4,v));
 c.shadowColor='#000d';c.shadowBlur=6*unit;c.shadowOffsetY=3*unit;
 for(let sign of [-1,1]){half(sign);c.fillStyle='#eca875';c.fill()}
 c.shadowColor='transparent';
 const h=c.createLinearGradient(0,-length,0,0);['#c98e62','#ffebc1','#ffeac6','#d29467','#f6d2a5'].forEach((v,i)=>h.addColorStop(i/4,v));
 for(let sign of [-1,1]){half(sign);c.fillStyle=sign===1?g:h;c.fill();c.strokeStyle='#e7b888';c.lineWidth=.72;c.stroke()}
 c.restore()
 }
 c.save();c.translate(0,116);c.rotate(sec/60*tau);
 c.fillStyle='#f8c995';c.fillRect(-.85,-50,1.7,64);disk(0,13,2.4,'#e5ad7f');disk(0,0,4.2,polish(4));disk(0,0,1.65,'#201915');c.restore();
 hand(((hour%12)+min/60+sec/3600)/12*tau,165,10.8);
 hand((min+sec/60)/60*tau,242,7.3);
 disk(0,0,12.5,'#100d0b');disk(0,0,11.3,polish(12));disk(0,0,8,'#5d3c25');disk(0,0,7,polish(6));disk(0,0,4,'#261e19');disk(-.5,-.5,2.6,'#151616');c.restore();
}
function engraving(c){
 if(!c)return;
 c.save();c.scale(2,2);
 c.fillStyle='#111214';c.fillRect(0,0,800,680);
 const tau=Math.PI*2;
 function turn(x,y,twist){
 c.save();c.translate(x,y);c.rotate(twist);
 const g=c.createRadialGradient(0,0,65,0,0,570);
 [[0,'#e0b1821a'],[.11,'#e0b18282'],[.52,'#dca87780'],[.85,'#dca87736'],[1,'#dca87700']].forEach(([p,col])=>g.addColorStop(p,col));
 c.lineWidth=.85;c.strokeStyle=g;
 for(let i=0;i<136;i++){c.beginPath();c.ellipse(315,0,239,178,0,0,tau);c.stroke();c.rotate(tau/136)}
 for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,[188,192,277][i],0,tau);c.stroke()}
 c.restore()
 }
 turn(-64,52,0);turn(861,628,.038);
 let shade=c.createRadialGradient(400,340,104,400,340,440);
 shade.addColorStop(0,'#111214f5');shade.addColorStop(.51,'#111214af');shade.addColorStop(1,'#11121400');c.fillStyle=shade;c.fillRect(0,0,800,680);
 c.lineWidth=1;c.strokeStyle='#e0b18285';c.strokeRect(22,22,756,636);c.restore();
}

const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'});
export const frankfurtTime=date=>formatter.format(date).split(':').map(Number);

export function mountClock(){
 const control=document.querySelector('.fz-clock');
 const ctx=document.querySelector('#fz-hands')?.getContext('2d');
 if(!control||!ctx)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const english=document.documentElement.lang==='en';
 let paused=reduce.matches,timer;
 const labels=english?['Pause the Frankfurt clock','Start the Frankfurt clock']:['Frankfurter Ortszeit anhalten','Frankfurter Ortszeit starten'];
 function draw(){
  clearTimeout(timer);
  const d=new Date();
  ctx.clearRect(0,0,1200,1200);
  hands(ctx,600,600,2,...frankfurtTime(d));
  if(!paused&&!document.hidden)timer=setTimeout(draw,1020-d.getMilliseconds());
 }
 function setPaused(next){
  paused=next;
  control.classList.toggle('still',paused);
  control.setAttribute('aria-label',labels[Number(paused)]);
  if(paused)clearTimeout(timer);else draw();
 }
 control.hidden=false;
 if(paused)draw();
 setPaused(paused);
 control.onclick=()=>setPaused(!paused);
 function visibility(){if(document.hidden)clearTimeout(timer);else if(!paused)draw()}
 function motion(){setPaused(reduce.matches)}
 document.addEventListener('visibilitychange',visibility);
 reduce.addEventListener('change',motion);
 window.addEventListener('pageshow',visibility);
 window.addEventListener('pagehide',event=>{
  clearTimeout(timer);
  if(event.persisted)return;
  document.removeEventListener('visibilitychange',visibility);
  window.removeEventListener('pageshow',visibility);
  reduce.removeEventListener('change',motion);
 });
 const cover=document.querySelector('.fz-cover canvas');
 if(cover)engraving(cover.getContext('2d'));
}
