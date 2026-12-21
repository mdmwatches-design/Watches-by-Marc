import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {renderHeader} from '../public/header-brand.mjs';

const options={page:'journal',language:'de',preview:false,switcher:'',alternateURL:'/journal?lang=en'};
test('masthead has one navigation, the existing wordmark, no search and real destinations',()=>{
 const html=renderHeader({},options);
 assert.equal((html.match(/<nav /g)||[]).length,1);
 assert.equal((html.match(/class="maison-wordmark-name"/g)||[]).length,2);
 assert.match(html,/aria-controls="primary-navigation" aria-expanded="false" hidden/);
 assert.match(html,/id="primary-navigation"/);
 assert.doesNotMatch(html,/<input|role="search"/);
 for(const target of ['/#uhren','/about','/journal','/anfragen'])assert(html.includes('href="'+target+'"'));
 assert.match(html,/href="\/journal" aria-current="page"/);
});
test('draft navigation and mobile language link retain their destinations and escape CMS copy',()=>{
 const html=renderHeader({pageCopy:{navJournal:'A & B <test>'}},{...options,language:'en',preview:true,alternateURL:'/journal?preview=1&lang=de'});
 for(const target of ['/?preview=1#uhren','/about?preview=1','/journal?preview=1','/anfragen?preview=1'])assert(html.includes('href="'+target+'"'));
 assert(html.includes('A &amp; B &lt;test&gt;'));
 assert.match(html,/data-language="de" href="\/journal\?preview=1&amp;lang=de"[^>]+>EN<\/a>/);
});
test('mobile language target is exempt from rewriting ordinary same-language links',()=>{
 for(const language of ['de','en']){
  const next=language==='de'?'en':'de';
  const html=renderHeader({},{...options,language,alternateURL:'/journal?lang='+next});
  const mobile=html.match(/<a class="mobile-language"[^>]+>/)[0];
  assert(mobile.includes('href="/journal?lang='+next+'"'));
  assert(mobile.includes('data-no-translate'));
 }
});

test('visitor masthead occupies the full width in normal flow with safe-area padding and restrained relief',()=>{
 const css=readFileSync(new URL('../public/masthead.css',import.meta.url),'utf8');
 const header=css.match(/body>header\.tapisserie-header\s*\{([^}]+)\}/)[1];
 assert.match(header,/position:relative/);
 assert.match(header,/margin:0;width:100%/);
 assert.match(header,/min-height:calc\(var\(--mast-height\) \+ var\(--mast-safe-top\)\)/);
 assert.match(header,/padding:var\(--mast-safe-top\) max\(var\(--mast-pad\),var\(--mast-safe-right\)\) 0 max\(var\(--mast-pad\),var\(--mast-safe-left\)\)/);
 assert.match(header,/border:0;border-radius:0/);
 assert.match(header,/box-shadow:none/);
 assert.match(header,/--motif-opacity:\.20;/);
 assert.match(css,/body>header\.tapisserie-header::before\s*\{opacity:var\(--motif-opacity\)\}/);
 assert.match(css,/@media \(max-width:760px\)\s*\{[^}]*\}[^}]*--motif-opacity:\.144/);
 assert.doesNotMatch(css,/\.cinematic-hero|--mast-edge|--mast-y|margin-block:0 calc\(-1/);
 assert.match(css,/\.menu-open nav\s*\{[^}]*border-radius:0;/);
});
