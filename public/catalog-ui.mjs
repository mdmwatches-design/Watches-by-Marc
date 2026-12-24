import {viewIcon,mountViews,catalogQuery} from './catalog-view.mjs?v=frankfurt';
import {portrait} from './collection-data.mjs';
import {mountFolioLayout} from './folio-layout.mjs';
import {siteCopy} from './site-copy.mjs?v=frankfurt';
import {createWatchCard,esc} from './boutique.mjs?v=frankfurt';
import {FACETS,STATUS,normalize,emptyFilters,readFilters,filterQuery,matching,catalogSelection,arrivals,brandsFor,stockEntries,discoveryOptions,modelName,productName,productPath} from './catalog-data.mjs';
const facetLabel=(key,value)=>key==='status'?(STATUS[value]||value):value;
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
// The index uses the same stock, links, bookmark IDs and filters as the gallery.
// Do not construct gallery nodes or request photographs until a visitor asks for them.
export function indexMarkup(e,preview=false,language=document.documentElement.lang){
 const size=language==='en'?String(e.size||'').replace(/(\d),(\d)/,'$1.$2'):e.size;
 const display=portrait(e)?.model||modelName(e);
 const condition=e.status==='reserved'?'<small>Reserviert</small>':'';
 return `<a class="wb-open fz-index-link" href="${esc(productPath(e,preview))}">
  <span class="fz-maker">${esc(e.brand)}${condition}</span>
  <span class="fz-model">${esc(display)}</span>
  <span class="fz-size">${esc(size||'')}</span>
  <span class="fz-ref">${e.reference?'Ref. '+esc(e.reference):''}</span>
 </a><button type="button" class="fz-pin" data-save="${esc(e.id)}" aria-label="Uhr merken · ${esc(productName(e))}" aria-pressed="false">${viewIcon('bookmark')}</button>`;
}

function catalogHead(section,copy,disclosure,signal){
 const tools=section.querySelector('.catalog-views');
 const head=document.createElement('div');
 head.className='fz-catalog-head';
 const title=section.querySelector('h2');
 title.className='fz-collection';
 title.id='collection-heading';
 section.setAttribute('aria-labelledby',title.id);
 if(copy.boutiqueTitle==='Die Kollektion'||copy.boutiqueTitle==='The collection'){
  title.innerHTML=document.documentElement.lang==='en'?'The <em>collection</em>':'Die <em>Kollektion</em>';
  title.setAttribute('data-no-translate','');
 }
 const filter=document.createElement('button');
 filter.type='button';
 filter.className='fz-filter';
 disclosure.id='fz-filters';
 filter.setAttribute('aria-controls',disclosure.id);
 filter.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 7h3m5 0h12M2 17h12m5 0h3"/><circle cx="7.5" cy="7" r="2.5"/><circle cx="16.5" cy="17" r="2.5"/></svg><span>${esc(copy.boutiqueDiscovery||'Filter')}</span>`;
 filter.append(disclosure.querySelector('.discovery-active'));
 const toggle=()=>filter.setAttribute('aria-expanded',String(disclosure.open));
 disclosure.addEventListener('toggle',toggle,{signal});
 filter.addEventListener('click',()=>{disclosure.open=!disclosure.open;toggle()},{signal});
 toggle();
 tools.querySelector('[role=group]').before(disclosure.querySelector('.catalog-count'),filter);
 disclosure.before(head);
 head.append(title,tools);
}

export function mountCatalog({section,entries,settings={},preview=false,home=false,showAll=false}){
 const copy=siteCopy(settings);
 const rows=new Map();
 function currentFilters(){
  const state=readFilters(location.search);
  if(home&&!new URLSearchParams(location.search).has('sort'))state.sort='brand';
  return state;
 }
 entries=stockEntries(entries);
 const abort=new AbortController(),signal=abort.signal,cards=new Map();let f=currentFilters(),limit=showAll?Infinity:12,disposed=false;
 section.classList.add('catalog-page');if(home)section.classList.add('home-catalog');const heading=home?'h2':'h1';section.innerHTML=`${home?'<h2 class="visually-hidden">'+esc(copy.boutiqueTitle)+'</h2>':`<header class="catalog-heading"><p class="kicker">${esc(copy.boutiqueKicker)}</p><${heading}>${esc(copy.boutiqueTitle)}</${heading}><p class="catalog-intro">${esc(copy.boutiqueIntro)}</p></header>`}<details class="catalog-discovery"><summary class="catalog-discovery-toggle"><span class="discovery-title">${esc(copy.boutiqueDiscovery)}</span><span class="discovery-status"><span class="catalog-count" role="status" aria-live="polite"></span><span class="discovery-active"></span></span><span class="discovery-chevron" aria-hidden="true"></span></summary><div class="catalog-discovery-body"><form class="catalog-search" role="search"><label for="watch-search">${esc(copy.boutiqueSearch)}</label><div class="catalog-search-field"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input id="watch-search" type="search" maxlength="200" placeholder="${esc(copy.boutiquePlaceholder)}" autocomplete="off"><button type="submit">Suchen</button></div></form><div class="catalog-categories" role="group" aria-label="Angebotskategorie"><button type="button" data-condition="all">Alle Uhren</button><button type="button" data-condition="pre">Pre-owned</button><button type="button" data-condition="nos">New Old Stock</button></div><div class="catalog-toolbar"><button type="button" class="mobile-filter-open">Filter öffnen</button><label class="catalog-sort">Sortierung<select data-sort><option value="newest">Neueste Angebote</option><option value="recommended">Empfohlen</option><option value="price-asc">Preis aufsteigend</option><option value="price-desc">Preis absteigend</option><option value="brand">Marke A–Z</option><option value="small">Durchmesser aufsteigend</option><option value="large">Durchmesser absteigend</option></select></label></div><div class="catalog-filter-host" id="marken"></div><div class="catalog-chips" aria-label="Aktive Filter"></div><div class="catalog-result-line"><button type="button" class="textlink catalog-reset">Filter zurücksetzen</button></div></div></details><div id="watches" class="watch-grid catalog-grid"></div><p class="catalog-empty" hidden>${esc(copy.boutiqueEmpty)}</p>${settings.watchNote?`<p class="demo">${esc(settings.watchNote)}</p>`:""}<div class="catalog-pagination"><button type="button" class="textlink catalog-more">Weitere Uhren anzeigen</button></div>`;
 const disclosure=section.querySelector('.catalog-discovery');function revealAnchor(){if(location.hash==='#marken')disclosure.open=true}revealAnchor();window.addEventListener('hashchange',revealAnchor,{signal});
 const track=section.querySelector('#watches'),filterHost=section.querySelector('.catalog-filter-host'),form=document.createElement('div');form.className='catalog-filter-form';
 function facet(key){return `<details class="facet" data-facet="${key}"><summary>${FACETS[key]} <span class="facet-total"></span></summary><fieldset><legend class="visually-hidden">${FACETS[key]} auswählen</legend></fieldset></details>`}
 form.innerHTML=`${facet('brand')}<details class="facet price-facet"><summary>Preis</summary><div class="price-inputs"><label>Preis ab (€)<input type="number" min="0" inputmode="decimal" data-price="min"></label><label>Preis bis (€)<input type="number" min="0" inputmode="decimal" data-price="max"></label></div></details>${facet('movement')}<details class="more-facets"><summary>Weitere Filter</summary><div>${Object.keys(FACETS).filter(k=>!['brand','movement'].includes(k)).map(facet).join('')}</div></details>`;filterHost.append(form);
 const panel=document.createElement('dialog');panel.className='catalog-filter-dialog';panel.setAttribute('aria-labelledby','filter-panel-title');panel.innerHTML='<div class="filter-panel-top"><h2 id="filter-panel-title">Deine Auswahl.</h2><button type="button" data-panel-close aria-label="Filter schließen">×</button></div><div class="filter-panel-content"></div><button type="button" class="cta" data-panel-close>Ergebnisse ansehen</button>';document.body.append(panel);
 const media=matchMedia('(max-width: 640px)'),openButton=section.querySelector('.mobile-filter-open');function place(){if(media.matches)panel.querySelector('.filter-panel-content').append(form);else{if(panel.open)panel.close();filterHost.append(form)}}place();media.addEventListener('change',place,{signal});openButton.addEventListener('click',()=>panel.showModal(),{signal});panel.querySelectorAll('[data-panel-close]').forEach(b=>b.addEventListener('click',()=>panel.close(),{signal}));panel.addEventListener('close',()=>{if(media.matches)openButton.focus()},{signal});
 function sync(){
  const options=discoveryOptions(entries,f);
  section.querySelector('#watch-search').value=f.q||'';
  for(const [key,values] of Object.entries(options.facets)){
   const el=form.querySelector(`[data-facet="${key}"]`),fieldset=el.querySelector('fieldset');
   const existing=new Map([...fieldset.querySelectorAll('label')].map(row=>[normalize(row.querySelector('input').value),row]));
   for(const option of values){const id=normalize(option.value);let row=existing.get(id);
    if(!row){row=document.createElement('label');row.innerHTML=`<input type="checkbox" data-facet-key="${key}"><span></span><small></small>`;fieldset.append(row)}
    const input=row.querySelector('input');input.value=option.value;input.checked=option.selected;row.querySelector('span').textContent=facetLabel(key,option.value);row.querySelector('small').textContent=option.count;existing.delete(id);
   }
   existing.forEach(row=>row.remove());el.hidden=!values.length;el.querySelector('.facet-total').textContent=f[key].length?'('+f[key].length+')':'';
  }
  form.querySelector('.more-facets').hidden=![...form.querySelectorAll('.more-facets [data-facet]')].some(el=>!el.hidden);
  form.querySelector('.price-facet').hidden=!options.hasPrice;form.querySelectorAll('[data-price]').forEach(b=>b.value=f[b.dataset.price]);section.querySelector('[data-sort]').value=f.sort;
  const categoryNames={all:'Alle Uhren',pre:'Pre-owned',nos:'New Old Stock'};
  section.querySelectorAll('[data-condition]').forEach(b=>{const option=options.conditions.find(o=>o.value===b.dataset.condition);b.hidden=!option;b.setAttribute('aria-pressed',String(f.condition===b.dataset.condition));b.textContent=categoryNames[b.dataset.condition]+' ('+(option?.count||0)+')'});
 }

 const folios=mountFolioLayout(track,'catalog');
 const views=mountViews(track,entries,signal,render,home);
 if(home)catalogHead(section,copy,disclosure,signal);
 function saveURL(){
  const q=catalogQuery(filterQuery(f,preview),views.selection,new URLSearchParams(location.search).get('lang'),home?f.sort:null);
  const url=location.pathname+(q?'?'+q:'')+(home?'#uhren':'');
  if(url!==location.pathname+location.search+location.hash)history.pushState(null,'',url);
 }
 // The index and gallery reuse their own nodes. A gallery keeps its photo and story.
 function render({reset=true,url=false,viewOnly=false}={}){
  if(disposed)return;
  if(viewOnly){reset=false}
  if(reset){limit=showAll?Infinity:12;cards.forEach(c=>c.flip(false,false))}
  if(url)saveURL();
  sync();
  const selected=views.filter(catalogSelection(entries,f)),shown=selected.slice(0,limit);
  if(home&&views.selection.list){
   for(const e of shown)if(!rows.has(e.id)){
    const row=document.createElement('article');
    row.className='fz-index-row';
    row.innerHTML=indexMarkup(e,preview);
    rows.set(e.id,row);
   }
   track.replaceChildren(...shown.map(e=>rows.get(e.id)));
  }else{
   for(const e of shown)if(!cards.has(e.id))cards.set(e.id,createWatchCard(e,{preview,catalog:true}));
   track.replaceChildren(...shown.map(e=>cards.get(e.id).root));
  }
  views.sync();
  folios.update();
 const empty=section.querySelector('.catalog-empty');
 empty.hidden=selected.length>0;
 empty.textContent=views.empty()?'Deine Merkliste ist leer.':copy.boutiqueEmpty;
 section.querySelector('.catalog-count').textContent=`${selected.length} ${selected.length===1?'Uhr':'Uhren'}${selected.length>limit?' · '+shown.length+' angezeigt':''}`;section.querySelector('.catalog-more').hidden=selected.length<=limit;
 const chips=section.querySelector('.catalog-chips');chips.replaceChildren();function chip(key,value,label){const b=document.createElement('button');b.type='button';b.className='filter-chip';b.textContent=label+' ×';b.setAttribute('aria-label',label+' entfernen');b.onclick=()=>{if(key==='q')f.q='';else if(key==='condition')f.condition='all';else if(key==='min'||key==='max')f[key]='';else f[key]=f[key].filter(v=>v!==value);render({url:true});(section.querySelector('.catalog-reset:enabled')||section.querySelector(home?'.fz-filter':'.catalog-discovery-toggle')).focus()};chips.append(b)}
 if(f.q)chip('q',f.q,'Suche: '+f.q);if(f.condition!=='all')chip('condition',f.condition,f.condition==='pre'?'Pre-owned':'New Old Stock');for(const key of Object.keys(FACETS))for(const value of f[key])chip(key,value,FACETS[key]+': '+facetLabel(key,value));if(f.min!=='')chip('min',f.min,'Ab '+f.min+' €');if(f.max!=='')chip('max',f.max,'Bis '+f.max+' €');section.querySelector('.discovery-active').textContent=chips.children.length?chips.children.length+' aktiv':'';section.querySelector('.catalog-reset').disabled=chips.children.length===0;openButton.textContent='Filter öffnen'+(chips.children.length?' ('+chips.children.length+')':'');}
 section.querySelector('.catalog-search').addEventListener('submit',ev=>{ev.preventDefault();f.q=section.querySelector('#watch-search').value.trim();render({url:true})},{signal});section.querySelector('#watch-search').addEventListener('search',ev=>{if(!ev.target.value){f.q='';render({url:true})}},{signal});
 form.addEventListener('change',ev=>{const el=ev.target;if(el.dataset.facetKey){const key=el.dataset.facetKey;f[key]=el.checked?[...f[key],el.value]:f[key].filter(v=>normalize(v)!==normalize(el.value));render({url:true})}if(el.dataset.price){f[el.dataset.price]=el.value!==''&&Number.isFinite(Number(el.value))&&Number(el.value)>=0?el.value:'';render({url:true})}},{signal});section.querySelector('[data-sort]').addEventListener('change',ev=>{f.sort=ev.target.value;render({url:true})},{signal});section.querySelectorAll('[data-condition]').forEach(b=>b.addEventListener('click',()=>{f.condition=b.dataset.condition;render({url:true})},{signal}));section.querySelector('.catalog-reset').addEventListener('click',()=>{const sort=f.sort;f=emptyFilters();f.sort=sort;render({url:true})},{signal});section.querySelector('.catalog-more').addEventListener('click',()=>{const first=limit;limit+=12;render({reset:false});if(section.querySelector('.catalog-more').hidden)track.children[first]?.querySelector('.wb-open')?.focus()},{signal});window.addEventListener('popstate',()=>{f=currentFilters();views.restore();render()},{signal});render();
 return {destroy(){disposed=true;folios.destroy();abort.abort();cards.forEach(c=>c.destroy());panel.remove();section.replaceChildren()}};
}
export function mountShowroom({section,entries,settings,preview=false}){
 const copy=siteCopy(settings);
 const abort=new AbortController(),signal=abort.signal,url='/boutique'+(preview?'?preview=1':'');const latest=arrivals(entries);section.classList.add('new-arrivals');section.innerHTML=`<div class="section-top"><div><div class="kicker">${esc(copy.arrivalsKicker)}</div><h2>${esc(copy.arrivalsTitle)}</h2><p class="arrivals-intro">${esc(copy.arrivalsIntro)}</p></div><div class="arrivals-arrows"><button type="button" data-direction="-1" aria-label="Vorherige Uhren">←</button><button type="button" data-direction="1" aria-label="Weitere Uhren">→</button></div></div><div class="arrivals-track" tabindex="0" role="region" aria-label="Neu eingetroffene Uhren"></div><div class="arrivals-progress" aria-hidden="true"><span></span></div>${settings.watchNote?`<p class="demo">${esc(settings.watchNote)}</p>`:""}<div class="arrivals-footer"><a class="action action-primary" href="${url}">${esc(copy.arrivalsAction)}</a></div>${latest.some(e=>!e.publishedAt)?'<p class="arrival-date-note">Bestandsauswahl: Für ältere Angebote ist kein Veröffentlichungsdatum hinterlegt.</p>':''}`;
 const track=section.querySelector('.arrivals-track'),cards=latest.map(e=>createWatchCard(e,{preview}));track.append(...cards.map(c=>c.root));const folios=mountFolioLayout(track,'arrivals');if(!cards.length)track.innerHTML='<p>'+esc(copy.arrivalsEmpty)+'</p>';let frame=0;
 function progress(){const max=Math.max(0,track.scrollWidth-track.clientWidth),ratio=track.scrollWidth?Math.min(1,track.clientWidth/track.scrollWidth):1;const thumb=section.querySelector('.arrivals-progress span');thumb.style.width=ratio*100+'%';thumb.style.marginLeft=(max>0?Math.max(0,Math.min(1,track.scrollLeft/max))*(1-ratio)*100:0)+'%';section.querySelector('[data-direction="-1"]').disabled=track.scrollLeft<2;section.querySelector('[data-direction="1"]').disabled=track.scrollLeft>=max-2}
 function move(direction){track.scrollBy({left:direction*(track.firstElementChild?.getBoundingClientRect().width+24||track.clientWidth),behavior:smooth()})}section.querySelectorAll('[data-direction]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.direction)),{signal}));track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(progress)},{passive:true,signal});track.addEventListener('keydown',e=>{if(e.target!==track)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}},{signal});track.addEventListener('folio:layout',progress,{signal});const ro=new ResizeObserver(progress);ro.observe(track);progress();

 return {destroy(){abort.abort();folios.destroy();ro.disconnect();cancelAnimationFrame(frame);cards.forEach(c=>c.destroy());}};
}
