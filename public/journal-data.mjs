import {createTranslator} from './i18n/core.mjs';
const translateCategory=createTranslator();
const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('de').replace(/ß/g,'ss');
export function newestArticles(entries){
 const time=e=>{const value=e.articlePublishedDate||e.publishedAt||(!e.createdAtEstimated&&e.createdAt);return value&&Number.isFinite(Date.parse(value))?Date.parse(value):0};
 // Undated legacy articles retain their saved order; real dates always come first.
 return entries.map((entry,index)=>({entry,index})).sort((a,b)=>time(b.entry)-time(a.entry)||(time(a.entry)?a.entry.id.localeCompare(b.entry.id):a.index-b.index)).map(x=>x.entry);
}
export function searchArticles(entries,query=''){
 const terms=normalize(query).trim().split(/\s+/).filter(Boolean);
 return entries.filter(e=>{const haystack=normalize([e.title,e.subtitle,e.category,translateCategory(e.category),e.text,...(e.journalBlocks||[]).map(b=>b.text||'')].join(' '));return terms.every(term=>haystack.includes(term))});
}
