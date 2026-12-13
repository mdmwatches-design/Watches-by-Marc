import {edgeVelocity,windowProgress} from './collectibles.mjs';
export const BRAND_LOGOS={omega:'/brand-logos/omega.svg',rolex:'/brand-logos/rolex.svg',iwc:'/brand-logos/iwc.svg','iwc schaffhausen':'/brand-logos/iwc.svg'};
export const brandLogo=name=>BRAND_LOGOS[String(name||'').trim().normalize('NFC').toLocaleLowerCase('de')]||'';

// Native touch/trackpad scrolling, with the same edge-speed curve as the archive.
export function mountBrandCarousel(section){
 const track=section.querySelector('.brand-grid'),cards=[...track.querySelectorAll('.brand-card')];
 const abort=new AbortController(),{signal}=abort;
 const fine=matchMedia('(any-hover: hover) and (any-pointer: fine)'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const thumb=section.querySelector('.brand-progress span'),progress=section.querySelector('.brand-progress'),prev=section.querySelector('[data-brand-step="-1"]'),next=section.querySelector('[data-brand-step="1"]');
 let frame=0,paintFrame=0,velocity=0,lastTime=0,disposed=false,down=false,manualUntil=0,needsMove=false,lastX=0,lastY=0;
 function stop(){cancelAnimationFrame(frame);frame=0;lastTime=0;velocity=0;track.classList.remove('is-edge-scrolling')}
 function paint(){paintFrame=0;if(disposed)return;const p=windowProgress(track.clientWidth,track.scrollWidth,track.scrollLeft);thumb.style.width=p.ratio*100+'%';thumb.style.transform='translateX('+(p.ratio?(1-p.ratio)/p.ratio*p.position*100:0)+'%)';prev.disabled=p.left<2;next.disabled=p.left>=p.max-2;progress.setAttribute('aria-valuenow',String(Math.round(p.max?p.position*100:100)));const start=track.getBoundingClientRect().left;const visible=cards.map((c,i)=>({i,r:c.getBoundingClientRect()})).filter(({r})=>r.right>start+1&&r.left<start+track.clientWidth-1);progress.setAttribute('aria-valuetext',visible.length?'Marken '+(visible[0].i+1)+' bis '+(visible.at(-1).i+1)+' von '+cards.length:'Keine Marken');section.querySelector('.brand-carousel-footer').hidden=!cards.length;}
 function schedulePaint(){if(!paintFrame)paintFrame=requestAnimationFrame(paint)}
 function tick(time){frame=0;if(disposed||down||document.hidden||motion.matches||!fine.matches||!velocity)return stop();const p=windowProgress(track.clientWidth,track.scrollWidth,track.scrollLeft);if(velocity<0&&p.left<=.5||velocity>0&&p.left>=p.max-.5)return stop();const dt=lastTime?Math.min(40,time-lastTime)/1000:0;lastTime=time;track.classList.add('is-edge-scrolling');track.scrollLeft=Math.max(0,Math.min(p.max,p.left+velocity*dt));frame=requestAnimationFrame(tick)}
 track.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!fine.matches||motion.matches||e.buttons||down||performance.now()<manualUntil)return;const moved=Math.hypot(e.clientX-lastX,e.clientY-lastY);if(needsMove&&moved<5)return;needsMove=false;lastX=e.clientX;lastY=e.clientY;const r=track.getBoundingClientRect();velocity=edgeVelocity(e.clientX-r.left,r.width);if(!velocity)return stop();if(!frame)frame=requestAnimationFrame(tick)},{signal});
 track.addEventListener('pointerleave',()=>{stop();needsMove=true},{signal});
 track.addEventListener('pointerdown',e=>{down=true;lastX=e.clientX;lastY=e.clientY;needsMove=true;stop()},{signal});
 for(const event of ['pointerup','pointercancel'])window.addEventListener(event,()=>{down=false;needsMove=true;stop()},{signal});
 track.addEventListener('wheel',()=>{manualUntil=performance.now()+900;needsMove=true;stop()},{signal,passive:true});
 function go(index,focus=false){stop();needsMove=true;const card=cards[Math.max(0,Math.min(cards.length-1,index))];if(!card)return;if(focus)card.focus({preventScroll:true});track.scrollTo({left:Math.min(card.offsetLeft,Math.max(0,track.scrollWidth-track.clientWidth)),behavior:motion.matches?'auto':'smooth'})}
 track.addEventListener('keydown',e=>{stop();needsMove=true;if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||!cards.length)return;e.preventDefault();const focused=cards.indexOf(e.target.closest('.brand-card'));const current=focused>=0?focused:Math.max(0,cards.findIndex(c=>c.offsetLeft+c.offsetWidth>track.scrollLeft+2));go(e.key==='Home'?0:e.key==='End'?cards.length-1:current+(e.key==='ArrowRight'?1:-1),true)},{signal});
 for(const button of [prev,next])button.addEventListener('click',()=>{stop();needsMove=true;track.scrollBy({left:Number(button.dataset.brandStep)*(cards[0]?.offsetWidth+parseFloat(getComputedStyle(track).gap)||track.clientWidth),behavior:motion.matches?'auto':'smooth'})},{signal});
 track.addEventListener('scroll',schedulePaint,{signal,passive:true});
 for(const img of track.querySelectorAll('.brand-logo')){const fallback=()=>{img.hidden=true;img.closest('.brand-card').classList.remove('has-brand-logo')};img.addEventListener('error',fallback,{signal});if(img.complete&&!img.naturalWidth)fallback()}
 window.addEventListener('blur',stop,{signal});document.addEventListener('visibilitychange',stop,{signal});motion.addEventListener('change',()=>{stop();paint()},{signal});fine.addEventListener('change',stop,{signal});
 const ro=new ResizeObserver(()=>{stop();paint()});ro.observe(track);document.fonts?.ready.then(()=>{if(!disposed)paint()});paint();
 function destroy(){if(disposed)return;disposed=true;stop();cancelAnimationFrame(paintFrame);ro.disconnect();abort.abort()}
 window.addEventListener('pagehide',e=>{stop();if(!e.persisted)destroy()},{signal});return {destroy};
}
