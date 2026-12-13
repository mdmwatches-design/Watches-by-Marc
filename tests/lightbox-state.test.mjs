import test from 'node:test';
import assert from 'node:assert/strict';
import {observeGalleryIndex,relativePan} from '../public/lightbox-state.mjs';
test('delayed settle and resize notifications retain zoom; real photo changes reset it',()=>{
 let deliver,disconnected=false,zoomed=true,resets=0;
 class Observer {constructor(callback){deliver=callback}observe(){}disconnect(){disconnected=true}}
 const gallery={dataset:{index:'2'}};
 const cleanup=observeGalleryIndex(gallery,()=>{zoomed=false;resets++},Observer);
 // pointerup -> image click zooms -> gallery settles after 160ms with same index.
 deliver();gallery.dataset.index='2';deliver();assert.equal(zoomed,true);assert.equal(resets,0);
 gallery.dataset.index='3';deliver();assert.equal(zoomed,false);assert.equal(resets,1);
 zoomed=true;deliver();assert.equal(zoomed,true);assert.equal(resets,1);
 cleanup();assert.equal(disconnected,true);
});
test('resize preserves panning fraction and handles an image with no overflow',()=>{
 assert.equal(relativePan(300,600),.5);assert.equal(relativePan(150,600),.25);
 assert.equal(relativePan(700,600),1);assert.equal(relativePan(-30,600),0);assert.equal(relativePan(0,0),.5);
});
