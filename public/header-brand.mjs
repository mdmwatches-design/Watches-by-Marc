import {siteCopy} from './site-copy.mjs';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function headerBrand(settings={},preview=false){
 const c=siteCopy(settings),lines=[c.logoFirstLine,c.logoSecondLine,c.logoDescriptor];
 return `<a class="logo maison-wordmark" href="/${preview?'?preview=1':''}" aria-label="${esc(lines.filter(Boolean).join(' ')||settings.brand||'Watches by Marc')} – Startseite"><span class="maison-wordmark-lines" aria-hidden="true"><span class="maison-wordmark-name">${esc(c.logoFirstLine)}</span><span class="maison-wordmark-name">${esc(c.logoSecondLine)}</span><span class="maison-wordmark-rule"></span><span class="maison-wordmark-descriptor">${esc(c.logoDescriptor)}</span></span></a>`;
}

/** One navigation for both screen sizes. The CMS labels are text, never markup. */
export function renderHeader(settings, {page, language, preview, switcher, alternateURL}) {
 const c=siteCopy(settings), english=language==='en', suffix=preview?'?preview=1':'';
 const current=(...pages)=>pages.includes(page)?' aria-current="page"':'';
 const other=english?'de':'en';
 const menu=english?'Menu':'Menü';
 return `<header class="tapisserie-header">
  ${headerBrand(settings,preview)}
  <button type="button" class="menu-toggle" aria-label="${menu}" aria-controls="primary-navigation" aria-expanded="false" hidden><span></span><span></span></button>
  <nav id="primary-navigation" aria-label="${english?'Main navigation':'Hauptnavigation'}">
   <div class="page-links">
    <a href="/${suffix}#uhren"${current('home','boutique','product')}>${esc(c.navBoutique)}<svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12"><path d="m2 4 4 4 4-4"/></svg></a>
    <a href="/journal${suffix}"${current('journal','article')}>${esc(c.navJournal)}</a>
    <a href="/about${suffix}"${current('about')} aria-label="${esc(c.navAbout)}"><span class="nav-full-label">${esc(c.navAbout)}</span></a>
   </div>
   ${switcher}
   <a class="header-inquiry" href="/anfragen${suffix}"${current('inquiries')}>${esc(c.navInquiries)}<svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
   <span class="header-note">${esc(c.headerNote)}</span>
  </nav>
  <a class="fz-saved" data-saved-link href="/?${preview?'preview=1&amp;':''}saved=1#uhren" aria-label="${english?'Saved watches':'Merkliste'}">
   <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 3.2h14v18l-7-4.6-7 4.6Z"/></svg><span hidden></span>
  </a>
  <a class="mobile-language" data-language="${other}" href="${esc(alternateURL)}" hreflang="${other}" data-no-translate aria-label="${english?'Switch to German':'Auf Englisch wechseln'}">${language.toUpperCase()}</a>
 </header>`;
}
