import test from 'node:test';
import assert from 'node:assert/strict';
import {bindCardGestures} from '../public/collection.mjs';
import {productAlt} from '../public/editorial-badges.mjs';

function gesture(count=5){
 const a={},moves=[];
 bindCardGestures(a,count,d=>moves.push(d));
 const point=(clientX,clientY,pointerId=1)=>({pointerId,clientX,clientY,button:0,isPrimary:true});
 function allowed(detail=1){let open=true;a.onclick({detail,preventDefault(){open=false}});return open}
 return {moves,allowed,press:()=>a.onpointerdown(point(50,50)),release:(x,y)=>a.onpointerup(point(x,y)),cancel:()=>a.onpointercancel()};
}
test('swiping does not follow a card link and an immediate new tap works',()=>{
 for(const end of [0,100]){
  const g=gesture();g.press();g.release(end,50);
  assert.deepEqual(g.moves,[end? -1:1]);assert.equal(g.allowed(),false);
  g.press();g.release(end,50);g.press();g.release(49,51);assert.equal(g.allowed(),true);
 }
});
test('small finger motion still activates, vertical scroll and cancelled gestures never navigate',()=>{
 const g=gesture();g.press();g.release(60,55);assert(g.allowed());
 g.press();g.release(52,0);assert(!g.allowed());
 g.press();g.cancel();assert(!g.allowed());assert.deepEqual(g.moves,[]);
});
test('keyboard activation remains independent of cancelled pointer events',()=>{
 const g=gesture(1);g.press();g.cancel();assert(g.allowed(0));assert.deepEqual(g.moves,[]);
});
test('gallery uses descriptive text instead of raw camera filenames while preserving custom labels',()=>{
 const watch={reference:'A1739102/BA78',brand:'Breitling',model:'Superocean 44'};
 assert.match(productAlt(watch,{alt:'DSC00022'},0,'de'),/Zifferblatt/);
 assert.match(productAlt(watch,{alt:'DSC00022'},0,'en'),/dial/);
 assert.equal(productAlt(watch,{alt:'Spezielle Ansicht'},0,'de'),'Spezielle Ansicht');
});
