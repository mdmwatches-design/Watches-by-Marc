import {inquiryProduct} from '../public/inquiry-context.mjs';
import {validatePhotoPayload} from '../public/inquiry-photos.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFileSync} from 'node:fs';
import {inquirySchema,inquiryEmail} from '../lib/inquiries/model.ts';
let source=readFileSync(new URL('../app/api/inquiries/route.ts',import.meta.url),'utf8').replace(/^import .*;$/gm,'');
source='const {env,database,json,readState,sameOrigin,inquirySchema,inquiryEmail,validatePhotoPayload,inquiryProduct}=globalThis.__inquiryTest;\n'+source;
const env={},state={live:{settings:{inquiryEmail:'owner@example.com'}}};let count=0,calls=0,payload,providerStatus=200;
globalThis.__inquiryTest={inquiryProduct,env,validatePhotoPayload,inquirySchema,inquiryEmail,database:()=>({prepare:()=>({bind(){return this},run:async()=>({}),first:async()=>({count:++count})})}),json:(data,status=200)=>Response.json(data,{status}),readState:async()=>state,sameOrigin:req=>req.headers.get('origin')==='https://example.test'};
const {POST,GET}=await import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
const body={id:'abcde123-0000-4000-a000-123456789012',type:'buy',name:'Test Person',email:'buyer@example.com',watch:'Omega',message:'Bitte weitere Angaben.',consent:true};
const request=(value=body,origin='https://example.test')=>new Request('https://example.test/api/inquiries',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(value)});
test('API checks configuration, origin, validation, limits and confirmed provider response',async()=>{
 const oldFetch=globalThis.fetch;globalThis.fetch=async(url,options)=>{calls++;assert.equal(url,'https://api.resend.com/emails');payload=JSON.parse(options.body);assert.equal(options.headers['Idempotency-Key'],'mdm-inquiry-'+body.id);return Response.json(providerStatus===200?{id:'mock-delivery'}:{error:'failed'},{status:providerStatus})};
 try{
 assert.equal((await GET()).status,200);assert.equal((await (await GET()).json()).ready,false);
 assert.equal((await POST(request())).status,503);assert.equal(calls,0);
 env.RESEND_API_KEY='test-only';env.INQUIRY_FROM_EMAIL='sender@example.com';
 assert.equal((await POST(request(body,'https://other.test'))).status,403);
 assert.equal((await POST(request({...body,email:'bad'}))).status,400);
 assert.equal((await POST(request({...body,website:'spam'}))).status,400);assert.equal(calls,0);
 assert.equal((await POST(request())).status,200);assert.deepEqual(payload.to,['owner@example.com']);assert.equal(payload.reply_to,'buyer@example.com');
 const photo={name:'original.png',type:'image/png',content:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9ZlSAAAAAASUVORK5CYII='};
 assert.equal((await POST(request({...body,type:'sell',condition:'Gut',photos:[photo]}))).status,200);assert.equal(payload.attachments.length,1);assert.equal(payload.attachments[0].content,photo.content);assert.equal(payload.attachments[0].filename,'1-original.png');
 assert.equal((await POST(request({...body,photos:[photo]}))).status,400);
 assert.equal((await POST(request({...body,type:'sell',condition:'Gut',photos:[{...photo,content:btoa('not an image')}]}))).status,400);
 state.live.watches=[{id:'real-watch',brand:'Omega',model:'Seamaster',reference:'REF-123',status:'reserved',price:'3000',published:true}];
 assert.equal((await POST(request({...body,productId:'real-watch',watch:'Manipulierter Name',reference:'FAKE'}))).status,200);
 assert.match(payload.subject,/Omega Seamaster/);assert.match(payload.text,/Referenz \(Bestand\):\nREF-123/);assert.match(payload.text,/Manipulierter Name/);assert.match(payload.text,/Reserviert/);
 assert.equal((await POST(request({...body,productId:'deleted-watch'}))).status,200);assert.match(payload.text,/Nicht mehr vorhanden/);
 providerStatus=500;assert.equal((await POST(request())).status,502);
 count=5;assert.equal((await POST(request())).status,429);assert.equal(calls,5);
 }finally{globalThis.fetch=oldFetch;delete globalThis.__inquiryTest}
});
