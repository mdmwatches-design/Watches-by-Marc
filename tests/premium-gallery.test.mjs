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
  for(const [threshold,cols] of [[600,2],[936,3],[1560,4]]){
   for(const delta of [-.01,0,.01]){
    assert.equal(folioMetrics(threshold*scale+delta,'catalog',scale).columns,delta<0?cols-1:cols);
   }
  }
  for(const width of widths){
   const content=Math.min(1680,width-2*Math.max(20,Math.min(width*.04,96)));
   const m=folioMetrics(content,'catalog',scale);
   assert.ok(Math.abs(m.base*m.columns+m.gap*(m.columns-1)-content)<.001);
   if(m.columns>1)assert.ok(m.base>=290*scale);
   if(width<=620)assert.equal(m.columns,1);
   if(scale===1&&width===1440)assert.equal(m.columns,3);
   if(scale===1&&width>=1920)assert.equal(m.columns,4);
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
 for(const label of ['Galerieansicht','Listenansicht','Merkliste','Uhr merken','Katalogansicht','Produktseite öffnen','Deine Merkliste ist leer.'])assert.notEqual(t(label),label);
 const w={brand:'IWC',model:'Big Pilot’s Watch Perpetual Calendar'};
 const photo={alt:'IMG_0123',framing:{card:{x:12,y:88},detail:{x:75,y:25}}};
 assert.match(productAlt(w,photo,0,'en'),/Photo 1$/);
 assert.match(productAlt(w,photo,0,'de'),/Aufnahme 1$/);
 assert.equal(productAlt(w,{alt:'Krone im Profil'},0,'de'),'Krone im Profil');
 assert.equal(photoFrame(photo,'card').position,'12% 88%');
 assert.equal(photoFrame(photo,'detail').position,'75% 25%');
});

test('single taps tolerate small drift, native pan and swipes block activation',async()=>{
 const {movedDuringPress}=await import('../public/gallery-position.mjs');
 const start={x:100,y:100,left:320};
 assert.equal(movedDuringPress(start,{clientX:108,clientY:106},320),false);
 assert.equal(movedDuringPress(start,{clientX:78,clientY:100},320),true);
 assert.equal(movedDuringPress(start,{clientX:100,clientY:80},320),true);
 assert.equal(movedDuringPress(start,{clientX:100,clientY:100},326),true);
});

test('gallery rows use the full card height and reserve square photos before decoding',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../public/editorial-folio.css',import.meta.url),'utf8');
 // Nested row spans formerly reported only gap and padding height to the outer grid.
 assert.doesNotMatch(css,/grid-template-rows\s*:\s*subgrid|grid-row\s*:\s*span\s+[34]/);
 assert.match(css,/\.catalog-grid\[data-view\]>.watch-card.folio-card\s*\{[^}]*display:block/);
 assert.match(css,/\[data-view=gallery\] \.folio-visual\s*\{[^}]*display:block;height:auto/);
 assert.match(css,/\[data-view=gallery\] \.folio-card \.watch-image-area\s*\{[^}]*aspect-ratio:var\(--card-media-ratio\)/);
 assert.match(css,/\[data-view=gallery\]\[data-folio-layout=side\]>.folio-card.is-open \.folio-visual\s*\{[^}]*display:grid/);
 assert.match(css,/\[data-view=list\]>.folio-card.watch-card\s*\{[^}]*display:grid/);
});
