import {withCollection} from './collection';
import {normalizeBrand} from '../../public/brand-migration.mjs';
import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../app/chatgpt-auth';
import {seed} from './seed';
import {normalizePublication} from './publication';
import {normalizeChronology} from './chronology';
import {type Content,allImages} from './model';
export function database(){if(!env.DB)throw new Error('Datenbank nicht verfügbar.');return env.DB}
export function bucket(){if(!env.BUCKET)throw new Error('Bildspeicher nicht verfügbar.');return env.BUCKET}
export async function isAdmin(){const user=await getChatGPTUser();if(!user)return null;const row=await database().prepare('SELECT user_id FROM cms_owner WHERE id=1').first<{user_id:string}>();if(row)return row.user_id===user.userId?user:null;const email=(env as unknown as {ADMIN_BOOTSTRAP_EMAIL?:string}).ADMIN_BOOTSTRAP_EMAIL;if(!email||email.toLowerCase()!==user.email.toLowerCase())return null;await database().prepare('INSERT OR IGNORE INTO cms_owner (id,user_id,created_at) VALUES (1,?,?)').bind(user.userId,new Date().toISOString()).run();const owner=await database().prepare('SELECT user_id FROM cms_owner WHERE id=1').first<{user_id:string}>();return owner?.user_id===user.userId?user:null}
export function sameOrigin(req:Request){const origin=req.headers.get('origin');return origin===new URL(req.url).origin&&req.headers.get('sec-fetch-site')!=='cross-site'}
export async function readState(){const row=await database().prepare('SELECT * FROM cms_content WHERE id=1').first<{draft:string;live:string;revision:number;updated_at:string;published_at:string|null}>();return row?{...normalizeChronology(withCollection(normalizePublication(normalizeBrand(JSON.parse(row.draft)) as Content)),withCollection(normalizePublication(normalizeBrand(JSON.parse(row.live)) as Content))),revision:row.revision,updatedAt:row.updated_at,publishedAt:row.published_at}:{...normalizeChronology(normalizePublication(seed),normalizePublication(seed)),revision:0,updatedAt:null,publishedAt:null}}
export async function initContent(){const now=new Date().toISOString();await database().prepare('INSERT OR IGNORE INTO cms_content (id,draft,live,revision,updated_at) VALUES (1,?,?,0,?)').bind(JSON.stringify(seed),JSON.stringify(seed),now).run()}
export async function validMedia(c:Content){const ids=[...new Set(allImages(c).filter(x=>x.url.startsWith('/media/')).map(x=>x.url.slice(7)))];if(!ids.length)return true;const rows=await database().prepare('SELECT id FROM cms_media').all<{id:string}>();const known=new Set(rows.results.map(x=>x.id));return ids.every(id=>known.has(id))}
export function json(data:unknown,status=200){return Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})}
export function fail(error:unknown){console.error('CMS request failed',error instanceof Error?error.message:'unknown');return json({error:'Die Aktion konnte nicht gespeichert werden. Bitte erneut versuchen.'},500)}
