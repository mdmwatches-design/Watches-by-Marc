import test from 'node:test';
import assert from 'node:assert/strict';
import {slidePosition,nearestSlide} from '../public/gallery-position.mjs';
test('fractional layouts do not accumulate rounded clientWidth error',()=>{
 for(const width of [279.328125,333.671875,367.5,512.3125]){
  for(let i=0;i<50;i++){
   assert.equal(slidePosition(i,width),i*width);
   for(const error of [-.5,0,.5])assert.equal(nearestSlide(slidePosition(i,width)+error,width,50),i);
  }
 }
});
test('elastic overscroll is clamped and empty or hidden galleries are safe',()=>{
 assert.equal(nearestSlide(-80,333.5,7),0);
 assert.equal(nearestSlide(3000,333.5,7),6);
 assert.equal(nearestSlide(0,0,7),0);
 assert.equal(nearestSlide(0,300,0),0);
});
test('adjacent slides stay visible until the swipe actually reaches a snap point',async()=>{
 const {atSlideRest}=await import('../public/gallery-position.mjs');
 for(const width of [279.328125,333.671875,367.5,512.3125]){
  for(let i=0;i<7;i++){assert.equal(atSlideRest(i*width,width,i),true);assert.equal(atSlideRest(i*width+.4,width,i),true);assert.equal(atSlideRest(i*width+width/3,width,i),false);assert.equal(atSlideRest(i*width-10,width,i),false)}
 }
 assert.equal(atSlideRest(0,0,0),false);
});
