// Native scrolling; the existing card markup and delegated detail clicks stay intact.
export function chronological(entries){
 return entries.map((entry,index)=>({entry,index,time:Date.parse(entry.createdAt||'')})).sort((a,b)=>{
  const ta=Number.isFinite(a.time)?a.time:-8640000000000000+a.index;
  const tb=Number.isFinite(b.time)?b.time:-8640000000000000+b.index;
  return ta-tb||(a.entry.id<b.entry.id?-1:a.entry.id>b.entry.id?1:a.index-b.index);
 }).map(x=>x.entry);
}
export function categoryKey(value){return String(value||'').trim().normalize('NFC').toLocaleLowerCase('de')}
export function categories(entries){const values=new Map();for(const e of entries){const label=String(e.category||'').trim();if(label&&!values.has(categoryKey(label)))values.set(categoryKey(label),label)}return [...values].map(([key,label])=>({key,label}))}
export function windowProgress(width,total,left){const max=Math.max(0,total-width);const clamped=Math.max(0,Math.min(left,max));return {max,ratio:total>0?Math.min(1,width/total):1,position:max>0?clamped/max:0,left:clamped}}
export function edgeVelocity(x,width,maxSpeed=300){const zone=Math.min(112,width*.16);if(width<=0||x<0||x>width)return 0;if(x<zone)return -maxSpeed*Math.pow(1-x/zone,2);if(x>width-zone)return maxSpeed*Math.pow(1-(width-x)/zone,2);return 0}
export function mountCollectibles({track,entries,cardHTML}){
 const section=track.closest('section');
 const abort=new AbortController();const {signal}=abort;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(any-hover: hover) and (any-pointer: fine)');
 let sorted=[],visible=[],active='',cards=new Map(),frame=0,paintFrame=0,lastTime=0,velocity=0,disposed=false,manualUntil=0,pointerDown=false,needsMovement=false,lastX=0,lastY=0,geometry=[];
 const filters=document.createElement('div');filters.className='collectible-filters';filters.setAttribute('role','group');filters.setAttribute('aria-label','Collectibles nach Kategorie filtern');
 const hint=document.createElement('p');hint.className='archive-sr';hint.id='collection-help';hint.textContent='Horizontal wischen oder mit Pfeiltasten navigieren. Pos1 und Ende springen zum Anfang beziehungsweise Ende. Enter öffnet eine Geschichte.';
 const announcement=document.createElement('p');announcement.className='archive-sr';announcement.setAttribute('role','status');announcement.setAttribute('aria-live','polite');announcement.setAttribute('aria-atomic','true');
 const empty=document.createElement('p');empty.className='collectible-empty';empty.hidden=true;
 const footer=document.createElement('div');footer.className='collection-position';footer.innerHTML='<div class="collection-progress" role="progressbar" aria-label="Sichtbarer Bereich der Sammlung"><span></span></div><span class="collection-count" aria-hidden="true"></span>';
 const progress=footer.firstElementChild,thumb=progress.firstElementChild,counter=footer.lastElementChild;
 track.before(filters,hint);track.after(empty,footer,announcement);
 track.setAttribute('role','region');track.setAttribute('aria-label','Collectibles, chronologisch sortiert');track.setAttribute('aria-describedby',hint.id);track.tabIndex=0;
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;velocity=0;track.classList.remove('is-edge-scrolling')}
 function paint(){paintFrame=0;if(disposed)return;const p=windowProgress(track.clientWidth,track.scrollWidth,track.scrollLeft);thumb.style.width=(p.ratio*100)+'%';thumb.style.transform='translateX('+(p.ratio?((1-p.ratio)/p.ratio)*p.position*100:0)+'%)';
  const first=Math.max(0,geometry.findIndex(g=>g.end>p.left+1));let last=first;for(let i=first;i<geometry.length;i++){if(geometry[i].start<p.left+track.clientWidth-1)last=i;else break}
  const total=visible.length;const range=total?(first===last?String(first+1).padStart(2,'0'):String(first+1).padStart(2,'0')+'–'+String(last+1).padStart(2,'0')):'00';counter.textContent=range+' / '+String(total).padStart(2,'0')+' Objekte';progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');progress.setAttribute('aria-valuenow',String(Math.round(p.max?p.position*100:100)));progress.setAttribute('aria-valuetext',total?'Objekte '+(first+1)+' bis '+(last+1)+' von '+total:'Keine Objekte');
 }
 function schedulePaint(){if(!paintFrame)paintFrame=requestAnimationFrame(paint)}
 function measure(){geometry=visible.map(e=>{const el=cards.get(e.id);return {start:el.offsetLeft,end:el.offsetLeft+el.offsetWidth}});paint()}
 function render(announce=true){stop();visible=active?sorted.filter(e=>categoryKey(e.category)===active):sorted;track.replaceChildren(...visible.map(e=>cards.get(e.id)));track.scrollLeft=0;empty.hidden=visible.length>0;empty.textContent=active?'In dieser Kategorie sind noch keine Collectibles vorhanden.':'Die Sammlung wächst. Bald gibt es hier mehr zu entdecken.';
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===active)));
  measure();if(announce)announcement.textContent=visible.length+' Objekte · '+(filters.querySelector('[aria-pressed="true"]')?.textContent||'Alle Objekte');
  if(!motion.matches&&announce&&track.animate)track.animate([{opacity:.75},{opacity:1}],{duration:160,easing:'ease-out'});
 }
 function update(next){if(disposed)return;stop();sorted=chronological(next);const nextCards=new Map();sorted.forEach((e,index)=>{const template=document.createElement('template');template.innerHTML=cardHTML(e,index);const el=template.content.firstElementChild;el.style.scrollMarginInline='2px';nextCards.set(e.id,el)});cards=nextCards;
  const options=categories(sorted);if(active&&!options.some(x=>x.key===active))active='';filters.replaceChildren();for(const {key,label} of [{key:'',label:'Alle Objekte'},...options]){const b=document.createElement('button');b.type='button';b.dataset.category=key;b.textContent=label;b.setAttribute('aria-controls',track.id);b.setAttribute('aria-pressed',String(key===active));filters.append(b)}render(false);
 }
 filters.addEventListener('click',event=>{const button=event.target.closest('button[data-category]');if(!button||active===button.dataset.category)return;active=button.dataset.category;render();button.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'})},{signal});
 filters.addEventListener('keydown',event=>{const buttons=[...filters.querySelectorAll('button')],i=buttons.indexOf(event.target);if(i<0)return;let next;if(event.key==='ArrowRight')next=(i+1)%buttons.length;else if(event.key==='ArrowLeft')next=(i+buttons.length-1)%buttons.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=buttons.length-1;if(next!==undefined){event.preventDefault();buttons[next].focus()}},{signal});
 function tick(time){frame=0;if(disposed||!fine.matches||motion.matches||pointerDown||document.hidden||!velocity)return stop();const delta=lastTime?Math.min(40,time-lastTime)/1000:0;lastTime=time;const max=Math.max(0,track.scrollWidth-track.clientWidth);const next=Math.max(0,Math.min(max,track.scrollLeft+velocity*delta));if((velocity<0&&track.scrollLeft<=.5)||(velocity>0&&track.scrollLeft>=max-.5))return stop();track.classList.add('is-edge-scrolling');track.scrollLeft=next;frame=requestAnimationFrame(tick)}
 track.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse'||!fine.matches||motion.matches||event.buttons||pointerDown||performance.now()<manualUntil)return;const moved=Math.hypot(event.clientX-lastX,event.clientY-lastY);if(needsMovement&&moved<5)return;needsMovement=false;lastX=event.clientX;lastY=event.clientY;const rect=track.getBoundingClientRect();velocity=edgeVelocity(event.clientX-rect.left,rect.width);if(!velocity){stop();return}if(!frame)frame=requestAnimationFrame(tick)},{signal});
 track.addEventListener('pointerleave',()=>{stop();needsMovement=true},{signal});
 track.addEventListener('pointerdown',event=>{pointerDown=true;lastX=event.clientX;lastY=event.clientY;needsMovement=true;stop()},{signal});
 window.addEventListener('pointerup',()=>{pointerDown=false;needsMovement=true;stop()},{signal});
 window.addEventListener('pointercancel',()=>{pointerDown=false;needsMovement=true;stop()},{signal});
 track.addEventListener('wheel',()=>{manualUntil=performance.now()+900;needsMovement=true;stop()},{signal,passive:true});
 track.addEventListener('keydown',event=>{stop();needsMovement=true;const allowed=['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown'];if(!allowed.includes(event.key)||event.altKey||event.ctrlKey||event.metaKey||!visible.length)return;event.preventDefault();const card=event.target.closest('.collect'),current=card?visible.findIndex(e=>e.id===card.dataset.entry):Math.max(0,geometry.findIndex(g=>g.end>track.scrollLeft+1));let next=current;const page=Math.max(1,Math.floor(track.clientWidth/(geometry[0]?.end-geometry[0]?.start||track.clientWidth)));if(event.key==='Home')next=0;else if(event.key==='End')next=visible.length-1;else next+=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:event.key==='PageUp'?-page:page;next=Math.max(0,Math.min(visible.length-1,next));const node=cards.get(visible[next].id);node.focus({preventScroll:true});track.scrollTo({left:Math.min(geometry[next].start,Math.max(0,track.scrollWidth-track.clientWidth)),behavior:motion.matches?'auto':'smooth'})},{signal});
 track.addEventListener('scroll',schedulePaint,{signal,passive:true});
 window.addEventListener('blur',stop,{signal});document.addEventListener('visibilitychange',stop,{signal});
 const onMode=()=>{stop();measure()};motion.addEventListener('change',onMode,{signal});fine.addEventListener('change',onMode,{signal});
 const resize=new ResizeObserver(()=>{stop();measure()});resize.observe(track);
 document.fonts?.ready.then(()=>{if(!disposed)measure()});
 function destroy(){if(disposed)return;disposed=true;stop();if(paintFrame)cancelAnimationFrame(paintFrame);resize.disconnect();abort.abort();filters.remove();hint.remove();empty.remove();footer.remove();announcement.remove()}
 window.addEventListener('pagehide',event=>{stop();if(!event.persisted)destroy()},{signal});
 update(entries);return {update,destroy};
}
