import test from 'node:test';
import assert from 'node:assert/strict';
import {renderAbout} from '../public/about-template.mjs';
import {createTranslator,localizeContent} from '../public/i18n/core.mjs';
import {renderHeader} from '../public/header-brand.mjs';

const intro='Es gibt einfach manche Dinge die über Generationen hinweg nicht an Relevanz verlieren. So ist es auch mit Uhren.';
const settings={aboutTitle:'Die Zeit',aboutText:intro+'\n\nWeiterlesen & entdecken.',pageCopy:{aboutLink:'Ehemaliger Teaserlink'}};
test('The dedicated About page still shows the entire story, including later paragraphs',()=>{
 const html=renderAbout(settings);
 assert(html.includes('<p>'+intro+'</p><p>Weiterlesen &amp; entdecken.</p>'));
 assert(html.includes('<p class="mdm-about-lead">Die Zeit</p>'));
 assert(!html.includes(settings.pageCopy.aboutLink));
});
test('The full English story is independent of the removed home excerpt',()=>{
 const en=localizeContent({settings},createTranslator());
 const html=renderAbout(en.settings,false,createTranslator());
 assert(html.includes('Some things never lose their relevance, generation after generation. Watches are one of them.'));
 assert(html.includes('Weiterlesen &amp; entdecken.'));
 assert(settings.aboutText.startsWith(intro));
});
test('The navigation keeps both independent destinations on home and preview',()=>{
 for(const language of ['de','en'])for(const preview of [true,false]){
  const header=renderHeader(settings,{page:'home',language,preview,switcher:'',alternateURL:'/'});
  for(const path of ['/journal','/about'])assert(header.includes('href="'+path+(preview?'?preview=1':'')+'"'));
  assert(!header.includes('#sammler'));
 }
});
test('Contact and journal links stay on the About page in preview',()=>{
 const html=renderAbout({...settings,contactEmail:'test@example.test',aboutText:'<b>Text</b> & mehr.'},true);
 assert(html.includes('<p>&lt;b&gt;Text&lt;/b&gt; &amp; mehr.</p>'));
 assert(html.includes('href="/journal?preview=1"'));
 assert(html.includes('href="mailto:test@example.test"'));
});
