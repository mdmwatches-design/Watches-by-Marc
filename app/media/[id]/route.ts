import {visitorArticle} from '../../../public/editorial-cover.mjs';
import {allImages} from '../../../lib/cms/model';
import {readState,isAdmin,bucket} from '../../../lib/cms/server';
export const dynamic='force-dynamic';
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){const {id}=await params;if(!/^[a-f0-9-]{36}$/.test(id))return new Response('Nicht gefunden',{status:404});const state=await readState();const published=allImages({...state.live,articles:state.live.articles.map(visitorArticle)}).some(x=>x.url==='/media/'+id);if(!published&&!await isAdmin())return new Response('Nicht gefunden',{status:404});const object=await bucket().get(id);if(!object)return new Response('Nicht gefunden',{status:404});return new Response(object.body,{headers:{'Content-Type':object.httpMetadata?.contentType||'application/octet-stream','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"}})}
