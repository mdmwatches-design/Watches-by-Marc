import {productAlt} from './editorial-badges.mjs';
import {productPath,productName} from './catalog-data.mjs';
import {cardImageAttributes,cardPhotoFrame} from './card-images.mjs';
import {photoSources} from './photo-presentation.mjs';
import {escapeHTML as esc} from './article-template.mjs';
import {viewIcon,savedIds,storeSaved} from './catalog-view.mjs?v=frankfurt';

const paths={back:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const pressed=(button,v)=>button.setAttribute('aria-pressed',String(v));
const en=()=>document.documentElement.lang==='en';

// Maintain one active photo per catalogue card and open that same image on the detail page.
export function collectionGallery(w,preview,card){
 const root=document.createElement('div'),url=productPath(w,preview),photos=w.images||[],n=photos.length;
 root.className='watch-gallery';
 const steps=n>1?`<button type="button" class="gallery-arrow previous" data-step="-1" aria-label="Vorheriges Produktbild">${icon('back')}</button>
 <div class="watch-dots" role="group" aria-label="Produktbild auswählen">${photos.map((_,j)=>`<button type="button" data-at="${j}" aria-label="${en()?'Image':'Bild'} ${j+1} / ${n}"><span></span></button>`).join('')}</div>
 <span class="watch-counter" aria-live="polite" aria-atomic="true"></span>
 <button type="button" class="gallery-arrow next" data-step="1" aria-label="Nächstes Produktbild">${icon('next')}</button>`:'';
 root.innerHTML=`<div class="watch-image-area"><a href="${url}" class="wb-open" aria-label="${esc(productName(w))}"></a></div><div class="watch-gallery-nav">${steps}</div>`;
 const link=root.querySelector('.wb-open'),marks=[...root.querySelectorAll('[data-at]')],status=root.querySelector('[aria-live]');
 let i=0;
 function show(j){
  if(!n){link.textContent='Noch kein Produktbild vorhanden.';return}
  i=(j+n)%n;const p=photos[i],frame=cardPhotoFrame(p),alt=productAlt(w,p,i);
  const position=w.reference==='A1739102/BA78'&&!p.framing?.card&&!i?'50% 67%':frame.position;
  link.innerHTML=`<img src="${esc(photoSources(p)?.src||p.url)}" ${cardImageAttributes(p,esc)} alt="${esc(alt)}" loading="lazy" decoding="async" draggable="false" style="object-position:${position}">`;
  marks.forEach((b,k)=>pressed(b,i===k));
  if(marks[i]){
   const rail=marks[i].parentNode;
   rail.scrollLeft=marks[i].offsetLeft-(rail.clientWidth-marks[i].offsetWidth)/2;
  }
  const dest=i?url+(preview?'&':'?')+'photo='+(i+1):url;
  link.setAttribute('href',dest);
  card.querySelector('.product-identity h3 a').setAttribute('href',dest);
  const story=card.querySelector('.folio-story-link');
  if(story)story.setAttribute('href',dest+(w.text?'#geschichte':''));
  if(status)status.textContent=(i+1)+' / '+n;
  const image=link.querySelector('img');
  image.onerror=()=>{if(link.contains(image))link.textContent='Bild derzeit nicht verfügbar'};
  link.setAttribute('aria-label',productName(w)+' · '+alt);
 }
 root.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-at],[data-step]');
  if(b)show(b.hasAttribute('data-at')?+b.dataset.at:i+Number(b.dataset.step));
 });
 link.onkeydown=ev=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(ev.key)){ev.preventDefault();show(ev.key==='Home'?0:ev.key==='End'?n-1:i+(ev.key==='ArrowLeft'?-1:1))}};
 bindCardGestures(link,n,delta=>show(i+delta));
 show(0);return {element:root,destroy(){root.remove()}};
}

export function watchNavigation(root,w,entries,preview){
 const at=entries.findIndex(e=>e.id===w.id);
 if(at<0||entries.length<2)return;
 const bar=document.createElement('div');bar.className='wb-browse';
 const path=step=>productPath(entries[(at+step+entries.length)%entries.length],preview);
 bar.innerHTML=`<button type="button" aria-label="${en()?'Save':'Merken'} · ${esc(productName(w))}">${viewIcon('bookmark')}</button>
 <a href="${path(-1)}" aria-label="${en()?'Previous watch':'Vorherige Uhr'}">${icon('back')}</a>
 <span>${at+1} / ${entries.length}</span>
 <a href="${path(1)}" aria-label="${en()?'Next watch':'Nächste Uhr'}">${icon('next')}</a>`;
 const b=bar.querySelector('button');pressed(b,savedIds().has(w.id));
 b.onclick=()=>{const ids=savedIds();if(ids.has(w.id))ids.delete(w.id);else ids.add(w.id);pressed(b,ids.has(w.id));storeSaved(ids)};
 const back=root.querySelector('.textlink');
 back.before(bar);bar.prepend(back);
}

export function bindCardGestures(link,count,step){
 let down=null,suppress=false;
 // Suppress only the click produced by this gesture. A new press always starts fresh.
 link.onpointerdown=ev=>{
  if(ev.isPrimary===false||ev.button!==0)return;
  suppress=false;down={x:ev.clientX,y:ev.clientY,id:ev.pointerId};
  if(count>1)link.setPointerCapture?.(ev.pointerId);
 };
 link.onpointercancel=()=>{down=null;suppress=true};
 link.onpointerup=ev=>{
  if(!down||ev.pointerId!==down.id)return;
  const x=ev.clientX-down.x,y=ev.clientY-down.y;down=null;
  suppress=Math.hypot(x,y)>14;
  if(count>1&&Math.abs(x)>32&&Math.abs(x)>Math.abs(y)*1.25)step(x<0?1:-1);
 };
 link.onclick=ev=>{if(ev.detail&&suppress)ev.preventDefault();suppress=false};
}
