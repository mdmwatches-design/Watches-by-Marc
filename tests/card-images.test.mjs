import test from 'node:test';
import assert from 'node:assert/strict';
import {cardImageSources,cardImageAttributes} from '../public/card-images.mjs';
test('Supported photo host gets responsive widths without rewriting the stored master',()=>{
 const master='https://images.unsplash.com/photo-example?w=1800&fit=max';
 const data=cardImageSources(master);assert.match(data.srcset,/w=320/);assert.match(data.srcset,/w=1200/);assert.match(data.srcset,/auto=format/);assert.match(data.srcset,/fit=max/);assert.equal(master,'https://images.unsplash.com/photo-example?w=1800&fit=max');
});
test('R2 photos and unsupported or cropped image URLs retain their original path',()=>{
 for(const src of ['/media/abc','https://other.test/p.jpg','https://images.unsplash.com/p?w=100&h=200','http://images.unsplash.com/p'])assert.equal(cardImageSources(src),null);
 assert.equal(cardImageAttributes('/media/abc',s=>s),'');
});
test('Responsive HTML escapes URL attributes',()=>{
 const attrs=cardImageAttributes('https://images.unsplash.com/p?w=1800',s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;'));
 assert.match(attrs,/srcset=/);assert.match(attrs,/&amp;/);assert.match(attrs,/sizes=/);
});

test('Product cards always fill their square while preserving the original and selected position',async()=>{
 const {cardPhotoFrame}=await import('../public/card-images.mjs');
 const omega={src:'/media/b96847f8-2fdc-4b4c-a0dd-30f927e4caf3',fit:'contain',position:'center'};
 const original=structuredClone(omega);assert.deepEqual(cardPhotoFrame(omega),{fit:'cover',position:'50% 50%',scale:1});assert.deepEqual(omega,original);
 assert.equal(cardPhotoFrame({src:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900'}).scale,1);
 assert.deepEqual(cardPhotoFrame({src:'/media/new-photo',fit:'contain',position:'top'}),{fit:'cover',position:'50% 0%',scale:1});
 assert.deepEqual(cardPhotoFrame({...omega,fit:'cover',position:'left'}),{fit:'cover',position:'0% 50%',scale:1});
});
