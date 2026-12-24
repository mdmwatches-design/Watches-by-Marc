// View preferences are separate from the catalogue's search and stock filters.
const storageKey='wbm-collection-saved';
export function readSelection(search){
 const query=new URLSearchParams(search);
 return {list:query.get('view')==='list',savedOnly:query.get('saved')==='1'};
}
export function catalogQuery(filters,selection,lang){
 const query=new URLSearchParams(filters);
 if(selection.list)query.set('view','list');
 if(selection.savedOnly)query.set('saved','1');
 if(lang==='de'||lang==='en')query.set('lang',lang);
 return query.toString();
}
export function savedIds(fallback=new Set()){
 try{
  const ids=JSON.parse(localStorage.getItem(storageKey)||'[]');
  if(Array.isArray(ids))return new Set(ids.filter(id=>typeof id==='string'));
 }catch{}
 return fallback;
}
export function storeSaved(ids){
 try{localStorage.setItem(storageKey,JSON.stringify([...ids]))}catch{/* Session only. */}
}
export function visibleSelection(items,selection,saved){
 return selection.savedOnly?items.filter(item=>saved.has(item.id)):items;
}
const glyphs={
 bookmark:'M6 3h12v18l-6-4-6 4z',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 list:'M3 5h18M3 12h18M3 19h18'
};
export const viewIcon=name=>`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`;

export function mountViews(track,entries,signal,refresh){
 let selection=readSelection(location.search),saved=savedIds();
 const tools=document.createElement('div');
 tools.className='catalog-views';
 tools.innerHTML=`<button type="button" class="saved-toggle wb-saved">${viewIcon('bookmark')}<span>Merkliste</span> <span class="saved-total"></span></button>
 <div role="group" aria-label="Katalogansicht">
 <button type="button" aria-label="Kartenansicht" title="Kartenansicht">${viewIcon('grid')}</button>
 <button type="button" aria-label="Listenansicht" title="Listenansicht">${viewIcon('list')}</button></div>`;
 track.before(tools);
 const [only,grid,list]=tools.querySelectorAll('button');
 const press=(button,value)=>button.setAttribute('aria-pressed',String(value));
 function sync(){
  tools.querySelector('.saved-total').textContent='('+entries.filter(w=>saved.has(w.id)).length+')';
  press(only,selection.savedOnly);press(grid,!selection.list);press(list,selection.list);
  track.classList.toggle('wb-list',selection.list);
  track.dataset.view=selection.list?'list':'gallery';
  for(const button of track.querySelectorAll('[data-save]'))press(button,saved.has(button.dataset.save));
 }
 function changeView(value){
  if(selection.list===value)return;
  selection.list=value;
  sync();
  refresh({viewOnly:true,url:true});
 }
 grid.addEventListener('click',()=>changeView(false),{signal});
 list.addEventListener('click',()=>changeView(true),{signal});
 only.addEventListener('click',()=>{selection.savedOnly=!selection.savedOnly;refresh({url:true})},{signal});
 track.addEventListener('click',event=>{
  const button=event.target.closest('[data-save]');
  if(!button)return;
  const id=button.dataset.save;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  storeSaved(saved);
  if(selection.savedOnly){
   const buttons=[...track.querySelectorAll('[data-save]')],i=buttons.indexOf(button);
   refresh({reset:false});
   const next=track.querySelectorAll('[data-save]');
   (next[i]||next[i-1]||only).focus();
  }else sync();
 },{signal});
 function reload(){
  saved=savedIds(saved);
  if(selection.savedOnly)refresh({reset:false});else sync();
 }
 window.addEventListener('pageshow',ev=>{if(ev.persisted)reload()},{signal});
 window.addEventListener('storage',ev=>{if(ev.key===storageKey||ev.key===null)reload()},{signal});
 return {
  sync, get selection(){return selection},
  restore(){selection=readSelection(location.search)},
  filter:items=>visibleSelection(items,selection,saved),
  empty:()=>selection.savedOnly&&!entries.some(w=>saved.has(w.id))
 };
}
