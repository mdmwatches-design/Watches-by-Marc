// Disposable worker only. Never use a persisted target for this snapshot regression.
import {createRequire} from 'node:module';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {prepare,release,media,digest} from '../migration/restore.mjs';
const require=createRequire(import.meta.url);
const {Miniflare}=require(require.resolve('miniflare',{paths:[path.dirname(require.resolve('wrangler/package.json'))]}));
const root=path.resolve('dist/server');
const files=readdirSync(root,{recursive:true}).filter(x=>/\.m?js$/.test(x)&&x!=='index.js');
const modules=['index.js',...files].map(x=>({type:'ESModule',path:path.join(root,x)}));
const json=f=>JSON.parse(readFileSync(f,'utf8'));
const cfg=json('dist/server/wrangler.json');
const mf=new Miniflare({modules,modulesRoot:root,modulesRules:[{type:'ESModule',include:['**/*.js','**/*.mjs'],fallthrough:true}],
 compatibilityDate:cfg.compatibility_date,compatibilityFlags:cfg.compatibility_flags,cf:false,
 d1Databases:['DB'],r2Buckets:['BUCKET']});
try {
 const db=await mf.getD1Database('DB'),bucket=await mf.getR2Bucket('BUCKET');
 for(const statement of prepare())await db.prepare(statement).run();
 for(const m of media)await bucket.put(m.id,readFileSync('snapshot/'+m.file),{httpMetadata:{contentType:m.type}});
 for(const item of json('resources/sources.json'))assert.equal(digest(readFileSync('resources/'+item.file)),item.sha256);
 const get=route=>mf.dispatchFetch('https://preview.test'+route,{redirect:'manual'});
 const watches=json('snapshot/live.json').watches;
 const routes=[...Object.keys(release.html),...watches.map(w=>'/boutique/'+encodeURIComponent(w.slug||w.id))];
 for(const lang of ['de','en'])for(const route of routes){
  const r=await get(route+'?lang='+lang);
  assert.equal(r.status,200,route);
  assert.equal(r.headers.get('content-language'),lang);
  const html=await r.text();
  assert.ok(html.includes('<html lang="'+lang+'">'));
  const sheets=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(sheets.includes('/catalog-responsive.css'));
  assert.ok(sheets.indexOf('/catalog-responsive.css')<sheets.indexOf('/editorial-folio.css'));
  assert.ok(sheets.indexOf('/editorial-folio.css')<sheets.indexOf('/responsive-shell.css'));
  if(route==='/'){
   const data=JSON.parse(html.match(/<script id="site-data" type="application\/json">(.*?)<\/script>/s)[1]);
   for(const w of watches){
    const row=data.content.watches.find(row=>row.id===w.id);
    assert.equal(row.reference,w.reference);
    assert.deepEqual(row.images.map(p=>[p.url,p.framing]),w.images.map(p=>[p.url,p.framing]));
   }
  }
 }
 for(const m of media){
  const r=await get('/media/'+m.id);
  assert.equal(r.status,200,m.file);
  assert.equal(digest(Buffer.from(await r.arrayBuffer())),m.sha256,m.file);
 }
 const redirect=await get('/boutique?lang=en&view=list&sort=brand&saved=1');
 assert.equal(redirect.status,307);
 const dest=new URL(redirect.headers.get('location'),'https://preview.test');
 for(const [key,value] of Object.entries({lang:'en',view:'list',sort:'brand',saved:'1'}))assert.equal(dest.searchParams.get(key),value);
 assert.equal(dest.hash,'#uhren');
 assert.equal((await get('/api/admin/content')).status,403);
 assert.equal((await get('/?preview=1')).status,403);
 console.log('PASS',routes.length,'routes per language, DE/EN,',media.length,'media, framing, original resources, cascade, redirect and access checks');
} finally {await mf.dispose()}
