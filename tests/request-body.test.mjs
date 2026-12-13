import test from 'node:test';
import assert from 'node:assert/strict';
import {readLimitedText,BodyTooLarge} from '../lib/cms/request-body.ts';
const request=body=>new Request('https://example.test',{method:'POST',body,duplex:'half'});
test('CMS body limit counts UTF-8 bytes and accepts exact boundary',async()=>{
 assert.equal(await readLimitedText(request('ä'),2),'ä');
 await assert.rejects(readLimitedText(request('ä'),1),BodyTooLarge);
});
test('CMS rejects declared oversized body before reading',async()=>{
 const r=request('x');r.headers.set('content-length','100');
 await assert.rejects(readLimitedText(r,10),BodyTooLarge);assert.equal(r.bodyUsed,false);
});
test('CMS cancels oversized chunked uploads and releases lock',async()=>{
 let cancelled=false;
 const stream=new ReadableStream({pull(c){c.enqueue(new Uint8Array(8))},cancel(){cancelled=true}});
 const r=request(stream);await assert.rejects(readLimitedText(r,10),BodyTooLarge);
 assert.equal(cancelled,true);assert.equal(r.body.locked,false);
});
test('CMS decoder preserves characters split across chunks',async()=>{
 const bytes=new TextEncoder().encode('€');let i=0;
 const r=request(new ReadableStream({pull(c){if(i<bytes.length)c.enqueue(bytes.slice(i,++i));else c.close()}}));
 assert.equal(await readLimitedText(r,3),'€');
});
