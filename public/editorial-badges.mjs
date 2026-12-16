export const BADGES = {
 editors_pick:{label:"Editor's Pick",description:'Eine persönliche Empfehlung aus der Uhrenbox.',priority:1,path:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z'},
 hidden_gem:{label:'Hidden Gem',description:'Ein besonderes Fundstück mit eigenem Charakter.',priority:2,path:'m3 9 4-5h10l4 5-9 12L3 9Zm0 0h18M7 4l5 17 5-17'},
 worth_a_read:{label:'Worth a Read',description:'Hinter dieser Uhr steckt eine besondere Geschichte.',priority:3,path:'M12 5v15M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2Z'}
};
export const hasReading = e => Boolean(e.text?.trim() || (e.articleVerified && /^https:\/\//.test(e.articleUrl||'')));
export function badgesFor(e){const seen=new Set();return (e.editorialBadges||[]).filter(b=>BADGES[b.type]&&!seen.has(b.type)&&seen.add(b.type)&&(b.type!=='worth_a_read'||hasReading(e))).map(b=>({...BADGES[b.type],...b,priority:b.priority??BADGES[b.type].priority})).sort((a,b)=>a.priority-b.priority||BADGES[a.type].priority-BADGES[b.type].priority)}
// Preserve user-written descriptions. Camera filenames alone are unhelpful in a gallery.
const descriptions={
 DSC00022:['Breitling Superocean 44 – Zifferblatt','Breitling Superocean 44 – dial'],
 DSC00088:['Breitling Superocean 44 – Gehäuseboden und Schließe','Breitling Superocean 44 – case back and clasp'],
 DSC00093:['Breitling Superocean 44 – Kronenseite','Breitling Superocean 44 – crown side'],
 DSC00094:['Breitling Superocean 44 – Gehäuseprofil','Breitling Superocean 44 – case profile']
};
export function productAlt(e,p,i,lang=globalThis.document?.documentElement?.lang){
 const alt=p.alt?.trim();
 const known=e.reference==='A1739102/BA78'&&descriptions[alt];
 if(Array.isArray(known))return known[lang==='en'?1:0];
 if(alt&&!/^(DSC|IMG|PXL)[_-]?\d+(?:\.\w+)?$/i.test(alt))return alt;
 const name=[e.brand,e.model].filter(Boolean).join(' ')||e.title;
 return name+' – '+(lang==='en'?'Photo ':'Aufnahme ')+(i+1);
}
export function productPhotos(e){return (e.images||[]).map((p,i)=>({...p,fit:p.fit==='cover'?'cover':'contain',position:['center','top','bottom','left','right'].includes(p.position)?p.position:'center',id:p.id||`${e.id}-photo-${i+1}`,src:p.url||p.src,alt:productAlt(e,p,i)})).filter(p=>p.src)}
export function numericPrice(e){if(typeof e.priceAmount==='number')return e.priceAmount;const s=String(e.price||'').trim();if(!/^\d[\d.\s]*(,\d{1,2})?\s*(€|EUR)?$/.test(s))return null;return Number(s.replace(/[.\s€]/g,'').replace('EUR','').replace(',','.'))}
export function selectWatches(entries,f={}){return entries.filter(e=>(!f.condition||f.condition==='all'||e.condition===f.condition)&&(!f.brand||e.brand===f.brand)&&(!f.category||e.category===f.category)&&(!f.movement||e.movement===f.movement)&&(!f.status||e.status===f.status)&&(f.min===''||f.min==null||(numericPrice(e)!==null&&numericPrice(e)>=Number(f.min)))&&(f.max===''||f.max==null||(numericPrice(e)!==null&&numericPrice(e)<=Number(f.max)))).map((e,i)=>({e,i})).sort((a,b)=>{const ap=numericPrice(a.e),bp=numericPrice(b.e);if(f.sort==='price-asc'||f.sort==='price-desc'){if(ap===null||bp===null)return ap===bp?a.i-b.i:ap===null?1:-1;return (f.sort==='price-asc'?ap-bp:bp-ap)||a.i-b.i}if(f.sort==='title')return a.e.title.localeCompare(b.e.title,'de')||a.i-b.i;if(f.sort==='newest')return (Date.parse(b.e.createdAt)||0)-(Date.parse(a.e.createdAt)||0)||a.i-b.i;return a.i-b.i}).map(x=>x.e)}
