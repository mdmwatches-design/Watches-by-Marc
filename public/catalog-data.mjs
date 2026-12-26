import {formatPrice} from './watch-entry-helpers.mjs';
import {numericPrice,badgesFor} from './editorial-badges.mjs';
export const FACETS={brand:'Marke',movement:'Uhrwerk',category:'Kategorie',conditionDetail:'Zustand',size:'Gehäusegröße',caseMaterial:'Gehäusematerial',strapMaterial:'Armbandmaterial',scope:'Lieferumfang',year:'Baujahr',status:'Verfügbarkeit'};
export const STATUS={available:'Verfügbar',reserved:'Reserviert',sold:'Verkauft'};
// Shared presentation for cards, detail pages and inquiries. A legacy sample
// can have an edited price, but is not declared available until confirmed as stock.
export function watchOffer(e){
 const status=e.demo&&e.status==='available'?'':STATUS[e.status]||'';
 const condition=e.demo?'':e.condition==='nos'?'New Old Stock':e.condition==='pre'?'Pre-owned':'';
 return {price:formatPrice(e),status,condition};
}
export const normalize=v=>String(v||'').trim().normalize('NFC').toLocaleLowerCase('de');
export const modelName=e=>e.model?.trim()||'Modellangabe folgt';
export const productName=e=>[e.brand?.trim(),modelName(e)].filter(Boolean).join(' ');
export const productPath=(e,preview=false)=>'/boutique/'+encodeURIComponent(e.slug||e.id)+(preview?'?preview=1':'');
export const publicationTime=e=>e.publishedAt&&Number.isFinite(Date.parse(e.publishedAt))?Date.parse(e.publishedAt):null;
export function newest(entries){return entries.map((e,i)=>({e,i})).sort((a,b)=>{const at=publicationTime(a.e),bt=publicationTime(b.e);if(at!==null||bt!==null)return at===bt?a.e.id.localeCompare(b.e.id):at===null?1:bt===null?-1:bt-at;const ad=a.e.createdAtEstimated?0:Date.parse(a.e.createdAt)||0,bd=b.e.createdAtEstimated?0:Date.parse(b.e.createdAt)||0;return bd-ad||a.e.id.localeCompare(b.e.id)}).map(x=>x.e)}
export const stockEntries=entries=>entries.filter(e=>e.published!==false&&e.status!=='sold');
export const arrivals=entries=>newest(stockEntries(entries)).slice(0,4);
export function brandsFor(entries,priority=[]){const brands=new Map();stockEntries(entries).forEach(e=>{const name=e.brand?.trim();if(!name)return;const key=normalize(name);if(!brands.has(key))brands.set(key,{name,count:0});brands.get(key).count++});const rank=name=>priority.find(x=>normalize(x.brand)===normalize(name))?.priority??Infinity;return [...brands.values()].sort((a,b)=>rank(a.name)-rank(b.name)||b.count-a.count||a.name.localeCompare(b.name,'de'))}
export function emptyFilters(){return {q:'',condition:'all',sort:'newest',min:'',max:'',...Object.fromEntries(Object.keys(FACETS).map(k=>[k,[]]))}}
export function readFilters(search){const p=new URLSearchParams(search),f=emptyFilters();f.q=(p.get('q')||'').trim().slice(0,200);for(const key of Object.keys(FACETS))f[key]=[...new Set(p.getAll(key).filter(Boolean))];f.condition=['pre','nos'].includes(p.get('condition'))?p.get('condition'):'all';f.sort=['newest','recommended','price-asc','price-desc','brand','small','large'].includes(p.get('sort'))?p.get('sort'):'newest';for(const key of ['min','max']){const v=p.get(key);if(v!==null&&v.trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=0)f[key]=v}return f}
export function filterQuery(f,preview=false){const p=new URLSearchParams();if(preview)p.set('preview','1');if(f.q?.trim())p.set('q',f.q.trim());if(f.condition!=='all')p.set('condition',f.condition);if(f.sort!=='newest')p.set('sort',f.sort);for(const key of Object.keys(FACETS))for(const v of [...f[key]].sort())p.append(key,v);for(const key of ['min','max'])if(f[key]!=='')p.set(key,f[key]);return p.toString()}
const facetValue=(e,k)=>k==='status'&&e.demo&&e.status==='available'?'':e[k];
export function matching(entries,f){return entries.filter(e=>(!f.q?.trim()||normalize(f.q).split(/\s+/).every(term=>normalize([e.brand,e.model,e.reference].filter(Boolean).join(' ')).includes(term)))&&(f.condition==='all'||(!e.demo&&e.condition===f.condition))&&Object.keys(FACETS).every(key=>!f[key].length||f[key].some(v=>normalize(v)===normalize(facetValue(e,key))))&&(['min','max'].every(key=>f[key]===''||(numericPrice(e)!==null&&(key==='min'?numericPrice(e)>=Number(f[key]):numericPrice(e)<=Number(f[key]))))))}
export function catalogSelection(entries,f){const result=matching(entries,f);if(f.sort==='newest')return newest(result);
 if(f.sort==='small'||f.sort==='large'){
  const mm=e=>parseFloat(String(e.size).replace(',','.'));
  return result.sort((a,b)=>isNaN(mm(a))?Number(!isNaN(mm(b))):isNaN(mm(b))?-1:(f.sort==='small'?1:-1)*(mm(a)-mm(b)));
 }const priority=e=>e.featuredOrder??(badgesFor(e).length?1000:2000);return result.map((e,i)=>({e,i})).sort((a,b)=>{if(f.sort.startsWith('price')){const ap=numericPrice(a.e),bp=numericPrice(b.e);if(ap===null||bp===null)return ap===bp?a.i-b.i:ap===null?1:-1;return (f.sort==='price-asc'?ap-bp:bp-ap)||a.e.id.localeCompare(b.e.id)}if(f.sort==='brand')return String(a.e.brand||'\uffff').localeCompare(b.e.brand||'\uffff','de')||modelName(a.e).localeCompare(modelName(b.e),'de')||a.e.id.localeCompare(b.e.id);return priority(a.e)-priority(b.e)||a.i-b.i}).map(x=>x.e)}

// Counts ignore their own facet so multi-select choices remain available.
export function discoveryOptions(entries,f=emptyFilters()){
 const facets={};
 for(const key of Object.keys(FACETS)){
  const counts=new Map();
  for(const e of matching(entries,{...f,[key]:[]})){
   const value=String(facetValue(e,key)||'').trim(),id=normalize(value);if(!id)continue;
   if(!counts.has(id))counts.set(id,{value,count:0,selected:false});counts.get(id).count++;
  }
  for(const value of f[key]){const id=normalize(value);if(!counts.has(id))counts.set(id,{value,count:0,selected:true});else counts.get(id).selected=true}
  facets[key]=[...counts.values()].sort((a,b)=>a.value.localeCompare(b.value,'de'));
 }
 const conditions=['all','pre','nos'].map(value=>({value,count:matching(entries,{...f,condition:value}).length,selected:f.condition===value})).filter(o=>o.value==='all'||o.count>0||o.selected);
 return {facets,conditions,hasPrice:f.min!==''||f.max!==''||matching(entries,{...f,min:'',max:''}).some(e=>numericPrice(e)!==null)};
}
