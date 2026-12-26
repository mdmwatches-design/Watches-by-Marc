// Owner-only isolated UI fixtures. No writes to the real collection or product data.
import {isAdmin} from '../../../lib/cms/server';
import {seed} from '../../../lib/cms/seed';
import {siteTemplate} from '../../site-template';
export const dynamic='force-dynamic';
export async function GET(req:Request){if(!await isAdmin())return new Response('Nicht berechtigt',{status:403});const u=new URL(req.url),headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'};
if(u.searchParams.has('mobile'))return new Response(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mobile Ansichten · Watches by Marc</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#192a33;background:#e7e9e8;font:16px/1.45 system-ui,sans-serif}
header{background:#192a33;color:#d8ad94;padding:12px 20px;font:26px Georgia,serif}
main{display:flex;align-items:flex-start;gap:18px;padding:12px;flex-wrap:wrap}
aside{flex:1 1 270px;max-width:400px;padding:16px;background:#fcfcfa}
section{min-width:0;max-width:100%;overflow:auto}iframe{display:block;border:0;background:#fff}
h1{font:30px Georgia,serif;margin:0 0 10px}p{margin:0 0 14px}
label,button,select{display:block;width:100%;font:inherit}select,button{padding:8px;min-height:44px;margin:6px 0 12px;border:1px solid #53656c;background:white;color:#192a33}button{background:#192a33;color:white;cursor:pointer}
output{display:block;max-height:44vh;overflow:auto;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55}small{display:block;color:#4f5c63;margin-top:12px}
</style></head>
<body><header>Watches by Marc</header><main><aside>
<h1>Mobile Ansichten</h1><p>Interne Prüfung der veröffentlichten Website</p>
<label>Fenstergröße<select id="size"></select></label>
<label>Seite<select id="page"><option value="/#uhren">Kollektion</option><option value="/">Startseite</option><option value="/boutique">Boutique</option><option value="/journal">Journal</option><option value="/about">About</option><option value="/anfragen">Anfragen</option></select></label>
<button id="audit">Alle Fenstergrößen prüfen</button>
<button id="suite" disabled>Seiten und fünf Uhren prüfen</button>
<output id="report" aria-live="polite"></output>
<small>Die Vorschau zeigt die echte Website. Die Prüfung misst Seitenbreite und Bedienflächen. Sie führt keine Bestellungen aus und sendet keine Formulare ab. Kleine Ziele sind Hinweise zur Einzelprüfung.</small>
</aside><section><iframe title="Website in der gewählten Fenstergröße" src="/#uhren" width="390" height="844"></iframe></section></main>
<script type="module" src="/mobile-check.mjs?v=quiet-controls-1"></script></body></html>
`,{headers});
if(u.searchParams.has('fixture')){const watches=Array.from({length:25},(_,i)=>({...seed.watches[i%3],id:'qa-watch-'+String(i).padStart(2,'0'),slug:'testmodell-'+i,title:'Redaktionelle Testgeschichte '+i,model:'Testmodell '+i,brand:['Testmarke A','Testmarke B','Testmarke C','Testmarke D','Testmarke E'][i%5],category:i%2?'Taucher':'Klassiker',movement:i%2?'Automatik':'Handaufzug',size:i%2?'36 mm':'40 mm',caseMaterial:'Stahl',strapMaterial:'Leder',scope:'Box und Papiere',year:'2020',conditionDetail:'Sehr gut',price:(1000+i*100)+' €',status:i===24?'sold':'available',publishedAt:new Date(Date.UTC(2026,0,i+1)).toISOString(),text:'Testgeschichte. '+seed.watches[i%3].text,editorialTeaser:i===4?('Langer Beispieltext für den Lesetest. '.repeat(100)):'Ein vorhandener Beispieltext.',editorialBadges:i===0?[]:i===1?[{type:'editors_pick',comment:'Gekennzeichneter Testkommentar.'}]:i===2?[{type:'hidden_gem'}]:i===3?[{type:'worth_a_read'}]:[{type:'editors_pick'},{type:'hidden_gem'},{type:'worth_a_read'}],images:i===0?[seed.watches[0].images[0]]:Array.from({length:4},(_,j)=>({...seed.watches[j%3].images[0],id:'photo-'+j,fit:j%2?'cover':'contain',position:j%2?'top':'center',caption:'Vorhandenes Symbolbild '+(j+1)}))}));const page=u.searchParams.get('page')||'home';const data=JSON.stringify({content:{...seed,watches},preview:false,page,productId:page==='product'?watches[4].id:undefined}).replace(/</g,'\\u003c');const html=siteTemplate.replace('</head>','<link rel="stylesheet" href="/cms-public.css"><link rel="stylesheet" href="/collectibles.css"><link rel="stylesheet" href="/boutique.css"><link rel="stylesheet" href="/showroom.css"><link rel="stylesheet" href="/heritage.css"><link rel="stylesheet" href="/cabinet.css"><link rel="stylesheet" href="/catalog-responsive.css"><link rel="stylesheet" href="/watch-detail.css"><link rel="stylesheet" href="/midnight-theme.css"><link rel="stylesheet" href="/editorial-frame.css"><link rel="stylesheet" href="/editorial-folio.css"><link rel="stylesheet" href="/responsive-shell.css"><link rel="stylesheet" href="/journal-mosaic.css"></head>').replace(/<script>[\s\S]*?<\/script>/,'').replace('<script src="interactions.js"></script>','<script id="site-data" type="application/json">'+data+'</script><script type="module" src="/site-content.js"></script>');return new Response(html,{headers})}
return new Response(`<!doctype html><html lang="de"><meta charset="utf-8"><title>Boutique · Interne Prüfung</title><style>body{font:14px Arial;background:#f3f0e8;color:#20382f;margin:24px}button{padding:12px}iframe{border:0;display:block;height:900px}#frame-wrap{max-width:100%;overflow:auto}pre{white-space:pre-wrap;max-height:140px;overflow:auto}</style><h1>Showroom & Boutique · Interaktive Prüfung</h1><p>Isolierte Beispieldaten. Keine Änderungen an echten Angeboten.</p><p><a href="?mobile=1">Mobile Ansichten prüfen</a></p><button id="run">Prüfung starten</button><pre id="results" role="status">Bereit</pre><div id="frame-wrap"><iframe title="Boutique-Testseite" src="/admin/boutique-check?fixture=1&page=home" width="1440"></iframe></div><script type="module" src="/boutique-check.mjs"></script></html>`,{headers})}
