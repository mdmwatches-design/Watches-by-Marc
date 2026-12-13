import test from 'node:test';
import assert from 'node:assert/strict';
import {aboutTeaser,renderHomeAbout} from '../public/about-template.mjs';
import {createTranslator,localizeContent} from '../public/i18n/core.mjs';

const intro='Es gibt einfach manche Dinge die über Generationen hinweg nicht an Relevanz verlieren. So ist es auch mit Uhren.';
test('A complete opening paragraph needs no ellipsis',()=>{
 assert.equal(aboutTeaser('  '+intro+' \r\n \r\nWeitere Gedanken.'),intro);
 assert.equal(aboutTeaser('Ein Satz. Noch einer. Und ein dritter.'),'Ein Satz. Noch einer.');
 assert.equal(aboutTeaser(''), '');
});

test('A long opening prefers a sentence end, then a word boundary',()=>{
 const long='Jede Uhr erzählt '+ 'eine besondere Geschichte '.repeat(9)+'aus dem Leben.';
 assert.equal(aboutTeaser('Ein Moment. '+long),'Ein Moment.');
 const excerpt=aboutTeaser(long);
 assert.ok(excerpt.length<=162);
 assert.ok(excerpt.endsWith(' …'));
 assert.ok(long.startsWith(excerpt.slice(0,-1)));
});

test('The localized introduction is shortened after translation',()=>{
 const content={settings:{aboutText:intro+'\n\nMehr.'}};
 const en=localizeContent(content,createTranslator());
 assert.equal(aboutTeaser(en.settings.aboutText,'en'),'Some things never lose their relevance, generation after generation. Watches are one of them.');
 assert.equal(content.settings.aboutText,intro+'\n\nMehr.');
});

test('The preview preserves the link, the title accent and escaped CMS copy',()=>{
 const html=renderHomeAbout({aboutTitle:'Die Zeit',aboutText:'<b>Text</b> & mehr.'},true);
 assert.match(html,/<span class="editorial-accent">Zeit<\/span>/);
 assert.match(html,/&lt;b&gt;Text&lt;\/b&gt; &amp; mehr\.<\/p><a class="textlink mdm-about-home-link" href="\/about\?preview=1">Mehr über Watches by Marc<\/a>/);
});
