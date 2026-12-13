import type {Content,Entry} from './model';
// Older entries predate creation metadata. Preserve their recorded order, using
// a marked compatibility timestamp (not a claim about the actual creation date).
const LEGACY_BASE=Date.parse('2026-10-25T16:56:49.111Z');
const groups=['watches','articles','objects'] as const;
const entries=(c:Content)=>groups.flatMap(g=>c[g]);
export function normalizeChronology(draft:Content,live:Content){
 const dates=new Map<string,{createdAt:string;createdAtEstimated:boolean}>();
 for(const e of [...entries(draft),...entries(live)])if(e.createdAt&&Number.isFinite(Date.parse(e.createdAt))&&!dates.has(e.id))dates.set(e.id,{createdAt:e.createdAt,createdAtEstimated:!!e.createdAtEstimated});
 let order=0;
 for(const e of [...entries(draft),...entries(live)])if(!dates.has(e.id))dates.set(e.id,{createdAt:new Date(LEGACY_BASE+order++).toISOString(),createdAtEstimated:true});
 const normalize=(c:Content):Content=>({...c,...Object.fromEntries(groups.map(g=>[g,c[g].map(e=>({...e,...dates.get(e.id)}))]))});
 return {draft:normalize(draft),live:normalize(live)};
}
export function stampContent(content:Content,draft:Content,live:Content,now:string):Content{
 const normalized=normalizeChronology(draft,live);
 const known=new Map([...entries(normalized.live),...entries(normalized.draft)].map(e=>[e.id,e]));
 let next=Math.max(Date.parse(now),...Array.from(known.values(),e=>Date.parse(e.createdAt!)+1));
 const stamp=(e:Entry):Entry=>{const old=known.get(e.id);return {...e,createdAt:old?.createdAt||new Date(next++).toISOString(),createdAtEstimated:!!old?.createdAtEstimated}};
 return {...content,...Object.fromEntries(groups.map(g=>[g,content[g].map(stamp)]))};
}
