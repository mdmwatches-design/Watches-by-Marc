import {articleCover} from './editorial-cover.mjs';
import {articlePath,escapeHTML as esc,readingMinutes} from './article-template.mjs';
import {searchArticles} from './journal-data.mjs';
import {photoFrame,photoSources} from './photo-presentation.mjs';


const storageKey='wbm-reading-list-v1';
const uid=entry=>String(entry.id);
const category=entry=>String(entry.category||entry.journalSection||'').trim();
const number=n=>String(n).padStart(2,'0');
const words=en=>en?{
  saved:'Reading list',all:'All',allArticles:'All articles',fromJournal:'From the journal',remove:'Remove from reading list',save:'Save to reading list',
  more:'Keep reading',results:'Results',topics:'Topics',prev:'Previous article',next:'Next article',
  search:'Search',clear:'Clear search',reset:'Show all articles',example:'Sample article',min:'min read',
  empty:'Your reading list is empty. Select the bookmark on an article to save it here.',
  feature:'Featured articles',one:'article',many:'articles',fallback:'Journal'
}:{
  saved:'Leseliste',all:'Alle',allArticles:'Alle Beiträge',fromJournal:'Aus dem Journal',remove:'Von der Leseliste entfernen',save:'Auf die Leseliste',
  more:'Weiterlesen',results:'Ergebnisse',topics:'Themen',prev:'Vorheriger Beitrag',next:'Nächster Beitrag',
  search:'Suche',clear:'Suche löschen',reset:'Alle Artikel anzeigen',example:'Beispieltext',min:'Min. Lesezeit',
  empty:'Deine Leseliste ist leer. Mit dem Lesezeichen am Beitrag kannst du ihn hier ablegen.',
  feature:'Im Fokus',one:'Artikel',many:'Artikel',fallback:'Journal'
};
const shapes={
  search:'M18 18l4 4 M20 11a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
  save:'M5 3h14v18l-7-5-7 5z',
  left:'M20 12H4m7-7-7 7 7 7',
  right:'M4 12h16m-7-7 7 7-7 7',
  close:'M6 6l12 12M6 18 18 6',
  dial:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 5v2m7 5h-2m-5 7v-2m1-5H5m3-3 4 3 4-4'
};
const icon=key=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[key]}"/></svg>`;
let temporary;
function savedIds(){
  if(temporary)return new Set(temporary);
  try{
    const data=JSON.parse(localStorage.getItem(storageKey)||'[]');
    if(Array.isArray(data))return new Set(data.filter(id=>typeof id==='string'));
  }catch{ /* Storage may be disabled. */ }
  return new Set();
}
function toggleSaved(id){
  const ids=savedIds();
  if(ids.has(id))ids.delete(id);
  else ids.add(id);
  try{localStorage.setItem(storageKey,JSON.stringify([...ids]));temporary=undefined}
  catch{temporary=ids}
  return ids;
}
function bookmark(id,title,on,w){
  const verb=on?w.remove:w.save;
  return `<button type="button" class="rr-bookmark" data-save-article="${esc(id)}" aria-pressed="${on}" aria-label="${esc(verb+' · '+title)}" title="${esc(verb)}">${icon('save')}</button>`;
}
function topics(entries){
  return [...new Set(entries.map(category).filter(Boolean))];
}
// The lead appears once. Filtering produces a flat list of matching articles.
function selection(entries,state,ids){
  const query=state.q.trim(),filtered=Boolean(query||state.topic||state.saved);
  const matches=searchArticles(entries,query).filter(e=>
    (!state.topic||category(e)===state.topic)&&(!state.saved||ids.has(uid(e))));
  const index=Math.max(0,matches.findIndex(e=>uid(e)===state.lead));
  const lead=filtered?null:matches[index]||null;
  return {lead,index,filtered,count:matches.length,rest:matches.filter(e=>e!==lead)};
}
function photo(entry,large){
  const p=articleCover(entry),blank=`<span class="rr-blank" aria-hidden="true">${icon('dial')}</span>`;
  if(!p?.url)return blank;
  const frame=photoFrame(p,large?'journal':'journalSmall'),mobile=photoFrame(p,'journalMobile');
  const style=(f)=>`${Math.max(0,Math.min(100,Number(f.x)||0))}% ${Math.max(0,Math.min(100,Number(f.y)||0))}%`;
  const sizes=large?'(max-width:780px) 92vw, 51vw':'(max-width:570px) 92vw, (max-width:1040px) 45vw, 30vw';
  const src=photoSources(p,sizes);
  const options=src?` srcset="${esc(src.srcset)}" sizes="${sizes}"`:'';
  const fit=f=>f.fit==='contain'?'contain':'cover';
  return `${blank}<img src="${esc(p.url)}" alt="${esc(p.alt||'')}"${options} style="--rr-pos:${style(frame)};--rr-fit:${fit(frame)};--rr-mobile:${style(mobile)};--rr-fit-mobile:${fit(mobile)}" loading="${large?'eager':'lazy'}" decoding="async"${large?' fetchpriority="high"':''}>${large&&p.caption?.trim()?`<span class="rr-caption">${esc(p.caption)}</span>`:''}`;
}
function item(entry,ctx,large=false,controls=''){
  const {w,ids,preview,copy}=ctx;
  const href=esc(articlePath(entry,preview)),title=esc(entry.title),id=uid(entry);
  const meta=`<span class="rr-meta">${readingMinutes(entry)} ${w.min}${entry.demo?' · '+w.example:''}</span>`;
  const tag=large?'h2':'h3';
  const heading=`<${tag}><a href="${href}">${title}</a></${tag}>`;
  const deck=entry.subtitle?.trim()?`<p class="rr-dek">${esc(entry.subtitle)}</p>`:'';
  const label=`<span class="rr-label">${esc(category(entry)||w.fallback)}</span>`;
  const save=bookmark(id,entry.title,ids.has(id),w);
  return `<article class="${large?'rr-lead':'rr-card'}" data-entry="${esc(id)}">
    <a href="${href}" tabindex="-1" aria-label="${title}" class="rr-photo">${photo(entry,large)}</a>
    <div class="rr-copy">
      <div class="rr-byline">${label}${large?'':meta}${save}</div>
      ${heading}${deck}${articleCover(entry).credit?`<small class="article-credit">${esc(articleCover(entry).credit)}</small>`:''}
      ${large?`<div class="rr-readline"><a href="${href}" class="rr-read">${esc(copy.journalRead)}${icon('right')}</a>${meta}</div>`:''}
      ${controls}
    </div>
  </article>`;
}
function featured(view,ctx){
  if(!view.lead)return '';
  const {w}=ctx;
  const arrows=view.count===1?'':`<div class="rr-steps">
    <span class="rr-counter">${number(view.index+1)}<i style="--rr-progress:${100*(view.index+1)/view.count}%"></i>${number(view.count)}</span>
    <button type="button" data-step="-1" aria-label="${w.prev}">${icon('left')}</button>
    <button type="button" data-step="1" aria-label="${w.next}">${icon('right')}</button>
  </div>`;
  return `<div class="rr-spread" role="group" aria-label="${w.feature}">${item(view.lead,ctx,true,arrows)}</div>`;
}
function grid(view,ctx){
  if(!view.count){
    const empty=ctx.state.saved&&!ctx.savedCount?ctx.w.empty:
      view.filtered?ctx.copy.journalNoResults:ctx.copy.journalEmpty;
    return `<div class="rr-empty"><p>${esc(empty)}</p>${view.filtered?`<button type="button" data-reset>${ctx.w.reset}</button>`:''}</div>`;
  }
  return view.rest.map(e=>item(e,ctx)).join('');
}

export { storageKey, uid, words, icon, savedIds, toggleSaved, bookmark, topics, selection, featured, grid };
