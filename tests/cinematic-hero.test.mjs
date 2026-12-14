import test from 'node:test';
import assert from 'node:assert/strict';
import {mountCinematicHero,renderCinematicHero,heroImageSources,heroSlides} from '../public/cinematic-hero.mjs';
import {createTranslator,localizeContent} from '../public/i18n/core.mjs';
const settings={heroTitle:'Eine Frage des Charakters.',heroText:'Manche Dinge bleiben.',tagline:'Uhren & andere Obsessionen',heroImage:{url:'/media/original',alt:'Die Uhr <Original>'}};
test('hero renders accessible, eager original and a real preview-aware boutique link without JS',()=>{
 const html=renderCinematicHero(settings,{preview:true});
 assert.match(html,/href="\/\?preview=1#uhren"/);assert.match(html,/fetchpriority="high"/);
 assert.match(html,/loading="eager"/);assert.match(html,/aria-label="Ausgewählte Zeitmesser"/);
 assert.match(html,/Die Uhr &lt;Original&gt;/);assert.equal((html.match(/<h1 /g)||[]).length,1);
 assert.match(html,/src="\/media\/original"/);assert.doesNotMatch(html,/srcset=/);
});
test('responsive variants only use the original supported image host and retain its photo identity',()=>{
 const sources=heroImageSources({url:'https://images.unsplash.com/photo-existing?auto=format&fit=crop&w=1400&q=85'});
 assert.match(sources.srcset,/640w/);assert.match(sources.srcset,/2400w/);
 for(const variant of sources.srcset.split(', ')){const u=new URL(variant.split(' ')[0]);assert.equal(u.pathname,'/photo-existing');assert.equal(u.searchParams.get('q'),'85')}
 assert.deepEqual(heroImageSources({url:'/media/id'}),{src:'/media/id',srcset:''});
 assert.equal(heroImageSources({url:'https://example.org/image.jpg'}).srcset,'');
});
test('missing photography has an intentional text-only layout, no fake replacement',()=>{
 const html=renderCinematicHero({...settings,heroImage:null});assert.match(html,/cinematic-no-image/);assert.doesNotMatch(html,/<img/);assert.match(html,/href="\/#uhren"/);
});
test('localized editorial copy remains compatible with the existing translator',()=>{
 const content=localizeContent({settings,watches:[],articles:[],objects:[]},createTranslator());
 const html=renderCinematicHero(content.settings);assert.doesNotMatch(html,/Eine Frage des Charakters/);assert.match(html,/<h1 id="hero-title">/);
});
test('editorial text is escaped instead of interpreted as markup',()=>{
 const html=renderCinematicHero({...settings,pageCopy:{heroSlide1Title:'<script>alert(1)</script>'}});assert.doesNotMatch(html,/<script>/);assert.match(html,/&lt;script&gt;/);
});

const watch=(id,url,extra={})=>({id,title:'Uhr '+id,subtitle:'Text '+id,published:true,status:'available',images:[{url,alt:'Foto '+id}],...extra});
test('hero uses up to three distinct originals, excludes sold/private products and removes old headline',()=>{
 const watches=[watch('same','/media/original'),watch('sold','/media/sold',{status:'sold'}),watch('draft','/media/draft',{published:false}),watch('a','/media/a'),watch('b','/media/b'),watch('c','/media/c')];
 const slides=heroSlides(settings,watches);assert.equal(slides.length,3);assert.deepEqual(slides.map(s=>s.image.url),['/media/original','/media/a','/media/b']);
 const html=renderCinematicHero(settings,{watches,preview:true});assert.doesNotMatch(html,/Eine Frage des Charakters/);assert.match(html,/href="\/uhren\/a\?preview=1"/);assert.equal((html.match(/data-hero-to=/g)||[]).length,3);assert.equal((html.match(/inert aria-hidden="true"/g)||[]).length,2);assert.equal((html.match(/loading="eager"/g)||[]).length,1);assert.match(html,/data-src="\/media\/a"/);
});
test('individual slide text is editable and English controls and links are consistent',()=>{
 const html=renderCinematicHero({...settings,pageCopy:{heroSlide2Title:'Individueller Titel',heroSlide2Text:'Eigener Kurztext'}},{watches:[watch('a','/media/a')],language:'en'});
 assert.match(html,/Individueller Titel/);assert.match(html,/Eigener Kurztext/);assert.match(html,/data-next-label="Next image"/);assert.match(html,/aria-label="Image 2"/);assert.match(html,/href="\/uhren\/a\?lang=en"/);
});

test('hero image overrides keep their slot and text, without changing original product images',()=>{
 const watches=[watch('a','/media/a'),watch('b','/media/b')],before=JSON.stringify(watches);
 const s={...settings,heroImages:[null,{url:'/media/custom',alt:'Eigenes Motiv'},null],pageCopy:{heroSlide2Title:'Eigenes Thema'}};
 const slides=heroSlides(s,watches);assert.equal(slides[1].image.url,'/media/custom');assert.equal(slides[1].title,'Eigenes Thema');assert.equal(slides[2].image.url,'/media/b');assert.equal(JSON.stringify(watches),before);
 const restored=heroSlides({...s,heroImages:[null,null,null]},watches);assert.equal(restored[1].image.url,'/media/a');
 const sparse=heroSlides({...settings,heroImage:null,heroImages:[null,null,{url:'/media/third',alt:'Drittes Motiv'}]},[]);assert.equal(sparse.at(-1).slot,2);
});

test('mobile focus is independent, bounded and rendered per hero slot',async()=>{
 const {heroMobileFocus,renderCinematicHero}=await import('../public/cinematic-hero.mjs');
 assert.equal(heroMobileFocus({},0,{position:'center'}),100);
 assert.equal(heroMobileFocus({},1,{position:'center'}),50);
 assert.equal(heroMobileFocus({heroMobileFocus:[72]},0,{position:'left'}),72);
 assert.equal(heroMobileFocus({heroMobileFocus:[200]},0,{}),100);
 const settings={heroImages:[{url:'/media/demo',alt:'Watch',position:'left'}],heroMobileFocus:[72]};
 const before=JSON.stringify(settings);
 const html=renderCinematicHero(settings);
 assert.ok(html.includes('--hero-mobile-focus:72%'));
 assert.ok(html.includes('object-position:0% 50%'));
 assert.equal(JSON.stringify(settings),before);
});

test('manual hero has one line per image and no playback or arrow controls',()=>{
 const html=renderCinematicHero(settings,{watches:[watch('a','/a'),watch('b','/b')]});
 assert.equal((html.match(/data-hero-to=/g)||[]).length,3);
 assert.equal((html.match(/aria-current="true"/g)||[]).length,1);
 assert.match(html,/data-next-label="Nächstes Bild"/);
 assert.doesNotMatch(html,/data-play|data-pause|data-prev|data-next |Diashow/);
 assert.doesNotMatch(renderCinematicHero(settings),/hero-controls/);
});

test('direct selection, current-line advance, wrap, focus, touch and cleanup',()=>{
 const buttons=[0,1,2].map(i=>{
  const attrs={'aria-label':'Bild '+(i+1)};
  return Object.assign(new EventTarget(),{getAttribute:k=>attrs[k],setAttribute:(k,v)=>attrs[k]=v,focus(){this.focused=true}});
 });
 const slides=buttons.map((_,i)=>({querySelectorAll:()=>[],querySelector:()=>({textContent:'Uhr '+i}),setAttribute(){},classList:{toggle(){}}}));
 const status={},controls={dataset:{nextLabel:'Nächstes Bild'},hidden:true,querySelectorAll:()=>buttons,querySelector:()=>status};
 const root=Object.assign(new EventTarget(),{querySelectorAll:s=>s==='img'?[]:slides,querySelector:()=>controls,closest:()=>null});
 const dispose=mountCinematicHero(root);
 const current=()=>buttons.findIndex(b=>b.getAttribute('aria-current')==='true');
 const tap=i=>buttons[i].dispatchEvent(new Event('click'));
 const touch=(type,x,y)=>root.dispatchEvent(Object.assign(new Event(type),{pointerType:'touch',pointerId:1,isPrimary:true,clientX:x,clientY:y}));
 assert.equal(controls.hidden,false);assert.equal(current(),0);
 tap(2);assert.equal(current(),2);assert.equal(slides[2].inert,false);assert.equal(slides[0].inert,true);
 assert.match(buttons[2].getAttribute('aria-label'),/Nächstes Bild/);
 tap(2);assert.equal(current(),0);tap(0);assert.equal(current(),1);
 buttons[1].dispatchEvent(Object.assign(new Event('keydown'),{key:'ArrowLeft'}));
 assert.equal(current(),0);assert(buttons[0].focused);
 touch('pointerdown',100,20);touch('pointerup',10,25);assert.equal(current(),1);
 assert.match(status.textContent,/Bild 2 .*Uhr 1/);
 touch('pointerdown',100,20);touch('pointerup',10,180);assert.equal(current(),1);
 touch('pointerdown',10,25);touch('pointerup',100,20);assert.equal(current(),0);
 dispose();tap(2);assert.equal(current(),0);
});
