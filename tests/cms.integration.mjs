import {createRequire} from 'node:module';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {Miniflare}=require(require.resolve('miniflare',{paths:[path.dirname(require.resolve('wrangler/package.json'))]}));
const root=path.resolve('dist/server');const files=readdirSync(root,{recursive:true}).filter(x=>/\.m?js$/.test(x));const modules=['index.js',...files.filter(x=>x!=='index.js')].map(x=>({type:'ESModule',path:path.join(root,x)}));
const mf=new Miniflare({modules,modulesRoot:path.resolve('dist/server'),modulesRules:[{type:'ESModule',include:['**/*.js','**/*.mjs'],fallthrough:true}],compatibilityDate:'2026-05-15',compatibilityFlags:['nodejs_compat'],bindings:{ADMIN_BOOTSTRAP_EMAIL:'owner@example.test'},d1Databases:['DB'],r2Buckets:['BUCKET'],cf:false});
const owner={'oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':'owner@example.test'};
const stranger={'oai-authenticated-user-id':'other-user','oai-authenticated-user-email':'other@example.test'};
let checks=0;
async function hit(url,init={}){return mf.dispatchFetch('https://site.test'+url,init)}
async function expectStatus(promise,status){const response=await promise;assert.equal(response.status,status,await response.clone().text());checks++;return response}
try{
 const db=await mf.getD1Database('DB');for(const sql of readFileSync('drizzle/0000_tough_synch.sql','utf8').split('--> statement-breakpoint').map(s=>s.trim()).filter(Boolean))await db.prepare(sql).run();
 await expectStatus(hit('/api/admin/content'),403);
 await expectStatus(hit('/api/admin/content',{headers:stranger}),403);
 const initial=await (await expectStatus(hit('/api/admin/content',{headers:owner}),200)).json();assert.equal(initial.draft.watches.length,3);checks++;
 await expectStatus(hit('/api/admin/content',{headers:{...stranger,'oai-authenticated-user-email':'owner@example.test'}}),403);
 const adminLogin=await (await hit('/admin')).text();assert(adminLogin.includes('WATCHES BY MARC / VERWALTUNG'));assert(!adminLogin.includes('ATELIER ZEIT'));assert(/noindex/.test(adminLogin));checks+=3;
 await expectStatus(hit('/api/admin/content',{method:'PUT',headers:{...owner,Origin:'https://site.test','Content-Type':'application/json'},body:'null'}),400);
 await expectStatus(hit('/api/admin/content',{method:'PUT',headers:{...owner,Origin:'https://site.test','Content-Type':'application/json'},body:'x'.repeat(1500001)}),413);
 const draft=structuredClone(initial.draft);draft.settings.heroTitle='Meine echte Sammlung';draft.watches[0].title='Draft-only title';draft.watches[0].price='4.275 €';draft.watches[0].priceAmount=4275;draft.watches[1].published=false;
 async function write(content,revision,action,origin='https://site.test'){return hit('/api/admin/content',{method:'PUT',headers:{...owner,Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({content,revision,action})})}
 await expectStatus(write(draft,0,'save','https://evil.test'),403);
 const invalidFit=structuredClone(draft);invalidFit.watches[0].images[0].fit='stretch';await expectStatus(write(invalidFit,0,'save'),400);
 draft.watches[0].images[0].fit='cover';draft.watches[0].images[0].position='top';
 await expectStatus(write(draft,0,'save'),200);
 const framing=await (await expectStatus(hit('/api/admin/content',{headers:owner}),200)).json();assert.equal(framing.draft.watches[0].priceAmount,4275);assert.equal(framing.draft.watches[0].images[0].fit,'cover');assert.equal(framing.draft.watches[0].images[0].position,'top');checks+=2;
 const live=await (await expectStatus(hit('/'),200)).text();assert(!live.includes('Draft-only title'));checks++;
 await expectStatus(hit('/?preview=1'),403);
 const preview=await (await expectStatus(hit('/?preview=1',{headers:owner}),200)).text();assert(preview.includes('Draft-only title'));assert((await hit('/?preview=1',{headers:owner})).headers.get('X-Robots-Tag').includes('noindex'));checks+=2;
 await expectStatus(write(draft,0,'publish'),409);
 const bad=structuredClone(draft);bad.watches[0].images=[];await expectStatus(write(bad,1,'publish'),400);
 await expectStatus(hit('/api/admin/media',{method:'POST',headers:{...owner,Origin:'https://site.test','Content-Type':'image/svg+xml'},body:'<svg onload="alert(1)"></svg>'}),400);
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN1sAAAAASUVORK5CYII=','base64');
 await expectStatus(hit('/api/admin/media',{method:'POST',headers:{Origin:'https://site.test','Content-Type':'image/png'},body:png}),403);
 const upload=await (await expectStatus(hit('/api/admin/media',{method:'POST',headers:{...owner,Origin:'https://site.test','Content-Type':'image/png','X-File-Name':'test.png'},body:png}),201)).json();
 await expectStatus(hit(upload.url),404);
 const privateImage=await expectStatus(hit(upload.url,{headers:owner}),200);assert.equal((await privateImage.arrayBuffer()).byteLength,png.length);checks++;
 draft.watches[0].images=[{url:upload.url,alt:'Eine Testuhr'}];draft.settings.watchNote='Text mit </script><script>alert(1)</script>';
 await expectStatus(write(draft,1,'publish'),200);
 const published=await (await hit('/')).text();assert(published.includes('Draft-only title'));assert(!published.includes('</script><script>alert(1)</script>'));const payload=JSON.parse(published.match(/<script id="site-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);assert.equal(payload.content.watches.length,2);assert.equal(payload.content.watches.find(e=>e.id===draft.watches[0].id).priceAmount,4275);checks+=3;
 await expectStatus(hit(upload.url),200);
 const reread=await (await hit('/api/admin/content',{headers:owner})).json();assert.equal(reread.revision,2);assert.equal(reread.draft.watches.length,3);checks+=2;
 const unpublished=structuredClone(draft);unpublished.watches[0].published=false;await expectStatus(write(unpublished,2,'publish'),200);await expectStatus(hit(upload.url),404);
 const admin=await expectStatus(hit('/admin',{headers:owner}),200);const adminHTML=await admin.text();assert(adminHTML.includes('Boutique'));assert(adminHTML.includes('Watches'));assert(!adminHTML.includes('atelier <em>'));checks+=3;
 for(const label of ['Übersicht','Startseite','If you would ask me','About','Anfragen','Mediathek','Englisch','Entwurf speichern','Website aktualisieren']){assert(adminHTML.includes(label),label);checks++}
 for(const retired of ['Uhrenkabinett','Collectibles','Neu eingetroffen','Markenwelt','Seitentexte &amp; Kontakt']){assert(!adminHTML.includes(retired),retired);checks++}
 // Thirty fixtures live only in this isolated in-memory database.
 const base=(await (await hit('/api/admin/content',{headers:owner})).json()).draft;
 const legacyDates=base.objects.map(e=>e.createdAt);assert(legacyDates.every(Boolean));checks++;
 const fixture=structuredClone(base);fixture.objects=Array.from({length:30},(_,i)=>({...base.objects[i%base.objects.length],id:'fixture-'+String(i).padStart(2,'0'),title:'Testobjekt '+i,category:['Fotografie','Unterwegs','Musik','Zeitmesser','Design'][i%5],createdAt:'1900-01-01T00:00:00.000Z'}));
 const batch=await (await expectStatus(write(fixture,3,'publish'),200)).json();assert.equal(batch.content.objects.length,30);assert(new Set(batch.content.objects.map(e=>e.createdAt)).size===30);assert(batch.content.objects.every(e=>Date.parse(e.createdAt)>Date.parse(legacyDates.at(-1))));checks+=3;
 const changed=structuredClone(batch.content);changed.objects.reverse();changed.objects[0].createdAt='1900-01-01T00:00:00.000Z';changed.objects.push({...base.objects[0],id:'new-category',title:'Ein Buch',category:'Bücher'});
 const second=await (await expectStatus(write(changed,4,'save'),200)).json();assert.equal(second.content.objects.find(e=>e.id==='fixture-29').createdAt,batch.content.objects[29].createdAt);assert(Date.parse(second.content.objects.at(-1).createdAt)>Date.parse(batch.content.objects.at(-1).createdAt));checks+=2;
 const afterDraft=JSON.parse((await (await hit('/')).text()).match(/<script id="site-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);assert.equal(afterDraft.content.objects.length,30);checks++;
 // Boutique schema, persistence and dedicated routes, isolated from real CMS data.
 const productDraft=structuredClone(second.content);const watch=productDraft.watches.find(e=>e.published);watch.brand='Testmarke';watch.editorialTitle='Originaltitel';watch.editorialTeaser='Eigener Teaser';watch.editorialBadges=[{type:'editors_pick',comment:'Mein eigener Kommentar',priority:2},{type:'worth_a_read',priority:1}];watch.images=Array.from({length:25},(_,i)=>({...watch.images[0],id:'photo-'+i,caption:'Testbild '+i}));
 const invalid=structuredClone(productDraft);invalid.watches.find(e=>e.id===watch.id).editorialBadges=[{type:'unknown'}];await expectStatus(write(invalid,5,'save'),400);
 const duplicate=structuredClone(productDraft);duplicate.watches.find(e=>e.id===watch.id).editorialBadges=[{type:'hidden_gem'},{type:'hidden_gem'}];await expectStatus(write(duplicate,5,'save'),400);
 const noReading=structuredClone(productDraft);noReading.watches.find(e=>e.id===watch.id).text='';await expectStatus(write(noReading,5,'save'),400);
 const savedWatch=await (await expectStatus(write(productDraft,5,'publish'),200)).json();assert.equal(savedWatch.content.watches.find(e=>e.id===watch.id).images.length,25);checks++;
 const productPage=await expectStatus(hit('/uhren/'+watch.id),200);assert((await productPage.text()).includes('"productId":"'+watch.id+'"'));checks++;
 await expectStatus(hit('/uhren/does-not-exist'),404);await expectStatus(hit('/uhren/'+watch.id+'?preview=1'),403);
 const changedWatch=structuredClone(savedWatch.content);const cw=changedWatch.watches.find(e=>e.id===watch.id);cw.price='6.000 €';cw.status='reserved';cw.images.reverse();const resaved=await (await expectStatus(write(changedWatch,6,'save'),200)).json();assert.deepEqual(resaved.content.watches.find(e=>e.id===watch.id).editorialBadges,watch.editorialBadges);checks++;
 // Verify real links, current language and preservation of the page and query.
 for(const lang of ['de','en']){
  const html=await (await expectStatus(hit('/about?lang='+lang+'&q=Omega'),200)).text();
  assert(html.includes('href="/about-tapisserie.css?v=plain-frame-1"'));checks++;
  const header=html.match(/<header class="tapisserie-header">([\s\S]*?)<\/header>/)[1];
  assert(html.includes('href="/masthead.css?v=plain-frame-1"'));checks++;
  assert.equal((header.match(/class="maison-wordmark-name"/g)||[]).length,2);checks++;
  assert(!header.includes('<input'));checks++;
  assert(header.includes('aria-controls="primary-navigation"'));checks++;
  const mobile=header.match(/class="mobile-language" data-language="(de|en)" href="([^"]+)"/);
  assert.equal(mobile[1],lang==='de'?'en':'de');checks++;
  const destination=new URL(mobile[2].replaceAll('&amp;','&'),'https://site.test');
  assert.equal(destination.searchParams.get('q'),'Omega');checks++;
  assert.equal(destination.searchParams.get('lang'),mobile[1]);checks++;
  const switcher=html.match(/<div class="language-switch"[^>]*>(.*?)<\/div>/s)[1];
  const links=[...switcher.matchAll(/<a ([^>]+)>(DE|EN)<\/a>/g)];
  assert.equal(links.length,2);checks++;
  for(const [,attrs,label] of links){
   const code=label.toLowerCase(),url=new URL(attrs.match(/href="([^"]+)"/)[1].replaceAll('&amp;','&'),'https://site.test');
   assert.equal(url.pathname,'/about');assert.equal(url.searchParams.get('q'),'Omega');assert.equal(url.searchParams.get('lang'),code);
   assert.equal(attrs.includes('aria-current="true"'),code===lang);
   assert(attrs.includes('aria-label="'+(code==='de'?'Deutsch':'English')+'"'));checks+=5;
  }
 }
 // Shared showroom, catalog routes and immutable first-publication dates.
 const oldBoutique=await expectStatus(hit('/boutique?lang=en&q=Omega',{redirect:'manual'}),307);assert.equal(oldBoutique.headers.get('location'),'https://site.test/?lang=en&q=Omega#uhren');checks++;const homeHTML=await (await expectStatus(hit('/'),200)).text();assert(!homeHTML.includes('id="journal"'));assert(homeHTML.includes('data-wbm-theme="quartz"'));checks++;
 for(const name of ['heritage-tokens','heritage','inquiries']){
  assert(homeHTML.includes('href="/'+name+'.css?v=platin-1"'));checks++;
 }
 assert(homeHTML.includes('<header class="tapisserie-header">'));checks+=2;await expectStatus(hit('/boutique/'+watch.id),200);await expectStatus(hit('/boutique/not-found'),404);await expectStatus(hit('/boutique?preview=1',{redirect:'manual'}),307);await expectStatus(hit('/?preview=1'),403);
 assert(resaved.content.watches.every(e=>!e.publishedAt&&e.publicationDateMissing));checks++;
 const next=structuredClone(resaved.content);const newWatch={...next.watches[0],id:'fresh-watch',slug:'fresh-model',model:'Testmodell',brand:'Testmarke',published:true,publishedAt:'1900-01-01T00:00:00.000Z',publicationDateMissing:false};next.watches.push(newWatch);
 const pending=await (await expectStatus(write(next,7,'save'),200)).json();assert.equal(pending.content.watches.at(-1).publishedAt,null);assert.equal(pending.content.watches.at(-1).publicationDateMissing,false);checks+=2;
 await expectStatus(hit('/boutique/fresh-model'),404);await expectStatus(hit('/boutique/fresh-model?preview=1',{headers:owner}),200);
 const firstPublication=await (await expectStatus(write(pending.content,8,'publish'),200)).json();const firstDate=firstPublication.content.watches.at(-1).publishedAt;assert(Date.parse(firstDate)>Date.parse('2026-01-01'));checks++;
 const edited=structuredClone(firstPublication.content);edited.watches.at(-1).publishedAt='1900-01-01T00:00:00.000Z';edited.watches.at(-1).title='Neuer redaktioneller Titel';const republished=await (await expectStatus(write(edited,9,'publish'),200)).json();assert.equal(republished.content.watches.at(-1).publishedAt,firstDate);checks++;
 await expectStatus(hit('/boutique/fresh-model'),200);await expectStatus(hit('/uhren/fresh-watch'),200);
 const journalPage=await expectStatus(hit('/journal'),200);const journalHTML=await journalPage.text();assert(journalHTML.includes('\"page\":\"journal\"')&&journalHTML.includes('<section id=\"journal\">'));checks++;await expectStatus(hit('/journal?preview=1'),403);await expectStatus(hit('/journal?preview=1',{headers:owner}),200);
 // Journal detail pages and optional editorial blocks, only in this isolated database.
 const journalDraft=structuredClone(republished.content),article=journalDraft.articles[0];article.slug='original-essay';article.author='Bestätigter Testautor';article.articlePublishedDate='2026-10-28';article.journalBlocks=[{id:'heading',type:'heading',afterParagraph:1,text:'Eigene Zwischenüberschrift'},{id:'quote',type:'quote',afterParagraph:1,text:'Freigegebenes Zitat'}];article.text+='\n\nLiteral $& und </script><script>alert(1)</script>';journalDraft.articles.push({...article,id:'journal-private',slug:'draft-essay',published:false});
 const badArticle=structuredClone(journalDraft);badArticle.articles[0].journalBlocks=[{id:'image',type:'image',afterParagraph:0,imageKeys:['missing-image']}];await expectStatus(write(badArticle,10,'save'),400);
 const conflictArticle=structuredClone(journalDraft);conflictArticle.articles[1].slug='original-essay';await expectStatus(write(conflictArticle,10,'save'),400);
 const journalSaved=await (await expectStatus(write(journalDraft,10,'publish'),200)).json();assert.equal(journalSaved.content.articles[0].text,article.text);checks++;
 const articleResponse=await expectStatus(hit('/journal/original-essay'),200),articleHTML=await articleResponse.text();assert.equal((articleHTML.match(/<h1>/g)||[]).length,1);assert(articleHTML.includes('Literal $&amp; und &lt;/script&gt;'));assert(!articleHTML.includes('</script><script>alert(1)</script>'));assert(articleHTML.includes('Eigene Zwischenüberschrift'));checks+=4;
 const structured=JSON.parse(articleHTML.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);assert.equal(structured.author.name,article.author);assert.equal(structured.datePublished,'2026-10-28');checks+=2;
 await expectStatus(hit('/journal/'+article.id),200);await expectStatus(hit('/journal/missing'),404);await expectStatus(hit('/journal/draft-essay'),404);await expectStatus(hit('/journal/draft-essay?preview=1'),403);await expectStatus(hit('/journal/draft-essay?preview=1',{headers:owner}),200);await expectStatus(hit('/admin/journal-check'),403);
 // FAQ persistence and publication checks in isolated storage only.
 const faqDraft=structuredClone(journalSaved.content);faqDraft.settings.faqItems=[{id:'question-1',question:'Testfrage',answer:'Antwort mit zwei Absätzen.\n\nZweiter Absatz.',published:true},{id:'private-faq',question:'Private Frage',answer:'Privater Text',published:false}];
 faqDraft.settings.aboutText='Zeit bleibt. Uhren erzählen.\n\nFortsetzung auf der About-Seite.';
 const faqSaved=await (await expectStatus(write(faqDraft,journalSaved.revision,'save'),200)).json();assert.deepEqual(faqSaved.content.settings.faqItems,faqDraft.settings.faqItems);checks++;
 const faqPreview=await (await expectStatus(hit('/about?preview=1',{headers:owner}),200)).text();assert(faqPreview.includes('<span>Testfrage</span>'));assert(!faqPreview.includes('<span>Private Frage</span>'));checks+=2;
 const homePreview=await (await expectStatus(hit('/?preview=1',{headers:owner}),200)).text();
 assert.doesNotMatch(homePreview,/id="sammler"|mdm-about-home-link|Zeit bleibt\. Uhren erzählen\.|Fortsetzung auf der About-Seite\./);
 assert.match(homePreview,/<a href="\/about\?preview=1"/);
 assert(faqPreview.includes('<p>Zeit bleibt. Uhren erzählen.</p>'));checks++;
 assert(faqPreview.includes('<p>Fortsetzung auf der About-Seite.</p>'));checks+=3;
 const faqLiveBefore=await (await hit('/about')).text();assert(!faqLiveBefore.includes('<span>Testfrage</span>'));checks++;
 const duplicateFAQ=structuredClone(faqDraft);duplicateFAQ.settings.faqItems.push(duplicateFAQ.settings.faqItems[0]);await expectStatus(write(duplicateFAQ,faqSaved.revision,'save'),400);
 const incompleteFAQ=structuredClone(faqDraft);incompleteFAQ.settings.faqItems[0].answer=' ';await expectStatus(write(incompleteFAQ,faqSaved.revision,'publish'),400);
 const faqPublished=await (await expectStatus(write(faqDraft,faqSaved.revision,'publish'),200)).json();const faqLive=await (await hit('/about')).text();assert(faqLive.includes('<span>Testfrage</span>'));checks++;
 const noFAQ=structuredClone(faqPublished.content);noFAQ.settings.faqItems=[];await expectStatus(write(noFAQ,faqPublished.revision,'publish'),200);const withoutFAQ=await (await hit('/about')).text();assert(!withoutFAQ.includes('class="mdm-faq"'));checks++;

 const heroState=await (await hit('/api/admin/content',{headers:owner})).json();
 const heroDraft=structuredClone(heroState.draft);
 const heroPhoto={url:upload.url,alt:'Eigenes Hero-Motiv'};
 const derivative=await (await expectStatus(hit('/api/admin/media',{method:'POST',headers:{...owner,Origin:'https://site.test','Content-Type':'image/png','X-File-Name':'view.png'},body:png}),201)).json();await expectStatus(hit(derivative.url),404);
 heroPhoto.framing={heroMobile:{fit:'cover',x:85,y:35},card:{fit:'contain',x:50,y:50}};heroPhoto.variants=[{url:derivative.url,width:640,height:480}];
 heroDraft.settings.heroImages=[heroPhoto,null,heroPhoto];
 heroDraft.settings.pageCopy={...heroDraft.settings.pageCopy,heroSlide1Title:'Hero Verwaltungscheck',heroSlide3Text:'Dritter Kurztext'};
 const heroUnknown=structuredClone(heroDraft);heroUnknown.settings.heroImages[0].url='/media/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';await expectStatus(write(heroUnknown,heroState.revision,'save'),400);
 const badFocus=structuredClone(heroDraft);badFocus.settings.heroImages[0].framing.card.x=101;await expectStatus(write(badFocus,heroState.revision,'save'),400);
 const unknownVariant=structuredClone(heroDraft);unknownVariant.settings.heroImages[0].variants[0].url='/media/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';await expectStatus(write(unknownVariant,heroState.revision,'save'),400);
 const heroTooMany=structuredClone(heroDraft);heroTooMany.settings.heroImages.push(heroPhoto);await expectStatus(write(heroTooMany,heroState.revision,'save'),400);
 const heroNoAlt=structuredClone(heroDraft);heroNoAlt.settings.heroImages[0].alt='';await expectStatus(write(heroNoAlt,heroState.revision,'publish'),400);
 const heroSaved=await (await expectStatus(write(heroDraft,heroState.revision,'save'),200)).json();
 const heroReloaded=await (await hit('/api/admin/content',{headers:owner})).json();assert.deepEqual(heroReloaded.draft.settings.heroImages,heroDraft.settings.heroImages);assert.equal(heroReloaded.draft.settings.pageCopy.heroSlide3Text,'Dritter Kurztext');checks+=2;
 const heroPreview=await (await hit('/boutique?preview=1',{headers:owner})).text();assert.doesNotMatch(heroPreview,/Hero Verwaltungscheck|Eigenes Hero-Motiv|cinematic-hero/);assert(heroPreview.includes('id="collection-title"'));checks+=2;
 assert(!(await (await hit('/')).text()).includes('Hero Verwaltungscheck'));checks++;
 await expectStatus(write(heroDraft,heroSaved.revision,'publish'),200);const publishedHero=(await (await hit('/api/admin/content',{headers:owner})).json()).draft;
 assert.deepEqual(publishedHero.settings.heroImages,heroDraft.settings.heroImages);checks++;
 await expectStatus(hit(derivative.url),200);const originalAfter=await expectStatus(hit(upload.url,{headers:owner}),200);assert.deepEqual(Buffer.from(await originalAfter.arrayBuffer()),png);checks++;
 // The same versioned, full-width masthead serves every visitor route in both languages.
 for(const lang of ['de','en'])for(const page of ['/boutique','/journal','/about','/anfragen','/journal/original-essay','/uhren/fresh-watch']){
  const html=await (await expectStatus(hit(page+'?lang='+lang),200)).text();
  assert.doesNotMatch(html,/Hero Verwaltungscheck|Eigenes Hero-Motiv|cinematic-hero|class="hero"|Dritter Kurztext/);
  const settings=JSON.parse(html.match(/<script id="site-data" type="application\/json">(.*?)<\/script>/s)[1]).content.settings;
  assert(!Object.keys({...settings,...settings.pageCopy}).some(k=>k.startsWith('hero')));
  assert.equal(html.includes('href="/reading-room.css?v=platin-1"'),page.startsWith('/journal'));
  assert(html.includes('src="/site-content.js?v=header-studio-2"'));checks+=4;
  assert.equal(html.includes('href="/header-studio.css?v=6"'),['/boutique','/journal','/about'].includes(page));checks++;
  assert(html.includes('href="/responsive-shell.css?v=platin-2"'));
  assert(html.includes('href="/ivory-noir.css?v=plain-frame-1"'));checks+=2;
  if(page==='/boutique'){
   assert.match(html,/<main><div class="strip collection-intro"><div class="frost-heading">(?:<p class="studio-kicker">[^<]+<\/p>)?<h1 id="collection-title">(?=.+?<\/h1>)(?:[^<]+)?(?:<span class="editorial-accent">Boutique\.?<\/span>)?<\/h1>/);
   assert.equal((html.match(/<h1\b/g)||[]).length,1);
   assert.match(html,/<section id="uhren" aria-labelledby="collection-title"><\/section><\/main>\s*<footer>/);
   assert.doesNotMatch(html,/id="sammler"|mdm-about-home-link/);
   assert(!('aboutTitle' in settings||'aboutText' in settings||'aboutLink' in settings.pageCopy));
   assert.match(html,/<a href="\/about"/);
   assert.match(html,/<a href="\/journal"/);
   checks+=7;
  }
  assert.match(html,/href="\/masthead\.css\?v=plain-frame-1"/);
  assert(html.includes('<meta name="theme-color" content="#111214">'));
  assert(html.includes('href="/safari-edge.css?v=platin-1"'));
  checks+=2;
  assert.equal((html.match(/<header class="tapisserie-header">/g)||[]).length,1);
  assert.match(html,/<\/header>\s*<main(?:\s[^>]*)?>/);
  assert.match(html,new RegExp('<html lang="'+lang+'"'));
  checks+=4;
 }
 console.log('PASS: '+checks+' integration checks (owner access, CSRF, drafts, publishing, conflicts, uploads, private images, safe rendering, admin route).');
}finally{await mf.dispose()}
