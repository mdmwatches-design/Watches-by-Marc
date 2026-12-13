import { pathToFileURL } from 'node:url';
// Initialisierung einer leeren lokalen Umgebung. Keine Cloud-Schreiboperationen.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const read = f => JSON.parse(readFileSync(f, 'utf8'));
export const release = read('snapshot/release.json');
export const media = read('snapshot/media.json');
export const digest = b => createHash('sha256').update(b).digest('hex');
const sqlString = s => "'" + String(s).replaceAll("'", "''") + "'";
export function prepare() {
  const raw = readFileSync('snapshot/live.json');
  assert.equal(digest(raw),release.liveSha256,'CMS-Prüfsumme');
  const live = JSON.stringify(JSON.parse(raw));
  const links = new Set([...live.matchAll(/\/media\/([0-9a-f-]+)/g)].map(m=>m[1]));
  assert.deepEqual(links, new Set(media.map(m=>m.id)));
  const sql = readFileSync('drizzle/0000_tough_synch.sql','utf8').split('--> statement-breakpoint').map(s=>s.trim()).filter(Boolean);
  for (const m of media) {
    assert.match(m.id,/^[a-f0-9-]{36}$/);
    assert.match(m.file,/^media\/[a-f0-9-]{36}\.(jpg|png|webp)$/);
    const data = readFileSync('snapshot/'+m.file);
    assert.equal(digest(data), m.sha256, m.file);
    assert.equal(data.length,m.size);
    const values=[m.id,m.name,m.type,m.size,'import-v104',m.created_at].map(sqlString);
    sql.push('INSERT INTO cms_media (id,name,type,size,owner_id,created_at) VALUES ('+values.join(',')+');');
  }
  // Ohne privaten Entwurf beginnen beide Spalten mit dem veröffentlichten Inhalt.
  const row=[1,live,live,release.revision,release.updatedAt,release.publishedAt].map(sqlString);
  sql.push('INSERT INTO cms_content (id,draft,live,revision,updated_at,published_at) VALUES ('+row.join(',')+');');
  return sql;
}
function cli(args) {
  execFileSync(process.execPath,['--import','./scripts/sites-env.mjs','node_modules/wrangler/bin/wrangler.js',
    ...args,'--config','dist/server/wrangler.json','--local','--persist-to','.wrangler/state'],{stdio:'inherit'});
}
if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sql=prepare();
  if(!['--sql','--local'].includes(process.argv[2])) throw Error('Bitte --sql oder --local angeben.');
  const file='.wrangler/import-v104.sql';
  mkdirSync('.wrangler',{recursive:true});
  if(process.argv[2]==='--local') {
    assert(existsSync('dist/server/wrangler.json'),'Zuerst pnpm build ausführen');
    assert(!existsSync('.wrangler/state/v3/d1') && !existsSync('.wrangler/state/v3/r2'),
      'Lokale Daten vorhanden. Für den Erstimport eine frische Arbeitskopie verwenden.');
  }
  writeFileSync(file,sql.join('\n')+'\n',{mode:0o600});
  if(process.argv[2]==='--sql') console.log(file);
  else {
    cli(['d1','execute','DB','--file',file]);
    for (const m of media) cli(['r2','object','put','site-creator-r2/'+m.id,'--file','snapshot/'+m.file,'--content-type',m.type]);
    console.log('Lokaler Erstimport abgeschlossen.');
  }
}
