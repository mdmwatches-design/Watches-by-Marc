import {readingProgress} from './article-template.mjs';
export function enhanceArticle(){
 const root=document.querySelector('.editorial-article'),reading=document.querySelector('#article-reading'),end=document.querySelector('#article-end'),bar=document.querySelector('.article-progress'),select=document.querySelector('#article-text-size');if(!root||!reading||!end||!bar)return {destroy(){}};
 const abort=new AbortController(),signal=abort.signal;let frame=0,last=-1,disposed=false;
 function measure(){frame=0;const value=readingProgress(reading.getBoundingClientRect().top,end.getBoundingClientRect().top,window.innerHeight);bar.firstElementChild.style.transform=`scaleX(${value})`;const percent=Math.round(value*100);if(last!==percent){bar.setAttribute('aria-valuenow',String(percent));last=percent}}
 function schedule(){if(!disposed&&!frame)frame=requestAnimationFrame(measure)}
 function resizeText(value){reading.dataset.textSize=['large','xlarge'].includes(value)?value:'standard';schedule()}
 try{const value=localStorage.getItem('journal-text-size');if(['standard','large','xlarge'].includes(value)){select.value=value;resizeText(value)}}catch{}
 select.addEventListener('change',()=>{resizeText(select.value);try{localStorage.setItem('journal-text-size',select.value)}catch{}},{signal});window.addEventListener('scroll',schedule,{passive:true,signal});window.addEventListener('resize',schedule,{passive:true,signal});const ro=new ResizeObserver(schedule);ro.observe(root);root.querySelectorAll('img').forEach(img=>img.addEventListener('load',schedule,{signal}));document.fonts?.ready.then(schedule);measure();
 return {destroy(){disposed=true;abort.abort();ro.disconnect();cancelAnimationFrame(frame)}};
}
