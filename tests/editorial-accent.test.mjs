import {test} from 'node:test';
import assert from 'node:assert/strict';
import {accentHeading} from '../public/editorial-accent.mjs';
import {renderAbout} from '../public/about-template.mjs';
import {createTranslator} from '../public/i18n/core.mjs';
const plain=html=>html.replace(/<[^>]+>/g,'');
test('accents preserve exact copy and select at most one phrase',()=>{
 for(const [key,text] of [['heroTitle','Eine Frage\ndes Charakters.'],['heroTitle','A question\nof character.'],['aboutStoryTitle','Die Geschichte.'],['aboutMotivationTitle','The motivation.'],['journalTitle','If you would ask me.']]){
  const html=accentHeading(text,key);assert.equal(plain(html),text);assert.equal((html.match(/class="editorial-accent"/g)||[]).length,1);
 }
 assert.equal(accentHeading('Neue Überschrift','heroTitle'),'Neue Überschrift');
 assert.equal(accentHeading('Omega Seamaster 300M','productTitle'),'Omega Seamaster 300M');
 assert.equal(accentHeading('Zeitgeist','aboutTitle'),'Zeitgeist');
 assert.equal(accentHeading('Zeit Zeit','aboutTitle').match(/editorial-accent/g).length,1);
});
test('editorial configuration disables accents and never injects markup',()=>{
 assert.equal(accentHeading('Die Geschichte.','aboutStoryTitle',{}),'Die Geschichte.');
 assert.equal(plain(accentHeading('<img src=x onerror=alert(1)>','x',{x:['<img']})),'&lt;img src=x onerror=alert(1)&gt;');
 assert.match(accentHeading('<script> Zeit','aboutTitle'),/^&lt;script&gt;/);
});
test('About default headings translate before highlighting',()=>{
 const html=renderAbout({aboutTitle:'Title',aboutText:'Story',pageCopy:{aboutMotivationText:'Motivation'}},false,createTranslator());
 assert.match(html,/The <span class="editorial-accent">story\.<\/span>/);
 assert.match(html,/The <span class="editorial-accent">motivation\.<\/span>/);
});
test('both copper tokens exceed AA normal-text contrast on their intended surfaces',()=>{
 const lum=hex=>{const [r,g,b]=hex.match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
 for(const [fg,bg] of [['7D503A','F8F6F1'],['7D503A','E4E0DA'],['D8AD94','49433F'],['D8AD94','192A33']]){const a=lum(fg),b=lum(bg);assert((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,fg+' on '+bg)}
});
