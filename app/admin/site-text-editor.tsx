'use client';
import {useEffect,useState} from 'react';
import FAQEditor from './faq-editor';
import {COPY_GROUPS,siteCopy} from '../../public/site-copy.mjs';
import {copyKeys} from './sections.mjs';
import type {Content} from '../../lib/cms/model';

type Settings=Content['settings'];
type Area='hero'|'settings'|'about'|'inquiries'|'watches'|'articles';
type Block=keyof typeof copyKeys;
const areas:Record<Area,Block[]>={hero:['hero'],settings:['global','footer'],about:['about','faq'],inquiries:['inquiries'],watches:['boutique'],articles:['journal']};
const titles={
 hero:'Frankfurter Zeit · Zifferblatt und Einstieg',global:'Logo und Navigation',footer:'Fußzeile',about:'Meine Geschichte',faq:'Häufige Fragen',
 inquiries:'Anfrageformular',boutique:'Suche, Filter und Hinweis unter den Uhren',journal:'Überschrift, Einleitung und Artikelsuche'
};
const names:Record<string,string>={
 boutiqueTitle:'Überschrift der Kollektion',aboutSelectionText:'Text zur Auswahl',
 aboutLink:'Link unter dem Startseitenauszug',journalRead:'Link zum Leitartikel',contactAction:'Text des E-Mail-Links',
 navJournal:'Navigation · Journal',inquiryPrivacyURL:'Link zum Datenschutz'
};
const labels=new Map((COPY_GROUPS as [string,string,string,string[][]][]).flatMap(g=>g[3].map(([key,title])=>[key,title] as const)));
function Delivery(){
 const [ready,setReady]=useState<boolean|null>(null);
 useEffect(()=>{const controller=new AbortController();
 fetch('/api/inquiries',{cache:'no-store',signal:controller.signal}).then(r=>r.ok?r.json() as Promise<{ready:boolean}>:null).then(d=>setReady(d?.ready??null)).catch(()=>{});
 return ()=>controller.abort()},[]);
 return <p role="status" className="delivery">{ready===null?'Versandstatus der Website unbekannt.':ready?'Der Versand ist auf der Website eingerichtet.':'Der Versand ist noch inaktiv. Dafür braucht die Website eine Empfängeradresse, einen verifizierten Absender und eine serverseitige Versandkonfiguration.'}</p>
}
export default function SiteTextEditor({settings,onChange,area}:{settings:Settings;onChange:(settings:Settings)=>void;area:Area}){
 const copy=siteCopy(settings);
 function field(key:'brand'|'aboutTitle'|'aboutText'|'contactEmail'|'inquiryEmail'|'watchNote'|'footerNote',title:string,rows=0){
  const props={value:settings[key]||'',onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>onChange({...settings,[key]:e.target.value})};
  return <label className="field"><span>{title}</span>{rows?<textarea {...props} rows={rows}/>:<input {...props} type={key.endsWith('Email')?'email':'text'}/>}</label>
 }
 function line(key:string){
  const props={value:copy[key]||'',maxLength:6000,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>onChange({...settings,pageCopy:{...settings.pageCopy,[key]:e.target.value}})};
  return <label key={key} className="field"><span>{names[key]||labels.get(key)}</span>{/Intro|Text|Process|PrivacyNote|NoResults|Empty/.test(key)?<textarea {...props} rows={key.endsWith('Text')?5:3}/>:<input {...props}/>}</label>
 }
 return <div className="site-text-editor">{areas[area].map((id,i)=>
  <details key={id} className="panel copy-group" open={i===0&&area!=='watches'&&area!=='articles'||undefined}>
   <summary><span><strong>{titles[id]}</strong></span><span aria-hidden="true">+</span></summary>
   <div className="copy-fields">
    {id==='hero'&&<p>Das Zifferblatt zeigt die Ortszeit von Frankfurt am Main. Die Zeiger wechseln automatisch zwischen Sommer- und Winterzeit. Die Ortsangabe erscheint auch im Kontaktbereich.</p>}
    {id==='footer'&&<>{field('brand','Name in Fußzeile und Browsertitel')}{field('footerNote','Text der Fußzeile',2)}</>}
    {id==='about'?<>
     {field('aboutTitle','Leitsatz auf Startseite und About')}
     {field('aboutText','Meine Geschichte',9)}
     <p>Die Startseite übernimmt automatisch einen kurzen Auszug aus dem ersten Absatz.</p>
     <details className="extras"><summary>Seitentitel und Startseitenlink</summary>{copyKeys.about.slice(0,4).map(line)}</details>
     <details className="extras"><summary>Motivation und Auswahl</summary>{copyKeys.about.slice(4,8).map(line)}</details>
     <details className="extras"><summary>Kontakt</summary>{field('contactEmail','Öffentliche E-Mail-Adresse')}{line('contactAction')}</details>
    </>:copyKeys[id].map(line)}
    {id==='boutique'&&field('watchNote','Hinweis unter den Uhren',2)}
    {id==='inquiries'&&<>{field('inquiryEmail','Empfängeradresse für Anfragen (intern)')}<Delivery/></>}
    {id==='faq'&&<FAQEditor settings={settings} onChange={onChange}/>}
   </div>
  </details>)}</div>
}
