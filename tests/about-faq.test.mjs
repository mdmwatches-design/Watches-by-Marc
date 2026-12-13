import test from 'node:test';
import assert from 'node:assert/strict';
import {faqItems,renderFAQ} from '../public/about-faq.mjs';
import {renderAbout} from '../public/about-template.mjs';
import {createTranslator,localizeContent,translationSources} from '../public/i18n/core.mjs';
test('FAQ native disclosures are closed initially, escaped and preserve paragraphs and ordering',()=>{
 const settings={faqItems:[{id:'a',question:'First <question>',answer:'First\n\nSecond & last',published:true},{id:'b',question:'Second',answer:'Answer',published:true}]};
 const html=renderFAQ(settings);assert.equal((html.match(/<details /g)||[]).length,2);assert.doesNotMatch(html,/<details[^>]* open/);assert.match(html,/First &lt;question&gt;/);assert.match(html,/<p>First<\/p><p>Second &amp; last<\/p>/);assert.ok(html.indexOf('First &lt;')<html.indexOf('<span>Second'));
 assert.match(html,/aria-hidden="true"/);assert.match(renderAbout(settings),/mdm-faq-list/);
});
test('no FAQ shell for explicitly empty, hidden or incomplete collections',()=>{
 for(const items of [[],[{id:'a',question:'Q',answer:'A',published:false}],[{id:'a',question:' ',answer:'A',published:true}]])assert.equal(renderFAQ({faqItems:items}),'');
});
test('default FAQ can be edited without mutating defaults and remains searchable in translation admin',()=>{
 const a=faqItems();a[0].question='Changed';assert.notEqual(faqItems()[0].question,'Changed');
 assert.ok(translationSources({settings:{},watches:[],articles:[],objects:[]}).includes('Was ist Watches by Marc?'));
 const localized=localizeContent({settings:{},watches:[],articles:[],objects:[]},createTranslator());assert.match(renderFAQ(localized.settings),/What is Watches by Marc/);
 const custom={settings:{faqItems:[{id:'original',question:'Meine Frage',answer:'Meine Antwort',published:true}]}};
 const translated=localizeContent(custom,createTranslator([{source:'Meine Frage',text:'My question'},{source:'Meine Antwort',text:'My answer'}]));assert.equal(translated.settings.faqItems[0].id,'original');assert.match(renderFAQ(translated.settings),/My answer/);assert.equal(custom.settings.faqItems[0].answer,'Meine Antwort');
});
