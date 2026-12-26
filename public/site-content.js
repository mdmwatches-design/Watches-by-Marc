import {startLanguage} from './i18n/browser.mjs';
startLanguage();
import {mountInquiries} from './inquiries.mjs';
import {mountHeaderMenu} from './header-menu.mjs?v=2';
import {siteCopy} from './site-copy.mjs';
import {mountCabinetPortrait} from './cabinet.mjs';
import {enhanceArticle} from '/article.mjs';
import {mountJournal} from '/journal.mjs?v=platin-1';
import {productDetail} from '/boutique.mjs?v=portrait-fill-1';
import {mountCatalog} from '/catalog-ui.mjs?v=portrait-fill-1';
import {productName} from '/catalog-data.mjs?v=offer-1';
import {mountCollectibles} from '/collectibles.mjs';
(()=>{
'use strict';const {content:c,preview,page='home',productId,articleId,cabinetId}=JSON.parse(document.getElementById('site-data').textContent);const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));const paragraphs=t=>String(t).split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join('');const image=(p,cls='')=>p?`<img class="${cls}" src="${esc(p.url)}" alt="${esc(p.alt)}" loading="lazy">`:'';const $=s=>document.querySelector(s);
const copy=siteCopy(c.settings);
document.title=c.settings.brand+' — Uhren & andere Obsessionen';document.querySelectorAll('body>footer .logo').forEach(el=>{el.textContent=c.settings.brand;el.href='/'+(preview?'?preview=1':'')});$('body>footer p').textContent=c.settings.footerNote;$('body>footer').insertAdjacentHTML('beforeend','<a class="admin-link" href="/admin">Verwaltung ↗</a>');
mountHeaderMenu(document.querySelector('body > header.tapisserie-header'));
if(page==='inquiries'){document.title=copy.navInquiries+' — '+c.settings.brand;mountInquiries(preview);return}
if(page==='about'){document.title=copy.aboutPageTitle+' — '+c.settings.brand;if(preview)document.body.insertAdjacentHTML('afterbegin','<aside class="preview-banner">Entwurfsvorschau · <a href="/admin">Zur Verwaltung</a></aside>');return}
if(page==='cabinet'){const e=c.objects.find(e=>e.id===cabinetId);if(e){document.title=[e.brand,e.model].filter(Boolean).join(' ')+' — Das Uhrenkabinett';const controller=mountCabinetPortrait(e);window.addEventListener('pagehide',ev=>{if(!ev.persisted)controller.destroy()},{once:true})}return}
if(page==='boutique'){document.title='Die Boutique — '+c.settings.brand;const controller=mountCatalog({section:$('#uhren'),entries:c.watches,settings:c.settings,preview});if(preview)document.body.insertAdjacentHTML('afterbegin','<aside class="preview-banner">Entwurfsvorschau · <a href="/admin">Zur Verwaltung ↗</a></aside>');window.addEventListener('pagehide',e=>{if(!e.persisted)controller.destroy()},{once:true});return}
if(productId){const product=c.watches.find(e=>e.id===productId);if(product){const detail=productDetail(product,c.settings,{preview,articles:c.articles,entries:c.watches});$('main').replaceChildren(detail.element);document.title=productName(product)+' — '+c.settings.brand;if(location.hash==='#geschichte')requestAnimationFrame(()=>document.getElementById('geschichte')?.scrollIntoView());window.addEventListener('pagehide',e=>{if(!e.persisted)detail.destroy()},{once:true})}return}
if(page==='article'){const article=c.articles.find(e=>e.id===articleId);if(article)document.title=article.title+' — '+c.settings.brand;const controller=enhanceArticle();if(preview)document.body.insertAdjacentHTML('afterbegin','<aside class="preview-banner">Entwurfsvorschau · <a href="/admin">Zur Verwaltung</a></aside>');window.addEventListener('pagehide',e=>{if(!e.persisted)controller.destroy()},{once:true});return}
let showroom,collectibles;
if(page==='home'){
if(preview){document.body.insertAdjacentHTML('afterbegin','<aside class="preview-banner">Entwurfsvorschau · Sichtbare Einträge aus dem gespeicherten Entwurf <a href="/admin">Zur Verwaltung ↗</a></aside>')}

showroom=mountCatalog({section:$('#uhren'),entries:c.watches,settings:c.settings,preview,home:true,showAll:true});
}
if(page==='journal'){document.title='If you would ask me — '+c.settings.brand;if(preview)document.body.insertAdjacentHTML('afterbegin','<aside class="preview-banner">Entwurfsvorschau · <a href="/admin">Zur Verwaltung ↗</a></aside>')}
const journal=page==='journal'?mountJournal({section:$('#journal'),entries:c.articles,archive:true,preview,settings:c.settings}):null;
const dial=journal?$('.rr-titleband'):null;
if(dial){
 const controller=new AbortController();
 window.addEventListener('pagehide',event=>{if(!event.persisted)controller.abort()});
 // Decorative and deferred. Navigation, search and cards work independently.
 import('./guilloche.mjs?v=platin-1').then(({mountGuilloche})=>mountGuilloche(dial,controller.signal)).catch(()=>{});
}

const badge=e=>e.status==='sold'?'VERKAUFT':e.status==='reserved'?'RESERVIERT':e.condition==='nos'?'NEW OLD STOCK':'PRE-OWNED';
const dialog=$('#detail');const body=$('#modal-content');let lastFocus=null;let currentPhoto=0;let photos=[];let startX=0,startY=0;
function close(){dialog.close();lastFocus?.focus()}$('.close').onclick=close;dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});dialog.addEventListener('close',()=>{dialog.onscroll=null;dialog.querySelector('.read-progress')?.remove()});
function facts(e,group){let pairs=group==='watches'?[['Status',badge(e)],['Preis',e.price],['Referenz',e.reference],['Baujahr',e.year],['Werk',e.movement],['Durchmesser',e.size],['Lieferumfang',e.scope],['Service & Zustand',e.service]]:[['Kategorie',e.category]];e.facts.split('\n').filter(Boolean).forEach(line=>{const i=line.indexOf(':');pairs.push(i>0?[line.slice(0,i),line.slice(i+1)]:['Detail',line])});return '<div class="specs">'+pairs.filter(p=>p[1]).map(p=>'<div><span>'+esc(p[0])+'</span>'+esc(p[1]).replace(/\n/g,'<br>')+'</div>').join('')+'</div>'}
function gallery(){return `<div class="real-gallery"><div class="gallery-frame">${image(photos[0])}</div><div class="gallery-tools"><button type="button" data-photo-step="-1" aria-label="Vorheriges Bild">←</button><span class="gallery-caption" aria-live="polite">1 / ${photos.length}</span><button type="button" data-photo-step="1" aria-label="Nächstes Bild">→</button></div><div class="photo-thumbnails">${photos.map((p,i)=>`<button type="button" data-photo="${i}" aria-label="Bild ${i+1}: ${esc(p.alt)}" aria-pressed="${i===0}">${image(p)}</button>`).join('')}</div></div>`}
function photoTo(i){if(!photos.length)return;currentPhoto=(i+photos.length)%photos.length;const frame=body.querySelector('.gallery-frame img');if(!frame)return;frame.src=photos[currentPhoto].url;frame.alt=photos[currentPhoto].alt;body.querySelector('.gallery-caption').textContent=(currentPhoto+1)+' / '+photos.length;body.querySelectorAll('[data-photo]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.photo)===currentPhoto)))}
function open(e,group){lastFocus=document.activeElement;photos=e.images;currentPhoto=0;const demo=e.demo?'<div class="notice">Beispielinhalt und Symbolbilder · Noch kein verbindliches Angebot.</div>':'';let html=`<div class="kicker">${group==='articles'?'If you would ask me':group==='objects'?'Collectibles':'Uhrenbox'} / ${esc(e.category||badge(e))}</div><h2 id="detail-title">${esc(e.title)}</h2>`;
if(group==='articles'){html+=image(e.images[0])+paragraphs(e.text)+demo}else{html+=image(e.images[0])+`<div class="detail-tabs" role="tablist" aria-label="Objekt erkunden">${['Geschichte','Details','Galerie'].map((s,i)=>`<button id="entry-tab-${i}" role="tab" data-tab="${i}" aria-controls="entry-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${s}</button>`).join('')}</div><div class="detail-panel" id="entry-panel-0" role="tabpanel" aria-labelledby="entry-tab-0">${paragraphs(e.text)}${demo}${group==='watches'&&!e.demo&&e.status==='available'&&c.settings.contactEmail?`<a class="cta" href="mailto:${esc(c.settings.contactEmail)}?subject=${encodeURIComponent('Anfrage: '+e.title)}">Diese Uhr anfragen</a>`:''}</div><div class="detail-panel" id="entry-panel-1" role="tabpanel" aria-labelledby="entry-tab-1" hidden>${facts(e,group)}</div><div class="detail-panel" id="entry-panel-2" role="tabpanel" aria-labelledby="entry-tab-2" hidden>${photos.length?gallery():'<p>Noch keine Bilder vorhanden.</p>'}</div>`}body.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
if(group==='articles'){const track=document.createElement('div');track.className='read-progress';track.innerHTML='<span></span>';dialog.prepend(track);dialog.onscroll=()=>{const max=dialog.scrollHeight-dialog.clientHeight;track.firstChild.style.width=(max>0?Math.min(100,dialog.scrollTop/max*100):100)+'%'}}else{const frame=body.querySelector('.gallery-frame');frame?.addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX;startY=event.changedTouches[0].clientY},{passive:true});frame?.addEventListener('touchend',event=>{const dx=event.changedTouches[0].clientX-startX,dy=event.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))photoTo(currentPhoto+(dx<0?1:-1))},{passive:true})}}
function tabTo(i,focus=false){body.querySelectorAll('[data-tab]').forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;if(i===j&&focus)b.focus()});body.querySelectorAll('.detail-panel').forEach((p,j)=>p.hidden=i!==j);const img=body.querySelector(':scope > img');if(img)img.hidden=i===2}
// Reading Room articles have their own controls. Only grouped entries open this dialog.
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-entry][data-group],#detail [data-tab],#detail [data-photo],#detail [data-photo-step]');
 if(!b)return;
 if(b.dataset.entry){
  const entries=c[b.dataset.group];
  const entry=Array.isArray(entries)&&entries.find(e=>e.id===b.dataset.entry);
  if(entry)open(entry,b.dataset.group);
 }else if(b.dataset.tab!==undefined)tabTo(Number(b.dataset.tab));
 else if(b.dataset.photo!==undefined)photoTo(Number(b.dataset.photo));
 else photoTo(currentPhoto+Number(b.dataset.photoStep));
});
body.addEventListener('keydown',event=>{const b=event.target.closest('[data-tab]');if(b){const i=Number(b.dataset.tab);let next;if(event.key==='ArrowRight')next=(i+1)%3;else if(event.key==='ArrowLeft')next=(i+2)%3;else if(event.key==='Home')next=0;else if(event.key==='End')next=2;if(next!==undefined){event.preventDefault();tabTo(next,true)}}});
window.addEventListener('pagehide',e=>{if(!e.persisted){showroom?.destroy();collectibles?.destroy();journal?.destroy()}},{once:true});
})();
