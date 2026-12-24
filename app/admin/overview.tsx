'use client';
import type {Content,Entry} from '../../lib/cms/model';
import {heroSlides} from '../../public/cinematic-hero.mjs';
import {photoFrame} from '../../public/photo-presentation.mjs';
import {siteCopy} from '../../public/site-copy.mjs';
import {formatPrice} from '../../public/watch-entry-helpers.mjs';
import {portrait} from '../../public/collection-data.mjs';
import {orderedEntries,pages} from './sections.mjs';

export function entryName(e:Entry,watch:boolean){
 return (watch?[e.brand,e.model].filter(Boolean).join(' '):'')||e.title||(watch?'Neue Uhr':'Neuer Artikel')
}
export default function Overview({content,open,create}:{content:Content;open:(s:keyof typeof pages,id?:string)=>void;create:(s:'watches'|'articles')=>void}){
 const copy=siteCopy(content.settings);
 const first=heroSlides(content.settings,content.watches)[0];
 const image=first?.image;
 const watches:Entry[]=orderedEntries('watches',content.watches);
 const articles:Entry[]=orderedEntries('articles',content.articles);
 return <div className="desk">
  <button className="cover" onClick={()=>open('hero')} aria-label="Titelbilder und Themenzeile bearbeiten">
   {image&&<img src={image.url} alt="" style={{objectPosition:photoFrame(image,'hero').position,objectFit:photoFrame(image,'hero').fit as 'cover'|'contain'}}/>}
   <span><small>Startseite</small><strong>{first?.title||'Titelbilder'}</strong><span className="edit-link">Titelbilder bearbeiten</span></span>
  </button>
  <div className="desk-head"><h2>{copy.navBoutique||'Boutique'}</h2><button className="text-button" onClick={()=>open('watches')}>Alle Uhren ({watches.length})</button><button onClick={()=>create('watches')}>+ Uhr anlegen</button></div>
  <div className="desk-watches">{watches.slice(0,5).map(e=><button key={e.id} className="desk-watch" onClick={()=>open('watches',e.id)}>
   {e.images[0]?<img src={e.images[0].url} alt="" style={{objectPosition:photoFrame(e.images[0],'card').position}}/>:<span className="no-image">Kein Foto</span>}
   <span><small>{e.brand||'Uhr'}</small><strong>{portrait(e)?.model||e.model||e.title||'Neue Uhr'}</strong>
    <span>{!e.published?'Entwurf':portrait(e)?'Modellporträt':e.demo?'Beispiel':e.status==='sold'?'Verkauft':e.status==='reserved'?'Reserviert':formatPrice(e)}</span>
   </span></button>)}</div>
  <div className="desk-head"><h2>{copy.navJournal||'If you would ask me'}</h2><button className="text-button" onClick={()=>open('articles')}>Alle Artikel ({articles.length})</button><button onClick={()=>create('articles')}>+ Artikel anlegen</button></div>
  <div className="desk-articles">{articles.slice(0,3).map(e=><button key={e.id} onClick={()=>open('articles',e.id)}>
   {e.images[0]&&<img src={e.images[0].url} alt="" loading="lazy"/>}<span><small>{!e.published?'Entwurf':e.category||e.journalSection||'Artikel'}</small><strong>{entryName(e,false)}</strong></span></button>)}</div>
  <div className="desk-links">
   <button onClick={()=>open('about')}><strong>{copy.navAbout||'About'}</strong>Geschichte, Kontakt und FAQ</button>
   <button onClick={()=>open('inquiries')}><strong>{copy.navInquiries||'Anfragen'}</strong>Formular und Empfängeradresse</button>
   <button onClick={()=>open('settings')}><strong>Kopf & Fuß</strong>Logo, Navigation und Fußzeile</button>
  </div>
 </div>
}
