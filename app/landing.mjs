import {accentHeading} from '../public/editorial-accent.mjs';
import {arrivals,watchOffer} from '../public/catalog-data.mjs';
import {articleCover} from '../public/editorial-cover.mjs';
import {escapeHTML as esc} from '../public/article-template.mjs';

function discover(settings,t){
 const copy=settings?.pageCopy||{};
 function card(label,icon,cta,raw,hosts){
  let link='';
  try{
   const url=new URL(raw);
   if(url.protocol==='https:' && !url.username && !url.password && hosts.includes(url.hostname.replace(/^www\./,'')) && url.pathname!=='/') link=esc(url.href);
  }catch{ /* Unconfigured profiles remain informational. */ }
  const text=icon+'<span><small>'+label+'</small><strong>'+(link?cta:t('Demnächst verfügbar','Coming soon'))+'</strong></span>';
  return link?`<a class="platform" href="${link}" target="_blank" rel="noopener noreferrer">${text}<span class="arrow" aria-hidden="true">↗</span></a>`:`<div class="platform">${text}</div>`;
 }
 return `<section class="discover" aria-labelledby="discover-title"><h3 id="discover-title">${t('Mehr entdecken.','Discover more.')}</h3>
 <div class="platforms">
 ${card('Chrono24','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2M8 3l-1 2m9-2 1 2M8 21l-1-2m9 2 1-2"/></svg>',t('Das Angebot auf Chrono24 ansehen','Explore our Chrono24 listings'),copy.chrono24URL,['chrono24.de','chrono24.com'])}
 ${card('Instagram','<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".7" fill="currentColor" stroke="none"/></svg>',t('Folge uns auf Instagram','Follow us on Instagram'),copy.instagramURL,['instagram.com'])}
 </div></section>`;
}

export function landing(content, language, preview){
 const english=language==='en', t=(de,en)=>english?en:de;
 const suffix='?lang='+language+(preview?'&amp;preview=1':'');
 const items=arrivals(content.watches.filter(w=>w.images?.[0]?.url)).map(w=>{
   const name=esc([w.brand,w.model].filter(Boolean).join(' '));
   const price=watchOffer(w).price||'Preis auf Anfrage';
   const spec=[w.size,w.reference&&'Ref. '+w.reference].filter(Boolean).join(' · ');
   return {name,url:esc(w.images[0].url),href:'/boutique/'+encodeURIComponent(w.slug||w.id)+suffix,
     copy:`<span class="brand">${esc(w.brand)}</span><h3>${esc(w.model)}</h3><span class="spec">${esc(spec)}</span><span class="price">${esc(english?price.replace('Preis auf Anfrage','Price on request'):price)}</span>`};
 });
 const first=items[0];
 const gallery=!first?'':`<div class="watch-grid">${items.slice(0,3).map(w=>`<a class="watch-card" href="${w.href}"><img class="watch-image" src="${w.url}" alt="${w.name}" width="640" height="800"><div class="watch-body">${w.copy}</div></a>`).join('')}</div>
 <div class="spotlight"><div class="spot-layout">
 <a class="spot-stage" href="${first.href}">${items.map((w,i)=>`<img draggable="false" class="${i?'':'is-active'}" alt="${w.name}" src="${w.url}" data-url="${w.href}" aria-hidden="${!!i}">`).join('')}</a>
 <div class="spot-rail" style="--rows:${items.length-1}">${items.slice(1).map((w,i)=>`<button class="spot-pick" data-index="${i+1}"><img class="spot-thumb" alt="${w.name}" src="${w.url}"></button>`).join('')}</div>
 <div class="spot-info"><div class="spot-caption" aria-live="polite">${items.map((w,i)=>`<div class="spot-copy ${i?'':'is-active'}">${w.copy}</div>`).join('')}</div>
 <div class="spot-actions"><a class="spot-detail" href="${first.href}">${t('Zur Uhr','View watch')} ↗</a><span class="spot-count">1 / ${items.length}</span></div></div></div></div>`;
 const a=content.articles[0], cover=a&&articleCover(a);
 const url=a&&'/journal/'+encodeURIComponent(a.slug||a.id)+suffix;
 const feature=a?`<article class="feature"><a class="feature-visual" href="${url}" aria-label="${esc(a.title)}"><img src="${esc(cover.url)}" alt="${esc(cover.alt||'')}" loading="lazy"></a>
 <div class="feature-copy"><div class="meta">${t('Aus dem Journal','From the journal')}</div><h3>${esc(a.title)}</h3><p>${esc(a.excerpt||a.subtitle||a.summary||'')}</p><a class="textlink" href="${url}">${t('Artikel lesen','Read article')} ↗</a>${cover.creditRequired?'<p><small>'+esc(cover.credit)+'</small></p>':''}</div></article>`:'';
 return new Response(`<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Watches by Marc · Frankfurt am Main</title><link rel="stylesheet" href="/landing.css?v=170"><link rel="stylesheet" href="/copper.css"><script defer src="/landing.js"></script></head><body><div class="screen"><div id="site" class="site" data-view="duet" data-about-layout="duo" data-spot-mode="side" data-tablet-layout="adaptive" data-transition="paper" data-finish="combined">
<header class="header"><div class="header-inner wrap"><a class="wordmark" href="#home" aria-label="Watches by Marc – Startseite">WATCHES<span>BY MARC</span></a><nav class="nav" aria-label="Hauptnavigation"><a href="/boutique${suffix}">${t("Boutique","Boutique")}</a><a href="/journal${suffix}">If you would ask me</a><a href="/about${suffix}">About Watches by Marc</a></nav><div class="header-right"><div class="languages" aria-label="Sprache"><button data-lang="de" aria-pressed="${!english}">DE</button><span>|</span><button data-lang="en" aria-pressed="${english}">EN</button></div><a class="outlined" href="/anfragen${suffix}"><span>${t("Anfragen","Enquiries")}</span><span aria-hidden="true">↗</span></a><button class="menu" id="menu" aria-label="Menü öffnen" aria-expanded="false" aria-controls="mobile-nav">☰</button></div></div><nav id="mobile-nav" class="mobile-nav" hidden><a href="/boutique${suffix}">${t("Boutique","Boutique")}</a><a href="/journal${suffix}">If you would ask me</a><a href="/about${suffix}">About Watches by Marc</a><a href="/anfragen${suffix}">${t("Kontakt","Contact")}</a></nav></header>
<section class="hero" id="home"><div class="hero-visual" aria-hidden="true"><img id="hero-photo" src="/landing-movement.webp" alt="" width="1350" height="1200" fetchpriority="high"></div><div class="hero-inner wrap"><div class="hero-copy"><div class="eyebrow">${t("Eine persönliche Auswahl","A personal selection")}</div><h1>${accentHeading(t("Zeit. Mit Charakter.","Time. With character."),'landingHero')}</h1><p>${t("Ausgewählte mechanische Luxusuhren und die Geschichten dahinter.","Selected mechanical luxury watches and the stories behind them.")}</p><a class="outlined" href="/boutique${suffix}"><span>${t("Boutique entdecken","Discover the boutique")}</span><span aria-hidden="true">↗</span></a></div></div></section>
<div class="trust"><div class="trust-inner wrap"><div class="trust-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v5c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-3Z"/><path d="m8 12 3 3 5-6"/></svg><span>${t("Versicherter Versand","Insured shipping")}</span></div><div class="trust-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span>${t("Frankfurt am Main und Umgebung","Frankfurt am Main and surrounding area")}</span></div><div class="trust-item"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="6" width="10" height="12" rx="4"/><path d="M9 6V3h6v3m-6 12v3h6v-3m-3-9v3l2 1"/></svg><span>${t("Authentifizierte Auswahl","Authenticated selection")}</span></div></div></div>
<section class="arrivals wrap" id="arrivals" aria-labelledby="arrivals-title"><div class="section-top"><div><div class="eyebrow">${t("Ausgewählte Uhren","Selected watches")}</div><h2 id="arrivals-title">${accentHeading(t("Neu eingetroffen.","New arrivals."),'landingArrivals')}</h2></div><a href="/boutique${suffix}" class="textlink" data-action="boutique"><span>${t("Alle Uhren","All watches")}</span><span aria-hidden="true">↗</span></a></div>${gallery}</section>
<section class="corner" id="journal" aria-labelledby="journal-title"><div class="wrap"><div class="section-top"><div><div class="eyebrow">Content Corner</div><h2 id="journal-title">${accentHeading('If you would ask me.','journalTitle')}</h2><p>${t("Wissen, Gedanken und Perspektiven auf die Welt der Zeitmesser.","Knowledge, thoughts and perspectives on the world of timepieces.")}</p></div><a class="outlined" href="/journal${suffix}" data-action="journal"><span>${t("Alle Artikel","All articles")}</span><span aria-hidden="true">↗</span></a></div>${feature}${discover(content.settings,t)}</div></section>
<div class="about-contact wrap" id="about"><section class="about-panel"><div class="eyebrow">Behind the Scenes</div><h2>${accentHeading('About Watches by Marc.','aboutBrand')}</h2><p>${t("Welche Uhren ich auswähle und was mich an ihnen fasziniert.","How I choose watches and what fascinates me about them.")}</p><a class="textlink" href="/about${suffix}" data-action="about"><span>${t("Mehr über Marc","About Marc")}</span><span aria-hidden="true">↗</span></a></section><section class="contact-panel" id="contact"><div class="eyebrow">${t("Direkter Kontakt","Get in touch")}</div><h2>${t("Kontakt.","Contact.")}</h2><p>${t("Hast du eine Frage zu einer Uhr?","Have a question about a watch?")}</p><a class="textlink" href="/anfragen${suffix}" data-action="contact"><span>${t("Marc kontaktieren","Contact Marc")}</span><span aria-hidden="true">↗</span></a></section></div>
<footer class="footer"><div class="wrap"><div class="footer-main"><a class="footer-logo" href="#home">Watches by Marc</a><nav class="footer-nav" aria-label="Fußnavigation"><a href="/boutique${suffix}">${t("Boutique","Boutique")}</a><a href="/journal${suffix}">Journal</a><a href="/about${suffix}">About</a><a href="/anfragen${suffix}">${t("Kontakt","Contact")}</a></nav></div><div class="footer-bottom"><span>© Watches by Marc</span></div></div></footer>
</div></div></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8','Set-Cookie':`mdm_language=${language}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',...(preview?{'X-Robots-Tag':'noindex, nofollow'}:{})}});
}
