'use client';
import PhotoFramingEditor from './photo-framing-editor';
import {matchesAdminEntry} from '../../public/admin-entry-search.mjs';
import {useState,useEffect,useRef,type ReactNode} from 'react';
import {suggestions,unitNumber,formatUnit} from '../../public/watch-entry-helpers.mjs';
import JournalEditor from './journal-editor';
import TranslationEditor from './translation-editor';
import SiteTextEditor from './site-text-editor';
import HeroEditor from './hero-editor';
import Overview,{entryName} from './overview';
import {pages as labels,previewLink,orderedEntries} from './sections.mjs';
import {portrait} from '../../public/collection-data.mjs';
import {withSuperoceanStory} from '../../lib/cms/collection';
import {BADGES} from '../../public/editorial-badges.mjs';
import {blankEntry,type Content,type Entry,type Photo} from '../../lib/cms/model';
type Section=keyof typeof labels;
type Group='watches'|'articles';
type Media={id:string;name:string;size:number;type:string;created_at?:string};
type Target={group:Group;id:string}|{group:'hero';index:number};
const singular={watches:'Uhr',articles:'Artikel'};
function Field({label,value,onChange,area=false,hint='',rows=4}:{label:string;value:string;onChange:(s:string)=>void;area?:boolean;hint?:string;rows?:number}){return <label className="field"><span>{label}</span>{area?<textarea rows={rows} value={value} onChange={e=>onChange(e.target.value)}/>:<input value={value} onChange={e=>onChange(e.target.value)}/>}{hint&&<small>{hint}</small>}</label>}
function SuggestionField({label,value,onChange,options,id,hint}:{label:string;value:string;onChange:(v:string)=>void;options:string[];id:string;hint:string}){return <label className="field"><span>{label}</span><input list={id} value={value} autoComplete="off" onChange={e=>onChange(e.target.value)}/><datalist id={id}>{options.map(v=><option key={v} value={v}/>)}</datalist><small>{hint}</small></label>}
function UnitField({label,value,unit,onChange}:{label:string;value:string;unit:string;onChange:(v:string)=>void}){const numeric=unitNumber(value,unit),inquiry=unit==='€'&&/auf anfrage/i.test(value);const legacy=!!value&&!inquiry&&numeric==='';return <div className="field"><label><span>{label}</span><div className="unit-input"><input aria-label={label} type="number" inputMode="decimal" min="0" step="0.01" disabled={inquiry} value={numeric} onChange={e=>{if(e.target.value===''||e.target.validity.valid)onChange(formatUnit(e.target.value,unit))}}/><span aria-hidden="true">{unit}</span></div></label><small>{unit==='€'?'Ohne Betrag erscheint „Preis auf Anfrage“.':'Die Einheit wird automatisch ergänzt.'}</small>{legacy&&<small>Bisherige Angabe: „{value}“. Sie bleibt erhalten, bis du eine Zahl eingibst.</small>}{unit==='€'&&<label className="checkbox"><input type="checkbox" checked={inquiry} onChange={e=>onChange(e.target.checked?'Preis auf Anfrage':'')}/><span>Preis auf Anfrage</span></label>}</div>}
function EditorSection({title,hint,initialOpen=false,children}:{title:string;hint:string;initialOpen?:boolean;children:ReactNode}){return <details className="editor-section" open={initialOpen||undefined}><summary><span><strong>{title}</strong><small>{hint}</small></span><span aria-hidden="true" className="section-chevron">⌄</span></summary><div className="editor-section-body">{children}</div></details>}
export default function Admin(){
 const [saved,setSaved]=useState<Content|null>(null);
 const [mediaQuery,setMediaQuery]=useState('');
 const top=useRef<HTMLHeadingElement>(null);
 function open(s:Section,id=''){
  setSection(s);setSelected(id);setSearch('');setVisibility('all');setMessage('');
  requestAnimationFrame(()=>{top.current?.focus({preventScroll:true});window.scrollTo(0,0)});
 }

 const [content,setContent]=useState<Content|null>(null),[revision,setRevision]=useState(0),[name,setName]=useState(''),[section,setSection]=useState<Section>('overview'),[selected,setSelected]=useState(''),[media,setMedia]=useState<Media[]>([]),[dirty,setDirty]=useState(false),[busy,setBusy]=useState(false),[uploading,setUploading]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState(''),[publishedAt,setPublishedAt]=useState<string|null>(null),[updatedAt,setUpdatedAt]=useState<string|null>(null),[picker,setPicker]=useState<Target|null>(null),[search,setSearch]=useState(''),[visibility,setVisibility]=useState('all');
 const pickerRef=useRef<HTMLDialogElement>(null),fileRef=useRef<HTMLInputElement>(null),targetRef=useRef<Target|null>(null);
 async function request<T>(url:string,options?:RequestInit){const response=await fetch(url,{...options,credentials:'same-origin',cache:'no-store'});let result;try{result=await response.json()}catch{throw new Error('Die Verbindung wurde unterbrochen. Bitte erneut anmelden oder später versuchen.')}if(!response.ok)throw new Error((result as {error?:string})?.error||'Die Anfrage ist fehlgeschlagen.');return result as T}
 async function reload(){setBusy(true);setError('');try{const [data,images]=await Promise.all([request<{draft:Content;revision:number;user:{name:string};publishedAt:string|null;updatedAt:string|null}>('/api/admin/content'),request<{media:Media[]}>('/api/admin/media')]);setContent(data.draft);setSaved(data.draft);setSelected('');setMessage('');setRevision(data.revision);setName(data.user.name);setPublishedAt(data.publishedAt);setUpdatedAt(data.updatedAt);setMedia(images.media);setDirty(false)}catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 useEffect(()=>{void reload()},[]);
 useEffect(()=>{const listener=(e:BeforeUnloadEvent)=>{if(dirty||uploading){e.preventDefault();e.returnValue=''}};window.addEventListener('beforeunload',listener);return()=>window.removeEventListener('beforeunload',listener)},[dirty,uploading]);
 useEffect(()=>{if(picker){setMediaQuery('');pickerRef.current?.showModal();}else pickerRef.current?.close()},[picker]);
 function update(fn:(c:Content)=>Content){setContent(old=>old?fn(old):old);setDirty(true);setMessage('')}
 function updateEntry(group:Group,id:string,key:keyof Entry,value:unknown){update(c=>({...c,[group]:c[group].map(e=>e.id===id?{...e,[key]:value,...(key==='articleUrl'?{articleVerified:false}:{}),...(key==='price'?{priceAmount:undefined}:{})}:e)}))}
 const group=section==='watches'||section==='articles'?section:null;
 const entry=group&&content?content[group].find(e=>e.id===selected):null;
 const currentTarget=group&&entry?{group,id:entry.id} as {group:Group;id:string}:null;
 function attach(target:Target,photos:Photo[]){if(target.group==='hero'){update(c=>{const images=[...(c.settings.heroImages||[])];while(images.length<=target.index)images.push(null);images[target.index]=photos[0];return {...c,settings:{...c.settings,heroImages:images}}});return;}update(c=>({...c,[target.group]:c[target.group].map(e=>e.id===target.id?{...e,images:[...e.images,...photos.map(p=>({...p,id:p.id||crypto.randomUUID()}))]}:e)}))}
 function pick(m:Media){if(!picker)return;attach(picker,[{url:'/media/'+m.id,alt:m.name.replace(/\.[^.]+$/,'')}]);setPicker(null)}
 async function upload(files:FileList|null){if(!files?.length)return;const target=targetRef.current;const count=target?.group==='hero'?1:files.length;const images=Array.from(files).slice(0,count);setUploading(true);setError('');let completed=0;try{for(const file of images){if(file.size>10*1024*1024)throw new Error('„'+file.name+'“ ist größer als 10 MB.');if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Bitte nur JPEG-, PNG- oder WebP-Bilder wählen.');setMessage('Bild '+(completed+1)+' von '+images.length+' wird hochgeladen …');const result=await request<Media&{url:string}>('/api/admin/media',{method:'POST',headers:{'Content-Type':file.type,'X-File-Name':encodeURIComponent(file.name)},body:file});setMedia(old=>[result,...old]);if(target)attach(target,[{url:result.url,alt:file.name.replace(/\.[^.]+$/,'')}]);completed++}setMessage(completed+' Bild'+(completed===1?'':'er')+' hochgeladen.'+(target?' Bitte den Entwurf speichern.':''))}catch(e){setError((e as Error).message+(completed?' '+completed+' Bild(er) wurden bereits hochgeladen.':''))}finally{setUploading(false);if(fileRef.current)fileRef.current.value=''}}
 function openUpload(target:Target|null){targetRef.current=target;fileRef.current?.click()}
 async function save(action:'save'|'publish'){if(!content)return;
 if(action==='publish'&&!window.confirm('Alle vorgemerkten Änderungen gemeinsam auf die Website übernehmen? Ausgeblendete Einträge bleiben im Entwurf.'))return;
 setBusy(true);setError('');setMessage('');try{const r=await request<{revision:number;updatedAt:string;publishedAt?:string;content:Content}>('/api/admin/content',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({content,revision,action})});setContent(r.content);setSaved(r.content);setRevision(r.revision);setUpdatedAt(r.updatedAt);if(r.publishedAt)setPublishedAt(r.publishedAt);setDirty(false);setMessage(action==='publish'?'Die Website wurde aktualisiert. Deine gespeicherten Inhalte sind jetzt auf der Seite sichtbar.':'Entwurf gespeichert. Die Website bleibt unverändert.')}catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 function newEntry(g:Group){
  const id=crypto.randomUUID();
  update(c=>({...c,[g]:[...c[g],blankEntry(id)]}));open(g,id)
 }
 function removeEntry(){if(!group||!entry||!window.confirm('„'+(entryName(entry,group==='watches'))+'“ aus dem Entwurf entfernen? Auf der Website bleibt der Eintrag bis zur nächsten Aktualisierung sichtbar.'))return;update(c=>({...c,[group]:c[group].filter(e=>e.id!==entry.id)}));setSelected('')}
 function exportDraft(){if(!content)return;const blob=new Blob([JSON.stringify({revision,exportedAt:new Date().toISOString(),content},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='watches-by-marc-entwurf.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 function photosEditor(photos:Photo[],target:Exclude<Target,{group:'hero'}>):ReactNode{const set=(images:Photo[])=>updateEntry(target.group,target.id,'images',images);return <div className="photo-editor"><div className="subheading"><div><h3>Bilder & Reihenfolge</h3><p>{target.group==='watches'?'Das erste Foto erscheint auf der Karte. Den Ausschnitt für Karte und Detailseite kannst du einzeln anpassen.':'Das erste Foto ist das Titelbild. Weitere Fotos erscheinen im Artikel oder am Textende.'}</p></div><div className="button-row"><button type="button" onClick={()=>openUpload(target)}>Hochladen</button><button type="button" onClick={()=>setPicker(target)}>Mediathek</button></div></div>{photos.length===0?<div className="empty-photo">Noch kein Bild ausgewählt · JPEG, PNG oder WebP · bis 10 MB</div>:<div className="photo-editor-grid">{photos.map((photo,i)=><div className="edit-photo" key={(photo.id||photo.url)+i}><img loading="lazy" src={photo.url} alt={photo.alt}/><span className="image-label">{i===0?'Titelbild':'Bild '+(i+1)}</span><details className="extras"><summary>Text und Ausschnitt</summary><Field label="Bildbeschreibung" value={photo.alt} onChange={v=>set(photos.map((p,j)=>j===i?{...p,alt:v}:p))} hint="Beschreibt das Motiv für Menschen mit Sehbehinderung."/><Field label="Bildunterschrift (optional)" value={photo.caption||''} onChange={v=>set(photos.map((p,j)=>j===i?{...p,caption:v}:p))}/><PhotoFramingEditor photo={photo} contexts={target.group==='articles'?['journal','journalSmall','journalMobile']:['card','detail']} onChange={next=>set(photos.map((p,j)=>j===i?next:p))}/></details><div className="button-row"><button type="button" aria-label={'Bild '+(i+1)+' nach vorne'} disabled={i===0} onClick={()=>{const p=[...photos];[p[i],p[i-1]]=[p[i-1],p[i]];set(p)}}>Früher</button><button type="button" aria-label={'Bild '+(i+1)+' nach hinten'} disabled={i===photos.length-1} onClick={()=>{const p=[...photos];[p[i],p[i+1]]=[p[i+1],p[i]];set(p)}}>Später</button><button className="quiet danger" type="button" onClick={()=>set(photos.filter((_,j)=>j!==i))}>Entfernen</button></div></div>)}</div>}</div>}
 const date=(s:string|null)=>s?new Intl.DateTimeFormat('de-DE',{dateStyle:'short',timeStyle:'short'}).format(new Date(s)):'Noch nicht';
 const matchingMedia=media.filter(m=>m.name.toLocaleLowerCase().includes(mediaQuery.trim().toLocaleLowerCase()));
 const rows:Entry[]=group&&content?orderedEntries(group,content[group]).filter((e:Entry)=>matchesAdminEntry(e,search,visibility)):[];
 const savedEntry=group?saved?.[group].find(e=>e.id===selected):undefined;
 const preview=previewLink(section,savedEntry);
 const isWatch=group==='watches';
 const story=entry&&isWatch&&content?withSuperoceanStory({...content,watches:[entry]}).watches[0]:entry;
 const menu=Object.keys(labels) as Section[];
 const saveSettings=(settings:Content['settings'])=>update(c=>({...c,settings}));
 const selectEntry=(id:string)=>{setSelected(id);requestAnimationFrame(()=>{
  const editor=document.getElementById('active-entry');
  editor?.focus({preventScroll:true});editor?.scrollIntoView({block:'start'})
 })};
 return <div className="cms">
 <header className="admin-head">
  <div className="mast"><button className="home-mark" aria-label="Watches by Marc · Übersicht" onClick={()=>open('overview')} disabled={busy||uploading}>Watches by Marc</button>
   <div className="head-links"><a href="/" target="_blank" rel="noreferrer">Website ansehen</a><a href="/signout-with-chatgpt?return_to=%2Fadmin" target="_top" title={name}>Abmelden</a></div>
  </div>
  <nav aria-label="Verwaltungsbereiche">{menu.map(s=><button key={s} aria-current={section===s?'page':undefined} disabled={busy||uploading} onClick={()=>open(s)}>{labels[s]}</button>)}</nav>
  <label className="menu-select"><span>Bereich</span><select value={section} disabled={busy||uploading} onChange={e=>open(e.target.value as Section)}>{menu.map(s=><option key={s} value={s}>{labels[s]}</option>)}</select></label>
 </header>
 <main className="workspace">
  <div className="save-bar">
   <div><h1 ref={top} tabIndex={-1}>{labels[section]}</h1>
   <span role="status" className={dirty?'changed':''}>{!content?busy?'Inhalte werden geladen …':'Inhalte nicht geladen':uploading?'Upload läuft …':busy?'Bitte warten …':dirty?'Ungespeicherte Änderungen':'Entwurf gespeichert · '+date(updatedAt)}</span></div>
   <div className="button-row">
    <a className="button preview" href={preview} target="_blank" rel="noreferrer" title="Zuletzt gespeicherten Stand ansehen">Vorschau</a>
    <button disabled={!dirty||!content||busy||uploading} onClick={()=>save('save')}>Entwurf speichern</button>
    <button className="primary" disabled={!content||busy||uploading} onClick={()=>save('publish')}>Website aktualisieren</button>
   </div>
  </div>
  {dirty&&<p className="draft-hint">Die Vorschau zeigt den gespeicherten Stand. „Website aktualisieren“ übernimmt Änderungen aus allen Bereichen.</p>}
  {error&&<div role="alert" className="notice error">{error}</div>}
  {message&&<div role="status" className="notice success">{message}</div>}
  {!content?<div className="panel empty"><h2>{busy?'Deine Inhalte werden geladen …':'Inhalte konnten nicht geladen werden.'}</h2>{!busy&&<button onClick={reload}>Erneut versuchen</button>}</div>:<fieldset disabled={busy||uploading} className="editor-fieldset">
  {section==='overview'&&<Overview content={content} open={open} create={newEntry}/>}
  {(section==='settings'||section==='about'||section==='inquiries')&&<SiteTextEditor key={section} area={section} settings={content.settings} onChange={saveSettings}/>}
 {section==='translations'&&<TranslationEditor content={content} onChange={settings=>update(c=>({...c,settings}))}/>}
 {section==='hero'&&<HeroEditor content={content} onChange={settings=>update(c=>({...c,settings}))} onUpload={index=>openUpload({group:'hero',index})} onPick={index=>setPicker({group:'hero',index})}/>}
 {group&&<div key={group} className={'entry-layout'+(entry?' editing':'')}>
  <section className="entry-list">
   <div className="list-top"><h2>{isWatch?'Uhren':'Artikel'} ({rows.length})</h2><button className="primary" onClick={()=>newEntry(group)}>+ {isWatch?'Uhr':'Artikel'}</button></div>
   <label className="field"><span className="sr-only">Einträge durchsuchen</span><input type="search" placeholder={isWatch?'Marke, Modell, Referenz …':'Titel oder Thema …'} value={search} onChange={e=>setSearch(e.target.value)}/></label>
   <label className="field"><span className="sr-only">Sichtbarkeit</span><select value={visibility} onChange={e=>setVisibility(e.target.value)}><option value="all">Alle Einträge</option><option value="visible">Zur Anzeige ausgewählt</option><option value="draft">Nur Entwürfe</option></select></label>
   <div className="entry-results">{rows.map(e=><button key={e.id} aria-pressed={selected===e.id} className={'entry-select '+(selected===e.id?'selected':'')} onClick={()=>selectEntry(e.id)}>
    {e.images[0]?<img loading="lazy" src={e.images[0].url} alt=""/>:<span className="thumb-placeholder">+</span>}
    <span><strong>{entryName(e,isWatch)}</strong><small>{!e.published?'Entwurf':isWatch&&portrait(e)?'Modellporträt':e.demo?'Beispiel':isWatch?e.reference||'Angebot':e.category||'Artikel'}</small></span>
   </button>)}</div>
   {!rows.length&&<p role="status" className="muted">{content[group].length?'Keine Treffer. Prüfe Suche und Filter.':'Noch keine Einträge.'}</p>}
  </section>
  <div className="editing-area">
   {entry&&<section className="panel entry-editor" key={selected} id="active-entry" tabIndex={-1}>
    <div className="entry-toolbar"><button className="back-list" onClick={()=>{setSelected('');requestAnimationFrame(()=>document.querySelector<HTMLInputElement>('.entry-list input')?.focus())}}>Zur Liste</button>
    <h2>{entryName(entry,isWatch)}</h2></div>
    <div className="two-columns visibility">
     <label className="checkbox"><input type="checkbox" checked={entry.published} onChange={e=>updateEntry(group,entry.id,'published',e.target.checked)}/><span>Auf der Website anzeigen</span></label>
     <label className="checkbox"><input type="checkbox" checked={entry.demo} onChange={e=>updateEntry(group,entry.id,'demo',e.target.checked)}/><span>{isWatch&&portrait(entry)?'Als Modellporträt zeigen':'Als Beispiel kennzeichnen'}</span></label>
    </div>
    {isWatch&&portrait(entry)&&<p className="draft-hint">Dieses Modellporträt zeigt Quellen statt eines Verkaufspreises. Die Zuordnung hängt an der Referenz und der Beispielkennzeichnung.</p>}
    {isWatch&&!savedEntry?.published&&<p className="draft-hint">Für die Detailvorschau „Auf der Website anzeigen“ wählen und den Entwurf speichern. Bis dahin öffnet die Vorschau die Boutique.</p>}
    {isWatch?<><EditorSection title="Die Uhr" hint="Modell, Referenz und Angebot" initialOpen>
     <div className="two-columns">
      <SuggestionField label="Marke" value={entry.brand||''} onChange={v=>updateEntry(group,entry.id,'brand',v)} options={suggestions(content.watches).brands} id="watch-brand-options" hint=""/>
      <SuggestionField label="Modell" value={entry.model||''} onChange={v=>updateEntry(group,entry.id,'model',v)} options={suggestions(content.watches,entry.brand||'').models} id="watch-model-options" hint=""/>
      <Field label="Referenz" value={entry.reference} onChange={v=>updateEntry(group,entry.id,'reference',v)}/>
      <UnitField label="Durchmesser" unit="mm" value={entry.size} onChange={v=>updateEntry(group,entry.id,'size',v)}/>
      {!entry.demo&&<UnitField label="Preis" unit="€" value={typeof entry.priceAmount==='number'?formatUnit(entry.priceAmount,'€'):entry.price} onChange={v=>updateEntry(group,entry.id,'price',v)}/>}
      <label className="field"><span>Verfügbarkeit</span><select value={entry.status} onChange={e=>updateEntry(group,entry.id,'status',e.target.value)}><option value="available">Verfügbar</option><option value="reserved">Reserviert</option><option value="sold">Verkauft</option></select></label>
      {!portrait(entry)&&<label className="field"><span>Zustandskategorie</span><select value={entry.condition} onChange={e=>updateEntry(group,entry.id,'condition',e.target.value)}><option value="pre">Pre-owned</option><option value="nos">New Old Stock</option></select></label>}
     </div>
     <Field label="Kurzbeschreibung" area rows={2} value={entry.subtitle} onChange={v=>updateEntry(group,entry.id,'subtitle',v)}/>
    </EditorSection></>:<EditorSection title="Artikel" hint="Titel, Thema und Beitrag" initialOpen>
      <Field label="Titel" value={entry.title} onChange={v=>updateEntry(group,entry.id,'title',v)}/>
      <Field label="Thema im Reading Room" value={entry.category} onChange={v=>updateEntry(group,entry.id,'category',v)} hint={entry.journalSection?'Ohne Eingabe gilt „'+entry.journalSection+'“.':''}/>
      <Field label="Vorschautext" area rows={3} value={entry.subtitle} onChange={v=>updateEntry(group,entry.id,'subtitle',v)}/>
      <Field label="Artikeltext" area rows={12} value={entry.text} onChange={v=>updateEntry(group,entry.id,'text',v)} hint="Leerzeilen trennen Absätze. Mit ## setzt du eine Zwischenüberschrift, mit > ein Zitat."/>
    </EditorSection>}
    <EditorSection title="Bilder & Galerie" hint={entry.images.length+' Bilder · Das erste Foto ist das Titelbild.'}>{photosEditor(entry.images,currentTarget!)}</EditorSection>
    {isWatch?<><EditorSection title="Details & Filter" hint="Technische Daten, Zustand und Lieferumfang">
     <div className="two-columns">
     {([['category','Kategorie'],['year','Baujahr'],['movement','Uhrwerk'],['caseMaterial','Gehäusematerial'],['strapMaterial','Armbandmaterial'],['conditionDetail','Zustand']] as const).map(([key,label])=><Field key={key} label={label} value={entry[key]||''} onChange={v=>updateEntry(group,entry.id,key,v)}/>)}
     </div>
     <Field label="Lieferumfang" area rows={2} value={entry.scope} onChange={v=>updateEntry(group,entry.id,'scope',v)}/>
     <Field label="Service und Besonderheiten" area value={entry.service} onChange={v=>updateEntry(group,entry.id,'service',v)}/>
     <Field label="Weitere Details" area value={entry.facts} onChange={v=>updateEntry(group,entry.id,'facts',v)} hint="Eine Angabe pro Zeile, z. B. Material: Edelstahl"/>
     <label className="field"><span>Position bei „Empfohlen“</span><input type="number" min="0" value={entry.featuredOrder??''} onChange={e=>updateEntry(group,entry.id,'featuredOrder',e.target.value===''?null:Math.max(0,Number(e.target.value)))}/><small>Kleinere Zahlen erscheinen zuerst.</small></label>
    </EditorSection>
    <EditorSection title="Geschichte" hint="Aufklapptext auf der Karte und Geschichte auf der Detailseite">
     <Field label="Überschrift" value={entry.editorialTitle||''} onChange={v=>updateEntry(group,entry.id,'editorialTitle',v)} hint={entry.title?'Standardtitel bei leerem Feld: '+entry.title:''}/>
     <Field label="Geschichte zur Uhr" area rows={9} value={entry.text} onChange={v=>updateEntry(group,entry.id,'text',v)}/>
     {story?.text&&!entry.text.trim()&&<details className="extras"><summary>Automatisch angezeigte Geschichte lesen</summary><p>{story.text}</p><button onClick={()=>updateEntry(group,entry.id,'text',story.text)}>Als eigenen Text übernehmen</button></details>}
     <details className="extras"><summary>Rubrik, Untertitel und ergänzender Link</summary>
     <Field label="Standardtitel" value={entry.title} onChange={v=>updateEntry(group,entry.id,'title',v)}/>
     {([['editorialRubric','Redaktionelle Rubrik'],['editorialSubtitle','Untertitel'],['editorialTeaser','Kurztext der Karte bei leerer Geschichte'],['articleUrl','Externer Fachartikel (HTTPS)'],['articleLabel','Linktext des Fachartikels']] as const).map(([key,label])=><Field key={key} label={label} value={entry[key]||''} area={key==='editorialTeaser'} onChange={v=>updateEntry(group,entry.id,key,v)}/>)}<label className="checkbox"><input type="checkbox" checked={Boolean(entry.articleVerified)} onChange={e=>updateEntry(group,entry.id,'articleVerified',e.target.checked)}/><span>Fachartikel geprüft<small>Nur bestätigen, wenn der Link funktioniert und zu dieser Uhr passt. Erst dann wird er angezeigt.</small></span></label></details>
    </EditorSection>
    <EditorSection title="Passende Artikel & Empfehlungen" hint="Verknüpfungen und redaktionelle Hinweise">
     <section className="watch-editorial">{content.articles.map(a=><label className="checkbox" key={a.id}><input type="checkbox" checked={(entry.relatedArticleIds||[]).includes(a.id)} onChange={e=>updateEntry(group,entry.id,'relatedArticleIds',e.target.checked?[...(entry.relatedArticleIds||[]),a.id]:(entry.relatedArticleIds||[]).filter(id=>id!==a.id))}/><span>{a.title||'Ohne Titel'}{!a.published?' · Nicht veröffentlicht':''}</span></label>)}{!content.articles.length&&<p>Noch keine Journalartikel vorhanden.</p>}<h3>Aus der Redaktion</h3><p>Empfehlungen werden nur angezeigt, wenn du sie bewusst vergibst. Eine kleinere Prioritätszahl wird auf dem Produktbild bevorzugt.</p>{(Object.keys(BADGES) as Array<keyof typeof BADGES>).map(type=>{const b=entry.editorialBadges?.find(x=>x.type===type);const setBadge=(patch:Record<string,unknown>)=>updateEntry(group,entry.id,'editorialBadges',(entry.editorialBadges||[]).map(x=>x.type===type?{...x,...patch}:x));return <div className="badge-editor" key={type}><label className="checkbox"><input type="checkbox" checked={Boolean(b)} onChange={ev=>updateEntry(group,entry.id,'editorialBadges',ev.target.checked?[...(entry.editorialBadges||[]),{type,priority:BADGES[type].priority}]:entry.editorialBadges?.filter(x=>x.type!==type))}/><span>{BADGES[type].label}<small>{BADGES[type].description}</small></span></label>{b&&<><Field label="Dein persönlicher Kommentar (optional)" area value={b.comment||''} onChange={v=>setBadge({comment:v})}/><label className="field"><span>Priorität</span><input type="number" min="1" max="999" value={b.priority??BADGES[type].priority} onChange={e=>setBadge({priority:Math.max(1,Math.min(999,Number(e.target.value)||1))})}/></label></>}</div>})}</section>
    </EditorSection>
    </>:<EditorSection title="Artikeldetails & Verknüpfungen" hint="Autor, Datum, Bildstrecken und passende Uhren">
      <JournalEditor entry={entry} articles={content.articles} watches={content.watches} onChange={(key,value)=>updateEntry(group,entry.id,key,value)}/>
    </EditorSection>}
    <div className="remove"><button className="quiet danger" onClick={removeEntry}>{singular[group]} entfernen</button></div>
   </section>}
   <SiteTextEditor area={group} settings={content.settings} onChange={saveSettings}/>
  </div>
 </div>}
 {section==='media'&&<section className="panel"><div className="subheading"><div><h2>Deine Bilder.</h2><p>Hochgeladene Bilder bleiben gespeichert und können mehrfach verwendet werden.</p></div><button className="primary" onClick={()=>openUpload(null)}>Bilder hochladen</button></div><p className="muted">JPEG, PNG oder WebP · maximal 10 MB pro Bild. Wähle die Bilder anschließend im jeweiligen Eintrag über „Mediathek“ aus.</p><label className="field media-search"><span>Bilder suchen</span><input type="search" placeholder="Dateiname eingeben …" value={search} onChange={e=>setSearch(e.target.value)}/></label>{media.length>0&&!media.some(m=>m.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))&&<p role="status" className="muted">Keine Bilder mit diesem Namen gefunden.</p>}{!media.length?<div className="empty"><h3>Platz für deine Originale.</h3><p>Hier erscheinen deine hochgeladenen Fotos.</p></div>:<div className="media-grid">{media.filter(m=>m.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())).map(m=><figure key={m.id}><img loading="lazy" src={'/media/'+m.id} alt={m.name}/><figcaption><strong>{m.name}</strong><span>{(m.size/1024/1024).toFixed(1)} MB</span></figcaption></figure>)}</div>}</section>}
 </fieldset>}
 <details className="backups"><summary>Entwurf exportieren oder neu laden</summary><footer className="admin-footer"><span>Letzte Website-Aktualisierung: {date(publishedAt)}</span><div className="button-row"><button disabled={!content} onClick={exportDraft}>Entwurf als JSON exportieren</button><button disabled={busy||uploading} onClick={()=>{if(!dirty||window.confirm('Ungespeicherte Änderungen verwerfen und den gespeicherten Stand laden?'))void reload()}}>Gespeicherten Stand laden</button></div><small>Der Export enthält Texte und Bildverweise. Bilddateien bleiben in der Mediathek.</small></footer></details></main><input className="sr-only" ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>upload(e.target.files)}/><dialog ref={pickerRef} className="media-dialog" onCancel={()=>setPicker(null)}><div className="subheading"><div><div className="eyebrow">MEDIATHEK</div><h2>Ein Bild auswählen.</h2></div><button onClick={()=>setPicker(null)} aria-label="Mediathek schließen">✕</button></div><label className="field"><span>Bild suchen</span><input type="search" value={mediaQuery} onChange={e=>setMediaQuery(e.target.value)}/></label>{matchingMedia.length?<div className="media-grid">{matchingMedia.map(m=><button key={m.id} onClick={()=>pick(m)}><img loading="lazy" src={'/media/'+m.id} alt={m.name}/><span>{m.name}</span></button>)}</div>:<p>Keine passenden Bilder gefunden.</p>}</dialog></div>
}
