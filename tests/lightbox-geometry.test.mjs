import test from 'node:test';
import assert from 'node:assert/strict';
import {zoomSize,panOffset,zoomFocus} from '../public/lightbox-geometry.mjs';
test('zoom is two times the fitted photo independent of camera resolution',()=>{
 assert.deepEqual(zoomSize(6000,4000,900,600),{width:1800,height:1200});
 assert.deepEqual(zoomSize(600,400,900,600),{width:1800,height:1200});
});
test('portrait, panorama and mobile zoom preserve proportions',()=>{
 assert.deepEqual(zoomSize(4000,6000,900,600),{width:800,height:1200});
 assert.deepEqual(zoomSize(6000,2000,900,600),{width:1800,height:600});
 assert.deepEqual(zoomSize(4000,3000,360,270),{width:720,height:540});
 assert.equal(zoomSize(0,3000,360,270),null);
});
test('panning reaches all edges and clamps outside the viewport',()=>{
 assert.equal(panOffset(50,100,500,900),0);
 assert.equal(panOffset(350,100,500,900),450);
 assert.equal(panOffset(900,100,500,900),900);
 assert.equal(panOffset(350,100,500,-20),0);
});

test('click zoom keeps the selected detail under the pointer',()=>{
 assert.deepEqual(zoomFocus(6000,4000,900,600,225,150),{left:225,top:150});
 assert.deepEqual(zoomFocus(4000,6000,900,600,300,400),{left:0,top:400});
 assert.equal(zoomFocus(4000,6000,900,600,100,300),null);
 assert.deepEqual(zoomFocus(6000,4000,900,600),{left:450,top:300});
});
