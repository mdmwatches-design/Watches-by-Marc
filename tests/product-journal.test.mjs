import test from 'node:test';
import assert from 'node:assert/strict';
import {journalForProduct,articleIntro,productJournalHTML} from '../public/product-journal.mjs';
const articles=Array.from({length:5},(_,i)=>({id:'a'+i,title:'Artikel '+i,subtitle:'Eine echte Einleitung.',published:i!==4,createdAt:`2026-01-0${i+1}T00:00:00Z`,editorialImageRights:{imageURL:'/media/photo'+i,kind:'own',verified:true,evidence:'Own photo'},images:[{url:'/media/photo'+i,alt:'Titelbild '+i}]}));
test('explicit and reverse links deduplicate, exclude drafts and preserve selection order',()=>{
 const source=[...articles.slice(0,2),{...articles[2],relatedProductIds:['w']},...articles.slice(3)];const before=JSON.stringify(source);
 const found=journalForProduct({id:'w',relatedArticleIds:['a1','a1','a4','missing','a2']},source);
 assert.equal(found.linked,true);assert.deepEqual(found.articles.map(a=>a.id),['a1','a2']);assert.equal(JSON.stringify(source),before);
});
test('fallback uses real newest published journal articles and labels general reading',()=>{
 assert.deepEqual(journalForProduct({id:'w'},articles).articles.map(a=>a.id),['a3','a2','a1','a0']);
 const html=productJournalHTML({id:'w'},articles);assert.match(html,/Aus dem Journal/);assert.match(html,/Weitere 2 Geschichten anzeigen/);assert.match(html,/<details class="product-journal-more">/);
 assert.equal((html.split('<details')[0].match(/class="product-journal-card"/g)||[]).length,2);
});
test('zero, one and two articles have no unnecessary disclosure; safe links, images and snippets',()=>{
 for(const n of [0,1,2])assert.ok(!productJournalHTML({id:'w'},articles.slice(0,n)).includes('<details'));
 const html=productJournalHTML({id:'w'},[{...articles[0],slug:'safe-slug',title:'<script>alert(1)</script>'}],{preview:true});
 assert.match(html,/href="\/journal\/safe-slug\?preview=1"/);assert.match(html,/src="\/media\/photo0"/);assert.match(html,/Eine echte Einleitung/);assert.ok(!html.includes('<script>'));assert.match(productJournalHTML({id:'w'},[]),/Alle Artikel/);
 assert.equal(articleIntro({text:'## Überschrift\n\nEin [Link](https://example.com) im Intro.\n\nSpäter.'}),'Ein Link im Intro.');assert.ok(articleIntro({subtitle:'Wort '.repeat(100)}).length<=220);
});
