import test from 'node:test';import assert from 'node:assert/strict';
import {inquiryProduct,inquiryType} from '../public/inquiry-context.mjs';
import {draftKey,readDraft,writeDraft,DRAFT_TTL} from '../public/inquiry-draft.mjs';
test('canonical context ignores unpublished and unknown products, preserving actual sold/demo status',()=>{
 const list=[{id:'a',brand:'Omega',model:'Seamaster',reference:'123',status:'sold',price:'3000',demo:true},{id:'b',published:false}];
 assert.equal(inquiryProduct(list,'missing'),null);assert.equal(inquiryProduct(list,'b'),null);const p=inquiryProduct(list,'a');assert.equal(p.status,'Verkauft');assert.equal(p.name,'Omega Seamaster');assert.match(p.price,/€/);assert.equal(p.demo,true);assert.equal(inquiryType('sell',p),'buy');assert.equal(inquiryType('sell',null),'sell');
});
test('tab draft survives reload/language-independent keys, separates products, expires and tolerates blocked storage',()=>{
 const rows=new Map(),storage={getItem:k=>rows.get(k),setItem:(k,v)=>rows.set(k,v),removeItem:k=>rows.delete(k)};
 const key=draftKey('omega'),value={type:'buy',modes:{buy:{message:'Meine Frage'},sell:{watch:'Eigene Uhr'}},contacts:{name:'Test'},photoCount:2};
 assert.equal(writeDraft(storage,key,value,100),true);assert.equal(readDraft(storage,key,101).modes.buy.message,'Meine Frage');assert.equal(readDraft(storage,draftKey('iwc'),101),null);assert.notEqual(draftKey('omega',true),key);assert.equal(readDraft(storage,key,100+DRAFT_TTL+1),null);assert.equal(rows.has(key),false);
 const blocked={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};assert.equal(writeDraft(blocked,key,value),false);assert.equal(readDraft(blocked,key),null);
});
