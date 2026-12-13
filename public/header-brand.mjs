import {siteCopy} from './site-copy.mjs';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function headerBrand(settings={},preview=false){
 const c=siteCopy(settings),lines=[c.logoFirstLine,c.logoSecondLine,c.logoDescriptor];
 return `<a class="logo maison-wordmark" href="/${preview?'?preview=1':''}" aria-label="${esc(lines.filter(Boolean).join(' ')||settings.brand||'Watches by Marc')} – Startseite"><span class="maison-wordmark-lines" aria-hidden="true"><span class="maison-wordmark-name">${esc(c.logoFirstLine)}</span><span class="maison-wordmark-name">${esc(c.logoSecondLine)}</span><span class="maison-wordmark-rule"></span><span class="maison-wordmark-descriptor">${esc(c.logoDescriptor)}</span></span></a>`;
}
