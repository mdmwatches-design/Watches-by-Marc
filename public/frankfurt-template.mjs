import {escapeHTML as esc,articlePath} from './article-template.mjs';
import {accentHeading} from './editorial-accent.mjs';
import {journalSelection} from './journal-sections.mjs';
import {siteCopy} from './site-copy.mjs';
import {renderHomeAbout} from './about-template.mjs';

export function renderDial(copy){
 return `<div class="fz-intro">
  <div class="fz-art" aria-hidden="true">
   <img fetchpriority="high" src="/ornaments/frankfurt.webp" width="2400" height="2400" alt="">
   <canvas width="1200" height="1200" id="fz-hands"></canvas>
  </div>
  <div class="fz-headline">
   <p class="fz-eyebrow">${esc(copy.dialLocation)}</p>
   <h1>${esc(copy.dialTitle)} <em>${esc(copy.dialAccent)}</em></h1>
   <p class="fz-sub">${esc(copy.dialText)}</p>
   <a class="fz-action" href="#uhren">${esc(copy.dialAction)}</a>
  </div>
  <button type="button" class="fz-clock" hidden aria-label="Frankfurter Ortszeit anhalten">
   <span><svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" width="22" height="22" viewBox="0 0 24 24"><path class="fz-pause" d="M8 5v14M16 5v14"/><path class="fz-play" d="M6 4l13 8-13 8z"/></svg></span>
  </button>
 </div>`;
}

export function homeJournal(entries,copy,preview){
 const story=journalSelection(entries)[0];
 if(!story)return '';
 const cover=copy.journalTitle||copy.navJournal;
 const headline=cover==='If you would ask me.'?'If you would<br><em>ask me.</em>':esc(cover);
 return `<div class="fz-journal"><article>
  <a class="fz-cover" href="/journal${preview?'?preview=1':''}">
   <canvas width="1600" height="1360" aria-hidden="true"></canvas>
   <div><p class="fz-eyebrow">${esc(copy.navJournal)}</p><p class="fz-rubric">${headline}</p></div>
  </a>
  <div class="fz-reading">
   <p class="fz-genre">${esc(story.category||copy.journalKicker)}</p>
   <h2><a href="${articlePath(story,preview)}">${accentHeading(story.title,'journalFeature')}</a></h2>
   ${story.subtitle?'<p class="fz-lede">'+esc(story.subtitle)+'</p>':''}
   <a class="fz-link" href="${articlePath(story,preview)}">${esc(copy.journalRead)}</a>
  </div>
 </article></div>`;
}

export function frankfurtHome(content,settings,preview){
 const copy=siteCopy(settings);
 return '<main class="fz-home">'+renderDial(copy)+'<section id="uhren"></section>'+
  homeJournal(content.articles,copy,preview)+renderHomeAbout(settings,preview)+'</main>';
}

export function frankfurtFooter(settings,preview,page){
 const copy=siteCopy(settings),q=preview?'?preview=1':'';
 return `<footer class="fz-footer">
  ${page==='inquiries'?'':`<div class="fz-contact">
   <div><p class="fz-eyebrow">${esc(copy.dialLocation)}</p>
   <h2>${esc(copy.contactLead)} <em>${esc(copy.contactAccent)}</em></h2></div>
   <a class="fz-action" href="/anfragen${q}">${esc(copy.contactButton)}</a>
  </div>`}
  <div class="fz-end">
   <a href="/${q}" class="fz-footmark">${esc(settings.brand)}</a>
   <a href="/${q}#uhren">${esc(copy.navBoutique)}</a>
   <a href="/journal${q}">${esc(copy.navJournal)}</a>
   <a href="/about${q}">${esc(copy.navAbout)}</a>
   <a class="fz-link" href="/admin">Verwaltung</a>
  </div>
  ${settings.footerNote?'<p class="fz-note">'+esc(settings.footerNote)+'</p>':''}
 </footer>`;
}
