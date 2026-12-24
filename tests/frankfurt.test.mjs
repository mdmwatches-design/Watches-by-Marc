import {test} from 'node:test';
import assert from 'node:assert/strict';
import {frankfurtTime} from '../public/frankfurt-clock.mjs';
import {catalogQuery,readSelection} from '../public/catalog-view.mjs';
import {indexMarkup} from '../public/catalog-ui.mjs';
import {renderDial,homeJournal,frankfurtFooter} from '../public/frankfurt-template.mjs';
import {siteCopy} from '../public/site-copy.mjs';
import {createTranslator} from '../public/i18n/core.mjs';
import {translateHTML} from '../public/i18n/html.mjs';

test('Frankfurt dial handles midnight and both CET/CEST transitions',()=>{
 for(const [date,time] of [
  ['2026-01-03T23:03:09Z',[0,3,9]],['2026-03-29T00:59:59Z',[1,59,59]],
  ['2026-03-29T01:00:00Z',[3,0,0]],['2026-10-25T00:59:59Z',[2,59,59]],
  ['2026-10-25T01:00:00Z',[2,0,0]]
 ])assert.deepEqual(frankfurtTime(new Date(date)),time);
});
test('The dial uses the site drawing and escapes editorial copy, independently of hero photos',()=>{
 const copy=siteCopy({heroImages:[{url:'/media/a'}],pageCopy:{dialLocation:'Frankfurt & Umgebung',dialAccent:'<img onerror=x>'}});
 const html=renderDial(copy);
 assert.equal((html.match(/<img /g)||[]).length,1);
 assert.match(html,/frankfurt\.webp/);assert.doesNotMatch(html,/media\/a/);
 assert.match(html,/&lt;img onerror=x&gt;/);assert.match(html,/Frankfurt &amp; Umgebung/);
 assert.match(translateHTML(renderDial(siteCopy()),createTranslator()),/Watches with <em>character\.<\/em>/);
});
test('Index is the default, with explicit photo mode and sort preserved on return',()=>{
 assert(readSelection('',true).list);
 for(const sort of ['brand','newest','small'])for(const list of [true,false]){
  const choice={list,savedOnly:true};
  const query=catalogQuery('q=Pilot&preview=1&sort='+sort,choice,'en',sort);
  assert.deepEqual(readSelection(query,true),choice);
  const p=new URLSearchParams(query);
  assert.equal(p.get('q'),'Pilot');assert.equal(p.get('lang'),'en');assert.equal(p.get('preview'),'1');
  assert.equal(p.get('sort')||'brand',sort);
 }
});
test('Index does not fetch pictures and shares permanent paths and bookmark IDs',()=>{
 const row=indexMarkup({id:'stable',slug:'test/a',brand:'A & B',model:'<Model>',reference:'AB 99',size:'46,2 mm',images:[{url:'/media/other'}],status:'reserved'},true,'en');
 assert.match(row,/href="\/boutique\/test%2Fa\?preview=1"/);assert.match(row,/data-save="stable"/);
 assert.match(row,/46\.2 mm/);assert.match(row,/Reserviert/);assert.match(row,/&lt;Model&gt;/);
 assert.doesNotMatch(row,/<img|media\/other/);
});
test('The home reading room follows published articles and never uses their pictures as cover',()=>{
 const entries=[{title:'Secret',published:false,id:'secret'},{title:'An essay',id:'a',slug:'my-story',published:true,images:[{url:'/media/secret'}]}];
 const r=homeJournal(entries,siteCopy(),true);
 assert.match(r,/\/journal\/my-story\?preview=1/);assert.doesNotMatch(r,/Secret|media\/|<img/);assert.equal(homeJournal([],siteCopy(),false),'');
});
test('Footer goes to real enquiry and admin routes and avoids self-links to the form',()=>{
 const data={brand:'Watches by Marc',footerNote:'A & B'};
 const html=frankfurtFooter(data,true,'home');
 assert.match(html,/href="\/anfragen\?preview=1"/);assert.match(html,/A &amp; B/);
 assert.match(html,/href="\/admin"/);assert.doesNotMatch(frankfurtFooter(data,false,'inquiries'),/fz-contact/);
});
