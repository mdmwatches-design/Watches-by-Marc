import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {withCollection} from '../lib/cms/collection.ts';
import {portrait} from '../public/collection-data.mjs';
import {catalogSelection,emptyFilters,watchOffer} from '../public/catalog-data.mjs';
import {inquiryProduct} from '../public/inquiry-context.mjs';

const original={id:'watch-daily',demo:true,title:'Der tägliche Begleiter',reference:'',images:[{url:'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1400&q=85'}],slug:'watch-daily',price:'3.200 €',status:'available',condition:'pre'};
test('only legacy placeholders become editable portraits with five bundled photographs',()=>{
 const watches=[original,{...original,demo:false},{...original,title:'Changed'},{...original,reference:'private'},{...original,images:[]}];
 const result=withCollection({watches});
 assert.deepEqual(result.watches.slice(1),watches.slice(1));
 const w=result.watches[0];
 assert.equal(w.reference,'116508-0013');assert.equal(w.slug,original.slug);
 assert.equal(new Set(w.images.map(p=>p.url)).size,5);
 for(const img of w.images)assert(existsSync('public'+img.url));
 assert(portrait(w));assert.equal(w.price,'');assert.equal(inquiryProduct([w],w.id).status,''); assert.equal(watchOffer(w).price,'Preis auf Anfrage');
 assert.deepEqual(withCollection(result),result);
 assert.deepEqual(catalogSelection([w],{...emptyFilters(),status:['available']}),[]);
 assert.deepEqual(catalogSelection([w],{...emptyFilters(),condition:'pre'}),[]);
});
test('diameter sorting honours decimal commas and absent sizes',()=>{
 const entries=[{size:'46,2 mm'},{size:'39 mm'},{size:''},{size:'46 mm'}];
 for(const [sort,indices] of [['small',[1,3,0,2]],['large',[0,3,1,2]]])
  assert.deepEqual(catalogSelection(entries,{...emptyFilters(),sort}),indices.map(i=>entries[i]));
});

import {detailMarkup,selectedPhoto} from '../public/boutique.mjs';
test('every watch follows the same presentation while offer data remains specific to stock',()=>{
 const rolex=withCollection({watches:[original]}).watches[0];
 const breitling={...original,id:'stock',brand:'Breitling',model:'Superocean 44',reference:'A1739102/BA78',demo:false,price:'',title:'',size:'44 mm',scope:'Originalbox und Papiere'};
 for(const watch of [rolex,breitling]){
  const html=detailMarkup(watch);
  const items=['detail-gallery-slot','detail-content-column','watch-detail-heading','detail-reference','detail-offer','detail-actions','watch-specifications'].map(k=>html.indexOf('class="'+k+'"'));
  assert(items.every((pos,i)=>pos>=0&&(!i||pos>items[i-1])));
  assert.equal(html.split(watch.reference).length,2);
  assert(!html.includes('detail-photo-grid'));
  assert(html.includes('watch='+watch.id));
  assert(html.includes('detail-price'));assert(html.includes('Preis auf Anfrage'));assert.doesNotMatch(html,/Modellporträt|Kein Verkaufsangebot|Beispielinhalt|Symbolbilder/);
  const priced={...watch,price:'5.999 €',priceAmount:5999};
  assert.match(watchOffer(priced).price,/5\.999/);assert.match(detailMarkup(priced),/5\.999/);assert.match(inquiryProduct([priced],priced.id).price,/5\.999/);
  if(watch.demo){
   assert(html.indexOf('watch-full-story')<html.indexOf('watch-specifications'));
   assert(!html.includes('Verfügbar'));
  }else{
   assert(!html.includes('watch-full-story'));assert(!html.includes('Modellporträt'));
   for(const value of ['Preis auf Anfrage','Verfügbar','Originalbox und Papiere','Pre-owned'])assert(html.includes(value));
  }
 }
 assert(!detailMarkup({...breitling,status:'sold'}).includes('detail-actions'));
});
test('photo links work for both the four-photo and five-photo galleries',()=>{
 assert.equal(selectedPhoto('?lang=en&photo=4',4),3);
 assert.equal(selectedPhoto('?preview=1&photo=5',5),4);
 for(const q of ['','?photo=-1','?photo=3.5','?photo=5','?photo=no'])assert.equal(selectedPhoto(q,4),0);
});

import {withSuperoceanStory} from '../lib/cms/collection.ts';
import {folioStory} from '../public/folio-layout.mjs';
import {createTranslator,localizeContent} from '../public/i18n/core.mjs';
const ocean=Object.freeze({id:'74fddf02-c078-4878-937c-d73ee9f20bc3',brand:'Breitling',model:'Superocean 44',reference:'A1739102/BA78',text:'',title:'',images:[]});
test('Superocean card and detail share the same translated story without changing CMS content',()=>{
 const de=withSuperoceanStory({settings:{},watches:[ocean]});
 const en=localizeContent(de,createTranslator());
 for(const [data,title,word] of [[de,'Eine Minute in Gelb','Sekundenzeiger'],[en,'A minute in yellow','seconds hand']]){
  const w=data.watches[0],story=folioStory(w),html=detailMarkup(w);
  assert(story.available && story.text.includes(word));
  assert(html.includes('id="geschichte"')&&html.includes(title));
  for(const p of story.text.split('\n\n'))assert(html.includes(p));
 }
 assert.equal(ocean.text,'');
});
test('Superocean copy respects editorial overrides and does not apply to other stock',()=>{
 for(const patch of [{text:'Meine Geschichte'},{editorialTeaser:'Einleitung'},{articleVerified:true,articleUrl:'https://example.org/story'},{id:'other'},{reference:'other'},{model:'other'},{brand:'other'}]){
  const entry={...ocean,...patch};
  assert.equal(withSuperoceanStory({watches:[entry]}).watches[0],entry);
 }
});
