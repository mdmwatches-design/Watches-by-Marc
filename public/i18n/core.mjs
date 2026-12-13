import {faqItems} from '../about-faq.mjs';
import {EN} from './en-dictionary.mjs';
export const normalizeText=s=>String(s??'').replace(/\s+/g,' ').trim();
export function createTranslator(overrides=[]){
 const map=new Map(Object.entries(EN).map(([a,b])=>[normalizeText(a),b]));
 for(const row of overrides)if(row.source?.trim()&&row.text?.trim())map.set(normalizeText(row.source),row.text);
 const fragments=[...map].sort((a,b)=>b[0].length-a[0].length);
 const pattern=new RegExp(fragments.map(([s])=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu');
 return function translate(value){const raw=String(value??''),key=normalizeText(raw);if(!key)return raw;
  if(/^[0-9.,\s]+€$/.test(key)){const n=Number(key.replace(/[€\s.]/g,'').replace(',','.'));if(Number.isFinite(n))return new Intl.NumberFormat('en-GB',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n)}
  if(map.has(key))return raw.slice(0,raw.search(/\S/))+map.get(key)+raw.slice(raw.search(/\s*$/));
  if(raw.includes('\n')){const lines=raw.split('\n').map(line=>translate(line));if(lines.some((line,i)=>line!==raw.split('\n')[i]))return lines.join('\n')}
  // Only short UI combinations (counts, labels, image positions) use phrase matching.
  // Unknown editorial paragraphs remain intact until explicitly translated in the CMS.
  if(raw.length>350)return raw;
  let result='',cursor=0;
  for(const m of raw.matchAll(pattern)){const before=raw[m.index-1],after=raw[m.index+m[0].length];if(before&&/[\p{L}\p{N}]/u.test(before)||after&&/[\p{L}\p{N}]/u.test(after))continue;result+=raw.slice(cursor,m.index)+map.get(m[0]);cursor=m.index+m[0].length}
  return result+raw.slice(cursor);
 };
}
const fields=new Set(['question','answer','title','subtitle','text','alt','caption','editorialTitle','editorialSubtitle','editorialRubric','editorialTeaser','editorialIntro','articleLabel','comment','facts','scope','service','conditionDetail','caseMaterial','strapMaterial','tagline','heroTitle','heroText','aboutTitle','aboutText','footerNote','watchNote','collectionNote']);
export function localizeContent(content,translate){function walk(v,key=''){if(Array.isArray(v))return v.map(x=>walk(x,key));if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,k==='translationOverrides'||k==='inquiryPrivacyURL'?x:walk(x,key==='pageCopy'?'copy':k)]));return typeof v==='string'&&(fields.has(key)||key==='copy')&&!['scope','conditionDetail','caseMaterial','strapMaterial'].includes(key)?translate(v):v}return walk({...content,settings:{...content.settings,faqItems:faqItems(content.settings)}})}
export function translationSources(content,defaults={}){const rows=new Set();function walk(v,key=''){if(Array.isArray(v)){v.forEach(x=>walk(x,key));return}if(v&&typeof v==='object'){for(const [k,x] of Object.entries(v)){if(k!=='translationOverrides'&&k!=='inquiryPrivacyURL')walk(x,key==='pageCopy'?'copy':k)}return}if(typeof v==='string'&&(fields.has(key)||key==='copy')&&v.trim())rows.add(v.trim())}walk({...content,settings:{...content.settings,faqItems:faqItems(content.settings)}});Object.values(defaults).forEach(x=>{if(x.trim())rows.add(x.trim())});return [...rows]}
export function languageFor(url,cookie=''){const param=new URL(url).searchParams.get('lang');if(param==='en'||param==='de')return param;return /(?:^|;\s*)mdm_language=en(?:;|$)/.test(cookie)?'en':'de'}
export function languageURL(value,lang,origin='https://mdm.invalid'){const u=new URL(value,origin);if(u.origin!==origin||/^\/(admin|api|media)(\/|$)/.test(u.pathname))return value;u.searchParams.set('lang',lang);return u.pathname+u.search+u.hash}

// A partial phrase replacement is not evidence that an editorial text is translated.
export function translationStatus(source,overrides=[]){
 const key=normalizeText(source);
 if(overrides.some(row=>normalizeText(row.source)===key&&row.text?.trim()))return 'reviewed';
 if(Object.keys(EN).some(text=>normalizeText(text)===key))return 'included';
 return 'review';
}
