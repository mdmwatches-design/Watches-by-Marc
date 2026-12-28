import {articleCover} from './editorial-cover.mjs';
import {photoFrame,photoSources} from './photo-presentation.mjs';
import {accentHeading} from './editorial-accent.mjs';
import {siteCopy} from './site-copy.mjs';
import {articlePath,readingMinutes} from './article-template.mjs';
import {journalSection,journalSelection} from './journal-sections.mjs';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function journalMosaic(entries,copy,preview=false){
 return journalSelection(entries).slice(0,3).map((e,i)=>{const p=articleCover(e),frame=photoFrame(p,i===0?'journal':'journalSmall'),mobile=photoFrame(p,'journalMobile'),sources=photoSources(p);return `<a class="journal-tile${p?'':' journal-tile-no-photo'}" href="${articlePath(e,preview)}">${p?`<img class="journal-tile-image" src="${esc(sources?.src||p.url)}" ${sources?`srcset="${esc(sources.srcset)}" sizes="${esc(sources.sizes)}"`:""} alt="${esc(p.alt)}" loading="lazy" decoding="async" style="--journal-fit:${frame.fit};--journal-position:${frame.position};--journal-mobile-fit:${mobile.fit};--journal-mobile-position:${mobile.position}">`:''}<div class="journal-tile-copy"><span class="journal-tile-meta">${esc(journalSection(e)||e.category||'Journal')} · ${readingMinutes(e)} MIN. LESEZEIT${e.demo?' · BEISPIELTEXT':''}</span><h3>${esc(e.title)}</h3>${e.subtitle?`<p>${esc(e.subtitle)}</p>`:''}${p?.credit?`<small class="article-credit">${esc(p.credit)}</small>`: ''}<span class="journal-tile-link">${esc(copy.journalRead)}</span></div></a>`}).join('');
}
export function mountJournalHome({section,entries,settings={},preview=false}){
 const copy=siteCopy(settings),cards=journalMosaic(entries,copy,preview);
 section.className='journal journal-cabinet cabinet journal-mosaic';
 section.innerHTML=`<div class="cabinet-heading"><div><div class="kicker">${esc(copy.journalKicker)}</div><h2>${accentHeading(copy.journalTitle,'journalTitle')}</h2></div><span class="cabinet-motto">${esc(copy.journalMotto)}</span></div><p class="cabinet-intro">${esc(copy.journalIntro)}</p>${cards?`<div class="journal-mosaic-grid">${cards}</div>`:`<p class="cabinet-empty">${esc(copy.journalEmpty)}</p>`}<div class="journal-all"><a class="action action-secondary" href="/journal${preview?'?preview=1':''}">${esc(copy.journalAll)}</a></div>`;
 return {destroy(){}};
}
