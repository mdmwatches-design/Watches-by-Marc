import {viewIcon,catalogQuery,readSelection} from './catalog-view.mjs';
import {collectionGallery,watchNavigation} from './collection.mjs?v=offer-1';
import {newest,stockEntries,readFilters,filterQuery} from './catalog-data.mjs?v=offer-1';
import {photoFrame,photoSources} from './photo-presentation.mjs?v=portrait-fill-1';
import {observeGalleryIndex,relativePan} from './lightbox-state.mjs';
import {folioStory} from './folio-layout.mjs';
import {slidePosition,nearestSlide,atSlideRest} from './gallery-position.mjs';
import {zoomSize,zoomFocus} from './lightbox-geometry.mjs';
import {cardImageAttributes,cardPhotoFrame} from './card-images.mjs';
import {productJournalHTML} from './product-journal.mjs';
import {modelName,productName,productPath,watchOffer} from './catalog-data.mjs?v=offer-1';
import {BADGES,badgesFor,productPhotos} from './editorial-badges.mjs';
export const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paragraphs=t=>String(t||'').split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('');
const icon=type=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="${BADGES[type].path}"/></svg>`;
const reading=e=>e.articleVerified&&/^https:\/\//.test(e.articleUrl||'')?`<div class="further-reading"><span class="eyebrow">Weiterführende Lektüre</span><a href="${esc(e.articleUrl)}" target="_blank" rel="noopener noreferrer">${esc(e.articleLabel||'Fachartikel lesen')}<span class="sr-only"> (neuer Tab)</span></a></div>`:'';
const note=b=>`${icon(b.type)}<div><h3>${esc(b.label)}</h3><p>${esc(b.description)}</p>${b.comment?.trim()?`<blockquote>${esc(b.comment)}</blockquote>`:''}</div>`;
let serial=0;
export const tabletPhotoGridQuery='(min-width:720px) and (max-width:1199px) and (min-height:600px), (min-width:1200px) and (max-width:1439px) and (min-height:600px) and (hover:none) and (pointer:coarse)';
export const phonePhotoGridQuery='(max-width:719px), (max-width:999px) and (max-height:599px)';
export const contactPhotoGridQuery=tabletPhotoGridQuery+', '+phonePhotoGridQuery;
// Native horizontal scrolling provides touch momentum and allows vertical page scrolling.
export function createGallery(e,{large=false,fill=false,onEnlarge=null,initial=0,phoneSlot=null}={}){
 const photos=productPhotos(e),uid='watch-gallery-'+(++serial),root=document.createElement('div');root.className='watch-gallery'+(large?' large':'');root.dataset.gallery=uid;
 root.innerHTML=`<div class="watch-image-area"><div class="watch-slides" tabindex="0" role="region" aria-label="Bildergalerie: ${esc(productName(e))}">${photos.map((p,i)=>{const framing=large?(fill?photoFrame(p,'detail'):{fit:'contain',position:'center',scale:1}):cardPhotoFrame(p);return `<figure class="watch-slide"><img src="${esc(large?p.src:(photoSources(p)?.src||p.src))}" ${large?'':cardImageAttributes(p,esc)} alt="${esc(p.alt)}" loading="lazy" decoding="async" draggable="false" style="object-fit:${framing.fit};object-position:${framing.position};--photo-crop-scale:${framing.scale};--photo-crop-origin:${framing.position}">${large&&onEnlarge?`<button type="button" class="enlarge-image" aria-haspopup="dialog" aria-label="Bild ${i+1} vergrößern"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/></svg></span></button>`:''}</figure>`}).join('')||'<div class="image-unavailable">Noch kein Produktbild vorhanden.</div>'}</div>${photos.length>1?'<button class="gallery-arrow previous" type="button" aria-label="Vorheriges Produktbild"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><button class="gallery-arrow next" type="button" aria-label="Nächstes Produktbild"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button>':''}</div>${photos.length>1?`<div class="watch-gallery-nav"><div class="watch-dots" role="group" aria-label="Produktbild auswählen">${photos.map((p,i)=>`<button type="button" data-index="${i}" aria-label="Bild ${i+1}: ${esc(p.alt)}" aria-pressed="${i===0}">${large?`<img src="${esc(p.src)}" alt="" loading="lazy" decoding="async">`:'<span></span>'}</button>`).join('')}</div><span class="watch-counter" aria-live="polite" aria-atomic="true"></span></div>`:(!large?'<div class="watch-gallery-nav" aria-hidden="true"></div>':'')}<p class="watch-image-caption" ${large?'':'hidden'}></p>`;
 // Keep card photography free of navigation overlays; retain the same buttons/listeners.
 if(!large&&photos.length>1){const nav=root.querySelector('.watch-gallery-nav');nav.prepend(root.querySelector('.previous'));nav.append(root.querySelector('.next'));}
 const track=root.querySelector('.watch-slides');let index=Math.min(initial,Math.max(0,photos.length-1)),frame=0,settleTimer=0,disposed=false;
 const abort=new AbortController(),signal=abort.signal;
 const isDetail=large&&fill&&onEnlarge;
 const contactGrid=isDetail?matchMedia(contactPhotoGridQuery):null;
 const phoneGrid=isDetail&&phoneSlot?matchMedia(phonePhotoGridQuery):null;
 const nav=root.querySelector('.watch-gallery-nav'),counter=nav?.querySelector('.watch-counter');
 const thumbnailButtons=[...root.querySelectorAll('[data-index]')];
 const caption=root.querySelector('.watch-image-caption');
 let pager=null,pagerButtons=[];
 if(phoneGrid&&nav){
  pager=document.createElement('div');pager.className='detail-phone-pager';
  pager.setAttribute('role','group');pager.setAttribute('aria-label','Produktbild auswählen');
  pager.innerHTML=photos.map((p,i)=>`<button type="button" data-page-index="${i}" aria-label="Bild ${i+1}: ${esc(p.alt)}" aria-pressed="false"><span aria-hidden="true"></span></button>`).join('');
  nav.before(pager);pagerButtons=[...pager.querySelectorAll('button')];
 }
 if(isDetail&&nav){
  nav.classList.add('detail-contact-sheet');
  thumbnailButtons.forEach((b,i)=>b.querySelector('img')?.style.setProperty('--detail-thumb-focus',photoFrame(photos[i],'detail').position));
 }
 function syncMode(){
  if(!isDetail||!nav)return;
  const phone=!!phoneGrid?.matches,contact=!!contactGrid?.matches;
  if(phoneGrid&&phoneSlot){
   const active=document.activeElement,wasInNav=nav.contains(active),wasInPager=pager?.contains(active);
   if(phone&&nav.parentElement!==phoneSlot)phoneSlot.append(nav);
   else if(!phone&&nav.parentElement!==root)root.insertBefore(nav,caption);
   phoneSlot.hidden=!phone;
   if(pager)pager.hidden=!phone;
   if(wasInNav&&active?.isConnected)active.focus({preventScroll:true});
   if(!phone&&wasInPager)track.focus({preventScroll:true});
  }
  thumbnailButtons.forEach(b=>{
   if(contact)b.setAttribute('aria-haspopup','dialog');else b.removeAttribute('aria-haspopup');
  });
 }
 if(contactGrid){
  syncMode();contactGrid.addEventListener('change',syncMode,{signal});
  phoneGrid?.addEventListener('change',syncMode,{signal});
  window.addEventListener('resize',syncMode,{signal,passive:true});
 }
 function reflect(){
  if(root.dataset.index!==String(index))root.dataset.index=String(index);
  for(const [i,b] of thumbnailButtons.entries())b.setAttribute('aria-pressed',String(i===index));
  for(const [i,b] of pagerButtons.entries())b.setAttribute('aria-pressed',String(i===index));
  if(large&&!contactGrid?.matches){
   const active=thumbnailButtons[index],rail=active?.parentElement;
   if(rail&&rail.scrollWidth>rail.clientWidth){
    const item=active.getBoundingClientRect(),box=rail.getBoundingClientRect();
    if(item.left<box.left)rail.scrollLeft+=item.left-box.left;
    else if(item.right>box.right)rail.scrollLeft+=item.right-box.right;
   }
  }
  if(counter)counter.textContent=`${index+1} / ${photos.length}`;
  caption.textContent=photos[index]?.caption||'';caption.hidden=!large||!caption.textContent;
 }
 // All slides share an exact layout width; 3D flip transforms must not alter scroll targets.
 const slides=[...track.querySelectorAll('.watch-slide')];
 const slideWidth=()=>slides.length?parseFloat(getComputedStyle(slides[0]).width)||0:0;
 const slideLeft=i=>slidePosition(i,slideWidth());
 function nearest(){return nearestSlide(track.scrollLeft,slideWidth(),slides.length)}
 function reveal(){clearTimeout(settleTimer);root.classList.remove('gallery-settled');for(const i of [index-1,index,index+1]){const image=slides[(i+slides.length)%slides.length]?.querySelector('img');if(image)image.loading='eager'}}
 function settle(){
  clearTimeout(settleTimer);if(disposed||down||!slides.length||!slideWidth())return;
  index=nearest();if(!atSlideRest(track.scrollLeft,slideWidth(),index)){root.classList.remove('gallery-settled');reflect();return;}slides.forEach((slide,i)=>slide.classList.toggle('is-current',i===index));
  root.classList.add('gallery-settled');reflect();
 }
 function scheduleSettle(){clearTimeout(settleTimer);settleTimer=setTimeout(settle,160)}
 function to(i,smooth=true){if(!photos.length)return;reveal();index=(i+photos.length)%photos.length;track.scrollTo({left:slideLeft(index),behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});reflect();scheduleSettle()}
 track.addEventListener('scroll',()=>{reveal();cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(track.clientWidth){index=nearest();reflect()}});scheduleSettle()},{passive:true,signal});
 track.addEventListener('scrollend',settle,{passive:true,signal});
 track.addEventListener('wheel',()=>{reveal();scheduleSettle()},{passive:true,signal});
 root.querySelector('.previous')?.addEventListener('click',()=>to(index-1),{signal});root.querySelector('.next')?.addEventListener('click',()=>to(index+1),{signal});
 thumbnailButtons.forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.index);if(contactGrid?.matches)onEnlarge(i,b);else to(i,!large)},{signal}));
 pagerButtons.forEach(b=>b.addEventListener('click',()=>to(Number(b.dataset.pageIndex),false),{signal}));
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
  if(Math.abs(track.scrollLeft-down.left)>4||Math.hypot(ev.clientX-down.x,ev.clientY-down.y)>14)dragged=true;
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
 track.addEventListener('keydown',ev=>{if(ev.target!==track)return;if(['ArrowLeft','ArrowRight','Home','End'].includes(ev.key)){ev.preventDefault();to(ev.key==='Home'?0:ev.key==='End'?photos.length-1:index+(ev.key==='ArrowRight'?1:-1))}else if(onEnlarge&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();onEnlarge(index,track)}},{signal});
 root.querySelectorAll('.watch-slide img').forEach(img=>{const fail=()=>{img.hidden=true;const opener=img.parentNode.querySelector('.enlarge-image');if(opener){opener.disabled=true;opener.hidden=true}const p=document.createElement('span');p.className='image-unavailable';p.textContent='Bild derzeit nicht verfügbar · '+img.alt;img.parentNode.append(p)};img.addEventListener('error',fail,{once:true,signal});if(img.complete&&!img.naturalWidth)fail()});
 const resize=new ResizeObserver(()=>{if(!disposed&&track.clientWidth&&!down){syncMode();to(index,false)}});resize.observe(track);reflect();scheduleSettle();
 return {element:root,to,get index(){return index},destroy(){disposed=true;abort.abort();resize.disconnect();clearTimeout(settleTimer);cancelAnimationFrame(frame)}};
}
function lightbox(e,initial,returnTo,onReturn){
 const abort=new AbortController(),signal=abort.signal;
 const dialog=document.createElement('dialog');dialog.className='watch-lightbox';dialog.setAttribute('aria-label','Vergrößerte Produktbilder: '+productName(e));dialog.innerHTML=`<div class="lightbox-title">${esc(productName(e))}</div><button type="button" class="lightbox-zoom" aria-label="Bild vergrößern" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5M8 10.5h5"/><path class="zoom-plus" d="M10.5 8v5"/></svg></button><button type="button" class="lightbox-close" aria-label="Bildansicht schließen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="lightbox-zoom-surface" role="region" aria-label="Vergrößertes Bild – bewegen oder klicken zum Verkleinern" tabindex="0" hidden></div>`;
 const gallery=createGallery(e,{large:true,initial});dialog.append(gallery.element);document.body.append(dialog);
 const zoomButton=dialog.querySelector('.lightbox-zoom'),surface=dialog.querySelector('.lightbox-zoom-surface'),track=gallery.element.querySelector('.watch-slides');let zoomed=false,lastPointer=null,pointerDown=null,dragged=false;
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
  zoomed=value;lastPointer=point;renderedSize='';zoomButton.setAttribute('aria-pressed',String(value));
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
 zoomButton.addEventListener('click',()=>{if(zoomed)setZoom(false);else images[gallery.index]?.click()},{signal});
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
// Catalog photos and detail pages use the same one-based photo URL.
export function selectedPhoto(search,count){
 const number=Number(new URLSearchParams(search).get('photo'));
 return Number.isInteger(number)&&number>0&&number<=count?number-1:0;
}

export function detailMarkup(e,{preview=false,articles=[]}={}){
 const offerData=watchOffer(e),badges=badgesFor(e);
 const extra=String(e.facts||'').split('\n').filter(Boolean).map(line=>{
  const i=line.indexOf(':');
  return i>0?[line.slice(0,i),line.slice(i+1).trim()]:['Detail',line];
 });
 const condition=e.conditionDetail||offerData.condition;
 const rows=[
  ['Durchmesser',e.size],['Gehäuse',e.caseMaterial],['Uhrwerk',e.movement],
  ...extra,['Armband',e.strapMaterial],['Kategorie',e.category],['Baujahr',e.year],
  ['Zustand',condition],['Lieferumfang',e.scope],['Service & Zustand',e.service]
 ].filter(([,v])=>String(v??'').trim()).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
 const model=modelName(e);
 const storyTitle=e.editorialTitle||e.title;
 const subtitle=e.subtitle?.trim();
 const story=[
  e.editorialRubric?`<div class="eyebrow">${esc(e.editorialRubric)}</div>`:'',
  storyTitle&&storyTitle.trim()!==model?`<h2>${esc(storyTitle)}</h2>`:'',
  e.editorialSubtitle?`<p class="story-subtitle">${esc(e.editorialSubtitle)}</p>`:'',
  paragraphs(e.text),reading(e)
 ].join('');
 const offer=`<div class="detail-offer"><p class="detail-price">${esc(offerData.price)}</p>${offerData.status?`<span class="detail-availability">${esc(offerData.status)}</span>`:''}</div>`;
 const action=e.status==='sold'?'':`<div class="detail-actions"><a class="action action-primary" href="/anfragen?type=buy&amp;watch=${encodeURIComponent(e.id)}${preview?'&amp;preview=1':''}">Anfrage zu dieser Uhr</a></div>`;
 return `<a class="textlink" href="/${preview?'?preview=1':''}#uhren">← Zur Boutique</a>
 <div class="watch-detail-layout">
  <div class="detail-gallery-slot"></div>
  <div class="detail-content-column">
   <div class="watch-detail-heading">
    <span class="kicker">${esc(e.brand||'Aus der Uhrenbox')}</span>
    <h1>${esc(model)}</h1>
    ${e.reference?`<p class="detail-reference">Ref. ${esc(e.reference)}</p>`:''}
    ${subtitle&&subtitle!=='Ref. '+e.reference?`<p class="detail-subtitle">${esc(subtitle)}</p>`:''}
   </div>
   ${offer}${action}
   ${action?'<p class="detail-enquiry-note">Unverbindliche Anfrage · Kein Online-Kauf</p>':''}
   <div class="detail-phone-photos" hidden></div>
   ${story?`<section class="watch-full-story" id="geschichte">${story}</section>`:''}
   ${rows?`<div class="watch-specifications"><dl>${rows}</dl></div>`:''}
   ${badges.length?`<aside class="editorial-notes"><h2>Aus der Redaktion</h2><div>${badges.map(b=>`<div class="editorial-note">${note(b)}</div>`).join('')}</div></aside>`:''}
  </div>
 </div>${productJournalHTML(e,articles,{preview})}`;
}

export function productDetail(e,settings,{preview=false,articles=[],entries=[]}={}){
 const root=document.createElement('article');
 root.className='watch-detail wb-portrait';
 root.innerHTML=detailMarkup(e,{preview,articles});
 // Only reuse same-origin catalogue parameters, never navigate to an arbitrary referrer.
 let previous=location.search;
 if(document.referrer){
  const from=new URL(document.referrer);
  if(from.origin===location.origin&&['/','/boutique'].includes(from.pathname))previous=from.search;
 }
 const params=catalogQuery(filterQuery(readFilters(previous),preview),readSelection(previous),new URLSearchParams(location.search).get('lang'));
 root.querySelector('.textlink').href='/'+(params?'?'+params:'')+'#uhren';
 watchNavigation(root,e,newest(stockEntries(entries)),preview);
 let activeLightbox=null;
 const initial=selectedPhoto(location.search,productPhotos(e).length);
 const gallery=createGallery(e,{large:true,fill:true,initial,phoneSlot:root.querySelector('.detail-phone-photos'),onEnlarge:(i,button)=>{
  if(activeLightbox?.open)return;
  activeLightbox=lightbox(e,i,button,last=>{
   activeLightbox=null;
   if(!root.isConnected)return;
   // Keep the contact sheet stable when returning from an alternate photo.
   if(button?.hasAttribute('data-index')&&matchMedia(contactPhotoGridQuery).matches)return button;
   gallery.to(last,false);
   return gallery.element.querySelectorAll('.enlarge-image')[last];
  });
 }});
 gallery.element.classList.add('detail-mobile-gallery');
 const mainImage=gallery.element.querySelectorAll('.watch-slide img')[initial];
 if(mainImage){mainImage.loading='eager';mainImage.fetchPriority='high'}
 root.querySelector('.detail-gallery-slot').append(gallery.element);
 return {element:root,destroy(){activeLightbox?.close();gallery.destroy()}};
}

export function createWatchCard(e,{preview=false,catalog=false}={}){
 const abort=new AbortController(),signal=abort.signal,root=document.createElement('article');
 root.className='card watch-card folio-card';root.dataset.product=e.id;
 const url=productPath(e,preview),story=folioStory(e),storyId='folio-story-'+(++serial);
 root.innerHTML=`<div class="folio-visual"><div class="folio-photo"><div class="card-gallery-slot"></div><div class="folio-photo-header"><span class="badge">${e.condition==='nos'?'NEW OLD STOCK':'PRE-OWNED'}</span></div><button type="button" class="folio-open" aria-expanded="false" aria-controls="${storyId}">${icon('worth_a_read')}<span>Geschichte entdecken</span></button></div><section class="folio-story" id="${storyId}" role="region" aria-label="Geschichte zu ${esc(productName(e))}" aria-hidden="true" inert><button type="button" class="folio-close" aria-label="Geschichte schließen">×</button><div class="folio-story-scroll" tabindex="0"><div class="eyebrow">${esc(e.editorialRubric||'DAS UHRENJOURNAL')}</div><span class="folio-rule" aria-hidden="true"></span><h3>${esc(e.editorialTitle||e.title||modelName(e))}</h3>${e.editorialSubtitle?`<p class="folio-subtitle">${esc(e.editorialSubtitle)}</p>`:''}<div class="folio-story-text">${paragraphs(story.text||(!story.available?'Zu dieser Uhr ist noch keine Geschichte hinterlegt.':''))}</div><a class="folio-story-link" href="${url}${story.text?'#geschichte':''}">${story.text?'Geschichte weiterlesen':'Details ansehen'}</a>${reading(e)}</div></section></div><div class="folio-info"><div class="folio-info-inner"><div class="product-identity"><div class="product-brand">${esc(e.brand||'Hersteller nicht hinterlegt')}</div><h3><a href="${url}">${esc(modelName(e))}</a></h3>${e.reference?`<p class="product-reference">Ref. ${esc(e.reference)}</p>`:''}</div></div></div>`;
 const gallery=catalog?collectionGallery(e,preview,root):createGallery(e);root.querySelector('.card-gallery-slot').append(gallery.element);

 const panel=root.querySelector('.folio-story'),open=root.querySelector('.folio-open'),close=root.querySelector('.folio-close');
 const header=root.querySelector('.folio-photo-header');
 let setView=()=>{};
 if(catalog){
  // The original controls remain attached to this one gallery in either view.
  root.classList.add('wb-card');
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
  const offerData=watchOffer(e);
  condition.textContent=e.status==='reserved'?offerData.status:offerData.condition.toUpperCase();
  condition.hidden=!condition.textContent;
  const model=identity.querySelector('h3 a');
  model.textContent=modelName(e);
  const ref=identity.querySelector('.product-reference')||document.createElement('p');
  ref.className='product-reference';
  ref.replaceChildren();
  identity.append(ref);
  const specs=document.createElement('p');
  specs.className='wb-specs';
  const details=[e.year,e.size].map(value=>String(value??'').trim()).filter(Boolean);
  specs.textContent=details.join(' · ');
  identity.append(specs);
  const offer=document.createElement('span');
  offer.className='wb-offer';offer.textContent=offerData.price;
  identity.append(offer);
  const maker=document.createElement('span');
  maker.className='wb-brand';maker.textContent=brand.textContent;
  brand.replaceChildren(maker,document.createTextNode(' '),condition);
  const save=document.createElement('button');
  save.type='button';
  save.className='wb-pin';save.dataset.save=e.id;
  save.setAttribute('aria-label','Uhr merken · '+productName(e));
  save.setAttribute('aria-pressed','false');
  save.innerHTML=viewIcon('bookmark');
  header.append(save);
  const heading=document.createElement('div');
  heading.className='wb-card-heading';
  heading.append(brand,header);
  identity.prepend(heading);
  root.dataset.offerStatus=e.status||'';
  // Reuse the same buttons, image, price and story across both views.
  // Moving the header (rather than duplicating it) preserves bookmark and note state.
  let currentView;
  setView=view=>{
   if(currentView===view)return;
   currentView=view;
   const galleryView=view==='gallery';
   (galleryView?root.querySelector('.folio-photo'):heading).append(header);
   ref.replaceChildren();
   if(!galleryView&&e.size)ref.append(document.createTextNode(e.size));
   if(!galleryView&&e.size&&e.reference){
    const divider=document.createElement('span');
    divider.className='wb-ref-divider';divider.textContent=' · ';ref.append(divider);
   }
   if(e.reference)ref.append(document.createTextNode('Ref. '+e.reference));
   ref.hidden=!ref.textContent;
   specs.hidden=!galleryView||!details.length;
  };
  setView('gallery');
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
  opened=value;root.classList.toggle('is-open',value);panel.inert=!value;panel.setAttribute('aria-hidden',String(!value));open?.setAttribute('aria-expanded',String(value));
  if(focus)(value?close:open)?.focus({preventScroll:value});if(value)ensureVisible();
 }
 open?.addEventListener('click',()=>setOpen(!opened),{signal});close?.addEventListener('click',()=>setOpen(false),{signal});
 root.addEventListener('folio:close',()=>setOpen(false,false),{signal});
 document.addEventListener('keydown',ev=>{if(!ev.defaultPrevented&&ev.key==='Escape'&&opened&&!document.querySelector('dialog[open]')){ev.preventDefault();setOpen(false,root.contains(document.activeElement))}},{signal});
 root.addEventListener('transitionend',ev=>{if(ev.target===root){ensureVisible();root.parentElement?.dispatchEvent(new Event('folio:layout'))}},{signal});
 // Keep the existing catalog reset API; this now closes a folio rather than flipping it.
 return {root,gallery,setView,flip:setOpen,destroy(){abort.abort();cancelAnimationFrame(scrollFrame);gallery.destroy();disposeBadge()}};
}
