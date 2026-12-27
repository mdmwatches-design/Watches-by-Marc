import {accentHeading} from './editorial-accent.mjs';
import {mountJournalHome} from './journal-home.mjs';
import {siteCopy} from './site-copy.mjs?v=header-studio-2';
import {escapeHTML as esc} from './article-template.mjs';
import {newestArticles} from './journal-data.mjs';
import {storageKey,uid,words,icon,savedIds,toggleSaved,topics,selection,featured,grid} from './reading-room.mjs?v=header-studio-2';

function mountJournal({section,entries,archive=false,preview=false,settings={}}){
  if(!archive)return mountJournalHome({section,entries,settings,preview});
  const copy=siteCopy(settings),w=words(document.documentElement.lang==='en');
  const abort=new AbortController(),{signal}=abort;
  const ordered=newestArticles(entries.filter(e=>e.published!==false));
  const groups=topics(ordered);
  const get=selector=>section.querySelector(selector);
  const resetState=()=>({q:'',topic:'',saved:false,lead:''});
  let state=resetState(),view,origin=null,blockClick=0;
  section.classList.add('journal','journal-page','reading-room');
  section.innerHTML=`<div class="rr-titleband"><div class="rr-wrap"><div class="rr-mast">${copy.journalKicker.trim()?`<p class="studio-kicker">${esc(copy.journalKicker)}</p>`:''}<h1>${accentHeading(copy.journalTitle,'journalTitle')}</h1><p class="studio-lead">${esc(copy.journalIntro)}</p></div></div></div>
  <div class="rr-wrap">
    <div class="rr-toolbar">
      <span class="rr-kicker studio-archive-label">${w.allArticles}</span>
      <div class="rr-tools">
        <button type="button" data-search aria-expanded="false" aria-controls="rr-search" aria-label="${esc(copy.journalSearch)}">${icon('search')}<span>${w.search}</span></button>
        <button type="button" data-saved aria-pressed="false" aria-label="${w.saved}">${icon('save')}<span>${w.saved}</span><small></small></button>
      </div>
    </div>
    <form id="rr-search" role="search" hidden>
      <label for="article-search">${esc(copy.journalSearch)}</label>
      <div><input id="article-search" name="q" type="search" autocomplete="off" placeholder="${esc(copy.journalPlaceholder)}" aria-controls="article-results">
      <button type="button" data-clear-search aria-label="${w.clear}">${icon('close')}</button></div>
    </form>
    <h2 class="studio-journal-heading">${w.fromJournal}</h2>
    <div class="rr-feature"></div>
    <div class="rr-section">
      <h2 id="rr-heading"></h2>
      <div class="rr-topics" role="group" aria-label="${w.topics}">
        ${['',...groups].map((t,i)=>`<button type="button" data-topic="${i}">${esc(t||w.all)}</button>`).join('')}
      </div>
    </div>
    <p class="rr-count" role="status" aria-live="polite"></p>
    <div class="rr-grid" id="article-results" aria-labelledby="rr-heading"></div>
  </div>`;
  const input=get('#article-search'),search=get('#rr-search'),cover=get('.rr-feature'),list=get('#article-results');
  const status=get('.rr-count'),filter=get('[data-saved]'),topicsBar=get('.rr-topics');
  function showSearch(open){
    search.hidden=!open;
    get('[data-search]').setAttribute('aria-expanded',String(open));
    if(open)input.focus({preventScroll:true});
  }
  function syncURL(){
    const params=new URLSearchParams(location.search);
    for(const [k,v] of Object.entries({q:state.q.trim(),topic:state.topic,saved:state.saved?'1':'',lead:state.lead})){
      if(v)params.set(k,v);else params.delete(k);
    }
    history.replaceState(history.state,'',location.pathname+(params.size?'?'+params:'')+location.hash);
  }
  function render(update=true){
    const ids=savedIds(),savedCount=ordered.filter(e=>ids.has(uid(e))).length;
    const ctx={ids,savedCount,state,w,copy,preview};
    view=selection(ordered,state,ids);
    cover.innerHTML=featured(view,ctx);
    cover.hidden=!view.lead;
    get('.studio-journal-heading').hidden=!view.lead;
    list.innerHTML=grid(view,ctx);
    filter.setAttribute('aria-pressed',String(state.saved));
    filter.querySelector('small').textContent=savedCount||'';
    const hideArchive=Boolean(view.lead&&!view.rest.length);
    get('.rr-section').hidden=hideArchive;
    list.hidden=hideArchive;
    topicsBar.hidden=groups.length<2&&!state.topic;
    for(const b of topicsBar.querySelectorAll('button')){
      b.setAttribute('aria-pressed',String(state.topic===(groups[Number(b.dataset.topic)-1]||'')));
    }
    get('#rr-heading').textContent=state.saved?w.saved:view.filtered?w.results:view.lead?w.more:w.fromJournal;
    status.classList.toggle('rr-sr',!view.filtered);
    status.textContent=view.filtered?`${view.count} ${view.count===1?w.one:w.many}`:
      view.lead?`${view.index+1} / ${view.count} · ${view.lead.title}`:'';
    if(update)syncURL();
  }
  function restore(){
    const params=new URLSearchParams(location.search);
    state={q:params.get('q')||'',topic:groups.find(g=>g===params.get('topic'))||'',
      saved:params.get('saved')==='1',lead:params.get('lead')||''};
    input.value=state.q;
    search.hidden=!state.q;
    get('[data-search]').setAttribute('aria-expanded',String(!search.hidden));
    render(false);
  }
  function move(step,focus=false){
    if(!view.lead||view.count<2)return;
    state.lead=uid(ordered[(view.index+step+view.count)%view.count]);
    render();
    if(focus)get(`[data-step="${step}"]`)?.focus({preventScroll:true});
  }
  function clear(){
    input.value=state.q='';
    showSearch(false);render();get('[data-search]').focus({preventScroll:true});
  }
  const on=(target,type,fn,opts={})=>target.addEventListener(type,fn,{...opts,signal});
  on(search,'submit',e=>{e.preventDefault();input.blur();get('.rr-section').scrollIntoView({block:'nearest'})});
  on(input,'input',()=>{state.q=input.value;render()});
  on(input,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();clear()}});
  on(section,'click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if(d.step){move(Number(d.step),true);return}
    if('search' in d){if(search.hidden)showSearch(true);else clear();return}
    if('clearSearch' in d){clear();return}
    if('saveArticle' in d){
      const id=d.saveArticle,ids=toggleSaved(id);
      if(state.saved&&!ids.has(id)){
        render();(list.querySelector('[data-save-article]')||get('[data-reset]')||filter).focus();return;
      }
      const on=ids.has(id),title=ordered.find(x=>uid(x)===id)?.title||'';
      b.setAttribute('aria-pressed',String(on));b.title=on?w.remove:w.save;
      b.setAttribute('aria-label',b.title+' · '+title);
      filter.querySelector('small').textContent=ordered.filter(x=>ids.has(uid(x))).length||'';
      return;
    }
    if('saved' in d){
      state.saved=!state.saved;state.topic='';state.q=input.value='';showSearch(false);render();return;
    }
    if('topic' in d){
      state.topic=groups[Number(d.topic)-1]||'';
      render();
      (view.lead?cover:get('.rr-section')).scrollIntoView({block:'start'});
      return;
    }
    if('reset' in d){
      state=resetState();input.value='';showSearch(false);render();
      get('[data-search]').focus();return;
    }
  });
  on(cover,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey||view.count<2)return;
    e.preventDefault();move(e.key==='ArrowRight'?1:-1,true);
  });
  on(cover,'touchstart',e=>{
    blockClick=0;
    origin=e.touches.length===1&&e.target.closest('.rr-photo')?e.touches[0]:null;
  },{passive:true});
  on(cover,'touchcancel',()=>{origin=null});
  on(cover,'touchend',e=>{
    if(!origin)return;
    const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
    origin=null;
    if(view.count>1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){
      if(e.cancelable)e.preventDefault();
      blockClick=Date.now()+400;move(dx<0?1:-1);
    }
  },{passive:false});
  on(cover,'click',e=>{
    if(Date.now()<blockClick&&e.detail&&e.target.closest('.rr-photo')){e.preventDefault();blockClick=0}
  },{capture:true});
  function imageError(e){
    if(e.target.matches?.('.rr-photo img'))e.target.hidden=true;
  }
  on(section,'error',imageError,{capture:true});
  on(window,'popstate',restore);
  on(window,'pageshow',e=>{if(e.persisted)restore()});
  on(window,'storage',e=>{if(e.key===storageKey||e.key===null)render(false)});
  restore();
  return {destroy(){abort.abort()}};
}

export { mountJournal };
