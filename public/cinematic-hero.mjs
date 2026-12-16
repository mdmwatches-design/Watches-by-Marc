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
  return {...slide,slot:i,link:settings.heroImages?.[i]&&copy[`heroSlide${i+1}Title`]?.trim()&&copy[`heroSlide${i+1}Title`].trim()!==slide.title?'/#uhren':slide.link,image:settings.heroImages?.[i]||slide.image,title:copy[`heroSlide${i+1}Title`]?.trim()||slide.title,text:copy[`heroSlide${i+1}Text`]?.trim()||slide.text,action:copy[`heroSlide${i+1}Action`]?.trim()||copy.heroAction};
 }).filter(slide=>slide.image||slide.slot===0);
}
/** @param {any} settings @param {{preview?:boolean,watches?:any[],language?:string}} options */
export function renderCinematicHero(settings,{preview=false,watches=[],language='de'}={}){
 const slides=heroSlides(settings,watches),en=language==='en';
 const label={gallery:en?'Featured watches':'Ausgewählte Zeitmesser',next:en?'Next image':'Nächstes Bild',image:en?'Image':'Bild'};
 const href=v=>{const u=new URL(v,'https://local.invalid');if(preview)u.searchParams.set('preview','1');if(en)u.searchParams.set('lang','en');return u.pathname+u.search+u.hash};
 return `<section class="hero cinematic-hero${slides[0].image?'':' cinematic-no-image'}" aria-label="${label.gallery}" aria-roledescription="${en?'carousel':'Karussell'}" data-cinematic><div class="hero-stage">${slides.map((slide,i)=>{const desktop=photoFrame(slide.image||{},'hero'),mobile=photoFrame(slide.image||{},'heroMobile'),src=heroImageSources(slide.image),attr=i?'data-':'',heading=i?'h2':'h1';return `<article class="hero-slide${i?'':' is-current'}" data-slide="${i}" style="--hero-mobile-focus:${heroMobileFocus(settings,slide.slot,slide.image)}%;--hero-mobile-y:${mobile.y}%;--hero-mobile-fit:${mobile.fit}" role="group" aria-roledescription="Slide" aria-label="${i+1} / ${slides.length}"${i?' inert aria-hidden="true"':''}><div class="hero-visual">${slide.image?`<img ${attr}src="${esc(src.src)}"${src.srcset?` ${attr}srcset="${esc(src.srcset)}" sizes="100vw"`:''} alt="${esc(slide.image.alt)}" decoding="async"${i?'':' loading="eager" fetchpriority="high"'} style="object-position:${desktop.position};object-fit:${desktop.fit}">`:''}</div><div class="hero-copy">${slide.text?`<p>${esc(slide.text)}</p>`:''}<${heading}${i?'':' id="hero-title"'}>${esc(slide.title)}</${heading}><a class="cta" href="${esc(href(slide.link))}">${esc(slide.action)}</a></div></article>`}).join('')}</div>${slides.length>1?`<div class="hero-controls" hidden data-next-label="${label.next}">${slides.map((_,i)=>`<button type="button" data-hero-to="${i}" aria-label="${label.image} ${i+1}" aria-current="${i===0}"><span aria-hidden="true"></span></button>`).join('')}<span class="visually-hidden" data-hero-status aria-live="polite" aria-atomic="true"></span></div>`:''}</section>`;
}
export function mountCinematicHero(root){
 if(!root)return ()=>{};
 const abort=new AbortController(),{signal}=abort;
 root.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.hidden=true},{once:true,signal}));
 const slides=[...root.querySelectorAll('[data-slide]')];
 const controls=root.querySelector('.hero-controls');
 if(!controls||slides.length<2)return ()=>abort.abort();
 const buttons=[...controls.querySelectorAll('[data-hero-to]')];
 const labels=buttons.map(button=>button.getAttribute('aria-label'));
 const status=controls.querySelector('[data-hero-status]');
 let index=0,gesture=null;
 function hydrate(slide){
  slide.querySelectorAll('[data-srcset]').forEach(el=>{el.setAttribute('srcset',el.dataset.srcset);el.removeAttribute('data-srcset')});
  slide.querySelectorAll('[data-src]').forEach(el=>{el.src=el.dataset.src;el.removeAttribute('data-src')});
 }
 function reflect(){
  buttons.forEach((button,i)=>{
   button.setAttribute('aria-current',String(i===index));
   button.setAttribute('aria-label',i===index?labels[i]+' · '+controls.dataset.nextLabel:labels[i]);
  });
 }
 function show(next){
  index=(next+slides.length)%slides.length;
  hydrate(slides[index]);
  slides.forEach((slide,i)=>{
   slide.classList.toggle('is-current',i===index);
   slide.inert=i!==index;
   slide.setAttribute('aria-hidden',String(i!==index));
  });
  reflect();
  status.textContent=labels[index]+' / '+slides.length+' · '+slides[index].querySelector('h1,h2').textContent;
 }
 buttons.forEach((button,i)=>{
  button.addEventListener('click',()=>show(i===index?index+1:i),{signal});
  button.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();
   show(index+(e.key==='ArrowRight'?1:-1));
   buttons[index].focus({preventScroll:true});
  },{signal});
 });
 root.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!e.isPrimary||e.target.closest('a,button'))return;
  gesture={x:e.clientX,y:e.clientY,id:e.pointerId};
 },{signal});
 root.addEventListener('pointerup',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  gesture=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(index+(dx<0?1:-1));
 },{signal});
 root.addEventListener('pointercancel',()=>{gesture=null},{signal});
 reflect();
 controls.hidden=false;
 return ()=>abort.abort();
}
