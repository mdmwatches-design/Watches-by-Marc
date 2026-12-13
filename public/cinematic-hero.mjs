import {photoFrame,photoSources} from './photo-presentation.mjs';
import {siteCopy} from './site-copy.mjs';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function heroImageSources(photo){
 if(!photo?.url)return {src:'',srcset:''};
 const local=photoSources(photo,'100vw');if(local)return local;
 try{const u=new URL(photo.url);if(u.protocol==='https:'&&u.hostname==='images.unsplash.com'){
  const variant=w=>{const v=new URL(u);v.searchParams.set('w',String(w));return v.href};
  return {src:variant(1400),srcset:[640,960,1400,1920,2400].map(w=>variant(w)+' '+w+'w').join(', ')};
 }}catch{}
 return {src:photo.url,srcset:''};
}
const identity=p=>{try{const u=new URL(p.url,'https://local.invalid');return u.origin+u.pathname}catch{return p.url}};
export function heroMobileFocus(settings,index,photo){
 const value=photo?.framing?.heroMobile?.x??settings.heroMobileFocus?.[index];
 if(typeof value==='number'&&Number.isFinite(value))return Math.min(100,Math.max(0,value));
 return photo?.position==='left'?0:photo?.position==='right'?100:index===0?100:50;
}
export function heroSlides(settings,watches=[]){
 const copy=siteCopy(settings),slides=[],seen=new Set();
 function add(image,title,text,link){if(!image?.url||seen.has(identity(image)))return;seen.add(identity(image));slides.push({image,title,text,link})}
 add(settings.heroImage,copy.heroPhotoTitle,copy.heroPhotoLabel,'/#uhren');
 for(const watch of watches.filter(w=>w.published!==false&&w.status!=='sold')){
  if(slides.length===3)break;
  add(watch.images?.[0],watch.model?[watch.brand,watch.model].filter(Boolean).join(' '):watch.title,watch.subtitle||'',`/uhren/${encodeURIComponent(watch.id)}`);
 }
 if(!slides.length)slides.push({image:null,title:copy.heroPhotoTitle,text:copy.heroPhotoLabel,link:'/#uhren'});
 return Array.from({length:Math.max(slides.length,(settings.heroImages||[]).length)},(_,i)=>{
  const slide=slides[i]||{image:null,title:copy.heroPhotoTitle,text:copy.heroPhotoLabel,link:'/#uhren'};
  return {...slide,slot:i,image:settings.heroImages?.[i]||slide.image,title:copy[`heroSlide${i+1}Title`]?.trim()||slide.title,text:copy[`heroSlide${i+1}Text`]?.trim()||slide.text,action:copy[`heroSlide${i+1}Action`]?.trim()||copy.heroAction};
 }).filter(slide=>slide.image||slide.slot===0);
}
/** @param {any} settings @param {{preview?:boolean,watches?:any[],language?:string}} options */
export function renderCinematicHero(settings,{preview=false,watches=[],language='de'}={}){
 const slides=heroSlides(settings,watches),en=language==='en';
 const label={gallery:en?'Featured watches':'Ausgewählte Zeitmesser',prev:en?'Previous image':'Vorheriges Bild',next:en?'Next image':'Nächstes Bild',pause:en?'Pause slideshow':'Diashow pausieren',play:en?'Play slideshow':'Diashow starten',image:en?'Image':'Bild'};
 const href=v=>{const u=new URL(v,'https://local.invalid');if(preview)u.searchParams.set('preview','1');if(en)u.searchParams.set('lang','en');return u.pathname+u.search+u.hash};
 return `<section class="hero cinematic-hero${slides[0].image?'':' cinematic-no-image'}" aria-label="${label.gallery}" aria-roledescription="${en?'carousel':'Karussell'}" data-cinematic data-play="${label.play}" data-pause="${label.pause}"><div class="hero-stage">${slides.map((slide,i)=>{const desktop=photoFrame(slide.image||{},'hero'),mobile=photoFrame(slide.image||{},'heroMobile'),src=heroImageSources(slide.image),attr=i?'data-':'',heading=i?'h2':'h1';return `<article class="hero-slide${i?'':' is-current'}" data-slide="${i}" style="--hero-mobile-focus:${heroMobileFocus(settings,slide.slot,slide.image)}%;--hero-mobile-y:${mobile.y}%;--hero-mobile-fit:${mobile.fit}" role="group" aria-roledescription="Slide" aria-label="${i+1} / ${slides.length}"${i?' inert aria-hidden="true"':''}><div class="hero-visual">${slide.image?`<img ${attr}src="${esc(src.src)}"${src.srcset?` ${attr}srcset="${esc(src.srcset)}" sizes="100vw"`:''} alt="${esc(slide.image.alt)}" decoding="async"${i?'':' loading="eager" fetchpriority="high"'} style="object-position:${desktop.position};object-fit:${desktop.fit}">`:''}</div><div class="hero-copy">${slide.text?`<p>${esc(slide.text)}</p>`:''}<${heading}${i?'':' id="hero-title"'}>${esc(slide.title)}</${heading}><a class="cta" href="${esc(href(slide.link))}">${esc(slide.action)}</a></div></article>`}).join('')}</div>${slides.length>1?`<div class="hero-controls" hidden><button type="button" data-prev aria-label="${label.prev}">‹</button><div class="hero-dots">${slides.map((_,i)=>`<button type="button" data-hero-to="${i}" aria-label="${label.image} ${i+1}" aria-pressed="${i===0}"><span></span></button>`).join('')}</div><button type="button" data-next aria-label="${label.next}">›</button><button type="button" data-pause-button aria-pressed="false" aria-label="${label.pause}"><span aria-hidden="true">Ⅱ</span></button><span class="visually-hidden" data-hero-status aria-live="polite"></span></div>`:''}</section>`;
}
export function mountCinematicHero(root){
 if(!root)return ()=>{};
 const slides=[...root.querySelectorAll('[data-slide]')],controls=root.querySelector('.hero-controls'),pause=root.querySelector('[data-pause-button]');
 const abort=new AbortController(),{signal}=abort,reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,timer=0,paused=reduced.matches,hovered=false,focused=false,visible=false,disposed=false;
 const clear=()=>{clearTimeout(timer);timer=0};
 function hydrate(slide){slide.querySelectorAll('[data-srcset]').forEach(el=>{el.setAttribute('srcset',el.dataset.srcset);el.removeAttribute('data-srcset')});slide.querySelectorAll('[data-src]').forEach(el=>{el.src=el.dataset.src;el.removeAttribute('data-src')})}
 function reflect(){if(!pause)return;pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?root.dataset.play:root.dataset.pause);pause.firstElementChild.textContent=paused?'▷':'Ⅱ';pause.disabled=reduced.matches}
 function schedule(){clear();if(disposed||slides.length<2||paused||reduced.matches||hovered||focused||!visible||document.hidden)return;hydrate(slides[(index+1)%slides.length]);timer=setTimeout(()=>show(index+1,false),7000)}
 function show(next,manual=true){clear();index=(next+slides.length)%slides.length;hydrate(slides[index]);slides.forEach((s,i)=>{s.classList.toggle('is-current',i===index);s.inert=i!==index;s.setAttribute('aria-hidden',String(i!==index))});root.querySelectorAll('[data-hero-to]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));if(manual){paused=true;reflect();root.querySelector('[data-hero-status]').textContent=(index+1)+' / '+slides.length}schedule()}
 if(controls)controls.hidden=false;
 root.querySelector('[data-prev]')?.addEventListener('click',()=>show(index-1),{signal});root.querySelector('[data-next]')?.addEventListener('click',()=>show(index+1),{signal});
 root.querySelectorAll('[data-hero-to]').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.heroTo)),{signal}));
 pause?.addEventListener('click',()=>{paused=!paused;reflect();schedule()},{signal});
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;clear()}},{signal});root.addEventListener('pointerleave',()=>{hovered=false;schedule()},{signal});
 root.addEventListener('focusin',()=>{focused=true;clear()},{signal});root.addEventListener('focusout',()=>queueMicrotask(()=>{focused=root.contains(document.activeElement);schedule()}),{signal});
 let gesture=null;
 root.addEventListener('pointerdown',e=>{if(slides.length<2||e.pointerType!=='touch'||e.target.closest('a,button'))return;gesture={x:e.clientX,y:e.clientY,id:e.pointerId};clear()},{signal});
 root.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(index+(dx<0?1:-1));else schedule()},{signal});
 root.addEventListener('pointercancel',()=>{gesture=null;schedule()},{signal});
 document.addEventListener('visibilitychange',schedule,{signal});reduced.addEventListener('change',()=>{if(reduced.matches)paused=true;reflect();schedule()},{signal});
 const observer=new IntersectionObserver(entries=>{visible=!!entries[0]?.isIntersecting;schedule()},{threshold:.1});observer.observe(root);
 root.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.hidden=true},{once:true,signal}));reflect();
 return ()=>{disposed=true;clear();abort.abort();observer.disconnect()};
}
