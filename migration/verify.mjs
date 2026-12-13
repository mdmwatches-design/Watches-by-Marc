import {createRequire} from 'node:module';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {Miniflare}=require(require.resolve('miniflare',{paths:[path.dirname(require.resolve('wrangler/package.json'))]}));
const root=path.resolve('dist/server');const files=readdirSync(root,{recursive:true}).filter(x=>/\.m?js$/.test(x));const modules=['index.js',...files.filter(x=>x!=='index.js')].map(x=>({type:'ESModule',path:path.join(root,x)}));
import {prepare,release,media,digest} from './restore.mjs';
const sql=prepare();
const json=f=>JSON.parse(readFileSync(f,'utf8'));
const original=json('docs/original/sha256.json');
for(const [file,sha] of Object.entries(original)) assert.equal(digest(readFileSync(file)),sha,file);
for(const r of json('resources/sources.json')) assert.equal(digest(readFileSync('resources/'+r.file)),r.sha256,r.file);
console.log('Originaldateien und Ressourcen geprüft',Object.keys(original).length);
const local=process.argv.includes('--local');
const cfg=json('dist/server/wrangler.json');
const mf=new Miniflare({modules,modulesRoot:root,modulesRules:[{type:'ESModule',include:['**/*.js','**/*.mjs'],fallthrough:true}],
 compatibilityDate:cfg.compatibility_date,compatibilityFlags:cfg.compatibility_flags,cf:false,
 ...(local ? {d1Databases:{DB:cfg.d1_databases[0].database_id},r2Buckets:{BUCKET:cfg.r2_buckets[0].bucket_name},
 d1Persist:path.resolve('.wrangler/state/v3/d1'),r2Persist:path.resolve('.wrangler/state/v3/r2')} : {d1Databases:['DB'],r2Buckets:['BUCKET']})});
try {
 if(!local){
   const db=await mf.getD1Database('DB'),bucket=await mf.getR2Bucket('BUCKET');
   for (const statement of sql) await db.prepare(statement).run();
   for(const m of media) await bucket.put(m.id,readFileSync('snapshot/'+m.file),{httpMetadata:{contentType:m.type}});
 }
 const get=route=>mf.dispatchFetch(release.origin+route,{redirect:'manual'});
 for(const [route,sha] of Object.entries(release.html)){
   const r=await get(route);
   assert.equal(r.status,200,route);
   const html=await r.text();
   assert.equal(digest(html),sha,route);
   const en=await get(route+'?lang=en');
   assert.equal(en.status,200,route);
   assert.equal(en.headers.get('content-language'),'en');
   assert.match(await en.text(),/<html lang="en">/);
 }
 console.log('HTML stimmt mit Live-Referenzen überein. Englische Routen erreichbar.',Object.keys(release.html).length);
 for(const m of media){
   const r=await get('/media/'+m.id);
   assert.equal(r.status,200,m.file);
   assert.equal(r.headers.get('content-type'),m.type);
   assert.equal(digest(Buffer.from(await r.arrayBuffer())),m.sha256,m.file);
 }
 assert.equal((await get('/boutique')).status,307);
 assert.equal((await get('/api/admin/content')).status,403);
 assert.equal((await get('/?preview=1')).status,403);
 console.log('Medien, Weiterleitung und anonymer Zugriff geprüft.',media.length);
} finally {await mf.dispose()}
