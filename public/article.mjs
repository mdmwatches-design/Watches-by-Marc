import {bookmark,words,savedIds,toggleSaved,storageKey} from './reading-room.mjs';
import {readingProgress} from './article-template.mjs';
export function enhanceArticle(){
 const root=document.querySelector('.editorial-article'),reading=document.querySelector('#article-reading'),end=document.querySelector('#article-end'),bar=document.querySelector('.article-progress'),select=document.querySelector('#article-text-size');if(!root||!reading||!end||!bar)return {destroy(){}};
 const abort=new AbortController(),signal=abort.signal;let frame=0,last=-1,disposed=false;
 articleTools(root,signal);
 function measure(){frame=0;const value=readingProgress(reading.getBoundingClientRect().top,end.getBoundingClientRect().top,window.innerHeight);bar.firstElementChild.style.transform=`scaleX(${value})`;const percent=Math.round(value*100);if(last!==percent){bar.setAttribute('aria-valuenow',String(percent));last=percent}}
 function schedule(){if(!disposed&&!frame)frame=requestAnimationFrame(measure)}
 function resizeText(value){reading.dataset.textSize=['large','xlarge'].includes(value)?value:'standard';schedule()}
 try{const value=localStorage.getItem('journal-text-size');if(['standard','large','xlarge'].includes(value)){select.value=value;resizeText(value)}}catch{}
 select.addEventListener('change',()=>{resizeText(select.value);try{localStorage.setItem('journal-text-size',select.value)}catch{}},{signal});window.addEventListener('scroll',schedule,{passive:true,signal});window.addEventListener('resize',schedule,{passive:true,signal});const ro=new ResizeObserver(schedule);ro.observe(root);root.querySelectorAll('img').forEach(img=>img.addEventListener('load',schedule,{signal}));document.fonts?.ready.then(schedule);measure();
 return {destroy(){disposed=true;abort.abort();ro.disconnect();cancelAnimationFrame(frame)}};
}

function articleTools(root,signal){
  const id=root.dataset.articleId,heading=root.querySelector('h1'),back=root.querySelector('.article-back');
  if(!id||!heading||!back)return;
  const w=words(document.documentElement.lang==='en'),title=heading.textContent;
  const bar=document.createElement('div');
  bar.className='rr-reader-tools';
  back.before(bar);bar.append(back);
  function refresh(){
    const wasFocused=bar.querySelector('button')===document.activeElement;
    bar.querySelector('button')?.remove();
    bar.insertAdjacentHTML('beforeend',bookmark(id,title,savedIds().has(id),w));
    if(wasFocused)bar.querySelector('button').focus({preventScroll:true});
  }
  refresh();
  bar.addEventListener('click',e=>{
    if(!e.target.closest('[data-save-article]'))return;
    toggleSaved(id);refresh();
  },{signal});
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()},{signal});
  window.addEventListener('storage',e=>{if(e.key===storageKey||e.key===null)refresh()},{signal});
  if(!document.referrer)return;
  const from=new URL(document.referrer);
  if(from.origin!==location.origin||from.pathname!=='/journal')return;
  for(const a of root.querySelectorAll('.article-back,.article-closing a[href]')){
    const url=new URL(a.href);
    if(url.pathname!=='/journal')continue;
    for(const key of ['q','topic','saved','lead']){
      if(from.searchParams.has(key))url.searchParams.set(key,from.searchParams.get(key));
    }
    a.setAttribute('href',url.pathname+url.search);
  }
}
