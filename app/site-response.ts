import {landing} from './landing.mjs';
import {visitorArticle} from '../public/editorial-cover.mjs';
import {withSuperoceanStory} from '../lib/cms/collection';
import {createTranslator,localizeContent,languageFor,languageURL} from '../public/i18n/core.mjs';
import {translateHTML} from '../public/i18n/html.mjs';
import {renderInquiries} from '../public/inquiries-template.mjs';
import {renderAbout} from '../public/about-template.mjs';
import {siteCopy} from '../public/site-copy.mjs';
import {renderHeader} from '../public/header-brand.mjs';
import {cabinetPortrait} from '../public/cabinet-template.mjs';
import {renderArticle,articleSEO,escapeHTML} from '../public/article-template.mjs';
import {siteTemplate} from './site-template';
import {readState,isAdmin} from '../lib/cms/server';
import {publishedContent,type Content} from '../lib/cms/model';
export async function renderSite(req:Request,page:'landing'|'home'|'boutique'|'product'|'journal'|'article'|'cabinet'|'about'|'inquiries'='home',key?:string){
 const language=languageFor(req.url,req.headers.get('cookie')||'');
 const preview=new URL(req.url).searchParams.get('preview')==='1';if(preview&&!await isAdmin())return new Response('Bitte zuerst unter /admin anmelden.',{status:403});const state=await readState(),pageContent=preview?((page==='article'||page==='cabinet')?state.draft:publishedContent(state.draft)):state.live;
 // Correct the legacy catalogue spelling only in the visitor copy.
 const corrected={...pageContent,watches:pageContent.watches.map(w=>/^rayomond weil$/i.test(w.brand?.trim()||'')?{...w,brand:'Raymond Weil'}:w)};
 const originalContent=['home','boutique','product'].includes(page)?withSuperoceanStory(corrected):corrected;
 const translate=createTranslator(originalContent.settings.translationOverrides||[]),content:Content=language==='en'?localizeContent(originalContent,translate):originalContent;
 if(page==='landing')return landing(content,language,preview);
 const product=page==='product'?content.watches.find(e=>e.id===key||e.slug===key):undefined;if(page==='product'&&!product)return new Response(language==='en'?'This watch is not available.':'Diese Uhr ist nicht verfügbar.',{status:404});
 const cabinet=page==='cabinet'?content.objects.find(e=>e.cabinet&&(e.id===key||e.slug===key)):undefined;if(page==='cabinet'&&!cabinet)return new Response(language==='en'?'This portrait is not available.':'Dieses Porträt ist nicht verfügbar.',{status:404});
 const article=page==='article'?content.articles.find(e=>e.id===key||e.slug===key):undefined;if(page==='article'&&!article)return new Response(language==='en'?'This article is not available.':'Dieser Artikel ist nicht verfügbar.',{status:404});
 const settings={...content.settings,inquiryEmail:undefined};
 // Keep historical fields in the CMS. The home page no longer needs the About story.
 const publicFields=(fields:Record<string,unknown>)=>Object.fromEntries(Object.entries(fields).filter(([key])=>
  !key.startsWith('hero')&&key!=='aboutLink'&&(page!=='home'||(key!=='aboutTitle'&&key!=='aboutText'))
 ));
 const visitorSettings={...publicFields(settings),pageCopy:publicFields(settings.pageCopy||{})};
 const data=JSON.stringify({content:{...content,articles:content.articles.map(visitorArticle),settings:visitorSettings},language,preview,page,productId:product?.id,articleId:article?.id,cabinetId:cabinet?.id}).replace(/</g,'\\u003c');
 const copy=siteCopy(content.settings);
 let html=siteTemplate.replace('<link rel="preconnect" href="https://images.unsplash.com">','');
 if(page==='home'){
  const glyphs=[
   '<path d="M12 3 4 6v5c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
   '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
   '<circle cx="12" cy="12" r="6"/><path d="M9 6 10 2h4l1 4M9 18l1 4h4l1-4M12 8.5V12l2 1.5"/>'
  ];
  const notes=[copy.stripTwo,copy.stripThree,copy.stripFour].map((label,i)=>({label,glyph:glyphs[i]})).filter(({label})=>label.trim());
  const title=copy.boutiqueTitle.trim()||copy.navBoutique.trim()||settings.brand;
  const intro='<div class="strip collection-intro"><div class="frost-heading">'+(copy.stripOne.trim()?'<p class="studio-kicker">'+escapeHTML(copy.stripOne.trim())+'</p>':'')+'<h1 id="collection-title">'+escapeHTML(title)+'</h1><canvas aria-hidden="true"></canvas></div>'+
   (notes.length?'<div class="collection-notes">'+notes.map(({label,glyph})=>'<span><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+glyph+'</svg>'+escapeHTML(label.trim())+'</span>').join('')+'</div>':'')+'</div>';
  html=html.replace(/<main>[\s\S]*?<\/main>/,()=>'<main>'+intro+'<section id="uhren" aria-labelledby="collection-title"></section></main>');
 }else html=html.replace(/<main>[\s\S]*?<\/main>/,()=>page==='inquiries'?'<main>'+renderInquiries(content,preview,new URL(req.url).searchParams.get('watch')||'',new URL(req.url).searchParams.get('type')||'buy')+'</main>':page==='about'?'<main>'+renderAbout(content.settings,preview,language==='en'?translate:undefined)+'</main>':page==='boutique'?'<main><section id="uhren"></section></main>':page==='journal'?'<main><section id="journal"></section></main>':cabinet?'<main>'+cabinetPortrait(cabinet,content,{preview})+'</main>':article?'<main>'+renderArticle(article,content,{preview,language})+'</main>':'<main></main>');
 if(page==='about')html=html.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+escapeHTML(copy.aboutPageTitle+' — '+content.settings.brand)+'</title>');
 const switcher=`<div class="language-switch" role="group" aria-label="${language==='en'?'Language':'Sprache'}">${(['de','en'] as const).map(lang=>`<a data-language="${lang}" href="${escapeHTML(languageURL(new URL(req.url).pathname+new URL(req.url).search,lang,new URL(req.url).origin))}" lang="${lang}" hreflang="${lang}" aria-label="${lang==='de'?'Deutsch':'English'}"${language===lang?' aria-current="true"':''}>${lang.toUpperCase()}</a>`).join('')}</div>`;
 const url=new URL(req.url);
 const alternateURL=languageURL(url.pathname+url.search,language==='de'?'en':'de',url.origin);
 html=html.replace(/<header>[\s\S]*?<\/header>/,()=>renderHeader(content.settings,{page,language,preview,switcher,alternateURL}));
 html=html.replace('</head>','<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/favicon.ico"><link rel="stylesheet" href="/cms-public.css"><link rel="stylesheet" href="/collectibles.css"><link rel="stylesheet" href="/boutique.css"><link rel="stylesheet" href="/showroom.css"><link rel="stylesheet" href="/journal.css"><link rel="stylesheet" href="/article.css"><link rel="stylesheet" href="/heritage.css"><link rel="stylesheet" href="/cabinet.css"><link rel="stylesheet" href="/inquiries.css"><link rel="stylesheet" href="/i18n/language.css"><link rel="stylesheet" href="/catalog-responsive.css"><link rel="stylesheet" href="/watch-detail.css"><link rel="stylesheet" href="/midnight-theme.css"><link rel="stylesheet" href="/editorial-frame.css"><link rel="stylesheet" href="/editorial-folio.css?v=platin-1"><link rel="stylesheet" href="/responsive-shell.css?v=platin-2"><link rel="stylesheet" href="/journal-mosaic.css"></head>').replace(/<script>[\s\S]*?<\/script>/,'').replace('<script src="interactions.js"></script>',()=>'<script id="site-data" type="application/json">'+data+'</script><script type="module" src="/site-content.js?v=header-studio-2"></script>');
 html=html.replace('</head>','<link rel="stylesheet" href="/ivory-noir.css?v=plain-frame-1"></head>');
 html=html.replace('</head>','<link rel="stylesheet" href="/about-tapisserie.css?v=plain-frame-1"><link rel="stylesheet" href="/collection.css?v=boutique-hover-1"></head>');
 if(page==='journal'||page==='article')html=html.replace('</head>','<link rel="stylesheet" href="/reading-room.css"></head>');
 // Apply the approved palette to visitor pages only. Version the corresponding styles together.
 html=html.replace(/href="\/(heritage-tokens|heritage|reading-room|inquiries)\.css"/g,'href="/$1.css?v=platin-1"');
 // Safari: use the approved black header/footer palette for browser UI hints.
 // On iOS 26+ the actual toolbar tint is browser-controlled; see safari-edge.css.
 html=html.replace('content="width=device-width,initial-scale=1"','content="width=device-width,initial-scale=1,viewport-fit=cover"');
 html=html.replace('</head>','<meta name="theme-color" content="#111214"><link rel="stylesheet" href="/safari-edge.css?v=platin-1"><link rel="stylesheet" href="/masthead.css?v=plain-frame-1"></head>');
 if(page==='home'||page==='journal'||page==='about')html=html.replace('</head>','<link rel="stylesheet" href="/header-studio.css?v=6"></head>');
 html=html.replace('</head>','<link rel="stylesheet" href="/copper.css"></head>');
 if(article){const seo=articleSEO(article,content,new URL(req.url).origin);seo.url=new URL(languageURL(new URL(seo.url).pathname,language,new URL(req.url).origin),req.url).href;seo.schema.inLanguage=language;seo.schema.url=seo.url;seo.schema.mainEntityOfPage=seo.url;html=html.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+escapeHTML(seo.title)+'</title>').replace(/<meta name="description" content="[^"]*">/,()=>'<meta name="description" content="'+escapeHTML(seo.description)+'">').replace('</head>',()=>`<link rel="canonical" href="${escapeHTML(seo.url)}"><meta property="og:type" content="article"><meta property="og:title" content="${escapeHTML(seo.title)}"><meta property="og:description" content="${escapeHTML(seo.description)}"><meta property="og:url" content="${escapeHTML(seo.url)}">${seo.image?'<meta property="og:image" content="'+escapeHTML(seo.image)+'">':''}${preview?'<meta name="robots" content="noindex,nofollow">':''}<script type="application/ld+json">${JSON.stringify(seo.schema).replace(/</g,'\\u003c')}</script></head>`)}
 html=html.replace('<html lang="de">','<html lang="'+language+'" data-wbm-theme="quartz">');if(language==='en')html=translateHTML(html,translate);
 if(page==='home'){
  html=html.replace('</head>','<link rel="stylesheet" href="/boutique-frost.css?v=172"><script type="module" src="/boutique-frost.mjs"></script></head>');
  html=html.replace(/(<h1 id="collection-title">(?:Die |The )?)([Bb]outique\.?)(<\/h1>)/,'$1<span class="editorial-accent">$2</span>$3');
 }
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Language':language,'Set-Cookie':`mdm_language=${language}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',...(preview?{'X-Robots-Tag':'noindex, nofollow'}:{})}});
}
