import test from 'node:test';
import assert from 'node:assert/strict';
import {words,topics,selection,featured,grid,bookmark} from '../public/reading-room.mjs';
import {siteCopy} from '../public/site-copy.mjs';

const rows=[
 {id:'a',category:' Sammeln ',title:'Zeit & Gefühl',text:'Über große Momente',images:[]},
 {id:'b',editorialImageRights:{imageURL:'/media/a',kind:'own',verified:true,evidence:'Own photo'},category:'Design',title:'Kanten <und> Licht',slug:'a b',images:[{url:'/media/a',alt:'Stahl',caption:'Detail',framing:{journal:{x:70,y:44,fit:'contain'}}}]},
 {id:'c',category:'Design ',title:'Kalender',journalBlocks:[{text:'Mondphase'}],images:[],demo:true}
];
const opts=(overrides={})=>({state:{q:'',topic:'',saved:false,lead:''},ids:new Set(['b']),savedCount:1,w:words(false),copy:siteCopy(),preview:false,...overrides});
const view=(patch={},entries=rows)=>selection(entries,{...opts().state,...patch},opts().ids);
test('latest lead occurs once and can move without losing an article',()=>{
 for(const r of rows){
  const v=view({lead:r.id});
  assert.equal(v.count,3);
  assert.equal(v.lead,r);
  assert.equal(v.rest.length,2);
  assert(!v.rest.includes(r));
  const html=featured(v,opts())+grid(v,opts());
  assert.equal((html.match(/data-entry=/g)||[]).length,3);
  assert.equal((html.match(/data-step=/g)||[]).length,2);
 }
 assert.equal(view({lead:'deleted'}).lead.id,'a');
});
test('category, bookmarks and full text compose without duplicates',()=>{
 assert.deepEqual(topics(rows),['Sammeln','Design']);
 assert.equal(view({q:'uber GROSSE'}).rest[0].id,'a');
 assert.equal(view({q:'Mondphase'}).rest[0].id,'c');
 assert.equal(view({topic:'Design'}).lead,null);
 assert.equal(view({topic:'Design'}).rest.length,2);
 assert.equal(view({saved:true}).rest[0].id,'b');
 assert.equal(view({saved:true,topic:'Sammeln'}).count,0);
 assert.equal(view({q:'   '}).lead.id,'a');
});
test('no article, missing photo, one article and no results remain usable',()=>{
 const empty=view({},[]);
 assert.equal(featured(empty,opts()),'');
 assert(grid(empty,opts()).includes(siteCopy().journalEmpty));
 const single=featured(view({},[rows[0]]),opts());
 assert(!single.includes('data-step'));
 assert(single.includes('rr-blank'));
 assert(single.includes('Zeit &amp; Gefühl'));
 assert(grid(view({q:'missing'}),opts()).includes('data-reset'));
});
test('archive respects CMS frames, private previews, escaped copy and language',()=>{
 const html=featured(view({lead:'b'}),opts({preview:true,w:words(true)}));
 for(const fragment of ['Kanten &lt;und&gt; Licht','/journal/a%20b?preview=1','70% 44%','--rr-fit:contain','Next article','Detail','aria-pressed="true"'])assert(html.includes(fragment),fragment);
 assert(!html.includes('<und>'));
 assert(featured(view({lead:'c'}),opts()).includes('Beispieltext'));
 assert(bookmark('a','Titel',false,words(false)).includes('Auf die Leseliste'));
 assert(bookmark('a','Title',true,words(true)).includes('Remove from reading list'));
});
