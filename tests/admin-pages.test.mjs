import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pages,copyKeys,activeTranslations,previewLink,orderedEntries} from '../app/admin/sections.mjs';
import {COPY_DEFAULTS,siteCopy} from '../public/site-copy.mjs';

test('admin copy corresponds to the current visitor routes',()=>{
 assert.deepEqual(Object.keys(pages),['overview','hero','watches','articles','about','inquiries','settings','media','translations']);
 const keys=Object.values(copyKeys).flat();
 for(const key of keys)assert(Object.hasOwn(COPY_DEFAULTS,key),key);
 assert.equal(keys.length,new Set(keys).size);
 for(const key of ['aboutLink','navCabinet','journalMotto','journalAll','heroFoot','heroVertical','heroSlide3Title','heroPhotoTitle','heroAction','boutiqueKicker','boutiqueIntro'])assert(!keys.includes(key));
 for(const key of ['navAbout','aboutKicker','aboutPageTitle','aboutStoryTitle','aboutSelectionText','contactAction','navJournal','stripOne','stripTwo','stripThree','stripFour','boutiqueTitle','journalRead','faqTitle','inquiryPrivacyURL'])assert(keys.includes(key));
});
test('translations omit retired sections and overwritten defaults without touching stored content',()=>{
 const data={settings:{heroTitle:'Alt',heroImages:[{alt:'Historisches Titelbild'}],collectionNote:'Früher',pageCopy:{journalTitle:'Lesesaal',navCabinet:'Alt',arrivalsTitle:'Alt',inquiryPrivacyURL:'https://example.test'},faqItems:[{question:'Frage',answer:'Antwort'}]},objects:[{title:'Archiv'}],articles:[{text:'Beitrag'}],watches:[{title:'Uhr'}]};
 const before=structuredClone(data),texts=activeTranslations(data);
 for(const key of ['Alt','Historisches Titelbild','Früher','Archiv',COPY_DEFAULTS.journalTitle,'https://example.test'])assert(!texts.includes(key));
 for(const key of ['Lesesaal','Uhr','Beitrag','Frage','Antwort'])assert(texts.includes(key));
 assert.deepEqual(data,before);
});
test('preview respects saved article and product visibility and URL encoding',()=>{
 assert.equal(previewLink('watches',{id:'a',published:false}),'/?preview=1#uhren');
 assert.equal(previewLink('watches',{id:'a',slug:'a/b',published:true}),'/boutique/a%2Fb?preview=1');
 assert.equal(previewLink('articles',{id:'a',published:false}),'/journal/a?preview=1');
 assert.equal(previewLink('articles'),'/journal?preview=1');
 assert.equal(previewLink('about'),'/about?preview=1');
 assert.equal(previewLink('inquiries'),'/anfragen?preview=1');
 assert.equal(previewLink('translations'),'/?preview=1&lang=en');
});
test('desk uses visitor sort orders without rewriting the draft',()=>{
 const entries=[{id:'a',publishedAt:'2020-01-01',articlePublishedDate:'2025-01-01'},{id:'b',publishedAt:'2024-01-01'}];
 assert.equal(orderedEntries('watches',entries)[0].id,'b');
 assert.equal(orderedEntries('articles',entries)[0].id,'a');
 assert.equal(entries[0].id,'a');
});

test('approved header labels replace only known previous text and leave CMS contents intact',()=>{
 const settings={pageCopy:{journalKicker:'MY THOUGHTS AND JOURNEY THROUGH THE FABULOUS WORLD OF TIMEPIECES',journalIntro:'everything that floats my mind and moves me through this time and age',stripTwo:'Versicherter Versand',aboutKicker:'Die Haltung dahinter',boutiqueTitle:'Meine Boutique'}};
 const original=structuredClone(settings),copy=siteCopy(settings);
 assert.equal(copy.journalKicker,'Content Corner');
 assert.equal(copy.journalIntro,'Notes on watches, collecting and the stories behind each piece.');
 assert.equal(copy.aboutKicker,'Behind the scenes');
 assert.equal(copy.stripFour,'Authentifizierte Auswahl');
 assert.equal(copy.boutiqueTitle,'Meine Boutique');
 assert.deepEqual(settings,original);
 assert.equal(siteCopy({pageCopy:{journalIntro:'My own new introduction'}}).journalIntro,'My own new introduction');
});
