import {createTranslator,languageURL} from './core.mjs';
export function startLanguage(){
 const data=JSON.parse(document.getElementById('site-data').textContent),lang=data.language||'de',t=createTranslator(data.content.settings.translationOverrides||[]);document.documentElement.lang=lang;
 const ignored=el=>el?.closest('script,style,textarea,[data-no-translate],.language-switch');
 function update(root){
  const elements=root.nodeType===1?[root,...root.querySelectorAll('*')]:[];
  for(const el of elements){if(ignored(el))continue;
   if(el.tagName==='A'){const href=el.getAttribute('href');if(href&&href.startsWith('/')&&!href.startsWith('//')){const next=languageURL(href,lang,location.origin);if(next!==href)el.setAttribute('href',next)}}
   if(lang!=='en')continue;
   if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.textContent);
   for(const attr of ['alt','title','aria-label','placeholder'])if(el.hasAttribute(attr)){const before=el.getAttribute(attr),after=t(before);if(before!==after)el.setAttribute(attr,after)}
  }
  if(lang!=='en')return;
  const translateNode=node=>{if(ignored(node.parentElement)||node.parentElement?.tagName==='INPUT')return;const before=node.nodeValue,after=t(before);if(before!==after)node.nodeValue=after};
  if(root.nodeType===3)translateNode(root);else{const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode())translateNode(node)}
 }
 update(document.documentElement);
 const observer=new MutationObserver(records=>{const roots=new Set();for(const r of records){if(r.type==='childList')r.addedNodes.forEach(n=>roots.add(n));else roots.add(r.target)}observer.disconnect();for(const root of roots)if(root.isConnected)update(root);observe()});
 function observe(){observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','title','aria-label','placeholder','href']})}observe();
 document.addEventListener('click',event=>{const link=event.target.closest('a[data-language]');if(!link)return;const url=new URL(location.href);url.searchParams.set('lang',link.dataset.language);link.href=url.pathname+url.search+url.hash;document.cookie=`mdm_language=${link.dataset.language}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`});
 document.addEventListener('invalid',event=>{if(lang!=='en')return;const input=event.target;if(!input.setCustomValidity)return;const v=input.validity;input.setCustomValidity(v.valueMissing?'Please complete this field.':v.typeMismatch?'Please enter a valid email address.':v.tooShort?'Please enter a longer message.':v.patternMismatch?'Please use the requested format.':'Please check this field.')},true);
 document.addEventListener('input',event=>event.target.setCustomValidity?.(''));
 window.addEventListener('pagehide',event=>{if(!event.persisted)observer.disconnect()},{once:true});
}
