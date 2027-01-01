import test from 'node:test';
import assert from 'node:assert/strict';
import {landing} from '../app/landing.mjs';

for (const language of ['de','en']) {
 test('Landing page gallery, links and escaping '+language,async()=>{
  for (let n=0;n<=5;n++){
   const watches=Array.from({length:n},(_,i)=>({id:String(i),brand:'Marc',model:'<Model>',images:[{url:'/photo'+i+'.jpg'}]}));
   watches.push({id:'sold',status:'sold',images:[{url:'/sold.jpg'}]});
   const html=await landing({articles:[{title:'Guide',id:'guide'}],watches},language,false).text();
   assert.equal((html.match(/class="spot-pick"/g)||[]).length,Math.max(0,Math.min(n-1,3)));
   assert.doesNotMatch(html,/sold.jpg|<Model>|undefined|#article-preview/);
   for(const path of ['boutique','journal/guide','anfragen','about']) assert.ok(html.includes('/'+path+'?lang='+language));
  }
 });
}

test('Discover cards only link to configured platform destinations',async()=>{
 const render=(pageCopy,lang='de')=>landing({settings:{pageCopy},watches:[],articles:[]},lang,false).text();
 const blank=await render({instagramURL:'https://instagram.com.example.org/test',chrono24URL:'javascript:alert(1)'});
 assert.equal(blank.match(/Demnächst verfügbar/g).length,2);
 assert.doesNotMatch(blank,/<a class="platform"/);
 assert.ok(blank.indexOf('Mehr entdecken.')>blank.indexOf('Alle Artikel'));
 assert.ok(blank.indexOf('Mehr entdecken.')<blank.indexOf('id="about"'));
 const active=await render({instagramURL:'https://www.instagram.com/test/',chrono24URL:'https://www.chrono24.de/dealer/test'},'en');
 assert.equal(active.match(/<a class="platform"/g).length,2);
 assert.match(active,/Follow us on Instagram/);
 assert.doesNotMatch(active,/Coming soon/);
});

test('One copper word per selected landing heading, never inside product data',async()=>{
 for(const lang of ['de','en']){
  const html=await landing({articles:[],watches:[{id:'one',brand:'Marc',model:'Charakter.',images:[{url:'/one.jpg'}]}]},lang,false).text();
  const words=[...html.matchAll(/<span class="editorial-accent">([^<]+)<\/span>/g)].map(m=>m[1]);
  assert.deepEqual(words,[...(lang==='de'?['Charakter.','Neu']:['character.','New']),'ask','Marc']);
  assert.match(html,/<h3>Charakter\.<\/h3>/);
 }
});
