import test from 'node:test';
import assert from 'node:assert/strict';
import {journalMosaic,mountJournalHome} from '../public/journal-home.mjs';
test('homepage mosaic preserves article links, preview access, text and original images without filters',()=>{
 const entries=Array.from({length:5},(_,i)=>({id:String(i),slug:'story-'+i,published:true,title:'Story <'+i+'>',subtitle:'Intro',text:'Story text',articlePublishedDate:`2026-12-0${i+1}`,editorialImageRights:{imageURL:'/media/image-'+i,kind:'own',verified:true,evidence:'Own photo'},images:[{url:'/media/image-'+i,alt:'Original photo'}]}));
 entries.push({...entries[0],published:false,articlePublishedDate:'2027-01-01',slug:'draft'});
 const before=JSON.stringify(entries),html=journalMosaic(entries,{journalRead:'Artikel lesen'},true);
 assert.equal((html.match(/class="journal-tile"/g)||[]).length,3);
 assert.ok(html.includes('/journal/story-4?preview=1'));assert.ok(html.includes('/media/image-4'));assert.ok(html.includes('Story &lt;4&gt;'));assert.ok(!html.includes('/journal/draft'));
 const section={};mountJournalHome({section,entries,preview:true});assert.ok(!section.innerHTML.includes('data-journal-section'));assert.ok(section.innerHTML.includes('/journal?preview=1'));assert.equal(JSON.stringify(entries),before);
});
test('journal mosaic supports empty and image-free content',()=>{assert.equal(journalMosaic([],{journalRead:'Read'}),'');assert.ok(journalMosaic([{id:'one',title:'Text only',images:[]}],{journalRead:'Read'}).includes('/editorial/essay.webp'));});
