// Geometry shared by the boutique grid and the homepage rail.
export function folioMetrics(width,context='catalog',scale=1,compact=false){
 const rail=context==='arrivals';
 const available=width/Math.max(1,scale);
 const mobile=compact&&context==='catalog';
 const columns=mobile?(available>=320?2:1):rail?(width>=1320?4:width>=900?3:width>=620?2:1)
  :context==='list'?1:available>=1560?4:available>=936?3:available>=600?2:1;
 const gap=mobile?10:rail?(width>=1320?28:width>=620?24:12):context==='list'?12:[0,20,20,24,28][columns];
 const base=rail&&columns===1?width*.88:(width-gap*(columns-1))/columns;
 return {columns,gap,base,expanded:Math.min(width,base*2+gap),side:!mobile&&columns>1&&base>=240};
}
export function folioStory(entry){
 const text=String(entry.text||'').trim()||String(entry.editorialTeaser||'').trim();
 const hasArticle=entry.articleVerified&&/^https:\/\//.test(entry.articleUrl||'');
 return {text,available:Boolean(text||hasArticle)};
}
export function mountFolioLayout(track,context){
 let frame=0,disposed=false;const observed=new Set(),heights=new Map();
 const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)};
 const resize=new ResizeObserver(schedule);
 function update(){
  if(disposed||!track.clientWidth)return;
  const mode=track.dataset.view==='list'?'list':context;
  const m=folioMetrics(parseFloat(getComputedStyle(track).width)||track.clientWidth,mode,
   parseFloat(getComputedStyle(document.documentElement).fontSize)/16||1,
   context==='catalog'&&matchMedia('(max-width: 640px)').matches);
  for(const [key,value] of Object.entries({'--folio-base-width':m.base+'px','--folio-expanded-width':m.expanded+'px','--folio-columns':m.columns,'--folio-gap':m.gap+'px'}))track.style.setProperty(key,String(value));
  track.dataset.folioLayout=m.side?'side':'stack';
  if(context==='catalog')return; // CSS stretches only the cards in the same row.
  const inners=[...track.querySelectorAll('.folio-info-inner')];
  for(const el of observed)if(!inners.includes(el)){resize.unobserve(el);observed.delete(el);heights.delete(el)}
  for(const el of inners)if(!observed.has(el)){resize.observe(el);observed.add(el)}
  for(const el of inners)if(!el.closest('.is-open')||!heights.has(el))heights.set(el,el.getBoundingClientRect().height);
  const height=Math.max(0,...inners.map(el=>heights.get(el)||0));
  track.style.setProperty('--folio-info-height',Math.ceil(height)+'px');
  track.dispatchEvent(new Event('folio:layout'));
 }
 resize.observe(track);
 // A rem probe allows text-only zoom to change density without a window resize.
 const probe=document.createElement('span');
 probe.setAttribute('aria-hidden','true');
 probe.style.cssText='position:absolute;width:1rem;height:0;visibility:hidden;pointer-events:none';
 if(context==='catalog'){track.before(probe);resize.observe(probe)}
 const mutation=new MutationObserver(schedule);mutation.observe(track,{childList:true});schedule();
 return {update,destroy(){disposed=true;probe.remove();cancelAnimationFrame(frame);resize.disconnect();mutation.disconnect()}};
}
