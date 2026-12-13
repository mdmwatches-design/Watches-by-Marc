import test from 'node:test';
import assert from 'node:assert/strict';
import {folioMetrics,folioStory} from '../public/folio-layout.mjs';
test('folio layout fits real container widths without overflow',()=>{
 for(const context of ['catalog','arrivals'])for(const width of [288,327,328,358,398,619,620,700,899,900,1100,1319,1320,1600]){
  const m=folioMetrics(width,context);
  assert.ok(m.base>0&&m.base<=width);
  assert.ok(m.expanded<=width);
  if(m.side)assert.ok(m.columns>=2&&m.base>=240);
  if(context==='catalog')assert.ok(Math.abs(m.base*m.columns+m.gap*(m.columns-1)-width)<.001);
 }
});
test('narrow catalog uses readable single cards; carousel keeps a swipe hint',()=>{
 assert.equal(folioMetrics(320).columns,1);
 assert.equal(folioMetrics(358).columns,1);
 assert.equal(folioMetrics(358).side,false);
 assert.equal(folioMetrics(700).side,true);
 assert.equal(folioMetrics(358,'arrivals').base,358*.88);
});
test('stories use complete existing content, never placeholder opinions',()=>{
 const long='Original story. '.repeat(300);
 const input={text:long,editorialTeaser:'Short teaser'};
 assert.equal(folioStory(input).text,long.trim());
 assert.equal(input.text,long);
 assert.equal(folioStory({editorialTitle:'A title is not a story'}).available,false);
 assert.equal(folioStory({text:'   '}).available,false);
 assert.equal(folioStory({text:' ',editorialTeaser:'Existing teaser'}).available,true);
 assert.equal(folioStory({editorialTeaser:'Existing teaser'}).available,true);
 assert.equal(folioStory({articleUrl:'https://example.org/story',articleVerified:false}).available,false);
 assert.equal(folioStory({articleUrl:'https://example.org/story',articleVerified:true}).available,true);
});
