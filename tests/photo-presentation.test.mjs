import test from 'node:test';import assert from 'node:assert/strict';
import {PHOTO_CONTEXTS,photoFrame,variantPlan,photoSources} from '../public/photo-presentation.mjs';
import {translationStatus} from '../public/i18n/core.mjs';
import {renderCinematicHero} from '../public/cinematic-hero.mjs';
import {journalMosaic} from '../public/journal-home.mjs';
test('photo framing stays independent between square cards, details and mobile hero',()=>{
 const p={url:'/media/original',fit:'contain',position:'top',framing:{card:{fit:'cover',x:70,y:20},detail:{fit:'contain',x:50,y:50},heroMobile:{fit:'cover',x:80,y:25}}},before=JSON.stringify(p);
 assert.equal(photoFrame(p,'card').position,'70% 20%');assert.equal(photoFrame(p,'detail').fit,'cover');assert.equal(photoFrame(p,'cabinet').position,'50% 0%');
 const hero=renderCinematicHero({heroImages:[p]});assert.ok(hero.includes('--hero-mobile-focus:80%'));assert.ok(hero.includes('--hero-mobile-y:25%'));assert.equal(JSON.stringify(p),before);
});
test('proportional derivatives never upscale and retain all source aspect ratios',()=>{
 for(const [w,h] of [[2000,3000],[2400,3200],[2400,2400],[3200,2400],[3840,2160],[320,240]])for(const v of variantPlan(w,h)){assert.ok(v.width<w);assert.ok(Math.abs(v.height-v.width*h/w)<=.5)}
 assert.deepEqual(variantPlan(320,240),[]);assert.deepEqual(variantPlan(0,0),[]);
});
test('responsive delivery does not rewrite the original and uses only local approved URLs',()=>{
 const p={url:'/media/original',variants:[{url:'/media/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',width:640,height:480},{url:'https://untrusted.test/image',width:1920,height:1440}]},before=JSON.stringify(p);
 assert.ok(photoSources(p).srcset.endsWith('640w'));assert.equal(p.url,'/media/original');assert.equal(JSON.stringify(p),before);assert.equal(photoSources({url:'/media/old'}),null);
});
test('journal carries distinct desktop and smartphone focus without altering article content',()=>{
 const html=journalMosaic([{id:'story',editorialImageRights:{imageURL:'/media/example',kind:'own',verified:true,evidence:'Own photo'},title:'Title',images:[{url:'/media/example',alt:'Photo',framing:{journal:{fit:'cover',x:20,y:30},journalMobile:{fit:'contain',x:80,y:70}}}]}],{journalRead:'Read'});
 assert.ok(html.includes('--journal-position:20% 30%'));assert.ok(html.includes('--journal-mobile-position:80% 70%'));assert.ok(html.includes('--journal-mobile-fit:contain'));
});
test('unknown and partially translated editorial copy is flagged for review',()=>{
 assert.equal(translationStatus('Mein neuer unveröffentlichter Artikeltext'),'review');assert.equal(translationStatus('Marke'),'included');assert.equal(translationStatus('Already English',[{source:'Already English',text:'Already English'}]),'reviewed');
});
test('legacy contain cannot introduce product-frame margins; focus and originals survive',()=>{
 for(const context of ['card','detail'])for(const [width,height] of [[2000,3000],[2400,3200],[2400,2400],[3200,2400]]){
  const p={url:'/media/original',fit:'contain',framing:{[context]:{fit:'contain',x:82,y:17}}};const before=JSON.stringify(p),frame=photoFrame(p,context);
  assert.equal(frame.fit,'cover');assert.equal(frame.position,'82% 17%');const targetRatio=context==='card'?1:4/5,targetWidth=390,targetHeight=targetWidth/targetRatio,scale=Math.max(targetWidth/width,targetHeight/height);assert.ok(width*scale>=targetWidth-.001&&height*scale>=targetHeight-.001);assert.equal(JSON.stringify(p),before);
 }
});

test('detail crop preview uses the approved portrait format while other contexts stay independent',()=>{assert.equal(PHOTO_CONTEXTS.detail.ratio,4/5);assert.equal(PHOTO_CONTEXTS.card.ratio,1);assert.equal(PHOTO_CONTEXTS.cabinet.ratio,4/3)});

test('detail always fills the portrait frame without changing the saved crop or original',()=>{assert.equal(photoFrame({},'detail').fit,'cover');assert.equal(photoFrame({fit:'contain'},'detail').fit,'cover');const p={url:'/media/original',framing:{detail:{fit:'contain',x:20,y:80}}},before=JSON.stringify(p);assert.deepEqual(photoFrame(p,'detail'),{fit:'cover',x:20,y:80,position:'20% 80%',scale:1});assert.equal(JSON.stringify(p),before)});
