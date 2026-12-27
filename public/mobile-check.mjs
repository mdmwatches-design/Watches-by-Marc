// Owner-only presentation of a real, responsive viewport. Only measure visible UI.
const frame=document.querySelector('iframe'),sizes=document.querySelector('#size');
const pages=document.querySelector('#page'),report=document.querySelector('#report');
const audit=document.querySelector('#audit'),suite=document.querySelector('#suite');
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const dimensions=[[320,568],[360,800],[375,667],[390,844],[430,932],[600,900],[620,900],[652,900],[653,900],[719,1024],[720,1024],[744,1133],[760,1024],[768,1024],[820,1180],[834,1194],[844,390],[899,768],[900,768],[1017,768],[1018,768],[1024,768],[1180,820],[1194,834],[1199,834],[1200,820],[1319,900],[1320,900],[1424,900],[1440,900],[1695,1000],[1696,1000],[1920,1080]];
for(const [w,h] of dimensions)sizes.add(new Option(w+' × '+h,String(w),w===390,w===390));
let running=false;
function resize(w){
 const h=dimensions.find(pair=>pair[0]===w)[1];
 frame.width=String(w);frame.height=String(h);
}
async function measure(){
 const doc=frame.contentDocument,win=frame.contentWindow;
 if(!doc||!doc.body)throw Error('Seite noch nicht verfügbar.');
 // Some browsers suspend animation frames inside resized or obscured frames.
 await Promise.race([doc.fonts.ready,delay(1200)]);
 await delay(110);
 if(doc!==frame.contentDocument||win.innerWidth!==+frame.width||!doc.querySelector('main')||doc.fonts.status!=='loaded')throw Error('Ansicht noch nicht bereit.');
 const width=doc.documentElement.clientWidth,over=Math.max(0,doc.documentElement.scrollWidth-width);
 const small=[],inputs=[],issues=new Set();
 const grid=doc.querySelector('#watches.catalog-grid');
 let inventory='';
 if(grid){
  const cards=[...grid.querySelectorAll('.wb-card')];
  inventory=' · '+cards.length+' Karten';
  if(!cards.length&&doc.querySelector('.catalog-empty')?.hidden)issues.add('Karten fehlen');
  const current=new URLSearchParams(win.location.search);
  if(![...current.keys()].some(k=>!['view','sort','lang'].includes(k))){
   const data=JSON.parse(doc.getElementById('site-data').textContent);
   const count=data.content.watches.filter(w=>w.published!==false&&w.status!=='sold').length;
   if(cards.length<count&&doc.querySelector('.catalog-more')?.hidden)issues.add('Es fehlen Karten');
  }
  const priceRows=[];
  for(const card of cards){
   const b=card.getBoundingClientRect(),photo=card.querySelector('.wb-open')?.getBoundingClientRect();
   const info=card.querySelector('.folio-info')?.getBoundingClientRect();
   const model=card.querySelector('.product-identity h3 a')?.getBoundingClientRect();
   if(!photo||!info||!model||!b.height||!photo.width||!model.height){issues.add('Karte unvollständig');continue}
   const ratio=grid.dataset.view==='gallery'?4/5:1;
   if(Math.abs(photo.width-photo.height*ratio)>1)issues.add('Bildformat fehlerhaft');
   if([photo,info,model].some(r=>r.bottom>b.bottom+1||r.top<b.top-1||r.right>b.right+1||r.left<b.left-1))issues.add('Karte abgeschnitten');
   if(grid.dataset.view==='gallery'&&info.top<photo.bottom-1)issues.add('Foto überlappt Text');
   if(card.scrollWidth>card.clientWidth+1||card.scrollHeight>card.clientHeight+1)issues.add('Inhalt außerhalb der Karte');
   const image=card.querySelector('.wb-open img');
   if(image?.complete&&!image.naturalWidth)issues.add('Bild nicht geladen');
   for(const node of card.querySelectorAll('.product-reference,.product-identity h3,.product-brand,.wb-specs,.wb-offer')){
    if(node.scrollWidth>node.clientWidth+1||node.scrollHeight>node.clientHeight+1)issues.add('Textüberlauf · '+card.getAttribute('aria-label'));
   }
   if(grid.dataset.view==='gallery'){
    const mobile=win.innerWidth<=640;
    const fields=(mobile?['.product-brand','.product-identity h3','.product-reference','.wb-specs','.wb-offer']:['.product-identity h3','.product-reference','.wb-specs'])
     .map(selector=>card.querySelector(selector)).filter(Boolean);
    let previous=null;
    for(const field of fields){
     const rect=field.getBoundingClientRect();
     if(!rect.height)continue;
     if(previous&&rect.top<previous.bottom-1)issues.add('Textfelder überlappen · '+card.getAttribute('aria-label'));
     previous=rect;
    }
    const price=card.querySelector('.wb-offer')?.getBoundingClientRect();
    if(price&&!card.classList.contains('is-open'))priceRows.push({top:b.top,height:b.height,price:price.top});
    const brand=card.querySelector('.product-brand').getBoundingClientRect();
    if(!mobile&&(price.left<brand.right-1||model.top<Math.max(price.bottom,brand.bottom)-1))issues.add('Marke/Preis überlappt Modell');
    const pin=card.querySelector('.wb-pin').getBoundingClientRect();
    if(pin.right>photo.right+1||pin.top<photo.top-1||pin.bottom>photo.bottom+1)issues.add('Merklisten-Overlay außerhalb des Bildes');
   }
   if(grid.dataset.view==='gallery'){
    const mobile=win.innerWidth<=640;
    if(mobile&&[...card.querySelectorAll('.gallery-arrow')].some(a=>win.getComputedStyle(a).display!=='none'))issues.add('Mobile Pfeile sichtbar');
    if(mobile&&win.getComputedStyle(card.querySelector('.product-identity h3 a')).textDecorationLine!=='none')issues.add('Mobile Modell-Unterstreichung');
    for(const button of card.querySelectorAll('.folio-photo-header button,.watch-gallery-nav .folio-open')){
     const r=button.getBoundingClientRect();
     if(r.width<44||r.height<44||r.left<photo.left||r.right>photo.right||r.top<photo.top||r.bottom>photo.bottom)issues.add('Bildaktion außerhalb oder zu klein');
    }
    const dots=card.querySelector('.watch-dots');
    if(dots){
     const r=dots.getBoundingClientRect();
     if(r.top<photo.bottom-1||r.top>photo.bottom+1)issues.add('Pagination nicht direkt unter Bild');
     if(win.getComputedStyle(dots).backgroundColor!=='rgba(0, 0, 0, 0)')issues.add('Pagination mit Hintergrund');
    }
    if(dots&&dots.scrollWidth<=dots.clientWidth+1){
     const marks=[...dots.querySelectorAll('button span')].map(el=>el.getBoundingClientRect());
     if(marks.length&&Math.abs((marks[0].left+marks.at(-1).right)/2-(photo.left+photo.right)/2)>1.5)
      issues.add('Galerielinien nicht mittig · '+card.getAttribute('aria-label'));
    }
   }
  }
  if(grid.dataset.view==='gallery'&&!cards.some(c=>c.classList.contains('is-open'))){

   for(const a of priceRows)for(const b of priceRows){
    if(Math.abs(a.top-b.top)<1&&(Math.abs(a.height-b.height)>1||Math.abs(a.price-b.price)>1))issues.add('Karten oder Preise nicht bündig');
   }
  }
 }

 const detail=doc.querySelector('.watch-detail.wb-portrait');
 if(detail){
  const photo=detail.querySelector('.watch-slides')?.getBoundingClientRect();
  const nav=detail.querySelector('.watch-gallery-nav')?.getBoundingClientRect();
  if(!photo||!photo.width||Math.abs(photo.width-photo.height*4/5)>1)issues.add('Detailfoto nicht 4:5');
  if(photo&&nav&&nav.top<photo.bottom-1)issues.add('Detailnavigation überlappt Foto');
  if(photo&&photo.width>width+1)issues.add('Detailfoto zu breit');
  const contact=win.matchMedia('(min-width:720px) and (min-height:600px), (min-width:1000px)').matches;
  if(contact){
   const content=detail.querySelector('.detail-content-column')?.getBoundingClientRect();
   const gallery=detail.querySelector('.detail-gallery-slot')?.getBoundingClientRect();
   if(!content||!gallery||content.left<gallery.right+16||Math.abs(content.top-gallery.top)>2)issues.add('Detailseite: Foto und Text nicht nebeneinander');
   if(content&&content.width<240)issues.add('Detailseite: Textspalte zu schmal');
  }
  const phone=win.matchMedia('(max-width:719px), (max-width:999px) and (max-height:599px)').matches;
  if(phone||contact){
   const rail=detail.querySelector('.detail-contact-sheet .watch-dots');
   if(rail){
    const tiles=[...rail.querySelectorAll('button')],visible=tiles.filter(b=>win.getComputedStyle(b).display!=='none');
    const boxes=visible.map(b=>b.getBoundingClientRect());
    if(phone){
     const heading=detail.querySelector('.watch-detail-heading')?.getBoundingClientRect();
     const navEl=rail.closest('.watch-gallery-nav');
     const selected=tiles.filter(b=>b.getAttribute('aria-pressed')==='true');
     if(!detail.querySelector('.detail-gallery-slot')?.contains(rail)||visible.length!==tiles.length||selected.length!==1||heading&&nav.bottom>heading.top+1)issues.add('Handy: Reihenfolge der Bilder und Produktdaten');
     if(boxes.some(b=>b.width<44||b.height<44)||visible.some(b=>b.hasAttribute('aria-haspopup')))issues.add('Handy: Bildauswahl fehlerhaft');
     if(boxes.some(b=>Math.abs(b.top-boxes[0].top)>1)||visible.some(b=>{const r=b.querySelector('img')?.getBoundingClientRect();return r&&Math.abs(r.width-r.height*.8)>1}))issues.add('Handy: Vorschaubilder nicht bündig');
     if(navEl&&win.getComputedStyle(navEl.querySelector('.watch-counter')).clipPath==='none')issues.add('Handy: Bildzähler sichtbar');
    }else{
     if(visible.length!==tiles.length-1||visible.some(b=>b.getAttribute('aria-pressed')==='true'))issues.add('Detailraster: Fotorauswahl fehlerhaft');
     if(boxes.some(b=>Math.abs(b.width-(rail.clientWidth-8)/2)>2||Math.abs(b.width-b.height*.8)>1||b.width<44))issues.add('Detailraster: Fotoraster fehlerhaft');
     if(boxes.some(b=>b.left<photo.left-1||b.right>photo.right+1||b.top<photo.bottom-1))issues.add('Detailseite: Foto außerhalb des Rasters');
     if(boxes.length%2===1&&Math.abs(boxes.at(-1).left-rail.getBoundingClientRect().left)>1)issues.add('Detailraster: Letztes Foto nicht linksbündig');
    }
   }
  }
 }
 const scope=doc.querySelector('dialog[open]')||doc;
 for(const el of scope.querySelectorAll('a[href],button,input,textarea,select,summary')){
  const box=el.getBoundingClientRect(),style=win.getComputedStyle(el);
  if(!box.width||!box.height||style.visibility==='hidden'||el.closest('[inert],[hidden],[aria-hidden=true],.visually-hidden,.sr-only,.inquiry-honeypot'))continue;
  const name=(el.getAttribute('aria-label')||el.getAttribute('placeholder')||el.name||el.textContent.trim()||el.tagName).slice(0,30);
  if((box.width<24||box.height<24)&&!el.closest('label'))small.push(name+' '+Math.round(box.width)+'×'+Math.round(box.height));
  if(el.matches('input:not([type=checkbox],[type=radio],[type=hidden],[type=file]),textarea,select')&&parseFloat(style.fontSize)<16)inputs.push(name);
 }
 return [frame.width+' × '+frame.height+' · '+width+' px Inhalt'+inventory+' · '+over+' px Überbreite',
  ...issues,
  small.length?'Kleine Ziele ('+small.length+') '+[...new Set(small)].slice(0,5).join(', '):'',
  inputs.length?'Kleine Eingabeschrift bei '+[...new Set(inputs)].join(', '):''].filter(Boolean).join('\n');
}
async function update(){
 if(running)return;
 try{
  const doc=frame.contentDocument;
  if(!doc)return;
  for(const a of doc.querySelectorAll('.wb-open')){
   const path=new URL(a.href).pathname;
   if(path.startsWith('/boutique/')&&![...pages.options].some(o=>o.value===path))pages.add(new Option(a.closest('.wb-card').getAttribute('aria-label'),path));
  }
  suite.disabled=pages.options.length<=6;
  const route=frame.contentWindow.location;
  const active=[...pages.options].find(o=>o.value===route.pathname+route.hash);
  if(active)pages.value=active.value;else pages.selectedIndex=-1;
  const result=await measure();
  if(!running&&doc===frame.contentDocument)report.textContent=result;
 }catch{report.textContent='Die Vorschau lädt.'}
}
frame.addEventListener('load',update);
sizes.onchange=()=>{resize(+sizes.value);update()};
pages.onchange=()=>{frame.src=pages.value};
audit.onclick=async()=>{
 running=true;suite.disabled=audit.disabled=pages.disabled=sizes.disabled=true;report.textContent='Prüfung läuft …';
 try{
  const lines=[];
  for(const [w] of dimensions){resize(w);lines.push(await measure());report.textContent=lines.join('\n\n')}
 }catch{report.textContent='Seite neu laden und Prüfung wiederholen.'}
 finally{resize(+sizes.value);running=false;suite.disabled=audit.disabled=pages.disabled=sizes.disabled=false}
};
update();

// A read-only pass through the main sections and the first five visible watches.
async function visit(path){
 const previous=frame.contentDocument;
 frame.src=path;
 const end=Date.now()+16000;
 const expected=path.startsWith('/boutique/')?'.watch-detail .enlarge-image':
  path==='/boutique'||path==='/'?'.wb-card':path==='/journal'?'#journal h1':path==='/about'?'.mdm-about-intro':'#inquiry-form';
 while(Date.now()<end){
  await delay(100);
  const doc=frame.contentDocument;
  if(doc&&doc!==previous&&doc.readyState==='complete'&&doc.querySelector(expected))return;
 }
 throw Error('Seite konnte nicht vollständig geladen werden.');
}
suite.onclick=async()=>{
 if(running)return;
 const list=[...pages.options].filter(o=>o.value!=='/#uhren').slice(0,10);
 running=true;suite.disabled=audit.disabled=pages.disabled=sizes.disabled=true;
 const lines=[];
 let checked=0;
 try{
  for(const entry of list){
   report.textContent=lines.concat('Prüfung läuft … '+entry.text).join('\n');
   try{
    await visit(entry.value);
    const warnings=[];
    for(const [w] of dimensions){
     resize(w);
     const result=await measure();
     checked++;
     const [width,...details]=result.split('\n');
     if(!width.endsWith(' · 0 px Überbreite'))warnings.push(width);
     warnings.push(...details);
    }
    lines.push(entry.text+' · '+dimensions.length+' Größen'+(warnings.length?'\n'+[...new Set(warnings)].join('\n'):' · keine Auffälligkeit'));
   }catch{lines.push(entry.text+' · Messung unvollständig')}
   resize(+sizes.value);
  }
  report.textContent=['Gemessen · '+checked+' von '+list.length*dimensions.length,...lines].join('\n');
  pages.value=list.at(-1).value;
 }finally{running=false;suite.disabled=audit.disabled=pages.disabled=sizes.disabled=false}
};
