import test from 'node:test';
import assert from 'node:assert/strict';
import {inquirySchema,inquiryEmail} from '../lib/inquiries/model.ts';
import {renderInquiries} from '../public/inquiries-template.mjs';
const base={id:'abcde123-0000-4000-a000-123456789012',type:'buy',name:'Test Person',email:'test@example.com',watch:'Omega Seamaster',message:'Bitte weitere Informationen.',consent:true};
test('valid purchase and sale with all provided details in email',()=>{const p=inquirySchema.parse(base);assert.equal(inquiryEmail(p).reply_to,base.email);assert.match(inquiryEmail(p).text,/Omega Seamaster/);const sale=inquirySchema.parse({...base,type:'sell',condition:'Gut',scope:'Box & Papiere',price:'3000,50',year:'2000',phone:'+49 123',reference:'123'});for(const value of ['Box & Papiere','3000,50 EUR','2000','+49 123','123','Gut'])assert.ok(inquiryEmail(sale).text.includes(value));});
test('reject missing consent, bad email, invalid price and missing sale condition',()=>{for(const edit of [{consent:false},{email:'invalid'},{name:''},{message:'short'},{type:'sell'},{price:'3.000 €'},{watch:'x\nBcc: other@example.com'}])assert.equal(inquirySchema.safeParse({...base,...edit}).success,false)});
test('form escapes prefilled content and does not reveal recipient',()=>{const html=renderInquiries({settings:{inquiryEmail:'private@example.com'},watches:[{id:'omega',brand:'Omega',model:'<script>alert(1)</script>',reference:'123'}]},false,'omega');assert.ok(!html.includes('<script>'));assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('private@example.com'));assert.ok(html.includes('value="buy" checked'));assert.ok(html.includes('value="sell"'));assert.ok(html.includes('type="submit" disabled'));});
test('no fabricated success or submission in preview',()=>assert.match(renderInquiries({settings:{},watches:[]},true),/keine Anfragen versendet/));

test('direct product enquiry keeps ID, factual context and missing-product fallback',()=>{
 const content={settings:{},watches:[{id:'omega',brand:'Omega',model:'Seamaster',reference:'123',status:'reserved',price:'3000',published:true}]};
 const html=renderInquiries(content,false,'omega','sell');assert.match(html,/name="productId" value="omega"/);assert.match(html,/value="buy" checked/);assert.match(html,/Ausgewählte Uhr/);assert.match(html,/Reserviert/);
 const missing=renderInquiries(content,false,'removed');assert.match(missing,/allgemeine Anfrage/);assert.match(missing,/name="productId" value=""/);
 assert.match(renderInquiries(content,false,'','sell'),/value="sell" checked/);
});
test('selected watch permits optional message; general enquiries require meaningful context',()=>{
 assert.equal(inquirySchema.safeParse({...base,productId:'omega',message:''}).success,true);
 assert.equal(inquirySchema.safeParse({...base,watch:'',message:'Eine allgemeine Frage.'}).success,true);
 assert.equal(inquirySchema.safeParse({...base,watch:'',message:''}).success,false);
});
