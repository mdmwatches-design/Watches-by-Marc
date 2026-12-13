import type {Content} from './model';
export function normalizePublication(content:Content):Content{return {...content,watches:content.watches.map(e=>({...e,slug:e.slug||e.id,publishedAt:e.publishedAt||null,publicationDateMissing:e.publicationDateMissing??(!e.publishedAt&&e.published)}))}}
// Only first publication stamps a real date. Legacy live entries remain explicitly undated.
export function stampPublication(content:Content,draft:Content,live:Content,now:string,publish:boolean):Content{
 const prior=new Map([...live.watches,...draft.watches].map(e=>[e.id,e]));const legacyLive=new Set(live.watches.map(e=>e.id));
 return {...content,watches:content.watches.map(e=>{const old=prior.get(e.id);const publishedAt=old?.publishedAt||(publish&&e.published&&!legacyLive.has(e.id)&&!old?.publicationDateMissing?now:null);return {...e,slug:old?.slug||e.slug||e.id,publishedAt,publicationDateMissing:!publishedAt&&(legacyLive.has(e.id)||!!old?.publicationDateMissing)}})};
}
