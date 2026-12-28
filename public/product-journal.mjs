import {articleCover} from './editorial-cover.mjs';
import {newestArticles} from './journal-data.mjs';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function journalForProduct(product,articles){
 const available=[...new Map(articles.filter(a=>a.published!==false).map(a=>[a.id,a])).values()];
 const byId=new Map(available.map(a=>[a.id,a]));
 const explicit=(product.relatedArticleIds||[]).map(id=>byId.get(id)).filter(Boolean);
 const inverse=newestArticles(available.filter(a=>(a.relatedProductIds||[]).includes(product.id)));
 const linked=[...new Map([...explicit,...inverse].map(a=>[a.id,a])).values()];
 return {linked:linked.length>0,articles:linked.length?linked:newestArticles(available)};
}
export function articleIntro(article){
 const text=String(article.subtitle?.trim()||String(article.text||'').split(/\n\s*\n/).find(p=>p.trim()&&!/^\s*#{1,6}\s/.test(p))||'').replace(/!\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/^[#>]+\s*/gm,'').replace(/[*_`]/g,'').replace(/\s+/g,' ').trim();
 if(text.length<=220)return text;const cut=text.slice(0,217);return cut.slice(0,cut.lastIndexOf(' ')>160?cut.lastIndexOf(' '):217)+'…';
}
export function productJournalHTML(product,articles,{preview=false}={}){
 const selection=journalForProduct(product,articles),items=selection.articles;
 const suffix=preview?'?preview=1':'';
 const card=a=>{const p=articleCover(a),intro=articleIntro(a);return `<a class="product-journal-card" href="/journal/${encodeURIComponent(a.slug||a.id)}${suffix}" aria-label="${esc('Artikel lesen: '+a.title)}">${p?.url?`<div class="product-journal-image"><img src="${esc(p.url)}" alt="${esc(p.alt??a.title)}" loading="lazy" decoding="async" width="640" height="400"></div>`:''}<div class="product-journal-copy">${a.category?`<span class="product-journal-rubric">${esc(a.category)}</span>`:''}<h3>${esc(a.title)}</h3>${intro?`<p>${esc(intro)}</p>`:''}${p?.credit?`<small class="article-credit">${esc(p.credit)}</small>`: ''}<span class="product-journal-read">Artikel lesen</span></div></a>`};
 return `<section class="product-journal" aria-labelledby="product-journal-title"><div class="product-journal-heading"><div><span class="eyebrow">IF YOU WOULD ASK ME</span><h2 id="product-journal-title">${selection.linked?'Passende Geschichten.':'Aus dem Journal.'}</h2><p>${selection.linked?'Mehr Hintergründe zu dieser Uhr.':'Aktuelle Beiträge und Perspektiven aus dem Journal.'}</p></div><a class="action action-secondary" href="/journal${suffix}">Alle Artikel</a></div>${items.length?`<div class="product-journal-grid">${items.slice(0,2).map(card).join('')}</div>${items.length>2?`<details class="product-journal-more"><summary><span class="journal-expand-label">${items.length===3?'Eine weitere Geschichte':`Weitere ${items.length-2} Geschichten`} anzeigen</span><span class="journal-collapse-label">Weniger anzeigen</span><span class="journal-toggle-icon" aria-hidden="true"></span></summary><div class="product-journal-grid">${items.slice(2).map(card).join('')}</div></details>`:''}`:'<p class="product-journal-empty">Neue Geschichten folgen bald.</p>'}</section>`;
}
