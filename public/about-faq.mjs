import {siteCopy} from './site-copy.mjs';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const DEFAULT_FAQS=[
 {id:'about-maison',question:'Was ist Watches by Marc?',answer:'Watches by Marc verbindet eine persönliche Uhrenauswahl mit Geschichten über Uhrmacherei, Design und die Freude am Sammeln.',published:true},
 {id:'about-journal',question:'Was finde ich im Journal?',answer:'Im Journal „If you would ask me“ findest du redaktionelle Beiträge und persönliche Perspektiven in den Rubriken Design studies, Lets challenge und Referencepoints.',published:true}
];
export function faqItems(settings={}){return (settings.faqItems??DEFAULT_FAQS).map(item=>({...item}));}
export function renderFAQ(settings={}){
 const items=faqItems(settings).filter(x=>x.published&&x.question.trim()&&x.answer.trim());
 if(!items.length)return '';
 const c=siteCopy(settings);
 return `<section class="mdm-faq" aria-labelledby="mdm-faq-title"><div class="mdm-faq-heading"><h2 id="mdm-faq-title">${esc(c.faqTitle||'FAQ')}</h2>${c.faqIntro?`<p>${esc(c.faqIntro)}</p>`:''}</div><div class="mdm-faq-list">${items.map(item=>`<details class="mdm-faq-item"><summary><span>${esc(item.question)}</span><span class="mdm-faq-plus" aria-hidden="true"></span></summary><div class="mdm-faq-answer">${item.answer.split(/\n\s*\n/).filter(p=>p.trim()).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('')}</div></details>`).join('')}</div></section>`;
}
