import {inquiryProduct} from '../../../public/inquiry-context.mjs';
import {validatePhotoPayload} from '../../../public/inquiry-photos.mjs';
import {env} from 'cloudflare:workers';
import {database,json,readState,sameOrigin} from '../../../lib/cms/server';
import {inquirySchema,inquiryEmail} from '../../../lib/inquiries/model';
export const dynamic='force-dynamic';
const config=()=>env as unknown as {RESEND_API_KEY?:string;INQUIRY_FROM_EMAIL?:string};
async function ready(){const {live}=await readState();return {recipient:live.settings.inquiryEmail||'',watches:live.watches||[],...config()}}
export async function GET(){try{const c=await ready();return json({ready:!!(c.recipient&&c.RESEND_API_KEY&&c.INQUIRY_FROM_EMAIL)})}catch{return json({ready:false})}}
export async function POST(req:Request){
 if(!sameOrigin(req))return json({error:'Bitte die Anfrage direkt auf dieser Website abschicken.'},403);
 if(!req.headers.get('content-type')?.includes('application/json'))return json({error:'Ungültiges Format.'},415);
 try{
  const limit=14*1024*1024;
  if(Number(req.headers.get('content-length')||0)>limit)return json({error:'Die Fotos sind zusammen zu groß.'},413);
  const reader=req.body?.getReader();if(!reader)return json({error:'Leere Anfrage.'},400);
  let size=0;const chunks:string[]=[],decoder=new TextDecoder();
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();return json({error:'Die Fotos sind zusammen zu groß.'},413)}chunks.push(decoder.decode(value,{stream:true}))}chunks.push(decoder.decode())}finally{reader.releaseLock()}
  const raw=chunks.join('');
  let input;try{input=JSON.parse(raw)}catch{return json({error:'Die Anfrage konnte nicht gelesen werden.'},400)}
  const parsed=inquirySchema.safeParse(input);if(!parsed.success)return json({error:'Bitte prüfe die Pflichtfelder und deine E-Mail-Adresse.',fields:parsed.error.flatten().fieldErrors},400);
  const data=parsed.data;if(data.website)return json({error:'Die Anfrage konnte nicht verarbeitet werden.'},400);
  let attachments;try{attachments=validatePhotoPayload(input.photos??[],data.type)}catch(error){return json({error:error instanceof Error?error.message:'Ungültige Fotos.'},400)}
  const c=await ready();const product=data.type==='buy'?inquiryProduct(c.watches,data.productId):null;if(data.type==='buy'&&!product&&data.watch.length<2&&data.message.length<10)return json({error:'Die Uhr ist nicht mehr verfügbar. Bitte beschreibe dein Anliegen.',fields:{message:['Bitte beschreibe dein Anliegen.']}},400);if(!c.recipient||!c.RESEND_API_KEY||!c.INQUIRY_FROM_EMAIL)return json({error:'Der Anfrageversand ist noch nicht eingerichtet. Bitte versuche es später erneut.'},503);
  // Shared D1 counters survive worker restarts. Only an hourly hash is kept, never the raw IP.
  const hour=Math.floor(Date.now()/3600000),hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(hour+':'+(req.headers.get('cf-connecting-ip')||'unknown')));
  const key=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');const db=database();
  await db.prepare('CREATE TABLE IF NOT EXISTS inquiry_limits (key TEXT PRIMARY KEY, hour INTEGER NOT NULL, count INTEGER NOT NULL)').run();
  await db.prepare('DELETE FROM inquiry_limits WHERE hour < ?').bind(hour-1).run();
  const rate=await db.prepare('INSERT INTO inquiry_limits (key,hour,count) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count').bind(key,hour).first<{count:number}>();
  if(!rate||rate.count>5)return json({error:'Zu viele Anfragen. Bitte versuche es in einer Stunde erneut.'},429);
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+c.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'mdm-inquiry-'+data.id},body:JSON.stringify({from:c.INQUIRY_FROM_EMAIL,to:[c.recipient],...inquiryEmail(data,product),...(attachments.length?{attachments}:{})}),signal:AbortSignal.timeout(30000)});
  const result=await response.json() as {id?:string};if(!response.ok||!result.id)return json({error:'Der Versand konnte nicht bestätigt werden. Deine Angaben bleiben erhalten. Bitte erneut versuchen.'},502);
  return json({ok:true,id:data.id});
 }catch{return json({error:'Der Versand konnte nicht bestätigt werden. Bitte versuche es erneut; deine Angaben bleiben erhalten.'},502)}
}
