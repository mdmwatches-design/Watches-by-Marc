import {viewIcon,catalogQuery,readSelection} from './catalog-view.mjs';
import {photoFrame,photoSources} from './photo-presentation.mjs';
import {observeGalleryIndex,relativePan} from './lightbox-state.mjs';
import {folioStory} from './folio-layout.mjs';
import {slidePosition,nearestSlide,atSlideRest,movedDuringPress} from './gallery-position.mjs';
import {zoomSize,zoomFocus} from './lightbox-geometry.mjs';
import {cardImageAttributes,cardPhotoFrame} from './card-images.mjs';
import {formatPrice} from './watch-entry-helpers.mjs';
import {productJournalHTML} from './product-journal.mjs';
import {readFilters,filterQuery,modelName,productName,productPath,STATUS} from './catalog-data.mjs';
import {BADGES,badgesFor,productPhotos,selectWatches} from './editorial-badges.mjs';
export const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paragraphs=t=>String(t||'').split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('');
const icon=type=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="${BADGES[type].path}"/></svg>`;
const label=e=>e.status==='sold'?'VERKAUFT':e.status==='reserved'?'RESERVIERT':e.condition==='nos'?'NEW OLD STOCK':'PRE-OWNED';
const reading=e=>e.articleVerified&&/^https:\/\//.test(e.articleUrl||'')?`<div class="further-reading"><span class="eyebrow">Weiterführende Lektüre</span><a href="${esc(e.articleUrl)}" target="_blank" rel="noopener noreferrer">${esc(e.articleLabel||'Fachartikel lesen')}<span class="sr-only"> (neuer Tab)</span></a></div>`:'';
const note=b=>`${icon(b.type)}<div><h3>${esc(b.label)}</h3><p>${esc(b.description)}</p>${b.comment?.trim()?`<blockquote>${esc(b.comment)}</blockquote>`:''}</div>`;
let serial=0;
// Native horizontal scrolling provides touch momentum and allows vertical page scrolling.
export function createGallery(e,{large=false,fill=false,onEnlarge=null,initial=0,productURL=null}={}){
 const photos=productPhotos(e),uid='watch-gallery-'+(++serial),root=document.createElement('div');root.className='watch-gallery'+(large?' large':'');root.dataset.gallery=uid;
 root.innerHTML=`<div class="watch-image-area"><div class="watch-slides" tabindex="0" role="region" aria-label="Bildergalerie: ${esc(productName(e))}">${photos.map((p,i)=>{const framing=large?(fill?photoFrame(p,'detail'):{fit:'contain',position:'center',scale:1}):cardPhotoFrame(p);return `<figure class="watch-slide"><img src="${esc(large?p.src:(photoSources(p)?.src||p.src))}" ${large?'':cardImageAttributes(p,esc)} alt="${esc(p.alt)}" loading="lazy" decoding="async" draggable="false" style="object-fit:${framing.fit};object-position:${framing.position};--photo-crop-scale:${framing.scale};--photo-crop-origin:${framing.position}">${large&&onEnlarge?`<button type="button" class="enlarge-image" aria-haspopup="dialog" aria-label="Bild ${i+1} vergrößern"><span aria-hidden="true">⤢</span></button>`:''}</figure>`}).join('')||'<div class="image-unavailable">Noch kein Produktbild vorhanden.</div>'}</div>${photos.length>1?'<button class="gallery-arrow previous" type="button" aria-label="Vorheriges Produktbild"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><button class="gallery-arrow next" type="button" aria-label="Nächstes Produktbild"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button>':''}</div>${photos.length>1?`<div class="watch-gallery-nav"><div class="watch-dots" role="group" aria-label="Produktbild auswählen">${photos.map((p,i)=>`<button type="button" data-index="${i}" aria-label="Bild ${i+1}: ${esc(p.alt)}" aria-pressed="${i===0}">${large?`<img src="${esc(p.src)}" alt="" loading="lazy" decoding="async">`:'<span></span>'}</button>`).join('')}</div><span class="watch-counter" aria-live="polite" aria-atomic="true"></span></div>`:(!large?'<div class="watch-gallery-nav" aria-hidden="true"></div>':'')}<p class="watch-image-caption" ${large?'':'hidden'}></p>`;
 // Keep card photography free of navigation overlays; retain the same buttons/listeners.
 if(!large&&photos.length>1){const nav=root.querySelector('.watch-gallery-nav');nav.prepend(root.querySelector('.previous'));nav.append(root.querySelector('.next'));}
 const track=root.querySelector('.watch-slides');let index=Math.min(initial,Math.max(0,photos.length-1)),frame=0,settleTimer=0,disposed=false;
 const abort=new AbortController(),signal=abort.signal;
 function reflect(){
  if(productURL||onEnlarge)slides.forEach((slide,i)=>{
   const action=slide.querySelector('.photo-link,.enlarge-image');
   if(action)action.tabIndex=i===index?0:-1;
  });
  if(root.dataset.index!==String(index))root.dataset.index=String(index);
  root.querySelectorAll('[data-index]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.index)===index)));
  const active=root.querySelector('[data-index][aria-pressed="true"]'),rail=active?.parentElement;
  if(rail&&rail.scrollWidth>rail.clientWidth){
   const item=active.getBoundingClientRect(),box=rail.getBoundingClientRect();
   if(item.left<box.left)rail.scrollLeft+=item.left-box.left;
   else if(item.right>box.right)rail.scrollLeft+=item.right-box.right;
  }
  const counter=root.querySelector('.watch-counter'),count=(index+1)+' / '+photos.length;
  if(counter&&counter.textContent!==count)counter.textContent=count;
  const cap=root.querySelector('.watch-image-caption'),caption=photos[index]?.caption||'';
  if(cap.textContent!==caption)cap.textContent=caption;
  cap.hidden=!large||!caption;
 }
 // All slides share an exact layout width; 3D flip transforms must not alter scroll targets.
 const slides=[...track.querySelectorAll('.watch-slide')];
 if(onEnlarge&&slides.length)track.tabIndex=-1;
 if(productURL){
  if(slides.length)track.tabIndex=-1;
  for(const [i,slide] of slides.entries()){
   const link=document.createElement('a');
   link.className='photo-link';
   link.href=productURL;
   link.setAttribute('aria-label','Produktseite öffnen · '+productName(e)+' · '+photos[i].alt);
   link.draggable=false;
   slide.append(link);
  }
  track.addEventListener('click',ev=>{
   if(ev.detail&&dragged)ev.preventDefault();
  },{signal});
 }
 const slideWidth=()=>slides.length?parseFloat(getComputedStyle(slides[0]).width)||0:0;
 const slideLeft=i=>slidePosition(i,slideWidth());
 function nearest(){return nearestSlide(track.scrollLeft,slideWidth(),slides.length)}
 function reveal(){
  clearTimeout(settleTimer);
  root.classList.remove('gallery-settled');
  if(!large||!track.clientWidth)return;
  for(const i of [index-1,index,index+1]){
   const image=slides[(i+slides.length)%slides.length]?.querySelector('img');
   if(image)image.loading='eager';
  }
 }
 function settle(){
  clearTimeout(settleTimer);if(disposed||down||!slides.length||!slideWidth())return;
  index=nearest();if(!atSlideRest(track.scrollLeft,slideWidth(),index)){root.classList.remove('gallery-settled');reflect();return;}slides.forEach((slide,i)=>slide.classList.toggle('is-current',i===index));
  root.classList.add('gallery-settled');reflect();
 }
 function scheduleSettle(){clearTimeout(settleTimer);settleTimer=setTimeout(settle,160)}
 function to(i,smooth=true){if(!photos.length)return;reveal();index=(i+photos.length)%photos.length;
  if(!large&&smooth){const image=slides[index]?.querySelector('img');if(image)image.loading='eager'}
  track.scrollTo({left:slideLeft(index),behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});reflect();scheduleSettle()}
 track.addEventListener('scroll',()=>{reveal();cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(track.clientWidth){index=nearest();reflect()}});scheduleSettle()},{passive:true,signal});
 track.addEventListener('scrollend',settle,{passive:true,signal});
 track.addEventListener('wheel',()=>{reveal();scheduleSettle()},{passive:true,signal});
 root.querySelector('.previous')?.addEventListener('click',()=>to(index-1),{signal});root.querySelector('.next')?.addEventListener('click',()=>to(index+1),{signal});
 root.querySelectorAll('[data-index]').forEach(b=>b.addEventListener('click',()=>to(Number(b.dataset.index)),{signal}));
 // Native buttons activate on release. Let the scroll container own touch
 // panning, and leave the visible slide in place throughout a stationary tap.
 let down=null,dragged=false;
 track.addEventListener('pointerdown',ev=>{
  if(ev.isPrimary===false){dragged=true;return}
  down={id:ev.pointerId,x:ev.clientX,y:ev.clientY,left:track.scrollLeft};
  dragged=false;
 },{passive:true,signal});
 function movement(ev){
  if(!down||ev.pointerId!==down.id)return;
  if(movedDuringPress(down,ev,track.scrollLeft))dragged=true;
 }
 track.addEventListener('pointermove',movement,{passive:true,signal});
 window.addEventListener('pointerup',ev=>{
  if(!down||ev.pointerId!==down.id)return;
  movement(ev);down=null;scheduleSettle();
 },{signal});
 track.addEventListener('pointercancel',()=>{down=null;dragged=true;scheduleSettle()},{signal});
 if(onEnlarge)track.addEventListener('click',ev=>{
  const slide=ev.target.closest('.watch-slide');
  const i=slides.indexOf(slide);
  if(i<0||ev.detail&&dragged)return;
  const opener=slide.querySelector('.enlarge-image');
  if(opener&&!opener.disabled)onEnlarge(i,opener);
 },{signal});
 track.addEventListener('keydown',ev=>{
  if(ev.target!==track&&!ev.target.matches('.photo-link,.enlarge-image'))return;
  if(['ArrowLeft','ArrowRight','Home','End'].includes(ev.key)){
   ev.preventDefault();
   to(ev.key==='Home'?0:ev.key==='End'?photos.length-1:index+(ev.key==='ArrowRight'?1:-1),ev.target===track);
   if(ev.target!==track)slides[index]?.querySelector('.photo-link,.enlarge-image')?.focus({preventScroll:true});
  }else if(ev.target===track&&onEnlarge&&photos.length&&(ev.key==='Enter'||ev.key===' ')){
   ev.preventDefault();onEnlarge(index,track);
  }
 },{signal});
 root.querySelectorAll('.watch-slide img').forEach(img=>{const fail=()=>{img.hidden=true;const opener=img.parentNode.querySelector('.enlarge-image');if(opener){opener.disabled=true;opener.hidden=true}const p=document.createElement('span');p.className='image-unavailable';p.textContent='Bild derzeit nicht verfügbar · '+img.alt;img.parentNode.append(p)};img.addEventListener('error',fail,{once:true,signal});if(img.complete&&!img.naturalWidth)fail()});
 const resize=new ResizeObserver(()=>{if(!disposed&&track.clientWidth&&!down)to(index,false)});resize.observe(track);reflect();scheduleSettle();
 return {element:root,to,get index(){return index},destroy(){disposed=true;abort.abort();resize.disconnect();clearTimeout(settleTimer);cancelAnimationFrame(frame)}};
}
function lightbox(e,initial,returnTo,onReturn){
 const abort=new AbortController(),signal=abort.signal;
 const dialog=document.createElement('dialog');dialog.className='watch-lightbox';dialog.setAttribute('aria-label','Vergrößerte Produktbilder: '+productName(e));dialog.innerHTML='<button type="button" class="lightbox-close" aria-label="Bildansicht schließen">Schließen ×</button><div class="lightbox-zoom-surface" role="region" aria-label="Vergrößertes Bild – bewegen oder klicken zum Verkleinern" tabindex="0" hidden></div>';
 const gallery=createGallery(e,{large:true,initial});dialog.append(gallery.element);document.body.append(dialog);
 const surface=dialog.querySelector('.lightbox-zoom-surface'),track=gallery.element.querySelector('.watch-slides');let zoomed=false,lastPointer=null,pointerDown=null,dragged=false;
 const status=document.createElement('span');status.className='sr-only';status.setAttribute('role','status');dialog.append(status);
 let renderedSize='';
 function refreshZoom(){
  const img=gallery.element.querySelectorAll('.watch-slide img')[gallery.index];
  const size=zoomSize(img?.naturalWidth,img?.naturalHeight,track.clientWidth,track.clientHeight);
  if(!zoomed||!size)return;
  const sizeKey=[gallery.index,size.width,size.height,track.clientWidth,track.clientHeight].join(':');
  if(sizeKey===renderedSize)return;
  const panX=relativePan(surface.scrollLeft,surface.scrollWidth-surface.clientWidth),panY=relativePan(surface.scrollTop,surface.scrollHeight-surface.clientHeight);
  renderedSize=sizeKey;surface.style.height=track.clientHeight+'px';surface.replaceChildren();
  const stage=document.createElement('div');stage.className='lightbox-zoom-stage';
  const original=document.createElement('img');original.src=img.currentSrc||img.src;original.alt=img.alt;original.draggable=false;
  original.style.width=size.width+'px';original.style.height=size.height+'px';stage.append(original);surface.append(stage);
  surface.scrollLeft=(surface.scrollWidth-surface.clientWidth)*panX;surface.scrollTop=(surface.scrollHeight-surface.clientHeight)*panY;
 }
 function setZoom(value,point=null){
  if(value===zoomed)return;
  zoomed=value;lastPointer=point;renderedSize='';
  status.textContent=value?'Bild vergrößert. Bewegen oder ziehen zum Erkunden. Escape verkleinert.':'Vollständiges Bild. Klicken zum Vergrößern.';
  surface.hidden=!value;dialog.classList.toggle('is-zoomed',value);gallery.element.inert=value;
  if(value){refreshZoom();if(point){surface.scrollLeft=point.left;surface.scrollTop=point.top}surface.focus({preventScroll:true})}else{surface.replaceChildren();gallery.element.querySelectorAll('.watch-slide img')[gallery.index]?.focus({preventScroll:true})}
  images.forEach((img,i)=>{img.tabIndex=i===gallery.index?0:-1;img.setAttribute('aria-pressed',String(value&&i===gallery.index))})
 }
 const images=[...gallery.element.querySelectorAll('.watch-slide img')];
 images.forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Bild vergrößern');img.addEventListener('click',ev=>{
  if(dragged&&ev.detail)return;const r=track.getBoundingClientRect();const x=ev.detail?ev.clientX-r.left:r.width/2,y=ev.detail?ev.clientY-r.top:r.height/2;
  const point=zoomFocus(img.naturalWidth,img.naturalHeight,r.width,r.height,x,y);
  if(point){ev.stopPropagation();setZoom(true,{...point,x:ev.detail?ev.clientX:r.left+r.width/2,y:ev.detail?ev.clientY:r.top+r.height/2})}
 },{signal})});
 dialog.addEventListener('pointerdown',ev=>{pointerDown={x:ev.clientX,y:ev.clientY};dragged=false},{passive:true,signal});
 dialog.addEventListener('pointermove',ev=>{if(pointerDown&&Math.hypot(ev.clientX-pointerDown.x,ev.clientY-pointerDown.y)>8)dragged=true},{passive:true,signal});
 dialog.addEventListener('pointerup',()=>{pointerDown=null},{signal});dialog.addEventListener('pointercancel',()=>{pointerDown=null;dragged=true},{signal});
 surface.addEventListener('click',ev=>{ev.stopPropagation();if(!dragged||!ev.detail)setZoom(false)},{signal});
 surface.addEventListener('pointerleave',()=>{lastPointer=null},{signal});
 // Start at the clicked detail, then pan without jumping to a different position.
 surface.addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse'||!zoomed)return;
  if(lastPointer){surface.scrollLeft+=(ev.clientX-lastPointer.x)*2;surface.scrollTop+=(ev.clientY-lastPointer.y)*2}
  lastPointer={x:ev.clientX,y:ev.clientY};
 },{passive:true,signal});
 const stopObserving=observeGalleryIndex(gallery.element,()=>{if(zoomed)setZoom(false);images.forEach((img,i)=>{img.tabIndex=i===gallery.index?0:-1});refreshZoom()});
 gallery.element.querySelectorAll('.watch-slide img').forEach(img=>img.addEventListener('load',refreshZoom,{signal}));
 const resize=new ResizeObserver(refreshZoom);resize.observe(track);
 dialog.addEventListener('cancel',ev=>{if(zoomed){ev.preventDefault();setZoom(false)}},{signal});
 dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close(),{signal});
 dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()},{signal});
 dialog.addEventListener('keydown',ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
  if(zoomed&&['-','0'].includes(ev.key)){ev.preventDefault();setZoom(false);return}
  if(!zoomed&&['+','='].includes(ev.key)){ev.preventDefault();images[gallery.index]?.click();return}
  if(['Enter',' '].includes(ev.key)&&(images.includes(ev.target)||ev.target===surface)){ev.preventDefault();ev.stopPropagation();if(zoomed)setZoom(false);else ev.target.click();return}
  if(zoomed&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();surface.scrollBy({left:ev.key==='ArrowLeft'?-80:ev.key==='ArrowRight'?80:0,top:ev.key==='ArrowUp'?-80:ev.key==='ArrowDown'?80:0,behavior:'instant'});return}
  if(!zoomed&&(ev.key==='ArrowLeft'||ev.key==='ArrowRight')){ev.preventDefault();ev.stopPropagation();gallery.to(gallery.index+(ev.key==='ArrowRight'?1:-1))}
 },{capture:true,signal});
 dialog.addEventListener('close',()=>{abort.abort();stopObserving();resize.disconnect();const last=gallery.index;gallery.destroy();dialog.remove();const target=onReturn?.(last)||returnTo;target?.focus({preventScroll:true})},{once:true});
 images.forEach((img,i)=>{img.tabIndex=i===gallery.index?0:-1;img.setAttribute('aria-pressed','false')});
 dialog.showModal();gallery.to(initial,false);dialog.querySelector('.lightbox-close').focus({preventScroll:true});refreshZoom();return dialog;
}
function recommendation(e,container,signal){const b=badgesFor(e)[0];if(!b)return Object.assign(()=>{},{hide:()=>{}});const id='editorial-note-'+(++serial);const button=document.createElement('button');button.type='button';button.className='editorial-badge';button.setAttribute('aria-label',b.label+' – redaktionelle Empfehlung anzeigen');button.setAttribute('aria-controls',id);button.setAttribute('aria-expanded','false');button.innerHTML=icon(b.type);container.append(button);
 const pop=document.createElement('div');pop.id=id;pop.className='editorial-popover';pop.setAttribute('popover','manual');pop.setAttribute('role','note');pop.innerHTML=note(b);document.body.append(pop);button.setAttribute('aria-describedby',id);let opened=false,timer=0,pinned=false;
 function position(){if(!opened)return;const r=button.getBoundingClientRect();pop.style.width=Math.min(310,window.innerWidth-24)+'px';const p=pop.getBoundingClientRect();const below=r.bottom+10;pop.style.left=Math.max(12,Math.min(r.right-p.width,window.innerWidth-p.width-12))+'px';pop.style.top=Math.max(12,Math.min(below+p.height<window.innerHeight-12?below:r.top-p.height-10,window.innerHeight-p.height-12))+'px'}
 function show(){clearTimeout(timer);if(!opened){pop.showPopover();opened=true;button.setAttribute('aria-expanded','true')}position()}
 function hide(){clearTimeout(timer);if(opened)pop.hidePopover();opened=false;pinned=false;button.setAttribute('aria-expanded','false')}
 function leave(){clearTimeout(timer);if(!pinned)timer=setTimeout(hide,150)}
 button.addEventListener('click',ev=>{ev.stopPropagation();if(pinned){hide()}else{pinned=true;show()}},{signal});button.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')show()},{signal});button.addEventListener('pointerleave',leave,{signal});pop.addEventListener('pointerenter',()=>clearTimeout(timer),{signal});pop.addEventListener('pointerleave',leave,{signal});button.addEventListener('focus',show,{signal});button.addEventListener('blur',()=>{if(!pinned)hide()},{signal});
 document.addEventListener('pointerdown',ev=>{if(opened&&!pop.contains(ev.target)&&!button.contains(ev.target))hide()},{signal});document.addEventListener('keydown',ev=>{if(opened&&ev.key==='Escape'){ev.preventDefault();hide()}},{signal});window.addEventListener('resize',position,{signal});document.addEventListener('scroll',position,{capture:true,passive:true,signal});
 return Object.assign(()=>{hide();pop.remove();button.remove()},{hide});
}
export function productDetail(e,settings,{preview=false,articles=[]}={}){const root=document.createElement('article');root.className='watch-detail';const badges=badgesFor(e);root.innerHTML=`<a class="textlink" href="/${preview?'?preview=1':''}#uhren">← Zur Boutique</a><div class="watch-detail-heading"><span class="kicker">${esc(e.brand||'Aus der Uhrenbox')} / ${esc(label(e))}</span><h1>${esc(productName(e))}</h1><p>${esc(e.subtitle)}</p><p>${esc(formatPrice(e))}</p></div><div class="watch-detail-layout"><div class="detail-gallery-slot"></div><div class="watch-specifications"><h2>Die Details.</h2><dl>${[['Marke',e.brand],['Modell',e.model],['Verfügbarkeit',STATUS[e.status]],['Zustand',e.conditionDetail],['Gehäusematerial',e.caseMaterial],['Armbandmaterial',e.strapMaterial],['Kategorie',e.category],['Referenz',e.reference],['Baujahr',e.year],['Uhrwerk',e.movement],['Durchmesser',e.size],['Lieferumfang',e.scope],['Service & Zustand',e.service],...String(e.facts||'').split('\n').filter(Boolean).map(s=>{const i=s.indexOf(':');return i>0?[s.slice(0,i),s.slice(i+1)]:['Detail',s]})].filter(p=>p[1]).map(p=>`<div><dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd></div>`).join('')}</dl>${e.status!=='sold'?`<a class="cta" href="/anfragen?type=buy&amp;watch=${encodeURIComponent(e.id)}${preview?'&amp;preview=1':''}">Anfrage zu dieser Uhr</a>`:''}${e.demo?'<p class="notice">Beispielinhalt und Symbolbilder · Noch kein verbindliches Angebot.</p>':''}</div></div>${badges.length?`<aside class="editorial-notes"><h2>Aus der Redaktion</h2><div>${badges.map(b=>`<div class="editorial-note">${note(b)}</div>`).join('')}</div></aside>`:''}<section class="watch-full-story" id="geschichte"><div class="eyebrow">DAS UHRENJOURNAL${e.editorialRubric?' / '+esc(e.editorialRubric):''}</div><h2>${esc(e.editorialTitle||e.title||modelName(e))}</h2>${e.editorialSubtitle?`<p class="story-subtitle">${esc(e.editorialSubtitle)}</p>`:''}${paragraphs(e.text)}${reading(e)}</section>${productJournalHTML(e,articles,{preview})}`;
 const layout=root.querySelector('.watch-detail-layout'),heading=root.querySelector('.watch-detail-heading'),specs=root.querySelector('.watch-specifications');
 layout.prepend(heading);heading.querySelector('p:last-child').className='detail-price';heading.querySelector('p:not(.detail-price)').className='detail-subtitle';
 const offer=document.createElement('div');offer.className='detail-offer';heading.querySelector('.detail-price').before(offer);offer.append(heading.querySelector('.detail-price'));
 if(e.reference){const reference=document.createElement('p');reference.className='detail-reference';reference.textContent='Ref. '+e.reference;heading.querySelector('h1').after(reference)}
 const keyFacts=[e.movement,e.size,e.caseMaterial,e.conditionDetail].filter(Boolean);if(keyFacts.length){const facts=document.createElement('p');facts.className='detail-key-facts';facts.textContent=keyFacts.join(' · ');offer.before(facts)}
 if(e.demo){const demo=document.createElement('p');demo.className='detail-demo';demo.textContent='Beispielinhalt und Symbolbilder · Noch kein verbindliches Angebot.';offer.before(demo)}
 if(STATUS[e.status]){const availability=document.createElement('span');availability.className='detail-availability';availability.textContent=STATUS[e.status];offer.append(availability)}
 const actions=document.createElement('div');actions.className='detail-actions';const inquiry=specs.querySelector('.cta');if(inquiry){inquiry.className='action action-primary';actions.append(inquiry)}
 if(e.text||e.editorialTitle){const storyLink=document.createElement('a');storyLink.className='detail-story-link';storyLink.href='#geschichte';storyLink.innerHTML=icon('worth_a_read')+'<span>Geschichte entdecken</span>';actions.append(storyLink)}
 if(actions.children.length)heading.append(actions);if(inquiry){const note=document.createElement('p');note.className='detail-enquiry-note';note.textContent='Unverbindliche Anfrage · Kein Online-Kauf';heading.append(note)}
 specs.querySelectorAll('dl>div').forEach(row=>{if(['Service & Zustand','Lieferumfang','Detail'].includes(row.querySelector('dt').textContent))row.classList.add('spec-wide')});
 const content=document.createElement('div');content.className='detail-content-column';layout.append(content);content.append(heading,specs,root.querySelector('.watch-full-story'));const editorial=root.querySelector('.editorial-notes');if(editorial)content.append(editorial);
 const abort=new AbortController(),signal=abort.signal;let activeLightbox=null;
 // Only reuse same-origin catalogue parameters, never navigate to an arbitrary referrer.
 let previous=location.search;
 if(document.referrer){
  const from=new URL(document.referrer);
  if(from.origin===location.origin&&['/','/boutique'].includes(from.pathname))previous=from.search;
 }
 const params=catalogQuery(filterQuery(readFilters(previous),preview),readSelection(previous),new URLSearchParams(location.search).get('lang'));
 root.querySelector('.textlink').href='/'+(params?'?'+params:'')+'#uhren';
 const enlarge=(i,button)=>{
  if(activeLightbox?.open)return;
  activeLightbox=lightbox(e,i,button,last=>{
   gallery.to(last,false);
   if(gallery.element.clientWidth)return gallery.element.querySelectorAll('.enlarge-image')[last];
   return button.offsetWidth?button:root.querySelectorAll('.detail-photo')[last];
  });
 };
 const gallery=createGallery(e,{large:true,fill:true,onEnlarge:enlarge});const firstImage=gallery.element.querySelector('.watch-slide img');if(firstImage){firstImage.loading='eager';firstImage.fetchPriority='high'}
 gallery.element.classList.add('detail-mobile-gallery');const slot=root.querySelector('.detail-gallery-slot');slot.append(gallery.element);
 const photos=productPhotos(e),mosaic=document.createElement('div');mosaic.className='detail-photo-grid';mosaic.setAttribute('role','group');mosaic.setAttribute('aria-label','Produktbilder');
 photos.forEach((photo,index)=>{const button=document.createElement('button');button.type='button';button.className='detail-photo'+(index===0?' detail-photo-main':'');button.setAttribute('aria-label',`Bild ${index+1} vergrößern: ${photo.alt}`);button.setAttribute('aria-haspopup','dialog');const img=document.createElement('img');img.src=photo.src;img.alt=photo.alt;img.loading='lazy';img.decoding='async';const frame=photoFrame(photo,'detail');img.style.objectFit=frame.fit;img.style.objectPosition=frame.position;button.append(img);const count=document.createElement('span');count.className='detail-photo-number';count.setAttribute('aria-hidden','true');count.textContent=String(index+1).padStart(2,'0');button.append(count);img.addEventListener('error',()=>{img.hidden=true;const unavailable=document.createElement('span');unavailable.className='image-unavailable';unavailable.textContent='Bild derzeit nicht verfügbar';button.append(unavailable)},{once:true,signal});button.addEventListener('click',()=>enlarge(index,button),{signal});mosaic.append(button)});
 if(!photos.length){mosaic.innerHTML='<p class="image-unavailable">Noch kein Produktbild vorhanden.</p>'}slot.append(mosaic);
 if(photos.length){const all=document.createElement('button');all.type='button';all.className='action action-secondary detail-all-photos';all.setAttribute('aria-haspopup','dialog');all.innerHTML='<span>Alle Bilder ansehen</span> <span aria-hidden="true">('+photos.length+')</span>';all.addEventListener('click',()=>enlarge(0,all),{signal});slot.prepend(all)}
 // A tall text column scrolls normally until its bottom is visible, then stays beside the remaining photos.
 const sticky=()=>{const top=Math.min(24,window.innerHeight-content.getBoundingClientRect().height-24);content.style.setProperty('--detail-sticky-top',top+'px')};
 const observer=new ResizeObserver(sticky);observer.observe(content);window.addEventListener('resize',sticky,{passive:true,signal});sticky();
 return {element:root,destroy(){abort.abort();observer.disconnect();activeLightbox?.close();gallery.destroy()}};}

export function createWatchCard(e,{preview=false,catalog=false}={}){
 const abort=new AbortController(),signal=abort.signal,root=document.createElement('article');
 root.className='card watch-card folio-card';root.dataset.product=e.id;
 const url=productPath(e,preview),story=folioStory(e),storyId='folio-story-'+(++serial);
 root.innerHTML=`<div class="folio-visual"><div class="folio-photo"><div class="card-gallery-slot"></div><div class="folio-photo-header"><span class="badge">${e.condition==='nos'?'NEW OLD STOCK':'PRE-OWNED'}</span></div><button type="button" class="folio-open" aria-expanded="false" aria-controls="${storyId}">${icon('worth_a_read')}<span>Geschichte entdecken</span></button></div><section class="folio-story" id="${storyId}" role="region" aria-label="Geschichte zu ${esc(productName(e))}" aria-hidden="true" inert><button type="button" class="folio-close" aria-label="Geschichte schließen">×</button><div class="folio-story-scroll" tabindex="0"><div class="eyebrow">${esc(e.editorialRubric||'DAS UHRENJOURNAL')}</div><span class="folio-rule" aria-hidden="true"></span><h3>${esc(e.editorialTitle||e.title||modelName(e))}</h3>${e.editorialSubtitle?`<p class="folio-subtitle">${esc(e.editorialSubtitle)}</p>`:''}<div class="folio-story-text">${paragraphs(story.text||(!story.available?'Zu dieser Uhr ist noch keine Geschichte hinterlegt.':''))}</div><a class="folio-story-link" href="${url}${story.text?'#geschichte':''}">${story.text?'Geschichte weiterlesen':'Details ansehen'}</a>${reading(e)}</div></section></div><div class="folio-info"><div class="folio-info-inner"><div class="product-identity"><div class="product-brand">${esc(e.brand||'Hersteller nicht hinterlegt')}</div><h3><a href="${url}">${esc(modelName(e))}</a></h3>${e.reference?`<p class="product-reference">Ref. ${esc(e.reference)}</p>`:''}</div></div></div>`;
 const gallery=createGallery(e,{productURL:url});root.querySelector('.card-gallery-slot').append(gallery.element);

 const panel=root.querySelector('.folio-story'),open=root.querySelector('.folio-open'),close=root.querySelector('.folio-close');
 const header=root.querySelector('.folio-photo-header');
 if(catalog){
  // The original controls remain attached to this one gallery in either view.
  root.setAttribute('aria-label',productName(e));
  const controls=gallery.element.querySelector('.watch-gallery-nav');
  if(story.available){
   controls.removeAttribute('aria-hidden');
   open.title='Geschichte entdecken';
   open.setAttribute('aria-label','Geschichte entdecken · '+productName(e));
   open.querySelector('span').textContent='Geschichte';
   controls.prepend(open);
  }else open.remove();
  const identity=root.querySelector('.product-identity');
  const brand=identity.querySelector('.product-brand');
  const condition=header.querySelector('.badge');
  condition.className='folio-condition';
  const maker=document.createElement('span');
  maker.textContent=brand.textContent;
  brand.replaceChildren(maker,document.createTextNode(' '),condition);
  const save=document.createElement('button');
  save.type='button';
  save.dataset.save=e.id;
  save.setAttribute('aria-label','Uhr merken · '+productName(e));
  save.setAttribute('aria-pressed','false');
  save.innerHTML=viewIcon('bookmark');
  header.append(save);
  identity.prepend(header);
 }
 const disposeBadge=recommendation(e,header,signal);
 let opened=false,scrollFrame=0;
 function ensureVisible(){
  cancelAnimationFrame(scrollFrame);scrollFrame=requestAnimationFrame(()=>{
   if(!opened)return;
   if(catalog){
    const r=panel.getBoundingClientRect();
    if(r.top<0||r.top+60>innerHeight)panel.scrollIntoView({block:'start',behavior:'instant'});
    return;
   }
   const rail=root.closest('.arrivals-track');if(!rail)return;
   const r=rail.getBoundingClientRect(),c=root.getBoundingClientRect();
   const delta=c.right>r.right?c.right-r.right:c.left<r.left?c.left-r.left:0;
   if(Math.abs(delta)>1)rail.scrollBy({left:delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
 }
 function setOpen(value,focus=true){
  if(!panel)return;disposeBadge.hide();
  if(value){for(const sibling of root.parentElement?.querySelectorAll('.folio-card.is-open')||[])if(sibling!==root)sibling.dispatchEvent(new Event('folio:close'))}
  opened=value;root.classList.toggle('is-open',value);panel.inert=!value;panel.setAttribute('aria-hidden',String(!value));open.setAttribute('aria-expanded',String(value));
  if(focus)(value?close:open).focus({preventScroll:value});if(value)ensureVisible();
 }
 open?.addEventListener('click',()=>setOpen(!opened),{signal});close?.addEventListener('click',()=>setOpen(false),{signal});
 root.addEventListener('folio:close',()=>setOpen(false,false),{signal});
 document.addEventListener('keydown',ev=>{if(!ev.defaultPrevented&&ev.key==='Escape'&&opened&&!document.querySelector('dialog[open]')){ev.preventDefault();setOpen(false,root.contains(document.activeElement))}},{signal});
 root.addEventListener('transitionend',ev=>{if(ev.target===root){ensureVisible();root.parentElement?.dispatchEvent(new Event('folio:layout'))}},{signal});
 // Keep the existing catalog reset API; this now closes a folio rather than flipping it.
 return {root,gallery,flip:setOpen,destroy(){abort.abort();cancelAnimationFrame(scrollFrame);gallery.destroy();disposeBadge()}};
}
