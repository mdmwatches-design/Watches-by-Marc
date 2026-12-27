import test from 'node:test';
import assert from 'node:assert/strict';
import {folioMetrics} from '../public/folio-layout.mjs';
import {catalogQuery,readSelection,savedIds,visibleSelection} from '../public/catalog-view.mjs';
import {readFilters,filterQuery,catalogSelection} from '../public/catalog-data.mjs';
import {productAlt} from '../public/editorial-badges.mjs';
import {createTranslator} from '../public/i18n/core.mjs';
import {photoFrame} from '../public/photo-presentation.mjs';

test('gallery: threshold neighbours, viewport matrix and text scaling',()=>{
 const widths=[320,360,375,390,430,568,600,619,620,640,641,652,653,760,761,768,844,899,900,901,1017,1018,1024,1200,1319,1320,1321,1440,1695,1696,1826,1827,1920,2560,3440];
 for(const scale of [1,1.25,1.5,2]){
  for(const [threshold,cols] of [[560,2],[870,3]]){
   for(const delta of [-.01,0,.01]){
    assert.equal(folioMetrics(threshold*scale+delta,'catalog',scale).columns,delta<0?cols-1:cols);
   }
  }
  for(const width of widths){
   const content=Math.min(1680,width-2*Math.max(20,Math.min(width*.04,96)));
   const m=folioMetrics(content,'catalog',scale);
   assert.ok(Math.abs(m.base*m.columns+m.gap*(m.columns-1)-content)<.001);
   if(m.columns>1)assert.ok(m.base>=270*scale);
   if(content/scale<560)assert.equal(m.columns,1);
   if(scale===1&&width===1440)assert.equal(m.columns,3);
   if(scale===1&&width>=1920)assert.equal(m.columns,3);
   assert.equal(m.side,m.columns>1);
   assert.equal(folioMetrics(content,'list',scale).side,false);
   assert.equal(folioMetrics(content,'list',scale).columns,1);
  }
 }
});
test('list and saved view round trip without disturbing facets, language or preview',()=>{
 const original=readFilters('?q=Royal+Oak&brand=AP&brand=IWC&sort=brand&min=300');
 const selection={savedOnly:true,list:true};
 const query=catalogQuery(filterQuery(original,true),selection,'en');
 assert.deepEqual(readFilters(query),original);
 assert.deepEqual(readSelection(query),selection);
 assert.equal(new URLSearchParams(query).get('lang'),'en');
 assert.equal(new URLSearchParams(query).get('preview'),'1');
 assert.equal(catalogQuery('',readSelection('?view=bad&saved=0'),null),'');
});
test('view changes preserve order and saved selection intersects results',()=>{
 const sorted=catalogSelection([{id:'b',brand:'Omega'},{id:'a',brand:'IWC'},{id:'c',brand:'Rolex'}],readFilters('?sort=brand'));
 const ids=new Set(['c','a']);
 for(const list of [true,false]){
  assert.equal(visibleSelection(sorted,{list},ids),sorted);
  assert.deepEqual(visibleSelection(sorted,{list,savedOnly:true},ids).map(w=>w.id),['a','c']);
 }
 assert.deepEqual(sorted.map(w=>w.id),['a','b','c']);
 assert.equal(savedIds(ids),ids);
});
test('both languages cover controls and keep custom alt descriptions and focus',()=>{
 const t=createTranslator();
 for(const label of ['Kartenansicht','Listenansicht','Merkliste','Uhr merken','Katalogansicht','Deine Merkliste ist leer.'])assert.notEqual(t(label),label);
 const w={brand:'IWC',model:'Big Pilot’s Watch Perpetual Calendar'};
 const photo={alt:'IMG_0123',framing:{card:{x:12,y:88},detail:{x:75,y:25}}};
 assert.match(productAlt(w,photo,0,'en'),/Photo 1$/);
 assert.match(productAlt(w,photo,0,'de'),/Aufnahme 1$/);
 assert.equal(productAlt(w,{alt:'Krone im Profil'},0,'de'),'Krone im Profil');
 assert.equal(photoFrame(photo,'card').position,'12% 88%');
 assert.equal(photoFrame(photo,'detail').position,'75% 25%');
});

test('gallery rows use the full card height and reserve square photos before decoding',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/editorial-folio.css',import.meta.url),'utf8');
 // Nested row spans formerly reported only gap and padding height to the outer grid.
 const finalSheet=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 assert.doesNotMatch(css+finalSheet,/grid-template-rows\s*:\s*subgrid|grid-row\s*:\s*span\s+[34]/);
 assert.match(css,/\.catalog-grid\[data-view\]>.watch-card.folio-card\s*\{[^}]*display:block/);
 assert.match(css,/\[data-view=gallery\] \.folio-visual\s*\{[^}]*display:block;height:auto/);
 assert.match(css,/\[data-view=gallery\] \.folio-card \.watch-image-area\s*\{[^}]*aspect-ratio:var\(--card-media-ratio\)/);
 assert.match(css,/\[data-view=gallery\]\[data-folio-layout=side\]>.folio-card.is-open \.folio-visual\s*\{[^}]*display:grid/);
 assert.match(css,/\[data-view=list\]>.folio-card.watch-card\s*\{[^}]*display:grid/);
});

test('collection strip translates CMS labels including trailing spaces and respects editorial overrides',()=>{
 const t=createTranslator();
 assert.equal(t('Versicherter Versand ').trim(),'Insured shipping');
 assert.match(t('Einzelangebote. Bei Interesse einfach per E-Mail, Telefon oder Anfrageseite ein unverbindliches Angebot einholen.'),/^Each watch is offered individually.*enquiry page\.$/);
 const region='Frankfurt am Main und Umgebung';
 assert.equal(t(region),'Frankfurt am Main and the surrounding area');
 assert.equal(createTranslator([{source:region,text:'Frankfurt area'}])(region),'Frankfurt area');
});

test('quiet gallery uses portrait photos, overlays and responsive price alignment',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 for(const part of ['--card-media-ratio:4 / 5;border:0;border-radius:0;box-shadow:none','grid-auto-rows:auto','grid-template-areas:"brand price" "model model" "reference reference" "specs specs"','position:absolute;inset:0;z-index:2;display:block','margin:auto 0 0;padding-top:18px','padding:4px 12px 0','column-gap:8px'])assert.ok(css.includes(part),part);
});

test('quiet controls use transparent lines, round targets, mobile swipe and desktop-only arrows',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 for(const part of ['touch-action:pan-y pinch-zoom','padding-bottom:24px','88%,transparent) 0 17.5px,transparent 18px','width:44px;height:44px','display:none;opacity:0','@media(min-width:641px) and (hover:hover) and (pointer:fine)','transition:opacity 180ms ease','width:12px;height:1px','width:12px;height:2px','a:focus-visible{text-decoration:none}'])assert.ok(css.includes(part),part);
});

test('boutique photo arrows reveal only for the hovered card or visible keyboard focus',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 const gallery=css.split('/* Contemporary Quiet Luxury — gallery only.')[1];
 assert.ok(gallery.includes('.wb-card:is(:hover,:has(:focus-visible)) .watch-gallery-nav .gallery-arrow{opacity:1;pointer-events:auto}'));
 assert.ok(!gallery.includes(':focus-within'));
 assert.ok(gallery.includes('display:none;opacity:0'));
 assert.ok(gallery.includes('display:grid;pointer-events:none;transition:opacity 180ms ease'));
});

test('detail photography and fullscreen viewer preserve the crop and original independently',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 const component=readFileSync(new URL('../public/boutique.mjs',import.meta.url),'utf8');
 for(const part of ['--detail-media-ratio:4 / 5','height:100dvh;max-height:100dvh','grid-template-rows:minmax(0,1fr) auto auto','object-fit:contain;object-position:center','touch-action:pan-x pan-y pinch-zoom','inset:var(--viewer-top) var(--viewer-right) auto var(--viewer-left)'])assert.ok(css.includes(part),part);
 assert.ok(component.includes('large:true,fill:true,initial,onEnlarge:'));
 assert.ok(component.includes('createGallery(e,{large:true,initial})'));
 assert.ok(component.includes("zoomButton.setAttribute('aria-pressed',String(value))"));
});

test('detail fills without distortion while the enlarged photo retains the complete original',async()=>{const {readFileSync}=await import('node:fs');const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');const js=readFileSync(new URL('../public/boutique.mjs',import.meta.url),'utf8');assert.ok(css.includes('detail-mobile-gallery .watch-slide img{object-fit:cover'));assert.ok(css.includes('watch-lightbox .watch-gallery .watch-slide>img{object-fit:contain'));assert.ok(js.includes("fill?photoFrame(p,'detail'):{fit:'contain',position:'center',scale:1}"))});

test('tablet portrait sizes retain the editorial two-column composition',async()=>{const {readFileSync}=await import('node:fs');const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');const tablet=css.split('@media(min-width:720px) and (max-width:1199px) and (min-height:600px){')[1]?.split('/* The entire slide opens')[0];assert.ok(tablet);for(const rule of ["grid-template-columns:minmax(0,1.04fr) minmax(0,1fr)","grid-template-areas:'gallery content'","min-width:0","width:44px;height:55px","font-size:clamp(2rem,4vw,2.8rem)"])assert.ok(tablet.includes(rule),rule);for(const width of [720,744,768,820,834,1024,1180,1194]){const inner=(width-15)*.92,space=inner-Math.min(44,Math.max(24,width*.038));assert.ok(space/2.04>=290,width)}});

test('tablet and desktop contact sheet aligns the final unpaired photo left and preserves the lead on return',async()=>{
 const {readFileSync}=await import('node:fs');
 const {contactPhotoGridQuery}=await import('../public/boutique.mjs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 const component=readFileSync(new URL('../public/boutique.mjs',import.meta.url),'utf8');
 const grid=css.split('/* Responsive contact sheet:')[1].split('/* The entire slide opens')[0];
 assert.ok(grid.includes('@media'+contactPhotoGridQuery));
 for(const rule of ['position:static;top:auto','flex-flow:row wrap','justify-content:flex-start','gap:8px','calc((100% - 8px)/2)','button[aria-pressed=true]{display:none}','aspect-ratio:4 / 5','--detail-thumb-focus','clip-path:inset(50%)'])assert.ok(grid.includes(rule),rule);
 for(const rule of ['contactGrid?.matches)onEnlarge(i,b);else to(i,!large)',"b.setAttribute('aria-haspopup','dialog')",'matchMedia(contactPhotoGridQuery).matches)return button'])assert.ok(component.includes(rule),rule);
});

test('phone detail shows all thumbnails directly below the lead, before the product information',async()=>{
 const {readFileSync}=await import('node:fs');
 const {phonePhotoGridQuery,contactPhotoGridQuery,tabletPhotoGridQuery}=await import('../public/boutique.mjs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 const component=readFileSync(new URL('../public/boutique.mjs',import.meta.url),'utf8');
 assert.equal(contactPhotoGridQuery,'(min-width:720px) and (min-height:600px), (min-width:1000px)');
 assert.ok(!contactPhotoGridQuery.includes(phonePhotoGridQuery));
 const phone=css.split('/* Phone portrait:')[1].split('/* The entire slide opens')[0];
 for(const rule of ['@media'+phonePhotoGridQuery,'min-width:44px;min-height:44px','flex-flow:row nowrap','gap:5px','aspect-ratio:4 / 5','border-bottom-color:var(--color-catalog-ink)','overflow-x:auto','gap:24px'])assert.ok(phone.includes(rule),rule);
 for(const obsolete of ['phoneSlot','detail-phone-photos','detail-phone-pager','pagerButtons'])assert.ok(!component.includes(obsolete),obsolete);
 assert.ok(component.includes("contactGrid?.matches)onEnlarge(i,b);else to(i,!large)"));
 assert.ok(component.includes("root.querySelector('.detail-gallery-slot').append(gallery.element)"));
});

test('desktop contact sheet shares the tablet layout with a wider balanced spread',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 const desktop=css.split('/* Wide editorial spread:')[1].split('/* Responsive contact sheet:')[0];
 for(const rule of ['@media(min-width:1200px), (min-width:1000px) and (max-height:599px)','max-width:76rem','grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)','position:static;top:auto','max-width:36rem','grid-template-columns:minmax(0,2fr) minmax(0,3fr)'])assert.ok(desktop.includes(rule),rule);
});
test('detail and fullscreen arrows are overlaid on every slide and only revealed by hover or visible keyboard focus',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/collection.css',import.meta.url),'utf8');
 const arrows=css.split('/* Keep the controls above every scrolled slide,')[1].split('/* A dark, edge-to-edge viewing room.')[0];
 for(const rule of ['.watch-image-area{isolation:isolate}','.watch-slides{position:relative;z-index:0}','.watch-image-area:is(:hover,:has(:focus-visible)) .gallery-arrow{opacity:1;pointer-events:auto}','opacity:0;pointer-events:none','transition:opacity 180ms ease'])assert.ok(arrows.includes(rule),rule);
 assert.ok(!arrows.includes(':focus-within'));
});
