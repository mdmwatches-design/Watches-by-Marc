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
