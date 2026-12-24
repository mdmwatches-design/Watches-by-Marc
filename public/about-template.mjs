import {accentHeading} from './editorial-accent.mjs';
import {renderFAQ} from './about-faq.mjs';
import {siteCopy} from './site-copy.mjs';
import {escapeHTML as esc} from './article-template.mjs';
export const aboutBrandHeading=value=>String(value??'').split(/(\bWatches\b|\bMarc\b)/g).map(part=>part==='Watches'||part==='Marc'?'<span class="editorial-accent">'+esc(part)+'</span>':esc(part)).join('');
const paragraphs=value=>String(value||'').split(/\n\s*\n/).filter(p=>p.trim()).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('');
// Keep the editorial paragraph break. Only cut inside a sentence if even
// the opening sentence is too long for the home page.
export function aboutTeaser(value, language='de'){
 const intro=String(value??'').trim().split(/\n\s*\n/,1)[0].replace(/\s+/g,' ').trim();
 const limit=160;
 if(!intro)return '';
 const sentences=new Intl.Segmenter(language,{granularity:'sentence'}).segment(intro);
 let excerpt='',count=0;
 for(const {segment} of sentences){
  const next=(excerpt+' '+segment.trim()).trim();
  if(next.length>limit)break;
  excerpt=next;
  if(++count===2)break;
 }
 if(excerpt)return excerpt;
 const words=intro.slice(0,limit).replace(/\s+\S*$/u,'');
 return (words.length<limit?words:intro.split(' ',1)[0])+' …';
}

export function renderHomeAbout(settings,preview=false){
 const copy=siteCopy(settings);
 const contact=settings.contactEmail?`<a class="textlink" href="mailto:${esc(settings.contactEmail)}">${esc(copy.contactAction)}</a>`:'';
 const link=`<a class="textlink mdm-about-home-link" href="/about${preview?'?preview=1':''}">${esc(copy.aboutLink)}</a>`;
 return `<section class="about" id="sammler"><div><div class="fz-eyebrow">${esc(copy.navAbout)}</div><h2>${accentHeading(settings.aboutTitle,'aboutTitle')}</h2></div><div>${paragraphs(settings.aboutText)}${link}${contact}<span class="fz-signature">Marc</span></div></section>`;
}

export function renderAbout(settings={},preview=false,translate=value=>value){const c=siteCopy(settings),suffix=preview?'?preview=1':'';return `<article class="mdm-about"><header class="mdm-about-intro"><p class="kicker">${esc(c.aboutKicker)}</p><h1>${aboutBrandHeading(c.aboutPageTitle)}</h1><p class="mdm-about-lead">${esc(settings.aboutTitle)}</p></header><div class="mdm-about-body"><section aria-labelledby="mdm-story"><div class="mdm-about-number" aria-hidden="true">01</div><div><h2 id="mdm-story">${accentHeading(translate(c.aboutStoryTitle),'aboutStoryTitle')}</h2>${paragraphs(settings.aboutText)}</div></section>${c.aboutMotivationText.trim()?`<section aria-labelledby="mdm-motivation"><div class="mdm-about-number" aria-hidden="true">02</div><div><h2 id="mdm-motivation">${accentHeading(translate(c.aboutMotivationTitle),'aboutMotivationTitle')}</h2>${paragraphs(c.aboutMotivationText)}</div></section>`:''}${c.aboutSelectionText.trim()?`<section aria-labelledby="mdm-selection"><div class="mdm-about-number" aria-hidden="true">03</div><div><h2 id="mdm-selection">${accentHeading(translate(c.aboutSelectionTitle),'aboutSelectionTitle')}</h2>${paragraphs(translate(c.aboutSelectionText))}</div></section>`:''}${renderFAQ(settings)}<aside class="mdm-about-links"><a class="action action-primary" href="/journal${suffix}">${esc(c.journalTitle)}</a>${settings.contactEmail?`<a class="action action-secondary" href="mailto:${esc(settings.contactEmail)}">${esc(c.contactAction)}</a>`:''}</aside></div></article>`}
